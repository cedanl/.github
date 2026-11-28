---
name: update-<figuur>
description: Werk <de figuur> van deze projectrepo bij. Gebruik bij "update de <figuur>", "update de infographic", "pas het plaatje aan", of wanneer <wat in de productrepo's verandert>.
---

# <Figuur> bijwerken

<Eén alinea: wat de figuur toont en hoe je hem leest.>

De SVG wordt gemaakt door `genereer_<figuur>.py` in deze map. Pas `assets/<figuur>.svg` nooit met de hand aan. De gedeelde bouwstenen (kleuren, vakken, lijnen, legenda) staan in `npuls_svg.py`, een kopie uit de skill `projectrepo` in `cedanl/.github`. Pas die kopie niet aan.

## Stappen

1. **Bepaal wat er veranderd is.** Lees <de sectie> in `README.md`. Vraagt de gebruiker om de laatste stand, lees dan ook de README's van de productrepo's.
2. **Pas het blok `GEGEVENS` bovenin het script aan.** Alleen daar. Werk ook `STAND` bij met de maand.
3. **Genereer de SVG** vanuit de root van de repo:
   `python .claude/skills/update-<figuur>/genereer_<figuur>.py assets/<figuur>.svg`
4. **Controleer met een screenshot.** Eerste keer op deze machine? Installeer dan eerst de browser: `uv run --with playwright playwright install chromium`
   `uv run --with playwright python .claude/skills/update-<figuur>/screenshot.py assets/<figuur>.svg /tmp/<figuur>.png`
   Bekijk de PNG. Loopt tekst buiten een vak, kort dan de tekst in. Maak vakken niet breder.
5. **Houd README en figuur gelijk.** Elke lijn en elk vak is te herleiden tot de README en de productrepo. Werk de `alt`-tekst in de README bij met de uitvoer van `beschrijving()`.

## Huisstijlregels (Npuls)

- Alleen toegestane kleurcombinaties: <welke tekstkleur op welk vak>. `npuls_svg.py` stopt met een fout bij een verboden combinatie in een vak.
- Witte achtergrond in de SVG zelf, zodat hij ook in het donkere thema van GitHub leesbaar is.
- General Sans met Arial als terugval. GitHub laadt geen webfonts in plaatjes, dus in de praktijk zie je Arial.
- Zwarte lijnen, afgeronde vakken. Stippellijn of stippelrand betekent optioneel of alternatief.

## Grenzen

- <Maximum aantal vakken, kolommen of kaarten.> Komt er meer bij, overleg dan eerst over een andere indeling in plaats van de figuur vol te proppen.
- Een vak heet naar wat het doet of oplevert, niet naar een repo. De repo-naam staat in de tabel van de README.
- Teksten volgen dezelfde regels als de README.
