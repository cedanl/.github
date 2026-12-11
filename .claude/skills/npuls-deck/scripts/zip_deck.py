"""Zip een deckmap (index.html + lib/) tot <deckmap>.zip, naast de map.

Gebruik: python zip_deck.py <deckmap>
Slaat verborgen bestanden en screenshotmappen over.
"""

import sys
import zipfile
from pathlib import Path


def main(deck: str) -> None:
    root = Path(deck).expanduser().resolve()
    if not (root / "index.html").is_file() or not (root / "lib").is_dir():
        sys.exit(f"{root} mist index.html of lib/")
    out = root.with_suffix(".zip")
    n = 0
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for p in sorted(root.rglob("*")):
            rel = p.relative_to(root)
            if p.is_dir() or any(part.startswith(".") for part in rel.parts):
                continue
            z.write(p, Path(root.name) / rel)
            n += 1
    print(f"{out} ({n} bestanden)")


if __name__ == "__main__":
    main(sys.argv[1])
