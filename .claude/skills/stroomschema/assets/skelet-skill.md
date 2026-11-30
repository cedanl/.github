---
name: update-<figuur>
description: Werk <de figuur> van deze repo bij. Gebruik bij "update de <figuur>", "update het stroomschema", "pas het plaatje aan", of wanneer <wat in de productrepo's verandert>.
---

# <Figuur> bijwerken

<Eén alinea: wat de figuur toont en hoe je hem leest.>

De inhoud staat in `assets/<figuur>.yaml`. De SVG `assets/<figuur>.svg` wordt daaruit getekend; pas die nooit met de hand aan. De scripts in deze map (`stroomschema.py`, `npuls_svg.py`, `screenshot.py`) zijn kopieën uit de skill `stroomschema` in `cedanl/.github`. Pas ze hier niet aan.

## Stappen

1. **Bepaal wat er veranderd is.** Lees <de sectie> in `README.md`. Vraagt de gebruiker om de laatste stand, lees dan ook de README's van de productrepo's.
2. **Pas `assets/<figuur>.yaml` aan.** Alleen daar. Werk ook `stand` bij met de maand.
3. **Teken de SVG** vanuit de root van de repo:
   `uv run --with pyyaml python .claude/skills/update-<figuur>/stroomschema.py assets/<figuur>.yaml assets/<figuur>.svg`
4. **Controleer met een screenshot.** Eerste keer op deze machine? Installeer dan eerst de browser: `uv run --with playwright playwright install chromium`
   `uv run --with playwright python .claude/skills/update-<figuur>/screenshot.py assets/<figuur>.svg /tmp/<figuur>.png`
   Stopt het script met "Tekst buiten een vak", kort die regels in. Bekijk daarna de PNG.
5. **Houd README en figuur gelijk.** Elke lijn en elk vak is te herleiden tot de README en de productrepo. Zet de regel `alt-tekst:` uit stap 3 als `alt` bij het plaatje in de README.

## Grenzen

- <Maximum aantal knopen per laag.> Komt er meer bij, overleg dan eerst over een andere indeling in plaats van de figuur vol te proppen.
- Een vak heet naar wat het doet of oplevert, niet naar een repo. De repo-naam staat in de tabel van de README.
- Teksten volgen dezelfde regels als de README.
