const options = (...items) => items.map(([key, label]) => ({key, label}));
const actions = (...items) => items.map(([actionId, label]) => ({actionId, label}));
const cityOptions = options(['shanghai', '上海'], ['hangzhou', '杭州'], ['nanjing', '南京']);
const planOptions = options(['basic', '基础版'], ['pro', '专业版']);
const regionTree = [{key: 'zhejiang', label: '浙江', children: [{key: 'hangzhou', label: '杭州'}, {key: 'ningbo', label: '宁波'}]}];
const imageAsset = '/app/img/logo.svg';
const appointment = '2026-12-10';
const dateControl = {mode: 'date', minDate: '2026-12-01', maxDate: '2026-12-31', allowClear: true};
const nameField = {key: 'name', label: '姓名', type: 'text', placeholder: '请输入姓名', required: true};
const dateField = {key: 'date', label: '预约日期', type: 'date', minDate: '2026-12-01', maxDate: '2026-12-31', required: true};
const queryFields = [{key: 'keyword', label: '项目名称', type: 'search', placeholder: '搜索项目'}];
const projectColumns = [{key: 'name', label: '项目', sortable: true}, {key: 'status', label: '状态'}];
export const projectRows = [{id: 'p1', name: '客户门户', status: '进行中'}, {id: 'p2', name: '预约平台', status: '已完成'}];
const detailItems = [{key: 'plan', label: '当前套餐', value: '专业版'}, {key: 'seats', label: '席位数量', value: 12}];
const tasks = [
  {id: 'task-1', title: '完善组件配置', description: '核对当前值与自由样式预览'},
  {id: 'task-2', title: '验收发布', description: '检查 AI 调用权限及组合插槽'}
];
const navItems = [{key: 'overview', label: '概览', actionId: 'show-overview'}, {key: 'reports', label: '报表', actionId: 'show-reports'}];
const timelineItems = [
  {key: 'created', title: '已创建预约', time: '2026-12-06 10:00'},
  {key: 'confirmed', title: '已确认时间', time: '2026-12-06 11:30'}
];

export const buttonDemoAction = {actionId: 'save-settings', label: '保存设置'};

const demos = {
  Button: {
    label: '保存设置', icon: '', variant: 'primary', actionType: 'action',
    actionId: buttonDemoAction.actionId, href: '', target: '_self', loading: false
  },
  FloatButton: {label: '回到顶部', icon: 'up', actionId: 'back-to-top'},
  Icon: {icon: 'check', label: '已完成', decorative: false},
  Typography: {text: '请核对预约日期与联系方式。', maxLines: 2},
  Divider: {label: '预约信息'},
  Flex: {direction: 'row', gap: 'sm'},
  Grid: {columns: 2, gap: 'md'},
  Layout: {bordered: true},
  Masonry: {columns: 2, gap: 'md'},
  Space: {direction: 'row', gap: 'sm'},
  Splitter: {direction: 'horizontal', initialRatio: 0.5},
  Anchor: {title: '页面章节', activeKey: 'overview', items: [{key: 'overview', label: '概览', targetId: 'overview-section'}, {key: 'details', label: '详情', targetId: 'details-section'}]},
  Breadcrumb: {items: [{key: 'workspace', label: '工作台'}, {key: 'projects', label: '项目管理'}, {key: 'project', label: '客户门户'}]},
  Dropdown: {triggerLabel: '更多操作', actions: actions(['copy', '复制'], ['archive', '归档'])},
  Menu: {items: navItems, selectedKey: 'overview'},
  Pagination: {page: 2, pageSize: 10, hasMore: true, total: 42},
  Steps: {items: [{key: 'submitted', title: '提交申请', status: 'finish'}, {key: 'review', title: '审核中', status: 'process'}, {key: 'done', title: '完成', status: 'wait'}], currentKey: 'review'},
  Tabs: {activeKey: 'overview', tabs: [{key: 'overview', label: '概览'}, {key: 'detail', label: '详情'}]},
  AutoComplete: {label: '城市搜索', value: '上', options: cityOptions},
  Cascader: {label: '所在地区', nodes: regionTree, value: ['zhejiang', 'hangzhou']},
  Checkbox: {label: '覆盖城市', mode: 'group', options: cityOptions, value: ['shanghai'], maxSelected: 2},
  ColorPicker: {label: '主题色', value: '#3e63dd', presets: ['#3e63dd', '#0b6b44', '#b02a32']},
  DatePicker: {label: '预约日期', ...dateControl, value: appointment},
  Form: {title: '预约登记', fields: [nameField, dateField], initialValues: {name: '林然', date: appointment}},
  Input: {label: '项目名称', placeholder: '请输入项目名称', value: '客户门户', maxLength: 40},
  InputNumber: {label: '席位数量', value: 12, min: 1, max: 100, precision: 0, unit: '席'},
  Mentions: {label: '协作说明', value: '请 @林然 确认项目进度', options: options(['linran', '林然'], ['liujing', '刘静'])},
  Radio: {label: '版本套餐', options: planOptions, value: 'pro'},
  Rate: {label: '服务评分', labels: ['很不满意', '不满意', '一般', '满意', '很满意'], value: 4},
  Select: {label: '目标城市', options: cityOptions, value: 'shanghai'},
  Slider: {label: '完成进度阈值', value: 60, min: 0, max: 100, unit: '%', marks: [{value: 0, label: '起点'}, {value: 50, label: '一半'}, {value: 100, label: '完成'}]},
  Switch: {label: '接收状态通知', checked: true},
  TimePicker: {label: '提醒时间', value: '09:30', stepMinutes: 15},
  Transfer: {label: '分配城市', options: cityOptions, targetKeys: ['shanghai']},
  TreeSelect: {label: '所属区域', nodes: regionTree, value: 'hangzhou'},
  Upload: {label: '资质附件', accept: ['application/pdf', 'image/png'], maxBytes: 5242880},
  Avatar: {name: '林然', src: imageAsset},
  Badge: {label: '待处理', count: 8, tone: 'info'},
  Calendar: {month: '2026-12', items: [{key: 'appointment', title: '项目同步', time: appointment}]},
  Card: {title: '项目摘要', subtitle: '官网智能客服', coverImage: {src: imageAsset, alt: '项目标志'}, actions: actions(['view', '查看详情'])},
  Carousel: {activeIndex: 0},
  Collapse: {panels: [{key: 'requirements', label: '申请条件'}], openKeys: ['requirements']},
  Descriptions: {title: '基础信息', items: detailItems},
  Empty: {title: '暂无预约记录', description: '预约成功后会出现在列表中。', action: {actionId: 'new-appointment', label: '创建预约'}},
  Image: {alt: '智能交互助手标志', caption: '产品标识示意图', src: imageAsset},
  Listy: {title: '任务清单', maxHeight: '240px', items: tasks},
  Popover: {title: '变更须知'},
  QRCode: {label: '预约核销二维码', helperText: '请出示给现场工作人员扫码', value: 'https://example.com/appointments/10'},
  Segmented: {options: options(['week', '本周'], ['month', '本月']), value: 'week'},
  Statistic: {label: '本周活跃用户', value: 1284, unit: '人', precision: 0, delta: 42, trend: 'up', trendTone: 'positive'},
  Table: {title: '项目列表', columns: projectColumns, rows: projectRows, pagination: {page: 1, pageSize: 10, total: 2}},
  Tag: {label: '已通过', tone: 'success'},
  Timeline: {title: '办理进度', items: timelineItems, activeKey: 'confirmed'},
  Tooltip: {text: '保存后设置将应用到当前产品。'},
  Tour: {steps: [{key: 'save', targetId: 'save-settings', title: '保存设置', description: '完成修改后点击保存。'}], startKey: 'save'},
  Tree: {nodes: regionTree, expandedKeys: ['zhejiang'], checkedKeys: ['hangzhou']},
  Alert: {title: '请确认预约时间', description: '预约最多可提前 30 天。', tone: 'info'},
  Drawer: {open: true, title: '预约详情'},
  Message: {text: '设置已保存', tone: 'success', dedupeKey: 'settings-saved'},
  Modal: {open: true, title: '确认提交', confirmLabel: '确认提交', confirmActionId: 'submit-request'},
  Notification: {title: '导出已完成', description: '项目报表已生成。', tone: 'success', action: {actionId: 'view-report', label: '查看报表'}},
  Popconfirm: {title: '确定归档该项目？', confirmActionId: 'archive-project'},
  Progress: {label: '文件上传', value: 64},
  Result: {title: '预约成功', description: '请在预约日携带有效证件。', status: 'success', actions: actions(['view-appointment', '查看预约'])},
  Skeleton: {loading: true, rows: 3},
  Spin: {label: '正在加载预约详情', active: true},
  Watermark: {text: '内部资料'},
  Affix: {position: 'top', offset: 0},
  BorderBeam: {active: true, tone: 'accent'},
  ProForm: {title: '预约立项单', sections: [{key: 'appointment', title: '预约信息', fields: [nameField, dateField]}], initialValues: {name: '林然', date: appointment}},
  ProTable: {title: '项目高级查询', columns: projectColumns, queryFields, dataSourceRef: 'project-list'},
  ProDescriptions: {title: '套餐详情', items: detailItems, actions: actions(['manage-plan', '管理套餐'])},
  ProList: {title: '高级任务列表', items: tasks, dataSourceRef: 'task-list', rowActions: actions(['open-task', '打开']), queryFields},
  EditableProTable: {
    title: '项目里程碑编辑',
    columns: [
      {key: 'name', label: '项目', editorType: 'text', required: true},
      {key: 'status', label: '状态', editorType: 'select', options: options(['active', '进行中'], ['done', '已完成'])}
    ],
    rows: projectRows,
    editableKeys: ['p1']
  },
  EntityDetailCard: {
    title: '订单详情 · #OD20261208',
    subtitle: '2026-12-08 14:20 下单',
    statusLabel: '已发货',
    statusTone: 'success',
    items: [
      {key: 'product', label: '商品名称', value: '无线降噪耳机 Pro × 1'},
      {key: 'amount', label: '实付金额', value: '¥ 1,299.00'},
      {key: 'logistics', label: '最新物流', value: '上海浦东转运中心 · 派送中'}
    ],
    notice: '预计明日 14:00 前送达，签收后 7 天内支持无理由退换。',
    actions: [
      {actionId: 'view_logistics', label: '查看物流'},
      {actionId: 'apply_refund', label: '申请售后'}
    ]
  },
  ActionConfirmCard: {
    title: '确认取消订单并原路退款？',
    riskNotice: '取消后订单将立即关闭，已使用的满减优惠券不予退回。',
    rows: [
      {key: 'orderNo', label: '订单编号', value: 'OD20261208'},
      {key: 'refundAmount', label: '预计退回', value: '¥ 1,299.00（1–3 个工作日）'}
    ],
    danger: true,
    confirmLabel: '确认取消并退款',
    cancelLabel: '再看看',
    actionId: 'refund_order'
  },
  ClarifyCard: {
    title: '先确认两个偏好',
    description: '选好团队规模与重点诉求后，为您直接匹配最合适的部署方案',
    submitLabel: '确认提交',
    skipLabel: '跳过，直接推荐',
    groups: [
      {key: 'teamSize', label: '团队规模', options: ['10 人以内', '10–50 人', '50–200 人']},
      {key: 'features', label: '重点诉求（可多选）', multiple: true, options: ['私有化部署', 'SSO 单点登录', '自定义组件']}
    ]
  },
  PlanSelectCard: {
    title: '符合条件的 3 个套餐方案',
    description: '按 10–50 人团队规模筛选',
    recommend: '标准版',
    items: [
      {name: '基础版', price: '¥9,800', unit: '/年', features: ['10 坐席额度', '内置组件库全量可用']},
      {name: '标准版', price: '¥19,800', unit: '/年', features: ['30 坐席额度', '支持自定义与组合组件', '7×12 专属支持']},
      {name: '企业版', price: '¥39,800', unit: '/年', features: ['不限坐席', '私有化沙箱代码组件', '7×24 SLA 保障']}
    ]
  }
};

export function demoConfiguration(component) {
  const props = Object.values(component.props_schema).flatMap(group => Object.values(group));
  const defaults = Object.fromEntries(props.filter(prop => Object.hasOwn(prop, 'default'))
    .map(prop => [prop.name, prop.default]));
  return structuredClone({...defaults, ...demos[component.metadata.name]});
}
