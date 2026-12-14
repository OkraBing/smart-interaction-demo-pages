// 与 update-builtins 的定义格式一致。示例值也用于创建页和试用区。
const input = '数据录入',
  view = '数据展示',
  feedback = '反馈',
  visual = '数据可视化',
  cards = '内置组合组件';
const title = (t) => ['标题', t],
  text = (t) => ['内容', t],
  options = (...labels) => ['选项', labels.map((label, i) => ({ key: String(i + 1), label }))];
const choose = { onSelect: 'key label' };
const steps = [
  '任务步骤',
  [
    { label: '读取资料', status: '已完成' },
    { label: '汇总要点', status: '进行中' },
    { label: '生成报告', status: '待执行' },
  ],
];
const graph = (name, label, description, heading, fields, data, unit = '次') => [
  name,
  label,
  visual,
  description,
  {
    title: title(heading),
    data: ['图表数据', data, fields],
    unit: ['单位', unit],
  },
  { onSelect: 'label value' },
];
const series = (labels, values) => labels.split(' ').map((label, i) => ({ label, value: values[i] }));
export const extra = [
  [
    'MatrixChoice',
    '矩阵选择',
    input,
    '对多个维度分别单选，全部完成后提交。',
    {
      title: title('服务体验评价'),
      rows: ['评价维度', [{ label: '响应速度' }, { label: '专业程度' }, { label: '解决效果' }]],
      options: options('满意', '一般', '不满意'),
    },
    { onSubmit: 'answers' },
  ],
  [
    'TagInput',
    '标签输入',
    input,
    '输入多个关键词，回车添加，点击删除。',
    { title: title('感兴趣的主题'), tags: ['初始标签', [{ label: '智能交互' }, { label: '数据分析' }]] },
    { onChange: 'tags' },
  ],
  [
    'EditableText',
    '可编辑文本块',
    input,
    '编辑生成的文本，支持还原和提交。',
    { text: text('本周已完成需求评审，下周开始联调。') },
    { onSubmit: 'text' },
  ],
  [
    'CodeBlock',
    '代码块',
    view,
    '展示带语法高亮的代码，支持折叠和复制。',
    {
      language: ['语言', 'JavaScript'],
      code: ['代码', 'const total = 42;\nconsole.log("本周咨询量", total);'],
    },
    { onCopy: 'text' },
  ],
  [
    'JsonViewer',
    'JSON 查看器',
    view,
    '逐层展开结构化数据，检查接口结果。',
    {
      json: [
        'JSON 文本',
        JSON.stringify({
          status: 'ok',
          total: 2,
          items: [
            { id: 1, name: '标准版' },
            { id: 2, name: '专业版' },
          ],
        }),
      ],
    },
  ],
  [
    'ComparisonTable',
    '对比表',
    view,
    '并排比较两个方案并突出差异，可只看不同项。',
    {
      left: ['左侧方案', '标准版'],
      right: ['右侧方案', '专业版'],
      rows: [
        '对比行',
        [
          { label: '席位数', left: '10 人', right: '50 人' },
          { label: '在线支持', left: '支持', right: '支持' },
          { label: '月费', left: '99 元', right: '299 元' },
        ],
      ],
    },
  ],
  [
    'VoteFeedback',
    '赞踩反馈',
    feedback,
    '收集回答是否有帮助的反馈。',
    { title: title('本次回答有帮助吗？') },
    { onChange: 'vote' },
  ],
  [
    'ExecutionStatus',
    '执行状态',
    feedback,
    '显示任务进度与当前执行结果。',
    {
      title: title('生成分析报告'),
      status: ['状态', '进行中', '当前任务状态', ['待执行', '进行中', '已完成', '失败']],
      progress: ['完成百分比', 65],
    },
  ],
  [
    'VoiceInput',
    '语音输入',
    '多媒体与文件',
    '录制并试听语音，确认后回传本地音频地址。',
    { title: title('语音留言') },
    { onSubmit: 'src duration' },
  ],
  graph(
    'ScatterChart',
    '散点图',
    '比较两个数值指标的相关性。',
    '投入与咨询量',
    'label 名称，x 投入，value 咨询量。',
    series('A B C D E F', [23, 58, 35, 72, 60, 91]).map((d, i) => ({ ...d, x: [10, 25, 32, 48, 65, 80][i] })),
  ),
  graph(
    'RadarChart',
    '雷达图',
    '对比同一对象至少三个维度的评分。',
    '服务能力评分',
    'label 维度，value 为 0 到 100 的评分。',
    series('响应 专业 可靠 满意 效率', [85, 72, 92, 63, 80]),
    '分',
  ),
  graph(
    'FunnelChart',
    '漏斗图',
    '按阶段展示转化量递减过程。',
    '咨询转化',
    'label 阶段，value 非负，按流程排序。',
    series('访问 咨询 试用 签约', [1200, 740, 430, 160]),
    '人',
  ),
  graph(
    'GaugeChart',
    '仪表盘',
    '展示单个指标的目标达成率。',
    '本月目标达成率',
    '提供一项 label 和 0 到 100 的 value。',
    series('完成率', [76]),
    '%',
  ),
  graph(
    'Heatmap',
    '热力图',
    '比较不同日期和时段的活跃度。',
    '咨询时段分布',
    'label 日期，slot 时段，value 频次。',
    ['上午', '下午', '晚间'].flatMap((slot, i) =>
      series(
        '周一 周二 周三 周四 周五',
        [
          [12, 42, 28, 19, 38],
          [45, 62, 70, 54, 32],
          [8, 21, 12, 32, 18],
        ][i],
      ).map((d) => ({ ...d, slot })),
    ),
  ),
  graph(
    'StackedColumn',
    '堆叠柱状图',
    '比较不同类别的总量与构成。',
    '渠道咨询量',
    'label 类别，value 和 second 为两个非负分量。',
    series('周一 周二 周三 周四 周五', [32, 48, 30, 57, 45]).map((d, i) => ({
      ...d,
      second: [20, 15, 36, 24, 27][i],
    })),
  ),
  graph(
    'MixedChart',
    '混合图',
    '柱形显示数值，折线显示百分比。',
    '咨询量与转化率',
    'label 类别，value 非负数量，rate 百分比 0 到 100。',
    series('周一 周二 周三 周四 周五', [50, 82, 62, 78, 94]).map((d, i) => ({
      ...d,
      rate: [23, 59, 45, 70, 67][i],
    })),
  ),
  graph(
    'BoxPlot',
    '箱线图',
    '按五数概括比较多组数据分布。',
    '首次响应时长',
    'label 组名，min、q1、value（中位数）、q3、max 依次递增。',
    [
      { label: '一组', min: 2, q1: 8, value: 12, q3: 16, max: 23 },
      { label: '二组', min: 5, q1: 10, value: 17, q3: 24, max: 30 },
      { label: '三组', min: 1, q1: 4, value: 8, q3: 14, max: 19 },
    ],
    '秒',
  ),
  graph(
    'Treemap',
    '树状矩形图',
    '以矩形面积展示不同分组和子项的占比。',
    '各业务咨询量',
    'group 分组，label 子项，value 正数。',
    series('配送 退款 选型 报价 其他', [45, 25, 32, 20, 12]).map((d, i) => ({
      ...d,
      group: i < 2 ? '售后' : '售前',
    })),
  ),
  graph(
    'GeoMap',
    '地图',
    '按经纬度显示各城市的数据量。',
    '各地访问量',
    'label 地点，lon 经度，lat 纬度，value 非负数量。',
    [
      { label: '上海', lon: 121.47, lat: 31.23, value: 875 },
      { label: '伦敦', lon: -0.12, lat: 51.5, value: 560 },
      { label: '纽约', lon: -74, lat: 40.71, value: 732 },
      { label: '悉尼', lon: 151.21, lat: -33.87, value: 325 },
    ],
  ),
  [
    'FollowupCard',
    '追问建议',
    cards,
    '提供可继续追问的问题。',
    { options: options('按渠道拆分', '对比上周', '查看趋势') },
    choose,
    'Typography Suggestion',
  ],
  [
    'InlineFillCard',
    '内联填空',
    cards,
    '在一句话中填写缺失参数。',
    { before: text('请为我预订'), after: text('人的会议室。'), placeholder: ['提示', '人数'] },
    { onSubmit: 'text' },
    'Typography Input Button',
  ],
  [
    'ParameterCard',
    '参数确认',
    cards,
    '核对已识别的参数并确认或返回修改。',
    {
      items: [
        '参数',
        [
          { label: '服务', value: '上门安装' },
          { label: '时间', value: '明天 14:00' },
        ],
      ],
    },
    { onSelect: 'key label' },
    'Descriptions Button',
  ],
  [
    'RewriteCard',
    '局部重生成',
    cards,
    '选择段落并发出重新生成请求。',
    {
      items: [
        '段落',
        [
          { label: '背景', text: '咨询量持续增长。' },
          { label: '结论', text: '建议增加晚班坐席。' },
        ],
      ],
    },
    { onSelect: 'index text' },
    'Typography Button',
  ],
  ['TaskStepsCard', '任务步骤', cards, '展示任务各阶段的执行状态。', { steps }, {}, 'Timeline Badge'],
  [
    'ToolCallCard',
    '工具调用',
    cards,
    '展示工具名称、执行状态和返回结果。',
    {
      title: title('查询订单'),
      status: ['状态', '已完成'],
      json: ['JSON 结果', '{"订单":"A1024","状态":"已发货"}'],
    },
    {},
    'Badge JsonViewer',
  ],
  [
    'EvidenceCard',
    '内容溯源',
    cards,
    '展示结论并展开对应来源。',
    {
      text: text('本周咨询量增长 12%。'),
      title: title('运营周报 · 第 3 页'),
      quote: ['原文', '有效咨询量较上周增长 12%。'],
    },
    { onToggle: 'open' },
    'Typography Citation',
  ],
  [
    'HandoffCard',
    '人工接管',
    cards,
    '让用户选择是否请求人工服务。',
    { text: text('需要转接人工客服吗？') },
    choose,
    'Typography Button',
  ],
];
for (const [name, , , , fields] of extra) {
  if (name === 'StackedColumn')
    Object.assign(fields, { firstName: ['第一组名称', '官网'], secondName: ['第二组名称', '小程序'] });
  if (name === 'MixedChart') fields.rateName = ['折线名称', '转化率'];
}
