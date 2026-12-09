import { el, I } from '../app/js/core.js?v=mx8rdqrp-27';
import { applyStyle, renderInstance } from '../app/js/cards.js?v=mx8rdqrp-27';
import { buildCatalog, categories, schemaFields } from './builtin-catalog.mjs';

const byId = id => document.getElementById(id);
const search = byId('search');
const templates = byId('templates');
const variants = byId('variants');
const stage = byId('stage');
const preview = byId('preview');
const propertyList = byId('property-list');
const actionStatus = byId('action-status');
const filterList = byId('categories');
const componentList = byId('component-list');
const categoryIcons = ['chart', 'clock', 'layers', 'list', 'box', 'check'];
const inspectorViews = ['parameters', 'returns', 'usage'];

let catalog = [];
let theme = {};
let category = '';
let activeEntry;
let activeTemplate;
let activeVariant;
let isDark = false;
let inspectorView = 'parameters';
let result;

function navButton(text, isActive, contents, onClick) {
  return el('button.catalog-nav', { type: 'button', 'aria-pressed': String(isActive), onclick: onClick }, [
    ...contents, el('span', {}, text)
  ]);
}

function matches(entry) {
  const term = search.value.trim().toLowerCase();
  return [entry.name, entry.previousName, entry.renderer, ...entry.variants.map(variant => variant.label),
    ...entry.templates.flatMap(item => [item.name, item.id])]
    .some(value => value.toLowerCase().includes(term));
}

function refreshCatalog({ focusCategory = false, focusComponent = false, updatePreview = true } = {}) {
  const matching = catalog.filter(matches);
  const visible = matching.filter(entry => !category || category === entry.category);
  const nextEntry = visible.includes(activeEntry) ? activeEntry : visible[0];
  if (nextEntry !== activeEntry) {
    activeEntry = nextEntry;
    const term = search.value.trim().toLowerCase();
    activeTemplate = activeEntry?.templates.find(item => item.name.toLowerCase().includes(term)
      || item.id.toLowerCase().includes(term)) || activeEntry?.templates[0];
    updatePreview = true;
  }
  filterList.replaceChildren(...['', ...categories].map(name => {
    const count = name ? matching.filter(entry => entry.category === name).length : matching.length;
    const button = navButton(name || '全部组件', name === category, [], () => {
      category = name;
      refreshCatalog({ focusCategory: true, updatePreview: false });
    });
    button.append(el('small', {}, String(count)));
    return button;
  }));
  componentList.replaceChildren(...visible.map(entry =>
    navButton(entry.name, entry === activeEntry, [I(categoryIcons[categories.indexOf(entry.category)])], () => {
      if (entry === activeEntry) return;
      activeEntry = entry;
      activeTemplate = entry.templates[0];
      refreshCatalog({ focusComponent: true });
    })
  ));
  if (focusCategory) filterList.querySelector('[aria-pressed="true"]')?.focus();
  if (focusComponent) componentList.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
  byId('preview-panel').hidden = byId('inspector').hidden = !activeEntry;
  byId('empty').hidden = !!activeEntry;
  if (activeEntry && updatePreview) updateComponent();
}

function updateComponent() {
  byId('component-name').textContent = activeEntry.name;
  byId('component-description').textContent = activeEntry.description;
  templates.replaceChildren(...activeEntry.templates.map(item => el('option', { value: item.id }, item.name)));
  templates.value = activeTemplate.id;
  activeVariant = activeEntry.variants.find(variant => variant.matches?.(activeTemplate.sample))
    || activeEntry.variants[0];
  byId('template-control').hidden = !!activeVariant && activeEntry.templates.length === 1;
  byId('variant-control').hidden = !activeVariant;
  variants.replaceChildren(...activeEntry.variants.map(variant => el('option', { value: variant.id }, variant.label)));
  if (activeVariant) variants.value = activeVariant.id;
  byId('template-status').hidden = activeTemplate.status !== 'offline';
  byId('reset').hidden = activeTemplate.kind !== 'interactive';
  history.replaceState(null, '', '#' + activeEntry.renderer);
  resetPreview();
}

function previewParams() {
  return activeVariant ? activeVariant.apply(activeTemplate.sample, activeEntry.templates) : activeTemplate.sample;
}

function resetPreview() {
  result = undefined;
  actionStatus.hidden = true;
  drawPreview();
  drawProperties();
}

function applyPreviewTheme(instance) {
  instance.removeAttribute('style');
  stage.classList.toggle('is-dark', isDark);
  byId('light').setAttribute('aria-pressed', String(!isDark));
  byId('dark').setAttribute('aria-pressed', String(isDark));
  applyStyle(instance, { ...theme, ...activeTemplate.style }, { dark: isDark });
}

function drawPreview(state = 'open', values) {
  const current = activeTemplate;
  const instance = renderInstance({
    id: 'catalog-' + current.id,
    component_name: current.name,
    renderer: current.renderer,
    params: structuredClone(previewParams()),
    kind: current.kind, texts: current.texts, state, values
  }, {
    onAction: (_card, action, payload) => {
      if (action === 'link') return;
      actionStatus.hidden = false;
      if (action === 'tool') {
        actionStatus.textContent = '已预览操作「' + (payload.label || payload.name) + '」';
        return;
      }
      result = action === 'submit' ? payload || {} : undefined;
      drawPreview(action === 'skip' ? 'skipped' : 'submitted', result);
      actionStatus.textContent = action === 'skip' ? '已跳过预览' : '预览已提交，可在「返回值」查看结果';
      drawProperties();
    }
  });
  preview.classList.toggle('is-compact', ['card', 'confirm', 'rating', 'binary'].includes(current.renderer));
  applyPreviewTheme(instance);
  preview.replaceChildren(instance);
}

function drawProperties() {
  for (const view of inspectorViews) byId(view).setAttribute('aria-pressed', String(view === inspectorView));
  if (inspectorView === 'usage') {
    const links = activeEntry.references.map(({ name, url }) =>
      el('li', {}, el('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, name))
    );
    propertyList.replaceChildren(el('div.catalog-guidance', {}, [
      el('strong', {}, '何时使用'),
      el('p', {}, activeEntry.usage),
      activeVariant ? el('strong', {}, activeVariant.label) : null,
      activeVariant ? el('p', {}, [activeVariant.config, el('br'), activeVariant.result]) : null,
      el('strong', {}, 'Ant Design 参考'),
      el('ul.catalog-references', {}, links)
    ]));
    return;
  }
  const showReturns = inspectorView === 'returns';
  const component = activeTemplate;
  const schema = showReturns ? component.values_schema : component.params_schema;
  const fields = schemaFields(schema, component.renderer);
  if (!showReturns) {
    for (const [key, action] of [['submit', '提交'], ['skip', '跳过']]) {
      if (component.texts?.[key]) fields.push({
        path: 'texts.' + key, label: action + '按钮文案', type: '文本', required: '选填',
        note: component.texts[key]
      });
    }
  }
  const list = el('div.catalog-props');
  if (showReturns && result !== undefined) {
    list.append(el('p.catalog-message', {}, '最近一次提交'), el('pre.catalog-result', {}, JSON.stringify(result, null, 2)));
  }
  for (const field of fields) {
    const details = [field.constraints, field.note].filter(Boolean).join('。');
    const row = el('div.catalog-prop', {}, [
      el('div.catalog-prop-top', {}, [
        el('strong', {}, field.label),
        el('span', { class: field.required === '必填' ? 'catalog-required' : '' }, field.type + ' · ' + field.required)
      ]),
      el('code', {}, field.path),
      details ? el('p', {}, details) : null
    ]);
    if (field.path.includes('[].')) row.dataset.nested = '';
    list.append(row);
  }
  if (showReturns && !fields.length) {
    list.append(el('p.catalog-message', {}, component.kind === 'display' ? '此组件仅展示内容。' : '确认后返回空对象 {}。'));
  }
  if (!showReturns) {
    list.append(el('details.catalog-json', {}, [
      el('summary', {}, '查看预览参数'),
      el('pre', {}, JSON.stringify(previewParams(), null, 2))
    ]));
  }
  propertyList.replaceChildren(list);
}

search.before(I('search'));
search.addEventListener('input', () => refreshCatalog({ updatePreview: false }));
templates.addEventListener('change', () => {
  activeTemplate = activeEntry.templates.find(item => item.id === templates.value);
  updateComponent();
});
variants.addEventListener('change', () => {
  activeVariant = activeEntry.variants.find(variant => variant.id === variants.value);
  resetPreview();
});
byId('clear-filter').addEventListener('click', () => {
  search.value = category = '';
  refreshCatalog();
  search.focus();
});
byId('reset').addEventListener('click', resetPreview);
for (const [id, dark] of [['light', false], ['dark', true]]) {
  byId(id).addEventListener('click', () => {
    isDark = dark;
    applyPreviewTheme(preview.firstElementChild);
  });
}
for (const id of inspectorViews) {
  byId(id).addEventListener('click', () => {
    inspectorView = id;
    drawProperties();
  });
}

try {
  const response = await fetch('../app/js/mock/seed.json');
  if (!response.ok) throw new Error('组件配置加载失败');
  const seed = await response.json();
  catalog = buildCatalog(seed.components);
  theme = seed.themes.find(item => item.is_default)?.tokens || {};
  activeEntry = catalog.find(entry => '#' + entry.renderer === location.hash) || catalog[0];
  activeTemplate = activeEntry.templates[0];
  refreshCatalog();
  byId('load-status').hidden = true;
  byId('workspace').hidden = false;
} catch (error) {
  byId('load-status').textContent = '无法加载组件，请刷新页面重试。';
  console.error(error);
}
