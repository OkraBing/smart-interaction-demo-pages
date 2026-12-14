import {el,head,I,tabs,toast} from '../core.js?v=mx8rdqrp-273';

const prefix='sia-basic-code:';
const list='#/builtin/browse';
const starter={
  html:'<button id="action"></button>',
  css:'button {\n  padding: 8px 18px;\n  background: #365ede;\n  color: white;\n  border: 0;\n  border-radius: 6px;\n  cursor: pointer;\n}',
  js:"const button = document.querySelector('#action');\nbutton.textContent = CMP.params.label;\nbutton.onclick = () => CMP.submit({confirmed: true});",
  params:'{\n  "label": "确认"\n}'
};

export function customBasics(includeDrafts=false) {
  const items=[];
  for(const key of Object.keys(localStorage)){
    if(!key.startsWith(prefix)) continue;
    try {
      const item=JSON.parse(localStorage.getItem(key));
      if(item.metadata.component_id===key.slice(prefix.length) && (includeDrafts||item.published)) items.push(item);
    } catch { /* Skip unreadable entries without blocking the built-in catalog. */ }
  }
  return items.sort((a,b)=>b.updated-a.updated);
}

function validate(files){
  if(!files.html.trim()&&!files.js.trim()) throw Error('请填写 HTML 或 JavaScript');
  const params=JSON.parse(files.params);
  if(!params||typeof params!=='object'||Array.isArray(params)) throw Error('参数应为 JSON 对象');
  new Function('CMP',files.js);
  return params;
}

export function codePreview(files){
  const frame=el('iframe.basic-frame',{sandbox:'allow-scripts',title:'自定义代码预览'});
  const params=validate(files);
  const config=JSON.stringify(params).replaceAll('<','\\u003c');
  frame.srcdoc=`<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; form-action 'none'; base-uri 'none'">
    <style>body{margin:8px;font:14px/1.5 system-ui;color:#192338}${files.css}</style>
    <body><script>
    const CMP={params:${config},style:{},theme:{primary:'#365ede'},readonly:false};
    CMP.emit=CMP.action=(event,data)=>parent.postMessage({event,payload:data},'*');
    CMP.submit=data=>CMP.emit('submit',data);
    CMP.skip=()=>CMP.emit('skip');
    CMP.resize=()=>{};
    addEventListener('error',e=>CMP.emit('error',e.message));
    </script>${files.html}<script>(function(CMP){\n${files.js}\n})(CMP)</script>`;
  return frame;
}

export function editBasic(container,id){
  document.title=(id?'编辑':'新增')+'基础组件 · 配置端';
  const current=id && customBasics(true).find(item=>item.metadata.component_id===id);
  if(id&&!current){location.hash=list;return}
  const meta=current?.metadata;
  const files={...(current?.files||starter)};
  const field=(label,input)=>el('label.basic-field',{},[label,input]);
  const name=el('input.in',{placeholder:'请输入组件名称',maxlength:48,value:meta?.display_name||''});
  const slug=el('input.in',{placeholder:'例如 confirm_button',value:meta?.name||'',readOnly:!!id});
  const desc=el('input.in',{placeholder:'简要说明组件用途',maxlength:200,value:meta?.description||''});
  const editor=el('textarea.in.basic-source',{spellcheck:'false','aria-label':'组件代码'});
  const bar=el('div');
  const stage=el('div.basic-stage');
  const status=el('div.sm.t2',{'aria-live':'polite'});
  let active='html',timer;
  function select(key){
    active=key;
    editor.value=files[key];
    bar.replaceChildren(tabs([['html','HTML'],['css','CSS'],['js','JavaScript'],['params','参数 JSON']],key,select));
  }
  function refresh(){
    clearTimeout(timer);
    try{
      stage.replaceChildren(codePreview(files));
      status.textContent='可在预览中操作组件，查看事件回传。';
    }catch(err){stage.replaceChildren();status.textContent=err.message}
  }
  const listen=e=>{
    if(e.source && e.source===stage.firstChild?.contentWindow && typeof e.data?.event==='string')
      try { status.textContent=e.data.event+' '+(JSON.stringify(e.data.payload)||''); }
      catch { status.textContent='事件数据无法转换为 JSON'; }
  };
  window.addEventListener('message',listen);
  editor.oninput=()=>{files[active]=editor.value;clearTimeout(timer);timer=setTimeout(refresh,300)};
  function save(published){
    const key=slug.value.trim();
    if(!name.value.trim()){name.focus();return toast('请填写组件名称')}
    if(!/^[a-zA-Z][a-zA-Z0-9_]{0,63}$/.test(key)){slug.focus();return toast('标识需以字母开头，仅含字母、数字和下划线，最多 64 位')}
    const component_id='custom.'+key;
    try{
      if(!id&&localStorage.getItem(prefix+component_id)){slug.focus();return toast('该标识已存在')}
      if(published) validate(files);
      const version=(current?.version||0)+Number(published);
      const metadata={component_id,display_name:name.value.trim(),name:key,description:desc.value.trim(),version:'v'+version,
        sub_category:'自定义',component_type:'自定义代码',kind:'custom',layout_width:{pc:12,mobile:12}};
      localStorage.setItem(prefix+component_id,JSON.stringify({metadata,files,version,published,updated:Date.now()}));
      sessionStorage.setItem('sia-basic-saved','1');
      toast(published?'基础组件已发布':'草稿已保存');
      location.hash=list;
    } catch(err){toast('保存失败，'+err.message)}
  }
  const action=(label,fn,primary=false)=>el(primary?'button.btn.p':'button.btn',{type:'button',onclick:fn},label);
  const page=el('div.page.basic-edit',{},[
    head(id?'编辑基础组件':'新增基础组件','自定义代码 · 组件保存在当前浏览器，发布后可用于创建交互组件。',[
      el('a.btn',{href:list},'取消'),current?.published?null:action('保存草稿',()=>save(false)),
      action(current?.published?'发布更新':'发布',()=>save(true),true)
    ].filter(Boolean),[el('a',{href:list},'基础组件')]),
    el('div.basic-fields',{},[field('组件名称',name),field('组件标识',slug),field('组件描述',desc)]),
    el('div.basic-work',{},[
      el('section',{},[bar,editor,el('div.sm.t2',{},'通过 CMP.params 读取参数，调用 CMP.submit(data) 回传数据。')]),
      el('section',{},[el('div.basic-preview-title',{},[el('b',{},'实时预览'),action([I('refresh'),'重新运行'],refresh)]),stage,status])
    ])
  ]);
  container.append(page);
  select(active);refresh();
  return ()=>{clearTimeout(timer);window.removeEventListener('message',listen)};
}
