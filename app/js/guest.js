// 未登录态：对话体验 + 右上角登录。
// 状态存在 localStorage「sia-auth」：out = 未登录。地址带 ?guest=1 时进入未登录态。
import { el as o, I as C, dialog, toast } from "./core.js?v=mx8rdqrp-106";

const KEY = "sia-auth";
const CONVS = "sia-guest-convs";
export const GUEST_LIMIT = 5; // 未登录时每个对话最多发几轮

(() => {
  const q = new URLSearchParams(location.search);
  if (q.has("guest")) {
    localStorage.setItem(KEY, "out");
    q.delete("guest");
    const s = q.toString();
    history.replaceState(null, "", location.pathname + (s ? "?" + s : "") + location.hash);
  }
})();

export const isGuest = () =>
  localStorage.getItem(KEY) === "out" && !new URLSearchParams(location.search).get("product");

export function logout() {
  localStorage.setItem(KEY, "out");
  sessionStorage.removeItem(CONVS);
  location.hash = "#/new";
  location.reload();
}

const guestConvs = () => {
  try { return JSON.parse(sessionStorage.getItem(CONVS) || "[]"); } catch { return []; }
};
const addConv = (id) => {
  const l = guestConvs();
  if (!l.includes(id)) sessionStorage.setItem(CONVS, JSON.stringify([...l, id]));
};

// 未登录时只能看自己刚开的对话；全部对话、别人的对话一律回到新对话
export function guardRoute(route) {
  if (!isGuest()) return true;
  if (route.name === "new") return true;
  if (route.name === "c" && guestConvs().includes(route.params[0])) return true;
  if (route.name === "c" && sessionStorage.getItem("pending:" + route.params[0])) {
    addConv(route.params[0]);
    return true;
  }
  history.replaceState(null, "", "#/new");
  return false;
}

// ---------- 登录 ----------
export async function openLogin(reason) {
  let sent = 0, timer = null;
  const phone = o("input.in", { type: "tel", inputmode: "numeric", maxlength: 11, placeholder: "11 位手机号", autocomplete: "tel" });
  const code = o("input.in", { inputmode: "numeric", maxlength: 6, placeholder: "6 位验证码", autocomplete: "one-time-code" });
  const send = o("button.btn.gl-code", { type: "button" }, "获取验证码");
  const agree = o("input", { type: "checkbox" });
  const tick = () => {
    const left = 60 - Math.floor((Date.now() - sent) / 1000);
    if (left <= 0) { clearInterval(timer); send.disabled = false; send.textContent = "重新获取"; return; }
    send.textContent = `${left} 秒后重新获取`;
  };
  send.onclick = () => {
    if (!/^1\d{10}$/.test(phone.value)) { toast("请输入 11 位手机号", { error: true }); phone.focus(); return; }
    sent = Date.now(); send.disabled = true; tick(); timer = setInterval(tick, 1000);
    toast("验证码已发送");
    code.focus();
  };
  const body = o("div.cb-form.gl-form", {}, [
    reason ? o("p.gl-reason", {}, reason) : null,
    o("div.field", {}, [o("label.req", {}, "手机号"), phone, o("div.help", {}, "未注册的手机号验证后自动注册")]),
    o("div.field", {}, [o("label.req", {}, "验证码"), o("div.gl-coderow", {}, [code, send])]),
    o("label.gl-agree", {}, [agree, o("span", {}, ["我已阅读并同意", o("a", { href: "javascript:void 0" }, "《服务协议》"), "和", o("a", { href: "javascript:void 0" }, "《隐私政策》")])]),
  ]);
  const ok = await dialog({
    title: "登录",
    okText: "登录",
    body,
    onOk: async () => {
      if (!/^1\d{10}$/.test(phone.value)) { const e = new Error("请输入 11 位手机号"); e.field = phone; throw e; }
      if (!/^\d{6}$/.test(code.value)) { const e = new Error("请输入 6 位验证码"); e.field = code; throw e; }
      if (!agree.checked) throw new Error("请先阅读并同意服务协议和隐私政策");
      await new Promise((r) => setTimeout(r, 400));
      return true;
    },
  });
  clearInterval(timer);
  if (ok) {
    localStorage.setItem(KEY, "in");
    sessionStorage.removeItem(CONVS);
    sessionStorage.setItem("sia-just-login", "1");
    location.reload();
  }
}

// ---------- 页面外壳 ----------
const PREVIEW = {
  // 套餐推荐：三档套餐，中间一档推荐
  layers: `<svg viewBox="0 0 120 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-opacity=".28"><rect x="2" y="10" width="36" height="48" rx="4"/><rect x="82" y="10" width="36" height="48" rx="4"/></g><rect x="42" y="4" width="36" height="56" rx="4" fill="var(--blue)" fill-opacity=".12" stroke="var(--blue)"/><g fill="currentColor" fill-opacity=".35"><rect x="8" y="18" width="16" height="4" rx="2"/><rect x="88" y="18" width="16" height="4" rx="2"/><rect x="8" y="28" width="24" height="3" rx="1.5" fill-opacity=".18"/><rect x="88" y="28" width="24" height="3" rx="1.5" fill-opacity=".18"/></g><rect x="48" y="12" width="18" height="4" rx="2" fill="var(--blue)"/><rect x="48" y="22" width="24" height="3" rx="1.5" fill="var(--blue)" fill-opacity=".4"/><rect x="48" y="48" width="24" height="7" rx="3.5" fill="var(--blue)"/></svg>`,
  // 比价：一张小表，最优一行高亮
  list: `<svg viewBox="0 0 120 64" aria-hidden="true"><rect x="2" y="4" width="116" height="56" rx="4" fill="none" stroke="currentColor" stroke-opacity=".28"/><rect x="2" y="4" width="116" height="12" rx="4" fill="currentColor" fill-opacity=".08"/><rect x="3" y="30" width="114" height="12" fill="var(--blue)" fill-opacity=".12"/><g fill="currentColor" fill-opacity=".3"><rect x="10" y="8" width="20" height="4" rx="2"/><rect x="56" y="8" width="16" height="4" rx="2"/><rect x="90" y="8" width="16" height="4" rx="2"/><rect x="10" y="21" width="24" height="3" rx="1.5"/><rect x="56" y="21" width="14" height="3" rx="1.5"/><rect x="90" y="21" width="18" height="3" rx="1.5"/><rect x="10" y="49" width="20" height="3" rx="1.5"/><rect x="56" y="49" width="16" height="3" rx="1.5"/><rect x="90" y="49" width="14" height="3" rx="1.5"/></g><g fill="var(--blue)"><rect x="10" y="34.5" width="22" height="3" rx="1.5"/><rect x="56" y="34.5" width="12" height="3" rx="1.5"/><rect x="90" y="34.5" width="16" height="3" rx="1.5"/></g></svg>`,
  // 预约：日期格子 + 选中时段
  clock: `<svg viewBox="0 0 120 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-opacity=".28"><rect x="2" y="4" width="22" height="24" rx="4"/><rect x="26" y="4" width="22" height="24" rx="4"/><rect x="74" y="4" width="22" height="24" rx="4"/><rect x="98" y="4" width="20" height="24" rx="4"/><rect x="2" y="36" width="36" height="10" rx="5"/><rect x="82" y="36" width="36" height="10" rx="5"/></g><rect x="50" y="4" width="22" height="24" rx="4" fill="var(--blue)"/><rect x="42" y="36" width="36" height="10" rx="5" fill="var(--blue)" fill-opacity=".12" stroke="var(--blue)"/><g fill="currentColor" fill-opacity=".3"><rect x="8" y="13" width="10" height="6" rx="2"/><rect x="32" y="13" width="10" height="6" rx="2"/><rect x="80" y="13" width="10" height="6" rx="2"/><rect x="103" y="13" width="10" height="6" rx="2"/></g><rect x="56" y="13" width="10" height="6" rx="2" fill="#fff"/><rect x="2" y="52" width="116" height="8" rx="4" fill="currentColor" fill-opacity=".08"/></svg>`,
  // 柱状图
  chart: `<svg viewBox="0 0 120 64" aria-hidden="true"><path d="M4 58H116" stroke="currentColor" stroke-opacity=".28"/><g fill="currentColor" fill-opacity=".22"><rect x="10" y="34" width="12" height="24" rx="2"/><rect x="30" y="22" width="12" height="36" rx="2"/><rect x="70" y="28" width="12" height="30" rx="2"/><rect x="90" y="40" width="12" height="18" rx="2"/></g><rect x="50" y="8" width="12" height="50" rx="2" fill="var(--blue)"/></svg>`,
};

export function mountShell({ side, view, mtop, brandName, brandMark }) {
  document.body.classList.add("guest");
  side.hidden = true;
  if (mtop) mtop.hidden = true;
  const bar = o("header.gbar", {}, [
    o("a.gbar-brand", { href: "#/new", "aria-label": "回到首页" }, [brandMark(), o("b", {}, brandName())]),
    o("div.gbar-r", {}, [
      o("button.btn.p.gbar-login", { type: "button", onclick: () => openLogin() }, "登录"),
    ]),
  ]);
  view.before(bar);

  // 新对话页：示例问题带上卡片缩略图；对话页：超出轮数后锁输入框
  const decorate = () => {
    const quick = view.querySelector(".hero .quick");
    if (quick && !quick.classList.contains("gq")) {
      quick.classList.add("gq");
      view.querySelector(".hero .greet")?.after(o("p.gsub", {}, "回答会变成表格、图表和可以直接操作的卡片"));
      const keys = ["layers", "list", "clock", "chart"];
      for (const [i, b] of [...quick.querySelectorAll("button")].entries()) {
        b.querySelector("svg.i")?.remove();
        const pv = o("span.gq-pv");
        pv.innerHTML = PREVIEW[keys[i % 4]];
        b.prepend(pv);
      }
    }
    const msgs = view.querySelector(".msgs");
    const wrap = view.querySelector(".composer-wrap");
    if (msgs && wrap) {
      const n = msgs.querySelectorAll(":scope > .uwrap").length;
      const locked = n >= GUEST_LIMIT;
      wrap.classList.toggle("glock", locked);
      let gate = wrap.querySelector(".ggate");
      if (locked && !gate) {
        gate = o("div.ggate", {}, [
          o("span", {}, "登录后继续这个对话，对话记录会保留"),
          o("button.btn.p", { type: "button", onclick: () => openLogin("登录后继续这个对话") }, "登录"),
        ]);
        wrap.prepend(gate);
      } else if (!locked && gate) gate.remove();
    }
  };
  new MutationObserver(decorate).observe(view, { childList: true, subtree: true });
  decorate();
}

export function afterLogin() {
  if (sessionStorage.getItem("sia-just-login")) {
    sessionStorage.removeItem("sia-just-login");
    setTimeout(() => toast("已登录，刚才的对话已保存到对话列表"), 300);
  }
}

export const guestGreeting = () => "你好，我是智能交互助手";
