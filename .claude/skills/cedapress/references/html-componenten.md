# HTML-componenten (cedapress, overgenomen uit clanna)

Elk blok is een complete `<section>` die je tussen `<!-- SLIDES:START -->` en `<!-- SLIDES:END -->` plakt. Alle klassen staan al in `assets/frame.html`; verzin geen nieuwe CSS als een bestaand component past. Kleuren alleen via `var(--npuls-*)` / `var(--licht-*)`.

## Slide-varianten

| Klasse | Achtergrond | Tekst | `.hl` / kicker | Gebruik |
|---|---|---|---|---|
| `s-blauw` | blauw | wit | geel | sectie, sterk statement |
| `s-geel` / `s-groen` / `s-oranje` / `s-roze` | verzadigd | zwart | blauw / roze / roze / blauw | hoofdvraag, advies, afsluiting |
| `s-lblauw` `s-lgroen` `s-lgeel` `s-lroze` `s-loranje` | licht | zwart | eigen kleur | inhoudsslides met kaarten |
| `s-wit` | wit | zwart | blauw | data, tabellen, grafieken |

Ritme (OSH-13): titel `s-roze` (titelslide van de potx) → inhoud ongeveer de helft `s-wit`, de rest licht → één verzadigde slide per hoofdstuk/kernboodschap → afsluiting `s-roze` (logo). Nooit twee keer dezelfde variant achter elkaar. Zwart is nooit een achtergrond.

**Kaarten** op lichte slides: wit (`.card`) of een verzadigde kleur (`.card blauw|geel|roze|groen|oranje`). Op `s-wit`: lichte kaarten (`.card lblauw|lgroen|...`). `.card blauw` krijgt automatisch witte tekst (blauw draagt wit, geel of roze); gebruik daarin `.ico geel` of `.ico roze`, en voor `ul.ticks` `style="color:var(--npuls-geel)"` op de `<i>`.

**Iconen** (`.ico <kleur>`, Font Awesome `fa-solid`): wissel de kleuren af binnen een rij. De icoonkleur bij elke achtergrond is al goed gezet.

## Kop (op elke inhoudsslide)

```html
<div class="slide-head">
  <span class="kicker">Aanleiding</span>
  <h2>Eén boodschap per slide, <span class="hl">met het kernwoord gemarkeerd</span></h2>
  <p class="sub">Eén à twee zinnen context. Optioneel.</p>
</div>
```

De `h2` is een **bewering**, geen onderwerp: "Het gat is in één jaar bijna dichtgelopen", niet "Resultaten".

## 1. Drie kaarten met icoon

```html
<section class="slide s-loranje">
  <!-- deco: zie Vormtaal -->
  <div class="slide-head">…</div>
  <div class="body">
    <div class="grid g3">
      <div class="card">
        <div class="ico oranje"><i class="fa-solid fa-clock"></i></div>
        <h3>Korte kop</h3>
        <p>Maximaal ~25 woorden.</p>
      </div>
      <!-- 2× meer, ico geel / blauw -->
    </div>
    <div class="card row groen" style="margin-top:clamp(12px,1.7vh,22px)">
      <div class="ico roze"><i class="fa-solid fa-bullseye"></i></div>
      <p><strong>Daarom:</strong> de conclusie in één zin.</p>
    </div>
  </div>
</section>
```

`g2` / `g3` / `g4` voor 2–8 kaarten. Bij `g4` maximaal ~18 woorden per kaart.

## 1b. Componenten uit ceda-powerpoint-maker (Edwin)

Kop met pil en accent: `kicker` is de label-pil (kleur = accent van de variant), `.hl` is het accentdeel van de titel. Accent volgt de achtergrond: `s-wit` en `s-lblauw` blauw, `s-lgroen` groen, `s-lgeel` en `s-loranje` oranje. Iconen zijn Font Awesome (`.ico <kleur>`, tegelparen blauw/geel, geel/blauw, groen/roze, oranje/zwart, roze/blauw; zwart is geen vlak). In de pptx komen iconen uit `iconen/<naam>.svg` van het assetpakket (nog niet aanwezig).

| Component | HTML |
|---|---|
| Kaart met icoontegel | `.card` met `.ico` en `h3` (zie 1). Max. 2 volle kaartkleuren per slide |
| Stapkolom | `<div class="steps kol">` met 3 tot 4 × `.step` (kolom met `.num`, `.step-t`, `p`) |
| Kerncijfer naast lead | `<div class="lead-cijfer"><p class="lead">…</p><div class="card lgeel"><div class="stat"><span class="big-num">X%</span><span class="cap">label</span></div></div></div>` |
| Heldenkaart | `<div class="held"><div><p class="eyebrow">…</p><p class="vraag">…</p></div><img src="npuls/illustraties/….svg" alt=""></div>` (`.held.blauw`, `.held.oranje`) |
| Notitiebalk | `<div class="notitie"><p><strong>Let op:</strong> één boodschap.</p></div>`, onder de inhoud |
| Inzichtregel | `.inzichten` met 3 tot 5 × `<div class="inzicht"><div class="ico blauw">…</div><b>Sleutel</b><span>tekst</span><span class="tag">Tag</span></div>` |
| Lijstkaart | `.card` met kop en `<ul class="lijst"><li>…</li></ul>` (3 tot 5) |
| Pillenkaart | `.card` met kop en `<ul class="pillen"><li>…</li></ul>` (3 tot 5) |

## 2. Statement + lijst | kaarten (split)

```html
<section class="slide s-roze">
  <div class="slide-head"><span class="kicker">Het probleem</span><h2>…</h2></div>
  <div class="body">
    <div class="split">
      <div>
        <p class="pull">Een uitspraak in Cooper Light, max ~30 woorden.</p>
        <ul class="ticks" style="margin-top:clamp(18px,2.4vh,28px)">
          <li><i class="fa-solid fa-circle"></i><span>Punt één.</span></li>
          <li><i class="fa-solid fa-circle"></i><span>Punt twee.</span></li>
        </ul>
      </div>
      <div class="grid">
        <div class="card blauw"><div class="ico geel"><i class="fa-solid fa-lock-open"></i></div><h3>…</h3><p>…</p></div>
        <div class="card"><div class="ico groen"><i class="fa-solid fa-server"></i></div><h3>…</h3><p>…</p></div>
      </div>
    </div>
  </div>
</section>
```

## 3. Tekst + Npuls-illustratie

```html
<section class="slide s-lblauw">
  <div class="slide-head"><span class="kicker">…</span><h2>…</h2></div>
  <div class="body">
    <div class="split">
      <div><ul class="ticks">…</ul></div>
      <img class="illu" src="npuls/illustraties/team-rond-idee.svg" alt="">
    </div>
  </div>
</section>
```

Kies de illustratie uit `references/html-assets.md`. Geen `.deco` aan de kant van de illustratie.

## 4. Kerncijfers

```html
<div class="grid g4">
  <div class="card"><div class="stat"><span class="big-num" style="color:var(--npuls-blauw)">1,50</span><span class="cap">Hoogste gemiddelde</span></div></div>
  <div class="card"><div class="stat"><span class="big-num" style="color:var(--npuls-groen)">0</span><span class="cap">Afkeuringen</span></div></div>
  <!-- … -->
</div>
```

Op een verzadigde slide (`s-groen`, `s-geel`) staan de witte kaarten mooi; cijferkleur wisselen.

## 5. Stappen

```html
<div class="steps">
  <div class="step"><span class="num" style="background:var(--npuls-blauw);color:var(--npuls-wit)">1</span>
    <div><div class="step-t">Eerst uitdunnen</div><p>Eén zin uitleg.</p></div></div>
  <div class="step"><span class="num" style="background:var(--npuls-geel)">2</span>
    <div><div class="step-t">Dan blind beoordelen</div><p>…</p></div></div>
</div>
```

Max 5 stappen; combineer met `split` als er een beeld of statement naast moet.

## 6. Scorebalken

```html
<div class="bars">
  <div class="bar-row win"><div class="bar-name">kimi-k3 <span class="tag">toelichting</span></div>
    <div class="bar-track"><div class="bar-fill" style="--w:75%;background:var(--npuls-blauw)"></div></div><div class="bar-val">1,50</div></div>
  <div class="bar-row ref"><div class="bar-name">ijklat <span class="tag">referentie</span></div>
    <div class="bar-track"><div class="bar-fill" style="--w:71%;background:var(--npuls-roze)"></div></div><div class="bar-val">1,42</div></div>
</div>
<div class="legend">
  <span><i class="swatch" style="background:var(--npuls-blauw)"></i> aanbevolen</span>
  <span><i class="swatch" style="background:var(--npuls-oranje)"></i> afgeraden</span>
</div>
```

`--w` = waarde / maximum × 100%. Max 8 balken. Kleur betekent iets (legenda), niet decoratief. `badge` voor een label achter een naam: `<em class="badge">AI Hub</em>`.

## 7. Tabel

```html
<table>
  <thead><tr><th style="width:8%">#</th><th style="width:30%">Type</th><th>Wat het test</th></tr></thead>
  <tbody>
    <tr><td>N1</td><td>…</td><td>…</td></tr>
  </tbody>
</table>
```

Rijen worden witte pillen; zet de tabel op een lichte slide (`s-lgeel`, `s-lblauw`), niet op `s-wit`. Max 7 rijen.

## 8. Procesketen

```html
<div class="chain">
  <div class="node lblauw"><b>raw/</b><span>Ruwe notities</span></div>
  <div class="hop"><b>ingest</b><i class="fa-solid fa-arrow-right"></i></div>
  <div class="node lgeel"><b>staging/</b><span>Concepten, review</span></div>
  <div class="hop"><b>akkoord</b><i class="fa-solid fa-arrow-right"></i></div>
  <div class="node lgroen"><b>wiki/</b><span>Gedeeld</span></div>
</div>
```

## 9. Lijn- of staafgrafiek

Kaart naast een grafiek die zegt wat opvalt: `<div class="card blauw takeaway">` (even hoog als de grafiek, zoals in de pptx).

Inline `<svg class="chart" viewBox="0 0 1000 420">` in een `<div class="chart-wrap">`. Assen: `<text class="ax">`, annotaties: `<text class="ann" style="fill:var(--npuls-blauw)">`. Lijnen met `style="stroke:var(--npuls-…)"`. Kerngetallen eronder:

```html
<div class="chart-foot">
  <span class="chip"><b style="color:var(--npuls-blauw)">1.503</b><span>Beste closed</span></span>
  <span class="src">Bron: …</span>
</div>
```

## 10. Peiling (Mentimeter)

```html
<section class="slide s-lgeel" data-menti="poll1">
  <div class="slide-head"><span class="kicker"><i class="fa-solid fa-hand-point-up"></i> &nbsp;Peiling</span><h2>…?</h2></div>
  <div class="body"><div class="menti-wrap">
    <div class="menti-frame" data-menti-slot="poll1">
      <div class="menti-placeholder">
        <div class="ico oranje"><i class="fa-solid fa-chart-simple"></i></div>
        <h3>Mentimeter nog niet gekoppeld</h3>
        <p>Zet de embed-URL in het <code>MENTI</code>-blok onderaan dit bestand.</p>
      </div>
    </div>
  </div></div>
</section>
```

Zet de URL in `const MENTI = { url: '…' }` (of `poll1: '…'`).

## 11. Hoofdvraag / statement (verzadigd)

```html
<section class="slide s-geel">
  <div class="body">
    <span class="kicker">De vraag</span>
    <h1 style="max-width:18ch">Welk model onderhoudt de wiki het beste?</h1>
    <p class="lede" style="margin-top:clamp(14px,2vh,24px);max-width:42ch">Eén zin in Cooper Light.</p>
  </div>
</section>
```

## 12. Delen (hoofdstukken in de navigatie)

Geef inhoudsslides `data-deel="Naam"`. De navigatie linksonder toont dan de delen in plaats van de stippen; het actieve deel licht op en een klik springt naar de eerste slide van dat deel. Gebruik 3 à 5 delen met korte namen (één woord of twee).

Variant `s-deel` = de lichte kleur van dat deel, automatisch: deel 1 `s-lroze`, 2 `s-lblauw`, 3 `s-lgeel`, 4 `s-lgroen`, 5 `s-loranje`. Zo voelt elk hoofdstuk anders. Een expliciete variant (`s-wit` voor data, een verzadigde kernslide of `lay-sectie`) mag binnen een deel gewoon.

```html
<section class="slide s-deel" data-deel="Uitrol">…</section>
```

Vaste CEDA-slides krijgen geen `data-deel`.

## 13. Voortgang per partij

`data-fasen` per rij: `v` afgerond, `n` nu bezig, `x` volgende stap, `-` leeg. Aantal fasen in `--fasen`. Max ~8 rijen; groepeer met `.tr-groep`.

```html
<div class="tracker" style="--fasen:5">
  <div class="tr-kop"><span>Instelling</span><span>Verk.</span><span>Proef</span><span>Valid.</span><span>Go</span><span>Live</span><span>Stand</span></div>
  <p class="tr-groep">Universiteiten</p>
  <div class="tr-rij" data-fasen="v,v,v,n,x"><b>Universiteit van Amsterdam</b><span class="tr-stand">Inbedden</span></div>
</div>
<div class="legend">
  <span><i class="swatch" style="background:var(--npuls-blauw)"></i> Afgerond</span>
  <span><i class="swatch" style="background:var(--npuls-oranje)"></i> Nu bezig</span>
  <span><i class="swatch volgend"></i> Volgende stap</span>
</div>
```

## 14. Tijdlijn met NU-lijn

`--n` = aantal kolommen op de as (bijv. maanden). Balken met `--van`/`--tot` in kolommen (halve mag); `.verwacht` = gestreept (prognose), `.licht` = seizoen of bandbreedte. `.tl-nu` met `--op`. Max ~5 rijen.

```html
<div class="tijdlijn" style="--n:12">
  <div class="tl-as"><span></span><div><span>mrt</span><span>apr</span>…<span>feb</span></div></div>
  <div class="tl-rij"><b>UvA<small>verkenning → go</small></b><div class="tl-baan"><i class="tl-balk" style="--van:0;--tot:7">7 mnd</i></div></div>
  <div class="tl-rij"><b>Volgende<small>als die nu start</small></b><div class="tl-baan"><i class="tl-balk verwacht" style="--van:7.5;--tot:12">± 6 mnd</i></div></div>
  <div class="tl-nu" style="--op:7.5"><span>nu</span></div>
</div>
```

## 15. Voor / na

Twee panelen met elk een stroom van max 3 nodes en max 3 gevolgen. `.voor` krijgt oranje kruisjes, `.na` een groene rand en vinkjes.

```html
<div class="voorna">
  <div class="vn-paneel voor">
    <p class="vn-kop"><span class="pill oranje">Nu</span> Via een omweg</p>
    <div class="vn-flow"><div class="node"><b>Studielink</b></div><i class="fa-solid fa-arrow-down"></i><div class="node"><b>Eén instelling geeft door</b></div></div>
    <ul class="vn-gevolg"><li><i class="fa-solid fa-xmark"></i><span>Handwerk bij elke levering</span></li></ul>
  </div>
  <div class="vn-pijl"><i class="fa-solid fa-arrow-right"></i></div>
  <div class="vn-paneel na">
    <p class="vn-kop"><span class="pill groen">Straks</span> Direct</p>
    <div class="vn-flow">…</div>
    <ul class="vn-gevolg"><li><i class="fa-solid fa-check"></i><span>Automatisch, elke week</span></li></ul>
  </div>
</div>
```

## 16. Risicotabel

De gewone tabel (7) met `class="risico"` en een stip voor het niveau: `.niv hoog` (oranje), `.niv midden` (geel), `.niv laag` (groen). De laatste kolom (beheersing) wordt blauw. Max 5 risico's.

```html
<table class="risico">
  <thead><tr><th style="width:30%">Risico</th><th>Wat we zien</th><th style="width:32%">Hoe we het beheersen</th></tr></thead>
  <tbody><tr><td><span class="niv hoog"></span>Het valt stil</td><td>Waar het stilviel, ontbrak een eigenaar</td><td>Go-besluit met alle rollen</td></tr></tbody>
</table>
```

## 17. Probleem → les

```html
<div class="lessen">
  <div class="les-kop"><span>Wat we zagen</span><span></span><span>Wat we leerden</span></div>
  <div class="les"><div class="les-l">Eigen modellen vielen stil</div><i class="fa-solid fa-arrow-right"></i>
    <div class="les-r"><i class="fa-solid fa-lightbulb"></i>Begin bij iets dat al werkt</div></div>
</div>
```

Max 5 rijen, elk vak één regel.

## Animaties (GSAP)

Gaan vanzelf: de kop, kaarten in een `.grid`, stappen, ketens, tabelrijen, voortgangsrijen, tijdlijnbalken, voor/na-panelen en lessen schuiven of groeien in bij binnenkomst van de slide. Extra, per element:

| Attribuut | Effect |
|---|---|
| `data-a` | schuift in (voor losse elementen buiten de componenten) |
| `data-count="6.5"` | cijfer telt op; zet het eindgetal óók als tekst (`6,5`), dat is wat print/PDF toont. `check.mjs` faalt als de tekst niet gelijk is aan het opgemaakte getal |
| `data-grow` | groeit van links |
| `data-pop` | plopt in (stippen, badges) |
| `data-draw` | SVG-lijn tekent zichzelf (op een `<path>` met stroke) |
| `data-stap` | alleen fancy C: kind van een kaart of lijstitem dat pas op klik of pijl rechts verschijnt (max 4 per slide) |

Geen internet, PDF, `qa.mjs` of "reduce motion" aan → geen animatie, alles staat direct in beeld. Dus nooit inhoud alleen via een animatie laten verschijnen. Extra URL-schakelaars: `?stil` (altijd statisch), `?motion` (animatie aan, ook onder webdriver; voor `qa.mjs --motion`), `?eind` (alles gebouwd en direct het eindbeeld).

## Beweging en interactie (fancy C)

Alleen bij `fancy: C` (`<meta name="cedapress-fancy" content="C">`, de frame zet dan `body.rijk`). De frame bouwt per slide één timeline uit een tabel `PATRONEN` en past alleen componenten toe die er al zijn; je schrijft dus gewone HTML en de beweging komt vanzelf. Alles is binnen 1,8 s klaar, niets herhaalt, en het eindbeeld is gelijk aan de statische CSS. Kleur, fonts en logo's blijven die van de huisstijl: geen eigen hex, schaduw of verloop.

| Component | Beweging |
|---|---|
| Kop (`.slide-head`, of kicker, `h1`, `.lede` direct in `.body`) | kicker schuift van links, titel stijgt, sub/lede iets later |
| Items in `.grid`, `.split`, stappen, tabelrijen, `.chart-foot` | stijgen op met een kleine stagger |
| `img.illu`, `.held img`, `.ref-tegel` | tegel schaalt van .94 naar 1; illustratie komt licht gedraaid binnen |
| `.chain`, `.steps.kol`, `.voorna` (en `.ref-canvas`) | kolommen van links naar rechts, pijlen er vlak achter |
| `.bars` | balken groeien vanaf links, de cijfers tellen mee |
| `svg.chart` | lijnen tekenen, punten ploppen op volgorde van x, staven groeien vanaf de basislijn, `.ann` verschijnt daarna |
| `.tijdlijn` | balken groeien, dan zakt de NU-lijn in beeld |
| `.big-num`, `.chip b`, `.bar-val` | tellen op als de tekst een Nederlands getal is (`1.503`, `6,5`, `80%`, `120+`); jaartallen niet |
| `.ico` in een kaart, `.pill`, `.niv`, `.step .num` | ploppen kort na hun kaart (alleen elementen tot 80 px) |

**Interactie** (ook alleen C; in A of B geeft `check.mjs` een fout):

- *Tooltip "Zo lees je het"*: pas op één kaart per slide toe, bij een grafiek of kerncijfer. Max. 25 woorden, en dezelfde tekst staat in de sprekersnotities (waarschuwing). Hover of focus toont hem, Escape sluit; in print is hij weg.

```html
<div class="card tip" tabindex="0">
  …inhoud van de kaart…
  <span class="tip-i ico geel" aria-hidden="true"><i class="fa-solid fa-question"></i></span>
  <div class="tip-pop" role="tooltip"><span class="label">Zo lees je het</span><p>Eén of twee zinnen.</p></div>
</div>
```

- *Notitieveld*: wat de toeschouwer typt blijft in de browser bewaard (`localStorage`, sleutel `cedapress-notes-<titel>-<key>`). Plakken is platte tekst, Wissen vraagt om bevestiging, pijltoetsen in het veld verspringen de slide niet. In print staat de tekst er, de knoppen niet.

```html
<div class="card notitieveld">
  <div class="nv-kop"><span class="label">Notities</span><button class="pill blauw" data-nv="kopieer">Kopieer</button><button class="pill oranje" data-nv="wis">Wissen</button></div>
  <div class="nv-tekst" contenteditable data-key="meenemen" data-ph="Klik hier om notities te maken…"></div>
</div>
```

- *Dimmen bij hover*: over een balk in `.bars` of een reeks in een grafiek (`<g data-reeks="naam">`) dimt de rest tot 35 %.
- *Stap voor stap*: `data-stap` op een kind van een kaart (bijvoorbeeld het antwoord onder een vraag); pijl rechts, spatie of de knop onthult de volgende, daarna pas de volgende slide.
- *Werkvormen* (timer `data-min`, invulvelden `.field[data-key]`, verslag-knop `data-act="download"`, T/R/D): zitten in de frame; kopieer ze niet meer uit referentiedeck A. Een deck dat die kopie nog heeft werkt gewoon door (geen dubbele aansluiting).

## Patronen voor fancy C

Opgebouwd uit bestaande componenten, met de beweging van hierboven. Lenen mag ook in een B-deck, behalve tooltip, notitieveld en `data-stap` (alleen C; `check.mjs` geeft anders een fout).

**pat-grafiek-zij.** `split` 2fr/1fr: links een `.card` met `.chart-wrap` en `svg.chart` en onder `.chart-foot` met `.src`; rechts 3 of 4 kaarten met `.stat`, precies één held `card blauw`. Tooltip op één van de andere kaarten.

```html
<div class="split grafiek">
  <div class="card lblauw"><div class="chart-wrap"><svg class="chart" viewBox="0 0 1000 420">…</svg></div><div class="chart-foot"><span class="src">Bron: …</span></div></div>
  <div class="grid">
    <div class="card blauw"><div class="stat"><span class="big-num">1.503</span><span class="cap">Label</span></div></div>
    <div class="card lgeel tip" tabindex="0">…</div>
    <div class="card lgroen"><div class="stat">…</div></div>
  </div>
</div>
```

**pat-vragen.** `grid g2` met vier `.card`: `.ico`, `h3` met de vraag, één zin antwoord. Wissel de kaarten diagonaal af (wit, blauw / blauw, wit) en geef de icoontegels een tegelpaar (blauw op wit, geel op blauw). Het antwoord kan `data-stap` krijgen.

**pat-spreker.** `slide-head` met rechts uitgelijnd een `.chip` met een ronde initiaalcirkel (`<span class="ico blauw" style="border-radius:99px">AB</span>`, `<b>` naam, rol), daaronder `grid g3` of `g4` met kaarten: `.label`, `h3`, één zin.

**pat-notities.** `split`: links `<p class="label">` en `ul.ticks` met drie vragen om over na te denken, rechts de witte `.card.notitieveld`. Op `s-lgroen` of `s-groen`.

## Vormtaal (`.deco`)

Maximaal twee per slide, in een hoek (`tr`, `br`, `bl`, `tl`), aan de kant waar **geen** tekst staat. Op verzadigde slides vol (geen opacity), op lichte en witte slides zacht (`opacity=".15"`–`".3"`). Alleen kleuren die bij de achtergrond mogen (tabel hierboven).

```html
<!-- concentrische ringen, rechtsboven -->
<svg class="deco tr" width="400" height="400" viewBox="0 0 400 400" fill="none">
  <circle cx="290" cy="110" r="170" style="stroke:var(--npuls-oranje)" stroke-width="12" opacity=".25"/>
  <circle cx="290" cy="110" r="98" style="fill:var(--npuls-oranje)" opacity=".18"/>
</svg>

<!-- pulse-curve, linksonder -->
<svg class="deco bl" width="400" height="280" viewBox="0 0 400 280" fill="none">
  <path d="M-10 180 C 70 90, 140 250, 220 160 S 350 60, 420 140" style="stroke:var(--npuls-groen)" stroke-width="14" stroke-linecap="round" opacity=".35"/>
</svg>

<!-- boog, rechtsonder -->
<svg class="deco br" width="380" height="380" viewBox="0 0 380 380" fill="none">
  <path d="M40 340 A 300 300 0 0 1 340 40 L 340 340 Z" style="fill:var(--npuls-geel)" opacity=".25"/>
</svg>

<!-- starburst, rechtsboven -->
<svg class="deco tr" width="420" height="420" viewBox="0 0 480 480" fill="none">
  <path d="M240 20 L270 170 L400 100 L320 230 L460 250 L320 275 L400 400 L268 325 L240 470 L212 325 L80 400 L160 275 L20 250 L160 230 L80 100 L210 170 Z" style="fill:var(--npuls-blauw)" opacity=".14"/>
</svg>

<!-- chevrons, rechtsboven (verzadigde slide) -->
<svg class="deco tr" width="300" height="300" viewBox="0 0 300 300" fill="none">
  <path d="M60 30 L190 150 L60 270" style="stroke:var(--npuls-blauw)" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
```

Een `h2` die over de volle breedte loopt botst met een `tr`-deco: kies dan `br`/`bl`. `qa.mjs` meldt dit als "tekst ligt over decoratie".

## Npuls-template-layouts (v0.3.0)

Nagebouwd uit het officiële pptx-template (`npuls/pptx/Npuls_powerpoint-template.potx`). Vormen staan in `npuls/vormen/`. Voorbeeld van de layouts: `examples/261119_voorbeeld/` in cedapress.

| Klasse op `<section>` | Template-layout | Gebruik |
|---|---|---|
| `lay-titel` (s-roze) | Titeldia | Titelslide; staat al in de frame. Zoals de potx: grote oranje `h1`, oranje `.lede`, `.meta` met twee regels in Cooper (kicker en datum) |
| `lay-driehoek` (s-oranje/s-blauw) | Titeldia 3 | Tweede titel of hoofdstukopening |
| `lay-sectie` (verzadigd) | Sectiescheider | `<p class="nr">Deel 1</p><h1>…</h1>` + bogen |
| `lay-band` (s-blauw/s-oranje) | Tussendia | `.band-l` (groot nummer) + `.band-r` (kop, sub); geen `.body` |
| `lay-quote` (s-roze/s-wit) | Quote | `<p class="quote">` + `<p class="quote-bron">` |
| `lay-blokken` (s-wit) | Tekst en vorm-blokken | `.tegels` met 6× `<img class="tegel">` rechts |
| `lay-vormen` | Afbeeldingen en vormen | Grijs vlak, `.vormen-duo` met 2 tegels |
| `lay-stappen` (s-wit) | Stappen | `<img class="golf" src="npuls/vormen/golf-oranje.svg">` + `.steps` |
| `lay-partner` (s-wit) | Partnerslide | `.partner-paneel` met groot logo en `.partner-logos` |
| `lay-eind` (s-roze) | Einddia | Afsluitslide; staat al in de frame: groot logo vanaf het midden met "Onderwijs **bewegen.**" eronder, zoals de potx. Een slotvraag krijgt een eigen slide |

**Vaste elementen**
- Logo linksboven: `<img class="npuls-logo" src="npuls/vormen/npuls-logo.svg" alt="Npuls">`. Wordt automatisch wit op blauw, groen en oranje. `class="npuls-logo groot"` binnen de inhoud.
- Bogen rechtsonder: `<div class="deco bogen"></div>`. Kleur volgt de variant (oranje op licht/roze, zwart op geel/oranje, wit op blauw/groen). Op lichte inhoudsslides standaard gebruiken; niet combineren met een andere `deco br`.
- Tegels: `tegel-ster-oranje`, `tegel-cirkel-geel`, `tegel-golf-zwart`, `tegel-golf-roze`, `tegel-bogen-roze`, `tegel-doel-groen`, `tegel-schakelaar-blauw`, `tegel-pijl-oranje`, `tegel-chevrons-zwart`, `tegel-stippen-geel`, `tegel-boog-geel` (`.svg`).
- `--npuls-grijs` alleen als layout-vlak (band, driehoek, vormen, stappen), nooit als kaart.
- Grote opsomming op een verzadigde slide: `<ul class="ticks groot">`.
- Navigatie staat linksonder; rechtsonder is voor de bogen.
- Maten staan in de frame, niet inline: tijdlijn, chain/hop, `steps.kol`, voor/na, grafieklabels, chips, notitieveld en heldenkaart zijn ruim genoeg voor 1920x1080. Gebruik geen `style="font-size..."` of padding op die componenten.
- Kleurmodifiers (geen inline kleur): `.big-num`, `.label` en `.chip b` met `blauw`, `oranje` of `groen`. De annotatie `.ann` in een grafiek is standaard blauw.
- Layoutmodifiers: `split breed` (1,5fr/1fr), `split grafiek` (2fr/1fr, gelijke hoogte), `grid kol` (ruimere kaartstapel), `slide-head met-spreker` (kop met spreker-chip rechts), `illu onder` (kleine illustratie onder een lijst), `bars groot` (grote scorebalken).
