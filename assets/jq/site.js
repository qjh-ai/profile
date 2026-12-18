// Both versions share the same section, item order and open state.
// Each row holds a source, title and text in English and Chinese, then an optional link.
const collections = [
  {
    id:"research", label:["Selected work","学术成果"], name:["Research","研究论文"],
    archive:["publications","All publications","完整论文列表"],
    rows:[
      [["Transport Policy · 2025","Transport Policy · 2025"],
       ["How China’s aviation network changed during and after the pandemic","疫情期间及之后，中国航空网络发生了哪些变化？"],
       ["We used machine learning to study changes in the structure of China’s aviation network.","这项研究用机器学习分析疫情期间及之后中国航空网络的结构演变。"],
       ["Ziyu Cui, Hanjiang Dong, Kun Wang, Jiehong Qiu, Xiaowen Fu. The structural evolution of the Chinese aviation network during and after the pandemic: A machine learning-based approach. Transport Policy, 172, 103774.", "Ziyu Cui、Hanjiang Dong、Kun Wang、邱杰宏、Xiaowen Fu。《疫情期间及之后中国航空网络的结构演变——基于机器学习的研究》。Transport Policy，第 172 卷（2025 年），103774。"]],
      [["China Economic Review · 2025","China Economic Review · 2025"],
       ["Time-of-use electricity pricing in Chinese industry","中国工业部门的分时电价效应"],
       ["How do industrial consumers respond when electricity prices vary across the day? We examined evidence from China’s industrial sector.","当不同时段的电价发生变化，工业用户如何调整用电？我们用中国工业部门的数据研究这个问题。"],
       ["Lingfang Li, Jiehong Qiu, Gang Fang. The effect of electricity time-of-use plans: Evidence from the industrial sector in China. China Economic Review, 91, 102390.", "Lingfang Li、邱杰宏、Gang Fang。《分时电价方案的影响——来自中国工业部门的证据》。China Economic Review，第 91 卷（2025 年），102390。"]],
      [["Energy Policy · 2024","Energy Policy · 2024"],
       ["Household wealth, temperature and energy inequality","家庭财富、气温与能源不平等"],
       ["We studied how household wealth shapes energy use in response to temperature changes.","我们研究家庭财富如何影响居民面对气温变化时的用能选择。"],
       ["Jing Liang, Jiehong Qiu, Xiangrui Wang, Jikai Wu, Sansi Yang, You Zhou. Examining energy inequality: The impact of household wealth on heterogeneous response to temperatures. Energy Policy, 190, 114142.", "Jing Liang、邱杰宏、Xiangrui Wang、Jikai Wu、Sansi Yang、You Zhou。《能源不平等研究——家庭财富如何影响不同家庭对气温变化的响应》。Energy Policy，第 190 卷（2024 年），114142。"]]
    ]
  },
  {
    id:"projects",label:["Industry collaborations","产业合作"],name:["Projects","行业项目"],
    archive:["projects","All projects","完整项目列表"],
    rows:[
      [["Smart Traffic Fund · 2024–present","智慧交通基金 · 2024 至今"],["Driver training for container trucks","集装箱卡车驾驶训练与评估"],["As the project’s data scientist, I work on an intelligent system for training and evaluating container truck drivers.","我以数据科学家的身份参与集装箱卡车智能驾驶训练与评估系统的研发。"]],
      [["State Grid · 2019–2024","国家电网 · 2019–2024"],["Power grid data and fault identification","电网数据治理与故障识别"],["The work included tools for provincial grid data management, a knowledge graph and models to identify types of grid faults.","项目涵盖省级电网数据治理工具、基于知识图谱的数据管理，以及用数据识别电网故障类型。"]],
      [["Finance · 2019–2024","金融 · 2019–2024"],["Financial risk and sentiment analysis","金融风险与市场情绪分析"],["My work in finance included a system for comparing regulatory rules, a financial risk model and a real-time sentiment index.","我参与的金融项目包括监管规则比对系统、金融风险评估模型和实时金融情绪指数。"]]
    ]
  },
  {
    id:"teaching",label:["Learn with me","教学资源"],name:["Teaching","课程"],
    archive:["teaching","All courses","完整课程列表"],
    rows:[
      [["12 sessions · Mandarin","12 节 · 中文"],["Python for Data Analysis","Python 数据分析"],["From Python fundamentals and data cleaning to regression and forecasting with economic and financial data.","从 Python 基础、数据清洗与可视化开始，用经济金融数据练习回归和预测。"],null,"https://xhslink.com/o/Ae7QozfQcKq"],
      [["Econometrics · Mandarin","计量经济学 · 中文"],["Causal Inference and Data Analysis","因果推断与数据分析"],["Use pension participation and household consumption to explore causal graphs, identification and double machine learning in Python.","以养老计划对家庭消费的影响为例，学习因果图、识别假设与双重机器学习的 Python 实现。"],null,"https://xhslink.com/o/2ZFiRNsaJqr"],
      [["15 sessions · Mandarin","15 节 · 中文"],["AI + Python for Data Science","AI + Python 数据分析"],["Use AI to assist with programming, data preparation and reporting. Then train classifiers and fine-tune a ResNet model.","用 AI 辅助编程、处理数据与生成报告，进而训练分类模型，动手微调 ResNet。"],null,"https://xhslink.com/o/8otR0YZi4cL"]
    ]
  },
  {
    id:"blog",label:["Research notes","研究随笔"],name:["Blog","博客"],
    archive:["blog","All posts","完整文章列表"],
    rows:[
      [["Aviation","航空网络"],["When one flight is late, which others will follow?","一趟航班晚点，会影响哪些后续航班？"],
       [`Suppose a flight from Hong Kong lands in Shanghai 40 minutes late. The same aircraft is due to continue to Beijing. If the airline has enough time between flights, the delay can disappear on the ground. A tight turnaround may carry it to the next city.

Now imagine a storm over Shanghai. Two flights can be late even if they share no aircraft, crew or passengers. A network of delays might simply be tracing the path of the weather.

That distinction changes the question I ask of the data. For the flight to Beijing, how much earlier could it have left if the inbound aircraft had been on time, with the weather held fixed?`,
       `假设一架从香港飞往上海的飞机晚到了 40 分钟，下一程还要飞北京。如果两班之间预留了充足的过站时间，延误可能在地面就被消化了。如果衔接很紧，这 40 分钟就可能跟着飞机去下一座城市。

再想象上海上空有一场雷雨。即使两班飞机既不共用飞机和机组，也没有转机旅客，它们仍可能一起晚点。这时，延误网络描出的可能只是天气移动的轨迹。

所以我想从数据里追问的是，在天气条件相同的情况下，如果前序飞机准时到达，飞往北京的航班究竟能提前多久起飞？`]],
      [["Energy economics","能源经济学"],["An electricity bill can hide a change in behaviour","电量没变，分时电价就没起作用吗？"],
       [`Imagine a factory that uses 100 kWh per day. After a tariff change, it still uses 100 kWh. Has the new price schedule changed anything?

If a machine now runs at midnight instead of at 3 pm, the daily total will hide the shift. The factory may pay less and draw less power at the system peak, even though its energy use has stayed the same.

I would start by plotting hourly load profiles for comparable workdays. That simple plot makes it easier to decide which question matters: lower consumption, lower bills or a lower peak?`,
       `假设一家工厂每天用电 100 度。调整分时电价以后，它每天还是用 100 度电。新的价格安排起作用了吗？

如果工厂把一台设备从下午三点改到午夜运行，日用电量就看不出变化。工厂的电费却可能下降，电网高峰时段的负荷也可能减轻。

我会先找生产条件相近的工作日，画出每小时的负荷曲线。看过这张图，就更容易区分我们关心的究竟是节电、节省电费，还是削减高峰负荷。`]]
    ]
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
<a data-tab="teaching" data-zh="课程">Teaching</a>
<a data-tab="blog" data-zh="博客">Blog</a>
<a data-tab="cv" data-zh="简历">CV</a>
</nav>
<div class="tools">
<a href="mailto:jiehqiu@polyu.edu.hk" aria-label="Email"><svg viewBox="0 0 24 24"><rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/></svg></a>
<a href="https://github.com/qjh-ai" aria-label="GitHub"><svg viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.1.79-.25.79-.56v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.77 2.72 1.26 3.39.96.1-.75.4-1.26.74-1.55-2.58-.3-5.29-1.29-5.29-5.74 0-1.27.45-2.31 1.2-3.12-.12-.29-.52-1.48.12-3.07 0 0 .98-.31 3.2 1.19a11.1 11.1 0 0 1 5.82 0c2.22-1.5 3.2-1.19 3.2-1.19.64 1.59.24 2.78.12 3.07.75.81 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.17v3.17c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z"/></svg></a>
<button id="language" lang="zh-CN">中文</button>
<button id="menu" aria-controls="nav" aria-expanded="false" aria-label="Menu"><svg viewBox="0 0 24 24"><path d="M2 6h20M2 12h20M2 18h20"/></svg></button>
</div>
`;
select(".brand img").src = new URL("assets/jq/mark.svg", root).href;
select('#nav [data-tab="' + activeTab + '"]').setAttribute("aria-current", "page");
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
function renderRows(list, rows) {
  for (const [category,title,body,citation,url] of rows) {
    const item = add(list,"details");
    const summary = add(item,"summary");
    add(summary,"span",category);
    add(summary,"b",title);
    add(item,"p",body);
    if(citation) add(item,"p",citation,"citation");
    if(url) add(item,"a",["Watch on Xiaohongshu ↗","在小红书查看课程 ↗"]).href=url;
  }
}

if (current) {
  select(".document h1").dataset.zh = current.name[1];
  if (current.id === "blog") renderRows(select(".prose"), current.rows);
} else {
  for (const {id,label,name,archive,rows} of collections) {
    const section = add(select("#sections"),"section",null,"collection wrap");
    section.id = id;
    const heading = add(section,"div");
    add(heading,"small",label);
    add(heading,"h2",name);
    const [,en,zh] = archive;
    add(heading,"a",[en+" ↗",zh+" ↗"],"archive").dataset.tab = id;
    renderRows(add(section,"div"), rows);
  }
}

const language = select("#language");
// The homepage ships with Chinese copy. The shared content lists supply English first.
const copy = [...document.body.querySelectorAll("[data-zh], [data-en]")].map(el => ({
  el, en: el.dataset.en ?? el.textContent, cn: el.dataset.zh ?? el.textContent
}));
const description = select('meta[name="description"]');
const defaultDescription = description?.content;
function translate(zh) {
  document.documentElement.lang = zh ? "zh-CN" : "en";
  for (const edition of document.querySelectorAll(".edition")) {
    edition.hidden = edition.lang !== document.documentElement.lang;
  }
  for (const {el,en,cn} of copy) el.textContent = zh ? cn : en;
  if (description) description.content = zh ? defaultDescription : description.dataset.en;
  document.title = current
    ? select(".document h1").textContent + (zh ? " · 邱杰宏" : " · Jiehong Qiu")
    : (zh ? "邱杰宏 · 人工智能、经济学与软件工程" : "Jiehong Qiu · AI, Economics & Engineering");
  const name = zh ? "邱杰宏" : "Jiehong Qiu";
  select(".brand").setAttribute("aria-label", name);
  select(".portrait svg")?.setAttribute("aria-label", name);
  select(".tools a").setAttribute("aria-label", zh ? "发送邮件" : "Email");
  for (const link of document.querySelectorAll("[data-tab]")) {
    link.href = tabURL(link.dataset.tab, zh);
  }
  language.textContent = zh ? "EN" : "中文";
  language.lang = zh ? "en" : "zh-CN";
  menu.setAttribute("aria-label",zh?"菜单":"Menu");
  select("nav").setAttribute("aria-label",zh?"主导航":"Main");
}
// Local files may not allow replaceState to modify their query string.
function syncLanguage() {
  const url = new URL(location.href);
  const lang = url.hash.match(/^#lang=(zh|en)$/)?.[1] || url.searchParams.get("lang");
  translate(lang !== "en");
}
syncLanguage();
window.addEventListener("pageshow", syncLanguage);
language.onclick=()=>{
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
