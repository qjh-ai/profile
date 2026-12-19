---
layout: null
sitemap: false
---
{% comment %}Jekyll resolves the final URL. Pairs use their source folder, never a translated title.{% endcomment %}
window.wechatPosts = {{ site.data.wechat | jsonify }};
window.portfolioPosts = [
{% for entry in site.pages %}
  {% assign parts = entry.path | split: '/' %}
  {% if parts[0] == 'blog' and parts.size == 3 %}
    {% if parts[2] == 'zh.md' or parts[2] == 'en.md' %}
      {
        source: {{ entry.path | jsonify }},
        url: {{ entry.url | relative_url | jsonify }},
        title: {{ entry.title | jsonify }},
        date: {{ entry.date | date: "%Y-%m-%d" | jsonify }},
        category: {{ entry.category | jsonify }},
        tags: {{ entry.tags | jsonify }},
        summary: {{ entry.summary | jsonify }}
      },
    {% endif %}
  {% endif %}
{% endfor %}
];
