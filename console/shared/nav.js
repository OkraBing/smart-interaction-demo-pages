// 设计页的左侧主导航：和配置端主导航同一份结构、图标和顺序
(() => {
  const S = (inner) => `<svg viewBox="0 0 24 24" class="i" aria-hidden="true">${inner}</svg>`;
  const IC = {
    try: S('<path class="d" d="M12 3.5c.6 3.9 2.6 5.9 6.5 6.5-3.9.6-5.9 2.6-6.5 6.5-.6-3.9-2.6-5.9-6.5-6.5 3.9-.6 5.9-2.6 6.5-6.5z"/><path d="M12 3.5c.6 3.9 2.6 5.9 6.5 6.5-3.9.6-5.9 2.6-6.5 6.5-.6-3.9-2.6-5.9-6.5-6.5 3.9-.6 5.9-2.6 6.5-6.5zM18.5 16v4M16.5 18h4"/>'),
    library: S('<path class="d" d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8z"/><path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8zM3.5 12.2l8.5 4.5 8.5-4.5M3.5 16.2l8.5 4.3 8.5-4.3"/>'),
    themes: S('<path class="d" d="M12 3.5a8.5 8.5 0 1 0 0 17c1 0 1.6-.8 1.6-1.6 0-1-.8-1.3-.8-2.1 0-.9.7-1.6 1.6-1.6h2.1a4 4 0 0 0 4-4c0-4.4-3.8-7.7-8.5-7.7z"/><path d="M12 3.5a8.5 8.5 0 1 0 0 17c1 0 1.6-.8 1.6-1.6 0-1-.8-1.3-.8-2.1 0-.9.7-1.6 1.6-1.6h2.1a4 4 0 0 0 4-4c0-4.4-3.8-7.7-8.5-7.7z"/><circle cx="7.8" cy="11.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="10" cy="7.6" r="1.1" fill="currentColor" stroke="none"/><circle cx="14.6" cy="7.8" r="1.1" fill="currentColor" stroke="none"/>'),
    effect: S('<rect class="d" x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 16v-3M12 16V8M16 16v-5.5"/>'),
    payloads: S('<path class="d" d="M3.5 13h5l1.3 2.5h4.4l1.3-2.5h5V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z"/><path d="M3.5 13h5l1.3 2.5h4.4l1.3-2.5h5M3.5 13l2.2-6.6A2 2 0 0 1 7.6 5h8.8a2 2 0 0 1 1.9 1.4l2.2 6.6V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18z"/>'),
    policies: S('<circle class="d" cx="6" cy="18" r="2.5"/><circle class="d" cx="18" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>'),
    routing: S('<circle class="d" cx="6" cy="6" r="2.2"/><circle class="d" cx="6" cy="18" r="2.2"/><circle cx="6" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/><path d="M6 8.2v7.6M11 6h9M11 12h6M11 18h9"/>'),
    "builtin/browse": S('<path class="d" d="M12 6.5c-2-1.6-4.6-2.2-8-2v13c3.4-.2 6 .4 8 2 2-1.6 4.6-2.2 8-2v-13c-3.4-.2-6 .4-8 2z"/><path d="M12 6.5c-2-1.6-4.6-2.2-8-2v13c3.4-.2 6 .4 8 2 2-1.6 4.6-2.2 8-2v-13c-3.4-.2-6 .4-8 2zM12 6.5v13"/>'),
    models: S('<rect class="d" x="6" y="6" width="12" height="12" rx="3"/><rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9.5 3v3M14.5 3v3M9.5 18v3M14.5 18v3M3 9.5h3M3 14.5h3M18 9.5h3M18 14.5h3M10 10h4v4h-4z"/>'),
    profiles: S('<path d="M4 7h8.5M17.5 7H20M4 17h2.5M11.5 17H20"/><circle class="d" cx="15" cy="7" r="2.5"/><circle class="d" cx="9" cy="17" r="2.5"/><circle cx="15" cy="7" r="2.5"/><circle cx="9" cy="17" r="2.5"/>'),
    products: S('<path d="M9 3.5v4M15 3.5v4"/><path class="d" d="M6.5 7.5h11V11a5.5 5.5 0 0 1-11 0z"/><path d="M6.5 7.5h11V11a5.5 5.5 0 0 1-11 0zM12 16.5v4"/>'),
  };
  const NAV = [
    ["智能对话", [["try", "对话体验"]]],
    ["智能交互", [["library", "交互组件"], ["themes", "风格主题"], ["effect", "数据分析"], ["payloads", "回传数据"]]],
    ["智能路由", [["policies", "路由策略"], ["routing", "智能路由分析"]]],
    ["系统设置", [["models", "模型管理"], ["profiles", "模型画像"], ["products", "Agent 管理"], ["builtin/browse", "基础组件"]]],
  ];
  const css = `.design-nav{display:flex;flex-direction:column}
.design-nav .nav-row{display:flex!important;align-items:center;gap:10px;height:36px;padding:0 12px!important;border-radius:8px;font-size:13px;color:#151922;text-decoration:none}
.design-nav .nav-row .i{width:16px;height:16px;flex:none;fill:none;stroke:#667085;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}
.design-nav .nav-row .i .d{fill:currentColor;fill-opacity:.1;stroke:none}
.design-nav .nav-row[aria-current="page"]{background:#EEF2FD;color:#2E4CB0;font-weight:600}
.design-nav .nav-row[aria-current="page"] .i{stroke:#2E4CB0;color:#2E4CB0}
.design-nav .tp{margin:16px 0 2px!important;padding:0 12px;font-size:12px;color:#667085}
.design-nav a.brand{text-decoration:none;color:inherit;cursor:pointer;border-radius:8px}.design-nav a.brand:hover{background:#F2F4F7}
.design-nav .nav-user{margin-top:auto;display:flex;align-items:center;gap:10px;padding:10px 12px;border-top:1px solid #E4E7EC}
.design-nav .nav-user .av{width:28px;height:28px;border-radius:50%;background:#EEF0F4;display:grid;place-items:center;font-size:12px;font-weight:600;color:#344054}
.design-nav .nav-user b{display:block;font-size:13px}.design-nav .nav-user small{font-size:11px;color:#667085}`;
  const mount = () => {
    const nav = document.querySelector(".design-nav");
    if (!nav) return;
    const cur = nav.dataset.current || "library";
    // 2026-12-11 用户定：点左上角 logo 回首页
    const b0 = nav.querySelector(".brand");
    const brand = b0 ? `<a class="brand" href="../#/home" aria-label="回到首页" title="回到首页">${b0.innerHTML}</a>` : "";
    nav.innerHTML = brand + NAV.map(([g, rows]) => `<div class="tp">${g}</div>` + rows.map(([k, t]) =>
      `<a class="nav-row" href="../#/${k}"${k === cur ? ' aria-current="page"' : ""}>${IC[k]}<span>${t}</span></a>`).join("")).join("") +
      `<div class="nav-user"><span class="av">Z</span><div><b>ZHANG</b><small>用户账户</small></div></div>`;
    const st = document.createElement("style"); st.textContent = css; document.head.append(st);
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", mount) : mount();
})();
