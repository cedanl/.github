---
name: npuls-deck
description: "Animatierijk Reveal.js-deck in Npuls/CEDA-huisstijl: GSAP-animaties, D3-grafieken, hover-uitleg en live notities, offline in één map met sprekerstekst. Gebruik bij een expliciete vraag om een Reveal.js- of animatiedeck, of /npuls-deck. LET OP — de standaardroute voor een presentatie of slides in Npuls-huisstijl is `cedapress`."
allowed-tools: Read Write Edit Bash Glob Grep
compatibility: Requires python 3; screenshotcontrole via headless Firefox; zip via python 3. Alle libraries zitten offline in assets/starter/lib.
metadata:
  ceda-id: ceda.npuls-deck
  ceda-version: "0.1.0"
  ceda-type: workflow
  ceda-subtype: ""
  ceda-origin: own
  ceda-upstream: ""
  ceda-source: self
  ceda-activation: command
  ceda-binding: default
  ceda-execution: inline
  ceda-scope: org
  ceda-verifies: observable
---

# Npuls-deck

Je bouwt een presentatie die eruitziet als een ontworpen product, geen standaarddia's. Het eindproduct bestaat uit drie onderdelen:

1. Een **map** met `index.html` + `lib/`. Die werkt offline, zonder externe verbindingen, en opent door te dubbelklikken.
2. Een **sprekerstekst** als losse HTML.
3. Een **zip** om te delen.

## Bronbestanden

Lees de bestanden op het moment dat je ze nodig hebt:

| Bestand | Wanneer |
|---------|---------|
| `references/layouts.md` | **Altijd eerst.** Catalogus van de 14 starter-layouts, met wanneer je welke kiest, en hoe je een nieuwe layout maakt. |
| `references/schrijven.md` | Vóór je tekst schrijft: titels, toon, verhaalopbouw, sprekerstekst. |
| `references/thema.md` | Vóór je kleuren, typografie, vormen of het beeldmerk aanraakt. |
| `references/techniek.md` | Vóór je HTML/CSS/JS bewerkt. Behandelt de slide-anatomie, `.a`, hooks, `npChart`, de tooltip, `?shot`, de controle en de valkuilen. |
| `references/libraries.md` | Als je een library wilt toevoegen of bijwerken, of iemand naar licenties vraagt. |
| `assets/starter/` | De template: `index.html` (14 layouts met plaatshoudertekst) + `lib/`. |
| `assets/sprekerstekst-template.html` | De template voor de sprekerstekst. |
| `scripts/shoot.sh` | Screenshots ter controle. |
| `scripts/zip_deck.py` | Maakt de zip. |

## Werkwijze

1. **Intake.** Stel vast:
   - het onderwerp en het doel (wat moet het publiek na afloop weten, vinden of doen?);
   - het publiek;
   - de datum, de duur en de sprekers;
   - welk bronmateriaal er is (repo, documenten, cijfers).

   Vraag alleen wat je niet uit het gesprek of het bronmateriaal kunt halen. Wat ontbreekt, wordt een zichtbare plaatshouder `[[…]]`.
2. **Verhaallijn eerst.** Schrijf in de terminal per slide een regel: nr · layout · titel · kernboodschap. Laat die lijst kort goedkeuren als het deck meer dan ~8 slides heeft. Zie `schrijven.md`.
3. **Kopieer de starter** naar `~/Downloads/<naam>-presentatie/` (of de map die de gebruiker noemt). Kopieer `lib/` altijd mee.
4. **Bouw de slides.**
   - Dupliceer, herschik of verwijder `<section>`-blokken uit de starter.
   - Heb je een layout nodig die niet in de starter zit? Bouw hem volgens "Nieuwe layout maken" in `layouts.md`.
   - Pas de titel in `<title>`, de footertekst, de brandrow en de slot-slide aan.
5. **Controleer.**
   - Draai `scripts/shoot.sh <map>` en bekijk **elke** PNG.
   - Let op tekst die overloopt, een los woord op de laatste regel van een titel, overlap, lege grafieken, contrast en het label "illustratief".
   - Herhaal tot elke slide klopt.
   - Test hover-elementen apart (zie `techniek.md`).
6. **Sprekerstekst.** Vul `assets/sprekerstekst-template.html` in. Per slide schrijf je Kern, Zeg, Doen en Overgang, met dezelfde nummering als het deck.
7. **Opleveren.**
   - Draai `python3 scripts/zip_deck.py <map>`.
   - Open het deck met `xdg-open` (Linux), `open` (macOS) of `start` (Windows).
   - Meld welke plaatshouders nog openstaan.

## Harde regels

- **Offline en veilig.** Gebruik geen CDN, geen Google Fonts en geen externe afbeeldingen of scripts. Alles staat in `lib/`. Controleer dat met `grep -nE 'https?://' index.html`; daar mogen alleen tekst en `xmlns`-regels uitkomen.
- **Alleen huisstijltokens.** Gebruik de kleuren uit `thema.md` en verzin geen nieuwe hex-codes.
- **Het beeldmerk is het nagemeten Npuls-beeldmerk** (JS, `#mark`). Benader het niet zelf.
- **Illustratief is zichtbaar illustratief.** Verzonnen of demo-cijfers krijgen `tag-illu`. Zet nooit echte namen bij verzonnen cijfers zonder dat erbij te zeggen.
- **Elke animatie respecteert `?shot`.** Zonder `?shot` werkt de screenshotcontrole niet meer.
- **Speaker notes (`<aside class="notes">`, toets S) zijn zichtbaar voor iedereen die het bestand heeft.** Zet er niets in wat het publiek niet mag lezen.
- **Toon.** Spreek mensen aan met "je" of "we" en gebruik geen "u/uw". Schrijf samenwerkend, nooit "wij tegen jullie". Wees eerlijk over onzekerheid en beperkingen. Zie `schrijven.md`.

## Relatie tot andere skills

- `cedapress`: de standaardroute voor CEDA-decks (HTML en pptx uit één bron). Kies `npuls-deck` alleen als het deck animatierijk moet zijn (GSAP, bewegende grafieken, live notities) en een bewerkbare pptx niet nodig is.
- `vormgever-npuls-huisstijl`: de canonieke design-tokens. Deze skill gebruikt dezelfde waarden.
- `build-marp-deck`: voor een Marp-deck.
