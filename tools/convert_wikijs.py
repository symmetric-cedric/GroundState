#!/usr/bin/env python3
"""Convert a page saved from the old Wiki.js site into a Ground State note.

Usage:
    python3 tools/convert_wikijs.py SAVED_PAGE.html NOTE_ID [--level N] [--order N]

It writes src/content/notes/NOTE_ID.md with the equations turned back into
LaTeX ($...$ and $$...$$), and lists the images you need to copy into
public/images/notes/NOTE_ID/.  Needs: pip install beautifulsoup4
"""
import argparse
import os
import re
import sys

from bs4 import BeautifulSoup, NavigableString, Tag


NAMED = {"red": "#FF0000", "green": "#008000", "blue": "#0000FF", "purple": "#800080", "orange": "#FFA500",
         "magenta": "#FF00FF", "brown": "#A52A2A", "gray": "#808080", "grey": "#808080", "teal": "#008080",
         "navy": "#000080", "maroon": "#800000", "olive": "#808000", "violet": "#EE82EE", "pink": "#FFC0CB"}
BG = (0x0E, 0x14, 0x24)  # the site's equation background


def _lum(rgb):
    def ch(c):
        c = c / 255
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (ch(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def _readable(colour: str) -> str:
    """Old notes were coloured for a white page. Lighten any colour too dark to read on the dark site."""
    c = colour.strip()
    if c.lower() in ("black", "#000", "#000000"):
        return "currentcolor"
    hexv = NAMED.get(c.lower(), c)
    if not re.fullmatch(r"#?[0-9a-fA-F]{6}", hexv):
        return c
    hexv = hexv.lstrip("#")
    rgb = [int(hexv[i:i + 2], 16) for i in (0, 2, 4)]
    lb = _lum(BG)
    for _ in range(20):
        if (_lum(rgb) + 0.05) / (lb + 0.05) >= 4.5:
            break
        rgb = [round(v + (255 - v) * 0.15) for v in rgb]
    return "#" + "".join(f"{v:02X}" for v in rgb)


def fix_tex(tex: str) -> str:
    tex = tex.replace("\u200e", "")
    tex = re.sub(r"\\color\{([^}]*)\}", lambda m: "\\color{" + _readable(m.group(1)) + "}", tex)
    tex = tex.replace("•", "\\bullet ")
    return tex.strip()


def tex_of(katex: Tag) -> str:
    """KaTeX keeps the original LaTeX as the last text inside its <math> element."""
    math = katex.find("math")
    if math is None:
        return katex.get_text()
    texts = [c for c in math.children if isinstance(c, NavigableString) and c.strip()]
    if texts:
        return fix_tex(str(texts[-1]))
    ann = math.find("annotation")
    return fix_tex(ann.get_text() if ann else math.get_text())


def inline(node, images, note_id) -> str:
    out = []
    for c in node.children:
        if isinstance(c, NavigableString):
            out.append(re.sub(r"\s+", " ", str(c)))
            continue
        if not isinstance(c, Tag):
            continue
        cls = c.get("class") or []
        if "katex-display" in cls:
            out.append(f"\n\n$$\n{tex_of(c)}\n$$\n\n")
        elif "katex" in cls:
            out.append(f"${tex_of(c)}$")
        elif c.name in ("strong", "b", "mark"):  # <mark> highlights become bold
            out.append(f"**{inline(c, images, note_id).strip()}**")
        elif c.name in ("em", "i"):
            out.append(f"*{inline(c, images, note_id).strip()}*")
        elif c.name == "code":
            out.append(f"`{c.get_text()}`")
        elif c.name == "br":
            out.append("\n")
        elif c.name == "img":
            name = os.path.basename(c.get("src", ""))
            images.append(name)
            alt = c.get("alt", "") or name
            width = c.get("width", "")
            size = f"|{width}" if width.isdigit() else ""
            out.append(f"\n\n![{alt}{size}](/images/notes/{note_id}/{name})\n\n")
        elif c.name == "a":
            if "toc-anchor" in cls:
                continue
            out.append(f"[{inline(c, images, note_id).strip()}]({c.get('href', '')})")
        else:
            out.append(inline(c, images, note_id))
    return "".join(out)


def clean(text: str) -> str:
    text = re.sub(r"[ \t]+\n", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def block(node, images, note_id, depth=0) -> list[str]:
    parts = []
    for c in node.children:
        if isinstance(c, NavigableString):
            if c.strip():
                parts.append(clean(str(c)))
            continue
        if not isinstance(c, Tag):
            continue
        if c.name in ("h1", "h2", "h3", "h4"):
            level = {"h1": 2, "h2": 3, "h3": 4, "h4": 5}[c.name]  # the page title is the only h1
            parts.append("#" * level + " " + clean(inline(c, images, note_id)).replace("¶", "").strip())
        elif c.name == "p":
            parts.append(clean(inline(c, images, note_id)))
        elif c.name in ("ul", "ol"):
            parts.append(lst(c, images, note_id, 0))
        elif c.name in ("blockquote", "div", "section"):
            # Wiki.js wrapped every paragraph in a blockquote for styling: unwrap it.
            parts.extend(block(c, images, note_id, depth))
        elif "katex-display" in (c.get("class") or []):
            parts.append(f"$$\n{tex_of(c)}\n$$")
        else:
            parts.append(clean(inline(c, images, note_id)))
    return [p for p in parts if p]


def lst(node, images, note_id, indent) -> str:
    lines = []
    start = int(node.get("start", 1)) if node.name == "ol" else 1
    for i, li in enumerate(node.find_all("li", recursive=False)):
        marker = f"{start + i}." if node.name == "ol" else "-"
        head, subs = [], []
        for c in li.children:
            if isinstance(c, Tag) and c.name in ("ul", "ol"):
                subs.append(lst(c, images, note_id, indent + 1))
            else:
                wrapper = BeautifulSoup("<span></span>", "html.parser").span
                wrapper.append(c.__copy__() if isinstance(c, Tag) else NavigableString(str(c)))
                head.append(inline(wrapper, images, note_id))
        text = clean("".join(head))
        pad = "  " * indent
        # display maths inside a list item has to be indented to stay in the item
        text = text.replace("\n", "\n" + pad + "  ")
        lines.append(f"{pad}{marker} {text}")
        lines.extend(subs)
    return "\n".join(lines)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("html")
    ap.add_argument("note_id")
    ap.add_argument("--level", type=int, default=2)
    ap.add_argument("--order", type=int, default=1)
    ap.add_argument("--out-dir", default="src/content/notes")
    a = ap.parse_args()

    s = open(a.html, encoding="utf-8").read()
    i = s.find('<template slot="contents">')
    if i >= 0:
        # a page saved straight from the Wiki.js site
        j = s.find("</template>", i)
        soup = BeautifulSoup(s[i + len('<template slot="contents">'): j], "html.parser")
        meta = BeautifulSoup(s[s.find("<page "): s.find(">", s.find("<page ")) + 1], "html.parser").find("page")
        title = meta.get("title", a.note_id) if meta else a.note_id
    else:
        # a cleaned-up export: <main><h1>Page title | Site</h1><div>…content…</div></main>
        page = BeautifulSoup(s, "html.parser")
        main = page.find("main")
        if main is None:
            sys.exit("This doesn't look like a saved Wiki.js page (no page contents found).")
        head = main.find("h1", recursive=False)
        if head is not None:
            head.extract()
        soup = main
        t = page.find("title")
        title = t.get_text() if t else a.note_id
    title = re.sub(r"^\d+\.\s*", "", title.split(" | ")[0]).strip()

    images: list[str] = []
    body = "\n\n".join(block(soup, images, a.note_id))
    # Pages with no top-level (h1) heading: move every heading up one level, so the page's main
    # sections become ## sections in the note (the sidebar lists ## and opens up ### under them).
    if not soup.find("h1"):
        body = re.sub(r"^#(#+) ", r"\1 ", body, flags=re.M)
    front = [
        "---",
        f"title: {title}",
        f"level: {a.level}",
        f"order: {a.order}",
        "prerequisites: []",
        "---",
    ]
    os.makedirs(a.out_dir, exist_ok=True)
    out = os.path.join(a.out_dir, f"{a.note_id}.md")
    with open(out, "w", encoding="utf-8") as f:
        f.write("\n".join(front) + "\n\n" + body + "\n")
    print(f"Wrote {out}")
    if images:
        print(f"Copy these images into public/images/notes/{a.note_id}/:")
        for im in images:
            print("  ", im)


if __name__ == "__main__":
    main()
