"""Refresh the offline HTML lists used when opening index.html from disk.

Run with Python 3, markdown-it-py, PyYAML and Pygments. GitHub Pages renders these
same sources with Jekyll and does not serve the ignored local/ directory.
"""
import json
import re
from datetime import date
from html import escape
from pathlib import Path

import yaml
from markdown_it import MarkdownIt
from pygments import highlight
from pygments.formatters import HtmlFormatter
from pygments.lexers import get_lexer_by_name
from pygments.util import ClassNotFound

root = Path(__file__).resolve().parents[1]
target = root / 'local/jq-preview'
target.mkdir(exist_ok=True, parents=True)
layout = (root / '_layouts/folio.html').read_text(encoding='utf-8')
markdown = MarkdownIt('commonmark', {'html': True})

for path in ('cv', 'publications', 'teaching', 'blog', 'projects'):
    source = (root / '_pages' / f'{path}.md').read_text(encoding='utf-8')
    _, front, body = source.split('---', 2)
    tab = 'research' if path == 'publications' else path
    html = layout.replace('{{ page.title | escape }}', yaml.safe_load(front)['title'])
    html = re.sub(r'{{ page.url .*?}}', tab, html)
    html = html.replace("{{ '/' | relative_url }}", '../../index.html')
    html = re.sub(r"{{ '/(assets/[^']+)' [|] relative_url }}", r'../../\1', html)
    html = html.replace('{{ content }}', markdown.render(body))
    if '{{' in html or '{%' in html:
        raise ValueError(f'Unresolved template tag in {path}')
    (target / f'{path}.html').write_text(html, encoding='utf-8')

# Mirror the Pages catalog and the note layout for file:// previews.
def highlight_code(source, language, _attrs):
    try:
        lexer = get_lexer_by_name(language)
    except ClassNotFound:
        return ""
    return highlight(source, lexer, HtmlFormatter(nowrap=True))


note_markdown = MarkdownIt("commonmark", {"html": True, "highlight": highlight_code}).enable(
    ["table", "strikethrough"]
)
template = (root / "_layouts/note.html").read_text(encoding="utf-8")
catalog = []
for file in sorted((root / "blog").glob("*/*.md")):
    if file.name not in ("zh.md", "en.md"):
        continue
    _, front, body = file.read_text(encoding="utf-8").split("---", 2)
    meta = yaml.safe_load(front)
    if meta.get("published") is False:
        continue
    for key in ("title", "date", "category"):
        if not meta.get(key):
            raise ValueError(f"{file}: missing {key}")
    tags = meta.get("tags", [])
    if not isinstance(tags, list) or not all(isinstance(t, str) for t in tags):
        raise ValueError(f"{file}: tags should be a list of strings")
    source = file.relative_to(root).as_posix()
    output = target / Path(source).with_suffix(".html")
    output.parent.mkdir(parents=True, exist_ok=True)
    entry = {
        "source": source, "url": output.relative_to(root).as_posix(),
        "title": meta["title"], "category": meta["category"],
        "summary": meta.get("summary", ""), "tags": tags,
        "date": date.fromisoformat(str(meta["date"])).isoformat(),
    }
    catalog.append(entry)
    html = template
    rendered = note_markdown.render(body)
    html = re.sub(r"{% if content contains '<img' %}(.*?){% endif %}",
                  lambda m: m[1] if "<img" in rendered else "", html)
    for key in ("title", "category", "summary", "path"):
        value = source if key == "path" else entry[key]
        html = html.replace("{{ page." + key + " | escape }}", escape(value))
    html = html.replace("{{ page.name | split: '.' | first }}", file.stem)
    html = html.replace('{{ page.date | date: "%Y-%m-%d" }}', entry["date"])
    html = html.replace("{{ page.url | absolute_url }}", output.name)
    html = html.replace("{{ '/' | relative_url }}", "../../../../index.html")
    html = html.replace("{{ '/blog/' | relative_url }}", "../../blog.html")
    html = re.sub(r"{{ '/(assets/[^']+)' [|] relative_url }}", r'../../../../\1', html)
    html = re.sub(r'{% assign .*?%}', '', html)
    html = re.sub(r'{{ content [|] replace: .*?}}', 'NOTE_BODY', html)
    if '{{' in html or '{%' in html:
        raise ValueError('Unresolved note template tag')
    content = rendered.replace('src="images/', f'src="../../../../blog/{file.parent.name}/images/')
    output.write_text(html.replace('NOTE_BODY', content), encoding="utf-8")

wechat = yaml.safe_load((root / '_data/wechat.yml').read_text(encoding='utf-8'))
(target / 'posts.js').write_text(
    'window.wechatPosts = ' + json.dumps(wechat, ensure_ascii=False, indent=2) + ';\n'
    + 'window.portfolioPosts = ' + json.dumps(catalog, ensure_ascii=False, indent=2) + ';\n',
    encoding='utf-8',
)
print(f"Preview ready: {len(catalog)} article editions. Open {root / 'index.html'}")
