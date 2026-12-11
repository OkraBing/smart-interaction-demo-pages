// 预览的状态切换：只留「待点击 / 点击后 / 失败」；卡片里没有可点的东西（展示类）时整组隐藏。
// 新建时在真实卡片上模拟：点击后 = 点第一个选项或按钮；失败 = 再给出提交失败的提示。编辑时由 SiaEdit.preview 处理。
(() => {
  const canvas = document.getElementById('pv-canvas');
  if (!canvas) return;
  const seg = () => document.querySelector('.pv-toolbar .seg[aria-label="组件状态"]');
  const PICK = '[role=radio]:not([disabled]), [role=option], .opt:not([disabled]), .optrow:not([disabled]), .plan:not([disabled]), input[type=radio]:not([disabled]), input[type=checkbox]:not([disabled])';
  // 2026-12-11 Tricky：「点击后」按钮会变成禁用，判断有没有可交互元素时禁用的也算，否则会被切回「待点击」
  const ANY = PICK + ', button, input, select, textarea, a[href], [role=radio], [role=option]';
  let raf = 0;
  const sync = () => {
    raf = 0;
    const s = seg(); if (!s) return;
    const card = canvas.querySelector('.chat-bot') || canvas;
    const interactive = !!card.querySelector(ANY);
    const grp = s.closest('.pv-grp') || s;
    grp.hidden = !interactive;
    const cur = s.querySelector('button.on')?.dataset.state || 'default';
    if (!interactive && cur !== 'default') { s.querySelector('[data-state="default"]')?.click(); return; }
    if (window.SiaEdit?.active || cur === 'default') return;
    const root = card.querySelector('.builtin-page, .demo-surface, .comp-surface') || card;
    if (root.dataset.pvSim === cur) return;
    root.dataset.pvSim = cur;
    const target = root.querySelector(PICK) || root.querySelector('button:not([disabled])');
    target?.click();
    if (cur === 'failed' && !root.querySelector('.pv-fail')) {
      const p = document.createElement('p');
      p.className = 'pv-fail';
      p.textContent = '提交失败，请稍后重试';
      p.style.cssText = 'margin:8px 0 0;font-size:12.5px;color:var(--red,#D92D20)';
      root.append(p);
    }
  };
  new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(sync); }).observe(canvas, { childList: true, subtree: true });
  sync();
})();
// 卡片高度：从卡片顶部到屏幕底部，留出页头。页头高度变化（编辑提示条等）时重算
(() => {
  const grid = document.querySelector('.wb-grid'); if (!grid) return;
  const set = () => { const top = grid.getBoundingClientRect().top + window.scrollY; document.documentElement.style.setProperty('--wb-top', Math.max(0, Math.round(top)) + 'px'); };
  set(); addEventListener('resize', set); new ResizeObserver(set).observe(document.querySelector('.wizard-head') || document.body);
})();
// 深色预览：组件本身也换成深色（文字、边框、选项、按钮、输入框），不只是底色变深
(() => {
  if (document.getElementById('pv-dark-css')) return;
  const st = document.createElement('style');
  st.id = 'pv-dark-css';
  st.textContent = `
  #pv-canvas.dark { --panel:#17181D; --surface:#17181D; --soft:#1F2127; --sunken:#1F2127; --bg:#101115; --page_bg:#101115;
    --line:#2C2F37; --line2:#3A3F4A; --border:#2C2F37; --t1:#ECEDF2; --t2:#B5B9C6; --t3:#9AA0B0; --t4:#7C8394; --text:#ECEDF2; --text-2:#B5B9C6; --text-3:#9AA0B0;
    --blue:#8FA4F5; --blue-a:#AFC0FF; --blue-w:#232A45; --blue-b:#33406A; --primary:#8FA4F5; --primary_weak:#232A45; --pv-accent:#8FA4F5;
    --green:#3FB97A; --green-w:#16301F; --amber:#E0A43A; --amber-w:#33270F; --red:#F0645F; --red-w:#3A1A1A; --violet-w:#2A2442; --violet-t:#B7A8FF; color:#ECEDF2; }
  #pv-canvas.dark .demo-surface, #pv-canvas.dark .comp-surface, #pv-canvas.dark .cv-card, #pv-canvas.dark .builtin-page, #pv-canvas.dark .card,
  #pv-canvas.dark .cc, #pv-canvas.dark [class*="card"]:not(.chat-user) { background-color:#17181D !important; border-color:#2C2F37 !important; color:#ECEDF2; }
  #pv-canvas.dark .chat-bot, #pv-canvas.dark .chat-bot-txt { color:#B5B9C6; }
  #pv-canvas.dark input, #pv-canvas.dark select, #pv-canvas.dark textarea { background:#1B1D22 !important; color:#ECEDF2 !important; border-color:#3A3F4A !important; }
  #pv-canvas.dark input::placeholder, #pv-canvas.dark textarea::placeholder { color:#7C8394; }
  #pv-canvas.dark button:not(.p):not([class*="primary"]), #pv-canvas.dark .btn:not(.p) { background:#1F2127 !important; color:#ECEDF2 !important; border-color:#3A3F4A !important; }
  #pv-canvas.dark .btn.p, #pv-canvas.dark button.p, #pv-canvas.dark [class*="primary"] { background:#8FA4F5 !important; border-color:#8FA4F5 !important; color:#0F1116 !important; }
  #pv-canvas.dark .opt, #pv-canvas.dark .optrow, #pv-canvas.dark .opt-item, #pv-canvas.dark .plan { background:#1B1D22 !important; border-color:#3A3F4A !important; color:#ECEDF2 !important; }
  #pv-canvas.dark .opt.on, #pv-canvas.dark .optrow.on, #pv-canvas.dark .opt-item.on, #pv-canvas.dark .plan.on, #pv-canvas.dark .sel, #pv-canvas.dark [aria-checked="true"] { background:#232A45 !important; border-color:#8FA4F5 !important; color:#AFC0FF !important; }
  #pv-canvas.dark table, #pv-canvas.dark th, #pv-canvas.dark td { border-color:#2C2F37 !important; color:#ECEDF2; }
  #pv-canvas.dark th { background:#1F2127 !important; color:#B5B9C6 !important; }
  #pv-canvas.dark .muted, #pv-canvas.dark small { color:#9AA0B0; }
  #pv-canvas.dark [style*="background:#f" i], #pv-canvas.dark [style*="background: #f" i], #pv-canvas.dark [style*="background:#e" i], #pv-canvas.dark [style*="background: #e" i], #pv-canvas.dark [style*="background:rgba(37,99,235" i] { background:#1F2A44 !important; color:#C9D4FF !important; border-color:#33406A !important; }
  #pv-canvas.dark svg [fill="#fff"], #pv-canvas.dark svg [fill="#FFFFFF"] { fill:#17181D; }
  `;
  document.head.append(st);
})();
// 卡片底部和页面底部留白一致，整页不再多滚一点
(() => { const wp = document.querySelector('.wizard-page'); if (!wp) return; const pb = parseFloat(getComputedStyle(wp).paddingBottom) || 0; document.documentElement.style.setProperty('--wb-pb', pb + 'px'); })();
