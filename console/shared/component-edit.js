// 2026-12-10 性能：组件目录（约 1.9MB）整页只下载、解析一次；地址按内容取版本号，发版不改目录就一直走缓存
(() => { const url = new URL('../builtin-components/catalog.json?c=bc1c99ce', document.currentScript?.src || location.href).href;
  window.__siaCatalog = () => (window.__siaCatP ||= fetch(url).then(r => { if (!r.ok) { window.__siaCatP = null; throw new Error('组件目录加载失败（HTTP ' + r.status + '）'); } return r.json(); })); })();
// 组件编辑：新增单组件、新增组合组件两个页面带 ?edit=<组件 ID> 打开时进入编辑模式，这里放两个页面共用的部分。
// 读写走配置端的 api()（app/js/core.js → 模拟数据层），保存规则和组件库原来的编辑一致：
//   草稿：直接存成草稿的新版本；
//   已上线 / 已下线的组件：先建编辑草稿，把改动存进去，成为待上线的新版本，上线后替换现在的版本。
// 不带 ?edit 时这个脚本什么都不做。
(function () {
  const here = (document.currentScript && document.currentScript.src) || location.href;
  const CONSOLE = new URL('../', here).href;
  const CORE = new URL('../../app/js/core.js?v=mx8rdqrp-314', here).href;
  const CARDS = new URL('../../app/js/cards.js?v=mx8rdqrp-314', here).href;
  const viewOnly = new URLSearchParams(location.search).get('view') === 'detail';
  // 复制模式只读取原件，直到用户保存才创建新组件。
  const query = new URLSearchParams(location.search);
  const copyId = viewOnly ? '' : (query.get('copy') || '').trim();
  const editId = copyId || (query.get('edit') || '').trim();
  const enc = encodeURIComponent;
  const clone = v => (v === undefined ? undefined : JSON.parse(JSON.stringify(v)));
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  let coreP = null, cardsMod = null;
  const core = () => (coreP ||= import(CORE));
  const api = async (path, opts) => (await core()).api(path, opts);

  // ===== 形态、来源（和组件库 library.js 的推导一致） =====
  // 内置组合规格：渲染模板 → 内置组合 + 子组件构成
  const SPEC = {
    clarify: ['clarify_card', ['Typography', 'Radio / Checkbox', 'Button × 2']],
    options: ['clarify_card', ['Radio / Checkbox', 'Button × 2']],
    checklist: ['clarify_card', ['Checkbox', 'Button × 2']],
    quick_reply: ['clarify_card', ['Radio', 'Input', 'Button × 2']],
    slot: ['clarify_card', ['Segmented', 'Radio', 'Button × 2']],
    form: ['entity_detail_card', ['Form', 'Input / Select', 'Button × 2']],
    date_range: ['clarify_card', ['DatePicker', 'Button × 2']],
    range: ['clarify_card', ['Slider', 'InputNumber', 'Button × 2']],
    number: ['clarify_card', ['Slider', 'InputNumber', 'Button × 2']],
    rank: ['clarify_card', ['Listy', 'Button × 2']],
    table_select: ['plan_select_card', ['Table', 'Radio', 'Button × 2']],
    confirm: ['action_confirm_card', ['Alert', 'Descriptions', 'Button × 2']],
    binary: ['action_confirm_card', ['Radio', 'Tag', 'Button × 2']],
    plans: ['plan_select_card', ['Grid', 'Tag', 'Listy', 'Button × 2']],
    compare: ['plan_select_card', ['Grid', 'Listy', 'Alert']],
    card: ['entity_detail_card', ['Image', 'Tag', 'Descriptions', 'Button']],
    card_list: ['entity_detail_card', ['Listy', 'Image', 'Tag', 'Button']],
    metrics: ['entity_detail_card', ['Grid', 'Statistic', 'Tag']],
    timeline: ['entity_detail_card', ['Timeline', 'Tag']],
    steps: ['entity_detail_card', ['Steps', 'Typography']],
    rating: ['clarify_card', ['Rate', 'Button × 2']],
    nps: ['clarify_card', ['Segmented', 'Input', 'Button × 2']],
    matrix: ['clarify_card', ['Radio × N', 'Button × 2']],
    sources: ['entity_detail_card', ['Listy', 'Typography']]
  };
  // 新增单组件页基于内置组件建的组件借用组合模板，创建时记了 generated.inputs.shape = 'single'，仍算单组件
  // 画布拼的组合卡片：内置卡片 basic.card + compose 结构（2026-12-10）
  const isComposite = c => (c?.renderer === 'builtin' && !!c?.compose?.children?.length) || c?.generated?.inputs?.shape === 'composite' || (!!SPEC[c?.renderer] && c?.generated?.inputs?.shape !== 'single');
  const isOwn = c => !!(c && (c.generated?.user || ['新建', '用户新增', '复制', '编辑'].includes(c.source))) || (!!c?.source && c.source !== '内置');
  const sourceOf = c => (c?.renderer === 'builtin' ? '基于内置' : isComposite(c) ? (isOwn(c) ? '基于内置' : '内置') : (isOwn(c) ? '自定义' : '内置'));
  // 群体决策回显能统计的模板（app/js/echo.js）；代码组件要有回显规格
  const ECHO_RENDERERS = new Set(['options', 'quick_reply', 'clarify', 'binary', 'plans', 'table_select', 'slot', 'checklist', 'rank', 'rating', 'nps', 'matrix', 'number', 'range', 'confirm']);
  const echoSupported = c => ECHO_RENDERERS.has(c?.renderer) || (c?.renderer === 'custom' && !!c?.echo?.spec?.kind);

  const pageUrl = (c, id = c.id) => new URL(`${isComposite(c) ? 'composite' : 'single'}-component-create-design/?${copyId ? 'copy' : 'edit'}=${enc(id)}`, CONSOLE).href;
  const detailUrl = id => new URL(`#/library/c/${enc(id)}`, CONSOLE).href;
  const libraryUrl = () => new URL('#/library', CONSOLE).href;

  // ===== 取值范围、AI 权限（和组件详情的推导一致） =====
  function rangeText(def = {}) {
    const span = (min, max, unit) =>
      min != null && max != null ? (min === max ? `${min}${unit}` : `${min}–${max}${unit}`) : max != null ? `≤ ${max}${unit}` : min != null ? `≥ ${min}${unit}` : '';
    return [
      def.enum ? `可选 ${def.enum.join(' / ')}` : '',
      span(def.minLength || null, def.maxLength ?? null, ' 字'),
      span(def.minItems || null, def.maxItems ?? null, ' 项'),
      span(def.minimum ?? null, def.maximum ?? null, ''),
      span(def.formatMinimum ?? null, def.formatMaximum ?? null, ''),
      def.type === 'array' && def.items?.maxLength ? `每项 ≤ ${def.items.maxLength} 字` : ''
    ].filter(Boolean).join('，');
  }
  const LEVELS = ['allow', 'restrict', 'fixed', 'runtime'];
  // AI 权限：存过的用存的；没存过的有取值限制是「限定范围」，没有是「AI 生成」
  const levelOf = def => (LEVELS.includes(def?.['x-ai-access']) ? def['x-ai-access'] : rangeText(def) ? 'restrict' : 'allow');
  const typeOf = def => (def?.enum ? 'enum' : def?.type === 'integer' ? 'number' : ['string', 'number', 'boolean', 'array', 'object'].includes(def?.type) ? def.type : 'string');
  // 页面上能填的取值范围：可选值 / 字数 / 数值区间 / 项数
  function rangeOf(def, type) {
    const s = v => (v == null ? '' : String(v));
    if (def.format==='date') return {rk:'date',min:def.formatMinimum || '',max:def.formatMaximum || '',vals:''};
    if (type === 'enum') return { rk: 'vals', vals: (def.enum || []).join(', '), min: '', max: '' };
    if (type === 'string') return def.minLength != null || def.maxLength != null ? { rk: 'len', vals: '', min: s(def.minLength), max: s(def.maxLength) } : { rk: '', vals: '', min: '', max: '' };
    if (type === 'number') return { rk: 'num', vals: '', min: s(def.minimum), max: s(def.maximum) };
    if (type === 'array') return { rk: 'items', vals: '', min: s(def.minItems), max: s(def.maxItems) };
    return { rk: '', vals: '', min: '', max: '' };
  }
  const RANGE_KEYS = { vals: ['enum'], len: ['minLength', 'maxLength'], num: ['minimum', 'maximum'], items: ['minItems', 'maxItems'] };
  const defaultRk = type => (type === 'enum' ? 'vals' : type === 'number' ? 'num' : type === 'array' ? 'items' : '');

  // ===== 值和文本互转：表格里填的是文本，存的时候尽量保持原来的结构 =====
  const labelKey = arr => {
    if (!Array.isArray(arr) || !arr.length || !arr.every(x => x && typeof x === 'object' && !Array.isArray(x))) return null;
    return ['label', 'name', 'title', 'text'].find(k => arr.every(x => typeof x[k] === 'string')) || null;
  };
  function valueText(v) {
    if (v === undefined || v === null) return '';
    if (typeof v === 'boolean' || typeof v === 'number' || typeof v === 'string') return String(v);
    if (Array.isArray(v)) {
      if (v.every(x => x == null || ['string', 'number', 'boolean'].includes(typeof x))) return v.join(', ');
      const k = labelKey(v);
      if (k && v.every(x => Object.keys(x).length === 1)) return v.map(x => x[k]).join(', ');
    }
    return JSON.stringify(v);
  }
  const splitList = s => String(s ?? '').split(/[,，、\n]/).map(x => x.trim()).filter(Boolean);
  // 返回 { value, error }；文本没改就原样返回原值
  function textValue(text, orig, type) {
    const t = String(text ?? '').trim();
    if (orig !== undefined && t === valueText(orig).trim()) return { value: clone(orig) };
    if (type === 'number') return Number.isFinite(Number(t)) && t !== '' ? { value: Number(t) } : { value: orig, error: '要填数字' };
    if (type === 'boolean') return /^(true|是|1)$/i.test(t) ? { value: true } : /^(false|否|0)$/i.test(t) ? { value: false } : { value: orig, error: '要填 true 或 false' };
    if (type === 'array') {
      if (/^\[/.test(t)) { try { const v = JSON.parse(t); if (Array.isArray(v)) return { value: v }; } catch {} return { value: orig, error: '数组格式不对' }; }
      const items = splitList(t);
      const k = labelKey(orig);
      if (k) return { value: items.map((s, i) => ({ ...(orig[i] && orig[i][k] === s ? orig[i] : {}), [k]: s })) };
      if (Array.isArray(orig) && orig.length && orig.every(x => typeof x === 'number')) return { value: items.map(Number) };
      if (Array.isArray(orig) && orig.length && orig.some(x => x && typeof x === 'object')) return { value: orig, error: '数组格式不对，按 JSON 填写' };
      return { value: items };
    }
    if (type === 'object') { try { const v = JSON.parse(t); if (v && typeof v === 'object') return { value: v }; } catch {} return { value: orig, error: '要填 JSON 对象' }; }
    return { value: t };
  }

  // ===== AI 使用说明：组件的 prompt 拆成段落，拆不了就整段放进编辑框 =====
  const SECTION_OF = {
    组件是什么: 'pre', 适用场景: 'when', 调用规则: 'guide', // 2026-12-10 新模板：组件描述三段
    何时使用: 'when', 何时调用: 'when',
    何时不用: 'not', 不适用: 'not', 不要调用: 'not',
    相似组件区分: 'similar', 与单组件区分: 'similar',
    填参要求: 'guide', 参数收敛要求: 'guide', 调用说明: 'guide',
    关键词: 'keywords', 关键字: 'keywords',
    示例问法: 'examples', 示例提问: 'examples'
  };
  const HEAD = new RegExp(`^\\s*(?:#{1,3}\\s*)?(${Object.keys(SECTION_OF).join('|')})\\s*(?:[:：]\\s*(.*))?$`);
  function parsePrompt(text) {
    const parts = { pre: [], when: [], not: [], similar: [], guide: [], keywords: [], examples: [] };
    let cur = 'pre', hits = 0;
    for (const line of String(text || '').replace(/\r/g, '').split('\n')) {
      const m = line.match(HEAD);
      if (m && (/^\s*#/.test(line) || m[2] !== undefined || /[:：]\s*$/.test(line) || line.trim() === m[1])) {
        cur = SECTION_OF[m[1]]; hits++;
        if (m[2]) parts[cur].push(m[2]);
        continue;
      }
      parts[cur].push(line);
    }
    // 2026-12-10 模板的「调用规则」里带着两条子项：「不要用的情况：…」→ 何时不用；「用户可能这样问：」下面的缩进条目 → 示例问法
    if (parts.guide.length) {
      const keep = []; let inAsk = false;
      for (const line of parts.guide) {
        const notM = line.match(/^\s*[-•*]\s*(?:不要用的情况|何时不用)\s*[:：]\s*(.*)$/);
        if (notM) { inAsk = false; if (notM[1].trim()) parts.not.push(notM[1].trim()); continue; }
        if (/^\s*[-•*]\s*用户可能这样问\s*[:：]?\s*$/.test(line)) { inAsk = true; continue; }
        if (inAsk && /^\s{2,}[-•*]\s+\S/.test(line)) { parts.examples.push(line); continue; }
        inAsk = false; keep.push(line);
      }
      parts.guide = keep;
    }
    const txt = k => parts[k].join('\n').trim();
    return {
      raw: hits === 0,
      when: [txt('pre'), txt('when')].filter(Boolean).join('\n'),
      not: txt('not'),
      similar: txt('similar'),
      guide: txt('guide'),
      keywords: txt('keywords').split(/[、,，;；\n]+/).map(s => s.replace(/^[-•*\s]+/, '').trim()).filter(Boolean),
      examples: parts.examples.map(s => s.replace(/^\s*(?:[-•*]|\d+[.、)])\s*/, '').trim()).filter(Boolean)
    };
  }
  function editorPrompt(comp, titles) {
    const p = parsePrompt(comp.prompt || '');
    if (String(comp.prompt || '').trim() && p.raw) return comp.prompt;
    const fixed = !!comp.echo?.on;
    const x = {
      when: p.when || comp.intent || comp.description || '',
      not: p.not || comp.anti || '',
      similar: p.similar || comp.similar || '',
      examples: p.examples.length ? p.examples : (comp.examples || []),
      guide: p.guide || (fixed ? '' : comp.guide || '')
    };
    // 2026-12-10 审查：编辑时也用新建时的模板（组件是什么 · 适用场景 · 调用规则），新建和编辑看到的是同一种写法
    const what = String(comp.description || '').trim();
    let when = String(x.when || '').trim();
    if (what && when.startsWith(what)) when = when.slice(what.length).trim();
    const rules = [
      ...String(x.guide || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => (/^[-•*]/.test(l) ? l : '- ' + l)),
      x.similar ? `- ${titles.similar}：${x.similar.replace(/\s*\n\s*/g, '；')}` : '',
      x.examples.length ? `- 用户可能这样问：\n${x.examples.map(e => `  - ${e}`).join('\n')}` : ''
    ].filter(Boolean);
    return `## 组件是什么\n${what || when}\n\n## 适用场景\n${when || what}\n\n## 调用规则\n${rules.join('\n')}`;
  }
  // 存的写法：第一段是何时使用，其余段落用组件库认得的标题，模拟数据层能从里面拆出意图和示例问法
  function promptFields(text) {
    const t = String(text || '').trim();
    const p = parsePrompt(t);
    if (p.raw) return { prompt: t };
    const prompt = [
      p.when,
      p.not ? `不适用：\n${p.not}` : '',
      p.similar ? `相似组件区分：\n${p.similar}` : '',
      p.guide ? `调用说明：\n${p.guide}` : '',
      p.examples.length ? `示例问法：\n${p.examples.map(e => `- ${e}`).join('\n')}` : ''
    ].filter(Boolean).join('\n\n');
    return { prompt, intent: p.when.replace(/\s+/g, ' ').trim(), anti: p.not, guide: p.guide, examples: p.examples };
  }
  const intentOf = text => { const p = parsePrompt(text); return p.raw ? String(text || '').trim().split(/\n\s*\n/)[0].replace(/\s+/g, ' ').trim() : p.when.replace(/\s+/g, ' ').trim(); };

  // ===== 代码组件：一段代码拆成 CSS / HTML / JS 三个编辑框 =====
  function splitCode(code) {
    let css = '', js = '';
    let html = String(code || '');
    html = html.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, (_, c) => { css += (css ? '\n' : '') + c.trim(); return ''; });
    html = html.replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, (_, c) => { js += (js ? '\n' : '') + c.trim(); return ''; });
    return { css, html: html.trim(), js };
  }
  const joinCode = p => [
    p.css.trim() ? `<style>\n${p.css.trim()}\n</style>` : '',
    p.html.trim(),
    p.js.trim() ? `<script>\n${p.js.trim()}\n<` + '/script>' : ''
  ].filter(Boolean).join('\n');

  // ===== 读组件 =====
  async function scopeCtx() {
    let pid = 'assistant';
    try { pid = localStorage.getItem('sia-cur-product') || 'assistant'; } catch {}
    if (pid === 'common' || pid === 'all') pid = 'assistant';
    const res = await api('/api/v2/products');
    const products = res.products || [];
    if (pid !== 'assistant' && !products.some(p => p.product_id === pid)) pid = 'assistant';
    if (pid === 'assistant') return { id: pid, kind: 'assistant', name: '智能交互助手', scope: res.assistant?.scope || {} };
    const prod = (await api(`/api/v2/products/${enc(pid)}`)).product;
    return { id: pid, kind: 'product', name: prod?.name || '当前产品', scope: prod?.scope || {} };
  }
  function enabledHere(c, s) {
    if (!s) return c.status === 'active';
    const a = s.scope || {};
    if (c.status !== 'active' || (a.disabled || []).includes(c.id)) return false;
    return s.kind === 'assistant' ? !c.group : c.group === s.id || !!a.auto_new || (a.known || []).includes(c.id);
  }
  // AI 权限只能收紧：比的是内置组件里的 AI 权限
  function baseOf(comp, all, depth = 0) {
    if (sourceOf(comp) === '内置' || depth > 4) return comp;
    const ref = comp.edit_of || comp.generated?.edit_of || comp.generated?.copy_of || comp.generated?.from_component || (String(comp.id).includes('--') ? String(comp.id).split('--')[0] : null);
    const hit = ref && all.find(c => c.id === ref);
    if (hit && hit.renderer === comp.renderer) return baseOf(hit, all, depth + 1);
    return all.find(c => c.renderer === comp.renderer && c.status !== 'deleted' && sourceOf(c) === '内置') || null;
  }
  async function load(id) {
    let res;
    try { res = await api(`/api/v2/components/${enc(id)}`); }
    catch (err) { if (err.status === 404) return { missing: true }; throw err; }
    const comp = res.component;
    if (comp.status === 'deleted') return comp.published_to ? { redirect: pageUrl(comp, comp.published_to) } : { missing: true };
    if (!viewOnly && comp.status === 'deprecated') return { missing: true };
    const { isSystemComponent } = await import(new URL('../../app/js/component-source.js', here).href);
    if (!viewOnly && !copyId && isSystemComponent(comp)) return { redirect: detailUrl(comp.id) };
    // 已有编辑中的草稿：接着改那份
    if (!viewOnly && !copyId && comp.status !== 'draft' && comp.editing_draft) return { redirect: pageUrl(comp, comp.editing_draft) };
    const [list, scope] = await Promise.all([
      api('/api/v2/components').then(r => r.components || []).catch(() => []),
      scopeCtx().catch(() => null)
    ]);
    const all = list.some(c => c.id === comp.id) ? list : [...list, comp];
    if (copyId) {
      const names = new Set(all.filter(c => c.status !== 'deleted').map(c => c.name));
      let suffix = '_副本', index = 2;
      while (names.has(comp.name.slice(0, 20 - suffix.length) + suffix)) suffix = '_副本' + index++;
      return { comp, all, scope, base: comp, copyName: comp.name.slice(0, 20 - suffix.length) + suffix };
    }
    const reviewing = (res.reviews || []).some(r => r.status === 'pending') || !!comp.reviewing;
    let blocked = '', blockedKind = '';
    if (reviewing) blocked = comp.status === 'draft' ? `「${comp.name}」在审核中，审核完再改` : '有改动在审核，处理后才能编辑';
    else if (comp.status !== 'draft' && scope && comp.group && (scope.kind !== 'product' || comp.group !== scope.id)) blocked = `这是「${comp.group_name || comp.group}」的专属组件，切到这个产品后再编辑`;
    else if (comp.status === 'active' && enabledHere(comp, scope)) { blocked = `已在「${scope?.name || '当前产品'}」启用，停用后才能编辑`; blockedKind = 'online'; }
    const base = baseOf(comp, all);
    const editOf = comp.edit_of ? all.find(c => c.id === comp.edit_of) || null : null;
    return { comp, all, scope, base, editOf, blocked, blockedKind, onlineHere: enabledHere(comp, scope) };
  }

  // ===== 表单 → 要存的内容 =====
  // 参数：从原来的参数定义出发，只改表格里管的那几项，其余（嵌套结构、每项字数等）原样保留
  function buildSchema(comp, fields, aiFixed, errors) {
    const src = comp.params_schema || { type: 'object', properties: {} };
    const out = { ...clone(src), properties: {} };
    const required = [];
    for (const f of fields) {
      const key = String(f.key || '').trim();
      if (!key) continue;
      const orig = src.properties?.[f.orig] || {};
      const def = clone(orig);
      if (f.type !== f.loadedType) {
        def.type = f.type === 'enum' ? 'string' : f.type;
        if (f.type !== 'enum') delete def.enum;
        if (f.type === 'array') def.items ||= { type: 'string' }; else delete def.items;
      }
      const kind = f.rk || defaultRk(f.type);
      if (f.perm === 'allow' || f.perm === 'restrict') {
        for (const k of RANGE_KEYS[kind] || []) delete def[k];
        if (kind==='len') delete def.enum;
        if (kind==='vals') { delete def.minLength; delete def.maxLength; }
        if (kind==='date') { delete def.formatMinimum; delete def.formatMaximum; }
      }
      if (f.perm === 'restrict') {
        if (kind==='date') Object.assign(def, SiaRange.schema(f));
        else if (kind === 'fmt' && f.fmtSpec) Object.assign(def, f.fmtSpec);
        else if (kind === 'vals') {
          const v = splitList(f.vals);
          if (v.length) def.enum = def.type === 'number' || def.type === 'integer' ? v.map(Number) : v;
        } else if (RANGE_KEYS[kind]) {
          const [lo, hi] = RANGE_KEYS[kind];
          const num = x => String(x ?? '').trim() !== '' && Number.isFinite(Number(x));
          if (num(f.min)) def[lo] = Number(f.min);
          if (num(f.max)) def[hi] = Number(f.max);
        }
      }
      delete def['x-ai-access'];
      if (f.perm !== (rangeText(def) ? 'restrict' : 'allow')) def['x-ai-access'] = f.perm;
      if (!aiFixed && f.perm === 'fixed') {
        const r = textValue(f.valText, orig.const ?? comp.sample?.[f.orig], f.type);
        if (r.error) errors.push(`${key} 的值${r.error}`);
        if (String(f.valText ?? '').trim()) def.const = r.value; else delete def.const;
      } else if (!aiFixed) delete def.const;
      if (f.defText != null) {
        const t = String(f.defText).trim();
        if (t) {
          const r = textValue(t, orig.default, f.type);
          if (r.error) errors.push(`${key} 的默认值${r.error}`);
          def.default = r.value;
        } else delete def.default;
      }
      // 内置图表、矩阵等使用对象数组。保存时保留条目结构，避免样例变成字符串。
      if (def.type === 'array' && !orig.items) {
        const rows = def.const ?? def.default ?? comp.sample?.[key];
        if (Array.isArray(rows) && rows.length && rows.every(r => r && typeof r === 'object' && !Array.isArray(r))) {
          def.items = {type:'object'};
        } else if (Array.isArray(rows) && rows.length && rows.every(Number.isFinite)) {
          def.items = {type:'number'};
        }
      }
      if (f.perm==='restrict' && def.default!=null && window.SiaRange) def.default=SiaRange.sample(f,def.default);
      const d = String(f.desc ?? '').trim();
      if (!d) { delete def.description; if (orig.title && !orig.description) delete def.title; }
      else if (!(d === orig.title && !orig.description)) def.description = d;
      out.properties[key] = def;
      if (f.req) required.push(key);
    }
    if (required.length) out.required = required; else delete out.required;
    return out;
  }
  function buildSample(comp, schema, fields, aiFixed) {
    const s = clone(comp.sample || {});
    const origProps = comp.params_schema?.properties || {};
    for (const f of fields) {
      const key = String(f.key || '').trim();
      if (!key) continue;
      if (f.orig && f.orig !== key && f.orig in s) { s[key] = s[f.orig]; delete s[f.orig]; }
      const def = schema.properties[key] || {};
      if (!aiFixed && f.perm === 'fixed' && 'const' in def) s[key] = clone(def.const);
      if (f.perm==='restrict' && window.SiaRange && (s[key]!=null || f.rk==='date')) s[key]=SiaRange.sample(f,s[key]);
      if (def.enum && s[key] !== undefined && !def.enum.includes(s[key])) s[key] = def.enum[0];
      if (Array.isArray(s[key]) && def.maxItems != null && s[key].length > def.maxItems) s[key] = s[key].slice(0, def.maxItems);
    }
    for (const k of Object.keys(origProps)) if (!schema.properties[k] && !fields.some(f => f.orig === k)) delete s[k];
    return s;
  }
  function buildEcho(comp, fields, aiFixed, texts, errors) {
    const old = comp.echo;
    if (!aiFixed) return old ? { ...clone(old), on: false } : undefined;
    const params = clone(old?.params || {});
    for (const f of fields) {
      const key = String(f.key || '').trim();
      if (!key || f.perm === 'runtime') continue;
      const t = String(f.valText ?? '').trim();
      if (!t) { delete params[key]; continue; }
      const r = textValue(t, old?.params?.[f.orig] ?? comp.sample?.[f.orig], f.type);
      if (r.error) errors.push(`${key} 的值${r.error}`);
      params[key] = r.value;
    }
    return { ...clone(old || {}), on: true, params, texts: clone(texts || old?.texts || comp.texts || {}) };
  }
  function buildValues(comp, outputs) {
    const src = comp.values_schema || { type: 'object' };
    const out = { ...clone(src), properties: {} };
    const req = [];
    for (const o of outputs) {
      const key = String(o.name || '').trim();
      if (!key) continue;
      const orig = src.properties?.[o.orig] || {};
      const def = clone(orig);
      if (o.type !== o.loadedType) def.type = o.type;
      const d = String(o.desc ?? '').trim();
      if ('description' in orig && !('title' in orig)) { if (d) def.description = d; else delete def.description; }
      else if (d) def.title = d; else delete def.title;
      out.properties[key] = def;
      if (o.req) req.push(key);
    }
    if (req.length) out.required = req; else delete out.required;
    return out;
  }
  function buildStyle(comp, s, loaded) {
    if (s.mode === 'theme') return {};
    if (s.tokens) return clone(s.tokens);
    const st = clone(comp.style || {});
    if (s.accent !== loaded.accent || 'primary' in st) st.primary = s.accent;
    const r = parseInt(s.radius, 10);
    if ((s.radius !== loaded.radius || 'radius' in st) && Number.isFinite(r)) st.radius = r;
    return st;
  }
  // form：页面整理好的表单内容
  function buildBody(comp, form) {
    const errors = [];
    const body = {
      name: String(form.name || '').trim(),
      ai_selectable: form.aiSelectable ?? comp.ai_selectable ?? true,
      description: String(form.description || '').trim(),
      keywords: splitList(form.keywords),
      ...promptFields(form.prompt)
    };
    const schema = buildSchema(comp, form.fields, form.aiFixed, errors);
    body.params_schema = schema;
    body.sample = buildSample(comp, schema, form.fields, form.aiFixed);
    const echo = buildEcho(comp, form.fields, form.aiFixed, form.texts, errors);
    if (echo !== undefined) body.echo = echo;
    if (form.texts) body.texts = { ...clone(comp.texts || {}), ...form.texts };
    if (form.outputs) body.values_schema = buildValues(comp, form.outputs);
    if (form.code != null) body.code = form.code;
    body.style = buildStyle(comp, form.style, form.loadedStyle);
    // 组合组件的子组件结构（只有「复制并调整」「从基础组件拼」建的才能改）
    if (form.compose) body.compose = clone(form.compose);
    // 样式 · 部位细调生成的 CSS（空字符串表示清掉）
    if (form.tplCss !== undefined && (form.tplCss || comp.tpl_css)) body.tpl_css = form.tplCss;
    return { body, errors };
  }
  const LABELS = { ai_selectable: 'AI 可选用', name: '名称', description: '组件描述', keywords: '关键词', prompt: 'AI 使用说明', params_schema: '参数', echo: '固定内容', texts: '按钮文案', values_schema: '回传字段', code: '代码', style: '样式', compose: '子组件结构' };
  // 版本记录里的改动说明，如「修改：名称、参数」
  function changeNote(base, body, keys) {
    const labels = [...new Set(keys.map(k => (k === 'echo' && !!base.echo?.on !== !!body.echo?.on ? 'AI 使用方式' : LABELS[k])).filter(Boolean))];
    return (labels.length ? `修改：${labels.join('、')}` : '修改').slice(0, 60);
  }
  const changedKeys = (a, b) => [...new Set([...Object.keys(a), ...Object.keys(b)])].filter(k => !same(a[k], b[k]) && b[k] !== undefined);

  // ===== 保存 =====
  async function save(comp, body) {
    if (viewOnly) throw new Error('详情页仅支持查看');
    if (copyId) {
      const copy = await api(`/api/v2/components/${enc(copyId)}/duplicate`, {
        body: { edits: body, base_updated_at: comp.updated_at }
      });
      return { id: copy.component_id, version: 1 };
    }
    if (comp.status === 'draft') {
      const r = await api(`/api/v2/components/${enc(comp.id)}/draft-edit`, { method: 'PUT', body: { ...body, base_updated_at: comp.updated_at } });
      return { id: comp.id, version: r.component.current };
    }
    const ed = await api(`/api/v2/components/${enc(comp.id)}/edit-draft`, { body: {} });
    try {
      const d = (await api(`/api/v2/components/${enc(ed.component_id)}`)).component;
      const r = await api(`/api/v2/components/${enc(d.id)}/draft-edit`, { method: 'PUT', body: { ...body, base_updated_at: d.updated_at } });
      return { id: d.id, version: r.component.current };
    } catch (err) {
      if (!ed.existing) await api(`/api/v2/components/${enc(ed.component_id)}`, { method: 'DELETE' }).catch(() => {});
      throw err;
    }
  }

  // ===== 新增：建草稿、上线 =====
  // compose/save 能建 card / options / form / confirm 四个组合模板，以及内置单组件模板 builtin；代码组件走 create
  const TEMPLATE_OF_TYPE = { 展示: 'card', 选择: 'options', 填写: 'form', 确认: 'confirm' };
  const TEMPLATE_OF_COMPOSITE = { entity_detail_card: 'card', action_confirm_card: 'confirm', clarify_card: 'options', plan_select_card: 'options' };
  // 示例参数要符合参数定义，组件才能上线：缺的必填项、不合规的值按定义补齐
  function fitValue(def = {}, v, hint = '') {
    if (def.const !== undefined) return clone(def.const);
    if (def.enum) return def.enum.includes(v) ? v : def.enum[0];
    if (v === undefined && def.default !== undefined) v = clone(def.default);
    switch (def.type) {
      case 'string': {
        let t = typeof v === 'string' ? v : Array.isArray(v) ? v.map(x => (x && typeof x === 'object' ? x.label ?? x.name ?? '' : x)).join('、') : v == null ? (def.description || def.title || hint || '') : String(v);
        if (!t) t = hint || '内容';
        if (def.format==='date' && window.SiaRange) return SiaRange.sample(rangeOf(def,'string'),t);
        return Array.from(t).slice(0,def.maxLength).join('');
      }
      case 'number': case 'integer': {
        let n = typeof v === 'number' ? v : Number(v);
        if (!Number.isFinite(n)) n = def.minimum ?? def.maximum ?? 1;
        if (def.minimum != null) n = Math.max(n, def.minimum);
        if (def.maximum != null) n = Math.min(n, def.maximum);
        return def.type === 'integer' ? Math.round(n) : n;
      }
      case 'boolean': return typeof v === 'boolean' ? v : v === 'true';
      case 'array': {
        let arr = Array.isArray(v) ? v : v == null || v === '' ? [] : [v];
        arr = arr.slice(0, def.maxItems ?? 100).map((x, i) => fitValue(def.items || {}, x, `${hint || '选项'} ${i + 1}`));
        while (arr.length < Math.min(def.minItems || 0,100)) arr.push(fitValue(def.items || {}, undefined, `${hint || '选项'} ${arr.length + 1}`));
        return arr;
      }
      case 'object': {
        const o = v && typeof v === 'object' && !Array.isArray(v) ? clone(v) : {};
        for (const [k, d] of Object.entries(def.properties || {})) {
          if (k in o) o[k] = fitValue(d, o[k], k);
          else if ((def.required || []).includes(k)) o[k] = fitValue(d, undefined, k);
        }
        return o;
      }
      default: return v ?? '';
    }
  }
  const fitSample = (schema, sample) => fitValue({ ...schema, type: 'object' }, sample || {});
  // draft-edit 能存的字段
  const DRAFT_KEYS = ['ai_selectable', 'name', 'description', 'scenario', 'examples', 'intent', 'anti', 'guide', 'keywords', 'params_schema', 'sample', 'values_schema', 'code', 'tools_allowed', 'style', 'texts', 'prompt', 'echo', 'compose'];
  async function publishDraft(id) {
    if (viewOnly) throw new Error('详情页仅支持查看');
    await api(`/api/v2/components/${enc(id)}/submit`, { body: { reason: '审核上线' } });
    const rev = ((await api('/api/v2/reviews')).reviews || []).find(r => r.component_id === id && r.status === 'pending');
    if (!rev) throw new Error('提交后没有找到审核单，请刷新后重试');
    try {
      return (await api(`/api/v2/reviews/${rev.id}/approve`, { body: { comment: '' } })).review?.component_id || id;
    } catch (err) {
      await api(`/api/v2/reviews/${rev.id}/reject`, { body: { undo: true } }).catch(() => {});
      throw err;
    }
  }
  // form 同编辑；meta：{ renderer, category, kind, texts, outputs, group, shape, tpl, label, sample, fixedParams, publish }
  async function createComponent(form, meta) {
    if (viewOnly) throw new Error('详情页仅支持查看');
    const blank = { params_schema: { type: 'object', properties: {} }, sample: meta.sample || {}, texts: {}, style: {}, values_schema: { type: 'object', properties: {} } };
    const { body, errors } = buildBody(blank, { ...form, texts: meta.texts || null, loadedStyle: { accent: null, radius: null } });
    if (errors.length) throw new Error(errors.join('；'));
    if (meta.fixedParams && body.echo?.on) body.echo.params = clone(meta.fixedParams);
    // options 模板的选项是 { label } 对象；参数里写的是文字列表时，换成模板认的结构，卡片才渲染得出选项
    if (meta.renderer === 'options') {
      const d = body.params_schema.properties?.options;
      if (d && d.type === 'array' && (!d.items || d.items.type === 'string')) {
        d.items = { type: 'object', required: ['label'], properties: { label: { type: 'string', ...(d.items?.maxLength ? { maxLength: d.items.maxLength } : {}) } } };
      }
      const toLabels = v => (Array.isArray(v) ? v.map(x => (typeof x === 'string' ? { label: x } : x)) : v);
      if (body.sample?.options) body.sample.options = toLabels(body.sample.options);
      if (body.echo?.params?.options) body.echo.params.options = toLabels(body.echo.params.options);
      if (d?.const) d.const = toLabels(d.const);
    }
    body.sample = fitSample(body.params_schema, body.sample);
    if (!body.values_schema) body.values_schema = { type: 'object', properties: {} };
    const interactive = meta.kind !== 'display';
    const collect = Object.entries(body.values_schema.properties || {}).map(([key, d]) => ({ key, desc: d.title || d.description || key }));
    let id;
    if (meta.renderer === 'custom') {
      const r = await api('/api/v2/components/create', { body: { name: body.name, description: body.description, prompt: body.prompt, code: body.code, sample: body.sample, style: body.style } });
      id = r.component_id;
      try {
        const d = (await api(`/api/v2/components/${enc(id)}`)).component;
        const rest = Object.fromEntries(DRAFT_KEYS.filter(k => body[k] !== undefined).map(k => [k, body[k]]));
        if (!interactive) delete rest.texts;
        await api(`/api/v2/components/${enc(id)}/draft-edit`, { method: 'PUT', body: { ...rest, mode: meta.category, change_note: '补全参数与说明', base_updated_at: d.updated_at } });
      } catch (err) {
        await api(`/api/v2/components/${enc(id)}`, { method: 'DELETE' }).catch(() => {});
        throw err;
      }
    } else {
      const def = {
        ...body, renderer: meta.renderer, category: meta.category, kind: interactive ? 'interactive' : 'display',
        ...(meta.renderer === 'builtin' ? { builtin_id: meta.builtinId, builtin_action: meta.action || null } : {}),
        actions: interactive ? ['submit'] : [], texts: interactive ? meta.texts || { submit: '提交', skip: '跳过' } : {},
        collect: interactive ? collect : [], scenario: '', tools_allowed: [...new Set((meta.actionIds || []).filter(Boolean))], group: meta.group || null,
        ...(meta.compose ? { compose: clone(meta.compose) } : {}),
        ...(meta.interaction ? { interaction: clone(meta.interaction) } : {}),
        ...(meta.slug ? { slug: meta.slug } : {}), // 新建时填的组件标识，发布后正式 ID 为 cmp-<标识>
        ...(meta.tplCss ? { tpl_css: meta.tplCss, style_tree: meta.styleTree || null } : {}) // 主题视觉 · 自定义覆盖：按结构树生成的样式
      };
      if (!interactive) def.values_schema = { type: 'object', properties: {} };
      const r = await api('/api/v2/components/compose/save', { body: { def, inputs: { shape: meta.shape, tpl: meta.tpl, label: meta.label, ...(meta.assisted ? { assisted: true } : {}) }, notes: [] } });
      id = r.component_id;
    }
    if (meta.publish) {
      try { id = await publishDraft(id); }
      catch (err) {
        await api(`/api/v2/components/${enc(id)}`, { method: 'DELETE' }).catch(() => {});
        throw err;
      }
    }
    return id;
  }
  // 当前产品：通用 / 仅当前产品。智能交互助手下没有产品，存成通用
  async function currentGroup(scope) {
    if (scope !== 'product') return null;
    const s = await scopeCtx().catch(() => null);
    return s && s.kind === 'product' ? s.id : null;
  }

  // ===== 预览：用对话里真实的卡片渲染 =====
  async function loadCards() { cardsMod = await import(CARDS); return cardsMod; }
  function preview(canvas, comp, o) {
    if (!cardsMod || !canvas) return false;
    const user = document.createElement('div');
    user.className = 'chat-user';
    user.textContent = o.question || comp.name;
    const bot = document.createElement('div');
    bot.className = 'chat-bot';
    let el;
    try {
      el = cardsMod.renderInstance({
        id: 'preview-' + comp.id, component_id: comp.id, component_name: o.name || comp.name,
        renderer: comp.renderer, kind: comp.kind, version: comp.current,
        params: o.params, texts: o.texts || {}, state: comp.kind === 'display' ? 'shown' : 'interactive', values: null,
        code: o.code ?? comp.code, values_schema: comp.values_schema, style: o.style && Object.keys(o.style).length ? o.style : null,
        builtin_id: comp.builtin_id, builtin_action: comp.builtin_action || null
      }, { readonly: !!o.readonly, onAction: o.pv === 'failed' ? async () => { throw new Error('提交失败，请稍后重试'); } : undefined });
    } catch (err) {
      el = document.createElement('div');
      el.className = 'xs muted';
      el.textContent = '参数和模板对不上，卡片渲染不出来';
    }
    bot.append(el);
    canvas.replaceChildren(user, bot);
    // 点击后、失败：在真实卡片上点一下第一个选项（失败时再点主按钮，提交会被拒绝）
    if (o.pv === 'selected' || o.pv === 'failed') {
      const pick = el.querySelector?.('.opt:not([disabled]), .optrow:not([disabled]), .plan:not([disabled])');
      const main = el.querySelector?.('.cft .btn.p');
      if (pick) pick.click();
      if (o.pv === 'failed' && main) setTimeout(() => { if (main.isConnected && !main.disabled) main.click(); }, 0);
      if (!pick && !(o.pv === 'failed' && main)) {
        const note = document.createElement('p');
        note.className = 'sx-pvnote';
        note.textContent = '这个组件只展示内容，没有这个状态。';
        bot.append(note);
      }
    }
    return true;
  }

  // ===== 样式面板：容器、文字、各交互状态逐项覆盖，没改的项跟随风格主题 =====
  const SX_FALLBACK = { opt_fg: 'text', sel_bd: 'primary', sel_fg: 'primary', btn_bg: 'primary', ring: 'primary', opt_bg: 'surface', accent: 'opt_bc' };
  const SX_BASE = { primary: '#3E63DD', surface: '#FFFFFF', subtle: '#FAFBFC', border: '#DFE3EA', opt_bc: '#C5CCD7', text: '#151922', text_2: '#3D4656', text_3: '#5D6679', btn_fg: '#FFFFFF', primary_weak: '#EEF2FD', success: '#1A7F4B', warning: '#B25E09', danger: '#C8372D', radius: 12, shadow: 1, pad: 16, font: 'pingfang', weight: 400, font_size: 14, border_w: 1, title_weight: 600 };
  const SX_STATES = [
    ['idle', '待点击', '选项和按钮还没被点的样子', [
      ['opt_bg', '选项底色'], ['opt_bc', '选项边框'], ['opt_fg', '选项文字'],
      ['btn_bg', '按钮底色'], ['btn_fg', '按钮文字'], ['subtle', '输入框底色']]],
    ['hover', '悬停与聚焦', '鼠标移上去、输入框获得焦点时', [
      ['accent', '悬停边框'], ['ring', '聚焦描边']]],
    ['selected', '点击后', '选项被选中、卡片提交之后', [
      ['sel_bd', '选中边框'], ['primary_weak', '选中底色'], ['sel_fg', '选中文字'], ['success', '已提交标记']]],
    ['failed', '失败', '校验不通过、提交失败时', [
      ['danger', '错误文字和描边'], ['warning', '警告提示']]]
  ];
  const SX_CSS = `
    .sx { display: flex; flex-direction: column; gap: 22px; margin-top: 6px; }
    .sx-sec > h4 { margin: 0 0 10px; font-size: 13px; font-weight: 600; color: var(--t1); display: flex; align-items: center; gap: 8px; }
    .sx-sec > h4 small { font-weight: 400; font-size: 12px; color: var(--t3); }
    .sx-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px 16px; }
    .sx-row { display: flex; align-items: center; gap: 10px; min-height: 36px; padding: 4px 8px 4px 4px; border: 1px solid var(--line); border-radius: 8px; background: var(--panel, #fff); }
    .sx-row.wide { grid-column: 1 / -1; }
    .sx-row input[type="color"] { width: 28px; height: 28px; padding: 0; border: 1px solid var(--line2); border-radius: 6px; background: none; cursor: pointer; flex: none; }
    .sx-row input[type="color"]::-webkit-color-swatch-wrapper { padding: 2px; }
    .sx-row input[type="color"]::-webkit-color-swatch { border: 0; border-radius: 3px; }
    .sx-row .nm { font-size: 13px; color: var(--t1); white-space: nowrap; }
    .sx-row .nm:first-child { padding-left: 6px; }
    .sx-row .hex { margin-left: auto; font: 12px ui-monospace, Menlo, monospace; color: var(--t3); }
    .sx-row .ctl { margin-left: auto; display: flex; align-items: center; gap: 8px; min-width: 0; }
    .sx-row input[type="range"] { width: 120px; accent-color: var(--blue); cursor: pointer; }
    .sx .sx-row .sel-trig { height: 28px; padding: 0 6px 0 8px; border: 1px solid var(--line2); border-radius: 6px; background: var(--panel, #fff); color: var(--t1); font-size: 12.5px; }
    .sx .sx-row select { appearance: none; -webkit-appearance: none; height: 28px; border: 1px solid var(--line2); border-radius: 6px; background: var(--panel, #fff) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23667085' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") no-repeat right 6px center/13px; font: inherit; font-size: 12.5px; color: var(--t1); padding: 0 24px 0 8px; cursor: pointer; }
    .sx-val { font: 12px ui-monospace, Menlo, monospace; color: var(--t2); min-width: 34px; text-align: right; }
    .sx-follow { font-size: 11.5px; color: var(--t3); white-space: nowrap; }
    .sx-x { flex: none; width: 22px; height: 22px; border: 0; border-radius: 5px; background: transparent; color: var(--t3); cursor: pointer; font-size: 14px; line-height: 1; }
    .sx-x:hover { background: var(--soft, #f2f4f7); color: var(--t1); }
    .sx-pills { display: inline-flex; background: #E7EAF0; padding: 2px; border-radius: 8px; gap: 2px; }
    .sx-pills button { border: 0; background: transparent; height: 24px; padding: 0 9px; border-radius: 6px; font-size: 12px; color: var(--t2); cursor: pointer; white-space: nowrap; }
    .sx-pills button.on { background: #fff; color: var(--t1); font-weight: 600; box-shadow: 0 1px 2px rgba(16,24,40,.08); }
    .sx-tabs { display: flex; gap: 4px; border-bottom: 1px solid var(--line); margin-bottom: 12px; }
    .sx-tabs button { border: 0; background: none; padding: 7px 10px; font-size: 13px; color: var(--t2); cursor: pointer; border-bottom: 2px solid transparent; margin-bottom: -1px; display: inline-flex; align-items: center; gap: 6px; }
    .sx-tabs button.on { color: var(--blue); border-bottom-color: var(--blue); font-weight: 600; }
    .sx-tabs i { font-style: normal; font-size: 11px; min-width: 16px; height: 16px; padding: 0 4px; border-radius: 8px; background: var(--blue-w, #EEF2FD); color: var(--blue); display: inline-grid; place-items: center; font-weight: 600; }
    .sx-hint { margin: 0 0 10px; font-size: 12px; color: var(--t3); }
    .sx-foot { display: flex; align-items: center; gap: 12px; padding-top: 12px; border-top: 1px solid var(--line); font-size: 12px; color: var(--t3); }
    .sx-pvnote { margin: 8px 2px 0; font-size: 12px; color: var(--t3); }
    @media (max-width: 1180px) { .sx-grid { grid-template-columns: 1fr; } }
  `;
  // host：放面板的容器；style：组件现在的覆盖项；theme：产品默认主题的取值，用来显示没改的项
  function styleEditor(host, { style = {}, theme = {}, onChange = () => {}, onState = () => {} } = {}) {
    if (!document.getElementById('sx-css')) { const st = document.createElement('style'); st.id = 'sx-css'; st.textContent = SX_CSS; document.head.append(st); }
    const sty = clone(style) || {};
    const base = { ...SX_BASE, ...theme };
    const hexOk = v => /^#[0-9a-f]{6}$/i.test(String(v || ''));
    const eff = k => (k in sty ? sty[k] : base[k] ?? (SX_FALLBACK[k] ? eff(SX_FALLBACK[k]) : undefined));
    const h = (tag, attrs = {}, kids = []) => {
      const [name, ...cls] = tag.split('.');
      const n = document.createElement(name || 'div');
      if (cls.length) n.className = cls.join(' ');
      for (const [k, v] of Object.entries(attrs)) { if (k.startsWith('on')) n[k] = v; else if (v === true) n.setAttribute(k, ''); else if (v !== false && v != null) n.setAttribute(k, v); }
      for (const c of [].concat(kids)) if (c != null && c !== false) n.append(c);
      return n;
    };
    let cur = 'idle';
    const fonts = cardsMod?.FONT_LIST || [['pingfang', '苹方', '', [[400, '常规'], [500, '中等'], [600, '半粗']]]];
    const shadows = (cardsMod?.SHADOW_STOPS || [['无'], ['轻'], ['中'], ['重']]).map(([l], i) => [i, l]);
    const pads = cardsMod?.PAD_STOPS || [[13, '紧凑'], [16, '标准'], [20, '宽松']];
    const tail = k => (k in sty
      ? h('button.sx-x', { type: 'button', title: '恢复跟随风格主题', 'aria-label': '恢复跟随风格主题', onclick: () => { delete sty[k]; draw(); onChange(); } }, '×')
      : h('span.sx-follow', {}, '跟随主题'));
    const color = ([k, label]) => {
      const v = eff(k);
      const hex = h('span.hex', {}, hexOk(v) ? String(v).toUpperCase() : '自动');
      const inp = h('input', { type: 'color', value: hexOk(v) ? v : '#000000', 'aria-label': label });
      inp.oninput = () => { sty[k] = inp.value.toUpperCase(); hex.textContent = sty[k]; onChange(); };
      inp.onchange = () => draw();
      return h('div.sx-row', {}, [inp, h('span.nm', {}, label), hex, tail(k)]);
    };
    const pills = (k, label, opts) => h('div.sx-row', {}, [h('span.nm', {}, label), h('span.ctl', {}, [
      h('span.sx-pills', { role: 'group', 'aria-label': label }, opts.map(([val, text]) => h('button' + (Number(eff(k)) === val ? '.on' : ''), { type: 'button', onclick: () => { sty[k] = val; draw(); onChange(); } }, text))), tail(k)])]);
    const range = (k, label, min, max) => {
      const val = h('span.sx-val', {}, `${eff(k)}px`);
      const inp = h('input', { type: 'range', min, max, step: 1, value: eff(k), 'aria-label': label });
      inp.oninput = () => { sty[k] = Number(inp.value); val.textContent = `${sty[k]}px`; onChange(); };
      inp.onchange = () => draw();
      return h('div.sx-row', {}, [h('span.nm', {}, label), h('span.ctl', {}, [inp, val, tail(k)])]);
    };
    const select = (k, label, opts, num) => {
      const sel = h('select', { 'aria-label': label }, opts.map(([val, text]) => h('option', { value: val, selected: String(eff(k)) === String(val) }, text)));
      sel.onchange = () => {
        sty[k] = num ? Number(sel.value) : sel.value;
        if (k === 'font') { const ws = (fonts.find(f => f[0] === sty.font)?.[3] || []).map(w => w[0]); if ('weight' in sty && !ws.includes(sty.weight)) delete sty.weight; }
        draw(); onChange();
      };
      return h('div.sx-row', {}, [h('span.nm', {}, label), h('span.ctl', {}, [sel, tail(k)])]);
    };
    const sec = (title, sub, body) => h('section.sx-sec', {}, [h('h4', {}, [title, sub ? h('small', {}, sub) : null]), body]);
    function draw() {
      const font = fonts.find(f => f[0] === eff('font')) || fonts[0];
      const st = SX_STATES.find(x => x[0] === cur);
      const n = Object.keys(sty).length;
      host.replaceChildren(h('div.sx', {}, [
        sec('容器', '卡片的外框', h('div.sx-grid', {}, [
          color(['primary', '主色']), color(['surface', '卡片底色']), color(['border', '边框颜色']),
          pills('border_w', '边框粗细', [[0, '无'], [1, '1px'], [2, '2px']]),
          range('radius', '圆角', 0, 28), pills('shadow', '阴影', shadows),
          pills('pad', '内边距', pads.filter(([v]) => [13, 16, 20].includes(v)))])),
        sec('文字', '字体、字号、颜色和字重', h('div.sx-grid', {}, [
          select('font', '字体', fonts.map(f => [f[0], f[1]])), range('font_size', '字号', 12, 18),
          color(['text', '标题文字']), pills('title_weight', '标题字重', [[500, '中等'], [600, '半粗'], [700, '加粗']]),
          color(['text_2', '正文文字']), select('weight', '正文字重', font[3].map(([w, l]) => [w, `${l} ${w}`]), true),
          color(['text_3', '辅助文字'])])),
        sec('交互状态', '每个状态单独设置', h('div', {}, [
          h('div.sx-tabs', { role: 'tablist' }, SX_STATES.map(([k, label, , items]) => {
            const c = items.filter(([t]) => t in sty).length;
            return h('button' + (k === cur ? '.on' : ''), { type: 'button', role: 'tab', 'aria-selected': String(k === cur), onclick: () => { cur = k; draw(); onState(k); } }, [label, c ? h('i', {}, String(c)) : null]);
          })),
          h('p.sx-hint', {}, st[2] + '。右侧预览会切到这个状态。'),
          h('div.sx-grid', {}, st[3].map(color))])),
        h('div.sx-foot', {}, [
          h('span', {}, n ? `已改 ${n} 项，其余跟随风格主题` : '还没有改动，全部跟随风格主题'),
          n ? h('button.btn.g.s', { type: 'button', style: 'margin-left:auto', onclick: () => { for (const k of Object.keys(sty)) delete sty[k]; draw(); onChange(); } }, '全部恢复跟随主题') : null])
      ]));
    }
    draw();
    return { sty, count: () => Object.keys(sty).length, setState: k => { if (SX_STATES.some(x => x[0] === k) && k !== cur) { cur = k; draw(); } }, redraw: draw };
  }
  // 编辑页接入：换掉原来只有主色和圆角的控件，预览栏补上「点击后」「失败」
  async function mountStyle({ comp, getMode, onChange, setPreviewState }) {
    let theme = {};
    try { const r = await api('/api/v2/themes'); theme = (r.themes.find(t => t.is_default) || r.themes[0])?.tokens || {}; } catch {}
    const box = document.getElementById('st-controls');
    [...box.children].forEach(hide);
    const host = document.createElement('div');
    box.append(host);
    const seg = document.querySelector('.pv-toolbar [data-state="default"]')?.parentElement;
    const pvBtn = k => seg?.querySelector(`[data-state="${k}"]`);
    if (seg && !pvBtn('selected')) {
      pvBtn('default').textContent = '待点击';
      const mk = (k, label) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.state = k; b.textContent = label; b.onclick = () => go(k, true); return b; };
      pvBtn('default').after(mk('selected', '点击后'), mk('failed', '失败'));
    }
    const ed = styleEditor(host, { style: comp.style || {}, theme, onChange, onState: k => go(k === 'selected' || k === 'failed' ? k : 'default', false) });
    function go(k, fromPreview) {
      seg?.querySelectorAll('[data-state]').forEach(b => b.classList.toggle('on', b.dataset.state === k));
      if (fromPreview) ed.setState(k === 'selected' || k === 'failed' ? k : 'idle');
      setPreviewState(k);
    }
    return ed;
  }

  // ===== 页面外壳：页头、提示、底部按钮、离开提示 =====
  const css = `
    html.sia-edit-loading .wb-grid { visibility: hidden; }
    .sia-edit-note { display: flex; align-items: center; gap: 10px; margin: 0 0 14px; padding: 10px 14px; border-radius: var(--r-md, 8px); background: var(--amber-w, #fbf2e1); color: var(--amber, #7a5108); font-size: 13px; }
    .sia-edit-note a { margin-left: auto; color: inherit; font-weight: 500; }
    .sia-edit-empty { grid-column: 1 / -1; align-self: start; display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 72px 24px; border-radius: 12px; background: var(--panel, #fff); border: 1px solid var(--line, #e5e7eb); text-align: center; }
    .sia-edit-empty .btn { margin-top: 6px; }
    .source-btn:disabled { opacity: .55; cursor: not-allowed; }
    .seg button:disabled { cursor: not-allowed; }
    .sia-edit-empty b { font-size: 16px; color: var(--t1); }
    .sia-edit-empty p { margin: 0; font-size: 13px; color: var(--t3); }
    .sia-edit-crumbs a { color: inherit; text-decoration: none; }
    .sia-edit-crumbs a:hover { color: var(--blue-a); }
    .sia-edit-toast { position: fixed; left: 50%; bottom: 28px; transform: translateX(-50%); z-index: 50; max-width: min(560px, calc(100vw - 32px)); padding: 9px 16px; border-radius: 8px; background: #16202e; color: #fff; font-size: 13px; box-shadow: 0 8px 24px rgba(15, 23, 42, .18); }
    .sia-edit-toast.err { background: #b42318; }
    [data-sia-hide] { display: none !important; }
    .form-sec[data-sia-hide]:first-child + .form-sec { padding-top: 0; border-top: 0; }
  `;
  function begin() {
    const st = document.createElement('style');
    st.textContent = css;
    document.head.append(st);
    if (editId) document.documentElement.classList.add('sia-edit-loading');
  }
  const ready = () => document.documentElement.classList.remove('sia-edit-loading');
  const hide = el => { if (el) el.setAttribute('data-sia-hide', ''); };
  const escHtml = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const STATUS = { draft: ['草稿', 'rev'], active: ['已启用', 'ok'], offline: ['已停用', 'off'] };
  function header({ title, comp, editOf, onlineHere = true }) {
    document.title = comp ? `${title} · ${comp.name}` : title;
    const head = document.querySelector('.wizard-head');
    if (!head) return;
    head.querySelector('h1').textContent = title;
    hide(head.querySelector('.acts'));
    const back = head.querySelector('.pback-btn');
    const crumbs = head.querySelector('.pback span');
    const st = head.querySelector('.head-t .st');
    const desc = head.querySelector('.head-d');
    if (!comp) {
      if (back) { back.href = libraryUrl(); back.setAttribute('aria-label', '返回组件库'); }
      if (crumbs) crumbs.innerHTML = `<span class="sia-edit-crumbs"><a href="${libraryUrl()}">组件库</a> / ${escHtml(title)}</span>`;
      hide(st); hide(desc);
      return;
    }
    if (back) { back.href = detailUrl(comp.id); back.setAttribute('aria-label', '返回组件详情'); }
    st?.removeAttribute('data-sia-hide');
    desc?.removeAttribute('data-sia-hide');
    if (crumbs) {
      const trail = [`<a href="${libraryUrl()}">组件库</a>`];
      if (editOf && !copyId) trail.push(`<a href="${detailUrl(editOf.id)}">${escHtml(editOf.name)}</a>`);
      else if (comp.status === 'draft') trail.push(`<a href="${new URL('#/library/drafts', CONSOLE).href}">草稿箱</a>`);
      trail.push(`<a href="${detailUrl(comp.id)}">${escHtml(comp.name)}</a>`, copyId ? '复制并编辑' : '编辑');
      crumbs.innerHTML = `<span class="sia-edit-crumbs">${trail.join(' / ')}</span>`;
    }
    if (st) {
      const [text, cls] = copyId ? ['未保存', 'rev'] : comp.edit_of ? ['草稿', 'rev'] : comp.status === 'active' && !onlineHere ? ['已停用', 'off'] : STATUS[comp.status] || [comp.status, 'off'];
      st.className = `st ${cls}`;
      st.textContent = text;
    }
    if (desc) desc.textContent = `${comp.edit_of || comp.id} · 当前 v${comp.current}`;
  }
  function notice(text, link) {
    const grid = document.querySelector('.wb-grid');
    if (!grid) return;
    const box = document.createElement('div');
    box.className = 'sia-edit-note';
    box.setAttribute('role', 'status');
    box.textContent = text;
    if (link?.onClick) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn s';
      b.style.marginLeft = 'auto';
      b.textContent = link.text;
      b.onclick = () => link.onClick(b);
      box.append(b);
    } else if (link) {
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.text;
      box.append(a);
    }
    grid.before(box);
  }
  // 只停用当前产品中的组件。
  function blockedLink(ctx) {
    if (ctx.blockedKind !== 'online') return { href: detailUrl(ctx.comp.id), text: '查看组件' };
    return {
      text: '停用并编辑',
      onClick: async btn => {
        if (!window.confirm(`在当前产品停用「${ctx.comp.name}」并编辑？\n其他产品的启用状态不变。`)) return;
        btn.disabled = true;
        try { await api(`/api/v2/components/${enc(ctx.comp.id)}/offline`, { body: { offline: true } }); location.reload(); }
        catch (err) { btn.disabled = false; toast(err.message || '没能停用，请重试', { error: true }); }
      }
    };
  }
  // ===== 预览测试（2026-12-10 用户定，弹窗版）=====
  // 点「测试」拉起弹窗：上面选测试模型（配过就默认上次的，样式同对话里的路由选择）→「生成测试文案」出 3 个问题 →
  // 点一个问题，弹窗里的预览按对话体验的节奏播一遍：用户气泡进来、思考、回答逐字出现、卡片出现，卡片可以直接操作。
  // 原型没有后端，问题和判断都是模拟。
  const TEST_MODEL_KEY = 'sia-test-model';
  const TEST_CSS = `
    .stage-top.has-test { display: flex; align-items: center; justify-content: space-between; }
    .stage-top .tst-btn { display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 12px; background: var(--panel, #fff); color: var(--t1); border: 1px solid var(--line2, #D6DBE3); border-radius: 8px; font-weight: 500; }
    .stage-top .tst-btn:hover { border-color: var(--blue, #3E63DD); color: var(--blue-a, #2E4CB0); background: var(--blue-w, #EEF2FD); }
    .stage-top .tst-btn svg { color: var(--blue, #3E63DD); }
    .pv-toolbar { justify-content:flex-start !important; gap:18px !important; }
    .pv-toolbar .pv-grp { display:inline-flex; align-items:center; gap:8px; }
    .pv-toolbar .pv-lbl { font-size:12px; color:var(--t3); }
    .pv-toolbar .tst-btn { margin-left:auto; display:inline-flex; align-items:center; gap:6px; }
    .tst-mask { position:fixed; inset:0; z-index:90; background:rgba(21,25,34,.36); display:grid; place-items:center; animation:tst-fade .18s ease; }
    .tst-dlg { width:min(760px,94vw); height:min(680px,90vh); display:flex; flex-direction:column; background:var(--panel,#fff); border-radius:16px; box-shadow:0 20px 48px rgba(15,23,42,.22); overflow:hidden; animation:tst-pop .2s ease; }
    .tst-hd { display:flex; align-items:center; gap:10px; padding:16px 20px 12px; }
    .tst-hd b { font-size:15px; } .tst-hd span { font-size:12.5px; color:var(--t3); }
    .tst-hd .x { margin-left:auto; width:30px; height:30px; border:0; border-radius:8px; background:none; font-size:18px; color:var(--t3); cursor:pointer; }
    .tst-hd .x:hover { background:var(--hover,#F0F2F5); color:var(--t1); }
    .tst-ctl { display:flex; align-items:center; gap:8px; padding:0 20px 10px; }
    .tst-pick { position:relative; display:inline-flex; align-items:center; gap:6px; height:32px; padding:0 10px 0 8px; border-radius:8px; border:1px solid var(--line); background:var(--panel); color:var(--t1); font:inherit; font-size:13px; cursor:pointer; }
    .tst-pick:hover, .tst-pick.open { background:var(--hover,#F0F2F5); }
    .tst-pick svg { width:15px; height:15px; color:var(--t3); flex:none; }
    .tst-pick .chev { width:12px; height:12px; }
    .tst-menu { position:absolute; left:0; top:calc(100% + 4px); z-index:5; min-width:240px; max-height:300px; overflow:auto; padding:4px; background:var(--panel); border:1px solid var(--line2); border-radius:10px; box-shadow:0 10px 28px rgba(15,23,42,.14); text-align:left; }
    .tst-menu button { display:flex; align-items:center; gap:8px; width:100%; padding:7px 10px; border:0; border-radius:6px; background:none; font:inherit; font-size:13px; color:var(--t1); cursor:pointer; }
    .tst-menu button:hover, .tst-menu button:focus-visible { background:var(--hover,#F0F2F5); outline:0; }
    .tst-menu button small { margin-left:auto; color:var(--t3); font-size:11.5px; }
    .tst-menu button.on { color:var(--blue-a); font-weight:600; }
    .tst-ctl .tst-gen { margin-left:auto; }
    .tst-chips { display:flex; gap:6px; padding:0 20px 12px; min-height:44px; box-sizing:border-box; align-items:center; flex-wrap:nowrap; overflow:hidden; }
    .tst-chip { flex:0 1 auto; min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; border:1px solid var(--line2); background:var(--panel); border-radius:999px; padding:5px 12px; font:inherit; font-size:12.5px; color:var(--t1); cursor:pointer; }
    .tst-chip:hover { border-color:var(--blue-b); }
    .tst-chip.on { border-color:var(--blue); background:var(--blue-w); color:var(--blue-a); }
    .tst-skel { width:150px; height:28px; border-radius:999px; background:var(--sunken,#F2F4F7); animation:tst-pulse 1s ease infinite alternate; }
    .tst-tip { font-size:12.5px; color:var(--t3); }
    .tst-chat { flex:1; min-height:0; overflow:auto; margin:0 20px 20px; padding:18px; border-radius:12px; background:var(--soft,#FAFBFC); border:1px solid var(--line); display:flex; flex-direction:column; gap:12px; }
    .tst-empty { margin:auto; display:flex; flex-direction:column; align-items:center; gap:6px; font-size:13px; color:var(--t3); text-align:center; }
    .tst-empty svg { color:var(--blue, #3E63DD); margin-bottom:4px; }
    .tst-empty b { color:var(--t1); font-size:14px; font-weight:600; }
    .tst-u { align-self:flex-end; max-width:78%; padding:9px 13px; border-radius:14px 14px 4px 14px; background:var(--blue); color:#fff; font-size:13.5px; line-height:1.55; animation:tst-in .28s ease both; }
    .tst-a { align-self:stretch; display:flex; flex-direction:column; gap:8px; animation:tst-in .28s ease both; }
    .tst-think { display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--t3); }
    .tst-think i { width:5px; height:5px; border-radius:50%; background:currentColor; animation:tst-dot 1s infinite; }
    .tst-think i:nth-child(2) { animation-delay:.15s; } .tst-think i:nth-child(3) { animation-delay:.3s; }
    .tst-txt { font-size:13.5px; line-height:1.65; color:var(--t1); }
    .tst-card { max-width:520px; animation:tst-in .35s ease both; }
    .tst-card .on, .tst-card .sel { border-color: var(--blue, #3E63DD) !important; background: var(--blue-w, #EEF2FD) !important; color: var(--blue-a, #2E4CB0); }
    .tst-card.tst-done { opacity: .72; pointer-events: none; }
    .tst-meta { font-size:11.5px; color:var(--t3); }
    .tst-meta b { color:var(--green,#16a34a); font-weight:600; }
    @keyframes tst-in { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:none; } }
    @keyframes tst-pop { from { opacity:0; transform:scale(.98); } to { opacity:1; transform:none; } }
    @keyframes tst-fade { from { opacity:0; } to { opacity:1; } }
    @keyframes tst-dot { 0%, 80%, 100% { opacity:.25; } 40% { opacity:1; } }
    @keyframes tst-pulse { from { opacity:.55; } to { opacity:1; } }
    /* 2026-12-11 用户定：对话调试布局 */
    .tst-dlg { width:min(800px,94vw); height:min(720px,90vh); }
    .tst-hd { padding:16px 20px 14px; border-bottom:1px solid var(--line); }
    .tst-ctl { padding:10px 20px; border-bottom:1px solid var(--line); gap:10px; }
    .tst-lbl { font-size:12.5px; color:var(--t3); flex:none; }
    .tst-note { margin-left:auto; font-size:12.5px; color:var(--t3); }
    .tst-link { display:inline-flex; align-items:center; gap:4px; text-decoration:none; }
    .tst-link svg { color:var(--t3); }
    .tst-chat { margin:0; padding:20px 24px; border:0; border-radius:0; background:var(--soft,#FAFBFC); gap:16px; }
    .tst-empty b { font-size:14px; }
    .tst-a { flex-direction:row; align-items:flex-start; gap:10px; }
    .tst-av { flex:none; width:28px; height:28px; border-radius:50%; display:grid; place-items:center; background:var(--blue-w,#EEF2FD); color:var(--blue,#3E63DD); }
    .tst-ab { flex:1; min-width:0; display:flex; flex-direction:column; gap:8px; padding-top:3px; }
    .tst-meta { display:flex; align-items:center; gap:8px; flex-wrap:wrap; font-size:12px; }
    .tst-call { display:inline-flex; align-items:center; gap:4px; height:22px; padding:0 8px; border-radius:6px; background:var(--panel,#fff); border:1px solid var(--line2); color:var(--t2,#475164); }
    .tst-call svg { color:var(--green,#16a34a); }
    .tst-card { max-width:540px; background:var(--panel,#fff); border:1px solid var(--line2); border-radius:12px; padding:4px; box-shadow:0 1px 2px rgba(15,23,42,.04); }
    .tst-card { padding:12px 14px; }
    .tst-card .comp-surface { border-style:solid !important; }
    .tst-foot { padding:12px 20px 16px; border-top:1px solid var(--line); display:flex; flex-direction:column; gap:10px; background:var(--panel,#fff); }
    .tst-sug { display:flex; align-items:center; gap:8px; min-width:0; }
    .tst-chips { padding:0; min-height:30px; flex:1; min-width:0; }
    .tst-chip { padding:4px 10px; font-size:12.5px; }
    .tst-skel { height:26px; width:130px; }
    .tst-more { flex:none; border:0; background:none; font:inherit; font-size:12.5px; color:var(--blue-a,#2E4CB0); cursor:pointer; padding:4px 6px; border-radius:6px; }
    .tst-more:hover { background:var(--blue-w,#EEF2FD); } .tst-more:disabled { color:var(--t3); cursor:default; background:none; }
    .tst-box { display:flex; align-items:flex-end; gap:8px; padding:8px 8px 8px 14px; border:1px solid var(--line2); border-radius:12px; background:var(--panel,#fff); }
    .tst-box:focus-within { border-color:var(--blue,#3E63DD); box-shadow:0 0 0 3px color-mix(in srgb, var(--blue,#3E63DD) 14%, transparent); }
    .tst-in { flex:1; min-width:0; border:0; outline:0; resize:none; font:inherit; font-size:13.5px; line-height:1.6; padding:5px 0; max-height:120px; background:none; color:var(--t1); }
    .tst-send { flex:none; width:32px; height:32px; border:0; border-radius:8px; background:var(--blue,#3E63DD); color:#fff; display:grid; place-items:center; cursor:pointer; }
    .tst-send:disabled { background:var(--sunken,#E4E8EF); color:var(--t3); cursor:not-allowed; }
    @media (prefers-reduced-motion: reduce) { .tst-u, .tst-a, .tst-card, .tst-dlg, .tst-mask { animation:none; } }
  `;
  const ICON_MODEL = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="3" y="3" width="10" height="10" rx="2"/><path d="M6 1.5v1.5M10 1.5v1.5M6 13v1.5M10 13v1.5M1.5 6H3M1.5 10H3M13 6h1.5M13 10h1.5"/></svg>';
  const ICON_CHEV = '<svg class="chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5"/></svg>';
  function mountTester({ canvas, toolbar, getPrompt, getName, getParams, renderCard }) {
    if (!document.getElementById('tst-css')) { const st = document.createElement('style'); st.id = 'tst-css'; st.textContent = TEST_CSS; document.head.append(st); }
    const h = (tag, attrs = {}, kids = []) => {
      const [name, ...cls] = tag.split('.'); const n = document.createElement(name || 'div');
      if (cls.length) n.className = cls.join(' ');
      for (const [k, v] of Object.entries(attrs)) { if (k.startsWith('on')) n[k] = v; else if (k === 'html') n.innerHTML = v; else if (v === true) n.setAttribute(k, ''); else if (v !== false && v != null) n.setAttribute(k, v); }
      for (const c of [].concat(kids)) if (c != null && c !== false) n.append(c);
      return n;
    };
    // 预览工具栏：状态、主题各带一个小标签，「测试」靠右，三组拉开
    const LBL = { '组件状态': '状态', '明暗模式': '主题', '预览设备': '设备' };
    toolbar.querySelectorAll(':scope > .seg').forEach(sg => { const g = h('span.pv-grp', {}, [h('span.pv-lbl', {}, LBL[sg.getAttribute('aria-label')] || '')]); sg.before(g); g.append(sg); });
    // 2026-12-10 用户定：「测试」放到预览卡片的标题栏右上角，带对话图标，用白底描边按钮，和蓝色的用户气泡区分开
    const btn = h('button.btn.s.tst-btn', { type: 'button', title: '用测试模型按组件描述生成问题，看组件在对话里怎么出现', html: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 18.5V7.5A2.5 2.5 0 0 1 7.5 5h9A2.5 2.5 0 0 1 19 7.5v6a2.5 2.5 0 0 1-2.5 2.5H9z"/><path d="M9 10h6M9 13h4"/></svg><span>测试</span>' });
    const top = toolbar.closest('.wb-stage')?.querySelector('.stage-top');
    if (top) { top.classList.add('has-test'); top.append(btn); } else toolbar.append(btn);
    const st = { model: null, models: null, queries: null, round: 0, seq: 0 };
    try { st.model = JSON.parse(localStorage.getItem(TEST_MODEL_KEY) || 'null'); } catch {}
    const BANK = [
      [/选|候选|方案|挑/, ['这几个方案你帮我挑一个', '哪个更适合我，我直接选', '给我几个选项对比一下', '预算有限，推荐哪一档', '我该选基础版还是专业版']],
      [/表单|填写|录入|登记|输入|收集/, ['我要登记一下信息', '帮我把这个申请填了', '我想报名，要填什么', '帮我查一下订单，单号我来填', '我要改收货信息']],
      [/确认|提交|退款|取消|删除/, ['帮我把这单取消了', '确认没问题就提交吧', '我要申请退款', '把刚下的订单撤回', '这笔可以确认付款了']],
      [/图表|统计|数据|趋势|表格|列表|记录/, ['把上个月的数据列出来看看', '按月对比一下变化', '哪一项最多', '最近三个月的趋势怎么样', '给我一张汇总表']],
      [/日期|时间|预约|日程/, ['帮我约下周二下午', '这周哪天有空位', '改到周五上午可以吗']],
      [/上传|文件|图片/, ['我要上传一份合同', '帮我传几张照片', '发票怎么提交']],
    ];
    function genQueries() {
      const text = getPrompt() || '';
      const ask = text.split(/用户可能这样问[:：]?/)[1] || '';
      const asked = [...ask.matchAll(/^\s*-\s+(.{2,40})$/gm)].map(m => m[1].trim());
      const what = (text.match(/##\s*组件是什么\s*\n([^\n]+)/) || [])[1] || text;
      const bank = (BANK.find(([re]) => re.test(what)) || [null, ['这个怎么处理', '接下来我该怎么做', '帮我整理一下', '还有别的办法吗', '给我一个建议']])[1];
      const pool = [...new Set([...asked, ...bank])], off = (st.round++ * 3) % pool.length;
      return [...pool.slice(off), ...pool.slice(0, off)].slice(0, 3);
    }
    const saveModel = m => { st.model = m; localStorage.setItem(TEST_MODEL_KEY, JSON.stringify(m)); };
    async function loadModels() {
      if (st.models) return;
      let list = [];
      try { list = (await api('/v1/models')).models || []; } catch {}
      st.models = list.filter(m => m.status !== 'disabled' && m.available !== false).map(m => ({ id: m.model_id, name: m.display_name || m.model_id }));
      if (st.models.length && !st.models.some(m => m.id === st.model?.id)) saveModel(st.models[0]);
    }
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const defaultCard = async () => {
      const src = canvas.querySelector('.chat-bot > :last-child, .chat-bot');
      return src ? src.cloneNode(true) : h('div.tst-tip', {}, '这个组件暂时画不出预览');
    };
    btn.onclick = async () => {
      await loadModels();
      const close = () => { st.seq++; mask.remove(); document.removeEventListener('keydown', onKey); btn.focus(); };
      const onKey = e => { if (e.key === 'Escape') close(); };
      // 模型选择：和对话里路由选择一样的样式（图标 + 名称 + 下拉箭头）
      const pickLbl = h('span', {}, st.model?.name || (st.models.length ? '选择模型' : '还没有可用模型'));
      const pick = h('button.tst-pick', { type: 'button', 'aria-haspopup': 'listbox', 'aria-label': '测试模型', html: ICON_MODEL }, []);
      pick.append(pickLbl); pick.insertAdjacentHTML('beforeend', ICON_CHEV);
      let menu = null;
      const closeMenu = () => { menu?.remove(); menu = null; pick.classList.remove('open'); };
      pick.onclick = e => {
        e.stopPropagation(); if (menu) return closeMenu();
        menu = h('div.tst-menu', { role: 'listbox' }, st.models.map(m => h('button' + (m.id === st.model?.id ? '.on' : ''), { type: 'button', role: 'option', onclick: ev => { ev.stopPropagation(); saveModel(m); pickLbl.textContent = m.name; closeMenu(); gen.disabled = false; input.disabled = false; fit(); if (!chips.querySelector(".tst-chip")) gen.click(); } }, [m.name, h('small', {}, m.id)])));
        pick.classList.add('open'); pick.append(menu);
        (menu.querySelector('.on') || menu.querySelector('button'))?.focus();
      };
      // 2026-12-11 用户定：改成常见的对话调试布局——上面选回答模型（可去接入新模型），中间是对话，底部是推荐问法和输入框，可以自己输入问题
      const modelsHref = /-design\/?$/.test(location.pathname.replace(/index\.html$/, '')) ? '../#/models' : '#/models';
      const ICON_EXT = '<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h4v4M13 3 7.5 8.5M11.5 9.5V12a1 1 0 0 1-1 1h-6.5a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1H6.5"/></svg>';
      const ICON_SEND = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5"/></svg>';
      const ICON_BOT = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="10" height="8" rx="2.5"/><path d="M8 2.5V5M6 9h.01M10 9h.01"/></svg>';
      const ICON_OK = '<svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.4l3 3 6-6.6"/></svg>';
      const link = h('a.btn.s.tst-link', { href: modelsHref, target: '_blank', rel: 'noopener', html: `<span>接入模型</span>${ICON_EXT}` });
      const chips = h('div.tst-chips');
      const gen = h('button.tst-more', { type: 'button', disabled: !st.model }, '换一批');
      const chat = h('div.tst-chat', {}, h('div.tst-empty', {}, [h('b', {}, '输入一个问题，看模型会不会调用这个组件'), h('span', {}, '也可以直接点下方的推荐问法')]));
      const input = h('textarea.tst-in', { rows: 1, placeholder: '输入用户的问题，Enter 发送', 'aria-label': '测试问题', maxlength: 500 });
      const send = h('button.tst-send', { type: 'button', 'aria-label': '发送', disabled: true, html: ICON_SEND });
      const fit = () => { input.style.height = 'auto'; input.style.height = Math.min(input.scrollHeight, 120) + 'px'; send.disabled = !input.value.trim() || !st.model; };
      input.oninput = fit;
      const submit = () => { const q = input.value.trim(); if (!q || !st.model) return; input.value = ''; fit(); chips.querySelectorAll('.tst-chip').forEach(c => c.classList.remove('on')); run(q, null); };
      input.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(); } };
      send.onclick = submit;
      gen.onclick = async () => {
        gen.disabled = true; chips.replaceChildren(h('span.tst-skel'), h('span.tst-skel'), h('span.tst-skel'));
        await sleep(500);
        st.queries = genQueries(); gen.disabled = false;
        chips.replaceChildren(...st.queries.map(q => h('button.tst-chip', { type: 'button', title: q, onclick: e => run(q, e.currentTarget) }, q)));
      };
      const botRow = kids => h('div.tst-a', {}, [h('span.tst-av', { html: ICON_BOT }), h('div.tst-ab', {}, kids)]);
      async function run(q, chipEl) {
        const my = ++st.seq;
        chips.querySelectorAll('.tst-chip').forEach(c => c.classList.toggle('on', c === chipEl));
        chat.replaceChildren(h('div.tst-u', {}, q));
        await sleep(300); if (my !== st.seq) return;
        const think = h('div.tst-think', {}, ['正在思考', h('i'), h('i'), h('i')]);
        const body = h('div.tst-ab', {}, think);
        const a = h('div.tst-a', {}, [h('span.tst-av', { html: ICON_BOT }), body]); chat.append(a);
        const t0 = performance.now();
        await sleep(800); if (my !== st.seq) return;
        const sec = ((performance.now() - t0) / 1000).toFixed(1);
        think.replaceWith(h('div.tst-meta', {}, [h('span.tst-call', { html: `${ICON_OK}<span>调用了「${(getName() || '本组件').trim()}」</span>` }), h('span', {}, `${st.model?.name || ''} · 用时 ${sec} 秒`)]));
        let node = null;
        try { node = await (renderCard || defaultCard)(q); } catch {}
        if (my !== st.seq) return;
        const card = h('div.tst-card', {}, node || h('div.tst-tip', {}, '这个组件暂时画不出预览'));
        body.append(card);
        // 2026-12-10 用户定：测试里的卡片可以点。点选项 = 选中；点按钮 = 提交，并以用户身份把选择发回对话（模型据此重新判断意图）
        const OPT = '.opt, .optrow, .plan, .opt-item, [role=radio], [role=option], .ant-radio-wrapper, .ant-checkbox-wrapper, [data-pvopt], [data-pvplan]';
        card.querySelectorAll('[disabled]').forEach(x => { if (!x.closest('[data-keep-disabled]')) x.removeAttribute('disabled'); });
        card.addEventListener('click', e => {
          if (card.dataset.done) return;
          const opt = e.target.closest(OPT);
          if (opt && card.contains(opt)) {
            const group = opt.parentElement;
            const multi = !!group?.querySelector('[role=checkbox], .ant-checkbox-wrapper');
            if (!multi) group?.querySelectorAll(':scope > *').forEach(x => { x.classList.remove('on', 'sel'); x.setAttribute?.('aria-checked', 'false'); });
            opt.classList.toggle('on', multi ? undefined : true); opt.classList.add('sel'); opt.setAttribute('aria-checked', 'true');
            return;
          }
          const b = e.target.closest('button, a.btn, [role=button]');
          if (!b || !card.contains(b)) return;
          e.preventDefault();
          const picked = [...card.querySelectorAll('.on, .sel, [aria-checked=true]')].map(x => x.innerText.split('\n')[0].trim()).filter(Boolean);
          const label = b.innerText.trim() || '确认';
          card.dataset.done = 1; card.classList.add('tst-done');
          if (/跳过|取消|不需要|稍后/.test(label) && !picked.length) { chat.append(h('div.tst-u', {}, '先跳过')); chat.scrollTop = chat.scrollHeight; return; }
          chat.append(h('div.tst-u', {}, picked.length ? `${label}：${[...new Set(picked)].join('、')}` : label));
          setTimeout(() => { if (!chat.isConnected) return; chat.append(botRow(h('div.tst-txt', {}, '收到，已按你的选择继续处理。'))); chat.scrollTop = chat.scrollHeight; }, 450);
          chat.scrollTop = chat.scrollHeight;
        });
        chat.scrollTop = chat.scrollHeight;
      }
      const dlg = h('div.tst-dlg', { role: 'dialog', 'aria-modal': 'true', 'aria-label': '测试组件' }, [
        h('div.tst-hd', {}, [h('b', {}, '测试组件'), h('span', {}, getName() || ''), h('button.x', { type: 'button', 'aria-label': '关闭', onclick: () => close() }, '×')]),
        h('div.tst-ctl', {}, [h('span.tst-lbl', {}, '回答模型'), pick, h('span.tst-note', {}, '列表里没有想用的模型？'), link]),
        chat,
        h('div.tst-foot', {}, [h('div.tst-sug', {}, [h('span.tst-lbl', {}, '推荐问法'), chips, gen]), h('div.tst-box', {}, [input, send])])
      ]);
      const mask = h('div.tst-mask', { onclick: e => { if (e.target === mask) close(); else closeMenu(); } }, dlg);
      document.body.append(mask);
      document.addEventListener('keydown', onKey);
      if (st.model) { gen.click(); input.focus(); }
      else { pick.focus(); chat.querySelector('.tst-empty b').textContent = '还没有可用的回答模型'; chat.querySelector('.tst-empty span').textContent = '先选一个模型，或者点「接入模型」去模型管理里添加'; input.disabled = true; }
    };
    return { open: () => btn.click() };
  }
  // ===== 下拉框：产品样式（2026-12-10 用户定，不用系统下拉） =====
  // 页面里的 <select> 仍是数据来源，这里只换展示：一个按钮 + 浮层菜单，选中后回写 select 并触发 change。
  function mountSelects(root = document.body) {
    if (document.getElementById('ss-css')) return;
    const st = document.createElement('style'); st.id = 'ss-css';
    st.textContent = `
      select[data-ss] { position: absolute !important; opacity: 0 !important; pointer-events: none !important; width: 1px !important; height: 1px !important; min-width: 0 !important; padding: 0 !important; border: 0 !important; }
      .ss-btn { display: inline-flex; align-items: center; justify-content: space-between; gap: 6px; width: 100%; min-width: 0; text-align: left; cursor: pointer; white-space: nowrap; }
      .ss-btn > span { overflow: hidden; text-overflow: ellipsis; }
      .ss-btn::after { content: ''; flex: none; width: 6px; height: 6px; margin: -3px 2px 0 0; border-right: 1.5px solid var(--t3, #8A93A3); border-bottom: 1.5px solid var(--t3, #8A93A3); transform: rotate(45deg); }
      .ss-btn:disabled { cursor: not-allowed; opacity: .6; }
      .ss-btn[aria-expanded="true"] { border-color: var(--blue, #3E63DD); box-shadow: 0 0 0 3px color-mix(in srgb, var(--blue, #3E63DD) 16%, transparent); }
      .ss-pop { position: fixed; z-index: 200; min-width: 120px; max-height: 300px; overflow: auto; padding: 4px; background: var(--panel, #fff); border: 1px solid var(--line2, #D9DEE7); border-radius: 10px; box-shadow: 0 10px 28px rgba(15,23,42,.14); }
      .ss-g { padding: 6px 10px 2px; font-size: 11.5px; color: var(--t3, #8A93A3); }
      .ss-o { display: flex; align-items: center; gap: 8px; width: 100%; padding: 7px 10px; border: 0; border-radius: 6px; background: none; font: inherit; font-size: 13px; color: var(--t1, #151922); text-align: left; cursor: pointer; white-space: nowrap; }
      .ss-o:hover:not(:disabled), .ss-o.act { background: var(--hover, #F0F2F5); }
      .ss-o.on { color: var(--blue-a, #2E4CB0); font-weight: 600; }
      .ss-o.on::after { content: '✓'; margin-left: auto; padding-left: 12px; font-size: 12px; }
      .ss-o:disabled { color: var(--t3, #8A93A3); opacity: .55; cursor: not-allowed; }`;
    document.head.append(st);
    let pop = null, owner = null;
    const close = () => { pop?.remove(); pop = null; owner?.setAttribute('aria-expanded', 'false'); owner = null; };
    const label = sel => sel.selectedOptions[0]?.textContent.trim() || '';
    const sync = sel => { const b = sel._ssBtn; if (!b) return; if (sel.classList.contains('sel-native')) { b.remove(); sel._ssBtn = null; sel.removeAttribute('data-ss'); sel.dataset.native = ''; return; } /* 页面自己的下拉美化接手了，就不再叠一层 */ const t = label(sel); if (b.firstChild.textContent !== t) b.firstChild.textContent = t; if (b.disabled !== sel.disabled) b.disabled = sel.disabled; if (b.title !== (sel.title || '')) b.title = sel.title || ''; };
    function open(sel, btn) {
      close(); owner = btn; btn.setAttribute('aria-expanded', 'true');
      pop = document.createElement('div'); pop.className = 'ss-pop'; pop.setAttribute('role', 'listbox');
      const add = o => { const b = document.createElement('button'); b.type = 'button'; b.className = 'ss-o' + (o.value === sel.value ? ' on' : ''); b.setAttribute('role', 'option'); b.disabled = o.disabled; b.textContent = o.textContent.trim();
        b.onclick = () => { close(); if (sel.value !== o.value) { sel.value = o.value; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); } if (sel.isConnected) sync(sel); (sel._ssBtn?.isConnected ? sel._ssBtn : btn).focus?.(); }; pop.append(b); };
      for (const n of sel.children) { if (n.tagName === 'OPTGROUP') { const g = document.createElement('div'); g.className = 'ss-g'; g.textContent = n.label; pop.append(g); [...n.children].forEach(add); } else add(n); }
      document.body.append(pop);
      const r = btn.getBoundingClientRect(); pop.style.minWidth = r.width + 'px';
      const h = pop.offsetHeight, below = innerHeight - r.bottom > h + 8 || r.top < h + 8;
      pop.style.left = Math.min(r.left, innerWidth - pop.offsetWidth - 8) + 'px'; pop.style.top = (below ? r.bottom + 4 : r.top - h - 4) + 'px';
      // 键盘：打开后焦点落在当前项，上下键移动，Enter 选中，Esc / Tab 关闭并回到触发按钮
      const opts = () => [...pop.querySelectorAll('.ss-o:not(:disabled)')];
      (pop.querySelector('.ss-o.on:not(:disabled)') || opts()[0])?.focus({ preventScroll: true });
      pop.querySelector('.ss-o.on')?.scrollIntoView({ block: 'nearest' });
      pop.addEventListener('keydown', e => {
        const list = opts(), i = list.indexOf(document.activeElement);
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); list[Math.max(0, Math.min(list.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))]?.focus(); }
        else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); list[e.key === 'Home' ? 0 : list.length - 1]?.focus(); }
        else if (e.key === 'Escape' || e.key === 'Tab') { if (e.key === 'Escape') e.preventDefault(); close(); btn.focus(); }
      });
    }
    function enhance(sel) {
      if (sel.dataset.ss || sel.multiple || sel.hidden || sel.dataset.native != null || sel.classList.contains('sel-native')) return;
      sel.dataset.ss = '1';
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = sel.className + ' ss-btn'; btn.setAttribute('aria-haspopup', 'listbox'); btn.setAttribute('aria-expanded', 'false');
      if (sel.getAttribute('aria-label')) btn.setAttribute('aria-label', sel.getAttribute('aria-label'));
      if (sel.getAttribute('style')) btn.setAttribute('style', sel.getAttribute('style'));
      btn.append(document.createElement('span')); sel._ssBtn = btn; sel.tabIndex = -1;
      btn.onclick = e => { e.stopPropagation(); owner === btn ? close() : open(sel, btn); };
      btn.onkeydown = e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const os = [...sel.options].filter(o => !o.disabled), i = os.indexOf(sel.selectedOptions[0]), n = os[Math.max(0, Math.min(os.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))]; if (n && n.value !== sel.value) { sel.value = n.value; sel.dispatchEvent(new Event('change', { bubbles: true })); if (sel.isConnected) sync(sel); } } else if (e.key === 'Escape') close(); };
      sel.after(btn); sync(sel);
    }
    let t = 0;
    const scan = () => { t = 0; root.querySelectorAll('select:not([data-ss])').forEach(enhance); root.querySelectorAll('select[data-ss]').forEach(sync); };
    const later = () => { if (!t) t = requestAnimationFrame(scan); };
    new MutationObserver(later).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['disabled'] });
    document.addEventListener('change', later, true);
    document.addEventListener('mousedown', e => { if (pop && !pop.contains(e.target) && e.target !== owner && !owner?.contains(e.target)) close(); });
    addEventListener('scroll', e => { if (pop && !pop.contains(e.target)) close(); }, true);
    addEventListener('resize', close);
    scan();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => mountSelects()); else mountSelects();
  // 组件标识去重（2026-12-10）：和已有组件的正式 ID（cmp-<标识>）、草稿上记下的标识比，大小写不敏感
  let slugSet = null;
  async function slugTaken(v, selfId = null) {
    const k = String(v || '').trim().toLowerCase();
    if (!k) return null;
    if (!slugSet) {
      try { const list = (await api('/api/v2/components')).components || []; slugSet = list.filter(c => !['deleted', 'deprecated'].includes(c.status)); } catch { slugSet = []; }
    }
    return slugSet.find(c => c.id !== selfId && (String(c.id).toLowerCase() === 'cmp-' + k || String(c.id).toLowerCase() === k || String(c.slug || '').toLowerCase() === k)) || null;
  }
  async function nameTaken(v, selfId = null) {
    const k = String(v || '').trim().toLowerCase();
    if (!k) return null;
    await slugTaken('__warm__');
    return (slugSet || []).find(c => c.id !== selfId && String(c.name || '').trim().toLowerCase() === k) || null;
  }
  function missing() {
    const grid = document.querySelector('.wb-grid');
    if (grid) {
      grid.innerHTML = `<div class="sia-edit-empty">
        <b>找不到这个组件</b>
        <p>组件不存在或已删除</p>
        <a class="btn p" href="${libraryUrl()}">返回组件库</a>
      </div>`;
    }
    ready();
  }
  let toastTimer = null;
  function toast(text, { error = false } = {}) {
    let el = document.querySelector('.sia-edit-toast');
    if (!el) { el = document.createElement('div'); el.className = 'sia-edit-toast'; el.setAttribute('role', 'status'); document.body.append(el); }
    el.textContent = text;
    el.classList.toggle('err', error);
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 4200);
  }
  // 底部：取消、确认。确认在没有改动、检查没过、不能编辑时不可用
  // 2026-12-10 用户定：编辑页右上角放「保存草稿」「保存并启用」，左侧卡片底部只留上一步 / 下一步
  function footer(foot) {
    const cancel = document.createElement('button');
    cancel.type = 'button'; cancel.className = 'btn'; cancel.id = 'btn-edit-cancel'; cancel.textContent = '取消'; cancel.hidden = !copyId;
    const ok = document.createElement('button');
    ok.type = 'button'; ok.className = 'btn'; ok.id = 'btn-edit-confirm'; ok.textContent = '保存草稿'; ok.disabled = true;
    const pub = document.createElement('button');
    pub.type = 'button'; pub.className = 'btn p'; pub.id = 'btn-edit-publish'; pub.textContent = '保存并启用'; pub.disabled = true;
    pub.onclick = () => { pub.dataset.go = '1'; ok.click(); };
    new MutationObserver(() => { pub.disabled = ok.disabled; pub.title = ok.title; }).observe(ok, { attributes: true, attributeFilter: ['disabled', 'title'] });
    const head = document.getElementById('head-acts');
    if (head) {
      [...head.children].forEach(x => x.setAttribute('data-sia-hide', '')); // 新建时的「保存草稿」「创建并启用」在编辑页不用
      head.closest('[data-sia-hide]')?.removeAttribute('data-sia-hide');
      head.append(cancel, ok, pub);
    } else foot.append(cancel, ok, pub);
    return { cancel, ok, pub };
  }
  // 有未保存的改动时，离开页面先确认
  function guardLeave(isDirty) {
    if (viewOnly) return { ask: () => true, release() {} };
    let leaving = false;
    const ask = () => {
      if (!isDirty() || window.confirm('放弃未保存的修改？离开后，修改会丢失。')) { leaving = true; return true; }
      return false;
    };
    addEventListener('beforeunload', e => { if (!leaving && isDirty()) { e.preventDefault(); e.returnValue = ''; } });
    document.addEventListener('click', e => {
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.target === '_blank' || !isDirty() || leaving) return;
      if (ask()) return;
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
    // 保存成功后跳走，不再提示
    return { ask, release: () => { leaving = true; } };
  }

  begin();

  window.SiaEdit = {
    id: editId, viewOnly, copying: !!copyId,
    active: !!editId,
    api, load, save, preview, loadCards, styleEditor, mountStyle,
    isComposite, sourceOf, echoSupported, pageUrl, detailUrl, libraryUrl,
    SPEC, rangeText, levelOf, typeOf, rangeOf, valueText, splitList,
    parsePrompt, editorPrompt, intentOf, splitCode, joinCode,
    buildBody, changedKeys, changeNote, LABELS, same, clone,
    createComponent, publishDraft, currentGroup, scopeCtx, fitSample, TEMPLATE_OF_TYPE, TEMPLATE_OF_COMPOSITE,
    header, notice, blockedLink, missing, toast, footer, guardLeave, ready, hide, mountTester, slugTaken, nameTaken
  };
})();
