import {el} from '../../app/js/core.js?v=mx8rdqrp-106';

const groups = [
  ['basic', '基础属性'],
  ['data', '数据属性'],
  ['interaction', '交互属性'],
  ['appearance', '外观属性'],
  ['layout', '布局属性'],
  ['advanced', '高级属性']
];

const foldTitles = {
  appearance: '自由样式（留空跟随主题）',
  layout: '尺寸与间距（自由盒模型）',
  advanced: 'DOM 挂载与扩展样式'
};

const accessMeta = {
  Allow: ['AI 允许', 'tag-allow'],
  Restricted: ['AI 受限', 'tag-restricted'],
  'Runtime Only': ['仅运行时', 'tag-runtime'],
  Deny: ['AI 禁止', 'tag-deny']
};

const nestedLabels = {
  key: '键', id: '编号', label: '名称', title: '标题', subtitle: '副标题', description: '说明',
  componentId: '组件', props: '组件配置', required: '必填', readOnly: '只读',
  disabled: '禁用', targetId: '目标锚点', actionId: '动作标识', content: '内容', children: '子节点',
  editorType: '编辑控件类型', sortable: '允许排序', value: '值', src: '资源地址', alt: '替代文字',
  time: '时间', status: '状态', minDate: '最早日期', maxDate: '最晚日期',
  placeholder: '占位提示', text: '文本', tone: '色调', mode: '模式', format: '格式',
  width: '宽度', align: '对齐', span: '跨列数', icon: '图标', badge: '角标', tag: '标签',
  allowClear: '允许清空', page: '页码', pageSize: '每页数量', total: '总数',
  name: '名称', date: '日期', fields: '字段列表', options: '候选项', danger: '危险操作'
};

const optionTitles = {
  primary: '主样式 (primary)', default: '默认 (default)', dashed: '虚线 (dashed)',
  text: '纯文本 (text)', link: '链接 (link)', subtle: '柔和浅底 (subtle)',
  solid: '实心填充 (solid)', outlined: '描边 (outlined)', elevated: '悬浮投影 (elevated)',
  filled: '浅底填充 (filled)', borderless: '无边框 (borderless)', ghost: '透明无框 (ghost)',
  light: '浅色 (light)', dark: '深色 (dark)',
  small: '小 (small)', medium: '中 (medium)', large: '大 (large)',
  none: '无 (none)', xs: '极小 (xs)', sm: '小 (sm)', md: '中 (md)', lg: '大 (lg)',
  circle: '圆形 (circle)', round: '胶囊圆角 (round)', square: '方形 (square)',
  line: '线条型 (line)', card: '卡片型 (card)', pill: '胶囊分段 (pill)',
  dot: '圆点型 (dot)', navigation: '导航条型 (navigation)', dashboard: '仪表盘 (dashboard)',
  divided: '分割线行 (divided)', plain: '纯文本/极简 (plain)', markdown: 'Markdown', code: '代码块 (code)',
  compact: '紧凑 (compact)', comfortable: '舒展 (comfortable)',
  h1: '一级标题 (h1)', h2: '二级标题 (h2)', h3: '三级标题 (h3)', h4: '四级标题 (h4)',
  body: '正文 (body)', caption: '辅助小字 (caption)', quote: '引用块 (quote)',
  neutral: '中性 (neutral)', info: '信息 (info)', success: '成功 (success)',
  warning: '警告 (warning)', danger: '危险/错误 (danger)', error: '失败/错误 (error)',
  brand: '品牌色 (brand)', accent: '强调色 (accent)', processing: '处理中 (processing)',
  secondary: '次要文本 (secondary)', loading: '加载中 (loading)',
  running: '运行中 (running)', paused: '已暂停 (paused)',
  up: '上升 ↑ (up)', down: '下降 ↓ (down)',
  auto: '自动判断 (auto)', positive: '正向积极 (positive)', negative: '负向警示 (negative)',
  start: '起始/靠左 (start)', center: '居中 (center)', end: '末尾/靠右 (end)',
  left: '靠左 (left)', right: '靠右 (right)', alternate: '左右交替 (alternate)',
  top: '顶部 (top)', bottom: '底部 (bottom)',
  topStart: '左上 (topStart)', topEnd: '右上 (topEnd)',
  bottomStart: '左下 (bottomStart)', bottomEnd: '右下 (bottomEnd)',
  spaceBetween: '两端对齐 (spaceBetween)', spaceAround: '均匀分布 (spaceAround)',
  stretch: '拉伸占满 (stretch)', baseline: '基线对齐 (baseline)',
  row: '横向排列 (row)', column: '纵向排列 (column)',
  rowReverse: '横向反向 (rowReverse)', columnReverse: '纵向反向 (columnReverse)',
  horizontal: '水平横向 (horizontal)', vertical: '垂直纵向 (vertical)', inline: '行内内嵌 (inline)',
  action: '执行业务动作 (action)', navigate: '跳转链接 (navigate)',
  submit: '提交表单 (submit)', reset: '重置表单 (reset)',
  _self: '当前页 (_self)', _blank: '新标签页 (_blank)',
  click: '点击触发 (click)', hover: '悬停触发 (hover)', focus: '聚焦触发 (focus)',
  onSubmit: '提交时校验 (onSubmit)', onBlur: '失焦时校验 (onBlur)', onChange: '变更即校验 (onChange)',
  date: '单日 (date)', range: '起止范围 (range)', month: '月份 (month)',
  year: '年份 (year)', week: '按周 (week)', agenda: '日程列表 (agenda)', time: '单时间点 (time)',
  single: '单选/单项 (single)', multiple: '多选 (multiple)', group: '多选项组 (group)',
  checkbox: '复选框联动 (checkbox)', cell: '单元格即改 (cell)',
  grouped: '分组表单 (grouped)', steps: '分步向导 (steps)',
  numbered: '完整页码 (numbered)', simple: '极简翻页 (simple)', cursor: '游标上下页 (cursor)',
  count: '数字计数 (count)', status: '语义状态点 (status)',
  determinate: '确定百分比 (determinate)', indeterminate: '不确定循环等待 (indeterminate)',
  contain: '完整包含 (contain)', cover: '裁切铺满 (cover)', fill: '拉伸填充 (fill)', scaleDown: '缩小适应 (scaleDown)',
  dotted: '点状线 (dotted)',
  normal: '常规 400 (normal)', semibold: '半粗 600 (semibold)', bold: '加粗 700 (bold)',
  password: '密码 (password)', email: '邮箱 (email)', tel: '手机号/电话 (tel)', url: '网址 (url)', search: '搜索词 (search)',
  picture: '缩略图列表 (picture)', pictureCard: '照片墙网格 (pictureCard)',
  avatarText: '头像加段落 (avatarText)', table: '数据表格 (table)',
  star: '星形 (star)', heart: '爱心 (heart)', thumb: '点赞 (thumb)',
  asc: '时间正序 (asc)', desc: '时间倒序 (desc)',
  header: '整行标题可点 (header)', icon: '仅箭头图标可点 (icon)', disabled: '禁止折叠 (disabled)'
};

const iconChoices = [
  ['', '无图标'], ['check', '勾选 (check)'], ['plus', '添加 (plus)'], ['search', '搜索 (search)'],
  ['right', '向右 (right)'], ['left', '向左 (left)'], ['up', '向上 (up)'], ['down', '向下 (down)'],
  ['refresh', '刷新 (refresh)'], ['link', '链接 (link)'], ['layers', '图层 (layers)'],
  ['book', '文档 (book)'], ['help', '说明 (help)']
];

const dateInputs = {date: 'date', DateValue: 'date', TimeValue: 'time', YearMonth: 'month'};
const numberTypes = new Set(['int', 'number', 'NumberOrRange']);
const colorPattern = /^#[0-9a-f]{6}$/i;

function isUnset(value) {
  return value === undefined || value === null || value === '';
}

function row(field, content, id) {
  const isProp = typeof field === 'object' && field !== null;
  const labelText = isProp ? field.label : String(field);
  const hint = isProp ? field.description : null;
  const badges = [];
  if (isProp && field.name) badges.push(el('code.setting-prop-key', {}, field.name));
  if (isProp && field.required) badges.push(el('span.tag.setting-tag.tag-req', {}, '必填'));
  if (isProp && field.ai_access?.access) {
    const [text, cls] = accessMeta[field.ai_access.access] || [field.ai_access.access, ''];
    badges.push(el('span.tag.setting-tag.' + cls, {title: field.ai_access.constraints || ''}, text));
  }
  return el('div.setting-row', {}, [
    el('div.setting-copy', {}, [
      el('div.setting-title-line', {}, [
        id ? el('label', {for: id}, labelText) : el('strong', {}, labelText),
        ...badges
      ]),
      hint ? el('p.setting-hint', {}, hint) : null
    ]),
    el('div.setting-value', {}, content)
  ]);
}

function scalarEditor(field, id, value, change) {
  if (field.control === '图标选择器') {
    const choices = iconChoices.some(([k]) => k === (value ?? ''))
      ? iconChoices
      : [...iconChoices, [value, value]];
    const select = el('select.in', {
      id,
      onchange: event => change(event.currentTarget.value)
    }, choices.filter(([k], idx) => !(field.required && idx === 0)).map(([k, label]) => el('option', {value: k}, label)));
    select.value = value ?? (field.required ? 'check' : '');
    return {element: select, id};
  }

  if (field.enum?.length) {
    const allowEmpty = !field.required && !Object.hasOwn(field, 'default');
    const options = [
      ...(allowEmpty ? [el('option', {value: ''}, '跟随主题 / 未设置')] : []),
      ...field.enum.map(option => el('option', {value: option}, optionTitles[option] || option))
    ];
    const select = el('select.in', {
      id,
      onchange: event => {
        const next = event.currentTarget.value;
        change(allowEmpty && next === '' ? null : next);
      }
    }, options);
    select.value = value ?? (allowEmpty ? '' : field.enum[0]);
    return {element: select, id};
  }

  if (field.type === 'boolean' || typeof value === 'boolean') {
    const initial = Boolean(value);
    const state = el('span', {}, initial ? '开启' : '关闭');
    const input = el('input', {
      id, type: 'checkbox', checked: initial,
      onchange: event => {
        state.textContent = event.currentTarget.checked ? '开启' : '关闭';
        change(event.currentTarget.checked);
      }
    });
    return {element: el('div.setting-check', {}, [input, state]), id};
  }

  if (field.type === 'Color') {
    const validColor = typeof value === 'string' && colorPattern.test(value);
    const code = el('code', {}, validColor ? value.toUpperCase() : '跟随主题');
    const input = el('input', {
      id, type: 'color', value: validColor ? value : '#3e63dd',
      oninput: event => {
        const next = event.currentTarget.value;
        code.textContent = next.toUpperCase();
        reset.disabled = false;
        change(next);
      }
    });
    const reset = el('button.btn.s', {
      type: 'button',
      disabled: !validColor,
      onclick: () => {
        code.textContent = '跟随主题';
        reset.disabled = true;
        change(null);
      }
    }, '恢复');
    return {element: el('div.setting-inline.setting-color', {}, [input, code, reset]), id};
  }

  const isNumber = (typeof value === 'number' || numberTypes.has(field.type)) && !Array.isArray(value);
  const type = isNumber ? 'number' : dateInputs[field.type] || 'text';
  let current = value;
  const placeholder = field.tier === 'free_style'
    ? '跟随主题'
    : (field.placeholder || (field.required ? '必填' : '未设置'));
  const input = el('input.in', {
    id, type,
    value: Array.isArray(value) ? value.join(' ~ ') : (value ?? ''),
    placeholder,
    required: Boolean(field.required),
    ...(isNumber ? {step: field.type === 'int' ? 1 : 'any'} : {}),
    oninput: event => {
      const target = event.currentTarget;
      if (!target.validity.valid) return;
      if (isNumber) {
        if (target.value === '') {
          if (field.required) return;
          current = null;
          change(null);
          return;
        }
        current = target.valueAsNumber;
        change(current);
      } else {
        current = target.value || (type === 'text' && field.required ? '' : (target.value === '' ? (field.tier === 'free_style' ? null : '') : target.value));
        change(current);
      }
    },
    onblur: event => {
      event.currentTarget.value = current ?? '';
    }
  });
  return {
    element: field.unit ? el('div.setting-inline', {}, [input, el('span', {}, field.unit)]) : input,
    id
  };
}

function fieldEditor(field, path, value, change) {
  if (value && typeof value === 'object') {
    const isList = Array.isArray(value);
    const count = isList ? value.length : Object.keys(value).length;
    const summary = isList ? '展开编辑 ' + count + ' 项' : (count ? '展开配置（' + count + ' 个字段）' : '空对象 {}');
    const content = Object.entries(value).map(([key, child]) => {
      const label = isList
        ? (child?.label || child?.title || child?.name || '第 ' + (Number(key) + 1) + ' 项')
        : (nestedLabels[key] || key);
      const itemType = isList ? field.type?.replace(/\[(?:\d+)?\]$/, '') : null;
      const item = fieldEditor({type: itemType}, path + '-' + key, child, next => {
        value[key] = next;
        change(value);
      });
      return row(label, item.element, item.id);
    });
    return {
      element: el('details.setting-details', {}, [
        el('summary', {}, summary),
        el('div.setting-nested', {}, content.length ? content : [el('span.muted', {}, '暂无条目')])
      ])
    };
  }
  if ((field.type?.endsWith('[]') || field.type === 'Record' || field.type === 'object' || field.type === 'Action' || field.type === 'ImageRef') && isUnset(value)) {
    return {element: el('span.muted', {}, '未配置（可在组件模板中传入 JSON）')};
  }
  return scalarEditor(field, path, value, change);
}

function isFieldVisible(field, config) {
  const cond = field.visible_when;
  if (!cond) return true;
  if (cond === '已选择图标') return Boolean(config.icon);
  const match = cond.match(/^(\w+)\s*=\s*(\w+)$/);
  if (match) {
    const [, key, expected] = match;
    const actual = config[key];
    if (expected === 'true') return Boolean(actual) === true;
    if (expected === 'false') return Boolean(actual) === false;
    return String(actual ?? '') === expected;
  }
  return true;
}

export function renderSettings(component, preview) {
  const rowEntries = [];

  function syncVisibility() {
    for (const entry of rowEntries) {
      entry.node.hidden = !isFieldVisible(entry.field, preview.configuration);
    }
  }

  function buildRow(field) {
    const editor = fieldEditor(
      field,
      'setting-' + component.metadata.name + '-' + field.name,
      preview.configuration[field.name],
      value => {
        if (value === null || value === undefined) delete preview.configuration[field.name];
        else preview.configuration[field.name] = value;
        syncVisibility();
        preview.update(field.name);
      }
    );
    const node = row(field, editor.element, editor.id);
    rowEntries.push({field, node});
    return node;
  }

  const sections = groups.flatMap(([group, label]) => {
    const allFields = Object.values(component.props_schema[group] || {});
    if (!allFields.length) return [];

    const coreFields = allFields.filter(f => f.tier !== 'free_style' && f.tier !== 'advanced_ext');
    const foldedFields = allFields.filter(f => f.tier === 'free_style' || f.tier === 'advanced_ext');

    const children = coreFields.map(buildRow);

    if (foldedFields.length) {
      const foldedRows = foldedFields.map(buildRow);
      const foldTitle = foldTitles[group] || '更多配置';
      children.push(el('details.button-appearance', {open: coreFields.length === 0 && group !== 'advanced'}, [
        el('summary', {}, [foldTitle, el('small.fold-count', {}, foldedFields.length + ' 项')]),
        ...foldedRows
      ]));
    }

    return [el('section.section', {}, [
      el('h2.panel-title', {}, [label, el('small', {}, allFields.length + ' 项')]),
      ...children
    ])];
  });

  syncVisibility();

  return el('div.settings', {}, [
    el('div.settings-banner', {}, [
      el('h2.panel-title', {}, [
        component.metadata.display_name + ' · 属性配置',
        el('small', {}, '用于构建自定义组件并交由 AI 动态传参')
      ]),
      el('p.setting-hint', {}, '用户可在构建组件时预设固定值与自由样式；标记为「AI 允许 / 受限」的属性支持大模型在对话运行时动态生成。子组件嵌套关系请在「组合定义」页签查看。')
    ]),
    ...sections
  ]);
}
