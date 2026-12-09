export const categories = [
  '数据展示', '流程与进度', '选择与决策', '字段录入', '评分与反馈', '操作确认'
];

const groups = [
  [
    ['card', '详情卡', '用图片、正文和信息块展示一个对象。', ['Card', 'Descriptions', 'Tag'], '单个对象用详情卡。名称、时间、金额等成对信息用描述列表。'],
    ['card_list', '卡片列表', '用一组卡片展示推荐条目。', ['Card', 'Flex', 'Tag'], '每项需要图片、摘要或独立操作时用卡片列表。需要逐列比较时用数据表。'],
    ['compare', '对比卡', '并列展示各方案的优点、缺点和对比结论。', ['Card', 'Descriptions'], '展示少量方案的优缺点。需要用户选定一个方案时用方案比选卡。'],
    ['sources', '来源引用', '展示出处、摘要和可访问的来源链接。', ['Sources', 'Typography'], '用于说明回答的出处。优先展示来源标题和站点，摘要用于说明相关性。'],
    ['table', '数据表', '以表格展示结构化数据。', ['Table'], '用统一表头呈现多条记录。需要提交某一行时用表格单选。'],
    ['chart', '图表', '用折线图、柱状图或饼图呈现数据。', ['Ant Design Charts'], '折线展示趋势，柱状图比较类别，饼图展示占比。标明单位和数据分类。'],
    ['metrics', '统计指标卡', '展示关键数值和变化趋势。', ['Statistic', 'Card'], '突出数值和单位，有对比依据时再显示升降或变化量。']
  ],
  [
    ['timeline', '时间轴', '按顺序展示时间、节点和进度。', ['Timeline'], '用于事件记录、履约进度或日程。时间、事件名称和节点状态各自有明确含义。'],
    ['steps', '步骤指引', '展示按顺序执行的操作和提示。', ['Steps'], '用于指导用户完成有固定顺序的任务。每步标题写具体动作，补充操作位置或条件。']
  ],
  [
    ['clarify', '分组选择', '一次收集多组条件或偏好。', ['Radio', 'Checkbox', 'Form'], '每组对应一个条件并注明可选规则。只有一组选项时用单选／多选。'],
    ['options', '单选框／复选框', '从同一组选项中选择一项或多项。', ['Radio', 'Checkbox'], '互斥选项用单选框 Radio，允许同时选多项时用复选框 Checkbox。有选择上限时提前展示。'],
    ['rank', '优先级排序', '调整多个选项的优先顺序。', ['Button', 'Flex'], '需要完整排序时使用。提供明确的上移、下移操作，并说明排序方向。'],
    ['plans', '方案比选卡', '比较多个方案后选定一个。', ['Card', 'Radio'], '并列展示方案名称、价格和主要差异，推荐状态和当前选中状态分别表达。'],
    ['table_select', '表格单选', '根据各列信息选择一行。', ['Table', 'Radio'], '候选项有统一字段且只能选一条时使用。选中项通过行标识返回。'],
    ['checklist', '核对清单', '登记已经完成或确认的事项。', ['Checkbox'], '每项表示一个独立的核对事项。必须全部勾选时在清单旁标明。'],
    ['quick_reply', '快捷回复', '点击预设选项或填写自定义回复。', ['Suggestion', 'Input'], '用于对话中的简短跟进。需要接纳预设选项之外的答案时开启自由输入。']
  ],
  [
    ['form', '结构化表单', '通过带类型和校验规则的字段收集信息。', ['Form', 'Input', 'DatePicker'], '需要一次提交多种类型的信息时使用。标签长期可见，校验提示放到对应字段附近。'],
    ['number', '数值录入', '在设定范围内提供一个数值。', ['InputNumber', 'Slider'], '精确输入参考 InputNumber，滑块用于快速估值。清楚展示单位、范围和步长。'],
    ['date_range', '日期与日期范围', '选择单日或指定起止日期。', ['DatePicker'], '单日用日期选择，连续多天用范围选择。说明可选边界，提交值使用明确的日期格式。'],
    ['slot', '预约时段', '选择一个日期和时间段。', ['DatePicker', 'Radio'], '日期与时段分开呈现，适用于从给定窗口中预约。时段使用可辨认的起止时间。'],
    ['range', '数值区间', '在设定范围内提供两个端点。', ['Slider', 'InputNumber'], '同时收集下限和上限时使用。明确两端含义，精确输入时提供数值框。']
  ],
  [
    ['binary', '解决情况反馈', '记录是否解决用户的问题，并可补充原因。', ['Radio', 'Actions'], '在用户获得回答后询问是否解决。选择未解决时可展开原因。'],
    ['rating', '满意度评分', '收集 1 至 5 分的满意度。', ['Rate'], '用于单个体验维度。明确最低分和最高分代表的含义。'],
    ['matrix', '多维评分', '逐项收集多个维度的 1 至 5 分评分。', ['Form', 'Rate'], '多个独立维度用多行评分。每行显示维度名，各行保持同一量表。'],
    ['nps', '推荐意愿评分（NPS）', '收集 0 至 10 分的推荐意愿及原因。', ['Radio', 'Input'], '明确 0 分和 10 分的含义，按需提供选填原因。保持 0 至 10 的原始量表。']
  ],
  [
    ['confirm', '操作确认卡', '展示待确认的明细并记录确认动作。', ['Modal', 'Descriptions', 'Popconfirm'], '对话中先展示对象、关键参数与结果，再用具体动作作为确认按钮文案。局部轻量确认可参考 Popconfirm。']
  ]
];

const antDocs = {
  Card: 'card', Descriptions: 'descriptions', Tag: 'tag', Flex: 'flex',
  Typography: 'typography', Table: 'table', Statistic: 'statistic', Timeline: 'timeline',
  Steps: 'steps', Radio: 'radio', Checkbox: 'checkbox', Form: 'form', Button: 'button',
  Input: 'input', DatePicker: 'date-picker', InputNumber: 'input-number', Slider: 'slider',
  Rate: 'rate', Modal: 'modal', Popconfirm: 'popconfirm',
  Suggestion: 'https://x.ant.design/components/suggestion-cn/',
  Sources: 'https://x.ant.design/components/sources-cn/',
  Actions: 'https://x.ant.design/components/actions-cn/',
  'Ant Design Charts': 'https://ant-design-charts.antgroup.com/'
};

function antReference(name) {
  const doc = antDocs[name];
  return { name, url: doc.startsWith('https://') ? doc : `https://ant.design/components/${doc}-cn/` };
}

const previousNames = {
  card: '信息卡', card_list: '卡片组', sources: '引用列表', metrics: '指标卡', timeline: '时间线',
  options: '选项选择 单选／多选', plans: '方案比选', table_select: '表格选择', checklist: '勾选清单',
  number: '数值选择', date_range: '日期范围', slot: '时段选择', range: '区间选择',
  binary: '是非反馈', nps: '推荐意愿', confirm: '操作确认'
};

// Variants use existing schema fields and keep the component's renderer and submission contract.
export const previewVariants = {
  options: [
    { id: 'radio', label: '单选框 Radio', config: 'multiple = false（默认）', result: 'picked 数组，恰好 1 项',
      matches: sample => !sample.multiple,
      apply: sample => ({ ...sample, multiple: false, max: undefined, description: '请选择一个最关注的方面。' }) },
    { id: 'checkbox', label: '复选框 Checkbox', config: 'multiple = true，可设 max', result: 'picked 数组，1 项至 max 项（如设上限）',
      matches: sample => !!sample.multiple, apply: sample => sample }
  ],
  clarify: [
    { id: 'radio-groups', label: '分组单选 Radio.Group', config: '各组 groups[].multiple = false', result: '每个分组键对应一个文本值',
      matches: sample => sample.groups.every(group => !group.multiple), apply: sample => sample },
    { id: 'mixed-groups', label: '混合单选与复选', config: '按组设置 groups[].multiple', result: '单选组返回文本，复选组返回文本数组',
      apply: sample => ({ ...sample, groups: [...sample.groups, {
        key: 'priorities', label: '关注重点', multiple: true, options: ['价格', '上线速度', '售后服务']
      }] }) }
  ],
  date_range: [
    { id: 'date', label: '单日 DatePicker', config: 'single = true', result: 'start 与 end 为同一天',
      matches: sample => !!sample.single,
      apply: sample => ({ ...sample, single: true, default_end: undefined, title: '计划哪天出行？', description: '选择一个出发日期。' }) },
    { id: 'range', label: '日期范围 RangePicker', config: 'single = false（默认）', result: 'start 与 end 为所选起止日期',
      matches: sample => !sample.single, apply: sample => sample }
  ],
  chart: [
    { id: 'line', label: '折线图 Line', config: 'type = line', result: '展示数据随时间的变化' },
    { id: 'bar', label: '柱状图 Bar', config: 'type = bar', result: '展示不同类别的数值对比' },
    { id: 'pie', label: '饼图 Pie', config: 'type = pie', result: '展示各部分的占比' }
  ].map(variant => ({
    ...variant,
    matches: sample => sample.type === variant.id,
    apply: (sample, templates) => {
      if (variant.id === sample.type) return sample;
      if (variant.id === 'bar') return {
        ...sample, title: '各渠道订单量', type: 'bar', unit: '单', note: '',
        categories: ['官网', '小程序', '线下'], series: [{ name: '订单量', values: [42, 57, 26] }]
      };
      return templates.find(template => template.sample.type === variant.id)?.sample || { ...sample, type: variant.id };
    }
  })),
  form: [
    { id: 'contact', label: '文本与联系方式', config: 'fields[].type = text / textarea / phone / email', result: '各字段提交文本',
      matches: () => true,
      apply: sample => ({
        ...sample,
        fields: sample.fields.some(field => field.type === 'email') || sample.fields.length >= 4 ? sample.fields
          : [...sample.fields, { key: 'email', label: '电子邮箱', type: 'email', placeholder: 'name@example.com' }]
      }) },
    { id: 'number-boolean', label: '数字与布尔值', config: 'fields[].type = int / float / boolean', result: '已填写的字段提交数值或布尔值',
      apply: sample => ({
        ...sample, title: '登记采购数量', description: '填写数量、预算及是否需要发票。',
        fields: [
          { key: 'quantity', label: '数量', type: 'int', required: true },
          { key: 'budget', label: '预算（元）', type: 'float' },
          { key: 'invoice', label: '需要发票', type: 'boolean' }
        ]
      }) },
    { id: 'form-date', label: '表单日期字段', config: 'fields[].type = date', result: '日期字段提交 YYYY-MM-DD 文本',
      apply: sample => ({
        ...sample, title: '登记联系日期', description: '填写联系人和方便联系的日期。',
        fields: [
          { key: 'contact', label: '联系人', type: 'text', required: true },
          { key: 'date', label: '联系日期', type: 'date', required: true }
        ]
      }) }
  ],
  quick_reply: [
    { id: 'preset', label: '预设选项', config: 'allow_text = false 或省略', result: 'answer 为所选项，typed = false',
      matches: sample => !sample.allow_text,
      apply: sample => ({ ...sample, allow_text: false, placeholder: undefined, description: '从下列选项中选择。' }) },
    { id: 'free-text', label: '预设选项＋自由输入', config: 'allow_text = true，可设 placeholder', result: 'answer 为答案，typed 标识是否手动输入',
      matches: sample => !!sample.allow_text, apply: sample => sample }
  ]
};

export function buildCatalog(components) {
  const byRenderer = new Map();
  for (const component of components.filter(item => item.source === '内置')) {
    const templates = byRenderer.get(component.renderer) || [];
    templates.push(component);
    byRenderer.set(component.renderer, templates);
  }
  return groups.flatMap((group, index) =>
    group.map(([renderer, name, description, references, usage]) => ({
      renderer, name, description, usage, category: categories[index],
      references: references.map(antReference), previousName: previousNames[renderer] || name,
      variants: previewVariants[renderer] || [],
      templates: byRenderer.get(renderer) || []
    })).filter(entry => entry.templates.length)
  );
}

const labels = {
  title: '标题', subtitle: '副标题', description: '说明', image: '图片地址', blocks: '内容块',
  actions: '操作按钮', type: '类型', text: '正文', items: '条目', label: '标签',
  value: '值', url: '链接地址', name: '名称', payload: '工具入参', confirm: '是否二次确认',
  desc: '条目说明', meta: '补充信息', tags: '标签列表', options: '选项列表', summary: '摘要',
  pros: '优点', cons: '缺点', verdict: '对比结论', site: '来源站点', snippet: '引用摘要', date: '日期',
  columns: '列头', rows: '数据行', note: '备注', unit: '单位', categories: '数据分类',
  series: '数据系列', values: '数值列表', delta: '变化量', trend: '趋势', time: '时间',
  status: '节点状态', steps: '步骤列表', tip: '步骤提示', groups: '选项分组', key: '标识键',
  multiple: '是否多选', default: '初始值', min: '下限', max: '上限', recommend: '推荐方案',
  price: '价格', features: '特点列表', badge: '角标', cells: '单元格列表', days: '候选日期',
  slots: '候选时段', require_all: '是否须全部勾选', allow_text: '允许手动输入',
  placeholder: '占位提示', fields: '表单字段', required: '是否必填', max_length: '输入长度上限',
  step: '步长', single: '单日模式', start_label: '开始日期标签', end_label: '结束日期标签',
  default_start: '默认开始日期', default_end: '默认结束日期', max_days: '最多可选天数',
  default_from: '默认下限', default_to: '默认上限', confirm_text: '确认按钮文案',
  yes: '肯定按钮文案', no: '否定按钮文案', reasons: '否定原因选项', low: '低分文案',
  high: '高分文案', dimensions: '评分维度', ask_reason: '显示原因输入框', reason_label: '原因输入标签',
  picked: '所选项', order: '排序结果', day: '所选日期', slot: '所选时段',
  checked: '勾选项标识', answer: '回答', typed: '是否为手动输入', start: '开始日期',
  end: '结束日期', from: '所选下限', to: '所选上限', resolved: '是否解决', reason: '原因',
  score: '分数', scores: '各维度评分', submit: '提交按钮文案', skip: '跳过按钮文案'
};
const specificLabels = {
  'card.actions[].name': '工具名称',
  'card_list.items[].actions[].name': '工具名称',
  'actions[].type': '动作类型',
  'options.max': '最多可选项数',
  'date_range.min': '最早可选日期',
  'date_range.max': '最晚可选日期',
  'confirm.rows': '确认明细',
  'plans.name': '所选方案名',
  'chart.type': '图表类型',
  'form.fields[].type': '输入控件类型',
  '<key>': '按配置键返回'
};
export const typeNames = {
  string: '文本', number: '数值', integer: '整数', boolean: '布尔值',
  object: '对象', array: '列表'
};

export function describeType(schema) {
  if (schema.type === 'array' && schema.items?.type) return `列表<${describeType(schema.items)}>`;
  return typeNames[schema.type] || '按字段定义';
}

export function schemaConstraints(schema) {
  const parts = [];
  if (schema.enum) parts.push(schema.enum.join(' / '));
  if (schema.minItems != null && schema.maxItems != null) parts.push(`${schema.minItems}–${schema.maxItems} 项`);
  else if (schema.maxItems != null) parts.push(`最多 ${schema.maxItems} 项`);
  if (schema.minimum != null && schema.maximum != null) parts.push(`${schema.minimum}–${schema.maximum}`);
  if (schema.maxLength != null) parts.push(`最多 ${schema.maxLength} 字`);
  if (schema.items?.maxLength != null) parts.push(`每项最多 ${schema.items.maxLength} 字`);
  if (schema.items?.minItems != null && schema.items?.maxItems != null) {
    parts.push(`每项 ${schema.items.minItems}–${schema.items.maxItems} 个值`);
  }
  if (schema.items?.items?.maxLength != null) parts.push(`每个值最多 ${schema.items.items.maxLength} 字`);
  return parts.join('，');
}

export const runtimeNotes = {
  card: { 'blocks[].items': '键值块使用 label 和 value，列表支持文本或含 text 的对象，标签使用文本' },
  clarify: { 'groups[].multiple': '省略时单选', 'groups[].default': 'Schema 声明此字段，当前预览渲染器未读取', '<key>': '单选为文本，多选为文本列表' },
  options: { multiple: '省略时单选', max: '仅多选时生效' },
  number: { default: '省略时取 min' },
  range: { default_from: '省略时取 min', default_to: '省略时取 max' },
  date_range: { single: '省略时可选日期范围，单日时 start 与 end 相同', max_days: '省略时最多 366 天', default_end: '范围模式下省略时取开始日期', min: 'YYYY-MM-DD', max: 'YYYY-MM-DD', start: 'YYYY-MM-DD', end: 'YYYY-MM-DD' },
  checklist: { require_all: '开启后须勾完全部条目才可提交' },
  form: { '<key>': '按字段类型返回文本、数值或布尔值。现有返回 Schema 只声明文本。' },
  chart: { 'series[].values': '与数据分类按顺序一一对应' },
  table: { rows: '每行值与列头按顺序对应' },
  table_select: { 'rows[].cells': '每行值与列头按顺序对应' },
  confirm: { confirm_text: '省略时使用提交按钮文案' },
  quick_reply: { allow_text: '开启后显示自定义输入框', placeholder: '开启手动输入时生效' },
  binary: { reasons: '选择否定后展示' },
  matrix: { scores: '以维度为键，每项为 1–5 分' },
  nps: { reason_label: '显示原因输入框时生效' }
};

export function schemaFields(schema, renderer, sample, prefix = '') {
  if (!schema) return [];
  const rows = [];
  for (const [key, field] of Object.entries(schema.properties || {})) {
    const path = prefix + key;
    const label = specificLabels[`${renderer}.${path}`]
      || specificLabels[path.replace(/^items\[\]\./, '')] || labels[key] || key;
    const example = sample?.[key];
    rows.push({
      path, label, type: describeType(field), required: (schema.required || []).includes(key) ? '必填' : '选填',
      constraints: schemaConstraints(field), note: runtimeNotes[renderer]?.[path] || '',
      example
    });
    rows.push(...schemaFields(field.items || field, renderer,
      field.items ? example?.[0] : example, path + (field.items ? '[].' : '.')));
  }
  if (schema.additionalProperties && typeof schema.additionalProperties === 'object') {
    const path = prefix + '<key>';
    const field = schema.additionalProperties;
    rows.push({
      path, label: specificLabels['<key>'],
      type: renderer === 'form' ? '按输入控件类型' : '文本 / 列表',
      required: '动态键', constraints: schemaConstraints(field),
      note: runtimeNotes[renderer]?.[path] || ''
    });
  }
  return rows;
}

export const sharedStyles = [
  ['主色与交互', 'primary / primary_weak / accent / ring', '主色、选中背景、悬停强调和焦点颜色'],
  ['背景与边框', 'page_bg / surface / subtle / border', '对话区、卡片、内嵌区域和边框颜色'],
  ['文字', 'text / text_2 / text_3', '主文字、次要文字和辅助文字颜色'],
  ['状态', 'success / warning / danger', '成功、警告和危险状态颜色'],
  ['选项与按钮', 'opt_bg / opt_bc / btn_bg / btn_fg', '选项背景和边框、主按钮背景和文字颜色'],
  ['图表配色', 'chart_1…chart_5', '图表数据系列配色'],
  ['尺寸与阴影', 'radius / pad / shadow', '圆角、内边距和阴影'],
  ['排版', 'font / font_size / weight', '字体、字号和字重'],
  ['深色方案', 'dark', '深色模式的覆盖属性']
];
