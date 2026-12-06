---
icon: lucide/list-checks
---

# Per situatie

### Een nieuw signaal

Een instelling heeft een vraag, of iemand in het team ziet een kans. Plak wat je weet uit het incheckgesprek en zeg "Verwerk dit signaal in ceda-wiki". De velden die Claude probeert in te vullen staan in de [1.1 Signaalnotatie](https://github.com/cedanl/ceda-wiki/blob/main/wiki/werkwijze/1.1-signaalnotatie.md). Wat je niet weet, blijft leeg. Na deel-met-wiki staat het signaal in `wiki/signalen/` en in de signaallijst in het overzicht.

### Poort 1: een signaal wordt een project

Na de maandelijkse signaalweging besluit het team of een signaal verkend wordt. Is de uitkomst "verkennen", zeg dan: "Draai open-project voor het signaal over &lt;onderwerp&gt;". Claude loopt de drie controlevragen van poort 1 met je langs en maakt de projectpagina, het initiatiedocument en het poortbesluit.

Is de uitkomst zijspoor, samenvoegen of niet doen, plak dan de uitkomst van de weging met "Verwerk dit in ceda-wiki". Claude werkt de signaalpagina bij.

### Poort 2 tot en met 5

Is er bij een poort besloten, zeg dan: "Draai poortbesluit voor &lt;project&gt;". Claude loopt de drie controlevragen van die poort langs, legt de uitkomst vast en zet het project op het juiste station.

### Werk aan een project zonder poort

Voortgang, een gesprek met een instelling of een onderzoeksresultaat. Plak het en zeg "Verwerk dit voor project &lt;naam&gt;". Het komt in `wiki/projecten/<project>/onderzoek/` of als aanvulling op de projectpagina. Het station verandert niet.

### Een artefact

Een verkencanvas, testkaart of ander document van een station. Plak het of sleep het bestand in de terminal en zeg welk artefact het is en voor welk project. Het komt in `wiki/projecten/<project>/artefacten/`, met het nummer en de naam uit de metrolijn als bestandsnaam.

### Een teamoverleg

Verslagen van de vaste CEDA-overleggen (teamoverleg, sprintreview, signaalweging) komen in `wiki/overleggen/`. Plak het verslag en zeg om welk overleg het gaat. Claude vraagt of het verslag gedeeld mag worden en kijkt daarna per besluit wat het raakt:

- **Een teamafspraak:** Claude zet een aanpassing van `wiki/werkwijze/teamafspraken.md` klaar.
- **De metrolijn zelf:** Claude noteert het als voorstel voor de curator; de metrolijnpagina's past alleen de curator aan.
- **Een werkafspraak op cedanl.github.io:** Claude zet het als actiepunt voor de eigenaar van die afspraak.
- **Een project:** Claude vult de projectpagina aan.

Gaat een overleg over één project, zeg dat erbij. Het verslag komt dan bij dat project.

### Projecten die al liepen (instap)

Projecten van voor de metrolijn staan vaak al op MVP, Beta of verder. Zeg "Draai instap-project in ceda-wiki voor deze projecten:" en plak een lijst. Per project helpt: naam, station, status, een korte omschrijving, de instellingen en waar de repo of documenten staan.

Claude maakt per project een pagina op het huidige station. Eerdere poorten worden niet achteraf vastgelegd. Onder Open vragen staat wat er nog nodig is voor de volgende poort. Weet je het station niet zeker, laat het dan weg: Claude stelt er een voor aan de hand van de werkvragen. Het volgende besluit loopt via poortbesluit.

### Een document of opname

- **Pdf, Word, PowerPoint of Excel:** sleep het bestand in de terminal. Claude zet het om naar tekst.
- **Opname of transcript:** sleep het bestand in de terminal. Claude maakt een transcript met samenvatting en behandelt het als overleg.
- **Webpagina:** plak de tekst, of bewaar de pagina met de Obsidian Web Clipper en zeg "Draai verwerk-inbox in ceda-wiki".

### Iets opzoeken

Vraag het Claude: "Wat staat er in de wiki over &lt;onderwerp&gt;?". Claude zoekt het antwoord in de wiki, niet in zijn eigen geheugen.
