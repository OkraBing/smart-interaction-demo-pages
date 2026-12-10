import {el, I} from '../../app/js/core.js?v=mx8rdqrp-167';
import {createButton} from '../builtin-components/button.mjs';
import {demoConfiguration} from '../builtin-components/configuration.mjs';
import {createPreview} from '../builtin-components/preview.mjs';

const directory = document.querySelector('#directory');
const search = document.querySelector('#component-search');
const main = document.querySelector('#main');
const screens = [
  ['agent', 'Agent 调用'],
  ['properties', '全部属性'],
  ['events', '事件回传']
];
const groupLabels = {basic: '基础', data: '数据', interaction: '交互', appearance: '外观', layout: '布局', advanced: '高级'};
const permissionLabels = {Allow: 'Agent 可传', Restricted: 'Agent 受限', Deny: '仅配置端', 'Runtime Only': '仅运行时'};
const buttonOrder = ['label', 'actionType', 'actionId', 'href', 'target', 'variant', 'size'];
const json = (value, indent = 2) => JSON.stringify(value, null, indent);
const code = (value, className = '') => el(className ? 'code.' + className : 'code', {}, value);
const paragraph = value => el('p.description', {}, value);
const isAgentField = field => ['Allow', 'Restricted'].includes(field.ai_access?.access);

function declaredFields(component) {
  const props = Object.values(component.props_schema).flatMap(group => Object.values(group));
  const names = new Set(props.map(field => field.name));
  const runtime = new Map(component.runtime_schema.inputs.map(field => [field.name, field]));
  const permissions = component.ai_metadata.ai_permissions || {};
  return [...props, ...component.runtime_schema.inputs.filter(field => !names.has(field.name))].map(field => ({
    ...runtime.get(field.name),
    ...field,
    ai_access: field.ai_access || permissions[field.name]
  }));
}

function omission(field) {
  if (field.required) return el('span.required', {}, '需提供');
  if (Object.hasOwn(field, 'default')) return code(json(field.default, 0), 'default-value');
  if (field.tier === 'free_style' || /跟随主题|继承主题/.test(field.description || '')) return '继承主题';
  if (field.ai_access?.access === 'Runtime Only') return '由宿主或运行时提供';
  return '未设默认值';
}

function table(headers, rows, label) {
  return el('div.table-wrap', {tabindex: 0, role: 'region', 'aria-label': label},
    el('table.table', {}, [
      el('thead', {}, el('tr', {}, headers.map(header => el('th', {scope: 'col'}, header)))),
      el('tbody', {}, rows.map(row => el('tr', {}, row.map(value => el('td', {}, value)))))
    ])
  );
}

function parameterTable(fields, showPermissions) {
  return table(
    ['参数', '类型', '必填', '省略时', '说明与约束'],
    fields.map(field => [
      [code(field.name, 'param-key'), field.label ? el('span.field-label', {}, field.label) : null,
        showPermissions ? el('span.field-rule', {}, permissionLabels[field.ai_access?.access] || '权限未声明') : null],
      code(field.type || field.schema || '—'),
      field.required ? el('span.required', {}, '是') : '否',
      omission(field),
      [
        field.description,
        field.enum?.length ? el('span.field-rule', {}, field.enum.join(' · ')) : null,
        field.visible_when ? el('span.when', {}, '生效条件：' + field.visible_when) : null,
        field.constraints ? el('span.field-rule', {}, field.constraints) : null,
        field.ai_access?.access === 'Restricted' && !field.enum?.length && field.ai_access.constraints
          ? el('span.field-rule', {}, field.ai_access.constraints) : null
      ]
    ]),
    showPermissions ? '全部属性' : 'Agent 可传参数'
  );
}

function section(title, count, ...children) {
  return el('section.doc-section', {}, [
    el('div.section-heading', {}, [el('h2', {}, title), count == null ? null : el('span', {}, count + ' 项')]),
    ...children
  ]);
}

function eventSection(component) {
  const schema = component.event_schema;
  const events = schema?.events || [];
  const output = events.length ? table(['事件', '触发条件', '载荷'], events.map(event => [
    code(event.name, 'param-key'), event.trigger || '未声明',
    event.payload_schema ? el('pre.event-payload', {}, json(event.payload_schema)) : '未声明'
  ]), '事件回传') : paragraph('当前组件定义未声明交互事件。');
  return section('事件回传', events.length,
    events.length ? paragraph('事件是否回传给 Agent，由接入应用决定。') : null, output);
}

function agentSection(fields, component) {
  const model = fields.filter(isAgentField);
  const runtimeNames = new Set(component.runtime_schema.inputs.map(field => field.name));
  const byName = new Map(model.map(field => [field.name, field]));
  const primary = component.metadata.name === 'Button'
    ? buttonOrder.map(name => byName.get(name)).filter(Boolean)
    : model.filter(field => runtimeNames.has(field.name) || field.tier === 'core');
  const secondary = model.filter(field => !primary.includes(field));
  return section('Agent 可传参数', model.length,
    paragraph('省略时按组件定义取值。受限参数遵循应用授权和取值约束。'),
    primary.length ? parameterTable(primary, false) : paragraph('暂无核心参数向 Agent 开放。'),
    secondary.length ? el('details.property-group', {}, [
      el('summary', {}, '其他可传属性（' + secondary.length + ' 项）'), parameterTable(secondary, false)
    ]) : null);
}

function allProperties(fields) {
  const grouped = Map.groupBy(fields, field => field.group || 'other');
  return section('全部属性', fields.length,
    paragraph('查看每项属性的默认行为与来源，包括应用配置和运行时状态。'),
    ...[...grouped].map(([name, entries]) => el('details.property-group', {open: true}, [
      el('summary', {}, (groupLabels[name] || '其他') + '属性（' + entries.length + ' 项）'),
      parameterTable(entries, true)
    ])));
}

function minimalParams(component, fields, demo) {
  if (component.metadata.name === 'Button') {
    return {label: demo.label, actionId: demo.actionId};
  }
  const required = fields.filter(field => field.required && isAgentField(field));
  if (required.some(field => !Object.hasOwn(demo, field.name))) return null;
  return Object.fromEntries(required.map(field => [field.name, demo[field.name]]));
}

function previewCard(component, demo) {
  let stage;
  if (component.metadata.name === 'Button') {
    const result = el('pre.event-log', {'aria-live': 'polite'}, '等待点击');
    const button = createButton(demo, {
      onAction: payload => { result.textContent = 'onClick\n' + json(payload, 0); }
    });
    stage = [el('div.preview-stage', {}, button.element), result];
  } else {
    stage = [el('div.preview-body', {}, createPreview(component).element)];
  }
  return el('section.example-card', {}, [
    el('div.example-header', {}, [el('h2', {}, '组件预览'), el('span.example-badge', {}, '示例数据')]),
    ...stage
  ]);
}

function exampleCard(component, fields, demo) {
  const params = minimalParams(component, fields, demo);
  const text = params === null ? null : json(params);
  const copy = text === null ? null : el('button.btn.s', {
    type: 'button',
    async onclick(event) {
      const button = event.currentTarget;
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = '已复制';
      } catch {
        button.textContent = '请选中代码复制';
      }
    }
  }, '复制');
  return el('section.example-card', {}, [
    el('div.example-header', {}, [el('h2', {}, '最小调用示例'), copy]),
    el('div.identity', {}, [code(component.metadata.component_id), '参数 JSON']),
    text === null ? paragraph('当前组件目录缺少完整的必填参数示例。')
      : el('pre.example-json', {tabindex: 0, 'aria-label': '最小调用示例参数'}, text),
    component.metadata.name === 'Button'
      ? paragraph('业务动作标识请替换为应用实际授权的值。') : null
  ]);
}

async function start() {
  const response = await fetch('../builtin-components/catalog.json');
  if (!response.ok) throw new Error('组件目录加载失败');
  const {groups} = await response.json();
  const all = Object.values(groups).flat();
  const button = all.find(component => component.metadata.component_id === 'basic.button');
  const readComponent = () => all.find(component =>
    component.metadata.component_id === new URLSearchParams(location.search).get('component')) || button;
  let selected = readComponent();
  let active = 'agent';
  const openGroups = new Set([selected.metadata.sub_category, '数据录入']);
  document.querySelector('#search-icon').append(I('search'));

  function renderDirectory() {
    const query = search.value.trim().toLocaleLowerCase();
    const matches = component => [component.metadata.component_id, component.metadata.name, component.metadata.display_name]
      .some(text => text.toLocaleLowerCase().includes(query));
    const filtered = Object.entries(groups).map(([name, entries]) => [name, entries.filter(matches)])
      .filter(([, entries]) => entries.length);
    document.querySelector('#component-count').textContent = filtered.reduce((count, [, entries]) => count + entries.length, 0) + ' 个组件';

    directory.replaceChildren(...filtered.map(([name, entries]) => {
      const category = el('details.category', {open: Boolean(query || openGroups.has(name))}, [
        el('summary', {}, [I('down'), name, el('span.category-count', {}, String(entries.length))]),
        ...entries.map(component => {
          const {component_id: id, name: english, display_name: display} = component.metadata;
          const href = '?component=' + encodeURIComponent(id);
          return el('a.component-link', {
            href, 'aria-current': component === selected ? 'page' : null,
            onclick(event) {
              if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
              event.preventDefault();
              if (selected === component) return;
              history.pushState(null, '', href);
              selectComponent(component);
            }
          }, [el('span', {}, display), code(english)]);
        })
      ]);
      category.querySelector('summary').addEventListener('click', () => {
        if (query) return;
        if (category.open) openGroups.delete(name);
        else openGroups.add(name);
      });
      return category;
    }));
    if (!filtered.length) directory.append(el('p.empty', {role: 'status'}, '未找到匹配的组件。'));
  }

  function renderDetail() {
    const {metadata, ai_metadata: ai} = selected;
    const fields = declaredFields(selected);
    const use = ai.selection_rules?.description || ai.use_cases?.[0];
    const header = el('header.component-header', {}, [
      el('h1', {}, [metadata.display_name, el('span', {}, metadata.name)]),
      el('div.identity', {}, [code(metadata.component_id), metadata.version, '·', metadata.sub_category]),
      el('p', {}, metadata.description),
      use ? el('div.usage', {}, [el('strong', {}, '选用条件'), use]) : null
    ]);
    const doc = el('div.doc-column', {id: 'content'});
    const tabbar = el('nav.page-tabs', {'aria-label': '详情内容'}, screens.map(([id, label]) =>
      el('button', {
        type: 'button', 'aria-controls': 'content', 'aria-pressed': String(active === id),
        onclick(event) {
          active = id;
          tabbar.querySelectorAll('button').forEach(button => {
            button.setAttribute('aria-pressed', String(button === event.currentTarget));
          });
          renderContent();
        }
      }, label)
    ));
    function renderContent() {
      const content = active === 'agent' ? [agentSection(fields, selected), eventSection(selected)]
        : active === 'properties' ? [allProperties(fields)] : [eventSection(selected)];
      doc.replaceChildren(...content);
    }
    renderContent();

    const demo = demoConfiguration(selected);
    main.replaceChildren(header, tabbar, el('div.reference-grid', {}, [
      doc,
      el('aside.example-column', {'aria-label': '预览与调用示例'}, [
        previewCard(selected, demo), exampleCard(selected, fields, demo)
      ])
    ]));
    document.title = metadata.display_name + ' · 内置组件库 · Agent 调用';
  }

  function selectComponent(component) {
    selected = component;
    active = 'agent';
    openGroups.add(component.metadata.sub_category);
    renderDirectory();
    renderDetail();
    window.scrollTo(0, 0);
    main.tabIndex = -1;
    main.focus({preventScroll: true});
  }

  search.addEventListener('input', renderDirectory);
  window.addEventListener('popstate', () => selectComponent(readComponent()));
  renderDirectory();
  renderDetail();
}

start().catch(error => {
  const loading = document.querySelector('#loading');
  if (loading) loading.textContent = '组件目录加载失败，请刷新页面重试。';
  console.error(error);
});
