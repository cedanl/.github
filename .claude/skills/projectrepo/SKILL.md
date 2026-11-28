---
name: projectrepo
description: Zet een CEDA-projectrepo op, een documentatierepo die meerdere tools rond één opgave samenbrengt als productpagina met figuur in Npuls-huisstijl. Gebruik bij "nieuwe projectrepo", "zet een projectrepo op" of "maak een projectpagina". LET OP — een coderepo opzetten hoort bij `init-repo`; een docs-site bij `docs-setup`.
allowed-tools: Read Write Edit Grep Glob Bash AskUserQuestion Skill
compatibility: Requires git, the gh CLI, python3 and uv (for the Playwright screenshot)
metadata:
  ceda-id: ceda.projectrepo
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
  ceda-verifies: observable
---

# Projectrepo opzetten

Een projectrepo vertelt het verhaal van één opgave en verwijst naar de productrepo's die er code voor leveren. Hij bevat alleen documentatie en de scripts voor de figuren. De README is de productpagina en de primaire interface; lezers zijn beleidsmakers, instellingen en collega's zonder technische voorkennis. Voorbeelden: `cedanl/sectorale-informatievoorziening` en `cedanl/uitnodigingsregel-overzicht`. Lees er één voordat je begint.

## Workflow

When the user invokes `/projectrepo [optional: onderwerp]`:

### 0. Toets of het een projectrepo is

Een projectrepo past als er minstens twee productrepo's zijn rond één opgave en de vraag is "waar staat alles over X". Gaat het om nieuwe code, gebruik dan `init-repo`. Gaat het om handleidingen bij één tool, gebruik `docs-setup`.

### 1. Eerst denken, dan bouwen

Draai `/brainstorm` (of `/sparren` als de gebruiker alleen wil afwegen). Leg vast:

- **Doel en doelgroep** in één zin.
- **Welke productrepo's** hij overkoepelt, en wat alleen als link meegaat.
- **Naam**: gewone woorden, vindbaar naast de productrepo's. Leg drie tot vijf opties voor.
- **Figuren**: wat de lezer in één oogopslag moet zien (een stroom, een boom, kaarten met het aanbod).

Het resultaat komt in `docs/specs/<jjjj-mm-dd>-projectrepo-<naam>.md` volgens `assets/skelet-spec.md`. Na elke feedbackronde komt er een kopje "Ronde N" bij.

### 2. Repo aanmaken

Toon de commando's en wacht op akkoord; dit maakt iets publieks aan.

```bash
gh repo create cedanl/<naam> --public --license MIT --description "Projectrepo: <wat het is, één zin>"
gh repo edit cedanl/<naam> --add-topic project
```

De beschrijving begint altijd met "Projectrepo:" en het topic is altijd `project`. Daaraan herken je projectrepo's in de organisatie.

### 3. Klonen

Kloon als zustermap in de workspace-root en zet Entire lokaal aan volgens de kloonregels in de globale `CLAUDE.md`. `.entire/` en `.claude/settings.json` gaan in `.git/info/exclude`, nooit in een commit. Voeg een `.gitignore` toe met `.DS_Store` en `__pycache__/` (de figuurscripts importeren een module). Eerste commit: `chore: start projectrepo`.

### 4. Issue en branch

Maak een issue met `write-issue` en werk op `docs/<nr>-<slug>`. Elke volgende ronde krijgt een eigen issue en branch; een gemergede branch hergebruik je niet.

### 5. Pagina's schrijven

Begin bij `assets/skelet-claude.md`: vul de Inhoud en zet de domeinregels van dit project onder Afspraken. Schrijf daarna de README vanuit `assets/skelet-readme.md` en `docs/richting.md` vanuit `assets/skelet-richting.md`. Andere docs-pagina's (bijv. bronbestanden, documentatie per tool) maak je alleen als de README er anders te lang van wordt.

Loop `references/lessen.md` na vóór je de eerste versie laat zien. Daar staan de correcties uit de eerste twee repo's.

### 6. Figuren

Per figuur:

1. Leg de vakken en hun labels voor en wacht op akkoord. Pas daarna bouwen.
2. Maak `.claude/skills/update-<figuur>/` en kopieer daarin `assets/figuur/npuls_svg.py` en `assets/figuur/screenshot.py`. Gebruik `assets/figuur/genereer_voorbeeld.py` als start voor `genereer_<figuur>.py` en `assets/figuur/skelet-skill.md` als `SKILL.md`.
3. Vul het blok `GEGEVENS` en schrijf de layout met `Tekening` uit `npuls_svg.py`.
4. Genereer naar `assets/<figuur>.svg` en controleer met de screenshot (zie Verificatie).
5. Zet de uitvoer van `beschrijving()` als `alt` in de README.

De README noemt de project-skill niet; hij is gereedschap voor wie de repo bijhoudt.

### 7. Controleren

- Alle links geven 200 (`curl -s -o /dev/null -w "%{http_code}" <url>`). Een link naar een presentatie die nog in een open PR van `clidev-presentaties` staat, meld je expliciet.
- De checklist onder Verificatie is afgelopen.

### 8. Draft-PR

Maak de PR met `branch-pr`, als draft, met `Closes #<nr>` en een link "Bekijk op de branch" naar de README.

### 9. Vervolg vastleggen

Maak issues (met `write-issue`) voor wat buiten deze repo valt:

- Een vermelding in de sectie "Projecten" van `profile/README.md` in `cedanl/.github`.
- Een verwijzing naar de projectrepo bovenaan de README van elke productrepo.

## Let op: de helpers zijn een kopie, de bron staat in deze skill

`npuls_svg.py` en `screenshot.py` in een projectrepo zijn kopieën van `assets/figuur/` met bron en versie in de kop. Zo werkt de projectrepo ook voor wie deze skill niet heeft. Verbeter je iets, doe dat hier, verhoog `VERSIE` en kopieer opnieuw naar de projectrepo's. Wijzig nooit alleen de kopie.

## Let op: GitHub toont de figuur in Arial

GitHub laadt geen webfonts in een `<img>`. De SVG noemt General Sans, maar de lezer ziet Arial. Beoordeel de screenshot dus op Arial-breedtes: tekst die in General Sans net past, kan in Arial buiten het vak lopen.

## Let op: een SVG zonder eigen achtergrond verdwijnt in het donkere thema

Zwarte lijnen op een transparante achtergrond zijn onzichtbaar in het donkere thema van GitHub. `Tekening.achtergrond()` tekent het witte vlak; sla die aanroep nooit over.

## Verificatie

`ceda-verifies: observable`. De projectrepo is klaar als:

- [ ] de repo-beschrijving begint met "Projectrepo:" en het topic `project` staat erop
- [ ] `CLAUDE.md` een Inhoud en Afspraken heeft, met de README als primaire interface
- [ ] de README de vaste onderdelen heeft: probleem, wat het is, figuur, tabel, waar we heen willen, presentaties, documentatie, contact
- [ ] `docs/richting.md` en een spec in `docs/specs/` bestaan
- [ ] elke figuur een project-skill heeft met `GEGEVENS`-blok, en zonder fout genereert (de kleurcheck in `npuls_svg.py` stopt bij een verboden combinatie)
- [ ] er voor elke figuur een screenshot is bekeken zonder tekst buiten een vak:
  `uv run --with playwright python .claude/skills/update-<figuur>/screenshot.py assets/<figuur>.svg /tmp/<figuur>.png`
  (eerste keer: `uv run --with playwright playwright install chromium`)
- [ ] `references/lessen.md` is nagelopen
- [ ] alle links 200 geven

## Important

- Maak de repo pas aan na akkoord: `gh repo create` is publiek en direct zichtbaar in de organisatie.
- Commit nooit `.claude/settings.json` of `.entire/` uit de projectrepo; die zijn lokaal.
- Zet geen PDF's in de projectrepo. Presentaties staan in `cedanl/clidev-presentaties/exports/`.
- Deze skill maakt geen productcode en geen docs-site. Daarvoor zijn `init-repo` en `docs-setup`.

## Gebundelde bestanden

- `references/lessen.md`: lees bij stap 5 en vóór elke nieuwe ronde op README of figuur. Correcties uit de eerste twee projectrepo's, met reden.
- `assets/skelet-spec.md`: kopieer bij stap 1 naar `docs/specs/`.
- `assets/skelet-claude.md`: kopieer bij stap 5 als `CLAUDE.md`.
- `assets/skelet-readme.md`: kopieer bij stap 5 als `README.md`.
- `assets/skelet-richting.md`: kopieer bij stap 5 als `docs/richting.md`.
- `assets/figuur/npuls_svg.py`: kopieer bij stap 6 ongewijzigd naar de project-skill. Kleuren, kleurcheck en de klasse `Tekening` (vak, lijn, legenda, kop, voet, SVG schrijven).
- `assets/figuur/screenshot.py`: kopieer bij stap 6 ongewijzigd naar de project-skill. PNG op de grootte van de viewBox.
- `assets/figuur/genereer_voorbeeld.py`: kopieer bij stap 6 als start voor `genereer_<figuur>.py`. Rij van vakken met pijlen.
- `assets/figuur/skelet-skill.md`: kopieer bij stap 6 als `SKILL.md` van de project-skill.
