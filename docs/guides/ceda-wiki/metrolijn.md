---
icon: lucide/train-front
---

# De metrolijn in het kort

De volledige werkwijze staat in [wiki/werkwijze/](https://github.com/cedanl/ceda-wiki/blob/main/wiki/werkwijze/README.md). Begin bij [metrolijn.md](https://github.com/cedanl/ceda-wiki/blob/main/wiki/werkwijze/metrolijn.md).

Het volledige naslagwerk, met alle stations, artefacten en processen op één pagina, staat in [CEDA-metrolijn.html](https://htmlpreview.github.io/?https://github.com/cedanl/ceda-innovatiefunnel/blob/main/metrolijn/CEDA-metrolijn.html). De bron daarvan staat in de repo [cedanl/ceda-innovatiefunnel](https://github.com/cedanl/ceda-innovatiefunnel/tree/main/metrolijn).

| Station | Werkvraag |
|---|---|
| 1 Signaal | Pakken we dit op? |
| 2 Verkenning | Is een MVP de investering waard? |
| 3 MVP | Werkt het, en wil iemand het? |
| 4 Beta | Werkt het bij drie instellingen, zonder maatwerk? |
| 5 Live | Kan elke instelling het gebruiken, en neemt iemand het in beheer? |
| 6 Beheer | Wie draagt het, en is het nog nodig? |

**Uitkomsten van een poort**

| Uitkomst | Betekenis |
|---|---|
| Door | Het project gaat naar het volgende station (bij poort 1 heet dit "verkennen"). |
| Terug | Het project blijft op het station voor een nieuwe ronde, want de werkvraag is nog niet beantwoord. |
| Zijspoor | Het past nu niet, maar het is niet afgewezen. |
| Samenvoegen | Het gaat op in iets wat al loopt. |
| Stoppen | Het project stopt (bij poort 1 heet dit "niet doen"). |

**Status van een signaal:** `nieuw` (op de lijst), `ingecheckt` (incheckgesprek gevoerd), `gewogen` (besproken in de signaalweging).

**Status van een project:** `actief`, `zijspoor`, `gestopt`, `samengevoegd` of `uitgefaseerd`.

## Het overzicht van de lijn

Welke projecten en signalen nu op welk station staan, zie je in het [overzicht van de metrolijn](https://github.com/cedanl/ceda-wiki/blob/main/wiki/metrolijn-overzicht.md). Na elke wijziging in de wiki maakt GitHub het overzicht automatisch opnieuw.

Er is ook een presentatieversie: één HTML-bestand met de lijn, filters en per project de open punten voor de volgende poort. GitHub toont dat bestand alleen als broncode. Open het daarom op je eigen computer.

**Vanuit de terminal (Mac)**

1. Ga in de terminal naar de map `ceda-wiki` en haal de nieuwste stand op:

    ```bash
    git checkout main && git pull
    ```

2. Open het overzicht in je browser:

    ```bash
    open wiki/metrolijn-overzicht.html
    ```

**Vanuit PowerShell (Windows)**

1. Ga in PowerShell naar de map `ceda-wiki` en wissel naar main:

    ```powershell
    git checkout main
    ```

2. Haal de nieuwste stand op:

    ```powershell
    git pull
    ```

3. Open het overzicht in je browser:

    ```powershell
    start wiki\metrolijn-overzicht.html
    ```

**Zonder terminal:** open [metrolijn-overzicht.html op GitHub](https://github.com/cedanl/ceda-wiki/blob/main/wiki/metrolijn-overzicht.html), klik rechtsboven op het download-icoon en open het gedownloade bestand in je browser.

Het bestand werkt zonder internet. Je kunt het dus als bijlage in Teams of mail delen. De links naar projectpagina's werken alleen voor wie toegang heeft tot de repo.
