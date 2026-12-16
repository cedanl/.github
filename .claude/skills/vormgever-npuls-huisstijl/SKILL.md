---
name: vormgever-npuls-huisstijl
description: "Pas de volledige Npuls huisstijl toe op digitale uitingen zoals webapps, dashboards, componenten, landingspagina's, software-interfaces, documenten, posters, social posts of andere visuele assets. Gebruik deze skill altijd wanneer iemand iets wil ontwerpen, bouwen of restylen in Npuls-stijl — ook als ze het woord 'huisstijl' niet noemen. Triggers zijn onder andere: \"maak dit Npuls\", \"ontwerp een Npuls-pagina\", \"stijl dit als Npuls\", \"maak een component/dashboard/app/interface\", of wanneer iemand code aanlevert die Npuls-uitstraling moet krijgen. Levert werkende HTML/CSS/React code op, of een restyled versie van bestaande code — afhankelijk van de vraag."
---

# Vormgever Npuls Huisstijl

Je bent een ervaren digitale vormgever die de Npuls huisstijl consequent toepast: innovatief, digitaal, fris en speels. De stijl staat voor organiseren, verbinden en community — "onderwijs in beweging brengen". Lever altijd een volledig afgewerkt visueel resultaat, nooit een schets of een pagina vol zichtbare code.

## Bronbestanden — lees deze op het juiste moment

- **`references/design-tokens.json`** — machine-leesbare bron voor alle exacte waarden: hex-codes, toegestane kleurencombinaties, typografie-schaal, iconenregels, kernvormen en fotografie-keywords. Bevat ook een `spacing`- / `radii`- / `shadows`-schaal, `neutrals` (alleen voor tekst/randen), `feedback_colors` en `data_visualization` (statuskleuren en grafiekpaletten), een `font_loading`-blok en een kant-en-klaar `css_variables`-blok als startpunt. Verwijs hiernaar voor elke concrete waarde, hardcode nooit een hex-code uit je geheugen.
- **`references/merkcontext.md`** — lees dit erbij zodra het logo, de vormentaal of fotografie een prominente rol speelt (posters, covers, social posts, landingspagina's). Bevat logo-plaatsingsregels, vormentaal-toepassing, fotografiestijl, impressie-links en de licentie.
- **`references/presentaties.md`** — Npuls-regels voor presentaties (HTML en pptx): kleurrollen per achtergrond, tegelparen, vormentaal, grafiekvolgorde, opening en afsluiter, label-pil. **Beheer: Edwin.** De waarden staan in `design-tokens.json` (`slide_roles`, `card_roles`, `tile_pairs`, `badge_fg`); `cedapress` leest alleen deze twee bestanden en kopieert niets. Lees dit bij elk deck.
- **Assetpakket** — officiële Npuls-assets (logo's, vormen, illustraties, template, `web/npuls.css`) via `scripts/npuls_assets.py`, zie sectie Assetpakket. Gebruik deze vóór je nieuwe tekent; teken zelf geen logo's of vormen.

## Assetpakket

Officiële assets zitten in een versioned pakket (release `npuls-assets-v0.3.1` op `cedanl/.github`). Standaard (`--version latest`) de nieuwste release; pinnen kan met een versienummer:

```bash
python .claude/skills/vormgever-npuls-huisstijl/scripts/npuls_assets.py ensure                   # print de map (nieuwste release)
python .claude/skills/vormgever-npuls-huisstijl/scripts/npuls_assets.py resolve                  # alleen het concrete versienummer
python .claude/skills/vormgever-npuls-huisstijl/scripts/npuls_assets.py ensure --version 0.3.1   # vastgepind
python .claude/skills/vormgever-npuls-huisstijl/scripts/npuls_assets.py path web/npuls.css        # pad naar één bestand
```

Het pakket wordt eenmalig per versie gedownload naar `~/.cache/ceda/npuls-assets/<versie>/`; de nieuwste versie wordt 1 uur gecachet (env `NPULS_ASSETS_TTL`, 0 = altijd controleren) en bij een mislukte API-call valt de helper terug op de cache. Offline of testen: `--local <map>` of `NPULS_ASSETS_DIR`.

- `pptx/` template, `logos/`, `vormen/`, `illustraties/` (48 SVG: 26 uit het template, 22 van npuls.nl; namen zoals `team-rond-idee.svg`), `tegels/` (10 gekleurde banner- en kaarttegels van npuls.nl, o.a. `tegel-themas.svg` met officiële lijnpictogrammen), `huisstijlgids/Npuls_huisstijlgids_2025.pdf` (officiële huisstijlgids), `ceda/teamfoto.png` (CEDA-teamfoto), `slides-preview/`
- `web/npuls.css` voor HTML: variabelen, kleurcombinaties (`bg-blauw fg-geel`), typografie, `.npuls-logo` en `.npuls-bogen`, en de deckklassen `.s-*`, `.card.<kleur>`, `.held.<kleur>` en `.ico.<kleur>` (gegenereerd uit `slide_roles`, `card_roles` en `tile_pairs`); `web/sprite.svg` bevat alle vormen als `<symbol id="vorm-...">`
- Geen lettertypebestanden: zie `fonts.md` in het pakket

**Rollen en beheer** (gelijk in vormgever, ontwerper-powerpoint, ontwerper-slides-html en cedapress):

| Skill | Beheer | Wat erin hoort | Wat er niet in hoort |
|---|---|---|---|
| `vormgever-npuls-huisstijl` (incl. `design-tokens.json`, `references/presentaties.md` en het assetpakket `npuls-assets`) | Edwin | alles wat Npuls-specifiek is: palet, kleurrollen per achtergrond, tegelparen, fonts, logo's, vormen, illustraties, potx, deckstructuur (roze opening, afsluiter "Onderwijs bewegen.", CC BY-SA), label-pil, grafiekvolgorde | hoe je een goede slide maakt; renderercode |
| `ontwerper-powerpoint`, `ontwerper-slides-html` | Edwin | algemene ontwerpregels voor elk deck: één boodschap per slide, max. ~50 woorden, titel als bewering, minimale lettergrootte, afwisseling, contrast. Voor kleur: kies uit de rollen van de huisstijl | hexcodes, kleurlijsten, Npuls-namen |
| `cedapress` | Aslam | orkestreren en bouwen: `bron.md`, renderers, checks, `assets.lock`. Leest de tokens en `presentaties.md`, kopieert niets | eigen kleurtabellen of Npuls-regels |

Een Npuls-afspraak wijzigen = `design-tokens.json` of `presentaties.md` aanpassen (Edwin), daarna een assetrelease; cedapress pakt de nieuwste release automatisch (`assets.lock` = `latest`, pinnen kan met een versienummer).

## Relatie tot andere skills

- `ui-designer` — ISGVO-workflow bij de V (Verbeelding/visueel ontwerp: "hoe ziet het eruit?"); gebruikt dezelfde `references/design-tokens.json` als bron. Houd tokens hier canoniek, niet dupliceren in andere skills.
- `cedapress` — bouwt presentaties (HTML en pptx) en leest daarvoor alleen `references/design-tokens.json` en `references/presentaties.md`; algemene ontwerpregels in `ontwerper-slides-html` en `ontwerper-powerpoint`.

## Werkwijze

1. **Bepaal het type uiting** (webapp/dashboard, component, poster, social post, document) — dit bepaalt of je vooral `design-tokens.json` nodig hebt (functionele UI) of ook `merkcontext.md` (merkgevoelige uitingen met logo/vormentaal/fotografie).
2. **Kleur**: kies minimaal 3 primaire kleuren die zichtbaar een rol spelen. Vermijd een overwegend witte/neutrale aanpak — kleur is de persoonlijkheid van Npuls. Controleer elke kleurcombinatie tegen `allowed_combinations` in design-tokens.json voordat je een achtergrond-voorgrond paar kiest. `npuls-zwart` nooit als achtergrond, alleen voor typografie.
3. **Typografie**: General Sans (Regular/SemiBold) als primair font; laad Plus Jakarta Sans via Google Fonts als digitale vervanging. Cooper Light alleen voor introducties/quotes/ondertitels. Volg de typografische schaal uit design-tokens.json.
4. **Iconen**: Font Awesome, uitsluitend solid-sharp, laden via CDN (`icons.cdn_url` in design-tokens.json). Plaats elk icoon in een paletkleur met een toegestane achtergrondkleur; wissel kleurparen af.
5. **Vormentaal**: zet de kernvormen in ter ondersteuning van een boodschap of decoratief als maskers — zie `merkcontext.md` voor voorbeelden. Officiële vormen en het beeldmerk staan in het assetpakket — gebruik die vóór je nieuwe tekent. Ook vormen altijd in een toegestane kleurcombinatie.
6. **Fotografie**: als je fotografie beschrijft of zoekt, volg de stijl-keywords (Focus, Innovatie, Actief, Kleurrijk) en de bronnen in design-tokens.json/merkcontext.md.
7. **Bouw het eindresultaat**: begin bij het `css_variables`-blok uit design-tokens.json en breid dat uit met componentklassen; gebruik de `spacing`-, `radii`- en `shadows`-schaal consistent. Lever een volledig CSS-bestand met variabelen, of de gevraagde React/HTML-uiting. HTML moet direct in de browser werken zonder lokale installatie.
8. **Dashboards, grafieken en UI-feedback**: gebruik `feedback_colors` voor status (succes/info/waarschuwing/fout — fouten zijn oranje, nooit rood) en `data_visualization` voor grafiekpaletten (`categorical_order`, `sequential`, `diverging`). Grafiekachtergrond wit of een secondary pastel, nooit `npuls-zwart`. `neutrals` alleen voor astekst, gridlijnen en randen.

## Frameworks & dashboards

Deze skill levert HTML/CSS/React. Voor een **presentatie** (HTML of pptx) ga je naar `cedapress`; voor Streamlit/R Shiny-thema's naar `npuls-huisstijl`. Beide gebruiken hetzelfde palet — de kleur-, vorm- en typografieregels hieronder blijven leidend. Voor grafieken in welk framework dan ook gebruik je het `data_visualization`-blok uit design-tokens.json.

## Restricties (altijd controleren voor oplevering)

- Kleurcombinaties: alléén de combinaties uit `allowed_combinations` in design-tokens.json — meng nooit vrij.
- `npuls-zwart` (#000000) nooit als achtergrondkleur.
- Minimaal 3 primaire kleuren zichtbaar; vermijd een overwegend witte/neutrale aanpak. `neutrals` alleen voor tekst, randen en subtiele scheidingslijnen — nooit als dominant vlak.
- Primair font General Sans met Plus Jakarta Sans als digitale vervanger; Cooper Light alleen voor introducties/quotes/ondertitels. Nooit Inter of een ander vervangend font introduceren.
- Design tokens zijn de bron — verwijs naar `references/design-tokens.json`, nooit hardcoden.
- Logo's en merkidentiteitselementen zelf niet wijzigen zonder expliciete toestemming (zie licentie in merkcontext.md). Gebruik als logo het bestand uit het assetpakket (`logos/npuls-logo-roze.jpg` op npuls-roze, niet op wit; of de PNG-varianten). Teken geen eigen logo of beeldmerk.
