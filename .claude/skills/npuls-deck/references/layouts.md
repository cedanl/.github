# Layouts

## In de starter (`assets/starter/index.html`)

Elke layout is een `<section>` met een eigen `data-id` en een eigen `s-…`-klasse. Je kunt een layout dupliceren. Het `data-id` hoeft niet uniek te zijn, maar slides met hetzelfde id delen dezelfde hook.

| # | data-id | Klasse | Wat het is | Gebruik voor | Hook (animatie) |
|---|---------|--------|------------|--------------|-----------------|
| 1 | `title` | `s-title` | Blauwe hero met pulse-veld, beeldmerk en brandrow "CEDA · Npuls × partner", plus pills voor datum en sessie | Opening | het beeldmerk springt open, het pulse-veld beweegt |
| 2 | `team` | `s-team` | 6 persoonskaarten in twee kolomgroepen (partner en CEDA): avatar-letter, naam, rol, wat de persoon doet en zijn of haar vraag | Voorstelronde | – |
| 3 | `stats` | `s-stats` | Groene slide met 4 grote kerncijfers (`data-count`, `data-suffix`) die optellen, en een citaat- of bronregel | Geloofwaardigheid, bewijs | tellers, starburst-vorm |
| 4 | `timeline` | `s-timeline` | Tijdlijn met markers (`left:%`, klasse `now` voor het accent) en 3 gekleurde tegels | Urgentie, planning, "waarom nu" | de balk groeit, de markers vallen in |
| 5 | `statement` | `s-statement` | Grote stelling met `<em>`-accenten en 3 pijlers | Kantelmoment, kernprincipes | concentrische ringen |
| 6 | `chart` | `s-chart` | `npChart`-grafiek (lijn met band en doel, of staven) met 4 zijkaarten, waarvan één met een tooltip | Data laten zien | lijn wordt getekend, punten verschijnen, staven groeien |
| 7 | `status` | `s-status` | Uitleg van Groen/Oranje/Rood naast een tabel met bandbreedte-track en meter | Statussen, betrouwbaarheid, RAG-overzicht | tracks en meters vullen zich |
| 8 | `checklist` | `s-checklist` | Donkerblauwe slide met 4 vinkjes en een geel blok "In de maak" | Wat er al staat en wat in de maak is | de vinkjes draaien in, bogen worden getekend |
| 9 | `cards` | `s-cards` | 4 kaarten met icoon en een groene band onderaan | Vier punten, principes, voordelen | – |
| 10 | `personas` | `s-personas` | 3 gekleurde doelgroepkaarten met een mini-UI (getal, tegels, terminal) | Voor wie, gebruiksscenario's | – |
| 11 | `qa` | `s-qa` | 4 vraag- en antwoordkaarten | Bezwaren benoemen voordat iemand anders het doet | – |
| 12 | `spreker` | `s-spreker` | Sprekerpil "Aan het woord" en 4 kaarten met label | Een collega het woord geven, roadmap, "eerlijk is eerlijk" | – |
| 13 | `notes` | `s-notes` | Notitieblok waarin je live kunt typen (contenteditable + localStorage), met knoppen Kopieer en Wissen | Afsluiten met wat je meeneemt (geen vooraf ingevulde afspraken) | – |
| 14 | `close` | `s-close` | Blauwe slotslide met pulse-veld en twee zwevende QR-kaarten | Afsluiting, links | pulse-veld |

Je kunt de layouts vrij combineren. Een sessie van 30 minuten heeft meestal ~10–14 slides. Wissel lichte en donkere achtergronden af. Zet niet twee keer achter elkaar dezelfde layout, tenzij het bewust een reeks is.

## Nieuwe layout maken

Bouw een nieuwe layout alleen als geen enkele bestaande layout past. Houd je dan aan deze regels:

- Gebruik de `.wrap` + `.kicker` + `.h2`-kop.
- Kies een achtergrond uit `thema.md`.
- Gebruik de componenten `.card`, `.ico`, `.pill` en `.tag-illu`.
- Geef de CSS een eigen prefix.
- Zet `.a` op de elementen die moeten binnenkomen.
- Schrijf alleen een hook als de slide iets moet laten zien wat `.a` niet kan.
