"""Genereer <naam van de figuur> als SVG in Npuls-huisstijl.

Gebruik, vanuit de root van de repo:
    python .claude/skills/update-<figuur>/genereer_<figuur>.py assets/<figuur>.svg

Pas alleen het blok GEGEVENS aan. De opmaak eronder volgt vanzelf.
"""

import sys
from itertools import pairwise

from npuls_svg import GEEL, GROEN, ORANJE, ROZE, Tekening, maak_voet

# ---------------------------------------------------------------------------
# GEGEVENS
# ---------------------------------------------------------------------------
TITEL = "Van gegevens tot gesprek"
ONDERTITEL = "Eén zin die zegt wat de lezer ziet."
STAND = "november 2026"

# Vakken op één rij, van links naar rechts.
#   soort: gegevens (roze) | bewerking (oranje) | uitkomst (groen) | gebruik (geel)
#   regels: de eerste regel is de titel.
#   Een vak heet naar wat het doet of oplevert, niet naar een repo.
VAKKEN = [
    {"soort": "gegevens", "regels": ["Eigen gegevens", "wat de instelling", "al heeft"]},
    {"soort": "bewerking", "regels": ["Signaleren", "wat de tool doet"]},
    {"soort": "uitkomst", "regels": ["Ranglijst", "wat eruit komt"]},
    {"soort": "gebruik", "regels": ["Gesprek", "wie er iets mee doet"]},
]

LEGENDA = [
    ("gegevens", "Gegevens"),
    ("bewerking", "Bewerking"),
    ("uitkomst", "Uitkomst"),
    ("gebruik", "Gebruik"),
]

# ---------------------------------------------------------------------------
# OPMAAK
# ---------------------------------------------------------------------------
KLEUR = {"gegevens": ROZE, "bewerking": ORANJE, "uitkomst": GROEN, "gebruik": GEEL}
W, H = 1200, 380
VAK_Y, VAK_W, VAK_H = 150, 236, 104
LEGENDA_Y, VOET_Y = 316, 352
STAP = (W - 80) / len(VAKKEN)
KOLOM_X = [40 + STAP * (i + 0.5) for i in range(len(VAKKEN))]


def beschrijving() -> str:
    """Tekstalternatief voor schermlezers en de alt-tekst in de README, afgeleid uit GEGEVENS."""
    namen = [vak["regels"][0] for vak in VAKKEN]
    return " naar ".join(namen) + "."


t = Tekening(W, H)
t.achtergrond()
t.kop(TITEL, ONDERTITEL)

midden = VAK_Y + VAK_H / 2
for links, rechts in pairwise(KOLOM_X):
    t.path(f"M{links + VAK_W / 2},{midden} L{rechts - VAK_W / 2 - 6},{midden}", pijl=True)

for x, vak in zip(KOLOM_X, VAKKEN):
    titel, *rest = vak["regels"]
    t.box(
        x,
        VAK_Y,
        VAK_W,
        VAK_H,
        KLEUR[vak["soort"]],
        [(titel, True)] + [(r, False) for r in rest],
        sizes=(15, 12.5),
    )

t.legenda(40, LEGENDA_Y, [(KLEUR[soort], label) for soort, label in LEGENDA])
t.voet(VOET_Y, maak_voet(STAND))
t.schrijf(sys.argv[1], TITEL, beschrijving())
