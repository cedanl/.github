---
icon: lucide/workflow
---

# Hoe het werkt

## Hoe het werkt

Wat je in Claude Code plakt, gaat in drie stappen naar de wiki. Alleen jij beslist wanneer het een stap verder gaat.

```
Claude Code  ──▶  inbox/ruw/  ──verwerk-inbox──▶  inbox/concepten/  ──deel-met-wiki──▶  wiki/
je plakt          alleen jij                       alleen jij                            het hele team
```

- **`inbox/ruw/`**: hier bewaart Claude je tekst zoals je hem plakte, met kopregels erboven.
- **`inbox/concepten/`**: hier zet Claude de wikipagina's klaar die het van je tekst heeft gemaakt.
- **`wiki/`**: de gedeelde wiki, in de map `ceda-wiki`.

De inbox staat naast de wiki (`../inbox/`) en zit niet in git. Niemand anders ziet hem. Na verwerking verhuist je tekst naar `inbox/verwerkt/`, zodat `ruw/` alleen bevat wat nog moet.

Werk je met een git-remote, dan maakt deel-met-wiki een merge request. De curator keurt dat goed. Werk je lokaal zonder remote, dan komen de pagina's direct in `wiki/`.

## Begrippen

| Begrip | Wat het is |
|---|---|
| Bijdrager | Iedereen die materiaal aanlevert en skills draait. |
| Curator | De beheerder die gedeelde pagina's goedkeurt, skills aanpast en de wiki controleert. |
| Inbox | Je eigen lokale map met je teksten en concepten, buiten git. |
| Concept | Een wikipagina die Claude heeft klaargezet en die jij nog moet nalezen. |
| Skill | Een vaste werkwijze voor Claude, die je aanroept met "Draai &lt;skill&gt;". |
| Kopregels | De regels tussen `---` bovenaan een bestand, die zeggen wat voor notitie het is. |
| Metrolijn | De werkwijze van CEDA: zes stations van signaal tot beheer, met een poort tussen elk station. |
| Station | Een fase van een project, met één werkvraag. |
| Poort | Het besluitmoment tussen twee stations, met drie controlevragen. |
| Signaal | Een vraag, aanvraag of voorstel dat nog geen project is. |
| Project | Een signaal dat door poort 1 is gegaan, of een lopend project dat is ingestapt. |
| Poortbesluit | Het vastgelegde besluit bij een poort, in de vorm van het 0.1 Poortdocument. |
| Artefact | Een document dat bij een station hoort, zoals het initiatiedocument of het verkencanvas. |
| Instap | Een project opnemen dat al liep voordat CEDA met de metrolijn werkte. |
| Overzicht | `wiki/index.md`: de signaallijst en alle projecten met hun station. |

## Regels

- **Namen staan alleen in de metadata.** In de tekst van de wiki staan rollen, zoals indiener, kartrekker of coördinator.
- **Niets gaat vanzelf naar de wiki.** Alleen wat jij met deel-met-wiki kiest, komt erin.
- **Claude verwijdert niets uit `ruw/`.** Na verwerking verhuist je tekst naar `verwerkt/`.
- **Claude overschrijft geen wikitekst.** Spreken twee bronnen elkaar tegen, dan komen beide in de pagina met de status `conflict`.
- **Bijdragers passen de wiki niet met de hand aan.** Wijzigingen lopen via Claude Code; alleen de curator bewerkt de wiki direct.
- **Een overlegverslag wordt alleen verwerkt als het gedeeld mag worden.**
