"""Create a Chinese Markdown article without overwriting existing work."""
import argparse
from datetime import date
from pathlib import Path
import re

parser = argparse.ArgumentParser(description="新建中文博客")
parser.add_argument("slug", help="Short URL name, e.g. causal-inference")
parser.add_argument("--date", type=date.fromisoformat, default=date.today(), help="YYYY-MM-DD")
args = parser.parse_args()
if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", args.slug):
    parser.error("Use lowercase English letters, digits and single hyphens.")
folder = Path(__file__).resolve().parents[1] / "blog" / f"{args.date}-{args.slug}"
if folder.exists():
    parser.error(f"Already exists: {folder}")
(folder / "images").mkdir(parents=True)
post = folder / "zh.md"
post.write_text(f"""---
title: "中文标题"
date: "{args.date}"
category: "研究随笔"
tags: ["研究"]
summary: "用一句话概括文章。"
---

## 研究问题

在这里撰写正文。
""", encoding="utf-8")
print(post)
print(f"翻译并发布：python3 scripts/publish_post.py {folder.name} --publish")
