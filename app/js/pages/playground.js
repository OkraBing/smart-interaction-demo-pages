// 智能对话（2026-12-04 用户定）：把用户端的对话助手放进配置端，开发可以像 playground 一样边配边试。
// 三栏：配置端导航｜对话历史｜对话流（复用用户端的对话页）；对话流标题栏右上角列出这段对话里的文件（上传的、生成的）。
import { api, el, clear, I, toast, prompt, confirm, menu, go, when, dialog, seg, siteUrl, copyText } from '../core.js?v=mx8rdqrp-262';
import { renderInstance, applyStyle } from '../cards.js?v=mx8rdqrp-262-themes6';
import { echoOK, echoNorm, echoBaseline } from '../echo.js?v=mx8rdqrp-6';
import { newChat, conversation, changed, exportConv, chatHooks, darkShell } from './chat.js?v=mx8rdqrp-262';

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
        const cell = v => { const s = String(v ?? ''); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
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
      starters: [['layers', '预算 3 万以内，有什么客服系统套餐推荐'], ['list', '比较几家快递公司的报价和时效'], ['clock', '帮我预约下周上门安装'], ['chart', '把各地区订单量做成柱状图']] },
  };
  const MODE_KEY = 'sia-try-mode';
  let mode = MODES[localStorage.getItem(MODE_KEY)] ? localStorage.getItem(MODE_KEY) : 'ix';
  const wrap = el('div.try-wrap'), segBox = el('span.try-mode');
  const drawMode = () => { wrap.dataset.mode = mode; const t = bar?.querySelector('.try-mtag'); if (t) t.textContent = MODES[mode].name + '模式'; };
  async function setMode(v, fresh = false) {
    if (v !== mode) { mode = v; localStorage.setItem(MODE_KEY, v); }
    drawMode();
    if (fresh || location.hash === '#/try') { if (location.hash === '#/try') await reset(); else go('try'); }
    else { if (typeof stop === 'function') stop(); clear(main); stop = await conversation(main, [id]); } // 对话进行中切模式：同一段对话按新模式重新展示
  }
  // 新建对话：先选场景
  async function pickScene() {
    let pick = mode;
    const cards = el('div.try-scenes', { role: 'radiogroup', 'aria-label': '体验场景' });
    const draw = () => clear(cards, ...Object.entries(MODES).map(([k, m]) => el('button.try-scene' + (k === pick ? '.on' : ''), { type: 'button', role: 'radio', 'aria-checked': String(k === pick), onclick: () => { pick = k; draw(); } }, [
      el('span.try-scene-ic', {}, I(m.icon)), el('b', {}, m.name), el('span', {}, m.desc)])));
    draw();
    const ok = await dialog({ title: '选择体验场景', okText: '开始对话', body: cards, onOk: async () => true });
    if (ok) await setMode(pick, true);
  }
  const bar = el('div.try-bar', {}, [el('div.try-t', {}, [el('b', {}, '对话体验'), el('span.try-mtag', {}, '')]), el('button.btn.s', { type: 'button', onclick: pickScene }, [I('plus'), '新建对话'])]); // 2026-12-10 用户定：模式切换挪进输入框
  clear(view, el('div.pg.pg-one', {}, [Object.assign(wrap, {}), null]));
  wrap.append(bar, main); drawMode();
  const SWAP = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 5.5h10l-2.5-2.5M13.5 10.5h-10l2.5 2.5"/></svg>';
  const composerLead = () => { const other = mode === 'ix' ? 'route' : 'ix'; const b = el('button.try-modesw', { type: 'button', 'aria-label': `当前${MODES[mode].name}模式，点击切换到${MODES[other].name}`, 'data-tip': `切换到${MODES[other].name}`, onclick: () => setMode(other) }); b.innerHTML = SWAP; b.append(el('span', {}, MODES[mode].name)); return b; };
  Object.assign(chatHooks, { newBody: { trial: true }, openConv: cid => go('try/' + cid), goNew: pickScene, topActs: null, hero: () => MODES[mode], noCards: () => mode === 'route', composerLead,
    cardExtra: (inst, node) => { if (!inst.component_id) return; node.classList.add('try-card'); node.append(el('button.try-info', { type: 'button', 'aria-label': `查看「${inst.component_name}」的组件详情`, onclick: e => { e.stopPropagation(); compDrawer(inst.component_id, inst); } }, [I('info'), inst.version ? `组件详情 v${inst.version}` : '组件详情'])); } }); // v2.16 L-1633：把这张卡片实例传进去，组件样式按实例上的样式快照
  // v2.16 U-1645：后退回到已结束的体验对话（离开时已删掉）：换成空白体验页，不显示「对话不存在」
  if (id) { const ok = await api('/api/v2/conversations/' + encodeURIComponent(id)).then(d => !!d.conversation?.trial, e => (e.status === 404 ? false : true)); if (!ok) { history.replaceState(null, '', '#/try'); toast('上一轮体验已结束，已为你新开一轮'); return trial(view, []); } }
  if (!id) await api('/api/v2/conversations/trial-clear', { body: {} }).catch(() => {}); // 回到空白页 = 新开一轮，上一轮体验对话删掉
  let stop = id ? await conversation(main, [id]) : await newChat(main);
  async function reset() { if (typeof stop === 'function') stop(); await api('/api/v2/conversations/trial-clear', { body: {} }).catch(() => {}); clear(main); stop = await newChat(main); }
  return () => { Object.assign(chatHooks, { newBody: null, openConv: null, goNew: null, topActs: null, cardExtra: null, hero: null, noCards: null, composerLead: null }); if (typeof stop === 'function') stop(); darkShell(null); document.body.style.backgroundColor = ''; document.body.style.colorScheme = '';
    if (!/^#\/try(\/|$)/.test(location.hash)) api('/api/v2/conversations/trial-clear', { body: {} }).catch(() => {}); }; // 离开对话体验就不留这轮对话
}

// 组件详情抽屉（2026-12-04 用户定）：对话体验里点卡片上的「组件详情」，右侧看这个组件是什么、长什么样、收集什么、什么时候调用，以及在各个 Agent 里的状态，可以直接添加到 Agent
const TYPE_TAG = { 选择: '选择', 填写: '填写', 确认: '确认', 展示: '展示' };
async function compDrawer(cid, inst = null) {
  let d, pr; try { [d, pr] = await Promise.all([api('/api/v2/components/' + encodeURIComponent(cid)), api('/api/v2/products')]); } catch (e) { toast(e.message, { error: true }); return; }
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
  const stOf = a => (c.group && c.group !== (a.id === 'assistant' ? null : a.id) ? 'none' : c.status === 'offline' ? 'off_all' : c.status !== 'active' ? 'none' : (a.scope.disabled || []).includes(c.id) ? 'off' : 'on');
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
  const ST = { on: '已添加', off: '已下线', off_all: '所有产品已下线', none: c.group ? '复制后添加' : '还没有' }, picked = new Set();
  const list = el('div.cd-agents', {}, agents.map(a => { const st = stOf(a), can = st === 'off' || st === 'none', ck = el('input', { type: 'checkbox', disabled: !can, 'aria-label': `添加到 ${a.name}` }); ck.onchange = () => { ck.checked ? picked.add(a.id) : picked.delete(a.id); };
    return el('label.cd-ag' + (can ? '' : '.dis'), { 'data-tip': st === 'off_all' ? '这个组件在所有产品都下线了，先在组件库里恢复上线' : null }, [ck, el('span.n', {}, a.name), el('span.cd-st' + (st === 'on' ? '.ok' : ''), {}, ST[st]), el('a.ib.s.cd-go', { href: siteUrl('/console/#/products/' + encodeURIComponent(a.id)), target: '_blank', rel: 'noopener', 'aria-label': `查看 ${a.name}`, 'data-tip': '查看 Agent', onclick: e => e.stopPropagation() }, I('ext'))]); })); // 2026-12-08 用户定：弹窗里可以跳到对应的 Agent（新标签页打开，不打断对话体验）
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
    toast([on ? `已添加到 ${on} 个 Agent` : '', dup ? `${dup} 份副本已放进草稿箱` : ''].filter(Boolean).join('，'), one ? { action: '查看 Agent', onAction: () => window.open(siteUrl('/console/#/products/' + encodeURIComponent(one)), '_blank', 'noopener') } : { action: '去组件库', onAction: () => window.open(siteUrl('/console/#/library' + (dup ? '/drafts' : '')), '_blank', 'noopener') });
    return true; } });
}
