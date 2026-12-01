# Referentiedecks (cedapress)

Elk **nieuw** deck volgt vanaf slide 2 een van de twee referentiedecks hieronder. De **titelslide valt hierbuiten**:
die volgt de bestaande instructies (frame, `s-roze lay-titel`, `presentaties.md`). Een bestaand deck bijwerken =
de stijl van dat deck aanhouden.

| Doel van het deck (intake) | Referentie | Karakter |
|---|---|---|
| Informeren met een verhaal, visie, ontwerp of concept; overtuigen | **B — CEDA ontwerpen** | Rustig en redactioneel: veel wit, één illustratie per slide, lopende tekst, grote scheiders |
| Workshop/meedoen, besluit vragen, update/voortgang, data en planning | **A — CEDA in 2027 prioriteren** | Dicht en geordend: kaarten, tabellen, kerncijfers, werkvormen met timer |

Twijfel of een gemengd deck: B voor de verhaallijn en de scheiders, A-patronen voor de slides met cijfers,
overzichten of werkvormen. Noem in het slideplan welke referentie je volgt.

**Gedeelde regels (A en B):**
- **Titels in twee gewichten:** de aanloop licht, het kernwoord vet (`Een **speculatief ontwerp**`,
  `Speculatief ontwerp voor **morgen**`). In HTML: `<h1><span class="licht">Een</span> speculatief ontwerp</h1>`.
  Op inhoudsslides van A mag het kernwoord ook als `.hl` (accentkleur).
- **Eén boodschap per slide**; een hoofdstuk opent met een eigen scheider.
- **Illustraties alleen uit het assetpakket** (`npuls/illustraties/`), één per slide, nooit als achtergrond.
- **Sprekersnotities** boven elke `<section>`: `<!-- ========== N. NAAM ========== Notities: … -->`, met achtergrond,
  bronnen en wat afgeleid is.
- **Afsluiter** volgens de bestaande instructies (Einddia, CC BY-SA). B laat zien dat de licentieregel de
  referentietitel van het deck noemt: "Maak bij gebruik … vermelding van: <reeks>: <deck>. Utrecht: Npuls."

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

Neem de **opbouw en patronen** over, niet de bestanden. A is gebouwd op het oudere clanna-frame, B in PowerPoint.

| Referentie | In cedapress |
|---|---|
| A: `data-sec="1 · Overzicht"` | `data-deel="Overzicht"` (zie `html-componenten.md`, Delen) |
| A: `public/npuls/...` | `npuls/...` (de link die `prepare.mjs` maakt; zie `html-assets.md`) |
| Hex-kleuren (bijv. `#C9A800` in A) | `var(--npuls-*)` / `var(--licht-*)`; `check.mjs` faalt op hex |
| Klassen die het frame al heeft (`card`, `grid g2–g4`, `ico`, `kicker`, `hl`, `lede`, `split`, `bars`, `chip`, `chart-foot`, `minirow`, `illu`, `deco bogen`, `lay-sectie`) | Gebruik die van het frame |
| Alleen in A: `agenda`, `items`, `tag`, `y27`, `footnote`, `g5`, `timer`, `fill-row`, `field`, `savebtn`, `savebar` | Kopieer de CSS (en voor timer, velden en download het script) uit A naar een **apart** blok `<style data-bron="referentiedeck">` / `<script data-bron="referentiedeck">` ná de frameblokken |
| Nodig voor B: `licht` (titelgewicht 400), `ref-tegel` (vierkante afgeronde tegel met illustratie), `ref-canvas` (volle groene canvas over de breedte, witte tekst), `ref-wwwm` (Wie/Wil/Want/Maar-rijen met label) | Schrijf ze in hetzelfde aparte blok `<style data-bron="referentiedeck">`, alleen met `var(--npuls-*)` |

De bestaande `<style>` en `<script>` van het frame blijven onaangeroerd.

Noteer per slide het referentiepatroon (bijv. `ref-b-tegel`, `ref-a-agenda`) in de patroonkolom van het slideplan
en in de `Notes:` van `bron.md`. De sleutel `type` in `bron.md` blijft het echte HTML-component of pptx-slidetype
(`bronformaat.md`). Bij de **pptx-route** neem je dezelfde opbouw over met de dichtstbijzijnde slidetypes uit
`pptx-slidetypes.md` (B: sectiescheider, afbeelding + tekst; A: agenda, kaarten, kerncijfer); interactie (timer,
invulvelden) valt daar weg.
