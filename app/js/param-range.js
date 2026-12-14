// Shared by the component editors and the demo card renderer.
(() => {
  const keys = {len:['minLength','maxLength'], num:['minimum','maximum'], items:['minItems','maxItems'], date:['formatMinimum','formatMaximum']};
  const values = f => [...new Set(String(f.vals ?? '').split(/[,，、\n]/).map(v=>v.trim()).filter(Boolean))];
  function fromProp(p) {
    const v = p.validation || {};
    const choices = v.enumSource === 'authorized_actions' ? window.SiaActions?.list().map(a=>a.id) : p.enum;
    const rk = choices?.length ? 'vals' : p.type === 'DateValue' ? 'date'
      : /\[\]$|^array$/i.test(p.type) ? 'items' : /^(int|number|integer|float)$/.test(p.type) ? 'num'
      : v.format || (v.pattern && v.minLength == null) ? 'fmt' : /^(string|Key)$/.test(p.type) ? 'len' : '';
    const [lo,hi] = keys[rk] || [];
    return {rk, vals:choices?.join(', ') || '', choices, min:v[lo] ?? '', max:v[hi] ?? '',
      bounds:v, integer:p.type==='int'||p.type==='integer', text:rk==='len', fmt:v.format || v.pattern};
  }
  function error(f) {
    const {rk,min='',max='',bounds={}} = f;
    if (rk==='fmt') return '';
    if (rk==='vals') {
      const vs = values(f);
      if (!vs.length) return '请至少指定一个可选值';
      if (f.choices?.length && vs.some(v=>!f.choices.map(String).includes(v))) return '包含范围外的选项';
      if (vs.some(v=>Array.from(v).length < bounds.minLength || Array.from(v).length > bounds.maxLength)) return '可选值超出内置字数限制';
      return '';
    }
    if (!keys[rk] || (min==='' && max==='')) return '请指定取值范围';
    const [lo,hi] = keys[rk];
    const date = rk==='date';
    const valid = x => date ? /^\d{4}-\d\d-\d\d$/.test(x) && Number.isFinite(Date.parse(x))
      : Number.isFinite(+x) && (rk==='num' ? !f.integer || Number.isInteger(+x) : Number.isSafeInteger(+x) && +x>=0);
    if ([min,max].some(x=>x!=='' && !valid(x))) return '请输入有效的范围';
    if (min!=='' && max!=='' && (date ? min>max : +min>+max)) return '下限不能大于上限';
    if (bounds[lo]!=null && (min==='' || +min<bounds[lo])) return '下限不能小于 '+bounds[lo];
    if (bounds[hi]!=null && (max==='' || +max>bounds[hi])) return '上限不能大于 '+bounds[hi];
    return '';
  }
  function schema(f) {
    if (f.rk==='vals') return {enum:values(f)};
    if (f.rk==='fmt') return f.fmtSpec || {};
    const out = f.rk==='date' ? {format:'date'} : {};
    (keys[f.rk] || []).forEach((k,i)=>{
      const x=i?f.max:f.min;
      if (x!=null && x!=='') out[k]=f.rk==='date'?x:Number(x);
    });
    return out;
  }
  function describe(f) {
    if (error(f)) return '范围待完善';
    if (f.rk==='vals') return '可选值 '+values(f).join(' | ');
    if (f.rk==='fmt') return f.fmt || '内置格式';
    const name = {len:'字数',items:'项数',num:'数值',date:'日期'}[f.rk];
    return name+(f.min===''?' ≤ '+f.max:f.max===''?' ≥ '+f.min:' '+f.min+' 至 '+f.max);
  }
  function sample(f,v) {
    if (!f || error(f)) return v;
    const {rk,min,max} = f;
    if (rk==='vals') return values(f).includes(String(v)) ? v : values(f)[0];
    if (rk==='date') {
      if (!/^\d{4}-\d\d-\d\d$/.test(v)) return min || max || v;
      return min && v<min ? min : max && v>max ? max : v;
    }
    if (rk==='num') {
      const n = Number(String(v??'').replace(/[¥￥,\s]/g,''));
      return Math.min(max===''?Infinity:+max,Math.max(min===''?-Infinity:+min, Number.isFinite(n)?n:0));
    }
    if (rk==='len') {
      const a=Array.from(String(v??'')).slice(0,max===''?undefined:+max);
      return a.join('')+'…'.repeat(Math.max(0,Math.min(+min,4096)-a.length));
    }
    if (rk==='items') {
      const a=Array.isArray(v)?v.slice(0,max===''?undefined:+max):[];
      while (a.length<Math.min(+min,100)) {
        const n='选项 '+(a.length+1);
        a.push(typeof a[0]==='string'?n:{label:n,value:n});
      }
      return a;
    }
    return v;
  }
  window.SiaRange = {fromProp,values,error,schema,describe,sample};
})();
