import {visuals} from './visuals.mjs';
import {interactive} from './interactive.mjs';
export {sortableList} from './reorder.mjs';
const css = document.createElement('link');
css.rel = 'stylesheet';
css.href = new URL('./additions.css?v=extra1',import.meta.url);
document.head.append(css);

function element(tag,attrs={},...children) {
  const node=document.createElement(tag);
  for(const [key,value] of Object.entries(attrs)) {
    if(key.startsWith('on')) node.addEventListener(key.slice(2),value);
    else if(value!==false && value!=null) node.setAttribute(key,value);
  }
  node.append(...children.filter(c=>c!=null));
  return node;
}
const stack=(...nodes)=>element('div',{class:'sia-extra'},...nodes);
const row=(...nodes)=>element('div',{class:'sx-row'},...nodes);
const button=(label,onclick)=>element('button',{type:'button',onclick},label);
const text=value=>String(value??'');
const list=value=>Array.isArray(value)?value.filter(x=>x&&typeof x==='object'):[];
const empty=()=>stack('暂无数据');
function resource(src) {
  if(!text(src).trim()) return null;
  try {
    const url=new URL(src,import.meta.url);
    if(url.protocol==='https:' || (url.origin===location.origin && url.protocol==='http:')) return url.href;
  } catch {}
  return null;
}
const types={column:'柱状图',bar:'条形图',line:'折线图',area:'面积图',pie:'饼图',donut:'环形图',sparkline:'迷你趋势图'};
const colors=['#3969dc','#16a394','#ed9944','#8961d5','#d85985','#528aaf'];
function chart(p,emit,{card=false,preview=false}={}) {
  const data=list(p.data).filter(d=>d.value!=null && Number.isFinite(Number(d.value))).map(d=>({label:text(d.label),value:Number(d.value)}));
  if(!data.length) return empty();
  const total=data.reduce((sum,d)=>sum+d.value,0), unit=text(p.unit);
  const plot=stack(), selection=element('output',{'aria-live':'polite'});
  const header=row(element('strong',{},text(p.title)));
  const root=stack(header,plot,selection);
  if(card) header.append(element('b',{},'合计 '+total.toLocaleString()+unit));
  if(card || preview) {
    const picker=element('select',{'data-native':'','aria-label':'图表类型',onchange:e=>{
      draw(e.target.value);
      if(card) emit('onChange',{type:e.target.value});
    }},...Object.entries(types).map(([k,v])=>element('option',{value:k,selected:k===p.type},v)));
    header.append(card ? picker : element('label',{class:'sx-chart-picker'},'图表类型',picker));
  }
  if(card) {
    root.append(element('details',{},element('summary',{},'查看明细'),element('table',{},element('tbody',{},
      ...data.map(d=>element('tr',{},element('td',{},d.label),element('td',{},d.value+unit)))))));
  }
  function draw(type) {
    const pie=['pie','donut'].includes(type), horizontal=type==='bar', mini=type==='sparkline';
    plot.replaceChildren();selection.textContent='';
    if(pie && (total<=0||data.some(d=>d.value<0))) {plot.append('占比图需要非负数据且合计大于零');return;}
    const width=360,height=horizontal?Math.max(120,data.length*30):mini?64:172;
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
    svg.setAttribute('aria-label',types[type]||'图表');
    plot.append(svg);
    function shape(tag,attrs) {
      const s=document.createElementNS(svg.namespaceURI,tag);
      for(const [k,v] of Object.entries(attrs))s.setAttribute(k,v);
      svg.append(s);return s;
    }
    const legend=row(),values=data.map(d=>d.value);
    if(!pie && !horizontal && data.length<=8){
      legend.classList.add('sx-axis');
      legend.style.gridTemplateColumns='repeat('+data.length+',minmax(0,1fr))';
    }
    const lo=Math.min(0,...values),hi=Math.max(0,...values),range=hi-lo||1;
    const y=v=>height-10-(v-lo)/range*(height-20),x=v=>10+(v-lo)/range*340;
    const step=340/data.length, mid=i=>10+(i+.5)*step;
    if(!pie) {
      if(horizontal)shape('path',{d:'M'+x(0)+' 0v'+height,stroke:'#ccd5e5'});
      else shape('path',{d:'M8 '+y(0)+'h344',stroke:'#ccd5e5'});
      if(['area','line','sparkline'].includes(type)){
        const path='M'+data.map((d,i)=>mid(i)+' '+y(d.value)).join(' L');
        if(type==='area')shape('path',{d:path+' V'+y(0)+' H'+mid(0)+' Z',fill:'#3969dc24'});
        shape('path',{d:path,fill:'none',stroke:colors[0],'stroke-width':2.5});
      }
    }
    let offset=0;
    data.forEach((d,i)=>{
      const color=colors[pie?i%colors.length:0], label=d.label+' '+d.value+unit;
      let mark;
      if(pie){
        const fraction=d.value/total, r=type==='pie'?40:60;
        mark=shape('circle',{cx:180,cy:86,r,fill:'none',stroke:color,'stroke-width':type==='pie'?80:36,
          pathLength:100,'stroke-dasharray':fraction*100+' 100','stroke-dashoffset':-offset,transform:'rotate(-90 180 86)'});
        offset+=fraction*100;
      } else if(horizontal){
        mark=shape('rect',{x:Math.min(x(0),x(d.value)),y:(i+.5)*height/data.length-9,width:Math.abs(x(d.value)-x(0)),height:18,rx:3,fill:color});
      } else if(['area','line','sparkline'].includes(type)){
        mark=shape('circle',{cx:mid(i),cy:y(d.value),r:4,fill:color});
      } else {
        const w=Math.min(36,step*.65);
        mark=shape('rect',{x:mid(i)-w/2,y:Math.min(y(0),y(d.value)),width:w,height:Math.abs(y(d.value)-y(0)),rx:3,fill:color});
      }
      const choose=()=>{selection.textContent=label;emit('onSelect',{...d});};
      mark.addEventListener('click',choose);
      mark.addEventListener('pointerenter',()=>selection.textContent=label);
      const key=button(label,choose);
      if(legend.classList.contains('sx-axis')) {
        key.replaceChildren(element('strong',{},d.value+unit),element('small',{},d.label));
      } else key.style.borderBottomColor=color;
      legend.append(key);
    });
    if(type==='donut'){
      const center=shape('text',{x:180,y:86,'text-anchor':'middle','dominant-baseline':'middle','font-size':15,'font-weight':600,fill:'currentColor'});
      center.textContent=total.toLocaleString()+unit;
      if(center.textContent.length>8) center.setAttribute('font-size',Math.max(7,96/center.textContent.length));
    }
    if(!mini) plot.append(legend);
  }
  draw(p.type);return root;
}
function file(p,emit) {
  const url=resource(p.src);
  return row(element('strong',{},text(p.name)),url?element('a',{href:url,download:text(p.name),target:'_blank',rel:'noopener noreferrer',
    onclick:()=>emit('onDownload',{name:text(p.name),src:p.src})},'下载'):'文件不可用');
}
function preview(p) {
  const url=resource(p.src);
  if(!url)return empty();
  const fallback=()=>element('a',{href:url,target:'_blank',rel:'noopener noreferrer'},'打开原文件');
  if(p.format==='image')return stack(element('img',{src:url,alt:text(p.name)}),fallback());
  if(p.format==='pdf')return stack(element('iframe',{sandbox:'',src:url,title:text(p.name),loading:'lazy'}),fallback());
  const pre=element('pre',{},'正在读取文件…');
  fetch(url,{credentials:'omit'}).then(res=>{
    if(!res.ok || Number(res.headers.get('content-length'))>1048576)throw Error();
    return res.text();
  }).then(value=>pre.textContent=value.slice(0,50000)).catch(()=>pre.replaceChildren('无法预览，请',fallback()));
  return stack(pre);
}
function media(tag,p,emit){
  const url=resource(p.src);
  if(!url)return empty();
  const status=element('small');
  return stack(text(p.title),element(tag,{controls:true,preload:'metadata',src:url,
    onerror:()=>status.textContent='无法播放该媒体',onplay:()=>emit('onPlay',{src:p.src}),onpause:()=>emit('onPause',{src:p.src})}),status);
}
function gallery(p,emit) {
  const images=list(p.images).filter(d=>resource(d.src));
  if(!images.length)return empty();
  const image=element('img'),caption=element('span');
  let index=0;
  function show(delta){
    index=(index+delta+images.length)%images.length;
    image.src=resource(images[index].src);image.alt=text(images[index].alt);
    caption.textContent=(index+1)+' / '+images.length+' '+image.alt;
    if(delta)emit('onChange',{index});
  }
  show(0);
  return stack(image,row(button('上一张',()=>show(-1)),caption,button('下一张',()=>show(1))));
}
function choices(p,emit,suggestion=false) {
  const options=list(p.options),box=row();
  if(!options.length)return empty();
  for(const item of options) {
    const key=text(item.key),label=text(item.label);
    const b=button(label,()=>{
      if(suggestion)return emit('onSelect',{key,label});
      for(const el of box.children)el.setAttribute('aria-pressed',String(el===b));
      emit('onChange',{key});
    });
    if(item.description)b.append(element('small',{},text(item.description)));
    if(!suggestion)b.setAttribute('aria-pressed',String(key===text(p.value)));
    b.disabled=!!item.disabled;box.append(b);
  }
  return box;
}
function citation(p,emit){
  const href=resource(p.href);
  return element('details',{ontoggle:e=>emit('onToggle',{open:e.target.open})},
    element('summary',{},text(p.title)),element('p',{},text(p.text)),href?element('a',{href,target:'_blank',rel:'noopener noreferrer'},'查看来源'):null);
}
function highlight(p){
  const key=text(p.keyword),content=text(p.text),box=element('span');
  if(!key)return stack(content);
  content.split(key).forEach((part,i)=>{if(i)box.append(element('mark',{},key));box.append(part);});
  return stack(box);
}
function diff(p){
  const a=Array.from(text(p.before)),b=Array.from(text(p.after));
  let start=0,end=0;
  while(start<a.length && a[start]===b[start])start++;
  while(end<Math.min(a.length,b.length)-start && a.at(-1-end)===b.at(-1-end))end++;
  function line(chars,tag,label){
    return element('div',{},element('small',{},label),chars.slice(0,start).join(''),
      element(tag,{},chars.slice(start,chars.length-end).join('')),chars.slice(chars.length-end).join(''));
  }
  return stack(line(a,'del','修改前'),line(b,'ins','修改后'));
}
function tasks(p,emit){
  const items=list(p.tasks);
  if(!items.length)return empty();
  const bar=element('progress',{max:items.length}),count=element('output');
  const boxes=items.map(item=>element('input',{type:'checkbox',checked:!!item.done,onchange:()=>update(true)}));
  function update(send){
    const completed=items.filter((_,i)=>boxes[i].checked).map(t=>text(t.key));
    bar.value=completed.length;count.textContent='已完成 '+bar.value+' / '+items.length;
    if(send)emit('onChange',{completed});
  }
  update(false);return stack(count,bar,...items.map((t,i)=>element('label',{},boxes[i],text(t.label))));
}
function filter(p,emit){
  const select=element('select',{'aria-label':'类别'},...list(p.options).map(d=>element('option',{value:text(d.key),disabled:!!d.disabled},text(d.label))));
  const out=element('output',{},text(p.max));
  const slider=element('input',{type:'range','aria-label':'价格上限',min:0,max:p.max,value:p.max,oninput:e=>out.textContent=e.target.value});
  return stack(select,row('价格上限',out),slider,button('应用筛选',()=>emit('onSubmit',{key:select.value,max:Number(slider.value)})));
}
function schedule(p,emit){
  const date=element('input',{type:'date',value:p.date,'aria-label':'预约日期'});
  let key=text(p.value);
  const submit=button('确认日程',()=>emit('onSubmit',{date:date.value,key}));
  const update=()=>submit.disabled=!date.value||!list(p.options).some(d=>!d.disabled&&text(d.key)===key);
  date.onchange=update;update();
  return stack(date,choices(p,(_,v)=>{key=v.key;update();}),submit);
}
const fixedChart = type => (p,emit) => chart({...p,type},emit);
export const additions={
  ...visuals,...interactive({element,stack,row,button,list,text,choices,citation}),
  ColumnChart:fixedChart('column'), BarChart:fixedChart('bar'), LineChart:fixedChart('line'),
  AreaChart:fixedChart('area'), PieChart:fixedChart('pie'), DonutChart:fixedChart('donut'), Sparkline:fixedChart('sparkline'),
  Chart:(p,e,slots,preview)=>chart(p,e,{preview}), File:file, FilePreview:preview, Audio:(p,e)=>media('audio',p,e),Video:(p,e)=>media('video',p,e),
  ImageGallery:gallery, CheckCard:(p,e)=>choices(p,e), TimeSlotPicker:(p,e)=>choices(p,e),Citation:citation,Highlight:highlight,Diff:diff,
  Suggestion:(p,e)=>choices(p,e,true), ChartCard:(p,e)=>chart(p,e,{card:true}),
  FileDeliveryCard:(p,e)=>stack(file(p,e),preview(p)),
  SourceCard:(p,e)=>stack('引用来源',...list(p.sources).map((s,index)=>citation(s,(event,v)=>e(event,{index,...v})))),
  TaskListCard:tasks, ComparisonCard:(p,e)=>stack(diff(p),row(...['before','after'].map(version=>
    button(version==='before'?'保留原文':'采用修改',()=>e('onSelect',{version,text:text(p[version])}))))),
  FilterCard:filter,ScheduleCard:schedule,EditableContentCard:(p,e)=>{
    const area=element('textarea',{rows:4,'aria-label':'正文'},text(p.text));
    return stack(area,button('提交修改',()=>e('onSubmit',{text:area.value})));
  }
};
