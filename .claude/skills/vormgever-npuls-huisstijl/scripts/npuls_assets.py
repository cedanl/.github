#!/usr/bin/env python3
"""Haal het Npuls-assetpakket op (vaste versie of de nieuwste release) en print het pad (alleen stdlib, Python 3.9+).

  npuls_assets.py ensure [--version latest|0.3.1] [--local <map>]   print absoluut pad naar de pakketmap
  npuls_assets.py path <relatief> [--version latest|0.3.1]          print pad van een bestand in het pakket
  npuls_assets.py resolve [--version latest|0.3.1]                  print alleen het concrete versienummer

--version latest (standaard) zoekt de hoogste npuls-assets-vX.Y.Z-release (niet-draft, niet-prerelease) via de GitHub API.
De uitkomst staat 1 uur in ~/.cache/ceda/npuls-assets/latest.json (env NPULS_ASSETS_TTL = seconden, 0 = altijd controleren).
Lukt de API niet (offline, rate limit), dan: verlopen latest.json, anders de hoogste versie al in de cache, anders exit 2.
Env GITHUB_TOKEN wordt als Bearer meegestuurd; env NPULS_ASSETS_API overschrijft de API-url (voor testen).
--local <map> of env NPULS_ASSETS_DIR: gebruik een lokale npuls-assets/ (voor testen), geen download.
Exit-codes: 0 ok, 1 bestand niet in pakket, 2 download mislukt (offline?), 3 verificatie mislukt, 4 ongeldige invoer.
"""
import argparse
import hashlib
import io
import json
import os
import re
import shutil
import sys
import tempfile
import time
import urllib.error
import urllib.request
import zipfile
from pathlib import Path

DEFAULT_VERSION = "latest"
API = "https://api.github.com/repos/cedanl/.github/releases?per_page=100"
TAG_PREFIX = "npuls-assets-v"
SEMVER = re.compile(r"^\d+\.\d+\.\d+$")
URL = "https://github.com/cedanl/.github/releases/download/npuls-assets-v{v}/npuls-assets-{v}.zip"
CACHE = Path.home() / ".cache" / "ceda" / "npuls-assets"


def fail(code, msg):
    print(f"fout: {msg}", file=sys.stderr)
    sys.exit(code)


def verify(folder):
    """Controleer alle bestanden tegen manifest.json. Geeft een lijst met afwijkingen."""
    try:
        manifest = json.loads((folder / "manifest.json").read_text(encoding="utf-8"))
    except (OSError, ValueError) as e:
        return [f"manifest.json onleesbaar: {e}"]
    bad = []
    for f in manifest.get("files", []):
        p = folder / f["path"]
        if not p.is_file():
            bad.append(f"ontbreekt: {f['path']}")
        elif hashlib.sha256(p.read_bytes()).hexdigest() != f["sha256"]:
            bad.append(f"sha256 wijkt af: {f['path']}")
    return bad


def vkey(v):
    return tuple(int(x) for x in v.split("."))


def cached_versions():
    """Versies waarvan de map al in de cache staat (met manifest.json), hoogste eerst."""
    if not CACHE.is_dir():
        return []
    vs = [d.name for d in CACHE.iterdir() if SEMVER.match(d.name) and (d / "manifest.json").is_file()]
    return sorted(vs, key=vkey, reverse=True)


def fetch_latest():
    """Hoogste npuls-assets-release via de GitHub API (numeriek semver; andere releases in de repo worden genegeerd)."""
    req = urllib.request.Request(os.environ.get("NPULS_ASSETS_API") or API, headers={
        "User-Agent": "npuls-assets-helper", "Accept": "application/vnd.github+json"})
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        req.add_header("Authorization", f"Bearer {token}")
    with urllib.request.urlopen(req, timeout=20) as r:
        releases = json.loads(r.read().decode("utf-8"))
    found = []
    for rel in releases:
        tag = rel.get("tag_name") or ""
        v = tag[len(TAG_PREFIX):]
        if tag.startswith(TAG_PREFIX) and SEMVER.match(v) and not rel.get("draft") and not rel.get("prerelease"):
            found.append(v)
    if not found:
        raise ValueError("geen npuls-assets-release gevonden")
    return max(found, key=vkey)


def resolve(version):
    """Maak van 'latest' een concreet versienummer; een versienummer blijft ongewijzigd."""
    if version != "latest":
        return version
    ttl = int(os.environ.get("NPULS_ASSETS_TTL", "3600"))
    meta = CACHE / "latest.json"
    stale = None
    try:
        d = json.loads(meta.read_text(encoding="utf-8"))
        if SEMVER.match(str(d.get("version", ""))):
            stale = d
    except (OSError, ValueError):
        pass
    if stale and ttl > 0 and 0 <= time.time() - float(stale.get("checked", 0)) < ttl:
        return stale["version"]
    try:
        v = fetch_latest()
    except (urllib.error.URLError, OSError, ValueError) as e:
        if stale:
            print(f"waarschuwing: nieuwste release opvragen mislukt ({e}); gebruik eerder bepaalde versie {stale['version']}", file=sys.stderr)
            return stale["version"]
        vs = cached_versions()
        if vs:
            print(f"waarschuwing: nieuwste release opvragen mislukt ({e}); gebruik hoogste versie in cache: {vs[0]}", file=sys.stderr)
            return vs[0]
        fail(2, f"nieuwste npuls-assets-release opvragen mislukt ({e}) en geen versie in de cache. Offline? Gebruik --version X.Y.Z, --local <map> of NPULS_ASSETS_DIR.")
    try:
        CACHE.mkdir(parents=True, exist_ok=True)
        meta.write_text(json.dumps({"version": v, "checked": time.time()}), encoding="utf-8")
    except OSError:
        pass
    return v


def ensure(version, local):
    local = local or os.environ.get("NPULS_ASSETS_DIR")
    if local:
        folder = Path(local).expanduser().resolve()
        if not (folder / "manifest.json").is_file():
            fail(4, f"geen manifest.json in {folder}")
        return folder
    version = resolve(version)
    folder = CACHE / version
    if (folder / "manifest.json").is_file() and not verify(folder):
        return folder
    url = URL.format(v=version)
    try:
        with urllib.request.urlopen(url, timeout=60) as r:
            data = r.read()
    except (urllib.error.URLError, OSError) as e:
        fail(2, f"download mislukt ({url}): {e}. Offline? Gebruik --local <map> of NPULS_ASSETS_DIR met een lokale npuls-assets/.")
    CACHE.mkdir(parents=True, exist_ok=True)
    tmp = Path(tempfile.mkdtemp(dir=CACHE, prefix=f".{version}-"))
    try:
        try:
            with zipfile.ZipFile(io.BytesIO(data)) as z:
                for n in z.namelist():  # zip-slip voorkomen
                    if n.startswith("/") or ".." in Path(n).parts:
                        fail(3, f"onveilig pad in zip: {n}")
                z.extractall(tmp)
        except zipfile.BadZipFile:
            fail(3, "download is geen geldige zip")
        bad = verify(tmp)
        if bad:
            fail(3, "verificatie tegen manifest mislukt: " + "; ".join(bad[:5]))
        if json.loads((tmp / "manifest.json").read_text(encoding="utf-8")).get("version") != version:
            fail(3, "versie in manifest komt niet overeen met gevraagde versie")
        if folder.exists():
            shutil.rmtree(folder)
        tmp.rename(folder)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    return folder


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    for name in ("ensure", "path", "resolve"):
        p = sub.add_parser(name)
        p.add_argument("--version", default=DEFAULT_VERSION)
        if name != "resolve":
            p.add_argument("--local")
        if name == "path":
            p.add_argument("relative")
    a = ap.parse_args()
    if a.version != "latest" and not SEMVER.match(a.version):
        fail(4, f"ongeldige versie {a.version!r}: gebruik 'latest' of X.Y.Z")
    if a.cmd == "resolve":
        print(resolve(a.version))
        return
    folder = ensure(a.version, a.local)
    if a.cmd == "ensure":
        print(folder)
        return
    target = (folder / a.relative).resolve()
    if folder not in target.parents or not target.is_file():
        fail(1, f"{a.relative} niet in pakket {folder}")
    print(target)


if __name__ == "__main__":
    main()
