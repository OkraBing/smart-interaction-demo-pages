import {customBasics, editBasic, codePreview} from './basic-code.js?v=mx8rdqrp-314';
import {additions,sortableList} from '../../../console/builtin-components/additions.mjs?v=extra1';
import {api, clear, copyText, dialog, el, failed, head, I, loading, replaceRoute, siteUrl, table, tabs} from '../core.js?v=mx8rdqrp-314';
import {applyStyle} from '../cards.js?v=mx8rdqrp-314';
import {createButton, validButtonHref} from '../../../console/builtin-components/button.mjs';

const styleGroups = ['appearance', 'layout'];
const buttonId = 'basic.button';
const hrefFor = id => '#/builtin/' + encodeURIComponent(id);
const runtimeMetrics = ['渲染成功', '曝光', '点击', '动作结果'];
const canvasTabs = [
  ['preview', '组件预览']
];
// 不交给 AI 选用、只作为其他组件的子组件出现的内置组件。catalog.json 不记这一项，在这里维护。
// 2026-12-10：布局类（只管排布）、依附类（要挂在别的组件上）、页面导航类也算仅作子组件，模型不能单独调用
const subOnlyReasons = {context: '对话里不适用', complex: '交互复杂，只作子组件', layout: '只负责排布，自己没有内容', attach: '要依附在其他组件上'};
const subOnlyComponents = {
  'basic.modal': 'context',
  'basic.drawer': 'context',
  'basic.affix': 'context',
  'basic.watermark': 'context',
  'basic.tour': 'context',
  'basic.floatbutton': 'context',
  'basic.layout': 'context',
  'basic.splitter': 'context',
  'basic.anchor': 'context',
  'basic.message': 'context',
  'basic.notification': 'context',
  'basic.grid': 'layout',
  'basic.flex': 'layout',
  'basic.space': 'layout',
  'basic.masonry': 'layout',
  'basic.divider': 'layout',
  'basic.icon': 'attach',
  'basic.badge': 'attach',
  'basic.avatar': 'attach',
  'basic.popover': 'attach',
  'basic.tooltip': 'attach',
  'basic.popconfirm': 'attach',
  'basic.borderbeam': 'attach',
  'basic.skeleton': 'attach',
  'basic.spin': 'attach',
  'basic.breadcrumb': 'context',
  'basic.menu': 'context',
  'basic.pagination': 'context',
  'basic.editableprotable': 'complex'
};
const groupLabels = {'复合业务组件': '高级组件'};
const groupLabel = name => groupLabels[name] || name;
const isComposite = component => component.metadata.kind === 'composite';
const isSubOnly = component => Object.hasOwn(subOnlyComponents, component.metadata.component_id);
const aiSelection = component => isSubOnly(component)
  ? {selectable: false, reason: subOnlyReasons[subOnlyComponents[component.metadata.component_id]]}
  : {selectable: true, reason: null};
const buttonEventModes = {
  action: '业务动作',
  navigate: '链接跳转',
  'submit / reset': '提交或重置表单'
};
// 组件目录按 Ant Design 6.7.3 核对后，部分属性改成了官方名（2026-12-09）。预览里的示例渲染仍按旧名取值，这里做新旧对照。
const PROP_LEGACY = {"composite.entity_detail_card": {"statusTone": {"from": "statusTone", "value_map": {"neutral": "default", "info": "processing", "success": "success", "warning": "warning", "danger": "error"}}, "size": {"from": "size", "value_map": {"small": "small", "medium": "medium", "large": "medium"}}}, "composite.action_confirm_card": {"size": {"from": "size", "value_map": {"small": "small", "medium": "medium", "large": "medium"}}, "items": {"from": "rows", "value_map": null, "wrap_array": false}}, "composite.clarify_card": {"size": {"from": "size", "value_map": {"small": "small", "medium": "medium", "large": "medium"}}}, "composite.plan_select_card": {"size": {"from": "size", "value_map": {"small": "small", "medium": "medium", "large": "medium"}}}, "basic.button": {"type": {"from": "variant", "value_map": null, "wrap_array": false}}, "basic.floatbutton": {"content": {"from": "label", "value_map": null, "wrap_array": false}, "type": {"from": "variant", "value_map": null, "wrap_array": false}}, "basic.typography": {"type": {"from": "tone", "value_map": {"default": null}, "wrap_array": false}}, "basic.divider": {"titlePlacement": {"from": "labelPlacement", "value_map": null, "wrap_array": false}, "orientation": {"from": "direction", "value_map": null, "wrap_array": false}}, "basic.flex": {"orientation": {"from": "direction", "value_map": {"row": "horizontal", "column": "vertical", "rowReverse": "horizontal", "columnReverse": "vertical"}, "wrap_array": false}, "justify": {"from": "justify", "value_map": {"spaceBetween": "space-between", "spaceAround": "space-around"}}, "gap": {"from": "gap", "value_map": {"none": null, "xs": "small", "sm": "small", "md": "medium", "lg": "large"}}}, "basic.grid": {"gutter": {"from": "gap", "value_map": {"none": 0, "xs": 4, "sm": 8, "md": 16, "lg": 24}, "wrap_array": false}, "rowGap": {"from": "rowGap", "value_map": {"none": 0, "xs": 4, "sm": 8, "md": 16, "lg": 24}}, "align": {"from": "align", "value_map": {"start": "top", "center": "middle", "end": "bottom"}}}, "basic.space": {"orientation": {"from": "direction", "value_map": {"row": "horizontal", "column": "vertical"}, "wrap_array": false}, "size": {"from": "gap", "value_map": {"none": 0, "xs": "small", "sm": "small", "md": "medium", "lg": "large"}, "wrap_array": false}}, "basic.masonry": {"gutter": {"from": "gap", "value_map": {"none": 0, "xs": 4, "sm": 8, "md": 16, "lg": 24}, "wrap_array": false}}, "basic.layout": {"width": {"from": "asideWidth", "value_map": null, "wrap_array": false}, "breakpoint": {"from": "collapseAt", "value_map": null, "wrap_array": false}, "collapsible": {"from": "collapsibleAside", "value_map": null, "wrap_array": false}}, "basic.splitter": {"orientation": {"from": "direction", "value_map": null, "wrap_array": false}}, "basic.anchor": {"targetOffset": {"from": "offset", "value_map": null, "wrap_array": false}}, "basic.dropdown": {"placement": {"from": "placement", "value_map": {"bottomStart": "bottomLeft", "bottomEnd": "bottomRight", "topStart": "topLeft", "topEnd": "topRight"}}, "trigger": {"from": "triggerMode", "value_map": null, "wrap_array": false}}, "basic.menu": {"theme": {"from": "variant", "value_map": {"subtle": "light"}, "wrap_array": false}, "mode": {"from": "direction", "value_map": null, "wrap_array": false}, "inlineCollapsed": {"from": "collapsed", "value_map": null, "wrap_array": false}, "selectedKeys": {"from": "selectedKey", "value_map": null, "wrap_array": true}, "defaultOpenKeys": {"from": "openKeys", "value_map": null, "wrap_array": false}}, "basic.pagination": {"current": {"from": "page", "value_map": null, "wrap_array": false}}, "basic.steps": {"type": {"from": "variant", "value_map": null, "wrap_array": false}, "size": {"from": "size", "value_map": {"large": "medium"}}, "orientation": {"from": "direction", "value_map": null, "wrap_array": false}}, "basic.tabs": {"type": {"from": "variant", "value_map": {"pill": "card"}, "wrap_array": false}, "tabPlacement": {"from": "tabPosition", "value_map": null, "wrap_array": false}, "items": {"from": "tabs", "value_map": null, "wrap_array": false}, "destroyOnHidden": {"from": "destroyOnHide", "value_map": null, "wrap_array": false}}, "basic.input": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "variant": {"from": "bordered", "value_map": {"true": "outlined", "false": "borderless"}, "wrap_array": false}, "type": {"from": "inputType", "value_map": null, "wrap_array": false}}, "basic.inputnumber": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "variant": {"from": "bordered", "value_map": {"true": "outlined", "false": "borderless"}, "wrap_array": false}, "suffix": {"from": "unit", "value_map": null, "wrap_array": false}}, "basic.select": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "variant": {"from": "bordered", "value_map": {"true": "outlined", "false": "borderless"}, "wrap_array": false}, "mode": {"from": "multiple", "value_map": {"true": "multiple", "false": null}, "wrap_array": false}, "showSearch": {"from": "searchable", "value_map": null, "wrap_array": false}}, "basic.radio": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "optionType": {"from": "variant", "value_map": {"default": "default", "button": "button", "card": "default"}, "wrap_array": false}, "orientation": {"from": "direction", "value_map": null, "wrap_array": false}}, "basic.checkbox": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}}, "basic.switch": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "checkedChildren": {"from": "checkedText", "value_map": null, "wrap_array": false}, "unCheckedChildren": {"from": "uncheckedText", "value_map": null, "wrap_array": false}}, "basic.datepicker": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "variant": {"from": "bordered", "value_map": {"true": "outlined", "false": "borderless"}, "wrap_array": false}}, "basic.timepicker": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "variant": {"from": "bordered", "value_map": {"true": "outlined", "false": "borderless"}, "wrap_array": false}, "minuteStep": {"from": "stepMinutes", "value_map": null, "wrap_array": false}}, "basic.slider": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "orientation": {"from": "direction", "value_map": null, "wrap_array": false}}, "basic.rate": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "tooltips": {"from": "labels", "value_map": null, "wrap_array": false}}, "basic.cascader": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "variant": {"from": "bordered", "value_map": {"true": "outlined", "false": "borderless"}, "wrap_array": false}, "changeOnSelect": {"from": "allowIntermediate", "value_map": null, "wrap_array": false}, "showSearch": {"from": "searchable", "value_map": null, "wrap_array": false}, "options": {"from": "nodes", "value_map": null, "wrap_array": false}}, "basic.treeselect": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "variant": {"from": "bordered", "value_map": {"true": "outlined", "false": "borderless"}, "wrap_array": false}, "showSearch": {"from": "searchable", "value_map": null, "wrap_array": false}, "treeData": {"from": "nodes", "value_map": null, "wrap_array": false}, "treeDefaultExpandedKeys": {"from": "defaultExpandedKeys", "value_map": null, "wrap_array": false}}, "basic.autocomplete": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "variant": {"from": "bordered", "value_map": {"true": "outlined", "false": "borderless"}, "wrap_array": false}}, "basic.mentions": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "prefix": {"from": "triggerChar", "value_map": null, "wrap_array": false}}, "basic.transfer": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "showSearch": {"from": "searchable", "value_map": null, "wrap_array": false}, "dataSource": {"from": "options", "value_map": null, "wrap_array": false}}, "basic.upload": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "listType": {"from": "listType", "value_map": {"pictureCard": "picture-card"}}, "maxCount": {"from": "maxFiles", "value_map": null, "wrap_array": false}, "fileList": {"from": "value", "value_map": null, "wrap_array": false}}, "basic.colorpicker": {"extra": {"from": "helperText", "value_map": null, "wrap_array": false}, "disabledAlpha": {"from": "allowAlpha", "value_map": {"true": false, "false": true}, "wrap_array": false}, "format": {"from": "format", "value_map": {"hsl": "hsb"}}}, "basic.form": {"layout": {"from": "formLayout", "value_map": null, "wrap_array": false}, "validateTrigger": {"from": "validateTrigger", "value_map": {"onSubmit": []}}}, "basic.card": {"variant": {"from": "variant", "value_map": {"elevated": "outlined", "filled": "borderless"}}, "size": {"from": "size", "value_map": {"large": "medium"}}}, "basic.table": {"sticky": {"from": "stickyHeader", "value_map": null, "wrap_array": false}, "dataSource": {"from": "rows", "value_map": null, "wrap_array": false}}, "basic.descriptions": {"column": {"from": "columns", "value_map": null, "wrap_array": false}, "layout": {"from": "labelLayout", "value_map": null, "wrap_array": false}}, "basic.statistic": {"title": {"from": "label", "value_map": null, "wrap_array": false}, "trendTone": {"from": "trendTone", "value_map": {"auto": null, "positive": "success", "negative": "danger", "neutral": "default"}}}, "basic.listy": {"height": {"from": "maxHeight", "value_map": null, "wrap_array": false}}, "basic.tag": {"color": {"from": "tone", "value_map": {"neutral": "default", "info": "processing", "success": "success", "warning": "warning", "danger": "error", "brand": "processing"}, "wrap_array": false}, "variant": {"from": "variant", "value_map": {"subtle": "filled", "solid": "solid", "outlined": "outlined"}}}, "basic.badge": {"text": {"from": "label", "value_map": null, "wrap_array": false}, "status": {"from": "tone", "value_map": {"danger": "error", "info": "processing", "success": "success", "warning": "warning", "processing": "processing", "neutral": "default"}, "wrap_array": false}, "overflowCount": {"from": "maxCount", "value_map": null, "wrap_array": false}}, "basic.image": {"fit": {"from": "fit", "value_map": {"scaleDown": "scale-down"}}}, "basic.timeline": {"mode": {"from": "variant", "value_map": {"left": "start", "alternate": "alternate", "right": "end"}, "wrap_array": false}, "reverse": {"from": "order", "value_map": {"asc": "false", "desc": "true"}, "wrap_array": false}}, "basic.tree": {"height": {"from": "maxHeight", "value_map": null, "wrap_array": false}, "treeData": {"from": "nodes", "value_map": null, "wrap_array": false}}, "basic.collapse": {"expandIconPlacement": {"from": "expandIconPosition", "value_map": null, "wrap_array": false}, "activeKey": {"from": "openKeys", "value_map": null, "wrap_array": false}, "destroyOnHidden": {"from": "destroyOnClose", "value_map": null, "wrap_array": false}}, "basic.carousel": {"arrows": {"from": "showArrows", "value_map": null, "wrap_array": false}, "dots": {"from": "showDots", "value_map": null, "wrap_array": false}, "infinite": {"from": "loop", "value_map": null, "wrap_array": false}, "autoplaySpeed": {"from": "intervalMs", "value_map": null, "wrap_array": false}}, "basic.calendar": {"mode": {"from": "mode", "value_map": {"week": "month", "agenda": "month"}}, "value": {"from": "selectedDate", "value_map": null, "wrap_array": false}}, "basic.empty": {"imageType": {"from": "imageType", "value_map": {"search": "simple"}}}, "basic.qrcode": {"status": {"from": "expired", "value_map": {"true": "expired", "false": "active"}, "wrap_array": false}}, "basic.popover": {"arrow": {"from": "showArrow", "value_map": null, "wrap_array": false}, "placement": {"from": "placement", "value_map": {"start": "left", "end": "right", "topStart": "topLeft", "topEnd": "topRight", "bottomStart": "bottomLeft", "bottomEnd": "bottomRight"}}, "trigger": {"from": "triggerMode", "value_map": null, "wrap_array": false}}, "basic.tooltip": {"title": {"from": "text", "value_map": null, "wrap_array": false}, "placement": {"from": "placement", "value_map": {"start": "left", "end": "right"}}, "trigger": {"from": "triggerMode", "value_map": null, "wrap_array": false}, "mouseEnterDelay": {"from": "delayMs", "value_map": null, "wrap_array": false}}, "basic.tour": {"type": {"from": "tone", "value_map": null, "wrap_array": false}, "placement": {"from": "placement", "value_map": {"start": "left", "end": "right"}}}, "basic.alert": {"type": {"from": "tone", "value_map": {"info": "info", "success": "success", "warning": "warning", "danger": "error"}, "wrap_array": false}, "variant": {"from": "variant", "value_map": {"subtle": "filled", "outlined": "outlined", "solid": "filled"}}}, "basic.result": {"subTitle": {"from": "description", "value_map": null, "wrap_array": false}}, "basic.progress": {"type": {"from": "shape", "value_map": null, "wrap_array": false}, "status": {"from": "status", "value_map": {"running": "active", "success": "success", "error": "exception", "paused": "normal"}}, "percent": {"from": "value", "value_map": null, "wrap_array": false}}, "basic.popconfirm": {"okText": {"from": "confirmLabel", "value_map": null, "wrap_array": false}, "cancelText": {"from": "cancelLabel", "value_map": null, "wrap_array": false}, "placement": {"from": "placement", "value_map": {"top": "top", "bottom": "bottom", "start": "left", "end": "right"}}}, "basic.modal": {"okText": {"from": "confirmLabel", "value_map": null, "wrap_array": false}, "cancelText": {"from": "cancelLabel", "value_map": null, "wrap_array": false}, "width": {"from": "width", "value_map": {"small": "420", "medium": "560", "large": "760"}}, "mask.closable": {"from": "maskClosable", "value_map": null, "wrap_array": false}, "destroyOnHidden": {"from": "destroyOnClose", "value_map": null, "wrap_array": false}}, "basic.drawer": {"placement": {"from": "placement", "value_map": {"end": "right", "start": "left", "top": "top", "bottom": "bottom"}}, "size": {"from": "width", "value_map": {"small": "default", "medium": "default", "large": "large"}, "wrap_array": false}, "mask.closable": {"from": "maskClosable", "value_map": null, "wrap_array": false}, "destroyOnHidden": {"from": "destroyOnClose", "value_map": null, "wrap_array": false}}, "basic.message": {"content": {"from": "text", "value_map": null, "wrap_array": false}, "tone": {"from": "tone", "value_map": {"info": "info", "success": "success", "warning": "warning", "danger": "error", "loading": "loading"}}, "top": {"from": "topOffset", "value_map": null, "wrap_array": false}, "duration": {"from": "durationMs", "value_map": null, "wrap_array": false}, "key": {"from": "dedupeKey", "value_map": null, "wrap_array": false}}, "basic.notification": {"tone": {"from": "tone", "value_map": {"info": "info", "success": "success", "warning": "warning", "danger": "error"}}, "placement": {"from": "placement", "value_map": {"topEnd": "topRight", "topStart": "topLeft", "bottomEnd": "bottomRight", "bottomStart": "bottomLeft"}}, "duration": {"from": "durationMs", "value_map": null, "wrap_array": false}, "key": {"from": "dedupeKey", "value_map": null, "wrap_array": false}}, "basic.skeleton": {"active": {"from": "animated", "value_map": null, "wrap_array": false}}, "basic.spin": {"description": {"from": "label", "value_map": null, "wrap_array": false}, "spinning": {"from": "active", "value_map": null, "wrap_array": false}, "delay": {"from": "delayMs", "value_map": null, "wrap_array": false}}, "basic.watermark": {"content": {"from": "text", "value_map": null, "wrap_array": false}}, "basic.borderbeam": {"color": {"from": "tone", "value_map": {"accent": "primary", "info": "primary", "success": "success", "warning": "warning"}, "wrap_array": false}, "lineWidth": {"from": "borderWidth", "value_map": null, "wrap_array": false}, "duration": {"from": "durationMs", "value_map": null, "wrap_array": false}}, "basic.proform": {"layout": {"from": "formLayout", "value_map": null, "wrap_array": false}}, "basic.protable": {"headerTitle": {"from": "title", "value_map": null, "wrap_array": false}, "sticky": {"from": "stickyHeader", "value_map": null, "wrap_array": false}, "search": {"from": "searchable", "value_map": {"true": {}, "false": false}, "wrap_array": false}, "dataSource": {"from": "rows", "value_map": null, "wrap_array": false}}, "basic.prodescriptions": {"column": {"from": "columns", "value_map": null, "wrap_array": false}}, "basic.prolist": {"headerTitle": {"from": "title", "value_map": null, "wrap_array": false}, "variant": {"from": "variant", "value_map": {"card": "outlined", "divided": "borderless", "plain": "borderless"}}, "grid": {"from": "columns", "value_map": null, "wrap_array": false}, "rowSelection": {"from": "selectable", "value_map": {"true": {}, "false": false}, "wrap_array": false}, "dataSource": {"from": "items", "value_map": null, "wrap_array": false}}, "basic.editableprotable": {"headerTitle": {"from": "title", "value_map": null, "wrap_array": false}, "editMode": {"from": "editMode", "value_map": {"single": "single", "multiple": "multiple", "cell": "single"}}, "value": {"from": "rows", "value_map": null, "wrap_array": false}, "maxLength": {"from": "maxRows", "value_map": null, "wrap_array": false}}};
const legacyKey = v => v === true ? 'true' : v === false ? 'false' : typeof v === 'string' ? v : JSON.stringify(v);
// 事件名改成了官方写法（onChange 等）；示例渲染仍发旧名，记录到「最近一次事件」时换成新名。
const EVENT_NAMES = {"composite.entity_detail_card": {"action": "onAction"}, "composite.action_confirm_card": {"confirm": "onConfirm", "cancel": "onCancel"}, "composite.clarify_card": {"submit": "onSubmit", "skip": "onSkip"}, "composite.plan_select_card": {"submit": "onSubmit", "skip": "onSkip"}, "basic.floatbutton": {"press": "onClick"}, "basic.typography": {"copy": "onCopy", "expand": "onExpand"}, "basic.layout": {"regionToggle": "onCollapse"}, "basic.splitter": {"resizeEnd": "onResizeEnd"}, "basic.anchor": {"navigate": "onClick"}, "basic.breadcrumb": {"navigate": "onClick"}, "basic.dropdown": {"select": "onMenuClick", "openChange": "onOpenChange"}, "basic.menu": {"select": "onSelect", "expand": "onOpenChange"}, "basic.pagination": {"pageChange": "onChange"}, "basic.steps": {"stepSelect": "onChange"}, "basic.tabs": {"tabChange": "onChange"}, "basic.input": {"change": "onChange", "enter": "onPressEnter"}, "basic.inputnumber": {"change": "onChange", "commit": "onPressEnter"}, "basic.select": {"change": "onChange", "search": "onSearch"}, "basic.radio": {"change": "onChange"}, "basic.checkbox": {"change": "onChange"}, "basic.switch": {"change": "onChange"}, "basic.datepicker": {"change": "onChange", "openChange": "onOpenChange"}, "basic.timepicker": {"change": "onChange"}, "basic.slider": {"change": "onChange", "commit": "onChangeComplete"}, "basic.rate": {"change": "onChange"}, "basic.cascader": {"change": "onChange"}, "basic.treeselect": {"change": "onChange", "loadChildren": "onLoadData"}, "basic.autocomplete": {"search": "onSearch", "select": "onSelect", "change": "onChange"}, "basic.mentions": {"search": "onSearch", "select": "onSelect", "change": "onChange"}, "basic.transfer": {"change": "onChange"}, "basic.upload": {"uploadComplete": "onUploadSuccess", "remove": "onRemove", "error": "onUploadError"}, "basic.colorpicker": {"change": "onChange", "changeEnd": "onChangeComplete"}, "basic.form": {"change": "onValuesChange", "submit": "onFinish", "validationFailed": "onFinishFailed", "reset": "onReset"}, "basic.card": {"action": "onAction"}, "basic.table": {"sort": "onSortChange", "select": "onSelectChange", "pageChange": "onPageChange"}, "basic.listy": {"itemSelect": "onItemClick", "loadMore": "onLoadMore"}, "basic.tag": {"remove": "onClose"}, "basic.image": {"previewOpen": "onPreviewOpen", "previewClose": "onPreviewClose", "error": "onError"}, "basic.timeline": {"itemSelect": "onItemClick"}, "basic.tree": {"expand": "onExpand", "select": "onSelect", "check": "onCheck"}, "basic.collapse": {"change": "onChange"}, "basic.carousel": {"change": "afterChange"}, "basic.calendar": {"daySelect": "onSelect", "monthChange": "onPanelChange"}, "basic.segmented": {"change": "onChange"}, "basic.empty": {"action": "onAction"}, "basic.qrcode": {"refresh": "onRefresh"}, "basic.popover": {"openChange": "onOpenChange"}, "basic.tour": {"stepChange": "onChange", "finish": "onFinish", "dismiss": "onClose"}, "basic.alert": {"dismiss": "onClose"}, "basic.result": {"action": "onAction"}, "basic.progress": {"progressUpdate": "onProgress"}, "basic.popconfirm": {"confirm": "onConfirm", "cancel": "onCancel"}, "basic.modal": {"confirm": "onOk", "cancel": "onCancel"}, "basic.drawer": {"close": "onClose"}, "basic.message": {"shown": "onShow", "dismissed": "onClose"}, "basic.notification": {"action": "onAction", "dismiss": "onClose"}, "basic.affix": {"affixedChange": "onChange"}, "basic.proform": {"stepChange": "onCurrentChange", "submit": "onFinish", "validationFailed": "onFinishFailed", "reset": "onReset"}, "basic.protable": {"query": "onSubmit", "sort": "onChange", "select": "onSelectChange"}, "basic.prodescriptions": {"action": "onAction"}, "basic.prolist": {"query": "onSubmit", "itemAction": "onItemAction"}, "basic.editableprotable": {"edit": "onValuesChange", "save": "onSave", "cancel": "onCancel"}};
const eventName = (componentId, name) => EVENT_NAMES[componentId]?.[name] || name;
function toLegacyProps(componentId, props) {
  const map = PROP_LEGACY[componentId];
  if (!map || !props) return props;
  const out = {...props};
  for (const [name, info] of Object.entries(map)) {
    if (!(name in props)) continue;
    let value = props[name];
    if (info.wrap_array && Array.isArray(value)) value = value[0];
    if (info.value_map) {
      const hit = Object.entries(info.value_map).find(([, next]) => legacyKey(next) === legacyKey(value));
      if (hit) value = hit[0] === 'true' ? true : hit[0] === 'false' ? false : hit[0];
    }
    out[info.from] = value;
  }
  return out;
}
function fromLegacyProps(componentId, sample) {
  const map = PROP_LEGACY[componentId];
  if (!map || !sample) return sample;
  const out = {...sample};
  for (const [name, info] of Object.entries(map)) {
    if (!(info.from in sample)) continue;
    let value = sample[info.from];
    if (info.value_map && legacyKey(value) in info.value_map) value = info.value_map[legacyKey(value)];
    if (info.wrap_array && value != null && !Array.isArray(value)) value = [value];
    if (info.from !== name) delete out[info.from];
    out[name] = value;
  }
  return out;
}
function legacyComposition(node) {
  if (Array.isArray(node)) return node.map(legacyComposition);
  if (!node || typeof node !== 'object') return node;
  const out = {};
  for (const [key, value] of Object.entries(node)) out[key] = legacyComposition(value);
  if (node.componentId && node.props) {
    const id = node.componentId.includes('.') ? node.componentId : 'basic.' + node.componentId.toLowerCase();
    out.props = toLegacyProps(id, node.props);
  }
  return out;
}
const buttonStyleLabels = {
  variant: {primary: '主按钮', default: '次按钮', dashed: '虚线按钮', text: '文字按钮', link: '链接按钮'},
  shape: {default: '默认', round: '圆角', circle: '圆形'}
};

const aiCanSet = field => ['Allow', 'Restricted'].includes(field.ai_access?.access);
const propertyOptions = field => field.enum?.length ? field.enum : field.type === 'boolean' ? [false, true] : [];
const propertyRange = field => field.constraints ? field.constraints + (field.unit ? ' ' + field.unit : '') : null;
const propertyLimits = field => [...new Set([propertyRange(field), field.ai_access?.constraints]
  .filter(limit => limit && !(field.enum?.length && limit.startsWith('仅允许在可选枚举'))))];
const componentProperties = component => Object.assign({}, ...Object.values(component.props_schema));
const aiUsageLabels = {generate: 'AI 填写内容', host: '仅运行时', runtime: '仅运行时', hidden: '内容固化'};

function childComponents(schema) {
  if (schema.mode === 'free') return schema.children?.allowed_components || [];
  if (schema.mode === 'slots') return (schema.slots || []).flatMap(slot => slot.allowed_components || []);
  return [];
}

function isUnset(value) {
  return value === undefined || value === null || value === '';
}

function buttonClickPayload({actionType, actionId, href, target}) {
  if (actionType === 'action') return {actionId};
  if (actionType === 'navigate') return {href: validButtonHref(href), target};
  return {htmlType: actionType};
}

function aiUsage(component) {
  const mode = component.ai_metadata.usage_mode;
  return aiUsageLabels[mode] ?? (Object.values(componentProperties(component)).some(aiCanSet) ? aiUsageLabels.generate : aiUsageLabels.hidden);
}

// catalog.json 里的 Allow / Restricted / Deny / Runtime Only 只在显示时换成四种 AI 权限。
const accessMeta = {
  Allow: ['自由生成', 'tag-allow'],
  Restricted: ['受限生成', 'tag-restricted'],
  'Runtime Only': ['禁止使用', 'tag-runtime'],
  Deny: ['固定赋值', 'tag-deny']
};
const themeTier = ['跟随主题', 'tag-theme'];
const tierOrder = ['Allow', 'Restricted', 'Deny', 'Runtime Only', 'theme'];
const tierKey = field => field.managed_by === 'theme' ? 'theme' : field.ai_access?.access;
const tierMeta = key => key === 'theme' ? themeTier : accessMeta[key];

function tierTag(key) {
  const meta = tierMeta(key);
  return meta ? el('span.tag.setting-tag.' + meta[1], {}, meta[0]) : el('span.muted', {}, '未配置');
}

function permissionScope(field) {
  if (!aiCanSet(field)) return el('span.muted', {}, '—');
  const values = propertyOptions(field);
  const limits = propertyLimits(field).filter(limit => !limit.startsWith('允许 AI 按任务上下文生成或填写'));
  return values.length || limits.length ? el('div', {}, [
    values.length ? el('code', {}, values.join(' | ')) : null,
    ...limits.map(limit => el('div', {}, limit))
  ]) : el('span.muted', {}, '—');
}

// 中文按约 1.5 字符 / token、其余按约 4 字符 / token 粗估。
function estimateTokens(text) {
  const wide = (text.match(/[⺀-鿿豈-﫿＀-￯]/g) || []).length;
  return Math.ceil(wide / 1.5 + (text.length - wide) / 4);
}

function readableTable(columns, rows, caption) {
  const grid = table(columns, rows, {dense: true, flush: true, caption});
  grid.tabIndex = 0;
  grid.setAttribute('role', 'region');
  grid.setAttribute('aria-label', caption);
  return grid;
}

function styleFallbackLabel(field) {
  if (field.managed_by === 'theme') return '跟随主题';
  const description = field.description || '';
  if (description.includes('跟随主题')) return '跟随主题';
  if (description.includes('继承父级文字颜色')) return '继承父级文字颜色';
  if (description.includes('留空同列间距')) return '与列间距一致';
  if (field.tier !== 'free_style') return '未设置';
  if (field.name === 'opacity') return '1';
  if (field.name === 'width' || field.name === 'height') return '自适应';
  return '组件默认';
}

function componentSelectionSections(component, byId) {
  const {not_use_cases, similar_components} = component.ai_metadata;
  return [
    ['何时不用', not_use_cases],
    ['相似组件区分', similar_components]
  ].filter(([, rules]) => rules?.length).map(([label, rules]) => [label, rules.map(rule => {
    if (typeof rule === 'string') return rule;
    const alternatives = (rule.alternatives || []).map(id => ({
      id, name: byId.get(id)?.metadata.name || HIDDEN_NAMES.get(id) || id, selectable: !Object.hasOwn(subOnlyComponents, id), hidden: !byId.has(id)
    }));
    return {...rule, alternatives};
  })]);
}

// 给模型的说明里不推荐「仅作子组件」的组件：替代项只剩这类组件时，「何时不用」保留场景，「相似组件区分」整条去掉。
function modelSelectionSections(sections) {
  return sections.map(([label, rules]) => [label, rules.flatMap(rule => {
    if (typeof rule === 'string' || !rule.alternatives.length) return [rule];
    const alternatives = rule.alternatives.filter(alternative => alternative.selectable);
    if (alternatives.length) return [{...rule, alternatives}];
    return label === '何时不用' ? [{...rule, alternatives, note: null}] : [];
  })]).filter(([, rules]) => rules.length);
}

function selectionRuleContent(rule, renderComponent = ({name}) => name) {
  if (typeof rule === 'string') return [rule];
  const {scenario, alternatives, note} = rule;
  if (!alternatives.length) return [scenario, '时勿用'];
  return [scenario, '时用 ', ...alternatives.flatMap((alternative, index) => [
    index ? ' 或 ' : null, renderComponent(alternative)
  ]), note ? '（' + note + '）' : null];
}

const { projectRows, buttonDemoAction, demoConfiguration } = (() => {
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
const projectRows = [{id: 'p1', name: '客户门户', status: '进行中'}, {id: 'p2', name: '预约平台', status: '已完成'}];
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

const buttonDemoAction = {actionId: 'save-settings', label: '保存设置'};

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
    description: '选好团队规模与预算区间后，为您直接匹配最合适的部署方案',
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

function demoConfiguration(component) {
  const configuration = {};
  for (const fields of Object.values(component.props_schema)) {
    for (const field of Object.values(fields)) {
      if (Object.hasOwn(field, 'default')) configuration[field.name] = field.default;
    }
  }
  const styleFields = new Set(styleGroups.flatMap(group => Object.keys(component.props_schema[group] || {})));
  for (const [key, value] of Object.entries(fromLegacyProps(component.metadata.component_id, demos[component.metadata.name] || {}))) {
    if (!styleFields.has(key)) configuration[key] = value;
  }
  return structuredClone(configuration);
}
  return { projectRows, buttonDemoAction, demoConfiguration };
})();
const { applyFreeStyles, renderDemo } = (() => {
const logo = siteUrl('app/img/logo.svg');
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

function applyFreeStyles(node, p = {}) {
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
    'aria-label': '预览选项', multiple, disabled: Boolean(disabled),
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
    'aria-label': p.label || p.placeholder || '预览输入',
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

function cascaderOptions(items = [], parent = []) {
  return items.flatMap(item => {
    const path = [...parent, item.key];
    return [{...item, key: JSON.stringify(path)}, ...cascaderOptions(item.children, path)];
  });
}

function dataTable(columns = [], items = []) {
  return table(columns.map(c => ({key: c.key, label: c.label, render: item => valueOf(item[c.key])})),
    items, {dense: true, flush: true, caption: '预览数据'});
}

function tablePreview(props, rows = props.rows) {
  const node = dataTable(props.columns, rows);
  const showHeader = props.showHeader !== false;
  node.classList.add('demo-data-table');
  node.classList.toggle('is-bordered', props.bordered === true);
  node.classList.toggle('is-striped', props.striped === true);
  node.classList.toggle('has-sticky-header', showHeader && props.stickyHeader === true && Boolean(props.maxHeight));
  node.querySelector('thead').hidden = !showHeader;
  if (props.maxHeight) node.style.maxHeight = props.maxHeight;
  return node;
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

function actionsBar(items = [], emit, eventName = 'action') {
  return row((items || []).filter(Boolean).map(item =>
    actionButton(item.label, () => emit(eventName, {actionId: item.actionId}))));
}

function periodContent(items = [], index = 0, emit) {
  if (!items.length) return caption('请为轮播添加子组件');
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

const demoGaps = {none: 0, xs: 4, sm: 8, md: 12, lg: 20};

function flowDemo(props, emit, slots) {
  const node = references(slots.children, emit);
  const align = {start: 'flex-start', end: 'flex-end'};
  const justify = {...align, spaceBetween: 'space-between', spaceAround: 'space-around'};
  Object.assign(node.style, {
    flexDirection: ({rowReverse: 'row-reverse', columnReverse: 'column-reverse'})[props.direction] || props.direction || 'row',
    flexWrap: props.wrap === false ? 'nowrap' : 'wrap',
    gap: (demoGaps[props.gap] ?? 8) + 'px',
    alignItems: align[props.align] || props.align || 'stretch',
    justifyContent: justify[props.justify] || props.justify || 'flex-start'
  });
  return node;
}

function overlay(p, emit, slots, dismissEvent) {
  const bodyRef = slots.body || p.content;
  const content = el('div.demo-item', {hidden: p.open === false}, [
    el('strong', {}, p.title || ''),
    p.subtitle ? caption(p.subtitle) : null,
    renderRef(bodyRef, emit),
    p.showFooter === false ? null : row(
      p.confirmLabel ? actionButton(p.confirmLabel, () => emit('confirm', {actionId: p.confirmActionId})) : null,
      p.closable === false ? null : actionButton(p.cancelLabel || '关闭', () => {
        content.hidden = true;
        emit(dismissEvent, {reason: 'cancel'});
      })
    )
  ]);
  return stack(actionButton('打开', () => { content.hidden = false; }), content);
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
    p.expired && p.refreshable !== false ? actionButton('已过期，点击刷新', () => emit('refresh', {resourceId: p.id || 'preview-qrcode'})) : null
  );
}

const renderers = {
  ...additions,
  FloatButton: (p, emit) => el('button.btn.demo-float', {
    type: 'button', 'data-variant': p.variant, 'data-shape': p.shape, disabled: Boolean(p.disabled),
    'aria-label': p.label, onclick: () => emit('press', {actionId: p.actionId})
  }, [p.icon ? I(p.icon) : p.label, p.badgeCount ? el('span.demo-float-count', {}, p.badgeCount) : null]),
  Icon: p => el('span.demo-icon', {
    role: p.decorative ? null : 'img', 'aria-label': p.decorative ? null : p.label,
    style: p.color ? {color: p.color} : null
  }, I(p.icon || p.iconId || 'check')),
  Typography: (p, emit) => el('div.demo-stack.demo-typography', {'data-tone': p.tone, 'data-variant': p.variant}, [
    el('p.demo-text', {
      style: p.ellipsis && p.maxLines ? 'display:-webkit-box;-webkit-box-orient:vertical;overflow:hidden;-webkit-line-clamp:' + Math.max(1, p.maxLines) : null
    }, p.text),
    p.copyable ? actionButton('复制文本', () => emit('copy', {textId: p.id || 'preview-text'})) : null
  ]),
  Divider: p => el('div.demo-divider', {
    class: p.dashed ? 'is-dashed' : '', 'data-direction': p.direction,
    style: '--demo-divider-thickness:' + (Number(p.thickness) || 1) + 'px'
  }, p.label),
  Flex: flowDemo,
  Grid: (p, emit, s) => el('div', {style: `display:grid;grid-template-columns:repeat(${Math.max(1, p.columns || 2)},minmax(0,1fr));column-gap:${demoGaps[p.gap] ?? 8}px;row-gap:${demoGaps[p.rowGap] ?? demoGaps[p.gap] ?? 8}px`},
    (s.children || []).map(item => renderRef(item, emit))),
  Layout: (p, emit, s) => stack(row(renderRef(s.main, emit), renderRef(s.aside, emit)), renderRef(s.footer, emit)),
  Masonry: (p, emit, s) => references(s.children, emit),
  Space: flowDemo,
  Splitter: (p, emit, s) => el('div.demo-row.demo-splitter', {'data-direction': p.direction}, [
    ...[s.first, s.second].filter(Boolean).map(pane => el('div.demo-item', {}, renderRef(pane, emit)))
  ]),
  Anchor: (p, emit) => stack(
    p.title ? el('strong', {}, p.title) : null,
    row((p.items || []).map(item => actionButton(item.label, () => emit('navigate', {key: item.key}))))
  ),
  Breadcrumb: p => el('p.demo-text', {}, (p.items || []).slice(p.showRoot === false ? 1 : 0).map(labelOf).join(` ${p.separator || '/'} `)),
  Dropdown: (p, emit) => el('details.demo-pop.demo-dropdown', {
    'data-variant': p.variant,
    ontoggle: event => emit('openChange', {open: event.currentTarget.open})
  }, [
    el('summary.btn', {}, p.triggerLabel || '下拉操作'),
    actionsBar(p.actions || p.items, emit, 'select')
  ]),
  Menu: (p, emit) => el('div.demo-menu', {'data-variant': p.variant},
    optionList(p.items, p.selectedKey, key => emit('select', {key}))),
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
  Tabs: (p, emit, s) => el('div.demo-tabs', {'data-variant': p.variant},
    tabsDemo(p.tabs || p.items || [], s.tabPanel || {}, p.activeKey, emit)),
  AutoComplete: (p, emit) => stack(inputControl(p, emit), picker(p.options, p.value, value => emit('change', {value}), false, p.disabled)),
  Cascader: (p, emit) => fieldWrap(p, picker(
    cascaderOptions(p.nodes || p.options), JSON.stringify(p.value),
    value => emit('change', {paths: [JSON.parse(value)]}), false, p.disabled
  )),
  Checkbox: (p, emit) => p.mode === 'single'
    ? optionList([{key: 'checked', label: p.label || '确认勾选'}], p.checked ? ['checked'] : [], sel => emit('change', {checked: sel.length > 0}), 'checkbox', p.disabled)
    : fieldWrap(p, optionList(p.options, p.value, value => emit('change', {checkedKeys: value}), 'checkbox', p.disabled)),
  ColorPicker: (p, emit) => fieldWrap(p, row(el('input', {
    type: 'color', disabled: Boolean(p.disabled),
    value: /^#[0-9a-f]{6}$/i.test(p.value || p.defaultValue) ? (p.value || p.defaultValue) : '#3e63dd',
    'aria-label': p.label || '预览颜色',
    oninput: event => emit('change', {value: event.currentTarget.value})
  }), p.showText === false ? null : caption(p.value || p.defaultValue))),
  Input: (p, emit) => inputControl(p, emit),
  InputNumber: (p, emit) => inputControl(p, emit, 'number'),
  Mentions: (p, emit) => inputControl(p, emit),
  Radio: (p, emit) => el('div.demo-radio', {'data-variant': p.variant},
    fieldWrap(p, optionList(p.options, p.value, value => emit('change', {key: value}), 'radio', p.disabled))),
  Rate: (p, emit) => fieldWrap(p, row(Array.from({length: Math.max(1, p.count || 5)}, (_, index) => {
    const labelText = p.labels?.[index] || `${index + 1} 分`;
    return el('button.btn', {
      type: 'button', 'aria-label': labelText, disabled: Boolean(p.disabled || p.readOnly),
      onclick: () => emit('change', {score: index + 1})
    }, el('span.demo-rating-icon', {class: index < (p.value ?? 0) ? 'is-filled' : ''},
      ({heart: '♥', thumb: '👍'})[p.icon] || '★'));
  }))),
  Select: (p, emit) => fieldWrap(p, picker(p.options, p.value, value => emit('change', {keys: value}), p.multiple, p.disabled)),
  Slider: (p, emit) => fieldWrap(p, row(el('input', {
    type: 'range', 'aria-label': p.label || '预览滑块', disabled: Boolean(p.disabled),
    min: p.min ?? 0, max: p.max ?? 100,
    value: Array.isArray(p.value) ? p.value[0] : (p.value ?? 0),
    step: p.step ?? 1,
    oninput: event => emit('change', {value: event.currentTarget.valueAsNumber})
  }), caption((p.value ?? 0) + (p.unit || '')))),
  Switch: (p, emit) => optionList([{key: 'on', label: p.label}], p.checked ? ['on'] : [],
    selected => emit('change', {checked: selected.length > 0}), 'checkbox', p.disabled || p.loading),
  TimePicker: (p, emit) => inputControl({...p, step: (p.stepMinutes || 1) * 60}, emit, 'time'),
  Transfer: (p, emit) => {
    let previous = new Set(p.targetKeys);
    return fieldWrap(p, optionList(p.options || p.items, p.targetKeys, targetKeys => {
      const next = new Set(targetKeys);
      const added = targetKeys.filter(key => !previous.has(key));
      const movedKeys = added.length ? added : [...previous].filter(key => !next.has(key));
      previous = next;
      emit('change', {targetKeys, movedKeys, direction: added.length ? 'right' : 'left'});
    }, 'checkbox', p.disabled));
  },
  TreeSelect: (p, emit) => fieldWrap(p, picker(flattenTree(p.nodes), p.value, value => emit('change', {keys: value}), p.multiple, p.disabled)),
  Upload: (p, emit) => {
    let fileSequence = 0;
    return fieldWrap(p, stack(el('input', {
      type: 'file', accept: (p.accept || []).join(','), multiple: p.multiple, disabled: Boolean(p.disabled),
      'aria-label': p.label || '选择文件',
      onchange: event => {
        for (const {name, size} of event.currentTarget.files) {
          emit('uploadComplete', {fileId: 'preview-file-' + (++fileSequence), name, size});
        }
      }
    }), caption('仅记录文件名和大小。')));
  },
  Avatar: p => el('div.demo-row.demo-avatar', {'data-shape': p.shape}, [image(p.src, p.alt || p.name), caption(p.name)]),
  Badge: p => row(caption(p.label), el('div.demo-badge', {'data-tone': p.tone}, p.mode === 'dot' || p.mode === 'status'
    ? row(el('span.demo-status-dot', {'aria-label': p.mode === 'dot' ? '有更新' : null, role: p.mode === 'dot' ? 'img' : null}),
      p.mode === 'status' ? caption((optionTitles[p.tone] || p.tone || '中性').split(' (')[0]) : null)
    : el('span.tag', {}, p.count > (p.maxCount || 99) ? (p.maxCount || 99) + '+' : String(p.count ?? 0)))),
  Calendar: p => stack(el('strong', {}, p.month), displayItems(p.items)),
  Card: (p, emit, s) => el('div.sample.demo-stack.demo-card', {'data-variant': p.variant}, [
    row(el('strong', {}, p.title), p.subtitle ? caption(p.subtitle) : null, renderRef(s.headerExtra, emit)),
    image(p.coverImage?.src, p.coverImage?.alt),
    references(s.body, emit, 'column'),
    actionsBar(p.actions, emit)
  ]),
  Carousel: (p, emit, s) => periodContent(s.children || [], p.activeIndex, emit),
  Collapse: (p, emit, s) => el('div.demo-stack.demo-collapse', {'data-variant': p.variant}, (p.panels || p.items || []).map(item => el('details.demo-pop', {open: (p.openKeys || []).includes(item.key)}, [
    el('summary', {}, item.label),
    renderRef(s.panel?.[item.key] || item.content, emit)
  ]))),
  Descriptions: p => stack(p.title ? el('strong', {}, p.title) : null, descriptionList(p.items, p.emptyText)),
  Empty: (p, emit) => stack(el('strong', {}, p.title), caption(p.description), p.action ? actionsBar([p.action], emit) : null),
  Image: p => stack(image(p.src, p.alt), caption(p.caption)),
  Listy: (p,emit) => el('div.demo-stack.demo-list', {'data-variant': p.variant, 'data-density': p.density}, [
    p.title ? el('strong', {}, p.title) : null,
    el('div.demo-scroll', {style: p.maxHeight ? 'max-height:' + p.maxHeight : null}, sortableList(displayItems(p.items),p,emit))
  ]),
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
  Table: p => stack(p.title ? el('strong', {}, p.title) : null, tablePreview(p)),
  Tag: (p, emit) => row(
    el('span.tag.demo-tag', {'data-tone': p.tone, 'data-variant': p.variant, 'data-round': String(Boolean(p.round))}, [p.label, p.closable ? el('button', {
      type: 'button', style: 'border:0;background:none;margin-left:4px;cursor:pointer',
      onclick: () => emit('remove', {tagId: p.id || 'preview-tag'})
    }, '×') : null])
  ),
  Timeline: p => stack(
    p.title ? el('strong', {}, p.title) : null,
    displayItems(p.order === 'asc' ? p.items : [...(p.items || [])].reverse())
  ),
  Tooltip: (p, emit, s) => el('span.demo-tooltip', {title: p.text}, [renderRef(s.trigger, emit), caption('（提示：' + p.text + '）')]),
  Tour: p => displayItems(p.steps),
  Tree: p => tree(p.nodes, p.expandedKeys),
  Alert: (p, emit) => el('div.demo-alert', {role: 'status', 'data-tone': p.tone, 'data-variant': p.variant}, [
    row(p.showIcon ? I(p.tone === 'success' ? 'check' : 'info') : null, el('strong', {}, p.title), p.closable ? actionButton('关闭', () => emit('dismiss', {alertId: p.id || 'preview-alert'})) : null),
    caption(p.description),
    p.action ? actionsBar([p.action], emit) : null
  ]),
  Drawer: (p, emit, slots) => overlay(p, emit, slots, 'close'),
  Message: p => el('div.demo-alert', {role: 'status', 'data-tone': p.tone}, p.text),
  Modal: (p, emit, slots) => overlay(p, emit, slots, 'cancel'),
  Notification: (p, emit) => el('div.demo-alert.demo-stack', {'data-tone': p.tone}, [el('strong', {}, p.title), caption(p.description), p.action ? actionsBar([p.action], emit) : null]),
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
    tablePreview(p, (p.rows?.length ? p.rows : projectRows).slice(0, Math.max(1, p.pageSize || 20)))
  ),
  ProDescriptions: (p, emit) => stack(
    el('strong', {}, p.title),
    caption(p.subtitle),
    descriptionList(p.items, p.emptyText),
    actionsBar(p.actions, emit)
  ),
  ProList: (p, emit) => el('div.demo-stack.demo-list', {'data-variant': p.variant, 'data-density': p.density}, [
    p.title ? el('strong', {}, p.title) : null,
    displayItems(p.items),
    actionsBar(p.rowActions, emit)
  ]),
  EditableProTable: p => stack(p.title ? el('strong', {}, p.title) : null, tablePreview(p)),
  EntityDetailCard: (p, emit) => el('div.demo-item.demo-stack.demo-card', {'data-variant': 'outlined'}, [
    el('div.demo-row', {style: 'justify-content:space-between;align-items:flex-start'}, [
      el('div', {}, [
        el('strong', {}, p.title || '对象详情'),
        p.subtitle ? el('div.demo-caption', {}, p.subtitle) : null
      ]),
      p.statusLabel ? el('span.tag.demo-tag', {'data-tone': p.statusTone || 'success', 'data-round': 'true'}, p.statusLabel) : null
    ]),
    descriptionList(p.items, '暂无字段明细'),
    p.notice ? el('div.demo-alert', {role: 'note', 'data-tone': 'warning'}, p.notice) : null,
    (p.actions || []).length ? el('div.demo-row', {style: 'justify-content:flex-end;padding-top:4px'}, (p.actions || []).map((act, idx) =>
      el('button.btn.s' + (idx === 0 ? '.p' : ''), {
        type: 'button', disabled: Boolean(p.disabled),
        onclick: () => emit('action', {actionId: act.actionId, label: act.label})
      }, act.label || act.actionId)
    )) : null
  ]),
  ActionConfirmCard: (p, emit) => el('div.demo-item.demo-stack.demo-card', {'data-variant': 'outlined'}, [
    el('strong', {}, p.title || '确认执行操作？'),
    p.riskNotice ? el('div.demo-alert', {role: 'alert', 'data-tone': p.danger !== false ? 'danger' : 'warning'}, p.riskNotice) : null,
    descriptionList(p.rows, '暂无核对项'),
    el('div.demo-row', {style: 'justify-content:flex-end;padding-top:4px'}, [
      el('button.btn.s', {
        type: 'button', disabled: Boolean(p.disabled),
        onclick: () => emit('cancel', {reason: 'user_cancelled'})
      }, p.cancelLabel || '再看看'),
      el('button.btn.s' + (p.danger !== false ? '.d' : '.p'), {
        type: 'button', disabled: Boolean(p.disabled),
        style: p.danger !== false ? 'background:var(--red);border-color:var(--red);color:#fff' : null,
        onclick: () => emit('confirm', {actionId: p.actionId || 'confirm_action', confirmed: true})
      }, p.confirmLabel || '确认执行')
    ])
  ]),
  ClarifyCard: (p, emit) => {
    const picked = Object.fromEntries((p.groups || []).map((g, i) => [g.key || 'g' + i, g.multiple ? [g.options?.[0]].filter(Boolean) : (g.options?.[0] || '')]));
    const root = el('div.demo-item.demo-stack.demo-card', {'data-variant': 'outlined'});
    const draw = () => {
      root.replaceChildren(
        el('div', {}, [
          el('strong', {}, p.title || '需求澄清'),
          p.description ? el('div.demo-caption', {}, p.description) : null
        ]),
        ...(p.groups || []).map((g, idx) => {
          const k = g.key || 'g' + idx;
          return el('div.demo-stack', {style: 'gap:4px'}, [
            el('span.demo-caption', {style: 'font-weight:600;color:var(--t1)'}, g.label),
            el('div.demo-row', {}, (g.options || []).map(opt => {
              const on = g.multiple ? (picked[k] || []).includes(opt) : picked[k] === opt;
              return el('button.btn.s' + (on ? '.p' : ''), {
                type: 'button', disabled: Boolean(p.disabled), 'aria-pressed': String(on),
                onclick: () => {
                  if (g.multiple) {
                    const cur = picked[k] || [];
                    picked[k] = cur.includes(opt) ? cur.filter(v => v !== opt) : [...cur, opt];
                  } else {
                    picked[k] = opt;
                  }
                  draw();
                }
              }, opt);
            }))
          ]);
        }),
        el('div.demo-row', {style: 'justify-content:space-between;padding-top:4px'}, [
          el('button.btn.s.p', {
            type: 'button', disabled: Boolean(p.disabled),
            onclick: () => emit('submit', {selections: structuredClone(picked)})
          }, p.submitLabel || '确认提交'),
          el('button.btn.s', {
            type: 'button', disabled: Boolean(p.disabled),
            onclick: () => emit('skip', {})
          }, p.skipLabel || '跳过')
        ])
      );
    };
    draw();
    return root;
  },
  PlanSelectCard: (p, emit) => {
    const items = p.items || [];
    let current = p.recommend || items[0]?.name || '';
    const root = el('div.demo-item.demo-stack.demo-card', {'data-variant': 'outlined'});
    const draw = () => {
      root.replaceChildren(
        el('div', {}, [
          el('strong', {}, p.title || '方案比选'),
          p.description ? el('div.demo-caption', {}, p.description) : null
        ]),
        el('div.demo-stack', {}, items.map(item => {
          const active = item.name === current;
          return el('button.demo-item', {
            type: 'button', disabled: Boolean(p.disabled),
            'aria-pressed': String(active),
            style: 'text-align:left;cursor:pointer;' + (active ? 'border-color:var(--blue);background:var(--blue-w)' : ''),
            onclick: () => { current = item.name; draw(); }
          }, [
            el('div.demo-row', {style: 'justify-content:space-between'}, [
              el('strong', {style: 'margin:0'}, [
                item.name,
                item.name === p.recommend ? el('span.tag.demo-tag', {'data-tone': 'info', style: 'margin-left:6px'}, '推荐') : null
              ]),
              item.price ? el('span', {style: 'font-weight:600;color:var(--blue-a)'}, item.price + (item.unit || '')) : null
            ]),
            (item.features || []).length ? el('div.demo-caption', {style: 'margin-top:4px'}, (item.features || []).join(' · ')) : null
          ]);
        })),
        el('div.demo-row', {style: 'justify-content:space-between;padding-top:4px'}, [
          el('button.btn.s.p', {
            type: 'button', disabled: Boolean(p.disabled) || !current,
            onclick: () => emit('submit', {name: current})
          }, current ? '选择' + current : '选择方案'),
          el('button.btn.s', {
            type: 'button', disabled: Boolean(p.disabled),
            onclick: () => emit('skip', {})
          }, '都不合适')
        ])
      );
    };
    draw();
    return root;
  }
};

function renderDemo(name, props, emit, defaultComposition = {}, preview = false) {
  const rendered = renderers[name]?.(props, emit, defaultComposition, preview) ?? null;
  return rendered ? applyFreeStyles(applyDemoAppearance(rendered, props, name), props) : null;
}
  return { applyFreeStyles, renderDemo };
})();

// 2026-12-10：示例渲染只画了组件的骨架，很多参数切换后看不出区别。这里把常用的外观参数写到根节点的 data-p-* 上，
// 由下面 DEMO_PARAM_CSS 按参数画出差异（形态变体、占满宽度、方向、颜色、对齐、方位、状态类型等）
const DEMO_PARAMS = ['variant', 'block', 'orientation', 'color', 'trendTone', 'align', 'ellipsis', 'strong', 'listType', 'layout', 'colon',
  'fit', 'mode', 'showTime', 'showLine', 'showIcon', 'expandIconPlacement', 'dotPlacement', 'fullscreen', 'imageType', 'arrow', 'placement',
  'mask', 'type', 'status', 'confirmDanger', 'centered', 'shape', 'active', 'gap', 'split', 'sticky'];
function applyDemoAppearance(node, props, name) {
  if (name) node.dataset.demo = name;
  for (const key of DEMO_PARAMS) {
    const v = props?.[key];
    if (v == null || typeof v === 'object') continue;
    node.setAttribute('data-p-' + key.replace(/[A-Z]/g, c => '-' + c.toLowerCase()), String(v));
  }
  if (['small', 'medium', 'large'].includes(props.size)) node.dataset.demoSize = props.size;
  if (props.bordered === false) node.classList.add('demo-unbordered');
  return node;
}

const { renderTrialParams, optionTitles, isFieldVisible } = (() => {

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

function row(field, content, id, defaultLabel) {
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
      hint ? el('p.setting-hint', {}, hint) : null,
      defaultLabel ? el('p.setting-hint.style-field-default', {}, ['默认值 ', defaultLabel]) : null
    ]),
    el('div.setting-value', {}, content)
  ]);
}

function choiceEditor(field, id, choices, active, change, inline) {
  if (inline) {
    return {element: el('div.setting-choices', {role: 'radiogroup', 'aria-label': field.label}, choices.map(([key, label]) =>
      el('label.setting-choice', {title: label}, [
        el('input', {
          type: 'radio', name: id, value: key, checked: key === active,
          onchange: event => { if (event.currentTarget.checked) change(key); }
        }),
        el('span', {}, label.replace(/ \([^()]+\)$/, ''))
      ])
    ))};
  }

  const select = el('select.in', {
    id,
    onchange: event => change(event.currentTarget.value)
  }, choices.map(([key, label]) => el('option', {value: key}, label)));
  select.value = active;
  return {element: select, id};
}

function scalarEditor(field, id, value, change, inline) {
  if (field.control === '图标选择器') {
    const choices = iconChoices.some(([k]) => k === (value ?? ''))
      ? iconChoices
      : [...iconChoices, [value, value]];
    return choiceEditor(field, id, field.required ? choices.slice(1) : choices,
      value ?? (field.required ? 'check' : ''), change, inline);
  }

  if (field.enum?.length) {
    const allowEmpty = !field.required && isUnset(field.default);
    const labels = field.prop_id?.startsWith('basic.button.') ? buttonStyleLabels[field.name === 'type' ? 'variant' : field.name] : null;
    const fieldLabels = field.name === 'borderStyle' ? {solid: '实线', dashed: '虚线', dotted: '点线'}
      : field.name === 'fontWeight' ? {medium: '中等 500'} : null;
    const emptyLabel = styleFallbackLabel(field);
    const choices = [
      ...(allowEmpty ? [['', emptyLabel]] : []),
      ...field.enum.map(option => [option, labels?.[option] || fieldLabels?.[option] || optionTitles[option] || option])
    ];
    return choiceEditor(field, id, choices, value ?? (allowEmpty ? '' : field.enum[0]),
      next => change(allowEmpty && next === '' ? null : next), inline);
  }

  if (field.type === 'boolean' || typeof value === 'boolean') {
    const initial = Boolean(value);
    if (inline) {
      return choiceEditor(field, id, [['false', '关闭'], ['true', '开启']], String(initial),
        next => change(next === 'true'), inline);
    }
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
    const fallback = styleFallbackLabel(field);
    const code = el('code', {}, validColor ? value.toUpperCase() : fallback);
    const swatch = el('span.setting-swatch', {'data-inherited': String(!validColor)});
    const input = el('input', {
      id, type: 'color', value: validColor ? value : '#000000',
      oninput: event => {
        const next = event.currentTarget.value;
        swatch.dataset.inherited = 'false';
        code.textContent = next.toUpperCase();
        reset.disabled = false;
        change(next);
      }
    });
    const reset = el('button.btn.s', {
      type: 'button',
      disabled: !validColor,
      onclick: () => {
        input.value = '#000000';
        swatch.dataset.inherited = 'true';
        code.textContent = fallback;
        reset.disabled = true;
        change(null);
      }
    }, '恢复');
    swatch.append(input);
    return {element: el('div.setting-inline.setting-color', {}, [swatch, code, reset]), id};
  }

  const isNumber = (typeof value === 'number' || numberTypes.has(field.type)) && !Array.isArray(value);
  const type = isNumber ? 'number' : dateInputs[field.type] || 'text';
  const range = isNumber ? field.constraints?.match(/^(-?\d+(?:\.\d+)?)\s*–\s*(-?\d+(?:\.\d+)?)$/) : null;
  const lowerLimit = isNumber ? field.constraints?.match(/^>=\s*(-?\d+(?:\.\d+)?)$/) : null;
  let current = value;
  const placeholder = field.placeholder || (field.required ? '必填' : styleFallbackLabel(field));
  const input = el('input.in', {
    id, type,
    value: Array.isArray(value) ? value.join(' ~ ') : (value ?? ''),
    placeholder,
    required: Boolean(field.required),
    ...(isNumber ? {step: field.type === 'int' ? 1 : 'any', min: range?.[1] ?? lowerLimit?.[1], max: range?.[2]} : {}),
    oninput: event => {
      const target = event.currentTarget;
      target.setAttribute('aria-invalid', String(!target.validity.valid));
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
      event.currentTarget.removeAttribute('aria-invalid');
    }
  });
  return {
    element: field.unit ? el('div.setting-inline', {}, [input, el('span', {}, field.unit)]) : input,
    id
  };
}

function fieldEditor(field, path, value, change, inline) {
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
      }, inline);
      return row(label, item.element, item.id);
    });
    const nested = el('div.setting-nested', {}, content.length ? content : [el('span.muted', {}, '暂无条目')]);
    return {element: inline ? nested : el('details.setting-details', {}, [el('summary', {}, summary), nested])};
  }
  if ((field.type?.endsWith('[]') || field.type === 'Record' || field.type === 'object' || field.type === 'Action' || field.type === 'ImageRef') && isUnset(value)) {
    return {element: el('span.muted', {}, '未配置（可在组件模板中传入 JSON）')};
  }
  return scalarEditor(field, path, value, change, inline);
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

function previewFieldEditor(field, component, preview, onChange, inline = false) {
  return fieldEditor(field, 'setting-' + component.metadata.name + '-' + field.name, preview.configuration[field.name], value => {
    if (value === null || value === undefined) delete preview.configuration[field.name];
    else preview.configuration[field.name] = value;
    preview.update(field.name);
    onChange?.(field.name);
  }, inline);
}

function renderTrialParams(component, preview, onEdit) {
  const rowEntries = [];
  const syncVisibility = () => {
    for (const {field, node} of rowEntries) {
      const {configuration} = preview;
      const hiddenTableHeader = component.metadata.name === 'Table' &&
        field.name === 'sticky' && configuration.showHeader === false;
      node.hidden = hiddenTableHeader || !isFieldVisible(field, configuration);
    }
  };
  const fields = styleGroups.flatMap(group => Object.values(component.props_schema[group] || {}))
    .filter(field => field.managed_by !== 'theme');
  if (!fields.length) return null;

  for (const field of fields) {
    const editor = previewFieldEditor(field, component, preview, name => {
      syncVisibility();
      onEdit?.(name);
    }, true);
    rowEntries.push({field, node: el('div.trial-row', {}, [
      el('div.trial-label', {}, [
        editor.id ? el('label', {for: editor.id}, field.label) : el('strong', {}, field.label),
        el('code', {}, field.name)
      ]),
      el('div.setting-value', {}, [
        editor.element,
        field.constraints ? el('p.setting-hint', {}, propertyRange(field)) : null
      ])
    ])});
  }

  syncVisibility();
  return el('section.section.trial-params', {'aria-label': '试用参数'}, [
    el('h2.panel-title', {}, ['试用参数', el('small', {}, '只影响预览')]),
    el('div.trial-list', {}, rowEntries.map(entry => entry.node))
  ]);
}
  return { renderTrialParams, optionTitles, isFieldVisible };
})();
const { createPreview, renderCardSample } = (() => {
function title(text) {
  return el('h2.panel-title', {}, text);
}

function eventOutput() {
  const output = el('pre', {'aria-live': 'polite'});
  const element = el('section.section', {hidden: true}, [title('最近一次事件'), output]);
  return {
    element,
    emit(name, payload) {
      return; // 2026-12-10 用户定：预览下方不再展示「最近一次事件」
      output.replaceChildren(el('span.key', {}, name + '\n'), JSON.stringify(payload, null, 2));
    }
  };
}

function formatDate(year, month, day) {
  return [year, month + 1, day].map(value => String(value).padStart(2, '0')).join('-');
}

function datePreview(props, emit) {
  const wrap = content => applyFreeStyles(el('div.sample', {}, [
    props.label ? el('strong.sample-title', {}, props.label) : null,
    content,
    props.helperText ? el('p.setting-hint', {}, props.helperText) : null
  ]), props);

  if (props.mode === 'range') {
    const inputs = ['开始日期', '结束日期'].map(name => el('input.in', {
      type: 'date', 'aria-label': name, min: props.minDate, max: props.maxDate, disabled: Boolean(props.disabled)
    }));
    const values = Array.isArray(props.value) ? props.value : [props.value, props.value];
    inputs.forEach((input, index) => {
      input.value = values[index] ?? '';
      input.addEventListener('change', () => {
        const [start, end] = inputs.map(field => field.value);
        if (start && end && start <= end && inputs.every(field => field.validity.valid)) {
          emit('change', {value: [start, end]});
        }
      });
    });
    return wrap(el('div.demo-stack', {}, inputs));
  }
  let value = props.value;
  const focusDate = typeof value === 'string' && value ? value : props.minDate || props.maxDate;
  const today = new Date();
  const [initialYear, initialMonth] = focusDate?.split('-').map(Number) || [today.getFullYear(), today.getMonth() + 1];
  let year = initialYear;
  let month = initialMonth - 1;

  const placeholderText = props.placeholder || '选择日期';
  const valueLabel = el('span', {}, value || placeholderText);
  const calendar = el('div.calendar', {id: 'date-demo-calendar'});
  const trigger = el('button.btn.date-trigger', {
    type: 'button', 'aria-expanded': 'true', 'aria-controls': calendar.id, disabled: Boolean(props.disabled),
    onclick: () => {
      calendar.hidden = !calendar.hidden;
      trigger.setAttribute('aria-expanded', String(!calendar.hidden));
      emit('openChange', {open: !calendar.hidden});
    }
  }, [valueLabel, I('down')]);
  const clearButton = el('button.btn', {
    type: 'button', disabled: !value || Boolean(props.disabled), onclick: () => select(null)
  }, '清空');

  function select(next) {
    if (props.readOnly || props.disabled) return;
    value = next;
    valueLabel.textContent = next || placeholderText;
    clearButton.disabled = !next;
    markDays();
    emit('change', {value: next});
  }

  function markDays() {
    calendar.querySelectorAll('[data-value]').forEach(button => {
      const active = button.dataset.value === value;
      button.classList.toggle('on', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function renderCalendar() {
    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
    const total = new Date(year, month + 1, 0).getDate();
    const monthControl = (offset, label, icon) => {
      const next = new Date(year, month + offset, 1);
      const nextYear = next.getFullYear();
      const nextMonth = next.getMonth();
      const earliest = formatDate(nextYear, nextMonth, 1);
      const latest = formatDate(nextYear, nextMonth, new Date(nextYear, nextMonth + 1, 0).getDate());
      return el('button.ib.s', {
        type: 'button', 'aria-label': label,
        disabled: Boolean(props.disabled || (props.minDate && latest < props.minDate) || (props.maxDate && earliest > props.maxDate)),
        onclick: () => {
          year = nextYear;
          month = nextMonth;
          renderCalendar();
          const control = calendar.querySelector('[aria-label="' + label + '"]');
          const firstDay = calendar.querySelector('[data-value]:not([disabled])');
          (control.disabled ? firstDay : control)?.focus();
        }
      }, I(icon));
    };
    const days = Array.from({length: total}, (_, index) => {
      const day = index + 1;
      const date = formatDate(year, month, day);
      return el('button.dp-cd', {
        type: 'button', 'data-value': date, 'aria-label': date,
        disabled: Boolean(props.disabled || (props.minDate && date < props.minDate) || (props.maxDate && date > props.maxDate)),
        onclick: () => select(date)
      }, String(day));
    });
    calendar.replaceChildren(
      el('div.dp-ch', {}, [
        monthControl(-1, '上个月', 'left'),
        el('b', {'aria-live': 'polite'}, year + ' 年 ' + (month + 1) + ' 月'),
        monthControl(1, '下个月', 'right')
      ]),
      el('div.dp-cw', {'aria-hidden': 'true'}, Array.from('一二三四五六日', day => el('span', {}, day))),
      el('div.dp-cg', {}, [...Array.from({length: firstWeekday}, () => el('span', {})), ...days])
    );
    markDays();
  }

  renderCalendar();
  return wrap(el('div', {}, [
    el('div.date-controls', {}, [trigger, props.allowClear ? clearButton : null]),
    calendar
  ]));
}

function formPreview(props, emit, draft, emitChanges) {
  const fields = props.fields || (props.sections || []).flatMap(section => section.fields || []);
  const initialValues = props.initialValues || {};
  const controls = new Map();
  const issues = [];

  const buildField = field => {
    const refProps = field.controlRef?.props || field;
    const ftype = field.type || (field.controlRef?.componentId === 'Select' ? 'select' : field.controlRef?.componentId === 'DatePicker' ? 'date' : 'text');
    const value = Object.hasOwn(draft, field.key) ? draft[field.key] : initialValues[field.key];
    const name = 'demo-field-' + (controls.size + 1);
    const attributes = {
      class: 'in', name, required: Boolean(field.required), disabled: Boolean(props.disabled),
      onchange: event => {
        const value = event.currentTarget.value;
        draft[field.key] = value;
        if (emitChanges) emit('change', {fieldId: field.key, value});
      },
      oninput: event => { draft[field.key] = event.currentTarget.value; }
    };
    const control = ftype === 'select'
      ? el('select', attributes, (refProps.options || []).map(option => el('option', {value: option.key, selected: value === option.key}, option.label)))
      : el('input', {
        ...attributes,
        type: ftype === 'date' ? 'date' : 'text',
        value: value ?? '',
        placeholder: refProps.placeholder || '',
        min: refProps.minDate,
        max: refProps.maxDate
      });
    controls.set(control, field.key);
    return el('label.form-field', {}, [
      el('span', {}, [field.label, (field.required && props.requiredMark !== false) ? el('em', {'aria-hidden': 'true'}, ' *') : null]),
      control
    ]);
  };

  const groups = props.fields
    ? fields.map(buildField)
    : (props.sections || []).map(section => el('fieldset.demo-form-group', {}, [
      el('legend', {}, section.title), ...section.fields.map(buildField)
    ]));

  const formNode = el('form.sample', {
    onsubmit: event => {
      event.preventDefault();
      const values = new FormData(event.currentTarget);
      emit('submit', {values: Object.fromEntries([...controls]
        .filter(([control]) => values.has(control.name))
        .map(([control, key]) => [key, values.get(control.name)]))});
    },
    onreset: event => {
      event.preventDefault();
      for (const k of Object.keys(draft)) delete draft[k];
      for (const [control, key] of controls) {
        if (control.tagName === 'SELECT' && initialValues[key] == null) control.selectedIndex = 0;
        else control.value = initialValues[key] ?? '';
      }
      emit('reset', {values: initialValues});
    }
  }, [
    props.title ? el('strong.sample-title', {}, props.title) : null,
    props.description ? el('p.setting-hint', {}, props.description) : null,
    ...groups,
    el('div.sample-footer.demo-row', {}, [
      el('button.btn.p', {type: 'submit', disabled: Boolean(props.disabled)}, props.submitLabel || '提交'),
      props.showReset ? el('button.btn', {type: 'reset', disabled: Boolean(props.disabled)}, props.resetLabel || '重置') : null
    ])
  ]);
  formNode.addEventListener('invalid', ({target}) => {
    if (!issues.length) {
      queueMicrotask(() => emit('validationFailed', {issues: issues.splice(0)}));
    }
    issues.push({fieldId: controls.get(target), message: target.validationMessage});
  }, true);
  return applyFreeStyles(formNode, props);
}

function buttonPreview(component, onConfigurationChange) {
  const configuration = demoConfiguration(component);
  configuration.state = configuration.loading ? 'loading' : configuration.disabled ? 'disabled' : 'ready';
  const output = eventOutput();
  const stage = el('div.stage.button-stage');
  let syncCanvas;
  const stateControls = el('div.seg.s.button-preview-states', {role: 'group', 'aria-label': '预览状态'},
    // 2026-12-10 用户定：状态是可点击、禁用、加载中、已提交、失败
    // 过程态（加载中）不单独展示
    [['ready', '可点击'], ['disabled', '禁用'], ['submitted', '已提交'], ['failed', '失败']].map(([value, text]) => el('button', {
      type: 'button', 'data-state': value,
      onclick: () => {
        configuration.state = value;
        configuration.loading = value === 'loading';
        configuration.disabled = value === 'disabled';
        update();
      }
    }, text)));
  function update(changedField) {
    if (changedField === 'loading') configuration.state = configuration.loading ? 'loading' : (configuration.disabled ? 'disabled' : 'ready');
    else if (changedField === 'disabled') configuration.state = configuration.disabled ? 'disabled' : (configuration.loading ? 'loading' : 'ready');

    const {state} = configuration;
    for (const control of stateControls.children) {
      const active = control.dataset.state === state;
      control.classList.toggle('on', active);
      control.setAttribute('aria-pressed', String(active));
    }
    stage.replaceChildren(renderInteractive(configuration));
    syncCanvas?.();
    onConfigurationChange(configuration);
  }

  function renderInteractive(props) {
    const {state, actionType} = props;
    const button = createButton(toLegacyProps('basic.button', props), {
      onAction: payload => output.emit('onClick', payload)
    });
    button.setState(['submitted', 'failed'].includes(state) ? 'ready' : state);
    if (props.color) button.element.setAttribute('data-p-color', props.color); // 按钮颜色：default / primary / danger
    if (state === 'submitted') {
      // 已提交：按钮不能再点，文字前加对勾
      button.element.disabled = true;
      button.element.classList.add('button-demo-done');
      button.element.prepend(el('span.button-demo-check', {'aria-hidden': 'true'}, '✓'));
    }
    if (state === 'failed') {
      // 失败：按钮还能再点，下方给出失败原因
      const wrap = el('span.button-demo-failwrap', {}, [button.element, el('span.button-demo-err', {role: 'alert'}, '提交失败，请重试')]);
      button.element.classList.add('button-demo-failed');
      return wrap;
    }
    if (['navigate', 'submit', 'reset'].includes(actionType)) {
      button.element.addEventListener('click', event => {
        event.preventDefault();
        if (button.element.disabled || button.element.getAttribute('aria-disabled') === 'true') return;
        output.emit('onClick', buttonClickPayload(props));
      });
    }
    return button.element;
  }

  update();
  return {
    configuration,
    update,
    mount({controls, stage: host, events}) {
      controls.replaceChildren(stateControls);
      host.replaceChildren(stage);
      events.replaceChildren(output.element);
    },
    renderInteractive,
    onUpdate(callback) { syncCanvas = callback; }
  };
}

function createPreview(component, onConfigurationChange) {
  const name = component.metadata.name;
  if (name === 'Button') return buttonPreview(component, onConfigurationChange);
  const configuration = demoConfiguration(component);
  const defaultComp = component.composition_schema?.default_composition || {};
  const output = eventOutput();
  const stage = el('div.stage');
  let draft = {};

  function renderSample(props, emit = () => {}, values = {}) {
    props = toLegacyProps(component.metadata.component_id, props);
    if (name === 'DatePicker') return applyDemoAppearance(datePreview(props, emit), props);
    if (name === 'Form' || name === 'ProForm') return applyDemoAppearance(formPreview(props, emit, values, name === 'Form'), props);
    return renderDemo(name, props, emit, legacyComposition(defaultComp));
  }

  function update(field) {
    if (field === 'initialValues') draft = {};
    stage.replaceChildren(renderSample(configuration, (event, payload) => output.emit(eventName(component.metadata.component_id, event), payload), draft) ||
      el('p.catalog-copy', {}, component.assessment?.scenario || component.metadata.description));
    onConfigurationChange(configuration);
  }

  update();
  return {configuration, update, element: el('div', {}, [stage, output.element])};
}

// 对话卡片用：按内置组件画一份可交互的样子。params 是组件实例的参数（新旧属性名都认），
// emit(事件名, 载荷, 原始事件名) 接卡片里的操作。和上面的预览用同一套渲染。
function renderCardSample(component, params = {}, emit = () => {}, preview = false) {
  const id = component.metadata.component_id;
  const name = component.metadata.name;
  const fields = componentProperties(component);
  // 用属性默认值；演示里的文字（示例标签、占位文字）和已选值不带进对话卡片。
  // 参数里没给的列表类数据（选项、列、条目）先用演示的，免得组件画不出来
  const skip = new Set(['value', 'defaultValue', 'targetKeys', 'checked', 'checkedKeys', 'selectedKey']);
  const configuration = {};
  for (const field of Object.values(fields)) {
    if (Object.hasOwn(field, 'default') && field.default != null && !skip.has(field.name)) configuration[field.name] = structuredClone(field.default);
  }
  for (const [key, value] of Object.entries(demoConfiguration(component))) {
    if (!skip.has(key) && value != null && typeof value === 'object' && !(key in (params || {}))) configuration[key] ??= value;
  }
  const p = {...fromLegacyProps(id, params || {})};
  // 新增单组件页常用的参数名，换成组件自己的属性名
  if (p.title != null && !fields.title && fields.label && p.label == null) { p.label = p.title; delete p.title; }
  if (p.summary != null && fields.subtitle && p.subtitle == null) p.subtitle = p.summary;
  if (p.max != null && fields.count && p.count == null) p.count = p.max;
  if (Array.isArray(p.options)) {
    p.options = p.options.map((item, index) => item && typeof item === 'object'
      ? {...item, key: item.key ?? item.value ?? item.label ?? String(index), label: item.label ?? item.name ?? String(item.key ?? item.value ?? '')}
      : {key: String(item), label: String(item)});
  }
  Object.assign(configuration, p);
  const named = (event, payload) => {
    // 新组件自行维护播放、展开、选中等状态，宿主无需重新创建 DOM。
    const local = Object.hasOwn(additions, name) || (name === 'Listy' && event === 'onReorder');
    emit(eventName(id, event), payload, event, local);
  };
  if (name === 'Button') {
    const button = createButton(toLegacyProps(id, configuration), {onAction: payload => emit('onClick', payload, 'press')});
    button.setState(configuration.loading ? 'loading' : configuration.disabled ? 'disabled' : 'ready');
    if (['navigate', 'submit', 'reset'].includes(configuration.actionType)) {
      button.element.addEventListener('click', event => {
        event.preventDefault();
        if (button.element.disabled || button.element.getAttribute('aria-disabled') === 'true') return;
        emit('onClick', buttonClickPayload(configuration), 'press');
      });
    }
    return button.element;
  }
  const legacy = toLegacyProps(id, configuration);
  if (name === 'DatePicker') return applyDemoAppearance(datePreview(legacy, named), legacy);
  if (name === 'Form' || name === 'ProForm') return applyDemoAppearance(formPreview(legacy, named, {}, name === 'Form'), legacy);
  return renderDemo(name, legacy, named, legacyComposition(component.composition_schema?.default_composition || {}), preview);
}
  return { createPreview, renderCardSample };
})();
const { modulesFor, renderDefinition, createButtonStyleCanvas, buildGeneratedPrompt } = (() => {
// 2026-12-10 用户定：组件名称（页头）→ 组件描述（给用户看）→ 组件 Prompts（给模型）→ 参数字段（Signature）→ 事件与回传
// 2026-12-10 用户再定：组件 Prompts 和组件描述合并，组件描述只放何时使用、何时不用；完整 Prompts 在页头按钮里看
const baseModules = [
  ['overview', '组件描述'],
  ['props', '参数字段']
];
const compositeModules = [...baseModules, ['composition', '组合']];
const modulesFor = component => isComposite(component) ? compositeModules : baseModules;
const propGroupLabels = {
  basic: '内容字段', appearance: '视觉样式', layout: '布局',
  interaction: '交互逻辑', data: '内容字段', advanced: '高级设置'
};

const code = value => el('code', {}, value);
const title = (label, meta) => el('h2.panel-title', {}, [label, meta ? el('small', {}, meta) : null]);
const missing = (label = '—') => el('span.muted', {}, label);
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

function disclosure(label, content) {
  return el('details.section.builtin-disclosure', {}, [el('summary', {}, label), content]);
}

function column(key, label, render, w) {
  return {key, label, render, w};
}

function propertyDefault(field) {
  if (field.managed_by === 'theme') return missing(styleFallbackLabel(field));
  if (!Object.hasOwn(field, 'default') || field.default === null) return missing('无');
  const value = field.default;
  return code(typeof value === 'string' && value !== '' ? value : JSON.stringify(value));
}

function createButtonStyleCanvas(preview, theme) {
  const variants = Object.entries(buttonStyleLabels.variant);
  const samples = [];
  const row = (label, options) => el('tr', {role: 'row'}, [
    el('th', {scope: 'row', role: 'rowheader'}, label),
    ...options.map(props => {
      const cell = el('td', {role: 'cell'});
      samples.push({cell, props});
      return cell;
    }),
    ...Array.from({length: variants.length - options.length}, () => el('td', {'aria-hidden': 'true'}))
  ]);
  const matrix = el('div.button-matrix-scroll', {}, el('table.button-matrix', {role: 'table', 'aria-label': '全部按钮样式'}, [
    el('thead', {}, el('tr', {}, [
      el('th', {scope: 'col'}, '样式'),
      ...variants.map(([variant]) => el('th', {scope: 'col'}, variant))
    ])),
    el('tbody', {role: 'rowgroup'}, [
      row('常规', variants.map(([variant, label]) => ({variant, label}))),
      row('危险', variants.map(([variant]) => ({variant, danger: true, label: '删除'}))),
      row('尺寸', [['small', '小'], ['medium', '中'], ['large', '大']].map(([size, label]) =>
        ({size, label: label + ' ' + size}))),
      row('形状', [['default', '默认'], ['round', '圆角'], ['circle', '+']].map(([shape, label]) => ({shape, label})))
    ])
  ]));
  const hosts = {controls: el('div'), stage: el('div'), events: el('div.button-canvas-events')};
  const contextTitle = el('p.button-context-title');
  // 与其他组件组合：放进一张确认卡片，和说明文字、取消按钮一起出现
  const comboDesc = el('p.button-combo-desc', {}, '保存后对团队所有成员生效。');
  const comboCancel = el('button.btn.button-combo-cancel', {type: 'button', tabindex: -1}, '取消');
  const context = el('div.button-canvas-context', {hidden: true}, [contextTitle, comboDesc, el('div.button-combo-row', {}, [comboCancel, hosts.stage])]);
  const surface = el('div.button-canvas-surface', {}, [matrix, context]);

  function segmented(label, options, initial, onSelect) {
    const controls = el('div.seg.s', {role: 'group', 'aria-label': label});
    for (const [value, text] of options) {
      const button = el('button', {type: 'button', 'aria-pressed': String(value === initial)}, text);
      button.classList.toggle('on', value === initial);
      button.onclick = () => {
        for (const control of controls.children) {
          control.classList.toggle('on', control === button);
          control.setAttribute('aria-pressed', String(control === button));
        }
        onSelect(value);
      };
      controls.append(button);
    }
    return controls;
  }

  // 2026-12-10 用户定：组件都出现在对话流里，只分单个组件、和其他组件组合两种
  const modes = segmented('展示方式', [['single', '单个组件'], ['combo', '与其他组件组合']], 'single', mode => {
    matrix.hidden = true;
    context.hidden = false;
    context.dataset.mode = mode === 'single' ? 'chat' : 'container';
    contextTitle.textContent = mode === 'single' ? '设置已修改。确认保存吗？' : '确认保存设置';
  });
  matrix.hidden = true;
  context.hidden = false;
  context.dataset.mode = 'chat';
  contextTitle.textContent = '设置已修改。确认保存吗？';
  const themes = segmented('预览主题', [['light', '浅色'], ['dark', '深色']], 'light', mode => {
    surface.classList.toggle('button-canvas-dark', mode === 'dark');
  });
  const element = applyStyle(el('div.button-style-board', {}, [
    el('div.button-canvas-toolbar', {}, [modes, el('div.button-canvas-tools', {}, [hosts.controls, themes])]),
    surface,
    el('div.button-canvas-footer', {hidden: true, style: 'display:none'}, [hosts.events]) // 2026-12-10 用户定：预览下方不再展示最近事件
  ]), theme?.tokens);
  preview.onUpdate(sync);
  sync();
  return {
    element,
    hosts,
    // 「全部样式」固定列出各种样式，不随试用参数变化；改参数时切到「对话中」，才能看到效果。
    showContext() {
      if (!matrix.hidden) modes.firstElementChild.click();
    }
  };

  function sync() {
    for (const {cell, props} of samples) {
      const button = preview.renderInteractive({
        ...preview.configuration, variant: 'primary', size: 'medium', shape: 'default', danger: false,
        block: false, icon: '', autoInsertSpace: false, ...props,
        // 目录用官方名 type，试用参数里的 type 会盖掉 variant，这里两个名字一起给
        type: props.variant || 'primary'
      });
      if (props.shape === 'circle') button.setAttribute('aria-label', '圆形按钮');
      if (props.danger) button.setAttribute('aria-label', buttonStyleLabels.variant[props.variant] + '：删除');
      cell.replaceChildren(button);
    }
  }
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

const styleGuidanceTitle = 'AI 选用说明';

const overviewExamples = {
  Button: {
    scenario: '适合让用户确认一项明确操作，例如确认后保存设置，或点击查看订单详情。',
    pairing: '用于提交或重置表单时，将按钮放在表单的底部操作区。'
  },
  Form: {
    scenario: '适合一次收集多项信息，例如预约时填写姓名和上门日期，再一起提交。',
    pairing: '搭配输入框、日期选择器等控件收集字段，需要自定义操作时在底部放按钮。'
  },
  DatePicker: {
    scenario: '适合让用户选定或更改日期，例如改约上门时间，或选择查询的起止日期。',
    pairing: '日期需和姓名等字段一起提交时，将日期选择器放入表单。'
  },
  Table: {
    scenario: '用户要比较或勾选多条订单时，选表格。',
    pairing: '需要筛选订单时，在表格工具栏搭配搜索框或筛选控件。'
  }
};

function componentOverviewFields(component) {
  const {metadata, assessment, ai_metadata: ai} = component;
  const example = overviewExamples[metadata.name];
  const scenario = example?.scenario || ai.selection_rules?.description || ai.use_cases?.[0] || assessment?.scenario;
  return [
    ['组件用途', metadata.description],
    ...(scenario && scenario !== metadata.description ? [['适用场景', scenario]] : []),
    ...(example?.pairing ? [['搭配规则', example.pairing]] : [])
  ];
}

function buildGeneratedPrompt(component, selectionSections, tool) {
  const {name, component_id: id} = component.metadata;
  const overview = componentOverviewFields(component).map(([label, value]) => '- ' + label + '：' + value);
  const scope = component.ai_metadata.selection_rules?.scope;
  const selection = modelSelectionSections(selectionSections).map(([label, rules]) => [
    '### ' + label, ...rules.map(rule => '- ' + selectionRuleContent(rule).join(''))
  ].join('\n'));
  const guidance = [scope, ...selection].filter(Boolean);
  const sections = [
    '# ' + name + '（' + id + '）',
    ['## 组件概述', ...overview].join('\n'),
    guidance.length ? ['## ' + styleGuidanceTitle, ...guidance].join('\n\n') : null
  ].filter(Boolean);
  const ret = returnSentence(component);
  if (ret) sections.push('## 事件回传\n' + ret);
  if (!tool) return sections.join('\n\n');

  const {properties, required} = tool.function.parameters;
  const parameters = Object.entries(properties).map(([key, schema]) => {
    const values = schema.enum?.map(value => '`' + String(value) + '`').join(' | ');
    return '- `' + key + '`（' + (required.includes(key) ? '必填' : '可选') + '）' + [
      schema.description?.replaceAll('\n', ' '),
      values ? '可选值 ' + values : null,
      Object.hasOwn(schema, 'default') ? '默认值 `' + JSON.stringify(schema.default) + '`' : null
    ].filter(Boolean).join(' ');
  });
  return [
    ...sections,
    ['## 调用参数', '使用 `' + tool.function.name + '`，仅传下列字段。省略可选样式时使用组件默认值。', ...parameters].join('\n')
  ].join('\n\n');
}

// ---- 概览 ----

function componentChips(names, byId) {
  return el('div.component-chips', {}, [...new Set(names)].map(name => {
    const target = byId.get(name);
    if (!target) return el('span.tag', {}, name);
    const {component_id: id, display_name: label, name: key} = target.metadata;
    return el('a.tag', {href: hrefFor(id)}, [label, label === key ? null : code(key)]);
  }));
}

function slotCapacity(slot) {
  if (slot.cardinality !== 'multiple') return '1 个';
  const {min_children: min, max_children: max} = slot;
  if (max != null) return (min ?? 0) + '–' + max + ' 个';
  return min ? '至少 ' + min + ' 个' : '多个';
}

function slotTable(schema, byId) {
  if (!schema.slots?.length) return null;
  const grid = readableTable([
    column('slot_id', '插槽标识', slot => code(slot.slot_id), '14%'),
    column('name', '名称', slot => slot.name, '15%'),
    column('required', '必填', slot => slot.required ? '是' : '否', '7%'),
    column('cardinality', '容量', slotCapacity, '11%'),
    column('allowed_components', '可放的子组件', slot => slot.allowed_components?.length
      ? componentChips(slot.allowed_components, byId) : missing('不限'), '31%'),
    column('description', '说明', slot => slot.description || missing(), '22%')
  ], schema.slots, '插槽定义');
  grid.classList.add('slot-table');
  return grid;
}

function compositionRows(schema) {
  if (schema.mode === 'free') {
    const rules = schema.children || {};
    const min = rules.min_children ?? 1;
    return [
      ['组合方式', [code('free'), ' · 子组件按顺序自由排列']],
      ['子组件数量', rules.max_children == null ? '至少 ' + min + ' 个，不设上限' : min + '–' + rules.max_children + ' 个'],
      ['重复放同一种组件', rules.allow_duplicates === false ? '不允许' : '允许']
    ];
  }
  if (schema.mode === 'slots') {
    return [
      ['组合方式', [code('slots'), ' · 子组件放进指定插槽']],
      ['插槽数量', (schema.slots || []).length + ' 个']
    ];
  }
  return [];
}

function overviewTab(component, {selectionSections, purpose}) {
  const ai = component.ai_metadata;
  const when = [...new Set([...(ai.use_cases || []), ai.selection_rules?.description].filter(Boolean))];
  const componentLink = ({id, name, selectable, hidden}) => el('span', {}, [
    hidden ? name : el('a', {href: hrefFor(id)}, name), selectable || hidden ? null : '（仅作子组件）'
  ]);
  const not = (selectionSections || []).find(([label]) => label === '何时不用');
  return el('div.component-overview', {}, [el('h2.panel-title', {}, '组件描述'), el('section', {}, list([
    ['组件用途', purpose],
    ['何时使用', when.length ? modelContent(when.length === 1 ? when[0] : when) : missing()],
    ['何时不用', not ? el('ul.catalog-bullets', {}, not[1].map(rule => el('li', {}, selectionRuleContent(rule, componentLink)))) : missing()]
  ]))]);
}

// ---- 属性与授权 ----

function inputFields(component) {
  const runtimeInputs = new Map(component.runtime_schema.inputs.map(field => [field.name, field]));
  return Object.values(componentProperties(component)).map(field => ({
    ...field,
    input_id: runtimeInputs.get(field.name)?.input_id ?? field.prop_id,
    sample: runtimeInputs.get(field.name)?.sample,
    schema: field.type,
    runtime_input: runtimeInputs.has(field.name)
  }));
}

function inputSchema(component, fields, catalogTypes) {
  const referencedTypes = new Set(fields.flatMap(field => field.schema.match(/\w+/g) || []));
  for (const name of referencedTypes) {
    for (const reference of catalogTypes[name]?.match(/\w+/g) || []) {
      if (Object.hasOwn(catalogTypes, reference)) referencedTypes.add(reference);
    }
  }
  return {
    componentId: component.metadata.component_id,
    params_schema: fields.map(field => ({
      input_id: field.input_id,
      name: field.name,
      description: field.description,
      schema: field.schema,
      required: field.required,
      constraints: field.constraints,
      sample: field.sample ?? null,
      ...(Object.hasOwn(field, 'default') && {default: field.default}),
      ...(field.enum?.length && {enum: field.enum}),
      ...(field.validation && {validation: field.validation}),
      ...(field.visible_when && {visible_when: field.visible_when}),
      ...(field.ai_access && {ai_access: field.ai_access})
    })),
    types: Object.fromEntries(Object.entries(catalogTypes).filter(([name]) => referencedTypes.has(name)))
  };
}

// 最小调用示例只取核心输入：非样式分组里运行时接收或交给 AI 的字段。
function callExample(component) {
  const fields = inputFields(component)
    .filter(field => !styleGroups.includes(field.group) && (field.runtime_input || aiCanSet(field)));
  if (!fields.length) return null;
  const sample = demoConfiguration(component);
  const sampleFields = fields.filter(field => isFieldVisible(field, sample)
    && (field.required || field.visible_when || field.name === 'actionType')
    && Object.hasOwn(sample, field.name)
    && (field.required || sample[field.name] !== ''));
  return {
    componentId: component.metadata.component_id,
    props: Object.fromEntries(sampleFields.map(field => [field.name, sample[field.name]]))
  };
}

const propertyColumns = [
  column('name', '字段', field => [code(field.name), el('div.setting-hint', {}, field.label)], '19%'),
  column('description', '说明', field => el('div', {}, [
    field.description || missing(),
    field.visible_when ? el('div.setting-hint', {}, ['生效条件 ', code(field.visible_when)]) : null
  ]), '22%'),
  column('type', '类型', field => code(field.type), '11%'),
  column('required', '必填', field => field.required && !field.visible_when ? '是' : '否', '6%'),
  column('default', '默认值', propertyDefault, '10%'),
  column('tier', 'AI 权限', field => tierTag(tierKey(field)), '10%'),
  column('range', '取值范围', permissionScope, '22%')
];

// 2026-12-10 用户定：事件回传并进参数字段，作为 Signature 的后段——用户在卡片上的操作产生哪些数据回传
function returnFields(component) {
  const keysOf = ps => ps?.keys || Object.keys(ps?.properties || {}) || [];
  return (component.event_schema?.events || []).map(ev => {
    const ps = ev.payload_schema || {};
    const keys = ps.oneOf ? [...new Set(ps.oneOf.flatMap(o => Object.keys(o)))] : keysOf(ps);
    return {event: ev.name, trigger: ev.trigger || '', keys};
  }).filter(x => x.keys.length);
}
function returnSentence(component) {
  const keys = [...new Set(returnFields(component).flatMap(x => x.keys))];
  return keys.length ? '用户提交或确认后，选中的内容（' + keys.join('、') + '）会以用户身份发回对话，例如「帮我查询XXXXX订单」「确认」。把它当作用户的新一轮提问，重新判断意图再回答。' : '';
}
function returnSection(component) {
  const list = returnFields(component);
  if (!list.length) return [];
  return [el('section.section.prop-group', {}, [
    el('h3.panel-title', {}, ['事件回传', el('small', {}, '用户操作后回传的数据')]),
    readableTable([
      column('event', '事件', x => el('code', {}, x.event), '18%'),
      column('trigger', '什么时候', x => x.trigger, '42%'),
      column('keys', '回传数据', x => el('span', {}, x.keys.flatMap((k, i) => [i ? '、' : '', el('code', {}, k)])), '40%')
    ], list, '事件回传')
  ])];
}
function propertiesTab(component, catalogTypes) {
  // 固定五组：基础、外观、布局、交互、高级。数据类属性（数据源等）归到基础属性
  const merged = {basic: [], appearance: [], interaction: [], layout: [], advanced: []};
  for (const [group, fields] of Object.entries(component.props_schema)) (merged[group === 'data' ? 'basic' : group] ||= []).push(...Object.values(fields));
  const groups = Object.entries(merged);
  const all = groups.flatMap(([, fields]) => fields);
  const schema = inputSchema(component, inputFields(component), catalogTypes);
  return el('div.prop-tables', {}, [
    ...groups.map(([group, fields]) => {
      const label = propGroupLabels[group] || group;
      const own = fields.filter(field => field.managed_by !== 'theme');
      const themed = fields.filter(field => field.managed_by === 'theme');
      return el('section.section.prop-group', {}, [
        el('h3.panel-title', {}, [label, el('small', {}, fields.length + ' 项')]),
        !fields.length ? el('p.catalog-copy', {}, '没有这一类字段。') : null,
        own.length ? readableTable(propertyColumns, own, label) : null,
        // 跟随风格主题的字段的 AI 权限、默认值都一样，展开后只列名称和说明，不再套一张表
        themed.length ? el('details.theme-fold', {}, [
          el('summary', {}, (own.length ? '其余 ' : '') + themed.length + ' 项跟随风格主题，不交给模型'),
          el('ul.theme-list', {}, themed.map(field => el('li', {}, [
            el('code', {}, field.name), el('b', {}, field.label || ''), el('span', {}, field.description || '')
          ])))
        ]) : null
      ]);
    }),
    ...returnSection(component)
  ]);
}

// ---- AI 使用说明 ----

function callLimits(component) {
  const fields = Object.values(componentProperties(component));
  const open = fields.filter(aiCanSet);
  const rules = component.ai_metadata.selection_rules || {};
  const sentence = text => text.replace(/[。；;]?$/, '。');
  const restricted = open.filter(field =>
    field.ai_access.access === 'Restricted' && !field.enum?.length && field.ai_access.constraints);
  const runtime = fields.filter(field => field.ai_access?.access === 'Runtime Only');
  return [
    rules.scope && rules.scope !== rules.description ? sentence(rules.scope) : null,
    '只填写AI 权限为「自由生成」「受限生成」的 ' + open.length + ' 个字段。',
    ...restricted.map(field => '`' + field.name + '`：' + sentence(field.ai_access.constraints)),
    runtime.length ? runtime.map(field => '`' + field.name + '`').join('、') + ' 由运行时决定。' : null
  ].filter(Boolean);
}

function aiUsageTab(component, {selectionSections, tool, byId}) {
  const componentLink = ({id, name, selectable, hidden}) => el('span', {}, [
    hidden ? name : el('a', {href: hrefFor(id)}, name), selectable || hidden ? null : '（仅作子组件）'
  ]);
  const selectionFields = (selectionSections || []).map(([label, items]) =>
    [label, el('ul.catalog-bullets', {}, items.map(rule => el('li', {}, selectionRuleContent(rule, componentLink))))]);
  const ai = component.ai_metadata;
  const selection = aiSelection(component);
  const when = [...new Set([...(ai.use_cases || []), ai.selection_rules?.description].filter(Boolean))];
  const prompt = buildGeneratedPrompt(component, selectionSections, tool);
  const example = callExample(component);
  return el('div.ai-usage-tab', {}, [
    selection.selectable ? null : el('p.sub-only-note', {}, [
      el('span.tag.setting-tag.tag-deny', {}, '仅作子组件'),
      '不进入 AI 候选：' + selection.reason + '。以下说明只在它作为子组件出现时生效。'
    ]),
    list([
      ['何时使用', modelContent(when.length === 1 ? when[0] : when)],
      ...selectionFields,
      ['调用限制', modelContent(callLimits(component))]
    ]),
    el('section.section', {}, el('div.agent-prompt-card', {}, [
      el('div.contract-heading.agent-prompt-toolbar', {}, [
        el('h2.panel-title', {}, ['完整 Prompt', el('small', {}, '平台维护 · 只读')]),
        el('button.btn.s', {type: 'button', onclick: () => copyText(prompt)}, '复制 Prompt')
      ]),
      el('pre.agent-prompt', {tabindex: 0, 'aria-label': '模型 Prompt'}, code(prompt))
    ])),
    example ? section('最小调用示例', json(example)) : null
  ]);
}

// ---- 事件与回传 ----

function payloadFields(schema, modeLabels) {
  const fields = (properties, required = Object.keys(properties)) => Object.entries(properties).flatMap(([name, type], index) => [
    index ? '、' : null, code(name), '（' + type + (required.includes(name) ? '' : '，可选') + '）'
  ]);
  if (!schema) return missing('未定义');
  if (schema.oneOf) return el('ul.catalog-bullets', {}, schema.oneOf.map((option, index) => {
    const mode = schema.modes?.[index];
    const label = modeLabels?.[mode];
    return el('li', {}, [
      mode ? el('div.setting-hint', {}, [label ? label + ' ' : null, code(mode)]) : null,
      ...fields(option)
    ]);
  }));
  const properties = schema.properties ?? Object.fromEntries((schema.keys ?? []).map(name => [name, '类型未定义']));
  if (!Object.keys(properties).length) return '无载荷字段';
  return el('span', {}, fields(properties, schema.required));
}

function eventTable({events: records = [], description, notes}, modeLabels) {
  if (!records.length) return el('p.catalog-copy', {}, description || '无独立输出事件。');

  const wide = records.some(event => event.propagation);
  return el('div', {}, [
    readableTable([
      column('name', '事件名', event => code(event.name), wide ? '14%' : '20%'),
      column('trigger', '触发条件', event => event.trigger || missing('未注明'), wide ? '22%' : '36%'),
      column('payload', '载荷', event => payloadFields(event.payload_schema, modeLabels), wide ? '30%' : '44%'),
      ...(wide ? [column('propagation', '事件上抛', event => event.propagation || missing('未声明'), '34%')] : [])
    ], records, '事件'),
    notes ? el('p.catalog-copy', {}, inlineCode(notes)) : null
  ]);
}

function returnRows(records, modeLabels) {
  return records.flatMap(event => {
    const schema = event.payload_schema;
    if (!schema) return [];
    const variants = schema.oneOf
      ? schema.oneOf.map((properties, index) => ({properties, mode: schema.modes?.[index]}))
      : [{
        properties: schema.properties ?? Object.fromEntries((schema.keys ?? []).map(name => [name, '类型未定义'])),
        required: schema.required
      }];
    return variants.flatMap(({properties, required = Object.keys(properties), mode}) =>
      Object.entries(properties).map(([name, type]) => ({
        name, type, required: required.includes(name), event: event.name, mode, modeLabel: modeLabels?.[mode]
      })));
  });
}

function returnAccess({events: records = [], permissions = {}}) {
  const groups = new Map();
  for (const event of records) {
    const permission = permissions[event.event_id] ?? permissions[event.name] ?? event.ai_access ?? permissions.default;
    const key = JSON.stringify(permission ?? null);
    if (!groups.has(key)) groups.set(key, {permission, events: []});
    groups.get(key).events.push(event.name);
  }
  return [...groups.values()].map(({permission, events}) => [
    groups.size === 1 ? '全部事件' : events.flatMap((name, index) => [index ? '、' : null, code(name)]),
    el('div.prop-permission', {}, [
      tierTag(permission?.access),
      permission?.constraints ? el('span', {}, permission.constraints) : null
    ])
  ]);
}

function buttonEventExamples() {
  const samples = [
    {actionType: 'action', actionId: buttonDemoAction.actionId},
    {actionType: 'navigate', href: '/settings', target: '_self'},
    {actionType: 'submit'},
    {actionType: 'reset'}
  ];
  return el('section.section.event-examples', {}, [
    el('h4.panel-title', {}, '回传载荷示例'),
    ...samples.map(sample => el('details.builtin-disclosure', {
      name: 'button-event-example', open: sample.actionType === 'action'
    }, [
      el('summary', {}, [code(sample.actionType), ' · ', buttonEventModes[sample.actionType] ??
        (sample.actionType === 'submit' ? '提交表单' : '重置表单')]),
      el('pre', {tabindex: 0, 'aria-label': sample.actionType + ' 回传载荷'}, [
        el('span.key', {}, 'onClick\n'), JSON.stringify(buttonClickPayload(sample), null, 2)
      ])
    ]))
  ]);
}

function eventsTab(component, preview) {
  const eventSchema = component.event_schema;
  const records = eventSchema.events || [];
  const isButton = component.metadata.component_id === buttonId;
  const modeLabels = isButton ? buttonEventModes : undefined;
  const form = ['Form', 'ProForm'].includes(component.metadata.name);
  const rows = returnRows(records, modeLabels);
  let formFields = null;
  if (form) {
    const {fields, sections} = preview.configuration;
    const items = fields ?? sections?.flatMap(group => group.fields || []) ?? [];
    formFields = items.length ? table([
      column('key', '字段', field => code(field.key)),
      column('label', '取值来源', field => field.label || field.key),
      column('type', '类型', field => code(field.type === 'date' || field.controlRef?.componentId === 'DatePicker' ? '日期字符串' : 'string')),
      column('required', '必填', field => field.required ? '是' : '否'),
      column('ai_access', '提供给 AI', field => tierTag((field.ai_access ?? eventSchema.permissions?.submit)?.access))
    ], items, {dense: true, flush: true, caption: '预览表单的回传字段'}) : el('p.catalog-copy', {}, '预览表单没有表单项。');
  }

  return el('div.contract-output', {}, [
    el('section.contract-events', {'aria-labelledby': 'event-contract-title'}, [
      el('div.contract-heading', {}, [
        el('h2.panel-title', {id: 'event-contract-title'}, '事件'),
        records.length ? el('button.btn.s', {
          type: 'button',
          onclick: () => copyText(JSON.stringify(eventSchema, null, 2))
        }, '复制事件定义') : null
      ]),
      eventTable(eventSchema, modeLabels)
    ]),
    el('section.section', {'aria-labelledby': 'data-return-title'}, [
      el('h2.panel-title', {id: 'data-return-title'}, '回传字段'),
      rows.length ? readableTable([
        column('name', '字段', row => code(row.name), '24%'),
        column('type', '类型', row => code(row.type), '34%'),
        column('required', '必填', row => row.required ? '是' : '否', '10%'),
        column('event', '来源事件', row => [
          code(row.event),
          row.mode ? el('span.setting-hint', {}, [' ', row.modeLabel || row.mode]) : null
        ], '32%')
      ], rows, '回传字段') : el('p.catalog-copy', {}, '无回传字段。'),
      rows.length ? el('div.return-access', {}, [
        el('h3.panel-title', {}, '提供给 AI'),
        list(returnAccess(eventSchema))
      ]) : null,
      isButton ? buttonEventExamples() : null,
      form ? disclosure('预览表单的回传字段', el('div', {}, [
        el('p.catalog-copy', {}, ['随表单项配置变化，通过 ', code('submit'), ' 的 ', code('values'), ' 回传。']),
        formFields
      ])) : null
    ])
  ]);
}

// ---- 组合（仅内置组合组件） ----

function compositionTab(component, byId) {
  const schema = component.composition_schema;
  const parts = component.metadata.atomic_components || [];
  return el('div.composition-tab', {}, [
    list([
      ...compositionRows(schema),
      ...(parts.length ? [['包含的基础组件', componentChips(parts, byId)]] : []),
      ...(defined(schema.usage) ? [['组合用法', modelContent(schema.usage)]] : [])
    ]),
    section('插槽定义', slotTable(schema, byId) || el('p.catalog-copy', {}, '没有插槽。')),
    defined(schema.default_composition) ? section('默认结构', json(schema.default_composition)) : null
  ]);
}

function renderDefinition(component, active, context) {
  const renderers = {
    overview: () => overviewTab(component, context),
    props: () => propertiesTab(component, context.catalogTypes),
    ai_usage: () => aiUsageTab(component, context),
    events: () => eventsTab(component, context.preview),
    composition: () => compositionTab(component, context.byId)
  };
  return renderers[active]();
}
  return { modulesFor, renderDefinition, createButtonStyleCanvas, buildGeneratedPrompt };
})();

function catalogFieldSchema(type, catalogTypes) {
  if (type.endsWith('[]')) return {type: 'array', items: catalogFieldSchema(type.slice(0, -2), catalogTypes)};
  const text = {type: 'string'};
  const number = {type: 'number'};
  const range = item => ({type: 'array', items: item, minItems: 2, maxItems: 2});
  const date = {...text, format: 'date'};
  const time = {...text, pattern: '^(?:[01][0-9]|2[0-3]):[0-5][0-9]$'};
  const shapes = {
    string: text, enum: text, Color: text, Url: text, Key: text, YearMonth: text,
    boolean: {type: 'boolean'}, number, int: {type: 'integer'}, date,
    DateValue: {anyOf: [date, range(date), {type: 'null'}]},
    TimeValue: {anyOf: [time, range(time), {type: 'null'}]},
    KeyOrKeys: {anyOf: [text, {type: 'array', items: text}]},
    NumberOrRange: {anyOf: [number, range(number)]}
  };
  return {
    ...(shapes[type] || {type: 'object'}),
    ...(catalogTypes[type] && {description: catalogTypes[type]})
  };
}

function tabsToolParameters(slots) {
  const reference = slot => ({
    type: 'object',
    properties: {
      componentId: {type: 'string', enum: slot.allowed_components},
      props: {type: 'object', description: '子控件属性。数据绑定使用 { "binding": "数据路径" }。'}
    },
    required: ['componentId'],
    additionalProperties: false
  });
  const panels = slots.find(slot => slot.slot_id === 'tabPanel');
  const extra = slots.find(slot => slot.slot_id === 'tabBarExtra');
  return {
    type: 'object',
    properties: {
      items: {
        type: 'array',
        description: '按表单顺序排列的页签。页签标识必须唯一。',
        minItems: 1,
        items: {
          type: 'object',
          properties: {key: {type: 'string', minLength: 1}, label: {type: 'string', minLength: 1, maxLength: 24}},
          required: ['key', 'label'],
          additionalProperties: false
        }
      },
      activeKey: {type: 'string', description: '默认页签标识，必须与 items 中的一项对应。'},
      composition: {
        type: 'object',
        properties: {
          tabPanel: {
            type: 'object',
            description: '按 items 的页签标识配置内容，每个页签对应一个根控件。',
            minProperties: 1,
            additionalProperties: reference(panels)
          },
          tabBarExtra: reference(extra)
        },
        required: ['tabPanel'],
        additionalProperties: false
      }
    },
    required: ['items', 'activeKey', 'composition'],
    additionalProperties: false
  };
}

// 数值范围写成 minimum / maximum，不只留在说明文字里。
function numericLimits(field) {
  if (!['int', 'number'].includes(field.type) || !field.constraints) return null;
  const range = field.constraints.match(/^(-?\d+(?:\.\d+)?)\s*–\s*(-?\d+(?:\.\d+)?)$/);
  if (range) return {minimum: Number(range[1]), maximum: Number(range[2])};
  const lower = field.constraints.match(/^(>=?)\s*(-?\d+(?:\.\d+)?)$/);
  if (!lower) return null;
  return lower[1] === '>' ? {exclusiveMinimum: Number(lower[2])} : {minimum: Number(lower[2])};
}

function componentToolSchema(component, catalogTypes, selectionSections) {
  const {metadata, ai_metadata: ai} = component;
  const summary = modelSelectionSections(selectionSections).flatMap(([, rules]) => rules)
    .filter(rule => rule.tool_summary)
    .map(rule => selectionRuleContent(rule).join(''));
  const scope = ai.selection_rules?.scope;
  const guidance = [scope, ...summary].filter(Boolean).join('；');
  const description = guidance ? metadata.description.replace(/。?$/, '。') + guidance + '。' : metadata.description;
  const entries = [];
  const required = [];
  for (const field of Object.values(componentProperties(component)).filter(aiCanSet)) {
    const shape = catalogFieldSchema(field.type, catalogTypes);
    const values = propertyOptions(field);
    const description = [...new Set([
      field.description, shape.description, ...propertyLimits(field),
      field.visible_when ? '生效条件：' + field.visible_when : null
    ].filter(Boolean))].join('\n');
    entries.push([field.name, {
      ...shape,
      ...numericLimits(field),
      ...field.validation,
      ...(description && {description}),
      ...(values.length && {enum: values}),
      ...(Object.hasOwn(field, 'default') && {default: field.default})
    }]);
    if (field.required && !field.visible_when) required.push(field.name);
  }
  const properties = Object.fromEntries(entries);
  if (metadata.component_id === 'basic.tabs') {
    const tabs = tabsToolParameters(component.composition_schema.slots);
    for (const [name, schema] of Object.entries(tabs.properties)) {
      properties[name] = {...properties[name], ...schema, description: properties[name]?.description || schema.description};
    }
    required.push(...tabs.required.filter(name => !required.includes(name)));
  }
  return {
    type: 'function',
    function: {
      name: 'render_' + metadata.component_id.replace(/[^a-zA-Z0-9_-]/g, '_'),
      description,
      parameters: {type: 'object', properties, required, additionalProperties: false}
    }
  };
}

function modelToolCallExample(component, tool) {
  const sample = demoConfiguration(component);
  const fields = componentProperties(component);
  const {name, parameters} = tool.function;
  const args = {};
  for (const key of Object.keys(parameters.properties)) {
    if (key === 'composition') {
      args[key] = component.composition_schema.default_composition;
      continue;
    }
    const field = fields[key];
    if (isFieldVisible(field, sample) && Object.hasOwn(sample, key) &&
        (parameters.required.includes(key) || (!isUnset(sample[key]) &&
          (field.visible_when || key === 'actionType' || !Object.is(sample[key], field.default))))) {
      args[key] = sample[key];
    }
  }
  return {id: 'call_example', type: tool.type, function: {name, arguments: JSON.stringify(args)}};
}

function previewCallPanel(component) {
  const output = el('pre', {tabindex: 0, 'aria-label': '调用 JSON'});
  const element = el('section.section.preview-call', {'aria-label': '预览调用 JSON', hidden: true, style: 'display:none'}, [ // 2026-12-10 用户定：删掉「调用 JSON」
    el('details.builtin-disclosure', {}, [el('summary', {}, '调用 JSON'), output]),
    el('button.btn.s', {
      type: 'button', 'aria-label': '复制调用 JSON', onclick: () => copyText(output.textContent)
    }, '复制')
  ]);
  const fields = componentProperties(component);
  const composition = component.composition_schema?.default_composition;
  return {
    element,
    update(configuration) {
      const props = Object.fromEntries(Object.entries(configuration).filter(([key, value]) =>
        Object.hasOwn(fields, key) && isFieldVisible(fields[key], configuration) && !isUnset(value)));
      output.textContent = JSON.stringify({
        componentId: component.metadata.component_id,
        props,
        ...(composition && Object.keys(composition).length ? {composition} : {})
      }, null, 2);
    }
  };
}

function renderComponentTabs(host, pane, options, active, select, focus) {
  const bar = tabs(options, active, select);
  bar.setAttribute('aria-label', host.getAttribute('aria-label'));
  bar.querySelectorAll('[role="tab"]').forEach((button, index) => {
    const key = options[index][0];
    button.id = pane.id + '-tab-' + key;
    button.tabIndex = key === active ? 0 : -1;
    button.setAttribute('aria-controls', pane.id);
    button.addEventListener('keydown', event => {
      const targets = {
        ArrowLeft: (index + options.length - 1) % options.length,
        ArrowRight: (index + 1) % options.length,
        Home: 0,
        End: options.length - 1
      };
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      select(options[targets[event.key]][0]);
    });
  });
  host.replaceChildren(bar);
  pane.setAttribute('aria-labelledby', pane.id + '-tab-' + active);
  if (focus) bar.querySelector('[aria-selected="true"]')?.focus();
}

document.querySelector('style[data-page="builtin"]') || document.head.append(el('style', {'data-page': 'builtin', html: `
.shell:has(> .view > .builtin-page) { min-width:0 }
.builtin-page .directory { display:none!important }
.builtin-page .detail-back { display:inline-flex; align-items:center; gap:2px; height:28px; padding:0 6px 0 2px; margin:-6px 0 4px -2px; border-radius:6px; color:var(--t3); font-size:13px; text-decoration:none }
.builtin-page .detail-back .i { width:16px; height:16px }
.builtin-page .detail-back:hover { background:var(--soft) }
.builtin-page .detail-head-top { margin-top:8px }
.builtin-page .component-tabs { position:relative }
.builtin-page .detail-back:hover { color:var(--blue) }
/* 2026-12-10 交互稿 K7：列表页，和组件库同一套分组卡片 */
.bl-page .bl-tools { display:flex; gap:12px; align-items:center; flex-wrap:wrap; margin-bottom:16px }
.bl-page .bl-tools .search { width:260px }
/* 2026-12-11 用户定：筛选改成和组件库一样的胶囊标签，选中的是深色 */
.bl-page .bl-seg { display:inline-flex; flex-wrap:wrap; gap:8px; background:none; padding:0 }
.bl-page .bl-seg button { height:32px; border:1px solid var(--line2,#E3E7EE); background:var(--panel,#fff); padding:0 14px; border-radius:999px; font:inherit; font-size:var(--fs-13,13px); color:var(--t2); cursor:pointer; display:inline-flex; align-items:center; gap:6px; transition:border-color .15s, background .15s }
.bl-page .bl-seg button:hover { border-color:var(--t4,#B4BBC7); color:var(--t1) }
.bl-page .bl-seg button.on { background:#151922; border-color:#151922; color:#fff; font-weight:500; box-shadow:none }
.bl-page .bl-seg button span { margin-left:0; color:var(--t4,#98A1B0); font-variant-numeric:tabular-nums; font-size:var(--fs-12,12px) }
.bl-page .bl-seg button.on span { color:rgba(255,255,255,.62) }
.bl-groups { display:flex; flex-direction:column; gap:12px }
.bl-grp { overflow:hidden; margin:0!important }
.bl-gh { display:flex; align-items:center; gap:10px; padding:12px 20px 12px 14px; cursor:pointer; user-select:none; border-bottom:1px solid var(--line) }
.bl-gh.closed { border-bottom:0 }
.bl-gh:hover { background:var(--soft) }
.bl-gh .grow { display:flex; flex-direction:column; min-width:0; flex:1 }
.bl-gh b { font-size:15px; font-weight:600 }
.bl-gh .n { font-size:12px; color:var(--t3) }
.bl-gh .i { transition:transform .15s }
.bl-gh.closed .ib .i { transform:rotate(-90deg) }
.bl-rows { background:var(--soft); padding:4px 0 }
.bl-row { display:flex; align-items:center; gap:14px; padding:12px 20px 12px 56px; border-top:1px solid #EFF1F5; color:inherit; text-decoration:none }
.bl-row:first-child { border-top:0 }
.bl-row:hover { background:#F3F5F9 }
.bl-ic { width:32px; height:32px; border-radius:50%; border:1px solid var(--line); background:#fff; display:grid; place-items:center; font:700 11px/1 var(--mono, ui-monospace, Menlo, monospace); color:var(--blue); flex:none }
.bl-main { flex:1; min-width:0 }
.bl-t { display:flex; align-items:center; gap:8px; flex-wrap:wrap }
.bl-t b { font-size:13px; font-weight:600 }
.bl-idc { height:20px; padding:0 7px; border-radius:6px; background:#F1F3F7; color:#4A5568; font-size:12px; display:inline-flex; align-items:center; font-family:var(--mono, ui-monospace, Menlo, monospace) }
.bl-s { font-size:12px; color:var(--t3); margin-top:3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
.bl-w { display:inline-flex; gap:2px; flex:none } .bl-w i { width:5px; height:12px; border-radius:1.5px; background:var(--line2, #D6DBE3) } .bl-w i.on { background:var(--blue) }
.bl-act { flex:none; min-width:92px; display:flex; justify-content:flex-end }
.bl-tag-sub { background:#F2F4F7; color:var(--t3) }
.bl-tag-ok { background:#E9F7EF; color:#16A34A }
.page.builtin-page { padding:0; overflow:hidden; display:flex; min-height:0 }
.builtin-page .directory { width:248px; flex:none; background:var(--panel); border-right:1px solid var(--line); display:flex; flex-direction:column; overflow:hidden; padding:16px 10px 0 }
.builtin-page .directory-head { padding:0 8px 12px; flex:none; border-bottom:1px solid var(--line) }
/* ===== 示例渲染：按参数画出差异（data-p-*） ===== */
.builtin-page [data-demo] :is(input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=file]),select,textarea) { max-width:280px }
.builtin-page [data-p-block=true] :is(input,select,textarea,.btn) { max-width:none; width:100% }
.builtin-page [data-p-variant=filled] :is(input:not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea) { background:var(--sunken); border-color:transparent }
.builtin-page [data-p-variant=underlined] :is(input:not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea) { border-width:0 0 1px; border-radius:0; background:transparent }
.builtin-page [data-p-variant=borderless] :is(input:not([type=checkbox]):not([type=radio]):not([type=range]),select,textarea) { border-color:transparent; background:transparent; box-shadow:none }
.builtin-page [data-p-orientation=vertical] :is(.demo-options,.demo-row,.row,[role=radiogroup],[role=group]) { flex-direction:column; align-items:flex-start }
.builtin-page [data-demo=Slider][data-p-orientation=vertical] input[type=range] { writing-mode:vertical-lr; direction:rtl; height:140px; width:auto }
.builtin-page [data-p-color=primary],.builtin-page [data-p-trend-tone=primary] { --demo-tone:var(--blue) }
.builtin-page [data-p-color=success],.builtin-page [data-p-trend-tone=success] { --demo-tone:var(--green) }
.builtin-page [data-p-color=warning],.builtin-page [data-p-trend-tone=warning] { --demo-tone:var(--amber) }
.builtin-page [data-p-color=danger],.builtin-page [data-p-trend-tone=danger] { --demo-tone:var(--red) }
.builtin-page [data-p-color=default],.builtin-page [data-p-trend-tone=default] { --demo-tone:var(--t3) }
.builtin-page [data-demo=Icon][data-p-color] { color:var(--demo-tone) }
.builtin-page [data-demo=Statistic][data-p-trend-tone] :is(.demo-trend,small,.caption,span:last-child) { color:var(--demo-tone) }
.builtin-page [data-demo=BorderBeam][data-p-color] { box-shadow:0 0 0 2px var(--demo-tone); border-radius:10px }
.builtin-page [data-p-align=center] { text-align:center; align-items:center }
.builtin-page [data-p-align=end] { text-align:right; align-items:flex-end }
.builtin-page [data-demo=Typography][data-p-ellipsis=true] .demo-text { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:220px }
.builtin-page [data-demo=Typography][data-p-strong=true] .demo-text { font-weight:700 }
.builtin-page [data-demo=Typography][data-p-block=false] .demo-text { display:inline; background:var(--sunken); padding:0 4px; border-radius:4px }
.builtin-page [data-demo=Upload]:is([data-p-list-type=picture-card],[data-p-list-type=picture-circle]) input[type=file] { width:104px; height:104px; border:1px dashed var(--line2); background:var(--soft); color:transparent; padding:0 }
.builtin-page [data-demo=Upload][data-p-list-type=picture-circle] input[type=file] { border-radius:50% }
.builtin-page [data-demo=Upload][data-p-list-type=picture] input[type=file] { padding:8px; border:1px solid var(--line); border-radius:8px; background:var(--soft) }
.builtin-page [data-demo=Form][data-p-layout=horizontal] :is(.field,.demo-field,label) { display:grid; grid-template-columns:88px minmax(0,1fr); align-items:center; gap:8px }
.builtin-page [data-demo=Form][data-p-layout=inline] :is(form,.demo-stack) { display:flex; flex-direction:row; flex-wrap:wrap; align-items:flex-end; gap:12px }
.builtin-page [data-demo=ProForm][data-p-layout=horizontal] :is(.field,.demo-field,label) { display:grid; grid-template-columns:88px minmax(0,1fr); align-items:center; gap:8px }
.builtin-page [data-demo=ProForm][data-p-layout=inline] :is(form,.demo-stack) { display:flex; flex-direction:row; flex-wrap:wrap; gap:12px }
.builtin-page [data-p-gap=none] { gap:0 } .builtin-page [data-p-gap=xs] { gap:4px } .builtin-page [data-p-gap=sm] { gap:8px } .builtin-page [data-p-gap=md] { gap:16px } .builtin-page [data-p-gap=lg] { gap:24px }
.builtin-page [data-p-gap] > .demo-stack, .builtin-page [data-p-gap] .demo-scroll { gap:inherit; display:flex; flex-direction:column }
.builtin-page [data-p-split=true] .demo-scroll > * { border-bottom:1px solid var(--line); padding-bottom:6px }
.builtin-page [data-demo=Descriptions][data-p-colon=true] dt::after { content:'：' }
.builtin-page [data-demo=Descriptions][data-p-layout=vertical] :is(dl,.demo-desc) { display:grid; grid-template-columns:1fr }
.builtin-page [data-demo=Descriptions][data-p-layout=vertical] dt { color:var(--t3); font-size:12px }
.builtin-page [data-demo=Image] img { width:180px; height:100px; background:var(--soft) }
.builtin-page [data-demo=Image][data-p-fit=contain] img { object-fit:contain } .builtin-page [data-demo=Image][data-p-fit=cover] img { object-fit:cover }
.builtin-page [data-demo=Image][data-p-fit=fill] img { object-fit:fill } .builtin-page [data-demo=Image][data-p-fit=scale-down] img { object-fit:scale-down }
.builtin-page [data-demo=Timeline][data-p-mode=end] { text-align:right; align-items:flex-end }
.builtin-page [data-demo=Timeline][data-p-mode=alternate] .demo-scroll > :nth-child(even), .builtin-page [data-demo=Timeline][data-p-mode=alternate] li:nth-child(even) { text-align:right; margin-left:40% }
.builtin-page [data-demo=Timeline][data-p-show-time=true] { border-left:2px solid var(--line); padding-left:12px }
.builtin-page [data-demo=Tree][data-p-show-line=true] ul { border-left:1px dashed var(--line3, #98A2B3); margin-left:6px; padding-left:12px }
.builtin-page [data-demo=Tree][data-p-show-icon=true] li::before { content:''; display:inline-block; width:12px; height:10px; margin-right:6px; border:1.5px solid var(--t3); border-radius:2px; vertical-align:-1px }
.builtin-page [data-demo=Collapse][data-p-expand-icon-placement=end] summary { list-style-position:inside; direction:rtl; text-align:left }
.builtin-page [data-demo=Carousel] { display:flex; flex-direction:column; gap:8px }
.builtin-page [data-demo=Carousel]::after { content:'• ○ ○'; letter-spacing:4px; color:var(--blue); text-align:center }
.builtin-page [data-demo=Carousel][data-p-dot-placement=top] { flex-direction:column-reverse }
.builtin-page [data-demo=Carousel]:is([data-p-dot-placement=start],[data-p-dot-placement=end]) { flex-direction:row; align-items:center }
.builtin-page [data-demo=Carousel][data-p-dot-placement=start] { flex-direction:row-reverse }
.builtin-page [data-demo=Carousel]:is([data-p-dot-placement=start],[data-p-dot-placement=end])::after { content:'•\A○\A○'; white-space:pre; line-height:1.1 }
.builtin-page [data-demo=Calendar][data-p-mode=year]::after { content:'1月  2月  3月  4月  5月  6月  7月  8月  9月  10月  11月  12月'; display:block; margin-top:6px; font-size:12px; color:var(--t3); word-spacing:6px }
.builtin-page [data-demo=Calendar][data-p-fullscreen=true] { border:1px solid var(--line); border-radius:10px; padding:16px; min-height:160px }
.builtin-page [data-demo=Segmented][data-p-block=true] { display:flex; width:100% } .builtin-page [data-demo=Segmented][data-p-block=true] > * { flex:1 }
.builtin-page [data-demo=Empty]::before { content:''; display:block; width:72px; height:48px; margin:0 auto 8px; border-radius:6px; background:linear-gradient(var(--line),var(--line)) center 70%/60% 4px no-repeat, var(--soft); border:1px solid var(--line) }
.builtin-page [data-demo=Empty][data-p-image-type=simple]::before { width:40px; height:28px }
.builtin-page [data-demo=Empty][data-p-image-type=none]::before { display:none }
.builtin-page [data-demo=Empty] { text-align:center; align-items:center }
.builtin-page [data-demo=Result]::before { content:'✓'; display:grid; place-items:center; width:44px; height:44px; margin:0 auto 8px; border-radius:50%; background:var(--green-w); color:var(--green); font-size:22px; font-weight:700 }
.builtin-page [data-demo=Result] { text-align:center; align-items:center }
.builtin-page [data-demo=Result][data-p-status=error]::before { content:'✕'; background:var(--red-w); color:var(--red) }
.builtin-page [data-demo=Result][data-p-status=info]::before { content:'i'; background:var(--blue-w); color:var(--blue) }
.builtin-page [data-demo=Result][data-p-status=warning]::before { content:'!'; background:var(--amber-w); color:var(--amber) }
.builtin-page [data-demo=Result]:is([data-p-status="403"],[data-p-status="404"],[data-p-status="500"])::before { content:attr(data-p-status); width:auto; height:auto; padding:2px 12px; border-radius:8px; background:var(--soft); color:var(--t2); font-size:26px }
.builtin-page [data-demo=Progress][data-p-type=circle] :is(progress,.demo-bar,.bar) , .builtin-page [data-demo=Progress][data-p-type=dashboard] :is(progress,.demo-bar,.bar) { display:none }
.builtin-page [data-demo=Progress]:is([data-p-type=circle],[data-p-type=dashboard])::before { content:''; width:72px; height:72px; border-radius:50%; background:conic-gradient(var(--demo-tone, var(--blue)) 0 64%, var(--line) 0); -webkit-mask:radial-gradient(circle, transparent 26px, #000 27px); mask:radial-gradient(circle, transparent 26px, #000 27px) }
.builtin-page [data-demo=Progress][data-p-type=dashboard]::before { background:conic-gradient(from 225deg, var(--demo-tone, var(--blue)) 0 46%, var(--line) 0 75%, transparent 0) }
.builtin-page [data-demo=Progress][data-p-status=success] { --demo-tone:var(--green) } .builtin-page [data-demo=Progress][data-p-status=exception] { --demo-tone:var(--red) }
.builtin-page [data-demo=Progress][data-p-status=active] { --demo-tone:var(--violet) }
.builtin-page [data-demo=Progress] :is(progress,.demo-bar,.bar) { accent-color:var(--demo-tone, var(--blue)) }
.builtin-page [data-demo=Progress] progress::-webkit-progress-value { background:var(--demo-tone, var(--blue)) }
.builtin-page [data-demo=Skeleton][data-p-shape=card] { border:1px solid var(--line); border-radius:10px; padding:12px }
.builtin-page [data-demo=Skeleton][data-p-shape=avatarText]::before { content:''; width:36px; height:36px; border-radius:50%; background:var(--line); float:left; margin-right:10px }
.builtin-page [data-demo=Skeleton][data-p-shape=table] { display:grid; grid-template-columns:repeat(3,1fr); gap:6px }
.builtin-page [data-demo=Skeleton][data-p-active=true] span { background:linear-gradient(90deg,var(--line) 25%,var(--soft) 50%,var(--line) 75%); background-size:200% 100%; animation:bt-shimmer 1.2s linear infinite }
@keyframes bt-shimmer { from { background-position:200% 0 } to { background-position:-200% 0 } }
.builtin-page [data-demo=Spin][data-p-fullscreen=true] { display:grid; place-items:center; min-height:120px; background:color-mix(in srgb, var(--t1) 8%, transparent); border-radius:10px }
.builtin-page [data-demo=Modal][data-p-mask=true], .builtin-page [data-demo=Drawer][data-p-mask=true], .builtin-page [data-demo=Tour][data-p-mask=true] { background:color-mix(in srgb, var(--t1) 18%, transparent); padding:16px; border-radius:10px }
.builtin-page [data-demo=Modal][data-p-centered=true] { display:flex; flex-direction:column; justify-content:center; min-height:200px }
.builtin-page [data-demo=Modal][data-p-confirm-danger=true] .btn.p { background:var(--red); border-color:var(--red) }
.builtin-page [data-demo=Drawer] { display:flex; min-height:160px }
.builtin-page [data-demo=Drawer] > * { max-width:70% }
.builtin-page [data-demo=Drawer][data-p-placement=right] { justify-content:flex-end } .builtin-page [data-demo=Drawer][data-p-placement=left] { justify-content:flex-start }
.builtin-page [data-demo=Drawer][data-p-placement=top] { align-items:flex-start } .builtin-page [data-demo=Drawer][data-p-placement=bottom] { align-items:flex-end }
.builtin-page [data-demo=Drawer]:is([data-p-placement=top],[data-p-placement=bottom]) > * { max-width:none; width:100% }
.builtin-page :is([data-demo=Popover],[data-demo=Tooltip],[data-demo=Popconfirm],[data-demo=Tour]) { position:relative }
.builtin-page :is([data-demo=Popover],[data-demo=Tooltip],[data-demo=Popconfirm],[data-demo=Tour])[data-p-placement]::after { content:attr(data-p-placement); position:absolute; top:-2px; right:0; font-size:11px; color:var(--t3) }
.builtin-page :is([data-demo=Popover],[data-demo=Tooltip],[data-demo=Popconfirm])[data-p-placement^=bottom] { display:flex; flex-direction:column }
.builtin-page :is([data-demo=Popover],[data-demo=Tooltip],[data-demo=Popconfirm])[data-p-placement^=top] { display:flex; flex-direction:column-reverse }
.builtin-page :is([data-demo=Popover],[data-demo=Tooltip],[data-demo=Popconfirm])[data-p-placement^=left] { display:flex; flex-direction:row-reverse; align-items:center; gap:8px }
.builtin-page :is([data-demo=Popover],[data-demo=Tooltip],[data-demo=Popconfirm])[data-p-placement^=right] { display:flex; flex-direction:row; align-items:center; gap:8px }
.builtin-page [data-demo=Popover][data-p-arrow=true] > :not(summary) { position:relative }
.builtin-page [data-demo=Popover][data-p-arrow=false]::before { content:'无箭头'; position:absolute; bottom:-2px; right:0; font-size:11px; color:var(--t3) }
.builtin-page [data-demo=Tour][data-p-type=primary] { --t1:#fff; background:var(--blue); color:#fff; border-radius:10px; padding:10px }
.builtin-page [data-demo=Notification] { max-width:300px }
.builtin-page [data-demo=Notification][data-p-placement$=Right], .builtin-page [data-demo=Notification][data-p-placement=topRight] { margin-left:auto }
.builtin-page [data-demo=Notification]:is([data-p-placement=top],[data-p-placement=bottom]) { margin-inline:auto }
.builtin-page [data-demo=Notification][data-p-placement^=bottom] { margin-top:60px }
.builtin-page [data-demo=FloatButton] { display:block; margin-left:auto }
.builtin-page [data-demo=FloatButton][data-p-placement=bottomStart] { margin-left:0; margin-right:auto }
.builtin-page [data-demo=FloatButton][data-p-placement=topEnd] { margin-bottom:60px }
.builtin-page :is([data-demo=Table],[data-demo=ProTable])[data-p-sticky=true] thead th { position:sticky; top:0; background:var(--soft); box-shadow:0 1px 0 var(--line) }
.builtin-page :is([data-demo=Table],[data-demo=ProTable])[data-p-sticky=true] :is(.tw,.demo-scroll,table) { max-height:120px; overflow:auto; display:block }
.builtin-page .btn.button-demo[data-p-color=danger] { --button-accent:var(--red); color:var(--red); border-color:var(--red) }
.builtin-page .btn.button-demo[data-p-color=danger][data-variant=primary] { color:#fff }
.builtin-page .btn.button-demo[data-p-color=default][data-variant=primary] { --button-accent:var(--t1) }
.builtin-page .btn.button-demo[data-p-color=primary]:not([data-variant=primary]) { color:var(--blue); border-color:var(--blue) }
.builtin-page .button-demo-check { margin-right:4px; font-weight:700 }
.builtin-page .btn.button-demo.button-demo-done { opacity:1; background:var(--green-w); border-color:transparent; color:var(--green); cursor:default; filter:none }
.builtin-page .button-demo-failwrap { display:inline-flex; flex-direction:column; align-items:flex-start; gap:6px }
.builtin-page .btn.button-demo.button-demo-failed { border-color:var(--red) }
.builtin-page .button-demo-err { font-size:12px; color:var(--red) }
.builtin-page .button-canvas-context .button-combo-desc, .builtin-page .button-canvas-context .button-combo-cancel { display:none }
.builtin-page .button-combo-row { display:flex; align-items:flex-start; gap:8px }
.builtin-page .button-combo-row > * { min-height:0 !important; height:auto !important; padding:0 !important; background:none !important; border:0 !important; box-shadow:none !important; display:flex; align-items:flex-start }
.builtin-page .button-combo-row .stage, .builtin-page .button-canvas-context .stage { min-height:0 !important; padding:0 !important; background:none !important; border:0 !important; box-shadow:none !important; display:flex; justify-content:flex-start }
.builtin-page .button-combo-row > .button-combo-cancel { padding:5px 14px !important; border:1px solid var(--line2) !important; background:var(--panel) !important; align-items:center }
.builtin-page .button-canvas-context[data-mode=container] { background:var(--panel); border:1px solid var(--line); border-radius:12px; padding:16px 18px; box-shadow:0 1px 2px rgba(16,24,40,.05) }
.builtin-page .button-canvas-context[data-mode=container] .button-context-title { font-weight:600; color:var(--t1); margin:0 0 4px }
.builtin-page .button-canvas-context[data-mode=container] .button-combo-desc { display:block; margin:0 0 14px; font-size:13px; color:var(--t3) }
.builtin-page .button-canvas-context[data-mode=container] .button-combo-row { justify-content:flex-end; padding-top:12px; border-top:1px solid var(--line) }
.builtin-page .button-canvas-context[data-mode=container] .button-combo-cancel { display:inline-flex }
.builtin-page .detail-title .tag { font-size:12px; font-weight:500; vertical-align:middle }
.builtin-page .detail-meta { display:block; margin-top:4px; font-size:12px; color:var(--t3) }
.builtin-page .detail-meta code { font-size:12px; color:var(--t3) }
.builtin-page .theme-list { list-style:none; margin:0; padding:4px 16px 10px; display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:2px 24px }
.builtin-page .theme-list li { display:flex; align-items:baseline; gap:8px; padding:6px 0; border-bottom:1px dashed var(--line); min-width:0; font-size:var(--fs-13) }
.builtin-page .theme-list code { flex:none; font-size:12px; color:var(--t2) }
.builtin-page .theme-list b { flex:none; font-weight:500; color:var(--t1) }
.builtin-page .theme-list span { min-width:0; color:var(--t3); white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
@media (max-width:1100px) { .builtin-page .theme-list { grid-template-columns:1fr } }
.builtin-page .directory-filters { display:flex; flex-direction:column; gap:8px; margin-top:10px }
.builtin-page .directory-filter { min-width:0 }
.builtin-page .directory-filter :is(select,.sel-trig) { width:100%; min-width:0 !important }
.builtin-page .directory-filter .sel-trig { height:30px; padding:0 6px 0 8px; border:1px solid var(--line2); border-radius:var(--rc); background:var(--panel); font-size:var(--fs-13); color:var(--t1) }
.builtin-page .directory-filter-label { display:block; margin:0 0 3px 2px; color:var(--t3); font-size:var(--fs-12) }
.builtin-page .directory-kind-filter { display:flex; gap:2px; padding:2px; border-radius:var(--rc); background:var(--soft); border:1px solid var(--line) }
.builtin-page .directory-kind-filter button span { margin-left:4px; font-weight:400; color:var(--t3) }
.builtin-page .directory-filters .directory-kind-filter { display:grid; grid-template-columns:1fr 1fr; gap:6px; padding:0; background:none; border:0 }
.builtin-page .directory-filters .directory-kind-filter button { display:flex; align-items:center; justify-content:center; gap:6px; min-width:0; height:30px; padding:0 8px; border:1px solid var(--line2); border-radius:var(--rc); background:var(--panel); font-size:12.5px; color:var(--t2); white-space:nowrap; box-shadow:none }
.builtin-page .directory-filters .directory-kind-filter button:hover { border-color:var(--line3, #98A2B3); color:var(--t1) }
.builtin-page .directory-filters .directory-kind-filter button span { margin-left:0; font-size:12px; color:var(--t3); font-variant-numeric:tabular-nums }
.builtin-page .directory-filters .directory-kind-filter button.on { border-color:var(--blue-b); background:var(--blue-w); color:var(--blue-a); font-weight:600; box-shadow:none }
.builtin-page .directory-filters .directory-kind-filter button.on span { color:var(--blue-a) }
.builtin-page .directory-kind-filter .directory-ai-toggle { flex:1; display:flex; align-items:center; gap:8px; height:32px; padding:0 10px; border:1px solid var(--line2); border-radius:var(--rc); background:var(--panel); font-size:var(--fs-13); color:var(--t1); text-align:left }
.builtin-page .directory-ai-toggle i { width:14px; height:14px; flex:none; border:1.5px solid var(--line3, #98A2B3); border-radius:4px; background:var(--panel) }
.builtin-page .directory-ai-toggle span { margin-left:auto }
.builtin-page .directory-kind-filter .directory-ai-toggle.on { border-color:var(--blue-b); background:var(--blue-w); color:var(--blue-a); box-shadow:none }
.builtin-page .directory-ai-toggle.on i { border-color:var(--blue); background:var(--blue) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m5 12.5 4.5 4.5L19 7.5'/%3E%3C/svg%3E") center/11px no-repeat }
.builtin-page .directory-kind-filter button { flex:1 1 auto; border:0; background:transparent; border-radius:calc(var(--rc) - 2px); padding:5px 6px; font:inherit; font-size:12.5px; color:var(--t2); cursor:pointer; white-space:nowrap }
.builtin-page .directory-kind-filter button.on { background:var(--panel); color:var(--blue-a); font-weight:600; box-shadow:0 1px 2px rgba(15,23,42,.08) }
.builtin-page .directory-kind-filter button:disabled { color:var(--t4); cursor:default }
.builtin-page .comp-badge { flex:none; display:inline-flex; align-items:center; padding:0 5px; height:17px; border-radius:999px; background:var(--blue-w); color:var(--blue-a); font-size:10.5px; font-weight:600; font-style:normal }
.builtin-page .sub-badge { background:var(--sunken); color:var(--t2); font-weight:500 }
.builtin-page .component-row[aria-current=page] .sub-badge { background:var(--panel) }
.builtin-page .detail-head-top { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px }
.builtin-page .detail-actions { display:flex; flex-wrap:wrap; gap:8px }
.builtin-page .directory-back { margin-bottom:8px }
.builtin-page .directory-title strong { font-size:var(--fs-15) }
.builtin-page .directory-title,.builtin-page .panel-title { display:flex; flex-wrap:wrap; align-items:baseline; justify-content:space-between; gap:4px 8px }
.builtin-page .directory-title { margin-bottom:10px }
.builtin-page .directory-title #count { margin-left:auto }
.builtin-page #directory-toggle { display:none }
.builtin-page .directory-title small,.builtin-page .panel-title small,.builtin-page .id { color:var(--t3); font-size:var(--fs-12) }
.builtin-page .search { position:relative }
.builtin-page .search .i { position:absolute; top:8px; left:9px; color:var(--t3); pointer-events:none }
.builtin-page .search .in { width:100%; padding-left:30px; font-size:var(--fs-13) }
.builtin-page #groups { padding:10px 0 16px; flex:1; min-height:0; overflow:auto }
.builtin-page .group-name,.builtin-page .component-row { font:inherit; width:100%; border:0; background:none; text-align:left; color:var(--t2); cursor:pointer; border-radius:var(--rc) }
.builtin-page .group-name { display:flex; align-items:center; gap:7px; height:34px; padding:0 8px; font-size:var(--fs-13); font-weight:550 }
.builtin-page .group-name .i { color:var(--t3); width:13px; height:13px }
.builtin-page .group-name small { margin-left:auto; color:var(--t3); font-size:var(--fs-12); font-weight:400 }
.builtin-page .items { padding:1px 0 6px 14px }
.builtin-page .component-row { display:flex; align-items:center; gap:6px; padding:3px 8px; min-height:30px; font-size:var(--fs-13); text-decoration:none }
.builtin-page .component-row .component-name,.builtin-page .component-row code { min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis }
.builtin-page .component-row .component-name { flex:0 1 auto }
.builtin-page .component-row code { flex:1 1 0; text-align:right; font-size:11px; color:var(--t3) }
.builtin-page .directory-empty { margin:12px 8px; color:var(--t3); font-size:var(--fs-13); display:flex; flex-direction:column; align-items:flex-start; gap:8px }
.builtin-page .component-row code,.builtin-page .id,.builtin-page pre { font-family:var(--mono) }
.builtin-page .group-name:hover,.builtin-page .component-row:hover { background:var(--hover) }
.builtin-page .component-row[aria-current=page] { background:var(--blue-w); color:var(--blue-a); font-weight:600 }
.builtin-page .component-row[aria-current=page] code { color:var(--blue-a); font-weight:400 }
.page.builtin-page > .builtin-work { flex:1; min-width:0; max-width:none; margin:0 }
.builtin-page .builtin-work { overflow-y:auto; padding:20px 28px 28px }
.builtin-page .builtin-work-in { container:builtin-work / inline-size; height:100% }
.builtin-page .detail:not([hidden]) { display:flex; flex-direction:column; height:100%; min-width:0 }
.builtin-page .builtin-viewer { flex:1; min-height:490px; width:calc(100% + 10px); margin:-5px; border:0 }
.builtin-page .panels[hidden],.builtin-page .builtin-viewer[hidden] { display:none }
@media (max-width:960px) { .builtin-page .builtin-viewer { flex:none; height:calc(100dvh - 154px) } }
.builtin-page .detail-header { margin:0 0 16px }
.builtin-page .detail-title { display:flex; flex-wrap:wrap; align-items:center; gap:8px 10px; margin:0; font-size:20px; line-height:28px; font-weight:600 }
.builtin-page .detail-title .tag { background:var(--blue-w); color:var(--blue-a) }
.builtin-page .detail-description { color:var(--t1); margin:0; font-size:var(--fs-13) }
/* 与新增单组件的步骤栏、预览栏对齐 */
.builtin-page .component-tabs { display:flex; align-items:center; flex:none; gap:12px; min-height:57px; padding:10px 20px; border-bottom:1px solid var(--line) }
.builtin-page .component-tabs .tabs { margin:0; border:0; gap:16px; overflow-x:auto; counter-reset:step }
.builtin-page .component-tabs .tabs button { flex:none; white-space:nowrap; font-size:13px; height:36px; margin:0; border:0; font-weight:600 }
.builtin-page #tabbar .tabs { gap:36px }
.builtin-page #tabbar button + button::after { content:""; position:absolute; left:-30px; width:24px; height:1px; background:var(--line2) }
.builtin-page #tabbar button { position:relative; gap:9px; padding:0 6px; border-radius:var(--r-md) }
.builtin-page #tabbar button:hover { background:var(--soft) }
.builtin-page #tabbar button.on { color:var(--blue-a) }
.builtin-page #tabbar button::before { counter-increment:step; content:counter(step); display:grid; place-items:center; width:24px; height:24px; font-size:12px; border:1.5px solid var(--line2); color:var(--t3); border-radius:50% }
.builtin-page #tabbar button.on::before { background:var(--blue); color:white; border-color:var(--blue); box-shadow:0 0 0 3px rgba(37,99,235,.14) }
.builtin-page .canvas-tabs { justify-content:space-between }
.builtin-page .canvas-tabs .tabs button { font-size:14px; cursor:default }
.builtin-page .canvas-tabs .preview-actions { margin:0 }
.builtin-page .panels > .card > [role=tabpanel] { min-height:0; flex:1; overflow:auto; padding:20px }
.builtin-page .component-overview > .panel-title { margin:0 0 12px }
.builtin-page .canvas-reference .button-panel-head { justify-content:flex-end; margin-bottom:8px }
.builtin-page .canvas-reference pre { max-height:52vh; overflow:auto }
.builtin-page .canvas-reference .contract-heading { margin-bottom:8px }
.builtin-page .preview-call { position:relative }
.builtin-page .preview-call summary { min-height:30px; line-height:30px; padding-inline-end:60px; font-weight:600 }
.builtin-page .preview-call > .btn { position:absolute; inset-block-start:14px; inset-inline-end:0 }
.builtin-page .preview-call pre { max-height:36vh; overflow:auto }
.builtin-page .event-examples details + details { margin-top:8px }
.builtin-page .panels { display:grid; grid-template-columns:minmax(0,1fr); gap:20px }
.builtin-page .style-canvas { min-width:0; container:builtin-preview / inline-size }
.builtin-page .panels > .card { display:flex; flex-direction:column; overflow:hidden; padding:0; min-width:0; border-radius:var(--r-lg); border:1px solid var(--u-card-bd,var(--line)); box-shadow:var(--u-card-sh,var(--sh)) }
@media (max-width:1280px) {
  .builtin-page .builtin-work { padding:16px 20px 24px }
}

@media (min-width:961px) {
  .builtin-page .panels { flex:1; min-height:480px; grid-template-columns:minmax(0,1.35fr) minmax(380px,.9fr); grid-template-rows:minmax(0,1fr) }
}
@media (min-width:961px) and (max-width:1280px) {
  .builtin-page .panels { grid-template-columns:minmax(0,1.15fr) minmax(340px,.85fr); gap:16px }
}
@media (max-width:960px) {
  .builtin-page .detail:not([hidden]) { height:auto }
  .builtin-page .panels > .card > [role=tabpanel] { flex:auto; padding:16px }
  .builtin-page .component-tabs { padding-inline:16px }
  .builtin-page .component-overview .catalog-info { grid-template-columns:84px minmax(0,1fr); gap:12px }
}
@media (max-width:600px) {
  .builtin-page .component-overview .catalog-info { grid-template-columns:minmax(0,1fr); gap:6px }
  .builtin-page .detail-actions .btn { font-size:12px; padding-inline:8px }
}
.builtin-page .definition-card { container:builtin-definition / inline-size }
.builtin-page .definition-card .contract-cards > .card { padding:0; border:0; box-shadow:none; background:transparent }
.builtin-page .panel-title { margin:0 0 12px; font-size:var(--fs-14); font-weight:600 }
.builtin-page .panel-title small { font-weight:400 }
.builtin-page .tw { box-shadow:none; overflow-x:auto }
.builtin-page .t th,.builtin-page .t td { padding-inline:10px }
.builtin-page .t td { font-size:var(--fs-13) }
.builtin-page .t td:not(:last-child) { white-space:nowrap }
.builtin-page .t code { color:var(--t2); font-size:var(--fs-12) }
.builtin-page .section { margin:18px 0 0; padding-top:14px; border-top:1px solid var(--line) }
.builtin-page .builtin-disclosure > summary { cursor:pointer; font-size:var(--fs-13) }
.builtin-page .builtin-disclosure > summary + * { margin-top:10px }
.builtin-page .contract-heading { display:flex; flex-wrap:wrap; align-items:center; gap:8px; }
.builtin-page .contract-heading .panel-title { margin:0 auto 0 0; }
.builtin-page .contract-cards { display:grid; grid-template-columns:minmax(0,1fr); gap:20px }
.builtin-page .contract-cards > .card { padding:16px; min-width:0 }
.builtin-page .prop-tables .t { table-layout:fixed; min-width:680px }
.builtin-page .prop-tables .tw { margin-top:4px; max-width:100%; overflow:auto }
.builtin-page .prop-tables .tw:focus-visible { outline-offset:-2px }
.builtin-page .prop-tables .t :is(th, td) {
  padding-inline:8px; white-space:normal; overflow-wrap:anywhere; vertical-align:top
}
.builtin-page .prop-tables .t th { white-space:nowrap }
.builtin-page .prop-tables .t :is(th,td):first-child {
  position:sticky; inset-inline-start:0; z-index:1; background:var(--panel); padding-inline-start:10px
}
.builtin-page .prop-tables .t th:first-child { z-index:2 }
.builtin-page .prop-tables .t td:last-child { padding-inline-end:10px }
.builtin-page .prop-tables .t td:nth-child(4) { white-space:nowrap }
.builtin-page .prop-tables .setting-tag { white-space:nowrap }
.builtin-page .prop-tables > .contract-heading { align-items:flex-start }
.builtin-page .tier-summary { display:flex; flex-wrap:wrap; align-items:center; gap:6px 14px; margin-right:auto; color:var(--t2); font-size:var(--fs-13) }
.builtin-page .tier-count { display:inline-flex; align-items:center; gap:5px; font-variant-numeric:tabular-nums }
.builtin-page .prop-group { margin-top:14px; padding-top:0; border-top:0 }
.builtin-page .prop-group > .panel-title {
  justify-content:flex-start; padding:7px 10px; border-radius:var(--rc); background:var(--sunken); margin-bottom:0
}
.builtin-page .theme-fold { margin-top:6px; border:1px solid var(--line); border-radius:var(--rc); background:var(--soft); overflow:hidden }
.builtin-page .theme-fold > summary { padding:7px 10px; color:var(--t2); font-size:var(--fs-13); cursor:pointer }
.builtin-page .theme-fold > summary:hover { color:var(--t1) }
.builtin-page .theme-fold[open] > summary { border-bottom:1px solid var(--line) }
.builtin-page .theme-fold > .tw { margin-top:0; background:var(--panel) }
.builtin-page .theme-fold .t :is(th,td) { background:var(--panel) }
.builtin-page .tag-theme { background:var(--violet-w); color:var(--violet-t) }
.builtin-page .detail-facts { display:flex; flex-wrap:wrap; align-items:center; gap:6px 20px; margin-top:10px; color:var(--t2); font-size:var(--fs-13) }
.builtin-page .detail-fact { display:inline-flex; align-items:center; gap:6px }
.builtin-page .detail-fact-key { color:var(--t3) }
.builtin-page .trial-params > .panel-title { justify-content:flex-start; margin-bottom:4px }
.builtin-page .trial-row { display:grid; gap:6px; padding:9px 0 }
.builtin-page .trial-row + .trial-row { border-top:1px solid var(--line) }
.builtin-page .trial-row:last-child { padding-bottom:0 }
.builtin-page .trial-label { display:flex; flex-wrap:wrap; align-items:baseline; gap:2px 6px; font-size:var(--fs-13) }
.builtin-page .trial-label :is(label,strong) { color:var(--t1); font-weight:550 }
.builtin-page .trial-label code { color:var(--t3); font:11px var(--mono) }
.builtin-page .sub-only-note { display:flex; flex-wrap:wrap; align-items:center; gap:6px 8px; margin:0 0 14px; padding:8px 10px; border-radius:var(--rc); background:var(--soft); border:1px solid var(--line); color:var(--t2); font-size:var(--fs-13) }
.builtin-page .component-chips { display:flex; flex-wrap:wrap; gap:6px }
.builtin-page .component-chips .tag { height:22px; gap:5px; text-decoration:none }
.builtin-page .component-chips a.tag:hover { background:var(--blue-w); color:var(--blue-a) }
.builtin-page .component-chips code { color:var(--t3); font:11px var(--mono) }
.builtin-page .component-chips a.tag:hover code { color:inherit }
.builtin-page :is(.component-overview,.composition-tab,.ai-usage-tab) .catalog-info { grid-template-columns:116px minmax(0,1fr) }
.builtin-page .overview-slots { margin-top:16px }
.builtin-page .overview-slots > .panel-title { margin-bottom:4px }
.builtin-page .overview-default { margin-top:14px }
.builtin-page .slot-table .t { table-layout:fixed; min-width:600px }
.builtin-page .slot-table .t :is(th, td) { padding-inline:8px; white-space:normal; overflow-wrap:anywhere; vertical-align:top }
.builtin-page .slot-table .t th { white-space:nowrap }
.builtin-page .slot-table .t td:nth-child(3),.builtin-page .slot-table .t td:nth-child(4) { white-space:nowrap }
.builtin-page .return-access { margin-top:14px }
.builtin-page .return-access > .panel-title { margin-bottom:8px; font-size:var(--fs-13) }
.builtin-page .ai-usage-tab .catalog-info .catalog-copy,.builtin-page .composition-tab .catalog-info .catalog-copy { margin:0 }
.builtin-page .ai-usage-tab .catalog-bullets,.builtin-page .composition-tab .catalog-bullets { margin:0 }
.builtin-page .contract-output .tw { margin-top:8px }
.builtin-page .contract-output .t :is(th, td) { white-space:normal; overflow-wrap:anywhere; vertical-align:top }
.builtin-page .contract-output .t td:first-child code { white-space:nowrap }
.builtin-page .contract-output .catalog-bullets { margin:0; padding-left:16px }
.builtin-page pre { margin:0; padding:12px; background:var(--sunken); border-radius:var(--rc); color:var(--t2); font-size:12px; line-height:1.65; white-space:pre-wrap; overflow-wrap:anywhere }
.builtin-page pre .key { color:var(--blue-a) }
.builtin-page .agent-prompt-card { min-width:0; border:1px solid var(--line); border-radius:var(--r-md); overflow:hidden }
.builtin-page .agent-prompt-card .agent-prompt-toolbar { padding:8px 12px; margin:0; border-bottom:1px solid var(--line) }
.builtin-page .agent-prompt-card pre { border-radius:0 }
.builtin-page .agent-prompt-card pre:focus-visible { outline-offset:-2px }
.builtin-page .agent-prompt-card pre code { font:inherit }
.builtin-page .component-overview .catalog-info .catalog-copy { margin:0 }
.builtin-page .component-overview .catalog-bullets { margin:0 }
.builtin-page .component-overview .catalog-bullets a { color:var(--blue-a); text-decoration:underline }
.builtin-page .stage { min-width:0; padding:14px; border:1px solid var(--line); border-radius:var(--r-md); background:var(--sunken); overflow-wrap:anywhere; overflow:auto }
.builtin-page .button-stage { min-height:160px; display:grid; place-items:center }
.builtin-page .button-canvas-toolbar,.builtin-page .button-canvas-tools {
  display:flex; align-items:center; flex-wrap:wrap; gap:10px
}
.builtin-page .button-canvas-toolbar { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-bottom:12px }
.builtin-page .button-canvas-toolbar .button-canvas-tools { display:contents }
.builtin-page .button-canvas-toolbar .seg { height:28px; padding:2px; border-radius:8px }
.builtin-page .button-canvas-toolbar .seg button { height:24px; padding:0 10px; font-size:var(--fs-12); border-radius:6px }
.builtin-page .button-canvas-toolbar .button-preview-states { margin:0 }
.builtin-page .button-canvas-surface {
  border:1px solid var(--line); border-radius:var(--r-md); padding:16px;
  color:var(--t1); background-color:var(--page-bg,var(--sunken));

}
.builtin-page .button-canvas-dark {
  --page-bg:#192131; --panel:#243147; --sunken:#1e293b; --t1:#f1f5ff; --t2:#becce0;
  --t3:#99abc4; --line:#43536c; --line2:#5a6d87; --blue:#6d8cff; --red:#ff858b
}
.builtin-page .button-matrix-scroll { overflow:auto }
.builtin-page .button-matrix { width:min(100%,680px); min-width:360px; margin-inline:0 auto; border-collapse:collapse }
.builtin-page .button-matrix :is(th,td) { padding:7px 6px; text-align:left }
.builtin-page .button-matrix th { font-weight:500; color:var(--t2) }
.builtin-page .button-matrix thead th:not(:first-child) { font:12px var(--mono) }
.builtin-page .button-matrix th:first-child { width:12% }
.builtin-page .button-matrix .button-demo { padding-inline:6px; white-space:nowrap }
.builtin-page .button-matrix .button-demo[data-size=large] { padding-inline:8px }
@container builtin-preview (max-width:399px) {
  .builtin-page .button-canvas-surface { padding:8px }
  .builtin-page .button-canvas-toolbar .seg { max-width:100%; height:auto; flex-wrap:wrap }
  .builtin-page .button-canvas-toolbar .seg button { padding-inline:5px; font-size:var(--fs-12) }
  .builtin-page .button-matrix,
  .builtin-page .button-matrix tbody { display:block; min-width:0 }
  .builtin-page .button-matrix :is(thead,td[aria-hidden=true]) { display:none }
  .builtin-page .button-matrix tbody tr {
    display:grid; grid-template-columns:repeat(auto-fit,minmax(min(65px,100%),1fr)); gap:4px; align-items:center
  }
  .builtin-page .button-matrix tbody tr + tr { margin-top:8px }
  .builtin-page .button-matrix tbody th:first-child { grid-column:1/-1; width:auto }
  .builtin-page .button-matrix :is(th,td) { min-width:0; padding:0 }
  .builtin-page .button-matrix .button-demo { padding-inline:3px; font-size:var(--fs-12) }
}
.builtin-page .button-canvas-context {
  max-width:420px; margin:12px 0; padding:14px; border:1px solid var(--line);
  border-radius:var(--r-md); background:var(--panel)
}
.builtin-page .button-canvas-context[data-mode=chat] { border-radius:var(--r-md) var(--r-md) var(--r-md) 3px }
.builtin-page .button-canvas-context .button-context-title { margin:0 0 10px }
.builtin-page .button-canvas-context .stage { min-height:0; padding:0; border:0; background:none; place-items:start }
.builtin-page .button-canvas-footer { margin-top:12px; color:var(--t2) }
.builtin-page .button-canvas-hint { display:flex; flex-wrap:wrap; gap:8px; margin:0; font-weight:600 }
.builtin-page .button-canvas-hint > span { font-weight:400 }
.builtin-page .button-canvas-footer:has(.button-canvas-events > section:not([hidden])) > .button-canvas-hint { display:none }
.builtin-page .style-canvas .stage {
  align-content:center; min-height:200px; padding:20px;
  background-color:var(--page-bg,var(--sunken)); color:var(--t1);

}
@container builtin-work (max-width:659px) {
  .builtin-page .style-canvas .stage { min-height:144px }
}
.builtin-page .sample { padding:13px; background:var(--panel); border:1px solid var(--line); border-radius:var(--r-md); box-shadow:var(--sh) }
.builtin-page .date-trigger { width:100%; justify-content:space-between; font-weight:400; font-variant-numeric:tabular-nums }
.builtin-page .date-trigger .i { color:var(--t3) }
.builtin-page .calendar { margin-top:7px; padding:9px; border:1px solid var(--line); border-radius:var(--rc); background:var(--panel) }
.builtin-page .dp-cd { height:25px; font-size:12px }
.builtin-page .dp-ch { margin-bottom:1px }
.builtin-page .dp-ch .i { width:13px }
.builtin-page .sample-title { display:block; margin-bottom:10px; font-weight:600 }
.builtin-page .form-field { display:grid; gap:4px; font-size:var(--fs-13); margin-bottom:11px }
.builtin-page .form-field .in { width:100% }
.builtin-page .form-field em { color:var(--red); font-style:normal }
.builtin-page .sample-footer { padding-top:11px; border-top:1px solid var(--line) }
.builtin-page .flow { display:flex; align-items:center; gap:9px; margin-bottom:12px; padding:0; list-style:none }
.builtin-page .flow li { flex:1; display:flex; align-items:center; gap:9px }
.builtin-page .flow li > span { flex:1; padding:7px 6px; border-radius:var(--rc); border:1px solid var(--line); text-align:center; font-size:var(--fs-13); background:var(--soft) }
.builtin-page .flow .i { color:var(--t3); flex:none; width:13px }
.builtin-page .flow li:last-child > span { background:var(--blue-w); border-color:var(--blue-b); color:var(--blue-a) }
.builtin-page .date-controls { display:flex; gap:6px }
.builtin-page .date-controls .date-trigger { flex:1; width:auto; min-width:0 }
.builtin-page .catalog-copy { margin:8px 0 0; color:var(--t2); overflow-wrap:anywhere }
.builtin-page .catalog-info { display:grid; grid-template-columns:minmax(80px,max-content) minmax(0,1fr); gap:10px 18px; margin:0 }
.builtin-page .catalog-info dt { color:var(--t3) }
.builtin-page .catalog-info dd { margin:0; overflow-wrap:anywhere }
.builtin-page .prop-permission { display:flex; flex-wrap:wrap; align-items:baseline; gap:6px }
.builtin-page .catalog-bullets { padding-left:20px; margin:6px 0 0 }
.builtin-page [hidden] { display:none !important }
@media (max-width:1220px) {
  .builtin-page .directory { width:232px }
  .builtin-page .directory-kind-filter button { padding-inline:3px }
}
@media (max-width:820px) {
  .shell:has(> .view > .builtin-page) { height:100dvh }
  .page.builtin-page { flex-direction:column; overflow-y:auto }
  .builtin-page .directory { width:auto; max-height:38dvh; border-right:0; border-bottom:1px solid var(--line) }
  .builtin-page .directory-head { padding-bottom:8px }
  .builtin-page .directory-title { margin-bottom:6px }
  .builtin-page #directory-toggle { display:inline-flex }
  .builtin-page .directory:not(.directory-open) #groups { display:none }
  .builtin-page .builtin-work-in { height:auto }
  .builtin-page .builtin-work { overflow:visible; padding:16px 16px 28px }
}
.builtin-page .settings > .section { margin-top:16px }
.builtin-page .settings > .section .panel-title { margin-bottom:4px }
.builtin-page .setting-row { display:grid; grid-template-columns:minmax(0,1fr) minmax(128px,45%); gap:8px 24px; align-items:center; padding:9px 0 }
.builtin-page .setting-row + .setting-row { border-top:1px solid var(--line) }
.builtin-page .setting-copy label,.builtin-page .setting-copy strong { display:block; color:var(--t1); font-size:var(--fs-13); font-weight:550 }
.builtin-page .setting-hint { margin:3px 0 0; color:var(--t3); font-size:var(--fs-12); line-height:1.5 }
.builtin-page .setting-value { min-width:0; color:var(--t2); font-size:var(--fs-13); overflow-wrap:anywhere }
.builtin-page .setting-value .in { width:100%; font-size:var(--fs-13) }
.builtin-page .setting-value .in[aria-invalid=true] { border-color:var(--red) }
.builtin-page .setting-inline { display:flex; min-width:0; align-items:center; gap:8px }
.builtin-page .setting-inline .in { width:min(76px,100%) }
.builtin-page .setting-swatch { display:inline-flex; border:1px solid var(--line2); border-radius:var(--rc); overflow:hidden }
.builtin-page .setting-swatch:focus-within { outline:2px solid var(--blue); outline-offset:2px }
.builtin-page .setting-swatch[data-inherited=true] { background:repeating-linear-gradient(135deg,var(--panel) 0 4px,var(--line) 4px 6px) }
.builtin-page .setting-swatch[data-inherited=true] input { opacity:0 }
.builtin-page .setting-color input { cursor:pointer; width:38px; height:30px; padding:3px; margin:0; border:0; background:transparent }
.builtin-page .setting-color code { white-space:nowrap }
.builtin-page .settings-banner { padding-bottom:4px }
.builtin-page .setting-title-line { display:flex; flex-wrap:wrap; align-items:center; gap:5px }
.builtin-page .setting-title-line label,.builtin-page .setting-title-line strong { display:inline }
.builtin-page .setting-prop-key { font-family:var(--mono); font-size:11px; padding:1px 5px; border-radius:4px; background:var(--sunken); color:var(--t2) }
.builtin-page .setting-tag { font-size:11px; line-height:1.4; height:auto; padding:1px 6px; border-radius:4px; font-weight:500 }
.builtin-page .tag-req { background:#FCECEE; color:#B4232E }
.builtin-page .tag-allow { background:#E7F6EF; color:#0E7A50 }
.builtin-page .tag-restricted { background:var(--blue-w); color:var(--blue-a) }
.builtin-page .tag-runtime { background:#FEF4E6; color:#A35C0A }
.builtin-page .tag-deny { background:var(--sunken); color:var(--t3) }
/* 2026-12-10 Tricky：参数表里的取值方式和组件库、新增组件同一配色 */
.builtin-page td .tag-allow { background:#EEF2FD; color:#2E4CB0 }
.builtin-page td .tag-restricted { background:#F3EFFD; color:#6A4BC4 }
.builtin-page .fold-count { margin-left:8px; color:var(--t3); font-size:var(--fs-12); font-weight:400 }
.builtin-page .button-appearance { margin-top:6px; border-top:1px solid var(--line) }
.builtin-page .button-appearance summary { display:inline-flex; align-items:center; width:fit-content; padding-block:9px; cursor:pointer; color:var(--blue-a); font-size:var(--fs-13); font-weight:500 }
.builtin-page .button-appearance .setting-color { flex-wrap:wrap }
.builtin-page .detail select.in { min-width:0 }
.builtin-page .button-action code { display:block; margin-top:4px }
.builtin-page .button-preview-states { margin-bottom:10px }
.builtin-page .button-panel-head { display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px }
.builtin-page .button-panel-head .panel-title { margin:0 }
.builtin-page .setting-check { display:flex; gap:7px; align-items:center }
.builtin-page .setting-choices { display:flex; flex-wrap:wrap; gap:5px; min-width:0 }
.builtin-page .setting-choice { position:relative; display:inline-flex; max-width:100%; cursor:pointer }
.builtin-page .setting-choice input { position:absolute; inset:0; width:100%; height:100%; margin:0; opacity:0; cursor:inherit }
.builtin-page .setting-choice > span {
  display:flex; align-items:center; min-width:0; min-height:28px; padding:3px 8px;
  border:1px solid var(--line2); border-radius:var(--rc); background:var(--panel); color:var(--t2);
  font-size:var(--fs-12); line-height:1.35; overflow-wrap:anywhere
}
.builtin-page .setting-choice:hover > span { border-color:var(--blue-b) }
.builtin-page .setting-choice input:checked + span { border-color:var(--blue); background:var(--blue-w); color:var(--blue-a); font-weight:550 }
.builtin-page .setting-choice input:focus-visible + span { outline:2px solid var(--blue); outline-offset:2px }
.builtin-page .setting-details { min-width:0 }
.builtin-page .setting-details summary { width:fit-content; cursor:pointer; color:var(--blue-a) }
.builtin-page .setting-nested { margin-top:6px; padding:4px 8px; border:1px solid var(--line); border-radius:var(--rc); background:var(--soft) }
.builtin-page .setting-row:has(> .setting-value > details[open]) .setting-value { grid-column:1 / -1 }
.builtin-page .setting-nested .setting-row { padding:6px 0; gap:6px 14px }
.builtin-page .setting-nested .setting-row:has(> .setting-value > details) .setting-value { grid-column:1 / -1 }
.builtin-page .setting-nested .setting-copy strong,.builtin-page .setting-nested .setting-copy label { overflow-wrap:anywhere }
.builtin-page .demo-row { display:flex; flex-wrap:wrap; align-items:center; gap:8px }
.builtin-page .demo-stack { display:grid; gap:8px; min-width:0 }
.builtin-page .demo-text { margin:0; overflow-wrap:anywhere }
.builtin-page .demo-caption { color:var(--t3); font-size:var(--fs-13); overflow-wrap:anywhere }
.builtin-page .demo-input { max-width:100% }
.builtin-page .demo-row .demo-input { flex:1; min-width:110px }
.builtin-page .demo-option { display:flex; align-items:center; gap:8px; padding:4px 0 }
.builtin-page .demo-image { display:block; max-width:90px; max-height:90px; object-fit:contain }
.builtin-page .demo-icon { display:inline-flex; color:var(--blue-a) }
.builtin-page .demo-icon .i { width:calc(var(--demo-height, 36px) * .67); height:calc(var(--demo-height, 36px) * .67); color:inherit }
.builtin-page .demo-divider { display:flex; align-items:center; gap:8px; font-size:var(--fs-13) }
.builtin-page .demo-divider::before,.builtin-page .demo-divider::after { content:""; flex:1; border-top:var(--demo-divider-thickness, 1px) solid var(--line3) }
.builtin-page .demo-divider.is-dashed::before,.builtin-page .demo-divider.is-dashed::after { border-top-style:dashed }
.builtin-page .demo-divider[data-direction=vertical] { justify-content:center }
.builtin-page .demo-divider[data-direction=vertical]::before { flex:none; height:24px; border:0; border-left:var(--demo-divider-thickness, 1px) solid var(--line3) }
.builtin-page .demo-divider[data-direction=vertical]::after { display:none }
.builtin-page .demo-divider.is-dashed[data-direction=vertical]::before { border-left-style:dashed }
.builtin-page .demo-item,.builtin-page .demo-alert,.builtin-page .demo-form-group { padding:9px; min-width:0; margin:0; border:1px solid var(--line); border-radius:var(--rc); background:var(--panel) }
.builtin-page .demo-item > strong,.builtin-page .demo-alert > strong { display:block; margin-bottom:3px }
.builtin-page .demo-highlight { box-shadow:0 0 0 2px var(--blue) }
.builtin-page .demo-tree { padding-inline-start:16px; margin-block:4px }
.builtin-page .demo-tree summary,.builtin-page .demo-pop summary { cursor:pointer }
.builtin-page .demo-pop > :not(summary) { margin-top:8px }
.builtin-page .demo-scroll { overflow:auto }
.builtin-page .demo-number { font-size:var(--fs-24); font-variant-numeric:tabular-nums }
.builtin-page .demo-loading { color:var(--blue-a) }
.builtin-page .demo-skeleton { display:grid; gap:6px }
.builtin-page .demo-skeleton span { display:block; height:10px; border-radius:4px; background:var(--line2) }
.builtin-page .demo-watermark { display:grid; gap:10px }
.builtin-page .demo-watermark .demo-caption { opacity:.65 }
.builtin-page [data-demo-size=small] { --demo-height:var(--h-sm); --demo-font:var(--fs-12); --demo-pad:5px }
.builtin-page [data-demo-size=medium] { --demo-height:var(--h-md); --demo-font:var(--fs-14); --demo-pad:9px }
.builtin-page [data-demo-size=large] { --demo-height:var(--h-lg); --demo-font:var(--fs-16); --demo-pad:14px }
.builtin-page [data-demo-size],.builtin-page [data-demo-size] :is(.btn,.in,.demo-caption,.tag,.t td,.form-field) { font-size:var(--demo-font) }
.builtin-page [data-demo-size] :is(.btn,.in,.tag,.demo-option) { min-height:var(--demo-height); height:auto }
.builtin-page [data-demo-size] :is(.demo-option,.t td),.builtin-page .sample[data-demo-size] { padding-block:var(--demo-pad) }
.builtin-page .demo-unbordered:is(.sample,.demo-alert),.builtin-page .demo-unbordered :is(.in,.demo-item,.date-trigger) { border-color:transparent }
.builtin-page .demo-unbordered .t :is(th,td) { border-color:transparent }
.builtin-page .demo-data-table.is-bordered .t { border-block-start:1px solid var(--line); border-inline-start:1px solid var(--line) }
.builtin-page .demo-data-table.is-bordered .t :is(th,td) { border-inline-end:1px solid var(--line); border-block-end:1px solid var(--line) }
.builtin-page .demo-data-table.is-striped tbody tr:nth-child(even) { background:var(--soft) }
.builtin-page .demo-data-table.has-sticky-header thead th {
  position:sticky; top:0; z-index:1; background:var(--panel)
}
.builtin-page [data-demo-size] .demo-data-table .t :is(th,td) { height:var(--demo-height); padding-block:var(--demo-pad) }
.builtin-page .demo-float { position:relative; min-width:44px; min-height:44px; padding:10px; box-shadow:var(--sh) }
.builtin-page .demo-float[data-shape=circle] { border-radius:50% }
.builtin-page .demo-float[data-variant=primary],.builtin-page .demo-dropdown[data-variant=primary] > summary { background:var(--blue); border-color:var(--blue); color:white }
.builtin-page .demo-float-count { position:absolute; top:0; right:0; padding:0 4px; color:white; background:var(--red); border-radius:999px; font-size:11px }
.builtin-page .demo-splitter > .demo-item { flex:1 }
.builtin-page .demo-splitter[data-direction=vertical] { flex-direction:column; align-items:stretch }
.builtin-page .demo-dropdown[data-variant=text] > summary { background:none; border-color:transparent }
.builtin-page .demo-menu { padding:8px; border-radius:var(--rc) }
.builtin-page .demo-menu[data-variant=dark] { background:var(--t1); color:var(--panel) }
.builtin-page .demo-menu[data-variant=subtle] { background:var(--blue-w); color:var(--blue-a) }
.builtin-page .demo-tabs[data-variant=line] .btn { border:0; border-radius:0; border-bottom:2px solid var(--line2) }
.builtin-page .demo-tabs[data-variant=pill] .btn { border-radius:999px; background:var(--blue-w); color:var(--blue-a) }
.builtin-page .demo-radio:is([data-variant=button],[data-variant=card]) .demo-option { padding-inline:8px; border:1px solid var(--line); border-radius:var(--rc) }
.builtin-page .demo-radio[data-variant=button] .demo-stack:has(> .demo-option) { display:flex; flex-wrap:wrap; gap:4px }
.builtin-page .demo-radio[data-variant=card] .demo-option { padding-block:10px }
.builtin-page .demo-radio .demo-option:has(input:checked) { border-color:var(--blue); color:var(--blue-a) }
.builtin-page .demo-rating-icon { color:var(--t3) }
.builtin-page .demo-rating-icon.is-filled { color:#b27313 }
.builtin-page .demo-avatar .demo-image { width:calc(var(--demo-height, 36px) * 1.2); aspect-ratio:1; padding:3px; background:var(--blue-w) }
.builtin-page .demo-avatar[data-shape=circle] .demo-image { border-radius:50% }
.builtin-page .demo-avatar[data-shape=square] .demo-image { border-radius:var(--rc) }
.builtin-page .demo-card[data-variant=outlined] { box-shadow:none }
.builtin-page .demo-card[data-variant=elevated] { box-shadow:0 4px 12px rgba(16,24,40,.14) }
.builtin-page .demo-card[data-variant=filled] { background:var(--blue-w); box-shadow:none; border-color:transparent }
.builtin-page .demo-card[data-variant=borderless] { background:transparent; box-shadow:none; border-color:transparent }
.builtin-page .demo-collapse[data-variant=outlined] details,.builtin-page .demo-collapse[data-variant=filled] details { border:1px solid var(--line); border-radius:var(--rc); padding:8px }
.builtin-page .demo-collapse[data-variant=filled] details { background:var(--blue-w) }
.builtin-page .demo-list[data-variant=plain] .demo-item { border-color:transparent; background:transparent }
.builtin-page .demo-list[data-variant=divided] .demo-item { border-width:0 0 1px; border-radius:0; background:transparent }
.builtin-page .demo-list[data-density=compact] .demo-item { padding:4px 8px }
.builtin-page .demo-list[data-density=comfortable] .demo-item { padding:14px 10px }
.builtin-page :is(.demo-alert,.demo-tag,.demo-badge,.demo-typography) { --demo-tone:var(--t2) }
.builtin-page [data-tone=secondary] { --demo-tone:var(--t3) }
.builtin-page [data-tone=info] { --demo-tone:var(--blue-a) }
.builtin-page [data-tone=success] { --demo-tone:#14734a }
.builtin-page [data-tone=warning] { --demo-tone:#8f570c }
.builtin-page [data-tone=danger] { --demo-tone:#b4232e }
.builtin-page [data-tone=brand] { --demo-tone:var(--violet-t) }
.builtin-page [data-tone=processing] { --demo-tone:var(--blue) }
.builtin-page .demo-alert[data-tone],.builtin-page .demo-badge .tag,.builtin-page .demo-tag {
  background:color-mix(in srgb,var(--demo-tone) 10%,var(--panel)); color:var(--demo-tone)
}
.builtin-page .demo-alert[data-variant=solid],.builtin-page .demo-tag[data-variant=solid] { background:var(--demo-tone); color:white }
.builtin-page .demo-alert[data-variant=outlined],.builtin-page .demo-tag[data-variant=outlined] { background:var(--panel); box-shadow:inset 0 0 0 1px var(--demo-tone) }
.builtin-page .demo-tag[data-round=true] { border-radius:999px }
.builtin-page .demo-status-dot { display:block; width:9px; height:9px; background:var(--demo-tone); border-radius:50% }
.builtin-page .demo-typography { color:var(--demo-tone) }
.builtin-page .demo-typography[data-variant=h1] .demo-text { font-size:24px; font-weight:700 }
.builtin-page .demo-typography[data-variant=h2] .demo-text { font-size:20px; font-weight:650 }
.builtin-page .demo-typography[data-variant=h3] .demo-text { font-size:18px; font-weight:600 }
.builtin-page .demo-typography[data-variant=h4] .demo-text { font-size:16px; font-weight:600 }
.builtin-page .demo-typography[data-variant=caption] .demo-text { font-size:var(--fs-12) }
.builtin-page .demo-typography[data-variant=code] .demo-text { font-family:var(--mono); background:var(--sunken); padding-inline:5px }
.builtin-page .demo-typography[data-variant=quote] .demo-text { border-inline-start:3px solid var(--line3); padding-inline-start:8px }
`}));

const catalogUrl = siteUrl('console/builtin-components/catalog.json?c=bc1c99ce');
let catalogCache = null;
let lastSelectedId = null;

// catalog.json 只读。旧叫法和已经合并的按钮名在载入后替换，只影响显示。
const catalogTextFixes = [
  ['内部原子组件', '内部基础组件'],
  [
    '点击右上角「派生预设」绑定业务接口（如只让 AI 传 orderId）或「复制调结构」增删插槽子组件',
    '点击右上角「基于当前组件新建组件」，再绑定业务接口（如只让 AI 传 orderId）或增删插槽子组件'
  ]
];
const fixCatalogText = text => typeof text === 'string'
  ? catalogTextFixes.reduce((value, [from, to]) => value.replaceAll(from, to), text) : text;

// 内置组件库不展示的组件（内置组合、布局、导航等）：被别的组件当替代项提到时，写中文名、不放链接
const HIDDEN_NAMES = new Map();
const compositeRenderers = new Map();
function applyThemeOwnership(catalog) {
  for (const [g, list] of Object.entries(catalog.groups)) if (['内置组合组件', '布局', '导航', '装饰与辅助', '复合业务组件'].includes(g)) for (const c of list) HIDDEN_NAMES.set(c.metadata.component_id, (c.metadata.kind === 'composite' ? '内置组合「' + c.metadata.display_name + '」' : c.metadata.display_name));
  // 2026-12-10 用户定：内置组件库只放基础组件，内置组合组件不在这里展示（组合卡片在组件库里）
  for (const c of catalog.groups['内置组合组件'] || []) {
    compositeRenderers.set(c.metadata.component_id, c);
  }
  delete catalog.groups['内置组合组件'];
  // 2026-12-10 用户定：布局、导航、装饰与辅助类先不放
  for (const g of ['布局', '导航', '装饰与辅助', '复合业务组件']) delete catalog.groups[g]; // 高级组件（复合业务组件）2026-12-10 也删掉
  for (const component of Object.values(catalog.groups).flat()) {
    for (const field of Object.values(componentProperties(component))) {
      if (field.tier === 'free_style' || field.name === 'customStyle') {
        field.managed_by = 'theme';
        field.ai_access = {access: 'Deny', constraints: '由主题统一管理'};
      }
    }
    const rules = component.runtime_schema.render_rules;
    rules.description = fixCatalogText(rules.description);
    component.composition_schema.usage = fixCatalogText(component.composition_schema.usage);
  }
  return catalog;
}

function loadCatalog() {
  if (!catalogCache) {
    // 和新增组件页共用一次下载；这里要删分组、改字段，先复制一份
    catalogCache = (window.__siaCatalog ? window.__siaCatalog() : fetch(catalogUrl).then(res => {
      if (!res.ok) throw new Error('组件目录加载失败（HTTP ' + res.status + ')');
      return res.json();
    })).then(c => applyThemeOwnership(structuredClone(c))).catch(err => {
      catalogCache = null;
      throw err;
    });
  }
  return catalogCache;
}

// 2026-12-10：不再在空闲时预先下载组件目录（近 2MB），用到内置组件时才加载

// 对话卡片、组件库预览用：按内置组件 ID 渲染。找不到这个组件时返回 null
export async function renderBuiltinCard(componentId, params, emit, {preview = false} = {}) {
  const catalog = await loadCatalog();
  const component = compositeRenderers.get(componentId) || catalog.legacy?.[componentId] || Object.values(catalog.groups).flat().find(item => item.metadata.component_id === componentId);
  return component ? renderCardSample(component, params, emit, preview) : null;
}

// 构建和浏览入口共用模板目录，不修改对话渲染使用的基础组件目录。
async function loadBuildCatalog(includeDrafts=false) {
  const catalog = await loadCatalog();
  const templates = [...compositeRenderers.values()].filter(c => c.metadata.tpl_key);
  const custom=customBasics(includeDrafts);
  return {...catalog, groups: {...(custom.length?{'自定义':custom}:{}), ...catalog.groups, '内置组合组件': templates}};
}

export async function builtin(container, params = []) {
  if (params[0] === 'code') return editBasic(container, params[1]);
  if (params[0] === 'pick') {
    const {pickComponent} = await import('./component-picker.js?v=mx8rdqrp-314-basic4');
    return pickComponent(container, loadBuildCatalog, aiSelection, (c, emit) =>
      c.files ? codePreview(c.files) : renderCardSample(c, demoConfiguration(c), emit, true), params[1] === 'new');
  }
  const browsing = params[0] === 'browse';
  if (browsing) {
    params = params.slice(1);
    if (!params.length) {
      const {browseComponents} = await import('./browse-components.js?v=mx8rdqrp-314-version3');
      return browseComponents(container, () => loadBuildCatalog(true), aiSelection, c => renderCardSample(c, demoConfiguration(c), undefined, true));
    }
  }
  if (!params[0]) return renderBuiltinList(container);
  if (params[0] === buttonId && params[1] === 'monitor') {
    document.title = '运行监测 · 按钮 · 配置端';
    container.append(el('div.page', {}, [
      head('运行监测', null, [
        el('a.btn', {href: hrefFor(buttonId) + '/overview'}, '返回组件详情')
      ]),
      el('section.card', {'aria-label': '组件运行指标'}, [
        el('p', {}, ['组件筛选：', el('code', {}, params[0])]),
        el('p.muted', {}, '暂无运行数据。'),
        table([{key: 'metric', label: '指标'}, {key: 'value', label: '数据'}],
          runtimeMetrics.map(metric => ({metric, value: '—'})), {dense: true, flush: true, caption: '运行指标'})
      ])
    ]));
    return;
  }

  const page = el('div.page.builtin-page');
  const count = el('small', {id: 'count'});
  const directoryToggle = el('button.btn.s', {
    id: 'directory-toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': 'groups'
  }, '展开目录');
  const input = el('input.in', {
    id: 'search', type: 'search', placeholder: '搜索名称或 ID', 'aria-label': '搜索组件'
  });
  let kindFilter = 'all';
  let aiFilter = 'all';
  const kindFilterBar = el('div.directory-kind-filter', {role: 'group', 'aria-label': '按形态筛选'});
  const aiFilterBar = el('div.directory-kind-filter', {role: 'group', 'aria-label': '按 AI 可选用筛选'});
  const groupList = el('div', {id: 'groups', 'aria-label': '组件分类'});
  const directory = el('aside.directory', {'aria-label': '组件目录'}, [
    el('div.directory-head', {}, [
      el('a.btn.s.directory-back', {href: '#/home'}, '返回配置端'),
      el('div.directory-title', {}, [
        el('strong', {}, '内置组件库'),
        count,
        directoryToggle
      ]),
      el('div.search', {}, [I('search'), input]),
      el('div.directory-filters', {}, [aiFilterBar])
    ]),
    groupList
  ]);

  const statusBox = el('div', {}, loading(4));
  const detailHeader = el('div', {id: 'detail-header'});
  const tabbar = el('div.component-tabs', {id: 'tabbar', 'aria-label': '组件定义'});
  const definitionPane = el('div', {id: 'definition', role: 'tabpanel', tabindex: '0'});
  const detailsCard = el('section.card.definition-card', {'aria-label': '组件定义'}, [tabbar, definitionPane]);
  const panels = el('div.panels', {}, detailsCard);
  const viewer = el('iframe.builtin-viewer', {title:'组件详情与预览'});
  const detailSection = el('section.detail', {'aria-label': '组件详情', hidden: true}, [
    detailHeader,
    viewer, panels
  ]);
  const workIn = el('div.builtin-work-in', {}, [statusBox, detailSection]);
  const workArea = el('div.builtin-work', {}, [workIn]);

  page.append(directory, workArea);
  container.append(page);

  async function mount() {
    clear(statusBox, loading(4));
    detailSection.hidden = true;
    try {
      const [{groups, legacy, types: catalogTypes}, themeList] = await Promise.all([
        browsing ? loadBuildCatalog() : loadCatalog(),
        api('/api/v2/themes').then(result => result.themes || []).catch(() => [])
      ]);
      const systemTheme = themeList.find(theme => theme.builtin);
      if (!page.isConnected) return;
      const canvasTabbar = el('div.component-tabs.canvas-tabs', {'aria-label': '组件预览及调用资料'});
      const canvasContent = el('div');
      const referenceContent = el('div.canvas-reference', {hidden: true});
      const previewActions = el('div.button-panel-head.preview-actions', {}, el('button.btn.s', {
        type: 'button', onclick: () => {
          canvasPane.scrollTop = 0;
          mountPreview();
          renderTabs();
        }
      }, '重置'));
      const canvasPane = el('div', {id: 'builtin-canvas-pane', role: 'tabpanel', tabindex: '0'}, [
        canvasContent,
        referenceContent
      ]);
      const styleCanvas = el('aside.card.style-canvas', {
        id: 'builtin-style-canvas', 'aria-label': '组件预览及调用资料'
      }, [
        canvasTabbar,
        canvasPane
      ]);
      panels.append(styleCanvas);
      const categories = Object.keys(groups);
      const entries = Object.values(groups).flat();
      if (legacy?.[params[0]]) entries.push(legacy[params[0]]);
      const byId = new Map(entries.flatMap(entry => [
        [entry.metadata.component_id, entry],
        [entry.metadata.name, entry]
      ]));
      const parentsOf = entry => entries.filter(candidate =>
        childComponents(candidate.composition_schema).includes(entry.metadata.name));
      let component = byId.get(params[0]) || byId.get(lastSelectedId) || byId.get('Button') || entries[0];
      lastSelectedId = component.metadata.component_id;
      let active = 'overview';
      let purpose, headerPromptBtn;
      let activeCanvasTab = 'preview';
      let preview = null;
      let selectionSections;
      let tool;
      const expanded = new Set(['内置组合组件', component.metadata.sub_category]);
      const searchCollapsed = new Set();

      const kindOf = entry => isComposite(entry) ? 'composite' : 'basic';
      const aiOf = entry => isSubOnly(entry) ? 'sub' : 'selectable';
      const matchesFilters = (entry, kind = kindFilter, ai = aiFilter) =>
        (kind === 'all' || kindOf(entry) === kind) && (ai === 'all' || aiOf(entry) === ai);

      // 每个筛选项后面的数字按另一组筛选的当前选择来算，点下去看到的就是这么多。
      function renderFilters() {
        // 2026-12-10 用户定：「组件」用分段按钮（全部 / 单组件 / 组合组件），「AI 可直接调用」是一个开关按钮
        const after = () => { searchCollapsed.clear(); groupList.scrollTop = 0; renderFilters(); renderDirectory(); };
        kindFilterBar.replaceChildren(...[['all', '全部'], ['basic', '单组件'], ['composite', '组合组件']].map(([key, label]) => {
          const size = entries.filter(entry => matchesFilters(entry, key, aiFilter)).length;
          return el('button', {
            type: 'button', class: kindFilter === key ? 'on' : '', 'aria-pressed': String(kindFilter === key),
            disabled: !size && kindFilter !== key,
            onclick: () => { if (kindFilter !== key) { kindFilter = key; after(); } }
          }, [label, el('span', {}, String(size))]);
        }));
        // 2026-12-10 用户定：一行分段按钮，全部 / 可直接调用 / 仅作子组件
        // 再改：去掉「全部」，两段各占一半、数字和文字同一行；点已选中的那段回到全部
        aiFilterBar.replaceChildren(...[['selectable', '可直接调用'], ['sub', '仅作子组件']].map(([key, label]) => {
          const on = aiFilter === key;
          return el('button' + (on ? '.on' : ''), {
            type: 'button', 'aria-pressed': String(on),
            title: key === 'selectable' ? 'AI 可以单独调用的组件' : key === 'sub' ? '只能放在其他组件里使用' : '',
            onclick: () => { aiFilter = on ? 'all' : key; after(); }
          }, [label, el('span', {}, String(entries.filter(entry => matchesFilters(entry, kindFilter, key)).length))]);
        }));
      }
      renderFilters();

      function setDirectoryOpen(open) {
        directory.classList.toggle('directory-open', open);
        directoryToggle.setAttribute('aria-expanded', String(open));
        directoryToggle.textContent = open ? '收起目录' : '展开目录';
      }

      function openComponent(entry) {
        if (entry === component) return;
        lastSelectedId = entry.metadata.component_id;
        replaceRoute((browsing ? 'builtin/browse/' : 'builtin/') + encodeURIComponent(entry.metadata.component_id));
        selectComponent(entry, true);
      }

      function renderDirectory() {
        const term = input.value.trim().toLowerCase();
        // 搜索或筛到少数组件时默认展开各分组，省得逐个点开。
        const filtering = Boolean(term) || aiFilter !== 'all' || kindFilter === 'composite';
        const matches = entries.filter(entry => {
          const {metadata} = entry;
          return matchesFilters(entry) &&
            [metadata.name, metadata.display_name, metadata.component_id].some(v => v.toLowerCase().includes(term));
        });
        const scrollTop = groupList.scrollTop;
        count.textContent = matches.length + ' 个组件';
        const children = categories.flatMap((group, index) => {
          const items = matches.filter(entry => entry.metadata.sub_category === group);
          if (!items.length) return [];
          const open = filtering ? !searchCollapsed.has(group) : expanded.has(group);
          const groupId = 'builtin-group-' + index;
          const heading = el('button.group-name', {
            type: 'button', 'aria-expanded': String(open), 'aria-controls': groupId,
            onclick: () => {
              const state = filtering ? searchCollapsed : expanded;
              if (state.has(group)) state.delete(group);
              else state.add(group);
              renderDirectory();
              groupList.querySelector('[aria-controls="' + groupId + '"]')?.focus({preventScroll: true});
            }
          }, [I(open ? 'down' : 'right'), groupLabel(group), el('small', {}, String(items.length))]);
          return [el('div', {}, [heading, el('div.items', {id: groupId, hidden: !open}, open ? items.map(entry => el('a.component-row', {
            href: hrefFor(entry.metadata.component_id),
            title: entry.metadata.display_name + ' ' + entry.metadata.name + (isSubOnly(entry) ? '（仅作子组件）' : ''),
            'aria-current': entry === component ? 'page' : null,
            onclick: event => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              openComponent(entry);
              setDirectoryOpen(false);
            }
          }, [
            el('span.component-name', {}, entry.metadata.display_name),
            isComposite(entry) ? el('em.comp-badge', {}, '组合') : null,
            isSubOnly(entry) ? el('em.comp-badge.sub-badge', {}, '仅作子组件') : null,
            el('code', {}, entry.metadata.name)
          ])) : [])])];
        });
        groupList.replaceChildren(...children);
        if (!matches.length) {
          groupList.append(el('div.directory-empty', {}, [
            el('span', {}, '没有匹配的组件'),
            el('button.btn.s', {
              type: 'button',
              onclick: () => {
                input.value = '';
                kindFilter = 'all';
                aiFilter = 'all';
                searchCollapsed.clear();
                renderFilters();
                renderDirectory();
                input.focus();
              }
            }, '清除筛选')
          ]));
        }
        groupList.scrollTop = scrollTop;
      }

      function renderCanvasTabs(focus = false) {
        renderComponentTabs(canvasTabbar, canvasPane, canvasTabs, activeCanvasTab, key => {
          if (activeCanvasTab === key) return;
          activeCanvasTab = key;
          renderCanvasTabs(true);
        }, focus);
        const showPreview = activeCanvasTab === 'preview';
        canvasTabbar.append(previewActions);
        previewActions.hidden = !showPreview;
        canvasContent.hidden = !showPreview;
        referenceContent.hidden = showPreview;
        if (showPreview) return;

        const selection = aiSelection(component);
        const codeBlock = (label, content, copyLabel, className) => el('section' + className, {}, [
          el('div.contract-heading', {}, [
            el('h2.panel-title', {}, label),
            el('button.btn.s', {type: 'button', onclick: () => copyText(content)}, copyLabel)
          ]),
          el('pre', {tabindex: 0, 'aria-label': label}, content)
        ]);
        referenceContent.replaceChildren(...[
          selection.selectable ? null : el('p.sub-only-note', {}, [
            el('span.tag.setting-tag.tag-deny', {}, '仅作子组件'),
            '不进入 AI 候选，以下定义只在它作为子组件出现时使用。'
          ]),
          codeBlock('Tool Schema', JSON.stringify(tool, null, 2), '复制工具 Schema', ''),
          codeBlock('调用示例', JSON.stringify(modelToolCallExample(component, tool), null, 2), '复制调用示例', '.section')
        ].filter(Boolean));
      }

      function renderTabs(focus = false) {
        renderComponentTabs(tabbar, definitionPane, modulesFor(component), active, key => {
          if (active === key) return;
          active = key;
          renderTabs(true);
        }, focus);
        tabbar.append(headerPromptBtn);
        definitionPane.scrollTop = 0;
        definitionPane.replaceChildren(renderDefinition(component, active, {
          preview, catalogTypes, selectionSections, tool, byId, purpose, parents: parentsOf(component)
        }));
      }

      function mountPreview() {
        const call = previewCallPanel(component);
        preview = createPreview(component, call.update);
        if (component.metadata.component_id === buttonId) {
          const buttonDisplay = createButtonStyleCanvas(preview, systemTheme);
          const trial = renderTrialParams(component, preview, () => buttonDisplay.showContext());
          canvasContent.replaceChildren(...[buttonDisplay.element, trial, call.element].filter(Boolean));
          preview.mount(buttonDisplay.hosts);
        } else {
          applyStyle(preview.element.querySelector('.stage'), systemTheme?.tokens);
          const trial = renderTrialParams(component, preview);
          canvasContent.replaceChildren(...[preview.element, trial, call.element].filter(Boolean));
        }
      }

      function renderHeader() {
        const {metadata} = component;
        const composite = isComposite(component);
        const selection = aiSelection(component);
        const identity = [metadata.component_id, metadata.version, groupLabel(metadata.sub_category || metadata.category)]
          .filter(Boolean).join(' · ');
        const toggle = el('button.btn', {type:'button'}, '控件说明与试用');
        function showReference(show) {
          panels.hidden = !show;
          viewer.hidden = show;
          toggle.textContent = show ? '返回组件详情' : '控件说明与试用';
        }
        toggle.onclick = () => showReference(panels.hidden);
        showReference(active !== 'overview');
        viewer.src = (composite
          ? './composite-component-create-design/?tpl=' + encodeURIComponent(metadata.tpl_key || 'entity_detail_card')
          : './single-component-create-design/?builtin=' + encodeURIComponent(metadata.component_id)) + '&view=detail' + (metadata.component_id === 'basic.chart' ? '&preview=chart2' : '');
        const createHref = composite
          ? `./composite-component-create-design/?tpl=${encodeURIComponent(metadata.tpl_key || 'entity_detail_card')}`
          : selection.selectable ? `./single-component-create-design/?builtin=${encodeURIComponent(metadata.component_id)}` : null;
        // 进入候选时交给模型的就是「AI 使用说明」里的模型 Prompt，按它估算。
        const tokens = selection.selectable
          ? Math.max(10, Math.round(estimateTokens(buildGeneratedPrompt(component, selectionSections, tool)) / 10) * 10)
          : null;
        headerPromptBtn = el('button.btn.s', {type: 'button', onclick: () => {
                // 组件 Prompts = 组件描述 + 参数字段，拼成交给模型的完整说明
                const text = buildGeneratedPrompt(component, selectionSections, tool);
                dialog({
                  title: '组件 Prompts · ' + metadata.display_name, wide: true, okText: '关闭', cancelText: '',
                  body: el('div', {}, [
                    el('div', {style: 'display:flex;align-items:center;gap:8px;margin-bottom:8px'}, [
                      el('span', {style: 'font-size:12px;color:var(--t3)'}, '组件描述和参数字段拼在一起，进入候选时交给模型'),
                      el('button.btn.s', {type: 'button', style: 'margin-left:auto', onclick: () => copyText(text)}, '复制')
                    ]),
                    el('pre.agent-prompt', {tabindex: 0, style: 'max-height:60vh;overflow:auto;white-space:pre-wrap;word-break:break-word'}, el('code', {style: 'white-space:inherit'}, text))
                  ])
                });
              }}, '查看完整组件 Prompts');
        purpose = el('p.detail-description.detail-purpose', {}, [
            metadata.description,
            el('span.detail-meta', {}, [el('code', {}, metadata.component_id), tokens ? ' · 进入候选约 ' + tokens + ' tokens' : null, metadata.layout_width ? ` · 组合卡片里占 电脑 ${({12: '1/1', 8: '2/3', 6: '1/2', 4: '1/3'})[metadata.layout_width.pc] || metadata.layout_width.pc + '/12'} · 手机 ${({12: '1/1', 8: '2/3', 6: '1/2', 4: '1/3'})[metadata.layout_width.mobile] || metadata.layout_width.mobile + '/12'}` : null])
          ]);
        detailHeader.replaceChildren(el('div.detail-header', {}, [
          el('a.detail-back', {href: browsing ? '#/builtin/browse' : '#/builtin'}, [I('left'), browsing ? '基础组件' : '内置组件库']),
          el('div.detail-head-top', {}, [
            el('h1.detail-title', {tabindex: -1}, [
              metadata.display_name,
              el('span.tag', {}, metadata.name),
              el('span.tag', {}, metadata.version),
              el('span.tag.' + (selection.selectable ? 'setting-tag.tag-allow' : 'setting-tag.tag-deny'), {
                title: selection.selectable ? 'AI 可单独选用，也可与其他单组件组合' : selection.reason
              }, selection.selectable ? '可直接调用' : subOnlyComponents[metadata.component_id] === 'context' ? '对话里不适用' : '仅作子组件')
            ]),
            el('div.detail-actions', {}, [toggle, createHref ? el('a.btn.p', {href: createHref}, '基于当前组件新建组件') : null])
          ])
        ]));
      }

      function selectComponent(entry, focus = false, tab = active) {
        component = entry;
        selectionSections = componentSelectionSections(component, byId);
        tool = componentToolSchema(component, catalogTypes, selectionSections);
        active = modulesFor(component).some(([key]) => key === tab) ? tab : 'overview';
        expanded.add(component.metadata.sub_category);
        document.title = component.metadata.display_name + ' · 内置组件库 · 配置端';
        renderHeader();
        canvasPane.scrollTop = 0;
        mountPreview();
        renderDirectory();
        renderCanvasTabs();
        renderTabs();
        if (focus) {
          detailHeader.querySelector('h1')?.focus({preventScroll: true});
          workArea.scrollTop = 0;
        }
      }

      input.oninput = () => {
        searchCollapsed.clear();
        groupList.scrollTop = 0;
        renderDirectory();
        setDirectoryOpen(true);
      };
      directoryToggle.onclick = () => {
        setDirectoryOpen(!directory.classList.contains('directory-open'));
      };
      // 页签里指向其他内置组件的链接在当前页切换，不重新加载目录。
      definitionPane.onclick = event => {
        const link = event.target.closest('a[href^="#/builtin/"]');
        if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const entry = byId.get(decodeURIComponent(link.getAttribute('href').slice('#/builtin/'.length)));
        if (!entry) return;
        event.preventDefault();
        openComponent(entry);
        groupList.querySelector('[aria-current="page"]')?.scrollIntoView({block: 'nearest'});
      };

      statusBox.hidden = true;
      detailSection.hidden = false;
      selectComponent(component, false, params[1] === 'metadata' ? 'overview' : params[1] || 'overview');
      requestAnimationFrame(() => {
        groupList.querySelector('[aria-current="page"]')?.scrollIntoView({block: 'nearest'});
      });
    } catch (err) {
      statusBox.hidden = false;
      detailSection.hidden = true;
      clear(statusBox, failed(err, mount));
    }
  }

  await mount();
}

// 2026-12-10 交互稿 K7：内置组件库列表页（#/builtin）。分组卡片 + 行，点行进详情
const blOpen = new Map();
const BL_W = {12: '1/1', 8: '2/3', 6: '1/2', 4: '1/3'};
async function renderBuiltinList(container) {
  document.title = '内置组件库 · 配置端';
  const box = el('div', {}, loading(4));
  const page = el('div.page.bl-page', {}, [
    head('内置组件库', '新增组件时选用的基础组件。可直接调用的能单独出卡，仅作子组件的只能放进组合组件。', [], [el('a', {href: '#/library'}, '组件库')]),
    box
  ]);
  container.append(page);
  let catalog;
  try { catalog = await loadCatalog(); } catch (err) { box.replaceChildren(failed(err.message, () => { page.remove(); renderBuiltinList(container); })); return; }
  if (!page.isConnected) return;
  const groups = Object.entries(catalog.groups);
  const all = groups.flatMap(([, l]) => l);
  let ai = 'all';
  const input = el('input.in', {type: 'search', placeholder: '搜索中文名或英文名', 'aria-label': '搜索内置组件'});
  const seg = el('div.bl-seg', {role: 'group', 'aria-label': '按能否直接调用筛选'});
  const list = el('div.bl-groups');
  const okOf = c => !isSubOnly(c) && !isComposite(c);
  const match = c => {
    const t = input.value.trim().toLowerCase();
    const m = c.metadata;
    return (ai === 'all' || (ai === 'ok') === okOf(c)) && (!t || [m.name, m.display_name, m.component_id].some(v => String(v || '').toLowerCase().includes(t)));
  };
  const wbar = n => el('span.bl-w', {'aria-hidden': 'true'}, Array.from({length: 6}, (_, i) => el('i', {class: i < Math.round((n || 12) / 2) ? 'on' : ''})));
  const row = c => {
    const m = c.metadata, lw = m.layout_width || {};
    const href = hrefFor(m.component_id);
    const create = okOf(c) ? el('a.btn.s', {href: './single-component-create-design/?builtin=' + encodeURIComponent(m.component_id), onclick: e => e.stopPropagation()}, '基于此新建') : null;
    return el('a.bl-row', {href}, [
      el('span.bl-ic', {'aria-hidden': 'true'}, String(m.name || '').slice(0, 2)),
      el('div.bl-main', {}, [
        el('div.bl-t', {}, [el('b', {}, m.display_name), el('span.bl-idc', {}, m.name), el('span.tag' + (okOf(c) ? '.bl-tag-ok' : '.bl-tag-sub'), {title: okOf(c) ? 'AI 可单独选用，也可与其他单组件组合' : (subOnlyReasons[subOnlyComponents[m.component_id]] || '只能放在其他组件里')}, okOf(c) ? '可直接调用' : subOnlyComponents[m.component_id] === 'context' ? '对话里不适用' : '仅作子组件')]),
        el('div.bl-s', {title: m.description || ''}, [String(m.description || '').replace(/[。.]$/, ''), lw.pc ? ` · 组合卡片里占：电脑 ${BL_W[lw.pc] || lw.pc + '/12'}、手机 ${BL_W[lw.mobile] || lw.mobile + '/12'}` : ''].join(''))
      ]),
      el('span.bl-act', {}, create)
    ]);
  };
  function draw() {
    // 2026-12-11 Tricky：分段上的数字跟着搜索词变（之前搜出 6 个还显示全部 52）
    const t = input.value.trim().toLowerCase();
    const hit = all.filter(c => { const m = c.metadata; return !t || [m.name, m.display_name, m.component_id].some(v => String(v || '').toLowerCase().includes(t)); });
    const okN = hit.filter(okOf).length;
    seg.replaceChildren(...[['all', '全部', hit.length], ['ok', '可直接调用', okN], ['sub', '不能直接调用', hit.length - okN]].map(([k, t, n]) =>
      el('button', {type: 'button', class: ai === k ? 'on' : '', 'aria-pressed': String(ai === k), onclick: () => { ai = k; draw(); }}, [t, el('span', {}, String(n))])));
    const filtering = Boolean(input.value.trim()) || ai !== 'all';
    const cards = groups.map(([g, l]) => {
      const items = l.filter(match);
      if (!items.length) return null;
      const open = filtering || blOpen.get(g) !== false;
      const rows = el('div.bl-rows', {hidden: !open}, items.map(row));
      const hd = el('div.bl-gh' + (open ? '' : '.closed'), {role: 'button', tabindex: '0', 'aria-expanded': String(open), onkeydown: e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hd.click(); } }, onclick: () => { const o = rows.hidden; rows.hidden = !o; blOpen.set(g, o); hd.classList.toggle('closed', !o); hd.setAttribute('aria-expanded', String(o)); }}, [
        el('span.ib.s', {}, I('down')),
        el('div.grow', {}, [el('b', {}, g), el('span.n', {}, `${items.length} 个组件 · ${items.filter(okOf).length} 个可直接调用`)])
      ]);
      return el('section.card.flush.bl-grp', {}, [hd, rows]);
    }).filter(Boolean);
    list.replaceChildren(...(cards.length ? cards : [el('div.card', {style: 'padding:32px;text-align:center;color:var(--t3)'}, '没有符合条件的组件')]));
  }
  input.oninput = draw;
  box.replaceChildren(el('div.bl-tools', {}, [seg, el('span', {style: 'flex:1'}), el('div.search', {}, [I('search'), input])]), list);
  draw();
}
