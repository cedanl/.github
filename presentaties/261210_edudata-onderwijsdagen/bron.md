---
titel: Ask a question. Get the data.
project: Open-onderwijsdata-chat (EDUdata)
publiek: SURF Onderwijsdagen 2026, mbo/hbo/wo-professionals; Pecha Kucha van 6:40
kernboodschap: EDUdata beantwoordt vragen over open Nederlandse onderwijsdata met bronnen en een controleerbaar dashboard; de volgende stap is een pilot op de eigen data van een instelling
vorm: beide
fancy: B
duur: 7           # 20 slides × 20 seconden = 6:40
spreker: Tomer Iwan (Npuls)
datum: SURF Onderwijsdagen 2026
vaste-slides: nee # Wie is CEDA en Blijf in contact staan al in slide 2 en 20 van het origineel
bronnen: Chatting with (open) educational data (ENG) – Tomer Iwan (Npuls) – SURF Onderwijsdagen 2026 (Google Slides, PDF, 20 slides); https://onderwijsdata-chat.playground.sdp.surf.nl/
---

## Slide 1 — Ask a question. Get the data.
type: titel
Kicker: CEDA · Pecha Kucha · 20 slides × 20 seconds
Lede: EDUdata: an AI assistant for open Dutch education data
Sub: Tomer Iwan, Npuls · SURF Onderwijsdagen 2026
Notes: Titelslide van het origineel ("Npuls · CEDA · 2026", "Pecha Kucha · 20 slides × 20 seconds · 6:40"). Het format is 20 slides × 20 seconden = 6:40. Bewerking van een bestaand deck (Google Slides, Engels) naar de cedapress-huisstijl. Tekst en volgorde zijn gelijk aan het origineel: 20 slides, Engels. Referentie C (CEDA-keynote: breed publiek, kort). Alle afbeeldingen van de app (`img/app-*.jpg`) zijn schermafbeeldingen uit het origineel; de QR-code verwijst naar de playground-URL. Het origineel is een Pecha Kucha (20 seconden per slide); de HTML loopt niet automatisch door, de spreker klikt.

## Slide 2 — Centre of Educational Data Analytics
type: kaarten
deel: EDUdata
label: Who is CEDA
Sub: One team within Npuls. From raw data to AI application, open source.
- Data, analytics and generative AI in one chain
- Always co-created with mbo, hbo and wo institutions
- Open source, for every institution
Notes: Origineel slide 2 ("Who is CEDA"). Tekst woordelijk overgenomen.

## Slide 3 — The data is **open**. Finding it is not.
type: split
deel: EDUdata
label: The problem
- CBS StatLine · DUO Education · RIO Register
- Three sources. Three structures. Three vocabularies.
- And most questions need more than one of them.
Kaart: One answer, DUO and CBS together. Every source it used is listed under the answer.
Beeld: img/app-bronnen-lijst.jpg
Notes: Origineel slide 3. Het beeld is de bronnenlijst onder een antwoord in de app (DUO en CBS samen).

## Slide 4 — A real question
type: quote
deel: EDUdata
"How is first-year intake in our programmes developing compared with similar institutions?"
Bron: Today: a specialist, several sources, days of work.
Notes: Origineel slide 4. Patroon ref-c-citaat; "Today: …" is de tegenstelling met de volgende slide.

## Slide 5 — **EDUdata**
type: split
deel: EDUdata
label: The answer
Lede: An AI assistant for open Dutch education data, for mbo, hbo and wo.
- You ask in plain language
- It finds and retrieves the data
- It shows a dashboard
Illustratie: brein-ai-chip
Notes: Origineel slide 5. Illustratie brein-ai-chip uit het assetpakket (origineel gebruikt dezelfde).

## Slide 6 — In **your own words**
type: split
deel: EDUdata
label: Step 1 · Ask
Lede: You type a question, in Dutch or English.
- No query language.
- No dataset knowledge.
- Vague question? It asks back first.
Beeld: img/app-vraag.jpg
Notes: Origineel slide 6. Beeld: de beginpagina van de app met een vraag in het invoerveld.

## Slide 7 — It sharpens the question, **then finds the sources**
type: split
deel: EDUdata
label: Step 2 · Find
Lede: It reads your question the way a data analyst would — and says what it is going to do.
- Makes the scope explicit
- Asks back when it is vague
- Combines DUO, CBS and RIO
Beeld: img/app-verscherpen.jpg
Notes: Origineel slide 7. Beeld: de uitgangspunten die de app bij de vraag formuleert (Radboud Universiteit Nijmegen, p01hoinges, studiejaren 2021-2025).

## Slide 8 — A dashboard **you can share**
type: beelden
deel: EDUdata
label: Step 3 · Show
Sub: The figures behind it, per study year
Source, method and an export to Python travel with every answer.
Beeld: img/app-dashboard.jpg
Beeld: img/app-tabel.jpg
Notes: Origineel slide 8. Grafiek: verandering marktaandeel per wo-instelling 2021/22-2025/26; tabel: ingeschreven RU totaal wo en aandeel RU (DUO, p01hoinges, studiejaren 2021-2025). Cijfers staan in het beeld, niet in de tekst.

## Slide 9 — From request queue to **self-service**
type: statement
deel: EDUdata
label: The gain
Faster answers, less dependence on a few experts.
Illustratie: laptop-dashboard
Notes: Origineel slide 9.

## Slide 10 — Can we trust an AI with figures?
type: scheider
deel: Trust
label: Part 2
Notes: Origineel slide 10 ("Part 2"). Het origineel heeft geen "Part 1"-slide.

## Slide 11 — The AI talks. **Code counts.**
type: kaarten
deel: Trust
label: Design principle
- Language model: Understands the question, picks the tool, words the answer.
- Deterministic code: Looks up, filters and sums — the code alone is the calculation.
Voet: The export is the audit trail: rerun it and you get the same numbers.
Beeld: img/app-export-code.jpg
Notes: Origineel slide 11. Beeld: de Python-export van een antwoord (duo.load, groupby, pivot).

## Slide 12 — Every figure points to **its source**
type: inzicht
deel: Trust
label: Traceability
- Open sources only: CBS, DUO and RIO — nothing else.
- Source linked per figure: “Bekijk de bron bij DUO” and a Bronnen list.
- Version of model and data: Model, prompt hash and dataset version in the footer.
Voet: Known limits are stated too: preliminary CBS figures can be revised.
Beeld: img/app-conclusie-bronnen.jpg
Notes: Origineel slide 12. Beeld: conclusie en bronnenlijst onder een antwoord.

## Slide 13 — Tested, evaluated, **reviewed**
type: kaarten
deel: Trust
label: Quality
- Automated tests: On every change.
- Evaluation set: Critical questions with expected answers.
- Controlled release: Test first, then promote.
Voet: And outside mbo, hbo and wo it says no instead of guessing.
Notes: Origineel slide 13.

## Slide 14 — Demo phase
type: scheider
deel: Next
label: Part 3 · Where we stand
Notes: Origineel slide 14 ("Part 3", "Where we stand", "Demo phase").

## Slide 15 — From open data to **your data**
type: vergelijking
deel: Next
label: Scope
Links: Today (demo)
- Open data: CBS, DUO, RIO
- Questions answered with sources
- Dashboards you can check
Rechts: In a pilot
- Your own enrolment and application data
- Your institution's login and access rules
- Benchmarks against peers from open data
Voet: Connecting your own data is what the pilot builds and tests.
Voetnoot: Today's “Mijn instelling” view is open DUO data, filtered to your institution — no internal sources, no institutional login.
Notes: Origineel slide 15. De voetnoot is belangrijk: de demo toont geen interne data.

## Slide 16 — From demo to **something you can use**
type: keten
deel: Next
label: Next steps
- Built: Open-data demo
- Now: Pilot with an institution
- Next: Harden and extend
- Later: For all institutions
Notes: Origineel slide 16 ("Next steps"). Het origineel zet bij de eerste stap een markering "NOW"; hier staat de huidige stand in de tweede stap ("Now"). Controleer dit bij de spreker.

## Slide 17 — Connect. Ask. **Review.**
type: stappen
deel: Next
label: What a pilot looks like
1. Connect the data: A few of your sources, with your own definitions.
2. A first question set: The questions your board actually asks.
3. Review together: We check the answers and the sources with you.
Voet: One use case, a small scope, and it can run locally on your own laptops.
Notes: Origineel slide 17.

## Slide 18 — Run a pilot **with us**
type: kaarten
deel: Next
label: What we ask
Sub: CEDA · Npuls × your institution, using your own data.
- We bring: The assistant, open source · Engineers and data experts
- You bring: A sponsor and a use case · Your own institution data
- Try the app: Scan, log in, ask your own question of the open data. https://onderwijsdata-chat.playground.sdp.surf.nl/ · edu.nl/n4kfh
- Want a pilot?: Mail ceda@surf.nl with your use case and the data you could bring.
Voet: First use case: student acquisition, benchmarked against peers.
Beeld: img/qr-onderwijsdata-chat.jpg
Notes: Origineel slide 18. De QR-code verwijst naar https://onderwijsdata-chat.playground.sdp.surf.nl/ (gecontroleerd door te decoderen).

## Slide 19 — Better decisions, **sooner**
type: kaarten
deel: Next
label: Who benefits
- Directors: Grounded, traceable answers.
- Policy workers: Self-service exploration.
- Analysts: Time for the hard questions.
Notes: Origineel slide 19. Het origineel heeft per groep een illustratie; hier iconen.

## Slide 20 — Stay in touch
type: slot
deel: Next
label: In closing
Sub: Try the app if you want to play. Say yes to a pilot if you want it on your own data.
- Scan · try the app: https://onderwijsdata-chat.playground.sdp.surf.nl/
- A pilot, on your own data: Mail ceda@surf.nl with who you are, your use case, and which data you could bring.
- GitHub: github.com/cedanl
- Community: community.npuls.nl/groups/data-ai
- Email: ceda@surf.nl
Beeld: img/qr-onderwijsdata-chat.jpg
Notes: Origineel slide 20. Hierna volgt de afsluiter (Einddia, CC BY-SA).

## Slide 21 — Onderwijs bewegen.
type: einde
Notes: Afsluiter volgens de huisstijl (Einddia); niet in het origineel.
