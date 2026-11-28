# <naam-van-de-repo>

Projectrepo van CEDA/Npuls. Bevat alleen documentatie: <wat er op één plek staat>, met verwijzingen naar de productrepo's. Geen code, behalve de scripts die de figuren maken.

## Inhoud

- `README.md`: de pagina voor <doelgroep>. Primaire interface.
- `docs/richting.md`: <richtingen>, met per richting Nu en Volgende stap. In de README alleen elke richting in één regel.
- `docs/<pagina>.md`: <wat erop staat>.
- `assets/<figuur>.svg`: <wat de figuur toont>. Nooit met de hand aanpassen; gebruik de skill `update-<figuur>` (`.claude/skills/update-<figuur>/`).
- `docs/specs/`: beslis-samenvattingen.

## Afspraken

- Nederlands. Schrijf voor <doelgroep> zonder technische voorkennis: bondig, direct, geen verkooppraat, geen zinnen over hoe iets bijdraagt aan een ambitie.
- Link naar de README's en docs van de productrepo's; kopieer er niets uit. Houd tabellen, figuren en docs gelijk met die repo's.
- Noem geen partnerorganisaties als afzender of eigenaar.
- Huisstijl: Npuls. Alleen kleurcombinaties uit de huisstijl, General Sans met Arial als terugval, zwarte lijnen. Geen Npuls-logo op de pagina.
- Presentaties staan in `cedanl/clidev-presentaties/exports/`. Link ernaartoe; zet geen PDF's in deze repo.
- Noem alleen wat aantoonbaar werkt. Wat nog niet getoetst is, krijgt die vermelding in `docs/richting.md`, niet in de README.
- De README blijft op hoofdlijnen: geen details, voorbehouden, privacy- of juridische kanttekeningen. Open punten horen in issues.
- <Domeinregels van dit project, bijv. exacte namen van externe bestanden of de schrijfwijze van sectoren.>
