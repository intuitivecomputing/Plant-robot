"""Snake Plant's bill of materials, written once and output twice.

Writes public/downloads/snake-plant-bom.xlsx (styled like Lantern's sheet) and
src/app/data/billOfMaterials.ts (the site's /bill-of-materials page) from the
PARTS list below, so the two never disagree. Edit PARTS, then run:

    python3 -m venv .venv && .venv/bin/pip install openpyxl   # once
    .venv/bin/python scripts/bom.py

Prices are each robot's share of a pack (unit price = pack price / pack size),
as on Lantern's sheet, so a first build costs more up front.
"""

from __future__ import annotations

import json
import re
import zipfile
from dataclasses import dataclass, field
from pathlib import Path

from openpyxl import Workbook
from openpyxl.comments import Comment
from openpyxl.styles import Font, PatternFill
from openpyxl.utils import get_column_letter

ROOT = Path(__file__).resolve().parent.parent
XLSX_PATH = ROOT / "public/downloads/snake-plant-bom.xlsx"
TS_PATH = ROOT / "src/app/data/billOfMaterials.ts"

PRICES_CHECKED = "December 2026"


@dataclass
class Part:
    name: str
    spec: str
    quantity: float
    unit: str  # "pcs", "g", "m"
    unit_price: float
    vendor: str
    link: str
    # Where the part sits on the sheet and on the site.
    sheet_section: str  # "basic", "hardware", "printed"
    web_category: str  # "electronics", "structure", "fasteners"
    # Printed parts made from a filament line: (name, detail, count).
    includes: list[tuple[str, str, int]] = field(default_factory=list)
    note: str = ""
    # Shown instead of the number where the amount is approximate ("~350 g").
    quantity_label: str = ""
    # Set when the price couldn't be checked: says where the estimate came from.
    estimate: str = ""

    @property
    def subtotal(self) -> float:
        return round(self.quantity * self.unit_price, 4)


def amazon(asin: str) -> dict:
    return {"vendor": "Amazon", "link": f"https://www.amazon.com/dp/{asin}"}


def digikey(path: str) -> dict:
    return {"vendor": "DigiKey", "link": f"https://www.digikey.com/en/products/detail/{path}"}


def mcmaster(part: str) -> dict:
    return {"vendor": "McMaster", "link": f"https://www.mcmaster.com/{part}/"}


def stepperonline(slug: str) -> dict:
    return {"vendor": "StepperOnline", "link": f"https://www.omc-stepperonline.com/{slug}"}


# Prices checked in December 2026 from the vendors' listings. Where a listing
# couldn't be checked, `estimate` says where the number came from; the sheet
# marks those prices with a comment.
LANTERN = "Lantern's recorded price for the same listing"
MCMASTER_EST = "McMaster lists prices only in the browser; estimated from Lantern's M3 parts"

PARTS: list[Part] = [
    # Electronics
    Part("Arduino Uno", "Rev3 (A000066); an Uno R4 also works", 1, "pcs", 27.60,
         vendor="Arduino", link="https://store-usa.arduino.cc/products/arduino-uno-rev3",
         sheet_section="basic", web_category="electronics"),
    Part("Raspberry Pi 5", "2 GB", 1, "pcs", 77.50,
         vendor="CanaKit", link="https://www.canakit.com/raspberry-pi-5-2gb.html",
         sheet_section="basic", web_category="electronics",
         note="Runs the robot's code (coming soon). The build guide wires only the Arduino."),
    Part("Raspberry Pi power supply", "27 W, USB-C", 1, "pcs", 12.95,
         vendor="PiShop", link="https://www.pishop.us/product/raspberry-pi-27w-usb-c-power-supply-black-us/",
         sheet_section="basic", web_category="electronics"),
    Part("microSD card", "32 GB", 1, "pcs", 10.11, **digikey("raspberry-pi/SC1628/24627139"),
         sheet_section="basic", web_category="electronics",
         estimate="DigiKey's price varied between listings ($7.79 to $15.39)"),
    Part("Stepper motor", "NEMA 17, 45 Ncm, 1.5 A, magnetic encoder (17HS15-1504-ME1K)", 2, "pcs", 18.18,
         **stepperonline("nema-17-closed-loop-stepper-motor-45ncm-64oz-in-with-magnetic-encoder-1000ppr-4000cpr-17hs15-1504-me1k"),
         sheet_section="basic", web_category="electronics",
         note="One pulls the leaves, one turns the pot. The pot motor's encoder isn't connected."),
    Part("Stepper driver", "TMC2226 StepStick (BIGTREETECH)", 2, "pcs", 4.535,
         vendor="BIQU", link="https://biqu.equipment/products/bigtreetech-tmc2226-v1-2-stepper-motor-driver",
         sheet_section="basic", web_category="electronics",
         note="Any TMC2226 StepStick works: the build guide wires by pin name. Its Makerbase V1.2 has no US seller right now."),
    Part("Mini breadboard", "170 points, 47 × 35 mm", 2, "pcs", 0.67, **amazon("B01KKE602W"),
         sheet_section="basic", web_category="electronics", estimate=LANTERN),
    Part("Capacitor", "100 µF, 35 V, electrolytic", 2, "pcs", 0.71, **digikey("panasonic-industry/EEU-FR1V101/9921024"),
         sheet_section="basic", web_category="electronics"),
    Part("Power adapter", "12 V, 3 A, 5.5 × 2.1 mm barrel", 1, "pcs", 13.43, **digikey("qualtek/QFWB-36-12-US01/8260131"),
         sheet_section="basic", web_category="electronics",
         note="Powers only the motors: 3 A covers both at their rated 1.5 A."),
    Part("Barrel jack adapter", "female 5.5 × 2.1 mm to screw terminal", 1, "pcs", 2.00,
         **digikey("adafruit-industries-llc/368/5629434"),
         sheet_section="basic", web_category="electronics"),
    Part("Hookup wire", "22 AWG solid core; red, black, orange", 10, "ft", 0.1198,
         vendor="Adafruit", link="https://www.adafruit.com/product/3174",
         sheet_section="basic", web_category="electronics", quantity_label="~10 ft"),
    Part("USB cable", "A to B, for the Arduino", 1, "pcs", 3.95,
         vendor="Adafruit", link="https://www.adafruit.com/product/62",
         sheet_section="basic", web_category="electronics"),
    Part("Fishing line", "0.45 mm monofilament", 4, "ft", 0.005, **amazon("B0H7XQ3LLX"),
         sheet_section="basic", web_category="structure", quantity_label="~4 ft",
         estimate="a typical 0.45 mm monofilament spool"),
    # Fasteners: McMaster 18-8 stainless, packs of 100.
    Part("Pan head screw", "M3 × 10", 8, "pcs", 0.0426, **mcmaster("92000A120"),
         sheet_section="hardware", web_category="fasteners", estimate=MCMASTER_EST),
    Part("Pan head screw", "M3 × 12", 2, "pcs", 0.0426, **mcmaster("92000A122"),
         sheet_section="hardware", web_category="fasteners", estimate=MCMASTER_EST),
    Part("Pan head screw", "M3 × 16", 6, "pcs", 0.0514, **mcmaster("92000A126"),
         sheet_section="hardware", web_category="fasteners", estimate=MCMASTER_EST),
    Part("Pan head screw", "M2 × 12", 2, "pcs", 0.0514, **mcmaster("92000A019"),
         sheet_section="hardware", web_category="fasteners", estimate=MCMASTER_EST),
    Part("Hex nut", "M3", 6, "pcs", 0.0281, **mcmaster("91828A211"),
         sheet_section="hardware", web_category="fasteners", estimate=MCMASTER_EST),
    Part("Hex nut", "M2", 2, "pcs", 0.0281, **mcmaster("91828A111"),
         sheet_section="hardware", web_category="fasteners", estimate=MCMASTER_EST),
    Part("Washer", "M3", 6, "pcs", 0.0281, **mcmaster("93475A210"),
         sheet_section="hardware", web_category="fasteners", estimate=MCMASTER_EST),
    Part("Washer", "M2", 6, "pcs", 0.0281, **mcmaster("93475A195"),
         sheet_section="hardware", web_category="fasteners", estimate=MCMASTER_EST),
    Part("Heat-set insert", "M3 × 4", 2, "pcs", 0.1798, **amazon("B0CS6VZYL8"),
         sheet_section="hardware", web_category="fasteners", estimate=LANTERN),
    # Printed parts. Weights are estimated from the STL volumes at the guide's slicer settings.
    Part("PLA filament", "1.75 mm, any colour", 350, "g", 0.015, **amazon("B0BM7WZPXJ"),
         sheet_section="printed", web_category="structure", quantity_label="~350 g", estimate=LANTERN,
         includes=[("Pot", "larger + smaller half", 2), ("Base", "", 1), ("Top", "", 1), ("Spool", "", 1),
                   ("Tall bracket", "", 1), ("Short bracket", "", 3)]),
    Part("TPU filament", "95A, 1.75 mm", 40, "g", 0.0209, **amazon("B0BXNWK6NS"),
         sheet_section="printed", web_category="structure", quantity_label="~40 g",
         includes=[("Active leaf", "", 3)]),
]

NOTES: list[str] = [
    f"Prices are each robot's share of a pack, checked {PRICES_CHECKED}. A first build costs more up front.",
    "A price with a comment is an estimate still to confirm.",
    "Filament weights are estimated from the STL volumes at the build guide's slicer settings.",
    "The Raspberry Pi runs the robot's code (coming soon); the build guide wires only the Arduino.",
    "The 12 V adapter powers only the motors: 3 A covers both at their rated 1.5 A.",
]


# ---------------------------------------------------------------- spreadsheet

HEADERS = ["Item Name", "Spec", "Quantity/Pieces", "Unit", "Unit Price", "Item Total Cost", "Link"]
WIDTHS = {"A": 24, "B": 50, "C": 16.4, "D": 11.4, "E": 13, "F": 16, "G": 52}

FONT = Font(name="Arial", size=10)
BOLD = Font(name="Arial", size=10, bold=True)
BOLD_ITALIC = Font(name="Arial", size=10, bold=True, italic=True)
LINK = Font(name="Arial", size=10, underline="single", color="FF1155CC")
FILL_HEADER = PatternFill("solid", fgColor="FFCCCCCC")
FILL_SECTION = PatternFill("solid", fgColor="FFEFEFEF")
FILL_PRINTED = PatternFill("solid", fgColor="FFF3F3F3")
FILL_TOTAL = PatternFill("solid", fgColor="FFCFE2F3")
MONEY = '"$"#,##0.00##'
MONEY_TOTAL = '"$"#,##0.00'


def write_xlsx() -> dict[str, float]:
    """Writes the sheet; returns each formula cell's value, to cache in the file."""
    wb = Workbook()
    ws = wb.active
    ws.title = "Snake Plant"
    cached: dict[str, float] = {}

    for col, width in WIDTHS.items():
        ws.column_dimensions[col].width = width

    def style_row(row: int, font: Font, fill: PatternFill | None = None) -> None:
        for col in range(1, 8):
            cell = ws.cell(row=row, column=col)
            cell.font = font
            if fill:
                cell.fill = fill

    for col, header in enumerate(HEADERS, start=1):
        ws.cell(row=1, column=col, value=header)
    style_row(1, BOLD, FILL_HEADER)

    row = 2

    def section(title: str, font: Font, fill: PatternFill) -> None:
        nonlocal row
        ws.cell(row=row, column=1, value=title)
        style_row(row, font, fill)
        ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=7)
        row += 1

    def part_row(part: Part, name: str | None) -> None:
        nonlocal row
        values = [name if name is not None else part.name, part.spec, part.quantity, part.unit, part.unit_price]
        for col, value in enumerate(values, start=1):
            ws.cell(row=row, column=col, value=value)
        style_row(row, FONT)
        price = ws.cell(row=row, column=5)
        price.number_format = MONEY
        if part.estimate:
            price.comment = Comment(f"To confirm: {part.estimate}", "Snake Plant BoM")
        total = ws.cell(row=row, column=6, value=f"=C{row}*E{row}")
        total.number_format = MONEY
        cached[f"F{row}"] = part.subtotal
        link = ws.cell(row=row, column=7, value=part.link)
        link.hyperlink = part.link
        link.font = LINK
        row += 1

    first = row
    section("Basic", BOLD, FILL_SECTION)
    for part in (p for p in PARTS if p.sheet_section == "basic"):
        part_row(part, None)

    hardware = [p for p in PARTS if p.sheet_section == "hardware"]
    for i, part in enumerate(hardware):
        # Lantern's layout: one "Hardware" label, the part in the Spec column. Lantern merges
        # the label down the block; Quick Look then shifts the rows, so this doesn't.
        part_row(part, "Hardware" if i == 0 else "")
        ws.cell(row=row - 1, column=2, value=f"{part.name}; {part.spec}")

    section("3D printed components", BOLD_ITALIC, FILL_PRINTED)
    for part in (p for p in PARTS if p.sheet_section == "printed"):
        part_row(part, None)
        for name, detail, count in part.includes:
            ws.cell(row=row, column=1, value=f"     {name}")
            ws.cell(row=row, column=2, value=detail or None)
            ws.cell(row=row, column=3, value=count)
            ws.cell(row=row, column=4, value="pcs")
            style_row(row, FONT)
            row += 1
    last = row - 1

    ws.cell(row=row, column=1, value="TOTAL")
    ws.merge_cells(start_row=row, start_column=1, end_row=row, end_column=5)
    total = ws.cell(row=row, column=6, value=f"=SUM(F{first}:F{last})")
    style_row(row, BOLD, FILL_TOTAL)
    total.number_format = MONEY_TOTAL
    cached[f"F{row}"] = round(sum(p.subtotal for p in PARTS), 4)
    row += 2

    for note in NOTES:
        ws.cell(row=row, column=1, value=f"Note: {note}").font = FONT
        row += 1

    ws.freeze_panes = "A2"
    wb.save(XLSX_PATH)
    return cached


def cache_formula_values(path: Path, values: dict[str, float]) -> None:
    """openpyxl saves formulas without results, so previewers show blanks.
    Store each result next to its formula; spreadsheet apps recalculate anyway."""
    with zipfile.ZipFile(path) as z:
        files = {name: z.read(name) for name in z.namelist()}
    sheet = files["xl/worksheets/sheet1.xml"].decode()
    for ref, value in values.items():
        pattern = re.compile(rf'(<c r="{ref}"[^>]*>)(<f>[^<]*</f>)(?:<v\s*/>|<v></v>)?(</c>)')
        sheet, count = pattern.subn(rf"\g<1>\g<2><v>{value!r}</v>\g<3>", sheet)
        assert count == 1, f"no formula cell {ref}"
    files["xl/worksheets/sheet1.xml"] = sheet.encode()
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for name, data in files.items():
            z.writestr(name, data)


# ----------------------------------------------------------------- site data

CATEGORIES = [("electronics", "Electronics"), ("structure", "Structure"), ("fasteners", "Fasteners")]


def quantity_text(part: Part) -> str:
    if part.quantity_label:
        return part.quantity_label
    number = f"{part.quantity:g}"
    return number if part.unit == "pcs" else f"{number} {part.unit}"


def write_ts() -> None:
    lines = [
        "// Generated by scripts/bom.py, which also writes public/downloads/snake-plant-bom.xlsx.",
        "// Edit the script, not this file. Prices are each robot's share of a pack, so a",
        "// first build costs more up front.",
        "",
        "export interface BomSubItem {",
        "    name: string;",
        "    quantity: number;",
        "}",
        "",
        "export interface BomItem {",
        "    partName: string;",
        "    spec?: string;",
        "    quantity?: string;",
        "    unitPrice?: number;",
        "    subtotal: number;",
        "    note?: string;",
        "    vendor?: string;",
        "    link?: string;",
        "    includes?: BomSubItem[];",
        "}",
        "",
        "export interface BomCategory {",
        "    id: string;",
        "    label: string;",
        "    optional?: boolean;",
        "    note?: string;",
        "    items: BomItem[];",
        "}",
        "",
        f"export const BOM_PRICES_CHECKED = {json.dumps(PRICES_CHECKED)};",
        "",
        "export const bomCategories: BomCategory[] = [",
    ]
    for cat_id, label in CATEGORIES:
        lines += ["    {", f"        id: {json.dumps(cat_id)},", f"        label: {json.dumps(label)},", "        items: ["]
        for part in (p for p in PARTS if p.web_category == cat_id):
            item = {
                "partName": part.name,
                "spec": part.spec,
                "quantity": quantity_text(part),
                "unitPrice": part.unit_price if part.unit == "pcs" else None,
                "subtotal": part.subtotal,
                "note": part.note or None,
                "vendor": part.vendor,
                "link": part.link,
            }
            if part.includes:
                item["includes"] = [
                    {"name": f"{name} ({detail})" if detail else name, "quantity": count}
                    for name, detail, count in part.includes
                ]
            fields = ", ".join(f"{k}: {json.dumps(v, ensure_ascii=False)}" for k, v in item.items() if v is not None)
            lines.append(f"            {{ {fields} }},")
        lines += ["        ],", "    },"]
    lines += [
        "];",
        "",
        "export const bomCategorySubtotal = (category: BomCategory): number =>",
        "    category.items.reduce((sum, item) => sum + item.subtotal, 0);",
        "",
        "const requiredCategories = bomCategories.filter((c) => !c.optional);",
        "",
        "export const bomLineCount = requiredCategories.reduce((n, c) => n + c.items.length, 0);",
        "",
        "export const bomTotalCost = requiredCategories.reduce((sum, c) => sum + bomCategorySubtotal(c), 0);",
        "",
    ]
    TS_PATH.write_text("\n".join(lines))


if __name__ == "__main__":
    assert PARTS, "PARTS is empty"
    cached = write_xlsx()
    cache_formula_values(XLSX_PATH, cached)
    write_ts()
    total = sum(p.subtotal for p in PARTS)
    print(f"{len(PARTS)} parts, total ${total:.2f}")
    print(f"wrote {XLSX_PATH.relative_to(ROOT)} and {TS_PATH.relative_to(ROOT)}")
