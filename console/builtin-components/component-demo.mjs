import {additions,sortableList} from './additions.mjs';
import {el, I, table} from '../../app/js/core.js?v=mx8rdqrp-272';
import {projectRows} from './configuration.mjs';

const logo = new URL('../../app/img/logo.svg', import.meta.url).href;
const row = (...content) => el('div.demo-row', {}, content.flat().filter(Boolean));
const stack = (...content) => el('div.demo-stack', {}, content.flat().filter(Boolean));
const caption = value => value ? el('span.demo-caption', {}, String(value)) : null;
const labelOf = item => item?.label ?? item?.title ?? item?.name ?? item?.key ?? '';
const valueOf = value => Array.isArray(value) ? value.join(' / ') : String(value ?? '');
const image = (src, alt) => src === '/app/img/logo.svg'
  ? el('img.demo-image', {src: logo, alt: alt || ''})
  : src ? el('img.demo-image', {src, alt: alt || ''}) : caption(alt);

const shadowMap = {
  none: 'none',
  sm: '0 1px 2px rgba(16, 24, 40, 0.08)',
  md: '0 6px 18px -4px rgba(16, 24, 40, 0.14)',
  lg: '0 16px 36px -8px rgba(16, 24, 40, 0.22)'
};
const weightMap = {normal: '400', medium: '500', semibold: '600', bold: '700'};
const sizePresets = new Set(['small', 'medium', 'large']);

export function applyFreeStyles(node, p = {}) {
  if (!node || !p) return node;
  const s = node.style;
  if (p.backgroundColor) s.backgroundColor = p.backgroundColor;
  if (p.textColor || p.color) s.color = p.textColor || p.color;
  if (p.borderColor) s.borderColor = p.borderColor;
  if (p.borderWidth != null && p.borderWidth !== '') {
    s.borderWidth = p.borderWidth + 'px';
    if (!p.borderStyle) s.borderStyle = 'solid';
  }
  if (p.borderStyle) s.borderStyle = p.borderStyle;
  if (p.borderRadius != null && p.borderRadius !== '') s.borderRadius = p.borderRadius + 'px';
  if (p.boxShadow) s.boxShadow = shadowMap[p.boxShadow] || p.boxShadow;
  if (p.opacity != null && p.opacity !== '') s.opacity = String(p.opacity);
  if (p.fontSize != null && p.fontSize !== '') s.fontSize = p.fontSize + 'px';
  if (p.fontWeight) s.fontWeight = weightMap[p.fontWeight] || p.fontWeight;
  if (p.lineHeight != null && p.lineHeight !== '') s.lineHeight = String(p.lineHeight);
  if (p.textAlign) s.textAlign = p.textAlign;
  if (p.width && !sizePresets.has(p.width)) s.width = p.width;
  if (p.height) s.height = p.height;
  if (p.maxWidth) s.maxWidth = p.maxWidth;
  if (p.maxHeight) s.maxHeight = p.maxHeight;
  if (p.padding) s.padding = p.padding;
  if (p.margin) s.margin = p.margin;
  return node;
}

function fieldWrap(p, control) {
  if (!p.label && !p.helperText) return control;
  return stack(
    p.label ? el('strong.demo-field-label', {}, [p.label, p.required ? el('em', {style: 'color:var(--red);font-style:normal'}, ' *') : null]) : null,
    control,
    p.helperText ? caption(p.helperText) : null
  );
}

function actionButton(label, callback, disabled = false) {
  return el('button.btn', {type: 'button', disabled, onclick: callback}, label);
}

function optionList(items = [], value, callback, type = 'radio', disabled = false) {
  const selected = new Set(Array.isArray(value) ? value : [value]);
  return stack(items.map(item => el('label.demo-option', {}, [
    el('input', {
      type, name: 'preview-option', checked: selected.has(item.key), disabled: disabled || !!item.disabled,
      onchange: event => {
        if (type === 'radio') return callback(item.key);
        if (event.currentTarget.checked) selected.add(item.key);
        else selected.delete(item.key);
        callback([...selected]);
      }
    }),
    labelOf(item)
  ])));
}

function picker(items = [], value, callback, multiple = false, disabled = false) {
  const selected = new Set(Array.isArray(value) ? value : [value]);
  return el('select.in.demo-input', {
    'aria-label': '演示选项', multiple, disabled: Boolean(disabled),
    onchange: event => callback(multiple
      ? Array.from(event.currentTarget.selectedOptions, item => item.value) : event.currentTarget.value)
  }, items.map(item => el('option', {value: item.key, selected: selected.has(item.key), disabled: !!item.disabled}, labelOf(item))));
}

function inputControl(p, emit, type = 'text') {
  const inputType = type === 'text' ? (p.inputType || 'text') : type;
  const control = el(p.multiline && type === 'text' ? 'textarea.in.demo-input' : 'input.in.demo-input', {
    type: p.multiline ? null : inputType,
    rows: p.multiline ? (p.rows || 3) : null,
    value: valueOf(p.value ?? p.defaultValue ?? ''),
    placeholder: p.placeholder || '',
    'aria-label': p.label || p.placeholder || '演示输入',
    maxlength: p.maxLength,
    min: p.min,
    max: p.max,
    step: p.step,
    disabled: Boolean(p.disabled),
    readonly: Boolean(p.readOnly),
    onchange: event => emit('change', {value: type === 'number' ? event.currentTarget.valueAsNumber : event.currentTarget.value})
  });
  return fieldWrap(p, row(p.prefix ? caption(p.prefix) : null, control, caption(p.suffix || p.unit)));
}

function tree(items = [], expanded = []) {
  return el('ul.demo-tree', {}, items.map(item => el('li', {}, item.children?.length
    ? el('details', {open: expanded.includes(item.key)}, [el('summary', {}, item.label), tree(item.children, expanded)])
    : item.label)));
}

function flattenTree(items = []) {
  return items.flatMap(item => item.children?.length ? (item ? [item, ...flattenTree(item.children)] : []) : [item]);
}

function dataTable(columns = [], items = []) {
  return table(columns.map(c => ({key: c.key, label: c.label, render: item => valueOf(item[c.key])})),
    items, {dense: true, flush: true, caption: '数据表'});
}

function descriptionList(items = [], emptyText = '—') {
  return el('dl.catalog-info', {}, items.flatMap(item => [
    el('dt', {}, item.label),
    el('dd', {}, valueOf(item.value ?? emptyText) || emptyText)
  ]));
}

function displayItems(items = []) {
  return stack(items.map(item => el('div.demo-item', {}, [
    el('strong', {}, labelOf(item)),
    caption(item.description || item.time)
  ])));
}

function actionsBar(items = [], emit) {
  return row((items || []).filter(Boolean).map(item =>
    actionButton(item.label, () => emit('action', {actionId: item.actionId}))));
}

function periodContent(items = [], index = 0, emit) {
  if (!items.length) return caption('请在组合定义中放入轮播子组件');
  const panel = el('div.demo-item', {});
  const show = next => {
    index = Math.max(0, Math.min(next, items.length - 1));
    panel.replaceChildren(renderRef(items[index], emit));
  };
  show(index);
  return stack(panel, row(
    actionButton('上一项', () => { show(index - 1); emit('change', {index}); }),
    actionButton('下一项', () => { show(index + 1); emit('change', {index}); })
  ));
}

function tabsDemo(tabs = [], panelSlots = {}, activeKey, emit) {
  const content = el('div.demo-item', {});
  const show = entry => {
    if (!entry) return;
    const slotNode = panelSlots[entry.key] || entry.content;
    content.replaceChildren(slotNode ? renderRef(slotNode, emit) : caption(entry.label + ' 内容插槽'));
  };
  show(tabs.find(item => item.key === activeKey) || tabs[0]);
  return stack(
    row(tabs.map(item => actionButton(item.label, () => { show(item); emit('tabChange', {key: item.key}); }, item.disabled))),
    content
  );
}

function renderRef(ref, emit, depth = 0) {
  if (!ref || typeof ref !== 'object') return null;
  if (Array.isArray(ref)) return stack(ref.map(item => renderRef(item, emit, depth + 1)));
  if (depth > 5) return caption(ref.componentId);
  const p = ref.props || {};
  switch (ref.componentId) {
    case 'Typography': return el('p.demo-text', {}, p.text || '');
    case 'Button': return actionButton(p.label || '按钮', () => emit('onClick', {actionId: p.actionId}));
    case 'Tag': return el('span.tag.blue', {}, p.label || '标签');
    case 'Statistic': return stack(caption(p.label), el('strong.demo-number', {}, valueOf(p.value)));
    case 'Descriptions': return descriptionList(p.items || []);
    case 'Table': return dataTable(p.columns || [], p.rows || []);
    case 'Alert': return stack(el('strong', {}, p.title || ''), caption(p.description));
    case 'Card':
      return el('div.demo-item', {}, [el('strong', {}, p.title || ''), ...(p.content || []).map(item => renderRef(item, emit, depth + 1))]);
    default: return caption(p.label || p.title || p.text || ref.componentId);
  }
}

function references(items = [], emit, direction = 'row') {
  const arr = Array.isArray(items) ? items : [items];
  return (direction === 'column' ? stack : row)(arr.map(item => renderRef(item, emit)));
}

function overlay(p, emit, slots = {}) {
  const bodyRef = slots.body || p.content;
  const content = el('div.demo-item', {hidden: p.open === false}, [
    el('strong', {}, p.title || ''),
    p.subtitle ? caption(p.subtitle) : null,
    renderRef(bodyRef, emit),
    p.showFooter === false ? null : row(
      p.confirmLabel ? actionButton(p.confirmLabel, () => emit('confirm', {actionId: p.confirmActionId})) : null,
      p.closable === false ? null : actionButton(p.cancelLabel || '关闭', () => { content.hidden = true; emit('close', {}); })
    )
  ]);
  return stack(actionButton('打开演示', () => { content.hidden = false; emit('open', {}); }), content);
}

function qrCodeDemo(p, emit) {
  const size = Math.max(80, Math.min(220, Number(p.size) || 128));
  const fg = p.color || '#151922';
  const bg = p.backgroundColor || '#ffffff';
  const box = el('div.demo-item', {
    style: `display:inline-grid;place-items:center;width:${size}px;height:${size}px;background:${bg};border:${p.bordered === false ? '0' : '1px solid var(--line)'};position:relative`
  }, [
    el('div', {
      style: `width:74%;height:74%;background:repeating-conic-gradient(${fg} 0% 25%, transparent 0% 50%) 50% / 14px 14px;opacity:${p.expired ? '0.2' : '0.9'}`
    })
  ]);
  return stack(
    el('strong', {}, p.label || '二维码'),
    box,
    caption(p.helperText || p.value),
    p.expired && p.refreshable !== false ? actionButton('已过期，点击刷新', () => emit('refresh', {value: p.value})) : null
  );
}

const renderers = {
  ...additions,
  FloatButton: (p, emit) => actionButton((p.icon ? '↑ ' : '') + p.label, () => emit('press', {actionId: p.actionId}), p.disabled),
  Icon: p => el('span.demo-icon', {role: p.decorative ? null : 'img', 'aria-label': p.decorative ? null : p.label}, I(p.icon || p.iconId || 'check')),
  Typography: (p, emit) => stack(
    el('p.demo-text', {
      style: p.maxLines ? 'display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden;-webkit-line-clamp:' + Math.max(1, p.maxLines) : null
    }, p.text),
    p.copyable ? actionButton('复制文本', () => emit('copy', {text: p.text})) : null
  ),
  Divider: p => el('div.demo-divider', {class: p.dashed ? 'demo-divider is-dashed' : 'demo-divider'}, p.label),
  Flex: (p, emit, s) => references(s.children, emit, p.direction?.startsWith('column') ? 'column' : 'row'),
  Grid: (p, emit, s) => el('div', {style: `display:grid;grid-template-columns:repeat(${Math.max(1, p.columns || 2)},minmax(0,1fr));gap:8px`},
    (s.children || []).map(item => renderRef(item, emit))),
  Layout: (p, emit, s) => stack(row(renderRef(s.main, emit), renderRef(s.aside, emit)), renderRef(s.footer, emit)),
  Masonry: (p, emit, s) => references(s.children, emit),
  Space: (p, emit, s) => references(s.children, emit, p.direction),
  Splitter: (p, emit, s) => row([s.first, s.second].filter(Boolean).map(pane => el('div.demo-item', {style: 'flex:1'}, renderRef(pane, emit)))),
  Anchor: (p, emit) => stack(
    p.title ? el('strong', {}, p.title) : null,
    row((p.items || []).map(item => actionButton(item.label, () => emit('navigate', {key: item.key}))))
  ),
  Breadcrumb: p => el('p.demo-text', {}, (p.items || []).slice(p.showRoot === false ? 1 : 0).map(labelOf).join(` ${p.separator || '/'} `)),
  Dropdown: (p, emit) => el('details.demo-pop', {}, [
    el('summary', {}, p.triggerLabel || '下拉操作'),
    actionsBar(p.actions || p.items, emit)
  ]),
  Menu: (p, emit) => optionList(p.items, p.selectedKey, key => emit('select', {key})),
  Pagination: (p, emit) => {
    const pages = Math.max(1, Math.ceil((p.total || 10) / Math.max(1, p.pageSize || 10)));
    let page = Math.max(1, Math.min(p.page || 1, pages));
    const summary = caption(page + ' / ' + pages);
    const move = delta => {
      page = Math.max(1, Math.min(page + delta, pages));
      summary.textContent = page + ' / ' + pages;
      emit('pageChange', {page, pageSize: p.pageSize});
    };
    return row(actionButton('上一页', () => move(-1), p.disabled), summary, actionButton('下一页', () => move(1), p.disabled));
  },
  Steps: (p, emit) => optionList((p.items || []).map(item => ({...item, label: item.title})), p.currentKey,
    key => emit('stepSelect', {key}), 'radio', !p.selectable),
  Tabs: (p, emit, s) => tabsDemo(p.tabs || p.items || [], s.tabPanel || {}, p.activeKey, emit),
  AutoComplete: (p, emit) => stack(inputControl(p, emit), picker(p.options, p.value, value => emit('change', {value}), false, p.disabled)),
  Cascader: (p, emit) => fieldWrap(p, picker(flattenTree(p.nodes || p.options), Array.isArray(p.value) ? p.value.at(-1) : p.value, value => emit('change', {paths: [value]}), false, p.disabled)),
  Checkbox: (p, emit) => p.mode === 'single'
    ? optionList([{key: 'checked', label: p.label || '确认勾选'}], p.checked ? ['checked'] : [], sel => emit('change', {checked: sel.length > 0}), 'checkbox', p.disabled)
    : fieldWrap(p, optionList(p.options, p.value, value => emit('change', {checkedKeys: value}), 'checkbox', p.disabled)),
  ColorPicker: (p, emit) => fieldWrap(p, row(el('input', {
    type: 'color', disabled: Boolean(p.disabled),
    value: /^#[0-9a-f]{6}$/i.test(p.value || p.defaultValue) ? (p.value || p.defaultValue) : '#3e63dd',
    'aria-label': p.label || '演示颜色',
    oninput: event => emit('change', {value: event.currentTarget.value})
  }), p.showText === false ? null : caption(p.value || p.defaultValue))),
  Input: (p, emit) => inputControl(p, emit),
  InputNumber: (p, emit) => inputControl(p, emit, 'number'),
  Mentions: (p, emit) => inputControl(p, emit),
  Radio: (p, emit) => fieldWrap(p, optionList(p.options, p.value, value => emit('change', {key: value}), 'radio', p.disabled)),
  Rate: (p, emit) => fieldWrap(p, row(Array.from({length: Math.max(1, p.count || 5)}, (_, index) => {
    const labelText = p.labels?.[index] || `${index + 1} 分`;
    return el('button.btn', {
      type: 'button', 'aria-label': labelText, disabled: Boolean(p.disabled || p.readOnly),
      onclick: () => emit('change', {score: index + 1})
    }, index < (p.value ?? 0) ? '★' : '☆');
  }))),
  Select: (p, emit) => fieldWrap(p, picker(p.options, p.value, value => emit('change', {keys: value}), p.multiple, p.disabled)),
  Slider: (p, emit) => fieldWrap(p, row(el('input', {
    type: 'range', 'aria-label': p.label || '演示滑块', disabled: Boolean(p.disabled),
    min: p.min ?? 0, max: p.max ?? 100,
    value: Array.isArray(p.value) ? p.value[0] : (p.value ?? 0),
    step: p.step ?? 1,
    oninput: event => emit('change', {value: event.currentTarget.valueAsNumber})
  }), caption((p.value ?? 0) + (p.unit || '')))),
  Switch: (p, emit) => optionList([{key: 'on', label: p.label}], p.checked ? ['on'] : [],
    selected => emit('change', {checked: selected.length > 0}), 'checkbox', p.disabled || p.loading),
  TimePicker: (p, emit) => inputControl({...p, step: (p.stepMinutes || 1) * 60}, emit, 'time'),
  Transfer: (p, emit) => fieldWrap(p, optionList(p.options || p.items, p.targetKeys, targetKeys => emit('change', {targetKeys}), 'checkbox', p.disabled)),
  TreeSelect: (p, emit) => fieldWrap(p, picker(flattenTree(p.nodes), p.value, value => emit('change', {keys: value}), p.multiple, p.disabled)),
  Upload: (p, emit) => fieldWrap(p, stack(el('input', {
    type: 'file', accept: (p.accept || []).join(','), multiple: p.multiple, disabled: Boolean(p.disabled), 'aria-label': p.label || '选择演示文件',
    onchange: event => emit('uploadComplete', {files: Array.from(event.currentTarget.files, ({name, size}) => ({name, size}))})
  }), caption('预览模式仅读取文件名与大小'))),
  Avatar: p => row(image(p.src, p.alt || p.name), caption(p.name)),
  Badge: p => row(caption(p.label), el('span.tag.blue', {}, p.mode === 'dot' ? '●' : (p.count > (p.maxCount || 99) ? (p.maxCount || 99) + '+' : String(p.count ?? 0)))),
  Calendar: p => stack(el('strong', {}, p.month), displayItems(p.items)),
  Card: (p, emit, s) => el('div.sample.demo-stack', {}, [
    row(el('strong', {}, p.title), p.subtitle ? caption(p.subtitle) : null, renderRef(s.headerExtra, emit)),
    image(p.coverImage?.src, p.coverImage?.alt),
    references(s.body, emit, 'column'),
    actionsBar(p.actions, emit)
  ]),
  Carousel: (p, emit, s) => periodContent(s.children || [], p.activeIndex, emit),
  Collapse: (p, emit, s) => stack((p.panels || p.items || []).map(item => el('details.demo-pop', {open: (p.openKeys || []).includes(item.key)}, [
    el('summary', {}, item.label),
    renderRef(s.panel?.[item.key] || item.content, emit)
  ]))),
  Descriptions: p => stack(p.title ? el('strong', {}, p.title) : null, descriptionList(p.items, p.emptyText)),
  Empty: (p, emit) => stack(el('strong', {}, p.title), caption(p.description), p.action ? actionsBar([p.action], emit) : null),
  Image: p => stack(image(p.src, p.alt), caption(p.caption)),
  Listy: (p,emit) => stack(
    p.title ? el('strong', {}, p.title) : null,
    el('div.demo-scroll', {style: p.maxHeight ? 'max-height:' + p.maxHeight : null}, sortableList(displayItems(p.items),p,emit))
  ),
  Popover: (p, emit, s) => el('details.demo-pop', {open: Boolean(p.defaultOpen)}, [
    el('summary', {}, s.trigger?.props?.label || '点击展开气泡'),
    p.title ? el('strong', {}, p.title) : null,
    renderRef(s.content, emit)
  ]),
  QRCode: qrCodeDemo,
  Segmented: (p, emit) => optionList(p.options, p.value, value => emit('change', {key: value}), 'radio', p.disabled),
  Statistic: p => stack(
    caption(p.label),
    row(p.prefix ? caption(p.prefix) : null, el('strong.demo-number', {}, Number(p.value ?? 0).toFixed(Math.max(0, Math.min(p.precision ?? 0, 6)))), caption(p.unit || p.suffix)),
    p.delta != null ? caption((p.trend === 'up' ? '↑ ' : p.trend === 'down' ? '↓ ' : '') + '变化 ' + (p.deltaText || p.delta)) : null,
    caption(p.helperText)
  ),
  Table: p => stack(p.title ? el('strong', {}, p.title) : null, dataTable(p.columns, p.rows)),
  Tag: (p, emit) => row(
    el('span.tag.blue', {}, [p.label, p.closable ? el('button', {
      type: 'button', style: 'border:0;background:none;margin-left:4px;cursor:pointer',
      onclick: () => emit('remove', {label: p.label})
    }, '×') : null])
  ),
  Timeline: p => stack(
    p.title ? el('strong', {}, p.title) : null,
    displayItems(p.order === 'asc' ? p.items : [...(p.items || [])].reverse())
  ),
  Tooltip: (p, emit, s) => el('span.demo-tooltip', {title: p.text}, [renderRef(s.trigger, emit), caption('（提示：' + p.text + '）')]),
  Tour: p => displayItems(p.steps),
  Tree: p => tree(p.nodes, p.expandedKeys),
  Alert: (p, emit) => el('div.demo-alert', {role: 'status'}, [
    row(el('strong', {}, p.title), p.closable ? actionButton('关闭', () => emit('dismiss', {})) : null),
    caption(p.description),
    p.action ? actionsBar([p.action], emit) : null
  ]),
  Drawer: overlay,
  Message: p => el('div.demo-alert', {role: 'status'}, p.text),
  Modal: overlay,
  Notification: (p, emit) => stack(el('strong', {}, p.title), caption(p.description), p.action ? actionsBar([p.action], emit) : null),
  Popconfirm: (p, emit, s) => el('details.demo-pop', {}, [
    el('summary', {}, s.trigger?.props?.label || '点击操作'),
    caption(p.title),
    row(actionButton(p.confirmLabel || '确认', () => emit('confirm', {actionId: p.confirmActionId})))
  ]),
  Progress: p => stack(
    caption(p.label),
    el('progress', {value: p.mode === 'indeterminate' ? null : (p.value ?? 0), max: 100, 'aria-label': p.label}),
    p.showInfo === false ? null : caption(p.mode === 'indeterminate' ? '处理中…' : (p.value ?? 0) + '%'),
    caption(p.helperText)
  ),
  Result: (p, emit) => stack(el('strong', {}, p.title), caption(p.description), actionsBar(p.actions, emit)),
  Skeleton: (p, emit, s) => p.loading ? el('div.demo-skeleton', {'aria-label': '内容加载中'},
    Array.from({length: Math.max(1, Math.min(p.rows || 3, 8))}, () => el('span', {}))) : renderRef(s.content, emit),
  Spin: p => el('div.demo-loading', {role: 'status'}, p.active ? (p.label || '加载中…') : '加载完成'),
  Watermark: (p, emit, s) => el('div.demo-watermark', {}, [renderRef(s.content, emit), caption('水印：' + p.text)]),
  Affix: (p, emit, s) => stack(caption(`滚动固定（${p.position || 'top'}）`), renderRef(s.content, emit)),
  BorderBeam: (p, emit, s) => el('div.demo-item', {class: p.active ? 'demo-item demo-highlight' : 'demo-item'}, renderRef(s.target, emit)),
  ProTable: (p, emit) => stack(
    p.title ? el('strong', {}, p.title) : null,
    p.searchable === false ? null : row((p.queryFields || []).map(field => el('input.in.demo-input', {
      type: 'search', 'aria-label': field.label, placeholder: field.placeholder || field.label,
      onchange: event => emit('query', {filters: {[field.key]: event.currentTarget.value}})
    }))),
    dataTable(p.columns, (p.rows?.length ? p.rows : projectRows).slice(0, Math.max(1, p.pageSize || 20)))
  ),
  ProDescriptions: (p, emit) => stack(
    el('strong', {}, p.title),
    caption(p.subtitle),
    descriptionList(p.items, p.emptyText),
    actionsBar(p.actions, emit)
  ),
  ProList: (p, emit) => stack(
    p.title ? el('strong', {}, p.title) : null,
    displayItems(p.items),
    actionsBar(p.rowActions, emit)
  ),
  EditableProTable: p => stack(p.title ? el('strong', {}, p.title) : null, dataTable(p.columns, p.rows)),
  EntityDetailCard: (p, emit) => stack(
    row(el('strong', {}, p.title || '对象详情'), p.statusLabel ? el('span.tag', {}, p.statusLabel) : null),
    caption(p.subtitle),
    descriptionList(p.items, '暂无字段明细'),
    p.notice ? el('div.demo-alert', {role: 'note'}, p.notice) : null,
    actionsBar(p.actions, emit)
  ),
  ActionConfirmCard: (p, emit) => stack(
    el('strong', {}, p.title || '确认执行操作？'),
    p.riskNotice ? el('div.demo-alert', {role: 'alert'}, p.riskNotice) : null,
    descriptionList(p.rows, '暂无核对项'),
    row(
      el('button.btn', {type: 'button', disabled: Boolean(p.disabled), onclick: () => emit('cancel', {reason: 'user_cancelled'})}, p.cancelLabel || '再看看'),
      el('button.btn.p', {type: 'button', disabled: Boolean(p.disabled), onclick: () => emit('confirm', {actionId: p.actionId || 'confirm_action', confirmed: true})}, p.confirmLabel || '确认执行')
    )
  ),
  ClarifyCard: (p, emit) => stack(
    el('strong', {}, p.title || '需求澄清'),
    caption(p.description),
    ...(p.groups || []).map(g => stack(
      el('strong', {}, g.label),
      row((g.options || []).map((opt, idx) => el('button.btn' + (idx === 0 ? '.p' : ''), {
        type: 'button', disabled: Boolean(p.disabled),
        onclick: () => emit('submit', {selections: {[g.key || 'group']: opt}})
      }, opt)))
    )),
    row(
      el('button.btn.p', {type: 'button', disabled: Boolean(p.disabled), onclick: () => emit('submit', {selections: Object.fromEntries((p.groups || []).map(g => [g.key, g.options?.[0]]))})}, p.submitLabel || '确认提交'),
      el('button.btn', {type: 'button', disabled: Boolean(p.disabled), onclick: () => emit('skip', {})}, p.skipLabel || '跳过')
    )
  ),
  PlanSelectCard: (p, emit) => stack(
    el('strong', {}, p.title || '方案比选'),
    caption(p.description),
    ...(p.items || []).map(item => el('div.demo-item', {}, [
      row(el('strong', {}, item.name), item.name === p.recommend ? el('span.tag', {}, '推荐') : null, caption((item.price || '') + (item.unit || ''))),
      caption((item.features || []).join(' · ')),
      el('button.btn.s', {type: 'button', disabled: Boolean(p.disabled), style: 'margin-top:6px', onclick: () => emit('submit', {name: item.name})}, '选择' + item.name)
    ]))
  )
};

export function renderDemo(name, props, emit, defaultComposition = {}) {
  const rendered = renderers[name]?.(props, emit, defaultComposition) ?? null;
  return rendered ? applyFreeStyles(rendered, props) : null;
}
