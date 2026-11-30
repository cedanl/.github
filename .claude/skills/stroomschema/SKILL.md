---
name: stroomschema
description: Tekent een stroomschema of datastroom (bron, verwerking, product) als SVG in Npuls-huisstijl voor een README, en houdt het bij via een eigen skill in de repo. Gebruik bij "maak een stroomschema", "teken de datastroom" of "update het stroomschema". LET OP — een grafiek van cijfers hoort bij `grafiekkeuze`; een interface of pagina in Npuls-stijl bij `vormgever-npuls-huisstijl`.
allowed-tools: Read Write Edit Grep Glob Bash AskUserQuestion
compatibility: Requires python3 and uv (PyYAML and Playwright run via uv)
metadata:
  ceda-id: ceda.stroomschema
  ceda-version: "0.1.0"
  ceda-type: workflow
  ceda-subtype: ""
  ceda-origin: own
  ceda-upstream: ""
  ceda-source: https://github.com/cedanl/sectorale-informatievoorziening https://github.com/cedanl/uitnodigingsregel-overzicht
  ceda-activation: command
  ceda-binding: default
  ceda-execution: inline
  ceda-scope: org
  ceda-verifies: measurable
---

# Stroomschema

Een stroomschema laat zien hoe gegevens van bron via verwerking naar een product lopen. De inhoud staat in een YAML-bestand in de repo; het tekenscript zet dat om in een SVG die op GitHub goed leesbaar is, ook in het donkere thema. Een project-skill `update-<figuur>` in de repo houdt hem bij, zodat "update het stroomschema" later zonder uitleg werkt.

## Workflow

When the user invokes `/stroomschema [optional: onderwerp]`:

### 1. Inhoud afstemmen vóór je tekent

Lees de README en de productrepo's waar de stroom over gaat. Stel voor:

- **Lagen** in volgorde, met kleur en legendalabel. Gangbaar: bron (roze), verwerking (oranje), product (groen), gebruik (geel).
- **Knopen** per laag: titel en één of twee korte regels.
- **Verbindingen**: vast of optioneel.
- **Vorm**: `stroom` (kolommen van links naar rechts) voor een keten, `boom` (van onder naar boven) als veel bronnen samenkomen in een paar producten.

Leg de titels van de vakken voor en wacht op akkoord. Een vak heet naar wat het doet of oplevert ("Inschrijvingshistorie", "Signaleren"), niet naar een repo en niet naar het legendalabel. Elke lijn moet te herleiden zijn tot de README of de productrepo.

### 2. Project-skill aanmaken

In de repo:

1. Maak `.claude/skills/update-<figuur>/` en kopieer daarin ongewijzigd `assets/stroomschema.py`, `assets/npuls_svg.py` en `assets/screenshot.py`.
2. Maak `SKILL.md` vanuit `assets/skelet-skill.md` en vul de plekken tussen `< >` in.
3. Zet de inhoud in `assets/<figuur>.yaml`. Begin vanuit `assets/voorbeeld-stroom.yaml` of `assets/voorbeeld-boom.yaml`.
4. Zet `__pycache__/` in de `.gitignore` van de repo.

### 3. Tekenen en controleren

```bash
uv run --with pyyaml python .claude/skills/update-<figuur>/stroomschema.py assets/<figuur>.yaml assets/<figuur>.svg
uv run --with playwright python .claude/skills/update-<figuur>/screenshot.py assets/<figuur>.svg /tmp/<figuur>.png
```

Eerste keer op deze machine: `uv run --with playwright playwright install chromium`.

Het tekenscript stopt met een melding bij een fout in de YAML, een verbinding terug naar een eerdere laag, een kleurcombinatie die niet mag of te veel knopen voor een boom. Het screenshotscript stopt met exitcode 1 en noemt elke regel die buiten zijn vak loopt; kort die tekst in en maak vakken niet breder. Bekijk daarna de PNG zelf: overlappende lijnen ziet het script niet.

### 4. In de README

```html
<p align="center">
  <img src="assets/<figuur>.svg" width="100%" alt="<regel 'alt-tekst:' uit het tekenscript>">
</p>
```

Zet links naar productrepo's in de tekst eronder, niet in de figuur.

## YAML-velden

| Veld | Wat |
|---|---|
| `titel`, `ondertitel` | kop van de figuur; de ondertitel begint ook de alt-tekst |
| `stand` | maand van de stand, komt in de voetregel ("november 2026") |
| `vorm` | `stroom` of `boom` |
| `lagen` | lijst `{id, label, kleur}`; kleur is `roze`, `oranje`, `groen`, `geel`, `blauw` of `wit` |
| `knopen` | lijst `{id, laag, titel, regels, accent, stippel}`; `titel` mag een lijst zijn voor twee regels, `accent` is een blauwe regel onderin, `stippel: true` geeft een stippelrand |
| `verbindingen` | lijst `{van, naar, soort}`; `soort` is `vast` (standaard) of `optioneel` (stippellijn) |

## Let op: blauwe accentregels mogen alleen op roze, geel of wit

De Npuls-huisstijl staat blauwe tekst niet toe op oranje of groen. Een `accent` in een oranje of groene laag laat het tekenscript stoppen. Zet zo'n regel dan in `regels`.

## Let op: GitHub toont de figuur in Arial

GitHub laadt geen webfonts in een `<img>`. De SVG noemt General Sans, maar de lezer ziet Arial. Draai de screenshotcontrole bij voorkeur op een Mac of Windows-machine; in een Linux-container valt de tekst terug op een breder lettertype, dus die controle is strenger.

## Let op: een andere vorm dan stroom of boom vraagt een eigen script

Kaarten, tijdlijnen of een boom met sectoren naast elkaar passen niet in de YAML-vormen. Schrijf dan een eigen `genereer_<figuur>.py` naast een kopie van `npuls_svg.py` en teken met de klasse `Tekening`. Voorbeelden: `genereer_aanbod.py` (kaarten) in `cedanl/uitnodigingsregel-overzicht` en `genereer_informatiestroom.py` (boom per sector) in `cedanl/sectorale-informatievoorziening`. Voeg geen vorm toe aan `stroomschema.py` voor één figuur.

## Let op: de scripts in een repo zijn kopieën

`stroomschema.py`, `npuls_svg.py` en `screenshot.py` staan in elke repo als kopie, met bron en versie in de kop. Zo werkt de project-skill ook voor wie deze skill niet heeft. Verbeter je iets, doe dat in `assets/` van deze skill, verhoog de versie en kopieer opnieuw. Wijzig nooit alleen de kopie.

## Verificatie

`ceda-verifies: measurable`. Klaar als:

- het tekenscript zonder melding een SVG schrijft
- `screenshot.py` met exitcode 0 eindigt
- de alt-tekst in de README gelijk is aan de regel `alt-tekst:` van het tekenscript

## Important

- Pas een SVG nooit met de hand aan; de volgende keer tekenen overschrijft het.
- Geen Mermaid: dat kan de Npuls-huisstijl niet volgen.
- Deze skill maakt geen grafieken van cijfers (`grafiekkeuze`) en geen interfaces (`vormgever-npuls-huisstijl`).

## Gebundelde bestanden

- `assets/stroomschema.py`: kopieer bij stap 2 ongewijzigd naar de project-skill. Leest de YAML en tekent de vorm `stroom` of `boom`.
- `assets/npuls_svg.py`: kopieer bij stap 2 ongewijzigd. Kleuren uit de Npuls-tokens, kleurcheck en de klasse `Tekening` (vak, lijn, legenda, kop, voet, SVG schrijven). Ook de basis voor een eigen script.
- `assets/screenshot.py`: kopieer bij stap 2 ongewijzigd. PNG op de grootte van de viewBox en controle op tekst buiten een vak.
- `assets/skelet-skill.md`: kopieer bij stap 2 als `SKILL.md` van de project-skill.
- `assets/voorbeeld-stroom.yaml`: start bij stap 2 voor een keten van links naar rechts.
- `assets/voorbeeld-boom.yaml`: start bij stap 2 voor veel bronnen die samenkomen.
