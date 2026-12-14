// Run with node tools/update-builtins.mjs. Preserve unrelated component definitions.
import {readFileSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const path = new URL('../console/builtin-components/catalog.json', import.meta.url);
const catalog = JSON.parse(readFileSync(path));
const groups = catalog.groups;
const show = '数据展示', input = '数据录入', media = '多媒体与文件', composite = '内置组合组件';
const title = value => ['标题', value];
const options = labels => ['选项', labels.map((label,i)=>({key:String(i+1),label})), '每项包含 key、label，可设置 disabled、description。'];
const points = [['周一',32],['周二',58],['周三',43],['周四',76],['周五',68]].map(([label,value])=>({label,value}));
const chart = {title:title('本周咨询量'), type:['图表类型','column','选择数据的展示方式',['column','bar','line','area','pie','donut','sparkline']], data:['图表数据',points,'每项包含 label 和数值 value。'],unit:['单位','次']};
const file = {name:['文件名','咨询周报.txt'],src:['文件地址','./weekly.txt','填入 HTTPS 或站内文件地址。']};
const preview = {...file,format:['预览格式','text','选择与文件匹配的类型',['text','image','pdf']]};
const source = {title:title('服务中心 · 预约说明'), text:['引用原文','预约完成后可在服务开始前调整时段。'],href:['来源链接','','选填可信来源地址。']};
const diff = {before:['修改前','周五下午三点召开项目例会。'],after:['修改后','周五下午四点召开项目例会。']};
const time = {options:options(['09:00','10:30','14:00','15:30']),value:['已选标识','']};
const select = {onChange:'key'}, play = {onPlay:'src',onPause:'src'}, download = {onDownload:'name src'};
const charts = [
 ['ColumnChart','柱状图','对比不同类别的数值，适合短标签。','各渠道咨询量','官网 小程序 电话 邮件',[86,62,45,28],'次'],
 ['BarChart','条形图','按数值排序展示排名，适合较长的类别名称。','常见咨询问题排名','订单配送 售后退款 账号登录 套餐升级',[92,73,56,35],'次'],
 ['LineChart','折线图','按时间顺序展示连续指标的变化趋势。','本周咨询量','周一 周二 周三 周四 周五',[32,58,43,76,68],'次'],
 ['AreaChart','面积图','按时间顺序展示业务量的变化，突出规模与波动。','每日订单量','周一 周二 周三 周四 周五',[125,208,174,260,315],'单'],
 ['PieChart','饼图','比较同一整体中各类别的占比。','咨询渠道占比','官网 小程序 电话 邮件',[45,30,15,10],'%'],
 ['DonutChart','环形图','同时展示各部分占比和总量。','工单处理情况','已解决 处理中 待分配',[136,40,24],'单'],
 ['Sparkline','迷你趋势图','在紧凑空间内展示单个指标的短期走势。','近七天响应时长','周一 周二 周三 周四 周五 周六 周日',[42,35,38,30,34,25,21],'秒']
];
const chartNames = new Set(charts.map(([name])=>name));
// 旧图表只供已有配置和链接使用，不加入新建目录。
groups['数据可视化'] = (groups['数据可视化'] || []).filter(c=>c.metadata.component_id !== 'basic.chart');
import {extra} from './extra-builtins.mjs';
const defs = [
 ...extra,
 ...charts.map(([name,label,description,heading,labels,values,unit])=>{
   const data=labels.split(' ').map((label,i)=>({label,value:values[i]}));
   const rule=['PieChart','DonutChart'].includes(name)?'数值非负，合计大于零。':
     name==='BarChart'?'按数值降序排列。':name==='ColumnChart'?'每个类别对应一列。':'按时间先后排列。';
   return [name,label,'数据可视化',description,{title:title(heading),
     data:['图表数据',data,'每项包含 label 和数值 value。'+rule],unit:['单位',unit]}, {onSelect:'label value'}];
 }),
 ['Chart','图表','数据可视化','展示分类对比、趋势和占比，选择数据点查看数值。',chart,{onSelect:'label value'}],
 ['File','文件',media,'展示文件名并提供下载入口。',file,download],
 ['FilePreview','文件预览',media,'直接查看文本、图片或 PDF 文件。',preview],
 ['Audio','音频',media,'播放音频并支持暂停和拖动定位。',{title:title('提示音试听'),src:['音频地址','./sample.mp3']},play],
 ['Video','视频',media,'播放视频并支持全屏查看。',{title:title('视频测试片段'),src:['视频地址','./sample.mp4']},play],
 ['ImageGallery','图片组',media,'逐张浏览带说明的图片。',{images:['图片列表',[{src:'../../app/img/logo.svg',alt:'应用标志'},{src:'../../app/img/favicon.svg',alt:'应用图标'}],'每项包含 src 和 alt。']},{onChange:'index'}],
 ['CheckCard','卡片选择器',input,'从带说明的卡片中选择一项。',{options:options(['标准服务','加急服务']),value:['已选标识','']},select],
 ['TimeSlotPicker','时段选择器',input,'选择可用时段，禁用不可预约选项。',time,select],
 ['Citation','引用',show,'展开出处、原文和来源链接。',source,{onToggle:'open'}],
 ['Highlight','文本高亮',show,'高亮正文中所有匹配的关键词。',{text:['正文','本周咨询量较上周增长 12%。'],keyword:['关键词','增长 12%']}],
 ['Diff','差异对比',show,'对照修改前后的文字，标注变动范围。',diff],
 ['Suggestion','建议选项',input,'点击建议继续对话。',{options:options(['查看明细','对比上周','导出周报'])},{onSelect:'key label'}],
 ['ChartCard','数据分析卡',composite,'切换图形并查看合计和明细。',chart,{onSelect:'label value',onChange:'type'},'Statistic Select Chart Table'],
 ['FileDeliveryCard','文件交付卡',composite,'查看文件内容并下载。',preview,download,'File FilePreview'],
 ['SourceCard','来源引用卡',composite,'汇总回答所引用的材料。',{sources:['引用列表',[Object.fromEntries(Object.entries(source).map(([k,v])=>[k,v[1]]))],'每项包含 title、text 和可选 href。']},{onToggle:'index open'},'Typography Citation'],
 ['TaskListCard','任务清单卡',composite,'勾选任务并更新整体完成进度。',{tasks:['任务列表',[{key:'a',label:'收集需求',done:true},{key:'b',label:'确认方案'},{key:'c',label:'安排交付'}],'每项包含 key、label、done。']},{onChange:'completed'},'Checkbox Progress'],
 ['ComparisonCard','内容对比卡',composite,'比较两版内容并选择采用的版本。',diff,{onSelect:'version text'},'Diff CheckCard'],
 ['FilterCard','动态筛选卡',composite,'按类别和价格上限筛选并提交条件。',{options:options(['全部','标准','加急']),max:['价格上限',500]},{onSubmit:'key max'},'Select Slider Button'],
 ['ScheduleCard','日程安排卡',composite,'选择日期与时段并确认日程。',{date:['预约日期',''],...time},{onSubmit:'date key'},'DatePicker TimeSlotPicker Button'],
 ['EditableContentCard','可编辑内容卡',composite,'编辑文本并提交修改结果。',{text:['正文','请于周五下午四点参加项目例会。']},{onSubmit:'text'},'Input Button']
];
for (const [name,label,group,description,fields,events={},parts] of defs) {
 const tpl = name.replace(/([a-z])([A-Z])/g,'$1_$2').toLowerCase();
 const id = parts ? 'composite.'+tpl : 'basic.'+(chartNames.has(name)?tpl:name.toLowerCase());
 const atoms = parts?.split(' ') || [];
 const metadata = {component_id:id,name,display_name:label,category:parts?'内置组合':'基础 UI',sub_category:group,description,version:'v1.0.0',schema_version:'1.0',source:'内置',status:'已发布',tags:[],icon:null,creator:null,created_at:null,updated_at:null,official:{package:'platform'},ai_selectable:true,component_type:['EditableText','TagInput','VoiceInput'].includes(name)?'填写':group===input||name==='VoteFeedback'?'选择':'展示',layout_width:{pc:12,mobile:12,grid:12}};
 if(parts) Object.assign(metadata,{kind:'composite',tpl_key:tpl,atomic_components:atoms.map(a=>'basic.'+a.toLowerCase())});
 const props_schema = {basic:{},appearance:{},layout:{},interaction:{},data:{},advanced:{}};
 const inputs=[],ai_permissions={};
 for(const [key,[caption,value,desc=caption,choices=null]] of Object.entries(fields)){
  const array=Array.isArray(value), type=array?'object[]':typeof value, prop_id=id+'.'+key;
  const section=array?'data':'basic', required=!['unit','href','date','value'].includes(key);
  const access=['src','href','images','sources'].includes(key)?'Runtime Only':choices?'Restricted':'Allow';
  const ai_access={access,constraints:access==='Runtime Only'?'由宿主提供可信资源':choices?'限于列出的选项':'按上下文填写'+caption};
  props_schema[section][key]={prop_id,name:key,label:caption,description:desc,group:section,type,required,enum:choices,constraints:null,unit:null,validation:null,control:array?'结构化配置':choices?'下拉选择':type==='number'?'数字输入框':'输入框',tier:'core',editable:true,bindable:true,ai_access,visible_when:null,examples:null,origin:'platform',default:value};
  inputs.push({input_id:prop_id,name:key,description:desc,schema:type,required,constraints:null,sample:value,default:value});
  ai_permissions[key]={prop_ref:prop_id,...ai_access};
 }
 const ai_metadata={semantic_description:{purpose:description},capabilities:[],use_cases:[description],not_use_cases:[],selection_rules:{description},ai_permissions,presentation_guidance:{},examples:[],similar_components:[]};
 const event_schema={events:Object.entries(events).map(([event,keys])=>{
  const list=keys.split(' ');
  return {event_id:id+'.'+event,name:event,trigger:({onCopy:'复制代码',onChange:'更新选择',onSelect:'选择内容',onToggle:'展开或收起',onPlay:'播放',onPause:'暂停',onDownload:'点击下载',onSubmit:'确认提交'})[event],origin:'platform',payload_schema:{keys:list,required:list,properties:Object.fromEntries(list.map(k=>[k,({answers:'object[]',tags:'string[]',duration:'number',index:'number',value:'number',max:'number',completed:'string[]',open:'boolean'})[k]||'string']))}};
 }),description:Object.keys(events).join('、')||'无业务事件。',action_bindings:[],permissions:{},execution_feedback:{}};
 const runtime_schema={inputs,data_bindings:[],states:[],render_rules:{description},lifecycle:{}};
 const composition_schema={mode:parts?'slots':'none',children:{},slots:parts?[{slot_id:'body',name:'内容',description,required:true,cardinality:'multiple',allowed_components:atoms}]:[],constraints:{allow_nested_containers:false},default_composition:{},usage:description};
 const entry={metadata,props_schema,ai_metadata,event_schema,runtime_schema,composition_schema,assessment:{decision:'可独立内置',scenario:description,existing:''},definable_fields:Object.keys(fields)};
 if(name==='Chart'){ (catalog.legacy??={})[id]=entry; continue; }
 const list=groups[group]??=[];
 const index=list.findIndex(c=>c.metadata.component_id===id);
 list[index<0?list.length:index]=entry;
}
const listy=groups[show].find(c=>c.metadata.component_id==='basic.listy');
const id='basic.listy.sortable', description='允许拖动或使用上下按钮调整条目顺序，回传排序后的标识。';
const ai_access={access:'Allow',constraints:'需要用户排序时开启'};
const {maps_to,...base}=listy.props_schema.interaction.selectable;
listy.props_schema.interaction.sortable={...base,prop_id:id,name:'sortable',label:'允许拖拽排序',description,ai_access};
listy.ai_metadata.ai_permissions.sortable={prop_ref:id,...ai_access};
if(!listy.definable_fields.includes('sortable'))listy.definable_fields.push('sortable');
const inputs=listy.runtime_schema.inputs;
if(!inputs.some(x=>x.input_id===id))inputs.push({input_id:id,name:'sortable',schema:'boolean',description,required:false,default:false,sample:true});
const events=listy.event_schema.events;
if(!events.some(x=>x.name==='onReorder'))events.push({event_id:'basic.listy.onReorder',name:'onReorder',trigger:'调整顺序',origin:'platform',payload_schema:{keys:['order'],properties:{order:'string[]'},required:['order']}});
const json=JSON.stringify(catalog);
writeFileSync(path,json);
const hash=createHash('sha256').update(json).digest('hex').slice(0,8);
for(const file of ['app/js/pages/builtin.js','console/shared/component-edit.js']){
 const url=new URL('../'+file,import.meta.url);
 writeFileSync(url,readFileSync(url,'utf8').replace(/catalog.json\?c=\w+/, 'catalog.json?c='+hash));
}
