import {copyText, el, I, logo, NAV, seg, table, tabs} from '../../app/js/core.js?v=mx8rdqrp-135';
import '../../app/js/pages/builtin.js';
import {renderDefinition} from '../builtin-components/definition.mjs';
import {createPreview} from '../builtin-components/preview.mjs';
import {renderSettings} from '../builtin-components/settings.mjs';

const modules = [
  ['metadata', '基本信息'],
  ['props_schema', '外观配置'],
  ['ai_metadata', 'AI 使用说明'],
  ['contract', '数据']
];
const builtInLink = id => '../#/builtin' + (id ? '/' + encodeURIComponent(id) : '');
const title = text => el('h2.panel-title', {}, text);
const note = text => el('p.design-sub', {}, text);
const code = text => el('code', {}, text);
const column = (key, label, render) => ({key, label, render});

function disclosure(label, child) {
  return el('details.design-section.section', {}, [el('summary.sm', {}, label), child]);
}

function mountNav() {
  $('nav').replaceChildren(
    el('a.brand', {href: '../#/home', 'aria-label': '回到首页'}, [
      logo(), el('div', {}, [el('b', {}, '智能交互助手'), el('small', {}, '配置端')])
    ]),
    ...NAV.flatMap(group => [
      el('div.tp', {}, group.label),
      ...group.kids.map(([route, label, icon]) => el('a.tc' + (route === 'builtin' ? '.on' : ''), {
        href: route === 'builtin' ? './' : '../#/' + route,
        'aria-current': route === 'builtin' ? 'page' : null
      }, [I(icon), label]))
    ])
  );
}

function renderOverview(component, source) {
  const {metadata: info, assessment = {}} = component;
  const fields = items => el('dl.catalog-info.design-overview-fields', {}, items.flatMap(([label, value]) =>
    value ? [el('dt', {}, label), el('dd', {}, value)] : []));
  const tags = info.tags?.length ? info.tags.join('、') : null;

  return el('div', {}, [
    title('组件定位'),
    fields([
      ['构建角色', assessment.decision || info.category],
      ['适用场景', assessment.scenario || info.description]
    ]),
    disclosure('组件元数据', fields([
      ['目录分组', info.sub_category],
      ['标签', tags],
      ['可复用能力', assessment.existing],
      ['规范版本', info.schema_version ? code(info.schema_version) : null],
      ['组件状态', info.status],
      ['定义规范', source?.url ? el('a', {href: source.url, target: '_blank', rel: 'noopener'}, source.title || '查看规范') : null]
    ]))
  ]);
}

function coreInputs(component) {
  const props = Object.assign({}, ...Object.values(component.props_schema));
  return (component.runtime_schema.inputs || []).map(field => ({...field, ...(props[field.name] || {})}));
}

function isModelInput(field) {
  return ['Allow', 'Restricted'].includes(field.ai_access?.access);
}

function inputType(field) {
  if (Array.isArray(field.enum)) return {type: 'string', enum: field.enum};
  const type = field.type || field.schema;
  const simple = {string: 'string', Url: 'string', date: 'string', boolean: 'boolean', number: 'number', int: 'integer', Record: 'object'};
  if (type === 'date') return {type: 'string', format: 'date'};
  if (simple[type]) return {type: simple[type]};
  if (String(type).endsWith('[]')) return {type: 'array', description: field.description || type};
  return {description: [type, field.description].filter(Boolean).join('。')};
}

function paramsSchema(component) {
  const inputs = coreInputs(component).filter(isModelInput);
  return {
    type: 'object',
    properties: Object.fromEntries(inputs.map(field => [
      field.name,
      {...inputType(field), ...(field.ai_access?.constraints && {description: field.ai_access.constraints})}
    ])),
    required: inputs.filter(field => field.required).map(field => field.name),
    additionalProperties: false
  };
}

function formValuesSchema(refs) {
  const fields = refs.fields || [];
  return {
    type: 'object',
    properties: Object.fromEntries(fields.map(({componentId, props}) => [
      props.name, {type: 'string', ...(componentId === 'DatePicker' && {format: 'date'})}
    ])),
    required: fields.filter(ref => ref.props.required).map(ref => ref.props.name),
    additionalProperties: false
  };
}

function schemaBlock(label, value) {
  const content = JSON.stringify(value, null, 2);
  return el('section.design-schema.section', {}, [
    el('div.design-heading', {}, [
      title(label), el('button.btn.s', {type: 'button', onclick: () => copyText(content)}, '复制')
    ]),
    el('pre', {tabindex: 0, 'aria-label': label}, content)
  ]);
}

function filteredSettings(component, preview, groups, {exclude = [], heading, description} = {}) {
  const props_schema = Object.fromEntries(groups.map(group => [group, Object.fromEntries(
    Object.entries(component.props_schema[group] || {}).filter(([key, field]) => !exclude.includes(field.name || key))
  )]));
  if (!Object.values(props_schema).some(fields => Object.keys(fields).length)) return null;
  const settings = renderSettings({...component, props_schema}, preview);
  const banner = settings.querySelector('.settings-banner');
  if (heading) banner.replaceChildren(title(heading), note(description));
  else banner.remove();
  return settings;
}

function renderContract(component, source, preview, refs, updateFormPreview) {
  const fields = coreInputs(component);
  const model = fields.filter(isModelInput);
  const runtime = fields.filter(field => !isModelInput(field));
  const formCore = ['title', 'description', 'fields', 'initialValues'];
  const featured = refs ? model.filter(field => formCore.includes(field.name)) : model.slice(0, 5);
  const more = model.filter(field => !featured.includes(field));
  const rows = (items, caption) => table([
    column('name', '字段', field => code(field.name)),
    column('schema', '类型', field => field.schema || field.type),
    column('required', '必填', field => field.required ? '是' : '否'),
    column('access', '来源与约束', field => field.ai_access?.constraints || field.description || '由应用或运行时提供')
  ], items, {dense: true, flush: true, caption});

  const settings = filteredSettings(component, preview, ['basic', 'data', 'interaction'], {
    exclude: refs ? ['fields'] : []
  });
  const editor = settings ? disclosure('配置基础、数据与交互属性', el('div', {}, [
    note('这里的设置会同步到右侧组件预览。'),
    settings
  ])) : null;
  const mode = component.composition_schema?.mode;
  const composition = mode === 'free' || mode === 'slots'
    ? disclosure('子组件与插槽', renderDefinition(component, 'composition_schema', source, preview))
    : null;

  return el('div', {}, [
    el('div.design-heading', {}, [
      title('展示参数'),
      el('div.row.design-head-actions', {}, [
        el('span.tag.blue', {}, code('params_schema')),
        editor ? el('button.btn.s', {type: 'button', onclick: () => {
          editor.open = true;
          editor.querySelector('summary').focus();
        }}, '预览参数配置') : null
      ])
    ]),
    note('这里列出核心输入中模型可填写的字段。实际取值由对话内容和应用授权决定。'),
    featured.length ? rows(featured, '展示参数') : note('当前组件的核心输入没有开放给模型的字段。'),
    more.length ? disclosure('查看其他模型字段', rows(more, '其他模型字段')) : null,
    runtime.length ? disclosure('查看宿主提供的核心字段', rows(runtime, '宿主字段')) : null,
    el('section.design-section.section', {}, [
      el('div.design-heading', {}, [title('回传字段'), refs ? el('span.tag.blue', {}, code('values_schema')) : null]),
      refs ? note('表单提交时触发 submit。下面是当前插槽示例中，用户填写后会回传的字段。')
        : note('事件载荷见下方事件定义。独立组件是否把事件送回 Agent，由接入应用决定。'),
      refs ? table([
        column('name', '字段', ref => code(ref.props.name)),
        column('source', '取值来源', ref => ref.props.label + ' · ' + ref.componentId),
        column('required', '必填', ref => ref.props.required ? '是' : '否')
      ], refs.fields || [], {dense: true, flush: true, caption: '提交结果'}) : null,
      disclosure('查看事件定义与载荷', renderDefinition(component, 'event_schema', source, preview))
    ]),
    editor,
    refs ? renderFormComposition(component, refs, updateFormPreview) : null,
    composition
  ]);
}

const sampleFormFields = {
  Input: {label: '联系信息', placeholder: '请输入联系信息'},
  DatePicker: {label: '备选日期'}
};

function renderFormComposition(component, refs, apply) {
  const {slots} = component.composition_schema;
  const fieldSlot = slots.find(slot => slot.slot_id === 'fields');
  const type = el('select.in.s', {'aria-label': '选择新增表单项'}, [
    el('option', {value: 'Input'}, 'Input 输入框'),
    el('option', {value: 'DatePicker'}, 'DatePicker 日期选择器')
  ]);
  const add = el('button.btn.s.p', {type: 'button', onclick: () => {
    let suffix = 1;
    const prefix = type.value === 'Input' ? 'contact' : 'alternate_date';
    while (refs.fields.some(ref => ref.props.name === prefix + '_' + suffix)) suffix++;
    refs.fields.push({componentId: type.value, props: {name: prefix + '_' + suffix, ...sampleFormFields[type.value]}});
    apply('slot-add');
  }, id: 'slot-add'}, '添加表单项');
  const fieldControls = refs.fields.map((ref, index) => {
    const label = ref.props.label;
    return el('li.design-slot-row', {}, [
      el('span', {}, [label, ' ', code(ref.componentId + ' · ' + ref.props.name)]),
      el('div.row', {}, [
        ...[['上移', index - 1], ['下移', index + 1]].map(([name, target]) => el('button.btn.s', {
          type: 'button', 'aria-label': name + label,
          disabled: target < 0 || target >= refs.fields.length,
          onclick: () => {
            [refs.fields[index], refs.fields[target]] = [refs.fields[target], refs.fields[index]];
            apply('slot-add');
          }
        }, name)),
        el('button.btn.s', {
          type: 'button', 'aria-label': '移除' + label, disabled: refs.fields.length <= (fieldSlot.min_children ?? 1),
          onclick: () => { refs.fields.splice(index, 1); apply('slot-add'); }
        }, '移除')
      ])
    ]);
  });
  return el('section.design-section', {}, [
    title('组件结构'),
    note('以预约表单为例。调整表单项后，右侧预览和提交字段会同步更新。'),
    el('div.design-slot', {}, [
      el('h3.design-slot-title', {}, [fieldSlot.name, ' ', code('fields')]),
      el('ul.design-preview-fields', {}, fieldControls),
      el('div.row.design-compose-actions', {}, [type, add])
    ]),
    el('div.design-slot', {}, [
      el('h3.design-slot-title', {}, ['底部操作插槽 ', code('footer')]),
      el('div.design-slot-row', {}, [('提交按钮 '), code(refs.footer.componentId + ' · submit')])
    ])
  ]);
}

const $ = id => document.getElementById(id);
const hrefFor = id => '?' + new URLSearchParams({component: id});

async function start() {
  const response = await fetch('../builtin-components/catalog.json');
  if (!response.ok) throw new Error('目录加载失败');
  const {groups, source} = await response.json();
  const categories = Object.keys(groups);
  const entries = Object.values(groups).flat();
  const byId = new Map(entries.flatMap(entry => [[entry.metadata.component_id, entry], [entry.metadata.name, entry]]));
  const getComponent = () => byId.get(new URLSearchParams(location.search).get('component')) || byId.get('Form');
  const input = $('search');
  const groupList = $('groups');
  const directory = groupList.closest('.directory');
  const directoryToggle = $('directory-toggle');
  const detail = $('definition');
  const tabbar = $('tabbar');
  let component = getComponent();
  let active = 'contract';
  let previewMode = 'component';
  let refs;
  let preview;
  const expanded = new Set([component.metadata.sub_category]);
  const searchCollapsed = new Set();

  function setDirectoryOpen(open) {
    directory.classList.toggle('directory-open', open);
    directoryToggle.setAttribute('aria-expanded', String(open));
    directoryToggle.textContent = open ? '收起目录' : '展开目录';
  }

  function renderDirectory() {
    const term = input.value.trim().toLowerCase();
    const matches = entries.filter(({metadata}) =>
      [metadata.name, metadata.display_name, metadata.component_id].some(value => value.toLowerCase().includes(term)));
    const scrollTop = groupList.scrollTop;
    $('count').textContent = matches.length + ' 个组件';
    const children = categories.flatMap((group, index) => {
      const items = matches.filter(entry => entry.metadata.sub_category === group);
      if (!items.length) return [];
      const open = term ? !searchCollapsed.has(group) : expanded.has(group);
      const groupId = 'group-' + index;
      const heading = el('button.group-name', {
        type: 'button', 'aria-expanded': String(open), 'aria-controls': groupId,
        onclick: () => {
          const state = term ? searchCollapsed : expanded;
          if (state.has(group)) state.delete(group);
          else state.add(group);
          renderDirectory();
          document.querySelector('[aria-controls="' + groupId + '"]').focus({preventScroll: true});
        }
      }, [I(open ? 'down' : 'right'), group, el('small', {}, String(items.length))]);
      return [el('div', {}, [heading, el('div.items', {id: groupId, hidden: !open}, open ? items.map(entry => el('a.component-row', {
        href: hrefFor(entry.metadata.component_id), title: entry.metadata.display_name + ' ' + entry.metadata.name,
        'aria-current': entry === component ? 'page' : null,
        onclick: event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          if (entry === component) return;
          history.pushState(null, '', hrefFor(entry.metadata.component_id));
          selectComponent(entry, true);
          setDirectoryOpen(false);
        }
      }, [el('span', {}, entry.metadata.display_name), el('code', {}, entry.metadata.name)])) : [])])];
    });
    groupList.replaceChildren(...children);
    if (!matches.length) groupList.append(el('p.directory-empty', {}, '没有匹配的组件。'));
    groupList.scrollTop = scrollTop;
  }

  function renderTabs(focus = false) {
    const bar = tabs(modules, active, key => {
      if (active === key) return;
      active = key;
      renderTabs(true);
    });
    bar.setAttribute('aria-label', '组件定义');
    bar.querySelectorAll('[role="tab"]').forEach((button, index) => {
      const key = modules[index][0];
      button.id = 'tab-' + key;
      button.tabIndex = key === active ? 0 : -1;
      button.setAttribute('aria-controls', detail.id);
      button.addEventListener('keydown', event => {
        const targets = {ArrowLeft: (index + modules.length - 1) % modules.length,
          ArrowRight: (index + 1) % modules.length, Home: 0, End: modules.length - 1};
        if (!Object.hasOwn(targets, event.key)) return;
        event.preventDefault();
        active = modules[targets[event.key]][0];
        renderTabs(true);
      });
    });
    tabbar.replaceChildren(bar);
    detail.setAttribute('aria-labelledby', 'tab-' + active);
    if (active === 'metadata') {
      detail.replaceChildren(renderOverview(component, source));
    } else if (active === 'contract') {
      detail.replaceChildren(renderContract(component, source, preview, refs, updateFormPreview));
    } else if (active === 'props_schema') {
      const appearance = filteredSettings(component, preview, ['appearance', 'layout'], {
        heading: '外观配置', description: '设置样式、尺寸和间距。修改后可在右侧即时预览。'
      });
      detail.replaceChildren(...(appearance ? [appearance] : [title('外观配置'), note('当前组件没有单独的外观配置。')]));
    } else {
      detail.replaceChildren(renderDefinition(component, active, source, preview));
    }
    if (focus) bar.querySelector('[aria-selected="true"]').focus();
  }

  function renderPreview() {
    $('preview-mode').replaceChildren(seg([
      ['component', '组件预览'], ['schema', '调用协议']
    ], previewMode, next => {
      previewMode = next;
      renderPreview();
      $('preview-mode').querySelector('.on')?.focus();
    }, {small: true}));
    if (previewMode === 'component') {
      $('preview-content').replaceChildren(preview.element);
      return;
    }
    $('preview-content').replaceChildren(
      note('协议示例由目录定义和当前示例配置生成。'),
      schemaBlock('展示参数 params_schema', paramsSchema(component)),
      ...(refs ? [schemaBlock('回传字段 values_schema', formValuesSchema(refs))] : []),
      schemaBlock('事件载荷定义', (component.event_schema.events || []).map(event => ({
        event: event.name, payload: event.payload_schema
      })))
    );
  }

  function updateFormPreview(focusId) {
    preview.configuration.fields = refs.fields.map(({componentId, props}) => ({
      key: props.name, label: props.label, required: props.required, controlRef: {componentId, props}
    }));
    preview.configuration.submitLabel = refs.footer.props.label;
    preview.update('fields');
    renderTabs();
    renderPreview();
    if (focusId) $(focusId)?.focus();
  }

  function selectComponent(entry, focus = false) {
    component = entry;
    const tab = new URLSearchParams(location.search).get('tab');
    active = modules.some(([key]) => key === tab) ? tab : 'contract';
    previewMode = 'component';
    const {metadata} = component;
    detail.closest('.detail').classList.toggle('button-detail', metadata.name === 'Button');
    expanded.add(metadata.sub_category);
    document.title = metadata.display_name + ' · 内置组件库设计稿';
    $('back').href = builtInLink(metadata.component_id);
    const identity = [metadata.component_id, metadata.version, metadata.category].filter(Boolean).join(' · ');
    $('detail-header').replaceChildren(el('div.detail-header', {}, [
      el('h1.detail-title', {tabindex: -1}, [
        metadata.name + ' ' + metadata.display_name, el('span.tag.blue', {}, metadata.source)
      ]),
      el('p.detail-description', {}, [el('span.id', {}, identity)]),
      el('p.detail-description', {}, metadata.description)
    ]));
    preview = createPreview(component);
    refs = metadata.name === 'Form' ? structuredClone(component.composition_schema.default_composition) : null;
    renderDirectory();
    if (refs) updateFormPreview();
    else {
      renderTabs();
      renderPreview();
    }
    if (focus) {
      $('detail-header').querySelector('h1').focus({preventScroll: true});
      detail.closest('.builtin-work').scrollTop = 0;
    }
  }

  input.addEventListener('input', () => {
    searchCollapsed.clear();
    groupList.scrollTop = 0;
    renderDirectory();
    setDirectoryOpen(true);
  });
  directoryToggle.addEventListener('click', () => {
    setDirectoryOpen(!directory.classList.contains('directory-open'));
  });
  addEventListener('popstate', () => selectComponent(getComponent()));
  mountNav();
  $('back').prepend(I('left'));
  input.before(I('search'));
  $('catalog-status').hidden = true;
  detail.closest('.detail').hidden = false;
  selectComponent(component);
}

start().catch(error => {
  console.error(error);
  $('catalog-status').replaceChildren('组件目录加载失败。', el('button.btn', {
    type: 'button', onclick: () => location.reload()
  }, '重试'));
});
