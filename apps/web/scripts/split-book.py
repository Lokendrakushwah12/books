#!/usr/bin/env python3
"""Split content/<book>/<chapter>.mdx into one file per `## ` section and write books/<book>/sections.json.

usage: python3 scripts/split-book.py <book-slug> [single-page-chapter ...]

Text before the first `## ` joins the first section. A leading "1. " on a heading is dropped.
Chapters named after the slug (cheat sheet, glossary) stay one page. Re-running only touches
chapters still sitting as flat .mdx files, so it is safe to run after adding a chapter.
"""
import json, os, re, sys

book, single = sys.argv[1], set(sys.argv[2:])
root = os.path.join(os.path.dirname(__file__), "..")
content, manifest_path = f"{root}/content/{book}", f"{root}/books/{book}/sections.json"
manifest = json.load(open(manifest_path)) if os.path.exists(manifest_path) else {}

def slug(t):
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")[:48].strip("-")

for name in sorted(os.listdir(content)):
    if not name.endswith(".mdx"):
        continue
    ch, src = name[:-4], open(f"{content}/{name}").read().strip() + "\n"
    os.makedirs(f"{content}/{ch}", exist_ok=True)
    if ch in single or "\n## " not in "\n" + src:
        open(f"{content}/{ch}/01-{ch}.mdx", "w").write(src)
        manifest[ch] = [{"slug": ch, "file": f"01-{ch}"}]
    else:
        parts = re.split(r"^## (.+)$", src, flags=re.M)
        secs = [[re.sub(r"^\d+\.\s*", "", parts[i].strip()), parts[i + 1].strip()] for i in range(1, len(parts), 2)]
        if parts[0].strip():
            secs[0][1] = parts[0].strip() + "\n\n" + secs[0][1]
        manifest[ch] = []
        for i, (title, body) in enumerate(secs, 1):
            f = f"{i:02d}-{slug(title)}"
            open(f"{content}/{ch}/{f}.mdx", "w").write(body + "\n")
            manifest[ch].append({"slug": slug(title), "title": title, "file": f})
    os.remove(f"{content}/{name}")
    print(f"{ch}: {len(manifest[ch])} sections")

os.makedirs(os.path.dirname(manifest_path), exist_ok=True)
json.dump(manifest, open(manifest_path, "w"), indent=1)
