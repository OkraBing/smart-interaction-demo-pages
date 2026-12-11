// 2026-12-11 用户定：样式自定义按「组件 → 部位（样式）→ 子部位（子样式）→ 状态」逐层设置。
// 同一份数据：① 生成《组件样式清单》Excel；② 驱动新增 / 编辑组件「样式 · 自定义覆盖」的结构树。
// 部位字段：k 键名 / n 中文名 / ad 对应 Ant Design 语义结构 / sel 预览里的选择器（相对卡片容器）
//          props 可调属性 / states 状态 [后缀, 名称, 可选：整段选择器] / sub 子部位 / pv=false 预览暂未画出这个部位
(function () {
  const BOX = ['bg', 'bw', 'bc', 'radius', 'pad', 'shadow'];
  const TXT = ['fs', 'fw', 'color', 'lh'];
  const CTRL = ['fs', 'color', 'bg', 'bw', 'bc', 'radius', 'px', 'h'];
  const ICON = ['color', 'isz'];
  const LINE = ['bc', 'bw'];
  const ST_BTN = [['', '默认'], [':hover:not(:disabled)', '悬停'], [':active:not(:disabled)', '按下'], [':disabled', '禁用'], ['.button-demo-done', '已提交'], ['.button-demo-failed', '失败']];
  const ST_IN = [['', '默认'], [':hover:not(:disabled)', '悬停'], [':focus', '聚焦'], [':disabled', '禁用'], ['[aria-invalid=true]', '报错']];
  const ST_OPT = [['', '默认'], [':hover', '悬停'], [':has(input:checked)', '选中'], [':has(input:disabled)', '禁用']];
  const ST_HOVER = [['', '默认'], [':hover', '悬停']];
  const ST_ROW = [['', '默认'], [':hover', '悬停'], [':nth-child(even)', '隔行']];

  const P = (k, n, ad, sel, props, extra = {}) => ({ k, n, ad, sel, props, ...extra });
  // 字段类组件共有的标签、说明
  const FIELD = [
    P('label', '字段标签', 'label', '.demo-field-label', TXT, { sub: [P('req', '必填星号', 'label::after', '.demo-field-label em', ['color', 'fs'])] }),
    P('help', '辅助说明', 'extra', '.demo-caption', ['fs', 'color', 'lh'])
  ];
  const BTN = (k = 'btn', n = '按钮', sel = '.btn') => P(k, n, 'Button', sel, [...CTRL, 'fw'], { states: ST_BTN.slice(0, 4) });
  const INPUT = (n = '输入框', extra = {}) => P('input', n, 'root / input', ':is(input.demo-input,.demo-input:not(select),textarea)', CTRL, {
    states: ST_IN, sub: [P('ph', '占位文字', 'placeholder', ':is(input.demo-input,textarea)::placeholder', ['color', 'fs'])], ...extra });
  const SELECT = (n = '选择框') => [
    P('trig', n, 'root / selector', '.sel-trig', CTRL, { states: [['', '默认'], [':hover', '悬停'], ['[aria-expanded=true]', '展开'], [':disabled', '禁用']],
      sub: [P('val', '已选文字', 'selectionItem', '.sel-trig .sel-lab', ['fs', 'fw', 'color']), P('arrow', '下拉箭头', 'suffix', '.sel-trig svg', ICON)] }),
    P('pop', '下拉面板', 'popup.root', '.sel-pop', BOX, { pop: true,
      sub: [P('opt', '选项', 'popup.listItem', '.sel-pop .sel-opt', ['fs', 'color', 'bg', 'radius', 'py'], { pop: true,
        states: [['', '默认'], [':hover', '悬停'], ['.on', '已选中'], ['[aria-disabled=true]', '禁用']] })] })
  ];
  const CHOICE = (n, ad, mark) => [
    P('group', '选项组', 'root', ':is(.demo-radio > .demo-stack,.demo-stack:has(> .demo-option))', ['ig']),
    P('opt', '选项', ad, '.demo-option', ['fs', 'color', 'bg', 'bw', 'bc', 'radius', 'pad'], { states: ST_OPT,
      sub: [P('mark', mark, 'icon', '.demo-option input', ['accent', 'isz'])] })
  ];
  const OVERLAY = (trig, panel) => [
    P('trig', trig, 'trigger', 'summary, :scope .demo-tooltip > .btn', [...CTRL], { states: ST_HOVER }),
    P('panel', panel, 'popup.root / body', 'details[open] > :not(summary), .demo-tooltip .demo-caption', [...BOX, 'fs', 'color'])
  ];
  const TODO = { pv: false };

  const byComp = {
    // ---------- 通用 ----------
    'basic.button': [P('btn', '按钮', 'root', '.button-demo', [...CTRL, 'fw'], { states: ST_BTN,
      sub: [P('icon', '图标', 'icon', '.button-demo-icon', ICON), P('text', '文字', 'content', '.button-demo > span:last-child', ['fs', 'fw', 'color'])] })],
    'basic.floatbutton': [P('btn', '悬浮按钮', 'root', '.demo-float', ['bg', 'bw', 'bc', 'radius', 'shadow', 'h'], { states: ST_HOVER,
      sub: [P('icon', '图标', 'icon', '.demo-float svg', ICON), P('badge', '角标', 'badge', '.demo-float .tag', ['bg', 'color', 'fs'], TODO)] })],
    'basic.icon': [P('icon', '图标', 'root', '.demo-icon', ['color', 'isz', 'bg', 'radius', 'pad'])],
    'basic.typography': [
      P('title', '标题', 'Title', ':is(h1,h2,h3,h4,.demo-title)', TXT),
      P('text', '正文', 'Text / Paragraph', '.demo-text', TXT),
      P('link', '链接', 'Link', '.demo-typography a', ['color', 'fs'], { states: ST_HOVER }),
      P('code', '代码', 'code', '.demo-typography code', ['bg', 'color', 'radius', 'fs'], TODO),
      P('mark', '标记', 'mark', '.demo-typography mark', ['bg', 'color'], TODO),
      P('copy', '复制按钮', 'copy', '.demo-typography .copy', ICON, TODO)],
    // ---------- 布局 ----------
    'basic.divider': [P('line', '分割线', 'rail', 'hr, .demo-divider', [...LINE, 'gap'], TODO), P('text', '标题文字', 'content', '.demo-divider span', TXT, TODO)],
    'basic.flex': [P('root', '容器', 'root', '.demo-flex', ['ig', 'pad', 'bg', 'radius'], TODO)],
    'basic.grid': [P('row', '行', 'Row', '.demo-grid', ['ig'], TODO), P('col', '列', 'Col', '.demo-grid > *', BOX, TODO)],
    'basic.space': [P('root', '间距容器', 'root', '.demo-space', ['ig'], TODO), P('split', '分隔符', 'split', '.demo-space .split', ['color'], TODO)],
    'basic.masonry': [P('root', '瀑布流', 'root', '.demo-masonry', ['ig'], TODO), P('item', '卡片项', 'item', '.demo-masonry > *', BOX, TODO)],
    'basic.layout': [P('header', '头部', 'Header', 'header', [...BOX, 'h'], TODO), P('sider', '侧栏', 'Sider', 'aside', BOX, TODO), P('content', '内容区', 'Content', 'main', BOX, TODO), P('footer', '底部', 'Footer', 'footer', [...BOX, 'fs', 'color'], TODO)],
    'basic.splitter': [P('panel', '面板', 'panel', '.demo-splitter > *', BOX, TODO), P('bar', '拖动条', 'dragger', '.demo-splitter .bar', ['bg', 'bw'], { pv: false, states: ST_HOVER })],
    // ---------- 导航 ----------
    'basic.anchor': [P('link', '锚点链接', 'link', '.demo-anchor a', ['fs', 'color'], { pv: false, states: [['', '默认'], [':hover', '悬停'], ['.on', '当前']] }), P('ink', '指示条', 'ink', '.demo-anchor .ink', ['bg', 'bw'], TODO)],
    'basic.breadcrumb': [P('item', '路径项', 'item', '.demo-breadcrumb a', ['fs', 'color'], { pv: false, states: [['', '默认'], [':hover', '悬停'], [':last-child', '当前页']] }), P('sep', '分隔符', 'separator', '.demo-breadcrumb .sep', ['color', 'fs'], TODO)],
    'basic.dropdown': [P('trig', '触发按钮', 'trigger', '.demo-dropdown > .btn', CTRL, { pv: false, states: ST_HOVER }), P('menu', '菜单面板', 'popup.root', '.demo-dropdown .menu', BOX, TODO), P('item', '菜单项', 'item', '.demo-dropdown .menu > *', ['fs', 'color', 'bg', 'radius', 'py'], { pv: false, states: [['', '默认'], [':hover', '悬停'], ['[aria-disabled=true]', '禁用'], ['.danger', '危险项']] })],
    'basic.menu': [P('root', '菜单', 'root', '.demo-menu', BOX, TODO), P('item', '菜单项', 'item', '.demo-menu li', ['fs', 'color', 'bg', 'radius', 'h'], { pv: false, states: [['', '默认'], [':hover', '悬停'], ['.on', '选中'], ['[aria-disabled=true]', '禁用']] }), P('group', '分组标题', 'itemGroup', '.demo-menu .grp', ['fs', 'color'], TODO)],
    'basic.pagination': [P('item', '页码', 'item', '.demo-pagination button', CTRL, { pv: false, states: [['', '默认'], [':hover', '悬停'], ['.on', '当前页'], [':disabled', '禁用']] }), P('jump', '跳页输入', 'quickJumper', '.demo-pagination input', CTRL, TODO), P('total', '总数文字', 'total', '.demo-pagination .total', ['fs', 'color'], TODO)],
    'basic.steps': [P('icon', '步骤圆点', 'itemIcon', '.demo-steps .dot', ['bg', 'bc', 'bw', 'color', 'isz'], { pv: false, states: [['', '等待'], ['.on', '进行中'], ['.done', '已完成'], ['.err', '出错']] }), P('title', '步骤标题', 'itemTitle', '.demo-steps b', TXT, TODO), P('desc', '步骤说明', 'itemContent', '.demo-steps small', ['fs', 'color'], TODO), P('rail', '连接线', 'itemRail', '.demo-steps .rail', LINE, TODO)],
    'basic.tabs': [P('bar', '标签栏', 'header', '.demo-tabs [role=tablist]', ['bg', 'bc', 'bw', 'pad'], TODO), P('tab', '标签', 'item', '.demo-tabs [role=tab]', ['fs', 'fw', 'color', 'bg', 'radius', 'px', 'h'], { pv: false, states: [['', '默认'], [':hover', '悬停'], ['[aria-selected=true]', '选中'], [':disabled', '禁用']] }), P('ink', '选中下划线', 'indicator', '.demo-tabs .ink', ['bg', 'bw'], TODO), P('panel', '内容区', 'body', '.demo-tabs [role=tabpanel]', BOX, TODO)],
    // ---------- 数据录入 ----------
    'basic.input': [...FIELD, INPUT('输入框', { sub: [P('ph', '占位文字', 'placeholder', 'input.demo-input::placeholder', ['color', 'fs']), P('count', '字数统计', 'count', '.demo-row .demo-caption', ['fs', 'color']), P('affix', '前后缀', 'prefix / suffix', '.demo-input-affix', ICON, TODO)] })],
    'basic.inputnumber': [...FIELD, INPUT('数字输入框', { sub: [P('ph', '占位文字', 'placeholder', 'input.demo-input::placeholder', ['color', 'fs']), P('step', '加减按钮', 'actions', '.demo-step', ['bg', 'color', 'bc'], { pv: false, states: ST_HOVER })] })],
    'basic.select': [...FIELD, ...SELECT('选择框')],
    'basic.cascader': [...FIELD, ...SELECT('选择框'), P('col', '级联列', 'popup.listColumn', '.cascader-col', ['bw', 'bc'], TODO)],
    'basic.treeselect': [...FIELD, ...SELECT('选择框'), P('node', '树节点缩进', 'popup.item', '.tree-node', ['pad'], TODO)],
    'basic.autocomplete': [...FIELD, INPUT('输入框'), ...SELECT('建议列表').slice(1)],
    'basic.mentions': [...FIELD, INPUT('输入框'), P('hint', '@ 提示', 'popup.item', '.demo-row .demo-caption', ['fs', 'color'])],
    'basic.radio': [...FIELD, ...CHOICE('单选项', 'item', '圆点')],
    'basic.checkbox': [...FIELD, ...CHOICE('多选项', 'item', '勾选框')],
    'basic.switch': [...FIELD, P('row', '开关行', 'root', '.demo-option', ['fs', 'color', 'bg', 'radius', 'pad'], { states: ST_OPT, sub: [P('track', '开关', 'track / handle', '.demo-option input', ['accent', 'isz'])] })],
    'basic.segmented': [...FIELD, P('track', '轨道', 'root', '.demo-stack:has(> .demo-option)', ['bg', 'radius', 'pad', 'ig']), P('item', '分段项', 'item', '.demo-option', ['fs', 'fw', 'color', 'bg', 'radius', 'px', 'h'], { states: ST_OPT })],
    'basic.datepicker': [...FIELD,
      P('trig', '日期框', 'root / input', '.date-trigger', CTRL, { states: ST_IN.slice(0, 4), sub: [P('icon', '日历图标', 'suffix', '.date-trigger svg', ICON)] }),
      P('panel', '日历面板', 'popup.root', '.calendar', BOX, { sub: [
        P('head', '面板头部', 'popup.header', '.dp-ch', ['fs', 'fw', 'color', 'pad']),
        P('week', '星期行', 'popup.weekday', '.dp-cw', ['fs', 'color']),
        P('day', '日期格', 'popup.cell', '.dp-cd', ['fs', 'color', 'bg', 'radius', 'h'], { states: [['', '默认'], [':hover:not(:disabled)', '悬停'], ['.on', '已选'], ['.today', '今天'], [':disabled', '不可选']] })] })],
    'basic.timepicker': [...FIELD, INPUT('时间框'), P('panel', '时间面板', 'popup.root', '.time-panel', BOX, TODO)],
    'basic.slider': [...FIELD, P('rail', '滑轨', 'rail / track', 'input[type=range]', ['accent', 'h']), P('handle', '滑块', 'handle', 'input[type=range]::-webkit-slider-thumb', ['bg', 'bc'], TODO), P('val', '数值', 'tooltip', '.demo-row .demo-caption', ['fs', 'fw', 'color'])],
    'basic.rate': [...FIELD, P('star', '星星', 'item', '.demo-rating-icon', ['color', 'fs'], { states: [['', '未选'], [':hover', '悬停'], ['.is-filled', '已选']] }), P('btn', '星星按钮', 'item', '[data-demo=Rate] .btn', ['pad', 'bg', 'bw'])],
    'basic.transfer': [...FIELD, P('list', '列表框', 'section', '.demo-stack', BOX), P('item', '列表项', 'item', '.demo-option', ['fs', 'color', 'bg', 'radius', 'pad'], { states: ST_OPT }), P('ops', '穿梭按钮', 'actions', '.demo-transfer-ops .btn', CTRL, TODO)],
    'basic.upload': [...FIELD, P('drop', '上传区', 'root / trigger', '.demo-upload, input[type=file]', [...BOX, 'fs', 'color'], { states: ST_HOVER }), P('file', '文件项', 'list.item', '.demo-stack .demo-caption', ['fs', 'color'])],
    'basic.colorpicker': [...FIELD, P('swatch', '色块', 'trigger', 'input[type=color]', ['bw', 'bc', 'radius', 'h']), P('panel', '取色面板', 'popup.root', '.color-panel', BOX, TODO)],
    'basic.form': [
      P('field', '字段', 'Form.Item', '.form-field', ['ig', 'gap']),
      P('label', '字段标签', 'label', '.form-field > span', TXT, { sub: [P('req', '必填星号', 'label::after', '.form-field > span em', ['color'])] }),
      P('input', '输入框', 'control', '.form-field .in', CTRL, { states: ST_IN }),
      P('foot', '底部操作区', 'footer', '.sample-footer', ['pad', 'ig', 'bc', 'bw']),
      BTN('submit', '提交按钮', '.sample-footer .btn.p'), BTN('cancel', '次按钮', '.sample-footer .btn:not(.p)')],
    // ---------- 数据展示 ----------
    'basic.card': [
      P('card', '卡片', 'root', '.demo-card', BOX),
      P('head', '头部', 'header', '.demo-card > .demo-row:first-child', ['pad', 'bc', 'bw'], { sub: [P('title', '标题', 'title', '.demo-card > .demo-row:first-child strong', TXT), P('tag', '标签', 'extra', '.demo-card .tag', ['bg', 'color', 'fs', 'radius'])] }),
      P('cover', '封面图', 'cover', '.demo-card .demo-image', ['radius', 'h']),
      P('body', '正文', 'body', '.demo-card .demo-text', TXT),
      BTN('act', '操作按钮', '.demo-card .btn')],
    'basic.table': [
      P('table', '表格', 'root', 'table', ['bw', 'bc', 'radius', 'bg']),
      P('th', '表头', 'header.cell', 'thead th', ['fs', 'fw', 'color', 'bg', 'py', 'px']),
      P('tr', '行', 'body.row', 'tbody tr', ['bg'], { states: ST_ROW }),
      P('td', '单元格', 'body.cell', 'tbody td', ['fs', 'color', 'py', 'px', 'bc']),
      P('pager', '分页', 'pagination', '.demo-pagination', ['fs', 'color'], TODO)],
    'basic.descriptions': [P('list', '列表', 'root', 'dl', ['bw', 'bc', 'radius', 'pad', 'bg']), P('label', '标签', 'label', 'dt', ['fs', 'fw', 'color', 'bg']), P('value', '内容', 'content', 'dd', ['fs', 'fw', 'color'])],
    'basic.statistic': [P('title', '标题', 'title', '.demo-stack > .demo-caption, .demo-stack > strong:not(.demo-number)', ['fs', 'color']), P('value', '数值', 'content', '.demo-number', ['fs', 'fw', 'color']), P('unit', '前后缀', 'prefix / suffix', '.demo-number + span', ['fs', 'color'])],
    'basic.listy': [P('list', '列表', 'root', '.demo-list', BOX), P('item', '列表项', 'item', '.demo-item', ['bg', 'pad', 'radius', 'bc', 'bw'], { states: ST_HOVER, sub: [P('title', '标题', 'item.title', '.demo-item strong', TXT), P('desc', '描述', 'item.description', '.demo-item .demo-caption', ['fs', 'color'])] })],
    'basic.tag': [P('tag', '标签', 'root', '.demo-tag', ['fs', 'fw', 'color', 'bg', 'bw', 'bc', 'radius', 'px', 'h'], { states: [['', '默认'], [':hover', '悬停'], ['.on', '选中（可选标签）']], sub: [P('close', '关闭图标', 'closeIcon', '.demo-tag svg', ICON, TODO)] })],
    'basic.badge': [P('host', '被标对象', 'root', '.demo-badge', ['pad']), P('count', '数字角标', 'indicator', '.demo-badge .tag', ['fs', 'fw', 'color', 'bg', 'radius', 'h'])],
    'basic.avatar': [P('av', '头像', 'root', '.demo-avatar > *', ['bg', 'color', 'fs', 'radius', 'isz', 'bw', 'bc']), P('group', '头像组间距', 'group', '.demo-avatar', ['ig'])],
    'basic.image': [P('img', '图片', 'root / image', '.demo-image', ['radius', 'bw', 'bc', 'h', 'shadow']), P('mask', '预览遮罩', 'cover', '.demo-image-mask', ['bg', 'color'], TODO)],
    'basic.timeline': [P('item', '节点', 'item', '.demo-item', ['pad', 'gap']), P('dot', '圆点', 'itemIcon', '.demo-item::before', ['bg', 'bc', 'isz'], TODO), P('rail', '连接线', 'itemRail', '.demo-item::after', LINE, TODO), P('title', '标题', 'itemTitle', '.demo-item strong', TXT), P('time', '时间', 'itemContent', '.demo-item .demo-caption', ['fs', 'color'])],
    'basic.tree': [P('node', '节点', 'item', 'summary', ['fs', 'color', 'bg', 'radius', 'py'], { states: [['', '默认'], [':hover', '悬停'], ['', '展开', 'details[open] > summary']] }), P('indent', '缩进', 'itemIndent', 'ul.demo-tree ul', ['pad']), P('leaf', '叶子节点', 'item', 'li:not(:has(details))', ['fs', 'color'])],
    'basic.collapse': [P('panel', '面板', 'item', 'details', ['bg', 'bw', 'bc', 'radius', 'gap']), P('head', '面板头', 'header', 'summary', ['fs', 'fw', 'color', 'bg', 'pad'], { states: [['', '收起'], [':hover', '悬停'], ['', '展开', 'details[open] > summary']] }), P('body', '内容', 'body', 'details .demo-text', [...TXT, 'pad'])],
    'basic.carousel': [P('slide', '幻灯片', 'item', '.demo-item', [...BOX, 'h']), P('text', '幻灯文字', 'content', '.demo-item .demo-text', TXT), P('nav', '切换按钮', 'arrows / dots', '.demo-row .btn', CTRL, { states: ST_BTN.slice(0, 4) })],
    'basic.calendar': [P('title', '月份标题', 'header', ':scope strong:first-child', TXT), P('item', '日程项', 'cell', '.demo-item', ['bg', 'radius', 'pad'], { states: ST_HOVER }), P('date', '日期文字', 'cellDate', '.demo-item .demo-caption', ['fs', 'color'])],
    'basic.empty': [P('img', '插图', 'image', '.demo-empty-img', ['h', 'op'], TODO), P('desc', '说明文字', 'description', 'strong', TXT), BTN('act', '操作按钮')],
    'basic.qrcode': [P('box', '二维码框', 'root', '.demo-item', ['bg', 'bw', 'bc', 'radius', 'pad']), P('code', '码点颜色', 'content', '.demo-item svg, .demo-item canvas', ['color']), P('title', '标题', 'title', 'strong', TXT)],
    'basic.popover': OVERLAY('触发文字', '气泡卡片'),
    'basic.tooltip': [P('trig', '触发按钮', 'trigger', '.demo-tooltip > .btn', CTRL, { states: ST_HOVER }), P('tip', '提示气泡', 'popup.root', '.demo-tooltip .demo-caption', ['bg', 'color', 'fs', 'radius', 'pad'])],
    'basic.tour': [P('step', '引导卡片', 'popup.root', '.demo-item', BOX), P('title', '标题', 'title', '.demo-item strong', TXT), P('desc', '说明', 'description', '.demo-item .demo-caption', ['fs', 'color']), P('mask', '遮罩', 'mask', '.demo-tour-mask', ['bg', 'op'], TODO)],
    // ---------- 反馈 ----------
    'basic.alert': [P('box', '提示框', 'root', '.demo-alert', BOX, { states: [['', '信息'], ['[data-type=success]', '成功'], ['[data-type=warning]', '警告'], ['[data-type=error]', '错误']] }), P('icon', '图标', 'icon', '.demo-alert svg', ICON), P('title', '标题', 'title', '.demo-alert strong', TXT), P('desc', '描述', 'description', '.demo-alert .demo-caption, .demo-alert p', ['fs', 'color'])],
    'basic.result': [P('icon', '状态图标', 'icon', '.demo-result-icon', ICON, TODO), P('title', '标题', 'title', 'strong', TXT), P('sub', '副标题', 'subTitle', '.demo-caption', ['fs', 'color']), BTN('act', '操作按钮')],
    'basic.progress': [P('bar', '进度条', 'rail / track', 'progress', ['accent', 'h', 'radius']), P('text', '百分比', 'indicator', '.demo-caption', ['fs', 'fw', 'color'])],
    'basic.popconfirm': [...OVERLAY('触发按钮', '确认气泡'), BTN('ok', '确认按钮', '.demo-row .btn.p'), BTN('cancel', '取消按钮', '.demo-row .btn:not(.p)')],
    'basic.modal': [BTN('trig', '打开按钮', ':scope > .btn'), P('panel', '对话框', 'container', '.demo-item', BOX), P('title', '标题', 'title', '.demo-item strong', TXT), P('body', '正文', 'body', '.demo-item .demo-text', TXT), P('foot', '底部按钮区', 'footer', '.demo-item .demo-row', ['pad', 'ig']), P('mask', '遮罩', 'mask', '.demo-modal-mask', ['bg', 'op'], TODO)],
    'basic.drawer': [BTN('trig', '打开按钮', ':scope > .btn'), P('panel', '抽屉', 'section', '.demo-item', BOX), P('title', '标题', 'title', '.demo-item strong', TXT), P('label', '信息标签', 'body', 'dt', ['fs', 'color']), P('value', '信息内容', 'body', 'dd', ['fs', 'color']), P('foot', '底部按钮区', 'footer', '.demo-item .demo-row', ['pad', 'ig'])],
    'basic.message': [P('box', '提示条', 'root', '.demo-alert', [...BOX, 'fs', 'color']), P('icon', '图标', 'icon', '.demo-alert svg', ICON)],
    'basic.notification': [P('box', '通知框', 'root', '.demo-alert', BOX), P('title', '标题', 'title', '.demo-alert strong', TXT), P('desc', '内容', 'description', '.demo-alert .demo-caption, .demo-alert p', ['fs', 'color']), BTN('act', '操作按钮')],
    'basic.skeleton': [P('block', '占位块', 'root', '.demo-item', ['bg', 'radius', 'h']), P('title', '标题占位', 'title', '.demo-item strong', ['bg', 'h'])],
    'basic.spin': [P('icon', '加载图标', 'indicator', '.demo-loading', ICON), P('tip', '加载文字', 'tip', '.demo-loading + *, .demo-loading .demo-caption', ['fs', 'color'])],
    // ---------- 装饰与辅助 / 复合业务 ----------
    'basic.watermark': [P('mark', '水印文字', 'content', '.demo-watermark', ['color', 'fs', 'op'], TODO)],
    'basic.borderbeam': [P('beam', '流光边框', 'root', '.demo-beam', ['bc', 'bw', 'radius'], TODO)],
    'basic.affix': [P('box', '固钉容器', 'root', '.demo-affix', [...BOX], TODO)],
    'basic.proform': [P('field', '字段', 'ProForm.Item', '.form-field', ['ig'], TODO), P('label', '字段标签', 'label', '.form-field > span', TXT, TODO), P('input', '输入框', 'control', '.form-field .in', CTRL, { pv: false, states: ST_IN }), P('foot', '提交区', 'submitter', '.sample-footer', ['pad', 'ig'], TODO)],
    'basic.protable': [P('toolbar', '工具栏', 'toolbar', '.pro-toolbar', ['pad', 'bg'], TODO), P('search', '查询表单', 'search', '.pro-search', BOX, TODO), P('th', '表头', 'header.cell', 'thead th', ['fs', 'fw', 'color', 'bg'], TODO), P('td', '单元格', 'body.cell', 'tbody td', ['fs', 'color', 'py'], TODO)],
    'basic.prodescriptions': [P('label', '标签', 'label', 'dt', ['fs', 'color', 'bg'], TODO), P('value', '内容', 'content', 'dd', ['fs', 'color'], TODO)],
    'basic.prolist': [P('item', '列表项', 'item', '.demo-item', ['bg', 'pad', 'radius'], { pv: false, states: ST_HOVER }), P('title', '标题', 'item.title', '.demo-item strong', TXT, TODO), P('act', '操作区', 'actions', '.demo-item .btn', CTRL, TODO)],
    'basic.editableprotable': [P('th', '表头', 'header.cell', 'thead th', ['fs', 'fw', 'color', 'bg'], TODO), P('td', '单元格', 'body.cell', 'tbody td', ['fs', 'color', 'py'], { pv: false, states: [['', '默认'], [':focus-within', '编辑中']] }), P('add', '新增行按钮', 'add', '.pro-add', CTRL, TODO)],
    // ---------- 内置组合组件（结构见组合卡片） ----------
    'composite.entity_detail_card': [P('title', '对象标题', 'Card.title', 'h3, strong:first-child', TXT, TODO), P('status', '状态标签', 'Tag', '.tag', ['bg', 'color', 'fs', 'radius'], TODO), P('desc', '详情列表', 'Descriptions', 'dl', ['fs', 'color'], TODO), P('alert', '提醒', 'Alert', '.demo-alert', BOX, TODO), BTN('act', '操作按钮')],
    'composite.action_confirm_card': [P('title', '确认标题', 'Typography', 'strong', TXT, TODO), P('risk', '风险提示', 'Alert', '.demo-alert', BOX, TODO), P('desc', '明细', 'Descriptions', 'dl', ['fs', 'color'], TODO), BTN('ok', '确认按钮', '.btn.p'), BTN('cancel', '取消按钮', '.btn:not(.p)')],
    'composite.clarify_card': [P('title', '引导标题', 'Typography', 'strong', TXT, TODO), P('field', '填写项', 'Form.Item', '.form-field', ['ig'], TODO), BTN('submit', '提交按钮', '.btn.p'), BTN('skip', '跳过按钮', '.btn:not(.p)')],
    'composite.plan_select_card': [P('title', '比选标题', 'Typography', 'strong', TXT, TODO), P('plan', '方案卡', 'Card', '.demo-card', BOX, { pv: false, states: [['', '默认'], [':hover', '悬停'], ['.on', '已选']] }), P('price', '价格', 'Statistic', '.demo-number', ['fs', 'fw', 'color'], TODO), BTN('act', '选择按钮')]
  };

  // 每张卡片都有的外层部位
  const CARD = [
    P('card', '卡片容器', 'Card.root', '', ['bg', 'bw', 'bc', 'radius', 'pad', 'shadow', 'ig'], { states: ST_HOVER }),
    P('ctitle', '卡片标题', 'Card.title', '> div:first-child:not(.pv-bt)', TXT)
  ];

  const PROPS = {
    fs: ['字号', 'num', 'font-size', 'px', 10, 40], fw: ['字重', 'sel', 'font-weight', '', [['400', '常规'], ['500', '中等'], ['600', '半粗'], ['700', '粗']]],
    lh: ['行高', 'num', 'line-height', '', 1, 3, 0.1], color: ['文字 / 图标颜色', 'color', 'color'], bg: ['背景', 'color', 'background'],
    bw: ['边框粗细', 'num', 'border-width', 'px', 0, 6], bc: ['边框颜色', 'color', 'border-color'], radius: ['圆角', 'num', 'border-radius', 'px', 0, 32],
    pad: ['内边距', 'num', 'padding', 'px', 0, 40], px: ['左右内边距', 'num', 'padding-inline', 'px', 0, 40], py: ['上下内边距', 'num', 'padding-block', 'px', 0, 24],
    h: ['高度', 'num', 'min-height', 'px', 16, 240], gap: ['与下一项间距', 'num', 'margin-bottom', 'px', 0, 32], ig: ['内部元素间距', 'num', 'gap', 'px', 0, 32],
    isz: ['大小', 'num', '--sx-size', 'px', 8, 64], accent: ['选中色', 'color', 'accent-color'], op: ['不透明度', 'num', 'opacity', '', 0.1, 1, 0.05],
    shadow: ['阴影', 'sel', 'box-shadow', '', [['none', '无'], ['0 1px 2px rgba(16,24,40,.08)', '轻'], ['0 6px 18px -4px rgba(16,24,40,.14)', '中'], ['0 16px 36px -8px rgba(16,24,40,.22)', '重']]]
  };

  // 组合卡片里沿用内置结构的子组件（编辑页预览用的是简化画法）：部位键名和上面对齐，保存时两边的选择器合在一起，对话里的卡片同样生效
  const atomic = {
    Typography: [P('text', '文字', 'Typography', '.comp-head-title, .comp-body-txt, .comp-cap-txt', TXT)],
    Tag: [P('tag', '标签', 'Tag', '.comp-tag', ['fs', 'fw', 'color', 'bg', 'bw', 'bc', 'radius', 'px', 'h'])],
    Descriptions: [P('list', '列表', 'root', '.comp-dl', ['bw', 'bc', 'radius', 'pad', 'bg', 'ig']), P('label', '标签', 'label', 'dt', ['fs', 'fw', 'color']), P('value', '内容', 'content', 'dd', ['fs', 'fw', 'color'], { states: [['', '默认'], ['.hl', '高亮项']] })],
    Steps: [P('icon', '步骤圆点', 'itemIcon', '.comp-step-dot', ['bg', 'isz'], { states: [['', '等待'], ['.cur', '进行中'], ['.done', '已完成']] }), P('title', '步骤文字', 'itemTitle', '.comp-steps > span:not(.muted), .comp-steps > span.muted:has(i)', ['fs', 'fw', 'color']), P('rail', '箭头', 'itemRail', '.comp-steps > span.muted:not(:has(i))', ['color'])],
    Alert: [P('box', '提示框', 'root', '.comp-alert', [...BOX, 'fs', 'color'], { states: [['', '警告'], ['.a-info', '信息'], ['.a-success', '成功'], ['.a-error', '错误']] })],
    Table: [P('table', '表格', 'root', '.comp-tbl', ['bw', 'bc', 'radius', 'bg']), P('th', '表头', 'header.cell', '.comp-tbl th', ['fs', 'fw', 'color', 'bg', 'py', 'px']), P('tr', '行', 'body.row', '.comp-tbl tbody tr', ['bg'], { states: ST_ROW }), P('td', '单元格', 'body.cell', '.comp-tbl td', ['fs', 'color', 'py', 'px', 'bc'])],
    PlanGrid: [P('plan', '方案卡', 'Card', '[data-pvplan]', BOX, { states: ST_HOVER, sub: [P('name', '方案名', 'title', '[data-pvplan] b', TXT), P('price', '价格', 'Statistic', '[data-pvplan] > div:nth-of-type(1)', ['fs', 'fw', 'color']), P('desc', '说明', 'description', '[data-pvplan] > div:nth-of-type(2)', ['fs', 'color'])] }), P('badge', '推荐角标', 'Badge', '[data-pvplan] > span', ['bg', 'color', 'fs', 'radius'])],
    Statistic: [P('box', '数值块', 'root', 'div:has(> b)', BOX), P('title', '标题', 'title', '.xs.muted', ['fs', 'color']), P('value', '数值', 'content', 'div:has(> .xs.muted) > b', ['fs', 'fw', 'color'])],
    Select: [P('group', '选项组', 'root', '.opt-list', ['ig']), P('opt', '选项', 'item', '.opt-item', ['fs', 'color', 'bg', 'bw', 'bc', 'radius', 'pad'], { states: [['', '默认'], [':hover', '悬停'], ['.on', '选中']] })],
    Input: [P('input', '输入框', 'root / input', '.comp-in', CTRL, { states: ST_IN, sub: [P('ph', '占位文字', 'placeholder', '.comp-in::placeholder', ['color', 'fs'])] })],
    Rate: [P('label', '评分标题', 'label', '.comp-meta-cap', ['fs', 'fw', 'color']), P('star', '星星', 'item', '.star-btn', ['color', 'fs'], { states: [['', '未选'], [':hover', '悬停'], ['.on', '已选']] })],
    Button: [P('btn', '按钮', 'root', '.demo-btn', [...CTRL, 'fw'], { states: [['', '默认'], [':hover:not(:disabled)', '悬停'], [':active:not(:disabled)', '按下'], [':disabled', '禁用']] })]
  };
  const SIA_STYLE_PARTS = { byComp, CARD, PROPS, atomic, partsFor: id => [...CARD, ...(byComp[id] || [])] };
  if (typeof window !== 'undefined') window.SIA_STYLE_PARTS = SIA_STYLE_PARTS;
  if (typeof module !== 'undefined') module.exports = SIA_STYLE_PARTS;
})();
