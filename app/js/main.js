import{api as S,el as r,clear as c,markNav as j,renderNav as b,parseRoute as w,state as p,failed as T,loading as k,toast as N,confirm as C,pendingLeave as P,clearLeave as x,entryId as A,rememberTop as B,savedTop as O,restoreTop as R,curProductName as U,curProductId as _}from"./core.js?v=mx8rdqrp-314";const I={home:["home","home"],chat:["playground","playground"],try:["playground","trial"],models:["models","models"],profiles:["models","profiles"],policies:["models","policies"],library:["library","library"],probing:["probing","probing"],themes:["themes","themes"],effect:["effect","effect"],payloads:["effect","payloads"],routing:["data","routing"],products:["products","products"],docs:["products","docs"],settings:["settings","settings"],logs:["settings","logs"],account:["settings","account"],builtin:["builtin","builtin"]},E=document.getElementById("nav"),o=document.getElementById("view");let h=null,l=0,m=null,g=null;o.addEventListener("scroll",t=>{const e=t.target;m&&e instanceof Element&&e.classList.contains("page")&&e.parentElement===o&&B(m,e.scrollTop)},{capture:!0,passive:!0});async function y(){const t=w(),e=++l,[u,a]=A();m=null;const i=a?O(u):0;if(b(E,t,p.me),j(),typeof h=="function")try{h()}catch{}if(h=null,["new","c","history"].includes(t.name)){history.replaceState(null,"",t.name==="c"&&t.params[0]?"#/chat/"+t.params[0]:"#/chat"),y();return}{const n=t.name==="chat"||t.name==="try";document.body.classList.toggle("chatbot",n),document.body.classList.toggle("pg-on",n),document.body.classList.toggle("try-on",t.name==="try")}const f=I[t.name];if(g&&g!==t.path)try{sessionStorage.setItem("route-prev",g)}catch{}if(g=t.path,!f){c(o,r("div.page",{},r("div.empty",{},[r("h4",{},"\u9875\u9762\u4E0D\u5B58\u5728"),r("a.btn",{href:"#/home"},"\u56DE\u5230\u9996\u9875")]))),document.title="\u9875\u9762\u4E0D\u5B58\u5728 \xB7 \u914D\u7F6E\u7AEF";return}__siaHold(o),c(o,r("div.page",{},k(4)));try{const n=await import(`./pages/${f[0]}.js?v=mx8rdqrp-314${f[0]==="playground"?"-themes6-version1":["themes","chat"].includes(f[0])?"-themes6":f[0]==="effect"?"-dashboard5-payload3":["library","builtin"].includes(f[0])?"-browse1-extra1-version4-ai2-nav4":""}`);if(e!==l)return;c(o),h=await n[f[1]](o,t.params),e===l&&(m=u,R(o.querySelector(":scope > .page"),i));const L=[".head h1, .chat-top h2, .hero .greet div",".try-t > b"].map(q=>[...document.querySelectorAll(q)].find(x=>!x.closest(".view-hold"))).find(Boolean),v=L?(()=>{const s=L.cloneNode(!0);return s.querySelectorAll(".tag,.st,.sr,svg,button,.lib-vchip").forEach(d=>d.remove()),s.textContent.trim()})():"",q=await(async()=>{const s=U();if(s!=="\u5F53\u524D\u4EA7\u54C1")return s;const d=_();if(d==="assistant")return"\u667A\u80FD\u4EA4\u4E92\u52A9\u624B";try{return(await S("/api/v2/products")).products.find($=>$.product_id===d)?.name||s}catch{return s}})();if(e!==l)return;t.name!=="builtin"&&(document.title=v?["library","themes","policies","effect","payloads"].includes(t.name)?`${v} \xB7 ${q}`:`${v} \xB7 \u914D\u7F6E\u7AEF`:o.querySelector("[data-page-title]")?`${o.querySelector("[data-page-title]").dataset.pageTitle} \xB7 \u914D\u7F6E\u7AEF`:"\u667A\u80FD\u4EA4\u4E92\u52A9\u624B \u914D\u7F6E\u7AEF")}catch(n){e===l&&c(o,r("div.page",{},T(n,y))),console.error(n)}}async function z(){b(E,w(),null),c(o,r("div.page",{},k(4)));try{p.boot=await S("/api/v2/bootstrap"),p.me=p.boot.me}catch(a){c(o,r("div.page",{},T(a,()=>location.reload()))),b(E,w(),null);return}let t=location.hash||"#/home",e=!1;addEventListener("hashchange",async()=>{if(location.hash===t)return;const a=P();if(a){const i=location.hash;if(history.pushState(null,"",t),e)return;e=!0;try{if(!await C(a.title||"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF1F",a.body||"\u79BB\u5F00\u540E\uFF0C\u4FEE\u6539\u4F1A\u4E22\u5931\u3002",{okText:"\u653E\u5F03\u4FEE\u6539",danger:!0}))return}finally{e=!1}x(),location.hash=i;return}t=location.hash,y()}),addEventListener("route:replaced",()=>{t=location.hash}),location.hash||history.replaceState(null,"","#/home"),t=location.hash,y();const u=()=>[...new Set(Object.values(I).map(a=>a[0]))].forEach((a,i)=>setTimeout(()=>import(`./pages/${a}.js?v=mx8rdqrp-314${a==="playground"?"-themes6-version1":["themes","chat"].includes(a)?"-themes6":a==="effect"?"-dashboard5-payload3":["library","builtin"].includes(a)?"-browse1-extra1-version4-ai2-nav4":""}`).catch(()=>{}),300+i*150));("requestIdleCallback"in window?requestIdleCallback:a=>setTimeout(a,1200))(u)}addEventListener("unhandledrejection",t=>{t.reason?.name!=="AbortError"&&N(t.reason?.message||"\u64CD\u4F5C\u5931\u8D25",{error:!0})}),z();

/* 2026-12-10：切换页面不闪。清空视图前在原位置盖一张旧画面的静态快照（去掉 id、name，不可交互），
   新页面出现标题且没有骨架后再撤掉；最多保留 600ms */
function __siaHold(v){try{
  document.querySelectorAll(".view-hold").forEach(x=>x.remove());
  if(!v||!v.firstElementChild||!v.offsetWidth)return;
  const cl=v.cloneNode(!0);cl.removeAttribute("id");cl.classList.add("view-hold");cl.setAttribute("aria-hidden","true");cl.inert=!0;
  cl.querySelectorAll("[id]").forEach(e=>e.removeAttribute("id"));cl.querySelectorAll("[name]").forEach(e=>e.removeAttribute("name"));
  const p=v.offsetParent||v.parentElement;getComputedStyle(p).position==="static"&&(p.style.position="relative");
  Object.assign(cl.style,{left:v.offsetLeft+"px",top:v.offsetTop+"px",width:v.offsetWidth+"px",height:v.offsetHeight+"px",margin:"0"});
  const sy=v.scrollTop;p.appendChild(cl);cl.scrollTop=sy;
  let done=!1;const end=()=>{if(done)return;done=!0;ob.disconnect();clearTimeout(tm);cl.remove();document.body.classList.remove("route-busy")};
  /* 2026-12-14 性能：内嵌页（详情、新增）没渲染完之前也继续盖着旧画面，最多 3 秒 */
  const framesBusy=()=>[...v.querySelectorAll("iframe")].some(f=>f.dataset.settling==="1");
  const ready=()=>v.querySelector("h1, .chat-top, .hero")&&!v.querySelector(".sk, .skel, [class*=skel], .loading")&&!framesBusy();
  const ob=new MutationObserver(()=>{ready()&&requestAnimationFrame(()=>requestAnimationFrame(end))});ob.observe(v,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-settling"]});
  document.body.classList.add("route-busy");
  const st=performance.now();let tm=setTimeout(function chk(){if(framesBusy()&&performance.now()-st<3000){tm=setTimeout(chk,80);return}end()},600);
}catch{}}

/* 页头高度写进 --phead-h，给吸顶的页签行定位 */
(()=>{const ro=new ResizeObserver(es=>{for(const e of es){const pg=e.target.parentElement;pg&&pg.style.setProperty("--phead-h",Math.round(e.target.getBoundingClientRect().height)+"px")}});const scan=()=>document.querySelectorAll(".view > .page > .phead").forEach(h=>{if(!h.__ro){h.__ro=1;ro.observe(h)}});new MutationObserver(scan).observe(document.getElementById("view")||document.body,{childList:!0,subtree:!0});scan()})();

/* 只为底部留白而能滚动的页面去掉留白（例如内容 887、一屏 900、留白 48 时会多滚 35px） */
(()=>{let t=0;const fit=()=>{t=0;const pg=document.querySelector(".view > .page");if(!pg)return;pg.classList.remove("pg-fit");const pb=parseFloat(getComputedStyle(pg).paddingBottom)||0,over=pg.scrollHeight-pg.clientHeight;over>0&&over<=pb&&pg.classList.add("pg-fit")};const q=()=>{t||(t=requestAnimationFrame(fit))};new MutationObserver(q).observe(document.getElementById("view")||document.body,{childList:!0,subtree:!0});addEventListener("resize",q)})();

/* 2026-12-14 性能：内嵌页先隐藏，内容不再变化后再显示，不让人看到还没渲染完的半成品 */
(()=>{const v=document.getElementById("view");if(!v)return;const seen=new WeakSet();
  const settle=f=>{if(seen.has(f))return;seen.add(f);f.dataset.settling="1";f.style.visibility="hidden";
    let shown=!1;const show=()=>{if(shown)return;shown=!0;f.style.visibility="";delete f.dataset.settling};
    const cap=setTimeout(show,3000);
    const watch=()=>{try{const d=f.contentDocument;if(!d||!d.body){show();return}
      let q=0;const fin=()=>{mo.disconnect();clearTimeout(cap);show()};
      const mo=new MutationObserver(()=>{clearTimeout(q);q=setTimeout(fin,160)});mo.observe(d.body,{childList:!0,subtree:!0,characterData:!0});
      q=setTimeout(fin,260);setTimeout(fin,1200)}catch{show()}};
    f.addEventListener("load",watch,{once:!0})};
  new MutationObserver(()=>v.querySelectorAll("iframe").forEach(settle)).observe(v,{childList:!0,subtree:!0})})();

/* 2026-12-14 性能：空闲时把内嵌页（组件详情、新增组件）和组件目录先下载好，第一次点进去不用等网络 */
(()=>{const run=async()=>{try{const base=new URL("./",location.href);
  const pages=["single-component-create-design/","composite-component-create-design/"].map(x=>new URL(x,base));
  const urls=new Set([new URL("builtin-components/catalog.json?c=bc1c99ce",base).href]);
  for(const pg of pages){const html=await fetch(pg,{priority:"low"}).then(r=>r.text()).catch(()=>"");
    for(const m of html.matchAll(/(?:src|href)="([^"#]+\.(?:js|mjs|css)(?:\?[^"]*)?)"/g))urls.add(new URL(m[1],pg).href);
    for(const m of html.matchAll(/from\s*["']([^"']+\.m?js(?:\?[^"']*)?)["']|import\(\s*["']([^"']+\.m?js(?:\?[^"']*)?)["']/g))urls.add(new URL(m[1]||m[2],pg).href)}
  let i=0;for(const u of urls){setTimeout(()=>fetch(u,{priority:"low"}).catch(()=>{}),i++*60)}}catch{}};
  const later=()=>("requestIdleCallback"in window?requestIdleCallback(run,{timeout:6000}):setTimeout(run,3000));
  document.readyState==="complete"?setTimeout(later,2500):addEventListener("load",()=>setTimeout(later,2500),{once:!0})})();
