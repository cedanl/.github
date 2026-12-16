---
name: cedapress
description: Gebruik wanneer iemand een presentatie, deck of slides wil in Npuls/CEDA-huisstijl — een HTML-deck, html-presentatie, show-deck, kick-off of keynote, een PowerPoint of pptx die collega's zelf aanpassen, een deck voor een opdrachtgever, of beide vormen uit één bron — of een bestaand deck wil bijwerken, of exporteren naar pdf/pptx. Ook bij "/cedapress" en de oude namen "/clanna" en "/powerclaude". LET OP — een Marp-deck is `build-marp-deck`; de oude Slidev-skill `clidev` is uitgefaseerd.
allowed-tools: Read Write Edit Bash Glob Grep
compatibility: Requires node, python 3 en git. pptx-route ook python-pptx en PowerPoint (Windows) of LibreOffice. Npuls-assets via het versioned pakket van vormgever-npuls-huisstijl. playwright-chromium en pptxgenjs eenmalig via npm install in de renderers-map.
metadata:
  ceda-id: ceda.cedapress
  ceda-version: "0.6.0"
  ceda-type: workflow
  ceda-subtype: ""
  ceda-origin: own
  ceda-upstream: ""
  ceda-source: "cedanl/clidev-presentaties#15 en #16; vervangt clanna 0.5.1 (frame van Janna Berkhout) en powerclaude 0.3.0"
  ceda-activation: ambient
  ceda-binding: default
  ceda-execution: inline
  ceda-scope: org
  ceda-verifies: measurable
---

# cedapress — presentaties uit één bron

Eén **bron-markdown** per deck; daaruit maakt cedapress een HTML-deck, een pptx op de officiële Npuls-template,
of beide. Vervangt `clanna` (HTML) en `powerclaude` (pptx); hun renderers en checks zitten hier, gedrag gelijk.

```
bron.md  →  HTML-deck       (git, projectrepo)
         →  pptx / pdf      (SharePoint; projectrepo-README linkt)
```

`<cp>` = de map van deze skill ("Base directory"). **Vereist:** lees van `vormgever-npuls-huisstijl` alleen
`references/design-tokens.json` (palet, kleurrollen per achtergrond, tegelparen) en `references/presentaties.md`
(Npuls-regels voor decks; beheer Edwin), niet de hele SKILL; en per vorm `ontwerper-slides-html` en/of
`ontwerper-powerpoint` (algemene ontwerpregels). cedapress kopieert geen kleuren: de renderers lezen de tokens.

**Rollen en beheer** (gelijk in vormgever, ontwerper-powerpoint, ontwerper-slides-html en cedapress):

| Skill | Beheer | Wat erin hoort | Wat er niet in hoort |
|---|---|---|---|
| `vormgever-npuls-huisstijl` (incl. `design-tokens.json`, `references/presentaties.md` en het assetpakket `npuls-assets`) | Edwin | alles wat Npuls-specifiek is: palet, kleurrollen per achtergrond, tegelparen, fonts, logo's, vormen, illustraties, potx, deckstructuur (roze opening, afsluiter "Onderwijs bewegen.", CC BY-SA), label-pil, grafiekvolgorde | hoe je een goede slide maakt; renderercode |
| `ontwerper-powerpoint`, `ontwerper-slides-html` | Edwin | algemene ontwerpregels voor elk deck: één boodschap per slide, max. ~50 woorden, titel als bewering, minimale lettergrootte, afwisseling, contrast. Voor kleur: kies uit de rollen van de huisstijl | hexcodes, kleurlijsten, Npuls-namen |
| `cedapress` | Aslam | orkestreren en bouwen: `bron.md`, renderers, checks, `assets.lock`. Leest de tokens en `presentaties.md`, kopieert niets | eigen kleurtabellen of Npuls-regels |

Een Npuls-afspraak wijzigen = `design-tokens.json` of `presentaties.md` aanpassen (Edwin), daarna een assetrelease en de pin in `cedapress/assets.lock` ophogen (Aslam).

**Met dank aan Janna Berkhout (KIS):** de HTML-frame (engine, slide-varianten, componenten, ritme) komt uit haar
deck *"Welk open-source model kan mijn LLM-wiki het beste onderhouden?"*, via clanna. "clanna" blijft triggerwoord.

## Vaste regels

| Regel | Waarom |
|---|---|
| **`bron.md` is altijd verplicht** en wordt eerst geschreven; HTML en pptx komen er altijd uit | Eén waarheid. HTML of pptx nooit los bewerken; wijzigen = eerst `bron.md`, dan opnieuw bouwen |
| HTML draagt `<meta name="cedapress-bron">`, deck-spec draagt `bron:` = hash van `bron.md` | `check.mjs` en `build.mjs` falen als de output achterloopt op de bron |
| Npuls-assets alleen uit het assetpakket, versie in `assets.lock` | Eén bron; nooit meer `public/npuls` uit clidev-presentaties |
| Deck in de **projectrepo**: `presentaties/YYMMDD_onderwerp/`. Geen projectrepo: in de map van het onderwerp in de werkmap, anders in de werkmap zelf (stap 2). **Nooit** een worktree of nieuwe map op het hoogste niveau alleen voor een deck | Deck staat bij het project, of waar de gebruiker het verwacht en terugvindt; README-sectie "Presentaties" linkt |
| Binaire exports (pdf, pptx, gebundelde html) niet in git → SharePoint | Repo blijft klein; exports zijn altijd opnieuw te maken |
| Vaste CEDA-slides (Wie is CEDA, Wie zijn wij, Blijf in contact) zijn **optioneel**: de auteur kiest per deck met `vaste-slides: ja \| nee` in `bron.md`. Zijn ze er, dan als één blok vóór de afsluiter (Einddia) | Tekst van de slides ligt vast; de keuze niet. Past bij een extern publiek dat CEDA nog niet kent |
| **Nieuw deck: vanaf slide 2 een referentiedeck volgen** (`references/referentiedeck.md`): C *CEDA-keynote* voor CEDA of een product presenteren aan een breed publiek; B *CEDA ontwerpen* voor verhaal, visie en ontwerp; A *CEDA in 2027 prioriteren* voor werksessie, besluit en update. De titelslide volgt de bestaande instructies | Eén herkenbare CEDA-stijl: scheider per hoofdstuk, één illustratie per slide, bogen, één manier van nadruk per deck. Bij bijwerken: stijl van het bestaande deck aanhouden |
| Zakelijk, geen opvulling; elke bewering en elk cijfer tegen de bron getoetst vóór export | Geen LLM-fluff (sectiescheiders zonder inhoud, wervende ledes); tekst volgens `npuls-schrijfwijzer` |
| Niet "klaar" melden zonder check, qa/render en alle screenshots bekeken | Overloop, botsingen en lege vlakken zie je niet in de broncode |

## Werkwijze

### 1. Intake — vraag alleen wat ontbreekt

Ontbreekt het **onderwerp**: vraag dat eerst in gewone tekst ("Waar moet de presentatie over gaan, en wat moet het
publiek na afloop weten of doen?"). Stel daarna in **één AskUserQuestion-ronde** de vragen die nog open staan,
met deze opties (eerste = standaard als niemand antwoordt):

1. **Publiek:** CEDA-community/partners · bestuurders/management · docenten en onderwijsondersteuners · data-analisten/onderzoekers
2. **Doel:** informeren · overtuigen/besluit vragen · workshop/meedoen · update/voortgang
3. **Lengte:** middel (± 14 slides, 20 min) · kort (± 8 slides, 10 min) · lang (± 20 slides, 30+ min)
4. **Bronmateriaal:** geüploade bestanden/links · zelf op het web zoeken · alleen wat ik vertel

Vraag niets wat al in het verzoek staat. Is er niemand om te vragen: kies de standaarden, zeg welke je koos en ga door.
Verder, in hetzelfde bericht en alleen wat ontbreekt:

1. **Setting en duur** (publiek staat al hierboven)
2. **Kernboodschap** in één zin
3. **Vorm:** html, pptx of beide
4. **Fancy:** A sober, B huisstijl+ (standaard), C rijk — zie de ontwerper-skills
5. **Project** — bepaalt de repo. Bekende projecten: Uitnodigingsregel, Instroomprognose, Sectorale
   informatievoorziening, Samenwijzer, SkillsRadar, NKO, Open-onderwijsdata-chat, MCP en EduGenAI,
   Instellingsdata-chat, Synthetische data.
6. **Vaste CEDA-slides** (Wie is CEDA, Wie zijn wij, Blijf in contact): ja of nee, zet het in `bron.md` (`vaste-slides:`).
   Standaard ja bij een extern publiek dat CEDA nog niet kent, anders nee.

Plus: bronnen (lees ze zelf), spreker, datum. Een gevraagd aantal slides telt inhoudsslides.

### 2. Plek van het deck kiezen

Kies in deze volgorde:

1. **Er is een projectrepo voor het project** (lokaal `~/Projects/<repo>`, naam lijkt op het project, of `gh repo list cedanl --topic project`): `presentaties/YYMMDD_onderwerp/` in die repo.
2. **Geen projectrepo, wel een map voor het onderwerp in de werkmap** (bijvoorbeeld `mbo-digitaal/`): het deck komt in die map.
3. **Geen van beide:** het deck komt in de werkmap zelf (de root van de workspace).

Verder:
- Maak **nooit** een git-worktree of een nieuwe map op het hoogste niveau alleen voor een deck.
- Twijfel tussen 1 en 2: vraag het één keer.
- Staat het deck al in een repo (bijvoorbeeld `cedanl/.github/presentaties/`): werk het bij op die plek, of vraag eerst of het naar de onderwerpmap moet.
- De export (losse HTML of pdf) komt naast het deck, waar de gebruiker hem opent. Meld het pad als korte, kopieerbare opdracht in twee regels (eerst `cd <map>`, dan `open <bestand>`), niet als één lange regel.

### 3. Slideplan laten bevestigen

Bij een **nieuw** deck: kies met het doel uit de intake het referentiedeck in `references/referentiedeck.md`
(C *CEDA-keynote* bij CEDA of een product presenteren aan een breed publiek; B *CEDA ontwerpen* bij informeren of
overtuigen met een verhaal; A *CEDA in 2027 prioriteren* bij workshop, besluit of update) en bekijk het: C via
`references/referentiedeck-ceda-keynote.jpg`, B via `references/referentiedeck-ceda-ontwerpen.jpg`, A via het
`gh api`-commando daar.
Slide 1 is de titelslide volgens de bestaande instructies; vanaf slide 2 volgt het plan de opbouw en patronen van
de gekozen referentie (C: stap-scheiders, kaarten met gekleurde bovenrand, conclusieband; B: roze scheiders en
illustratietegel + tekst, inzicht- en HKW-slides; A: agenda, gekleurde scheiders, kaarten, kerncijfers, werkvormen).

Maak een **slideplan als tabel**: nr · patroon (referentiepatroon, bijv. `ref-c-kaarten`, `ref-b-tegel`) · label · titel met
accentdeel · kerninhoud. Noem boven de tabel welke referentie je volgt (ontwerpregels: `ontwerper-powerpoint` of `ontwerper-slides-html`). Vraag **één keer** of het klopt; verwerk de reactie. Zei de
gebruiker "doe maar", of is er niemand: ga door. Het bevestigde slideplan schrijf je in stap 4 in `bron.md`.

Verzin geen cijfers, namen of citaten: ontbreekt een cijfer, vraag ernaar of laat het kerncijfer-patroon weg.
Noteer per slide de bron in de sprekersnotities (en markeer wat afgeleid is).

### 4. Bron-markdown schrijven

Formaat: `references/bronformaat.md`. Schrijf `bron.md` (met het bevestigde slideplan), valideer:

```bash
python <cp>/scripts/parse_bron.py presentaties/YYMMDD_onderwerp/bron.md --check
python <cp>/scripts/parse_bron.py presentaties/YYMMDD_onderwerp/bron.md --vorm html   # of pptx: JSON per slide
```

### 5. Ontwerp toetsen

Lees `ontwerper-slides-html` / `ontwerper-powerpoint` en hun `references/regels.md` voor het gekozen
fancy-niveau. Pas de bron aan als een slide de regels niet haalt (te veel tekst → splitsen of naar Notes).

### 6. Renderen

Eenmalig: `npm install --prefix <cp>/renderers` (playwright-chromium, pptxgenjs). Assets: de renderers roepen
`vormgever-npuls-huisstijl/scripts/npuls_assets.py ensure` aan met de versie uit `assets.lock`; override met
env `NPULS_ASSETS_DIR`. Niet in het pakket: fonts (licentie; web via CDN in `npuls.css`, pptx via env
`NPULS_FONTS_DIR` naar de communicatiekit) en Voor de CEDA-teamfoto: env `CEDA_TEAMFOTO`, anders `ceda/teamfoto.png` in het pakket, anders `img/team-groep.png` in de deckmap.

**HTML** — componenten en slide-varianten: `references/html-componenten.md`; assets en illustraties:
`references/html-assets.md`; opbouw en patronen vanaf slide 2: `references/referentiedeck.md` (inclusief hoe je
klassen die alleen in de referentiedecks staan als apart `<style>`/`<script>`-blok toevoegt).

```bash
node <cp>/renderers/html/prepare.mjs presentaties/YYMMDD_onderwerp   # npuls-link, .gitignore, frame + bron-hash
```

Vul `YYMMDD_onderwerp.html` uit de bron: `{{…}}`-placeholders, inhoudsslides op `<!-- INHOUD -->`, notes als
HTML-commentaar boven de `<section>`, `::: html`-blokken als animatie/interactie. Raak de `<style>` en `<script>`
van het frame niet aan; extra's uit het referentiedeck komen in een apart blok `data-bron="referentiedeck"`. Bron later gewijzigd → HTML bijwerken, daarna `check.mjs … --stempel`.

**Deck delen vanuit git:** `npuls/` staat niet in git. De frame heeft daarom een terugval: ontbreekt `npuls/`, dan laadt het deck de huisstijl van jsDelivr (vaste versie uit `assets.lock`, in de meta `cedapress-npuls`; `prepare.mjs` houdt die bij). Zo toont het deck kleuren en beelden via htmlpreview (`https://htmlpreview.github.io/?<raw-github-url>`) of GitHub Pages. GitHubs eigen bestandsweergave toont altijd de broncode. Een los bestand zonder netwerk: `bundle.mjs` (faalt als een lokaal bestand ontbreekt: eerst `prepare.mjs`). Cooper Light zit niet in het pakket: Georgia als terugval.

**pptx** — slidetypes en velden: `references/pptx-slidetypes.md`. Start van
`<cp>/renderers/pptx/voorbeeld.deck.mjs` → `YYMMDD_onderwerp.deck.mjs` in de deckmap, met `bron:` =
`parse_bron.py bron.md --hash`. Fonts: `node <cp>/renderers/pptx/install-fonts.mjs --check` (installeren na akkoord).

### 7. Controleren — verplicht

```bash
node <cp>/renderers/html/check.mjs presentaties/YYMMDD_onderwerp/YYMMDD_onderwerp.html   # huisstijl + bron-hash + ontwerpregels
node <cp>/renderers/html/qa.mjs    presentaties/YYMMDD_onderwerp/YYMMDD_onderwerp.html   # screenshots 1920×1080 + 1366×768
node <cp>/renderers/pptx/build.mjs presentaties/YYMMDD_onderwerp/YYMMDD_onderwerp.deck.mjs   # spec-checks + bouw
node <cp>/renderers/pptx/render.mjs presentaties/YYMMDD_onderwerp/exports/YYMMDD_onderwerp.pptx
```

FOUT → oplossen (in de bron, dan output bijwerken). WAARSCHUWING met id (`[OSH-02]`) → regel opzoeken en
oplossen of bewust laten staan en melden. Bekijk **elke** screenshot/PNG met Read. Audit: elk cijfer en elke
bewering tegen de bronnen.

### 8. Exporteren en opslaan

```bash
node <cp>/renderers/html/bundle.mjs presentaties/YYMMDD_onderwerp/YYMMDD_onderwerp.html   # exports/…html, één bestand dat offline werkt; draait de offline-test zelf
node <cp>/renderers/html/qa.mjs     presentaties/YYMMDD_onderwerp/YYMMDD_onderwerp.html --pdf
node <cp>/renderers/pptx/render.mjs presentaties/YYMMDD_onderwerp/exports/YYMMDD_onderwerp.pptx --pdf
```

- **Gebundelde html:** bakt css, afbeeldingen, Font Awesome, GSAP en Plus Jakarta Sans (400 en 600, OFL) in; General Sans en Cooper Light niet (licentie ITF FFL 2.0 art. 03: insluiten mag alleen als het lettertype er niet uit te halen is, dus wel in pdf en pptx, niet in gedeelde html; General Sans alleen via local(), Georgia als fallback voor Cooper); een Mentimeter-embed blijft online. De eerste keer haalt `bundle.mjs` de webbestanden van de CDN's (daarna uit de cache `~/.cache/ceda/cedapress-web`). `qa.mjs <bestand> --offline` test het zonder netwerk en geeft een FOUT bij elk extern verzoek.
- **In git** (projectrepo): `bron.md`, de HTML, de deck-spec, `img/`. Niet: `npuls`, `exports/`.
- **SharePoint:** pdf, pptx, gebundelde html, per jaar en project (lokale OneDrive-sync; vraag het pad als het
  onbekend is). Upload via Graph API is nog niet beschikbaar.
- **README** van de projectrepo, sectie `## Presentaties` (aanmaken als die ontbreekt): één regel
  `- YYMMDD — titel — [bron](presentaties/YYMMDD_onderwerp/) · [pdf/pptx](<SharePoint-link>)`.
- Commit alleen als de gebruiker dat vraagt.

Meld: deckmap, uitkomst van check/qa/build/render, exports en waar ze staan. Bij pptx: ontvangers zonder
Npuls-fonts zien Calibri; stuur de PDF mee.

### 9. Bijwerken

- Inhoud wijzigen = eerst `bron.md`, dan HTML/spec bijwerken en opnieuw checken.
- Een in PowerPoint bewerkte pptx terugzetten naar `bron.md` kan nog niet (backlog cedanl/.github#130). Neem
  zulke wijzigingen met de hand over in `bron.md` en bouw opnieuw.
- Een pptx van buiten cedapress (geen meta, geen bron) klein aanpassen: `python <cp>/renderers/pptx/edit.py`
  (dump, replace, beeldmerk, media, kloon, importeer, verplaatst, verwijder; zie de docstring). Wil de gebruiker
  dat deck verder onderhouden → eerst een `bron.md` uit `edit.py dump --notes` maken.

## Bestanden

- `assets.lock` — enige plek met de versie van het Npuls-assetpakket
- `references/bronformaat.md` — lees altijd vóór je `bron.md` schrijft
- `references/referentiedeck.md` — lees bij elk nieuw deck vóór het slideplan: welke referentie (A, B of C), patronen vanaf slide 2 en vertaling naar het frame
- `references/referentiedeck-ceda-keynote.jpg` — overzicht van de kernslides van referentie C (bekijken met Read)
- `references/referentiedeck-ceda-ontwerpen.jpg` — overzicht van de kernslides van referentie B (bekijken met Read)
- `references/html-componenten.md`, `references/html-assets.md` — lees bij de HTML-route
- `references/pptx-slidetypes.md` — lees bij de pptx-route
- `scripts/parse_bron.py` — draaien: valideren, splitsen per vorm, hash; test: `python -m unittest <cp>/scripts/test_parse_bron.py`
- `scripts/test_parse_bron.py` — tests van de parser
- `renderers/html/` — `frame.html`, `prepare.mjs`, `check.mjs`, `qa.mjs`, `bundle.mjs` (uit clanna)
- `renderers/pptx/` — `build.mjs`, `build_potx.py`, `render.mjs`, `edit.py`, `install-fonts.mjs`, `lib/`, `voorbeeld.deck.mjs` (uit powerclaude)
- `renderers/lib/` — assetpakket vinden (`npuls-assets.mjs`, `npuls_assets_path.py`), bron-hash (`bron.mjs`), node-afhankelijkheden (`deps.mjs`), `design-tokens.json` van vormgever inlezen (`design-tokens.mjs`; env `NPULS_DESIGN_TOKENS` overschrijft het pad)
- `examples/261119_voorbeeld/` — klein voorbeelddeck (bron + HTML) om de renderers te testen

## Veelgemaakte fouten

| Symptoom | Oplossing |
|---|---|
| `HTML loopt achter op bron.md` | HTML bijwerken uit de bron, dan `check.mjs … --stempel` |
| `deck-spec loopt achter op bron.md` | Spec bijwerken, `bron:` op de nieuwe hash zetten |
| `bundle.mjs`: `lokaal bestand ontbreekt` | `prepare.mjs <deckmap>` draaien, dan opnieuw bundelen |
| `map npuls/ naast het deck ontbreekt` / koppen in systeemfont | `prepare.mjs <deckmap>` draaien; controleer `NPULS_ASSETS_DIR` of het assetpakket |
| `playwright-chromium niet gevonden` | `npm install --prefix <cp>/renderers` |
| Calibri of dubbele woorden in de pptx-PNG's | Fonts niet geïnstalleerd: `install-fonts.mjs`, PowerPoint herstarten |
| Inhoud onder de navigatiebalk op 1366×768 | Minder tekst, `g4` → `g3`, of splitsen (in de bron) |
| Render faalt op macOS/Linux | LibreOffice en poppler (`pdftoppm`) installeren |
