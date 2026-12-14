(() => {
  const esc = x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  function render(f,disabled=false) {
    const attr = disabled?'disabled':'';
    const {rk,choices} = f;
    if (rk==='fmt') return '<span class="xs muted">'+esc(f.fmt)+'</span>';
    const mode = f.text ? `<select class="in" aria-label="限制方式" data-limit="rk" ${attr}><option value="len" ${rk==='len'?'selected':''}>字数范围</option><option value="vals" ${rk==='vals'?'selected':''}>指定可选值</option></select>` : '';
    let html;
    if (rk==='vals') {
      const chosen=SiaRange.values(f);
      html=choices?.length ? '<div class="range-options">'+choices.map(v=>`<label><input type="checkbox" data-limit="vals" value="${esc(v)}" ${chosen.includes(String(v))?'checked':''} ${attr}>${esc(v)}</label>`).join('')+'</div>'
        : `<input class="in" aria-label="可选值" data-limit="vals" placeholder="多个值用逗号分隔" value="${esc(f.vals)}" ${attr}>`;
    } else {
      const labels = {num:['最小值','最大值'],len:['最少字数','最多字数'],items:['最少项数','最多项数'],date:['开始日期','结束日期']}[rk];
      html='<div class="range-pair">'+['min','max'].map((k,i)=>`<label>${labels[i]}<input class="in" type="${rk==='date'?'date':'number'}" step="${rk==='num'&&!f.integer?'any':'1'}" data-limit="${k}" value="${esc(f[k])}" ${attr}></label>`).join('')+'</div>';
    }
    return `<div class="range-editor">${mode}${html}<small role="status">${esc(SiaRange.error(f))}</small></div>`;
  }
  function bind(host,f,change) {
    host.querySelectorAll('[data-limit]').forEach(el=>{
      const update=()=>{
        const k=el.dataset.limit;
        f[k]=el.type==='checkbox' ? [...host.querySelectorAll('input:checked')].map(n=>n.value).join(', ') : el.value;
        host.querySelector('small').textContent=SiaRange.error(f);
        change(f,k);
      };
      if (el.type==='checkbox'||el.tagName==='SELECT') el.onchange=update;
      else el.oninput=update;
    });
  }
  window.RangeInput={render,bind};
})();
