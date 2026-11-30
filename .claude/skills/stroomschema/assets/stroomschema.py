"""Teken een stroomschema als SVG in Npuls-huisstijl op basis van een YAML-bestand.

Bron: cedanl/.github, .claude/skills/stroomschema/assets/stroomschema.py
Versie: 0.1.0
Niet hier aanpassen. De inhoud staat in het YAML-bestand van de projectrepo.

Gebruik, vanuit de root van de repo:
    uv run --with pyyaml python <pad>/stroomschema.py assets/<figuur>.yaml assets/<figuur>.svg

Vormen:
    stroom  lagen als kolommen van links naar rechts
    boom    lagen als rijen van onder (eerste laag) naar boven (laatste laag)
"""

import sys
from pathlib import Path

import yaml

from npuls_svg import BLAUW, GEEL, GRIJS, GROEN, ORANJE, ROZE, WIT, Tekening, maak_voet

KLEUREN = {"roze": ROZE, "oranje": ORANJE, "groen": GROEN, "geel": GEEL, "blauw": BLAUW, "wit": WIT}
SOORTEN = {"vast", "optioneel"}

W = 1200
MARGE = 40
KOP_H = 150  # titel, ondertitel en de cirkels rechtsboven
VOET_H = 100  # legenda en voetregel
REGEL_H = 17
GAT = 24  # ruimte tussen vakken in dezelfde laag
TUSSEN_RIJEN = 70  # ruimte voor de lijnen tussen twee rijen van een boom
MIN_BREEDTE = 100


def stop(melding: str) -> None:
    """Stop met een melding die zegt wat er in het YAML-bestand moet veranderen."""
    sys.exit(f"stroomschema: {melding}")


def lees_gegevens(pad: str) -> dict:
    """Lees het YAML-bestand en controleer of lagen, knopen en verbindingen kloppen."""
    gegevens = yaml.safe_load(Path(pad).read_text(encoding="utf-8"))
    for sleutel in ("titel", "ondertitel", "stand", "vorm", "lagen", "knopen", "verbindingen"):
        if sleutel not in gegevens:
            stop(f"'{sleutel}' ontbreekt")
    if gegevens["vorm"] not in ("stroom", "boom"):
        stop("vorm moet 'stroom' of 'boom' zijn")

    lagen = [laag["id"] for laag in gegevens["lagen"]]
    for laag in gegevens["lagen"]:
        if laag.get("kleur") not in KLEUREN:
            stop(f"laag '{laag['id']}': kleur moet een van {', '.join(KLEUREN)} zijn")
    knopen = {}
    for knoop in gegevens["knopen"]:
        if knoop["id"] in knopen:
            stop(f"knoop '{knoop['id']}' staat er twee keer in")
        if knoop.get("laag") not in lagen:
            stop(f"knoop '{knoop['id']}': laag '{knoop.get('laag')}' bestaat niet")
        knopen[knoop["id"]] = knoop
    for v in gegevens["verbindingen"]:
        for kant in ("van", "naar"):
            if v.get(kant) not in knopen:
                stop(f"verbinding {v}: knoop '{v.get(kant)}' bestaat niet")
        if v.get("soort", "vast") not in SOORTEN:
            stop(f"verbinding {v}: soort moet 'vast' of 'optioneel' zijn")
        if lagen.index(knopen[v["naar"]]["laag"]) <= lagen.index(knopen[v["van"]]["laag"]):
            stop(f"verbinding {v['van']} -> {v['naar']} moet naar een latere laag lopen")
    return gegevens


def lees_titel(knoop: dict) -> list[str]:
    """Titel als lijst regels; in YAML mag de titel één tekst of een lijst zijn."""
    titel = knoop["titel"]
    return titel if isinstance(titel, list) else [titel]


def maak_regels(knoop: dict) -> list[tuple]:
    """Titel vet, dan de regels, dan eventueel een accentregel in blauw."""
    regels = [(t, True) for t in lees_titel(knoop)] + [(r, False) for r in knoop.get("regels", [])]
    if knoop.get("accent"):
        regels.append((knoop["accent"], False, BLAUW))
    return regels


def per_laag(gegevens: dict) -> list[list[dict]]:
    """Knopen gegroepeerd per laag, in de volgorde van het YAML-bestand."""
    return [
        [k for k in gegevens["knopen"] if k["laag"] == laag["id"]] for laag in gegevens["lagen"]
    ]


def plaats_stroom(lagen: list[list[dict]], h: float) -> tuple[dict, float, float]:
    """Kolommen van links naar rechts; geeft posities (cx, y), vakbreedte en totale hoogte."""
    kolom = (W - 2 * MARGE) / len(lagen)
    w = min(240, kolom - 56)
    meeste = max(len(laag) for laag in lagen)
    inhoud = meeste * h + (meeste - 1) * GAT
    posities = {}
    for i, laag in enumerate(lagen):
        y = KOP_H + (inhoud - (len(laag) * h + (len(laag) - 1) * GAT)) / 2
        for knoop in laag:
            posities[knoop["id"]] = (MARGE + kolom * (i + 0.5), y)
            y += h + GAT
    return posities, w, KOP_H + inhoud + VOET_H


def plaats_boom(lagen: list[list[dict]], h: float) -> tuple[dict, float, float]:
    """Rijen van onder naar boven; geeft posities (cx, y), vakbreedte en totale hoogte."""
    meeste = max(len(laag) for laag in lagen)
    w = min(240, (W - 2 * MARGE - (meeste - 1) * 16) / meeste)
    if w < MIN_BREEDTE:
        stop(f"{meeste} knopen in één laag passen niet in een boom; kies vorm 'stroom'")
    posities = {}
    for i, laag in enumerate(lagen):
        y = KOP_H + (len(lagen) - 1 - i) * (h + TUSSEN_RIJEN)
        stap = (W - 2 * MARGE) / len(laag)
        for j, knoop in enumerate(laag):
            posities[knoop["id"]] = (MARGE + stap * (j + 0.5), y)
    hoogte = KOP_H + len(lagen) * h + (len(lagen) - 1) * TUSSEN_RIJEN + VOET_H
    return posities, w, hoogte


def bereken_spreiding(verbindingen: list[dict], posities: dict, ruimte: float) -> dict:
    """Verschuiving per uiteinde, zodat lijnen die bij één vak beginnen of eindigen uiteenlopen.

    Geeft per (index, kant) een verschuiving langs de rand van het vak. De volgorde volgt de
    positie van het vak aan de andere kant, zodat lijnen elkaar zo min mogelijk kruisen.
    """
    spreiding = {}
    for kant, ander in (("van", "naar"), ("naar", "van")):
        groepen: dict[str, list[int]] = {}
        for i, v in enumerate(verbindingen):
            groepen.setdefault(v[kant], []).append(i)
        for indexen in groepen.values():
            indexen.sort(key=lambda i: posities[verbindingen[i][ander]])
            stap = min(24, ruimte / (len(indexen) + 1))
            for n, i in enumerate(indexen):
                spreiding[(i, kant)] = (n - (len(indexen) - 1) / 2) * stap
    return spreiding


def maak_lijn(vorm: str, van: tuple, naar: tuple, w: float, h: float, schuif: tuple) -> str:
    """Gebogen lijn van vak naar vak; laat ruimte voor de pijlpunt."""
    if vorm == "stroom":
        x1, y1 = van[0] + w / 2, van[1] + h / 2 + schuif[0]
        x2, y2 = naar[0] - w / 2 - 6, naar[1] + h / 2 + schuif[1]
        dx = (x2 - x1) / 2
        return f"M{x1},{y1} C{x1 + dx},{y1} {x2 - dx},{y2} {x2},{y2}"
    x1, y1 = van[0] + schuif[0], van[1]
    x2, y2 = naar[0] + schuif[1], naar[1] + h + 6
    dy = (y1 - y2) / 2
    return f"M{x1},{y1} C{x1},{y1 - dy} {x2},{y2 + dy} {x2},{y2}"


def maak_beschrijving(gegevens: dict) -> str:
    """Tekstalternatief voor schermlezers en de alt-tekst in de README."""
    titels = {k["id"]: " ".join(lees_titel(k)) for k in gegevens["knopen"]}
    delen = [gegevens["ondertitel"]]
    for v in gegevens["verbindingen"]:
        extra = " (optioneel)" if v.get("soort") == "optioneel" else ""
        delen.append(f"{titels[v['van']]} naar {titels[v['naar']]}{extra}.")
    return " ".join(delen)


def teken(gegevens: dict) -> Tekening:
    """Zet de gegevens om in een Tekening."""
    lagen = per_laag(gegevens)
    kleur_van = {laag["id"]: KLEUREN[laag["kleur"]] for laag in gegevens["lagen"]}
    h = max(len(maak_regels(k)) for k in gegevens["knopen"]) * REGEL_H + 28
    plaats = plaats_stroom if gegevens["vorm"] == "stroom" else plaats_boom
    posities, w, hoogte = plaats(lagen, h)

    t = Tekening(W, round(hoogte))
    t.achtergrond()
    t.kop(gegevens["titel"], gegevens["ondertitel"])
    verbindingen = gegevens["verbindingen"]
    # Stroom: spreiden langs de hoogte van het vak, boom: langs de breedte.
    stroom = gegevens["vorm"] == "stroom"
    spreiding = bereken_spreiding(
        verbindingen,
        {k: (y if stroom else x) for k, (x, y) in posities.items()},
        h * 0.6 if stroom else w * 0.6,
    )
    for i, v in enumerate(verbindingen):
        schuif = (spreiding[(i, "van")], spreiding[(i, "naar")])
        lijn = maak_lijn(gegevens["vorm"], posities[v["van"]], posities[v["naar"]], w, h, schuif)
        t.path(lijn, dashed=v.get("soort") == "optioneel", pijl=True)
    for knoop in gegevens["knopen"]:
        cx, y = posities[knoop["id"]]
        fill = kleur_van[knoop["laag"]]
        t.box(cx, y, w, h, fill, maak_regels(knoop), dashed=knoop.get("stippel", False))

    legenda_y = t.h - 64
    x = t.legenda(
        MARGE, legenda_y, [(kleur_van[la["id"]], la["label"]) for la in gegevens["lagen"]]
    )
    if any(v.get("soort") == "optioneel" for v in gegevens["verbindingen"]):
        t.path(f"M{x},{legenda_y - 4} L{x + 40},{legenda_y - 4}", dashed=True, width=2)
        t.text(x + 50, legenda_y + 1, "Optioneel", size=13.5, anchor="start", fill=GRIJS)
    t.voet(t.h - 28, maak_voet(gegevens["stand"]))
    return t


if __name__ == "__main__":
    data = lees_gegevens(sys.argv[1])
    beschrijving = maak_beschrijving(data)
    try:
        tekening = teken(data)
    except ValueError as fout:
        stop(f"{fout}. Kies een andere kleur voor de laag of laat de accentregel weg.")
    tekening.schrijf(sys.argv[2], data["titel"], beschrijving)
    print("alt-tekst:", beschrijving)
