"""Generate the approval document and placeholder register from website copy."""
from collections import defaultdict
from datetime import date
import json
from pathlib import Path
import re

from docx import Document
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Inches, Pt, RGBColor

root = Path(__file__).resolve().parents[1]
document = Document()
normal = document.styles["Normal"]
normal.font.name = "Times New Roman"
normal.font.size = Pt(12)
normal.paragraph_format.space_after = Pt(5)
normal.paragraph_format.line_spacing = 1.1
for name, size in [("Title", 24), ("Heading 1", 18), ("Heading 2", 14)]:
    style = document.styles[name]
    style.font.name = "Times New Roman"
    style.font.size = Pt(size)
    style.font.color.rgb = RGBColor.from_string("212C30")
    for border in style.element.xpath("./w:pPr/w:pBdr/w:bottom"):
        border.set(qn("w:val"), "nil")
section = document.sections[0]
section.top_margin = section.bottom_margin = Inches(0.75)
section.left_margin = section.right_margin = Inches(1)
field = OxmlElement("w:fldSimple")
field.set(qn("w:instr"), "PAGE")
section.footer.paragraphs[0].alignment = 1
section.footer.paragraphs[0]._p.append(field)
policies = {slug: json.loads((root / f"src/data/policies/{slug}.json").read_text())
            for slug in ("terms", "privacy", "payment-refund", "standard-operating-procedures")}
document.add_paragraph("Marinecare Consultants Bangladesh Limited")
document.add_paragraph("Website Policies, Draft for Approval", "Title")
document.add_paragraph(date.today().strftime("%d %B %Y"))
document.add_paragraph("For client approval and legal review.")
document.add_heading("Contents", 2)
for number, policy in enumerate(policies.values(), 1):
    document.add_paragraph(f"{number}. {policy['title']}")
document.add_paragraph("Items to confirm")
items = defaultdict(list)
for slug, policy in policies.items():
    document.add_page_break()
    document.add_paragraph("Draft for approval")
    document.add_heading(policy["title"], 1)
    document.add_paragraph("Last updated: [CONFIRM: policy date]")
    items["[CONFIRM: policy date]"].append(f"/{slug}/")
    for number, (title, body) in enumerate(policy["clauses"], 1):
        document.add_heading(f"{number}. {title}", 2)
        document.add_paragraph(body)
        for item in re.findall(r"\[[^\]]+\]", body):
            items[item].append(f"/{slug}/ · clause {number}")
document.add_page_break()
items.update({
    "[CONFIRM: policy approval]": ["/privacy/"],
    "[CONFIRM: active status]": ["/surveyors/zillur-r-bhuiyan/ · NAMS-Global"],
    "[CONFIRM: exact body name]": ["/surveyors/mohammed-ansarul-hoque/ · professional membership"],
    "[CONFIRM: JH 2006/010 vs JH 2013/007]": ["/services/risk-assessment/"],
    "[CONFIRM: whether this service is offered]": ["/services/marine-operations/ · On / Off Hire Condition Surveys"],
    "[CONFIRM: assignment case summary]": ["/assignments/"],
    "[CONFIRM: equipment and assignment content]": ["/equipment/", "/assignments/"],
    "[CONFIRM: client confidentiality and IP approval]": ["/clients/ · logo permissions"],
    "[CONFIRM: approved testimonials and case studies]": ["Awaiting client content"],
})
document.add_heading("Items to confirm", 1)
table = document.add_table(rows=0, cols=2)
table.style = "Light Shading Accent 1"
table.autofit = False
table.columns[0].width, table.columns[1].width = Inches(4.3), Inches(2.2)
for left, right in [("Item to confirm", "Where it appears"), *items.items()]:
    row = table.add_row()
    row.cells[0].text = left
    row.cells[1].text = ", ".join(right) if isinstance(right, list) else right
    row._tr.get_or_add_trPr().append(OxmlElement("w:cantSplit"))
table.rows[0]._tr.get_or_add_trPr().append(OxmlElement("w:tblHeader"))
document.save(root / "marinecare-brand-asset/Marinecare_Website_Policies_DRAFT.docx")
register = ["# Items for Marinecare to confirm", "", "| Item to confirm | Where it appears |",
            "| --- | --- |"]
register.extend(f"| {item} | {', '.join(locations)} |" for item, locations in items.items())
(root / "PLACEHOLDERS.md").write_text("\n".join(register) + "\n")
