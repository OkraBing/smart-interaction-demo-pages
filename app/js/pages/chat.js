// 对话：新建对话（落地页）、对话页、对话历史。所有内容来自后端，思考过程来自真实调用记录（trace）。
import { api, stream, siteUrl, el, I, logo, clear, toast, confirm, prompt, dialog, menu, busy, copyText, when, fullTime, n0, money, head, empty, loading, loadingTable, failed, seg, table, go, state, alert as alertBar, st, tag } from '../core.js?v=mx8rdqrp-295';
import { renderInstance } from '../cards.js?v=mx8rdqrp-295-themes6';
import { utter } from '../utter.js?v=mx8rdqrp-295-mx8rdqrp-6c';
import { markdown, plainText } from '../md.js?v=mx8rdqrp-295';
import { readDoc, DOC_EXT, OLD_OFFICE } from '../docread.js?v=mx8rdqrp-295-mx8rdqrp-6';

const TASK = { coding: '代码', creative: '写作', judgment: '学术写作', chat: '对话聊天', knowledge: '知识问答', data: '数据分析', planning: '多步规划' };
const ROLE = { router: '路由器', answer: '回答', aggregator: '聚合', aggregate: '聚合', fallback: '兜底', test: '测试', generator: '组件生成', title: '生成标题' };
const UISRC = { 实测: '近 30 天调用满 20 次，用实测分', 画像: '模型画像里单独设置的分值', 规划: '没单独设置，跟随「规划」分值', 数据: '按调用数据', 默认: '默认值' }; // v2.16 L-1694
const pref = () => state.boot?.preferences || {};
// 产品的前端地址（?product=<产品 ID>&key=<前端 Key>）：chat-main 进来时校验 Key，把这个产品的名称、Logo、主题、开场和策略放在 state.product（MK-03）
export const curProduct = () => state.product?.product || null;
export const prodQS = (pre = '&') => (curProduct() ? `${pre}product_id=${encodeURIComponent(curProduct().product_id)}` : '');
// 品牌标：产品有 Logo 用 Logo，没有就用产品名第一个字；智能交互助手用自己的标
export function brandMark(cls = '') {
  const p = curProduct(); if (!p) return logo(cls);
  if (p.logo) return el('span.logo' + (cls ? '.' + cls : ''), { 'aria-hidden': 'true' }, el('img', { src: p.logo, alt: '', style: 'width:100%;height:100%;object-fit:contain;border-radius:inherit' }));
  const m = el('span.logo' + (cls ? '.' + cls : ''), { 'aria-hidden': 'true', 'data-autoink': '', style: 'display:inline-grid;place-items:center;background:var(--blue);color:#fff;font-weight:600' }, p.name.slice(0, 1));
  requestAnimationFrame(() => autoInk(m)); return m;
}
// U-1511：头像字压在主题主色上——按主色亮度取白字或深字，哪个对比度高用哪个（深色模式的主色更亮，白字只有 3.8:1）
const lum = rgb => { const [r, g, b] = rgb.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
function autoInk(n) { if (!n?.isConnected) return; n.style.background = 'var(--blue)'; const m = getComputedStyle(n).backgroundColor.match(/[\d.]+/g); if (!m) return; const rgb = m.slice(0, 3).map(Number);
  // 白字够 4.5:1 就不动；不够时把底色按同一色相压暗到够为止（保留品牌色），实在压不下来再换深字
  for (let k = 0; k <= 0.6; k += 0.04) { const c = rgb.map(v => Math.round(v * (1 - k))); if (1.05 / (lum(c) + 0.05) >= 4.6) { n.style.background = k ? `rgb(${c.join(',')})` : 'var(--blue)'; n.style.color = '#fff'; return; } }
  n.style.color = '#111827'; }
try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => requestAnimationFrame(() => document.querySelectorAll('.logo[data-autoink]').forEach(autoInk))); } catch {}
const isProdConv = cv => cv?.identity?.type === 'preview' || cv?.identity?.type === 'product'; // 按产品身份的对话（配置端预览、产品前端地址）
const greet = () => { const h = new Date().getHours(), g = h < 11 ? '早上好' : h < 14 ? '中午好' : h < 18 ? '下午好' : '晚上好'; return state.me?.name && localStorage.getItem("sia-auth") !== "out" ? `${g}，${state.me.name}` : g; };
// ★ v2.3 P1-62（O-G304）：对话列表变化同步给同一浏览器的其他标签页；删除时带上对话 id，正在看这个对话的标签页停止轮询并显示「对话不存在」
const bc = typeof BroadcastChannel === 'function' ? new BroadcastChannel('smart-chat-sync') : null;
// v2.4 R-C413：批量删除时 deleted 是一组 ID，只广播一次
if (bc) bc.onmessage = e => { dispatchEvent(new Event('conv:changed')); for (const id of [].concat(e.data?.deleted || [])) dispatchEvent(new CustomEvent('conv:deleted', { detail: id })); if (e.data?.id) dispatchEvent(new CustomEvent('conv:remote', { detail: e.data.id })); }; // v2.5 R-A514：带对话 id 的变化，正在看这个对话的其他标签页重新取
// 2026-12-04：配置端「智能对话」复用这个对话页，用这里的钩子在标题栏右侧加按钮（用户端不设置）
const goNew = () => (chatHooks.goNew ? chatHooks.goNew() : go('new'));
export const chatHooks = { pickOnly: null, cardExtra: null, topActs: null, newBody: null, openConv: null, goNew: null, hero: null, noCards: null, composerLead: null }; // hero：对话体验按模式换落地页（标题、说明、示例问题、要不要路由选项）；noCards：模型路由模式不出卡片 // newBody：新建对话时多带的字段；openConv / goNew：配置端「对话体验」用自己的地址
export const changed = (info = {}) => { dispatchEvent(new Event('conv:changed')); try { bc?.postMessage(info); } catch {} };
// 使用者看到的报错：配置类问题（Key、余额、模型接入、策略）统一说成服务暂时不可用，原始原因在思考过程里
const friendly = e => (/Key|余额|模型接入|策略|Base URL|HTTPS|未配置|不可用|可用的模型|模型名称/.test(e || '') ? '模型服务暂时不可用' : e || '');
const openConsole = path => window.open(siteUrl('/console#/' + path), '_blank', 'noopener');
const modelName = id => state.boot?.models?.find(m => m.model_id === id)?.name || id;
// 进场动效用 Web Animations，不依赖 class（流式输出时消息按新内容打补丁，class 会被覆盖）；系统要求减少动态效果时不播
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const enter = (n, { y = 6, ms = 220, delay = 0 } = {}) => { if (!n?.animate || calm.matches) return; n.animate([{ opacity: 0, transform: `translateY(${y}px)` }, { opacity: 1, transform: 'none' }], { duration: ms, delay, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }); };
// 流式输出：把新画出的消息补到旧节点上，只改变了的文字和属性。已有元素不重建，光标、跳动的点、转圈不会每帧从头播，段落不整块闪；
// 新加进来的元素交给 added（淡入）。over / fade / full 是展开、渐隐的测量结果，比较时不算
const cls = n => (n.getAttribute('class') || '').replace(/\b(over|fade|full)\b/g, '').trim();
function morph(a, b, added) {
  if (a.nodeType === 1 && b.nodeType === 1 && a.dataset?.inst && a.dataset.inst === b.dataset?.inst) return a;
  if (a.nodeType === 1 && b.nodeType === 1 && a.dataset?.sig && a.dataset.sig === b.dataset?.sig) return a; // 流式输出：签名没变的子树（生成中的思考过程）整块跳过，不重建也不逐个比对 // 生成中已经画出来的卡片不动（图表按容器宽度画，打补丁会被清空）
  if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName || (a.nodeType === 1 && cls(a) !== cls(b))) { a.replaceWith(b); return b; }
  if (a.nodeType !== 1) { if (a.data !== b.data) a.data = b.data; return a; }
  for (const { name } of [...a.attributes]) if (!b.hasAttribute(name)) a.removeAttribute(name);
  for (const { name, value } of [...b.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  const ak = [...a.childNodes], bk = [...b.childNodes];
  bk.forEach((n, i) => { if (i < ak.length) morph(ak[i], n, added); else { a.append(n); added?.(n); } });
  for (const n of ak.slice(bk.length)) n.remove();
  return a;
}

// ---------- 输入框 ----------
const IMG_TYPES = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];
// 文本附件（P1-20 / P1-21 / P1-22）：只收扩展名白名单里的文件（选择框和拖放同一规则）；UTF-8 解不开时按 GB18030（Excel 默认导出的 GBK CSV）读；
// 控制字符或乱码超过 1% 判为不是文本；单个附件最多发送前 2 万字，整条消息（问题 + 附件）不超过 2.4 万字
const MSG_MAX = 24000, ATT_MAX = 20000, TEXT_EXT = /\.(txt|md|markdown|csv|tsv|json|log)$/i;
const wan = n => (n >= 10000 ? `${+(n / 10000).toFixed(n >= 100000 ? 0 : 1)} 万字` : `${n} 字`);
async function readText(f) {
  const buf = new Uint8Array(await f.arrayBuffer());
  if (!buf.length) return { error: `「${f.name}」是空文件` };
  if (buf[0] === 0x25 && buf[1] === 0x50 && buf[2] === 0x44 && buf[3] === 0x46) return readDoc(f.name.replace(/\.\w+$/, '') + '.pdf', buf); // 扩展名不对的 PDF 也按 PDF 读
  let text, enc = 'utf-8';
  try { text = new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch { text = new TextDecoder('gb18030').decode(buf); enc = 'gbk'; }
  const bad = (text.match(/[\u0000-\u0008\u000e-\u001f\ufffd]/g) || []).length;
  if (bad > Math.max(2, text.length * 0.01)) return { error: `「${f.name}」不是文本文件` };
  if (!text.trim()) return { error: `「${f.name}」没有文字内容` };
  return { text, enc };
}
// ★ GAP-09：Word、Excel、PowerPoint、PDF 在浏览器里读出文字再附上（docread.js），文件本身不上传；附件标题里写明类型和页数 / 工作表数
const DOC_MAX = 20 * 1024 * 1024;
const attText = f => `\n\n[附件：${f.name}${f.kind ? `（${[f.kind, f.note].filter(Boolean).join(' · ')}）` : ''}${f.text.length > ATT_MAX ? `（共 ${f.text.length} 字，只附上前 ${ATT_MAX} 字）` : ''}]\n${f.text.slice(0, ATT_MAX)}`;
const canSee = () => (state.boot?.models || []).some(m => m.available && m.image && !m.mock);
async function shrink(file) { // 长边缩到 1600 像素以内再上传（模型侧也会缩放，原图没必要整张传）
  if (file.type === 'image/gif') return { data: await new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(file); }) };
  const bmp = await createImageBitmap(file), k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height)), w = Math.round(bmp.width * k), h = Math.round(bmp.height * k);
  const cv = Object.assign(document.createElement('canvas'), { width: w, height: h }), ctx = cv.getContext('2d');
  if (file.type !== 'image/png') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); }
  ctx.drawImage(bmp, 0, 0, w, h);
  let data = cv.toDataURL(file.type === 'image/png' ? 'image/png' : 'image/jpeg', 0.86);
  if (data.length > 3e6) data = cv.toDataURL('image/jpeg', 0.82);
  return { data, w, h };
}
const imgCache = new Map();
const loadImg = id => { if (!imgCache.has(id)) imgCache.set(id, api(`/api/v2/uploads/${encodeURIComponent(id)}`).then(r => r.data_url).catch(e => { imgCache.delete(id); throw e; })); return imgCache.get(id); };
function lightbox(src, name) {
  // v2.5 U-A508 / U-A509：Esc 只关看图，不往外传（否则生成中会把回答一起停掉）；关闭后焦点回到点开它的缩略图；背景不可操作
  const prev = document.activeElement, bg = [...document.body.children].filter(n => !n.inert && !n.matches('.toasts, .tip'));
  const close = () => { box.remove(); bg.forEach(n => { n.inert = false; }); prev?.focus?.({ preventScroll: true }); };
  const box = el('div.lightbox', { role: 'dialog', 'aria-modal': 'true', 'aria-label': name || '图片', tabindex: -1, onclick: e => { if (e.target === box) close(); }, onkeydown: e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } } }, [el('img', { src, alt: name || '图片' }), el('button.ib.lb-x', { type: 'button', 'aria-label': '关闭', onclick: close }, I('x'))]);
  bg.forEach(n => { n.inert = true; }); document.body.append(box); box.focus();
}
function thumbs(images) {
  return el('div.uimgs', {}, images.map(im => { const img = el('img', { alt: im.name || '图片', loading: 'lazy' }); const b = el('button.uimg', { type: 'button', 'aria-label': `查看图片 ${im.name || ''}`, onclick: () => img.src && lightbox(img.src, im.name) }, img);
    loadImg(im.id).then(u => { img.src = u; }).catch(() => b.replaceChildren(el('span.xs.muted', {}, '图片已失效'))); return b; }));
}

// 工具条分左右两组：左 = 附件 + lead（联网搜索、深度思考），右 = trail（策略、模型、路由参数）+ 发送
function composer({ placeholder, onSend, onStop, lead = [], trail = [], big = false }) {
  // 2026-12-14 用户定：对话体验只能点选示例问题，输入框不能打字
  const pick = chatHooks.pickOnly?.(big) || null; if (pick) placeholder = pick;
  const ta = el('textarea', { rows: big ? 2 : 1, placeholder, 'aria-label': '输入问题' }); if (pick) ta.readOnly = true; // 不用 maxlength 静默截断，超出时显示字数并禁止发送（P1-23）
  const files = el('div.att');
  let attached = [], images = [], warned = false;
  const send = el('button.send', { type: 'button', 'aria-label': '发送', disabled: true }, I('send'));
  const counter = el('span.cnt-chars', { 'aria-live': 'polite', hidden: true });
  const full = () => ta.value.trim() + attached.map(attText).join('');
  async function addImage(f) {
    if (!IMG_TYPES.includes(f.type)) { toast(`不支持「${f.name}」的格式，图片可以用 JPG、PNG、GIF、WebP`, { error: true }); return; }
    if (images.length >= 4) { toast('一条消息最多 4 张图片', { error: true }); return; }
    if (f.size > (f.type === 'image/gif' ? 6 : 20) * 1024 * 1024) { toast(`「${f.name}」超过 ${f.type === 'image/gif' ? 6 : 20} MB`, { error: true }); return; } // GIF 不压缩，服务端上限 6MB（R-F304）
    if (!canSee() && !warned) { warned = true; toast('当前模型看不了图片，只会发送图片的文字说明', { ms: 6000 }); }
    const item = { name: f.name || '粘贴的图片', busy: true }; images.push(item); drawFiles(); sync();
    try { const s = await shrink(f); item.preview = s.data; drawFiles(); const r = await api('/api/v2/uploads', { body: { name: item.name, data: s.data, w: s.w, h: s.h } }); item.id = r.id; item.busy = false; }
    catch (e) { images.splice(images.indexOf(item), 1); toast(`上传「${item.name}」失败：${e.message}`, { error: true }); }
    drawFiles(); sync();
  }
  async function addFiles(list) {
    for (const f of list) {
      if (f.type.startsWith('image/')) { await addImage(f); continue; }
      if (OLD_OFFICE.test(f.name || '')) { toast(`「${f.name}」是旧版 Office 格式，另存为 .docx / .xlsx / .pptx 后再添加`, { error: true }); continue; }
      const doc = DOC_EXT.test(f.name || '');
      if (!doc && !TEXT_EXT.test(f.name || '')) { toast(`不支持「${f.name}」的格式。可以添加图片、PDF、Word、Excel、PowerPoint，或 txt、md、csv、json、log 文件`, { error: true }); continue; }
      if (f.size > (doc ? DOC_MAX : 200 * 1024)) { toast(`「${f.name}」超过 ${doc ? '20 MB' : '200 KB'}`, { error: true }); continue; }
      if (attached.length >= 3) { toast('一条消息最多 3 个文件', { error: true }); break; }
      const item = { name: f.name, text: '', busy: true }; attached.push(item); drawFiles(); sync();
      try { const r = doc ? await readDoc(f.name, new Uint8Array(await f.arrayBuffer())) : await readText(f);
        if (r.error) { attached.splice(attached.indexOf(item), 1); toast(r.error, { error: true }); } else Object.assign(item, { text: r.text, enc: r.enc, kind: r.kind, note: r.note, busy: false }); }
      catch { attached.splice(attached.indexOf(item), 1); toast(`读取「${f.name}」失败，重新添加试试`, { error: true }); }
    }
    drawFiles(); sync();
  }
  const fileIn = el('input', { type: 'file', accept: '.txt,.md,.markdown,.csv,.tsv,.json,.log,.pdf,.docx,.xlsx,.pptx,image/png,image/jpeg,image/gif,image/webp', multiple: true, hidden: true, onchange: async () => { const list = [...fileIn.files]; fileIn.value = ''; await addFiles(list); } });
  const drawFiles = () => clear(files, [...images.map((m, i) => el('span.imgchip' + (m.busy ? '.busy' : ''), { title: m.name }, [m.preview ? el('img', { src: m.preview, alt: m.name }) : el('span.xs.muted', {}, '…'), el('button.x', { type: 'button', 'aria-label': `移除图片 ${m.name}`, onclick: () => { images.splice(i, 1); drawFiles(); sync(); } }, I('x'))])),
    ...attached.map((f, i) => { const cut = f.text.length > ATT_MAX, note = f.busy ? '读取中…' : [f.kind && f.note ? `${f.kind} · ${f.note}` : f.kind, wan(f.text.length), cut ? `只发送前 ${wan(ATT_MAX)}` : ''].filter(Boolean).join(' · ');
      return el('span.attf' + (cut ? '.cut' : '') + (f.busy ? '.busy' : ''), { title: `${f.name}：${note}` }, [I('doc'), el('span', {}, f.name), el('span.attn', {}, note), el('button.ib', { type: 'button', 'aria-label': `移除附件 ${f.name}`, onclick: () => { attached.splice(i, 1); drawFiles(); sync(); } }, I('x'))]); })]);
  let running = false;
  const sync = () => {
    const n = full().length, over = n > MSG_MAX;
    counter.hidden = !(over || n > MSG_MAX * 0.8 || attached.length); counter.classList.toggle('over', over);
    counter.textContent = `${n.toLocaleString('en-US')} / ${MSG_MAX.toLocaleString('en-US')} 字`;
    counter.title = over ? '超出字数上限，删减内容或移除附件后再发送' : '问题和附件的总字数';
    send.disabled = !running && ((!ta.value.trim() && !attached.length && !images.length) || images.some(m => m.busy) || attached.some(f => f.busy) || over);
  };
  ta.addEventListener('paste', e => { if (pick) { e.preventDefault(); return; } const fs = [...(e.clipboardData?.files || [])].filter(f => f.type.startsWith('image/')); if (fs.length) { e.preventDefault(); addFiles(fs); } });
  const fit = () => { ta.style.height = 'auto'; ta.style.height = Math.min(200, ta.scrollHeight) + 'px'; };
  const fire = () => {
    if (running) { onStop?.(); return; }
    if (images.some(m => m.busy) || attached.some(f => f.busy)) return;
    const text = ta.value.trim(); if (!text && !attached.length && !images.length) return;
    const body = full(); if (body.length > MSG_MAX) { toast(`问题和附件共 ${body.length.toLocaleString('en-US')} 字，上限 ${MSG_MAX.toLocaleString('en-US')} 字`, { error: true }); return; }
    const imgs = images.map(m => ({ id: m.id, name: m.name })), keep = images, keepAtt = attached;
    // restore：发送失败时把文字、图片、附件都放回输入框（P1-22）；draft 交给新建对话页暂存
    onSend(body, { images: imgs, draft: { text, attached: keepAtt }, restore: () => { ta.value = text; images = keep; attached = keepAtt; drawFiles(); fit(); sync(); } });
    ta.value = ''; attached = []; images = []; drawFiles(); fit(); sync();
  };
  ta.addEventListener('input', () => { fit(); sync(); });
  ta.addEventListener('keydown', e => {
    if (e.key === 'Escape' && running) { e.preventDefault(); onStop?.(); return; }
    if (e.key !== 'Enter' || e.isComposing) return;
    const mod = e.metaKey || e.ctrlKey, wantMod = pref().send_key === 'mod_enter';
    if ((wantMod && mod) || (!wantMod && !e.shiftKey && !mod)) { e.preventDefault(); if (!running) fire(); } // 生成中按 Enter 不停止回答、不清空输入（L-F301）；停止用按钮或 Esc
  });
  send.onclick = fire;
  const node = el('div.composer' + (pick ? '.pick-only' : ''), { ondragover: e => { if (pick) return; if ([...(e.dataTransfer?.items || [])].some(x => x.kind === 'file')) { e.preventDefault(); node.classList.add('drop'); } }, ondragleave: () => node.classList.remove('drop'), ondrop: e => { node.classList.remove('drop'); if (e.dataTransfer?.files?.length) { e.preventDefault(); addFiles([...e.dataTransfer.files]); } } },
    [files, ta, el('div.bar2', {}, [
      el('div.grp', {}, [pick ? null : el('button.ib.s', { type: 'button', 'aria-label': '添加图片或文件', 'data-tip': '添加图片或文件，也可以粘贴、拖入', onclick: () => fileIn.click() }, I('clip')), fileIn, ...[].concat(lead)]),
      el('div.grp.r', {}, [counter, ...[].concat(trail), send])])]);
  return {
    node, ta, focus: () => ta.focus(),
    setDraft(d = {}, imgs = []) { // 新建对话页带过来的内容发送失败：放回对话页的输入框
      ta.value = d.text || ''; attached = (d.attached || []).map(x => ({ ...x }));
      images = imgs.map(x => ({ id: x.id, name: x.name })); for (const m of images) loadImg(m.id).then(u => { m.preview = u; drawFiles(); }).catch(() => {});
      drawFiles(); fit(); sync(); ta.focus(); },
    setRunning(r) { running = r; send.classList.toggle('stop', r); send.replaceChildren(I(r ? 'stop' : 'send')); send.setAttribute('aria-label', r ? '停止生成' : '发送'); if (r) send.dataset.tip = '停止生成（Esc）'; else delete send.dataset.tip; ta.disabled = false; sync(); },
    setDisabled(d, why) { ta.disabled = d; ta.placeholder = d ? why : placeholder; send.disabled = d; },
  };
}

// 深度思考开关：只有可用模型里有支持思考模式的才显示
const canThink = () => (state.boot?.models || []).some(m => m.available && m.thinking);
// 联网搜索开关：管理员在配置台「设置 › 联网搜索」开启、且有可用的支持联网的模型时才能用；否则置灰，点击说明原因并给出配置入口。
// 2026-12-01：联网搜索能力已删掉（输入框里的开关、配置端的状态轮询一起去掉）
function thinkToggle(get, set) {
  if (!canThink()) return null;
  const btn = el('button.pick.tog.think', { type: 'button', 'aria-label': '深度思考', 'data-tip': '先推理再回答，适合复杂问题；更慢，消耗更多 Token' });
  const draw = () => { btn.classList.toggle('on', !!get()); btn.setAttribute('aria-pressed', String(!!get())); btn.replaceChildren(I('spark'), el('span.lbl-txt', {}, '深度思考')); };
  btn.onclick = async () => { try { await set(!get()); } catch (e) { toast(e.message, { error: true }); } draw(); };
  draw(); return btn;
}

// 「更多」：路由策略、回答模型（手动策略时）、路由参数收在输入框右侧的一个菜单里，新建对话页还有身份。
// 菜单每行写当前值，点开是原来的选择菜单或路由参数对话框，行为不变；有一项不是默认值时，按钮上显示小圆点，那一行的值标成蓝色
// 2026-12-08 用户定：切到手动路由后，接着弹出「回答模型」让用户选（策略切换会重建「更多」按钮，新按钮挂上后再打开）
let openNext = null;
function moreCtl(rows) {
  // 2026-12-10 用户定：不再收进「更多」，每一项直接是输入框右侧的一个下拉框，上面写当前值
  rows = rows.filter(Boolean);
  if (!rows.length) return null;
  const box = el('span.picks');
  const btns = rows.map(r => {
    const val = el('span.lbl-txt');
    const b = el('button.pick.dd', { type: 'button', 'aria-haspopup': 'menu' }, [I(r.icon), val, I('down', 'chev')]);
    b.onclick = () => r.open(b, draw);
    return { r, b, val };
  });
  function draw() {
    for (const { r, b, val } of btns) {
      val.textContent = r.value();
      b.classList.toggle('set', !!r.changed());
      b.dataset.tip = r.label;
      b.setAttribute('aria-label', `${r.label}：${r.value()}`);
    }
  }
  box.append(...btns.map(x => x.b));
  box.refresh = draw; draw();
  if (openNext) { const want = openNext; openNext = null; const x = btns.find(y => y.r.label === want); if (x) setTimeout(() => { if (x.b.isConnected) x.r.open(x.b, draw); }, 0); }
  return box;
}
// 路由策略：policies、current、def 都是函数（身份切换、改策略后会变）
function policyRow({ policies, current, def, onPick, busy: isBusy }) {
  return { icon: 'route', label: '路由策略', value: () => policies().find(p => p.policy_id === current())?.name || '选择策略', changed: () => !!current() && !!def() && current() !== def(),
    open: (anchor, redraw) => (isBusy?.() ? toast('回答生成中，完成后再切换策略') : menu(anchor, [{ header: '路由策略' },
      ...policies().map(p => ({ label: p.name, hint: p.hint || '', /* v2.16 C-1635：不再拼 cost（费用低 / 费用较高） */ checked: p.policy_id === current(), onClick: async () => { const toManual = p.route_type === 'manual' && p.policy_id !== current(); if (toManual) openNext = '回答模型'; try { await onPick(p.policy_id); } finally { if (openNext === '回答模型' && toManual) setTimeout(() => { openNext = null; }, 0); } redraw(); } }))], { align: 'right' })) };
}
function identityRow({ identity, products, onIdentity }) {
  if (!products?.length) return null;
  const cur = () => products.find(p => p.product_id === identity().product_id);
  return { icon: 'user', label: '身份', sep: true, value: () => (identity().type === 'preview' ? `预览：${cur()?.name || '—'}` : '智能交互助手'), changed: () => identity().type === 'preview',
    open: anchor => menu(anchor, [{ header: '身份' }, { label: '智能交互助手', checked: identity().type !== 'preview', onClick: () => onIdentity({ type: 'assistant' }) },
      ...products.map(pr => ({ label: `预览：${pr.name}`, hint: '不计入数据', checked: identity().product_id === pr.product_id, onClick: () => onIdentity({ type: 'preview', product_id: pr.product_id }) }))], { align: 'right' }) };
}
function modelRow(get, set, { candidates, busy: isBusy } = {}) {
  const avail = candidates || (state.boot?.models || []).filter(m => m.available); // 手动策略只能从策略的候选模型里选
  const cur = () => (get() && avail.some(m => m.model_id === get()) ? get() : '');
  const shown = () => cur() || avail[0]?.model_id;
  return { icon: 'cpu', label: '回答模型', value: () => avail.find(m => m.model_id === shown())?.name || modelName(shown()) || '—', changed: () => !!cur() && cur() !== avail[0]?.model_id,
    open: (anchor, redraw) => { if (isBusy?.()) return toast('回答生成中，完成后再切换模型');
      menu(anchor, [{ header: '回答模型' }, ...avail.map(m => ({ label: m.name, checked: m.model_id === shown(), onClick: async () => { try { await set(m.model_id); redraw(); } catch (e) { toast(e.message, { error: true }); } } }))], { align: 'right' }); } };
}
// 本对话的路由参数：聚合开关、成本—效果偏好、手动聚合的第二回答模型与聚合模型、组件识别；策略不允许的项显示为不可改
const ALPHA_OPTS = [[null, '跟随策略'], [0, '成本优先'], [0.2, '偏向成本'], [0.5, '均衡'], [0.8, '偏向效果'], [1, '效果优先']];
function routeRow({ policy, get, set, busy: isBusy, manualModel }) {
  if (!policy) return null;
  const r = () => get() || {};
  const summary = () => { const x = r(), parts = [];
    if (x.aggregate === 'on' || x.aggregate === 'off') parts.push(x.aggregate === 'on' ? '聚合开' : '聚合关');
    if (x.alpha != null) parts.push(ALPHA_OPTS.find(([v]) => v === x.alpha)?.[1]);
    if (x.second_model || x.aggregator_model) parts.push('已指定聚合模型');
    if (x.ui_intent === false) parts.push('组件识别关');
    return parts.filter(Boolean).join(' · '); };
  return { icon: 'gear', label: '路由参数', value: () => summary() || '跟随策略', changed: () => !!summary(), open: (anchor, redraw) => routeDialog({ policy, r, set, isBusy, manualModel, done: redraw }) };
}
async function routeDialog({ policy, r, set, isBusy, manualModel, done }) {
  if (isBusy?.()) return toast('回答生成中，完成后再调整路由参数');
  const x = { aggregate: r().aggregate || 'auto', alpha: r().alpha ?? null, second_model: r().second_model || '', aggregator_model: r().aggregator_model || '', ui_intent: r().ui_intent !== false };
  const cands = policy.candidates || [], manual = policy.route_type === 'manual';
  const aggWhy = !policy.allow_aggregation ? '这条策略不允许聚合' : !policy.allow_agg_override ? `策略固定为默认${policy.default_aggregation === 'on' ? '开' : '关'}` : cands.length < 2 ? '至少需要两个候选模型' : '';
  const costWhy = manual ? '手动路由不按成本排序' : !policy.allow_cost_effect_preference ? '这条策略不允许调整' : '';
  const body = el('div.cb-form');
  const sel = (val, opts, on, label, disabled) => { const s0 = el('select.in', { 'aria-label': label, disabled: !!disabled, onchange: e => on(e.target.value) }, opts.map(([v, t]) => el('option', { value: v ?? '', selected: String(v ?? '') === String(val ?? '') }, t))); return s0; };
  const field = (label, ctl, help) => el('div.field', {}, [el('label', {}, label), ctl, help ? el('div.help', {}, help) : null]);
  // v2.16 L-1632：策略不允许改聚合时，开关整组置灰（不可点），说明写原因
  const aggSeg = () => { const g = seg([['auto', `跟随策略（默认${policy.default_aggregation === 'on' ? '开' : '关'}）`], ['on', '本对话开'], ['off', '本对话关']], aggWhy ? 'auto' : x.aggregate, k => { if (aggWhy) return; x.aggregate = k; draw(); });
    if (aggWhy) { g.classList.add('dis'); g.setAttribute('aria-disabled', 'true'); g.querySelectorAll('button').forEach(b => { b.disabled = true; }); } return g; };
  const draw = () => clear(body,
    field('双模型聚合', aggSeg(), aggWhy || '两个模型分别回答后汇总，效果更好，调用更多模型'), // v2.16 C-1635
    field('成本—效果偏好', sel(x.alpha, ALPHA_OPTS, v => { x.alpha = v === '' ? null : Number(v); }, '成本—效果偏好', costWhy), costWhy),
    manual && !aggWhy ? el('div.grid2', {}, [
      field('第二回答模型', sel(x.second_model, [['', '按候选顺序'], ...cands.filter(m => m.model_id !== (manualModel?.() || cands[0]?.model_id)).map(m => [m.model_id, m.name])], v => { x.second_model = v; }, '第二回答模型')),
      field('聚合模型', sel(x.aggregator_model, [['', '第一个回答模型'], ...cands.map(m => [m.model_id, m.name])], v => { x.aggregator_model = v; }, '聚合模型'))]) : null,
    field('组件识别', seg([[true, policy.ui_intent ? '跟随策略（开）' : '策略已关闭'], [false, '本对话关闭']], x.ui_intent, k => { if (!policy.ui_intent) return; x.ui_intent = k; draw(); }), policy.ui_intent ? '关闭后只用文字回答，不出卡片' : null));
  draw();
  const ok = await dialog({ title: '本对话的路由参数', okText: '保存', body, onOk: async () => { await set({ aggregate: aggWhy ? 'auto' : x.aggregate, alpha: costWhy ? null : x.alpha, second_model: x.second_model, aggregator_model: x.aggregator_model, ui_intent: x.ui_intent }); return true; } });
  if (ok) { done?.(); toast('从下一轮开始生效'); }
}

// ---------- 新建对话 ----------
// 2026-12-04 用户定：一条回答里连着出现的多张卡片合成一个底色块（中间用细线分开），不再一张卡一块
function groupCards(body) {
  const kids = [...body.children]; let run = [];
  const flush = () => { if (run.length > 1) { const g = el('div.inst-group', { 'data-n': run.length }); const st = run[0].getAttribute('style'); if (st) g.setAttribute('style', st); run[0].before(g); g.append(...run);
    // 2026-12-07 用户定：配置端（新建对话、对话体验）给组合卡片标注——上方写「组合卡片 · n 个组件」，每个组件左上角标序号和名称；用户端不标
    if (document.body.classList.contains('pg-on')) { const names = run.map(x => x.dataset.cname || '组件'); g.before(el('div.ig-cap', {}, [el('b', {}, '组合卡片'), el('span', {}, `${run.length} 个组件：${names.map((n, i) => `${i + 1} ${n}`).join('、')}`)])); run.forEach((x, i) => x.prepend(el('span.ig-ix', {}, [el('i', {}, String(i + 1)), names[i]]))); } }
    run = []; };
  for (const k of kids) { if (k.classList.contains('inst')) run.push(k); else flush(); }
  flush();
}
export async function newChat(view) {
  const boot = state.boot = await api('/api/v2/bootstrap'); state.me = boot.me;
  let policyId = boot.preferences.default_policy_id || boot.workspace.default_policy_id || boot.policies[0]?.policy_id;
  const fromUrl = new URLSearchParams(location.search).get('product'); // 产品的前端地址：?product=<产品 ID>&key=<前端 Key>，用这个产品的身份对话
  const fe = state.product; // 产品前端地址进来：终端用户身份（计入数据），带上前端 Key（MK-04）
  let identity = fe ? { type: 'product', product_id: fe.product.product_id, key: new URLSearchParams(location.search).get('key') || '' } : fromUrl && (boot.products || []).some(p => p.product_id === fromUrl) ? { type: 'preview', product_id: fromUrl } : { type: 'assistant' }, manual = '', thinking = false /* 2026-12-04：去掉深度思考 */, webSearch = false, route = {};
  let policies = boot.policies;
  if (fe) { policies = fe.policies || []; policyId = fe.default_policy_id && policies.some(p => p.policy_id === fe.default_policy_id) ? fe.default_policy_id : policies[0]?.policy_id || ''; } // DF-12：策略按这个产品自己那套
  else if (identity.type === 'preview') { // L-912：产品前端地址进来，策略列表和默认策略都按这个产品取
    try { const pr = await api('/api/v2/policies?product_id=' + encodeURIComponent(identity.product_id)); policies = pr.policies; policyId = pr.default_policy_id && policies.some(p => p.policy_id === pr.default_policy_id) ? pr.default_policy_id : policies[0]?.policy_id; } catch { policyId = ''; }
  }
  let defPolicy = policyId; // defPolicy：当前身份下的默认策略，「更多」上的小圆点据此判断
  const idChip = el('div.hero-id');
  const lead = el('span.grp'), trail = el('span.grp');
  const hk = chatHooks.hero?.() || null;
  const drawCtl = () => {
    if (hk?.noRoute) { clear(lead); clear(trail); chatHooks.composerLead && lead.append(chatHooks.composerLead()); return; } // 智能交互模式：不出路由策略选项
    const pol = policies.find(p => p.policy_id === policyId);
    clear(lead); // 2026-12-04 用户定：去掉深度思考（联网搜索 12-01 已删）
    chatHooks.composerLead && lead.append(chatHooks.composerLead()); // 对话体验：输入框里的模式切换
    clear(trail, moreCtl([
      policyRow({ policies: () => policies, current: () => policyId, def: () => defPolicy, onPick: id => { policyId = id; manual = ''; route = {}; drawCtl(); } }),
      pol?.route_type === 'manual' ? modelRow(() => manual, v => { manual = v; }, { candidates: pol.candidates }) : null,
      routeRow({ policy: pol, get: () => route, set: v => { route = v; }, manualModel: () => manual }),
    ]));
  };
  const c = composer({ placeholder: hk?.placeholder || '今天想解决什么问题？', big: true, lead, trail, onSend: async (text, o) => { const { restore } = o;
    c.setDisabled(true, '正在创建对话…');
    try {
      const d = await api('/api/v2/conversations', { body: { identity, policy_id: policyId, manual_model: manual, thinking, web_search: webSearch, ...(Object.keys(route).length ? { route } : {}), ...(chatHooks.newBody || {}) } });
      sessionStorage.setItem('pending:' + d.conversation.id, JSON.stringify({ text, images: o.images || [], draft: o.draft })); changed(); chatHooks.openConv ? chatHooks.openConv(d.conversation.id) : go('c/' + d.conversation.id);
    } catch (e) { toast(e.message, { error: true }); restore(); c.setDisabled(false); }
  } });
  drawCtl();
  const ready = boot.readiness;
  const notice = ready.ready ? null : Object.assign(alertBar('warn', '助手暂时不可用，请联系管理员'), { title: ready.reason || '' });
  notice?.classList.add('hero-note');
  if (!ready.ready) c.setDisabled(true, '');
  // 示例问题：用户自己会打的整句话，点了直接发送；每条都会用到一种交互卡片
  const tpl = hk?.starters ? hk.starters : fe ? (fe.starters || []).slice(0, 4) : [['layers', '预算 3 万以内，有什么客服系统套餐推荐'], ['list', '比较几家快递公司的报价和时效'], ['clock', '帮我预约下周上门安装'], ['chart', '把各地区订单量做成柱状图']]; // 产品前端：这个产品自己的示例问题
  const sendNow = v => { c.ta.value = v; c.ta.dispatchEvent(new Event('input')); c.send?.() ?? c.node.querySelector('button.send')?.click(); };
  view.append(el('div.hero', {}, [
    el('div.greet', {}, [brandMark('lg'), el('h1', {}, hk?.title || (fe ? fe.greeting || `你好，我是${fe.product.name}` : greet()))]),
    hk?.sub ? el('p.hero-sub', {}, hk.sub) : null,
    idChip, hk?.switcher ? el('div.hero-sw', {}, hk.switcher()) : null, c.node, notice,
    el('div.quick', {}, tpl.map(([ic, v]) => el('button', { type: 'button', onclick: () => sendNow(v) }, [I(ic), el('span', {}, el('b', {}, v))]))),
  ]));
  const carried = sessionStorage.getItem('draft:new'); // 对话在别处被删除时没发出去的草稿（P1-62）
  if (carried) { sessionStorage.removeItem('draft:new'); c.ta.value = carried; c.ta.dispatchEvent(new Event('input')); }
  c.focus();
}

// ---------- 思考过程 ----------
// 每轮回答一个「思考过程」，按顺序列出路由决策 → 深度思考 → 联网搜索 / 阅读链接 → 组件调用 → 模型调用。
// 生成中按收到的 stage、reasoning、search 事件逐步出现；完成后来自调用记录（trace）和消息上的 reasoning / searches / sources。
// 配置台「路由分析」的调用详情也调用 cot(trace, open, insts)；样式在 cot.css（对话助手和配置台都加载）
// 紧凑表（table.mini）：nums 是右对齐的数值列序号，win 是胜出行
const tbl = (cols, rows, win, nums = []) => el('div.mini-w', {}, el('table.mini', {}, [el('thead', {}, el('tr', {}, cols.map((c, k) => el('th', { class: nums.includes(k) ? 'r' : null }, c)))),
  el('tbody', {}, rows.map((r, i) => el('tr', { class: i === win ? 'win' : null }, r.map((x, k) => el('td', { class: nums.includes(k) ? 'r' : null }, x)))))]));
const f3 = v => (v == null ? '—' : Number(v).toFixed(2));
const sec = ms => `${(ms / 1000).toFixed(2)} 秒`;
// 聚合决策：请求 / 生效开关、聚合模型怎么选出来的
function aggBlock(trace) {
  const g = trace.aggregation; if (!g || (!g.used && g.effective !== 'on' && g.requested === 'auto')) return null;
  const name = id => trace.model_names?.[id] || id;
  const how = !g.used ? '' : g.mode === 'manual' ? '手动策略：用指定的聚合模型，没指定时用第一个回答模型' : trace.policy_snapshot?.params?.aggregation_model_mode === 'fixed' ? '策略指定的聚合模型' : '按聚合权重给候选打分，取最高分';
  return el('div.det-sec', {}, [
    el('div', { 'data-tip': `请求：${{ auto: '跟随策略', on: '开', off: '关' }[g.requested] || g.requested}；生效：${g.effective === 'on' ? '开' : '关'}；${g.allowed ? '策略允许' : '策略不允许'}` }, [el('b', {}, '双模型聚合'), `　${g.used ? `${(g.candidates || []).map(name).join('、')} 分别回答，由 ${name(g.model_id)} 汇总` : '本轮没有聚合'}`]),
    how ? el('div.note', {}, how) : null,
    g.ranking?.length ? tbl(['模型', '本任务', '知识', '学术', '聚合分'], g.ranking.map(r => [name(r.model_id), f3(r.task), f3(r.knowledge), f3(r.judgment), f3(r.score)]), g.ranking.findIndex(r => r.model_id === g.model_id), [1, 2, 3, 4]) : null,
    g.ranking?.length ? el('div.note', {}, `聚合分 = ${g.weights?.task ?? 0.6} × 本任务 + ${g.weights?.knowledge ?? 0.2} × 知识 + ${g.weights?.judgment ?? 0.2} × 学术`) : null]);
}
function preferBtn(trace, mid) { // 「更认可这份回答」：记一条反馈事件，用于评估聚合与模型画像
  const on = trace.preferred_model === mid;
  const b = el('button.btn.g.s', { type: 'button', disabled: on || !trace.trace_id, 'aria-pressed': String(on), onclick: async () => { try { await api(`/api/v2/traces/${trace.trace_id}/prefer`, { body: { model_id: mid } }); trace.preferred_model = mid; b.textContent = '已标记为更好'; b.disabled = true; } catch (e) { toast(e.message, { error: true }); } } }, on ? '已标记为更好' : '标记为更好');
  return b;
}
// 时间线：每一步一个图标。步骤名在生成中和完成后不变（参照 Claude 的思考与工具调用时间线）
const STEP = { route: ['route', '路由决策'], think: ['spark', '深度思考'], search: ['globe', '网页搜索'], link: ['link', '阅读链接'], comp: ['layers', '组件调用'], calls: ['cpu', '模型调用'] };
const ANSWER_ROLES = ['answer', 'fallback', 'aggregator', 'aggregate']; // v2.16 L-1637：旧数据里聚合调用的角色名是 aggregate
const isAgg = c => c.role === 'aggregator' || c.role === 'aggregate';
const secs1 = ms => ((ms || 0) < 100 ? '不到 0.1 秒' : `${(ms / 1000).toFixed(1)} 秒`);
const taskText = t => (t.task ? `${(t.tasks || [t.task]).map(x => TASK[x] || x).join('、')}${t.domain ? ' · ' + t.domain : ''}` : '');
// 一步：图标 / 名称 / 结论 / 右侧依据，下面是这一步的内容。mode：ok 完成、run 进行中、f 失败
function tlStep({ k, value, meta, mode = 'ok', body }) {
  const [icon, name] = STEP[k];
  return el(`div.tl-step.s-${k}${mode === 'ok' ? '' : '.' + mode}`, { role: 'listitem' }, [
    el('span.tl-ic', {}, I(mode === 'f' ? 'warn' : icon)),
    el('div.tl-main', {}, [el('div.tl-h', {}, [el('b', {}, name), value ? el('span.v', { title: value }, value) : null, meta ? el('span.m', {}, meta) : null]), ...[].concat(body ?? []).filter(Boolean)])]);
}
// 路由决策里的一行：名称 / 结论 / 右侧依据；有明细时可以单独展开
function rdRow(k, v, meta, body, f) {
  const kids = [].concat(body ?? []).filter(Boolean);
  const h = [el('span.k', {}, k), el('span.v' + (f ? '.f' : ''), {}, v), kids.length ? I('down', 'chev') : null, meta ? el('span.m', {}, meta) : null];
  return kids.length ? el('details.rd-row', {}, [el('summary.rd-h', {}, h), el('div.det', {}, kids)]) : el('div.rd-row', {}, el('div.rd-h', {}, h));
}
const peek = (label, kids) => el('details.peek', {}, [el('summary', {}, label), ...kids]); // 「查看……」：表格、参数这类明细默认收起

// 深色下主按钮文字：主题填了 btn_fg 就用它，没填按对比度在白色和深色字里取高的一边（R-4.5）
const hexLum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const isHex = v => /^#[0-9a-fA-F]{6}$/.test(v || '');
function btnFgOf(d) { if (isHex(d.btn_fg)) return d.btn_fg; const bg = isHex(d.btn_bg) ? d.btn_bg : isHex(d.primary) ? d.primary : '#8E9BF5', L = hexLum(bg); return (1.05 / (L + 0.05)) >= 4.5 ? '#FFFFFF' : '#0F1116'; }
// 主题有深色一套、系统是深色时：侧栏、顶栏、输入框、正文、思考过程一起换成主题的深色（只在用户端）
export function darkShell(d) {
  const b = document.body, keys = ['--panel', '--bg', '--sunken', '--soft', '--hover', '--t1', '--t2', '--t3', '--t4', '--line', '--line2', '--line3', '--cb-side-bg', '--cb-on', '--blue', '--blue-h', '--blue-a', '--blue-w', '--sel', '--blue-b', '--win', '--btn-fg'];
  if (!d) { if (b.classList.contains('cb-dark')) { b.classList.remove('cb-dark'); for (const k of keys) b.style.removeProperty(k); b.style.colorScheme = ''; } return; }
  const mix = (a, p, c) => `color-mix(in srgb, ${a} ${p}%, ${c})`, sf = d.surface || '#1E1E24', tx = d.text || '#ECECF1';
  const v = { '--panel': sf, '--bg': d.page_bg || '#121216', '--sunken': d.subtle || mix(tx, 6, sf), '--soft': d.subtle || mix(tx, 4, sf), '--hover': mix(tx, 9, sf), '--t1': tx, '--t2': d.text_2 || mix(tx, 75, sf), '--t3': d.text_3 || mix(tx, 55, sf), '--t4': mix(d.text_3 || tx, 60, sf),
    '--line': d.border || mix(tx, 14, sf), '--line2': mix(tx, 20, sf), '--line3': mix(tx, 28, sf), '--cb-side-bg': mix(d.page_bg || '#121216', 55, sf), '--cb-on': mix(tx, 12, sf),
    '--blue': d.primary || '#8E9BF5', '--blue-h': d.primary || '#8E9BF5', '--blue-a': d.primary || '#8E9BF5', '--blue-w': d.primary_weak || mix(d.primary || '#8E9BF5', 18, sf), '--sel': d.primary_weak || mix(d.primary || '#8E9BF5', 14, sf), '--blue-b': mix(d.primary || '#8E9BF5', 40, sf), '--win': mix(d.primary || '#8E9BF5', 12, sf), '--btn-fg': btnFgOf(d) };
  b.classList.add('cb-dark'); b.style.colorScheme = 'dark'; for (const [k, x] of Object.entries(v)) b.style.setProperty(k, x);
}
function routeStep(t) {
  const u = t.ui_decision || {}, calls = t.calls || [], failed = t.status === 'failed';
  const nm = id => t.model_names?.[id] || id, fm = t.final_model ? nm(t.final_model) : null;
  const manual = t.switch_result === 'manual' || u.router === 'manual' || t.policy_snapshot?.route_type === 'manual';
  const router = calls.find(c => c.role === 'router'), tasks = taskText(t);
  const how = t.switch_result === 'fallback' ? '兜底' : t.switch_result === 'aggregated' ? '双模型聚合' : '';
  const rp = t.route_params;
  const rows = [
    rdRow('任务识别', manual ? '跳过 · 手动路由' : u.router === 'call_failed' ? (t.degraded ? '路由器调用失败，由兜底模型直接回答' : '路由器调用失败，按知识问答排序') : u.router === 'failed' ? '没识别出任务，按知识问答处理' : tasks || (failed ? '没有完成' : '—'),
      router ? `${router.display_name || nm(router.model_id)} · ${router.latency_ms != null ? sec(router.latency_ms) : '—'}` : '', null, ['failed', 'call_failed'].includes(u.router) || (failed && !tasks && !manual)),
    t.ui_decision ? rdRow('交互判断', u.enabled === false ? '已关闭组件识别' : `${u.need_label || '—'}${u.intent ? ' · ' + u.intent : ''}${u.missing_slots?.length ? ' · 缺少' + u.missing_slots.join('、') : ''}`, manual ? '按关键词估计' : '',
      [t.probing ? el('div', {}, [el('b', {}, `追问策略「${t.probing.level_label}」`), `：${t.probing.reason}`]) : null,
        Object.keys(u.known_slots || {}).length ? el('div', {}, '已知信息：' + Object.entries(u.known_slots).map(([k, v]) => `${k} ${v}`).join(' · ')) : null]) : null,
    fm || t.ranking ? rdRow('模型选择', `${fm || '—'}${t.ranking && t.final_model ? ' · 综合分 ' + f3(t.ranking.find(r => r.model_id === t.final_model)?.score) : ''}${how ? ' · ' + how : ''}`, t.ranking ? '' : t.degraded ? '路由器失败，用兜底模型' : manual ? '手动指定' : '', [
      t.ranking ? tbl(['模型', '任务', '领域', '组件能力', '质量', '便宜', '综合'], t.ranking.map(r => [nm(r.model_id), f3(r.task_quality), r.domain_quality == null ? '—' : f3(r.domain_quality), r.supports === false ? '不支持' : r.ui != null ? el('span', { title: UISRC[r.ui_src] || '' }, `${f3(r.ui)} · ${r.ui_src || '—'}`) : '—', f3(r.quality), f3(r.cheap), f3(r.score)]), t.ranking.findIndex(r => r.model_id === t.final_model), [1, 2, 3, 4, 5, 6]) : null,
      t.ranking ? el('div.note', {}, [`综合分 = α × 质量 + (1 − α) × 便宜${t.effective_alpha != null ? `，α（成本—效果偏好）= ${t.effective_alpha}` : ''}。`, t.domain_weight ? `质量 = (1 − β) × 任务分 + β × 领域匹配，β（专业领域权重）= ${t.domain_weight}；识别到领域「${t.domain}」，擅长记 1，否则 0.5。` : t.domain ? `识别到领域「${t.domain}」，专业领域权重为 0，不影响排序。` : '', t.ui_weight ? `需要组件时，组件能力占质量分的 ${Math.round(t.ui_weight * 100)}%。` : '']) : null,
      rp && (rp.aggregate !== 'auto' || rp.alpha != null || rp.second_model || rp.ui_intent === false) ? el('div.note', {}, `本对话路由参数：${[rp.aggregate !== 'auto' ? `聚合${rp.aggregate === 'on' ? '开' : '关'}` : '', rp.alpha != null ? (ALPHA_OPTS.find(([v]) => v === rp.alpha)?.[1] || `成本—效果 ${rp.alpha}`) : '', rp.second_model ? `第二回答模型 ${nm(rp.second_model)}` : '', rp.ui_intent === false ? '组件识别关' : ''].filter(Boolean).join('、')}${rp.ignored?.length ? `（${rp.ignored.map(k => ({ aggregate: '聚合开关', alpha: '成本—效果偏好' }[k] || k)).join('、')}策略不允许调整，按策略执行）` : ''}`) : null,
      aggBlock(t),
      t.candidate_answers?.length ? el('details.cands', {}, [el('summary', {}, `查看 ${t.candidate_answers.length} 份候选回答`), ...t.candidate_answers.map(a => el('div.cand', {}, [el('div.cand-h', {}, [el('b', {}, nm(a.model_id)), preferBtn(t, a.model_id)]), el('div.cand-t', {}, a.content)]))]) : null]) : null,
  ];
  const notes = (t.steps || []).filter(s => !/Mock/.test(s));
  const value = [manual ? '手动指定' : tasks, fm ? fm + (how ? ` · ${how}` : '') : ''].filter(Boolean).join(' · ') || (failed ? '没有完成' : '');
  return { k: 'route', mode: failed && !tasks && !manual && !fm ? 'f' : 'ok', value, meta: t.policy_name || '', chip: fm || tasks, body: [el('div.rd', {}, rows), notes.length ? el('ul.rd-notes', {}, notes.map(s => el('li', {}, s))) : null] };
}
// 生成中的路由决策：收到 route 事件前在进行中；之后按事件里的任务、策略、交互判断和模型排序完整展示（回答模型以后续 stage 为准，可能换成兜底或聚合）
function liveRoute(t, m) {
  if (m.route) { const r = routeStep({ ...m.route, ...Object.fromEntries(Object.entries(t).filter(([, v]) => v != null)) }); const sg = m.stage;
    if (sg?.model && (sg.fallback || sg.aggregate)) r.value = [taskText(m.route), `${sg.model} · ${sg.fallback ? '兜底' : '双模型聚合'}`].filter(Boolean).join(' · ');
    return r; }
  const sg = m.stage, done = !!(sg || m.text || m.reasoning || m.search || t.task);
  const model = sg?.model ? sg.model + (sg.fallback ? ' · 兜底' : sg.aggregate ? ' · 双模型聚合' : '') : '';
  return { k: 'route', mode: done ? 'ok' : 'run', value: [taskText(t), model].filter(Boolean).join(' · '), meta: t.policy_name || '', chip: sg?.model || taskText(t) };
}
// 模型的思考内容（DeepSeek reasoning_content）：完成后最多 132px，超出渐隐 +「展开全部」；生成中贴底显示最新内容
function thinkText(text, live) {
  if (live) { const inner = el('div', {}, text), body = el('div.think-body.live', {}, inner); body.measure = () => body.classList.toggle('over', inner.offsetHeight > body.clientHeight + 2); return [body]; }
  const body = el('div.think-body', {}, text);
  const more = el('button.lnk.think-more', { type: 'button', hidden: true, 'aria-expanded': 'false', onclick: () => { const full = body.classList.toggle('full'); body.classList.toggle('fade', !full); more.textContent = full ? '收起' : '展开全部'; more.setAttribute('aria-expanded', String(full)); } }, '展开全部');
  body.measure = () => { if (body.classList.contains('full')) return; const over = body.scrollHeight > body.clientHeight + 2; body.classList.toggle('fade', over); more.hidden = !over; };
  return [body, more];
}
function thinkStep(t, { reasoning, live, ms }) {
  const tc = (t.calls || []).find(c => ANSWER_ROLES.includes(c.role) && c.thinking);
  if (!reasoning && !tc && !t.thinking && !live?.stage?.thinking) return null;
  const run = !!live && !live.text, secs = ms || tc?.latency_ms;
  return { k: 'think', mode: run ? 'run' : 'ok', value: run ? '' : secs ? `用时 ${Math.max(1, Math.round(secs / 1000))} 秒` : '', meta: tc?.reasoning_tokens ? `${n0(tc.reasoning_tokens)} Token` : '', chip: '深度思考', body: reasoning ? thinkText(reasoning, run) : null };
}
// 来源列表（模型服务返回的网页，新窗口打开）：单列，超过 4 条折叠
function srcList(list, head) {
  const rows = list.map((s, i) => el('a.src', { href: s.url, target: '_blank', rel: 'noopener noreferrer', title: s.snippet || s.title, hidden: i >= 4 }, [el('span.n', {}, String(i + 1)), el('span.t', {}, s.title), s.site ? el('span.s', {}, s.site) : null]));
  const box = el('div.srcs' + (head ? '' : '.tl-srcs'), {}, [head, ...rows].filter(Boolean));
  if (list.length > 4) { const b = el('button.src-more', { type: 'button', 'aria-expanded': 'false', onclick: () => { const show = b.getAttribute('aria-expanded') !== 'true'; rows.slice(4).forEach(r => { r.hidden = !show; }); b.setAttribute('aria-expanded', String(show)); b.replaceChildren(I('down'), show ? '收起' : `展开其余 ${list.length - 4} 条`); } }, [I('down'), `展开其余 ${list.length - 4} 条`]); box.append(b); }
  return box;
}
// 回答下方只列回答里引用了的来源；全部搜索结果在思考过程的「联网搜索」里
function citesBlock(m) { const list = (m.sources || []).filter(s => s.cited); return list.length ? srcList(list, el('div.srcs-h', {}, [I('globe'), el('b', {}, `引用来源 ${list.length}`)])) : null; }
// 联网搜索、阅读链接：消息上的 searches（「阅读 网址」是读链接）/ sources，生成中的 search 事件；配置台的调用记录里只有 web.searches 和来源个数
function webSteps(t, { searches, sources, live }) {
  const raw = Array.isArray(searches) ? searches : Array.isArray(t.web?.searches) ? t.web.searches : [];
  const qs = raw.filter(s => !/^阅读 /.test(s)), links = [...new Set([...raw.filter(s => /^阅读 /.test(s)).map(s => s.slice(3)), ...(live?.links || [])])];
  const src = Array.isArray(sources) ? sources : [], nSrc = src.length || (typeof t.web?.sources === 'number' ? t.web.sources : 0);
  const nQ = typeof t.web?.searches === 'number' ? t.web.searches : 0; // 对话删除后调用记录只留次数
  const s = live?.search && live.search.status !== 'call_completed' ? live.search : null;
  const out = [], srcBody = src.length ? srcList(src) : null;
  const hasSearch = qs.length || nQ || (s && !s.url) || (live?.search && !live.search.url) || (nSrc && !links.length);
  if (hasSearch) out.push({ k: 'search', mode: s && !s.url ? 'run' : 'ok', value: live ? '' : nSrc ? `${nSrc} 个来源` : '没有找到来源', chip: nSrc ? `${nSrc} 个来源` : '网页搜索',
    body: [qs.length ? el('div.tl-qs', {}, qs.map(q => el('span.tl-q', { title: q }, [I('search'), el('span', {}, q)]))) : nQ ? el('div.note', {}, `搜索了 ${nQ} 次`) : null, srcBody] });
  if (links.length || s?.url) out.push({ k: 'link', mode: s?.url ? 'run' : 'ok', value: live ? '' : `${links.length} 个链接`, chip: '阅读链接',
    body: [el('div.tl-links', {}, links.map(u => (/^https?:\/\//.test(u) ? el('a', { href: u, target: '_blank', rel: 'noopener noreferrer', title: u }, u) : el('span', {}, u)))), hasSearch ? null : srcBody] });
  return out;
}
// 生成中的组件调用：已经选好交给回答模型的候选组件，回答结束后换成实际调用的组件
function liveComp(m) {
  const u = m.route?.ui_decision; if (!u || u.enabled === false || !u.need || u.need === 'none') return null;
  const offered = u.offered || [], value = offered.length ? `候选 ${offered.join('、')}` : '库里没有合适的组件';
  return { k: 'comp', mode: 'run', value, meta: u.need_label || '', chip: offered[0] || '', body: [u.candidates?.length ? peek(`查看 ${u.candidates.length} 个候选组件`, [tbl(['组件', '版本', '意图', '有效率', '类目', '得分'], u.candidates.map(c => [c.name || c.component_id, `v${c.version}`, f3(c.intent), f3(c.effect), c.cat ? '匹配' : '—', f3(c.score)]), -1, [2, 3, 5])]) : null] };
}
function compStep(t, insts) {
  const u = t.ui_decision; if (!u || u.enabled === false) return null;
  const sel = u.selected || [], inv = u.invalid_calls || [];
  if ((!u.need || u.need === 'none') && !sel.length && !inv.length && !insts.length) return null;
  const names = [...new Set([...sel.map(s => s.name || s.component_id), ...insts.map(i => i.component_name)].filter(Boolean))]; // 卡片已经出来了就以实际出的卡片为准
  const value = names.length ? names.join('、') : u.result === 'degraded' ? '参数无效，改用文字回答' : u.gap ? '库里没有合适的组件' : u.model_supports === false ? '回答模型不支持组件调用' : '没有调用组件';
  const params = (insts.length ? insts.map(i => [i.component_name, i.params]) : sel.map(s => [s.name, s.params])).filter(([, p]) => p);
  const body = [
    u.candidates?.length ? peek(`查看 ${u.candidates.length} 个候选组件`, [tbl(['组件', '版本', '意图', '有效率', '类目', '得分'], u.candidates.map(c => [c.name || c.component_id, `v${c.version}${c.arm === 'treatment' ? ' · 实验' : ''}`, f3(c.intent), f3(c.effect), c.cat ? '匹配' : '—', f3(c.score)]), u.candidates.findIndex(c => sel.some(s => s.component_id === c.component_id)), [2, 3, 5]),
      el('div.note', {}, `得分 = 0.6 × 意图 + 0.3 × 历史有效率 + 0.1 × 类目${u.top_k != null ? `，取前 ${u.top_k} 名，阈值 ${u.threshold}` : ''}。`)]) : null,
    inv.length ? el('div.note', {}, `${inv.length} 个组件的参数无效，已跳过`) : null,
    u.gap ? el('div.cot-note', { 'data-tip': '组件缺口：对话里有需求，但库里没有合适的组件' }, [I('info'), '已记为组件缺口']) : null,
    u.model_supports === false ? el('div.cot-note', {}, [I('info'), '这轮只用文字回答']) : null,
    ...params.map(([n, p]) => peek(`查看「${n || '组件'}」填入的参数`, [el('pre', {}, JSON.stringify(p, null, 2))])),
  ];
  return { k: 'comp', mode: u.result === 'degraded' ? 'f' : 'ok', value, meta: u.need_label || '', chip: names.join('、') || value, body };
}
function callsStep(t, { noCost = true } = {}) { // 2026-12-08 用户定：思考过程里不显示费用，只显示 Token
  const calls = t.calls || []; if (!calls.length) return null;
  const nm = id => t.model_names?.[id] || id;
  const tok = t.tokens_in != null || t.tokens_out != null ? (t.tokens_in || 0) + (t.tokens_out || 0) : calls.reduce((s, c) => s + (c.tokens_in || 0) + (c.tokens_out || 0), 0);
  const bad = calls.some(c => c.status !== 'success' && c.status !== 'running'), paid = false; // v2.16 C-1635：前端不显示费用列
  const cols = ['角色', '模型', ...(bad ? ['状态'] : []), 'Token 输入 / 输出', '耗时'], k0 = bad ? 3 : 2;
  const rows = calls.map(c => [ROLE[c.role] || c.role, c.display_name || nm(c.model_id),
    ...(bad ? [c.status === 'success' ? st('ok', '成功', { plain: true }) : c.status === 'running' ? st('run', '进行中', { plain: true }) : c.status === 'stopped' ? st('warn', '已停止', { plain: true }) /* v2.16 L-1640 */ : st('err', c.error || '失败', { plain: true })] : []),
    `${c.tokens_in == null ? '—' : n0(c.tokens_in)} / ${c.tokens_out == null ? '—' : n0(c.tokens_out)}`, c.status === 'running' ? '进行中' : c.latency_ms != null ? sec(c.latency_ms) : '—', ...(paid ? [c.cost != null ? money(c.cost) : '—'] : [])]);
  const meta = noCost ? '' : t.mock ? '不计费' : t.cost != null ? `${money(t.cost)}${t.mock_calls ? ` · 另有 ${t.mock_calls} 次调用不计费` : ''}` : t.mock_calls ? `${t.mock_calls} 次调用不计费` : '';
  const par = calls.filter(c => c.role === 'answer').length > 1; // v2.16 D-1634：两个回答模型并行，总用时按较长的一路算
  return { k: 'calls', mode: t.status === 'failed' ? 'f' : 'ok', value: `${calls.length} 次 · ${n0(tok)} Token`, meta, body: [t.status === 'failed' && t.error ? el('div.tl-err', {}, t.error) : null, tbl(cols, rows, -1, [k0, k0 + 1]),
    el('div.note', {}, par ? '耗时是单次调用的用时。两个回答模型同时调用，总用时 = 路由器 + 较慢的回答 + 聚合' : '耗时是单次调用的用时，合计等于总用时')] };
}
// 生成中摘要里说正在做的那一件事（超过 3 秒才显示，之前只有跳动的点）
const liveLabel = m => { const sg = m.stage, s = m.search && m.search.status !== 'call_completed' ? m.search : null;
  if (m.text) return sg?.model ? `${sg.model} 正在回答` : '正在回答';
  if (s) return s.url ? '正在阅读链接' : '正在搜索网页';
  if (m.reasoning) return '正在深度思考';
  if (sg?.model) return `${sg.fallback ? '已切换到兜底模型，' : ''}${sg.model} ${sg.thinking ? '正在深度思考' : '正在准备回答'}`;
  return '正在识别任务'; };
// 思考过程：cot(trace, open, insts) 给配置台的调用详情用；对话页另传 x：reasoning / searches / sources（消息上的）、live（正在生成的消息）、expired（调用记录已过保留期）、onToggle（记住手动展开 / 折叠）
// 用户端只显示模型名称，不显示模型 ID、组件名（VA-42 / 文案策略「一物一名」）
const modelLabel = (t, live) => { const tr = { ...(live?.route || {}), ...Object.fromEntries(Object.entries(t || {}).filter(([, v]) => v != null)) }, id = (tr.aggregation?.used && tr.aggregation.model_id) || tr.final_model; if (!id) return ''; // v2.16 L-1637：聚合时显示写最终答案的聚合模型
  const n = tr.model_names?.[id] || tr.calls?.find(c => c.model_id === id && c.display_name)?.display_name || ''; return n && n !== id ? n : ''; };
export function cot(trace, open, insts = [], x = {}) {
  const live = x.live?.status === 'running' ? x.live : null, t = trace || {};
  const failed = t.status === 'failed';
  if (x.user && inConsole()) return routeCot(trace, open, x, live, failed, insts); // 配置端的对话体验：展示模型路由的思考过程
  if (x.user) return userCot(t, open, x, live, failed); // VA-39：用户端只看「已思考 n 秒 · 模型名」和深度思考、联网内容；路由与费用在配置端「智能路由分析」
  const steps = [
    live ? liveRoute(t, live) : trace ? routeStep(t) : null,
    thinkStep(t, { reasoning: x.reasoning ?? live?.reasoning, live, ms: live?.think_t0 && live?.think_t1 ? live.think_t1 - live.think_t0 : null }),
    ...webSteps(t, { searches: x.searches ?? live?.searches, sources: x.sources, live }),
    live ? liveComp(live) : compStep(t, insts || []),
    callsStep(t),
  ].filter(Boolean);
  if (!steps.length) return null;
  const det = el('details.cot' + (failed ? '.fail' : '') + (live ? '.live' : ''), { open: open || failed });
  let head;
  if (live) {
    const dots = el('span.typing', {}, [el('i'), el('i'), el('i')]), lbl = el('b'), t0 = Date.parse(live.created_at);
    const tick = () => { const s = Math.max(0, Math.floor((Date.now() - t0) / 1000)); lbl.hidden = false; lbl.textContent = s >= 3 ? `${liveLabel(live)} · ${s} 秒` : liveLabel(live); }; // 一开始就说正在做什么；超过 3 秒再带上用时
    tick(); const iv = setInterval(() => { if (!det.isConnected) clearInterval(iv); else tick(); }, 500);
    head = [dots, lbl];
  } else if (t.status === 'running') head = [el('b', {}, '回答中')];
  else if (failed) head = [I('warn'), el('b', {}, '思考中断'), el('span.ell', { title: t.error || '' }, t.error || '失败')];
  else head = [el('b', {}, trace ? `已思考 ${secs1(t.latency_ms)}` : '思考过程')];
  const chips = el('span.cot-chips', {}, steps.filter(s => s.chip).map(s => el('span.cot-chip.s-' + s.k, { title: STEP[s.k][1] }, [I(STEP[s.k][0]), el('span', {}, s.chip)])));
  const tl = el('div.tl', { role: 'list' }, steps.map(tlStep));
  if (x.expired) tl.append(el('div.tl-gone', { role: 'listitem', title: '只保留最近 2000 轮' }, '路由决策和模型调用已过保留期'));
  det.append(el('summary', { onclick: () => x.onToggle?.(!det.open) }, [...head, chips, I('down', 'chev')]), tl);
  const measure = () => { if (det.open) det.querySelectorAll('.think-body').forEach(b => b.measure?.()); };
  det.addEventListener('toggle', measure); requestAnimationFrame(measure);
  return det;
}

// 配置端（对话体验）的思考过程（2026-12-08 用户定）：按模型路由的顺序展示——意图识别 → 任务分类 · 选择模型 → 模型聚合（有才出现）→ 推理生成答案；
// 生成中逐步出现、展开；结束后默认折叠，摘要里是用时、本轮 Token 和用到的模型（按 Token 计，不显示费用）
const RSTEP = { intent: ['search', '意图识别'], pick: ['route', '任务分类 · 选择模型'], agg: ['multi', '模型聚合'], gen: ['spark', '推理生成答案'] };
Object.assign(STEP, RSTEP);
const inConsole = () => /\/console\//.test(location.pathname);
// v2.16 C-1642：聚合分并列第一时依次比当前任务质量（高的优先）、成本（低的优先）、模型列表顺序，写明是哪一步分出来的
const TIE_BY = { task: '当前任务质量更高', cost: '当前任务质量相同，成本更低', order: '当前任务质量和成本都相同，按模型列表顺序' };
const tieNote = (g, nm) => { const r = g.ranking || [], top = r[0]?.score, n = g.tie?.n || r.filter(x => Math.abs(x.score - top) < 1e-9).length; if (n < 2) return ''; return `。${n} 个模型并列第一（${f3(top)}），依次比当前任务质量、成本、模型列表顺序：${TIE_BY[g.tie?.by] || '按模型列表顺序'}，取 ${nm(g.model_id)}`; };
const subSec = (title, value, kids) => el('div.rc-sub', {}, [el('div.rc-subh', {}, [el('b', {}, title), value ? el('span', {}, value) : null]), ...[].concat(kids ?? []).filter(Boolean)]);
// v2.16 L-1632：本对话路由参数里没生效的项写进思考过程（聚合开了但策略不允许、手动路由下的成本—效果偏好）
function ignoredNote(t, manual) {
  const rp = t.route_params || {}, g = t.aggregation, out = [];
  if (rp.aggregate === 'on' && g && !g.used) out.push(`本对话开了双模型聚合，本轮没有聚合：${g.why || (!g.allowed ? '这条策略不允许聚合' : '候选模型不足两个')}`);
  if (manual && rp.alpha != null) out.push('本对话的成本—效果偏好没有生效：手动路由不按成本排序');
  return out.map(s0 => el('div.note.rc-ignored', {}, s0));
}
// v2.16 L-1693 / L-1694：需要组件的一轮，打分表加「组件能力」列（分值 · 来源；不支持写「不支持」）
function rankTbl(t, nm) {
  const ui = t.ranking.some(r => r.ui != null), win = t.ranking.findIndex(r => r.model_id === t.final_model);
  const cell = r => (r.supports === false ? '不支持' : r.ui != null ? el('span', { title: UISRC[r.ui_src] || '' }, `${f3(r.ui)} · ${r.ui_src || '—'}`) : '—');
  return ui ? tbl(['模型', '任务', '领域', '组件能力', '质量', '便宜', '综合'], t.ranking.map(r => [nm(r.model_id), f3(r.task_quality), r.domain_quality == null ? '—' : f3(r.domain_quality), cell(r), f3(r.quality), f3(r.cheap), f3(r.score)]), win, [1, 2, 4, 5, 6])
    : tbl(['模型', '任务', '领域', '质量', '便宜', '综合'], t.ranking.map(r => [nm(r.model_id), f3(r.task_quality), r.domain_quality == null ? '—' : f3(r.domain_quality), f3(r.quality), f3(r.cheap), f3(r.score)]), win, [1, 2, 3, 4, 5]);
}
// 2026-12-14 敏鸣：选模型要讲清理由——和第二名比，赢在哪几项、输在哪几项
function whyPick(t, nm) {
  const needUi = (t.ranking || []).some(x => x.ui != null), r = [...(t.ranking || [])].filter(x => !needUi || x.supports !== false).sort((a, b) => b.score - a.score); // 只有需要组件的一轮才排除不支持组件的模型
  const w = r.find(x => x.model_id === t.final_model), s2 = r.find(x => x !== w);
  if (!w || !s2) return null;
  // 2026-12-14 用户定：说成一句话——为什么选它、和第二名比强在哪、弱在哪
  const DIM = [['task_quality', '任务质量更高', '任务质量稍低'], ['domain_quality', '领域更匹配', '领域匹配度稍低'], ['ui', '组件能力更强', '组件能力稍弱'], ['cheap', '成本更低', '成本更高']];
  const dims = DIM.filter(([k]) => w[k] != null && s2[k] != null).map(([k, good, bad]) => { const d = w[k] - s2[k]; return d > 0.005 ? ['up', good] : d < -0.005 ? ['down', bad] : null; }).filter(Boolean);
  const up = dims.filter(([x]) => x === 'up').map(([, t]) => t), down = dims.filter(([x]) => x === 'down').map(([, t]) => t);
  const why = up.length && down.length ? `它${up.join('、')}，但${down.join('、')}。` : up.length ? `它${up.join('、')}。` : down.length ? `它${down.join('、')}，但综合分仍更高。` : '';
  return el('div.rc-why', {}, [el('b', {}, `为什么选 ${nm(w.model_id)}`),
    el('span', {}, `综合分 ${f3(w.score)}，排第二的 ${nm(s2.model_id)} 是 ${f3(s2.score)}。${why}`)]);
}
function routeCot(t0, open, x, live, failed, insts) {
  const t = live ? { ...(live.route || live.intent || {}), ...Object.fromEntries(Object.entries(t0 || {}).filter(([, v]) => v != null)) } : (t0 || {});
  const calls = t.calls || [], u = t.ui_decision || {}, sg = live?.stage;
  const nm = id => t.model_names?.[id] || calls.find(c => c.model_id === id && c.display_name)?.display_name || id;
  const manual = t.switch_result === 'manual' || u.router === 'manual' || t.policy_snapshot?.route_type === 'manual';
  const routed = !live || !!live.route || !!sg || !!live.text, router = calls.find(c => c.role === 'router');
  const known = routed || !!live?.intent; // 2026-12-08：意图识别先完成（intent 事件），选模型随后（route 事件）
  const steps = [];
  // 1 意图识别
  const tasks = (t.tasks || (t.task ? [t.task] : [])).map(k => TASK[k] || k).join('、');
  steps.push({ k: 'intent', mode: !known ? 'run' : ['failed', 'call_failed'].includes(u.router) ? 'f' : 'ok',
    value: !known ? '' : manual ? '手动路由，跳过识别' : u.router === 'call_failed' ? '路由器调用失败' : [tasks || '知识问答', t.domain].filter(Boolean).join(' · '),
    meta: router ? `${router.display_name || nm(router.model_id)} · ${router.latency_ms != null ? sec(router.latency_ms) : '—'}` : '',
    body: known && !manual ? el('div.rd', {}, [rdRow('任务类型', tasks || '知识问答'), rdRow('专业领域', t.domain || '未识别到'),
      t.ui_decision ? rdRow('交互判断', u.enabled === false ? '已关闭组件识别' : `${u.need_label || '不需要组件'}${u.intent ? ' · ' + u.intent : ''}`) : null]) : null });
  // 2 任务分类 · 选择模型（意图识别完成后出现，打分完成前是进行中）
  if (known && !routed) steps.push({ k: 'pick', mode: 'run', value: '', meta: t.policy_name || '' });
  if (routed) {
    const fm = t.final_model ? nm(t.final_model) : sg?.model || '', how = t.switch_result === 'fallback' || sg?.fallback ? '兜底' : '';
    const win = t.ranking && t.final_model ? t.ranking.find(r => r.model_id === t.final_model) : null;
    steps.push({ k: 'pick', mode: 'ok', value: [fm || '—', win ? `综合分 ${f3(win.score)}` : manual ? '手动指定' : '', how].filter(Boolean).join(' · '), meta: t.policy_name || '',
      body: t.ranking ? [whyPick(t, nm), peek(`查看 ${t.ranking.length} 个候选模型的打分`, [rankTbl(t, nm),
        el('div.note', {}, [`综合分 = α × 质量 + (1 − α) × 便宜${t.effective_alpha != null ? `，α（成本—效果偏好）= ${t.effective_alpha}` : ''}。`, t.domain_weight && t.domain ? `质量 = (1 − β) × 任务分 + β × 领域匹配，β = ${t.domain_weight}。` : '', t.ranking.some(r => r.ui != null) ? `需要组件：综合分 = 0.8 × 上式 + 0.2 × 组件能力；不支持组件调用的模型不参与。` : ''])]), ...ignoredNote(t, manual)] : ignoredNote(t, manual) });
  }
  // 3 模型聚合（有才出现）
  const g = t.aggregation;
  if (routed && (g?.used || sg?.aggregate)) {
    const running = !!live && !live.text;
    steps.push({ k: 'agg', mode: running ? 'run' : 'ok', value: g?.used ? `${(g.candidates || []).map(nm).join('、')} 分别回答，${nm(g.model_id)} 汇总` : '多个模型分别回答后汇总',
      meta: g?.used ? (g.ranking?.length ? '自动选择' : g.mode === 'manual' ? '手动指定' : t.policy_snapshot?.params?.aggregation_model_mode === 'fixed' ? '策略指定' : '') : '',
      body: live ? null : [g?.ranking?.length ? peek(`查看 ${g.ranking.length} 个候选模型的打分`, [tbl(['模型', '当前任务质量', '知识问答', '学术写作', '聚合分'], g.ranking.map(r => [nm(r.model_id), f3(r.task), f3(r.knowledge), f3(r.judgment), f3(r.score)]), g.ranking.findIndex(r => r.model_id === g.model_id), [1, 2, 3, 4]),
        el('div.note', {}, `聚合分 = ${g.weights?.task ?? 0.6} × 当前任务质量 + ${g.weights?.knowledge ?? 0.2} × 知识问答 + ${g.weights?.judgment ?? 0.2} × 学术写作，取第一名作为聚合模型${tieNote(g, nm)}`)]) : g?.used && g.mode === 'manual' ? el('div.note', {}, '手动路由：第二回答模型、聚合模型按本对话的路由参数；没指定时按候选顺序、用第一个回答模型汇总') : null, t.candidate_answers?.length ? el('details.cands', {}, [el('summary', {}, `查看 ${t.candidate_answers.length} 份候选回答`), ...t.candidate_answers.map(a => el('div.cand', {}, [el('div.cand-h', {}, [el('b', {}, nm(a.model_id)), preferBtn(t, a.model_id)]), el('div.cand-t', {}, a.content)]))]) : null] });
  }
  // 4 推理生成答案：深度思考、联网、组件、模型调用都收在这一步里（有聚合时，聚合开始后才出现）
  if (routed && (!live || !g?.used || live.aggOn || live.text || live.reasoning)) {
    const th = thinkStep(t, { reasoning: x.reasoning ?? live?.reasoning, live, ms: live?.think_t0 && live?.think_t1 ? live.think_t1 - live.think_t0 : null });
    const web = webSteps(t, { searches: x.searches ?? live?.searches, sources: x.sources, live }), comp = live ? null : compStep(t, insts || []), cs = live ? null : callsStep(t, { noCost: true }); // 2026-12-08 用户定：按 Token 计，不显示费用
    const agc = calls.find(isAgg), ans = [...new Set(calls.filter(c => ANSWER_ROLES.includes(c.role) && !isAgg(c)).map(c => c.display_name || nm(c.model_id)))]; // v2.16 L-1637
    if (agc) ans.push(`${agc.display_name || nm(agc.model_id)} 汇总`);
    const run = !!live;
    steps.push({ k: 'gen', mode: failed ? 'f' : run ? 'run' : 'ok', value: run ? (live.text ? '正在回答' : live.reasoning ? '正在深度思考' : '准备回答') : failed ? '没有完成' : t.status === 'stopped' ? '已停止' : ans.join('、'),
      meta: !run && t.latency_ms != null ? secs1(t.latency_ms) : '',
      body: [th ? subSec('深度思考', th.value, th.body) : null, ...web.map(w => subSec(STEP[w.k][1], w.value, w.body)),
        comp && comp.value !== '没有调用组件' ? subSec('组件调用', comp.value, comp.body) : null, cs ? subSec('模型调用', [cs.value, cs.meta].filter(Boolean).join(' · '), cs.body) : null] });
  }
  // 生成中和完成后用同一套 class，完成时只补上摘要和明细，不整块替换（避免闪动）；生成中按签名跳过没变化的帧
  const det = el('details.cot.rc' + (failed ? '.fail' : ''), { open, 'data-live': live ? '1' : null,
    'data-sig': live ? JSON.stringify([open, known, !!live.aggOn, routed, !!live.text, live.text ? 0 : (live.reasoning || '').length, sg?.model || '', !!sg?.aggregate, !!sg?.fallback, live.search?.status || '', (live.searches || []).length, (live.links || []).length]) : null });
  let head;
  if (live) {
    const dots = el('span.typing', { 'aria-hidden': 'true' }, [el('i'), el('i'), el('i')]), lbl = el('b'), st0 = Date.parse(live.created_at);
    // v2.16 U-1638：live 是同一个流式消息对象，每次 tick 现读它的阶段；不用创建时的 routed / sg（签名变化时 morph 会保留旧节点和旧计时器）
    const now = () => { const g0 = live.stage; return live.status !== 'running' ? '' : live.text ? '正在生成答案' : live.reasoning ? '正在深度思考' : live.aggOn || g0?.aggregate || live.route?.aggregation?.used ? '正在聚合模型' : live.route || g0 ? '正在准备回答' : live.intent ? '正在选择模型' : '正在识别意图'; };
    const tick = () => { const w = now(); if (!w) return; const s = Math.max(0, Math.floor((Date.now() - st0) / 1000)); lbl.textContent = s >= 3 ? `${w} · ${s} 秒` : w; };
    tick(); const iv = setInterval(() => { if (!lbl.isConnected || live.status !== 'running') clearInterval(iv); else tick(); }, 500);
    head = [dots, lbl];
  } else if (failed) head = [I('warn'), el('b', {}, '思考中断')];
  else if (t.status === 'stopped') head = [el('b', {}, t.latency_ms != null ? `已停止 · ${secs1(t.latency_ms)}` : '已停止')]; // v2.16 L-1640
  else head = [el('b', {}, t.latency_ms != null ? `已思考 ${secs1(t.latency_ms)}` : '思考过程')];
  // 折叠后的摘要：本轮费用 + 用到的模型（路由器、回答、聚合、兜底，悬停看角色）
  const RANK = c => (isAgg(c) ? 0 : ANSWER_ROLES.includes(c.role) ? 1 : 2); // v2.16 U-1636：聚合（写最终答案）→ 回答 → 路由器
  const used = []; for (const c of [...calls].sort((a, b) => RANK(a) - RANK(b))) { const n = c.display_name || nm(c.model_id), r = ROLE[c.role] || c.role, o = used.find(u2 => u2.n === n); if (o) { if (!o.r.includes(r)) o.r.push(r); } else used.push({ n, r: [r] }); }
  const tok = t.tokens_in != null || t.tokens_out != null ? (t.tokens_in || 0) + (t.tokens_out || 0) : calls.reduce((a, c) => a + (c.tokens_in || 0) + (c.tokens_out || 0), 0);
  const sum = live ? [] : [calls.length ? el('span.rc-cost', { 'data-tip': '本次推理消耗（输入 + 输出）' }, `${n0(tok)} Token`) : null, used.length ? fitTags(el('span.rc-tags', {}, used.map(o => el('span.rc-tag', { 'data-tip': `${o.n} · ${o.r.join('、')}` }, o.n)))) : null];
  det.append(el('summary', { onclick: () => x.onToggle?.(!det.open) }, [...head, ...sum, I('down', 'chev')]), el('div.tl', { role: 'list' }, steps.map(tlStep)));
  const measure = () => { if (det.open) det.querySelectorAll('.think-body').forEach(b => b.measure?.()); };
  det.addEventListener('toggle', measure); requestAnimationFrame(measure);
  return det;
}
// v2.16 U-1636：标签放不下时，从后往前收进「+n」（悬停列出收起的模型）；单个标签超长时省略号（cot.css）；宽度变化时重新排
function fitTags(box) {
  const more = el('span.rc-tag.rc-more', { hidden: true });
  box.append(more);
  const fit = () => { if (!box.isConnected) return; const tags = [...box.querySelectorAll('.rc-tag:not(.rc-more)')]; tags.forEach(x => { x.hidden = false; }); tags[0]?.classList.remove('shrink'); more.hidden = true;
    let k = tags.length; while (box.scrollWidth > box.clientWidth + 1 && k > 1) { tags[--k].hidden = true; const rest = tags.slice(k); more.hidden = false; more.textContent = `+${rest.length}`; more.dataset.tip = rest.map(x => x.dataset.tip).join('\n'); more.setAttribute('aria-label', `另外 ${rest.length} 个模型：${rest.map(x => x.textContent).join('、')}`); }
    if (box.scrollWidth > box.clientWidth + 1) tags[0]?.classList.add('shrink'); };
  requestAnimationFrame(fit); try { const ro = new ResizeObserver(() => fit()); ro.observe(box); } catch {}
  return box;
}
function userCot(t, open, x, live, failed) {
  const steps = [thinkStep(t, { reasoning: x.reasoning ?? live?.reasoning, live, ms: live?.think_t0 && live?.think_t1 ? live.think_t1 - live.think_t0 : null }), ...webSteps(t, { searches: x.searches ?? live?.searches, sources: x.sources, live })].filter(Boolean).map(s => (s.k === 'think' ? { ...s, meta: '' } : s)); // 不显示 Token 数
  const model = modelLabel(t, live), mdl = model ? [el('span.cot-dot', { 'aria-hidden': 'true' }, '·'), el('span.cot-model', {}, model)] : [];
  let head, iv = null;
  if (live) {
    const dots = el('span.typing', { 'aria-hidden': 'true' }, [el('i'), el('i'), el('i')]), lbl = el('b'), t0 = Date.parse(live.created_at);
    const userLabel = m => { const s = m.search && m.search.status !== 'call_completed' ? m.search : null; return m.text ? '正在回答' : s ? (s.url ? '正在阅读链接' : '正在搜索网页') : m.reasoning ? '正在深度思考' : m.route ? '正在准备回答' : '正在识别任务'; };
    const tick = () => { const sec = Math.max(0, Math.floor((Date.now() - t0) / 1000)); lbl.textContent = sec >= 3 ? `${userLabel(live)} · ${sec} 秒` : userLabel(live); };
    tick(); iv = setInterval(() => { if (!lbl.isConnected) clearInterval(iv); else tick(); }, 500);
    head = [dots, lbl];
  } else if (t.status === 'running') head = [el('b', {}, '回答中')];
  else if (failed) head = [I('warn'), el('b', {}, '回答中断')];
  else if (t.status === 'stopped') head = [el('b', {}, '已停止')]; // v2.16 L-1640
  else if (t.latency_ms != null) head = [el('b', {}, `已思考 ${secs1(t.latency_ms)}`)];
  else if (steps.length) head = [el('b', {}, '思考过程')];
  else head = [];
  if (!head.length && !model) return null;
  if (!steps.length) return el('div.cot.flat' + (live ? '.live' : '') + (failed ? '.fail' : ''), { role: live ? 'status' : null }, el('div.cot-sum', {}, [...head, ...(live ? [] : mdl)]));
  const det = el('details.cot.user' + (failed ? '.fail' : '') + (live ? '.live' : ''), { open });
  det.append(el('summary', { onclick: () => x.onToggle?.(!det.open) }, [...head, ...(live ? [] : mdl), I('down', 'chev')]), el('div.tl', { role: 'list' }, steps.map(tlStep)));
  const measure = () => { if (det.open) det.querySelectorAll('.think-body').forEach(b => b.measure?.()); };
  det.addEventListener('toggle', measure); requestAnimationFrame(measure);
  return det;
}

// ---------- 对话页 ----------
export async function conversation(view, [id]) {
  if (!id) { goNew(); return; }
  let data, ctrl = null, poll = null, gone = false, panelOpen = false; /* 2026-12-04 用户定：删掉「对话信息」面板和开关 */ // U-1414：窄屏时对话信息是盖在对话上的浮层，打开对话默认收起
  const top = el('div.chat-top'), msgs = el('div.msgs', { role: 'log', 'aria-live': 'polite' }), scroll = el('div.scroll', {}, msgs);
  // v2.5 U-A501–A505：贴底跟随。用户主动往上滚（滚轮、触控板、键盘、拖滚动条）就停止跟随，滚回最底才恢复；
  // 内容变高、输入框变高时，跟随中就贴底。「回到最新消息」按距底距离统一更新，不只在滚动事件里
  let stick = true, dragging = false, toBottom = null;
  const distBottom = () => scroll.scrollHeight - scroll.scrollTop - scroll.clientHeight;
  const toEnd = () => { scroll.scrollTop = scroll.scrollHeight; };
  const syncBtn = () => { if (toBottom) toBottom.hidden = stick || distBottom() < 80; };
  scroll.addEventListener('wheel', e => { if (e.deltaY < 0) stick = false; else if (distBottom() - e.deltaY <= 24) stick = true; syncBtn(); }, { passive: true });
  scroll.addEventListener('touchmove', () => { stick = false; }, { passive: true });
  scroll.addEventListener('keydown', e => { if (!e.defaultPrevented && ['ArrowUp', 'PageUp', 'Home'].includes(e.key)) stick = false; }); // 卡片里用方向键选选项时不算往上滚
  scroll.addEventListener('pointerdown', e => { if (e.target === scroll) dragging = true; }); // 点在滚动条上
  const onUp = () => { dragging = false; }; addEventListener('pointerup', onUp);
  // 任何方式往上滚（滚轮、键盘、拖滚动条、页内查找、读屏跳转）都停止跟随；贴底时只会往下滚，内容变短被夹的情况落在最底，会重新贴底
  let lastTop = 0;
  scroll.addEventListener('scroll', () => { const d = distBottom(), t = scroll.scrollTop; if (d <= 2) stick = true; else if (t < lastTop - 1 || dragging) stick = false; lastTop = t; syncBtn(); }, { passive: true });
  const ro = new ResizeObserver(() => { if (stick) toEnd(); syncBtn(); });
  // v2.5 U-A507 / U-A511 / U-A515：整块重画（展开 / 折叠思考过程、开关上下文、轮询刷新）前后保持阅读位置：
  // 记住视口顶上那条消息和它的偏移，重画后把它放回原处；手动展开的明细（路由决策行、「查看……」、候选回答）重画后仍展开
  const BLK = '.md p, .md li, .md h1, .md h2, .md h3, .md h4, .md pre, .md table, .md blockquote, .uwrap .u';
  const blocks = m => [...m.querySelectorAll(BLK)].filter(b => !b.closest('details.cot')); // 思考过程会展开收起，不拿它里面的段落当锚点
  const anchorOf = () => { // 视口顶上那一段（正文段落、列表项、代码块）；找不到就用那条消息本身
    const top = scroll.getBoundingClientRect().top;
    for (const m of msgs.children) {
      if (!m.dataset.mid || m.getBoundingClientRect().bottom <= top + 1) continue;
      const bs = blocks(m), i = bs.findIndex(b => b.getBoundingClientRect().bottom > top + 1);
      return i >= 0 ? { id: m.dataset.mid, bi: i, off: bs[i].getBoundingClientRect().top - top } : { id: m.dataset.mid, bi: -1, off: m.getBoundingClientRect().top - top };
    }
    return null;
  };
  const toAnchor = a => { if (!a) return; const m = [...msgs.children].find(x => x.dataset.mid === a.id); if (!m) return; const t = a.bi >= 0 ? blocks(m)[a.bi] || m : m; scroll.scrollTop += t.getBoundingClientRect().top - scroll.getBoundingClientRect().top - a.off; };
  const DET = 'details.rd-row, details.peek, details.cands';
  const detKey = d => (d.closest('[data-mid]')?.dataset.mid || '') + '|' + d.className.split(' ')[0] + '|' + (d.querySelector(':scope > summary')?.textContent || '').trim().slice(0, 40);
  const openKeys = root => new Set([...root.querySelectorAll(DET)].filter(d => d.open).map(detKey));
  const reopen = (root, ks) => { if (ks.size) for (const d of root.querySelectorAll(DET)) if (ks.has(detKey(d))) d.open = true; };
  const tagMsg = (n, m) => { if (n?.dataset) n.dataset.mid = m.real_id || m.id; return n; };
  // 偏好设置保存后整页重建（U-A512）：入口在重建前记下锚点，这里重建后放回去
  const kept = (() => { try { return JSON.parse(sessionStorage.getItem('keep-anchor:' + id) || 'null'); } catch { return null; } })(); sessionStorage.removeItem('keep-anchor:' + id);
  ro.observe(scroll); ro.observe(msgs);
  const ctxPanel = el('aside.ctx-panel', { 'aria-label': '上下文' });
  const main = el('div.chat-main', {}, [scroll]);
  const body = el('div.chat-body', {}, [main]);
  view.append(top, body);
  const lead = el('span.grp'), trail = el('span.grp');
  const c = composer({ placeholder: '继续提问', lead, trail, onSend: (text, o) => send(text, o), onStop: stop });
  // 回到底部：挂在输入框上沿，不随内容高度漂（审计 CV-11）
  // 点了就恢复跟随（生成中内容继续变长也会贴到最底），焦点回到输入框
  toBottom = el('button.to-bottom', { type: 'button', 'aria-label': '回到最新消息', 'data-tip': '回到最新消息', hidden: true, onclick: () => { stick = true; scroll.scrollTo({ top: scroll.scrollHeight, behavior: 'smooth' }); syncBtn(); c.focus(); } }, I('down'));
  main.append(el('div.composer-wrap', {}, [toBottom, c.node, el('div.foot-note', {}, 'AI 回答可能有误，重要信息请核实')]));
  const skel = setTimeout(() => { if (!data) clear(msgs, loading(3)); }, 200); // 加载很快时不闪一下骨架
  try { data = await api(`/api/v2/conversations/${id}${prodQS('?')}`); } // 产品前端只能打开这个产品的对话
  catch (e) { clearTimeout(skel); clear(view, el('div.page', {}, e.status === 404 ? empty('对话不存在', '可能已被删除', el('button.btn.p', { onclick: () => goNew() }, '新建对话')) : failed(e, () => conversation(clear(view), [id])))); return; }
  clearTimeout(skel);
  // v2.4 L-B414：产品已删除的预览对话只读（服务端也拒绝发消息、重新生成和卡片操作），不显示输入框
  if (isProdConv(data.conversation) && data.conversation.product_deleted) main.querySelector('.composer-wrap')?.replaceChildren(el('div.foot-note', { role: 'note' }, data.conversation.identity.type === 'preview' ? '产品已删除，这个预览对话只能查看' : '产品已删除，这个对话只能查看'));

  const lastAssistant = () => data.messages.filter(m => m.role === 'assistant' && m.kind !== 'tool_result').at(-1);
  // 每条回答的思考过程手动展开 / 折叠过的状态：重绘、流式结束换成正式消息（real_id）后保持；顶栏改了默认值后清空
  const cotOpen = new Map(), keepOpen = (m, v) => { cotOpen.set(m.id, v); if (m.real_id) cotOpen.set(m.real_id, v); };
  function drawTop() {
    const cv = data.conversation;
    const title = el('h2', { 'data-tip': '重命名', tabindex: 0, role: 'button', onclick: rename, onkeydown: e => e.key === 'Enter' && rename() }, cv.title);
    const expanded = pref().cot_default === 'expanded';
    clear(top, el('button.ib.cb-monly', { type: 'button', 'aria-label': '打开对话列表', onclick: () => dispatchEvent(new CustomEvent('cb:side')) }, I('menu')), title, cv.pinned ? el('span.tag', {}, [I('pin'), '置顶']) : null, // VA-41：窄屏时标题栏就是顶栏
      el('div.acts', {}, [chatHooks.topActs?.(() => data) || null, el('button.ib.cb-monly', { type: 'button', 'aria-label': '新建对话', onclick: () => goNew() }, I('plus')),
        el('button.ib.s', { type: 'button', 'aria-label': '更多操作', onclick: e => convMenu(e.currentTarget) }, I('more'))]));
  }
  function togglePanel() { const anc = stick ? null : anchorOf(); panelOpen = !panelOpen; if (!matchMedia('(max-width:920px)').matches) localStorage.setItem('ctx-panel', panelOpen ? '1' : '0'); drawPanel(); drawTop(); if (stick) toEnd(); else toAnchor(anc); if (!panelOpen) top.querySelector('[aria-pressed]')?.focus({ preventScroll: true }); } // 窄屏上的开合不记住，免得回到宽屏时状态被改
  async function rename() { const t = await prompt('重命名对话', { value: data.conversation.title, max: 30, validate: v => (!v ? '标题不能为空' : '') }); if (t) { data = await api(`/api/v2/conversations/${id}`, { method: 'PATCH', body: { title: t } }); drawTop(); changed({ id }); } }
  function convMenu(anchor) {
    const cv = data.conversation;
    menu(anchor, [
      { label: '重命名', icon: 'edit', onClick: rename },
      { label: cv.pinned ? '取消置顶' : '置顶', icon: 'pin', onClick: async () => { data = await api(`/api/v2/conversations/${id}`, { method: 'PATCH', body: { pinned: !cv.pinned } }); drawTop(); changed({ id }); } },
      { label: '导出 Markdown', icon: 'export', onClick: () => exportConv(data, 'md') }, { label: '导出 JSON', icon: 'export', onClick: () => exportConv(data, 'json') },
      '-', { label: '删除', icon: 'trash', danger: true, onClick: async () => { if (await confirm(`删除「${cv.title}」？`, '对话和卡片里提交的内容会一起删除，不能恢复。', { okText: '删除对话', danger: true })) { await api(`/api/v2/conversations/${id}`, { method: 'DELETE' }); toast('对话已删除'); changed({ deleted: id }); goNew(); } } },
    ], { align: 'right' });
  }
  // 预览对话：产品的默认策略（第一次画「更多」时取，用来判断小圆点）
  let prodDef = null;
  function drawPolicy() {
    const cv = data.conversation, pol = data.policies.find(p => p.policy_id === cv.effective_policy_id);
    const isBusy = () => data.messages.some(m => m.status === 'running');
    const preview = isProdConv(cv), patch = body => api(`/api/v2/conversations/${id}`, { method: 'PATCH', body });
    const def = () => { const ids = data.policies.map(p => p.policy_id), want = preview ? prodDef : state.boot?.workspace?.default_policy_id; // v2.6 L-E601
      return want && ids.includes(want) ? want : preview && prodDef == null ? '' : ids[0]; };
    clear(lead); // 2026-12-04 用户定：去掉深度思考
    chatHooks.composerLead && lead.append(chatHooks.composerLead()); // 对话体验：输入框里的模式切换
    const more = moreCtl([
      policyRow({ policies: () => data.policies, current: () => data.conversation.effective_policy_id, def, busy: isBusy, onPick: async pid => { try { data = await patch({ policy_id: pid }); drawMsgs(); drawPolicy(); } catch (e) { toast(e.message, { error: true }); } } }),
      pol?.route_type === 'manual' ? modelRow(() => data.conversation.manual_model, async v => { data = await patch({ manual_model: v }); }, { candidates: pol.candidates, busy: isBusy }) : null,
      routeRow({ policy: pol, get: () => data.conversation.route, set: async v => { data = await patch({ route: v }); }, busy: isBusy, manualModel: () => data.conversation.manual_model }),
    ]);
    clear(trail, more);
    if (preview && prodDef == null && cv.identity.product_id) api(`/api/v2/policies?product_id=${encodeURIComponent(cv.identity.product_id)}`).then(r => { prodDef = r.default_policy_id || ''; more?.refresh(); }).catch(() => { prodDef = ''; });
  }
  const msgCache = new Map(); // 消息 id → { sig：画它时的内容, node }
  function drawMsgs() {
    { const t = data.theme, dark = matchMedia('(prefers-color-scheme: dark)').matches && t?.dark && !document.body.classList.contains('pg-on'); /* 配置端的智能对话没有深色模式 */ const bg = (dark && t.dark.page_bg) || t?.page_bg; body.style.backgroundColor = bg || ''; body.style.colorScheme = dark ? 'dark' : ''; darkShell(dark ? t.dark : null); } // 主题的「对话区背景」；深色时整个用户端一起换（v2.8 V-B802）
    // v2.4 U-C407：每次拿到对话都带着联网的当前状态，管理员中途关掉后开关立即变灰，不用等窗口重新获得焦点
    if (data.web_state && state.boot && JSON.stringify(data.web_state) !== JSON.stringify(state.boot.web_search)) { state.boot.web_search = data.web_state; dispatchEvent(new Event('web:changed')); }
    const anc = stick || !msgs.dataset.drawn ? null : anchorOf(), ks = openKeys(msgs);
    if (!data.messages.length) { msgCache.clear(); clear(msgs, empty('还没有消息', null, null, 'chat')); }
    else {
      // 内容没变的消息沿用原来的节点（图表、图片、展开的明细、焦点都不动），只重画变了的；生成中的消息按新内容打补丁
      const ms = data.messages, lastA = lastAssistant(), seen = new Set(), nodes = [], running = ms.some(x => x.status === 'running');
      const tools = ms.map((_, i) => ms.slice(i + 1).some(x => x.kind === 'tool_result' && x.status === 'success'));
      ms.forEach((m, i) => {
        const key = m.real_id || m.id, hit = msgCache.get(key), isLast = m === lastA;
        const sig = m.status === 'running' ? null : JSON.stringify([{ ...m, feedback: null }, isLast, i === ms.length - 1, tools[i], running]);
        let node;
        if (sig && hit?.sig === sig) node = hit.node;
        else { node = tagMsg(renderMsg(m, isLast), m); const prev = !sig && (hit && !hit.sig ? hit.node : m === liveMsg ? liveNode : null); if (prev?.isConnected) node = morph(prev, node);
          // 生成结束换成正式消息时：思考过程沿用生成中的那个节点，只补上摘要和明细（整条消息照常重画，卡片换成可操作的），避免思考过程闪一下
          else if (sig && (hit && !hit.sig ? hit.node : justDone?.id === key ? justDone.node : null)?.isConnected) { const oc = (hit && !hit.sig ? hit.node : justDone.node).querySelector('details.cot.rc'), nc = node.querySelector('details.cot.rc'); if (oc && nc) nc.replaceWith(morph(oc, nc)); } }
        if (m === liveMsg) liveNode = node;
        msgCache.set(key, { sig, node }); seen.add(key); nodes.push(node);
      });
      for (const k of [...msgCache.keys()]) if (!seen.has(k)) msgCache.delete(k);
      const keep = new Set(nodes); for (const c of [...msgs.childNodes]) if (!keep.has(c)) c.remove();
      let cur = msgs.firstChild;
      for (const n of nodes) { if (cur === n) { cur = cur.nextSibling; continue; } msgs.insertBefore(n, cur); }
      while (cur) { const nx = cur.nextSibling; cur.remove(); cur = nx; }
    }
    reopen(msgs, ks);
    if (stick || !msgs.dataset.drawn) toEnd(); else toAnchor(anc); msgs.dataset.drawn = '1'; syncBtn();
    c.setRunning(data.messages.some(m => m.status === 'running'));
    if (!data.readiness.ready) c.setDisabled(true, '助手暂时不可用，请联系管理员');
    drawPanel();
  }
  const mark = () => (curProduct() ? brandMark('av') : isProdConv(data.conversation) ? el('span.mark', {}, (data.conversation.product_name || '产').slice(0, 1)) : logo('av'));
  // 图标按钮：28px、悬停提示与无障碍名称同一句
  const ib = (icon, label, onclick, extra = {}) => el('button.ib', { type: 'button', 'aria-label': label, 'data-tip': label, onclick, ...extra }, typeof icon === 'string' ? I(icon) : icon);
  function renderMsg(m, isLast) {
    if (m.role === 'system') return el('div.sysmsg', {}, m.text);
    if (m.role === 'user') {
      // 卡片提交也是用户说的一句话（数据层按卡片和提交的值写成自然语言），和打字的消息同一个样子；要改选择用卡片上的「修改」，这里不给编辑
      // GAP-01：编辑重发、改卡片选择后，原来的版本还在，消息下方常驻「‹ 1/2 ›」
      const ver = m.variants?.total > 1 ? el('div.uver', {}, variantNav(m, m.kind === 'card_submit' ? '选择的版本' : '消息版本')) : null;
      if (m.kind === 'card_submit') return el('div.uwrap', {}, [el('div.u', {}, m.text), el('div.uacts', {}, [ib('copy', '复制', () => copyText(m.text))]), ver]);
      const bubble = m.text ? el('div.u', {}, m.text) : null;
      const wrap = el('div.uwrap', {}, [m.images?.length ? thumbs(m.images) : null, bubble, el('div.uacts', {}, [ib('copy', '复制', () => copyText(m.text)), ib('edit', '编辑', () => editMsg(m, wrap))]), ver]);
      return wrap;
    }
    const bodyEl = el('div.body');
    if (m.kind === 'tool_result') return el('div.a', {}, [mark(),
      el('div.body', {}, el('div.toolres' + (m.status === 'failed' ? '.f' : ''), { role: 'status' }, [I(m.status === 'failed' ? 'warn' : 'check'), el('span', {}, m.status === 'failed' ? m.error : m.text), m.from_replaced ? el('span.muted.xs', { title: '已执行的操作不会随编辑或修改撤销' }, '来自被替换的回答') : null, el('span.muted.xs', {}, when(m.created_at))]))]);
    if (m.status === 'running') {
      // ★ v2.3 P1-13：30 秒没有新内容时提示，用户知道可以停止重试（服务端到空闲超时或整轮时限会自动按失败结束）
      const quiet = el('span.gen-quiet', { hidden: true }), last = () => m.seen_at || Date.parse(m.last_delta_at || m.created_at);
      const tick = () => { const q = Math.floor((Date.now() - last()) / 1000); quiet.hidden = q < 30; if (q >= 30) quiet.textContent = `已 ${q} 秒没有新内容，可以停止后重试`; }; tick();
      const iv = setInterval(() => { if (!quiet.isConnected) clearInterval(iv); else tick(); }, 500);
      // 生成中：深度思考、联网搜索进行时展开（像 Claude 一样），开始出正文后收起；默认展开的用户一直展开；手动展开 / 折叠过的按手动的
      const auto = pref().cot_default === 'expanded' || (!m.text && !!(m.reasoning || m.search || m.stage?.thinking));
      bodyEl.append(cot(m.trace, cotOpen.get(m.id) ?? (inConsole() ? !m.text : auto), [], { user: true, live: m, onToggle: v => keepOpen(m, v) }), quiet); // 2026-12-08 用户定：配置端识别、选模型、聚合时展开看流式过程，开始写回答就平滑收起（cot.css 过渡），结束时不再变化
      // 生成中的卡片只看不操作，写完后换成可操作的
      if (m.blocks?.length) m.blocks.forEach((b, k) => bodyEl.append(b.type === 'card' ? renderInstance(b.instance, { readonly: true }) : el('div.txt' + (k === m.blocks.length - 1 ? '.streaming' : ''), {}, markdown(b.text))));
      else if (m.text) bodyEl.append(el('div.txt.streaming', {}, markdown(m.text)));
      groupCards(bodyEl);
    } else {
      const open = cotOpen.get(m.id) ?? (inConsole() ? !!chatHooks.noCards?.() : pref().cot_default === 'expanded'); // 配置端：结束后默认折叠；对话体验的模型路由模式默认展开（2026-12-14 敏鸣：要让人一眼看到为什么选这个模型）
      const think = (inConsole() && m.trace) || m.trace || m.reasoning || m.searches?.length || m.sources?.length ? cot(m.trace, open, m.instances || [], { user: true, reasoning: m.reasoning, searches: m.searches, sources: m.sources, expired: !m.trace && !!m.trace_expired, onToggle: v => keepOpen(m, v) }) : null;
      if (think) bodyEl.append(think);
      else if (m.trace_expired) bodyEl.append(el('div.xs.muted.cot-gone', { title: '只保留最近 2000 轮' }, '思考过程已过保留期'));
      const tail = isLast && data.messages.at(-1) === m;
      // ★ v2.3 P1-07：重新生成失败或被停止时也能切回之前的好版本；GAP-01：任意一轮都能切换，之后的内容跟着切换
      const nav = m.variants?.total > 1 ? variantNav(m) : null;
      if (m.status === 'failed') { // ★ v2.3 P1-14：中途失败时已经流出的正文照常显示（灰一档），下面说明没有完成
        if (m.text) bodyEl.append(el('div.txt.partial', {}, markdown(m.text)));
        const why = friendly(m.error), head0 = m.text ? '回答中断' : '回答失败';
        bodyEl.append(alertBar('err', why ? `${head0}：${why}` : head0, { action: isLast ? el('button.btn.s', { type: 'button', onclick: e => busy(e.currentTarget, regenerate) }, [I('refresh'), '重试']) : null }));
        if (m.text || nav) bodyEl.append(el('div.macts', {}, [m.text ? ib('copy', '复制已生成的内容', () => copyText(m.text)) : null, nav])); }
      else if (m.status === 'stopped') { if (m.text) bodyEl.append(el('div.txt', {}, markdown(m.text))); bodyEl.append(el('div.stopbar', {}, [el('span', {}, '已停止'), m.text ? ib('copy', '复制', () => copyText(m.text)) : null, nav, isLast ? el('button.btn.s', { type: 'button', onclick: e => busy(e.currentTarget, regenerate) }, [I('refresh'), '重新生成']) : null])); }
      else {
        // 文字和卡片交替的回答按 blocks 的顺序画；没有 blocks 的按「正文 → 卡片」
        const keepsTools = data.messages.slice(data.messages.indexOf(m) + 1).some(x => x.kind === 'tool_result' && x.status === 'success');
        const card = inst => { const n = renderInstance(inst, { latest: isLast || inst.state === 'submitted', onAction, readonly: !!inst.archived || (inst.state === 'interactive' && data.messages.some(x => x.status === 'running')), keepsTools }); if (inst.component_name) n.dataset.cname = inst.component_name; chatHooks.cardExtra?.(inst, n); return n; }; // cardExtra：对话体验在卡片上加「组件详情」 // C-1403：生成中旧卡只读
        const insts = chatHooks.noCards?.() ? [] : m.instances || [], placed = new Set();
        if (m.blocks?.length) for (const b of m.blocks) {
          if (b.type === 'text') { if (b.text?.trim()) bodyEl.append(el('div.txt', {}, markdown(b.text))); continue; }
          const inst = insts.find(i => i.id === b.instance_id); if (inst && !placed.has(inst.id)) { placed.add(inst.id); bodyEl.append(card(inst)); }
        }
        else if (m.text) bodyEl.append(el('div.txt', {}, markdown(m.text)));
        // ★ v2.3 P1-12：达到模型的输出长度上限
        if (m.truncated) bodyEl.append(el('div.trunc', { role: 'note' }, [I('info'), el('span', {}, '回答超出长度上限，没有写完'), tail ? el('button.btn.s', { type: 'button', onclick: () => send('继续') }, '继续生成') : null]));
        const cites = citesBlock(m); if (cites) bodyEl.append(cites);
        for (const inst of insts) if (!placed.has(inst.id)) bodyEl.append(card(inst));
        groupCards(bodyEl);
        if (m.trace?.ui_decision?.result === 'degraded') bodyEl.append(el('div.xs.muted', {}, '卡片没能显示，可以直接用文字回答'));
        // 只有最后一轮常驻，其余悬停出现（审计 CV-10）
        if (nav && !isLast) bodyEl.append(el('div.vrow', {}, nav)); // 前面轮次的版本切换常驻，不跟着悬停出现
        bodyEl.append(el('div.macts' + (isLast ? '' : '.hover'), {}, [ib('copy', '复制', () => copyText(m.text || '')), tail ? ib('refresh', '重新生成', e => busy(e.currentTarget, regenerate)) : null,
          isLast ? nav : null,
          el('span.sep'),
          ib('thumb', '有帮助', e => feedback(m, 'up', e.currentTarget), { class: m.feedback === 'up' ? 'on' : '', 'aria-pressed': String(m.feedback === 'up'), 'data-fb': 'up' }),
          ib('thumbd', '没帮助', e => feedback(m, 'down', e.currentTarget), { class: m.feedback === 'down' ? 'on' : '', 'aria-pressed': String(m.feedback === 'down'), 'data-fb': 'down' })]));
      }
    }
    return el('div.a', {}, [mark(), bodyEl]);
  }
  function variantNav(m, label = '回答版本') {
    const { index, total, ids } = m.variants, busyNow = () => data.messages.some(x => x.status === 'running');
    const go2 = async k => { if (busyNow()) { toast('回答生成中，完成后再切换版本', { error: true }); return; } try { data = await api(`/api/v2/conversations/${id}/messages/${ids[k - 1]}/show`, { method: 'POST', body: {} }); drawMsgs(); drawPanel(); changed({ id });
      // v2.16 U-1643：焦点留在新版本的版本导航上——同方向的按钮可用就留在它上面，到头了换到另一边
      const nv = msgs.querySelector(`[data-mid="${CSS.escape(ids[k - 1])}"] .vnav`), want = k < index ? '上一个版本' : '下一个版本', bs = nv ? [...nv.querySelectorAll('button')] : [];
      (bs.find(b => b.getAttribute('aria-label') === want && !b.disabled) || bs.find(b => !b.disabled))?.focus({ preventScroll: true }); } catch (e) { toast(e.message, { error: true }); } };
    return el('span.vnav', { role: 'group', 'aria-label': label }, [ib('left', '上一个版本', () => go2(index - 1), { disabled: index <= 1 }), el('span.num', {}, `${index} / ${total}`), ib('right', '下一个版本', () => go2(index + 1), { disabled: index >= total })]);
  }
  // 2026-12-03 用户定：用户端的对话信息只放普通用户用得到的（标题、产品、时间、已了解），不显示用到的组件、Token、费用这类内部信息
  function drawPanel() {
    if (!panelOpen) { ctxPanel.remove(); return; }
    if (!ctxPanel.isConnected) body.append(ctxPanel);
    const cv = data.conversation, slots = Object.entries(cv.slots || {});
    const KNOWN = '通过卡片收集的信息，后续回答会参考';
    const prodName = cv.product_name || state.product?.product?.name || '智能交互助手';
    clear(ctxPanel, el('button.ib.ctx-x', { type: 'button', 'aria-label': '关闭对话信息', 'data-tip': '关闭', onclick: togglePanel }, I('x')), // U-1414：窄屏浮层里也能关
      el('section', {}, [el('h4', slots.length ? { 'data-tip': KNOWN } : {}, [I('list'), '已了解']),
        slots.length ? el('div', {}, slots.map(([k, v]) => el('button.slot', { type: 'button', 'aria-label': `修改「${k}」`, onclick: () => editSlot(k, v.value) }, [el('span.k', {}, k), el('span.vv', {}, v.value), I('edit')]))) : el('p', {}, KNOWN)]),
      el('section', {}, [el('h4', {}, [I('info'), '对话']),
        el('dl.kv', {}, [el('dt', {}, '标题'), el('dd', { title: cv.title }, cv.title || '新对话'), el('dt', {}, '产品'), el('dd', {}, prodName),
          el('dt', {}, '创建于'), el('dd', { title: cv.created_at ? fullTime(cv.created_at) : null }, cv.created_at ? fullTime(cv.created_at) : '—'), el('dt', {}, '最近更新'), el('dd', {}, cv.updated_at ? when(cv.updated_at) : '—')])]));
  }
  async function editSlot(k, v) { // 先把新值写进对话的「已了解」，再发一句说明让助手接着回答（D-B301）
    const nv = await prompt(`修改「${k}」`, { value: v, max: 40, okText: '修改并继续', validate: x => (!x ? '不能为空' : '') });
    if (!nv || nv === v) return;
    try { data = await api(`/api/v2/conversations/${id}`, { method: 'PATCH', body: { slots: { [k]: nv } } }); } catch (e) { toast(e.message, { error: true }); return; }
    send(`把「${k}」改为「${nv}」`);
  }

  // ----- 写操作 -----
  // 流式时只重画正在生成的那条消息，避免整页重绘
  let liveMsg = null, liveNode = null, raf = 0, justDone = null; // justDone：刚写完的那条（正式 ID + 生成中的节点），换成正式消息时沿用它的思考过程
  const onEvent = (ev, d) => {
    if (ev === 'title') { if (d?.conversation_id === id && data?.conversation) { data.conversation.title = d.title; drawTop(); changed({ id }); if (location.hash.includes(id)) document.title = document.title.replace(/^[^·]*·/, `${d.title} ·`); } return; } // C-1329：浏览器页签标题跟着换
    if (ev === 'user') { const u = data?.messages.find(m => m.id === 'tmp-u'); if (u && d?.text) { u.text = d.text; const t = [...msgs.children].find(x => x.dataset.mid === 'tmp-u')?.querySelector('.u'); if (t) t.textContent = d.text; } return; } // 卡片提交的那句话用后端的说法
    if (!liveMsg) return;
    liveMsg.seen_at = Date.now(); // 最近一次收到服务端事件（P1-13 的「很久没有新内容」）
    if (ev === 'start') { liveMsg.real_id = d.message_id; started = true; if (cotOpen.has(liveMsg.id)) cotOpen.set(d.message_id, cotOpen.get(liveMsg.id)); changed({ id }); } // 服务端已收下：新对话马上出现在侧栏（P1-59）
    if (ev === 'stage') { if (d.stage === 'route') liveMsg.route = d.trace; else if (d.stage === 'intent') liveMsg.intent = d.trace; else if (d.stage === 'agg') liveMsg.aggOn = true; else liveMsg.stage = d; } // intent / agg：配置端思考过程按步出现 // route：生成中就带来的路由决策
    if (ev === 'delta' && d.search) { liveMsg.search = d.search; if (d.search.queries) liveMsg.searches = [...new Set([...(liveMsg.searches || []), ...d.search.queries])]; if (d.search.url) liveMsg.links = [...new Set([...(liveMsg.links || []), d.search.url])]; }
    if (ev === 'delta') {
      if (d.reset) { liveMsg.text = ''; liveMsg.reasoning = ''; liveMsg.blocks = null; liveMsg.think_t0 = liveMsg.think_t1 = 0; }
      if (d.reasoning) { liveMsg.think_t0 ||= Date.now(); liveMsg.reasoning = (liveMsg.reasoning || '') + d.reasoning; } // 深度思考的用时：第一段思考到第一段正文
      if (d.content) { if (liveMsg.think_t0 && !liveMsg.think_t1) liveMsg.think_t1 = Date.now(); liveMsg.text = (liveMsg.text || '') + d.content;
        if (liveMsg.blocks) { const b = liveMsg.blocks.at(-1); if (b?.type === 'text') b.text += d.content; else liveMsg.blocks.push({ type: 'text', text: d.content }); } }
      // 文字和卡片交替的回答：卡片在它的位置出现，后面的文字接在卡片下面
      if (d.card) { liveMsg.blocks ||= liveMsg.text ? [{ type: 'text', text: liveMsg.text }] : []; liveMsg.blocks.push({ type: 'card', instance: d.card }); }
    }
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; if (liveMsg && !liveNode?.isConnected) liveNode = [...msgs.children].find(x => x.dataset.mid === liveMsg.id || (liveMsg.real_id && x.dataset.mid === liveMsg.real_id)) || null; /* 2026-12-08：侧栏刷新重画过消息列表时，找回生成中的那条，不漏掉中间的阶段 */ if (!liveMsg || !liveNode?.isConnected) return; const ks = openKeys(liveNode), n = tagMsg(renderMsg(liveMsg, true), liveMsg); reopen(n, ks);
      liveNode = morph(liveNode, n, x => { if (x.nodeType === 1) enter(x, x.classList.contains('inst') ? { y: 10, ms: 420 } : { y: 0, ms: 180 }); }); /* R-8.5：卡片出现时淡入 + 上移 4px */ liveNode.querySelectorAll('.think-body').forEach(b => b.measure?.()); if (stick) toEnd(); syncBtn(); });
  };
  const streamed = (path, body) => signal => stream(path, body, onEvent, signal);
  // v2.5 U-A509 / U-A506：消息区里的操作（卡片提交、跳过、重新生成、停止）重画后被点的控件已经不在了，焦点回到输入框
  const keepFocusHere = () => { const a = document.activeElement; if (!gone && (!a || a === document.body || !a.isConnected || a.disabled)) c.focus(); };
  let started = false, unsent = ''; // unsent：正在发送、服务端还没收下的草稿
  // ★ v2.3 P1-62：对话在别处被删除——停止轮询，显示「对话不存在」，没发出去的草稿带到新对话
  function showGone() {
    if (gone) return; gone = true; clearTimeout(poll); ctrl?.abort();
    const draft = c.ta.value.trim() || (!started ? unsent : ''); if (draft) sessionStorage.setItem('draft:new', draft);
    clear(view, el('div.page', {}, empty('对话已被删除', draft ? '没发出的内容会带到新对话' : null, el('button.btn.p', { onclick: () => goNew() }, '新建对话'))));
    changed({ id });
  }
  const onDeleted = e => { if (e.detail === id) showGone(); };
  addEventListener('conv:deleted', onDeleted);
  const onRemote = async e => { if (e.detail !== id || gone || ctrl) return; try { data = await api(`/api/v2/conversations/${id}`); if (gone || ctrl) return; drawTop(); drawPolicy(); drawMsgs(); watch(); } catch (x) { if (x.status === 404) showGone(); } };
  addEventListener('conv:remote', onRemote);
  // 页尾写着「Esc 停止生成」：焦点不在输入框（比如从新建对话页跳过来）时也生效；菜单、对话框、看图打开时 Esc 先关它们
  const onEsc = e => { if (e.key !== 'Escape' || e.defaultPrevented || e.target === c.ta || gone || document.querySelector('.menu, .dlg, .lightbox')) return; if (data?.messages.some(m => m.status === 'running')) { e.preventDefault(); stop(); } };
  addEventListener('keydown', onEsc);
  async function run(fn, optimistic) {
    if (optimistic) { optimistic(); stick = true; drawMsgs(); keepFocusHere(); liveMsg = data.messages.find(m => m.id === 'tmp-a') || null; liveNode = liveMsg ? msgs.lastElementChild : null;
      for (const n of msgs.children) if (n.dataset.mid === 'tmp-u' || n.dataset.mid === 'tmp-a') enter(n); }
    ctrl = new AbortController(); started = false;
    try { data = await fn(ctrl.signal); }
    catch (e) {
      if (e.name === 'AbortError') return;
      if (e.status === 404) { showGone(); return; }
      // ★ v2.3 P1-17（D-F305）：服务端已经收下这条消息（收到过 start）之后断线：回答还在服务端生成，不把问题放回输入框，改为轮询同步
      if (e.network && started) { toast('连接中断，回答还在生成，正在重新同步'); try { data = await api(`/api/v2/conversations/${id}`); } catch (e2) { if (e2.status === 404) { showGone(); return; } } return; }
      toast(e.message, { error: true });
      try { data = await api(`/api/v2/conversations/${id}`); } catch (e2) { if (e2.status === 404) { showGone(); return; } }
      throw e;
    } finally {
      const done = liveMsg?.real_id, shown = !!liveMsg?.blocks?.some(b => b.type === 'card'); cotOpen.delete('tmp-a'); ctrl = null; justDone = done && liveNode ? { id: done, node: liveNode } : null; liveMsg = null; liveNode = null;
      if (!gone) { drawTop(); drawPolicy(); drawMsgs(); justDone = null; keepFocusHere(); watch();
        // 回答写完后卡片和操作条依次浮现
        const n = done && [...msgs.children].find(x => x.dataset.mid === done); if (n) [...n.querySelectorAll(shown ? ':scope>.body>:is(.macts,.srcs,.trunc)' : ':scope>.body>:is(.inst,.macts,.srcs,.trunc)')].forEach((x, i) => enter(x, x.classList.contains('inst') ? { y: 10, ms: 420, delay: i * 140 } : { delay: 120 + i * 90 })); }
      changed({ id }); } // 切走了也刷新侧栏（P1-59）
  }
  async function send(text, o = {}) {
    if (data.messages.some(m => m.status === 'running')) { toast('回答生成中，完成后再发送', { error: true }); o.restore?.(); return; }
    const now = new Date().toISOString(); unsent = o.draft?.text ?? text;
    try { await run(streamed(`/api/v2/conversations/${id}/messages`, { text, ...(o.images?.length ? { images: o.images.map(x => x.id) } : {}), ...(o.replace_from ? { replace_from: o.replace_from } : {}) }), () => {
      if (o.replace_from) { const i = data.messages.findIndex(m => m.id === o.replace_from); if (i >= 0) data.messages = [...data.messages.slice(0, i), ...data.messages.slice(i).filter(m => m.kind === 'tool_result' && m.status === 'success')]; }
      for (const m of data.messages) for (const i of m.instances || []) if (i.state === 'interactive') i.state = 'expired';
      data.messages.push({ id: 'tmp-u', role: 'user', text, images: o.images?.length ? o.images : undefined, created_at: now }, { id: 'tmp-a', role: 'assistant', status: 'running', created_at: now }); }); }
    catch { o.restore?.(); }
  }
  async function stop() {
    ctrl?.abort();
    try { data = await api(`/api/v2/conversations/${id}/stop`, { method: 'POST', body: {} }); } catch (e) { toast(e.message, { error: true }); }
    drawTop(); drawMsgs(); keepFocusHere();
  }
  async function regenerate() { await run(streamed(`/api/v2/conversations/${id}/regenerate`, {}), () => { const l = data.messages.at(-1); if (l?.role === 'assistant') { data.messages.pop(); data.messages.push({ id: 'tmp-a', role: 'assistant', status: 'running', created_at: new Date().toISOString() }); } }); }
  async function onAction(inst, type, values, replace) {
    if (type === 'link') { api(`/api/v2/instances/${inst.id}/action`, { body: { type: 'link', url: values.url } }).catch(() => {}); return; }
    if (type === 'tool') {
      const act = extra => api(`/api/v2/instances/${inst.id}/action`, { body: { type: 'tool', name: values.name, payload: values.payload || {}, ...extra } });
      const ask = () => confirm(`执行「${values.label || values.name}」？`, data.conversation.source === 'preview' ? '预览对话不会真的执行。' : '执行后可能撤不回来。', { okText: '执行' });
      const confirmed = async () => { const { confirm_token } = await act({ phase: 'prepare' }); if (confirm_token && !(await ask())) return null; return act(confirm_token ? { confirm_token } : {}); };
      let res;
      try { res = values.confirm ? await confirmed() : await act({}); }
      catch (e) { if (e.status !== 409 || !/确认/.test(e.message)) throw e; res = await confirmed(); }
      if (!res) return;
      if (res.repeated) { toast('这个操作已经执行过了'); return; }
      data = res; drawMsgs(); changed({ id }); const r = data.messages.at(-1); if (r?.kind === 'tool_result') toast(r.status === 'failed' ? r.error : r.text, { error: r.status === 'failed' });
      return;
    }
    if (type === 'skip') { data = await api(`/api/v2/instances/${inst.id}/action`, { body: { type: 'skip' } }); drawMsgs(); keepFocusHere(); return; }
    // C-1403：生成中旧卡不能提交，已选的值留在卡片上
    if (data.messages.some(m => m.status === 'running')) throw new Error('回答生成中，完成后再提交');
    // 先把卡片折成「已提交」、把用户那句话放进对话，再等回答：卡片不会先变回没选的样子，回答写完时这句话也不会突然插进来把正文往下推
    try { await run(streamed(`/api/v2/instances/${inst.id}/action`, { type, values, replace: !!replace }), () => {
      const now = new Date().toISOString(), own = data.messages.flatMap(m => m.instances || []).find(i => i.id === inst.id);
      if (replace) { const k = data.messages.findIndex(m => m.kind === 'card_submit' && m.instance_id === inst.id); if (k >= 0) data.messages = [...data.messages.slice(0, k), ...data.messages.slice(k).filter(m => m.kind === 'tool_result' && m.status === 'success')]; }
      if (own) { own.state = 'submitted'; own.values = values; data.messages.push({ id: 'tmp-u', role: 'user', kind: 'card_submit', text: utter(own, values), instance_id: inst.id, created_at: now }); }
      data.messages.push({ id: 'tmp-a', role: 'assistant', status: 'running', created_at: now }); }); }
    catch (e) { // 被拒（过期、校验不过）：重画后卡片仍带着刚才选的值——过期的放进「查看」里，还能提交的留在卡片上
      const own = data.messages.flatMap(m => m.instances || []).find(i => i.id === inst.id);
      if (own && !replace) { if (own.state === 'interactive') own.draft = values; else if (own.state !== 'submitted') own.values = values; drawMsgs(); }
      throw e; }
  }
  // 有帮助 / 没帮助：只改这两个按钮，不重画消息
  async function feedback(m, v, b) {
    const cur = data.messages.find(x => x.id === m.id) || m, val = cur.feedback === v ? null : v;
    try { await api(`/api/v2/messages/${m.id}/feedback`, { body: { value: val } }); } catch (e) { toast(e.message, { error: true }); return; }
    cur.feedback = m.feedback = val;
    for (const x of b?.closest('.macts')?.querySelectorAll('[data-fb]') || []) { const on = x.dataset.fb === val; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); }
  }
  function editMsg(m, wrap) {
    const ta = el('textarea.in', { 'aria-label': '编辑消息' }); ta.value = m.text;
    const after = data.messages.slice(data.messages.indexOf(m) + 1).filter(x => x.role !== 'system'), kept = after.filter(x => x.kind === 'tool_result' && x.status === 'success').length, later = after.length - kept;
    const tip = [later ? '原内容会保留为另一个版本' : '', kept ? `已执行的 ${kept} 个业务操作不会撤销` : ''].filter(Boolean).join('；');
    const box = el('div.uwrap.editing', {}, [ta, tip ? el('div.xs.muted', {}, tip) : null, el('div.edit-acts', {}, [el('button.btn.s', { type: 'button', onclick: () => { box.replaceWith(wrap); wrap.querySelector('[aria-label="编辑"]')?.focus({ preventScroll: true }); } }, '取消'), el('button.btn.p.s', { type: 'button', onclick: () => { const t = ta.value.trim(); if (!t && !m.images?.length) { ta.classList.add('err'); return; } send(t, { replace_from: m.id, images: m.images || [] }); } }, '重新发送')])]);
    wrap.replaceWith(box); ta.focus();
  }
  function watch() { // 生成中刷新页面时，轮询直到完成
    clearTimeout(poll);
    if (!gone && !ctrl && data.messages.some(m => m.status === 'running')) poll = setTimeout(async () => { try { data = await api(`/api/v2/conversations/${id}`); if (gone) return; drawTop(); drawMsgs(); if (!data.messages.some(m => m.status === 'running')) changed({ id }); } catch (e) { if (e.status === 404) { showGone(); return; } } watch(); }, 1500);
  }

  drawTop(); drawPolicy(); drawMsgs(); watch();
  if (kept && !kept.stick) { stick = false; toAnchor(kept); syncBtn(); }
  const pending = sessionStorage.getItem('pending:' + id);
  // 新建对话页带过来的第一条：发送失败时把文字、图片和附件放回这里的输入框（P1-22）
  if (pending) { sessionStorage.removeItem('pending:' + id); let p; try { p = JSON.parse(pending); } catch { p = { text: pending }; } if (typeof p === 'string') p = { text: p };
    c.focus(); send(p.text || '', { images: p.images || [], restore: () => c.setDraft(p.draft || { text: p.text }, p.images || []) }); } else c.focus();
  return () => { gone = true; clearTimeout(poll); /* 切到别的对话不停止：回答在后台写完，回来时接着显示（v2.8 U-B811） */ ro.disconnect(); removeEventListener('pointerup', onUp); removeEventListener('conv:deleted', onDeleted); removeEventListener('conv:remote', onRemote); removeEventListener('keydown', onEsc); };
}

function exportConv(d, kind) {
  const cv = d.conversation;
  // ★ v2.3 P1-14（D-F317）：没完成的回答（失败、停止、达到长度上限）导出时注明，不当作完整回答
  const gap = m => (m.status === 'failed' ? `${m.text ? '回答中断' : '回答失败'}${m.error ? '：' + m.error : ''}` : m.status === 'stopped' ? '已停止，内容不完整' : m.truncated ? '回答超出长度上限，没有写完' : '');
  const content = kind === 'json' ? JSON.stringify({ title: cv.title, created_at: cv.created_at, messages: d.messages.map(m => ({ role: m.role, text: m.text, status: m.status, ...(m.role === 'assistant' && gap(m) ? { incomplete: true, note: gap(m) } : {}), components: (m.instances || []).map(i => ({ name: i.component_name, state: i.state, values: i.values })) })) }, null, 2)
    : `# ${cv.title}\n\n` + d.messages.map(m => m.role === 'system' ? `> ${m.text}` : `**${m.role === 'user' ? '我' : '助手'}**：${m.text || ''}${m.role === 'assistant' && gap(m) ? `${m.text ? '\n\n' : ''}> （${gap(m)}）` : ''}${(m.instances || []).map(i => `\n\n> 卡片「${i.component_name}」：${i.state === 'submitted' ? '已提交' : i.state === 'skipped' ? '已跳过' : '未提交'}`).join('')}`).join('\n\n');
  const a = el('a', { href: URL.createObjectURL(new Blob([content], { type: kind === 'json' ? 'application/json' : 'text/markdown' })), download: `${cv.title}.${kind === 'json' ? 'json' : 'md'}` });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// 全部对话页（#/history）在 pages/history.js
export { exportConv };
