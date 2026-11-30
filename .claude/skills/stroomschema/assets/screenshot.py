"""Maak een PNG van een SVG-figuur en controleer of alle tekst in de vakken past.

Bron: cedanl/.github, .claude/skills/stroomschema/assets/screenshot.py
Versie: 0.1.0

Gebruik, vanuit de root van de repo:
    uv run --with playwright python <pad>/screenshot.py assets/figuur.svg /tmp/figuur.png

Eerste keer op deze machine? Installeer dan eerst de browser:
    uv run --with playwright playwright install chromium

De grootte van de PNG volgt de viewBox van de SVG. Loopt tekst buiten een vak, dan noemt
het script die tekst en stopt het met exitcode 1. De PNG wordt altijd geschreven.
"""

import asyncio
import re
import sys
from pathlib import Path

from playwright.async_api import async_playwright

# Tekst die buiten de rand van zijn vak valt, per <g class="vak"> uit npuls_svg.py.
ZOEK_OVERLOOP = """() => [...document.querySelectorAll('g.vak')].flatMap(g => {
  const r = g.querySelector('rect').getBBox();
  return [...g.querySelectorAll('text')]
    .filter(t => {
      const b = t.getBBox();
      return b.x < r.x + 4 || b.x + b.width > r.x + r.width - 4;
    })
    .map(t => t.textContent);
})"""


def lees_afmetingen(svg: str) -> tuple[int, int]:
    """Breedte en hoogte uit de viewBox van de SVG."""
    tekst = Path(svg).read_text(encoding="utf-8")
    gevonden = re.search(r'viewBox="[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)"', tekst)
    if not gevonden:
        sys.exit(f"Geen viewBox gevonden in {svg}")
    return round(float(gevonden[1])), round(float(gevonden[2]))


async def maak_screenshot(svg: str, png: str) -> list[str]:
    """Schrijf de PNG en geef de teksten terug die buiten hun vak lopen."""
    breedte, hoogte = lees_afmetingen(svg)
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": breedte, "height": hoogte})
        await page.goto(Path(svg).resolve().as_uri())
        await page.screenshot(path=png)
        overloop = await page.evaluate(ZOEK_OVERLOOP)
        await browser.close()
    print("geschreven:", png)
    return overloop


if __name__ == "__main__":
    teveel = asyncio.run(maak_screenshot(sys.argv[1], sys.argv[2]))
    if teveel:
        print("Tekst buiten een vak; kort deze regels in:")
        for regel in teveel:
            print(f"  - {regel}")
        sys.exit(1)
