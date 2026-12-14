import {el, table, head, I, copyText, loading, failed} from '../core.js?v=mx8rdqrp-261';
import {libraryPager} from './library-pager.js';

const state = {query: '', category: '', mode: 'all', pager: {page: 1}};
const detail = item => '#/builtin/browse/' + encodeURIComponent(item.metadata.component_id);
const width = value => ({12:'整行', 8:'三分之二', 6:'半行', 4:'三分之一', 3:'四分之一'}[value] || (value ? value + '/12' : '—'));

export async function browseComponents(container, loadCatalog, selection, preview) {
  document.title = '浏览基础组件 · 配置端';
  const host = el('div', {}, loading(5));
  const page = el('div.page.bl-page.basic-browser', {}, [
    head('浏览基础组件', '选择可直接调用的基础组件，创建单组件。标为“仅作子组件”的控件可用于组合组件。', [], [el('a', {href:'#/library'}, '组件库')]),
    host
  ]);
  container.append(page);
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
  const modes = el('div.bl-seg', {role:'group', 'aria-label':'调用方式'});
  const results = el('div');
  const paginate = libraryPager(draw, state.pager);
  const columns = [
    {key:'preview', label:'预览', w:'106px', render:c => {
      const sample = el('div.builtin-page.basic-sample', {'aria-hidden':'true', inert:true}, preview(c));
      return el('div.basic-thumb', {}, sample);
    }},
    {key:'info', label:'组件信息', render:({metadata:m}) => el('div', {}, [
      el('div.basic-name', {}, [el('b', {title:m.name}, m.display_name),
        el('button.mono', {type:'button', title:'复制组件 ID', onclick:()=>copyText(m.component_id)}, m.component_id)]),
      el('div.basic-desc', {title:m.description}, m.description)
    ])},
    {key:'category', label:'分类', w:'84px', render:c=>c.metadata.sub_category},
    {key:'mode', label:'调用方式', w:'118px', render:c=>{
      const {selectable, reason} = selection(c);
      return el(selectable?'span.basic-direct':'span.t2', {title:reason||'模型可单独调用'}, selectable?'可直接调用':reason==='对话里不适用'?reason:'仅作子组件');
    }},
    ...[['pc','电脑端宽度'],['mobile','手机端宽度']].map(([key,label])=>({
      key, label, w:'96px', render:c=>width(c.metadata.layout_width?.[key])
    })),
    {key:'actions', label:'操作', w:'152px', align:'right', render:c=>el('div.basic-actions', {}, [
      selection(c).selectable ? el('a', {href:'./single-component-create-design/?builtin='+encodeURIComponent(c.metadata.component_id)}, '基于此新建') : null,
      el('a', {href:detail(c)}, '详情')
    ])}
  ];
  function draw() {
    const query = state.query.trim().toLowerCase();
    const matches = all.filter(({metadata:m})=>(!state.category||m.sub_category===state.category)
      && [m.name,m.display_name,m.component_id,m.description].some(value=>String(value||'').toLowerCase().includes(query)));
    const direct = matches.filter(c=>selection(c).selectable).length;
    modes.replaceChildren(...[['all','全部',matches.length],['direct','可直接调用',direct],['sub','不能直接调用',matches.length-direct]].map(([key,label,count])=>
      el('button',{type:'button',class:state.mode===key?'on':'','aria-pressed':String(state.mode===key),onclick:()=>{state.mode=key;draw()}},[label,el('span',{},String(count))])));
    const filtered = matches.filter(c=>state.mode==='all'||selection(c).selectable===(state.mode==='direct'));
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
  host.replaceChildren(el('div.bl-tools',{},[category,modes,el('label.search',{},[I('search'),search])]),results);
  draw();
}
