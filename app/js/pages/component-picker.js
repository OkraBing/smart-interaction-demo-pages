import {el, head, I, loading, failed, copyText} from '../core.js?v=mx8rdqrp-314';

const storageKey='sia-component-picker';
const common=['Button','Input','Select','Radio','Checkbox','Switch','DatePicker','TimePicker','InputNumber','Slider','Rate','Typography'];
const width=n=>({12:'1/1',8:'2/3',6:'1/2',4:'1/3',3:'1/4'}[n]||'自适应');
const button=(label,onclick,cls='')=>el('button'+cls,{type:'button',onclick},label);

export function creationUrl(m) {
  if(m.kind==='custom') return './single-component-create-design/?source=custom&base='+encodeURIComponent(m.component_id);
  return m.kind === 'composite'
    ? './composite-component-create-design/?tpl=' + encodeURIComponent(m.tpl_key)
    : './single-component-create-design/?builtin=' + encodeURIComponent(m.component_id);
}

export async function pickComponent(container,loadCatalog,selection,preview,fresh=false){
  if(!document.getElementById('picker-css')){
    document.head.append(el('link',{id:'picker-css',rel:'stylesheet',href:new URL('../../css/component-picker.css',import.meta.url).href}));
  }
  document.title='从基础组件构建 · 配置端';
  const host=el('div.pick-body',{},loading(5));
  const page=el('div.page.pick-page',{},[
    head('从基础组件构建','选择基础控件配置样式和交互，或选择组合模板编排子组件。',[
      el('a.btn',{href:'#/builtin/browse'},[I('book'),'浏览全部基础组件'])
    ],[el('a',{href:'#/library'},'组件库')]),host
  ]);
  container.append(page);
  let catalog;
  try{catalog=await loadCatalog()}catch(error){
    host.replaceChildren(failed(error,()=>{page.remove();pickComponent(container,loadCatalog,selection,preview,fresh)}));return;
  }
  if(!page.isConnected)return;
  const all=Object.values(catalog.groups).flat().filter(c=>c.metadata.kind==='composite' || (selection(c).selectable && c.metadata.ai_selectable!==false));
  const categories=['常用','全部','内置组合组件',...Object.keys(catalog.groups).filter(k=>k!=='内置组合组件' && all.some(c=>c.metadata.sub_category===k))];
  let state={category:'常用',query:'',id:null};
  if(!fresh)try{Object.assign(state,JSON.parse(sessionStorage.getItem(storageKey)))}catch{}
  if(!categories.includes(state.category))state.category='常用';
  const remember=()=>{try{sessionStorage.setItem(storageKey,JSON.stringify(state))}catch{}};
  const search=el('input.in',{type:'search','aria-label':'搜索基础组件',placeholder:'搜索基础组件名称、ID 或用途',value:state.query});
  const count=el('span.pick-count',{'aria-live':'polite'});
  const filters=el('div.pick-filters',{role:'group','aria-label':'组件分类'});
  const grid=el('div.pick-grid');
  // 2026-12-14 用户定：操作按钮放在左侧卡片底部，和下一页「下一步」的位置一致
  const foot=el('div.pick-footer.pick-lfoot');
  const list=el('div.pick-list',{},[
    el('div.pick-search',{},[el('label.search',{},[I('search'),search]),count]),filters,grid,foot
  ]);
  const panel=el('section.pick-panel',{'aria-label':'组件试用'});
  host.replaceChildren(list,panel);
  function show(item){
    const m=item.metadata;
    state.id=m.component_id;remember();
    grid.querySelectorAll('.pick-tile').forEach(b=>{
      const selected=String(b.dataset.id===state.id);
      b.classList.toggle('is-picked',selected==='true');
      b.querySelector('.pick-hit').setAttribute('aria-pressed',selected);
    });
    const output=el('div.pick-log',{'aria-live':'polite'},'可在上方试用组件');
    const stage=el('div.pick-stage');
    function reset(){
      output.textContent='可在上方试用组件';
      const node=preview(item,(key,data)=>{output.textContent=key+' · '+JSON.stringify(data)});
      stage.replaceChildren(el('div.builtin-page.pick-demo',{},node));
    }
    const link=el('a.btn.p.pick-start',{href:creationUrl(m)+'&from=picker'},['使用此组件',I('right')]);
    const meta=(key,value)=>el('div.pick-meta',{},[el('span',{},key),value]);
    panel.replaceChildren(
      el('div.pick-heading',{},[el('b',{},'组件预览'),button([I('refresh'),'重置'],reset,'.pick-reset')]),
      stage,output,
      el('div.pick-info',{},[
        el('div.pick-title',{},[el('h2',{},m.display_name),el('span.tag.mono',{},m.version||'—')]),
        el('p',{},m.description),
        meta('组件 ID',el('button.mono',{type:'button',title:'复制组件 ID',onclick:()=>copyText(state.id)},state.id)),
        meta('交互类型',m.component_type),
        meta('推荐宽度','电脑端 '+width(m.layout_width?.pc)+'　手机端 '+width(m.layout_width?.mobile))
      ])
    );
    foot.replaceChildren(el('span.pick-sel',{},['已选 ',el('b',{},m.display_name),el('span.mono',{},m.component_id)]),
      el('div.pick-acts',{},[el('a.btn',{href:(m.kind==='custom'?'#/builtin/code/':'#/builtin/browse/')+encodeURIComponent(state.id)},m.kind==='custom'?'查看代码':'查看详情'),link]));
    reset();
  }
  const fit=new ResizeObserver(entries=>{
    for(const {target} of entries){
      const sample=target.firstElementChild;
      sample.style.transform='scale('+Math.min(.62,(target.clientWidth-24)/sample.scrollWidth,(target.clientHeight-14)/sample.scrollHeight)+')';
    }
  });
  function draw(){
    fit.disconnect();
    const q=state.query.trim().toLowerCase();
    const matched=all.filter(({metadata:m})=>[m.display_name,m.name,m.component_id,m.description,m.sub_category,m.component_type].some(x=>String(x||'').toLowerCase().includes(q)));
    const inGroup=k=>k==='常用'?common.map(name=>matched.find(c=>c.metadata.name===name)).filter(Boolean):
      k==='全部'?matched:matched.filter(c=>c.metadata.sub_category===k);
    const rows=inGroup(state.category);
    count.textContent='共 '+rows.length+' 个';
    filters.replaceChildren(...categories.map(k=>el('button',{type:'button','aria-pressed':String(k===state.category),onclick:()=>{
      state.category=k;draw();filters.children[categories.indexOf(k)].focus({preventScroll:true});
    }},k)));
    grid.replaceChildren();
    if(!rows.length){
      const clear=()=>{state.query=search.value='';state.category='全部';draw();search.focus()};
      grid.append(el('div.pick-none',{},['未找到匹配的组件',button('清除筛选',clear,'.btn.s')]));
      panel.hidden=true;foot.hidden=true;remember();return;
    }
    panel.hidden=false;foot.hidden=false;
    for(const c of rows){
      const m=c.metadata;
      const sample=el('div.builtin-page.pick-mini',{inert:true,'aria-hidden':'true'});
      const tile=el('div.pick-tile',{'data-id':m.component_id},[
        el('div.pick-art',{},sample),
        el('div.pick-caption',{},[el('strong',{},m.display_name),el('small',{},m.kind==='composite'?'组合组件':m.component_type)]),
        el('span.pick-check',{},I('check')),
        el('button.pick-hit',{type:'button','aria-label':'选择'+m.display_name,title:m.description,onclick:()=>show(c)})
      ]);
      grid.append(tile);
      sample.append(preview(c,()=>{}));
      fit.observe(sample.parentElement);
    }
    const selected=rows.find(c=>c.metadata.component_id===state.id)||rows[0];
    show(selected);grid.scrollTop=0;
    const active=grid.querySelector('.is-picked');
    if(active && active.getBoundingClientRect().bottom>grid.getBoundingClientRect().bottom) {
      grid.scrollTop=active.getBoundingClientRect().top-grid.getBoundingClientRect().top;
    }
  }
  search.oninput=()=>{state.query=search.value;state.category=state.query.trim()?'全部':'常用';draw()};
  draw();
}
