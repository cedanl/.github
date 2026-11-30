---
name: projectrepo
description: Zet een CEDA-projectrepo op, een documentatierepo die meerdere tools rond één opgave samenbrengt als productpagina met figuur in Npuls-huisstijl. Gebruik bij "nieuwe projectrepo", "zet een projectrepo op" of "maak een projectpagina". LET OP — een coderepo opzetten hoort bij `init-repo`; een docs-site bij `docs-setup`.
allowed-tools: Read Write Edit Grep Glob Bash AskUserQuestion Skill
compatibility: Requires git and the gh CLI; figures via the stroomschema skill (python3, uv)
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

Een stroom van bron naar product teken je met de skill `stroomschema`: die maakt de project-skill `update-<figuur>` met YAML-bestand, tekenscript en screenshotcontrole. Leg de vakken en hun labels eerst voor en wacht op akkoord.

Een andere vorm (kaarten met het aanbod, een tijdlijn) schrijf je als eigen `genereer_<figuur>.py` in dezelfde project-skill, naast een kopie van `npuls_svg.py` uit de skill `stroomschema`. Zie daar de gotcha over een andere vorm.

Zet de alt-tekst die het script geeft bij het plaatje in de README. De README noemt de project-skill niet; hij is gereedschap voor wie de repo bijhoudt.

### 7. Controleren

- Alle links geven 200 (`curl -s -o /dev/null -w "%{http_code}" <url>`). Een link naar een presentatie die nog in een open PR van `clidev-presentaties` staat, meld je expliciet.
- De checklist onder Verificatie is afgelopen.

### 8. Draft-PR

Maak de PR met `branch-pr`, als draft, met `Closes #<nr>` en een link "Bekijk op de branch" naar de README.

### 9. Vervolg vastleggen

Maak issues (met `write-issue`) voor wat buiten deze repo valt:

- Een vermelding in de sectie "Projecten" van `profile/README.md` in `cedanl/.github`.
- Een verwijzing naar de projectrepo bovenaan de README van elke productrepo.

## Verificatie

`ceda-verifies: observable`. De projectrepo is klaar als:

- [ ] de repo-beschrijving begint met "Projectrepo:" en het topic `project` staat erop
- [ ] `CLAUDE.md` een Inhoud en Afspraken heeft, met de README als primaire interface
- [ ] de README de vaste onderdelen heeft: probleem, wat het is, figuur, tabel, waar we heen willen, presentaties, documentatie, contact
- [ ] `docs/richting.md` en een spec in `docs/specs/` bestaan
- [ ] elke figuur een project-skill heeft en de verificatie van `stroomschema` doorstaat (tekenen zonder melding, `screenshot.py` met exitcode 0)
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
