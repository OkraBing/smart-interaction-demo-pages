/* 未登录态：退出登录或登录过期后显示登录页，盖住配置端。纯前端演示，任意邮箱和密码都能登录。 */
(function () {
  var KEY = "sia-auth";
  var state = null;
  try { state = localStorage.getItem(KEY); } catch (e) {}
  var qs = new URLSearchParams(location.search);
  if (qs.get("auth") === "expired") state = "expired";
  if (qs.get("auth") === "out") state = "out";
  // Tricky R8：多开标签页时，别的标签退出 / 过期就锁住本页；别的标签登录了就解开
  window.addEventListener("storage", function (e) {
    if (e.key !== KEY) return;
    var locked = state === "out" || state === "expired";
    var nowLocked = e.newValue === "out" || e.newValue === "expired";
    if (locked !== nowLocked) location.reload();
  });
  if (state !== "out" && state !== "expired") return;

  // 2026-12-14 用户定：未登录也能先体验对话——只开放对话体验，只能点示例问题
  var GUEST = "sia-guest";
  var guest = false;
  try { guest = sessionStorage.getItem(GUEST) === "1"; } catch (e) {}
  window.__siaLogin = function () {
    try { sessionStorage.removeItem(GUEST); } catch (e) {}
    location.replace(location.pathname + location.search);
  };
  if (guest) {
    if (!/^#\/try(\/|$)/.test(location.hash)) location.replace(location.pathname + location.search + "#/try");
    window.addEventListener("hashchange", function () {
      if (!/^#\/try(\/|$)/.test(location.hash)) location.replace(location.pathname + location.search + "#/try");
    });
    document.documentElement.classList.add("guest");
    var gcss = "html.guest #nav{display:none}html.guest .shell{flex-direction:column}" +
      ".guest-bar{flex:none;display:flex;align-items:center;gap:var(--s3);height:48px;padding:0 var(--s5);background:var(--panel);border-bottom:1px solid var(--line);font-family:var(--font);font-size:var(--fs-13);color:var(--t2)}" +
      ".guest-bar img{width:22px;height:22px;display:block}.guest-bar b{color:var(--t1);font-size:var(--fs-14);font-weight:600}.guest-bar .sp{flex:1}" +
      ".guest-bar button{height:var(--h-sm,28px);padding:0 var(--s3);border:0;border-radius:var(--rc);background:var(--blue);color:var(--t-inv);font:inherit;font-weight:500;cursor:pointer}.guest-bar button:hover{background:var(--blue-h)}";
    var mountGuest = function () {
      var st = document.createElement("style"); st.textContent = gcss; document.head.appendChild(st);
      var bar = document.createElement("div"); bar.className = "guest-bar"; bar.setAttribute("role", "banner");
      var img = document.createElement("img"); img.src = "../app/img/logo.svg"; img.alt = "";
      var name = document.createElement("b"); name.textContent = "智能交互助手";
      var tip = document.createElement("span"); tip.textContent = "未登录 · 示例体验";
      var sp = document.createElement("span"); sp.className = "sp";
      var btn = document.createElement("button"); btn.type = "button"; btn.textContent = "登录"; btn.onclick = window.__siaLogin;
      bar.append(img, name, tip, sp, btn);
      var shell = document.querySelector(".shell"); shell ? shell.prepend(bar) : document.body.prepend(bar);
    };
    if (document.body) mountGuest(); else document.addEventListener("DOMContentLoaded", mountGuest);
    return;
  }

  var css = [
    "html.auth-locked,html.auth-locked body{overflow:hidden}",
    "html.auth-locked .shell{visibility:hidden}",
    ".auth{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:max(var(--s8),14vh) var(--s4) var(--s8);background:var(--bg);font-family:var(--font);color:var(--t1);overflow:auto}",
    ".auth-brand{display:flex;align-items:center;gap:var(--s3);margin-bottom:var(--s6)}",
    ".auth-brand img{width:36px;height:36px;display:block}",
    ".auth-brand b{display:block;font-size:var(--fs-16);line-height:1.3}",
    ".auth-brand small{display:block;font-size:var(--fs-12);color:var(--t3)}",
    ".auth-card{width:100%;max-width:400px;background:var(--panel);border:1px solid var(--line);border-radius:var(--r-lg);box-shadow:var(--sh-in);padding:var(--s8)}",
    ".auth-card h1{margin:0 0 var(--s6);font-size:var(--fs-20);line-height:1.3;font-weight:600}",
    ".auth-note{display:flex;gap:var(--s2);align-items:flex-start;margin:calc(var(--s2) * -1) 0 var(--s5);padding:var(--s2) var(--s3);border-radius:var(--rc);font-size:var(--fs-13);line-height:var(--lh-tight)}",
    ".auth-note.info{background:var(--blue-w);color:var(--blue-a)}",
    ".auth-note.warn{background:var(--amber-w);color:var(--amber)}",
    ".auth-field{margin-bottom:var(--s5)}",
    ".auth-field label{display:block;margin-bottom:var(--s2);font-size:var(--fs-13);font-weight:500;color:var(--t2)}",
    ".auth-field input{box-sizing:border-box;width:100%;height:var(--h-lg);padding:0 var(--s3);border:1px solid var(--u-ctl-bd);border-radius:var(--rc);font:inherit;font-size:var(--fs-14);color:var(--t1);background:var(--panel);outline:none;transition:border-color var(--d1),box-shadow var(--d1)}",
    ".auth-field input:hover{border-color:var(--u-ctl-bd-h)}",
    ".auth-field input:focus{border-color:var(--blue);box-shadow:var(--ring)}",
    ".auth-field.err input{border-color:var(--red-s)}",
    ".auth-field.err input:focus{box-shadow:var(--ring-err)}",
    ".auth-err{min-height:0;margin-top:var(--s1);font-size:var(--fs-12);color:var(--red)}",
    ".auth-err:empty{display:none}",
    ".auth-pw{position:relative}",
    ".auth-pw input{padding-right:56px}",
    ".auth-eye{position:absolute;right:var(--s2);top:50%;transform:translateY(-50%);border:0;background:none;padding:var(--s1) var(--s2);font:inherit;font-size:var(--fs-12);color:var(--t3);cursor:pointer;border-radius:var(--r-xs)}",
    ".auth-eye:hover{color:var(--t1);background:var(--hover)}",
    ".auth-submit{width:100%;height:var(--h-lg);margin-top:var(--s2);border:0;border-radius:var(--rc);background:var(--blue);color:var(--t-inv);font:inherit;font-size:var(--fs-14);font-weight:500;cursor:pointer;transition:background var(--d1)}",
    ".auth-submit:hover{background:var(--blue-h)}",
    ".auth-submit:focus-visible{outline:none;box-shadow:var(--ring)}",
    ".auth-submit[disabled]{opacity:.6;cursor:default}",
    ".auth-try{width:100%;max-width:400px;height:var(--h-lg);margin-top:var(--s3);border:1px solid var(--u-ctl-bd);border-radius:var(--rc);background:var(--panel);color:var(--t1);font:inherit;font-size:var(--fs-14);cursor:pointer}",
    ".auth-try:hover{border-color:var(--u-ctl-bd-h);background:var(--hover)}",
    ".auth-foot{margin-top:var(--s5);font-size:var(--fs-12);color:var(--t3);text-align:center}"
  ].join("");

  var LAST = "sia-auth-email";
  var lastEmail = "";
  try { lastEmail = localStorage.getItem(LAST) || ""; } catch (e) {}

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) {
      if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    }
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }

  function mount() {
    document.documentElement.classList.add("auth-locked");
    document.title = "登录 · 智能交互助手";
    var style = el("style", { text: css });
    document.head.appendChild(style);

    var note = state === "expired"
      ? el("div", { class: "auth-note warn", role: "status", text: "登录已过期，请重新登录" })
      : el("div", { class: "auth-note info", role: "status", text: "你已退出登录" });

    var email = el("input", { id: "auth-email", type: "email", name: "email", autocomplete: "username", placeholder: "name@company.com", spellcheck: "false" });
    email.value = lastEmail;
    var emailErr = el("div", { class: "auth-err", id: "auth-email-err", "aria-live": "polite" });
    var emailField = el("div", { class: "auth-field" }, [el("label", { for: "auth-email", text: "邮箱" }), email, emailErr]);

    var pw = el("input", { id: "auth-pw", type: "password", name: "password", autocomplete: "current-password" });
    var eye = el("button", { class: "auth-eye", type: "button", "aria-controls": "auth-pw", text: "显示" });
    eye.addEventListener("click", function () {
      var show = pw.type === "password";
      pw.type = show ? "text" : "password";
      eye.textContent = show ? "隐藏" : "显示";
      pw.focus();
    });
    var pwErr = el("div", { class: "auth-err", id: "auth-pw-err", "aria-live": "polite" });
    var pwField = el("div", { class: "auth-field" }, [el("label", { for: "auth-pw", text: "密码" }), el("div", { class: "auth-pw" }, [pw, eye]), pwErr]);

    var submit = el("button", { class: "auth-submit", type: "submit", text: "登录" });
    var form = el("form", { class: "auth-card", novalidate: "" }, [el("h1", { text: "登录" }), note, emailField, pwField, submit]);

    function setErr(field, box, input, msg) {
      field.classList.toggle("err", !!msg);
      box.textContent = msg || "";
      if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
      input.setAttribute("aria-describedby", box.id);
    }
    email.addEventListener("input", function () { setErr(emailField, emailErr, email, ""); });
    pw.addEventListener("input", function () { setErr(pwField, pwErr, pw, ""); });

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var v = email.value.trim();
      var eMsg = !v ? "请输入邮箱" : (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "邮箱格式不对");
      var pMsg = pw.value ? "" : "请输入密码";
      setErr(emailField, emailErr, email, eMsg);
      setErr(pwField, pwErr, pw, pMsg);
      if (eMsg) { email.focus(); return; }
      if (pMsg) { pw.focus(); return; }
      submit.disabled = true;
      setTimeout(function () {
        try {
          localStorage.removeItem(KEY);
          localStorage.setItem(LAST, v);
          sessionStorage.removeItem(GUEST);
        } catch (e) {}
        var url = new URL(location.href);
        url.searchParams.delete("auth");
        location.replace(url.toString());
        if (url.toString() === location.href) location.reload();
      }, 500);
    });

    var tryBtn = el("button", { class: "auth-try", type: "button", text: "不登录，先体验" });
    tryBtn.addEventListener("click", function () {
      try { sessionStorage.setItem(GUEST, "1"); } catch (e) {}
      location.replace(location.pathname + location.search + "#/try");
      location.reload();
    });
    var wrap = el("div", { class: "auth", role: "main" }, [
      el("div", { class: "auth-brand" }, [
        el("img", { src: "../app/img/logo.svg", alt: "" }),
        el("div", {}, [el("b", { text: "智能交互助手" }), el("small", { text: "配置端" })])
      ]),
      form,
      tryBtn,
      el("div", { class: "auth-foot", text: "还没有账号，请联系管理员开通" })
    ]);
    document.body.appendChild(wrap);
    (lastEmail ? pw : email).focus();

    // 配置端脚本加载后会改标题，这里保持登录页标题
    new MutationObserver(function () {
      if (document.title !== "登录 · 智能交互助手") document.title = "登录 · 智能交互助手";
    }).observe(document.querySelector("title"), { childList: true });
  }

  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
