"""Create a pair of Markdown articles without overwriting existing work."""
import argparse
from datetime import date
from pathlib import Path
import re

parser = argparse.ArgumentParser(description="Create bilingual blog files")
parser.add_argument("slug", help="Short URL name, e.g. causal-inference")
parser.add_argument("--date", type=date.fromisoformat, default=date.today(), help="YYYY-MM-DD")
args = parser.parse_args()
if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", args.slug):
    parser.error("Use lowercase English letters, digits and single hyphens.")
folder = Path(__file__).resolve().parents[1] / "blog" / f"{args.date}-{args.slug}"
if folder.exists():
    parser.error(f"Already exists: {folder}")
(folder / "images").mkdir(parents=True)
for lang, title, topic, tags, summary, section, body in [
    ("zh", "中文标题", "研究随笔", "研究", "用一句话概括文章。", "研究问题", "在这里撰写正文。"),
    ("en", "English title", "Research notes", "Research", "Summarize the article in one sentence.", "Research question", "Write your article here."),
]:
    post = folder / f"{lang}.md"
    post.write_text(f'''---
title: "{title}"
date: "{args.date}"
category: "{topic}"
tags: ["{tags}"]
summary: "{summary}"
---

## {section}

{body}
''', encoding="utf-8")
    print(post)
