# Libraries in `lib/`

Alles staat lokaal. Er zijn geen npm-, CDN- of buildstappen. Laad een library met een `<script src="lib/…">` of `<link>` in `<head>` of onderaan `<body>`.

| Bestand | Library | Versie | Licentie | Waarvoor |
|---------|---------|--------|----------|----------|
| `reveal.min.js`, `reveal.min.css` | reveal.js | 5.1.0 | MIT | Slide-engine: navigatie, hash-URL's, fragments, speaker notes (S), overzicht (Esc), PDF-export (`?print-pdf`) |
| `gsap.min.js` | GSAP (core) | 3.12.5 | GreenSock Standard License (gratis, ook commercieel sinds 3.13) | Alle animaties, timelines en tellers |
| `d3.min.js` | D3 | 7.9.0 | ISC | Schalen, assen en `formatLocale` (nl) voor grafieken |
| `fa/css/all.min.css` + `fa/webfonts/*.woff2` | Font Awesome Free | 6.5.2 | Icons CC BY 4.0, fonts SIL OFL 1.1, code MIT | Iconen (`fa-solid`, `fa-brands`; `fa-regular` beperkt) |
| `pjs.woff2`, `pjs-italic.woff2` | Plus Jakarta Sans (variabel) | – | SIL OFL 1.1 | Huisstijlfont (General Sans-substituut) |

Er zijn geen GSAP-plugins geladen. Wil je er een (bijv. MotionPathPlugin of SplitText)? Leg het bestand dan in `lib/`, laad het na `gsap.min.js` en roep `gsap.registerPlugin(...)` aan.

## Toevoegen of bijwerken

1. Download de minified build één keer naar `lib/`, met akkoord van de gebruiker (op deze machines wordt niets zonder verzoek geïnstalleerd).
2. Laad hem lokaal, nooit vanaf een CDN.
3. Controleer de licentie en zet die in de tabel hierboven.
4. Test het hele deck opnieuw met `shoot.sh`. Een nieuwe Reveal-versie kan de schaal of de fragments veranderen.

## Exporteren

- **PDF:** open `index.html?print-pdf` in Chrome of Chromium en kies Afdrukken → Opslaan als PDF, liggend, zonder marges. Animaties staan dan in hun eindstand, mits de hooks `?shot`-bewust zijn. Combineer ze waar nodig: `?print-pdf&shot`.
- **Delen:** gebruik de zip (`scripts/zip_deck.py`). Alleen `index.html` mailen werkt **niet**, want dan ontbreekt `lib/`.
