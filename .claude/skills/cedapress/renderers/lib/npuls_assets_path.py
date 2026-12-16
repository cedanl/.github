"""Npuls-assetpakket vinden vanuit Python (zelfde regels als npuls-assets.mjs).

1. env NPULS_ASSETS_DIR
2. python <vormgever>/scripts/npuls_assets.py ensure --version <assets.lock; latest = nieuwste release> -> laatste regel stdout
"""
from __future__ import annotations

import json
import os
import re
import subprocess
import sys
from pathlib import Path

SKILL_DIR = Path(__file__).resolve().parents[2]


_resolved: str | None = None


def _lock_spec() -> str:
    lock = (SKILL_DIR / "assets.lock").read_text(encoding="utf-8")
    m = re.search(r"^npuls-assets\s*==\s*(latest|[0-9][\w.+-]*)\s*$", lock, re.M)
    if not m:
        raise RuntimeError(f"assets.lock: geen regel 'npuls-assets==<versie|latest>' in {SKILL_DIR / 'assets.lock'}")
    return m.group(1)


def _run_helper(*args: str) -> str:
    helper = _helper()
    if not helper:
        raise RuntimeError("vormgever-npuls-huisstijl/scripts/npuls_assets.py niet gevonden; zet NPULS_ASSETS_DIR")
    r = subprocess.run([sys.executable, str(helper), *args], capture_output=True, text=True, encoding="utf-8")
    if r.returncode != 0:
        raise RuntimeError(f"npuls_assets.py {' '.join(args)} faalde:\n{r.stderr}")
    return r.stdout.strip().splitlines()[-1].strip()


def locked_version() -> str:
    """Concreet versienummer (nooit 'latest'); bij NPULS_ASSETS_DIR uit de manifest.json daarvan."""
    global _resolved
    if _resolved:
        return _resolved
    env = os.environ.get("NPULS_ASSETS_DIR")
    if env and (Path(env) / "manifest.json").is_file():
        v = json.loads((Path(env) / "manifest.json").read_text(encoding="utf-8")).get("version")
        if v:
            _resolved = str(v)
            return _resolved
    spec = _lock_spec()
    _resolved = _run_helper("resolve", "--version", "latest") if spec == "latest" else spec
    return _resolved


def _helper() -> Path | None:
    rel = Path("vormgever-npuls-huisstijl", "scripts", "npuls_assets.py")
    home = Path.home()
    for p in (SKILL_DIR.parent / rel, home / ".claude/skills" / rel, home / ".agents/skills" / rel,
              home / "Projects/.github/.claude/skills" / rel):
        if p.exists():
            return p
    return None


def npuls_assets_dir() -> Path:
    env = os.environ.get("NPULS_ASSETS_DIR")
    if env:
        if not Path(env).exists():
            raise RuntimeError(f"NPULS_ASSETS_DIR={env} bestaat niet")
        return Path(env).resolve()
    d = Path(_run_helper("ensure", "--version", locked_version()))
    if not d.exists():
        raise RuntimeError(f"npuls_assets.py gaf {d}, maar dat pad bestaat niet")
    return d.resolve()
