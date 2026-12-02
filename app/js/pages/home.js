import{el as i,clear as g,I as b,go as u,logo as y}from"../core.js";const v=`
.hm-page{display:flex;flex-direction:column;justify-content:center;min-height:100%;padding-top:var(--s6);padding-bottom:var(--s6)} /* \u9996\u9875\u5185\u5BB9\u5728\u53EF\u89C6\u533A\u91CC\u5782\u76F4\u5C45\u4E2D */
.hm{width:100%;max-width:1240px;margin:0 auto}
/* \u6D45\u8272\u4E3B\u89C6\u89C9\uFF1A\u6D45\u5E95 + \u4E00\u5C42\u88C5\u9970\u56FE\uFF08\u70B9\u9635\u3001\u5149\u6655\u3001\u5361\u7247\u8F6E\u5ED3\uFF09\uFF0C\u5DE6\u6587\u5B57\u53F3\u52A8\u753B */
.hm-hero{position:relative;overflow:hidden;display:grid;grid-template-columns:minmax(320px,1fr) minmax(0,1.1fr);gap:clamp(20px,3vw,40px);align-items:center;padding:clamp(24px,3.2vw,44px);min-height:min(560px,calc(100vh - 96px));border-radius:24px;background:linear-gradient(135deg,#F7F9FF 0%,#EEF2FF 45%,#F4F0FF 100%);border:1px solid #E3E8F8}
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
.hm-right{align-self:stretch;min-height:420px;border-radius:18px;background:rgba(255,255,255,.75);border:1px solid #E3E8F8;box-shadow:0 16px 36px -24px rgba(62,99,221,.45);min-height:380px;overflow:hidden;backdrop-filter:blur(4px)}
.hm-right::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(62,99,221,.12) 1px,transparent 1px);background-size:18px 18px;mask-image:linear-gradient(180deg,#000,transparent 85%)}
.hm-right .hm-stagehd{position:relative;display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid #EEF1F7;font-size:var(--fs-12);color:var(--t3)}.hm-stagehd i{width:8px;height:8px;border-radius:50%;background:#E3E7F0}.hm-stagehd i:first-child{background:#FDA4A4}.hm-stagehd i:nth-child(2){background:#FCD34D}.hm-stagehd i:nth-child(3){background:#86EFAC}.hm-stagehd span{margin-left:6px}
.hm-stage{position:absolute;inset:41px 0 0 0}
@media (max-width:1180px){.hm-hero{grid-template-columns:1fr;min-height:0}.hm-right{min-height:400px}.hm-sub{max-width:none}}
@media (min-width:1600px){.hm-brand b{font-size:var(--fs-24)}.hm-sub{font-size:var(--fs-15)}.hm-pt{padding:14px 16px}}
@media (max-width:640px){.v1-wrap,.v3-wrap{grid-template-columns:1fr}.v4-rows .r{grid-template-columns:minmax(0,1fr) 110px}.v4-rows .ar,.v4-rows .c{display:none}}
@media (prefers-reduced-motion:reduce){.hm-sc *{animation:none!important}}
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
.hm-pick{display:inline-flex;align-items:center;gap:6px;align-self:flex-start;padding:7px 12px;border-radius:999px;background:#EEF2FF;color:#2948B8;font-size:12.5px;font-weight:500;animation:s1d 7s infinite both}.hm-pick .i{width:14px;height:14px}
/* \u2014\u2014 \u9996\u9875\u52A8\u753B\u7B2C\u4E8C\u7248\uFF1A\u6BCF\u6BB5\u4E00\u4E2A\u7ED3\u8BBA\uFF08hm-kpi\uFF09\uFF0C7 \u79D2\u4E00\u8F6E \u2014\u2014 */
.hm-kpi{display:flex;align-items:baseline;gap:8px;align-self:flex-start;padding:6px 12px;border-radius:999px;background:linear-gradient(90deg,#3E63DD,#7C5CFA);color:#fff;box-shadow:0 8px 18px -10px rgba(62,99,221,.8);animation:kpiIn 7s infinite both}
.hm-kpi b{font-size:13.5px}.hm-kpi span{font-size:11.5px;opacity:.85}
@keyframes kpiIn{0%{opacity:0;transform:translateY(-6px)}5%,100%{opacity:1;transform:none}}
/* v1 \u4E3B\u9898 */
.v1-wrap{display:grid;grid-template-columns:170px 1fr;gap:14px;align-items:center}
.v1-prods{display:flex;flex-direction:column;gap:8px}
.v1-p{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:#fff;border:1px solid #E3E7F0;font-size:12px}.v1-p b{display:block;font-size:12.5px}.v1-p small{color:#8A94A6;font-size:11px}
.v1-p .lg{width:26px;height:26px;border-radius:7px;display:grid;place-items:center;font-weight:700;color:#fff;flex:none}
.v1-p.p1 .lg{background:#3E63DD}.v1-p.p2 .lg{background:#0F9F8F}.v1-p.p3 .lg{background:#E0642B}
.v1-p.p1{animation:v1on1 7s infinite both}.v1-p.p2{animation:v1on2 7s infinite both}.v1-p.p3{animation:v1on3 7s infinite both}
@keyframes v1on1{0%,30%{border-color:#3E63DD;box-shadow:0 0 0 3px rgba(62,99,221,.15)}34%,100%{border-color:#E3E7F0;box-shadow:none}}
@keyframes v1on2{0%,32%{border-color:#E3E7F0;box-shadow:none}35%,63%{border-color:#0F9F8F;box-shadow:0 0 0 3px rgba(15,159,143,.18)}67%,100%{border-color:#E3E7F0;box-shadow:none}}
@keyframes v1on3{0%,65%{border-color:#E3E7F0;box-shadow:none}68%,97%{border-color:#E0642B;box-shadow:0 0 0 3px rgba(224,100,43,.18)}100%{border-color:#E3E7F0}}
.v1-card{padding:14px 16px;background:#fff;border:1px solid #E3E7F0;box-shadow:0 10px 24px -16px rgba(16,24,40,.35);animation:v1rad 7s infinite both}
.v1-card b{font-size:13.5px}.v1-card small{display:block;margin-top:6px;color:#8A94A6;font-size:12px}
.v1-opts{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}.v1-opts span{padding:5px 10px;border:1px solid #DDE2EC;font-size:12px;animation:v1rad2 7s infinite both}
.v1-opts .sel{animation:v1sel 7s infinite both,v1rad2 7s infinite both}
.v1-btns{display:flex;align-items:center;gap:12px;margin-top:12px}.v1-btns .acc{padding:5px 14px;color:#fff;font-size:12px;animation:v1acc 7s infinite both,v1rad2 7s infinite both}.v1-btns .sk{font-size:12px;color:#8A94A6}
@keyframes v1acc{0%,31%{background:#3E63DD}35%,64%{background:#0F9F8F}68%,97%{background:#E0642B}100%{background:#3E63DD}}
@keyframes v1sel{0%,31%{border-color:#3E63DD;background:#EEF2FF;color:#2948B8}35%,64%{border-color:#0F9F8F;background:#E6F7F4;color:#0B7468}68%,97%{border-color:#E0642B;background:#FDF0E9;color:#B4481A}100%{border-color:#3E63DD;background:#EEF2FF;color:#2948B8}}
@keyframes v1rad{0%,31%{border-radius:14px}35%,64%{border-radius:6px}68%,97%{border-radius:18px}100%{border-radius:14px}}
@keyframes v1rad2{0%,31%{border-radius:8px}35%,64%{border-radius:3px}68%,97%{border-radius:999px}100%{border-radius:8px}}
.v1-key{display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;color:#5A6474;margin-top:auto;animation:s1d 7s infinite both}.v1-key code{padding:3px 8px;border-radius:6px;background:#151922;color:#C9D1E3;font-size:11.5px}
/* v2 \u751F\u6210 */
.v2-miss{display:flex;align-items:center;gap:8px;align-self:flex-start;padding:6px 12px;border-radius:999px;background:#FFF4E5;color:#A15C00;font-size:12.5px;animation:v2a 7s infinite both}.v2-miss .dot{width:6px;height:6px;border-radius:50%;background:#F59E0B}
@keyframes v2a{0%,12%{opacity:0;transform:translateY(6px)}17%,100%{opacity:1;transform:none}}
.v2-gen{display:flex;align-items:center;gap:8px;align-self:flex-start;padding:7px 14px;border-radius:999px;color:#fff;font-size:12.5px;background:linear-gradient(90deg,#3E63DD,#7C5CFA,#3E63DD);background-size:200% 100%;animation:v2g 7s infinite both,hmShine 1.4s linear infinite}.v2-gen .i{width:15px;height:15px}
@keyframes v2g{0%,22%{opacity:0;transform:translateY(6px)}27%,42%{opacity:1;transform:none}46%,100%{opacity:0;transform:translateY(-4px);height:0;padding:0;margin:-12px 0 0}}
.v2-card{position:relative;padding:14px 16px;border-radius:14px;background:#fff;border:1.5px solid #3E63DD;box-shadow:0 0 0 4px rgba(62,99,221,.12),0 16px 30px -18px rgba(62,99,221,.6);animation:v2c 7s infinite both}
@keyframes v2c{0%,44%{opacity:0;transform:scale(.92) translateY(10px)}52%,100%{opacity:1;transform:none}}
.v2-card .t{font-size:14px;font-weight:600;margin-bottom:10px}
.v2-card .o{position:relative;display:flex;align-items:center;justify-content:space-between;height:32px;padding:0 12px;margin-top:6px;border:1px solid #E3E7F0;border-radius:8px;overflow:hidden;font-size:12.5px}
.v2-card .o i{position:absolute;left:0;top:0;bottom:0;width:0;background:#EEF2FF;z-index:0;animation:v2w 7s infinite both}.v2-card .o span,.v2-card .o em{position:relative;z-index:1;font-style:normal}.v2-card .o em{color:#2948B8;font-weight:600;animation:v2e 7s infinite both}
.v2-card .o1{animation:v2o 7s infinite both}.v2-card .o1 i{background:#DCE4FF}
@keyframes v2w{0%,58%{width:0}74%,100%{width:var(--w)}}
@keyframes v2e{0%,66%{opacity:0}74%,100%{opacity:1}}
@keyframes v2o{0%,74%{border-color:#E3E7F0}78%,100%{border-color:#3E63DD}}
.v2-card .badge{position:absolute;right:12px;top:12px;height:22px;padding:0 9px;border-radius:999px;background:#FFF4E5;color:#A15C00;border:1px solid #F5D9A8;font-size:11.5px;display:flex;align-items:center;animation:v2b 7s infinite both}
@keyframes v2b{0%,80%{opacity:0;transform:scale(.6)}86%{opacity:1;transform:scale(1.12)}90%,100%{opacity:1;transform:none}}
/* v3 \u96F7\u8FBE */
.v3-wrap{display:grid;grid-template-columns:220px 1fr;gap:16px;align-items:center;flex:1}
.v3-radar{width:220px;height:210px;overflow:visible}
.v3-radar .grid polygon,.v3-radar .grid line{fill:none;stroke:#DDE2EC;stroke-width:1}
.v3-radar text{font-size:11px;fill:#5A6474;text-anchor:middle}
.v3-radar .pa{fill:rgba(62,99,221,.18);stroke:#3E63DD;stroke-width:2;transform-origin:0 0;animation:v3a 7s infinite both}
.v3-radar .pb{fill:rgba(124,92,250,.16);stroke:#7C5CFA;stroke-width:2;stroke-dasharray:4 3;transform-origin:0 0;animation:v3b 7s infinite both}
@keyframes v3a{0%,8%{transform:scale(0);opacity:0}24%,100%{transform:scale(1);opacity:1}}
@keyframes v3b{0%,34%{transform:scale(0);opacity:0}50%,100%{transform:scale(1);opacity:1}}
.v3-legend{display:flex;flex-direction:column;gap:10px}
.v3-legend .m{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:10px;background:#fff;border:1px solid #E3E7F0}.v3-legend .m b{display:block;font-size:12.5px}.v3-legend .m small{color:#8A94A6;font-size:11px}
.v3-legend .m i{width:12px;height:12px;border-radius:3px;flex:none}.v3-legend .ma i{background:#3E63DD}.v3-legend .mb i{background:#7C5CFA}
.v3-legend .ma{animation:v3la 7s infinite both}.v3-legend .mb{animation:v3lb 7s infinite both}
@keyframes v3la{0%,12%{opacity:0;transform:translateX(8px)}22%,100%{opacity:1;transform:none}}
@keyframes v3lb{0%,38%{opacity:0;transform:translateX(8px)}48%,100%{opacity:1;transform:none}}
.v3-note{padding:9px 12px;border-radius:10px;background:#EEF2FF;color:#2948B8;font-size:12.5px;font-weight:500;line-height:1.6;animation:s1d 7s infinite both}
/* v4 \u8DEF\u7531 */
.v4-rows{display:flex;flex-direction:column;gap:10px}
.v4-rows .r{display:grid;grid-template-columns:minmax(0,1fr) 44px 128px 64px;align-items:center;gap:8px}
.v4-rows .q{padding:8px 12px;border-radius:12px 12px 4px 12px;background:#3E63DD;color:#fff;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.v4-rows .ar{height:2px;background:linear-gradient(90deg,#B9C6F2,#3E63DD);position:relative}.v4-rows .ar::after{content:"";position:absolute;right:-1px;top:-4px;border:5px solid transparent;border-left-color:#3E63DD}
.v4-rows .m{padding:7px 10px;border-radius:9px;background:#fff;border:1px solid #3E63DD;color:#2948B8;font-size:12.5px;font-weight:600;text-align:center}
.v4-rows .c{font:600 12px/1 var(--mono,ui-monospace,monospace);color:#167A45;text-align:right}
.v4-rows .r1>*{animation:v4r1 7s infinite both}.v4-rows .r2>*{animation:v4r2 7s infinite both}.v4-rows .r3>*{animation:v4r3 7s infinite both}
.v4-rows .r>.q{animation-delay:0s}
@keyframes v4r1{0%,6%{opacity:0;transform:translateX(-8px)}14%,100%{opacity:1;transform:none}}
@keyframes v4r2{0%,22%{opacity:0;transform:translateX(-8px)}30%,100%{opacity:1;transform:none}}
@keyframes v4r3{0%,38%{opacity:0;transform:translateX(-8px)}46%,100%{opacity:1;transform:none}}
.v4-res{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:auto;animation:v4res 7s infinite both}
.v4-res>div{padding:12px 14px;border-radius:12px;background:#fff;border:1px solid #E3E7F0;box-shadow:0 10px 24px -18px rgba(16,24,40,.4)}
.v4-res b{display:block;font-size:26px;line-height:1.1;color:#167A45;letter-spacing:-.01em}.v4-res>div+div b{color:#2948B8}.v4-res span{font-size:11.5px;color:#5A6474}
@keyframes v4res{0%,56%{opacity:0;transform:translateY(10px)}64%,100%{opacity:1;transform:none}}
`,k=`<svg class="hm-bg" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><pattern id="hmd" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.1" fill="rgba(62,99,221,.10)"/></pattern>
<radialGradient id="hmg1"><stop offset="0" stop-color="#C7D2FE" stop-opacity=".7"/><stop offset="1" stop-color="#C7D2FE" stop-opacity="0"/></radialGradient>
<radialGradient id="hmg2"><stop offset="0" stop-color="#DDD6FE" stop-opacity=".8"/><stop offset="1" stop-color="#DDD6FE" stop-opacity="0"/></radialGradient></defs>
<rect width="1200" height="520" fill="url(#hmd)"/>
<circle cx="120" cy="40" r="260" fill="url(#hmg1)"/><circle cx="1120" cy="500" r="300" fill="url(#hmg2)"/>
<g fill="none" stroke="rgba(62,99,221,.18)" stroke-width="1.2"><rect x="380" y="400" width="150" height="70" rx="14"/><path d="M40 430c60-10 120 20 180-6"/><circle cx="520" cy="60" r="10"/><circle cx="560" cy="88" r="5"/></g>
</svg>`,F='<svg class="hm-cursor" viewBox="0 0 24 24"><path d="M4 3l7.5 18 2.3-7.2L21 11.5z" fill="#111827" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>',D='<svg class="i" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',w={product:()=>i("div.hm-sc.v1",{html:`
    <div class="hm-kpi"><b>\u4E00\u5957\u7EC4\u4EF6</b><span>\u6BCF\u4E2A\u4EA7\u54C1\u7528\u81EA\u5DF1\u7684\u98CE\u683C\u4E3B\u9898</span></div>
    <div class="v1-wrap">
      <div class="v1-prods">
        <div class="v1-p p1"><span class="lg">\u5B98</span><div><b>\u5B98\u7F51\u667A\u80FD\u5BA2\u670D</b><small>\u9ED8\u8BA4\u84DD\u7D2B</small></div></div>
        <div class="v1-p p2"><span class="lg">\u7535</span><div><b>\u7535\u5546\u5BFC\u8D2D\u52A9\u624B</b><small>Harbor \u84DD</small></div></div>
        <div class="v1-p p3"><span class="lg">\u552E</span><div><b>\u552E\u540E\u670D\u52A1\u53F0</b><small>\u6D3B\u529B\u6A59</small></div></div>
      </div>
      <div class="v1-card"><b>\u5148\u4E86\u89E3\u4E24\u70B9\uFF0C\u597D\u7ED9\u4F60\u63A8\u8350</b><small>\u56E2\u961F\u89C4\u6A21</small>
        <div class="v1-opts"><span>10 \u4EBA\u4EE5\u5185</span><span class="sel">10\u201350 \u4EBA</span><span>50 \u4EBA\u4EE5\u4E0A</span></div>
        <div class="v1-btns"><span class="acc">\u786E\u8BA4</span><span class="sk">\u8DF3\u8FC7</span></div></div>
    </div>
    <div class="v1-key"><span>\u63A5\u5165\u540E\u62FF\u5230</span><code>\u5D4C\u5165\u4EE3\u7801</code><code>\u540E\u7AEF\u4EE3\u7801</code><code>\u8DEF\u7531 Key</code></div>`}),gen:()=>i("div.hm-sc.v2",{html:`
    <div class="hm-kpi"><b>\u7F3A\u7EC4\u4EF6\u65F6\u81EA\u52A8\u751F\u6210</b><span>\u5BA1\u6838\u540E\u4E0A\u7EBF</span></div>
    <div class="hm-b">\u8BA9\u5927\u5BB6\u6295\u7968\u9009\u56E2\u5EFA\u5730\u70B9</div>
    <div class="v2-miss"><span class="dot"></span>\u7EC4\u4EF6\u5E93\u91CC\u6CA1\u6709\u300C\u6295\u7968\u300D\u7C7B\u7EC4\u4EF6</div>
    <div class="v2-gen"><svg class="i" viewBox="0 0 24 24"><path d="M12 3.5c.6 3.9 2.6 5.9 6.5 6.5-3.9.6-5.9 2.6-6.5 6.5-.6-3.9-2.6-5.9-6.5-6.5 3.9-.6 5.9-2.6 6.5-6.5z" fill="currentColor"/></svg>Qwen3.7 Max \u6B63\u5728\u751F\u6210\u2026</div>
    <div class="v2-card"><div class="t">\u56E2\u5EFA\u5730\u70B9\u6295\u4E00\u7968</div>
      <div class="o o1"><span>\u90CA\u5916\u9732\u8425</span><i style="--w:62%"></i><em>62%</em></div>
      <div class="o o2"><span>\u57CE\u5E02\u5BC6\u5BA4</span><i style="--w:25%"></i><em>25%</em></div>
      <div class="o o3"><span>\u6E29\u6CC9\u5C71\u5E84</span><i style="--w:13%"></i><em>13%</em></div>
      <span class="badge">\u65B0\u7EC4\u4EF6 \xB7 \u5F85\u5BA1\u6838</span></div>`}),profile:()=>i("div.hm-sc.v3",{html:`
    <div class="hm-kpi"><b>\u6309\u4EFB\u52A1\u770B\u5F3A\u5F31</b><span>\u4EF7\u683C\u3001\u4E0A\u4E0B\u6587\u4E00\u8D77\u6BD4</span></div>
    <div class="v3-wrap">
      <svg class="v3-radar" viewBox="-110 -105 220 210">
        <g class="grid">${[1,.66,.33].map(a=>`<polygon points="${[0,1,2,3,4].map(o=>{const e=-Math.PI/2+o*2*Math.PI/5;return`${(Math.cos(e)*80*a).toFixed(1)},${(Math.sin(e)*80*a).toFixed(1)}`}).join(" ")}"/>`).join("")}
          ${[0,1,2,3,4].map(a=>{const o=-Math.PI/2+a*2*Math.PI/5;return`<line x1="0" y1="0" x2="${(Math.cos(o)*80).toFixed(1)}" y2="${(Math.sin(o)*80).toFixed(1)}"/>`}).join("")}</g>
        ${["\u5199\u4F5C","\u4EE3\u7801","\u6570\u636E","\u89C4\u5212","\u7EC4\u4EF6"].map((a,o)=>{const e=-Math.PI/2+o*2*Math.PI/5;return`<text x="${(Math.cos(e)*98).toFixed(1)}" y="${(Math.sin(e)*98+4).toFixed(1)}">${a}</text>`}).join("")}
        <polygon class="pa" points="${[.78,.72,.95,.8,.91].map((a,o)=>{const e=-Math.PI/2+o*2*Math.PI/5;return`${(Math.cos(e)*80*a).toFixed(1)},${(Math.sin(e)*80*a).toFixed(1)}`}).join(" ")}"/>
        <polygon class="pb" points="${[.92,.55,.5,.6,.8].map((a,o)=>{const e=-Math.PI/2+o*2*Math.PI/5;return`${(Math.cos(e)*80*a).toFixed(1)},${(Math.sin(e)*80*a).toFixed(1)}`}).join(" ")}"/>
      </svg>
      <div class="v3-legend">
        <div class="m ma"><i></i><div><b>Qwen3.7 Max</b><small>\u6570\u636E\u5F88\u5F3A \xB7 \xA510.62 / \u767E\u4E07 token</small></div></div>
        <div class="m mb"><i></i><div><b>Claude Haiku 5.5</b><small>\u5199\u4F5C\u5F88\u5F3A \xB7 \xA50.72 / \u767E\u4E07 token</small></div></div>
        <div class="v3-note">\u5199\u62A5\u544A\u9009 Haiku \u66F4\u7701\uFF0C\u505A\u6570\u636E\u5206\u6790\u9009 Qwen3.7 Max</div>
      </div>
    </div>`}),route:()=>i("div.hm-sc.v4",{html:`
    <div class="hm-kpi"><b>\u6BCF\u4E2A\u95EE\u9898\u9009\u5BF9\u6A21\u578B</b><span>\u5747\u8861\u6A21\u5F0F \xB7 \u6210\u672C\u2014\u6548\u679C 0.5</span></div>
    <div class="v4-rows">
      <div class="r r1"><span class="q">\u4F60\u597D\uFF0C\u5728\u5417\uFF1F</span><span class="ar"></span><span class="m">Llama 3.1 8B</span><span class="c">\xA50.0004</span></div>
      <div class="r r2"><span class="q">\u628A\u8FD9\u6BB5 Python \u6539\u6210\u5F02\u6B65</span><span class="ar"></span><span class="m">Kimi K2.7 Code</span><span class="c">\xA50.02</span></div>
      <div class="r r3"><span class="q">\u5206\u6790\u4E0A\u5B63\u5EA6\u5404\u6E20\u9053\u7684\u8F6C\u5316</span><span class="ar"></span><span class="m">Qwen3.7 Max</span><span class="c">\xA50.08</span></div>
    </div>
    <div class="v4-res"><div><b>\u221262%</b><span>\u6210\u672C\uFF08\u5BF9\u6BD4\u5168\u7528\u6700\u5F3A\u6A21\u578B\uFF09</span></div><div><b>0.86</b><span>\u5E73\u5747\u6548\u679C\u5206\uFF0C\u57FA\u672C\u4E0D\u964D</span></div></div>`})},x=[{key:"product",icon:"box",title:"\u4E00\u4E2A\u4EA7\u54C1\u4E00\u5957\u914D\u7F6E",desc:"\u4E3A\u6BCF\u4E2A\u4EA7\u54C1\u7ED1\u5B9A\u98CE\u683C\u4E3B\u9898\u548C\u9ED8\u8BA4\u8DEF\u7531\u7B56\u7565\uFF0C\u62FF\u5230\u5D4C\u5165\u4EE3\u7801\u548C\u8DEF\u7531 Key \u5C31\u80FD\u63A5\u5165",go:["\u63A5\u5165\u4EA7\u54C1","products"]},{key:"gen",icon:"spark",title:"AI \u81EA\u52A8\u751F\u6210\u7EC4\u4EF6",desc:"\u5BF9\u8BDD\u91CC\u7F3A\u5408\u9002\u7684\u4EA4\u4E92\u5361\u7247\u65F6\uFF0C\u6A21\u578B\u6309\u7528\u6237\u9700\u6C42\u751F\u6210\u7EC4\u4EF6\uFF0C\u5BA1\u6838\u540E\u4E0A\u7EBF",go:["\u8FDB\u5165\u7EC4\u4EF6\u5E93","library"]},{key:"profile",icon:"sliders",title:"\u6309\u4EFB\u52A1\u7ED9\u6A21\u578B\u753B\u50CF",desc:"\u6309\u5199\u4F5C\u3001\u4EE3\u7801\u3001\u6570\u636E\u7B49\u4EFB\u52A1\u6807\u51FA\u6BCF\u4E2A\u6A21\u578B\u7684\u80FD\u529B\uFF0C\u4EE5\u53CA\u4EF7\u683C\u548C\u4E0A\u4E0B\u6587\u957F\u5EA6",go:["\u8FDB\u5165\u6A21\u578B\u753B\u50CF","profiles"]},{key:"route",icon:"route",title:"\u667A\u80FD\u8DEF\u7531\u7B56\u7565",desc:"\u8BBE\u5B9A\u6210\u672C\u548C\u6548\u679C\u7684\u504F\u597D\uFF0C\u6BCF\u4E2A\u95EE\u9898\u81EA\u52A8\u4EA4\u7ED9\u6700\u5408\u9002\u7684\u6A21\u578B",go:["\u8FDB\u5165\u8DEF\u7531\u7B56\u7565","policies"]}];async function z(a){document.querySelector('style[data-page="home"]')?document.querySelector('style[data-page="home"]').textContent=v:document.head.append(i("style",{"data-page":"home"},v));const o=i("div.page.hm-page");a.append(o);const e=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;let p=0,m=null;const h=i("div.hm-stage"),f=i("span"),r=x.map((s,t)=>i("div.hm-pt",{role:"tab",tabindex:0,"aria-selected":"false",onclick:n=>{n.target.closest(".go")||(d(t),l())},onkeydown:n=>{n.key==="Enter"||n.key===" "?(n.preventDefault(),d(t),l()):n.key==="ArrowDown"?(n.preventDefault(),r[(t+1)%r.length].focus(),d(t+1),l()):n.key==="ArrowUp"&&(n.preventDefault(),r[(t+r.length-1)%r.length].focus(),d(t-1),l())}},[i("span.ic",{},b(s.icon)),i("span",{},[i("b",{},s.title),i("span.d",{},s.desc)]),i("button.btn.s.go",{type:"button",onclick:()=>u(s.go[1])},[s.go[0],b("right")])]));function d(s){p=(s+x.length)%x.length,r.forEach((t,n)=>{t.classList.toggle("on",n===p),t.setAttribute("aria-selected",String(n===p))}),f.textContent=x[p].title,g(h,w[x[p].key]())}const l=()=>{clearInterval(m),!e()&&(m=setInterval(()=>{o.isConnected?c.classList.contains("paused")||d(p+1):clearInterval(m)},7e3))},c=i("section.hm-hero",{html:k,onmouseenter:()=>c.classList.add("paused"),onmouseleave:()=>c.classList.remove("paused")});return c.append(i("div.hm-left",{},[i("div.hm-brand",{},[y(),i("b",{},"\u667A\u80FD\u4EA4\u4E92\u52A9\u624B")]),i("p.hm-sub",{},"\u914D\u7F6E\u4EA7\u54C1\u3001\u7EC4\u4EF6\u548C\u8DEF\u7531\u7B56\u7565\uFF0C\u8BA9\u6BCF\u6B21\u56DE\u7B54\u90FD\u7528\u5BF9\u7684\u6A21\u578B\u3001\u7ED9\u5BF9\u7684\u754C\u9762\uFF1A\u7528\u6237\u5728\u5BF9\u8BDD\u91CC\u76F4\u63A5\u70B9\u9009\u3001\u586B\u5199\u3001\u786E\u8BA4\u3002"),i("div.hm-pts",{role:"tablist","aria-label":"\u4EA7\u54C1\u4EAE\u70B9"},r)]),i("div.hm-right",{},[i("div.hm-stagehd",{},[i("i"),i("i"),i("i"),f]),h])),g(o,i("div.hm",{},c)),d(0),l(),()=>clearInterval(m)}export{z as home};
