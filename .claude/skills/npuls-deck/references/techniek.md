# Techniek

## Opbouw van `index.html`

```
<head>   reveal.min.css, fa/all.min.css, <style>: @font-face → :root-tokens → basis → componenten → per layout
<body>   .reveal > .slides > <section>×N
         #chrome .foot (footertekst · voortgangsstippen · nummer)
         lib/reveal.min.js, lib/gsap.min.js, lib/d3.min.js
         <script>: SHOT · C (kleuren) · NL (getalnotatie) · beeldmerk · pulseField · npChart · notitieveld
                   Reveal.initialize · chrome() · hooks{} · enter()
```

## Anatomie van een slide

```html
<section class="s-xxx" data-id="xxx" data-background-color="#FCF5D4">
  <div class="wrap">
    <div class="kicker c-oranje a">Kicker</div>
    <h2 class="h2 a" style="margin-top:24px">Eerste regel.<br><span class="c-blauw">Tweede regel.</span></h2>
    …inhoud…
  </div>
  <aside class="notes">Speaker notes (toets S)</aside>
</section>
```

- **Canvas:** 1920×1080 met `.wrap` op padding 104/132/96. Reveal schaalt het geheel, dus reken in px op die maat.
- **`.a`:** het element komt bij binnenkomst gestaffeld binnen (opacity en y). Gebruik geen `.a` op elementen die een hook zelf animeert, anders werken de twee animaties tegen elkaar.
- **`data-id`:** dit attribuut koppelt de slide aan een functie in `const hooks={…}`, die bij binnenkomst draait.
- **`data-foot="licht"`:** maakt de footer roze op donkere slides.
- De footer telt de slides automatisch (`01 / 14`). Pas alleen de tekst in `#chrome .foot span:first-child` aan.
- **Fragments** (`class="fragment"`) werken zoals normaal in Reveal. Gebruik ze spaarzaam en luister naar `fragmentshown` als een grafiek moet reageren.

## Hooks en `?shot`

```js
const hooks={ mijnslide(s){ const tl=gsap.timeline({delay:.3}); tl.from(s.querySelectorAll('.x'),{scale:0,stagger:.1}); if(SHOT) tl.progress(1); } };
```

- `?shot` in de URL betekent:
  - geen overgangen;
  - de GSAP-tijdschaal ×50;
  - alle timelines gaan naar `progress(1)`.

  Zo toont een screenshot de eindstand.
- Een eigen timeline die niet via `gsap.globalTimeline` loopt, of een `setTimeout`, moet **zelf** `if(SHOT)` afhandelen.
- Gebruik geen `yoyo` of `repeat` voor een effect dat moet eindigen. Bij `?shot` blijft het halverwege hangen. Gebruik twee opeenvolgende tweens.
- Loops met `repeat:-1` (zoals pulsen) start je alleen als `!SHOT`.

## `npChart`: grafiek uit JSON

```html
<svg class="np-chart" viewBox="0 0 1180 560" aria-label="…"></svg>
<script type="application/json">{
  "type":"line",                        // of "bar"
  "unit":"aantal", "min":0, "max":600,  // optioneel; anders automatisch (nice)
  "labels":["jan","feb","mrt"],
  "series":[{"name":"reeks","color":"#000","values":[300,330,355]}],      // bar: meerdere series = gegroepeerd; "colors":[…] = kleur per staaf
  "band":{"name":"marge","color":"#DD784B","lo":[150,190,230],"hi":[450,470,480]},  // alleen bij line
  "target":{"value":440,"label":"doel","color":"#3D68EC"}
}</script>
```

- Het `<script>` moet **direct** na de `<svg>` staan.
- Kleuren zonder opgave volgen de volgorde blauw → oranje → groen → zwart.
- De getallen gebruiken de Nederlandse notatie (1.240).
- De animatie start bij binnenkomst: de lijn wordt van links naar rechts onthuld en de staven groeien.
- Op een slide zonder eigen hook start de grafiek ook vanzelf.
- Wil je een complexere grafiek? Schrijf dan D3 in een eigen IIFE. Volg daarbij de stijl van `npChart`:
  - assen in `--g400`;
  - grid in `--g100`;
  - lettergrootte 16–19px;
  - geen 3D en geen taartdiagrammen.

## Tooltip (`.tip`)

```html
<div class="… tip" style="position:relative">
  <span class="tip-i"><i class="fa-solid fa-question"></i></span>
  …
  <div class="tip-pop"><span class="tk">Zo lees je het</span><p>Twee of drie zinnen, <b>kort</b>.</p></div>
</div>
```

- De popover opent bij hover **links** van het element. Zet `.tip` dus op elementen aan de rechterkant van de slide.

## Notitieveld

`.vv2-txt` is contenteditable en wordt bewaard in `localStorage` onder de sleutel `npdeck-notes-<titel>`. De sleutel verschilt dus per deck, zolang je `<title>` aanpast. Toetsaanslagen in het veld gaan niet naar Reveal.

## QR-codes

Zet QR-codes als SVG in `lib/` en verwijs ernaar met `<img src="lib/qr_x.svg">` op de plek van `.qr-ph`.

- Genereer ze met Python `segno` als dat al geïnstalleerd is: `segno.make(url, error='m').save('lib/qr_x.svg', scale=10, border=2)`.
- Installeer niets zonder akkoord van de gebruiker. Laat het anders de gebruiker zelf aanleveren.

## Controle

```bash
scripts/shoot.sh <deckmap>        # alle slides → <deckmap>/../.shots/NN.png
scripts/shoot.sh <deckmap> 5 6    # alleen slides 5 en 6 (0-based)
```

- Het script gebruikt headless Firefox met een tijdelijk profiel.
- Bekijk alle PNG's, of maak er een contactsheet van met PIL als die er is.
- **Hover testen:** kopieer `index.html` naar een tijdelijk `zz_t.html` en voeg vóór `</style>` dit toe: `.tip-pop{opacity:1!important;visibility:visible!important;transform:translate(0,-50%)!important}`. Maak de screenshot en verwijder het bestand daarna.
- Ruim `.shots/` op na de controle.

## Valkuilen

- **`</script>` in een JS-commentaar of string** sluit het script-blok af. Daardoor start Reveal niet en zijn alle slides leeg.
- `getComputedTextLength()` geeft 0 op een slide die nog verborgen is. Schat de breedte (aantal tekens × ~9px bij 16px) of meet pas in de hook.
- **Snap-Firefox kan `/tmp` niet lezen.** Werk onder `~/`.
- Gebruik absolute paden bij `--screenshot`.
- Een lange titel met een los woord op de laatste regel: herschrijf hem, of geef `max-width` en `text-wrap:balance` mee (staat al op h1–h3).
- Een kale `.ch-st b` of `.card b` stijlt ook geneste `<b>` (bijv. in een tooltip). Scope je selectors.
- Bij grote ingrepen met Python: controleer met `assert s.count(old)==1` dat het fragment precies één keer voorkomt en vervang het dan. Gebruik geen `%`-formatting (bijv. "95%"). Gebruik `.replace('__DATA__', json.dumps(...))`.

## Performance (geen haperingen)

Gemeten met een Chromium-trace (paint en raster per slide). Deze regels houden een deck vloeiend:

- **Niets animeert buiten beeld.** De starter pauzeert CSS-animaties op slides die niet `.present` zijn. Een JS-loop (canvas, GSAP met `repeat:-1`) start je in de hook en stop je in `enter()` voor andere slides.
- **Geen `backdrop-filter` en geen SVG-`filter` (blur) op iets wat beweegt of erboven ligt.** Die worden elk frame opnieuw berekend. Gebruik een brede, halfdoorzichtige lijn of een vaste gradient als gloed.
- **Beweeg met `transform`, nooit met `left`/`top`/`width`.** Zet bewegende dingen (treintjes, cursors) in een eigen element met `will-change:transform` in plaats van ze binnen een grote SVG te verschuiven. Een verandering in een SVG laat de hele SVG opnieuw tekenen.
- **Statische, zware achtergronden** (skyline, patronen, honderden ramen) krijgen `will-change:transform`. Zo worden ze één keer gerasterd en niet bij elke verandering erboven.
- **SMIL (`animateMotion`) vermijden.** Laat GSAP een `transform` zetten met `getPointAtLength`.
- **Canvas:** teken wat stilstaat één keer (als achtergrondafbeelding) en per frame alleen het bewegende deel (zie `pulseField`).
- **Knipperende of tellende details** in een grote SVG kosten veel. Laat ze weg of zet ze in een eigen laag.
- **Meten:** start Chromium uit de Playwright-cache (`~/.cache/ms-playwright/chromium-*/chrome-linux/chrome --headless=new --remote-debugging-port=…`) en lees via de DevTools-WebSocket een trace uit (`Tracing.start`, `console.timeStamp` per slide). Tel `RasterTask`/`Paint` per slide op. Het lukt alleen met `--no-sandbox` en alleen voor lokale bestanden.
