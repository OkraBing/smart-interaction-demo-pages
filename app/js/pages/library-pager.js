import {el as e} from '../core.js?v=mx8rdqrp-317';

export function libraryPager(redraw, state={page:1}) {
  let {page,filterKey}=state;
  const size=10;
  return (items,filters)=>{
    const key=JSON.stringify(filters);
    if(key!==filterKey){page=1;state.filterKey=filterKey=key}
    const count=Math.max(1,Math.ceil(items.length/size));
    state.page=page=Math.min(page,count);
    const start=(page-1)*size;
    const go=next=>{
      page=next;
      const container=nav.closest(".page");
      redraw();
      container?.scrollTo({top:0});
      container?.querySelector(".lib-pages")?.querySelector('[aria-current="page"]')?.focus({preventScroll:true});
    };
    const button=(label,target)=>e("button",{type:"button",disabled:target<1||target>count,
      "aria-current":target===page?"page":null,onclick:()=>go(target)},label);
    const buttons=[button("上一页",page-1)];
    for(let i=1;i<=count;i++){
      if(count<=7||i===1||i===count||Math.abs(i-page)<=1) buttons.push(button(String(i),i));
      else if(!buttons.at(-1).matches("span")) buttons.push(e("span",{},"…"));
    }
    buttons.push(button("下一页",page+1));
    const nav=e("nav.lib-pages",{"aria-label":"组件列表分页"},buttons);
    return {rows:items.slice(start,start+size),nav};
  };
}
