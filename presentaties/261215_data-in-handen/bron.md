---
titel: Wie heeft jouw data in handen?
project: Sectorale informatievoorziening
publiek: informatiemanagers, architecten, bestuur en bedrijfsvoering in het mbo; 15 tot 25 deelnemers, workshop van 45 minuten
kernboodschap: Elke mbo-instelling leest de DUO-bestanden zelf; teken wie data en kennis van die keten in handen heeft, en zie waar open CEDA-bouwstenen de afhankelijkheid verkleinen
vorm: html
fancy: B
duur: 45
spreker: CEDA (1 facilitator + 1 tafelhulp)
datum: 2026-12-15
vaste-slides: nee
bronnen: workshopbeschrijving "CEDA-workshop 1: Wie heeft jouw data in handen?" (1 december 2026), https://github.com/cedanl/sectorale-informatievoorziening (README, docs/duo-bestanden.md, docs/richting.md), https://github.com/cedanl/mbo-bekostiging-bestanden (README, docs, demodata), https://github.com/cedanl/staat-van-onderwijsinstelling-mbo (README, src/staat_mbo/definities.py), PvE mbo-instellingen versie 4.9 (bijlage 7), presentatie "MBO en HO: wat is er mogelijk met de bekostigingsbestanden?" (21 september 2026), https://mbodigitaal.nl/themadag-digitale-autonomie-15-december-2026/
---

## Slide 1 — Wie heeft jouw data in handen?
type: titel
Kicker: CEDA-workshop · Themadag digitale autonomie in het mbo
Lede: De keten van de DUO-bestanden, van registratieoverzicht tot dashboard
Sub: 15 december 2026 · Woerden
Notes: Welkom; stel facilitator en tafelhulp voor. Alle tafels tekenen vandaag dezelfde keten: de DUO-bestanden waarmee een mbo-instelling studiesucces volgt. Bron: workshopbeschrijving, projectrepo sectorale-informatievoorziening.

## Slide 2 — Vandaag: één keten, **één kaart per tafel**
type: agenda
label: Doel en agenda · 40 min
Uitkomst: per tafel een ingevulde ketenkaart met de drie kwetsbaarste plekken, en zicht op welke CEDA-bouwsteen daar helpt.
- 0–6 · Het probleem, en wie CEDA is · plenair · 6 min
- 6–10 · De keten van RO tot dashboard en het canvas · plenair · 4 min
- 10–25 · Canvas invullen · tafelgroepen van 5 · 15 min
- 25–36 · Wat CEDA bouwt voor de keten · plenair · 11 min
- 36–40 · Afsluiten · plenair · 4 min
Notes: Patroon ref-a-agenda. Het programma duurt 40 minuten; de sessie 45. De 5 minuten zijn buffer voor uitloop (meestal bij het invullen).

## Slide 3 — Gemaakt voor DUO, **niet voor analyse**
type: split
deel: Aanleiding
label: Het probleem · 6 min
Links: regels uit een registratieoverzicht (nepdata uit de demodata van mbo-bekostiging-bestanden):
VLP|27DV|2024-07-31|2026-03-24|2026-03-25
PER|BSN1||1987-11-23|V
ISG|BSN1||C3|2023-01-30|2025-01-29|2025-01-16|08
ISP|BSN1||C3|2023-01-30|25655|BBL||J||100A501|101X591||
BPV|BSN1||C3|C1|2023-01-07|2023-02-01|2025-01-29|2024-08-30|2163|…
DIP|BSN1||8286771|25655|2025-01-16||J|C3|100A501
- Elke regel is een record: persoon, inschrijving, stage, diploma. Codes staan er zonder uitleg.
- De uitleg staat in het PvE van DUO: een pdf die vaak verandert.
- Elke instelling leert dit apart lezen, met eigen definities.
Rechts: pagina 188 uit het PvE mbo-instellingen (versie 4.9), bijlage 7: velden van het registratieoverzicht. Onderschrift: PvE mbo-instellingen: 229 pagina's, 19 versies sinds 2019.
Notes: Bron RO-regels: data/01-raw/demo/h15/RO_27DV_20240731_20260324.csv in mbo-bekostiging-bestanden (verzonnen data; BSN1 is geen echt nummer). Opbouw van het RO (VLP, PER, ISG, ISP, BPV, DIP, sluitrecord SLR): bijlage A.2 van de presentatie "MBO en HO: wat is er mogelijk met de bekostigingsbestanden?". Pagina uit het PvE: bestandsbeschrijving_beknopt.pdf in mbo-bekostiging-bestanden (uittreksel van PvE mbo-instellingen versie 4.9). "19 versies sinds 2019": docs/richting.md in sectorale-informatievoorziening, geteld bij versie 4.8.3. Vertel: dit is wat een instelling van DUO krijgt. Een tool of een collega moet het eerst leren lezen.

## Slide 4 — Studiesucces vraagt **meer dan één RO**
type: kaarten
deel: Aanleiding
label: Het probleem
- Eén RO: maximaal 2 jaar. Je kiest de periode bij het aanvragen in Mijn DUO.
- Studiesucces kijkt verder terug: diploma's en inschrijvingen van jaren geleden tellen mee.
- Dus stapelen: iemand moet de RO's opvragen, bewaren en aan elkaar plakken.
Notitie: Hbo en wo krijgen met 1cijferHO de hele historie in één bestand. Het mbo niet.
Notes: Bron: docs/duo-bestanden.md (RO: selectieperiode van maximaal 2 jaar) en README staat-van-onderwijsinstelling-mbo en src/staat_mbo/definities.py. Achtergrond, niet op de slide: het diplomaresultaat telt diploma's uit het jaartijdvak of de vijf jaar ervoor; bij het startersresultaat is een student nieuw als hij op geen van de zes voorgaande 1 oktobers ingeschreven was. Met minder dan zes jaar historie meldt Staat MBO dat die cijfers onvolledig zijn; de README raadt 5 RO's aan (ongeveer 10 jaar). Noem geen vast aantal RO's: het hangt af van welk cijfer en welk jaar.

## Slide 5 — Wie is CEDA
type: vast-wie-is-ceda
deel: Aanleiding
label: Wie is CEDA
Centre of Educational Data Analytics. Eén team binnen Npuls. Van ruwe data tot AI-toepassing, open source.
- Data, analytics en generatieve AI in één keten
- Altijd in co-creatie met mbo, hbo en wo
- Open source, voor elke instelling
Notes: Vaste CEDA-slide (tekst niet aanpassen), hier na het probleem in plaats van aan het eind. Kort: wie we zijn; wat we voor de DUO-bestanden doen komt in deel 3.

## Slide 6 — Eén keten voor alle tafels
type: scheider
deel: Keten
label: Deel 1
Lede: Van registratieoverzicht tot studiesuccesdashboard.
Notes: Patroon ref-a-scheider (s-groen). Iedere tafel vult dezelfde keten in, voor de eigen instelling; zo zijn de kaarten te vergelijken.

## Slide 7 — Zes schakels **van RO tot dashboard**
type: keten
deel: Keten
label: Keten · 4 min
Bron: RO en TBG-i uit Mijn DUO → Opslag: meerdere RO's, jaren terug → Bewerking: inlezen, decoderen, controleren, stapelen → Analyse: jaar-, diploma- en startersresultaat → Presentatie: dashboard → Gebruik: opleiding en bestuur.
Per schakel de vraag: wie heeft de data en de kennis?
Notes: Bron: README sectorale-informatievoorziening (informatiestroom mbo: RO en TBG-i via inschrijvingshistorie, decoderen, controleren, RO's stapelen, naar Staat van de Onderwijsinstelling MBO) en docs/duo-bestanden.md (RO via Mijn DUO, klaar de volgende werkdag; TBG-i drie weken beschikbaar). De drie indicatoren komen uit de Regeling studiesucces mbo (README staat-van-onderwijsinstelling-mbo). "Gebruik: opleiding en bestuur" is afgeleid.

## Slide 8 — Per schakel: wie heeft het in handen, en **wat als die wegvalt**?
type: stappen
deel: Keten
label: Het canvas
1. Wie beheert het? Een team, een leverancier of één persoon. Voor data en voor kennis.
2. Wat gebeurt er als die wegvalt? Schrijf het gevolg erbij.
Kaart: drie gevolgen — Stil: het cijfer komt niet · Blind: het cijfer komt wel, maar niemand kan het uitleggen of narekenen · Vast: overstappen kan alleen door opnieuw te beginnen.
Notes: Canvas op A3: zes schakels (kolommen), twee rijen (data, kennis). Per vakje: wie, en welk gevolg bij uitval (stil, blind, vast, of geen). De gevolgen vervangen de inschatting in dagen: wat uitval kost hangt niet af van de tijd, maar van wat er misgaat. Eén persoon geeft vaak stil of blind, een leverancier blind of vast, een gesloten formaat of tool vast.

## Slide 9 — Teken de keten van jouw instelling
type: scheider
deel: Aan tafel
label: Deel 2
Lede: 15 minuten, tafels van vijf, dezelfde keten.
Notes: Patroon ref-a-scheider (s-oranje). Mensen van dezelfde instelling mogen samen aan een tafel; dan wordt de kaart concreter. Gemengde tafel: kies samen één instelling.

## Slide 10 — Vul het canvas voor **jullie RO-keten**
type: werkvorm
deel: Aan tafel
label: Aan tafel · 15 min
Timer: 15 min
- Data: wie vraagt de registratieoverzichten op, en waar staan ze?
- Kennis: wie weet hoe het diplomaresultaat wordt berekend?
- Omcirkel: jullie drie kwetsbaarste vakjes.
Notes: Patroon ref-a-werkvorm. Hulpvragen per rij; afgeleid uit de keten op slide 7. Na 8 minuten: "zit je al bij de bewerking?". Laatste 2 minuten: drie vakjes omcirkelen, de belofte uit de carrouselpitch. Buffer van 5 minuten mag hier in.

## Slide 11 — Waar helpt open source in de keten?
type: scheider
deel: Oplossingen
label: Deel 3
Lede: Jullie kwetsbaarste vakjes naast de CEDA-producten.
Notes: Patroon ref-a-scheider (s-blauw). Laat 2 of 3 tafels kort hun omcirkelde vakjes noemen.

## Slide 12 — CEDA maakt de DUO-bestanden **bruikbaar**
type: kaarten
deel: Oplossingen
label: Wat CEDA doet
- Open source tools: lezen de DUO-bestanden in en maken er cijfers over studiesucces en bekostiging van.
- Vaste definities: gedocumenteerd, dus cijfers zijn te vergelijken tussen instellingen.
- Op je eigen computer: er gaan geen gegevens naar CEDA of naar een server.
Notes: Opent deel 3: van de keten naar wat CEDA bouwt. Bron: README sectorale-informatievoorziening ("Wat we doen", "Hoe de tools met gegevens omgaan"). Cijfers zijn indicatief, geen officiële cijfers van DUO of de Inspectie.

## Slide 13 — Voor bijna elke schakel is er **een open bouwsteen**
type: tabel
deel: Oplossingen
label: CEDA-producten
- Bron: welke bestanden, wat erin staat, waar je ze haalt · sectorale-informatievoorziening · stil
- Bron: elk veld en elke code beschreven · documentatie mbo-bekostiging-bestanden · blind
- Opslag: geen product, bewaren blijft bij de instelling · — · —
- Bewerking: inlezen, decoderen, controleren, stapelen · mbo-bekostiging-bestanden · stil, vast
- Analyse: jaar-, diploma- en startersresultaat volgens de regeling · Staat van de Onderwijsinstelling MBO · blind
- Presentatie: dashboards voor studiesucces en bekostiging · Staat MBO, mbo-bekostiging-bestanden · vast
- Kennis: open code, documentatie, demodata · github.com/cedanl · stil, blind
Notes: Bron: README's van de drie repo's. Bron-schakel: docs/duo-bestanden.md (sectorale-informatievoorziening) geeft per bestand inhoud, periode en waar je het ophaalt; de veldbeschrijvingen per recordtype staan in de documentatie van mbo-bekostiging-bestanden (cedanl.github.io/mbo-bekostiging-bestanden). Opslag: geen enkele tool bewaart de RO's; mbo-bekostiging-bestanden bewaart wel elke verwerkte levering als tabel op de eigen computer. Bewerking: Staat MBO roept mbo-bekostiging-bestanden aan om bestanden in te lezen en te controleren (src/staat_mbo/bron.py). Analyse: het dashboard van mbo-bekostiging-bestanden toont een benadering van jaar- en diplomaresultaat; Staat MBO volgt de regeling. Gebruik is geen CEDA-product: dat blijft van de instelling. Kolom "Helpt tegen" verwijst naar de gevolgen op het canvas: stil (het cijfer komt niet), blind (niemand kan het uitleggen of narekenen), vast (overstappen kan alleen door opnieuw te beginnen). Afgeleid: een tweede persoon kan bestanden opvragen met het overzicht (stil); veldbeschrijving en openbare definities maken narekenen mogelijk (blind); open code in plaats van een script van één collega of een gesloten tool (stil, vast); dashboard op de eigen computer in plaats van een leveranciersportaal (vast).

## Slide 14 — De DUO-bestanden, **beschreven**
type: product
deel: Oplossingen
label: Bron
- Overzicht: wat er in elk bestand staat en waar je het ophaalt.
- Detail: elk veld en elke code van RO, TBG-i en GRONDSLAG IP.
Lost op: je hoeft niet in het PvE te zoeken wat een veld betekent (blind).
Link: github.com/cedanl/sectorale-informatievoorziening → docs/duo-bestanden.md (QR)
Beeld: screenshot van docs/duo-bestanden.md (sectie Registratieoverzicht) en van de veldbeschrijving van het ISG-record in de documentatie van mbo-bekostiging-bestanden.
Notes: Bron: docs/duo-bestanden.md en cedanl.github.io/mbo-bekostiging-bestanden/recordtypes/isg/ (screenshots 9 december 2026). Vertel: wie de RO voor het eerst opent, hoeft niet in het PvE te zoeken. De QR-code gaat naar het overzicht; daar staan de links naar de details.

## Slide 15 — mbo-bekostiging-bestanden **maakt de ruwe bestanden werkbaar**
type: product
deel: Oplossingen
label: Bewerking · Presentatie
- Leest RO, TBG-i en GRONDSLAG IP in, vertaalt codes en controleert elk bestand.
- Stapelt de leveringen tot één datamodel, met een dashboard erbij.
Lost op: het inlezen hangt niet meer af van één collega of een gesloten tool (stil, vast).
Link: github.com/cedanl/mbo-bekostiging-bestanden (QR)
Beeld: screenshot van het dashboard, tab Bekostiging, met demodata.
Notes: Bron: README mbo-bekostiging-bestanden. Screenshot: de app gedraaid met de demodata uit de repo (9 december 2026); de getallen zijn verzonnen. Draait lokaal, niet gehost. Persoonsgegevens worden standaard gepseudonimiseerd. Staat MBO gebruikt deze tool onder de motorkap.

## Slide 16 — Staat van de Onderwijsinstelling MBO **rekent studiesucces na**
type: product
deel: Oplossingen
label: Analyse · Presentatie
- Jaar-, diploma- en startersresultaat volgens de Regeling studiesucces mbo.
- Cohorten en loopbanen: wie stapelt, wisselt of uitvalt.
- Indicatief, geen oordeel. Work in progress.
Lost op: je kunt narekenen hoe elk cijfer ontstaat (blind).
Link: github.com/cedanl/staat-van-onderwijsinstelling-mbo (QR)
Beeld: screenshot van de pagina Studiesucces, met demodata.
Notes: Bron: README staat-van-onderwijsinstelling-mbo. Het product is in ontwikkeling; we werken eraan met instellingen. Screenshot: docs/vergelijking-ho-mbo/screenshots/MBO_dashboard_studiesucces.png in de repo, demodata. Installeren met uv, starten met smbo dashboard; bestanden blijven op de eigen computer.

## Slide 17 — Je kaart is **het begin**
type: kaarten
deel: Afsluiten
label: Afsluiten · 4 min
- Probeer het: elke tool heeft demodata, je kunt hem bekijken zonder echte gegevens.
- Quickscan: leg je kaart naast de quickscan digitale soevereiniteit.
- Sectorbeeld: met toestemming fotograferen we de kaarten; de kwetsbaarste vakjes gaan in een verslag voor MBO Digitaal.
Voet: github.com/cedanl/sectorale-informatievoorziening (QR) · ceda@surf.nl
Notes: Bron: README (demodata, contact), workshopbeschrijving (opbrengst, handout met QR-code). De QR-code gaat naar de projectpagina met alle producten.

## Slide 18 — Onderwijs bewegen.
type: eind
Notes: Einddia met CC BY-SA. Bedank de deelnemers; kaarten blijven op tafel liggen voor de foto.
