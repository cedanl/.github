"""Maak een PNG van een SVG-figuur om te controleren of alle tekst in de vakken past.

Bron: cedanl/.github, .claude/skills/projectrepo/assets/figuur/screenshot.py
Versie: 0.1.0

Gebruik, vanuit de root van de repo:
    uv run --with playwright python <pad>/screenshot.py assets/figuur.svg /tmp/figuur.png

Eerste keer op deze machine? Installeer dan eerst de browser:
    uv run --with playwright playwright install chromium

De grootte van de PNG volgt de viewBox van de SVG: er valt niets af en er komt geen
witruimte bij.
"""

import asyncio
import re
import sys
from pathlib import Path

from playwright.async_api import async_playwright


def lees_afmetingen(svg: str) -> tuple[int, int]:
    """Breedte en hoogte uit de viewBox van de SVG."""
    tekst = Path(svg).read_text(encoding="utf-8")
    gevonden = re.search(r'viewBox="[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)"', tekst)
    if not gevonden:
        sys.exit(f"Geen viewBox gevonden in {svg}")
    return round(float(gevonden[1])), round(float(gevonden[2]))


async def main(svg: str, png: str) -> None:
    breedte, hoogte = lees_afmetingen(svg)
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": breedte, "height": hoogte})
        await page.goto(Path(svg).resolve().as_uri())
        await page.screenshot(path=png)
        await browser.close()
    print("geschreven:", png)


if __name__ == "__main__":
    asyncio.run(main(sys.argv[1], sys.argv[2]))
