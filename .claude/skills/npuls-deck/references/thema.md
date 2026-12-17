# Thema

De bron van alle waarden is `vormgever-npuls-huisstijl/references/design-tokens.json`. Hieronder staat wat het deck daarvan gebruikt (`:root` in de starter).

## Kleuren

| Token | Hex | Rol |
|-------|-----|-----|
| `--blauw` | `#3D68EC` | Primair; achtergrond van titel, slot en donkere slides; accent in koppen |
| `--oranje` | `#DD784B` | Accent, kicker, "Oranje"-status |
| `--groen` | `#00AF81` | Accent, "Groen"-status, achtergrond van stats en notities |
| `--geel` | `#F4D74B` | Tekst op blauw, "in de maak"-band, highlights |
| `--roze` | `#F4D9DC` | Tekst op blauw of groen, zachte achtergrond |
| `--zwart` / `--wit` | `#000` / `#FFF` | Tekst, kaarten |
| `#D63B3B` | rood | **Alleen** de status "Rood" |
| `--l-groen` `--l-blauw` `--l-roze` `--l-oranje` `--l-geel` | `#CCEEE6` `#D6E2FD` `#FAEAEA` `#FFE4D8` `#FCF5D4` | Achtergronden van inhoudsslides |
| `--g100` … `--g800` | grijzen | Randen, assen, secundaire tekst. Nooit als vlakkleur |

**Achtergronden** zet je met `data-background-color` op de `<section>`.

- Licht: `#FCF5D4`, `#FFE4D8`, `#F4D9DC`, `#D6E2FD`, `#CCEEE6`, `#FFFFFF`.
- Donker: `#3D68EC` en `#00AF81`. Geef een donkere slide `data-foot="licht"` als de footer roze moet zijn.

**Combinaties die werken** (tekst op vlak):

- roze, geel of wit op blauw;
- zwart op geel, oranje of groen;
- blauw op geel;
- zwart op alle lichte achtergronden.

Zet geen oranje tekst op blauw en geen geel op wit.

## Typografie

- Font: Plus Jakarta Sans (variabel 200–800, in `lib/pjs*.woff2`). `--font` noemt eerst 'General Sans', voor wie die lokaal heeft.
- `--serif` (Cooper Light → Georgia) gebruik je alleen voor `.lead` en citaten.

| Klasse | Grootte | Gebruik |
|--------|---------|---------|
| `.h-hero` | 150px / 800 | Alleen titel en slot |
| `.h1` | 104px / 800 | Statementslides |
| `.h2` | 76px / 700 | Standaard slidetitel |
| `.lead` | 40px serif | Inleidende zin |
| `.body` | 30px | Lopende tekst (spaarzaam) |
| `.small` | 22px | Bijschrift |
| `.kicker` | 22px, hoofdletters, spatiëring .16em | Label boven elke titel |

Een titel bestaat meestal uit twee regels: regel 2 staat in een `<span class="c-blauw">` (of c-oranje/c-roze), met een `<br>` ertussen. Er staat geen tekst kleiner dan 15px op een slide.

## Vormen en beeld

- **Beeldmerk:** `<svg viewBox="0 0 72 72"><g id="mark" fill="#F4D9DC"></g></svg>`. De engine vult het met 70 stippen. Gebruik het alleen op de titelslide in de brandrow.
- **Kernvormen** (inline SVG, klasse `.shape`, staan in de starter):
  - starburst (stats);
  - concentrische ringen (statement);
  - bogen (checklist);
  - pulse-veld (canvas, titel en slot).

  Meer vormen vind je in `vormgever-npuls-huisstijl/assets/shapes/`.
- **Iconen:** Font Awesome 6.5 Free, met `fa-solid` en `fa-brands`. Zet een icoon altijd in een `.ico`-tegel met een tokenkleur als achtergrond.
- **Radii:** `--r-md` 12, `--r-lg` 20, `--r-xl` 32. **Schaduw:** `--sh-md` en `--sh-lg`.
- Gebruik geen foto's, tenzij de gebruiker ze aanlevert. Gebruik geen stockbeeld en geen AI-afbeeldingen.

## Status (Groen / Oranje / Rood)

Gebruik de meters `.meter.m-g/.m-o/.m-r` en de tekstklassen `.t-g/.t-o/.t-r`. Geef elke status altijd een handelingsadvies, bijvoorbeeld "Groen · op koers".
