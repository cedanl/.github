# Referentiedecks (cedapress)

Elk **nieuw** deck volgt vanaf slide 2 een van de drie referentiedecks hieronder. De **titelslide valt hierbuiten**:
die volgt de bestaande instructies (frame, `s-roze lay-titel`, `presentaties.md`). Een bestaand deck bijwerken =
de stijl van dat deck aanhouden.

| Doel van het deck (intake) | Referentie | Karakter |
|---|---|---|
| CEDA, een project of tool presenteren aan een breed of extern publiek; keynote, evenement, Npuls-dag, kort (± 15 min) | **C — CEDA-keynote** | Helder en licht: witte slides, kaarten met gekleurde bovenrand, conclusieband onderaan, verzadigde stap-scheiders |
| Informeren met een verhaal, visie, ontwerp of concept; overtuigen | **B — CEDA ontwerpen** | Rustig en redactioneel: veel wit, één illustratie per slide, lopende tekst, grote scheiders |
| Workshop/meedoen, besluit vragen, update/voortgang, data en planning | **A — CEDA in 2027 prioriteren** | Dicht en geordend: kaarten, tabellen, kerncijfers, werkvormen met timer |

Twijfel of een gemengd deck: kies één referentie voor de opbouw, scheiders en typografie, en leen alleen losse
patronen uit een andere (bijv. een A-werkvorm of C-keten in een B-deck). Noem in het slideplan welke referentie je
volgt.

**Gedeelde regels (A, B en C):**
- **Eén boodschap per slide**; elk hoofdstuk opent met een eigen scheider (A: gekleurd met illustratie, B: lichtroze
  met alleen een titel, C: verzadigd met `STAP n`).
- **Bogen rechtsonder** (`<div class="deco bogen"></div>`) op witte en lichte inhoudsslides (B, C), oranje op wit,
  zwart op geel/oranje, wit op blauw. Navigatie blijft linksonder.
- **Nadruk op één manier per deck:** A kleurt het kernwoord (`.hl`), B maakt het vet in een lichte titel, C maakt
  sleutelwoorden in de tekst blauw-vet en in de conclusieband geel-vet. Niet mengen.
- **Illustraties alleen uit het assetpakket** (`npuls/illustraties/`), één per slide, nooit als achtergrond. Foto's
  (team, sessies) mogen in C, in een afgeronde kader.
- **Bewering in de slide:** staat de titel als onderwerp (B, C), dan draagt de subregel, de kop van de tekst of de
  conclusieband de bewering. Een slide zonder bewering is opvulling.
- **Sprekersnotities** boven elke `<section>`: `<!-- ========== N. NAAM ========== Notities: … -->`, met achtergrond,
  bronnen en wat afgeleid is.
- **Afsluiter** volgens de bestaande instructies (Einddia, CC BY-SA). B laat zien dat de licentieregel de
  referentietitel van het deck noemt: "Maak bij gebruik … vermelding van: <reeks>: <deck>. Utrecht: Npuls." C zet er
  een "Tot slot · Vragen?"-slide vóór.

---

## C — CEDA-keynote (presentatie over CEDA of een product, breed publiek)

*CEDA — Eén keten, van ruwe data tot AI-toepassing*, Corneel den Hartogh (en Edwin Lieftink), twee versies:
Npuls-dag 24 juni 2026 (17 slides) en 8 september 2026 (14 slides). Gemaakt in Slidev (clidev).

- Pdf's: `exports/20260624_CEDA_Npuls_dag.pdf` en `exports/20260908_CEDA.pdf` in `cedanl/clidev-presentaties`
- Bron (markdown met `np-*`-klassen): `260624_ceda.md` en `260908_ceda.md`, CSS in `style.css`, zelfde repo:

```bash
gh api repos/cedanl/clidev-presentaties/contents/260908_ceda.md -H "Accept: application/vnd.github.raw"
```

Overzicht van de kernslides: `references/referentiedeck-ceda-keynote.jpg` (N = Npuls-dag, S = september;
nummer = slide). **Bekijk dat beeld met Read vóór het slideplan.**

### Patronen (slide 2 en verder)

| Slide(s) | Patroon | Hoe |
|---|---|---|
| N2 | **Wie zijn wij** (`ref-c-wij`) | Groepsfoto links in een afgeronde kader; rechts de sprekers met een gekleurde initiaal-cirkel (blauw, oranje), naam blauw-vet, rol grijs; onder de namen een conclusieband met de missie in één zin |
| N3 | **Portretten** (`ref-c-portretten`) | Kop + subregel, daaronder 2 rijen vierkante, afgeronde portretfoto's, gecentreerd. Geen namen op de slide (in notes) |
| N5 / S2 | **Citaat + tegenstelling** (`ref-c-citaat`) | Gecentreerde kicker (`WAAROM DIT ERTOE DOET`), het citaat in Cooper (secundaire font), blauw, groot; daaronder twee kaarten naast elkaar: de ongewenste route (oranje bovenrand) tegenover de gewenste (groene bovenrand), elk kop + één zin |
| N6 / S3 | **Probleem + antwoord** (`ref-c-antwoord`) | Links 3 bullets (blauwe vierkante bullets, sleutelwoorden blauw-vet), rechts een kaart "Ons antwoord" met kop en 1–2 zinnen; onderaan de conclusieband |
| N7 / S4 | **Keten** (`ref-c-keten`) | 3 kleine stapkaarten (blauw, oranje, groen bovenrand; naam in de kleur, één regel uitleg grijs) met pijlen ertussen; eronder een volle-breedte regel met groen vinkje voor wat dwars door de keten loopt ("Werkwijze & tools") |
| N8, N10, N12 / S5, S7 | **Stap-scheider** (`ref-c-stap`) | Verzadigd (`s-geel` stap 1, `s-oranje` stap 2, `s-blauw` stap 3), alles gecentreerd: kicker `STAP n`, grote titel, één subregel. Volgorde en kleur volgen de keten. Bogen in contrast |
| N9, N11 / S6, S8, S13 | **Kaarten met pil** (`ref-c-kaarten`) | Kop + grijze subregel, daaronder 2–3 witte kaarten met een gekleurde bovenrand (4px) en een pil in dezelfde kleur (`Snel`, `Studentprognose`, `Demo straks`), kop, 1–2 zinnen; namen van partners blauw-vet. Onderaan de conclusieband |
| S12 | **Genummerde kaarten** (`ref-c-genummerd`) | Als `ref-c-kaarten`, maar met een gekleurd nummerrondje (1, 2) in plaats van een pil; voor "volgende stappen" |
| S9 | **Live demo** (`ref-c-demo`) | Gecentreerd: kicker `LIVE`, titel "Demo: …", subregel, één illustratie in het midden (`gesprek` of vergelijkbaar). Geen bogen nodig bij een grote illustratie |
| S11 | **Fotocollage** (`ref-c-collage`) | 4–6 foto's van sessies in een raster binnen een lichtroze, afgeronde kader; onderaan de conclusieband |
| S14 | **Tot slot** (`ref-c-slot`) | Gecentreerd: kicker `TOT SLOT`, "Vragen?", subregel met waar je de sprekers vindt, illustratie (`team-rond-idee`) |

### Stijlregels C

- **Opbouw:** wie zijn wij → waarom (citaat) → probleem + antwoord → keten in stappen → per stap een scheider en
  1–2 kaartenslides → werkwijze → wat instellingen al doen → volgende stap → wij staan niet alleen → tot slot.
- **Inhoudsslides wit,** links uitgelijnd: titel in oranje (kort onderwerp: "Het dataprobleem", "1CijferHO Tool"),
  direct eronder een grijze subregel van één zin met de bewering. Geen kicker-pil op inhoudsslides; een kicker alleen
  op gecentreerde slides (citaat, demo, slot, stap).
- **Kaarten:** wit, dunne grijze rand, afgerond, gekleurde bovenrand (blauw, oranje, groen afwisselend), kop in
  donkerblauw, tekst grijs en klein. 2 of 3 naast elkaar, nooit 4+.
- **Conclusieband:** op bijna elke inhoudsslide onderaan een afgeronde band over de breedte met een verloop van blauw
  naar oranje, witte tekst, gecentreerd, één zin, het kernwoord geel-vet. Dat is de "dus" van de slide.
- **Sleutelwoorden** in lopende tekst en bullets blauw-vet; bullets zijn kleine blauwe vierkantjes. Hooguit 3 per
  alinea.
- **Weinig tekst:** ± 30–50 woorden per slide buiten de band; een kaart heeft 1–2 zinnen.
- **Herbruikbaar:** C is een vaste verhaallijn over CEDA. Voor een nieuw publiek pas je slides aan of laat je ze weg
  (N2–N4 alleen bij een publiek dat het team niet kent), maar je houdt de volgorde.

---

## B — CEDA ontwerpen (verhaal, visie, ontwerp)

*CEDA ontwerpen — AI en data waarde(n)vol inzetten*, Corneel den Hartogh en Edwin Lieftink, november 2026, 30 slides.
Alleen als pdf (niet online). Overzicht van de kernslides: `references/referentiedeck-ceda-ontwerpen.jpg`
(slidenummers linksonder): **bekijk dat beeld met Read vóór het slideplan.**

### Patronen (slide 2 en verder)

| Slide(s) | Patroon | Hoe |
|---|---|---|
| 2, 6, 10, 21, 24 | **Scheider** (`ref-b-scheider`) | `s-lroze`, alleen een grote `h1` over 2–3 regels, links of rechts uitgelijnd, licht + vet gemengd. Geen kicker, geen illustratie, geen lede. Pakt de verhaallijn op ("De **wensen & behoeften** in kaart", "Speculatief ontwerp voor **overmorgen**") |
| 3, 4, 5, 13, 15–20, 23, 27 | **Illustratietegel + tekst** (`ref-b-tegel`) | `s-wit`, `split` 50/50. Aan één kant een vierkante, afgeronde tegel (radius ± 24px) in een volle of lichte huisstijlkleur met één illustratie erop (bijv. `gloeilamp` op lichtroze, `verrekijker` op groen, `cadeau` op blauw, `servers`/`kalender`/`gesprek`/`handdruk` op groen, `laptop-dashboard`/`netwerk-blokken` op oranje). Aan de andere kant een korte kop (licht + vet: "Gegevens over **de leven-lang-lerende**") en 2–3 alinea's lopende tekst van ± 40 woorden. Wissel de tegel links/rechts af. Bogen rechtsonder (`<div class="deco bogen"></div>`). Optioneel een rond label op de tegel (wit of geel, ± 3 woorden) |
| 12, 26 | **Antwoord met illustratie** (`ref-b-antwoord`) | Als `ref-b-tegel`, maar de tekst is één grote kop van 4–6 regels: "Door een **Centrum Educatieve Data Analyse** te ontwerpen" |
| 7 | **Canvas** (`ref-b-canvas`) | `s-wit`, bovenaan links een kleine kop (licht + vet) en rechts een korte uitleg met bron. Daaronder een volle groene canvas over de hele breedte (empathymap: Ziet/Hoort/Motivatie/Gedrag/Pijn/Verlangen rond de persona). Tekst in de canvas wit |
| 8 | **Centraal inzicht** (`ref-b-inzicht`) | Links een grote `h1` ("**Centrale inzicht**"), rechts een groene kaart met vier rijen **Wie? / Wil? / Want? / Maar?**, per rij de tekst en eronder rechts een klein grijs label (persona, behoefte, motivatie, frictie). Sluit aan op `centrale-inzichten-*` |
| 9, 11, 25 | **Hoe kunnen we** (`ref-b-hkw`) | Links groot "**Hoe kunnen we**" over drie regels, rechts een groene kaart met de vraag (en eventueel het inzicht erboven met label "inzicht"). Sluit aan op `hoe-kunnen-we` |
| 14, 28 | **Ecosysteem** (`ref-b-ecosysteem`) | Kleine kop links ("Het ecosysteem van een **…**"), rechts kop + uitleg in klein. Daaronder een groene canvas met drie kolommen **Gegevens over… → Verwerking door… → Inzichten voor…**, gescheiden door accolades, met illustraties en witte labels. Teken als inline SVG of in HTML; kleuren via `var(--npuls-*)` |
| 22 | **Keten** (`ref-b-keten`) | Zelfde canvas, als lineaire keten: Gegevens → algoritme → interface → gebruiker, met `IN` en `UIT` |
| 29 | **Projectkaart** (`ref-b-projectkaart`) | Bovenaan icoon + naam ("CED**Assistentie**") en rechts een korte uitleg. Daaronder een groene canvas met twee kolommen vragen en antwoorden: welk probleem, voor wie, beoogde visie, fases (genummerd), afhankelijkheden en risico's (bullets) |

### Stijlregels B

- **Titels in twee gewichten:** de aanloop licht, het kernwoord vet (`Een **speculatief ontwerp**`,
  `Speculatief ontwerp voor **morgen**`). In HTML: `<h1><span class="licht">Een</span> speculatief ontwerp</h1>`.
- **Ritme:** scheider (`s-lroze`) → 1–4 tegel- of canvasslides op wit → volgende scheider. Achtergronden zijn bijna
  alleen wit en lichtroze; kleur zit in de tegels en canvassen (vooral groen, accenten oranje, blauw, geel).
- **Lucht:** ruime marges, tekst in één kolom van maximaal ± 45 tekens breed, geen kaartenrasters, geen icoontjes.
- **Lopende tekst mag** (tot ± 100 woorden op een tegelslide), mits de kop de boodschap draagt. Langere uitleg →
  sprekersnotities.
- **Koppen klein op inhoudsslides** (± 1,3× de broodtekst), groot alleen op scheiders, inzicht- en HKW-slides.
- **Geen kicker-pillen, geen `.hl`-kleur:** nadruk komt uit het gewicht (licht/vet).
- **Bogen** rechtsonder of rechts naast de tekst op elke witte inhoudsslide; niet op scheiders.

---

## A — CEDA in 2027 prioriteren (werksessie, besluit, update)

*CEDA in 2027: wat doen we wel, en wat niet?*, 18 november 2026, 14 slides.

- Bekijken: <https://htmlpreview.github.io/?https://github.com/cedanl/clidev-presentaties/blob/main/261118_ceda_2027_prioriteren.html>
- Broncode ophalen (lees hem vóór het slideplan, niet uit het geheugen):

```bash
gh api repos/cedanl/clidev-presentaties/contents/261118_ceda_2027_prioriteren.html \
  -H "Accept: application/vnd.github.raw" > <scratchpad>/referentiedeck.html
```

### Patronen (slide 2 en verder)

| Slide | Patroon | Overnemen |
|---|---|---|
| 2 | **Doel en agenda** (`ref-a-agenda`, `s-lgeel`) | Kicker met duur (`Doel en agenda · 60 min`), titel-bewering met `.hl`, `p.sub` met de concrete uitkomst, `table.agenda` met kleur-swatch per deel, werkvorm en duur |
| 3, 6, 9 | **Hoofdstukscheider** (`ref-a-scheider`, `s-groen` / `s-oranje` / `s-blauw`) | `split`: kicker `Deel n`, `h1` met `max-width:12–13ch`, één lede-vraag, rechts een Npuls-illustratie (`img.illu`). Elke deelkleur is ook de swatch op de agenda |
| 4 | **Overzicht in kaarten** (`ref-a-kaarten-g4`, `s-wit`) | `grid g4` met lichte kaarten (`card lblauw/lgroen/loranje/lgeel`), `ico` per kaart, `ul.items` met `--c` in de kaartkleur, statuslabels (`tag`, `tag nieuw`, `tag verk`), doel-regel per item (`y27`), `footnote` voor de asterisk |
| 5 | **Kaart/beeld + legenda** (`ref-a-legenda`, `s-wit`) | `split` met beeld links en rechts een legendakaart plus een verzadigde kaart (`card blauw`) met de uitleg in 3–4 vetgedrukte bullets |
| 7 | **Tabel + lijstkaarten** (`ref-a-tabel`, `s-loranje`) | `grid g3` met een tabel in een witte kaart en `minirow`-lijsten; onzekere waarden zichtbaar met `?` en lagere opacity |
| 8 | **Kerncijfer als staafjes** (`ref-a-staafjes`, `s-lgeel`) | `bars` met `bar-row` (één `win`-rij), daaronder `chart-foot` met `chip`s en `src` |
| 10 | **Gemaakte keuzes** (`ref-a-keuzes`, `s-lgroen`) | `grid g5` met korte kaarten: icoon, `h3`, één regel context, eigenaar onderaan |
| 11 | **Opties naast elkaar** (`ref-a-opties`, `s-lgroen`) | `grid g3` met per optie een kaart |
| 12–14 | **Werkvormslides** (`ref-a-werkvorm`, `s-lgeel` / `s-loranje` / `s-lgroen`) | Kicker met werkvorm en duur (`In groepjes · 14 min`), `timer`, invulvelden (`fill-row` + `field contenteditable` met `data-key`, `data-name`, `data-ph`), laatste slide met `savebtn` "Download verslag (.md)" |

### Stijlregels A

- **Opbouw:** agenda → per deel een gekleurde scheider → 2–3 inhoudsslides → volgende deel. Werksessies eindigen op
  werkvormslides met timer en invulvelden.
- **Kicker** = onderwerp · nuance · getal (`Team · uren per week`, `Ordening · met beloftes 2027 · begroot € 1,7M`).
- **Titel** = bewering met het kernwoord in `.hl` (`Van 17 naar 13 mensen, <span class="hl">met minder versnippering</span>`).
- **Dicht maar geordend:** veel inhoud mag, mits in kaarten, lijsten of tabellen met duidelijke hiërarchie; geen lappen tekst.
- **Status expliciet:** `nieuw`, `verkenning`, `potentieel` als tag; onzekerheid met `?` of "onder voorbehoud", nooit weglaten.
- **Ritme:** wissel lichte en witte varianten af (hooguit twee keer dezelfde achter elkaar); verzadigd alleen voor de scheiders.

---

## Vertalen naar het cedapress-frame

Neem de **opbouw en patronen** over, niet de bestanden. A is gebouwd op het oudere clanna-frame, B in PowerPoint,
C in Slidev met `np-*`-klassen.

| Referentie | In cedapress |
|---|---|
| A: `data-sec="1 · Overzicht"` | `data-deel="Overzicht"` (zie `html-componenten.md`, Delen) |
| A: `public/npuls/...` | `npuls/...` (de link die `prepare.mjs` maakt; zie `html-assets.md`) |
| Hex-kleuren (bijv. `#C9A800` in A) | `var(--npuls-*)` / `var(--licht-*)`; `check.mjs` faalt op hex |
| Klassen die het frame al heeft (`card`, `grid g2–g4`, `ico`, `kicker`, `hl`, `lede`, `split`, `bars`, `chip`, `chart-foot`, `minirow`, `illu`, `deco bogen`, `lay-sectie`) | Gebruik die van het frame |
| Alleen in A: `agenda`, `items`, `tag`, `y27`, `footnote`, `g5` | Kopieer de CSS uit A naar een **apart** blok `<style data-bron="referentiedeck">` ná de frameblokken |
| In A: `timer`, `fill-row`, `field`, `savebtn`, `savebar` en het script erbij | Zitten in de frame (timer, invulvelden, verslag-download): niet meer kopiëren. Een deck dat de kopie nog heeft werkt door |
| C: `np-card accent-*`, `np-badge`, `np-grid-2/3` | `card` met een bovenrand in de kleur (`ref-rand-blauw/oranje/groen`) en een pil-label `ref-pil` (klein, afgerond, achtergrond in dezelfde kleur, witte tekst); `grid g2/g3` |
| C: `np-bottomline` | `ref-band`: afgeronde band, `linear-gradient(135deg, var(--npuls-blauw), var(--npuls-oranje))`, witte tekst, `strong` in `var(--npuls-geel)` |
| C: `np-pipeline`, `np-step`, `np-arrow` | Het frame heeft `steps`; anders `ref-keten` met drie kleine kaarten en een pijl-icoon (`fa-arrow-right`) ertussen |
| C: `eyebrow`, citaat in Cooper | `kicker` zonder pil (`ref-eyebrow`: hoofdletters, spatiëring, oranje) en `quote` uit `lay-quote` |
| C: `np-bg` met `Slide1.PNG` | Niet overnemen: de titelslide komt uit het frame |
| Nodig voor B: `licht` (titelgewicht 400), `ref-tegel` (vierkante afgeronde tegel met illustratie), `ref-canvas` (volle groene canvas over de breedte, witte tekst), `ref-wwwm` (Wie/Wil/Want/Maar-rijen met label) | Schrijf ze (en de `ref-*`-klassen voor C) in hetzelfde aparte blok `<style data-bron="referentiedeck">`, alleen met `var(--npuls-*)` |

De bestaande `<style>` en `<script>` van het frame blijven onaangeroerd.

### Leenbare C-patronen (beweging en interactie)

Fancy C heeft een bewegingslaag in de frame (zie `html-componenten.md`, "Beweging en interactie" en "Patronen voor fancy C"). Daaruit leen je in elk referentiedeck: `pat-grafiek-zij` (grafiek met kerncijfers en tooltip), `pat-vragen` (vier vragen met antwoord op klik), `pat-spreker` (kop met spreker, kaarten per onderwerp) en `pat-notities` (drie vragen en een live notitieveld); in een A- of B-deck zonder tooltip, notitieveld en `data-stap`. Voorbeeld: `examples/261216_rijk/`. De look blijft die van het gekozen referentiedeck: alleen tokens, geen eigen kleur, font of logo.

Noteer per slide het referentiepatroon (bijv. `ref-c-kaarten`, `ref-b-tegel`, `ref-a-agenda`) in de patroonkolom van het slideplan
en in de `Notes:` van `bron.md`. De sleutel `type` in `bron.md` blijft het echte HTML-component of pptx-slidetype
(`bronformaat.md`). Bij de **pptx-route** neem je dezelfde opbouw over met de dichtstbijzijnde slidetypes uit
`pptx-slidetypes.md` (C: sectiescheider, kaarten, citaat; B: sectiescheider, afbeelding + tekst; A: agenda, kaarten, kerncijfer); interactie (timer,
invulvelden) valt daar weg.
