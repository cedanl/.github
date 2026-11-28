# Lessen uit de eerste twee projectrepo's

Gebruik dit als checklist bij elke ronde op README, docs en figuren. Elke regel komt uit een correctie in `cedanl/sectorale-informatievoorziening` of `cedanl/uitnodigingsregel-overzicht`, met de reden erbij.

## README

- **Op hoofdlijnen vanaf de eerste versie.** Geen voorbehouden, drempelwaarden, privacy- of juridische kanttekeningen, geen "nog niet getoetst". Reden: details maakten de pagina "slechter, moet kort en duidelijk". Details gaan naar een docs-pagina, open punten naar issues.
- **Geen meta-tekst.** Niet "deze repo beschrijft…", niet "namen van bestanden zijn de namen die DUO gebruikt". Begin met het probleem of met wat het is.
- **Geen zinnen over hoe iets bijdraagt aan een ambitie** ("dit draagt bij aan de Npuls-ambitie"). Reden: de lezer weet dat al; het leest als vulling.
- **Geen gespreksagenda of beleidsadvies.** "Waar we graag over in gesprek gaan" was "veel te direct". "Kansen" is het verst dat de pagina gaat.
- **Ambitie is geen feit.** Wat de richting is ("OCW opnemen", "hbo en wo") staat als doel of als iets om te verkennen, nooit als iets dat al zo is. Een hulpmiddel is een mogelijkheid, geen verplichting.
- **Noem alleen wat aantoonbaar werkt.** Wat nog niet getoetst is, staat in `docs/richting.md` bij Nu en Volgende stap.
- **`docs/richting.md` is een leesbaar verhaal** in hele zinnen, geen losse notities. Reden: een eerste versie op basis van korte notities "moet wel meer zijn dan alleen mijn mini notes".
- **Linken, niet kopiëren.** Inhoud uit de productrepo's staat daar; de projectrepo verwijst. Reden: gekopieerde tekst loopt uit de pas zodra de productrepo verandert.
- **Geen partnerorganisaties als afzender of eigenaar.** Uitzondering alleen als de gebruiker die expliciet maakt, dan met link naar hun site.
- **Exacte externe namen.** Bestanden, regelingen en organisaties bij hun officiële naam (bijv. de DUO-naam uit het Programma van Eisen), met een link naar waar je het ophaalt. Een getal krijgt zijn reden ("minstens 6 jaar voor volledige cijfers"). Terminologie uit geheugen eerst nagaan.
- **Terminologie gelijk overal.** Dezelfde woorden in README, docs, figuren, repo-beschrijving en profielpagina (bijv. "hbo en wo", niet "ho").
- **Ordening op de vraag van de lezer**, niet op organisatie of sector.
- **Logo van een product in de H1**, met `align="right"` en `height="40"`. Boven de H1 loopt de lijn van GitHub door het logo. Geen Npuls-logo.
- **HTML-tabellen** waar cellen lijsten bevatten: `valign="top"` op elke cel, één `<li>` per item, dezelfde `width` per kolom in tabellen die onder elkaar staan.
- **Na elke ronde**: kijk of een sectie beter een eigen docs-pagina krijgt. Elke docs-pagina begint met "Terug naar de [projectpagina](../README.md)."

## Figuren

- **Labels eerst afstemmen, dan bouwen.** Leg de tekst van elk vak voor en wacht op akkoord. Reden: vaklabels zijn in beide repo's meerdere rondes herschreven.
- **Een vak heet naar wat het oplevert of doet** ("Inschrijvingshistorie", "Signaleren"), gelijk over kolommen heen. Niet naar een repo (die staat in de tabel van de README) en niet hetzelfde woord als de legenda ("Bruikbaar maken" als titel van elk oranje vak was "precies niet wat ik wil").
- **Elke lijn is te herleiden** tot de README en de productrepo. Geen verzonnen verbanden.
- **Witte achtergrond in de SVG zelf**, voor het donkere thema van GitHub. `Tekening.achtergrond()` doet dit.
- **Alleen toegestane kleurcombinaties.** `npuls_svg.check_kleur` stopt bij een verboden paar in een vak; zet hem ook in eigen tekenfuncties.
- **Tekst past niet? Kort de tekst in**, maak het vak niet breder.
- **Een `<img>` met SVG is op GitHub niet klikbaar.** Links in een figuur werken daar niet; zet links in de tekst eronder.
- **Alt-tekst in de README bijwerken** als de gegevens veranderen. `beschrijving()` in het script levert de tekst.
- **Grenzen per figuur in de project-skill.** Komt er meer bij dan past, overleg over een andere indeling in plaats van volproppen.

## Werkwijze

- **Spar of brainstorm vóór de eerste versie** en leg besluiten per ronde vast in de spec ("Ronde 2: …"). Benoem aannames als aannames.
- **Een gemergede branch niet hergebruiken.** Nieuwe ronde = nieuw issue, nieuwe branch, nieuwe PR.
- **Links controleren vóór de PR**: alles geeft 200. Een link die afhangt van een PR in een andere repo (bijv. een presentatie in `clidev-presentaties`) pas opnemen als die PR gemergd is, of expliciet melden.
- **Reageer niet namens de gebruiker op issues van collega's** zonder de vraag te begrijpen.
