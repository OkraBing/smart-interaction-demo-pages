import {copyText, el, table} from '../../app/js/core.js?v=mx8rdqrp-250';
import {renderSettings} from './settings.mjs';

export const modules = [
  ['metadata', '基本信息'],
  ['props_schema', '属性配置'],
  ['ai_metadata', 'AI 使用说明'],
  ['event_schema', '事件定义'],
  ['runtime_schema', '运行时定义'],
  ['composition_schema', '组合定义']
];

const accessLabels = {
  Allow: 'AI 允许',
  Restricted: 'AI 受限',
  Deny: 'AI 禁止',
  'Runtime Only': '仅运行时'
};

const accessClasses = {
  Allow: 'tag-allow',
  Restricted: 'tag-restricted',
  Deny: 'tag-deny',
  'Runtime Only': 'tag-runtime'
};

const code = value => el('code', {}, value);
const title = (label, meta) => el('h2.panel-title', {}, [label, meta ? el('small', {}, meta) : null]);
const missing = (label = '待定义') => el('span.muted', {}, label);
const json = value => el('pre', {}, JSON.stringify(value, null, 2));

function inlineCode(text) {
  return String(text).split(/`([^`]+)`/).map((part, index) => index % 2 ? code(part) : part);
}

function list(fields) {
  return el('dl.catalog-info', {}, fields.flatMap(([label, value]) =>
    [el('dt', {}, label), el('dd', {}, value ?? missing())]));
}

function section(label, ...content) {
  return el('section.section', {}, [title(label), ...content]);
}

function column(key, label, render) {
  return {key, label, render};
}

function defaultValue(field) {
  if (!Object.hasOwn(field, 'default')) return missing(field.required ? '需提供' : '跟随主题 / 未设置');
  return code(typeof field.default === 'string' && field.default !== '' ? field.default : JSON.stringify(field.default));
}

function aiAccess(permission) {
  if (!permission) return missing();
  const cls = accessClasses[permission.access] || '';
  const label = el('span.tag.setting-tag' + (cls ? '.' + cls : ''), {}, accessLabels[permission.access] || permission.access);
  return permission.constraints ? el('div.prop-permission', {}, [label, el('span', {}, permission.constraints)]) : label;
}

function properties(component, preview) {
  return renderSettings(component, preview);
}

function metadata(component, source) {
  const info = component.metadata;
  const decision = component.assessment || {};
  return el('div', {}, [
    title('组件身份'),
    list([
      ['组件 ID', code(info.component_id)],
      ['组件名称', info.name],
      ['显示名称', info.display_name],
      ['来源', info.source],
      ['图标', info.icon ?? missing('默认组件图标')]
    ]),
    section('分类与标签', list([
      ['组件分类', info.category],
      ['组件分组', info.sub_category],
      ['标签', info.tags?.length ? info.tags.join('、') : info.sub_category + '、基础 UI 积木']
    ])),
    section('基础描述与构建定位', list([
      ['组件用途', info.description],
      ['构建角色', decision.decision || '基础 UI 组件'],
      ['适用场景', decision.scenario || missing()],
      ...(decision.existing ? [['可复用能力', decision.existing]] : [])
    ])),
    section('版本与状态', list([
      ['组件版本', info.version || 'v1.0.0'],
      ['规范版本', info.schema_version || '1.0'],
      ['组件状态', info.status || '已发布'],
      ['定义规范', source.url ? el('a', {href: source.url, target: '_blank', rel: 'noopener'}, source.title) : source.title]
    ]))
  ]);
}

function defined(value) {
  if (Array.isArray(value)) return value.length > 0;
  if (value && typeof value === 'object') return Object.keys(value).length > 0;
  return value !== null && value !== undefined && value !== '';
}

function modelContent(value) {
  if (!defined(value)) return el('p.catalog-copy', {}, missing('按组件配置自动生效'));
  if (typeof value === 'string') return el('p.catalog-copy', {}, inlineCode(value));
  if (Array.isArray(value) && value.every(item => typeof item === 'string')) {
    return el('ul.catalog-bullets', {}, value.map(item => el('li', {}, inlineCode(item))));
  }
  return json(value);
}

function definitions(heading, groups) {
  return el('div', {}, [
    title(heading),
    ...groups.filter(([, value]) => value !== null).map(([label, value]) =>
      section(label, value instanceof HTMLElement ? value : modelContent(value)))
  ]);
}

function buildGeneratedPrompt(component) {
  const {metadata: info, ai_metadata: ai, composition_schema: comp, props_schema: ps} = component;
  const allProps = Object.values(ps).flatMap(g => Object.values(g));
  const coreWritable = allProps.filter(p =>
    p.tier === 'core' && ['Allow', 'Restricted'].includes(p.ai_access?.access));

  const lines = [
    `${info.name} ${info.display_name}（${info.component_id}）AI 调用契约`,
    '',
    `【核心用途】${ai.semantic_description?.purpose || info.description}`,
    `【选用条件】${ai.selection_rules?.description || '匹配对应交互或展示意图时选用。'}`,
    '',
    '【核心可传属性（props）】'
  ];

  if (coreWritable.length) {
    for (const p of coreWritable) {
      const req = p.required ? '必填' : '选填';
      const enumInfo = p.enum?.length ? `，可选值: ${p.enum.join(' | ')}` : '';
      lines.push(`- ${p.name} (${p.type}, ${req})｜${accessLabels[p.ai_access.access]}：${p.description}${enumInfo}`);
    }
  } else {
    lines.push('- 纯布局/容器积木，无需必填业务数据属性，支持自由盒模型与外观样式微调。');
  }

  if (comp.mode === 'free') {
    lines.push('', `【组合方式】自由流式容器（children），允许编排子组件：${(comp.children?.allowed_components || []).join('、')}`);
  } else if (comp.mode === 'slots' && comp.slots?.length) {
    lines.push('', '【组合插槽（slots）】');
    for (const s of comp.slots) {
      lines.push(`- ${s.slot_id}（${s.name}，${s.required ? '必填' : '可选'}）：${s.description}；可用组件：${s.allowed_components.join('、')}`);
    }
  }
  lines.push('', '【样式与运行时约定】自由样式与盒模型属性未传时默认继承自定义组件/产品主题；仅运行时属性（loading / open / disabled）由渲染引擎控制。');
  return lines.join('\n');
}

function aiMetadata(component) {
  const ai = component.ai_metadata;
  const allPropsByKey = new Map(
    Object.values(component.props_schema).flatMap(g => Object.values(g)).map(p => [p.name, p])
  );
  const permissions = Object.entries(ai.ai_permissions || {});
  const corePerms = permissions.filter(([k]) => {
    const p = allPropsByKey.get(k);
    return !p || (p.tier !== 'free_style' && p.tier !== 'advanced_ext');
  });
  const extPerms = permissions.filter(([k]) => {
    const p = allPropsByKey.get(k);
    return p && (p.tier === 'free_style' || p.tier === 'advanced_ext');
  });

  const prompt = buildGeneratedPrompt(component);
  const copy = el('button.btn.s', {type: 'button', onclick: () => copyText(prompt)}, '复制 AI 契约');

  const groups = [
    ['功能语义', ai.semantic_description?.purpose],
    ['适用场景', ai.use_cases],
    ['选用规则', ai.selection_rules?.description || ai.selection_rules]
  ];

  return el('div.ai-usage', {}, [
    el('section.ai-usage-card', {'aria-labelledby': 'ai-usage-guide'}, [
      el('h2.panel-title', {id: 'ai-usage-guide'}, 'AI 使用说明'),
      el('p.ai-usage-description', {}, '当用户使用该内置组件构建自定义组件后，大模型依据以下语义和契约理解何时选用以及如何填充参数。'),
      ...groups.map(([label, value]) => section(label, modelContent(value))),
      el('section.section', {}, [
        el('div.ai-usage-head', {}, [el('h3.panel-title', {id: 'ai-model-prompt'}, 'AI 组件调用契约 Prompt'), copy]),
        el('pre', {tabindex: 0, 'aria-labelledby': 'ai-model-prompt'}, code(prompt))
      ])
    ]),
    el('section.ai-usage-card', {'aria-labelledby': 'ai-usage-permissions'}, [
      el('h2.panel-title', {id: 'ai-usage-permissions'}, ['AI 属性配置权限', el('small', {}, permissions.length + ' 项')]),
      el('p.ai-usage-description', {}, '由「属性配置」中的字段权限自动汇总。构建自定义组件时，可按业务需要锁定固定值或向大模型开放动态生成。'),
      corePerms.length
        ? list(corePerms.map(([field, value]) => [code(field), aiAccess(value)]))
        : el('p.catalog-copy', {}, '该容器组件无独立核心业务字段，主要通过插槽组合子组件。'),
      extPerms.length
        ? el('details.button-appearance', {}, [
          el('summary', {}, ['自由样式与高级扩展属性权限', el('small.fold-count', {}, extPerms.length + ' 项')]),
          list(extPerms.map(([field, value]) => [code(field), aiAccess(value)]))
        ])
        : null
    ])
  ]);
}

function events(component) {
  const schema = component.event_schema;
  const records = schema.events || [];
  const eventTable = columns => table(columns, records, {dense: true, flush: true, caption: '事件定义'});
  return definitions('事件与动作', [
    ['事件定义', records.length ? el('div', {}, [
      eventTable([
        column('name', '事件名', ev => code(ev.name)),
        column('event_type', '类型', ev => ev.event_type || '用户交互'),
        column('trigger', '触发条件', ev => ev.trigger || missing())
      ]),
      schema.description ? el('p.catalog-copy', {}, inlineCode(schema.description)) : null
    ]) : schema.description],
    ['事件载荷（Payload）', records.length ? eventTable([
      column('name', '事件名', ev => code(ev.name)),
      column('payload_schema', '载荷结构', ev => code(JSON.stringify(ev.payload_schema)))
    ]) : null]
  ]);
}

function runtime(component) {
  const schema = component.runtime_schema;
  return definitions('组件运行时', [
    ['核心输入契约', schema.inputs?.length ? table([
      column('name', '属性键', f => code(f.name)),
      column('schema', '数据类型', f => code(f.schema)),
      column('required', '必填', f => f.required ? '是' : '否'),
      column('default', '默认值', defaultValue),
      column('description', '用途', f => f.description)
    ], schema.inputs, {dense: true, flush: true, caption: '数据输入'}) : '无必填业务数据输入（纯布局或装饰容器）。'],
    ['渲染与宿主规则', schema.render_rules?.description || schema.render_rules]
  ]);
}

function composition(component) {
  const schema = component.composition_schema;
  const modes = {none: '独立原子组件（不可嵌套子组件）', free: '自由流式容器（children 自由编排）', slots: '具名插槽容器（按区域槽位编排）'};

  const childItems = [['组合模式', modes[schema.mode] || schema.mode]];
  if (schema.mode === 'none') {
    childItems.push(['子组件数量', '0（叶节点积木，可被放入其他容器组件的插槽中）']);
  } else if (schema.mode === 'free') {
    const ch = schema.children || {};
    childItems.push(
      ['最少子组件数', String(ch.min_children ?? 1)],
      ['最多子组件数', ch.max_children == null ? '不限' : String(ch.max_children)],
      ['允许重复同种组件', ch.allow_duplicates === false ? '否' : '是'],
      ['允许放入的子组件', (ch.allowed_components || []).join('、') || '任意基础 UI 组件']
    );
  } else if (schema.mode === 'slots') {
    childItems.push(['具名插槽数量', String((schema.slots || []).length) + ' 个']);
  }

  const slotsTable = schema.slots?.length ? table([
    column('slot_id', '插槽标识', s => code(s.slot_id)),
    column('name', '插槽名称'),
    column('required', '必填', s => s.required ? '是' : '可选'),
    column('cardinality', '节点容量', s => s.cardinality === 'multiple' ? '多组件列表' : '单组件'),
    column('allowed_components', '推荐放入的子组件', s => (s.allowed_components || []).join('、')),
    column('description', '职责说明', s => s.description)
  ], schema.slots, {dense: true, flush: true, caption: '插槽定义'}) : null;

  return el('div', {}, [
    title('组件组合定义', '子组件与插槽唯一维护处'),
    el('p.setting-hint', {}, '所有父子嵌套与插槽引用（原 Ref / Ref[]）统一在此定义与装配，不再混入「属性配置」页签。'),
    section('组合模式与子组件规则', list(childItems)),
    slotsTable ? section('具名插槽列表', slotsTable) : null,
    section('典型组合用法', modelContent(schema.usage)),
    defined(schema.default_composition) ? section('默认组合结构示例', json(schema.default_composition)) : null
  ]);
}

export function renderDefinition(component, active, source, preview) {
  const renderers = {
    metadata: () => metadata(component, source),
    props_schema: () => properties(component, preview),
    ai_metadata: () => aiMetadata(component),
    event_schema: () => events(component),
    runtime_schema: () => runtime(component),
    composition_schema: () => composition(component)
  };
  return renderers[active]();
}
