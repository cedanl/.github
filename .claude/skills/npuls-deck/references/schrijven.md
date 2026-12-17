# Schrijven

## Verhaalopbouw

Een stakeholderdeck volgt bijna altijd vier bewegingen:

1. **Wie en waarom**: titel, team, bewijs, urgentie (timeline), de kernvraag (statement).
2. **Hoe het werkt**: zo concreet mogelijk, met één voorbeeld, één getal en één grafiek.
3. **Hoe het past en waar we heen gaan**: wat er al staat (checklist), voor wie (personas), wat er komt.
4. **Gesprek**: vragen (qa), eerlijk-is-eerlijk (spreker), notities, slot.

Aandachtspunten:

- Begin bij **mensen en hun vragen**.
- Eindig met **open notities**, niet met afspraken die vooraf al zijn ingevuld.
- Leg uit voordat je vergelijkt.
- Reken ~2 minuten per slide. Schrap eerst de ondersteunende uitlegslides.

## Titels

- Een titel is één gedachte, meestal in **twee korte zinnen**: "Eén bron. Drie toepassingen."
- De tweede regel krijgt een accentkleur.
- De titel zegt de **conclusie**, niet het onderwerp. Schrijf dus "Het aantal aanvragen verdubbelt", niet "Aanvragen".
- Er mag geen los woord op de laatste regel staan. Herschrijf de titel in dat geval.
- De kicker is het onderwerp (2–5 woorden). De titel is de boodschap.

## Toon

- **Samenwerkend.** Het publiek is een partner. Gebruik geen "wij tegen jullie", geen competitie en geen "beter dan".
- **Direct.** Spreek mensen aan met "je" of "we" en gebruik nooit "u/uw". Gebruik actieve zinnen.
- **Eerlijk.** Benoem zelf de beperkingen, wat illustratief is en wat nog niet gebouwd is.
- **Gewone taal.** Jargon leg je uit, of je zet het in de sprekerstekst of de notes.
- **Data.** Geef een datum alleen als hij vastligt. Anders schrijf je "rond" of "begin" (bijvoorbeeld "begin volgend jaar").
- **Cijfers.** Gebruik de Nederlandse notatie (1.240; 12%). Ronde getallen ("100+") verouderen minder snel. Noem de bron in de notes.

Controleer na elke ronde: `grep -niE '\b(u|uw)\b' index.html` en lees de titels hardop.

## Sprekerstekst (`assets/sprekerstekst-template.html`)

Elke slide krijgt een `<section class="s" id="sN">` met:

- **nr**, **titel**, **tijd** (`.t`) en optioneel een **spreker** (`.who`);
- **Kern**: één zin die moet blijven hangen;
- **Zeg**: uitgeschreven spreektekst tussen aanhalingstekens, zoals je het zegt, in de ik/we-vorm;
- **Doen**: klikken, hoveren, pauzeren, het woord geven;
- **Overgang**: de brug naar de volgende slide.

Verder geldt:

- Zet een deelkop (`<div class="act">`) per beweging.
- Houd de inhoudsopgave (`nav.toc`) en de nummering gelijk aan het deck.
- In de header staan de rode draad in één zin en 2–3 toonafspraken.
- Het bestand print netjes (`@media print`).
