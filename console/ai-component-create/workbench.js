const icons = {
    Sparkles:
      '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"/><path d="M20 2v4"/><path d="M22 4h-4"/><circle cx="4" cy="20" r="2"/></svg>',
    X: '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    ChevronLeft:
      '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    CodeXml:
      '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>',
    Monitor:
      '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>',
    PanelsTopLeft:
      '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
    Plus: '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="M12 5v14"/></svg>',
    Box: '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>',
    Upload:
      '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m17 8-5-5-5 5"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/></svg>',
    Copy: '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    ChartNoAxesCombined:
      '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16v5"/><path d="M16 14v7"/><path d="M20 10v11"/><path d="m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15"/><path d="M4 18v3"/><path d="M8 14v7"/></svg>',
    MessageSquareText:
      '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/><path d="M7 11h10"/><path d="M7 15h6"/><path d="M7 7h8"/></svg>',
    RotateCcw:
      '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>',
    Send: '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>',
    ArrowRight:
      '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    Settings2:
      '<svg class="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 17H5"/><path d="M19 7h-9"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/></svg>',
  },
  logo =
    "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjgiIGhlaWdodD0iMjgiIHZpZXdCb3g9IjAgMCAyOCAyOCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTIuMzMzMzQgOS4zMzMzM0MyLjMzMzM0IDYuMTI1IDQuOTU4MzQgMy41IDguMTY2NjcgMy41SDE5LjgzMzNDMjMuMDQxNyAzLjUgMjUuNjY2NyA2LjEyNSAyNS42NjY3IDkuMzMzMzNWMTYuMzMzM0MyNS42NjY3IDE5LjU0MTcgMjMuMDQxNyAyMi4xNjY3IDE5LjgzMzMgMjIuMTY2N0gyLjMzMzM0VjkuMzMzMzNaIiBmaWxsPSIjM0U2M0REIi8+CjxwYXRoIGQ9Ik0xOS4yNSA4LjQ1ODVIOC43NUM3Ljc4MzUgOC40NTg1IDcgOS4yNDIgNyAxMC4yMDg1QzcgMTEuMTc1IDcuNzgzNSAxMS45NTg1IDguNzUgMTEuOTU4NUgxOS4yNUMyMC4yMTY1IDExLjk1ODUgMjEgMTEuMTc1IDIxIDEwLjIwODVDMjEgOS4yNDIgMjAuMjE2NSA4LjQ1ODUgMTkuMjUgOC40NTg1WiIgZmlsbD0id2hpdGUiLz4KPHBhdGggZD0iTTEyLjgzMzMgMTQuMjkxNUg4Ljc1QzcuNzgzNSAxNC4yOTE1IDcgMTUuMDc1IDcgMTYuMDQxNUM3IDE3LjAwOCA3Ljc4MzUgMTcuNzkxNSA4Ljc1IDE3Ljc5MTVIMTIuODMzM0MxMy43OTk4IDE3Ljc5MTUgMTQuNTgzMyAxNy4wMDggMTQuNTgzMyAxNi4wNDE1QzE0LjU4MzMgMTUuMDc1IDEzLjc5OTggMTQuMjkxNSAxMi44MzMzIDE0LjI5MTVaIiBmaWxsPSJ3aGl0ZSIgZmlsbC1vcGFjaXR5PSIwLjYyIi8+Cjwvc3ZnPgo=";
const $ = (s) => document.querySelector(s),
  I = (k) => icons[k] || "",
  esc = (x) =>
    String(x)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
const btn = (t, f, c = "", ic = "") =>
  `<button class="${c}" onclick="${esc(f)}">${I(ic)}${t}</button>`;
let phone = 0,
  dark = 0,
  mode = 0,
  days = 0,
  tm;
const d = {
  name: "营收趋势卡",
  title: "营收趋势",
  color: "#365ede",
  desc: "展示指定周期内的营收总额、环比增幅及每日变化。用户可以切换统计周期，或点击查看明细。",
};
const params = [
  ["title", "string", "图表标题", "固定赋值"],
  ["period", "number", "统计周期（天）", "受限生成"],
  ["series", "object[]", "每日营收数据", "运行时注入"],
  ["currency", "string", "货币单位", "固定赋值"],
];
function toast(t) {
  clearTimeout(tm);
  $("#toast").textContent = t;
  $("#toast").hidden = false;
  tm = setTimeout(() => ($("#toast").hidden = true), 2300);
}
const modal = $("#modal");
function closeM() {
  modal.close();
}
function dialog(t, body, foot = "", drawer = false) {
  modal.className = drawer ? "drawer" : "";
  modal.innerHTML = `<div class="top"><h2>${t}</h2>${btn("", "closeM()", "plain", "X")}</div><div class="panel">${body}</div>${foot ? '<div class="foot">' + foot + "</div>" : ""}`;
  if (!modal.open) modal.showModal();
}
function syncScroll() {
  $("#syntax").scrollTop = $("#source").scrollTop;
  $("#syntax").scrollLeft = $("#source").scrollLeft;
}
function highlight(src) {
  const lines = src.split("\n");
  $("#syntax").innerHTML = lines
    .map(
      (l, i) =>
        "<i>" +
        (i + 1) +
        "</i>" +
        l
          .split(
            /(\/\/.*|'[^']*'|\b(?:const|let|function|return|document|CMP|\d+)\b|\w+(?=\())/g,
          )
          .map((v, j) =>
            j % 2
              ? '<span class="' +
                (v.startsWith("//")
                  ? "comment"
                  : v.startsWith("'")
                    ? "str"
                    : /^(const|function|return|let)$/.test(v)
                      ? "kw"
                      : "fn") +
                '">' +
                esc(v) +
                "</span>"
              : esc(v),
          )
          .join(""),
    )
    .join("\n");
  $("#count").textContent = lines.length + " 行　 UTF-8";
  syncScroll();
}
const values = [
  14300, 20500, 17000, 26700, 22800, 32400, 28600, 18600, 26400, 20200, 30800,
  24200, 33500, 32700,
];
const allAmounts = [
  ...values,
  ...values,
  27000,
  37600,
  ...values,
  27000,
  37600,
  ...values,
];
function data() {
  return allAmounts.slice(-[7, 14, 30][days]);
}
function delta() {
  const n = data().length,
    sum = (a) => a.reduce((s, x) => s + x, 0);
  return ((sum(data()) / sum(allAmounts.slice(-2 * n, -n)) - 1) * 100).toFixed(
    1,
  );
}
function plot(mini = false) {
  const v = data(),
    w = 440,
    h = 160,
    px = (i) => 36 + (388 * i) / (v.length - 1),
    py = (y) => 130 - (y / 40000) * 116;
  let path = v.map((y, i) => (i ? "L" : "M") + px(i) + " " + py(y)).join(" ");
  const color = d.color;
  return `<svg viewBox="0 0 440 160" class="plot" aria-label="每日营收折线图"><defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${color}" stop-opacity=".23"/><stop offset="1" stop-color="${color}" stop-opacity=".01"/></linearGradient></defs>
 ${[0, 1, 2, 3, 4].map((i) => `<path stroke="${dark ? "#43516b" : "#dbe3f1"}" stroke-dasharray="3 3" d="M36 ${130 - i * 29}H424"/><text x="0" y="${134 - i * 29}" font-size="11" fill="#8492a8">${i ? i + "万" : 0}</text>`).join("")}
 <path d="${path}V130H36Z" fill="url(#fill)"/><path d="${path}" fill="none" stroke="${color}" stroke-width="2.7" stroke-linejoin="round"/>
 ${v.map((y, i) => `<circle cx="${px(i)}" cy="${py(y)}" r="${days ? 3 : 4}" stroke="${color}" stroke-width="2" fill="white"><title>¥${y}</title></circle>${(i % [1, 3, 6][days] === 0 && (!days || i < v.length - 2)) || i === v.length - 1 ? `<text x="${px(i)}" y="151" font-size="11" text-anchor="middle" fill="#8492a8">${date(i)}</text>` : ""}`).join("")}</svg>`;
}
function date(i) {
  return dateFor(i, data().length);
}
function dateFor(i, n) {
  return new Date(Date.UTC(2026, 11, 13 - n + i))
    .toISOString()
    .slice(5, 10)
    .replace("-", "/");
}
function pvGroup(t, items, n, key) {
  return (
    '<div class="pvGroup">' +
    t +
    '<div class="seg">' +
    items
      .map((x, i) => btn(x, key + "=" + i + ";preview()", n === i ? "on" : ""))
      .join("") +
    "</div></div>"
  );
}
function preview() {
  if ($(".pvControls"))
    $(".pvControls").innerHTML =
      pvGroup("状态", ["默认", "点击后", "失败"], mode, "mode") +
      pvGroup("主题", ["浅色", "深色"], dark, "dark") +
      pvGroup("设备", ["电脑", "手机"], phone, "phone");
  $(".surface").className = "surface" + (dark ? " dark" : "");
  $(".stage").className = "stage" + (phone ? " phone" : "");
  $(".stage").style.maxWidth =
    (phone ? Math.min(d.width || 560, 350) : d.width || 560) + "px";
  const v = data();
  $(".stage").innerHTML =
    `<div class="bubble">${esc(d.q)}</div><div class="assistant"><img src="${logo}">智能助手</div><div class="card">${
      mode === 2
        ? "<h3>暂时无法获取营收数据</h3><p>数据请求超时，请稍后重试。</p>" +
          btn("重试", "mode=0;preview()", "primary")
        : `<div class="row"><h3>${esc(d.title)}</h3><select class="period" aria-label="统计周期" onchange="days=this.selectedIndex;preview();eventLog('onPeriodChange')">${[7, 14, 30].map((n, i) => "<option " + (i === days ? "selected" : "") + ">近 " + n + " 天</option>").join("")}</select></div>
 <div class="line metric" style="margin:12px 0 0"><span class="num">¥${v.reduce((a, b) => a + b, 0).toLocaleString("en-US")}</span><span class="delta" style="${delta() < 0 ? "color:#b04538;background:#fff1ef" : ""}">${delta() >= 0 ? "↗" : "↘"} ${delta()}%</span><small>较上期</small></div>
 ${plot()}<div class="row cardBottom"><small>${date(0)} — ${date(v.length - 1)}　·　人民币</small>${btn(mode ? "收起明细" : "查看明细", "detail()", "link", "ChartNoAxesCombined")}</div>
 ${mode === 1 ? '<div class="table" style="max-height:150px;margin-bottom:0"><table>' + v.map((y, i) => "<tr><td>" + date(i) + "</td><td>¥" + y.toLocaleString() + "</td></tr>").join("") + "</table></div>" : ""}`
    }</div>`;
  $("#note").textContent =
    mode === 2
      ? "模拟请求失败"
      : mode
        ? "事件回传　onDetail · " + v.length + " 天"
        : "事件回传　等待预览交互…";
}
function detail() {
  if (d.action === "继续对话") toast("已模拟发送明细查询");
  else if (!d.action || d.action === "打开明细面板") {
    mode = +!mode;
    preview();
  }
  eventLog("onDetail");
}
function eventLog(name) {
  const t = name + "  " + JSON.stringify({ period: data().length });
  $("#note").textContent = t;
  if ($("#eventData")) $("#eventData").textContent = t;
}
const sample =
  "帮我做一张营收趋势卡，展示总收入、环比和每日走势，支持切换近 7、14、30 天，点击查看明细。";
let rounds = [],
  selected = -1,
  view = 0,
  attachment = null,
  draft = "",
  before,
  period = 0,
  share = false,
  fromEditor = false,
  product,
  codeTab = 0;

let host;
function initialize(context) {
  host = context;
  fromEditor = !!context.current;
  product = context.product;
  Object.assign(d, context.current);
  before = { ...d };
  share = !!d.share;
  if (fromEditor) {
    rounds.push({
      text: "基于当前草稿继续修改。",
      reply:
        "已载入营收趋势卡。修改会生成新版本，确认应用后才会替换编辑器中的代码和配置。",
      color: d.color,
      n: d.period,
      width: d.width,
      title: d.title,
      label: "当前草稿",
    });
    selected = 0;
  }
  work();
}
function leave() {
  host.close();
}
const cancel = btn("取消", "closeM()");
function clearChat() {
  dialog(
    "新建对话",
    "当前对话和未应用的版本将被清空，原草稿保持不变。",
    cancel + btn("新建对话", "resetChat()", "primary"),
  );
}
function resetChat() {
  for (const url of [...rounds.map((m) => m.img), attachment?.url])
    if (url) window.URL.revokeObjectURL(url);
  closeM();
  Object.assign(d, before);
  rounds = [];
  selected = -1;
  draft = "";
  attachment = null;
  view = 0;
  work();
}
function work() {
  const r = rounds[selected];
  mode = phone = dark = 0;
  if (r) {
    period = days = [7, 14, 30].indexOf(r.n);
    d.width = r.width || 560;
    d.color = r.color;
    d.title = r.title;
    d.q = "帮我看看最近 " + r.n + " 天的营收情况";
  }
  $("#app").innerHTML =
    `<header class="workHead"><div class="line">${btn(fromEditor ? "返回编辑器" : "组件库", "leave()", "plain", "ChevronLeft")}<span class="ico">${I("Sparkles")}</span><h1>AI 辅助创建</h1><small>／　${r ? esc(d.name) : "新组件"}</small></div><div class="line"><span class="line">${I("Box")} ${esc(product)}</span><button class="primary" ${r ? "" : "disabled"} onclick="confirmDraft()">应用到编辑器 ${I("ArrowRight")}</button></div></header>
 <main class="work"><aside><div class="top"><h2 class="line">${I("MessageSquareText")} 创建对话</h2>${btn("新建对话", "clearChat()", "plain", "Plus")}</div>
 <div class="chatlog">${rounds.length ? rounds.map((m, i) => `<div class="mine">${m.img ? '<img class="ref" src="' + m.img + '">' : ""}${esc(m.text)}</div>${bot(m.reply)}${m.builtin && !fromEditor ? btn("使用推荐控件", "host.useBuiltin(rounds[" + i + "].builtin,rounds[" + i + "].text)", "assist", "ArrowRight") : ""}${m.label ? `<button class="version ${i === selected ? "active" : ""}" onclick="selectVersion(${i})"><span class="ico">${I("ChartNoAxesCombined")}</span><div><strong>${esc(m.label)}</strong><span class="sub">版本 ${version(i)}　·　近 ${m.n} 天</span></div><em>${selected === i ? "当前预览" : "查看版本"}</em></button>` : ""}</div>`).join("") : bot("想创建什么组件？可以直接描述使用场景、要展示的数据和交互方式，也可以上传一张参考图。") + '<button class="version" onclick="fillAsk(sample)"><span class="ico">' + I("ChartNoAxesCombined") + '</span><div><strong>试试营收趋势卡</strong><span class="sub">折线图、周期切换、明细展开</span></div><em>填入示例</em></button></div>'}</div>
 <div class="composer">${r ? '<div class="suggest">' + ["折线改为绿色", "默认近 14 天", "标题改为销售趋势"].map((x) => btn(x, "fillAsk('" + x + "')")).join("") + "</div>" : ""}
 <div class="askbox"><div id="attached"></div><textarea id="askAI" aria-label="组件需求" placeholder="${r ? "告诉我哪里需要调整…" : "描述你想要的组件…"}" maxlength="1200" oninput="draft=this.value" onkeydown="if(event.key==='Enter'&&!event.shiftKey&&!event.isComposing){event.preventDefault();sendChat()}">${esc(draft)}</textarea>
 <input type="file" id="refFile" accept="image/png,image/jpeg,image/webp" hidden onchange="attach(this)"><div class="row">${btn("上传参考图", "$('#refFile').click()", "plain", "Upload")}${btn("发送", "sendChat()", "primary", "Send")}</div></div><small class="sub" style="text-align:center;margin-top:9px">本地演示 · 支持营收趋势卡、颜色、标题和统计周期</small></div></aside><div class="splitGrip" tabindex="0" role="separator" aria-label="调整画布宽度" aria-orientation="vertical" aria-valuemin="26" aria-valuemax="55" title="拖动调整宽度，双击还原"></div><section></section></main>`;
  setupSplit();
  showAttachment();
  right();
  $(".chatlog").scrollTop = $(".chatlog").scrollHeight;
}
const bot = (t) =>
  '<div class="bot"><span class="ico">' +
  I("Sparkles") +
  '</span>组件助手</div><div class="answerText">' +
  esc(t);
const version = (i) => rounds.slice(0, i + 1).filter((x) => x.label).length;
function selectVersion(i) {
  selected = i;
  view = 0;
  work();
  $(".version.active").scrollIntoView({ block: "nearest" });
}
function fillAsk(t) {
  draft = $("#askAI").value = t;
  $("#askAI").focus();
}
function showAttachment() {
  $("#attached").innerHTML = attachment
    ? '<div class="line"><img class="ref" src="' +
      attachment.url +
      '"><small>已提取参考色 <b style="color:' +
      attachment.color +
      '">' +
      attachment.color +
      "</b></small>" +
      btn(
        "移除",
        "window.URL.revokeObjectURL(attachment.url);attachment=null;showAttachment()",
        "plain",
        "X",
      ) +
      "</div>"
    : "";
}
async function attach(input) {
  const f = input.files[0];
  if (!f) return;
  input.value = "";
  if (!/^image\/(png|jpeg|webp)$/.test(f.type) || f.size > 8 * 1024 * 1024)
    return toast("请选择 8 MB 以内的 PNG、JPG 或 WebP 图片");
  try {
    const im = new Image();
    im.src = URL.createObjectURL(f);
    await im.decode();
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const ctx = c.getContext("2d");
    ctx.drawImage(im, 0, 0, 64, 64);
    const a = ctx.getImageData(0, 0, 64, 64).data;
    let score = -1,
      color = "#365ede";
    for (let i = 0; i < a.length; i += 4) {
      const rgb = Array.from(a.slice(i, i + 3)),
        v =
          Math.max(...rgb) -
          Math.min(...rgb) -
          Math.abs(115 - rgb.reduce((s, x) => s + x) / 3) * 0.4;
      if (a[i + 3] > 220 && v > score) {
        score = v;
        color = "#" + rgb.map((x) => x.toString(16).padStart(2, "0")).join("");
      }
    }
    if (attachment) window.URL.revokeObjectURL(attachment.url);
    attachment = { url: im.src, color };
    showAttachment();
  } catch {
    toast("无法读取这张图片，请重新选择");
  }
}
// Retain the library's existing preset recommendations for non-revenue requests.
const presets = [
  [/折线|趋势|走势/, "line_chart", "折线图"],
  [/饼图|占比/, "pie_chart", "饼图"],
  [/排行|条形/, "bar_chart", "条形图"],
  [/柱状|对比|图表/, "column_chart", "柱状图"],
  [/评价|评分/, "rate", "评分"],
  [/表格|清单/, "table", "表格"],
  [/预约|日期/, "datepicker", "日期选择框"],
  [/登记|表单|报名/, "form", "表单"],
  [/选择|多选/, "select", "选择器"],
  [/按钮|确认/, "button", "按钮"],
];
function sendChat() {
  const text = draft.trim() || (attachment ? "使用参考图配色" : "");
  if (!text) return $("#askAI").focus();
  const old = rounds[selected],
    m = { text, img: attachment?.url },
    changes = [];
  const col =
    text.match(/#[0-9a-f]{6}/i)?.[0] ||
    {
      蓝: "#365ede",
      绿: "#00987d",
      紫: "#8454d8",
      橙: "#d97706",
      红: "#dd4658",
    }[text.match(/[蓝绿紫橙红]/)?.[0]] ||
    attachment?.color;
  const n = text.match(/(?:默认近?|最近|近|改为)\s*(14|30|7)\s*天/)?.[1],
    title = text.match(
      /标题(?:改成|改为|换成|设为|为)\s*[「“"]?([^，。！？、」”"\n]{1,18})/,
    )?.[1];
  if (col) changes.push(attachment ? "应用参考图配色" : "调整折线颜色");
  if (n) changes.push("默认显示近 " + n + " 天");
  if (title) changes.push("标题改为「" + title + "」");
  if (!old && !/营收|收入|销售额/.test(text) && !attachment) {
    const [, id, name] = presets.find(([re]) => re.test(text)) || [
      null,
      "card",
      "卡片",
    ];
    m.builtin = id;
    m.reply =
      "可以用「" +
      name +
      "」继续编辑。对话预览支持营收趋势卡，试试输入“生成营收趋势卡”。";
  } else if (old && !changes.length)
    m.reply =
      "这个示例支持调整折线颜色、标题和默认周期。可以说“标题改为本月收入，默认近 30 天”。";
  else
    Object.assign(m, {
      label: old ? changes.join("，") : "营收趋势卡",
      color: col || old?.color || "#365ede",
      title: title || old?.title || "营收趋势",
      n: +n || old?.n || 7,
      width: old?.width,
      reply:
        (old
          ? "已基于版本 " + version(selected) + " 更新预览。"
          : "已生成营收趋势卡、输入参数、交互事件和调用说明。") +
        (changes.length
          ? changes.join("，") + "。"
          : "可以在右侧切换周期或查看明细。"),
    });
  rounds.push(m);
  if (m.label) {
    selected = rounds.length - 1;
    view = 0;
  }
  draft = "";
  attachment = null;
  work();
}
// This function also runs inside the editor's sandbox. Keep it self-contained.
function renderRevenue(CMP) {
  const { title, series, period, currency } = CMP.params;
  const root = document.querySelector("#trend");
  const field = root.querySelector("select");
  const detail = root.querySelector("button");
  const rows = root.querySelector("pre");
  if (
    !Array.isArray(series) ||
    !series.length ||
    series.some((row) => !Number.isFinite(row?.amount)) ||
    ![7, 14, 30].includes(period)
  ) {
    root.textContent = "请提供有效的每日营收和统计周期。";
    return;
  }
  root.querySelector("strong").textContent = title;
  field.value = period;
  const money = new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: currency || "CNY",
    minimumFractionDigits: 0,
  });
  function render() {
    const n = Number(field.value);
    const points = series.slice(-n);
    const sum = (list) => list.reduce((s, row) => s + row.amount, 0);
    const total = sum(points);
    const prev = series.length >= 2 * n && sum(series.slice(-2 * n, -n));
    root.querySelector("b").textContent = money.format(total);
    root.querySelector("span").style.color =
      prev && total < prev ? "#c75043" : "#099a7a";
    root.querySelector("span").textContent = prev
      ? "较上期 " + ((total / prev - 1) * 100).toFixed(1) + "%"
      : "";
    const max =
      Math.ceil(Math.max(1, ...points.map((p) => p.amount)) / 10000) * 10000;
    const svg = root.querySelector("svg");
    svg.querySelectorAll("text,line,circle").forEach((node) => node.remove());
    function draw(tag, attrs, label) {
      const element = document.createElementNS(
        "http://www.w3.org/2000/svg",
        tag,
      );
      for (const [key, value] of Object.entries(attrs))
        element.setAttribute(key, value);
      if (label) element.textContent = label;
      svg.append(element);
    }
    for (let i = 0; i <= 4; i++) {
      const y = 130 - 29 * i;
      draw("line", {
        x1: 36,
        x2: 424,
        y1: y,
        y2: y,
        stroke: "#dbe3f1",
        "stroke-dasharray": "3 3",
      });
      draw(
        "text",
        { x: 0, y: y + 4, fill: "#8492a8", "font-size": 10 },
        i ? (max * i) / 40000 + "万" : "0",
      );
    }
    points.forEach((p, i) => {
      const x = 36 + (388 * i) / Math.max(1, points.length - 1),
        y = 130 - (116 * p.amount) / max;
      draw("circle", {
        cx: x,
        cy: y,
        r: n === 7 ? 4 : 3,
        stroke: "currentColor",
        "stroke-width": 2,
        fill: "white",
      });
      if (
        i === points.length - 1 ||
        (i % (n === 7 ? 1 : n === 14 ? 3 : 6) === 0 &&
          (n === 7 || i < points.length - 2))
      )
        draw(
          "text",
          {
            x,
            y: 151,
            fill: "#8492a8",
            "font-size": 10,
            "text-anchor": "middle",
          },
          String(p.date).slice(-5),
        );
    });
    const path = points
      .map((p, i) =>
        [
          36 + (388 * i) / Math.max(1, points.length - 1),
          130 - (116 * p.amount) / max,
        ].join(","),
      )
      .join(" ");
    root.querySelector("polyline").setAttribute("points", path);
    root
      .querySelector("polygon")
      .setAttribute("points", "36,130 " + path + " 424,130");
    root.querySelector("small").textContent =
      points[0].date + " — " + points.at(-1).date;
    rows.textContent = points
      .map((p) => p.date + "     " + money.format(p.amount))
      .join("\n");
  }
  field.onchange = () => {
    render();
    CMP.action("onPeriodChange", { period: Number(field.value) });
  };
  detail.onclick = () => {
    rows.hidden = !rows.hidden;
    detail.textContent = rows.hidden ? "查看明细" : "收起明细";
    CMP.action("onDetail", { period: Number(field.value) });
  };
  field.disabled = detail.disabled = !!CMP.readonly;
  render();
}
function generated(r) {
  return [
    "(" + renderRevenue.toString() + ")(CMP);",
    `<article id="trend">
  <div><strong></strong><select aria-label="统计周期"><option value="7">近 7 天</option><option value="14">近 14 天</option><option value="30">近 30 天</option></select></div>
  <b></b> <span></span>
  <svg viewBox="0 0 440 160" aria-label="营收变化"><polygon opacity=".12" fill="currentColor"/><polyline fill="none" stroke="currentColor" stroke-width="3"/></svg>
  <div><small></small><button>查看明细</button></div><pre hidden></pre>
</article>`,
    `#trend { padding:12px; box-sizing:border-box; max-width:${r.width || 560}px; margin:auto; overflow-wrap:anywhere; }
#trend div { display:flex;align-items:center;justify-content:space-between }
#trend b {display:inline-block;font-size:28px;margin:18px 0}
#trend span {color:#099a7a}
#trend svg {display:block;width:100%;margin-bottom:16px}
#trend svg,#trend button {color:${r.color}}
#trend select,#trend button {padding:6px 10px;background:transparent;border:1px solid #b3becf;border-radius:6px;cursor:pointer}
#trend pre {max-height:140px;overflow:auto;line-height:2}`,
  ];
}
function promptFor(r) {
  return (
    "用户询问营收、销售额变化或收入对比时，展示「" +
    r.title +
    "」。未指定周期时默认近 " +
    r.n +
    " 天。series 由业务系统按日期升序传入，缺少数据时不生成金额。"
  );
}
function right() {
  let r = rounds[selected];
  $("section").innerHTML =
    `<div class="tools"><div class="seg">${["预览", "代码", "配置"].map((x, i) => "<button " + (r ? "" : "disabled") + ' class="' + (view === i ? "on" : "") + '" onclick="view=' + i + ';right()">' + I(["Monitor", "CodeXml", "Settings2"][i]) + x + "</button>").join("")}</div><div class="line"><small>${r ? "版本 " + version(selected) + "　·　示例数据" : "等待生成"}</small>${r && !view ? '<button class="assist" id="editCanvas" onclick="editCanvas()">编辑画布</button>' : ""}</div></div><div id="resultArea" style="display:contents"></div>`;
  const area = $("#resultArea");
  if (!r) {
    area.innerHTML =
      '<div class="blank"><div>' +
      I("PanelsTopLeft") +
      '<h2>组件将在这里预览</h2>从左侧发送需求，或直接调整示例卡片<br><button class="assist" onclick="startCanvas()">手动编辑营收趋势卡</button></div></div>';
    return;
  }
  if (!view) {
    area.innerHTML =
      '<div class="pvControls"></div><div class="surface"><div class="stage"></div></div><div class="row feedback"><span id="note"></span>' +
      btn(
        "重置预览",
        "mode=phone=dark=0;days=period;preview()",
        "plain",
        "RotateCcw",
      ) +
      "</div>";
    preview();
    return;
  }
  if (view === 1) {
    area.innerHTML =
      '<div class="codebox"><div class="line bar">' +
      ["index.js", "index.html", "style.css"]
        .map((x, i) =>
          btn(x, "codeTab=" + i + ";right()", i === codeTab ? "active" : ""),
        )
        .join("") +
      btn("复制", "copySource()", "plain", "Copy") +
      '</div><div class="editor"><pre id="syntax"></pre><textarea id="source" aria-label="示例代码" readonly onscroll="syncScroll()">' +
      esc(generated(r)[codeTab]) +
      '</textarea></div><div class="row codefoot"><small>示例代码 · 应用到编辑器后可修改</small><small id="count"></small></div></div>';
    highlight(generated(r)[codeTab]);
    return;
  }
  area.innerHTML = `<div class="auto"><h3>组件描述</h3><p>${esc(d.desc)}</p>
 <h3>输入参数</h3><div class="table"><table><tr><th>参数名</th><th>类型</th><th>来源</th><th>默认值 / 说明</th></tr>${params.map(([k, t, h, a], i) => "<tr><td><code>" + esc(k) + "</code></td><td>" + esc(t) + "</td><td>" + esc(a) + "</td><td>" + esc([r.title, r.n + " 天", "必填 · 每日营收", "CNY"][i] || h) + "</td></tr>").join("")}</table></div>
 <h3>交互事件</h3><div class="table"><table><tr><th>事件名</th><th>触发时机</th><th>参数</th></tr><tr><td>onPeriodChange</td><td>切换周期</td><td>period · number</td></tr><tr><td>onDetail</td><td>查看明细</td><td>period · number</td></tr></table></div>
 <h3>组件 Prompts</h3><div class="hintBox">${esc(promptFor(r))}</div><h3>运行权限与回传</h3><small>默认关闭外部请求，不回传营收明细。应用时可选择是否回传统计周期。</small></div>`;
}
async function copySource() {
  try {
    await navigator.clipboard.writeText($("#source").value);
    toast("已复制");
  } catch {
    $("#source").select();
    document.execCommand("copy");
  }
}
function confirmDraft() {
  const r = rounds[selected];
  dialog(
    "应用到编辑器",
    `<div class="line"><span class="ico">${I("ChartNoAxesCombined")}</span><div><b>${esc(d.name)}　·　版本 ${version(selected)}</b><small class="sub">${esc(product)}　·　默认近 ${r.n} 天</small></div></div><p>将组件代码、描述、输入参数、交互事件和 Prompts 写入${fromEditor || d.period ? "当前草稿" : "新草稿"}。应用后请在编辑器保存草稿，测试通过后再发布。</p><label class="line"><input id="allow" type="checkbox" style="width:16px" ${share ? "checked" : ""}>允许回传统计周期（period）</label><p class="hintBox">营收金额和每日明细不回传。已发布版本保持不变。</p>`,
    btn("继续对话", "closeM()") + btn("确认应用", "acceptDraft()", "primary"),
  );
}

function acceptDraft() {
  const r = rounds[selected];
  const [js, html, css] = generated(r);
  host.apply({
    js,
    html,
    css,
    share: $("#allow").checked,
    description: d.desc,
    prompt: promptFor(r),
    question: d.q,
    sample: {
      title: r.title,
      period: r.n,
      currency: "CNY",
      series: allAmounts.map((amount, i) => ({
        amount,
        date: dateFor(i, allAmounts.length),
      })),
    },
  });
}

// Workspace split is a viewing preference. Card size belongs to the selected version.
let split = 36;
function setupSplit() {
  const main = $(".work"),
    grip = $(".splitGrip");
  function move(percent) {
    split = Math.max(26, Math.min(55, percent));
    main.style.setProperty("--left", split + "%");
    grip.setAttribute("aria-valuenow", Math.round(split));
  }
  move(split);
  grip.onpointerdown = (e) => grip.setPointerCapture(e.pointerId);
  grip.onpointermove = (e) => {
    if (!grip.hasPointerCapture(e.pointerId)) return;
    const rect = main.getBoundingClientRect();
    move(((e.clientX - rect.left - 9) / rect.width) * 100);
  };
  grip.ondblclick = () => move(36);
  grip.onkeydown = (e) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End", "Enter"].includes(e.key))
      return;
    e.preventDefault();
    move(
      {
        Home: 26,
        End: 55,
        Enter: 36,
        ArrowLeft: split - 2,
        ArrowRight: split + 2,
      }[e.key],
    );
  };
}
function startCanvas() {
  rounds.push({
    text: "从画布创建营收趋势卡",
    reply: "已放入营收趋势卡，可以直接调整右侧的内容和样式。",
    label: "营收趋势卡",
    title: "营收趋势",
    color: "#365ede",
    n: 7,
  });
  selected = rounds.length - 1;
  work();
  editCanvas();
}
function editCanvas() {
  const base = rounds[selected];
  const original = { ...d };
  const prior = { mode, days };
  mode = 0;
  days = period;
  const bar = document.createElement("form");
  bar.className = "canvasForm";
  bar.innerHTML = `<label>标题<input name="heading" maxlength="24" required value="${esc(base.title)}"></label>
    <label>折线颜色<input type="color" name="tint" value="${base.color}"></label>
    <label>默认周期<select name="duration">${[7, 14, 30].map((n) => `<option value="${n}" ${base.n === n ? "selected" : ""}>近 ${n} 天</option>`).join("")}</select></label>
    <label>卡片宽度 <output></output><input type="range" min="320" max="800" step="10" name="width" value="${base.width || 560}"></label>
    <div class="line"><button type="button">取消</button><button class="primary">完成</button></div>`;
  $(".pvControls").replaceWith(bar);
  const disabled = [".workHead", ".work aside", ".tools", ".feedback"];
  disabled.forEach((key) => ($(key).inert = true));
  const f = bar.elements;
  function update() {
    d.title = f.heading.value.trim();
    f.heading.setCustomValidity(d.title ? "" : "请输入标题");
    d.color = f.tint.value;
    d.width = Number(f.width.value);
    days = f.duration.selectedIndex;
    d.q = "帮我看看最近 " + f.duration.value + " 天的营收情况";
    bar.querySelector("output").textContent = d.width + " px";
    preview();
    $(".stage").inert = true;
    $("#note").textContent = "实时预览中，卡片宽度会适应可用空间。";
  }
  function finish(save) {
    const next = {
      title: d.title,
      color: d.color,
      width: d.width,
      n: Number(f.duration.value),
    };
    const changes = [];
    if (next.title !== base.title)
      changes.push("标题改为「" + next.title + "」");
    if (next.color !== base.color) changes.push("调整折线颜色");
    if (next.n !== base.n) changes.push("默认近 " + next.n + " 天");
    if (next.width !== (base.width || 560))
      changes.push("卡片宽度 " + next.width + " px");
    disabled.forEach((key) => ($(key).inert = false));
    if (save && changes.length) {
      rounds.push({
        ...next,
        text: "手动调整画布",
        reply: "已基于版本 " + version(selected) + " 保存画布修改。",
        label: changes.join("，"),
      });
      selected = rounds.length - 1;
      const device = phone,
        theme = dark;
      work();
      phone = device;
      dark = theme;
      preview();
    } else {
      Object.assign(d, original);
      mode = prior.mode;
      days = prior.days;
      right();
    }
    $("#editCanvas").focus({ preventScroll: true });
  }
  bar.oninput = update;
  bar.onsubmit = (e) => {
    e.preventDefault();
    finish(true);
  };
  bar.querySelector("button").onclick = () => finish(false);
  bar.onkeydown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      finish(false);
    }
  };
  update();
  f.heading.select();
}
