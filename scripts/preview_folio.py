"""Refresh the offline HTML lists used when opening index.html from disk.

Run with Python 3, markdown-it-py and PyYAML. GitHub Pages renders these
same sources with Jekyll and does not serve the ignored local/ directory.
"""
from pathlib import Path
import re

import yaml
from markdown_it import MarkdownIt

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
