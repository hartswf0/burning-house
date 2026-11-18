#!/usr/bin/env python3
"""
Multi-Target Headless Chrome Print-CSS PDF Typesetter for PAE-04 DH2027 Portfolio
Owned by: replay-lab (Wave 2)

Usage:
  python3 dh2027-abominable-house/working/render-pdfs.py <input.md> <output.pdf> [--html <debug.html>]
  python3 dh2027-abominable-house/working/render-pdfs.py in1.md out1.pdf in2.md out2.pdf ...

Supports:
  - Single full-width figures, equal-height proportional side-by-side figure pairs, and 3+/2x2 multi-figure grids
  - Markdown tables (with :--- / :---: / ---: column alignment and captions above or below)
  - Rich inline math ($...$), Greek symbols, superscripts/subscripts (LaTeX, HTML <sup>/<sub>, Unicode, ^sup^/~sub~)
  - Placeholder-protected inline code spans (`...`), Markdown links [label](url), and bare URLs with <wbr> wrapping
  - Ordered (<ol>) and unordered (<ul>) lists, blockquotes, h1/h2/h3/h4 headings, AI disclosures, and hanging-indent References
"""

from __future__ import annotations

import argparse
import html
import os
import re
import struct
import subprocess
import sys
import tempfile
from pathlib import Path
from typing import List, Optional, Tuple

CHROME_CANDIDATES = [
    os.environ.get("CHROME_BIN", ""),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "google-chrome",
    "chromium",
]


def find_chrome() -> str:
    for c in CHROME_CANDIDATES:
        if not c:
            continue
        p = Path(c)
        if p.is_file() and os.access(p, os.X_OK):
            return str(p)
    raise FileNotFoundError("Could not locate Google Chrome / Chromium binary for --print-to-pdf.")


# ============================================================================
# 1. IMAGE DIMENSION & PANEL BADGE HELPERS
# ============================================================================

PNG_SIG = b"\x89PNG\r\n\x1a\n"


def get_image_aspect_ratio(img_path: Path) -> float:
    """Return width / height aspect ratio for PNG or SVG (fallback 16/9)."""
    try:
        ext = img_path.suffix.lower()
        data = img_path.read_bytes()
        if ext == ".png" and len(data) >= 24 and data[:8] == PNG_SIG and data[12:16] == b"IHDR":
            w, h = struct.unpack(">II", data[16:24])
            if w > 0 and h > 0:
                return w / h
        if ext == ".svg":
            txt = data.decode("utf-8", errors="ignore")
            vb = re.search(r'\bviewBox=["\']\s*[-\d.]+\s+[-\d.]+\s+([\d.]+)\s+([\d.]+)\s*["\']', txt)
            if vb:
                w, h = float(vb.group(1)), float(vb.group(2))
                if w > 0 and h > 0:
                    return w / h
    except Exception:
        pass
    return 16.0 / 9.0


def is_light_diagram(img_path: Path) -> bool:
    """Heuristic for cream/white editorial diagrams vs dark cinema screenshots."""
    name = img_path.name.lower()
    if img_path.suffix.lower() == ".svg":
        return True
    if any(k in name for k in ("four-projections", "policies-sieve", "diagram", "schema", "arch")):
        return True
    return False


def derive_panel_label(idx: int, alt: str, src: str) -> str:
    """Derive a concise non-overlapping panel strip label for multi-panel figures."""
    letter = chr(ord("A") + idx)
    stem = Path(src).stem
    # Check if stem ends with a numeric specimen address (e.g. fig1-a-1541585241617 or deed-iv-a-3399208098824)
    m_addr = re.search(r"(\d{10,14})$", stem)
    if m_addr:
        return f"{letter} · #{m_addr.group(1)}"
    if "policies-sieve" in stem:
        return f"{letter} · policies.html (FILM sieve)"
    cleaned_alt = re.sub(r"^Figure\s*\d+[A-Za-z]?\s*[:·.-]*\s*", "", alt.strip(), flags=re.I)
    if cleaned_alt:
        return f"{letter} · {cleaned_alt}"
    return f"Panel {letter}"


# ============================================================================
# 2. INLINE MARKDOWN, MATH, SUB/SUPERSCRIPT, & <wbr> URL RENDERER
# ============================================================================

GREEK_AND_MATH_REPLACEMENTS = [
    (r"\\xrightarrow\{([^}]+)\}", r"→<sup>\1</sup>"),
    (r"\\leftrightarrow", "↔"),
    (r"\\rightarrow", "→"),
    (r"\\mapsto", "↦"),
    (r"\\to", "→"),
    (r"\\times", "×"),
    (r"\\cdot", "·"),
    (r"\\propto", "∝"),
    (r"\\approx", "≈"),
    (r"\\neq", "≠"),
    (r"\\ne", "≠"),
    (r"\\leq", "≤"),
    (r"\\le", "≤"),
    (r"\\geq", "≥"),
    (r"\\ge", "≥"),
    (r"\\pm", "±"),
    (r"\\cap", "∩"),
    (r"\\cup", "∪"),
    (r"\\notin", "∉"),
    (r"\\in", "∈"),
    (r"\\subseteq", "⊆"),
    (r"\\subset", "⊂"),
    (r"\\partial", "∂"),
    (r"\\nabla", "∇"),
    (r"\\infty", "∞"),
    (r"\\sum", "∑"),
    (r"\\prod", "∏"),
    (r"\\Pi", "Π"),
    (r"\\Omega", "Ω"),
    (r"\\Delta", "Δ"),
    (r"\\Sigma", "Σ"),
    (r"\\Gamma", "Γ"),
    (r"\\Lambda", "Λ"),
    (r"\\varepsilon", "<i>ε</i>"),
    (r"\\epsilon", "<i>ε</i>"),
    (r"\\pi", "<i>π</i>"),
    (r"\\tau", "<i>τ</i>"),
    (r"\\alpha", "<i>α</i>"),
    (r"\\beta", "<i>β</i>"),
    (r"\\gamma", "<i>γ</i>"),
    (r"\\delta", "<i>δ</i>"),
    (r"\\sigma", "<i>σ</i>"),
    (r"\\lambda", "<i>λ</i>"),
    (r"\\mu", "<i>μ</i>"),
    (r"\\rho", "<i>ρ</i>"),
]

UNICODE_SUB_MAP = str.maketrans("₀₁₂₃₄₅₆₇₈₉", "0123456789")
UNICODE_SUP_MAP = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹", "0123456789")


def format_url_wbr(url_escaped: str) -> str:
    """Insert <wbr> break opportunities after /, -, _, . and inside 40-char hex SHAs."""
    # Break long hex SHAs cleanly every 12 chars
    def split_hex(m: re.Match) -> str:
        h = m.group(0)
        return "<wbr>".join(h[i : i + 12] for i in range(0, len(h), 12))

    disp = re.sub(r"[0-9a-f]{24,64}", split_hex, url_escaped)
    disp = re.sub(r"([/\-_?&=])", r"\1<wbr>", disp)
    return disp


def render_math_expr(raw_expr: str) -> str:
    expr = html.unescape(raw_expr).strip()
    expr = html.escape(expr, quote=False)

    # {,} thousands comma in LaTeX
    expr = expr.replace("{,}", ",")

    # \text{...} and \mathrm{...}
    expr = re.sub(r"\\(?:text|mathrm|operatorname)\{([^}]*)\}", r'<span class="m-rm">\1</span>', expr)
    expr = re.sub(r"\\mathbf\{([^}]*)\}", r"<strong>\1</strong>", expr)

    # \frac{a}{b}
    expr = re.sub(r"\\frac\{([^}]+)\}\{([^}]+)\}", r"<sup>\1</sup>⁄<sub>\2</sub>", expr)

    # Standard operators & Greek symbols (match whole command boundaries where alphabetical)
    for pat, rep in GREEK_AND_MATH_REPLACEMENTS:
        if pat[-1].isalpha():
            expr = re.sub(pat + r"(?![A-Za-z])", rep, expr)
        else:
            expr = re.sub(pat, rep, expr)

    # Italicize single Latin math variables before _ or ^ (e.g. p_i, U_i, d_3, Z(...))
    expr = re.sub(r"\b([A-Za-z])(?=(?:_|\^|\())", r"<i>\1</i>", expr)

    # Subscripts and superscripts (loop twice so U_i^{1/\tau} handles both)
    for _ in range(2):
        expr = re.sub(r"_\{([^}]+)\}", r"<sub>\1</sub>", expr)
        expr = re.sub(r"_([A-Za-z0-9]+)", r"<sub>\1</sub>", expr)
        expr = re.sub(r"\^\{([^}]+)\}", r"<sup>\1</sup>", expr)
        expr = re.sub(r"\^([A-Za-z0-9+\-]+)", r"<sup>\1</sup>", expr)

    # Strip leftover LaTeX spacing commands \, \; \! and upgrade spaced/unary math minus to −
    expr = re.sub(r"\\[,;!]", " ", expr)
    expr = expr.replace(" - ", " − ")
    long_cls = " math-wrap" if len(raw_expr) > 26 else ""
    return f'<span class="math{long_cls}">{expr}</span>'


def upgrade_unicode_sub_sup(text_escaped: str) -> str:
    text_escaped = re.sub(
        r"([₀₁₂₃₄₅₆₇₈₉]+)",
        lambda m: f"<sub>{m.group(1).translate(UNICODE_SUB_MAP)}</sub>",
        text_escaped,
    )
    text_escaped = re.sub(
        r"([⁰¹²³⁴⁵⁶⁷⁸⁹]+)",
        lambda m: f"<sup>{m.group(1).translate(UNICODE_SUP_MAP)}</sup>",
        text_escaped,
    )
    return text_escaped


def render_inline(text: str) -> str:
    """Safely render inline Markdown, code, math, sub/superscripts, and links."""
    tokens: List[str] = []

    def stash(html_fragment: str) -> str:
        idx = len(tokens)
        tokens.append(html_fragment)
        return f"\x00TOK{idx}\x00"

    s = text

    # 1. Stash inline code spans `...` FIRST (protects `$0`, `<canvas>`, `R -> *`, SHAs, etc.)
    def code_sub(m: re.Match) -> str:
        inner = html.escape(m.group(1), quote=False)
        inner = upgrade_unicode_sub_sup(inner)
        # Allow clean wrap on long code hashes / paths (> 28 chars)
        if len(m.group(1)) > 28:
            inner = format_url_wbr(inner)
        return stash(f"<code>{inner}</code>")

    s = re.sub(r"`([^`]+)`", code_sub, s)

    # 2. Stash explicit HTML <sup>...</sup> and <sub>...</sub> if present in source
    s = re.sub(
        r"<(sup|sub)>([^<]+)</\1>",
        lambda m: stash(f"<{m.group(1)}>{html.escape(m.group(2), quote=False)}</{m.group(1)}>"),
        s,
        flags=re.I,
    )

    # 3. Stash inline math $...$ (single-line, non-empty, no leading/trailing space)
    s = re.sub(r"\$(?!\s)([^$\n]+?)(?<!\s)\$", lambda m: stash(render_math_expr(m.group(1))), s)
    # Single-char math like $q$ or $1$
    s = re.sub(r"\$([A-Za-z0-9πτΩΠ])\$", lambda m: stash(render_math_expr(m.group(1))), s)

    # 4. Stash Markdown links [label](url)
    def md_link_sub(m: re.Match) -> str:
        label_raw = m.group(1)
        url_raw = m.group(2).strip()
        url_esc = html.escape(url_raw, quote=True)
        if re.match(r"^https?://", label_raw.strip()):
            label_html = format_url_wbr(html.escape(label_raw.strip(), quote=False))
        else:
            label_html = render_inline(label_raw)
        return stash(f'<a href="{url_esc}">{label_html}</a>')

    s = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", md_link_sub, s)

    # 5. Stash bare URLs https://... (excluding trailing punctuation .,;:) )
    def bare_url_sub(m: re.Match) -> str:
        url_raw = m.group(1)
        trail = html.escape(m.group(2), quote=False)
        url_esc = html.escape(url_raw, quote=True)
        disp = format_url_wbr(html.escape(url_raw, quote=False))
        return stash(f'<a href="{url_esc}">{disp}</a>') + trail

    s = re.sub(r"(https?://[^\s<>\x00]+?)([.,;:)]?(?=\s|$))", bare_url_sub, s)

    # 6. Escape remaining plain text
    s = html.escape(s, quote=False)

    # 7. Unicode subscripts/superscripts & Markdown ^sup^ / ~sub~
    s = upgrade_unicode_sub_sup(s)
    s = re.sub(r"\^([A-Za-z0-9+\-]+)\^", r"<sup>\1</sup>", s)
    s = re.sub(r"~([A-Za-z0-9+\-]+)~", r"<sub>\1</sub>", s)

    # 8. Bold **...** and italic *...*
    s = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"\*([^*]+)\*", r"<em>\1</em>", s)

    # 9. Restore stashed placeholders (reverse order handles nested labels cleanly)
    for idx in range(len(tokens) - 1, -1, -1):
        s = s.replace(f"\x00TOK{idx}\x00", tokens[idx])

    return s


# ============================================================================
# 3. BLOCK-LEVEL MARKDOWN TO PRINT HTML COMPILER
# ============================================================================

IMG_LINE_RE = re.compile(r"^(?:!\[[^\]]*\]\([^)]+\)\s*)+$")
IMG_ITEM_RE = re.compile(r"!\[([^\]]*)\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)")
FIG_CAP_RE = re.compile(r"^(?:\*\*|\*)?(?:Figure|Fig\.)\s*\d+", re.I)
TAB_CAP_RE = re.compile(r"^(?:\*\*|\*)?Table\s*\d+", re.I)
UL_ITEM_RE = re.compile(r"^[-*+]\s+(.*)$")
OL_ITEM_RE = re.compile(r"^\d+\.\s+(.*)$")


def parse_table_alignments(sep_line: str, ncols: int) -> List[str]:
    cells = [c.strip() for c in sep_line.strip().strip("|").split("|")]
    aligns: List[str] = []
    for c in cells:
        if c.startswith(":") and c.endswith(":"):
            aligns.append("center")
        elif c.endswith(":"):
            aligns.append("right")
        else:
            aligns.append("left")
    while len(aligns) < ncols:
        aligns.append("left")
    return aligns[:ncols]


def split_md_row(row_line: str) -> List[str]:
    return [c.strip() for c in row_line.strip().strip("|").split("|")]


def is_byline_block(lines: List[str]) -> bool:
    if not lines or len(lines) > 6:
        return False
    joined = " ".join(lines)
    if len(joined.split()) > 45:
        return False
    return bool(
        re.search(
            r"Hartsoe|Georgia Institute|DH2027|Digital Art|Short Paper|Long Paper|Poster|Demo|Track|Author:|University",
            joined,
            re.I,
        )
    )


def render_figure_block(images: List[Tuple[str, str]], caption_md: str, md_dir: Path) -> str:
    panels = []
    ratios = []
    for idx, (alt, src) in enumerate(images):
        clean_src = src.split("#")[0].split("?")[0]
        img_abs = (md_dir / clean_src).resolve()
        uri = img_abs.as_uri() if img_abs.exists() else src
        ratios.append(get_image_aspect_ratio(img_abs) if img_abs.exists() else 16.0 / 9.0)
        cell_bg_cls = "fig-cell-light" if is_light_diagram(img_abs) else "fig-cell-dark"
        alt_esc = html.escape(alt or f"Figure panel {idx + 1}", quote=True)
        if len(images) > 1:
            tag = html.escape(derive_panel_label(idx, alt, clean_src), quote=False)
            panels.append(
                f'<div class="fig-cell {cell_bg_cls}">'
                f'<div class="fig-strip">{tag}</div>'
                f'<img src="{uri}" alt="{alt_esc}">'
                f"</div>"
            )
        else:
            panels.append(
                f'<div class="fig-cell {cell_bg_cls}">'
                f'<img src="{uri}" alt="{alt_esc}">'
                f"</div>"
            )

    cap_html = f"<figcaption>{render_inline(caption_md)}</figcaption>" if caption_md else ""

    if len(images) == 1:
        return f'<figure class="fig-block fig-single">\n  {panels[0]}\n  {cap_html}\n</figure>'

    if len(images) == 2:
        # Equal-height proportional grid columns based on exact image aspect ratios
        r0, r1 = ratios[0], ratios[1]
        # Clamp extreme ratios so neither panel shrinks below 28% width
        if r0 / r1 > 2.5:
            r0, r1 = 2.5, 1.0
        elif r1 / r0 > 2.5:
            r0, r1 = 1.0, 2.5
        grid_style = f'style="grid-template-columns: {r0:.4f}fr {r1:.4f}fr;"'
        return (
            f'<figure class="fig-block fig-pair">\n'
            f'  <div class="fig-grid" {grid_style}>\n    '
            + "\n    ".join(panels)
            + f"\n  </div>\n  {cap_html}\n</figure>"
        )

    cols = 3 if len(images) == 3 else 2
    grid_style = f'style="grid-template-columns: repeat({cols}, 1fr);"'
    return (
        f'<figure class="fig-block fig-multi">\n'
        f'  <div class="fig-grid" {grid_style}>\n    '
        + "\n    ".join(panels)
        + f"\n  </div>\n  {cap_html}\n</figure>"
    )


def render_table_block(trows: List[str], caption_top: str, caption_bottom: str) -> str:
    headers = split_md_row(trows[0])
    ncols = len(headers)
    has_sep = len(trows) >= 2 and bool(re.match(r"^\|?[\s:|-]+\|?$", trows[1]))
    aligns = parse_table_alignments(trows[1], ncols) if has_sep else ["left"] * ncols
    data_rows = trows[2:] if has_sep else trows[1:]

    th_cells = "".join(
        f'<th style="text-align:{aligns[idx]}">{render_inline(h)}</th>' for idx, h in enumerate(headers)
    )
    body_html_rows = []
    for r in data_rows:
        cells = split_md_row(r)
        while len(cells) < ncols:
            cells.append("")
        tds = "".join(
            f'<td style="text-align:{aligns[idx]}">{render_inline(cells[idx])}</td>' for idx in range(ncols)
        )
        body_html_rows.append(f"<tr>{tds}</tr>")

    cap_top_html = f'<div class="table-cap">{render_inline(caption_top)}</div>' if caption_top else ""
    cap_bot_html = f'<div class="table-cap table-cap-bot">{render_inline(caption_bottom)}</div>' if caption_bottom else ""
    return (
        f'<div class="table-wrap">\n'
        f"  {cap_top_html}\n"
        f"  <table>\n"
        f"    <thead><tr>{th_cells}</tr></thead>\n"
        f'    <tbody>{"".join(body_html_rows)}</tbody>\n'
        f"  </table>\n"
        f"  {cap_bot_html}\n"
        f"</div>"
    )


def compile_markdown_to_html(md_path: Path) -> str:
    md_dir = md_path.parent.resolve()
    lines = md_path.read_text(encoding="utf-8").splitlines()
    n = len(lines)
    i = 0

    # Optional YAML frontmatter
    if i < n and lines[i].strip() == "---":
        for j in range(1, min(n, 30)):
            if lines[j].strip() == "---":
                i = j + 1
                break

    out: List[str] = []
    doc_title = md_path.stem
    seen_h1 = False
    byline_checked = False
    section_mode = "body"  # "body" | "ai" | "refs"

    while i < n:
        raw = lines[i]
        s = raw.strip()
        if not s:
            i += 1
            continue

        # Fenced code block ```
        if s.startswith("```"):
            i += 1
            code_lines = []
            while i < n and not lines[i].strip().startswith("```"):
                code_lines.append(html.escape(lines[i], quote=False))
                i += 1
            if i < n:
                i += 1
            out.append("<pre><code>" + "\n".join(code_lines) + "</code></pre>")
            continue

        # Horizontal rule
        if re.match(r"^(?:---|\*\*\*|___)$", s):
            out.append("<hr>")
            i += 1
            continue

        # H1 Title
        if s.startswith("# ") and not seen_h1:
            seen_h1 = True
            title_txt = s[2:].strip()
            doc_title = re.sub(r"[*_`]", "", title_txt)
            out.append(f"<h1>{render_inline(title_txt)}</h1>")
            i += 1
            continue

        # Byline block right after H1
        if seen_h1 and not byline_checked and not s.startswith("#"):
            byline_checked = True
            cand = []
            j = i
            while j < n and lines[j].strip() and not lines[j].strip().startswith("#"):
                if lines[j].strip() == "---":
                    break
                cand.append(lines[j].strip())
                j += 1
            if is_byline_block(cand):
                out.append('<div class="byline">' + "<br>".join(render_inline(c) for c in cand) + "</div>")
                i = j
                if i < n and lines[i].strip() == "---":
                    i += 1
                continue

        byline_checked = True

        # Headings H2 / H3 / H4
        if s.startswith("## "):
            heading = s[3:].strip()
            if re.search(r"\b(?:ai|artificial intelligence)\b.*\b(?:disclosure|use|statement)\b|\bgenerative ai\b", heading, re.I):
                section_mode = "ai"
                cls = ' class="sec-ai"'
            elif re.match(r"^(?:references|works cited|bibliography)\b", heading, re.I):
                section_mode = "refs"
                cls = ' class="sec-refs"'
            else:
                section_mode = "body"
                cls = ""
            out.append(f"<h2{cls}>{render_inline(heading)}</h2>")
            i += 1
            continue

        if s.startswith("### "):
            out.append(f"<h3>{render_inline(s[4:].strip())}</h3>")
            i += 1
            continue

        if s.startswith("#### "):
            out.append(f"<h4>{render_inline(s[5:].strip())}</h4>")
            i += 1
            continue

        # Table preceded by **Table N.** caption
        if TAB_CAP_RE.match(s):
            k = i + 1
            while k < n and not lines[k].strip():
                k += 1
            if k < n and lines[k].strip().startswith("|"):
                tcap = s
                i = k
                trows = []
                while i < n and lines[i].strip().startswith("|"):
                    trows.append(lines[i].strip())
                    i += 1
                out.append(render_table_block(trows, tcap, ""))
                continue

        # Standalone Markdown Table | ... | (with optional **Table N.** caption below)
        if s.startswith("|"):
            trows = []
            while i < n and lines[i].strip().startswith("|"):
                trows.append(lines[i].strip())
                i += 1
            k = i
            while k < n and not lines[k].strip():
                k += 1
            cap_bot = ""
            if k < n and TAB_CAP_RE.match(lines[k].strip()):
                cap_bot = lines[k].strip()
                i = k + 1
            out.append(render_table_block(trows, "", cap_bot))
            continue

        # Figure block: one or more consecutive ![alt](src) lines (allowing blank lines between subpanels 1A/1B)
        if IMG_LINE_RE.match(s):
            images: List[Tuple[str, str]] = []
            while i < n:
                cur = lines[i].strip()
                if IMG_LINE_RE.match(cur):
                    for m in IMG_ITEM_RE.finditer(cur):
                        images.append((m.group(1), m.group(2)))
                    i += 1
                    # Peek across a single blank line ONLY if next line is another subpanel image (e.g. ![Figure 1B]) without an intervening caption
                    k = i
                    while k < n and not lines[k].strip():
                        k += 1
                    if k < n and IMG_LINE_RE.match(lines[k].strip()) and re.search(r"\d+[B-Hb-h]\b", lines[k]):
                        i = k
                        continue
                    break
                else:
                    break

            k = i
            while k < n and not lines[k].strip():
                k += 1
            caption_md = ""
            if k < n and FIG_CAP_RE.match(lines[k].strip()):
                caption_md = lines[k].strip()
                i = k + 1
            out.append(render_figure_block(images, caption_md, md_dir))
            continue

        # Blockquote > ...
        if s.startswith(">"):
            bq_lines = []
            while i < n and lines[i].strip().startswith(">"):
                bq_lines.append(re.sub(r"^>\s?", "", lines[i].strip()))
                i += 1
            out.append("<blockquote><p>" + render_inline(" ".join(bq_lines)) + "</p></blockquote>")
            continue

        # Unordered list - / * / +
        if UL_ITEM_RE.match(s) and section_mode != "refs":
            items = []
            while i < n:
                m_ul = UL_ITEM_RE.match(lines[i].strip())
                if not m_ul:
                    break
                item_parts = [m_ul.group(1).strip()]
                i += 1
                while i < n and lines[i].startswith("  ") and lines[i].strip() and not UL_ITEM_RE.match(lines[i].strip()):
                    item_parts.append(lines[i].strip())
                    i += 1
                items.append("<li>" + render_inline(" ".join(item_parts)) + "</li>")
            out.append("<ul>\n  " + "\n  ".join(items) + "\n</ul>")
            continue

        # Ordered list 1. / 2. / 3.
        if OL_ITEM_RE.match(s) and section_mode != "refs":
            items = []
            while i < n:
                m_ol = OL_ITEM_RE.match(lines[i].strip())
                if not m_ol:
                    break
                item_parts = [m_ol.group(1).strip()]
                i += 1
                while i < n and lines[i].startswith("  ") and lines[i].strip() and not OL_ITEM_RE.match(lines[i].strip()):
                    item_parts.append(lines[i].strip())
                    i += 1
                items.append("<li>" + render_inline(" ".join(item_parts)) + "</li>")
            out.append("<ol>\n  " + "\n  ".join(items) + "\n</ol>")
            continue

        # Standard paragraph (join wrapped soft-lines if any, except inside References where each blank-line block is one entry)
        para_parts = [s]
        i += 1
        while i < n:
            nxt = lines[i].strip()
            if (
                not nxt
                or nxt.startswith("#")
                or nxt.startswith("|")
                or nxt.startswith(">")
                or nxt.startswith("```")
                or re.match(r"^(?:---|\*\*\*|___)$", nxt)
                or IMG_LINE_RE.match(nxt)
                or (section_mode != "refs" and (UL_ITEM_RE.match(nxt) or OL_ITEM_RE.match(nxt)))
            ):
                break
            para_parts.append(nxt)
            i += 1

        para_text = " ".join(para_parts)
        if section_mode == "refs":
            p_cls = ' class="ref-item"'
        elif section_mode == "ai":
            p_cls = ' class="ai-note"'
        else:
            p_cls = ""
        out.append(f"<p{p_cls}>{render_inline(para_text)}</p>")

    base_uri = md_dir.as_uri() + "/"
    title_esc = html.escape(doc_title, quote=False)

    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<base href="{base_uri}">
<title>{title_esc}</title>
<style>
  @page {{
    size: letter;
    margin: 0.66in 0.72in 0.68in 0.72in;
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
    font-size: 14.8pt;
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
    padding-bottom: 6.5pt;
    margin-bottom: 8.5pt;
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
  h3 {{
    font-family: -apple-system, "Helvetica Neue", Arial, sans-serif;
    font-size: 9.25pt;
    font-weight: 700;
    color: #26231f;
    margin: 7.5pt 0 2.5pt 0;
    break-after: avoid;
    page-break-after: avoid;
  }}
  h4 {{
    font-family: -apple-system, "Helvetica Neue", Arial, sans-serif;
    font-size: 8.8pt;
    font-weight: 600;
    font-style: italic;
    color: #2f2b26;
    margin: 6pt 0 2pt 0;
    break-after: avoid;
  }}
  p {{
    margin: 0 0 5.8pt 0;
    text-align: justify;
    hyphens: auto;
  }}
  ul, ol {{
    margin: 2pt 0 6.5pt 0;
    padding-left: 16pt;
  }}
  li {{
    margin: 0 0 4pt 0;
    text-align: justify;
    hyphens: auto;
  }}
  blockquote {{
    margin: 5pt 0 6pt 0;
    padding: 3pt 9pt;
    border-left: 2pt solid #b8af9f;
    background: #faf8f3;
    color: #2b2823;
    font-size: 9.2pt;
  }}
  blockquote p {{
    margin: 0;
  }}
  hr {{
    border: none;
    border-top: 0.6pt solid #d2cbbd;
    margin: 8pt 0;
  }}
  code {{
    font-family: "SF Mono", "Menlo", "IBM Plex Mono", monospace;
    font-size: 8.3pt;
    background: #f3f0e8;
    padding: 0.4pt 2.3pt;
    border-radius: 2pt;
    color: #24201b;
    overflow-wrap: break-word;
  }}
  pre {{
    margin: 5pt 0 7pt 0;
    padding: 5.5pt 7pt;
    background: #f5f2ea;
    border: 0.5pt solid #d8d1c3;
    border-radius: 2.5pt;
    overflow-x: hidden;
    white-space: pre-wrap;
    word-break: break-word;
    font-size: 8pt;
    line-height: 1.32;
  }}
  pre code {{
    background: none;
    padding: 0;
  }}
  .math {{
    font-family: "Times New Roman", "Georgia", serif;
    white-space: nowrap;
  }}
  .math.math-wrap {{
    white-space: normal;
  }}
  .m-rm {{
    font-style: normal;
  }}
  sup, sub {{
    font-size: 72%;
    line-height: 0;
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
    font-size: 8.6pt;
    line-height: 1.32;
    margin-bottom: 3.5pt;
    color: #26231e;
    text-align: left;
  }}
  .table-cap-bot {{
    margin-top: 3.5pt;
    margin-bottom: 0;
  }}
  table {{
    width: 100%;
    border-collapse: collapse;
    font-family: -apple-system, "Helvetica Neue", Arial, sans-serif;
    font-size: 8.0pt;
    line-height: 1.26;
  }}
  th {{
    font-weight: 700;
    padding: 3.2pt 4.5pt;
    border-top: 1pt solid #222;
    border-bottom: 0.75pt solid #555;
    background: #f6f3ec;
    vertical-align: bottom;
  }}
  td {{
    padding: 2.8pt 4.5pt;
    border-bottom: 0.4pt solid #dad4c7;
    vertical-align: top;
  }}
  tbody tr:last-child td {{
    border-bottom: 1pt solid #222;
  }}
  figure.fig-block {{
    margin: 7pt 0 8pt 0;
    break-inside: avoid;
    page-break-inside: avoid;
  }}
  .fig-grid {{
    display: grid;
    gap: 6.5pt;
    align-items: start;
  }}
  .fig-cell {{
    border: 0.6pt solid #3b372f;
    line-height: 0;
    overflow: hidden;
  }}
  .fig-cell-dark {{
    background: #14120e;
  }}
  .fig-cell-light {{
    background: #faf7ef;
  }}
  .fig-strip {{
    font-family: "SF Mono", "Menlo", "IBM Plex Mono", monospace;
    font-size: 6.8pt;
    line-height: 1.25;
    padding: 2pt 5pt;
    background: #1c1915;
    color: #efe9da;
    border-bottom: 0.4pt solid rgba(239, 233, 218, 0.25);
    letter-spacing: 0.01em;
  }}
  .fig-cell img {{
    width: 100%;
    height: auto;
    max-height: 3.45in;
    object-fit: contain;
    display: block;
    margin: 0 auto;
  }}
  figure.fig-single .fig-cell img {{
    max-height: 3.65in;
  }}
  figcaption {{
    margin-top: 4.2pt;
    font-size: 8.4pt;
    line-height: 1.31;
    color: #26231e;
    text-align: justify;
  }}
  .ai-note {{
    font-size: 8.6pt;
    line-height: 1.34;
    color: #35312b;
  }}
  .ref-item {{
    font-size: 8.3pt;
    line-height: 1.26;
    margin: 0 0 2.3pt 0;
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


# ============================================================================
# 4. HEADLESS CHROME RUNNER & CLI ENTRYPOINT
# ============================================================================


def render_pair(md_path: Path, pdf_path: Path, chrome_bin: str, html_out: Optional[Path] = None) -> dict:
    if not md_path.is_file():
        raise FileNotFoundError(f"Input Markdown file does not exist: {md_path}")

    pdf_path.parent.mkdir(parents=True, exist_ok=True)
    html_doc = compile_markdown_to_html(md_path)

    if html_out is not None:
        html_out.parent.mkdir(parents=True, exist_ok=True)
        html_out.write_text(html_doc, encoding="utf-8")
        html_uri = html_out.resolve().as_uri()
        subprocess.run(
            [
                chrome_bin,
                "--headless",
                "--disable-gpu",
                "--no-pdf-header-footer",
                f"--print-to-pdf={pdf_path.resolve()}",
                html_uri,
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.PIPE,
        )
    else:
        with tempfile.TemporaryDirectory(prefix="pae04_pdf_") as tmpd:
            tmp_html = Path(tmpd) / (md_path.stem + ".print.html")
            tmp_html.write_text(html_doc, encoding="utf-8")
            subprocess.run(
                [
                    chrome_bin,
                    "--headless",
                    "--disable-gpu",
                    "--no-pdf-header-footer",
                    f"--print-to-pdf={pdf_path.resolve()}",
                    tmp_html.resolve().as_uri(),
                ],
                check=True,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.PIPE,
            )

    if not pdf_path.is_file() or pdf_path.stat().st_size == 0:
        raise RuntimeError(f"Headless Chrome failed to write non-empty PDF: {pdf_path}")

    return {"input": str(md_path), "output": str(pdf_path), "bytes": pdf_path.stat().st_size}


def main(argv: Optional[List[str]] = None) -> int:
    parser = argparse.ArgumentParser(
        description="Render one or more (input.md, output.pdf) pairs via Headless Chrome print CSS."
    )
    parser.add_argument(
        "pairs",
        nargs="+",
        help="Alternating <input.md> <output.pdf> arguments (1 or more pairs).",
    )
    parser.add_argument(
        "--html",
        dest="html_out",
        default=None,
        help="Optional path to save intermediate HTML (single-pair mode only).",
    )
    parsed = parser.parse_args(argv)

    if len(parsed.pairs) % 2 != 0:
        parser.error("Arguments must be (input.md, output.pdf) pairs (got an odd number of positional args).")
    if parsed.html_out and len(parsed.pairs) != 2:
        parser.error("--html can only be used when rendering a single (input.md, output.pdf) pair.")

    chrome_bin = find_chrome()
    html_out_path = Path(parsed.html_out) if parsed.html_out else None

    for idx in range(0, len(parsed.pairs), 2):
        md_in = Path(parsed.pairs[idx])
        pdf_out = Path(parsed.pairs[idx + 1])
        info = render_pair(md_in, pdf_out, chrome_bin, html_out=html_out_path)
        print(f"[OK] {info['input']} -> {info['output']} ({info['bytes']:,} bytes)")

    return 0


if __name__ == "__main__":
    sys.exit(main())
