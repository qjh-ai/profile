// Both versions share the same section, item order and open state.
// Each row holds a source, title and text in English and Chinese, then an optional link.
// Keep the standalone CV available to existing links.
const showCV = false;
const collections = [
  {
    id:"research", label:["Selected work","学术成果"], name:["Research","研究论文"],
    archive:["publications","All publications","完整论文列表"],
    rows:[
      ["Transport Policy · 2025", "The structural evolution of the Chinese aviation network during and after the pandemic: A machine learning-based approach", null, "Ziyu Cui, Hanjiang Dong, Kun Wang, Jiehong Qiu, Xiaowen Fu. “The structural evolution of the Chinese aviation network during and after the pandemic: A machine learning-based approach.” Transport Policy, 172 (2025): 103774."],
      ["China Economic Review · 2025", "The effect of electricity time-of-use plans: Evidence from the industrial sector in China", null, "Li, Lingfang, Jiehong Qiu, and Gang Fang. “The effect of electricity time-of-use plans: Evidence from the industrial sector in China.” China Economic Review, 91 (2025): 102390."],
      ["Energy Policy · 2024", "Examining energy inequality: The impact of household wealth on heterogeneous response to temperatures", null, "Jing Liang, Jiehong Qiu, Xiangrui Wang, Jikai Wu, Sansi Yang, You Zhou. “Examining energy inequality: The impact of household wealth on heterogeneous response to temperatures.” Energy Policy, 190 (2024): 114142."]
    ]
  },
  {
    id:"projects",label:["Industry collaborations","产业合作"],name:["Projects","行业项目"],
    archive:["projects","All projects","完整项目列表"],
    projects:[
      {
        name:"Aeromind", url:"https://www.aeromindx.com/",
        description:["An AI platform that helps airlines and airports analyze passenger demand, plan routes and allocate capacity.","面向航司和机场的航空 AI 决策平台，支持客流分析、航线规划与运力调配。"]
      },
      {
        name:"ECHO", url:"https://echo-antitrust.com/",
        description:["ECHO is China’s first intelligent system for antitrust analysis in the digital economy, combining an ecosystem perspective with AI and intelligent agents to provide professional workflows and explainable, reusable assessments that improve over time.","国内首个数字经济反垄断智能分析系统，以生态视角、融合AI及智能体技术，为数字经济反垄断分析提供可解释、可复用、持续进化智能研判能力与专业工作流。"]
      }
    ]
  },
  {
    id:"teaching",label:["Learn with me","教学资源"],name:["Open Courses","公开课程"],
    archive:["teaching","All courses","完整课程列表"],
    rows:[
      [["Mar. 2025 · 10 lessons · Mandarin","2025 年 3 月 · 10 节 · 中文"],["Causal Inference and Machine Learning","因果推断与机器学习"],["Use pension participation and household consumption to explore causal graphs, identification and double machine learning in Python.","以养老计划对家庭消费的影响为例，学习因果图、识别假设与双重机器学习的 Python 实现。"],null,"https://weixin.qq.com/sph/ACArOf4FBG"],
      [["Oct. 2025 · 15 lessons · Mandarin","2025 年 10 月 · 15 节 · 中文"],["Data Analysis with AI and Python","AI Python 数据分析课程"],["Use AI to assist with programming, data preparation and reporting. Then train classifiers and fine-tune a ResNet model.","用 AI 辅助编程、处理数据与生成报告，进而训练分类模型，动手微调 ResNet。"],null,"https://weixin.qq.com/sph/AvQnx1y2Ki"],
      [["Nov. 2024 · 12 lessons · Mandarin","2024 年 11 月 · 12 节 · 中文"],["Python for Data Analysis","Python 数据分析"],["From Python fundamentals and data cleaning to regression and forecasting with economic and financial data.","从 Python 基础、数据清洗与可视化开始，用经济金融数据练习回归和预测。"],null,"https://weixin.qq.com/sph/AXmavYwdjO"]
    ]
  },
  {
    id:"blog",label:["Research notes","研究随笔"],name:["Blog","博客"],
    archive:["blog","All posts","完整文章列表"]
  },
  {
    id:"cv",label:["Background","个人经历"],name:["CV","简历"],archive:["cv","Full CV","完整简历"],
    rows:[
      [["2024–present","2024 至今"],["The Hong Kong Polytechnic University","香港理工大学"],["Data Scientist and Senior Research Fellow, Department of Industrial and Systems Engineering.","工业及系统工程学系，数据科学家、高级研究员。"]],
      [["2022–2024","2022–2024"],["Fudan University","复旦大学"],["Postdoctoral Researcher, Department of Applied Economics, School of Management.","管理学院应用经济学系，博士后研究员。"]],
      [["2018–2022","2018–2022"],["Bayes Data Intelligence Inc.","Bayes Data Intelligence Inc.（西安、广州）"],["CEO and Chief Data Scientist, Xi’an and Guangzhou.","首席执行官兼首席数据科学家。"]],
      [["Education","教育经历"],["PhD in Economics, Washington State University","华盛顿州立大学经济学博士"],["2018 · PhD in Economics, Washington State University\n2013 · MSc in Applied Econometrics, Sun Yat-sen University\n2010 · BA in Management, South China Agricultural University","2018 · 华盛顿州立大学，经济学博士\n2013 · 中山大学，应用计量经济学硕士\n2010 · 华南农业大学，管理学学士"]]
    ]
  }
];

const select = selector => document.querySelector(selector);
const activeTab = document.body.dataset.page || "about";
const root = new URL("../../", document.currentScript.src);
const offline = root.protocol === "file:";
const noteSource = document.body.dataset.note;
const current = collections.find(section => section.id === activeTab);

// Keep the links in the header, hero and overview in sync, including on file://.
function tabURL(id, zh) {
  const path = collections.find(section => section.id === id)?.archive[0];
  const route = path ? (offline ? "local/jq-preview/" + path + ".html" : path + "/") : (offline ? "index.html" : "./");
  const url = new URL(route, root);
  if (!zh) url.searchParams.set("lang", "en");
  return url.href;
}
select("header").innerHTML = `
<a data-tab="about" class="brand" aria-label="Jiehong Qiu"><img width="50" height="42"  alt="JQ"></a>
<nav id="nav" aria-label="Main">
<a data-tab="about" data-zh="关于我">About</a>
<a data-tab="research" data-zh="研究">Research</a>
<a data-tab="projects" data-zh="项目">Projects</a>
<a data-tab="teaching" data-zh="公开课程">Open Courses</a>
<a data-tab="blog" data-zh="博客">Blog</a>
${showCV ? '<a data-tab="cv" data-zh="简历">CV</a>' : ''}
</nav>
<div class="tools">
<button id="language" lang="zh-CN">中文</button>
<button id="menu" aria-controls="nav" aria-expanded="false" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M2 6h20M2 12h20M2 18h20"/></svg></button>
</div>
`;
select(".brand img").src = new URL("assets/jq/mark.svg", root).href;
select('#nav [data-tab="' + activeTab + '"]')?.setAttribute("aria-current", "page");
const menu = select("#menu");
menu.classList.toggle("current-section", !!current);
function toggleMenu(open) {
  select("#nav").classList.toggle("open",open);
  menu.setAttribute("aria-expanded",String(open));
}
menu.onclick = () => toggleMenu(menu.getAttribute("aria-expanded") !== "true");
document.addEventListener("click",event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener("keydown",event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded")==="true") {
    toggleMenu(false);
    menu.focus();
  }
});

function add(parent,tag,text,style) {
  const node = document.createElement(tag);
  if (style) node.className = style;
  if (Array.isArray(text)) {
    node.textContent = text[0];
    node.dataset.zh = text[1];
  } else if (text) node.textContent = text;
  parent.append(node);
  return node;
}
function renderProjects(list, projects) {
  for (const {name, url, description} of projects) {
    const link = add(list, "a", "", "project-row");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    add(link, "strong", name);
    add(link, "p", description);
    add(link, "span", "↗", "project-arrow").setAttribute("aria-hidden", "true");
  }
}

function renderRows(list, rows) {
  for (const [category,title,body,citation,url] of rows) {
    const item = add(list,"details");
    const summary = add(item,"summary");
    add(summary,"span",category);
    if (url) {
      const link = add(summary,"a",title,"course-link");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      add(summary,"b",title);
    }
    if (body) add(item,"p",body);
    if(citation) add(item,"p",citation,"citation");
  }
}

if (current) {
  if (!noteSource) select(".document h1").dataset.zh = current.name[1];
} else {
  for (const {id,label,name,archive,rows,projects} of collections) {
    if (id === "cv" && !showCV) continue;
    const section = add(select("#sections"),"section",null,"collection wrap");
    section.id = id;
    const heading = add(section,"div");
    add(heading,"small",label);
    add(heading,"h2",name);
    const [,en,zh] = archive;
    add(heading,"a",[en+" ↗",zh+" ↗"],"archive").dataset.tab = id;
    const list = add(section,"div");
    if (id === "blog") list.className = "latest-notes";
    else if (projects) renderProjects(list, projects);
    else renderRows(list, rows);
  }
}

const language = select("#language");
// The homepage ships with Chinese copy. The shared content lists supply English first.
const copy = [...document.body.querySelectorAll("[data-zh], [data-en]")].map(el => ({
  el, en: el.dataset.en ?? el.textContent, cn: el.dataset.zh ?? el.textContent
}));
const description = select('meta[name="description"]');
const defaultDescription = description?.content;
const defaultTitle = document.title;
function translate(zh) {
  document.documentElement.lang = zh ? "zh-CN" : "en";
  for (const edition of document.querySelectorAll(".edition")) {
    edition.hidden = edition.lang !== document.documentElement.lang;
  }
  for (const {el,en,cn} of copy) el.textContent = zh ? cn : en;
  if (description && !noteSource) description.content = zh ? defaultDescription : description.dataset.en;
  document.title = current
    ? select(".document h1").textContent + (zh ? " · 邱杰宏" : " · Jiehong Qiu")
    : (zh ? defaultTitle : "Jiehong Qiu (邱杰宏) | Senior Research Fellow at The Hong Kong Polytechnic University");
  const name = zh ? "邱杰宏" : "Jiehong Qiu";
  select(".brand").setAttribute("aria-label", name);
  select(".portrait svg")?.setAttribute("aria-label", name);
  for (const link of document.querySelectorAll("[data-tab]")) {
    link.href = tabURL(link.dataset.tab, zh);
  }
  language.textContent = zh ? "EN" : "中文";
  language.lang = zh ? "en" : "zh-CN";
  menu.setAttribute("aria-label",zh?"菜单":"Menu");
  select("nav").setAttribute("aria-label",zh?"主导航":"Main");
  document.dispatchEvent(new CustomEvent("portfolio:language", {detail: zh ? "zh" : "en"}));
}
// Local files may not allow replaceState to modify their query string.
function syncLanguage() {
  const url = new URL(location.href);
  const lang = url.hash.match(/^#lang=(zh|en)$/)?.[1] || url.searchParams.get("lang");
  translate(noteSource ? document.body.dataset.edition === "zh" : lang !== "en");
}
syncLanguage();
window.addEventListener("pageshow", syncLanguage);
if (noteSource) language.disabled = true;
if (!current || activeTab === "blog") {
  const script = document.createElement("script");
  script.src = new URL("assets/jq/blog.js?v=wechat2",root);
  document.head.append(script);
}
language.onclick=()=>{
  if (noteSource) {
    if (language.dataset.other) location.assign(language.dataset.other);
    return;
  }
  const zh = document.documentElement.lang === "en";
  const next = new URL(location.href);
  if (zh) next.searchParams.delete("lang");
  else next.searchParams.set("lang","en");
  translate(zh);
  if (next.hash.startsWith("#lang=")) next.hash = "";
  try {
    history.replaceState(null, "", next);
  } catch {
    const fallback = new URL(location.href);
    fallback.hash = zh ? "lang=zh" : "lang=en";
    history.replaceState(null, "", fallback);
  }
};

// Account names stay in their searchable form in both languages.
for (const trigger of document.querySelectorAll(".follow [aria-controls]")) {
  const panel = document.getElementById(trigger.getAttribute("aria-controls"));
  const account = panel.querySelector(".account-number b") || panel.querySelector(".social-account");
  const status = panel.querySelector(".copy-message");
  const card = panel.querySelector(".social-code img");
  function showCardFallback() {
    card.parentElement.hidden = true;
    const hint = panel.querySelector("p");
    const fallback = {
      cn: "图片暂时无法加载，请复制上方账号在应用内搜索。",
      en: "Image unavailable. Copy the account above and search in the app."
    };
    Object.assign(copy.find(item => item.el === hint), fallback);
    hint.textContent = document.documentElement.lang === "en" ? fallback.en : fallback.cn;
  }
  // An eager image may already have failed before this deferred script ran.
  if (card.complete && !card.naturalWidth) showCardFallback();
  else card.addEventListener("error", showCardFallback, {once:true});
  trigger.addEventListener("click", () => {
    status.textContent = "";
    panel.showModal();
  });
  panel.addEventListener("click", event => {
    if (event.target === panel) panel.close();
  });
  panel.querySelector(".copy-account").addEventListener("click", async () => {
    const zh = document.documentElement.lang === "zh-CN";
    try {
      await navigator.clipboard.writeText(account.textContent);
      status.textContent = zh ? "已复制" : "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(account);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = zh ? "请手动复制上方选中的内容" : "Please copy the selected text above.";
    }
  });
}
