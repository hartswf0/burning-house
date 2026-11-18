#!/usr/bin/env python3
"""Render proposal.md verbatim to working/print.html and proposal.pdf via Headless Chrome."""
import html
import os
import re
import subprocess
from pathlib import Path

ROOT = Path("/Users/gaia/burning house/dh2027-abominable-house")
MD_PATH = ROOT / "proposal.md"
HTML_PATH = ROOT / "working" / "print.html"
PDF_PATH = ROOT / "proposal.pdf"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"


def render_inline(text: str) -> str:
    # Escape HTML first
    s = html.escape(text, quote=False)

    # Render inline math $...$
    def math_repl(m):
        expr = m.group(1)
        expr = expr.replace(r"\times", "×").replace(r"\tau", "<i>τ</i>").replace(r"\propto", "∝")
        expr = expr.replace("{,}", ",")
        expr = re.sub(r"([A-Za-z0-9]+)\^\{([^}]+)\}", r"\1<sup>\2</sup>", expr)
        expr = re.sub(r"([A-Za-z0-9]+)\^([A-Za-z0-9]+)", r"\1<sup>\2</sup>", expr)
        expr = re.sub(r"([A-Za-z])_([A-Za-z0-9]+)", r"<i>\1</i><sub>\2</sub>", expr)
        return f'<span class="math">{expr}</span>'

    s = re.sub(r"\$([^$]+)\$", math_repl, s)

    # Code spans `...`
    def code_repl(m):
        inner = m.group(1)
        inner = inner.replace("₁₂", "<sub>12</sub>")
        return f"<code>{inner}</code>"

    s = re.sub(r"`([^`]+)`", code_repl, s)

    # Bold **...** and italic *...*
    s = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"\*([^*]+)\*", r"<em>\1</em>", s)

    # Auto-link bare https://... URLs (excluding trailing period), inserting clean break points after / and -
    def url_repl(m):
        url = m.group(1)
        trail = m.group(2)
        disp = re.sub(r"([/-])", r"\1<wbr>", url)
        return f'<a href="{url}">{disp}</a>{trail}'

    s = re.sub(r"(https://[^\s<]+?)([.,;)]?(?=\s|$))", url_repl, s)
    return s


def build():
    lines = MD_PATH.read_text(encoding="utf-8").splitlines()
    out = []
    i = 0
    n = len(lines)
    in_refs = False

    while i < n:
        line = lines[i]
        if not line.strip():
            i += 1
            continue

        if line.startswith("# "):
            out.append(f"<h1>{render_inline(line[2:].strip())}</h1>")
            i += 1
            continue

        if i < 5 and ("Watson Hartsoe" in line or "DH2027" in line):
            bylines = []
            while i < n and lines[i].strip():
                bylines.append(render_inline(lines[i].strip()))
                i += 1
            out.append('<div class="byline">' + "<br>".join(bylines) + "</div>")
            continue

        if line.startswith("## "):
            heading = line[3:].strip()
            in_refs = heading == "References"
            cls = ' class="sec-refs"' if in_refs else (' class="sec-ai"' if "Disclosure" in heading else "")
            out.append(f"<h2{cls}>{render_inline(heading)}</h2>")
            i += 1
            continue

        # Side-by-side Figure 1A + 1B
        if line.startswith("![Figure 1A]"):
            img_a = re.search(r"\(([^)]+)\)", line).group(1)
            i += 1
            img_b = ""
            if i < n and lines[i].startswith("![Figure 1B]"):
                img_b = re.search(r"\(([^)]+)\)", lines[i]).group(1)
                i += 1
            while i < n and not lines[i].strip():
                i += 1
            caption = ""
            if i < n and lines[i].startswith("**Figure 1.**"):
                caption = render_inline(lines[i].strip())
                i += 1
            abs_a = (ROOT / img_a).as_uri()
            abs_b = (ROOT / img_b).as_uri()
            out.append(
                f"""<figure class="fig-pair">
  <div class="fig-grid">
    <div class="fig-cell"><span class="fig-tag">A · 1541585241617</span><img src="{abs_a}" alt="Figure 1A"></div>
    <div class="fig-cell"><span class="fig-tag">B · 1541585260625</span><img src="{abs_b}" alt="Figure 1B"></div>
  </div>
  <figcaption>{caption}</figcaption>
</figure>"""
            )
            continue

        # Table block (preceded by **Table 1.** caption or starting with |)
        if line.startswith("**Table 1.**"):
            tcap = render_inline(line.strip())
            i += 1
            while i < n and not lines[i].strip():
                i += 1
            trows = []
            while i < n and lines[i].startswith("|"):
                trows.append(lines[i])
                i += 1
            headers = [render_inline(c.strip()) for c in trows[0].strip("|").split("|")]
            body_rows = []
            for r in trows[2:]:
                cells = [render_inline(c.strip()) for c in r.strip("|").split("|")]
                body_rows.append("<tr>" + "".join(f"<td>{c}</td>" for c in cells) + "</tr>")
            thead = "<tr>" + "".join(f"<th>{h}</th>" for h in headers) + "</tr>"
            out.append(
                f"""<div class="table-wrap">
  <div class="table-cap">{tcap}</div>
  <table>
    <thead>{thead}</thead>
    <tbody>{''.join(body_rows)}</tbody>
  </table>
</div>"""
            )
            continue

        # Normal paragraph or Reference entry
        p_cls = ' class="ref-item"' if in_refs else (' class="ai-note"' if len(out) > 0 and 'class="sec-ai"' in out[-1] else "")
        out.append(f"<p{p_cls}>{render_inline(line.strip())}</p>")
        i += 1

    doc = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>The Flour Sack and the Sieve — DH2027 Short Paper</title>
<style>
  @page {{
    size: letter;
    margin: 0.68in 0.74in 0.70in 0.74in;
  }}
  * {{ box-sizing: border-box; }}
  body {{
    margin: 0;
    color: #161513;
    font-family: "Charter", "Iowan Old Style", "Georgia", serif;
    font-size: 9.75pt;
    line-height: 1.42;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }}
  h1 {{
    font-size: 15.2pt;
    line-height: 1.2;
    font-weight: 700;
    margin: 0 0 5pt 0;
    letter-spacing: -0.01em;
    color: #111;
  }}
  .byline {{
    font-family: -apple-system, "Helvetica Neue", Arial, sans-serif;
    font-size: 8.6pt;
    line-height: 1.35;
    color: #4a463f;
    padding-bottom: 7pt;
    margin-bottom: 9pt;
    border-bottom: 0.75pt solid #cbc4b6;
  }}
  h2 {{
    font-family: -apple-system, "Helvetica Neue", Arial, sans-serif;
    font-size: 10.1pt;
    font-weight: 700;
    letter-spacing: 0.01em;
    color: #1d1b18;
    margin: 10pt 0 3.5pt 0;
    break-after: avoid;
    page-break-after: avoid;
  }}
  p {{
    margin: 0 0 6pt 0;
    text-align: justify;
    hyphens: auto;
  }}
  code {{
    font-family: "SF Mono", "Menlo", "IBM Plex Mono", monospace;
    font-size: 8.35pt;
    background: #f3f0e8;
    padding: 0.4pt 2.4pt;
    border-radius: 2pt;
    color: #24201b;
  }}
  .math {{
    font-family: "Times New Roman", "Georgia", serif;
    white-space: nowrap;
  }}
  a {{
    color: #1f4b7a;
    text-decoration: none;
    overflow-wrap: break-word;
    word-break: normal;
  }}
  .table-wrap {{
    margin: 7pt 0 8pt 0;
    break-inside: avoid;
    page-break-inside: avoid;
  }}
  .table-cap {{
    font-size: 8.65pt;
    line-height: 1.32;
    margin-bottom: 4pt;
    color: #26231e;
  }}
  table {{
    width: 100%;
    border-collapse: collapse;
    font-family: -apple-system, "Helvetica Neue", Arial, sans-serif;
    font-size: 8.15pt;
    line-height: 1.28;
  }}
  th {{
    text-align: left;
    font-weight: 700;
    padding: 3.5pt 5pt;
    border-top: 1pt solid #222;
    border-bottom: 0.75pt solid #555;
    background: #f6f3ec;
  }}
  td {{
    padding: 3pt 5pt;
    border-bottom: 0.4pt solid #dad4c7;
    vertical-align: top;
  }}
  tbody tr:last-child td {{
    border-bottom: 1pt solid #222;
  }}
  figure.fig-pair {{
    margin: 7pt 0 8pt 0;
    break-inside: avoid;
    page-break-inside: avoid;
  }}
  .fig-grid {{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 7pt;
  }}
  .fig-cell {{
    position: relative;
    border: 0.6pt solid #3b372f;
    background: #14120e;
    line-height: 0;
  }}
  .fig-cell img {{
    width: 100%;
    height: auto;
    display: block;
  }}
  .fig-tag {{
    position: absolute;
    top: 4pt;
    left: 4pt;
    font-family: "SF Mono", "Menlo", monospace;
    font-size: 7pt;
    line-height: 1.2;
    padding: 1.5pt 4pt;
    background: rgba(18, 16, 13, 0.82);
    color: #efe9da;
    border: 0.4pt solid rgba(239, 233, 218, 0.35);
    border-radius: 1.5pt;
  }}
  figcaption {{
    margin-top: 4.5pt;
    font-size: 8.45pt;
    line-height: 1.32;
    color: #26231e;
    text-align: justify;
  }}
  .ai-note {{
    font-size: 8.65pt;
    line-height: 1.34;
    color: #35312b;
  }}
  .ref-item {{
    font-size: 8.35pt;
    line-height: 1.30;
    margin: 0 0 3.2pt 0;
    padding-left: 14pt;
    text-indent: -14pt;
    text-align: left;
    hyphens: none;
  }}
</style>
</head>
<body>
{chr(10).join(out)}
</body>
</html>
"""
    HTML_PATH.write_text(doc, encoding="utf-8")
    subprocess.run(
        [
            CHROME,
            "--headless",
            "--disable-gpu",
            "--no-pdf-header-footer",
            f"--print-to-pdf={PDF_PATH}",
            HTML_PATH.as_uri(),
        ],
        check=True,
    )
    print(f"Wrote {PDF_PATH} ({PDF_PATH.stat().st_size} bytes)")


if __name__ == "__main__":
    build()

