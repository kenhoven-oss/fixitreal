#!/usr/bin/env python3
"""Build the two free homeowner forms served from public/downloads/.

Requires Python 3 and reportlab (pip install reportlab). Not part of the npm
build: the PDFs are committed. From the repository root run:
    python3 scripts/build-homeowner-forms.py

Output is deterministic, so an unchanged script gives byte-identical PDFs.
Long answers use one text field per ruled line, so the same sheet works typed
or handwritten.
"""
import os
from pathlib import Path

# Fixed document date (22 Dec 2026, noon UTC) so rebuilds do not change bytes.
os.environ["SOURCE_DATE_EPOCH"] = "1797940800"

from reportlab.lib.colors import HexColor, black
from reportlab.lib.pagesizes import letter
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen.canvas import Canvas

OUT = Path(__file__).resolve().parents[1] / "public" / "downloads"

NAVY = HexColor("#182D4A")  # --color-navy-900 in src/app/globals.css
RULE = HexColor("#6E6C66")  # --color-ink-500
REGULAR, BOLD = "Helvetica", "Helvetica-Bold"

PAGE_W, PAGE_H = letter
MARGIN = 50
WIDTH = PAGE_W - 2 * MARGIN
TOP = PAGE_H - 46
FIELD_H = 16
GAP = 16  # space between columns


class Form:
    """A small top-down layout helper; self.y is the current baseline."""

    def __init__(self, filename, title, subject, pages):
        self.c = Canvas(str(OUT / filename), pagesize=letter, lang="en-US")
        self.c.setTitle(title)
        self.c.setAuthor("FixItReal")
        self.c.setSubject(subject)
        self.c.setCreator("FixItReal")
        self.c.setViewerPreference("DisplayDocTitle", "true")
        self.pages = pages
        self.page = 1
        self.y = TOP
        self.footer()

    # ---- page furniture ------------------------------------------------
    def footer(self):
        c = self.c
        c.setStrokeColor(RULE)
        c.setLineWidth(0.5)
        c.line(MARGIN, 42, PAGE_W - MARGIN, 42)
        c.setFillColor(black)
        c.setFont(REGULAR, 8.5)
        c.drawString(MARGIN, 29, "Free to use and share \u00b7 fixitreal.com")
        c.drawRightString(
            PAGE_W - MARGIN, 29, f"Page {self.page} of {self.pages}"
        )

    def new_page(self):
        self.c.showPage()
        self.page += 1
        self.y = TOP
        self.footer()

    def save(self):
        assert self.page == self.pages, "page count in the footer is wrong"
        self.c.save()

    # ---- text ----------------------------------------------------------
    def text(self, value, size=10, font=REGULAR, color=black, leading=None,
             x=MARGIN, width=WIDTH):
        leading = leading or size * 1.35
        self.c.setFillColor(color)
        self.c.setFont(font, size)
        for line in simpleSplit(value, font, size, width):
            self.y -= leading
            self.c.drawString(x, self.y, line)

    def title(self, value):
        self.text(value, size=17, font=BOLD, color=NAVY, leading=17)

    def section(self, value, note=None, before=30):
        self.y -= before
        c = self.c
        c.setFillColor(NAVY)
        c.setFont(BOLD, 11.5)
        c.drawString(MARGIN, self.y, value)
        if note:
            x = MARGIN + c.stringWidth(value, BOLD, 11.5) + 8
            c.setFillColor(black)
            c.setFont(REGULAR, 9)
            assert x + c.stringWidth(note, REGULAR, 9) <= PAGE_W - MARGIN
            c.drawString(x, self.y, note)
        self.y -= 5
        c.setStrokeColor(NAVY)
        c.setLineWidth(1)
        c.line(MARGIN, self.y, PAGE_W - MARGIN, self.y)

    # ---- fields --------------------------------------------------------
    def field(self, name, tooltip, x, y, width):
        """A ruled line at y with a transparent text field sitting on it."""
        c = self.c
        c.setStrokeColor(RULE)
        c.setLineWidth(0.6)
        c.line(x, y, x + width, y)
        c.acroForm.textfield(
            name=name, tooltip=tooltip, x=x, y=y + 0.5, width=width,
            height=FIELD_H, fontName=REGULAR, fontSize=10, textColor=black,
            fillColor=None, borderColor=None, borderWidth=0,
            fieldFlags="doNotScroll", maxlen=0,
        )

    def row(self, *cells, step=25):
        """Labelled fields on one line. Each cell: (label, name, share)."""
        self.y -= step
        c = self.c
        usable = WIDTH - GAP * (len(cells) - 1)
        total = sum(cell[2] for cell in cells)
        x = MARGIN
        for label, name, share in cells:
            width = usable * share / total
            c.setFillColor(black)
            c.setFont(REGULAR, 9.5)
            c.drawString(x, self.y + 3, label)
            offset = c.stringWidth(label, REGULAR, 9.5) + 6
            if name is None:  # a signature: sign by hand, no text field
                c.setStrokeColor(RULE)
                c.setLineWidth(0.6)
                c.line(x + offset, self.y, x + width, self.y)
            else:
                self.field(name, label, x + offset, self.y, width - offset)
            x += width + GAP

    def lines(self, name, tooltip, count, step=25):
        for i in range(1, count + 1):
            self.y -= step
            self.field(f"{name}_{i}", f"{tooltip}, line {i}", MARGIN, self.y,
                       WIDTH)

    def checkbox(self, name, label, x, y, size=11):
        c = self.c
        c.acroForm.checkbox(
            name=name, tooltip=label, x=x, y=y - 2, size=size,
            buttonStyle="check", borderColor=NAVY, fillColor=None,
            textColor=black, borderWidth=1, shape="square",
        )
        c.setFillColor(black)
        c.setFont(REGULAR, 10)
        c.drawString(x + size + 7, y, label)

    def callout(self, value, before=16):
        """One rule the homeowner should not miss, in a navy outline."""
        self.y -= before + 26
        c = self.c
        c.setStrokeColor(NAVY)
        c.setLineWidth(1)
        c.rect(MARGIN, self.y, WIDTH, 26)
        c.setFillColor(NAVY)
        c.setFont(BOLD, 10.5)
        assert c.stringWidth(value, BOLD, 10.5) < WIDTH - 20
        c.drawCentredString(PAGE_W / 2, self.y + 9.5, value)


def build_scope_sheet():
    f = Form(
        "scope-of-work-sheet.pdf",
        "Scope of work sheet for homeowners",
        "One written job description to give to every contractor who bids",
        pages=2,
    )
    f.title("Scope of work \u2014 give the same sheet to every contractor")
    f.y -= 4
    f.text(
        "Quotes only compare when they price the same job. Fill this in once, "
        "hand a copy to each bidder, and ask them to price exactly this."
    )

    f.section("Job")
    f.row(("Homeowner name", "homeowner_name", 3), ("Date", "date", 1.3))
    f.row(("Property address", "property_address", 1))
    f.row(("Phone / email", "phone_email", 1))
    f.row(("Best times for a site visit", "site_visit_times", 1))

    f.section("What needs doing",
              "Describe the problem and the result you want, not the method.")
    f.lines("work", "What needs doing", 8)

    f.section("Existing equipment or materials",
              "Fill in what applies to your job.")
    columns = [("Item", 1.5), ("Brand", 1.1), ("Model", 1.3), ("Size", 0.8),
               ("Age", 0.6), ("Fuel / voltage", 1)]
    total = sum(share for _, share in columns)
    usable = WIDTH - 10 * (len(columns) - 1)
    f.y -= 14
    x = MARGIN
    spans = []
    for label, share in columns:
        width = usable * share / total
        f.c.setFillColor(black)
        f.c.setFont(REGULAR, 9)
        f.c.drawString(x, f.y, label)
        spans.append((label, x, width))
        x += width + 10
    for n in range(1, 6):
        f.y -= 25
        for label, x, width in spans:
            key = label.lower().replace(" / ", "_")
            f.field(f"equipment_{n}_{key}", f"Equipment {n}: {label}", x, f.y,
                    width)

    f.new_page()
    f.section("What to include in your price", before=12)
    f.y -= 4
    for name, label in [
        ("labor", "Labor"),
        ("materials", "All materials (list brand and model)"),
        ("permits", "Permit and inspection fees"),
        ("disposal", "Removal and disposal of old equipment and debris"),
        ("cleanup", "Patching and cleanup"),
        ("code_items", "Code-required items found on the site visit "
                       "(list each with its price)"),
    ]:
        f.y -= 20
        f.checkbox(f"include_{name}", label, MARGIN, f.y)

    f.section("Please state in your quote")
    f.y -= 4
    for left, right in [
        ("Start date and how long the work takes", "Payment schedule"),
        ("Who does the work: own crew or subcontractor", "License number"),
        ("Labor warranty", "Proof of insurance"),
        ("Manufacturer warranty", "Anything not included in the price"),
    ]:
        f.y -= 19
        for label, x in ((left, MARGIN), (right, MARGIN + WIDTH * 0.56)):
            f.c.setFillColor(NAVY)
            f.c.circle(x + 3, f.y + 3.4, 1.7, stroke=0, fill=1)
            f.c.setFillColor(black)
            f.c.setFont(REGULAR, 10)
            f.c.drawString(x + 12, f.y, label)

    f.section("Access and site notes",
              "Parking, pets, stairs, where the work area is.")
    f.lines("access", "Access and site notes", 3)

    f.section("Changes")
    f.callout("No extra work without a written, priced change order signed by "
              "the homeowner.", before=12)

    f.section("Quote due date")
    f.row(("Please send your written quote by", "quote_due", 1))

    f.section("For the homeowner's records")
    f.row(("Contractor name", "contractor_name", 1.7),
          ("Date quote received", "date_received", 1))
    f.save()


def build_change_order():
    f = Form(
        "change-order-form.pdf",
        "Change order form for homeowners",
        "One page to describe, price and sign a change to a home repair job",
        pages=1,
    )
    f.title("Change order \u2014 nothing is added without a signed price")

    f.y -= 4
    f.row(("Project address", "project_address", 1))
    f.row(("Contractor", "contractor", 1.7),
          ("Change order number", "change_order_number", 1))
    f.row(("Original contract or quote date", "original_date", 1))

    f.section("Description of the change", before=26)
    f.lines("change", "Description of the change", 5, step=22)

    f.y -= 22
    f.c.setFillColor(black)
    f.c.setFont(BOLD, 10)
    f.c.drawString(MARGIN, f.y, "Reason")
    first = MARGIN + 52
    for name, label, x in [
        ("homeowner", "Homeowner request", first),
        ("hidden", "Hidden condition found", first + 145),
        ("code", "Code requirement", first + 305),
    ]:
        f.checkbox(f"reason_{name}", label, x, f.y)
    f.y -= 19
    f.checkbox("reason_material", "Material substitution", first, f.y)
    f.checkbox("reason_other", "Other:", first + 145, f.y)
    f.field("reason_other_text", "Other reason", first + 198, f.y - 2,
            WIDTH - 52 - 198)

    f.section("Price", before=27)
    f.y -= 2
    for label, name in [
        ("Original contract amount", "original_amount"),
        ("Previous change orders total", "previous_total"),
        ("This change (+/\u2013)", "this_change"),
        ("New contract total", "new_total"),
    ]:
        f.y -= 21
        strong = name == "new_total"
        f.c.setFillColor(black)
        f.c.setFont(BOLD if strong else REGULAR, 10)
        f.c.drawString(MARGIN, f.y + 3, label)
        f.c.drawString(MARGIN + 190, f.y + 3, "$")
        f.field(name, label, MARGIN + 202, f.y, 140)

    f.section("Schedule", before=27)
    f.row(("Days added or removed", "days_changed", 1),
          ("New completion date", "completion_date", 1), step=23)

    f.section("Payment for this change", before=27)
    f.row(("When due", "payment_due", 1), step=23)

    f.callout("Work on this change does not start until both parties sign.")
    f.row(("Homeowner signature", None, 2.4),
          ("Date", "homeowner_date", 1), step=34)
    f.row(("Contractor signature", None, 2.4),
          ("Date", "contractor_date", 1), step=32)

    f.y = 72
    f.text(
        "General template for homeowners. Not legal advice. Contract and "
        "change-order rules vary by state; for large jobs, have an attorney "
        "review your contract.", size=7.5, leading=9.5,
    )
    f.save()


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    build_scope_sheet()
    build_change_order()
    for name in ("scope-of-work-sheet.pdf", "change-order-form.pdf"):
        print(f"{name}: {(OUT / name).stat().st_size:,} bytes")
