import{el as i,clear as m,I as d,go as w,logo as k}from"../core.js";const E=`
.hm-page{padding-top:var(--s5)}
.hm{max-width:1180px;margin:0 auto}
/* \u4E3B\u89C6\u89C9\uFF1A\u6E10\u53D8\u5E95 + \u70B9\u9635 + \u6F02\u6D6E\u7684\u5361\u7247\u548C\u8FDE\u7EBF\uFF08\u7EAF SVG \u5E95\u56FE\uFF09 */
.hm-hero{position:relative;overflow:hidden;border-radius:24px;padding:36px 44px 40px;color:#fff;background:radial-gradient(120% 140% at 0% 0%,#2D47C8 0%,#3E63DD 42%,#6A5CF5 78%,#8E6CF8 100%);box-shadow:0 18px 40px -22px rgba(62,99,221,.65)}
.hm-hero>svg.hm-bg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.hm-brand{position:relative;display:flex;align-items:center;gap:12px}
.hm-brand .logo{width:40px;height:40px;padding:6px;border-radius:12px;background:#fff;box-shadow:0 6px 16px -6px rgba(0,0,0,.3)}.hm-brand .logo svg{width:100%;height:100%}
.hm-brand b{font-size:var(--fs-16);font-weight:700;letter-spacing:.02em}.hm-brand small{display:block;font-size:var(--fs-12);opacity:.75;margin-top:2px}
.hm-hero h1{position:relative;margin:28px 0 0;font-size:30px;font-weight:700;line-height:1.3;letter-spacing:.01em;max-width:780px}
.hm-hero p{position:relative;margin:12px 0 0;max-width:560px;font-size:var(--fs-14);line-height:1.75;color:rgba(255,255,255,.86)}
.hm-pills{position:relative;display:flex;gap:8px;margin-top:22px;flex-wrap:wrap}
.hm-pills span{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 12px;border-radius:999px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22);font-size:var(--fs-12);backdrop-filter:blur(6px)}.hm-pills .i{width:14px;height:14px}
/* \u6848\u4F8B\u8F6E\u64AD */
.hm-cases{margin-top:22px}
.hm-ch{display:flex;align-items:center;gap:12px;margin-bottom:12px}.hm-ch h2{margin:0;font-size:var(--fs-16);font-weight:600}.hm-ch .sp{flex:1}
.hm-nav{display:flex;gap:6px}.hm-nav button{width:32px;height:32px;border-radius:50%;border:1px solid var(--line2);background:var(--panel);display:grid;place-items:center;cursor:pointer;color:var(--t2)}.hm-nav button:hover{border-color:var(--blue);color:var(--blue-a)}.hm-nav .i{width:15px;height:15px}
.hm-vp{overflow:hidden;border-radius:20px}
.hm-track{display:flex;transition:transform .55s cubic-bezier(.22,.61,.36,1)}
.hm-slide{flex:0 0 100%;display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);min-height:360px;background:var(--panel);border:1px solid var(--line);border-radius:20px;overflow:hidden}
.hm-txt{display:flex;flex-direction:column;gap:14px;padding:36px 36px 30px}
.hm-no{font:600 var(--fs-12)/1 var(--mono,ui-monospace,monospace);color:var(--blue-a);letter-spacing:.08em}
.hm-txt h3{margin:0;font-size:24px;font-weight:700;line-height:1.35}
.hm-txt p{margin:0;font-size:var(--fs-14);line-height:1.8;color:var(--t2);max-width:400px}
.hm-tags{display:flex;gap:6px;flex-wrap:wrap}.hm-tags span{height:24px;padding:0 10px;border-radius:999px;background:var(--blue-w);color:var(--blue-a);font-size:var(--fs-12);display:inline-flex;align-items:center}
.hm-go{display:flex;gap:8px;margin-top:auto}
.hm-stage{position:relative;overflow:hidden;background:linear-gradient(160deg,#F4F6FE 0%,#EEF1FB 55%,#F3EFFE 100%);border-left:1px solid var(--line)}
.hm-stage::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(62,99,221,.13) 1px,transparent 1px);background-size:18px 18px;mask-image:linear-gradient(180deg,#000,transparent 85%)}
.hm-dots{display:flex;justify-content:center;gap:8px;margin-top:14px}
.hm-dots button{width:8px;height:8px;border-radius:999px;border:0;padding:0;background:#C9D0DE;cursor:pointer;transition:width .3s,background .3s}.hm-dots button.on{width:26px;background:var(--blue)}
@media (prefers-reduced-motion:reduce){.hm-sc *{animation:none!important}.hm-track{transition:none}}
.hm-vp:focus-visible{outline:2px solid var(--blue);outline-offset:3px}
@media (max-width:1100px){.hm-slide{grid-template-columns:1fr}.hm-stage{min-height:300px;border-left:0;border-top:1px solid var(--line)}}
/* \u2014\u2014 \u52A8\u753B\u516C\u5171\uFF1A\u6BCF\u6BB5 7s \u5FAA\u73AF\uFF1B\u53EA\u5728\u5F53\u524D\u90A3\u5F20\u5361\u4E0A\u64AD\u653E \u2014\u2014 */
.hm-sc{position:absolute;inset:0;padding:28px 32px;display:flex;flex-direction:column;gap:12px;font-size:13px;color:#1F2937}
.hm-slide:not(.on) .hm-sc *{animation-play-state:paused!important}
.hm-b{align-self:flex-end;max-width:78%;padding:9px 14px;border-radius:14px 14px 4px 14px;background:#3E63DD;color:#fff;box-shadow:0 6px 14px -8px rgba(62,99,221,.7)}
.hm-card{background:#fff;border:1px solid #E3E7F0;border-radius:14px;padding:14px 16px;box-shadow:0 10px 24px -16px rgba(16,24,40,.35)}
.hm-card b{font-size:13.5px}.hm-card small{display:block;color:#8A94A6;font-size:12px;margin-top:2px}
.hm-chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.hm-chip{height:30px;padding:0 12px;border:1px solid #DDE2EC;border-radius:8px;display:inline-flex;align-items:center;font-size:12.5px;background:#fff}
.hm-btnrow{display:flex;align-items:center;gap:12px;margin-top:12px}.hm-pbtn{height:28px;padding:0 14px;border-radius:7px;background:#3E63DD;color:#fff;font-size:12.5px;display:inline-flex;align-items:center}
.hm-typing{display:inline-flex;gap:4px;padding:10px 12px;border-radius:12px;background:#fff;border:1px solid #E3E7F0;width:max-content}.hm-typing i{width:6px;height:6px;border-radius:50%;background:#A3ADC2;animation:hmDot 1s infinite}.hm-typing i:nth-child(2){animation-delay:.15s}.hm-typing i:nth-child(3){animation-delay:.3s}
@keyframes hmDot{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(-3px);opacity:1}}
.hm-cursor{position:absolute;width:18px;height:18px;z-index:3;pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.25))}
/* \u2460 \u667A\u80FD\u4EA4\u4E92 */
.s1 .hm-b{animation:s1q 7s infinite both}
.s1 .hm-typing{animation:s1t 7s infinite both}
.s1 .hm-card{animation:s1c 7s infinite both;position:relative}
.s1 .c2{animation:s1sel 7s infinite both}
.s1 .hm-pbtn{animation:s1btn 7s infinite both}
.s1 .hm-done{animation:s1d 7s infinite both}
.s1 .hm-cursor{animation:s1cur 7s infinite both}
@keyframes s1q{0%{opacity:0;transform:translateY(8px)}6%,100%{opacity:1;transform:none}}
@keyframes s1t{0%,8%{opacity:0;height:0;padding:0 12px;margin:0}10%,22%{opacity:1;height:auto;padding:10px 12px}24%,100%{opacity:0;height:0;padding:0 12px;margin:-12px 0 0}}
@keyframes s1c{0%,22%{opacity:0;transform:translateY(10px) scale(.98)}28%,100%{opacity:1;transform:none}}
@keyframes s1sel{0%,44%{border-color:#DDE2EC;background:#fff;color:#1F2937}48%,100%{border-color:#3E63DD;background:#EEF2FF;color:#2948B8;font-weight:600}}
@keyframes s1btn{0%,62%{transform:none;filter:none}64%{transform:scale(.94);filter:brightness(.9)}67%,100%{transform:none;filter:none}}
@keyframes s1d{0%,70%{opacity:0;transform:translateY(6px)}76%,94%{opacity:1;transform:none}100%{opacity:0}}
@keyframes s1cur{0%,30%{opacity:0;left:72%;top:88%}36%{opacity:1;left:72%;top:88%}46%{left:37%;top:57%}50%{left:37%;top:57%;transform:scale(.85)}53%{transform:none}62%{left:12%;top:76%}64%{left:12%;top:76%;transform:scale(.85)}67%{transform:none;opacity:1}74%,100%{opacity:0;left:12%;top:76%}}
.hm-done{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;padding:7px 12px;border-radius:999px;background:#E8F7EE;color:#167A45;font-size:12.5px;font-weight:500}.hm-done .i{width:14px;height:14px}
/* \u2461 \u751F\u6210\u7EC4\u4EF6 */
.s2 .hm-b{animation:s1q 7s infinite both}
.hm-scan{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:12px;background:#fff;border:1px solid #E3E7F0;position:relative;overflow:hidden}
.hm-scan .bar{position:absolute;left:0;bottom:0;height:2px;background:#3E63DD;animation:s2bar 7s infinite both}
.hm-scan .t1{animation:s2t1 7s infinite both}.hm-scan .t2{position:absolute;left:40px;color:#B45309;font-weight:500;animation:s2t2 7s infinite both}
.s2 .hm-scan{animation:s2scan 7s infinite both}
@keyframes s2scan{0%,8%{opacity:0;transform:translateY(8px)}12%,100%{opacity:1;transform:none}}
@keyframes s2bar{0%,12%{width:0}30%{width:100%}31%,100%{width:0}}
@keyframes s2t1{0%,30%{opacity:1}32%,100%{opacity:0}}
@keyframes s2t2{0%,31%{opacity:0}34%,100%{opacity:1}}
.hm-gen{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:12px;color:#fff;background:linear-gradient(90deg,#3E63DD,#7C5CFA,#3E63DD);background-size:200% 100%;animation:s2gen 7s infinite both,hmShine 1.6s linear infinite}
.hm-gen .i{width:16px;height:16px}
@keyframes s2gen{0%,36%{opacity:0;transform:translateY(8px)}40%,58%{opacity:1;transform:none}62%,100%{opacity:.0;transform:translateY(-4px)}}
@keyframes hmShine{to{background-position:-200% 0}}
.hm-lib{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-top:auto}
.hm-mini{height:74px;border-radius:10px;background:#fff;border:1px solid #E3E7F0;padding:9px;display:flex;flex-direction:column;gap:6px}.hm-mini i{display:block;height:6px;border-radius:3px;background:#E6EAF2}.hm-mini i:first-child{width:60%;background:#CBD3E4}.hm-mini i:nth-child(3){width:40%}
.hm-mini.new{border-color:#3E63DD;box-shadow:0 0 0 3px rgba(62,99,221,.15);position:relative;animation:s2new 7s infinite both}.hm-mini.new i:first-child{background:#3E63DD}
.hm-mini.new em{position:absolute;right:-6px;top:-8px;font-style:normal;font-size:11px;height:18px;padding:0 6px;border-radius:999px;background:#FFF4E5;color:#A15C00;border:1px solid #F5D9A8;display:flex;align-items:center}
@keyframes s2new{0%,60%{opacity:0;transform:translateY(-60px) scale(.8)}68%{opacity:1;transform:translateY(4px) scale(1.04)}72%,100%{opacity:1;transform:none}}
/* \u2462 \u6A21\u578B\u667A\u80FD\u8DEF\u7531 + \u6A21\u578B\u753B\u50CF */
.s3 .hm-b{animation:s1q 7s infinite both}
.hm-router{display:flex;align-items:center;gap:10px;align-self:center;padding:8px 14px;border-radius:999px;background:#fff;border:1px solid #E3E7F0;box-shadow:0 6px 16px -10px rgba(16,24,40,.35);animation:s3r 7s infinite both}
.hm-router .i{width:16px;height:16px;color:#3E63DD}
@keyframes s3r{0%,8%{opacity:0;transform:scale(.9)}12%,100%{opacity:1;transform:none}}
.hm-models{display:flex;flex-direction:column;gap:8px}
.hm-m{display:grid;grid-template-columns:150px 1fr 46px;align-items:center;gap:12px;padding:8px 12px;border-radius:10px;background:#fff;border:1px solid #E3E7F0;transition:none}
.hm-m b{font-size:12.5px;font-weight:600}.hm-m small{display:block;font-size:11px;color:#8A94A6;margin-top:1px}
.hm-m .bar{height:8px;border-radius:999px;background:#EEF1F6;overflow:hidden}.hm-m .bar i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#8EA6F0,#3E63DD);width:var(--w);animation:s3bar 7s infinite both}
.hm-m .sc{font:600 12px/1 var(--mono,ui-monospace,monospace);color:#5A6474;text-align:right;animation:s3sc 7s infinite both}
@keyframes s3bar{0%,16%{width:0}40%,100%{width:var(--w)}}
@keyframes s3sc{0%,36%{opacity:0}42%,100%{opacity:1}}
.hm-m.win{animation:s3win 7s infinite both}.hm-m:not(.win){animation:s3lose 7s infinite both}
@keyframes s3win{0%,52%{border-color:#E3E7F0;box-shadow:none;background:#fff}58%,100%{border-color:#3E63DD;box-shadow:0 0 0 3px rgba(62,99,221,.15);background:#F5F7FF}}
@keyframes s3lose{0%,52%{opacity:1}58%,100%{opacity:.5}}
.hm-pick{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;padding:7px 12px;border-radius:999px;background:#EEF2FF;color:#2948B8;font-size:12.5px;font-weight:500;animation:s1d 7s infinite both}.hm-pick .i{width:14px;height:14px}
`,D=`<svg class="hm-bg" viewBox="0 0 1200 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><pattern id="hmd" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.2" fill="rgba(255,255,255,.16)"/></pattern>
<radialGradient id="hmg1" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="hml" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity=".0"/></linearGradient></defs>
<rect width="1200" height="300" fill="url(#hmd)"/>
<circle cx="1050" cy="20" r="230" fill="url(#hmg1)"/><circle cx="760" cy="330" r="160" fill="url(#hmg1)" opacity=".6"/>
<g fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.35)" stroke-width="1.2">
<rect x="800" y="54" width="190" height="96" rx="16"/><rect x="820" y="74" width="80" height="10" rx="5" fill="rgba(255,255,255,.55)" stroke="none"/><rect x="820" y="96" width="60" height="24" rx="7"/><rect x="886" y="96" width="60" height="24" rx="7" fill="rgba(255,255,255,.35)"/><rect x="820" y="128" width="40" height="12" rx="6" fill="rgba(255,255,255,.6)" stroke="none"/>
<path d="M1010 168h150a14 14 0 0 1 14 14v34a14 14 0 0 1-14 14h-128l-22 16v-16a14 14 0 0 1-14-14v-34a14 14 0 0 1 14-14z"/>
<circle cx="700" cy="210" r="16"/><circle cx="780" cy="250" r="10"/><circle cx="1110" cy="96" r="12"/></g>
<path d="M716 210 C 760 200, 790 160, 800 140" stroke="url(#hml)" stroke-width="2" fill="none"/><path d="M990 120 C 1040 130, 1080 110, 1098 98" stroke="url(#hml)" stroke-width="2" fill="none"/><path d="M790 250 C 900 270, 980 230, 1010 200" stroke="url(#hml)" stroke-width="2" fill="none"/>
</svg>`,F='<svg class="hm-cursor" viewBox="0 0 24 24"><path d="M4 3l7.5 18 2.3-7.2L21 11.5z" fill="#111827" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>',b={chat:()=>i("div.hm-sc.s1",{html:`
    <div class="hm-b">\u9884\u7B97 3 \u4E07\u4EE5\u5185\uFF0C\u5E2E\u6211\u63A8\u8350\u5BA2\u670D\u7CFB\u7EDF\u5957\u9910</div>
    <div class="hm-typing"><i></i><i></i><i></i></div>
    <div class="hm-card"><b>\u5148\u4E86\u89E3\u4E24\u70B9\uFF0C\u597D\u7ED9\u4F60\u63A8\u8350</b><small>\u56E2\u961F\u89C4\u6A21</small>
      <div class="hm-chips"><span class="hm-chip">10 \u4EBA\u4EE5\u5185</span><span class="hm-chip c2">10\u201350 \u4EBA</span><span class="hm-chip">50\u2013200 \u4EBA</span></div>
      <div class="hm-btnrow"><span class="hm-pbtn">\u786E\u8BA4</span><span style="color:#8A94A6;font-size:12.5px">\u8DF3\u8FC7</span><span style="margin-left:auto;color:#8A94A6;font-size:12px">\u9700\u6C42\u6F84\u6E05\u5361</span></div></div>
    <div class="hm-done"><svg class="i" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>\u5DF2\u63D0\u4EA4\uFF1A\u56E2\u961F 10\u201350 \u4EBA \xB7 \u9884\u7B97 3 \u4E07\u4EE5\u5185</div>
    ${F}`}),gen:()=>i("div.hm-sc.s2",{html:`
    <div class="hm-b">\u8BA9\u5927\u5BB6\u6295\u7968\u9009\u56E2\u5EFA\u5730\u70B9</div>
    <div class="hm-scan"><svg class="i" viewBox="0 0 24 24" style="width:18px;height:18px;color:#3E63DD"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m19.5 19.5-4.6-4.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span class="t1">\u5728\u7EC4\u4EF6\u5E93\u91CC\u627E\u5408\u9002\u7684\u7EC4\u4EF6\u2026</span><span class="t2">\u7EC4\u4EF6\u5E93\u91CC\u6CA1\u6709\u300C\u6295\u7968\u300D\u7C7B\u7EC4\u4EF6</span><span class="bar"></span></div>
    <div class="hm-gen"><svg class="i" viewBox="0 0 24 24"><path d="M12 3.5c.6 3.9 2.6 5.9 6.5 6.5-3.9.6-5.9 2.6-6.5 6.5-.6-3.9-2.6-5.9-6.5-6.5 3.9-.6 5.9-2.6 6.5-6.5z" fill="currentColor"/></svg>Qwen3.7 Max \u6B63\u5728\u751F\u6210\u901A\u7528\u7EC4\u4EF6\u300C\u6295\u7968\u300D</div>
    <div class="hm-lib"><div class="hm-mini"><i></i><i></i><i></i></div><div class="hm-mini"><i></i><i></i><i></i></div><div class="hm-mini"><i></i><i></i><i></i></div><div class="hm-mini new"><i></i><i></i><i></i><em>\u5F85\u5BA1\u6838</em></div></div>`}),route:()=>i("div.hm-sc.s3",{html:`
    <div class="hm-b">\u5E2E\u6211\u5199\u4E00\u4EFD\u5B63\u5EA6\u590D\u76D8\u62A5\u544A\uFF0C\u8981\u6709\u6570\u636E\u5206\u6790</div>
    <div class="hm-router"><svg class="i" viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="6" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span>\u5747\u8861\u6A21\u5F0F \xB7 \u6309\u6A21\u578B\u753B\u50CF\u6253\u5206</span></div>
    <div class="hm-models">
      <div class="hm-m win"><div><b>Qwen3.7 Max</b><small>\u5199\u4F5C \u5F3A \xB7 \u6570\u636E \u5F88\u5F3A</small></div><div class="bar"><i style="--w:88%"></i></div><span class="sc">0.88</span></div>
      <div class="hm-m"><div><b>DeepSeek V4 Pro</b><small>\u6570\u636E \u5F88\u5F3A \xB7 \u5199\u4F5C \u4E2D\u6027</small></div><div class="bar"><i style="--w:74%"></i></div><span class="sc">0.74</span></div>
      <div class="hm-m"><div><b>Claude Haiku 5.5</b><small>\u5199\u4F5C \u5F3A \xB7 \u6210\u672C\u4F4E</small></div><div class="bar"><i style="--w:66%"></i></div><span class="sc">0.66</span></div>
      <div class="hm-m"><div><b>Llama 3.1 8B</b><small>\u901F\u5EA6\u5FEB \xB7 \u5199\u4F5C \u8F83\u5F31</small></div><div class="bar"><i style="--w:41%"></i></div><span class="sc">0.41</span></div>
    </div>
    <div class="hm-pick"><svg class="i" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>\u9009\u4E2D Qwen3.7 Max\uFF1A\u6548\u679C\u5206\u6700\u9AD8\uFF0C\u6210\u672C\u5728\u9884\u7B97\u5185</div>`})},s=[{no:"01",key:"chat",title:"\u667A\u80FD\u4EA4\u4E92\uFF1A\u5BF9\u8BDD\u91CC\u76F4\u63A5\u70B9\u9009",desc:"\u9700\u8981\u7528\u6237\u9009\u62E9\u3001\u586B\u5199\u6216\u786E\u8BA4\u65F6\uFF0C\u56DE\u7B54\u6A21\u578B\u4ECE\u7EC4\u4EF6\u5E93\u91CC\u8C03\u51FA\u4EA4\u4E92\u5361\u7247\u3002\u7528\u6237\u70B9\u4E00\u4E0B\u5C31\u80FD\u628A\u9700\u6C42\u8BF4\u6E05\u695A\uFF0C\u4E0D\u7528\u6765\u56DE\u6253\u5B57\u3002",tags:["\u9700\u6C42\u6F84\u6E05","\u8868\u5355","\u786E\u8BA4"],go:[["\u8FDB\u5165\u7EC4\u4EF6\u5E93","library",!0],["\u770B\u4EA4\u4E92\u6548\u679C","effect"]]},{no:"02",key:"gen",title:"\u751F\u6210\u7EC4\u4EF6\uFF1A\u7F3A\u4EC0\u4E48\u5C31\u8865\u4EC0\u4E48",desc:"\u5BF9\u8BDD\u91CC\u51FA\u73B0\u7EC4\u4EF6\u5E93\u6CA1\u6709\u7684\u9700\u6C42\u65F6\uFF0C\u6A21\u578B\u6309\u539F\u59CB Query \u6574\u7406\u51FA\u7EC4\u4EF6\u9700\u6C42\uFF0C\u751F\u6210\u901A\u7528\u7EC4\u4EF6\u653E\u8FDB\u300C\u5F85\u5BA1\u6838\u300D\uFF0C\u5BA1\u6838\u540E\u4E0A\u7EBF\u3002",tags:["\u9700\u6C42\u8BF4\u660E","AI \u4FEE\u6539","\u7248\u672C\u56DE\u6EDA"],go:[["\u65B0\u589E\u7EC4\u4EF6","library/new",!0],["\u770B\u5F85\u5BA1\u6838","library/review"]]},{no:"03",key:"route",title:"\u6A21\u578B\u667A\u80FD\u8DEF\u7531\uFF1A\u6BCF\u6B21\u56DE\u7B54\u9009\u5BF9\u6A21\u578B",desc:"\u8DEF\u7531\u7B56\u7565\u6309\u6A21\u578B\u753B\u50CF\u91CC\u7684\u80FD\u529B\u548C\u4EF7\u683C\u4E3A\u6BCF\u4E2A\u95EE\u9898\u6253\u5206\uFF0C\u5728\u6548\u679C\u548C\u6210\u672C\u4E4B\u95F4\u9009\u51FA\u6700\u5408\u9002\u7684\u6A21\u578B\uFF1B\u6BCF\u6761\u7B56\u7565\u5BF9\u5E94\u4E00\u628A\u8DEF\u7531 Key\u3002",tags:["\u6A21\u578B\u753B\u50CF","\u8DEF\u7531\u7B56\u7565","\u6210\u672C\u2014\u6548\u679C"],go:[["\u8FDB\u5165\u8DEF\u7531\u7B56\u7565","policies",!0],["\u770B\u6A21\u578B\u753B\u50CF","profiles"]]}];async function A(u){document.querySelector('style[data-page="home"]')||document.head.append(i("style",{"data-page":"home"},E));const l=i("div.page.hm-page");u.append(l);let t=0,p=null;const h=i("div.hm-track"),x=i("div.hm-dots",{role:"tablist","aria-label":"\u6848\u4F8B"}),f=s.map((e,o)=>i("article.hm-slide",{"aria-roledescription":"\u6848\u4F8B","aria-label":`${o+1} / ${s.length}\uFF1A${e.title}`},[i("div.hm-txt",{},[i("span.hm-no",{},`CASE ${e.no}`),i("h3",{},e.title),i("p",{},e.desc),i("div.hm-tags",{},e.tags.map(a=>i("span",{},a))),i("div.hm-go",{},e.go.map(([a,c,y])=>i("button.btn"+(y?".p":""),{type:"button",onclick:()=>w(c)},[a,d("right")])))]),i("div.hm-stage",{},b[e.key]())]));h.append(...f);const r=e=>{t=(e+s.length)%s.length,h.style.transform=`translateX(-${t*100}%)`,f.forEach((o,a)=>{if(o.classList.toggle("on",a===t),o.setAttribute("aria-hidden",String(a!==t)),a===t){const c=o.querySelector(".hm-stage");m(c,b[s[a].key]())}}),m(x,s.map((o,a)=>i("button"+(a===t?".on":""),{type:"button",role:"tab","aria-selected":String(a===t),"aria-label":o.title,onclick:()=>{r(a),n()}})))},n=()=>{clearInterval(p),!matchMedia("(prefers-reduced-motion: reduce)").matches&&(p=setInterval(()=>{l.isConnected?r(t+1):clearInterval(p)},7e3))},g=matchMedia("(prefers-reduced-motion: reduce)").matches,v=i("div.hm-vp",{tabindex:0,"aria-label":"\u6848\u4F8B\u8F6E\u64AD\uFF0C\u5DE6\u53F3\u65B9\u5411\u952E\u5207\u6362",onmouseenter:()=>clearInterval(p),onmouseleave:()=>g||n(),onkeydown:e=>{e.key==="ArrowRight"?(r(t+1),n()):e.key==="ArrowLeft"&&(r(t-1),n())}},h);return m(l,i("div.hm",{},[i("section.hm-hero",{html:D}),i("section.hm-cases",{},[i("div.hm-ch",{},[i("h2",{},"\u80FD\u505A\u4EC0\u4E48"),i("span.sp"),i("div.hm-nav",{},[i("button",{type:"button","aria-label":"\u4E0A\u4E00\u4E2A\u6848\u4F8B",onclick:()=>{r(t-1),n()}},d("left")),i("button",{type:"button","aria-label":"\u4E0B\u4E00\u4E2A\u6848\u4F8B",onclick:()=>{r(t+1),n()}},d("right"))])]),v,x])])),l.querySelector(".hm-hero").append(i("div.hm-brand",{},[k(),i("div",{},[i("b",{},"\u667A\u80FD\u4EA4\u4E92\u52A9\u624B"),i("small",{},"\u914D\u7F6E\u7AEF")])]),i("h1",{},"\u8BA9\u6BCF\u4E00\u6B21\u56DE\u7B54\uFF0C\u90FD\u7528\u5BF9\u7684\u6A21\u578B\u3001\u7ED9\u5BF9\u7684\u754C\u9762"),i("p",{},"\u628A\u6A21\u578B\u8DEF\u7531\u548C\u4EA4\u4E92\u5361\u7247\u63A5\u8FDB\u4F60\u7684\u4EA7\u54C1\uFF1A\u7528\u6237\u5728\u5BF9\u8BDD\u91CC\u76F4\u63A5\u70B9\u9009\u3001\u586B\u5199\u3001\u786E\u8BA4\uFF0C\u7F3A\u7684\u7EC4\u4EF6\u6A21\u578B\u81EA\u52A8\u8865\u4E0A\uFF0C\u6BCF\u4E2A\u95EE\u9898\u90FD\u4EA4\u7ED9\u6700\u5408\u9002\u7684\u6A21\u578B\u3002"),i("div.hm-pills",{},[["layers","\u667A\u80FD\u4EA4\u4E92"],["spark","\u751F\u6210\u7EC4\u4EF6"],["route","\u6A21\u578B\u667A\u80FD\u8DEF\u7531"],["sliders","\u6A21\u578B\u753B\u50CF"]].map(([e,o])=>i("span",{},[d(e),o])))),r(0),g||n(),()=>clearInterval(p)}export{A as home};
