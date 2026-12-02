import{el as i,clear as x,I as f,go as y,logo as k}from"../core.js";const b=`
.hm-page{padding-top:var(--s5)}
.hm{max-width:1200px;margin:0 auto}
/* \u6D45\u8272\u4E3B\u89C6\u89C9\uFF1A\u6D45\u5E95 + \u4E00\u5C42\u88C5\u9970\u56FE\uFF08\u70B9\u9635\u3001\u5149\u6655\u3001\u5361\u7247\u8F6E\u5ED3\uFF09\uFF0C\u5DE6\u6587\u5B57\u53F3\u52A8\u753B */
.hm-hero{position:relative;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:32px;align-items:stretch;padding:36px 36px 32px 40px;border-radius:24px;background:linear-gradient(135deg,#F7F9FF 0%,#EEF2FF 45%,#F4F0FF 100%);border:1px solid #E3E8F8}
.hm-hero>svg.hm-bg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.hm-left,.hm-right{position:relative}
.hm-brand{display:flex;align-items:center;gap:10px}
.hm-brand .logo{width:36px;height:36px;padding:6px;border-radius:10px;background:#fff;box-shadow:0 4px 12px -6px rgba(62,99,221,.45)}.hm-brand .logo svg{width:100%;height:100%}
.hm-brand b{font-size:var(--fs-20);font-weight:700;letter-spacing:.01em;color:var(--t1)}
.hm-sub{margin:10px 0 0;font-size:var(--fs-14);line-height:1.75;color:var(--t2);max-width:460px}
.hm-pts{display:flex;flex-direction:column;gap:8px;margin-top:22px}
.hm-pt{position:relative;display:grid;grid-template-columns:36px minmax(0,1fr) auto;align-items:center;gap:12px;padding:12px 14px;border-radius:14px;border:1px solid transparent;background:rgba(255,255,255,.55);cursor:pointer;text-align:left;font:inherit;color:inherit;overflow:hidden;transition:background var(--d1),border-color var(--d1),box-shadow var(--d1)}
.hm-pt:hover{background:#fff}
.hm-pt.on{background:#fff;border-color:#D6DEFA;box-shadow:0 8px 22px -16px rgba(62,99,221,.6)}
.hm-pt .ic{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:var(--blue-w);color:var(--blue-a)}.hm-pt.on .ic{background:var(--blue);color:#fff}.hm-pt .ic .i{width:18px;height:18px}
.hm-pt b{display:block;font-size:var(--fs-14);font-weight:600;color:var(--t1)}.hm-pt span.d{display:block;margin-top:2px;font-size:var(--fs-12);line-height:1.6;color:var(--t2)}
.hm-pt .go{opacity:0;transition:opacity var(--d1)}.hm-pt.on .go,.hm-pt:hover .go{opacity:1}
.hm-pt .bar{position:absolute;left:0;bottom:0;height:2px;width:0;background:var(--blue)}.hm-pt.on .bar{animation:hmProg 7s linear forwards}.hm-hero.paused .hm-pt.on .bar{animation-play-state:paused}
@keyframes hmProg{to{width:100%}}
.hm-right{border-radius:18px;background:rgba(255,255,255,.75);border:1px solid #E3E8F8;box-shadow:0 16px 36px -24px rgba(62,99,221,.45);min-height:380px;overflow:hidden;backdrop-filter:blur(4px)}
.hm-right::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(62,99,221,.12) 1px,transparent 1px);background-size:18px 18px;mask-image:linear-gradient(180deg,#000,transparent 85%)}
.hm-right .hm-stagehd{position:relative;display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid #EEF1F7;font-size:var(--fs-12);color:var(--t3)}.hm-stagehd i{width:8px;height:8px;border-radius:50%;background:#E3E7F0}.hm-stagehd i:first-child{background:#FDA4A4}.hm-stagehd i:nth-child(2){background:#FCD34D}.hm-stagehd i:nth-child(3){background:#86EFAC}.hm-stagehd span{margin-left:6px}
.hm-stage{position:absolute;inset:41px 0 0 0}
@media (max-width:1100px){.hm-hero{grid-template-columns:1fr}.hm-right{min-height:340px}}
@media (prefers-reduced-motion:reduce){.hm-sc *{animation:none!important}.hm-pt.on .bar{animation:none;width:100%}}
/* \u2460 \u63A5\u5165\u4EA7\u54C1\uFF1A\u4EA7\u54C1\u5361\u7247\u7ED1\u5B9A\u4E3B\u9898\u548C\u9ED8\u8BA4\u7B56\u7565\uFF0C\u751F\u6210\u63A5\u5165\u4EE3\u7801 */
.s0 .hm-prod{animation:s1q 7s infinite both}
.hm-prod{display:flex;flex-direction:column;gap:10px;padding:14px 16px;border-radius:14px;background:#fff;border:1px solid #E3E7F0;box-shadow:0 10px 24px -16px rgba(16,24,40,.35)}
.hm-prod .hd{display:flex;align-items:center;gap:10px}.hm-prod .lg{width:30px;height:30px;border-radius:8px;display:grid;place-items:center;background:#EEF2FF;color:#2948B8;font-weight:700}
.hm-prod .row{display:flex;align-items:center;gap:10px;font-size:12.5px;color:#5A6474}.hm-prod .row>span:first-child{width:72px;flex:none;color:#8A94A6}
.hm-sw{display:inline-flex;height:16px;border-radius:4px;overflow:hidden}.hm-sw i{width:12px}
.hm-th{display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border-radius:8px;border:1px solid #E3E7F0;animation:s0th 7s infinite both}
@keyframes s0th{0%,18%{opacity:0;transform:translateX(-6px)}26%,100%{opacity:1;transform:none}}
.hm-pol{display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border-radius:8px;background:#EEF2FF;color:#2948B8;font-weight:500;animation:s0pol 7s infinite both}
@keyframes s0pol{0%,34%{opacity:0;transform:translateX(-6px)}42%,100%{opacity:1;transform:none}}
.hm-code{font:12px/1.7 var(--mono,ui-monospace,monospace);background:#151922;color:#C9D1E3;border-radius:12px;padding:12px 14px;white-space:pre;overflow:hidden;animation:s0code 7s infinite both}
.hm-code b{color:#8EA6F0;font-weight:500}
@keyframes s0code{0%,50%{opacity:0;max-height:0;padding-top:0;padding-bottom:0}60%,100%{opacity:1;max-height:120px}}
.hm-ok{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;padding:7px 12px;border-radius:999px;background:#E8F7EE;color:#167A45;font-size:12.5px;font-weight:500;animation:s1d 7s infinite both}.hm-ok .i{width:14px;height:14px}
/* \u2462 \u6A21\u578B\u753B\u50CF\uFF1A\u6309\u4EFB\u52A1\u7ED9\u6A21\u578B\u6253\u80FD\u529B\u5206 */
.hm-prof{display:flex;flex-direction:column;gap:10px;padding:14px 16px;border-radius:14px;background:#fff;border:1px solid #E3E7F0;box-shadow:0 10px 24px -16px rgba(16,24,40,.35);animation:s1q 7s infinite both}
.hm-prof .hd{display:flex;align-items:center;gap:8px}.hm-prof .hd b{font-size:13.5px}.hm-prof .hd small{margin-left:auto;color:#8A94A6;font-size:11.5px}
.hm-task{display:grid;grid-template-columns:44px 1fr 48px;align-items:center;gap:10px;font-size:12px;color:#5A6474}
.hm-task .bar{height:8px;border-radius:999px;background:#EEF1F6;overflow:hidden}.hm-task .bar i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#B4A6F8,#7C5CFA);width:var(--w);animation:s3bar 7s infinite both}
.hm-task em{font-style:normal;text-align:right;color:#1F2937;font-weight:500;animation:s3sc 7s infinite both}
.hm-tags2{display:flex;gap:6px;flex-wrap:wrap;animation:s1d 7s infinite both}.hm-tags2 span{height:22px;padding:0 8px;border-radius:999px;background:#F3EFFE;color:#6B4BD8;font-size:11.5px;display:inline-flex;align-items:center}
/* \u2014\u2014 \u52A8\u753B\u516C\u5171\uFF1A\u6BCF\u6BB5 7s \u5FAA\u73AF\uFF1B\u53EA\u5728\u5F53\u524D\u90A3\u5F20\u5361\u4E0A\u64AD\u653E \u2014\u2014 */
.hm-sc{position:absolute;inset:0;padding:28px 32px;display:flex;flex-direction:column;gap:12px;font-size:13px;color:#1F2937}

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
.hm-pick{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;padding:7px 12px;border-radius:999px;background:#EEF2FF;color:#2948B8;font-size:12.5px;font-weight:500;animation:s1d 7s infinite both}.hm-pick .i{width:14px;height:14px}`,w=`<svg class="hm-bg" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><pattern id="hmd" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.1" fill="rgba(62,99,221,.10)"/></pattern>
<radialGradient id="hmg1"><stop offset="0" stop-color="#C7D2FE" stop-opacity=".7"/><stop offset="1" stop-color="#C7D2FE" stop-opacity="0"/></radialGradient>
<radialGradient id="hmg2"><stop offset="0" stop-color="#DDD6FE" stop-opacity=".8"/><stop offset="1" stop-color="#DDD6FE" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="520" fill="url(#hmd)"/>
<circle cx="120" cy="40" r="260" fill="url(#hmg1)"/><circle cx="1120" cy="500" r="300" fill="url(#hmg2)"/>
<g fill="none" stroke="rgba(62,99,221,.18)" stroke-width="1.2"><rect x="380" y="400" width="150" height="70" rx="14"/><path d="M40 430c60-10 120 20 180-6"/><circle cx="520" cy="60" r="10"/><circle cx="560" cy="88" r="5"/></g>
</svg>`,A='<svg class="hm-cursor" viewBox="0 0 24 24"><path d="M4 3l7.5 18 2.3-7.2L21 11.5z" fill="#111827" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>',E='<svg class="i" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',F={product:()=>i("div.hm-sc.s0",{html:`
    <div class="hm-prod"><div class="hd"><span class="lg">\u5B98</span><b>\u5B98\u7F51\u667A\u80FD\u5BA2\u670D</b><span style="margin-left:auto;color:#8A94A6;font-size:12px;font-family:var(--mono,monospace)">prod-7c3d6d54</span></div>
      <div class="row"><span>\u98CE\u683C\u4E3B\u9898</span><span class="hm-th"><span class="hm-sw"><i style="background:#3E63DD"></i><i style="background:#7C5CFA"></i><i style="background:#fff;box-shadow:inset 0 0 0 1px #E3E7F0"></i><i style="background:#151922"></i></span>\u9ED8\u8BA4\u84DD\u7D2B</span></div>
      <div class="row"><span>\u9ED8\u8BA4\u8DEF\u7531\u7B56\u7565</span><span class="hm-pol">\u5747\u8861\u6A21\u5F0F \xB7 \u6210\u672C\u2014\u6548\u679C 0.5</span></div></div>
    <div class="hm-code"><b>&lt;script</b> src="https://cdn.\u2026/sia/loader.js"
  data-product="prod-7c3d6d54" data-token="pk-\u2022\u2022\u2022\u2022a3f9" async<b>&gt;&lt;/script&gt;</b></div>
    <div class="hm-ok">${E}\u5DF2\u63A5\u5165\uFF1A\u7EC4\u4EF6\u5305 v1 \xB7 31 \u4E2A\u7EC4\u4EF6 \xB7 \u8DEF\u7531 Key \u5DF2\u751F\u6210</div>`}),gen:()=>i("div.hm-sc.s2",{html:`
    <div class="hm-b">\u8BA9\u5927\u5BB6\u6295\u7968\u9009\u56E2\u5EFA\u5730\u70B9</div>
    <div class="hm-scan"><svg class="i" viewBox="0 0 24 24" style="width:18px;height:18px;color:#3E63DD"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m19.5 19.5-4.6-4.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span class="t1">\u5728\u7EC4\u4EF6\u5E93\u91CC\u627E\u5408\u9002\u7684\u7EC4\u4EF6\u2026</span><span class="t2">\u7EC4\u4EF6\u5E93\u91CC\u6CA1\u6709\u300C\u6295\u7968\u300D\u7C7B\u7EC4\u4EF6</span><span class="bar"></span></div>
    <div class="hm-gen"><svg class="i" viewBox="0 0 24 24"><path d="M12 3.5c.6 3.9 2.6 5.9 6.5 6.5-3.9.6-5.9 2.6-6.5 6.5-.6-3.9-2.6-5.9-6.5-6.5 3.9-.6 5.9-2.6 6.5-6.5z" fill="currentColor"/></svg>Qwen3.7 Max \u6B63\u5728\u751F\u6210\u901A\u7528\u7EC4\u4EF6\u300C\u6295\u7968\u300D</div>
    <div class="hm-lib"><div class="hm-mini"><i></i><i></i><i></i></div><div class="hm-mini"><i></i><i></i><i></i></div><div class="hm-mini"><i></i><i></i><i></i></div><div class="hm-mini new"><i></i><i></i><i></i><em>\u5F85\u5BA1\u6838</em></div></div>`}),profile:()=>i("div.hm-sc.s3",{html:`
    <div class="hm-prof"><div class="hd"><b>Qwen3.7 Max</b><span style="font-size:11.5px;color:#8A94A6">Qwen \xB7 1M \u4E0A\u4E0B\u6587</span><small>\xA510.62 / \xA531.86 \u6BCF\u767E\u4E07 token</small></div>
      <div class="hm-task"><span>\u5199\u4F5C</span><div class="bar"><i style="--w:78%"></i></div><em>\u5F3A</em></div>
      <div class="hm-task"><span>\u4EE3\u7801</span><div class="bar"><i style="--w:72%"></i></div><em>\u5F3A</em></div>
      <div class="hm-task"><span>\u6570\u636E</span><div class="bar"><i style="--w:92%"></i></div><em>\u5F88\u5F3A</em></div>
      <div class="hm-task"><span>\u89C4\u5212</span><div class="bar"><i style="--w:80%"></i></div><em>\u5F3A</em></div>
      <div class="hm-task"><span>\u7EC4\u4EF6</span><div class="bar"><i style="--w:91%"></i></div><em>0.91</em></div></div>
    <div class="hm-tags2"><span>\u64C5\u957F\uFF1A\u6570\u636E\u5206\u6790</span><span>\u64C5\u957F\uFF1A\u957F\u6587\u5199\u4F5C</span><span>\u652F\u6301\u6DF1\u5EA6\u601D\u8003</span></div>`}),route:()=>i("div.hm-sc.s3",{html:`
    <div class="hm-b">\u5E2E\u6211\u5199\u4E00\u4EFD\u5B63\u5EA6\u590D\u76D8\u62A5\u544A\uFF0C\u8981\u6709\u6570\u636E\u5206\u6790</div>
    <div class="hm-router"><svg class="i" viewBox="0 0 24 24"><circle cx="6" cy="18" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="6" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span>\u5747\u8861\u6A21\u5F0F \xB7 \u6309\u6A21\u578B\u753B\u50CF\u6253\u5206</span></div>
    <div class="hm-models">
      <div class="hm-m win"><div><b>Qwen3.7 Max</b><small>\u5199\u4F5C \u5F3A \xB7 \u6570\u636E \u5F88\u5F3A</small></div><div class="bar"><i style="--w:88%"></i></div><span class="sc">0.88</span></div>
      <div class="hm-m"><div><b>DeepSeek V4 Pro</b><small>\u6570\u636E \u5F88\u5F3A \xB7 \u5199\u4F5C \u4E2D\u6027</small></div><div class="bar"><i style="--w:74%"></i></div><span class="sc">0.74</span></div>
      <div class="hm-m"><div><b>Claude Haiku 5.5</b><small>\u5199\u4F5C \u5F3A \xB7 \u6210\u672C\u4F4E</small></div><div class="bar"><i style="--w:66%"></i></div><span class="sc">0.66</span></div>
      <div class="hm-m"><div><b>Llama 3.1 8B</b><small>\u901F\u5EA6\u5FEB \xB7 \u5199\u4F5C \u8F83\u5F31</small></div><div class="bar"><i style="--w:41%"></i></div><span class="sc">0.41</span></div>
    </div>
    <div class="hm-pick"><svg class="i" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>\u9009\u4E2D Qwen3.7 Max\uFF1A\u6548\u679C\u5206\u6700\u9AD8\uFF0C\u6210\u672C\u5728\u9884\u7B97\u5185</div>`})},d=[{key:"product",icon:"box",title:"\u4E00\u4E2A\u4EA7\u54C1\u4E00\u5957\u914D\u7F6E",desc:"\u4E3A\u6BCF\u4E2A\u4EA7\u54C1\u7ED1\u5B9A\u98CE\u683C\u4E3B\u9898\u548C\u9ED8\u8BA4\u8DEF\u7531\u7B56\u7565\uFF0C\u62FF\u5230\u5D4C\u5165\u4EE3\u7801\u548C\u8DEF\u7531 Key \u5C31\u80FD\u63A5\u5165",go:["\u63A5\u5165\u4EA7\u54C1","products"]},{key:"gen",icon:"spark",title:"AI \u81EA\u52A8\u751F\u6210\u7EC4\u4EF6",desc:"\u5BF9\u8BDD\u91CC\u7F3A\u5408\u9002\u7684\u4EA4\u4E92\u5361\u7247\u65F6\uFF0C\u6A21\u578B\u6309\u7528\u6237\u9700\u6C42\u751F\u6210\u7EC4\u4EF6\uFF0C\u5BA1\u6838\u540E\u4E0A\u7EBF",go:["\u8FDB\u5165\u7EC4\u4EF6\u5E93","library"]},{key:"profile",icon:"sliders",title:"\u6309\u4EFB\u52A1\u7ED9\u6A21\u578B\u753B\u50CF",desc:"\u6309\u5199\u4F5C\u3001\u4EE3\u7801\u3001\u6570\u636E\u7B49\u4EFB\u52A1\u6807\u51FA\u6BCF\u4E2A\u6A21\u578B\u7684\u80FD\u529B\uFF0C\u4EE5\u53CA\u4EF7\u683C\u548C\u4E0A\u4E0B\u6587\u957F\u5EA6",go:["\u8FDB\u5165\u6A21\u578B\u753B\u50CF","profiles"]},{key:"route",icon:"route",title:"\u667A\u80FD\u8DEF\u7531\u7B56\u7565",desc:"\u8BBE\u5B9A\u6210\u672C\u548C\u6548\u679C\u7684\u504F\u597D\uFF0C\u6BCF\u4E2A\u95EE\u9898\u81EA\u52A8\u4EA4\u7ED9\u6700\u5408\u9002\u7684\u6A21\u578B",go:["\u8FDB\u5165\u8DEF\u7531\u7B56\u7565","policies"]}];async function C(u){document.querySelector('style[data-page="home"]')?document.querySelector('style[data-page="home"]').textContent=b:document.head.append(i("style",{"data-page":"home"},b));const c=i("div.page.hm-page");u.append(c);const v=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;let s=0,l=null;const m=i("div.hm-stage"),g=i("span"),e=d.map((o,t)=>i("div.hm-pt",{role:"tab",tabindex:0,"aria-selected":"false",onclick:a=>{a.target.closest(".go")||(n(t),r())},onkeydown:a=>{a.key==="Enter"||a.key===" "?(a.preventDefault(),n(t),r()):a.key==="ArrowDown"?(a.preventDefault(),e[(t+1)%e.length].focus(),n(t+1),r()):a.key==="ArrowUp"&&(a.preventDefault(),e[(t+e.length-1)%e.length].focus(),n(t-1),r())}},[i("span.ic",{},f(o.icon)),i("span",{},[i("b",{},o.title),i("span.d",{},o.desc)]),i("button.btn.s.go",{type:"button",onclick:()=>y(o.go[1])},[o.go[0],f("right")]),i("span.bar")]));function n(o){s=(o+d.length)%d.length,e.forEach((t,a)=>{t.classList.toggle("on",a===s),t.setAttribute("aria-selected",String(a===s));const h=t.querySelector(".bar");h.style.animation="none",h.offsetWidth,h.style.animation=""}),g.textContent=d[s].title,x(m,F[d[s].key]())}const r=()=>{clearInterval(l),!v()&&(l=setInterval(()=>{c.isConnected?p.classList.contains("paused")||n(s+1):clearInterval(l)},7e3))},p=i("section.hm-hero",{html:w,onmouseenter:()=>p.classList.add("paused"),onmouseleave:()=>p.classList.remove("paused")});return p.append(i("div.hm-left",{},[i("div.hm-brand",{},[k(),i("b",{},"\u667A\u80FD\u4EA4\u4E92\u52A9\u624B")]),i("p.hm-sub",{},"\u914D\u7F6E\u4EA7\u54C1\u3001\u7EC4\u4EF6\u548C\u8DEF\u7531\u7B56\u7565\uFF0C\u8BA9\u6BCF\u6B21\u56DE\u7B54\u90FD\u7528\u5BF9\u7684\u6A21\u578B\u3001\u7ED9\u5BF9\u7684\u754C\u9762\uFF1A\u7528\u6237\u5728\u5BF9\u8BDD\u91CC\u76F4\u63A5\u70B9\u9009\u3001\u586B\u5199\u3001\u786E\u8BA4\u3002"),i("div.hm-pts",{role:"tablist","aria-label":"\u4EA7\u54C1\u4EAE\u70B9"},e)]),i("div.hm-right",{},[i("div.hm-stagehd",{},[i("i"),i("i"),i("i"),g]),m])),x(c,i("div.hm",{},p)),n(0),r(),()=>clearInterval(l)}export{C as home};
