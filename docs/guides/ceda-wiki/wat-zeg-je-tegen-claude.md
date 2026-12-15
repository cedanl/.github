---
icon: lucide/message-square
---

# Wat je tegen Claude zegt

## Wat je tegen Claude zegt

Start Claude Code in de map `ceda-wiki`: ga in de terminal naar die map (`cd ceda-wiki`) en typ `claude`. Daarna typ je geen commando's: je zegt in gewone taal wat je wilt.

| Je wilt | Zeg |
|---|---|
| Starten als bijdrager | "Draai onboard-bijdrager in ceda-wiki voor &lt;naam&gt;" |
| Tekst verwerken | "Verwerk dit in ceda-wiki:" met de tekst eronder |
| Een bestand verwerken | Sleep het bestand in de terminal: "Verwerk dit bestand in ceda-wiki" |
| Alles verwerken wat nog in je inbox staat | "Draai verwerk-inbox in ceda-wiki" |
| Een concept aanpassen | "Pas in het concept over &lt;onderwerp&gt; aan dat ..." |
| Een signaal een project maken | "Draai open-project voor het signaal over &lt;onderwerp&gt;" |
| Een poortbesluit vastleggen | "Draai poortbesluit voor &lt;project&gt;" |
| Lopende projecten opnemen | "Draai instap-project in ceda-wiki voor deze projecten:" |
| Concepten delen | "Draai deel-met-wiki" |
| Iets opzoeken | "Wat staat er in de wiki over &lt;onderwerp&gt;?" |
| Zien wat er nieuw is | "Draai haal-wiki-op" |

## Wat Claude bovenaan een notitie zet

Claude bewaart je tekst in `inbox/ruw/` met kopregels erboven. Die leidt Claude af uit je tekst en wat je erbij zegt. Je hoeft ze niet zelf te typen, maar je kunt ze sturen: zeg bijvoorbeeld "dit hoort bij project studentprognose".

```yaml
---
datum: 2026-12-08
context: overleg
type: overleg
project:
bijdrager: steven
delen: akkoord
---
```

### De velden

| Veld | Waarvoor |
|---|---|
| `datum` | De datum waarop het gebeurde of binnenkwam. |
| `context` | Wat voor tekst het is; bepaalt wat Claude ervan maakt (zie [de waarden van context](#de-waarden-van-context)). |
| `type` | Markeert een overlegverslag, waarvoor toestemming nodig is. Alleen `overleg`, anders leeg. |
| `project` | Bij welk project de tekst hoort, met de mapnaam uit `wiki/projecten/`. Leeg als het geen project betreft. |
| `bijdrager` | Je naam, voor de metadata van de wikipagina. Nooit in de tekst. |
| `delen` | Toestemming om een overlegverslag te verwerken. Claude vraagt ernaar bij elk overleg. |

### De waarden van `context`

| Waarde | Wanneer |
|---|---|
| `signaal` | Een nieuwe vraag, aanvraag of voorstel van een instelling of het eigen team, dat nog geen project is. |
| `notitie` | Alles wat geen ander label heeft: voortgang, een gesprek, een idee. |
| `onderzoek` | Achtergrond, een rapport of een analyse die bij een project hoort. |
| `besluit` | Een besluit; bij een poort verwijst Claude je door naar de skill voor die poort. |
| `overleg` | Een verslag van een overleg; komt altijd met `type: overleg` en `delen: akkoord`. |
| `instap` | Een of meer projecten die al liepen en nog niet in de wiki staan. |

Webpagina's die je met de Obsidian Web Clipper bewaart, krijgen `context: webclipping`. Pdf's, Word-bestanden en opnames krijgen geen kopregels.

Namen van collega's mogen in wat je plakt. Claude zet in de wiki rollen in plaats van namen.
