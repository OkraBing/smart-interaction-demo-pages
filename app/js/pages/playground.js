// 智能对话（2026-12-04 用户定）：把用户端的对话助手放进配置端，开发可以像 playground 一样边配边试。
// 三栏：配置端导航｜对话历史｜对话流（复用用户端的对话页）；对话流标题栏右上角列出这段对话里的文件（上传的、生成的）。
import { api, el, clear, I, toast, prompt, confirm, menu, go, when, dialog, seg, siteUrl, copyText, curProductId } from '../core.js?v=mx8rdqrp-309';
import { renderInstance, applyStyle } from '../cards.js?v=mx8rdqrp-309';
import { echoOK, echoNorm, echoBaseline } from '../echo.js?v=mx8rdqrp-309-mx8rdqrp-6';
import { newChat, conversation, changed, exportConv, chatHooks, darkShell } from './chat.js?v=mx8rdqrp-309';
import { mockAnswer } from '../mock/script.js?v=mx8rdqrp-309-mx8rdqrp-6b';

let q = '', convs = [];

export async function playground(view, params) {
  const id = params[0] || null;
  const list = el('div.pg-list', { role: 'list' });
  const search = el('input.in', { type: 'search', placeholder: '搜索对话', 'aria-label': '搜索对话', value: q });
  let t = 0; search.oninput = () => { clearTimeout(t); t = setTimeout(() => { q = search.value.trim(); load(); }, 200); };
  const hist = el('aside.pg-hist', { 'aria-label': '对话历史' }, [
    el('div.pg-hh', {}, [el('b', {}, '对话历史'), el('button.btn.p.s', { type: 'button', onclick: () => go('chat') }, [I('plus'), '新建对话'])]),
    el('div.search.pg-search', {}, [I('search'), search]), list]);
  const main = el('div.pg-main');
  clear(view, el('div.pg', {}, [hist, main]));

  const row = c => {
    const more = el('button.ib.s', { type: 'button', 'aria-label': `「${c.title}」的更多操作`, onclick: e => { e.preventDefault(); e.stopPropagation(); itemMenu(more, c); } }, I('more'));
    return el('a.pg-item' + (c.id === id ? '.on' : ''), { href: '#/chat/' + c.id, role: 'listitem', title: c.title, 'aria-current': c.id === id ? 'page' : null }, [
      el('span.pg-t', {}, [c.pinned ? I('pin') : null, el('span', {}, c.title)]), el('span.pg-d', {}, when(c.updated_at)), more]);
  };
  async function load() {
    try { const r = await api(`/api/v2/conversations?limit=200${q ? '&q=' + encodeURIComponent(q) : ''}`); convs = r.conversations || []; } catch (e) { clear(list, el('div.pg-empty', {}, e.message)); return; }
    if (!convs.length) { clear(list, el('div.pg-empty', {}, q ? `没有找到「${q}」` : '还没有对话')); return; }
    const pinned = convs.filter(c => c.pinned), rest = convs.filter(c => !c.pinned);
    clear(list, pinned.length ? el('div.pg-g', {}, '置顶') : null, ...pinned.map(row), pinned.length && rest.length ? el('div.pg-g', {}, '最近') : null, ...rest.map(row));
    list.querySelector('.pg-item.on')?.scrollIntoView({ block: 'nearest' });
  }
  function itemMenu(anchor, c) {
    menu(anchor, [
      { label: '重命名', icon: 'edit', onClick: async () => { const v = await prompt('重命名对话', { value: c.title, max: 30, validate: x => (!x ? '标题不能为空' : '') }); if (v) { await api(`/api/v2/conversations/${c.id}`, { method: 'PATCH', body: { title: v } }); changed({ id: c.id }); } } },
      { label: c.pinned ? '取消置顶' : '置顶', icon: 'pin', onClick: async () => { await api(`/api/v2/conversations/${c.id}`, { method: 'PATCH', body: { pinned: !c.pinned } }); changed({ id: c.id }); } },
      { label: '导出 Markdown', icon: 'export', onClick: async () => exportConv(await api(`/api/v2/conversations/${c.id}`), 'md') },
      '-', { label: '删除', icon: 'trash', danger: true, onClick: async () => {
        if (!(await confirm(`删除「${c.title}」？`, '对话和卡片里提交的内容会一起删除，不能恢复。', { okText: '删除对话', danger: true }))) return;
        await api(`/api/v2/conversations/${c.id}`, { method: 'DELETE' }); toast('对话已删除'); if (c.id === id) go('chat'); else changed({ deleted: c.id });
      } },
    ], { align: 'right' });
  }
  const onChanged = () => load();
  addEventListener('conv:changed', onChanged);
  load();

  // 右上角：这段对话里的文件
  chatHooks.topActs = getData => { const d = getData(), files = d ? filesOf(d) : [];
    const b = el('button.btn.s.pg-files', { type: 'button', 'aria-haspopup': 'menu', 'data-tip': '这段对话里上传和生成的文件', onclick: () => openFiles(b, getData()) }, [I('doc'), '文件', files.length ? el('span.n', {}, String(files.length)) : null]);
    return b; };
  const stop = id ? await conversation(main, [id]) : await newChat(main);
  return () => { removeEventListener('conv:changed', onChanged); chatHooks.topActs = null; if (typeof stop === 'function') stop(); darkShell(null); document.body.style.backgroundColor = ''; document.body.style.colorScheme = ''; };
}

// 文件产出物：上传的图片和附件；生成的有数据表（CSV）、卡片收集到的内容（JSON）和整段对话记录（Markdown）
function filesOf(d) {
  const out = [], seen = new Set(), add = f => { if (seen.has(f.key)) return; seen.add(f.key); out.push(f); };
  for (const m of d.messages || []) {
    if (m.role === 'user') {
      for (const im of m.images || []) add({ key: 'img:' + im.id, group: 'up', name: im.name || '图片', kind: '图片', get: async () => ({ url: (await api(`/api/v2/uploads/${encodeURIComponent(im.id)}`)).data_url }) });
      const re = /\[附件：([^\]（]+)[^\]]*\]\n([\s\S]*?)(?=\n\n\[附件：|$)/g; let x; const txt = m.text || '';
      while ((x = re.exec(txt))) { const name = x[1].trim(), body = x[2]; add({ key: 'att:' + m.id + name, group: 'up', name, kind: '附件', get: async () => ({ blob: new Blob([body], { type: 'text/plain;charset=utf-8' }), name: name.replace(/\.[^.]+$/, '') + '.txt' }) }); }
    }
    for (const i of m.instances || []) {
      const p = i.params || {}, title = p.title || i.component_name;
      if (i.renderer === 'table' && Array.isArray(p.columns) && Array.isArray(p.rows)) {
        const cell = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; }; // Tricky R9：表格内容来自模型输出，防 CSV 公式注入
        const csv = '﻿' + [p.columns, ...p.rows.map(r => (Array.isArray(r) ? r : p.columns.map(c => r[c])))].map(r => r.map(cell).join(',')).join('\n');
        add({ key: 'tbl:' + i.id, group: 'gen', name: `${title}.csv`, kind: '数据表', get: async () => ({ blob: new Blob([csv], { type: 'text/csv;charset=utf-8' }) }) });
      }
      if (i.values && i.state === 'submitted') add({ key: 'val:' + i.id, group: 'gen', name: `${title}-提交内容.json`, kind: i.component_name, get: async () => ({ blob: new Blob([JSON.stringify({ component_id: i.component_id, component: i.component_name, params: p, values: i.values }, null, 2)], { type: 'application/json' }) }) });
    }
  }
  if ((d.messages || []).length) add({ key: 'conv', group: 'gen', name: `${d.conversation?.title || '对话'}.md`, kind: '对话记录', get: null });
  return out;
}
async function save(f, d) {
  if (!f.get) { exportConv(d, 'md'); return; }
  try { const r = await f.get(); const a = el('a', { href: r.url || URL.createObjectURL(r.blob), download: r.name || f.name }); document.body.append(a); a.click(); a.remove(); toast(`已下载「${r.name || f.name}」`); } catch (e) { toast(e.message || '下载失败', { error: true }); }
}
function openFiles(anchor, d) {
  const files = d ? filesOf(d) : [], gen = files.filter(f => f.group === 'gen'), up = files.filter(f => f.group === 'up');
  if (!files.length) { menu(anchor, [{ header: '这段对话还没有文件' }], { align: 'right' }); return; }
  const item = f => ({ icon: f.group === 'up' ? 'doc' : 'export', label: f.name, hint: f.kind, onClick: () => save(f, d) });
  menu(anchor, [...(gen.length ? [{ header: `生成的 ${gen.length}` }, ...gen.map(item)] : []), ...(up.length ? [...(gen.length ? ['-'] : []), { header: `上传的 ${up.length}` }, ...up.map(item)] : [])], { align: 'right' });
}

// 对话体验（2026-12-04 用户定）：和「新建对话」并列的另一个入口，给客户体验产品用——只有一个对话，可以新建，但不留历史、没有文件列表
export async function trial(view, params) {
  const id = params[0] || null;
  const main = el('div.pg-main');
  // 2026-12-10 用户定：对话体验分两种模式，各自只出自己的内容——
  // 模型路由：路由策略选项 + 思考过程（COT），不出卡片；智能交互：卡片 + 组件详情，不出路由选项和思考过程
  const MODES = {
    route: { name: '模型路由', icon: 'route', desc: '选路由策略，看每个问题交给了哪个模型、为什么', title: '体验模型路由', sub: '选一个路由策略再提问，回答上方会列出意图识别、选中的模型和用时', placeholder: '问一个问题，看它被交给哪个模型',
      starters: [['code', '用 Python 写一个去重并保持顺序的函数'], ['edit', '帮我把这封催款邮件改得客气一点'], ['book', '解释一下什么是向量数据库'], ['list', '给我一份新人入职第一周的安排']] },
    ix: { name: '智能交互', icon: 'layers', desc: '看回答怎样变成可以直接操作的卡片，以及卡片用的是哪个组件', title: '体验智能交互', sub: '回答会变成表格、图表和可以直接操作的卡片，鼠标移到卡片上可以看组件详情', placeholder: '问一个需要选择、填写或确认的问题', noRoute: true,
      starters: [['layers', '预算 3 万以内，有什么客服系统套餐推荐'], ['list', '比较几家快递公司的报价和时效'], ['clock', '帮我预约下周上门安装'], ['chart', '把各地区订单量做成柱状图'], ['users', '下季度团建去哪，帮我发起个投票'], ['chart', '把近 8 周的营收做成趋势图']] },
  };
  const MODE_KEY = 'sia-try-mode';
  // 2026-12-14 用户定：未登录、或当前 Agent 还没配好路由策略和交互组件时，只能点示例问题（示例数据，最多 3 轮）；配好后可以自由提问
  const guest = document.documentElement.classList.contains('guest');
  const scopeId = (() => { const v = curProductId(); return v && v !== 'common' && v !== 'all' ? v : 'assistant'; })();
  let ready = { route: false, comps: 0, name: '' };
  if (!guest) try { ready = await api('/api/v2/trial/readiness?scope=' + encodeURIComponent(scopeId)); } catch {}
  const locked = guest || !(ready.route && ready.comps > 0), LIMIT = 3;
  const lockNote = () => {
    if (!locked) return null;
    if (guest) return el('div.try-lock', { role: 'note' }, el('span', {}, '登录后配好路由策略和交互组件，就可以问自己的问题'));
    const miss = [!ready.route ? ['路由策略', '#/policies'] : null, !ready.comps ? ['交互组件', '#/library'] : null].filter(Boolean);
    return el('div.try-lock', { role: 'note' }, [el('span', {}, `「${ready.name || '当前 Agent'}」还没配好${miss.map(x => x[0]).join('和')}，先用示例问题体验`), ...miss.map(([n, h]) => el('a.btn.s', { href: h }, `配置${n}`))]);
  };
  let mode = MODES[localStorage.getItem(MODE_KEY)] ? localStorage.getItem(MODE_KEY) : 'ix';
  const wrap = el('div.try-wrap'), segBox = el('span.try-mode');
  // 2026-12-14 敏鸣：两种能力不要藏在输入框里，直接在页头并列
  const drawMode = () => { wrap.dataset.mode = mode; clear(segBox, seg([['ix', MODES.ix.name], ['route', MODES.route.name]], mode, v => setMode(v))); };
  async function setMode(v, fresh = false) {
    if (v !== mode) { mode = v; localStorage.setItem(MODE_KEY, v); }
    drawMode();
    if (fresh || location.hash === '#/try') { if (location.hash === '#/try') await reset(); else go('try'); }
    else { pane = null; clear(foot); if (typeof stop === 'function') stop(); clear(main); stop = await conversation(main, [id]); } // 对话进行中切模式：同一段对话按新模式重新展示
  }
  // 2026-12-14 用户定：对话里补一个返回，回到对话体验首页
  const bar = el('div.try-bar', {}, [el('div.try-t', {}, [id ? el('button.ib.try-back', { type: 'button', 'aria-label': '返回对话体验首页', 'data-tip': '返回', onclick: () => go('try') }, I('left')) : null, el('b', {}, '对话体验')]), el('button.btn.s', { type: 'button', onclick: () => setMode(mode, true) }, [I('plus'), '新建对话'])]);
  clear(view, el('div.pg.pg-one', {}, [Object.assign(wrap, {}), null]));
  // 2026-12-14 用户定：提问后左右两个对话流——左边普通对话（示例数据），右边智能对话；去掉顶部对比条
  const plainBox = el('section.try-plain', { 'aria-label': '普通对话' }), smartHead = el('div.try-colh.smart');
  const smartBox = el('section.try-smart', {}, [smartHead, main]), body = el('div.try-body', {}, [plainBox, smartBox]);
  wrap.append(bar, body); drawMode();
  // 2026-12-14 用户定：右边每问一句，左边同步流式给出普通对话的回答（只回文字 / 固定模型），样式不同、形成对比
  let pane = null;
  const foot = el('div.try-foot'); wrap.append(foot);
  // 2026-12-15 用户定：输入框放在正中间、横跨两栏，一次发给两边
  const dock = () => { const cw = main.querySelector('.composer-wrap'); if (cw && body.classList.contains('split') && cw.parentElement !== foot) foot.replaceChildren(cw); };
  // 2026-12-15 用户定：每次出新 query，两栏都把这句话顶到最上面，回答在下面往下长
  const ro = new ResizeObserver(es => es.forEach(e => { const t = e.target, ms = t.classList.contains('msgs') ? t : t.querySelector(':scope > .msgs'); if (!ms) return; pinFix(ms); if (t !== ms) { const p = pinTarget(t, ms); if (p != null) t.scrollTop = p; } }));
  const watched = new WeakSet();
  function pinFix(ms) {
    const sc = ms?.parentElement; if (!sc) return;
    const us = ms.querySelectorAll(':scope > .uwrap'), last = us[us.length - 1];
    if (!last || us.length < 2) { ms.style.paddingBottom = ''; return; }
    const cur = parseFloat(ms.style.paddingBottom) || 0, below = ms.getBoundingClientRect().bottom - cur - last.getBoundingClientRect().top;
    const padB = parseFloat(getComputedStyle(sc).paddingBottom) || 0, sp = Math.max(0, Math.round(sc.clientHeight - below - padB - 16));
    if (Math.abs(sp - cur) > 1) ms.style.paddingBottom = sp + 'px';
  }
  const watch = ms => { if (ms && !watched.has(ms)) { watched.add(ms); ro.observe(ms); if (ms.parentElement) ro.observe(ms.parentElement); } };
  const toEnd = ms => { const sc = ms?.parentElement; if (sc) { pinFix(ms); sc.scrollTop = pinTarget(sc, ms) ?? sc.scrollHeight; } };
  function syncPane(d) {
    const cid = d.conversation?.id; if (!cid) return [];
    const typed = (d.messages || []).filter(m => m.role === 'user' && m.kind !== 'card_submit' && m.text);
    if (!typed.length) return typed;
    const fresh = Date.now() - Date.parse(d.conversation?.created_at || 0) < 20000;
    if (!pane || pane.cid !== cid || !pane.box.isConnected) {
      const p = plainCol(mode, typed[0].text.trim(), () => tryPrefill());
      pane = { cid, box: p.box, msgs: p.msgs, add: p.add, busy: p.busy, n: 0 };
      clear(plainBox, [el('div.try-colh', {}, [el('b', {}, '普通对话'), mode === 'route' ? el('span.try-tag.plain', {}, '单一模型') : el('span.try-tag.plain', {}, '纯文字')]), p.box]);
      clear(smartHead, [el('b', {}, '智能对话'), el('span.try-tag', {}, mode === 'route' ? '智能路由' : '智能交互')]);
      body.classList.add('split'); watch(p.msgs);
      while (pane.n < typed.length) { pane.add(typed[pane.n].text, plainReply(mode, typed[pane.n].text, pane.n), fresh); pane.n++; }
    } else {
      let grew = false;
      while (pane.n < typed.length) { pane.add(typed[pane.n].text, plainReply(mode, typed[pane.n].text, pane.n), true); pane.n++; grew = true; }
      if (grew) requestAnimationFrame(() => { toEnd(pane.msgs); toEnd(main.querySelector('.msgs')); });
    }
    dock(); watch(main.querySelector('.msgs'));
    return typed;
  }
  // 2026-12-15 用户定：示例对话里，上一轮回答完，输入框里自动填好下一句
  let lastTyped = [], smartBusy = false;
  const tryPrefill = () => prefill(lastTyped, smartBusy || !!pane?.busy());
  function prefill(typed, busy) {
    const sc = SCRIPTS[mode][typed[0]?.text?.trim()], next = sc?.[typed.length]?.[0], ta = foot.querySelector('textarea');
    if (!ta || busy || !next || ta.value.trim()) return;
    ta.value = next; ta.dispatchEvent(new Event('input', { bubbles: true }));
  }
  Object.assign(chatHooks, { pinTop: (sc, ms) => (body.classList.contains('split') ? pinTarget(sc, ms) : null), newBody: { trial: true }, openConv: cid => go('try/' + cid), goNew: () => setMode(mode, true), topActs: null, hero: () => ({ ...MODES[mode], ...(locked ? {} : { sub: MODES[mode].sub + '，也可以直接输入自己的问题' }), switcher: () => segBox, note: lockNote }) /* 2026-12-14 用户定：模式切换放在输入框上方 */, noCards: () => mode === 'route', composerLead: null, pickOnly: big => (!locked ? null : big ? '从下方选一个问题开始体验' : '这轮体验只能用示例问题，新建对话可以换一个'),
    onData: (d, box) => { const typed = syncPane(d), busy = (d.messages || []).some(m => m.status === 'running'); lastTyped = typed; smartBusy = busy; setTimeout(tryPrefill, 0); if (!locked) return; const rounds = typed.length, wrapEl = foot.querySelector('.composer-wrap') || box.querySelector('.composer-wrap'), done = rounds >= LIMIT && !busy;
      box.classList.toggle('try-done', done); if (!wrapEl) return;
      wrapEl.querySelector('.try-end')?.remove(); wrapEl.classList.toggle('ended', done);
      if (done) wrapEl.append(el('div.try-end', { role: 'status' }, [el('span', {}, '已完成案例体验，是否新建对话？'), el('button.btn.s.p', { type: 'button', onclick: () => setMode(mode, true) }, [I('plus'), '新建对话'])])); },
    cardExtra: (inst, node) => { if (!inst.component_id) return; node.classList.add('try-card'); node.append(el('button.try-info', { type: 'button', 'aria-label': `查看「${inst.component_name}」的组件详情`, onclick: e => { e.stopPropagation(); compDrawer(inst.component_id, inst); } }, [I('info'), inst.version ? `组件详情 v${inst.version}` : '组件详情'])); } }); // v2.16 L-1633：把这张卡片实例传进去，组件样式按实例上的样式快照
  // v2.16 U-1645：后退回到已结束的体验对话（离开时已删掉）：换成空白体验页，不显示「对话不存在」
  if (id) { const ok = await api('/api/v2/conversations/' + encodeURIComponent(id)).then(d => !!d.conversation?.trial, e => (e.status === 404 ? false : true)); if (!ok) { history.replaceState(null, '', '#/try'); toast('上一轮体验已结束，已为你新开一轮'); return trial(view, []); } }
  if (!id) await api('/api/v2/conversations/trial-clear', { body: {} }).catch(() => {}); // 回到空白页 = 新开一轮，上一轮体验对话删掉
  let stop = id ? await conversation(main, [id]) : await newChat(main);
  async function reset() { pane = null; body.classList.remove('split'); clear(plainBox); clear(smartHead); clear(foot); if (typeof stop === 'function') stop(); await api('/api/v2/conversations/trial-clear', { body: {} }).catch(() => {}); clear(main); stop = await newChat(main); }
  return () => { Object.assign(chatHooks, { newBody: null, openConv: null, goNew: null, topActs: null, cardExtra: null, hero: null, noCards: null, composerLead: null, pickOnly: null, onData: null, pinTop: null }); if (typeof stop === 'function') stop(); darkShell(null); document.body.style.backgroundColor = ''; document.body.style.colorScheme = '';
    if (!/^#\/try(\/|$)/.test(location.hash)) api('/api/v2/conversations/trial-clear', { body: {} }).catch(() => {}); }; // 离开对话体验就不留这轮对话
}

// 组件详情抽屉（2026-12-04 用户定）：对话体验里点卡片上的「组件详情」，右侧看这个组件是什么、长什么样、收集什么、什么时候调用，以及在各个 Agent 里的状态，可以直接添加到 Agent
const TYPE_TAG = { 选择: '选择', 填写: '填写', 确认: '确认', 展示: '展示' };
async function compDrawer(cid, inst = null) {
  let d, pr, all = []; try { [d, pr, all] = await Promise.all([api('/api/v2/components/' + encodeURIComponent(cid)), api('/api/v2/products'), api('/api/v2/components').then(r => r.components || [], () => [])]); } catch (e) { toast(e.message, { error: true }); return; }
  const c = d.component || d, display = c.kind === 'display';
  const params = c.echo?.on && c.echo.params ? c.echo.params : c.sample || {}, texts = { ...(c.texts || {}), ...(c.echo?.on ? c.echo.texts || {} : {}) };
  // 预览：提交前 / 提交后（开了群体回显的，提交后带回显）
  const N = !display && echoOK(c.renderer, c.echo?.spec) ? echoNorm(c.renderer, params, c.echo?.spec) : null, demo = N ? echoBaseline(N.r, N.p, 'drawer|' + c.id) : [];
  const ownV = c.renderer === 'custom' ? null : demo[0] || null; let mode = 'before';
  const stage = el('div.cd-stage'), drawPv = () => clear(stage, renderInstance({ id: 'cd-' + c.id, component_id: c.id, component_name: c.name, renderer: c.renderer, kind: c.kind, params, texts, state: display ? 'shown' : mode === 'after' && ownV ? 'submitted' : 'interactive', values: mode === 'after' ? ownV : null, code: c.code, values_schema: c.values_schema, tpl_css: c.tpl_css, tpl_js: c.tpl_js, style: inst?.style || null /* v2.16 L-1633：预览和对话里的卡片同一套样式 */, ...(c.echo?.on ? { echo_on: true, echo_spec: c.echo.spec, echo: { others: demo.slice(1) } } : {}) }, { readonly: true }));
  const segBox = el('span'), pvSegMake = () => (!display && ownV ? seg([['before', '提交前'], ['after', '提交后']], mode, v => { mode = v; clear(segBox, pvSegMake()); drawPv(); }, { small: true }) : null);
  clear(segBox, pvSegMake()); drawPv();
  // 2026-12-04 用户定：抽屉只放 组件名称（进入组件库）、组件 ID、组件类型、组件描述、预览、是否可群体回显、组件规则 Prompts；底部关闭 / 添加到 Agent
  const agents = [{ id: 'assistant', name: '智能交互助手', scope: pr.assistant?.scope || {} }, ...pr.products.map(p => ({ id: p.product_id, name: p.name, scope: p.scope || {} }))];
  // Tricky R7：目标 Agent 的草稿箱里已经有这个组件的副本，就不让再加一份
  const drafted = a => all.some(x => x.status === 'draft' && x.generated?.from_component === c.id && (x.group || 'assistant') === a.id);
  const stOf = a => (drafted(a) ? 'drafted' : c.group && c.group !== (a.id === 'assistant' ? null : a.id) ? 'none' : c.status !== 'active' ? 'none' : (a.scope.disabled || []).includes(c.id) ? 'off' : 'on');
  const row = (label, val) => el('div.cd-row', {}, [el('span.cd-l', {}, label), el('div.cd-v', {}, val)]);
  // 2026-12-10 审查：和组件库「组件 Prompts」同一份内容（组件描述 + 参数字段），不再各写各的
  const prompt0 = (() => {
    const L = [`# ${c.name}（${c.id}）`, '', '## 组件描述', `- 何时使用：${c.intent || c.description || '—'}`, `- 何时不用：${c.anti || '—'}`];
    if ((c.examples || []).length) L.push('- 示例问法：' + c.examples.join('；'));
    const fixed = !!c.echo?.on;
    if (c.guide && !fixed) L.push('- 填参要求：' + c.guide);
    const props = c.params_schema?.properties || {}, req = new Set(c.params_schema?.required || []);
    const open = Object.entries(props).filter(([, d]) => !('const' in d) && !['fixed', 'runtime'].includes(d['x-ai-access']));
    L.push('', '## 参数字段');
    if (fixed) L.push('内容固化：不传参数，只决定何时调用。');
    else if (!open.length) L.push('没有交给模型填的字段。');
    else for (const [k, d] of open) {
      const t = d.enum ? '可选值 ' + d.enum.map(v => '`' + v + '`').join(' | ') : d.type === 'array' ? `数组${d.minItems != null || d.maxItems != null ? `，${d.minItems ?? 0}–${d.maxItems ?? '不限'} 项` : ''}` : ({ string: '文本', number: '数字', integer: '整数', boolean: '是/否', object: '对象' }[d.type] || d.type || '');
      const lim = d.maxLength ? `，≤ ${d.maxLength} 字` : d.minimum != null || d.maximum != null ? `，${d.minimum ?? ''}–${d.maximum ?? ''}` : '';
      L.push(`- \`${k}\`（${req.has(k) ? '必填' : '可选'}）${d.title || d.description || ''} ${t}${lim}`.replace(/\s+$/, ''));
    }
    return L.join('\n');
  })();
  // 2026-12-08 用户定：「组件规则」「组件样式」用页签切换，内容都放在代码块里，可复制
  // 组件样式 = 这张卡片实际用到的样式变量，有模板 CSS / 自定义代码的一并列出
  // v2.16 L-1633：直接用卡片实例上的样式快照（数据层渲染时给的：风格主题 → 组件样式 → 产品里单独改的），不再按页头当前产品的默认主题重新取；主题名按快照反查
  let themes = []; try { themes = (await api('/api/v2/themes')).themes || []; } catch {}
  const custom = Object.keys(c.style || {}).length > 0, snap = inst?.style || null;
  const scalar = o => Object.entries(o || {}).filter(([, v]) => v == null || typeof v !== 'object');
  const theme = snap ? themes.find(t => scalar(t.tokens).every(([k, v]) => k in (c.style || {}) || String(snap[k] ?? '') === String(v ?? ''))) || null : themes.find(t => t.is_default) || themes[0] || null;
  const styleCss = (() => { const probe = applyStyle(el('div'), snap || { ...(theme?.tokens || {}), ...(c.style || {}) }), vars = [];
    for (let i = 0; i < probe.style.length; i++) { const k = probe.style[i]; vars.push(`  ${k}: ${probe.style.getPropertyValue(k).trim()};`); } // font-family 也在这里面（v2.16 U-1641：不再另外补一行）
    const src = custom ? `自定义样式${theme ? `（其余跟随「${theme.name}」）` : ''}` : theme ? `跟随风格主题「${theme.name}」` : snap ? '这张卡片当前的样式' : '跟随风格主题';
    const out = [`/* ${c.name} · ${src} */`, `.inst[data-component="${c.id}"] {`, ...(vars.length ? vars : ['  /* 使用平台默认样式 */']), '}']; // v2.16 U-1641：样式变量挂在卡片外层 .inst 上
    const tcss = String(c.tpl_css || '').trim(); if (tcss) out.push('', '/* 组件 CSS */', tcss);
    if (c.renderer === 'custom' && c.code) out.push('', '<!-- 组件代码 -->', String(c.code).trim());
    return out.join('\n'); })();
  const CODE = { rule: { text: prompt0, lang: 'Prompt' }, style: { text: styleCss, lang: 'CSS' } };
  let codeTab = 'rule';
  const codeSegBox = el('span'), codeLang = el('span.cd-lang'), codePre = el('pre.cd-code.cd-code-b');
  const drawCode = () => { clear(codeSegBox, seg([['rule', '组件 Prompts'], ['style', '组件样式']], codeTab, k => { codeTab = k; drawCode(); }, { small: true })); codeLang.textContent = CODE[codeTab].lang; codePre.textContent = CODE[codeTab].text; codePre.scrollTop = 0; };
  const codeSec = el('section.cd-sec', {}, [el('div.cd-h', {}, [codeSegBox]),
    el('div.cd-cblk', {}, [el('div.cd-cbar', {}, [codeLang, el('span.sp'), el('button.ib.s', { type: 'button', 'aria-label': '复制代码', 'data-tip': '复制', onclick: async () => { await copyText(CODE[codeTab].text); } }, I('copy'))]), codePre])]);
  drawCode();
  const body = el('div.cd', {}, [
    row('组件名称', el('a.lnk.cd-lib', { href: siteUrl('/console/#/library/c/' + c.id), target: '_blank', rel: 'noopener', 'data-tip': '在组件库中查看' }, [c.name, I('ext')])),
    row('组件 ID', el('span.cd-id', {}, [el('code.mono', {}, c.id), el('button.ib.s', { type: 'button', 'aria-label': '复制组件 ID', 'data-tip': '复制', onclick: async () => { await copyText(c.id); } }, I('copy'))])),
    row('组件版本', el('span.mono', {}, inst?.version ? `v${inst.version}` : c.current ? `v${c.current}（当前）` : '—')),
    row('组件类型', el('span.tag.b', {}, c.category || (display ? '展示' : '交互'))),
    row('组件描述', el('span.cd-desc', {}, c.description || c.intent || '—')),
    el('section.cd-sec', {}, [el('div.cd-h', {}, ['预览', el('span.sp'), segBox]), stage]),
    row('群体回显', el('span', {}, c.echo?.on ? '是' : '否')),
    codeSec]);
  await dialog({ title: c.name, side: true, okText: '添加到 Agent', cancelText: '关闭', body, onOk: async () => {
    const r = await pickAgents(c, agents, stOf); if (!r) throw new Error(''); return true; } });
}
// 添加到 Agent：选 Agent（每个写状态），通用组件在选中的 Agent 上线；别家专属组件复制成目标 Agent 的草稿
async function pickAgents(c, agents, stOf) {
  const ST = { on: '已添加', off: '已停用', drafted: '草稿箱里已有', none: c.group ? '复制后添加' : '还没有' }, picked = new Set();
  const list = el('div.cd-agents', {}, agents.map(a => { const st = stOf(a), can = st === 'off' || st === 'none', ck = el('input', { type: 'checkbox', disabled: !can, 'aria-label': `添加到 ${a.name}` }); ck.onchange = () => { ck.checked ? picked.add(a.id) : picked.delete(a.id); };
    return el('label.cd-ag' + (can ? '' : '.dis'), {}, [ck, el('span.n', {}, a.name), el('span.cd-st' + (st === 'on' ? '.ok' : ''), {}, ST[st]), el('a.ib.s.cd-go', { href: siteUrl('/console/#/products/' + encodeURIComponent(a.id)), target: '_blank', rel: 'noopener', 'aria-label': `查看 ${a.name}`, 'data-tip': '查看 Agent', onclick: e => e.stopPropagation() }, I('ext'))]); })); // 2026-12-08 用户定：弹窗里可以跳到对应的 Agent（新标签页打开，不打断对话体验）
  // v2.16 C-1646：没有能添加的 Agent 时直接写明，主按钮换成「关闭」
  const none = !agents.some(a => ['off', 'none'].includes(stOf(a))), allOn = agents.every(a => stOf(a) === 'on');
  if (none) return dialog({ title: `把「${c.name}」添加到 Agent`, okText: '关闭', cancelText: null, body: el('div', {}, [el('p.cd-all', { role: 'status', style: 'margin:0 0 10px;color:var(--t2)' }, allOn ? '已添加到全部 Agent' : '没有可以添加的 Agent'), list]), onOk: async () => true }).then(() => false);
  return dialog({ title: `把「${c.name}」添加到 Agent`, okText: '添加', body: el('div', {}, [list]), onOk: async () => {
    if (!picked.size) throw new Error(agents.some(a => ['off', 'none'].includes(stOf(a))) ? '先勾选要添加的 Agent' : '这个组件已经添加到所有 Agent');
    let on = 0, dup = 0;
    for (const id of picked) { const a = agents.find(x => x.id === id), st = stOf(a);
      if (st === 'off') { await api(`/api/v2/products/${encodeURIComponent(id)}`, { method: 'PUT', body: { scope: { disabled: (a.scope.disabled || []).filter(x => x !== c.id), known: [c.id] } } }); on++; }
      else if (st === 'none') { await api(`/api/v2/components/${encodeURIComponent(c.id)}/duplicate`, { body: { group: id === 'assistant' ? null : id } }); dup++; } }
    const one = picked.size === 1 && on === 1 ? [...picked][0] : null; // 只上线到一个 Agent 时，提示直接去那个 Agent
    const dupName = dup === 1 && picked.size === 1 ? agents.find(a => a.id === [...picked][0])?.name : null;
    toast([on ? `已添加到 ${on} 个 Agent` : '', dup ? (dupName ? `已放进「${dupName}」的草稿箱，发布后才会用到` : `${dup} 份副本已放进各 Agent 的草稿箱`) : ''].filter(Boolean).join('，'), one ? { action: '查看 Agent', onAction: () => window.open(siteUrl('/console/#/products/' + encodeURIComponent(one)), '_blank', 'noopener') } : { action: dup ? '去草稿箱' : '去交互组件', onAction: () => window.open(siteUrl('/console/#/library' + (dup ? '/drafts' : '')), '_blank', 'noopener') });
    return true; } });
}

// ---------- 对话体验：左右对比（2026-12-14 用户定） ----------
// 左边是「普通对话产品」的示例对话（只能回文字 / 固定一个模型），右边是本产品的真实回答。左边全部是示例数据。
// 2026-12-15 用户定：示例对话每个 3 轮，左右同一句话。智能交互：两边内容一样，左边只回文字；模型路由：两边回答不同，左边固定一个模型
const SCRIPT_IX = {
  '预算 3 万以内，有什么客服系统套餐推荐': [
    ['预算 3 万以内，有什么客服系统套餐推荐', '好的，为了推荐合适的套餐，想先了解几件事：\n1. 团队大概多少人？\n2. 需要工单功能吗？\n3. 按年付还是按月付？'],
    ['20 人左右，要工单，按年付', '根据你的情况，可以看这三个套餐：\n· 基础版 ¥9,800/年，10 个坐席，不含工单\n· 标准版 ¥19,800/年，30 个坐席，含工单（推荐）\n· 专业版 ¥36,000/年，超出预算\n需要开通哪一个？'],
    ['标准版', '好的，请提供联系人姓名、手机号和公司名称，我帮你登记开通。']],
  '比较几家快递公司的报价和时效': [
    ['比较几家快递公司的报价和时效', '常见快递的报价和时效如下：\n顺丰：首重 23 元，续重 13 元/kg，一般次日达；\n中通：首重 12 元，续重 6 元/kg，2–3 天；\n圆通：首重 11 元，续重 6 元/kg，2–3 天；\n韵达：首重 10 元，续重 5 元/kg，3–4 天。\n如果要算具体费用，请告诉我包裹重量和寄件城市。'],
    ['寄 5 公斤，从上海到北京', '5 公斤从上海到北京，参考价：\n顺丰约 75 元，次日达；\n中通约 36 元，2–3 天；\n圆通约 35 元，2–3 天；\n韵达约 30 元，3–4 天。\n要寄哪一家？'],
    ['选顺丰，帮我下单', '好的，请提供寄件人和收件人的姓名、电话和详细地址，我来帮你下单。']],
  '帮我预约下周上门安装': [
    ['帮我预约下周上门安装', '好的，请问下周哪天、什么时段方便？'],
    ['周三下午', '周三下午可以约 14:00–16:00。请提供安装地址和联系电话。'],
    ['浦东新区张江路 88 号，138 0000 0000', '已为你预约下周三 14:00–16:00 上门安装，师傅出发前会电话联系你。']],
  '把各地区订单量做成柱状图': [
    ['把各地区订单量做成柱状图', '各地区订单量如下：\n华东 12,480 单；华南 9,860 单；华北 8,120 单；西南 5,430 单；华中 4,970 单；西北 2,110 单。\n我没法直接画图，可以把数据复制到 Excel 里做柱状图。'],
    ['再按月份看华东的趋势', '华东近 6 个月订单量：7 月 1,680 单、8 月 1,820 单、9 月 1,950 单、10 月 2,060 单、11 月 2,310 单、12 月 2,660 单。\n整体持续增长，12 月最高。我没法直接画趋势图。'],
    ['把这些数据导出成表格', '地区,订单量,占比\n华东,12480,29.4%\n华南,9860,23.2%\n华北,8120,19.1%\n西南,5430,12.8%\n华中,4970,11.7%\n西北,2110,5.0%\n可以把上面的内容复制到 Excel 里。']],
  '下季度团建去哪，帮我发起个投票': [
    ['下季度团建去哪，帮我发起个投票', '可以考虑这几个地方：\n1. 城郊露营\n2. 温泉度假\n3. 城市徒步\n4. 剧本杀\n把选项复制到群里，让大家回复编号投票，最后再统计结果。'],
    ['再加一个海边', '好的，选项更新为：\n1. 城郊露营\n2. 温泉度假\n3. 城市徒步\n4. 剧本杀\n5. 海边\n把选项复制到群里，让大家回复编号。'],
    ['投票截止到周五', '好的，记得在群里提醒大家周五前回复编号，截止后把回复发给我，我帮你统计。']],
  '把近 8 周的营收做成趋势图': [
    ['把近 8 周的营收做成趋势图', '近 8 周营收：第 1 周 128 万、第 2 周 131 万、第 3 周 137 万、第 4 周 142 万、第 5 周 150 万、第 6 周 158 万、第 7 周 167 万、第 8 周 176 万。\n整体在上升，8 周累计增长约 37.5%。我没法直接画趋势图。'],
    ['哪一周增长最快', '第 8 周增长最快，比第 7 周多 9 万，环比增长约 5.4%。'],
    ['预测一下下周营收', '按近 8 周的平均增速估算，下周营收大约在 183–185 万之间，仅供参考。']],
};
const SCRIPT_ROUTE = {
  '用 Python 写一个去重并保持顺序的函数': [
    ['用 Python 写一个去重并保持顺序的函数', '可以用集合记录见过的元素：\n\ndef dedupe(items):\n    seen = set()\n    result = []\n    for x in items:\n        if x not in seen:\n            seen.add(x)\n            result.append(x)\n    return result\n\n也可以写成 list(dict.fromkeys(items))，同样保持原顺序。'],
    ['如果元素是字典，不能放进集合怎么办', '可以改用列表来判断：\n\ndef dedupe(items):\n    result = []\n    for x in items:\n        if x not in result:\n            result.append(x)\n    return result\n\n这样字典也能去重，但数据量大时会比较慢。'],
    ['帮我写几个单元测试', '可以这样写：\n\nassert dedupe([1, 2, 2, 3]) == [1, 2, 3]\nassert dedupe([]) == []\n\n运行脚本没有报错就说明通过了。']],
  '帮我把这封催款邮件改得客气一点': [
    ['帮我把这封催款邮件改得客气一点', '王经理您好：\n\n感谢贵司一直以来的支持。我们核对账目时发现，10 月的服务费 ¥36,000 目前还未到账，想跟您确认一下付款安排。如已安排支付，请忽略本邮件；如有任何问题，也欢迎随时联系我。\n\n祝工作顺利！'],
    ['再加一句：月底前未付会暂停服务', '王经理您好：\n\n10 月的服务费 ¥36,000 还未到账。请于月底前付款，否则我们将暂停服务。\n\n谢谢！'],
    ['翻译成英文', 'Dear Mr. Wang,\n\nThe October service fee of ¥36,000 has not been paid. Please pay before the end of the month, otherwise we will stop the service.\n\nThanks.']],
  '解释一下什么是向量数据库': [
    ['解释一下什么是向量数据库', '向量数据库是专门存储和检索「向量」的数据库。文字、图片等内容先被模型转换成一串数字（向量），意思相近的内容，向量之间的距离也相近。查询时，数据库找出与问题向量最接近的若干条内容，常用于语义搜索、推荐和大模型的知识库检索。'],
    ['和传统数据库有什么区别', '传统数据库存的是表格数据，向量数据库存的是向量。传统数据库用 SQL 查询，向量数据库用相似度查询。'],
    ['推荐几个开源的', '可以看看 Milvus、Faiss、Elasticsearch。']],
  '给我一份新人入职第一周的安排': [
    ['给我一份新人入职第一周的安排', '周一：办理入职、领取设备、认识团队\n周二：了解公司业务和产品\n周三：熟悉工作流程和常用工具\n周四：跟随导师参与一个实际任务\n周五：第一周复盘，和导师确认下周目标'],
    ['他是前端工程师，按岗位调整一下', '周一：办理入职、认识团队\n周二：学习前端知识\n周三：熟悉工作流程\n周四：参与实际任务\n周五：复盘'],
    ['做成每天一行的表格', '周一 | 办理入职、认识团队\n周二 | 学习前端知识\n周三 | 熟悉工作流程\n周四 | 参与实际任务\n周五 | 复盘']],
};
const SCRIPTS = { ix: SCRIPT_IX, route: SCRIPT_ROUTE };
const PLAIN_ANS = Object.fromEntries(['ix', 'route'].map(m => [m, Object.fromEntries(Object.values(SCRIPTS[m]).flat())]));
const FIXED_MODEL = 'Llama 3.1 8B'; // 普通对话：所有问题都交给这一个模型

// 2026-12-14 用户定：普通对话栏和智能对话栏等宽、样式相同；回答逐字流式输出，不一次性出全
// 2026-12-15 用户定：新问题顶到最上面——滚动目标是让最后一句用户的话停在顶部 16px 处
function pinTarget(sc, ms) {
  const us = ms.querySelectorAll(':scope > .uwrap'), l = us[us.length - 1]; if (!l) return null;
  return Math.max(0, Math.min(sc.scrollHeight, sc.scrollTop + l.getBoundingClientRect().top - sc.getBoundingClientRect().top - 16));
}
function plainCol(mode, q, onIdle = () => {}) {
  const msgs = el('div.msgs', { role: 'log', 'aria-label': '普通对话' }), box = el('div.scroll.tp-scroll', {}, msgs);
  const userEl = t => el('div.uwrap', {}, el('div.u', {}, t));
  const botEl = () => { const txt = el('div.txt.tp-txt'); return [el('div.a', {}, [el('span.mark.tp-mark', {}, I('chat')), el('div.body', {}, [mode === 'route' ? el('div.tp-model', {}, '固定模型 · ' + FIXED_MODEL) : null, txt])]), txt]; };
  const toEnd = () => { box.scrollTop = pinTarget(box, msgs) ?? box.scrollHeight; };
  let pending = 0;
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let chain = Promise.resolve();
  const play = (turns, live) => { pending++; chain = chain.then(async () => {
    for (const [w, t] of turns) {
      if (!box.isConnected && msgs.childElementCount) return;
      if (w === 'user') { msgs.append(userEl(t)); toEnd(); if (live) await wait(400); continue; }
      const [n, txt] = botEl(); msgs.append(n);
      if (!live) { txt.textContent = t; continue; }
      txt.classList.add('streaming'); await wait(400);
      for (let k = 0; k < t.length; k += 2) { if (!box.isConnected) return; txt.textContent = t.slice(0, k + 2); toEnd(); await wait(28); }
      txt.classList.remove('streaming'); await wait(500);
    }
    toEnd(); }).finally(() => { if (!--pending) onIdle(); }); };
  return { box, msgs, busy: () => pending > 0, add: (u, a, live) => play([['user', u], ['bot', a]], live) };
}
// 普通对话的回答：同一个问题只回文字（智能交互）/ 固定交给一个模型（模型路由）
function plainReply(mode, q, turn = 0) {
  if (PLAIN_ANS[mode]?.[q.trim()]) return PLAIN_ANS[mode][q.trim()];
  let t = '';
  try { const r = mockAnswer({ text: q, tools: [], route: { ui: { need: 'none' } } }); t = (r?.content || (r?.blocks || []).map(b => b.text || '').join('\n')).trim(); } catch {}
  t = t.replace(/[（(]示例回答[)）]\s*$/, '').trim();
  // 示例数据里没有这句的回答时，按普通对话产品的典型回法：智能交互模式下只能用文字一条条追问；模型路由模式下固定模型给通用回答
  if (t.length < 40) t = mode === 'route'
    ? `关于「${q}」，可以从这几方面考虑：\n1. 先明确目标和约束，比如时间、预算、人员；\n2. 列出可选方案，逐一比较优缺点；\n3. 先小范围试用，再决定是否推广。\n如果你能补充更多背景，我可以给出更具体的建议。`
    : [`好的。为了给你合适的建议，想先了解几件事：\n1. 具体用在什么场景？\n2. 大概多少人使用？\n3. 预算和时间有什么要求？\n请用文字逐条告诉我，我再帮你整理。`,
       `收到。还想再确认两点：\n1. 现在有没有在用的工具或流程？\n2. 有没有必须要有的功能？\n请继续用文字补充。`,
       `好的，根据你说的情况，可以考虑这几种方向：\n· 先选一两个候选，小范围试用一周；\n· 对比价格、上手难度和后续维护成本；\n· 定下来后再统一推广。\n需要的话，我可以把每个方向展开说明。`][Math.min(turn, 2)];
  return t;
}

