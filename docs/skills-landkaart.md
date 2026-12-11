# Skills-landkaart

Welke skills bestaan, in welk gebied van de [werklandkaart](ceda-werklandkaart.md) ze hangen en waar de gaten
zitten. Stand: 2026-12-11, uit `.claude/skills/` (78 skills). De indeling leeft alleen hier; skills dragen er
geen frontmatter voor.

## Skills per gebied

| Gebied | Skills |
|---|---|
| 1 Verkennen | `ceda-trendanalyse`, `ceda-concurrentieanalyse`, `future-backcasting`, `mindmapping`, `brainstorm` |
| 2 Ontwerpen | `centrale-inzichten-docent`, `centrale-inzichten-lll`, `hoe-kunnen-we`, `ideeen-ontwikkelen`, `ontwerper-digitaal-product`, `vormgever-npuls-huisstijl`, `frontend-design`, `stroomschema`, `sparren` |
| 3 Data | `objectstore-onboarding`, `objectstore-experiments`, `surfdrive`, `etl-pipeline`, `voorspellen-dataprep`, `identifier-mapping`, `browser-pseudonymize` |
| 4 Analyseren en modelleren | `voorspellen-classificatie`, `voorspellen-continu`, `voorspellen-ranking`, `grafiekkeuze` |
| 5 Product bouwen | `init-repo`, `projectrepo`, `migrate-cookiecutter`, `r-package-refactor`, `pypi-project`, `streamlit`, `docker`, `de-hardcode`, `check-style`, `simplify-ceda` |
| 6 Uitrollen en beheren | `actions-ci`, `gitlab-ci`, `gate`, `dependabot-triage`, `release-notes`, `surf-sdp-helm-flux`, `surf-sdp-operations`, `surf-kubectl-troubleshoot`, `surf-ingress-migration`, `surf-tenant-rename`, `sdp-secrets-management`, `sdp-onboard`, `sram-oidc` |
| 7 Overdragen en gebruiken | `cedapress`, `build-marp-deck`, `ontwerper-slides-html`, `ontwerper-powerpoint`, `powerclaude`, `docs-setup`, `mkdocs-naar-zensical`, `demo-video`, `screenshot-pr`, `notebooklm` |
| 8 Evalueren en leren | `generate-slides-retro`, `generate-slides-retro-simple` |
| Communicatie en community | `npuls-schrijfwijzer`, `caveman-cowork`, `write-issue`, `write-issue-cowork`, `sam-uren-cowork-mac` |
| Data-randvoorwaarden | `identifier-mapping`, `browser-pseudonymize` (privacy); verder geen eigen skills |
| Platform en tech | `surf-*`, `sdp-*`, `sram-oidc` (zie stap 6); `externe-skill-audit` (security van overgenomen skills) |
| Werkwijze en kennis | `factory`, `ship`, `branch-pr`, `pr-reply`, `sessie-terugblik`, `create-skill`, `review-skill`, `dedup-skills`, `skills-ontology` |
| Uitgefaseerd | `clanna`, `clidev`, `npuls-huisstijl` |

Sommige skills staan op twee plekken omdat ze twee gebieden raken (bijvoorbeeld `identifier-mapping`).

## Hoe skills aan elkaar hangen

De kaart is een graaf. Knopen zijn skills; er zijn twee soorten kanten.

| Soort | Betekenis | Voorbeelden |
|---|---|---|
| Opvolging | volgt de ketenrichting | `voorspellen-dataprep` → `voorspellen-*` → `grafiekkeuze`; `centrale-inzichten-*` → `hoe-kunnen-we` → `ideeen-ontwikkelen` |
| Afbakening | "gebruik in plaats daarvan X" | `cedapress` ↔ `build-marp-deck`; `create-skill` ↔ `skills-ontology` ↔ `review-skill` ↔ `dedup-skills` |

Links staan nu in de description (LET OP-clausules); een bredere extractie volgt pas als de indeling staat.

## Gaten

Benoemd, niet gevuld (geen nieuwe skills hiervoor):

- Stap 1 en 8: geen skill voor gebruikersonderzoek of effectmeting.
- Stap 3: geen skill voor datakwaliteitscontrole.
- Data-randvoorwaarden: geen skill voor ethiek en AI-act, en geen DPIA-skill.
- Platform en tech: geen skill voor GenAI-modelkeuze (alleen de handleiding Azure AI).
- Stap 6: geen skill voor monitoring.
