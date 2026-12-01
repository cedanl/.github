"""Gedeelde bouwstenen voor SVG-figuren in Npuls-huisstijl.

Bron: cedanl/.github, .claude/skills/stroomschema/assets/npuls_svg.py
Versie: 0.1.0
Niet hier aanpassen. Wijzig de bron en kopieer opnieuw; de layout van een figuur
staat in het script naast dit bestand.

Kleuren en combinaties volgen vormgever-npuls-huisstijl/references/design-tokens.json.
"""

from pathlib import Path
from xml.sax.saxutils import escape

VERSIE = "0.1.0"

# Primaire kleuren
ORANJE = "#DD784B"
ZWART = "#000000"
ROZE = "#F4D9DC"
BLAUW = "#3D68EC"
GEEL = "#F4D74B"
GROEN = "#00AF81"
WIT = "#FFFFFF"

# Secundaire kleuren: achtergrondvlakken en banden
LICHT_GROEN = "#CCEEE6"
LICHT_BLAUW = "#D6E2FD"
LICHT_ROZE = "#FAEAEA"
LICHT_ORANJE = "#FFE4D8"
LICHT_GEEL = "#FCF5D4"

# Neutraal, alleen voor kleine tekst zoals de voetregel
GRIJS = "#5C5C66"

# GitHub laadt geen webfonts in een <img>; daar valt de tekst terug op Arial en Georgia.
SANS = "'General Sans', 'Plus Jakarta Sans', Arial, Helvetica, sans-serif"
SERIF = "'Cooper Lt BT', 'Cooper Light BT', Georgia, serif"

PAYOFF = "Onderwijs bewegen."

# Achtergrond -> toegestane tekstkleuren. Zwart is nooit een achtergrond.
TOEGESTAAN = {
    BLAUW: {WIT, GEEL, ROZE},
    ROZE: {BLAUW, GROEN, ZWART, ORANJE},
    GEEL: {ORANJE, ZWART, BLAUW},
    GROEN: {ROZE, ZWART},
    ORANJE: {ZWART, ROZE},
    WIT: {BLAUW, ZWART, GROEN, ORANJE, GRIJS},
    LICHT_GROEN: {BLAUW, ZWART, GROEN, GRIJS},
    LICHT_BLAUW: {BLAUW, ZWART, GRIJS},
    LICHT_ROZE: {BLAUW, ZWART, GROEN, ORANJE, GRIJS},
    LICHT_ORANJE: {BLAUW, ZWART, ORANJE, GRIJS},
    LICHT_GEEL: {BLAUW, ZWART, ORANJE, GRIJS},
}


def check_kleur(achtergrond: str, tekst: str) -> None:
    """Stop met een fout als tekst in deze kleur niet op deze achtergrond mag."""
    if tekst not in TOEGESTAAN.get(achtergrond, set()):
        raise ValueError(
            f"Kleurcombinatie niet toegestaan in de Npuls-huisstijl: tekst {tekst} op {achtergrond}"
        )


def maak_voet(maand: str) -> str:
    """Voetregel met de stand van de gegevens, bijvoorbeeld maak_voet("november 2026")."""
    return f"CEDA · Npuls · stand {maand}"


class Tekening:
    """Verzamelt SVG-elementen voor één figuur van w bij h pixels."""

    def __init__(self, w: int, h: int) -> None:
        self.w, self.h = w, h
        self.out: list[str] = []
        self.pijl = False

    def text(
        self,
        x: float,
        y: float,
        s: str,
        size: float = 14,
        weight: int = 400,
        fill: str = ZWART,
        anchor: str = "middle",
        family: str = SANS,
        style: str = "normal",
    ) -> None:
        self.out.append(
            f'<text x="{x}" y="{y}" font-family="{family}" font-size="{size}" '
            f'font-weight="{weight}" '
            f'font-style="{style}" fill="{fill}" text-anchor="{anchor}">{escape(s)}</text>'
        )

    def box(
        self,
        cx: float,
        y: float,
        w: float,
        h: float,
        fill: str,
        lines: list[tuple],
        rx: float = 12,
        dashed: bool = False,
        sizes: tuple[float, float] = (14, 12.5),
        line_h: float = 17,
    ) -> None:
        """Vak rond middelpunt cx met gecentreerde regels.

        lines: [(tekst, vet)] of [(tekst, vet, kleur)].
        """
        dash = ' stroke-dasharray="6 5"' if dashed else ""
        # De groep laat screenshot.py controleren of de tekst binnen het vak blijft.
        self.out.append('<g class="vak">')
        self.out.append(
            f'<rect x="{cx - w / 2}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" '
            f'stroke="{ZWART}" stroke-width="1.6"{dash}/>'
        )
        start = y + h / 2 - (len(lines) - 1) * line_h / 2 + 5
        for i, (s, bold, *kleur) in enumerate(lines):
            tekst = kleur[0] if kleur else ZWART
            check_kleur(fill, tekst)
            self.text(
                cx,
                start + i * line_h,
                s,
                size=sizes[0] if bold else sizes[1],
                weight=600 if bold or kleur else 400,
                fill=tekst,
            )
        self.out.append("</g>")

    def path(self, d: str, dashed: bool = False, width: float = 2.2, pijl: bool = False) -> None:
        """Zwarte lijn; dashed = optioneel of alternatief, pijl = pijlpunt aan het eind."""
        dash = ' stroke-dasharray="7 6"' if dashed else ""
        punt = ' marker-end="url(#pijl)"' if pijl else ""
        self.pijl = self.pijl or pijl
        self.out.append(
            f'<path d="{d}" fill="none" stroke="{ZWART}" stroke-width="{width}" '
            f'stroke-linecap="round"{dash}{punt}/>'
        )

    def achtergrond(self) -> None:
        """Witte achtergrond met cirkels rechtsboven; leesbaar in het donkere GitHub-thema."""
        self.out.append(f'<rect width="{self.w}" height="{self.h}" rx="18" fill="{WIT}"/>')
        self.out.append('<g clip-path="url(#kader)" fill="none" stroke-width="5">')
        for r, c in [(120, ORANJE), (95, BLAUW), (70, GROEN), (45, GEEL)]:
            self.out.append(
                f'<circle cx="{self.w - 50}" cy="40" r="{r}" stroke="{c}" opacity="0.9"/>'
            )
        self.out.append("</g>")

    def kop(self, titel: str, ondertitel: str) -> None:
        self.text(40, 62, titel, size=30, weight=600, fill=ORANJE, anchor="start")
        self.text(40, 96, ondertitel, size=18, family=SERIF, style="italic", anchor="start")

    def legenda(self, x: float, y: float, items: list[tuple]) -> float:
        """Rij gekleurde blokjes met label: [(kleur, label)] of [(kleur, label, gestippeld)].

        Geeft de x terug waar een volgend legenda-item kan beginnen.
        """
        for fill, label, *gestippeld in items:
            dash = ' stroke-dasharray="4 3"' if gestippeld and gestippeld[0] else ""
            self.out.append(
                f'<rect x="{x}" y="{y - 13}" width="18" height="18" rx="5" fill="{fill}" '
                f'stroke="{ZWART}" stroke-width="1.4"{dash}/>'
            )
            self.text(x + 26, y + 1, label, size=13.5, anchor="start")
            x += 26 + len(label) * 7.6 + 34
        return x

    def voet(self, y: float, tekst: str, payoff: str = PAYOFF) -> None:
        self.text(40, y, tekst, size=12, fill=GRIJS, anchor="start")
        self.text(self.w - 40, y, payoff, size=13, weight=600, anchor="end")

    def svg(self, titel: str, beschrijving: str) -> str:
        """Volledige SVG met titel en tekstalternatief voor schermlezers."""
        w, h = self.w, self.h
        marker = (
            '<marker id="pijl" viewBox="0 0 10 10" refX="8" refY="5" '
            'markerWidth="7" markerHeight="7" '
            f'orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="{ZWART}"/></marker>'
            if self.pijl
            else ""
        )
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
            f'width="{w}" height="{h}" role="img" aria-labelledby="titel beschrijving">'
            f'<title id="titel">{escape(titel)}</title>'
            f'<desc id="beschrijving">{escape(beschrijving)}</desc>'
            f'<defs><clipPath id="kader"><rect width="{w}" height="{h}" rx="18"/></clipPath>'
            f"{marker}</defs>" + "".join(self.out) + "</svg>\n"
        )

    def schrijf(self, pad: str, titel: str, beschrijving: str) -> None:
        Path(pad).write_text(self.svg(titel, beschrijving), encoding="utf-8")
        print("geschreven:", pad)
