import {creationUrl} from './component-picker.js?v=mx8rdqrp-294-basic4';
import {el, tabs, table, head, I, copyText, loading, failed} from '../core.js?v=mx8rdqrp-294';
import {libraryPager} from './library-pager.js?v=mx8rdqrp-294';

const state = {query: '', category: '', mode: 'all', pager: {page: 1}};
const detail = item => item.files ? '#/builtin/code/'+encodeURIComponent(item.metadata.component_id) : '#/builtin/browse/' + encodeURIComponent(item.metadata.component_id);
const width = value => ({12:'整行', 8:'三分之二', 6:'半行', 4:'三分之一', 3:'四分之一'}[value] || (value ? value + '/12' : '—'));

export async function browseComponents(container, loadCatalog, selection, preview) {
  document.title = '基础组件 · 配置端';
  const host = el('div', {}, loading(5));
  const page = el('div.page.bl-page.basic-browser', {}, [
    head('基础组件', '查看系统内置组件，或通过自定义代码创建可复用的基础组件。', [
      el('a.btn.p',{href:'#/builtin/code'},[I('plus'),'新增基础组件'])
    ]),
    host
  ]);
  container.append(page);
  if (sessionStorage.getItem('sia-basic-saved')) {
    sessionStorage.removeItem('sia-basic-saved');
    Object.assign(state,{query:'',category:'',mode:'all',pager:{page:1}});
  }
  let catalog;
  try { catalog = await loadCatalog(); }
  catch (error) {
    host.replaceChildren(failed(error, () => { page.remove(); browseComponents(container, loadCatalog, selection, preview); }));
    return;
  }
  if (!page.isConnected) return;
  const all = Object.values(catalog.groups).flat();
  const category = el('select.in', {'aria-label':'组件分类'}, ['', ...Object.keys(catalog.groups)].map(value =>
    el('option', {value, selected:state.category===value}, value || '全部分类')));
  const search = el('input.in', {type:'search', value:state.query, placeholder:'搜索名称、ID 或描述', 'aria-label':'搜索基础组件'});
  const modes = el('div.basic-tabs');
  const results = el('div');
  const paginate = libraryPager(draw, state.pager);
  const columns = [
    {key:'preview', label:'预览', w:'106px', render:c => {
      if(c.files) return el('div.basic-thumb', {title:'自定义代码'},I('code'));
      const sample = el('div.builtin-page.basic-sample', {'aria-hidden':'true', inert:true}, preview(c));
      return el('div.basic-thumb', {}, sample);
    }},
    {key:'info', label:'组件信息', render:({metadata:m}) => el('div', {}, [
      el('div.basic-name', {}, [el('b', {title:m.name}, m.display_name),
        el('button.mono', {type:'button', title:'复制组件 ID', onclick:()=>copyText(m.component_id)}, m.component_id)]),
      el('div.basic-desc', {title:m.description}, m.description)
    ])},
    {key:'version', label:'版本', w:'86px', render:({metadata:m}) =>
      m.version==='v0' ? el('span.tag',{},'草稿') : m.version ? el('span.tag.mono', {title:'组件版本 ' + m.version}, m.version) : '—'},
    {key:'category', label:'分类', w:'84px', render:c=>c.metadata.sub_category},
    {key:'mode', label:'调用方式', w:'118px', render:c=>{
      if(c.published===false) return '待发布';
      const {selectable, reason} = selection(c);
      return el(selectable?'span.basic-direct':'span.t2', {title:reason||'模型可单独调用'}, selectable?'可直接调用':reason==='对话里不适用'?reason:'仅作子组件');
    }},
    ...[['pc','电脑端宽度'],['mobile','手机端宽度']].map(([key,label])=>({
      key, label, w:'96px', render:c=>width(c.metadata.layout_width?.[key])
    })),
    {key:'actions', label:'操作', w:'152px', align:'right', render:c=>el('div.basic-actions', {}, [
      c.published!==false && selection(c).selectable ? el('a', {href:creationUrl(c.metadata)}, '基于此新建') : null,
      el('a', {href:detail(c)}, c.files?'编辑':'详情')
    ])}
  ];
  function draw() {
    const query = state.query.trim().toLowerCase();
    const matches = all.filter(({metadata:m})=>(!state.category||m.sub_category===state.category)
      && [m.name,m.display_name,m.component_id,m.description].some(value=>String(value||'').toLowerCase().includes(query)));
    const direct = matches.filter(c=>c.published!==false && selection(c).selectable).length;
    modes.replaceChildren(tabs([['all','全部组件',matches.length],['direct','可直接调用',direct],['sub','不能直接调用',matches.length-direct]],state.mode,key=>{state.mode=key;draw()}));
    const filtered = matches.filter(c=>state.mode==='all'||(c.published!==false && selection(c).selectable)===(state.mode==='direct'));
    const {rows, nav} = paginate(filtered, [query,state.category,state.mode]);
    const grid = table(columns,rows,{caption:'基础组件列表',onRow:c=>{location.hash=detail(c)}});
    grid.classList.add('basic-grid');
    if (rows.length) {
      grid.append(el('div.tfoot',{},[el('span',{},'共 '+filtered.length+' 个基础组件'),nav]));
    } else {
      grid.append(el('div.basic-empty',{},['没有符合条件的基础组件',el('button.btn.s',{type:'button',onclick:()=>{
        state.query=search.value='';state.category='';state.mode='all';category.selectedIndex=0;
        category.dispatchEvent(new Event('change',{bubbles:true}));
      }},'清除筛选')]));
    }
    results.replaceChildren(grid);
    for (const node of grid.querySelectorAll('.basic-sample')) {
      node.style.transform='scale('+Math.min(0.68,72/node.scrollWidth,42/node.scrollHeight)+')';
    }
  }
  search.oninput=()=>{state.query=search.value;draw()};
  category.onchange=()=>{state.category=category.value;draw()};
  host.replaceChildren(modes,el('div.bl-tools',{},[el('label.search',{},[I('search'),search]),category]),results);
  draw();
}
