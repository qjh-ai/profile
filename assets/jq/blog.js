// site.js owns the shared header, language and site root. The catalog contains
// metadata for Markdown editions and links to Chinese articles on WeChat.
(() => {
  const languageCode = () => document.documentElement.lang.startsWith("zh") ? "zh" : "en";
  const here = document.body.dataset.note;
  const home = !document.body.dataset.page;
  const host = document.querySelector(home ? ".latest-notes" : ".prose");
  const make = (parent, tag, text = "", className = "") => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    el.textContent = text;
    parent.append(el);
    return el;
  };

  function prepareArticle() {
    const headings = [...host.querySelectorAll("h2,h3")];
    if (headings.length) {
      const toc = document.querySelector(".note-toc");
      const list = make(toc, "ol");
      toc.hidden = false;
      toc.prepend(Object.assign(document.createElement("strong"), {
        textContent: languageCode() === "zh" ? "文章目录" : "Contents"
      }));
      headings.forEach((heading, i) => {
        heading.id ||= "section-" + (i + 1);
        const item = make(list, "li", "", heading.tagName === "H3" ? "subheading" : "");
        make(item, "a", heading.textContent).href = "#" + encodeURIComponent(heading.id);
      });
    }
    // Kramdown emits math/tex scripts. Markdown preview also accepts plain TeX.
    for (const formula of host.querySelectorAll('script[type^="math/tex"]')) {
      const block = formula.type.includes("display");
      const el = document.createElement(block ? "div" : "span");
      el.textContent = (block ? "\\[" : "\\(") + formula.textContent + (block ? "\\]" : "\\)");
      formula.replaceWith(el);
    }
    if (/\$[^$]+\$|\\[[(]/.test(host.textContent)) {
      window.MathJax = {
        tex: {inlineMath: [["$", "$"], ["\\(", "\\)"]], displayMath: [["$$", "$$"], ["\\[", "\\]"]]},
        startup: {typeset: false, pageReady: () => window.MathJax.typesetPromise([host])}
      };
      const math = document.createElement("script");
      math.src = "https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-chtml.js";
      document.head.append(math);
    }
  }

  function articleMeta(posts) {
    const entry = posts.find(post => post.source === here);
    const counterpart = posts.find(post => post.folder === entry?.folder && post.source !== here);
    if (!entry) return;
    const tags = document.querySelector(".note-tags");
    for (const tag of entry.tags) make(tags, "span", "#" + tag);
    if (counterpart) {
      language.dataset.other = counterpart.url;
      language.disabled = false;
      const alternate = document.createElement("link");
      alternate.rel = "alternate";
      alternate.hreflang = counterpart.lang;
      alternate.href = counterpart.url;
      document.head.append(alternate);
    } else {
      language.hidden = true;
    }
  }

  function showEntries(parent, entries, zh) {
    parent.replaceChildren();
    for (const post of entries) {
      const link = make(parent, "a", "", "note-link");
      link.href = post.url;
      link.hreflang = post.lang;
      if (post.wechat) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      const meta = make(link, "span", post.category + " · ", "note-meta");
      make(meta, "time", post.date).dateTime = post.date;
      if (post.wechat && !zh) meta.append(" · Chinese original");
      else if (post.lang !== (zh ? "zh" : "en")) meta.append(post.lang === "en" ? " · English" : " · 中文");
      make(link, "strong", post.title);
      if (!home && post.summary) make(link, "p", post.summary);
      if (!home && post.tags.length) {
        const tags = make(link, "div", "", "note-tags");
        post.tags.forEach(tag => make(tags, "span", "#" + tag));
      }
      make(link, "span", "↗", "note-arrow").setAttribute("aria-hidden", "true");
    }
    if (!entries.length) make(parent, "p", zh ? "没有符合条件的文章。" : "No posts match these filters.");
  }

  function archive(entries, zh) {
    host.replaceChildren();
    host.classList.add("blog-archive");
    const filters = make(host, "div", "", "note-filters");
    const search = make(filters, "input");
    search.type = "search";
    search.placeholder = zh ? "搜索文章" : "Search posts";
    search.setAttribute("aria-label", search.placeholder);
    function picker(label, values) {
      const field = make(filters, "select");
      field.setAttribute("aria-label", label);
      make(field, "option", label).value = "";
      for (const value of new Set(values)) make(field, "option", value);
      return field;
    }
    const date = picker(zh ? "全部日期" : "All dates", entries.map(p => p.date));
    const categories = new Set(entries.map(p => p.category));
    const category = categories.size > 1 ? picker(zh ? "全部分类" : "All categories", categories) : null;
    if (!category) filters.classList.add("single-category");
    const tag = picker(zh ? "全部标签" : "All tags", entries.flatMap(p => p.tags));
    const results = make(host, "div", "", "note-results");
    results.setAttribute("aria-live", "polite");
    function update() {
      const query = search.value.trim().toLowerCase();
      const matches = entries.filter(p =>
        (!date.value || p.date === date.value) &&
        (!category?.value || p.category === category.value) &&
        (!tag.value || p.tags.includes(tag.value)) &&
        [p.title,p.otherTitle,p.summary,p.category,p.date,...p.tags].join(" ").toLowerCase().includes(query)
      );
      showEntries(results, matches, zh);
    }
    filters.addEventListener("input", update);
    update();
  }

  function render(posts) {
    const lang = languageCode();
    const grouped = new Map();
    for (const post of posts) {
      if (!grouped.has(post.folder) || post.lang === lang) grouped.set(post.folder, post);
    }
    // WeChat supplies one Chinese article with two localized listing titles.
    for (const post of window.wechatPosts || []) {
      if (!/^https:\/\/mp\.weixin\.qq\.com\/s\/[A-Za-z0-9_-]+$/.test(post.url)) continue;
      grouped.set(post.url, {
        url: post.url, folder: post.url, date: post.date, lang: "zh", wechat: true,
        title: post[lang], otherTitle: post[lang === "zh" ? "en" : "zh"],
        category: lang === "zh" ? "微信公众号" : "WeChat",
        tags: post.tags?.[lang] || []
      });
    }
    const entries = [...grouped.values()].sort((a,b) =>
      b.date.localeCompare(a.date) || a.folder.localeCompare(b.folder));
    if (home) showEntries(host, entries.slice(0,3), lang === "zh");
    else archive(entries, lang === "zh");
  }

  if (here) prepareArticle();
  const catalog = document.createElement("script");
  catalog.src = new URL(offline ? "local/jq-preview/posts.js" : "assets/jq/posts.js?v=wechat2", root);
  catalog.onload = () => {
    const posts = window.portfolioPosts.map(post => ({
      ...post,
      folder: post.source.split("/")[1],
      lang: post.source.endsWith("/zh.md") ? "zh" : "en",
      tags: post.tags || [],
      url: new URL(post.url, root).href
    }));
    if (here) return articleMeta(posts);
    let lastLang;
    const update = () => {
      if (lastLang === languageCode()) return;
      lastLang = languageCode();
      render(posts);
    };
    document.addEventListener("portfolio:language", update);
    update();
  };
  catalog.onerror = () => {
    if (!here) make(host, "p", languageCode() === "zh" ? "未能加载文章列表，请刷新重试。" : "Could not load posts. Please refresh.");
  };
  document.head.append(catalog);
})();
