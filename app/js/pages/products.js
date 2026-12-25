import{setCurProduct as W,curProductId as Se,settingsTabs as Ie,api as I,siteUrl as Z,el as e,clear as w,I as $,head as X,crumbs as ee,seg as ue,table as me,empty as Ae,loading as ge,loadingTable as Ke,failed as te,toast as P,dialog as oe,confirm as M,busy as D,copyText as G,fullTime as V,go as Y,n0 as Ce,st as ne,tag as Pe,state as N,guardLeave as Oe,tabs as fe}from"../core.js?v=mx8rdqrp-317";import{renderInstance as ae}from"../cards.js?v=mx8rdqrp-317";const Le=`
.shell:has(>.view>.agent-detail){min-width:0}
.agent-detail{container-type:inline-size}
.agent-detail-crumb{margin-bottom:var(--s3)}
.agent-detail-identity{display:flex;align-items:center;gap:var(--s3);min-width:0}
.agent-detail-identity h1{overflow-wrap:anywhere}
.agent-detail-title,.agent-detail-actions,.agent-detail-id{display:flex;align-items:center;gap:var(--s2);flex-wrap:wrap}
.agent-detail-id{color:var(--t3);font-size:var(--fs-13)}
.agent-detail-tabs>.tabs{flex-wrap:wrap;column-gap:var(--s6)}
.agent-detail-card{min-width:0}
.agent-detail-card h2{font-size:var(--fs-15);margin:0 0 var(--s3)}
.agent-detail-card p{margin:0 0 var(--s3);color:var(--t2)}
.agent-detail-header>.head{margin-bottom:var(--s3)}
.agent-detail-meta{display:flex;flex-wrap:wrap;gap:var(--s2) var(--s8);margin:0 0 var(--s4);font-size:var(--fs-13)}
.agent-detail-meta>div{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s2)}
.agent-detail-meta dt{color:var(--t3)}
.agent-detail-meta dd{margin:0;min-width:0;overflow-wrap:anywhere;font-weight:500}
.agent-access-drawer-body{display:grid;gap:var(--s4)}
.agent-list-pagination{display:flex;align-items:center;justify-content:flex-end;gap:var(--s2);flex-wrap:wrap}
.agent-list-pagination [role=status]{min-width:64px;text-align:center;font-variant-numeric:tabular-nums}
.agent-access-card{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:var(--s3);padding:var(--s3) var(--s4);border:1px solid var(--line);border-radius:var(--r-md);background:var(--panel)}
.agent-access-card .agent-detail-identity{gap:var(--s4)}
.agent-access-card .agent-component-mark{display:grid;place-items:center;flex:none;width:44px;height:44px;border-radius:var(--r-md);background:linear-gradient(145deg,var(--blue),var(--violet));color:var(--t-inv)}
.agent-access-card .agent-component-mark>.i{width:27px;height:27px}
.agent-access-card .agent-component-identity-text{min-width:0;padding-left:var(--s4);border-left:1px solid var(--line)}
.agent-access-card .agent-detail-title b{overflow-wrap:anywhere;font-size:var(--fs-15)}
.agent-access-card .agent-component-id{display:flex;align-items:center;flex-wrap:wrap;gap:0 var(--s2);color:var(--t3);font-size:var(--fs-12)}
.agent-access-card .agent-component-status{display:grid;justify-items:start;gap:var(--s1)}
.agent-access-card .agent-component-status small{font-size:var(--fs-12);color:var(--t3)}
@media(max-width:490px){.agent-access-card{grid-template-columns:minmax(0,1fr)}.agent-access-card .agent-component-status{grid-auto-flow:column;justify-content:start;align-items:center;column-gap:var(--s2)}}
.agent-test-summary{display:grid;gap:var(--s1);margin-bottom:var(--s3)}
.agent-test-list{display:grid;margin:0;padding:0;list-style:none}
.agent-test-list li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:var(--s1) var(--s3);align-items:center;padding:var(--s2) 0;border-top:1px solid var(--line)}
.agent-test-list li small{grid-column:1/-1;color:var(--t3);overflow-wrap:anywhere}
.agent-route-guide .help{margin-bottom:var(--s2)}
.agent-component-access{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--s4);min-width:0}
.agent-access-drawer-body{grid-template-columns:minmax(0,1fr)}
.access-intro b{font-size:var(--fs-15)}
.access-intro p,.access-note,.access-meta{color:var(--t3);font-size:var(--fs-12);margin:5px 0 0;line-height:1.7}
.access-modes,.access-formats,.access-actions,.access-note{display:flex;gap:6px;align-items:center}
.access-modes{padding:4px;background:var(--soft);border-radius:var(--r-md)}
.access-modes button,.access-formats button{display:flex;align-items:center;justify-content:center;gap:6px;border:0;border-radius:var(--rc);background:transparent;color:var(--t2);cursor:pointer;font:inherit;font-weight:500;padding:7px 10px}
.access-modes button{flex:1;padding:10px 2px}
.access-modes button[aria-selected=true]{background:var(--panel);box-shadow:0 1px 5px #28376520;color:var(--blue-a)}
.access-formats{flex-wrap:wrap;margin:0 0 12px;font-size:var(--fs-12)}
.access-formats button[aria-pressed=true]{background:var(--blue-w);color:var(--blue-a)}
.access-modes button:hover,.access-formats button:hover{color:var(--blue)}
.access-note{align-items:flex-start;margin-top:16px;border-top:1px solid var(--line);padding-top:12px}
.access-note .i{color:var(--blue);margin-top:2px;flex:none}
.access-meta{margin-top:15px}
.access-actions{justify-content:flex-end}
.access-snippet .code{margin:0;line-height:1.6}
@media(max-width:480px){.access-modes button{font-size:12px;gap:1px}.access-actions .btn{padding:0 6px}.access-modes .i{display:none}}
.agent-component-access .agent-access-section{min-width:0;padding:var(--s4);border:1px solid var(--line);border-radius:var(--r);background:var(--panel)}
.agent-component-access .agent-access-heading{display:flex;gap:var(--s3);align-items:flex-start;margin:0 0 var(--s3)}
.agent-access-heading>.i{width:18px;height:18px;color:var(--blue);margin-top:2px}
.agent-access-heading h2{margin:0;font-size:var(--fs-15);line-height:1.5}
.agent-access-heading p{margin:var(--s1) 0 0;color:var(--t3);font-size:var(--fs-12)}
.agent-access-controls{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:var(--s2)}
.agent-access-controls>.tabs{gap:var(--s2);margin:0;border:0}
.agent-access-controls .tabs button{justify-content:center;min-width:84px;height:var(--h-md);margin:0;padding:0 var(--s3);border:1px solid var(--line2);border-radius:var(--rc);background:var(--panel)}
.agent-access-controls .tabs button:hover{background:var(--soft);border-color:var(--line3)}
.agent-access-controls .tabs button.on{background:var(--blue-w);border-color:var(--blue);color:var(--blue-a)}
.agent-access-controls .tabs button:focus-visible{outline:none;box-shadow:var(--ring)}
.agent-access-panels{display:grid;gap:var(--s4);min-width:0}
.agent-component-access .pp-cb>.code{background:var(--soft);color:var(--t2);border:1px solid var(--line);border-radius:var(--rc);padding:42px var(--s3) var(--s3);white-space:pre-wrap;word-break:normal;overflow-wrap:anywhere}
.agent-component-access .pp-cbtn{display:inline-flex;width:auto;padding:0 8px;gap:4px;align-items:center;background:var(--panel);color:var(--t2);border:1px solid var(--line2)}
.agent-component-access .pp-cbtn:hover{background:var(--hover);color:var(--t1)}
.pd-access>.pd-sec:first-child{margin-top:0}
.pd-access .pd-h>.dh{margin:0;font-size:var(--fs-15);font-weight:600;color:var(--t1)}
.pd-access .pd-key-table{margin:0;border:1px solid var(--line);border-radius:var(--rc)}
.pd-key-table .t th{background:var(--soft)}
.pd-key-table .t tbody tr:last-child td{border-bottom:0}
.pd-key-actions{display:flex;gap:var(--s1);justify-content:flex-end}
.pd-key-table .pd-key-delete:hover{color:var(--red);background:var(--red-w)}
.pd-key-data{display:grid;gap:var(--s3)}
.pd-key-data dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:var(--s2) var(--s4);margin:0}
.pd-key-data dt{color:var(--t3)}
.pd-key-data dd{margin:0;overflow-wrap:anywhere}
@container(max-width:500px){.agent-detail-tabs>.tabs{column-gap:var(--s3)}.agent-detail-header>.head{flex-wrap:wrap}}
.agent-new-form{display:grid;gap:24px}
.agent-new-fields{display:grid;grid-template-columns:minmax(90px,108px) minmax(0,1fr);column-gap:12px;row-gap:16px;align-items:start}
.agent-new-fields>label,.agent-new-fields>.lb{padding-top:8px;font-weight:600}
.agent-new-fields .in{display:block;width:100%;min-height:36px}
.agent-new-fields .help:empty{display:none}
.agent-new-upload{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;width:100%;min-height:112px;padding:14px;border:1px dashed var(--line2);border-radius:var(--rc);background:var(--soft);color:var(--t2);cursor:pointer}
.agent-new-upload:hover{border-color:var(--blue);background:var(--blue-w)}
.agent-new-upload>.i{width:24px;height:24px;margin-bottom:5px;color:var(--t3)}
.agent-new-upload small{font-size:var(--fs-12);color:var(--t3)}
.agent-new-logo-actions{margin-top:6px}
.agent-new-defaults{display:grid;gap:8px}
.agent-summary{display:flex;align-items:center;gap:14px;padding:14px var(--s4);border-radius:var(--rc);background:var(--soft)}
.agent-summary>.i{width:24px;height:24px;color:var(--t2)}
.agent-new-default .grow{display:grid;gap:2px}
.agent-new-default p{margin:0;color:var(--t3);font-size:var(--fs-12)}
.agent-new-badge{flex:none;padding:2px 8px;border-radius:var(--r-pill);background:var(--green-w);color:var(--green);font-size:var(--fs-12);font-weight:600}
@media(max-width:420px){.agent-new-fields{grid-template-columns:minmax(0,1fr);row-gap:8px}.agent-new-fields>label,.agent-new-fields>.lb{padding-top:0}.agent-new-fields>div+span{margin-top:8px}.agent-summary{gap:var(--s2);padding:var(--s3)}}
.pp-det>summary{list-style:none;display:flex;align-items:center;gap:6px;cursor:pointer;font-size:var(--fs-13);color:var(--t2);width:max-content}.pp-det>summary:hover{color:var(--t1)}.pp-det>summary::-webkit-details-marker{display:none}
.pp-det>summary::before{content:"";width:14px;height:14px;flex:none;background:currentColor;opacity:.7;transition:transform var(--d2) var(--ease);-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m9.5 6.5 5.5 5.5-5.5 5.5'/%3E%3C/svg%3E") center/14px no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m9.5 6.5 5.5 5.5-5.5 5.5'/%3E%3C/svg%3E") center/14px no-repeat}
.pp-det[open]>summary::before{transform:rotate(90deg)}.pp-det[open]>summary{margin-bottom:var(--s2)} /* C-1431\uFF1A\u63A5\u5165\u62BD\u5C49\u7684\u6298\u53E0\u4E5F\u7528 chevron\uFF0C\u4E0D\u7528\u539F\u751F\u4E09\u89D2 */
.pp-logo{flex:none;border-radius:7px;object-fit:cover;background:#fff;box-shadow:0 0 0 1px var(--line)}.pp-logo.ph{display:inline-grid;place-items:center;background:var(--blue-w);color:var(--blue-a);font-weight:600;box-shadow:none}
.pd-logo{display:flex;align-items:center;gap:14px}.pd-logo .pp-logo{border-radius:12px}.pd-logob{display:flex;flex-direction:column;gap:4px}
.pp-tcell .th-sws,.pd-theme .th-sws{position:relative;display:inline-flex;flex:none;height:16px;border-radius:4px;overflow:hidden}.pp-tcell .th-sws::after,.pd-theme .th-sws::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(16,24,40,.12)}.pp-tcell .th-sws i,.pd-theme .th-sws i{width:10px;height:100%}.pp-tcell .th-sws i:first-child,.pd-theme .th-sws i:first-child{width:18px}
.pp-tcell{display:inline-flex;align-items:center;gap:8px}.pp-libl{display:inline-flex;align-items:center;gap:2px;padding:2px 6px;margin-left:-6px;border:0;border-radius:6px;background:none;font:inherit;color:var(--t2);cursor:pointer}.pp-libl b{color:var(--t1)}.pp-libl:hover{background:var(--hover);color:var(--blue-a)}.pp-libl .i{width:14px;height:14px}
.pd-themes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}.pd-theme{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;background:var(--panel);font:inherit;font-size:var(--fs-13);text-align:left;cursor:pointer;color:var(--t1)}.pd-theme .xs{margin-left:auto}.pd-theme.on{border-color:var(--blue);background:var(--blue-w)}
.pd-meta{display:flex;gap:12px;margin:0 0 4px;font-size:var(--fs-12);color:var(--t3)}.pd-access{margin-top:0}.pd-access>.card{box-shadow:none;border:0;padding:0}.pd-access>.card>.ch{display:none}
.pd-h{display:flex;align-items:center;gap:6px;margin-bottom:10px;min-height:28px}.pd-h>.sp{flex:1}.pd-i{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;color:var(--t3);cursor:help;align-self:center}.pd-i .i{width:15px;height:15px;display:block}
.pd-h>b.dh{margin:0!important;line-height:28px!important;display:block!important}.pd-sec+.pd-sec{margin-top:24px}.pp-cb{position:relative}.pp-cb>.code{margin:0;padding-right:44px}.pp-cbtn{position:absolute;top:8px;right:8px;background:rgba(255,255,255,.08);color:#C9D1DC;border:0}.pp-cbtn:hover{background:rgba(255,255,255,.16);color:#fff}
.pd-kempty{border:1px dashed var(--line);border-radius:8px;padding:18px;text-align:center;color:var(--t3);font-size:var(--fs-13,13px)}.pd-ktab{width:100%}.pd-ktab td,.pd-ktab th{padding:10px 8px;text-align:left;vertical-align:middle}.pd-ktab td.nw{white-space:nowrap}.pd-ktab td.nw .btn+.btn{margin-left:4px}
.pd-keys{display:flex;flex-direction:column;gap:8px}.pd-add{display:flex;align-items:center;gap:8px;margin:12px 0 16px;flex-wrap:wrap}.pd-add :is(select,.sel-trig){min-width:200px}
tr.pp-new td{animation:pp-flash 2s ease}@keyframes pp-flash{0%{background:var(--blue-w)}100%{background:transparent}}
.pp-bundle{display:flex;align-items:center;gap:12px;padding:12px 14px;border:1px solid var(--line);border-radius:10px;background:var(--soft)}.pp-bundle .sp{flex:1}.pp-bundle .help{margin-top:2px}
.pp-test:empty{display:none}.pp-test{margin-top:10px}.pp-tres{border:1px solid var(--green-b);border-radius:10px;background:var(--green-w);padding:10px 14px}.pp-tres.bad{border-color:var(--red-b);background:var(--red-w)}
.pp-thead{display:flex;align-items:center;gap:8px;margin-bottom:6px}.pp-thead .i{width:16px;height:16px;color:var(--green)}.pp-tres.bad .pp-thead .i{color:var(--red)}.pp-thead .sm{margin-left:auto}
.pp-tsteps{margin:0;padding:0;list-style:none}.pp-tsteps li{display:grid;grid-template-columns:20px 110px minmax(0,1fr) auto;gap:8px;align-items:center;padding:4px 0;font-size:var(--fs-13)}
.pp-tdot{width:18px;height:18px;border-radius:50%;display:grid;place-items:center;background:var(--green);color:#fff;font-size:var(--fs-12)}.pp-tdot .i{width:11px;height:11px}.no .pp-tdot{background:var(--red)}.skip .pp-tdot{background:var(--line2)}
.pp-blog{margin:6px 0 0;padding:0;list-style:none}.pp-blog li{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:8px;padding:4px 0;font-size:var(--fs-13);border-top:1px solid var(--line)}.pp-blog li:first-child{border-top:0}
.pp-ptrig{display:flex;align-items:center;gap:10px;width:440px;max-width:100%;min-height:52px;padding:8px 12px 8px 8px;border:1px solid var(--line2);border-radius:12px;background:var(--panel);font:inherit;text-align:left;cursor:pointer;color:var(--t1)}
.pp-ptrig:hover,.pp-ptrig.open{border-color:var(--blue-b);background:#FAFBFF}.pp-ptrig>.i{width:16px;height:16px;color:var(--t3);margin-left:auto;flex:none}
.pp-pav{width:32px;height:32px;border-radius:9px;flex:none;display:grid;place-items:center;background:var(--blue-w);color:var(--blue-a)}.pp-pav .i{width:16px;height:16px}.pp-pav.m{background:#F2EEFD;color:var(--violet-t)}.pp-pav.empty{background:#EEF1F6;color:var(--t3)}
.pp-pt{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.pp-pt .n{display:flex;align-items:center;gap:6px;font-size:var(--fs-14);font-weight:600}.pp-pt>span:not(.n){font-size:var(--fs-12);color:var(--t3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pp-pg{height:20px;padding:0 6px;border-radius:5px;background:#F1F3F7;color:#5A6474;font-size:var(--fs-12);font-weight:400;display:inline-flex;align-items:center}
.pp-pop{position:fixed;z-index:80;max-height:min(480px,calc(100vh - 80px));overflow:auto;padding:6px;background:#fff;border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 32px rgba(16,24,40,.14)}
.pp-ph{display:flex;justify-content:space-between;padding:10px 8px 4px;font-size:var(--fs-12);color:var(--t3)}
.pp-popt{display:flex;align-items:center;gap:10px;width:100%;padding:8px;border:0;border-radius:8px;background:none;font:inherit;text-align:left;cursor:pointer;color:var(--t1)}
.pp-popt:hover,.pp-popt:focus-visible{background:#F4F6FA;outline:none}.pp-popt.on{background:var(--blue-w)}.pp-popt>.i{width:16px;height:16px;color:var(--blue);flex:none}
.pp-pf{color:var(--t4)!important}
.pp-entry{display:inline-flex;gap:4px;padding:4px;margin:0 0 var(--s4);border-radius:10px;background:var(--sunken)}
.pp-entry button{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 14px;border:0;border-radius:7px;background:none;font:inherit;font-size:var(--fs-14);color:var(--t2);cursor:pointer}
.pp-entry button.on{background:var(--panel);color:var(--t1);font-weight:600;box-shadow:0 1px 2px rgba(16,24,40,.08)}
.pp-urlrow{display:flex;gap:8px;align-items:center}.pp-urlrow .in{flex:1;min-width:0}
.pp-out+.pp-out{margin-top:var(--s4)}

.t tr.pp-assist td{background:linear-gradient(90deg,#F4F6FF 0%,#F8F6FF 100%)}
.t tr.pp-assist td:first-child{box-shadow:inset 3px 0 0 var(--blue)}
.t tr.pp-assist:hover td{background:linear-gradient(90deg,#EEF2FE 0%,#F3F0FE 100%)}
.field:has(> #pp-name),.field:has(> #pw-name){max-width:420px}.field:has(> #pp-name) #pp-name{width:100%!important}
.pp-cnt{margin-left:8px;font-size:var(--fs-12);color:var(--t3);font-weight:400}.pp-cnt.over,.cnt.over{color:var(--red)}.in[aria-invalid=true]{border-color:var(--red)}
.pp-idrow{display:inline-flex;align-items:center;gap:8px}.pp-uside{display:inline-flex;align-items:center;gap:6px;height:24px;padding:0 9px 0 7px;border-radius:999px;background:#E6ECFD;color:var(--blue-a);font-size:var(--fs-12);font-weight:600}.pp-uside .i{width:13px;height:13px}
.pp-nm{display:inline-flex;align-items:center;gap:8px;min-width:0}.pp-nm b{font-weight:600}
.pp-pol{display:inline-flex;align-items:baseline;gap:8px}.pp-pol .muted{font-size:var(--fs-12)}
.pp-acts{display:flex;gap:2px;justify-content:flex-start}.pp-acts .btn{padding:0 8px}.pp-acts .pp-del:hover{color:var(--red)}
.pp-lims{display:grid;grid-template-columns:1fr 1fr;gap:10px 16px;margin-bottom:8px}
.pp-lim label{display:block;font-size:var(--fs-13);color:var(--t2);margin-bottom:4px}
.pp-list .t td .tag{margin-left:6px;vertical-align:1px}
.pp-go{color:var(--t4);display:inline-flex}
.pp-ops{display:flex;align-items:center;justify-content:flex-end;gap:var(--s2)}
.pp-p{margin:0 0 var(--s3);font-size:var(--fs-13);color:var(--t2)}
.pp-note{margin:var(--s2) 0 0;font-size:var(--fs-12);color:var(--t3);line-height:1.6}
.pp-cfoot{display:flex;gap:var(--s2);margin-top:var(--s2)}
/* \u5411\u5BFC */
.pp-wiz .pp-steps{display:flex;align-items:center;gap:var(--s2);margin:0 0 var(--s5);flex-wrap:wrap}
.pp-step{display:inline-flex;align-items:center;gap:8px;font-size:var(--fs-14);color:var(--t3)}
.pp-step .n{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:var(--fs-12);border:1px solid var(--line2);color:var(--t3);font-variant-numeric:tabular-nums}
.pp-step.on{color:var(--t1);font-weight:600}.pp-step.on .n{background:var(--blue);border-color:var(--blue);color:#fff}
.pp-step.done{color:var(--t2)}.pp-step.done .n{background:var(--blue-w);border-color:var(--blue-b);color:var(--blue)}
.pp-steps .sep{width:28px;height:1px;background:var(--line2)}
.pp-wbody{max-width:960px}
.pp-wfoot{display:flex;justify-content:space-between;align-items:center;gap:var(--s2);margin-top:var(--s4);max-width:960px}
/* \u98CE\u683C\u4E3B\u9898 */
.pp-look{display:grid;grid-template-columns:300px minmax(0,1fr);gap:var(--s4);align-items:start}
.pp-themes{display:flex;flex-direction:column;gap:var(--s2);max-height:520px;overflow:auto;padding:2px}
.pp-prevbox{display:flex;flex-direction:column;gap:10px;min-width:0}.pp-prevbar{display:flex;align-items:center;justify-content:space-between;gap:10px}.pp-prevbar :is(select,.sel-trig){width:200px}
.pp-theme{display:flex;align-items:center;gap:var(--s3);padding:10px 12px;border:1px solid var(--line);border-radius:var(--r-md);background:var(--panel);cursor:pointer;text-align:left;font:inherit;color:var(--t1)}
.pp-theme:hover{border-color:var(--line3)}.pp-theme.on{border-color:var(--blue);box-shadow:var(--ring)}
.pp-dsteps{margin:var(--s1) 0 var(--s5)}.pp-dsteps .pp-step{border:0;background:none;font:inherit;padding:4px 6px;border-radius:var(--rc);cursor:pointer}.pp-dsteps .pp-step:hover:not([disabled]){background:var(--hover)}.pp-dsteps .pp-step[disabled]{cursor:default}
.pp-dfoot{position:sticky;bottom:0;z-index:5;max-width:none;padding:var(--s3) var(--s4);background:var(--panel);border:1px solid var(--line);border-radius:var(--r);box-shadow:var(--sh2)}
.pp-dfoot{bottom:calc(var(--s12) * -1);border-radius:var(--r) var(--r) 0 0} /* v2.5 U-C516\uFF1A\u5438\u9644\u4F4D\u7F6E\u4F1A\u6263\u6389 .page \u7684 48px \u4E0B\u5185\u8FB9\u8DDD\uFF0C\u7528\u8D1F\u503C\u62B5\u6389\uFF0C\u6761\u8D34\u4F4F\u89C6\u53E3\u5E95\u8FB9\uFF0C\u4E0B\u9762\u4E0D\u518D\u9732\u51FA\u53EF\u70B9\u7684\u5185\u5BB9 */
.pp-wizfoot{max-width:960px}
@keyframes ppInR{from{opacity:0;transform:translateX(28px)}to{opacity:1;transform:none}}@keyframes ppInL{from{opacity:0;transform:translateX(-28px)}to{opacity:1;transform:none}}
.pp-in-r{animation:ppInR var(--d3) var(--ease)}.pp-in-l{animation:ppInL var(--d3) var(--ease)}
@media (prefers-reduced-motion:reduce){.pp-in-r,.pp-in-l{animation:none}}.pp-dot{display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--amber-s);margin-left:6px;vertical-align:2px}
.pp-theme .pp-sws{display:flex;gap:3px;flex:none}.pp-theme .pp-sws i{width:14px;height:14px;border-radius:4px;border:1px solid rgba(0,0,0,.08)} /* \u4E0D\u7528 .sw\uFF1A\u90A3\u662F\u5168\u5C40\u5F00\u5173\u7684\u7C7B\u540D\uFF0C\u4F1A\u5957\u4E0A\u5F00\u5173\u7684\u7070\u5E95\u548C\u767D\u8272\u5706\u94AE */
.pp-prev{background:var(--hover);border-radius:var(--r-md);padding:var(--s5);min-height:260px}
/* \u7EC4\u4EF6\u8303\u56F4 */
.pp-pick .grp{margin-bottom:var(--s4)}
.pp-cnt-in{position:relative;width:360px;max-width:100%}.pp-cnt-in .in{width:100%;padding-right:56px}
.pp-cnt{position:absolute;right:12px;top:50%;transform:translateY(-50%);font-size:var(--fs-12);color:var(--t3);pointer-events:none;font-variant-numeric:tabular-nums}
.pp-auto{display:flex;align-items:center;gap:10px;margin:var(--s3) 0;font-size:var(--fs-14);cursor:pointer}
.pp-ccard{display:flex!important;flex-direction:column;align-items:stretch!important;padding:0!important;overflow:hidden}
.pp-thumb{height:104px;overflow:hidden;background:var(--sunken);border-bottom:1px solid var(--line);position:relative;pointer-events:none}
.pp-thumb>.inner{width:440px;transform:scale(.46);transform-origin:top left;padding:10px}
.pp-thumb-ph{height:100%;display:grid;place-items:center;color:var(--t3)}
.pp-cbody{display:flex;align-items:flex-start;gap:8px;padding:8px 10px}
.pp-cbody>span{flex:1;min-width:0}.pp-cbody small{max-width:100%!important}
.pp-pick .gh{display:flex;align-items:center;gap:var(--s2);font-size:var(--fs-13);color:var(--t3);margin-bottom:var(--s2)}
.pp-pick .items{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px}
.pp-pick label{display:flex;align-items:flex-start;gap:8px;padding:8px 10px;border:1px solid var(--line);border-radius:var(--rc);background:var(--panel);cursor:pointer;font-size:var(--fs-13)}
.pp-pick label.on{border-color:var(--blue-b);background:var(--blue-w)}
.pp-pick label input{margin-top:2px}
.pp-pick label small{display:block;color:var(--t3);font-size:var(--fs-12);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:160px}
.pp-scope .t td .in.s{width:100%;min-width:120px}
.pp-scope .t tr.off td{background:var(--soft)}
.pp-scope .t tr.off .nm{color:var(--t3)}
.pp-swc{display:flex;align-items:center;gap:var(--s2);white-space:nowrap;font-size:var(--fs-13);color:var(--t2)}
.pp-stl{display:flex;align-items:center;gap:var(--s2);white-space:nowrap}
.pp-stl .sw2{width:14px;height:14px;border-radius:4px;border:1px solid rgba(0,0,0,.08);flex:none}
.pp-style{display:grid;grid-template-columns:250px minmax(0,1fr);gap:var(--s5);align-items:start}
.pp-crow{display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid var(--line)}
.pp-crow:last-child{border-bottom:0}
.pp-crow input[type=color]{width:32px;height:32px;padding:2px;border:1px solid var(--line2);border-radius:var(--rc);background:var(--panel);cursor:pointer;flex:none}
.pp-crow .nm{flex:1;font-size:var(--fs-14);color:var(--t1)}
.pp-crow .hx{font:var(--fs-12) var(--mono);color:var(--t3)}
.pp-sprev{background:var(--bg);border-radius:var(--r);padding:var(--s4);min-height:220px}
.pp-style .field{margin:var(--s4) 0 0}
.pp-style .seg{flex-wrap:wrap;height:auto;row-gap:2px}.pp-style .seg>button{flex:0 0 auto}
.pp-setrow{display:flex;align-items:center;gap:var(--s4);margin-bottom:var(--s3)}
.pp-setrow .grow b{font-weight:500}
.pp-sub{font-size:var(--fs-14);font-weight:600;margin:var(--s5) 0 var(--s2);display:flex;align-items:center;gap:var(--s2)}
.pp-sub .sp{flex:1}
/* \u8DEF\u7531\u7B56\u7565 */
.pp-groups{display:flex;flex-direction:column;gap:var(--s2)}
.pp-group{display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:var(--r-md);cursor:pointer}
.pp-group.on{border-color:var(--blue);box-shadow:var(--ring)}
.pp-group small{display:block;color:var(--t3);font-size:var(--fs-12);margin-top:2px}
/* \u8BE6\u60C5\u9875\uFF1A\u6BCF\u5757\u5355\u72EC\u4FDD\u5B58 */
.pp-sec{margin-bottom:var(--s4)}
.pp-sec>.ch .meta-r{font-size:var(--fs-13)}
.pp-sfoot{display:flex;align-items:center;justify-content:flex-end;gap:var(--s2);margin-top:var(--s4);padding-top:var(--s3);border-top:1px solid var(--line)}
.pp-sfoot .grow{flex:1;font-size:var(--fs-13);color:var(--t2)}
.pp-form .frow .ctl{max-width:560px;min-width:0}
/* API Key */
.pp-keys{display:flex;flex-direction:column}
.pp-key{display:grid;grid-template-columns:150px minmax(0,1fr) auto;gap:var(--s3);align-items:center;padding:12px 0;border-bottom:1px solid var(--line)}
.pp-key:last-child{border-bottom:0}
.pp-key b{display:block;font-weight:500}.pp-key small{display:block;color:var(--t3);font-size:var(--fs-12);line-height:1.5}
.pp-key .mono{font:var(--fs-13) var(--mono);color:var(--t2)}
.pp-key .acts{display:flex;gap:var(--s2)}
.pp-key .full{display:flex;gap:var(--s2);align-items:center}.pp-key .full .in{flex:1;min-width:0}
/* \u63A5\u5165\u6587\u6863 */
.dc-sec{margin-bottom:var(--s4)}
.dc-sec .t th:first-child,.dc-sec .t td:first-child{padding-left:0}
.dc-sec .t th:last-child,.dc-sec .t td:last-child{padding-right:0}
.dc-p{margin:0 0 var(--s3);font-size:var(--fs-13);color:var(--t2);line-height:1.7}
.dc-sec .tw+.dc-p{margin-top:var(--s3)}
.dc-h{font-size:var(--fs-14);font-weight:600;margin:var(--s5) 0 var(--s1)}
.dc-k{font:var(--fs-12) var(--mono);color:var(--t1);white-space:nowrap}
.dc-k.wrap{white-space:normal}
.dc-t{font-weight:500;white-space:nowrap}
.dc-api{display:inline-flex;align-items:center;gap:var(--s2);white-space:nowrap}
.dc-api .tag{min-width:44px;justify-content:center;font:500 12px/1 var(--mono)}
.dc-code{margin-top:var(--s4)}
@media (max-width:900px){.pp-look,.pp-style{grid-template-columns:minmax(0,1fr)}.pp-key{grid-template-columns:minmax(0,1fr)}}
.pd-lbl{display:flex;align-items:center;gap:4px;margin-bottom:6px}.pd-lbl label{margin:0}
.pd-h .dh{margin:0}.pp-pf{font-size:var(--fs-12);color:var(--t3);white-space:normal}.pd-tadd{border-style:dashed!important;color:var(--blue-a)!important;justify-content:center}.pd-tadd .i:last-child{width:12px;height:12px;opacity:.7}.dlg.side .pp-ptrig{width:100%}
.pp-docb{box-sizing:border-box;display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 14px 0 4px;line-height:1;border-radius:999px;background:var(--panel);box-shadow:inset 0 0 0 1px var(--line2);color:var(--t1);font-size:var(--fs-13);font-weight:500;text-decoration:none;transition:box-shadow var(--d1),color var(--d1)}.pp-docb:hover{box-shadow:inset 0 0 0 1px var(--blue);color:var(--blue-a)}.pp-docic{flex:none;display:grid;place-items:center;width:26px;height:26px;margin:0;border-radius:50%;background:var(--blue-w);color:var(--blue-a)}.pp-docic .i{width:15px;height:15px}.pp-docb>.i{width:13px;height:13px;color:var(--t3)}.pp-docb:hover>.i{color:var(--blue-a)}
.t tr.pp-assist td{background:#F3F5FF!important;border-top:1px solid #DCE3FB;border-bottom:1px solid #DCE3FB}
.t tr.pp-assist td:first-child{box-shadow:inset 4px 0 0 var(--blue)}
.t tr.pp-assist td .mono{color:var(--blue-a)}
.pp-asnm{gap:8px}.pp-aslogo{flex:none;width:24px;height:24px;border-radius:7px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,#3E63DD 0%,#7C5CFA 100%);}.pp-aslogo .i{width:13px;height:13px}
.pp-ast{display:flex;flex-direction:column;gap:1px;min-width:0}.pp-ast>span{display:flex;align-items:center;gap:6px}.pp-ast b{font-weight:600}.pp-ast small{font-size:var(--fs-12);color:var(--t3)}
.pp-astag{display:inline-flex;align-items:center;height:18px;padding:0 6px;border-radius:999px;font-size:var(--fs-12);font-weight:600;color:#fff;background:linear-gradient(135deg,#3E63DD,#7C5CFA)}
.pp-open{gap:5px}.pp-open .i{width:14px;height:14px}.pp-open .i:last-child{width:12px;height:12px;opacity:.7}.pp-del:disabled:hover{color:inherit}.pp-acts>:nth-child(2){justify-content:flex-start} /* \u7B2C\u4E8C\u683C\uFF08\u63A5\u5165 / \u6253\u5F00\u7528\u6237\u7AEF\uFF09\u5B9A\u5BBD\uFF0C\u5404\u884C\u7684\u590D\u5236\u3001\u79FB\u9664\u5BF9\u9F50 */
/* 组件包版本、同步状态、更新通知地址、后端代码写法 */
.pp-pkg{display:inline-grid;gap:1px;line-height:1.5}
.pp-pkg-v{display:flex;align-items:center;gap:var(--s2)}
.pp-pkg-v b{font-weight:600}
.pp-pkg small{font-size:var(--fs-12);color:var(--t3)}
.agent-sync-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:var(--s3) var(--s5);margin:0}
.agent-sync-grid dt{color:var(--t3);font-size:var(--fs-12)}
.agent-sync-grid dd{display:flex;align-items:center;flex-wrap:wrap;gap:var(--s2);min-height:24px;margin:2px 0 0;font-weight:500}
.agent-sync-note{margin-top:var(--s3);font-size:var(--fs-13)}
.agent-notify .field{margin:0}
.agent-notify .help:empty{display:none}
.agent-backend{display:grid;gap:var(--s3);min-width:0}
.agent-backend>.seg{justify-self:start;max-width:100%}
.agent-backend-hint{margin:0;color:var(--t2);font-size:var(--fs-13);line-height:1.6}
/* 授权动作 */
.dlg.side:has(.pd-actions){width:1000px}
.pd-actions .pd-h{gap:var(--s3);margin-bottom:var(--s3)}
.pd-actions .pd-h>.pp-p{margin:0}
.pd-actions .pd-h>.btn{flex:none}
.pd-actions .pd-key-table .t td{padding-top:10px;padding-bottom:10px}
.pd-act-name{display:grid;gap:2px;min-width:128px}
.pd-act-name b{font-weight:500;color:var(--t1)}
.pd-act-name small{color:var(--t3);font-size:var(--fs-12);line-height:1.5}
.pd-act-target{display:block;min-width:190px;color:var(--t2);line-height:1.6;overflow-wrap:anywhere}
.pd-act-refs{border-bottom:1px dashed var(--line3);cursor:help}
.pd-act-refs:focus-visible{outline:none;border-radius:2px;box-shadow:var(--ring)}
.pd-key-actions .btn.is-disabled,.pd-key-actions .btn.is-disabled:hover{background:transparent;border-color:transparent;color:var(--t4);cursor:not-allowed}
.pd-actions .pd-kempty .btn{margin-top:var(--s3)}
.pd-act-form .field:last-child{margin-bottom:var(--s2)}
.pd-act-form .seg{align-self:flex-start;max-width:100%}
.pd-act-form .in[readonly]{background:var(--soft);color:var(--t2)}
.pd-act-form .help:empty{display:none}
.pd-act-switch{display:flex;align-items:center;gap:10px}
.pd-act-switch .help{flex:1;min-width:0}
`;function ie(){document.querySelector('style[data-page="products"]')||document.head.append(e("style",{"data-page":"products"},Le))}function he(){let t=!1,n=null;const r=()=>n||{title:"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF1F",body:"\u79BB\u5F00\u540E\uFF0C\u4FEE\u6539\u4F1A\u4E22\u5931\u3002"},l=async i=>{if(!t)return;const p=i.target.closest('#nav button:not(.np-trig), a[href^="#/"], [data-guard]');!p||p.dataset.pass||p.target==="_blank"||(i.preventDefault(),i.stopImmediatePropagation(),await M(r().title,r().body,{okText:n?.okText||"\u653E\u5F03\u4FEE\u6539",danger:!0})&&(t=!1,p.dataset.pass="1",p.click(),delete p.dataset.pass))},s=i=>{t&&(i.preventDefault(),i.returnValue="")};document.addEventListener("click",l,!0),addEventListener("beforeunload",s);const d=Oe(()=>t?r():null);return{set:(i,p=null)=>{t=i,n=p},get:()=>t,off:()=>{document.removeEventListener("click",l,!0),removeEventListener("beforeunload",s),d()}}}const We=[["frontend","\u524D\u7AEF Key","\u653E\u5728\u7F51\u9875\u91CC\uFF0C\u53EA\u80FD\u8C03\u5BF9\u8BDD\u63A5\u53E3"],["backend","\u540E\u7AEF Key","\u653E\u5728\u670D\u52A1\u7AEF\uFF0C\u80FD\u8C03\u5168\u90E8\u5BF9\u8BDD\u63A5\u53E3\uFF0C\u5305\u62EC\u67E5\u5386\u53F2\u3001\u5220\u4F1A\u8BDD"],["routing","\u6A21\u578B\u8DEF\u7531 Key","\u653E\u5728\u670D\u52A1\u7AEF\uFF0C\u53EA\u80FD\u8C03 POST /v1/route"]],Ze=t=>{const n=Object.values(t.keys||{}).filter(r=>r?.status==="active").length;return n?ne("ok",`${n} \u628A\u5DF2\u542F\u7528`,{plain:!0}):t.legacy_key?ne("rev","\u65E7 Key",{plain:!0}):ne("off","\u672A\u751F\u6210",{plain:!0})},ze={id:"preview-sample",component_name:"\u9700\u6C42\u6F84\u6E05\u5361",renderer:"clarify",kind:"interactive",state:"interactive",version:1,texts:{},params:{title:"\u5148\u4E86\u89E3\u4E24\u70B9",groups:[{key:"team",label:"\u56E2\u961F\u89C4\u6A21",options:["10 \u4EBA\u4EE5\u5185","10\u201350 \u4EBA","50 \u4EBA\u4EE5\u4E0A"]},{key:"budget",label:"\u5E74\u5EA6\u9884\u7B97",options:["1 \u4E07\u4EE5\u5185","1\u20133 \u4E07","\u8FD8\u6CA1\u60F3\u597D"]}]}},be=t=>{if(!t)return t;const{dark:n,...r}=t;return r},et=t=>ae({...ze,style:be(t)},{onAction:async()=>{throw new Error("\u9884\u89C8\u91CC\u4E0D\u80FD\u63D0\u4EA4")}}),re="https://api.smart-interaction.cn",B=()=>N.boot?.public_base_url||re,F=(t,n,r,copyLabel=null)=>e("div.pp-cb",{},[e("pre.code",{"aria-label":n},r?t.split(r).join(r.slice(0,3)+"\u2022\u2022\u2022\u2022"+r.slice(-6)):t),e("button.ib.s.pp-cbtn",{type:"button","aria-label":r?`\u590D\u5236${n}\uFF08\u542B\u5B8C\u6574 Key\uFF09`:`\u590D\u5236${n}`,"data-tip":r?"\u590D\u5236\uFF08\u542B\u5B8C\u6574 Key\uFF09":"\u590D\u5236",onclick:()=>G(t)},[$("copy"),copyLabel])]),tt=(t={})=>({frontend:`// \u7F51\u9875\u91CC
const r = await fetch('${B()}/api/v2/runtime/sessions', {
  method: 'POST',
  headers: { Authorization: 'Bearer ${t.frontend||"<\u524D\u7AEF Key>"}', 'Content-Type': 'application/json' },
  body: JSON.stringify({ user_ref: 'u-123' }),
});`,backend:`# \u670D\u52A1\u7AEF\uFF1A\u65B0\u5EFA\u4F1A\u8BDD\uFF0C\u518D\u53D1\u6D88\u606F
curl ${B()}/api/v2/runtime/sessions \\
  -H "Authorization: Bearer ${t.backend||"<\u540E\u7AEF Key>"}" \\
  -H "Content-Type: application/json" -d '{"user_ref":"u-123"}'

curl ${B()}/api/v2/runtime/sessions/<session_id>/messages \\
  -H "Authorization: Bearer ${t.backend||"<\u540E\u7AEF Key>"}" \\
  -H "Content-Type: application/json" -d '{"text":"\u4F60\u597D","stream":true}'`,routing:`# \u670D\u52A1\u7AEF\uFF1A\u53EA\u505A\u6A21\u578B\u8DEF\u7531
curl ${B()}/v1/route \\
  -H "Authorization: Bearer ${t.routing||"<\u6A21\u578B\u8DEF\u7531 Key>"}" \\
  -H "Content-Type: application/json" -d '{"text":"\u4F60\u597D"}'`}),ot=t=>De(t).find(n=>!/^https?:\/\/[a-z0-9.-]+(:\d{1,5})?$/i.test(n)),pe="\u4E00\u884C\u4E00\u4E2A\uFF0C\u4F8B\u5982 https://www.example.com\u3002\u7559\u7A7A\u65F6\u4E0D\u9650\u5236\u6765\u6E90",De=t=>t.split(/[\s,]+/).map(n=>n.trim().replace(/\/+$/,"").replace(/^https?:\/\/[^/]+/i,r=>r.toLowerCase()).replace(/^(https:\/\/[^/]+):443$/,"$1").replace(/^(http:\/\/[^/]+):80$/,"$1")).filter(Boolean),Fe=t=>new Promise((n,r)=>{if(!/^image\//.test(t.type))return r(new Error("\u8BF7\u9009\u62E9\u56FE\u7247\u6587\u4EF6"));if(t.size>5*1024*1024)return r(new Error("\u56FE\u7247\u4E0D\u80FD\u8D85\u8FC7 5MB"));const l=new FileReader;l.onerror=()=>r(new Error("\u56FE\u7247\u8BFB\u53D6\u5931\u8D25")),l.onload=()=>{if(t.type==="image/svg+xml")return n(l.result);const s=new Image;s.onerror=()=>r(new Error("\u56FE\u7247\u6253\u4E0D\u5F00")),s.onload=()=>{const d=Math.min(1,128/Math.max(s.width,s.height)),i=document.createElement("canvas");i.width=Math.round(s.width*d),i.height=Math.round(s.height*d),i.getContext("2d").drawImage(s,0,0,i.width,i.height),n(i.toDataURL("image/png"))},s.src=l.result},l.readAsDataURL(t)}),ve=(t,n=28)=>t?.logo?e("img.pp-logo",{src:t.logo,alt:"",width:n,height:n,style:`width:${n}px;height:${n}px`}):e("span.pp-logo.ph",{style:`width:${n}px;height:${n}px;font-size:${Math.max(12,Math.round(n*.45))}px`},(t?.name||"\u4EA7").slice(0,1));function assistantName(workspace) {
  return workspace.assistant_name || "智能交互助手";
}

async function loadAccessProduct(productId) {
  if (productId !== "assistant") {
    const { product } = await I(`/api/v2/products/${encodeURIComponent(productId)}`);
    return product;
  }
  const { workspace } = await I("/api/v2/bootstrap?scope=assistant");
  return { product_id: productId, name: assistantName(workspace), logo: workspace.logo, theme_id: workspace.theme_id };
}

function agentLastCall(product) {
  const time = product.last_call_at ? new Date(product.last_call_at) : null;
  return time && Number.isFinite(time.getTime()) ? time : null;
}

function agentStatus(product) {
  // 2026-12-15 用户定：「已接入」以接入检测通过为准，不再看有没有调用过
  const connected = product.product_id === "assistant" || !!product.access_ok_at;
  return ne(connected ? "ok" : "off", connected ? "已接入" : "未接入");
}

function agentIdControl(product, label = "Product ID") {
  return e("span.agent-detail-id", {}, [
    e("span.mono", {}, product.product_id),
    e("button.ib.s", {
      type: "button", "aria-label": `复制 ${label}`, "data-tip": `复制 ${label}`,
      onclick: () => G(product.product_id)
    }, $("copy"))
  ]);
}

function agentMeta(product, themes) {
  const theme = themes.find(item => item.id === product.theme_id);
  const fields = [
    ["风格主题", theme ? e("span.tag.b", {}, theme.name) : "未设置"],
    ["组件库", `${product.scope?.assigned_only ? "自选组件库" : product.components_own ? "组件库" : "默认组件库"}（${product.bundle?.components ?? 0} 个组件）`],
    ["创建时间", product.created_at ? V(product.created_at) : "—"]
  ];
  return e("dl.agent-detail-meta", {}, fields.map(([label, value]) =>
    e("div", {}, [e("dt", {}, label), e("dd", {}, value)])
  ));
}

function agentAccessCard(product) {
  const lastCall = agentLastCall(product);
  const lastConnection = lastCall ? e("time", {
    datetime: lastCall.toISOString()
  }, new Intl.DateTimeFormat("sv-SE", {
    year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit"
  }).format(lastCall)) : "暂无记录";
  return e("section.agent-access-card", { "aria-label": "Agent 基本信息" }, [
    e("div.agent-detail-identity", {}, [
      e("span", { "aria-hidden": "true" }, product.logo ? ve(product, 44) : e("span.agent-component-mark", {}, $("spark"))),
      e("div.agent-component-identity-text", {}, [
        e("div.agent-detail-title", {}, [e("b", {}, product.name)]),
        e("div.agent-component-id", {}, [e("span", {}, "产品 ID"), agentIdControl(product, "产品 ID")])
      ])
    ]),
    e("div.agent-component-status", {}, [
      agentStatus(product)
    ])
  ]);
}

// 组件包的版本和接入方的拉取记录：按产品 ID 生成一次，存在浏览器里，之后每次读到的都一样。
const PACKAGE_SYNC_KEY = "sia-package-sync-v1";
const PACKAGE_NOTIFY_KEY = "sia-package-notify-v1";
// 这个产品的接入方停在上一个版本，用来呈现「接入方落后」的状态
const PACKAGE_BEHIND_PRODUCT = "prod-3fa2c91e";
const packageTime = new Intl.DateTimeFormat("sv-SE", {
  year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit"
});

function readPackageStore(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "{}");
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
}

function writePackageStore(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function packageSync(product) {
  // 2026-12-10：版本号和发布时间读数据层的组件包（products[].bundle），和接口 runtime/components 返回的一致。
  // 浏览器里只记接入方拉到了哪一版；之后组件包升了版本，接入方就显示为落后。
  const version = Number(product.bundle?.version) || 1;
  const published_at = product.bundle?.built_at || product.created_at || new Date().toISOString();
  const store = readPackageStore(PACKAGE_SYNC_KEY);
  const id = product.product_id;
  const lastCall = agentLastCall(product);
  if (!lastCall) return { version, published_at, client_version: null, pulled_at: null };
  let client = store[id];
  if (!client || client.client_version == null || client.client_version > version || client.v !== 2) {
    const minute = 60000;
    let hash = 0;
    for (const char of id) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
    const anchor = Math.floor(lastCall.getTime() / minute) * minute;
    const before = minutes => new Date(anchor - minutes * minute).toISOString();
    client = id === PACKAGE_BEHIND_PRODUCT && version > 1
      ? { v: 2, client_version: version - 1, pulled_at: before(60) }
      : { v: 2, client_version: version, pulled_at: before(5 + hash % 40) };
    store[id] = client;
    writePackageStore(PACKAGE_SYNC_KEY, store);
  }
  return { version, published_at, client_version: client.client_version, pulled_at: client.pulled_at };
}

const packageBehind = sync => sync.client_version != null && sync.client_version < sync.version;

function packageVersionCell(product) {
  const sync = packageSync(product);
  return e("span.pp-pkg", {}, [
    e("span.pp-pkg-v", {}, [
      e("b", {}, `v${sync.version}`),
      packageBehind(sync) ? e("span.st.rev", {
        "data-tip": `接入方还在用 v${sync.client_version}，下次拉取后更新`
      }, `接入方 v${sync.client_version}`) : null
    ]),
    e("small", {}, sync.pulled_at ? `${packageTime.format(new Date(sync.pulled_at)).slice(5)} 同步` : "未同步")
  ]);
}

function accessHeading(icon, title, description) {
  return e("div.agent-access-heading", {}, [
    $(icon), e("div", {}, [e("h2", {}, title), e("p", {}, description)])
  ]);
}

// 同步状态和更新通知地址。返回的 dirty / commit 给抽屉的「完成」用：地址改了没保存时，关闭前先保存。
function renderPackageSync(product) {
  const sync = packageSync(product);
  const behind = packageBehind(sync);
  const time = value => value
    ? e("time", { datetime: value }, packageTime.format(new Date(value)))
    : e("span.muted", {}, "暂无记录");
  const clientVersion = sync.client_version == null
    ? e("span.muted", {}, "尚未拉取")
    : [
      e("span", {}, `v${sync.client_version}`),
      behind ? ne("rev", `落后 ${sync.version - sync.client_version} 个版本`) : ne("ok", "已是最新")
    ];
  const fields = [
    ["组件包版本", `v${sync.version}`],
    ["发布时间", time(sync.published_at)],
    ["接入方当前版本", clientVersion],
    ["上次拉取时间", time(sync.pulled_at)]
  ];
  const status = e("section.agent-access-section", { "aria-label": "同步状态" }, [
    accessHeading("refresh", "同步状态", "组件上线、下线或改版后，组件包版本会变化；接入方下次拉取时更新到新版本。"),
    e("dl.agent-sync-grid", {}, fields.map(([label, value]) =>
      e("div", {}, [e("dt", {}, label), e("dd", {}, value)])
    )),
    behind ? e("div.alert.warn.agent-sync-note", { role: "note" }, [
      $("warn"),
      e("div.grow", {}, `接入方还在用 v${sync.client_version}，下次拉取后更新到 v${sync.version}。`)
    ]) : null
  ]);

  const productId = product.product_id;
  let savedUrl = readPackageStore(PACKAGE_NOTIFY_KEY)[productId] || "";
  const help = e("div.help", { id: "agent-notify-help", role: "status" });
  const input = e("input.in.mono", {
    id: "agent-notify-url", type: "text", inputmode: "url", value: savedUrl, maxlength: 300,
    autocomplete: "off", spellcheck: "false", placeholder: "https://example.com/hooks/components-updated",
    "aria-label": "更新通知地址", "aria-describedby": help.id
  });

  function showError(message) {
    w(help, message);
    help.classList.toggle("err", Boolean(message));
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }

  function addressError(value) {
    if (!value) return "";
    if (!/^https:\/\//i.test(value)) return "地址要以 https:// 开头";
    try {
      if (!/\s/.test(value) && new URL(value).hostname) return "";
    } catch {}
    return "地址格式不对，例如 https://example.com/hooks/components-updated";
  }

  // 校验并保存。没改动时返回 false；不合法时在输入框下提示并抛出，抽屉不关闭。
  function commit() {
    const value = input.value.trim();
    const message = addressError(value);
    if (message) {
      showError(message);
      throw Object.assign(new Error(""), { field: input });
    }
    showError("");
    input.value = value;
    if (value === savedUrl) {
      saveButton.disabled = true;
      return false;
    }
    const store = readPackageStore(PACKAGE_NOTIFY_KEY);
    if (value) store[productId] = value;
    else delete store[productId];
    if (!writePackageStore(PACKAGE_NOTIFY_KEY, store)) throw new Error("没能保存，浏览器存储空间不够");
    savedUrl = value;
    saveButton.disabled = true;
    P(value ? "已保存更新通知地址" : "已清空更新通知地址");
    return true;
  }

  function save() {
    try {
      if (!commit() && input.value) P("已保存更新通知地址");
    } catch (error) {
      if (error.message) P(error.message, { error: true });
      input.focus();
    }
  }

  // 没有改动时「保存」不可用，保存后回到不可用
  const dirty = () => input.value.trim() !== savedUrl;
  const saveButton = e("button.btn", { type: "button", disabled: true, onclick: save }, "保存");
  input.addEventListener("input", () => {
    showError("");
    saveButton.disabled = !dirty();
  });
  input.addEventListener("keydown", event => {
    if (event.key !== "Enter" || event.isComposing) return;
    event.preventDefault();
    save();
  });
  const notify = e("section.agent-access-section.agent-notify", { "aria-label": "更新通知地址" }, [
    accessHeading("link", "更新通知地址（选填）", "组件包版本变化时，向这个地址发一条通知，接入方收到后来拉取。"),
    e("div.field", {}, [e("div.pp-urlrow", {}, [input, saveButton]), help])
  ]);

  return { node: e("div.agent-component-access", {}, [status, notify]), dirty, commit };
}

// 后端代码的两种写法：回答由智能交互助手生成，或由接入方自己的模型生成。
let backendMode = localStorage.getItem("pp-access-backend") === "own" ? "own" : "hosted";

const ownModelCode = product => [
  "// 服务端（Node.js 18+）：拉取已上线的组件清单，作为工具交给自己的模型",
  `const SIA = '${B()}';`,
  `const SECRET = '${R(product, "backend")}'; // 只放在服务端，不要写进网页`,
  `const PRODUCT = '${product.product_id}';`,
  "",
  "let cache = { version: 0, tools: [] }; // 本地缓存：组件包版本和工具定义",
  "",
  "export async function loadTools() {",
  "  const url = SIA + '/api/v2/runtime/components?product_id=' + PRODUCT + '&version=' + cache.version;",
  "  const r = await fetch(url, { headers: { Authorization: 'Bearer ' + SECRET } });",
  "  const data = await r.json();",
  "  if (data.not_modified) return cache.tools; // 版本没变，继续用缓存",
  "  cache = {",
  "    version: data.version,",
  "    tools: data.components.map(c => ({",
  "      name: c.id,",
  "      description: c.prompt, // AI 使用说明",
  "      parameters: c.params_schema, // 参数定义",
  "    })),",
  "  };",
  "  return cache.tools;",
  "}",
  "",
  "export async function ask(messages) {",
  "  const tools = await loadTools();",
  "  // 模型选中某个组件时，把组件 ID 和参数交给前端的组件包渲染",
  "  return yourModel.chat({ messages, tools });",
  "}"
].join("\n");

function renderBackendCode(product) {
  const box = e("div.agent-backend");
  const modes = [
    ["hosted", "由智能交互助手回答", "没有自己的模型时用：把用户的话转给智能交互助手，拿回回答和交互卡片。", le],
    ["own", "用自己的模型", "已有自己的模型时用：只拉取已上线的组件清单，作为工具交给自己的模型，回答由自己的模型生成。", ownModelCode]
  ];

  function render(focus = false) {
    const [selected, , hint, code] = modes.find(([key]) => key === backendMode) || modes[0];
    const switcher = ue(modes.map(([key, label]) => [key, label]), selected, next => {
      backendMode = next;
      try {
        localStorage.setItem("pp-access-backend", next);
      } catch {}
      render(true);
    });
    switcher.setAttribute("aria-label", "后端代码写法");
    w(box, switcher, e("p.agent-backend-hint", {}, hint), F(code(product), "后端代码", R(product, "backend"), "复制"));
    if (focus) switcher.querySelector('[aria-pressed="true"]').focus();
  }

  render();
  return box;
}

async function testComponentAccess(product) {
  const checks = [
    ["load", "加载组件包"],
    ["list", "获取组件清单"],
    ["render", "渲染示例卡片"],
    ["track", "回传测试事件"]
  ];
  const status = e("b", { role: "status" }, "正在检查…");
  const steps = e("ol.agent-test-list");
  const results = new Map();
  let current = "load";
  let closed = false;

  function renderSteps() {
    w(steps, checks.map(([key, name]) => {
      const step = results.get(key);
      const badge = step
        ? ne(step.ok ? "ok" : step.skipped ? "off" : "err", step.ok ? "通过" : step.skipped ? "已跳过" : "失败")
        : ne(key === current ? "run" : "off", key === current ? "检查中" : "等待中");
      return e("li", {}, [e("b", {}, name), badge, step?.detail ? e("small", {}, step.detail) : null]);
    }));
  }

  async function run() {
    try {
      const result = await I(`/api/v2/products/${encodeURIComponent(product.product_id)}/test`, { body: {} });
      const byKey = new Map(result.steps.map(step => [step.key, step]));
      // 「加载组件包」这一步显示的版本号，和同步状态里的组件包版本保持一致
      const loadStep = byKey.get("load");
      if (loadStep?.detail) {
        byKey.set("load", { ...loadStep, detail: loadStep.detail.replace(/^v\d+/, `v${packageSync(product).version}`) });
      }
      for (const [key] of checks) {
        if (closed) return;
        const step = byKey.get(key);
        if (!step) continue;
        current = key;
        renderSteps();
        if (!step.skipped) await new Promise(resolve => setTimeout(resolve, 240));
        if (closed) return;
        results.set(key, step);
        current = null;
        renderSteps();
      }
      status.textContent = result.ok ? "测试通过" : "测试未通过";
    } catch (error) {
      if (closed) return;
      for (const [key] of checks) results.set(key, { ok: false, skipped: true });
      current = null;
      renderSteps();
      status.textContent = `测试未完成：${error.message}`;
    }
  }

  renderSteps();
  const dialog = oe({
    title: "组件接入测试", okText: "关闭", cancelText: null,
    body: e("div", {}, [
      e("div.agent-test-summary", {}, [
        status,
        e("small.muted", {}, "这里检查平台侧的配置，接入方页面的连通性要在实际部署环境里验证。")
      ]),
      steps
    ])
  });
  void run();
  await dialog;
  closed = true;
}

async function Re(target, { initialTab = "basic" } = {}) {
  ie();
  const productId = typeof target === "string" ? target : target?.product_id;
  const isNew = !productId;
  const isBuiltin = productId === "assistant";
  const defaults = isNew ? await H() : null;
  const product = isNew ? null : await loadAccessProduct(productId);
  if (initialTab === "access" && product) {
    const access = isBuiltin ? null : renderAccess(product, true);
    await oe({
      title: "组件接入", side: true, okText: "完成", cancelText: null,
      footerAction: access?.actions,
      body: e("div.agent-access-drawer-body", {}, [
        agentAccessCard(product), access ? access.node : renderBuiltinAccess()
      ])
    });
    return null;
  }

  const { themes } = defaults || await I("/api/v2/themes");
  const original = { name: product?.name || "", logo: product?.logo || null, theme: product?.theme_id || "" };
  let logo = original.logo;
  let logoRead = null;
  const nameInput = e("input.in", {
    id: "pd-name", value: original.name, maxlength: 20, placeholder: "例如：官网智能客服",
    "aria-required": "true", "aria-describedby": "pd-name-help"
  });
  const nameHelp = e("div.help", { id: "pd-name-help" });
  nameInput.addEventListener("input", () => {
    w(nameHelp);
    nameHelp.classList.remove("err");
    nameInput.removeAttribute("aria-invalid");
  });

  const logoArea = e("div");
  const logoInput = e("input", {
    type: "file", hidden: true,
    accept: isNew ? "image/png,image/jpeg" : "image/png,image/jpeg,image/webp,image/svg+xml"
  });
  const uploadFormats = isNew ? "支持 PNG、JPG，建议 512 × 512" : "支持 PNG、JPG、WebP、SVG，建议 512 × 512";
  const logoHelp = e("div.help", { id: "pd-logo-help", role: "status" });
  const logoUpload = e("button.agent-new-upload", {
    type: "button", "aria-describedby": "pd-logo-help", onclick: () => logoInput.click()
  });
  const logoRemove = e("button.btn.s.g", {
    type: "button", onclick: () => {
      logoRead = null;
      logo = null;
      w(logoHelp);
      renderLogo();
      logoUpload.focus();
    }
  }, "移除 Logo");

  function renderLogo() {
    w(logoUpload, logo ? ve({ logo }, 44) : $("clip"),
      e("span", {}, logo ? "更换 Logo" : "点击上传 Logo（选填）"),
      e("small", {}, uploadFormats)
    );
    w(logoArea, logoUpload, logo ? e("div.agent-new-logo-actions", {}, logoRemove) : null, logoHelp);
  }

  logoInput.onchange = () => {
    const file = logoInput.files[0];
    logoInput.value = "";
    if (!file) return;
    w(logoHelp);
    logoHelp.classList.remove("err");
    const reading = (async () => {
      if (isNew && !["image/png", "image/jpeg"].includes(file.type)) {
        throw new Error("请选择 PNG 或 JPG 图片");
      }
      const image = await Fe(file);
      if (image.length > 300000) throw new Error("Logo 文件过大，请选择更小的图片");
      return image;
    })();
    const current = reading.then(image => {
      if (logoRead !== current) return;
      logo = image;
      renderLogo();
    }, error => {
      if (logoRead !== current) return;
      w(logoHelp, error.message);
      logoHelp.classList.add("err");
    });
    logoRead = current;
  };
  renderLogo();

  function defaultCard(icon, label, description) {
    return e("div.agent-summary.agent-new-default", {}, [
      $(icon),
      e("div.grow", {}, [e("b", {}, label), e("p", {}, description)]),
      e("span.agent-new-badge", {}, "默认")
    ]);
  }

  const initialTheme = defaults?.themes.find(theme => theme.id === defaults.ws.theme_id) || defaults?.themes[0];
  const themeOptions = themes.map(theme => e("option", { value: theme.id }, theme.name));
  if (!themeOptions.some(option => option.value === original.theme)) {
    themeOptions.unshift(e("option", { value: original.theme }, "未设置"));
  }
  const themeSelect = e("select.in", { id: "pd-edit-theme" }, themeOptions);
  themeSelect.value = original.theme;
  const fields = e("div.agent-new-fields", {}, [
    e("label.req", { for: "pd-name" }, "产品名称"),
    e("div", {}, [nameInput, nameHelp]),
    e("span.lb", {}, "产品 Logo"),
    e("div", {}, [logoArea, logoInput]),
    isNew ? null : e("label.lb", { for: "pd-edit-theme" }, "风格主题"),
    isNew ? null : themeSelect
  ]);

  function nameError(message) {
    w(nameHelp, message);
    nameHelp.classList.add("err");
    nameInput.setAttribute("aria-invalid", "true");
    return Object.assign(new Error(message), { field: nameInput });
  }

  const result = await oe({
    title: isNew ? "新增 Agent" : "编辑基本信息",
    side: true,
    okText: isNew ? "创建 Agent" : "保存",
    body: e("div.agent-new-form", {}, [
      fields,
      isNew ? e("div.agent-new-defaults", {}, [
        defaultCard("layers", "组件库", "内置组件放进草稿箱，发布后对话里才会用到"),
        defaultCard("palette", "风格主题", `使用${initialTheme?.name || "默认主题"}，后续可在「风格主题」中配置`)
      ]) : null
    ]),
    dirty: () => nameInput.value !== original.name || logo !== original.logo || themeSelect.value !== original.theme,
    onOk: async () => {
      await logoRead;
      const name = nameInput.value.trim();
      const theme = themeSelect.value;
      if (!name) throw nameError("请填写产品名称");
      if (name.length > 20) throw nameError("产品名称最多 20 字");
      if (!isNew && name === original.name && logo === original.logo && theme === original.theme) return true;
      const themeUpdate = theme !== original.theme ? { theme_id: theme } : {};

      try {
        if (isNew) {
          if (!initialTheme) throw new Error("请选择风格主题");
          const { ws, policies } = defaults;
          const defaultPolicy = policies.find(policy => policy.policy_id === ws.default_policy_id);
          return await I("/api/v2/products", {
            body: {
              name, logo, theme_id: initialTheme.id, setup: true, auto_new: false, components: [],
              default_policy_id: ws.default_policy_id,
              group_id: defaultPolicy?.route_group_id || ws.default_group_id
            }
          });
        }
        if (isBuiltin) {
          const { workspace } = await I("/api/v2/workspace?scope=assistant", {
            method: "PUT", body: { assistant_name: name, logo, ...themeUpdate }
          });
          if (N.boot) N.boot.workspace = workspace;
          return { product: { name: assistantName(workspace), logo: workspace.logo, theme_id: workspace.theme_id } };
        }
        return await I(`/api/v2/products/${encodeURIComponent(productId)}`, {
          method: "PUT", body: { name, logo, ...themeUpdate, base_updated_at: product.updated_at }
        });
      } catch (error) {
        if (/名称|名字|同名/.test(error.message)) throw nameError(error.message);
        throw error;
      }
    }
  });
  return result === true ? null : result;
}
async function nt(t,n){ie();
if (n[0] && n[0] !== "new" && !n[1]) return showAgentDetail(t, n[0]);
const r = e("div.page");
t.append(r);
const l = e("div.pp-list");
const pageSize = 10;
let pageIndex = 0;
let s = null;
w(r,X("Agent \u7BA1\u7406","管理接入的产品：组件接入地址和 API Key。",[e("button.btn.p",{onclick:()=>p(null)},[$("plus"),"\u65B0\u589E Agent"])]),Ie("products"),l),sessionStorage.getItem("products-open-new")&&(sessionStorage.removeItem("products-open-new"),setTimeout(()=>p(null)));
const d = async createdId => {
  if (!s) w(l, Ke(6, 4));
  try {
    const [{ themes }, { products }, { components }] = await Promise.all([
      I("/api/v2/themes"), I("/api/v2/products"), I("/api/v2/components")
    ]);
    s = {
      themes,
      own: products,
      comps: components.filter(component => ["active", "offline"].includes(component.status))
    };
    const createdIndex = createdId ? products.findIndex(product => product.product_id === createdId) : -1;
    if (createdIndex >= 0) pageIndex = Math.floor(createdIndex / pageSize);
    i();
  } catch (error) {
    w(l, te(error, d));
  }
};

function pagination(total, pageCount) {
  const controls = (change, label) => e("button.btn.s", {
    type: "button",
    disabled: pageIndex + change < 0 || pageIndex + change >= pageCount,
    "data-page-step": change,
    onclick: () => {
      pageIndex += change;
      i();
      (l.querySelector(`[data-page-step="${change}"]:not(:disabled)`)
        || l.querySelector("[data-page-step]:not(:disabled)"))?.focus();
    }
  }, label);
  return e("div.tfoot", {}, [
    e("span", {}, `共 ${total} 个 Agent`),
    e("nav.agent-list-pagination", { "aria-label": "Agent 列表分页" }, [
      controls(-1, "上一页"),
      e("span", { role: "status" }, `第 ${pageIndex + 1} / ${pageCount} 页`),
      controls(1, "下一页")
    ])
  ]);
}

function i(){
const { themes, own, comps } = s;
const O = themeId => themes.find(theme => theme.id === themeId);
const commonCount = comps.filter(component => !component.group).length;
const v = own.map(product => ({
  ...product,
  total: product.scope?.assigned_only
    ? comps.filter(component => component.group === product.product_id
      || !component.group && (product.scope.known || []).includes(component.id)).length
    : commonCount + comps.filter(component => component.group === product.product_id).length
}));
const pageCount = Math.max(1, Math.ceil(v.length / pageSize));
pageIndex = Math.min(pageIndex, pageCount - 1);
const visible = v.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize);
const y=c=>E=>{E.stopPropagation(),c(E.currentTarget)},k=async(c,E)=>{await M(`\u79FB\u9664\u300C${E.name}\u300D\uFF1F`,`\u5B83\u7684\u5D4C\u5165\u4EE3\u7801\u3001\u540E\u7AEF Key \u548C\u6240\u6709\u8DEF\u7531 Key \u7ACB\u5373\u5931\u6548\uFF0C\u5DF2\u63A5\u5165\u7684\u7F51\u9875\u548C\u670D\u52A1\u90FD\u4F1A\u8C03\u4E0D\u901A\uFF1B\u4E13\u5C5E\u7EC4\u4EF6\u4E00\u8D77\u5220\u9664${E.conv_count?`\uFF1B${E.conv_count} \u6BB5\u7528\u6237\u5BF9\u8BDD\u4E4B\u540E\u65E0\u6CD5\u518D\u6253\u5F00`:""}\u3002\u79FB\u9664\u540E\u4E0D\u80FD\u6062\u590D\u3002`,{okText:"\u79FB\u9664\u4EA7\u54C1",danger:!0})&&await D(c,async()=>{try{await I(`/api/v2/products/${E.product_id}`,{method:"DELETE"});const x=Se()===E.product_id;if(x&&W("assistant"),P(x?`\u5DF2\u79FB\u9664\u300C${E.name}\u300D\uFF0C\u7EC4\u4EF6\u5E93\u3001\u98CE\u683C\u4E3B\u9898\u3001\u8DEF\u7531\u7B56\u7565\u6539\u56DE\u667A\u80FD\u4EA4\u4E92\u52A9\u624B`:`\u5DF2\u79FB\u9664\u300C${E.name}\u300D`),x){setTimeout(()=>location.reload(),900);return}d()}catch(x){P(x.message,{error:!0})}})},L=c=>ce(c.product_id,c.name,"library"),A=me([{key:"id",label:"\u4EA7\u54C1 ID",w:"170px",nowrap:!0,render:c=>e("span.mono.t2",{onclick:event=>event.stopPropagation()},c.product_id)},{key:"name",label:"\u4EA7\u54C1\u540D\u79F0",nowrap:!0,render:c=>e("span.pp-nm",{},[ve(c,24),e("b",{},c.name)])},{key:"status",label:"状态",w:"100px",nowrap:!0,render:agentStatus},{key:"theme",label:"\u98CE\u683C\u4E3B\u9898",nowrap:!0,render:c=>{const E=O(c.theme_id);return E?e("span.pp-tcell",{},[e("span.th-sws",{},["primary","accent","surface","text"].map(x=>e("i",{style:`background:${E.tokens[x]||"#fff"}`}))),E.name]):e("span.muted",{},"\u2014")}},{key:"lib",label:"\u7EC4\u4EF6\u5E93",nowrap:!0,render:c=>e("button.pp-libl",{type:"button","data-tip":"在组件库里切到这个产品，启用或关闭组件",onclick:y(()=>L(c))},[e("b",{},String(c.bundle?.components??0)),` / ${c.total} 生效中`,$("right")])},{key:"ops",label:"\u64CD\u4F5C",w:"272px",nowrap:!0,render:c=>e("div.pp-acts",{},[e("button.btn.s.g",{type:"button",onclick:y(()=>p(c))},"编辑"),e("button.btn.s.g",{type:"button",onclick:y(()=>u(c))},"组件接入"),e("button.btn.s.g",{type:"button",onclick:y(E=>D(E,()=>openRouteSetup(c)))},"路由接入"),e("button.btn.s.g.pp-del",{type:"button",onclick:y(E=>k(E,c))},"\u79FB\u9664")])}],visible,{onRow:c=>Y(`products/${c.product_id}`)});if (!v.length) A.append(e("div.empty", {}, "暂无 Agent"));
A.append(pagination(v.length, pageCount));
w(l,A)}
async function p(o,options){const b=await Re(o,options);if(b||o)await d(!o?b?.product?.product_id:null);if(b)if(o)P("\u5DF2\u4FDD\u5B58");else{const f=b.product;/* 2026-12-10 用户定：Agent 建好后提示加载内置组件库，确认后切到这个 Agent 的组件库 *//* 2026-12-11 用户定：不再弹「要不要加载」——内置组件库一定会加载，改成加载提示，加载完切到这个 Agent 的组件库 */P(`「${f.name}」已创建，正在加载内置组件库…`);setTimeout(()=>{P(`内置组件已放进「${f.name}」的草稿箱，上线后对话里才会用到`);ce(f.product_id,f.name,"library/drafts")},700);requestAnimationFrame(()=>{const _=[...l.querySelectorAll("tr")].find(O=>O.textContent.includes(f.product_id));_?.classList.add("pp-new"),_?.scrollIntoView({block:"center"})})}}function u(product) {
  return p(product, { initialTab: "access" });
}

async function openRouteSetup(product) {
  try {
    await openRoutingAccess(product.product_id);
    await d();
  } catch (error) {
    P(error.message, { error: true });
  }
}

await d();
if (n[0] === "new") {
  p(null);
} else if (n[0] && s) {
  const product = n[0] === "assistant" ? { product_id: "assistant", builtin: true }
    : s.own.find(item => item.product_id === n[0]);
  if (!product) {
    P("产品不存在，可能已被移除", { error: true });
  } else if (n[1] === "routing") {
    await openRouteSetup(product);
  } else if (n[1] === "access") {
    await u(product);
  } else {
    p(product);
  }
}
}

async function showAgentDetail(view, productId) {
  const page = e("div.page.agent-detail");
  view.append(page);
  const isBuiltin = productId === "assistant";
  const sections = [
    ["access", "组件接入配置"], ["keys", "模型路由配置"]
  ];
  let product;
  let themes;
  let activeSection = "access";

  async function loadProduct() {
    if (!isBuiltin) {
      const response = await I(`/api/v2/products/${encodeURIComponent(productId)}`);
      return response.product;
    }
    const [{ ws, common }, { assistant }] = await Promise.all([H("assistant"), I("/api/v2/products")]);
    const disabled = new Set(assistant.scope?.disabled || []);
    return {
      product_id: productId, name: assistantName(ws), logo: ws.logo, theme_id: ws.theme_id,
      bundle: { components: common.filter(component => !disabled.has(component.id)).length }
    };
  }

  async function load() {
    w(page, ge(4));
    try {
      [product, { themes }] = await Promise.all([loadProduct(), I("/api/v2/themes")]);
      render();
    } catch (error) {
      if (error.status === 404) {
        w(page, e("div.card", {}, Ae("Agent 不存在", "它可能已被移除。", e("a.btn", { href: "#/products" }, "返回 Agent 列表"), "box")));
      } else {
        w(page, te(error, load));
      }
    }
  }

  function access() {
    if (isBuiltin) return renderBuiltinAccess({ linkToList: true });
    return e("div.agent-access-drawer-body", {}, [agentAccessCard(product), renderAccess(product).node]);
  }

  function render() {
    const headerTabs = e("div.agent-detail-tabs");
    const panel = e("div.agent-detail-content", { id: "agent-detail-panel", role: "tabpanel" });
    let keysPanel;
    const panes = {
      access,
      keys: () => {
        if (isBuiltin) return renderBuiltinRouting({ linkToList: true });
        return keysPanel ??= e("div.card.agent-detail-card.pd-access", {}, renderApiKeyManagement(product));
      }
    };

    function showSection(section, focusTab = false) {
      activeSection = section;
      const tabs = fe(sections, section, next => showSection(next, true));
      tabs.setAttribute("aria-label", "Agent 详情");
      const buttons = [...tabs.querySelectorAll('[role="tab"]')];
      buttons.forEach((button, index) => {
        const [key] = sections[index];
        button.id = `agent-detail-tab-${key}`;
        button.tabIndex = key === section ? 0 : -1;
        button.setAttribute("aria-controls", panel.id);
        button.addEventListener("keydown", event => {
          const offsets = { ArrowLeft: -1, ArrowRight: 1 };
          let next;
          if (event.key === "Home") next = 0;
          else if (event.key === "End") next = buttons.length - 1;
          else if (event.key in offsets) next = (index + offsets[event.key] + buttons.length) % buttons.length;
          else return;
          event.preventDefault();
          showSection(sections[next][0], true);
        });
      });
      w(headerTabs, tabs);
      panel.setAttribute("aria-labelledby", `agent-detail-tab-${section}`);
      w(panel, panes[section]());
      if (focusTab) tabs.querySelector('[aria-selected="true"]').focus();
    }

    const edit = e("button.btn.agent-detail-edit", {
      type: "button",
      onclick: () => D(edit, async () => {
        try {
          const result = await Re(product);
          if (!result?.product) return;
          product = { ...product, ...result.product };
          if (!page.isConnected) return;
          render();
          document.title = `${product.name} · 配置端`;
          page.querySelector(".agent-detail-edit").focus();
          P("已保存");
        } catch (error) {
          P(error.message, { error: true });
        }
      })
    }, [$("edit"), "编辑基本信息"]);
    w(page, [
      e("div.agent-detail-crumb", {}, ee([["Agent 管理", "#/products"], product.name])),
      e("header.agent-detail-header", {}, [
        e("div.head", {}, [
          e("div.agent-detail-identity", {}, [
            e("span", { "aria-hidden": "true" }, ve(product, 40)),
            e("div.grow", {}, [
              e("div.agent-detail-title", {}, [
                e("h1", {}, product.name),
                agentStatus(product)
              ]),
              agentIdControl(product)
            ])
          ]),
          e("div.acts", {}, edit)
        ]),
        agentMeta(product, themes)
      ]),
      headerTabs, panel
    ]);
    showSection(activeSection);
  }

  await load();
}

function accessDocs() {
  return e("a.btn", { href: "#/docs" }, [$("book"), "接入文档"]);
}

function renderBuiltinAccess({ linkToList = false } = {}) {
  return e("div.agent-component-access", {}, [
    e("div.agent-access-controls", {}, accessDocs()),
    e("section.card.agent-detail-card", {}, [
      e("h2", {}, "接入其他业务系统"),
      e("p", {}, "打开外接 Agent 的「组件接入配置」，可选择前端 SDK 或后端 MCP 接入。"),
      linkToList ? e("a.btn", { href: "#/products" }, "选择外接 Agent") : null
    ])
  ]);
}

function renderBuiltinRouting({ linkToList = false } = {}) {
  return e("section.card.agent-detail-card", {}, [
    e("h2", {}, "模型路由配置"),
    e("p", {}, "API Key 按外接 Agent 签发。请在 Agent 管理中打开现有外接 Agent，或新增一个 Agent，再生成 API Key。"),
    linkToList ? e("a.btn", { href: "#/products" }, "前往 Agent 管理") : null
  ]);
}

function renderAccess(product, inDrawer = false) {
  const base = new URL(Z("/"), location.href).origin;
  const pid = encodeURIComponent(product.product_id);
  const url = `${base}/mcp/${pid}/server`;
  const token = we(product);
  const init = `import { createSIA } from '@sia/components';

const sia = createSIA({
  product: ${JSON.stringify(product.product_id)},
  token: ${JSON.stringify(token || "<前端令牌>")},
  cache: 'auto'
});`;
  const examples = [
    ["JavaScript", `${init}

sia.render(card, container, {
  onAction: action => yourAgent.send(action)
});`],
    ["React", `import { useRef, useEffect } from 'react';
${init}

export function Card({ card, onAction }) {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    sia.render(card, node, { onAction });
    return () => node.replaceChildren();
  }, [card, onAction]);
  return <div ref={ref} />;
}`],
    ["Vue", `<script setup>
import { ref, watchEffect } from 'vue';
${init}

const props = defineProps(['card', 'onAction']);
const node = ref(null);
watchEffect(() => {
  if (!node.value) return;
  node.value.replaceChildren();
  sia.render(props.card, node.value, { onAction: props.onAction });
});
</script>
<template><div ref="node"></div></template>`]
  ];
  const configs = [
    ["服务地址", url],
    ["JSON 配置", JSON.stringify({ mcpServers: {
      [product.product_id]: { url, headers: { Authorization: "Bearer <MCP_TOKEN>" } }
    } }, null, 2)]
  ];
  const modes = [
    {
      label: "前端接入（SDK）", icon: "code", title: "在网页中嵌入组件",
      desc: "安装 @sia/components，选择框架并接入已有智能体的卡片消息。",
      note: "将 card 替换为智能体返回的卡片，并通过 onAction 回传用户操作。",
      items: examples
    },
    {
      label: "后端接入（MCP）", icon: "plug", title: "连接已有智能体",
      desc: "在智能体平台添加 MCP 服务，填入服务地址或导入 JSON 配置。",
      note: "展示交互卡片需要宿主平台支持对应的组件协议。",
      items: configs
    }
  ];
  const panel = e("section.agent-access-section", { role: "tabpanel" });
  const code = e("div.access-snippet");
  const formats = e("div.access-formats", { role: "group", "aria-label": "配置格式" });
  let active = 0;
  const selected = [0, 0];
  function selectFormat(index) {
    selected[active] = index;
    const [label, value] = modes[active].items[index];
    Array.from(formats.children).forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    const address = label === "服务地址";
    const copyLabel = address ? "复制地址" : active ? "复制配置" : "复制代码";
    w(code, F(value, label, active || address ? null : token, copyLabel));
  }
  const tabs = modes.map((mode, i) => e("button", {
    type: "button", role: "tab", onclick: () => selectMode(i),
    onkeydown: event => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      selectMode(event.key === "Home" ? 0 : event.key === "End" ? 1 : 1 - i);
      tabs[active].focus();
    }
  }, [$(mode.icon), mode.label]));
  function selectMode(index) {
    active = index;
    const mode = modes[index];
    tabs.forEach((tab, i) => {
      tab.tabIndex = i === index ? 0 : -1;
      tab.setAttribute("aria-selected", String(i === index));
    });
    panel.setAttribute("aria-label", mode.label);
    w(formats, mode.items.map(([label], i) => e("button", {
      type: "button", onclick: () => selectFormat(i)
    }, label)));
    selectFormat(selected[index]);
    w(panel, accessHeading(mode.icon, mode.title, mode.desc), formats, code,
      index ? e("div.access-meta", {}, "配置示例　Streamable HTTP　 /　 Bearer Token") : null,
      e("div.access-note", {}, [$("info"), mode.note]));
  }
  selectMode(0);
  const actions = e("div.access-actions", {}, [
    e("button.btn", { type: "button", onclick: () => testComponentAccess(product) }, "测试连接")
  ]);
  const node = e("div.pd-access.agent-component-access", {}, [
    e("div.access-intro", {}, [
      e("b", {}, "接入方式"),
      e("p", {}, "按使用场景任选一种方式即可。切换标签只查看配置，不影响现有接入。")
    ]),
    e("div.access-modes", { role: "tablist", "aria-label": "接入方式" }, tabs),
    panel, inDrawer ? null : actions
  ]);
  return { node, actions };
}

const accessInfo = description => e("span.pd-i", {
  "data-tip": description, tabindex: 0, "aria-label": description
}, $("info"));

function renderApiKeyManagement(product, secondaryAction = null) {
  const section = e("section.pd-sec");
  const endpoint = `/api/v2/products/${encodeURIComponent(product.product_id)}/api-keys`;
  let keys = product.api_keys || [];

  function updateProduct(updated) {
    keys = updated.api_keys || [];
    renderKeys();
  }

  async function generateKey(button) {
    await D(section, () => D(button, async () => {
      const nameInput = e("input.in", {
        id: "api-key-name", maxlength: 40, placeholder: "例如：生产环境"
      });
      const response = await oe({
        title: "生成 API Key", okText: "生成",
        body: e("div.field", {}, [
          e("label", { for: nameInput.id }, "名称（选填）"),
          nameInput
        ]),
        onOk: () => I(endpoint, { body: { name: nameInput.value.trim() } })
      });
      if (!response) return;
      updateProduct(response.product);
      await oe({
        title: "API Key 已生成", okText: "我已保存", cancelText: null,
        body: e("div", {}, [
          e("p.lib-p", { style: "margin:0 0 10px" }, "完整 Key 只显示这一次，关闭后只能看到前后几位。"),
          Q(response.key, "API Key")
        ])
      });
      section.querySelector("button")?.focus();
    }));
  }

  async function deleteKey(button, key) {
    await D(section, () => D(button, async () => {
      const label = key.name ? `「${key.name}」(${key.masked})` : key.masked;
      const confirmed = await M(
        `删除 API Key ${label}？`,
        "用这个 Key 的调用会立即失败，删除后不能恢复。",
        { okText: "删除", danger: true }
      );
      if (!confirmed) return;
      try {
        const { product: updated } = await I(`${endpoint}/${encodeURIComponent(key.id)}`, { method: "DELETE" });
        updateProduct(updated);
        section.querySelector("button")?.focus();
        P("已删除");
      } catch (error) {
        P(error.message, { error: true });
      }
    }));
  }

  function showKeyData(key) {
    return oe({
      title: "API Key 数据", okText: "关闭", cancelText: null,
      body: e("div.pd-key-data", {}, [
        e("dl", {}, [
          e("dt", {}, "名称"), e("dd", {}, key.name || "未命名"),
          e("dt", {}, "API Key"), e("dd.mono", {}, key.masked),
          e("dt", {}, "创建时间"), e("dd", {}, key.created_at ? V(key.created_at) : "—")
        ]),
        e("div.pd-kempty", {}, "暂无按 API Key 统计的调用数据")
      ])
    });
  }

  function renderKeys() {
    const generate = e("button.btn.s.p", {
      type: "button", onclick: event => generateKey(event.currentTarget)
    }, [$("plus"), "生成 API Key"]);
    const columns = [
      {
        key: "name", label: "名称",
        render: key => key.name || e("span.muted", {}, "未命名")
      },
      { key: "masked", label: "API Key", nowrap: true, render: key => e("span.mono", {}, key.masked) },
      { key: "created_at", label: "创建时间", w: "190px", render: key => key.created_at ? V(key.created_at) : "—" },
      {
        key: "actions", label: "操作", w: "118px", align: "right", nowrap: true,
        render: key => e("div.pd-key-actions", {}, [
          e("button.btn.g.s", {
            type: "button", "aria-label": `查看 API Key ${key.masked} 的数据`,
            onclick: () => showKeyData(key)
          }, "数据"),
          e("button.btn.g.s.pd-key-delete", {
            type: "button", "aria-label": `删除 API Key ${key.masked}`,
            onclick: event => deleteKey(event.currentTarget, key)
          }, "删除")
        ])
      }
    ];
    const list = keys.length ? me(columns, keys, { dense: true, flush: true, caption: "API Key 列表" })
      : e("div.pd-kempty", {}, "还没有 API Key");
    if (keys.length) list.classList.add("pd-key-table");
    w(section,
      e("div.pd-h", {}, [
        e("h2.dh", {}, "API Key"),
        accessInfo("服务端调用时放在 Authorization 头里，按这个产品的默认路由策略选模型"),
        e("span.sp"), secondaryAction, generate
      ]),
      list
    );
  }

  renderKeys();
  return section;
}

function renderExternalRouting(product) {
  const example = [
    `curl -X POST "${B()}/v1/route"`,
    '  -H "Authorization: Bearer <API_KEY>"',
    '  -H "Content-Type: application/json"',
    `  --data '{"text":"你好"}'`
  ].join(" \\\n");
  const guide = e("section.pd-sec.agent-route-guide", {
    id: "agent-route-guide", hidden: true
  }, [
    e("h2.dh", {}, "服务端调用示例"),
    e("p.help", {}, "使用 POST 请求，将已生成的 API Key 填入 Authorization 请求头。"),
    F(example, "路由接入示例")
  ]);
  const guideButton = e("button.btn.s", {
    type: "button", "aria-expanded": "false", "aria-controls": guide.id,
    onclick: event => {
      guide.hidden = !guide.hidden;
      event.currentTarget.setAttribute("aria-expanded", String(!guide.hidden));
    }
  }, [$("code"), "接入方式"]);
  return e("div.pd-access", {}, [
    renderApiKeyManagement(product, guideButton),
    guide
  ]);
}

async function openRoutingAccess(productId) {
  const product = await loadAccessProduct(productId);
  const content = productId === "assistant" ? renderBuiltinRouting() : renderExternalRouting(product);
  await oe({
    title: "路由接入配置", side: true, okText: "完成", cancelText: "",
    body: e("div.agent-access-drawer-body", {}, [agentAccessCard(product), content])
  });
}

// 授权动作：组件能触发的动作按 Agent 登记，数据由 console/shared/actions.js 的 SiaActions 读写。
async function openActionList(product) {
  ie();
  const actions = window.SiaActions;
  if (!actions) {
    P("授权动作清单没有加载，刷新页面后重试", { error: true });
    return;
  }
  const productId = product.product_id;
  const section = e("section.pd-sec");
  let flashId = null;

  function focusRow(id) {
    const button = id ? [...section.querySelectorAll("[data-action-edit]")]
      .find(item => item.dataset.actionEdit === id) : null;
    (button || section.querySelector("button"))?.focus();
  }

  async function editAction(action = null) {
    const isNew = !action;
    let type = actions.typeOf(action?.type).key;
    let confirmRequired = Boolean(action?.confirm);

    function field(label, input, hint, { required = false } = {}) {
      const help = e("div.help", { id: `${input.id}-help` }, hint);
      const labelNode = e(required ? "label.req" : "label", { for: input.id }, label);
      input.setAttribute("aria-describedby", help.id);
      input.addEventListener("input", () => {
        w(help, hint);
        help.classList.remove("err");
        input.removeAttribute("aria-invalid");
      });
      return {
        input, label: labelNode, node: e("div.field", {}, [labelNode, input, help]),
        error(message) {
          w(help, message);
          help.classList.add("err");
          input.setAttribute("aria-invalid", "true");
        }
      };
    }

    const idField = field("动作标识", e("input.in.mono", {
      id: "sia-action-id", value: action?.id || "", maxlength: 40, readonly: !isNew,
      autocomplete: "off", spellcheck: "false", placeholder: "例如：refund_order", "aria-required": "true"
    }), isNew ? "只能用字母、数字、下划线和短横线，保存后不能修改" : "动作标识保存后不能修改", { required: true });
    const nameField = field("名称", e("input.in", {
      id: "sia-action-name", value: action?.name || "", maxlength: 20, placeholder: "例如：申请退款", "aria-required": "true"
    }), "", { required: true });
    const targetField = field("目标", e("input.in", {
      id: "sia-action-target", value: action?.target || "", maxlength: 200, autocomplete: "off", "aria-required": "true"
    }), "可以带参数，写成 {参数名}", { required: true });
    const noteField = field("说明（选填）", e("input.in", {
      id: "sia-action-note", value: action?.note || "", maxlength: 60, placeholder: "给配置的人看，例如：提交后不能撤销"
    }), "");

    const typeBox = e("div");
    function renderType(focus = false) {
      const current = actions.typeOf(type);
      const switcher = ue(actions.TYPES.map(item => [item.key, item.label]), current.key, next => {
        type = next;
        renderType(true);
        targetField.input.dispatchEvent(new Event("input"));
      });
      switcher.setAttribute("aria-labelledby", "sia-action-type-label");
      w(typeBox, switcher);
      w(targetField.label, current.targetLabel);
      targetField.input.placeholder = current.placeholder;
      if (focus) switcher.querySelector('[aria-pressed="true"]').focus();
    }
    renderType();

    const confirmSwitch = e("button.sw" + (confirmRequired ? ".on" : ""), {
      type: "button", role: "switch", "aria-checked": String(confirmRequired),
      "aria-labelledby": "sia-action-confirm-label", "aria-describedby": "sia-action-confirm-help",
      onclick: () => {
        confirmRequired = !confirmRequired;
        confirmSwitch.classList.toggle("on", confirmRequired);
        confirmSwitch.setAttribute("aria-checked", String(confirmRequired));
      }
    });

    const read = () => ({
      id: isNew ? idField.input.value.trim() : action.id,
      name: nameField.input.value.trim(),
      type,
      target: targetField.input.value.trim(),
      confirm: confirmRequired,
      note: noteField.input.value.trim()
    });
    const initial = JSON.stringify(read());

    const pending = oe({
      title: isNew ? "新增动作" : "编辑动作", size: "m", okText: isNew ? "新增" : "保存",
      body: e("div.pd-act-form", {}, [
        idField.node,
        nameField.node,
        e("div.field", {}, [e("span.lb", { id: "sia-action-type-label" }, "类型"), typeBox]),
        targetField.node,
        e("div.field", {}, [
          e("span.lb", { id: "sia-action-confirm-label" }, "二次确认"),
          e("div.pd-act-switch", {}, [
            confirmSwitch,
            e("span.help", { id: "sia-action-confirm-help" }, "打开后，用户触发这个动作前要再确认一次，组件里不能关掉")
          ])
        ]),
        noteField.node
      ]),
      dirty: () => JSON.stringify(read()) !== initial,
      onOk: () => {
        const next = read();
        const invalid = [];
        if (isNew) {
          if (!next.id) invalid.push([idField, "请填写动作标识"]);
          else if (!/^[A-Za-z0-9_-]+$/.test(next.id)) invalid.push([idField, "只能用字母、数字、下划线和短横线"]);
          else if (actions.get(next.id, productId)) invalid.push([idField, `已有动作用了「${next.id}」，换一个标识`]);
        }
        if (!next.name) invalid.push([nameField, "请填写名称"]);
        if (!next.target) invalid.push([targetField, `请填写${actions.typeOf(type).targetLabel}`]);
        if (invalid.length) {
          for (const [item, message] of invalid) item.error(message);
          // 提示已经写在各输入框下面，这里不再重复一遍
          throw Object.assign(new Error(""), { field: invalid[0][0].input });
        }
        actions.upsert(next, productId);
        return next;
      }
    });
    if (!isNew) nameField.input.focus();
    const saved = await pending;
    if (!saved) return;
    flashId = isNew ? saved.id : null;
    renderList();
    focusRow(saved.id);
    P(isNew ? `已新增动作「${saved.name}」` : "已保存");
  }

  async function deleteAction(action) {
    const confirmed = await M(
      `删除动作「${action.name}」？`,
      "删除后，组件不能再绑定这个动作，不能恢复。",
      { okText: "删除", danger: true }
    );
    if (!confirmed) return;
    if (!actions.remove(action.id, productId)) {
      P("有组件在用，不能删除", { error: true });
      renderList();
      return;
    }
    renderList();
    focusRow(null);
    P("已删除");
  }

  function renderList() {
    const items = actions.list(productId);
    const add = () => e("button.btn.s.p", {
      type: "button", onclick: () => editAction()
    }, [$("plus"), "新增动作"]);
    const columns = [
      { key: "id", label: "动作标识", nowrap: true, render: action => e("span.mono", {}, action.id) },
      {
        key: "name", label: "名称",
        render: action => e("div.pd-act-name", {}, [
          e("b", {}, action.name), action.note ? e("small", {}, action.note) : null
        ])
      },
      { key: "type", label: "类型", nowrap: true, render: action => actions.typeLabel(action.type) },
      {
        key: "target", label: "目标",
        // 接口和跳转地址用等宽字，并允许在每个 / 后面换行；回写文案是一句话，用正文字体
        render: action => action.type === "reply"
          ? e("span.pd-act-target", {}, action.target)
          : e("span.mono.pd-act-target", {}, String(action.target).split("/").flatMap(
            (part, index, parts) => index < parts.length - 1 ? [`${part}/`, e("wbr")] : [part]
          ))
      },
      {
        key: "confirm", label: "二次确认", nowrap: true,
        render: action => action.confirm ? "是" : e("span.muted", {}, "否")
      },
      {
        key: "refs", label: "引用", nowrap: true,
        render: action => {
          const refs = action.refs || [];
          if (!refs.length) return e("span.muted", {}, "未引用");
          return e("span.pd-act-refs", {
            tabindex: 0, "data-tip": refs.join("、"),
            "aria-label": `被 ${refs.length} 个组件引用：${refs.join("、")}`
          }, `${refs.length} 个组件`);
        }
      },
      {
        key: "ops", label: "操作", w: "112px", align: "right", nowrap: true,
        render: action => {
          const locked = (action.refs || []).length > 0;
          return e("div.pd-key-actions", {}, [
            e("button.btn.g.s", {
              type: "button", "data-action-edit": action.id, "aria-label": `编辑动作 ${action.name}`,
              onclick: () => editAction(action)
            }, "编辑"),
            locked ? e("button.btn.g.s.is-disabled", {
              type: "button", "aria-disabled": "true", "data-tip": "有组件在用，不能删除",
              "aria-label": `删除动作 ${action.name}：有组件在用，不能删除`
            }, "删除") : e("button.btn.g.s.pd-key-delete", {
              type: "button", "aria-label": `删除动作 ${action.name}`,
              onclick: () => deleteAction(action)
            }, "删除")
          ]);
        }
      }
    ];
    const list = items.length
      ? me(columns, items, {
        dense: true, flush: true, caption: "授权动作列表",
        rowClass: action => action.id === flashId ? "pp-new" : ""
      })
      : e("div.pd-kempty", {}, [e("div", {}, "还没有登记动作，组件暂时没有可以绑定的动作。"), add()]);
    if (items.length) list.classList.add("pd-key-table");
    flashId = null;
    w(section,
      e("div.pd-h", {}, [
        e("p.pp-p", {}, "组件能触发的动作要先在这里登记，新增组件时只能从这里选。"),
        e("span.sp"), items.length ? add() : null
      ]),
      list
    );
  }

  renderList();
  await oe({
    title: "授权动作", side: true, okText: "完成", cancelText: null,
    sub: e("span.pp-nm", {}, [ve(product, 24), e("b", {}, product.name)]),
    body: e("div.pd-access.pd-actions", {}, section)
  });
}

async function H(t=null){const n=t?`?scope=${encodeURIComponent(t)}`:"?scope=assistant",[r,l,s,d,i,p]=await Promise.all([I("/api/v2/themes"),I("/api/v2/components?group=common"),I("/v1/route-groups"+n),I("/v1/policies"+n),I("/api/v2/bootstrap"+n),I("/api/v2/products")]);return{sq:n,themes:r.themes,common:l.components.filter(u=>u.status==="active"),groups:s.groups,policies:d.policies,ws:i.workspace,products:p.products}}let q=localStorage.getItem("pp-prev-comp")||"cmp-clarify";function xe(t,n,r){const l=e("div.pp-themes"),s=e("div.pp-prev"),d=(t.common||[]).filter(o=>o.sample&&o.renderer!=="custom");d.some(o=>o.id===q)||(q=d[0]?.id||"");const i=e("select.in.s",{"aria-label":"\u9884\u89C8\u7684\u7EC4\u4EF6"},d.map(o=>e("option",{value:o.id},o.name)));i.value=q,i.onchange=()=>{q=i.value,localStorage.setItem("pp-prev-comp",q),p()};const p=()=>{const o=t.themes.find(_=>_.id===n()),b=d.find(_=>_.id===q);if(s.style.background=o?.tokens.page_bg||"",!o||!b)return w(s,e("p.sm.muted",{},"\u9009\u4E00\u4E2A\u4E3B\u9898"));const f=b.kind||(ye.has(b.renderer)?"display":"interactive");w(s,ae({id:"pp-prev-"+b.id,component_id:b.id,component_name:b.name,renderer:b.renderer,kind:f,params:b.sample,texts:b.texts||{},state:f==="display"?"shown":"interactive",values:null,style:be(o.tokens)},{onAction:async()=>{throw new Error("\u9884\u89C8\u91CC\u4E0D\u80FD\u63D0\u4EA4")}}))},u=()=>{w(l,t.themes.map(o=>e("button.pp-theme"+(o.id===n()?".on":""),{type:"button","aria-pressed":String(o.id===n()),onclick:()=>{r(o.id),u()}},[e("span.pp-sws",{},["primary","accent","surface"].map(b=>e("i",{style:`background:${o.tokens[b]}`}))),e("span",{},o.name)]))),p()};return u(),e("div.pp-look",{},[e("div",{},[l]),e("div.pp-prevbox",{},[e("div.pp-prevbar",{},[e("span.sm.muted",{},"\u9884\u89C8"),i]),s])])}const ye=new Set(["chart","table","timeline","metrics","card","card_list"]),se=new Map;function Ne(t){if(se.has(t.id))return se.get(t.id);const n=e("div.pp-thumb",{"aria-hidden":"true",inert:!0});if(t.renderer==="custom"||!t.sample)n.append(e("div.pp-thumb-ph",{},$("layers")));else{const r=t.kind||(ye.has(t.renderer)?"display":"interactive");try{n.append(e("div.inner",{},ae({id:"thumb-"+t.id,component_id:t.id,component_name:t.name,renderer:t.renderer,kind:r,params:t.sample,texts:t.texts||{},state:r==="display"?"shown":"interactive",values:null,values_schema:t.values_schema,style:null},{readonly:!0,latest:!1})))}catch{n.append(e("div.pp-thumb-ph",{},$("layers")))}}return se.set(t.id,n),n}function at(t,n,r){const l=e("div.pp-pick"),s=[...new Set(t.common.map(p=>p.category))],d=()=>n.size===t.common.length,i=()=>w(l,[e("div.pp-setrow",{},[e("div.grow",{},e("b",{},`\u5DF2\u9009 ${n.size} / ${t.common.length} \u4E2A\u7EC4\u4EF6`)),e("button.btn.s",{type:"button",onclick:()=>{d()?n.clear():t.common.forEach(p=>n.add(p.id)),i(),r?.()}},d()?"\u53D6\u6D88\u5168\u9009":"\u5168\u9009")]),...s.map(p=>e("div.grp",{},[e("div.gh",{},p),e("div.items",{},t.common.filter(u=>u.category===p).map(u=>{const o=n.has(u.id);return e("label.pp-ccard"+(o?".on":""),{title:u.intent||""},[Ne(u),e("div.pp-cbody",{},[e("input",{type:"checkbox",checked:o,"aria-label":`\u9009\u62E9 ${u.name}`,onchange:b=>{b.target.checked?n.add(u.id):n.delete(u.id),i(),r?.()}}),e("span",{},[u.name,e("small",{},u.intent||"")])])])}))]))]);return i(),l}const it=(t,n)=>{const r=e("button.sw",{type:"button","aria-labelledby":"pp-auto-l"}),l=()=>{r.classList.toggle("on",!!t()),r.setAttribute("aria-pressed",String(!!t()))};return r.onclick=()=>{n(!t()),l()},l(),e("div.pp-auto",{},[r,e("span",{id:"pp-auto-l",onclick:()=>r.click()},"\u81EA\u52A8\u52A0\u5165\u4EE5\u540E\u4E0A\u7EBF\u7684\u901A\u7528\u7EC4\u4EF6")])};function de(t,n,r,l,s,d=null){const i=e("div"),p=async h=>D(h,async()=>{try{const g=await I("/v1/policies"+(t.sq||"")),v=await I("/v1/route-groups"+(t.sq||""));t.policies=g.policies,t.groups=v.groups,_()}catch(g){P(g.message,{error:!0})}}),u=h=>(h.params?.route_type||h.route_type)==="manual",o=h=>t.groups.find(g=>g.group_id===h)?.name||"",b=h=>{const g=h.params||{};return[u(h)?"\u624B\u52A8":"\u667A\u80FD",u(h)?"\u4E0D\u53C2\u4E0E\u667A\u80FD\u8BC4\u5206":`\u6210\u672C\u2014\u6548\u679C ${g.alpha??.5}`,g.default_aggregation==="on"?"\u9ED8\u8BA4\u805A\u5408":h.allow_aggregation?"\u9ED8\u8BA4\u4E0D\u805A\u5408 \xB7 \u7528\u6237\u53EF\u5F00":"\u4E0D\u805A\u5408",h.model_whitelist?.length?`${h.model_whitelist.length} \u4E2A\u5019\u9009\u6A21\u578B`:"\u5168\u90E8\u6A21\u578B"].join(" \xB7 ")},f=h=>e("span.pp-pav"+(h&&u(h)?".m":""),{},$(h&&u(h)?"sliders":"route")),_=()=>{l()&&!t.policies.some(y=>y.policy_id===l())&&s("");const h=t.policies.find(y=>y.policy_id===l()),g=t.policies.length>0,v=e("button.pp-ptrig",{type:"button",id:"pp-defpol","aria-haspopup":"listbox","aria-expanded":"false",disabled:!g},h?[f(h),e("span.pp-pt",{},[e("span.n",{},[h.name,e("span.pp-pg",{},o(h.route_group_id))]),h.hint?e("span",{},h.hint):null,e("span.pp-pf",{},b(h))]),$("down")]:[e("span.pp-pav.empty",{},$("route")),e("span.pp-pt",{},[e("span.n.muted",{},g?"\u8BF7\u9009\u62E9\u7B56\u7565":"\u8FD8\u6CA1\u6709\u7B56\u7565")]),$("down")]);v.onclick=()=>O(v),w(i,e("div.field",{style:"margin-bottom:0"},[e("div.pd-lbl",{},[e("label.req",{for:"pp-defpol"},"\u9ED8\u8BA4\u8DEF\u7531\u7B56\u7565"),d?e("span.pd-i",{"data-tip":d,tabindex:0,role:"img","aria-label":d},$("info")):null]),v,g?null:e("div.help",{},["\u8FD8\u6CA1\u6709\u7B56\u7565\u3002",e("a",{href:"#/policies",target:"_blank",rel:"noopener"},"\u65B0\u5EFA\u7B56\u7565")," ",e("button.btn.g.s",{type:"button",onclick:y=>p(y.currentTarget)},[$("refresh"),"\u5237\u65B0"])])]))};function O(h){document.querySelector(".pp-pop")?.remove();const g=t.groups.map(a=>({g:a,ps:t.policies.filter(m=>m.route_group_id===a.group_id)})).filter(a=>a.ps.length),v=a=>{T(),r(a.route_group_id),s(a.policy_id),_()},y=a=>{const m=a.policy_id===l();return e("button.pp-popt"+(m?".on":""),{type:"button",role:"option","aria-selected":String(m),onclick:()=>v(a)},[f(a),e("span.pp-pt",{},[e("span.n",{},[a.name,a.system_preset?e("span.pp-pg",{},"\u7CFB\u7EDF"):null]),e("span",{},a.hint||""),e("span.pp-pf",{},b(a))]),m?$("check"):null])},k=e("div.pp-pop",{role:"listbox","aria-label":"\u9009\u62E9\u9ED8\u8BA4\u7B56\u7565"},g.flatMap(({g:a,ps:m})=>[e("div.pp-ph",{},[a.name,e("span",{},`${m.length} \u6761`)]),...m.map(y)]));document.body.append(k);const K=h.getBoundingClientRect(),L=innerHeight-K.bottom-16,A=K.top-16,c=L<Math.min(k.scrollHeight,320)&&A>L;Object.assign(k.style,{left:Math.min(K.left,innerWidth-Math.max(380,K.width)-12)+"px",width:Math.max(380,K.width)+"px",maxHeight:Math.min(480,c?A:L)+"px",...c?{top:"auto",bottom:innerHeight-K.top+6+"px"}:{top:K.bottom+6+"px",bottom:"auto"}}),h.classList.add("open"),h.setAttribute("aria-expanded","true");const E=a=>{!k.contains(a.target)&&!h.contains(a.target)&&T()},x=a=>{a.key==="Escape"&&(a.preventDefault(),a.stopImmediatePropagation(),T(),h.focus())};function T(){k.remove(),h.classList.remove("open"),h.setAttribute("aria-expanded","false"),document.removeEventListener("mousedown",E),document.removeEventListener("keydown",x,!0),removeEventListener("hashchange",T),document.removeEventListener("scroll",S,!0)}const S=a=>{k.contains(a.target)||T()};setTimeout(()=>{document.addEventListener("mousedown",E),document.addEventListener("keydown",x,!0),addEventListener("hashchange",T),document.addEventListener("scroll",S,!0),k.querySelector(".on, button")?.focus()})}return _(),i}const R=(t,n)=>t?.keys?.[n]?.value||"",Be=t=>`${new URL(Z("/"),location.href).href}?product=${encodeURIComponent(t.product_id)}&key=${encodeURIComponent(R(t,"frontend"))}`,le=t=>["// \u670D\u52A1\u7AEF\uFF08Node.js 18+\uFF09\uFF1A\u628A\u7528\u6237\u7684\u8BDD\u8F6C\u7ED9\u667A\u80FD\u4EA4\u4E92\u52A9\u624B\uFF0C\u62FF\u56DE\u56DE\u7B54\u548C\u5361\u7247",`const SIA = '${B()}';`,`const SECRET = '${R(t,"backend")}'; // \u53EA\u653E\u5728\u670D\u52A1\u7AEF\uFF0C\u4E0D\u8981\u5199\u8FDB\u7F51\u9875`,"","export async function ask(userId, text, sessionId) {","  const headers = { Authorization: 'Bearer ' + SECRET, 'Content-Type': 'application/json' };","  if (!sessionId) {","    const s = await fetch(SIA + '/api/v2/runtime/sessions', { method: 'POST', headers, body: JSON.stringify({ user_ref: userId }) });","    sessionId = (await s.json()).session_id;","  }","  const r = await fetch(SIA + '/api/v2/runtime/sessions/' + sessionId + '/messages', { method: 'POST', headers, body: JSON.stringify({ text }) });","  return { sessionId, ...(await r.json()) }; // \u56DE\u7B54\u6B63\u6587\u548C\u5361\u7247","}"].join(`
`),Ue=t=>`# \u670D\u52A1\u7AEF\uFF1A\u53EA\u505A\u6A21\u578B\u8DEF\u7531
curl ${B()}/v1/route \\
  -H "Authorization: Bearer ${(t.route_keys||[]).find(n=>n.is_default)?.value||R(t,"routing")}" \\
  -H "Content-Type: application/json" -d '{"text":"\u4F60\u597D"}'`,Q=(t,n,r)=>e("div.pp-urlrow",{},[e("input.in.mono",{value:t,readonly:!0,"aria-label":n,onfocus:l=>l.target.select()}),e("button.btn.s",{type:"button",onclick:()=>G(t)},[$("copy"),"\u590D\u5236"]),r||null]),J=(t,n,r,l)=>e("div.pp-out",{},[e("div.pp-sub",{},[t,e("span.sp"),l||null]),n?e("div.help",{style:"margin:-4px 0 8px"},n):null,...r]),we=t=>R(t,"frontend"),He=()=>B().replace(/^https?:\/\/api\./,"https://cdn."),_e=t=>[`<!-- \u667A\u80FD\u4EA4\u4E92\u7EC4\u4EF6\uFF1A\u653E\u5728\u9875\u9762 </body> \u524D\u3002\u52A0\u8F7D\u300C${t.name}\u300D\u7684\u7EC4\u4EF6\u5305\uFF08\u7EC4\u4EF6\u6E05\u5355 + \u7FFB\u8BD1\u5668\uFF09\uFF0C\u7EC4\u4EF6\u66F4\u65B0\u540E\u81EA\u52A8\u62FF\u5230\u65B0\u7248\u672C -->`,`<script src="${He()}/sia/loader.js" data-product="${t.product_id}" data-token="${we(t)}" async><\/script>`,"<script>","  window.SIA = window.SIA || { q: [] };","  // Agent \u7684\u56DE\u7B54\u91CC\u5E26\u5361\u7247\u65F6\u4EA4\u7ED9 SIA \u6E32\u67D3\uFF1B\u7528\u6237\u5728\u5361\u7247\u4E0A\u7684\u64CD\u4F5C\u56DE\u4F20\u7ED9\u4F60\u7684 Agent","  SIA.q.push(['onAction', action => yourAgent.send(action)]);","<\/script>"].join(`
`),ke=t=>["# \u5B89\u88C5","npm i @sia/components","","// \u521D\u59CB\u5316\uFF1A\u7EC4\u4EF6\u5305\u7F13\u5B58\u5728\u672C\u5730\uFF0C\u6709\u65B0\u7248\u672C\u65F6\u81EA\u52A8\u66F4\u65B0","import { createSIA } from '@sia/components';","",`const sia = createSIA({ product: '${t.product_id}', token: '${we(t)}', cache: 'auto' });`,"","// Agent \u56DE\u7B54\u91CC\u5E26\u5361\u7247\u65F6\u6E32\u67D3\uFF1B\u7528\u6237\u64CD\u4F5C\u56DE\u4F20\u7ED9\u4F60\u7684 Agent","sia.render(card, container, { onAction: action => yourAgent.send(action) });"].join(`
`);let j=localStorage.getItem("pp-access")||"embed";function je(t,{onRotate:n}={}){const r=t.bundle||{},l=e("div"),s=e("div.pp-test"),d=t.product_id,i=e("button.btn.s",{type:"button",onclick:o=>D(o.currentTarget,async()=>{w(s,e("div.sm.muted",{},"\u6B63\u5728\u6D4B\u8BD5\u2026"));try{const b=await I(`/api/v2/products/${d}/test`,{body:{}});w(s,e("div.pp-tres"+(b.ok?"":".bad"),{},[e("div.pp-thead",{},[$(b.ok?"check":"warn"),e("b",{},b.ok?"\u94FE\u8DEF\u6B63\u5E38":"\u6709\u672A\u901A\u8FC7\u7684\u9879"),e("span.sm.muted",{},V(b.tested_at))]),e("ol.pp-tsteps",{},b.steps.map(f=>e("li"+(f.ok?".ok":f.skipped?".skip":".no"),{},[e("span.pp-tdot",{},f.ok?$("check"):f.skipped?"\u2013":$("x")),e("span.nm",{},f.name),e("span.sm.t2",{},f.detail),e("span.xs.muted.mono",{},f.ok?`${f.ms} ms`:"")])))]))}catch(b){w(s,e("div.sm",{style:"color:var(--red)"},b.message))}})},[$("send"),"\u6D4B\u8BD5\u8FDE\u63A5"]),p=e("details.lib-det.pp-det",{},[e("summary",{},"\u66F4\u65B0\u8BB0\u5F55"),e("ul.pp-blog",{},(r.log||[]).map(o=>e("li",{},[e("span.mono",{},`v${o.v}`),e("span",{},o.reason),e("span.xs.muted",{},V(o.at))])))]),u=()=>w(l,ue([["embed","\u5D4C\u5165\u4EE3\u7801"],["sdk","SDK"]],j,o=>{j=o,localStorage.setItem("pp-access",o),u()}),j==="embed"?J("","\u653E\u8FDB\u7F51\u9875\uFF0C\u50CF\u57CB PV \u4EE3\u7801\u4E00\u6837\uFF1B\u9875\u9762\u6253\u5F00\u65F6\u62C9\u53D6\u8FD9\u4E2A\u4EA7\u54C1\u6700\u65B0\u7684\u7EC4\u4EF6\u5305",[F(_e(t),"\u5D4C\u5165\u4EE3\u7801")]):J("","\u6253\u5305\u8FDB\u4F60\u7684\u5DE5\u7A0B\uFF0C\u9002\u5408\u8981\u5728\u672C\u5730\u5C01\u88C5\u7684\u5F00\u53D1\u8005\uFF1B\u548C\u5D4C\u5165\u4EE3\u7801\u662F\u540C\u4E00\u5957\u80FD\u529B",[F(ke(t),"SDK \u4EE3\u7801")]));return u(),e("div.card.pp-sec",{},[e("div.ch",{},[e("h3",{},"\u63A5\u5165\u65B9\u5F0F"),e("div.meta-r",{},e("a",{href:"#/docs"},"\u63A5\u5165\u6587\u6863"))]),e("div.pp-bundle",{},[e("div",{},[e("b",{},`\u7EC4\u4EF6\u5305 v${r.version||1}`),e("span.sm.t2",{},` \xB7 ${r.components??"\u2014"} \u4E2A\u7EC4\u4EF6 \xB7 ${r.size_kb??"\u2014"} KB \xB7 ${r.built_at?V(r.built_at)+" \u66F4\u65B0":""}`),e("div.help",{},"\u7EC4\u4EF6\u4E0A\u7EBF\u3001\u4E0B\u7EBF\u6216\u6539\u4E86\u6837\u5F0F\u540E\uFF0C\u81EA\u52A8\u91CD\u65B0\u6253\u5305\uFF1B\u63A5\u5165\u65B9\u4E0D\u7528\u6539\u4EE3\u7801")]),e("span.sp"),i]),s,p,e("div.pp-sub",{style:"margin-top:var(--s4)"},["\u524D\u7AEF",e("span.sp"),e("button.btn.g.s",{type:"button",onclick:o=>window.__ppRotate?.(o.currentTarget,"frontend","\u524D\u7AEF Key")},[$("refresh"),"\u91CD\u65B0\u751F\u6210\u524D\u7AEF Key"])]),l,e("div.pp-sub",{style:"margin-top:var(--s4)"},["\u540E\u7AEF\u4EE3\u7801",e("span.sp"),e("button.btn.g.s",{type:"button",onclick:o=>window.__ppRotate?.(o.currentTarget,"backend","\u540E\u7AEF Key")},[$("refresh"),"\u91CD\u65B0\u751F\u6210\u540E\u7AEF Key"])]),e("div.help",{style:"margin:-4px 0 8px"},"\u653E\u5728\u4F60\u7684\u670D\u52A1\u7AEF\uFF0C\u5DF2\u5E26\u540E\u7AEF Key"),F(le(t),"\u540E\u7AEF\u4EE3\u7801",R(t,"backend"))])}const $e=(t,n)=>fe([["interaction","\u667A\u80FD\u4EA4\u4E92"],["routing","\u6A21\u578B\u8DEF\u7531"]],n,r=>{r!==n&&Y(r==="routing"?`products/${t}/routing`:`products/${t}`)});function ce(t,n,r){W(t);try{sessionStorage.setItem("np-switched",n||t)}catch{}/* 2026-12-10 审查：先改 hash 会让路由在刷新前用旧的产品列表渲染组件库，把当前产品写回默认；改用 replaceState 不触发路由 */history.replaceState(null,"",location.pathname+location.search+"#/"+r),location.reload()}const Me=(t,n)=>e("button.btn.s",{type:"button",onclick:()=>ce(t,n,"library")},[$("box"),"\u5728\u7EC4\u4EF6\u5E93\u91CC\u8BBE\u7F6E"]);async function Ge(t){const n=e("div.page.pp-wiz");t.append(n);const r=he();w(n,ge(4));let l;try{l=await H()}catch(a){return w(n,te(a,()=>Ge(t))),()=>r.off()}const s=l.groups.find(a=>a.group_id===l.ws.default_group_id)||l.groups[0],d=l.policies.find(a=>a.policy_id===l.ws.default_policy_id&&a.route_group_id===s?.group_id)||l.policies.find(a=>a.route_group_id===s?.group_id),i={name:"",origins:"",theme:l.ws.theme_id||l.themes[0]?.id,group:s?.group_id||"",policy:d?.policy_id||""},p=["\u4EA7\u54C1","\u6A21\u578B\u8DEF\u7531"];let u=0,o=null;const b=e("div.pp-steps"),f=e("div.pp-wbody"),_=e("div.pp-wfoot.pp-dfoot.pp-wizfoot");let O=0;const h=()=>n.scrollTo({top:0,behavior:"smooth"}),g=e("span.pp-cnt",{"aria-hidden":"true"},"0/20"),v=e("div.help",{},""),y=e("input.in.l",{id:"pw-name",oninput:()=>{i.name=y.value;const a=y.value.trim().length;g.textContent=`${a}/20`,g.classList.toggle("over",a>=20),y.setAttribute("aria-invalid",String(a>20)),v.textContent="",v.classList.remove("err"),r.set(!0)}}),k=e("div.pp-cnt-in",{},[y,g]),K=e("div.help",{},pe),L=e("textarea.in.mono",{id:"pw-origins",rows:3,placeholder:"https://www.example.com",style:"width:100%",oninput:()=>{i.origins=L.value,K.textContent=pe,K.classList.remove("err"),r.set(!0)}});L.value=i.origins;const A=e("div.help.err",{role:"alert"}),c=()=>{const a=(m,C,U)=>(m.textContent=C,m.classList.add("err"),U?.focus(),C);return u===0&&!i.name.trim()?a(v,"\u8BF7\u586B\u5199\u4EA7\u54C1\u540D\u79F0",y):u===0&&i.name.trim().length>20?a(v,`\u4EA7\u54C1\u540D\u79F0\u6700\u591A 20 \u5B57\uFF0C\u73B0\u5728 ${i.name.trim().length} \u5B57`,y):u===0&&l.products?.some(m=>m.name===i.name.trim())?a(v,"\u5DF2\u6709\u540C\u540D\u4EA7\u54C1\uFF0C\u6362\u4E2A\u540D\u5B57",y):u===0&&i.name.trim()==="\u667A\u80FD\u4EA4\u4E92\u52A9\u624B"?a(v,"\u300C\u667A\u80FD\u4EA4\u4E92\u52A9\u624B\u300D\u662F\u5185\u7F6E\u4EA7\u54C1\u7684\u540D\u5B57\uFF0C\u6362\u4E2A\u540D\u5B57",y):u===1&&(!i.group||!i.policy)?a(A,"\u8BF7\u9009\u62E9\u9ED8\u8BA4\u7B56\u7565"):""},E=()=>w(b,[...p,"\u5B8C\u6210"].flatMap((a,m)=>[m?e("span.sep"):null,e("span.pp-step"+((o?2:u)===m?".on":m<(o?2:u)?".done":""),{},[e("span.n",{},m<(o?2:u)?$("check"):String(m+1)),a])]).filter(Boolean)),x=()=>{E();const a=O!==(o?"done":u);if(O=o?"done":u,a&&h(),o)return S();const m=(z,Te)=>e("div.card",{},[e("div.ch",{},e("h3",{},z)),...Te]);u===0&&w(f,m("\u4EA7\u54C1",[e("div.field",{},[e("label.req",{for:"pw-name"},"\u4EA7\u54C1\u540D\u79F0"),k,v]),e("div.field",{},[e("div.lb.req",{},"\u98CE\u683C\u4E3B\u9898"),xe(l,()=>i.theme,z=>{i.theme=z})]),e("p.pp-note",{},"\u9ED8\u8BA4\u4F7F\u7528\u5168\u90E8\u7EC4\u4EF6\uFF0C\u4EE5\u540E\u4E0A\u7EBF\u7684\u7EC4\u4EF6\u4E5F\u4F1A\u81EA\u52A8\u52A0\u5165\uFF1B\u8981\u4E0B\u7EBF\u67D0\u4E9B\u7EC4\u4EF6\uFF0C\u521B\u5EFA\u540E\u5728\u7EC4\u4EF6\u5E93\u91CC\u5207\u5230\u8FD9\u4E2A\u4EA7\u54C1\u8BBE\u7F6E")])),u===1&&w(f,m("\u6A21\u578B\u8DEF\u7531",[de(l,()=>i.group,z=>{i.group=z,A.textContent=""},()=>i.policy,z=>{i.policy=z,A.textContent=""}),A,e("p.pp-note",{},"\u521B\u5EFA\u540E\u81EA\u52A8\u751F\u6210\u6A21\u578B\u8DEF\u7531 Key")]));const C=u?e("button.btn",{type:"button",onclick:()=>{u--,x()}},"\u4E0A\u4E00\u6B65"):e("button.btn",{type:"button",onclick:()=>Y("products")},"\u53D6\u6D88"),U=e("button.btn.p",{type:"button"},u<1?"\u4E0B\u4E00\u6B65":"\u521B\u5EFA\u4EA7\u54C1");U.onclick=()=>{if(!c()){if(u<1){u++,x();return}T(U)}},w(_,C,e("span.grow",{style:"flex:1"}),U),u===0&&y.focus()},T=a=>D(a,async()=>{try{o=await I("/api/v2/products",{body:{setup:!0,name:i.name.trim(),theme_id:i.theme,auto_new:!0,group_id:i.group,default_policy_id:i.policy}}),r.set(!1),x()}catch(m){/名称|名字|同名/.test(m.message)?(u=0,x(),v.textContent=m.message,v.classList.add("err")):P(m.message,{error:!0})}});function S(){const a=o.product;w(f,e("div.card",{},[e("div.ch",{},e("h3",{},`\u300C${a.name}\u300D\u5DF2\u521B\u5EFA`)),J("\u540E\u7AEF\u4EE3\u7801","\u653E\u5728\u4F60\u7684\u670D\u52A1\u7AEF\uFF0C\u5DF2\u5E26\u540E\u7AEF Key",[F(le(a),"\u540E\u7AEF\u4EE3\u7801")]),J("\u6A21\u578B\u8DEF\u7531 Key","\u670D\u52A1\u7AEF\u8C03 POST /v1/route \u65F6\u7528",[Q(R(a,"routing"),"\u6A21\u578B\u8DEF\u7531 Key")])])),w(_,e("a",{href:"#/docs",target:"_blank"},"\u63A5\u5165\u6587\u6863"),e("span.grow",{style:"flex:1"}),e("button.btn",{type:"button",onclick:()=>Y(`products/${a.product_id}/routing`)},"\u6A21\u578B\u8DEF\u7531"),e("button.btn.p",{type:"button",onclick:()=>Y(`products/${a.product_id}`)},"\u667A\u80FD\u4EA4\u4E92"))}return w(n,X("\u65B0\u589E Agent",null,[],ee([["Agent \u7BA1\u7406","#/products"],"\u65B0\u589E Agent"])),b,f,_),x(),()=>r.off()}function Ee(t,n){const r=e("span"),l=e("button.btn.p",{type:"button",onclick:d=>n(d.currentTarget)},"\u4FDD\u5B58"),s=e("div.savebar",{hidden:!0},[e("div.grow",{},[e("span.dot"),r]),e("button.btn",{type:"button",onclick:t},"\u653E\u5F03\u4FEE\u6539"),l]);return{bar:s,set:d=>{s.hidden=!d,r.textContent=`\u6709 ${d} \u5904\u4FEE\u6539\u8FD8\u6CA1\u4FDD\u5B58`}}}async function qe(t,n,r){const l=e("div.page.pp-detail");t.append(l);const s=he(),d=n==="assistant";w(l,ge(4));let i,p;const u=async()=>{d?(p=await H(),i={product:{product_id:"assistant",name:"\u667A\u80FD\u4EA4\u4E92\u52A9\u624B",theme_id:p.ws.theme_id,group_id:p.ws.default_group_id,default_policy_id:p.ws.default_policy_id}}):[p,i]=await Promise.all([H(),I(`/api/v2/products/${n}`)])};try{await u()}catch(g){return w(l,g.status===404?e("div.card",{},Ae("\u4EA7\u54C1\u4E0D\u5B58\u5728","\u53EF\u80FD\u5DF2\u88AB\u79FB\u9664",e("button.btn",{onclick:()=>Y("products")},"\u8FD4\u56DE\u4EA7\u54C1\u5217\u8868"),"box")):te(g,()=>{w(t),qe(t,n,r)})),()=>s.off()}const o=()=>i.product,b=g=>D(g.currentTarget,async()=>{try{const v=await I("/api/v2/conversations",{body:{identity:{type:"preview",product_id:n}}});window.open(Z(`/#/c/${v.conversation.id}`),"_blank","noopener")}catch(v){P(v.message,{error:!0})}}),f=()=>X([e("span",{},o().name),d?e("span.tag.b",{},"\u9ED8\u8BA4"):null],d?"\u7528\u6237\u7AEF\u7528\u7684\u9ED8\u8BA4\u4EA7\u54C1":"",[d?null:e("button.btn",{type:"button",onclick:b},[$("chat"),"\u9884\u89C8\u5BF9\u8BDD"])],ee([["Agent \u7BA1\u7406",r==="routing"?"#/products/routing":"#/products"],o().name]),[e("span.mono",{},o().product_id),d?null:`\u8FD1 7 \u5929\u8C03\u7528 ${Ce(o().conversations_7d||0)} \u6B21`]),_=(g,v,y)=>e("div.card.pp-sec",{},[e("div.ch",{},[e("h3",{},g),y?e("div.meta-r",{},y):null]),...v]),O=async(g,v,y)=>{await M(`\u91CD\u65B0\u751F\u6210${y}\uFF1F`,"\u65E7\u7684\u7ACB\u5373\u5931\u6548\uFF0C\u5DF2\u7ECF\u63A5\u5165\u7684\u7F51\u9875\u6216\u670D\u52A1\u8981\u6362\u6210\u65B0\u7684\u3002",{okText:"\u91CD\u65B0\u751F\u6210",danger:!0})&&await D(g,async()=>{try{const k=await I(`/api/v2/products/${n}/keys`,{body:{kind:v}});i.product=k.product,h(),P(`\u5DF2\u91CD\u65B0\u751F\u6210${y}`)}catch(k){P(k.message,{error:!0})}})};let h;if(window.__ppRotate=O,r==="interaction"){let g;const v=e("input.in.l",{id:"pp-name",style:"width:100%"}),y=e("span.pp-cnt"),k=e("div.help",{},""),K=e("textarea.in.mono",{id:"pp-origins",rows:3,placeholder:"https://www.example.com",style:"width:100%"}),L=e("div.help",{},pe),A=e("div"),c=e("div"),E=()=>{const a=o();return[!d&&g.name.trim()!==a.name,g.theme!==a.theme_id].filter(Boolean).length},x=Ee(()=>{S(),h()},a=>D(a,async()=>{const m=g.name.trim();if(!d&&!m){k.textContent="\u8BF7\u586B\u5199\u4EA7\u54C1\u540D\u79F0",k.classList.add("err"),v.focus();return}if(!d&&m.length>20){k.textContent="\u4EA7\u54C1\u540D\u79F0\u6700\u591A 20 \u5B57",k.classList.add("err"),v.focus();return}try{if(d){const C=await I("/api/v2/workspace?scope=assistant",{method:"PUT",body:{theme_id:g.theme}});N.boot&&(N.boot.workspace=C.workspace),await u()}else{const C=await I(`/api/v2/products/${n}`,{method:"PUT",body:{name:m,theme_id:g.theme,base_updated_at:o().updated_at}});i.product=C.product}S(),h(),P("\u5DF2\u4FDD\u5B58")}catch(C){/名称|名字|同名/.test(C.message)?(k.textContent=C.message,k.classList.add("err")):P(C.message,{error:!0})}})),T=()=>{const a=E();x.set(a),s.set(a>0)},S=()=>{const a=o();g={name:a.name,theme:a.theme_id},v.value=g.name};v.addEventListener("input",()=>{g.name=v.value;const a=v.value.trim().length;y.textContent=`${a}/20`,y.classList.toggle("over",a>=20),k.textContent="",k.classList.remove("err"),T()}),S(),h=()=>{const a=o();y.textContent=`${g.name.trim().length}/20`,w(A,xe(p,()=>g.theme,C=>{g.theme=C,T()}));const m=p.common.length;w(c,d?null:_("\u4EA7\u54C1",[e("div.field",{},[e("label.req",{for:"pp-name"},"\u4EA7\u54C1\u540D\u79F0"),e("div.pp-cnt-in",{style:"width:360px;max-width:100%"},[v,y]),k])]),_("\u98CE\u683C\u4E3B\u9898",[A]),_("\u7EC4\u4EF6",[e("p.pp-p",{style:"margin:0"},d?`\u7528\u7EC4\u4EF6\u5E93\u91CC\u5168\u90E8\u6B63\u5F0F\u7684\u901A\u7528\u7EC4\u4EF6\uFF08${m} \u4E2A\uFF09\u3002`:"\u9ED8\u8BA4\u4F7F\u7528\u5168\u90E8\u7EC4\u4EF6\uFF0C\u4EE5\u540E\u4E0A\u7EBF\u7684\u7EC4\u4EF6\u4E5F\u4F1A\u81EA\u52A8\u52A0\u5165\u3002\u8981\u4E0B\u7EBF\u67D0\u4E9B\u7EC4\u4EF6\uFF0C\u5728\u7EC4\u4EF6\u5E93\u91CC\u5207\u5230\u8FD9\u4E2A\u4EA7\u54C1\u8BBE\u7F6E\u3002")],d?null:Me(n,a?.name)),d?null:je(a)),T()},h(),w(l,f(),$e(n,"interaction"),c,x.bar)}else{let g,v;const y=e("div"),k=e("div"),K=Ee(()=>{g=o().group_id,v=o().default_policy_id,h()},A=>D(A,async()=>{if(!g||!v){P("\u8BF7\u9009\u62E9\u9ED8\u8BA4\u7B56\u7565",{error:!0});return}try{if(d){const c=await I("/api/v2/workspace?scope=assistant",{method:"PUT",body:{default_policy_id:v}});N.boot&&(N.boot.workspace=c.workspace),await u()}else{const c=await I(`/api/v2/products/${n}`,{method:"PUT",body:{group_id:g,default_policy_id:v,base_updated_at:o().updated_at}});i.product=c.product}g=o().group_id,v=o().default_policy_id,h(),P("\u5DF2\u4FDD\u5B58")}catch(c){P(c.message,{error:!0})}}));g=o().group_id,v=o().default_policy_id;const L=()=>{const A=[g!==o().group_id,v!==o().default_policy_id].filter(Boolean).length;K.set(A),s.set(A>0)};h=()=>{w(y,de(p,()=>g,c=>{g=c,L()},()=>v,c=>{v=c,L()}));const A=o();w(k,d?e("p.pp-p",{style:"margin:0"},"\u7528\u6237\u7AEF\u76F4\u63A5\u7528\uFF0C\u4E0D\u9700\u8981 Key"):[e("div.pp-keys",{},e("div.pp-key",{},[e("div",{},[e("b",{},"\u6A21\u578B\u8DEF\u7531 Key"),e("small",{},"\u670D\u52A1\u7AEF\u8C03 POST /v1/route \u65F6\u7528")]),e("div",{},[e("span.mono",{},R(A,"routing")),e("small",{},`\u751F\u6210\u4E8E ${V(A.keys?.routing?.created_at)}`)]),e("div.acts",{},[e("button.btn.s",{type:"button",onclick:()=>G(R(A,"routing"))},[$("copy"),"\u590D\u5236"]),e("button.btn.s",{type:"button",onclick:c=>O(c.currentTarget,"routing","\u6A21\u578B\u8DEF\u7531 Key")},[$("refresh"),"\u91CD\u65B0\u751F\u6210"])])])),J("\u8C03\u7528\u793A\u4F8B","",[F(Ue(A),"\u6A21\u578B\u8DEF\u7531\u8C03\u7528\u793A\u4F8B")])]),L()},h(),w(l,f(),$e(n,"routing"),_(d?"\u52A9\u624B\u9ED8\u8BA4\u7B56\u7565":"\u8DEF\u7531\u7B56\u7565",[y],e("a",{href:"#/policies"},"\u7BA1\u7406\u7B56\u7565\u7EC4")),d?null:_("\u6A21\u578B\u8DEF\u7531 Key",[k]),K.bar)}return()=>s.off()}async function rt(t){ie();const n=N.boot?.public_base_url||re,r=o=>e("div.dc-code",{},[e("pre.code",{},o),e("div.pp-cfoot",{},e("button.btn.s",{type:"button",onclick:()=>G(o)},[$("copy"),"\u590D\u5236"]))]),l=o=>{const b=/^(GET|POST|PUT|PATCH|DELETE) (\S+)$/.exec(o);return b?e("span.dc-api",{},[Pe(b[1]==="GET"?"line":"b",b[1]),e("span.dc-k",{},b[2])]):/[一-龥]/.test(o)?e("span.dc-t",{},o):e("span.dc-k"+(o.length>36?".wrap":""),{},o)},s=(o,b)=>me(o.map((f,_)=>({key:_,label:f,nowrap:_===0,render:_===0?O=>l(O[0]):null})),b,{dense:!0,flush:!0}),d=(o,...b)=>e("div.card.dc-sec",{},[e("div.ch",{},e("h3",{},o)),...b]),i=o=>e("p.dc-p",{},o),p=o=>e("div.dc-h",{},o),u="/api/v2/runtime";t.append(e("div.page",{},[X("\u63A5\u5165\u6587\u6863","\u5728\u300CAgent \u7BA1\u7406 \u203A \u63A5\u5165\u300D\u91CC\u62FF\u5230\u5D4C\u5165\u4EE3\u7801\u3001\u540E\u7AEF\u4EE3\u7801\u548C\u8DEF\u7531 Key\uFF0C\u628A\u52A9\u624B\u63A5\u8FDB\u4F60\u7684\u4EA7\u54C1\u3002",[],ee([["Agent \u7BA1\u7406","#/products"],"\u63A5\u5165\u6587\u6863"])),d("\u9274\u6743\u4E0E\u5730\u5740",i("\u6240\u6709\u8BF7\u6C42\u90FD\u5E26 Authorization \u5934\uFF1B\u8BF7\u6C42\u4F53\u662F JSON \u5BF9\u8C61\uFF0C\u4E0D\u8D85\u8FC7 2MB\u3002"),s(["\u9879\u76EE","\u8BF4\u660E"],[["Base URL",n],["\u9274\u6743","Authorization: Bearer <API Key>"],["Content-Type","application/json"]]),p("\u63A5\u5165\u65B9\u5F0F"),s(["\u65B9\u5F0F","\u653E\u5728\u54EA","\u505A\u4EC0\u4E48"],[["\u667A\u80FD\u4EA4\u4E92 \xB7 \u5D4C\u5165\u4EE3\u7801","\u7F51\u9875\u91CC\uFF0C\u50CF\u57CB PV \u4EE3\u7801\u4E00\u6837","\u52A0\u8F7D\u8FD9\u4E2A\u4EA7\u54C1\u7684\u7EC4\u4EF6\u5305\uFF08\u7EC4\u4EF6\u6E05\u5355 + \u7FFB\u8BD1\u5668\uFF09\uFF0C\u6E32\u67D3\u5361\u7247\u3001\u56DE\u4F20\u7528\u6237\u64CD\u4F5C\u548C\u57CB\u70B9\u3002\u5E26 token\uFF08\u6743\u9650\u51ED\u8BC1\uFF09\uFF0C\u7EC4\u4EF6\u66F4\u65B0\u540E\u81EA\u52A8\u62FF\u5230\u65B0\u7248\u672C"],["\u667A\u80FD\u4EA4\u4E92 \xB7 SDK","\u6253\u5305\u8FDB\u4F60\u7684\u5DE5\u7A0B","\u548C\u5D4C\u5165\u4EE3\u7801\u540C\u4E00\u5957\u80FD\u529B\uFF0C\u7EC4\u4EF6\u5305\u7F13\u5B58\u5728\u672C\u5730\u3001\u6709\u65B0\u7248\u672C\u65F6\u81EA\u52A8\u66F4\u65B0"],["\u667A\u80FD\u4EA4\u4E92 \xB7 \u540E\u7AEF\u4EE3\u7801","\u4F60\u7684\u670D\u52A1\u7AEF","\u628A\u7528\u6237\u7684\u8BDD\u8F6C\u7ED9\u667A\u80FD\u4EA4\u4E92\u52A9\u624B\uFF0C\u62FF\u56DE\u56DE\u7B54\u548C\u5361\u7247\uFF1B\u5E26\u540E\u7AEF Key\uFF08sk-\u2026\uFF09\uFF0C\u4E0D\u8981\u653E\u8FDB\u7F51\u9875"],["\u8DEF\u7531\u63A5\u5165 \xB7 API Key\uFF08rk-\u2026\uFF09","\u4F60\u7684\u670D\u52A1\u7AEF","\u8C03 POST /v1/route\uFF0C\u6309\u4EA7\u54C1\u7684\u9ED8\u8BA4\u8DEF\u7531\u7B56\u7565\u9009\u6A21\u578B\u3002API Key \u5728\u8DEF\u7531\u63A5\u5165\u91CC\u751F\u6210\uFF0C\u5B8C\u6574\u503C\u53EA\u663E\u793A\u4E00\u6B21\uFF0C\u53EF\u4EE5\u6709\u591A\u4E2A\u3001\u968F\u65F6\u5220\u9664"]]),i("\u90FD\u5728\u300CAgent \u7BA1\u7406 \u203A \u63A5\u5165\u300D\u91CC\uFF1A\u5D4C\u5165\u4EE3\u7801\u3001SDK \u548C\u540E\u7AEF\u4EE3\u7801\u5728\u300C\u667A\u80FD\u4EA4\u4E92\u63A5\u5165\u300D\uFF0CAPI Key \u5728\u300C\u8DEF\u7531\u63A5\u5165\u300D\u91CC\u751F\u6210\u548C\u5220\u9664\u3002")),d("\u8FD0\u884C\u65F6\u63A5\u53E3",s(["\u63A5\u53E3","\u8BF4\u660E","\u4E3B\u8981\u53C2\u6570"],[[`POST ${u}/sessions`,"\u65B0\u5EFA\u4F1A\u8BDD\uFF0C\u8FD4\u56DE\u4F1A\u8BDD\uFF08\u542B\u52A9\u624B\u540D\u79F0\u3001\u4E3B\u9898\u3001\u5F53\u524D\u8DEF\u7531\uFF09","user_ref\uFF08\u226464 \u5B57\uFF0C\u5EFA\u8BAE\u7528\u4E0D\u542B\u4E2A\u4EBA\u4FE1\u606F\u7684\u5185\u90E8 ID\uFF1B\u4E0D\u4F20\u65F6\u751F\u6210\u533F\u540D\u6807\u8BC6 anon-\u2026\uFF09\uFF0B \u8DEF\u7531\u53C2\u6570\u3002\u524D\u7AEF Key \u5EFA\u7684\u4F1A\u8BDD\uFF0Cuser_ref \u81EA\u52A8\u52A0\u524D\u7F00 web:\uFF0C\u548C\u540E\u7AEF Key \u7684\u540C\u540D\u7528\u6237\u5206\u5F00"],[`GET ${u}/sessions?user_ref=`,"\u5217\u51FA\u4E00\u4E2A\u7EC8\u7AEF\u7528\u6237\u7684\u4F1A\u8BDD\uFF08\u6709\u6D88\u606F\u7684\uFF09\uFF0C\u6309\u66F4\u65B0\u65F6\u95F4\u5012\u5E8F","user_ref\uFF08\u5FC5\u586B\uFF1B\u5217\u7F51\u9875\u91CC\u7528\u524D\u7AEF Key \u5EFA\u7684\u4F1A\u8BDD\u65F6\u5199 web:<user_ref>\uFF09\u3001limit\uFF081\u201350\uFF0C\u9ED8\u8BA4 20\uFF09\u3001cursor\uFF08\u4E0A\u4E00\u9875\u8FD4\u56DE\u7684 next_cursor\uFF09"],[`GET ${u}/sessions/:id`,"\u8BFB\u53D6\u4F1A\u8BDD\uFF1A\u5168\u90E8\u6D88\u606F\u3001\u5361\u7247\u3001\u7248\u672C\u3001\u5DF2\u4E86\u89E3\u7684\u4FE1\u606F","\u2014"],[`POST ${u}/sessions/:id/messages`,"\u53D1\u9001\u4E00\u6761\u6D88\u606F\uFF1B\u5E26 replace_from \u65F6\u7F16\u8F91\u90A3\u6761\u6D88\u606F\u5E76\u91CD\u65B0\u53D1\u9001","text\uFF08\u5FC5\u586B\uFF0C\u22644000 \u5B57\uFF09\u3001client_msg_id\u3001stream\u3001replace_from \uFF0B \u8DEF\u7531\u53C2\u6570"],[`POST ${u}/sessions/:id/regenerate`,"\u91CD\u65B0\u751F\u6210\u6700\u540E\u4E00\u8F6E\u56DE\u7B54\uFF08\u5931\u8D25\u7684\u56DE\u7B54\u4E5F\u7528\u5B83\u91CD\u8BD5\uFF09","client_msg_id\u3001stream"],[`POST ${u}/sessions/:id/messages/:mid/show`,"\u5207\u6362\u5230\u67D0\u4E2A\u7248\u672C\uFF08:mid \u53D6\u81EA versions.ids\uFF09","\u2014"],[`POST ${u}/sessions/:id/stop`,"\u505C\u6B62\u6B63\u5728\u751F\u6210\u7684\u56DE\u7B54\uFF0C\u5DF2\u751F\u6210\u7684\u5185\u5BB9\u4FDD\u7559","\u2014"],[`DELETE ${u}/sessions/:id`,"\u5220\u9664\u4F1A\u8BDD\uFF08\u7EC8\u7AEF\u7528\u6237\u8981\u6C42\u5220\u9664\u6570\u636E\u65F6\u8C03\u7528\uFF09\uFF1A\u6D88\u606F\u5220\u9664\uFF0C\u8C03\u7528\u8BB0\u5F55\u53EA\u7559\u7EDF\u8BA1\u5B57\u6BB5","\u2014"],[`POST ${u}/instances/:id/action`,"\u5904\u7406\u5361\u7247","type\uFF1Asubmit\uFF08values\u3001replace\u3001client_msg_id\u3001stream\uFF09/ skip / link\uFF08url\uFF09/ tool\uFF08\u89C1\u300C\u5361\u7247\u4E0A\u7684\u4E1A\u52A1\u63A5\u53E3\u300D\uFF09"],[`POST ${u}/instances/:id/touch`,"\u4E0A\u62A5\u7528\u6237\u7B2C\u4E00\u6B21\u64CD\u4F5C\u5361\u7247\uFF0C\u7528\u4E8E\u8BA1\u7B97\u653E\u5F03\u7387","\u2014"]]),i("\u4E0D\u652F\u6301\u7684\u53C2\u6570\u4E0D\u4F1A\u88AB\u9759\u9ED8\u5FFD\u7565\uFF1A\u4F20 images\u3001thinking\u3001web_search \u8FD4\u56DE 400\uFF08UNSUPPORTED\uFF09\uFF1B\u8DEF\u5F84\u591A\u51FA\u6765\u7684\u6BB5\u8FD4\u56DE 404\u3002"),p("\u8DEF\u7531\u53C2\u6570"),i("\u65B0\u5EFA\u4F1A\u8BDD\u6216\u53D1\u6D88\u606F\u65F6\u4F20\uFF0C\u4F1A\u4FDD\u5B58\u5728\u4F1A\u8BDD\u4E0A\u3002\u53EA\u6709\u540E\u7AEF Key \u80FD\u4F20\uFF1B\u524D\u7AEF Key \u5E26\u4E86\u8DEF\u7531\u53C2\u6570\u8FD4\u56DE 400\uFF0C\u7F51\u9875\u91CC\u7684\u4F1A\u8BDD\u53EA\u7528\u4EA7\u54C1\u7684\u9ED8\u8BA4\u7B56\u7565\u3002"),s(["\u53C2\u6570","\u53D6\u503C","\u89C4\u5219"],[["policy_id","\u7B56\u7565 ID","\u5FC5\u987B\u5C5E\u4E8E\u4EA7\u54C1\u7ED1\u5B9A\u7684\u7B56\u7565\u7EC4\uFF0C\u5426\u5219 400\uFF1B\u4E0D\u4F20\u65F6\u7528\u4EA7\u54C1\u7684\u9ED8\u8BA4\u7B56\u7565"],["manual_model","\u6A21\u578B ID","\u624B\u52A8\u7B56\u7565\u4E0B\u6307\u5B9A\u56DE\u7B54\u6A21\u578B\uFF0C\u5FC5\u987B\u5728\u7B56\u7565\u7684\u5019\u9009\u6A21\u578B\u91CC\uFF0C\u5426\u5219 400"],["aggregate","on / off / auto","\u7B56\u7565\u5141\u8BB8\u5BF9\u8BDD\u4FEE\u6539\u805A\u5408\u5F00\u5173\u65F6\u751F\u6548\uFF1B\u7B56\u7565\u56FA\u5B9A\u65F6\u6309\u7B56\u7565\u9ED8\u8BA4\u6267\u884C"],["cost_effect_alpha","0 / 0.2 / 0.5 / 0.8 / 1","\u667A\u80FD\u7B56\u7565\u5141\u8BB8\u8C03\u6574\u6210\u672C\u504F\u597D\u65F6\u751F\u6548\uFF0C\u8D8A\u5927\u8D8A\u770B\u91CD\u6548\u679C"],["second_model\u3001aggregator_model","\u6A21\u578B ID","\u624B\u52A8\u7B56\u7565\u805A\u5408\u65F6\u6307\u5B9A\u7B2C\u4E8C\u56DE\u7B54\u6A21\u578B\u548C\u805A\u5408\u6A21\u578B\uFF0C\u5FC5\u987B\u5728\u5019\u9009\u91CC"]]),p("\u8FD4\u56DE\u7684\u4F1A\u8BDD"),s(["\u5B57\u6BB5","\u8BF4\u660E"],[["session_id / user_ref / title","\u4F1A\u8BDD\u3001\u7EC8\u7AEF\u7528\u6237\u6807\u8BC6\u3001\u6807\u9898\uFF08\u9996\u8F6E\u540E\u81EA\u52A8\u8D77\uFF0C\u4E4B\u524D\u662F\u300C\u65B0\u4F1A\u8BDD\u300D\uFF09"],["created_at / updated_at","\u521B\u5EFA\u548C\u6700\u540E\u66F4\u65B0\u65F6\u95F4"],["assistant / theme","\u5F53\u524D\u7684\u52A9\u624B\u540D\u79F0\u548C\u4E3B\u9898\u989C\u8272\uFF08\u6BCF\u6B21\u90FD\u6309\u4EA7\u54C1\u73B0\u5728\u7684\u914D\u7F6E\u8FD4\u56DE\uFF09"],["config_version","\u4EA7\u54C1\u914D\u7F6E\u6700\u540E\u4FEE\u6539\u7684\u65F6\u95F4\uFF0C\u503C\u53D8\u4E86\u8BF4\u660E\u914D\u7F6E\u6539\u8FC7"],["demo","true \u8868\u793A\u5DE5\u4F5C\u533A\u5904\u4E8E\u6F14\u793A\u6A21\u5F0F\uFF0C\u56DE\u7B54\u4E0D\u6765\u81EA\u771F\u5B9E\u6A21\u578B"],["known","\u5BF9\u8BDD\u91CC\u6536\u96C6\u5230\u7684\u4FE1\u606F\uFF08\u5361\u7247\u63D0\u4EA4\u3001\u7528\u6237\u6539\u8FC7\u7684\u503C\uFF09\uFF0C\u952E\u662F\u540D\u79F0"],["route","\u5F53\u524D\u751F\u6548\u7684\u7B56\u7565\u548C\u8DEF\u7531\u53C2\u6570"],["messages","\u6D88\u606F\u5217\u8868\uFF0C\u89C1\u4E0B\u8868"]]),s(["messages[] \u5B57\u6BB5","\u8BF4\u660E"],[["id / role / kind / text / status / created_at","role\uFF1Auser / assistant / system\uFF1Bkind\uFF1Acard_submit\uFF08\u5361\u7247\u63D0\u4EA4\u6458\u8981\uFF09\u3001tool_result\uFF08\u4E1A\u52A1\u63A5\u53E3\u7ED3\u679C\uFF09\u3001notice\uFF08\u7CFB\u7EDF\u63D0\u793A\uFF0C\u5982\u7B56\u7565\u5DF2\u5207\u6362\uFF09\uFF1Bstatus\uFF1Arunning / success / failed / stopped"],["error / error_code","\u5931\u8D25\u65F6\u7ED9\u7528\u6237\u770B\u7684\u63D0\u793A\u548C\u539F\u56E0\uFF1Aupstream_rate_limited \u6A21\u578B\u670D\u52A1\u9650\u6D41\uFF08\u7A0D\u540E\u91CD\u8BD5\uFF09\xB7 timeout / turn_timeout \u8D85\u65F6 \xB7 incomplete \u8FDE\u63A5\u4E2D\u65AD \xB7 interrupted \u670D\u52A1\u91CD\u542F \xB7 not_ready \u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\u6216\u7B56\u7565 \xB7 upstream_error \u6A21\u578B\u670D\u52A1\u51FA\u9519 \xB7 failed \u5176\u4ED6"],["truncated","\u56DE\u7B54\u8FBE\u5230\u6A21\u578B\u7684\u957F\u5EA6\u4E0A\u9650\uFF0C\u540E\u9762\u6CA1\u6709\u751F\u6210\uFF1B\u53EF\u4EE5\u53D1\u300C\u7EE7\u7EED\u300D"],["from_replaced","\u8FD9\u6761\u4E1A\u52A1\u64CD\u4F5C\u7ED3\u679C\u6765\u81EA\u88AB\u66FF\u6362\u7684\u7248\u672C\uFF08\u4E1A\u52A1\u64CD\u4F5C\u4E0D\u4F1A\u64A4\u9500\uFF09"],["versions","\u8FD9\u4E2A\u4F4D\u7F6E\u6709\u51E0\u4E2A\u7248\u672C\uFF1A{ index, total, ids }\u3002\u91CD\u65B0\u751F\u6210\u3001\u7F16\u8F91\u91CD\u53D1\u3001\u6539\u5361\u7247\u9009\u62E9\u540E\u65E7\u7248\u672C\u4FDD\u7559\uFF0C\u6700\u591A 5 \u4E2A\uFF1B\u5207\u6362\u7528 messages/:mid/show\uFF0C\u4E4B\u540E\u7684\u5185\u5BB9\u8DDF\u7740\u5207\u6362"],["instances","\u5361\u7247\uFF1Arenderer\u3001params\u3001texts\u3001state\u3001values\u3001style\uFF08\u5F53\u524D\u4E3B\u9898\uFF09"],["decision","\u52A9\u624B\u6D88\u606F\u7684\u51B3\u7B56\u6458\u8981\uFF0C\u89C1\u4E0B\u8868"]]),s(["decision \u5B57\u6BB5","\u8BF4\u660E"],[["policy_id / policy_name","\u8FD9\u4E00\u8F6E\u4F7F\u7528\u7684\u7B56\u7565"],["final_model / final_model_name","\u7ED9\u51FA\u6700\u7EC8\u56DE\u7B54\u7684\u6A21\u578B"],["switch_result","routed \u667A\u80FD\u8DEF\u7531 \xB7 manual \u624B\u52A8\u6307\u5B9A \xB7 aggregated \u53CC\u6A21\u578B\u805A\u5408 \xB7 fallback \u515C\u5E95\u6A21\u578B"],["aggregated","\u662F\u5426\u505A\u4E86\u53CC\u6A21\u578B\u805A\u5408"],["mock / mock_calls","mock \u4E3A true \u8868\u793A\u8FD9\u4E00\u8F6E\u5168\u90E8\u7531\u5185\u7F6E\u6A21\u578B\u56DE\u7B54\uFF1Bmock_calls \u662F\u5176\u4E2D\u5185\u7F6E\u6A21\u578B\u8C03\u7528\u7684\u6B21\u6570"],["tokens_in / tokens_out / cost / latency_ms","\u7528\u91CF\u3001\u8D39\u7528\uFF08\u5143\uFF0C\u5185\u7F6E\u6A21\u578B\u6216\u6CA1\u6709\u5355\u4EF7\u65F6\u4E3A null\uFF09\u3001\u8017\u65F6"],["status / error_code","success / failed / stopped\uFF0C\u5931\u8D25\u539F\u56E0\u540C\u4E0A"],["trace_id","\u5728\u914D\u7F6E\u7AEF\u300C\u8DEF\u7531\u5206\u6790\u300D\u91CC\u67E5\u5B8C\u6574\u51B3\u7B56\u65F6\u7528"]]),r(`curl ${n}${u}/sessions/<session_id>/messages \\
  -H "Authorization: Bearer <\u4EA7\u54C1 API Key>" \\
  -H "Content-Type: application/json" \\
  -d '{"text":"\u60F3\u9009\u4E00\u5957\u5BA2\u670D\u7CFB\u7EDF","client_msg_id":"m-20261130-0001","stream":true}'`)),d("\u6D41\u5F0F\u8FD4\u56DE\uFF08stream: true\uFF09",i("\u53D1\u6D88\u606F\u3001\u91CD\u65B0\u751F\u6210\u3001\u63D0\u4EA4\u5361\u7247\u65F6\u4F20 stream: true\uFF0C\u8FD4\u56DE text/event-stream\uFF08Server-Sent Events\uFF09\uFF0C\u8FB9\u751F\u6210\u8FB9\u63A8\u9001\uFF1B\u4E0D\u4F20\u65F6\u6574\u8F6E\u5B8C\u6210\u540E\u4E00\u6B21\u8FD4\u56DE\u6574\u4E2A\u4F1A\u8BDD\u3002"),s(["\u4E8B\u4EF6","\u6570\u636E"],[["start","{ user_message_id, message_id }\uFF1A\u670D\u52A1\u7AEF\u5DF2\u6536\u4E0B\u8FD9\u6761\u6D88\u606F\uFF0C\u5F00\u59CB\u751F\u6210"],["stage","{ stage, model, aggregate?, fallback?, thinking? }\uFF1A\u6B63\u5728\u7528\u54EA\u4E2A\u6A21\u578B\u56DE\u7B54\uFF0C\u6362\u515C\u5E95\u6A21\u578B\u65F6\u4F1A\u518D\u63A8\u4E00\u6B21"],["delta","{ content } \u6B63\u6587\u7247\u6BB5 \xB7 { reasoning } \u6A21\u578B\u7684\u601D\u8003\u5185\u5BB9 \xB7 { reset: true } \u6362\u4E86\u6A21\u578B\u3001\u6E05\u7A7A\u5DF2\u63A8\u9001\u7684\u6B63\u6587"],["done","\u6574\u4E2A\u4F1A\u8BDD\uFF08\u540C\u975E\u6D41\u5F0F\u7684\u8FD4\u56DE\uFF09"],["title","{ session_id, title }\uFF1A\u9996\u8F6E\u7684\u6807\u9898\u751F\u6210\u597D\u4E86\uFF08\u5728 done \u4E4B\u540E\uFF09"],["error","{ error, status, code }\uFF1A\u8FD9\u6B21\u8BF7\u6C42\u5931\u8D25"]]),p("\u751F\u6210\u4E0E\u65AD\u7EBF"),i("\u8FDE\u63A5\u65AD\u5F00\u4E0D\u4F1A\u4E2D\u65AD\u751F\u6210\uFF0C\u56DE\u7B54\u5728\u670D\u52A1\u7AEF\u7EE7\u7EED\u751F\u6210\u5E76\u4FDD\u5B58\u3002\u65AD\u7EBF\u540E\u7528 GET \u4F1A\u8BDD\u8F6E\u8BE2\uFF0C\u76F4\u5230\u6D88\u606F\u7684 status \u4E0D\u518D\u662F running\uFF1B\u6216\u5E26\u540C\u4E00\u4E2A client_msg_id \u91CD\u53D1\uFF0C\u670D\u52A1\u7AEF\u76F4\u63A5\u8FD4\u56DE\u5F53\u524D\u4F1A\u8BDD\uFF08duplicate: true\uFF0C\u6D41\u5F0F\u65F6\u53EA\u63A8\u4E00\u4E2A done\uFF09\uFF0C\u4E0D\u4F1A\u518D\u751F\u6210\u4E00\u904D\u3002"),i("client_msg_id \u662F\u63A5\u5165\u65B9\u751F\u6210\u7684\u8BF7\u6C42 ID\uFF081\u201364 \u4F4D\u5B57\u6BCD\u3001\u6570\u5B57\u6216 _ . : -\uFF09\uFF0C\u540C\u4E00\u4E2A\u4F1A\u8BDD\u91CC\u540C\u4E00\u4E2A ID \u53EA\u5904\u7406\u4E00\u6B21\u3002HTTP \u8D85\u65F6\u540E\u91CD\u8BD5\u8981\u5E26\u4E0A\u5B83\uFF0C\u5426\u5219\u540C\u4E00\u53E5\u8BDD\u4F1A\u53D1\u4E24\u6B21\u3001\u8BA1\u8D39\u4E24\u6B21\u3002")),d("\u4F1A\u8BDD\u5F52\u5C5E\u4E0E\u7248\u672C",i("\u540C\u4E00\u4E2A\u4EA7\u54C1\u7684\u540E\u7AEF Key \u80FD\u8BFB\u5199\u8FD9\u4E2A\u4EA7\u54C1\u7684\u4EFB\u610F\u4F1A\u8BDD\u3002session_id \u4E0D\u662F\u6743\u9650\u51ED\u8BC1\uFF1A\u63A5\u5165\u65B9\u8981\u81EA\u5DF1\u6821\u9A8C\u5F53\u524D\u767B\u5F55\u7684\u7528\u6237\u53EA\u80FD\u8BBF\u95EE\u81EA\u5DF1\u7684\u4F1A\u8BDD\uFF0C\u6309 user_ref \u5217\u5386\u53F2\u65F6\u4E5F\u53EA\u4F20\u5F53\u524D\u7528\u6237\u7684 user_ref\u3002"),i("\u91CD\u65B0\u751F\u6210\u3001\u7F16\u8F91\u91CD\u53D1\uFF08replace_from\uFF09\u3001\u6539\u5361\u7247\u9009\u62E9\uFF08action \u7684 replace: true\uFF09\u90FD\u4E0D\u5220\u5185\u5BB9\uFF1A\u539F\u6765\u7684\u56DE\u7B54\u6216\u6D88\u606F\u8FDE\u540C\u4E4B\u540E\u7684\u5185\u5BB9\u4FDD\u7559\u4E3A\u53E6\u4E00\u4E2A\u7248\u672C\uFF0Cmessages[].versions \u7ED9\u51FA\u7248\u672C\u5217\u8868\uFF0C\u5728\u4EFB\u610F\u4E00\u8F6E\u90FD\u53EF\u4EE5\u5207\u6362\u3002\u5DF2\u7ECF\u6210\u529F\u6267\u884C\u7684\u4E1A\u52A1\u64CD\u4F5C\u4E0D\u4F1A\u64A4\u9500\uFF0C\u7ED3\u679C\u4E00\u76F4\u7559\u5728\u4F1A\u8BDD\u91CC\u3002")),d("\u5361\u7247\u4E0A\u7684\u4E1A\u52A1\u63A5\u53E3",i("\u5361\u7247 params.actions\uFF08\u6216 params.items[].actions\uFF09\u91CC type \u4E3A tool \u7684\u6309\u94AE\uFF0C\u8C03\u7528\u8FD9\u4E2A\u7EC4\u4EF6\u4E0A\u914D\u7F6E\u7684\u4E1A\u52A1\u63A5\u53E3\uFF08\u4E13\u5C5E\u7EC4\u4EF6\uFF0C\u63A5\u53E3\u5728\u8FD9\u4E2A\u4EA7\u54C1\u81EA\u5DF1\u7684\u540E\u53F0\uFF09\uFF0C\u8BF7\u6C42\u7531\u5E73\u53F0\u670D\u52A1\u7AEF\u53D1\u8D77\u3002confirm \u6807\u8BB0\u6309\u7EC4\u4EF6\u5F53\u524D\u914D\u7F6E\u8FD4\u56DE\uFF1B\u63A5\u53E3\u88AB\u505C\u7528\u6216\u5220\u9664\u65F6\u5E26 disabled: true\u3002"),s(["\u6B65\u9AA4","\u8BF7\u6C42"],[["\u4E0D\u9700\u8981\u786E\u8BA4",'{ type: "tool", name }'],["\u9700\u8981\u786E\u8BA4 \xB7 \u7B2C\u4E00\u6B65",'{ type: "tool", name, phase: "prepare" } \u2192 \u8FD4\u56DE { confirm_token, label }\uFF0Cconfirm_token 2 \u5206\u949F\u5185\u6709\u6548'],["\u9700\u8981\u786E\u8BA4 \xB7 \u7B2C\u4E8C\u6B65",'\u7528\u6237\u5728\u4F60\u7684\u754C\u9762\u4E0A\u786E\u8BA4\u540E\uFF1A{ type: "tool", name, confirm_token }\uFF1B\u6CA1\u6709\u6216\u8FC7\u671F\u8FD4\u56DE 409 CONFIRM_REQUIRED']]),i("\u53C2\u6570\u4EE5\u5361\u7247\u58F0\u660E\u4E3A\u51C6\uFF0C\u8BF7\u6C42\u91CC\u7684 payload \u53EA\u6709\u4EE3\u7801\u7EC4\u4EF6\u4F1A\u8BFB\uFF08\u53EA\u53D6\u6536\u96C6\u5B57\u6BB5\u91CC\u5B9A\u4E49\u8FC7\u7684\u952E\uFF0C\u6700\u591A 2KB\uFF09\u3002\u540C\u4E00\u5F20\u5361\u7247\u7684\u540C\u4E00\u4E2A\u63A5\u53E3\u53EA\u6267\u884C\u4E00\u6B21\uFF0C\u91CD\u590D\u8C03\u7528\u8FD4\u56DE repeated: true\uFF1B\u6BCF\u4E2A\u4F1A\u8BDD\u6BCF\u5C0F\u65F6\u6700\u591A 20 \u6B21\u3002"),i("\u5E73\u53F0\u53D1\u7ED9\u4E1A\u52A1\u63A5\u53E3\u7684\u8BF7\u6C42\u5E26 X-Assistant-Product: <\u4EA7\u54C1 ID>\u3002\u7EC4\u4EF6\u9875\u300C\u6D4B\u8BD5\u300D\u53D1\u51FA\u7684\u8BF7\u6C42\u53E6\u5916\u5E26 X-Assistant-Test: 1\uFF0C\u8BF7\u6C42\u4F53\u91CC source \u4E3A console_test\u3001payload.test \u4E3A true\uFF1B\u6536\u5230\u8FD9\u7C7B\u8BF7\u6C42\u53EA\u6821\u9A8C\u3001\u4E0D\u6267\u884C\uFF08\u6BD4\u5982\u4E0D\u4E0B\u5355\uFF09\u3002")),d("\u914D\u7F6E\u751F\u6548\u89C4\u5219",s(["\u914D\u7F6E","\u4EC0\u4E48\u65F6\u5019\u751F\u6548"],[["\u7B56\u7565\u3001\u7EC4\u4EF6\u8303\u56F4\u3001\u4E1A\u52A1\u63A5\u53E3","\u6BCF\u4E00\u8F6E\u5B9E\u65F6\u8BFB\u53D6"],["\u52A9\u624B\u540D\u79F0\u3001\u4E3B\u9898\u989C\u8272","\u6BCF\u6B21\u8FD4\u56DE\u4F1A\u8BDD\u65F6\u6309\u5F53\u524D\u914D\u7F6E\u7ED9\u51FA\uFF08assistant\u3001theme\uFF09\uFF1B\u5361\u7247\u989C\u8272\u4E5F\u6309\u5F53\u524D\u4E3B\u9898"],["\u5361\u7247\u7684\u9700\u786E\u8BA4\u6807\u8BB0","\u6309\u7EC4\u4EF6\u4E0A\u5F53\u524D\u914D\u7F6E\u7684\u4E1A\u52A1\u63A5\u53E3\u8FD4\u56DE"],["\u5361\u7247\u7684\u6587\u6848\u3001\u9009\u9879\u548C\u6309\u94AE","\u4E0B\u53D1\u65F6\u786E\u5B9A\uFF0C\u4E4B\u540E\u4E0D\u53D8"],["\u7B56\u7565\u7EC4\u66F4\u6362","\u4E0B\u4E00\u8F6E\u8D77\u751F\u6548\uFF1B\u4F1A\u8BDD\u91CC\u4F1A\u51FA\u73B0\u4E00\u6761 notice \u7CFB\u7EDF\u63D0\u793A"]])),d("\u9519\u8BEF\u7801",i("\u9519\u8BEF\u8FD4\u56DE { error, code }\uFF1Aerror \u662F\u4E2D\u6587\u8BF4\u660E\uFF0Ccode \u7528\u6765\u505A\u7A0B\u5E8F\u5224\u65AD\u3002"),s(["HTTP","code","\u542B\u4E49","\u5904\u7406"],[["400","INVALID_REQUEST / UNSUPPORTED","\u53C2\u6570\u65E0\u6548\uFF1A\u6D88\u606F\u4E3A\u7A7A\u6216\u8FC7\u957F\u3001\u7B56\u7565\u4E0D\u5728\u4EA7\u54C1\u7684\u7B56\u7565\u7EC4\u91CC\u3001\u6A21\u578B\u4E0D\u5728\u5019\u9009\u91CC\uFF1B\u6216\u4F20\u4E86\u4E0D\u652F\u6301\u7684\u53C2\u6570","\u6309 error \u4FEE\u6B63\u53C2\u6570"],["401","KEY_INVALID","Key \u65E0\u6548\u6216\u5DF2\u91CD\u65B0\u751F\u6210\u8FC7","\u5230\u4EA7\u54C1\u7684\u300C\u667A\u80FD\u4EA4\u4E92\u300D\u6216\u300C\u6A21\u578B\u8DEF\u7531\u300D\u91CC\u590D\u5236\u6700\u65B0\u7684\u5730\u5740\u3001\u4EE3\u7801\u6216 Key"],["403","KEY_SCOPE","\u8FD9\u628A Key \u4E0D\u80FD\u8C03\u8FD9\u4E2A\u63A5\u53E3\uFF08\u6BD4\u5982\u524D\u7AEF Key \u5217\u5386\u53F2\u3001\u540E\u7AEF Key \u8C03 /v1/route\uFF09","\u6362\u6210\u5BF9\u5E94\u7684 Key"],["403","HOST_NOT_ALLOWED","\u8BBF\u95EE\u7684\u57DF\u540D\u4E0D\u5728\u5E73\u53F0\u5141\u8BB8\u7684 Host \u91CC","\u89C1\u300C\u90E8\u7F72\u4E0E\u8DE8\u6E90\u300D"],["404","SESSION_NOT_FOUND / SESSION_DELETED / MESSAGE_NOT_FOUND / INSTANCE_NOT_FOUND / VERSION_NOT_FOUND / NOT_FOUND","\u4F1A\u8BDD\u3001\u6D88\u606F\u3001\u5361\u7247\u6216\u7248\u672C\u4E0D\u5B58\u5728\uFF0C\u4E0D\u5C5E\u4E8E\u8FD9\u4E2A\u4EA7\u54C1\uFF0C\u6216\u751F\u6210\u4E2D\u88AB\u5220\u9664\uFF1B\u6216\u63A5\u53E3\u8DEF\u5F84\u4E0D\u5BF9","\u91CD\u65B0\u521B\u5EFA\u4F1A\u8BDD\u6216\u5237\u65B0"],["409","GENERATING","\u4E0A\u4E00\u6761\u56DE\u7B54\u8FD8\u5728\u751F\u6210","\u7B49\u751F\u6210\u5B8C\u518D\u53D1\uFF0C\u6216\u5148\u8C03\u7528 stop"],["409","SESSION_FULL","\u4F1A\u8BDD\u8D85\u8FC7 200 \u6761\u6D88\u606F","\u65B0\u5EFA\u4F1A\u8BDD"],["409","ACTION_EXPIRED / CONFIRM_REQUIRED / TOOL_BUSY","\u5361\u7247\u5DF2\u5904\u7406\u3001\u5DF2\u8FC7\u671F\u6216\u5C5E\u4E8E\u88AB\u66FF\u6362\u7684\u7248\u672C\uFF1B\u9700\u786E\u8BA4\u7684\u63A5\u53E3\u6CA1\u6709\u5E26\u6709\u6548\u7684 confirm_token\uFF1B\u540C\u4E00\u4E2A\u64CD\u4F5C\u6B63\u5728\u6267\u884C","\u5237\u65B0\u4F1A\u8BDD\uFF1B\u6309\u4E24\u6BB5\u5F0F\u786E\u8BA4\uFF1B\u7A0D\u540E\u518D\u8BD5"],["400","NOTHING_TO_REGENERATE","\u6700\u540E\u4E00\u6761\u4E0D\u662F\u52A9\u624B\u56DE\u7B54\uFF0C\u6CA1\u6709\u53EF\u4EE5\u91CD\u65B0\u751F\u6210\u7684","\u5237\u65B0\u4F1A\u8BDD"],["409","VERSION_NOT_VISIBLE","\u8981\u5207\u6362\u7684\u7248\u672C\u6240\u5728\u7684\u90A3\u6BB5\u5BF9\u8BDD\u5F53\u524D\u6CA1\u6709\u663E\u793A","\u5148\u5207\u56DE\u5B83\u6240\u5728\u7684\u7248\u672C"],["413","PAYLOAD_TOO_LARGE","\u8BF7\u6C42\u4F53\u8D85\u8FC7 2MB","\u7F29\u77ED\u5185\u5BB9"],["200 + status=failed","\uFF08\u6D88\u606F\u4E0A\u7684 error_code\uFF09","\u8FD9\u4E00\u8F6E\u6CA1\u6709\u56DE\u7B54\u6210\u529F\uFF0C\u539F\u56E0\u89C1 messages[].error_code","\u53EF\u4EE5 regenerate \u91CD\u8BD5\uFF1B\u5177\u4F53\u539F\u56E0\u7528 decision.trace_id \u5728\u914D\u7F6E\u7AEF\u300C\u8DEF\u7531\u5206\u6790\u300D\u91CC\u67E5"]])),d("\u90E8\u7F72\u4E0E\u8DE8\u6E90",i("\u5E73\u53F0\u9ED8\u8BA4\u53EA\u76D1\u542C\u672C\u673A\u3002\u63A5\u5165\u65B9\u7684\u670D\u52A1\u5668\u5728\u53E6\u4E00\u53F0\u673A\u5668\u3001\u6216\u7ECF\u57DF\u540D\u8BBF\u95EE\u65F6\uFF0C\u542F\u52A8\u5E73\u53F0\u65F6\u8BBE\u7F6E\uFF1A"),s(["\u73AF\u5883\u53D8\u91CF","\u4F5C\u7528"],[["PUBLIC_BASE_URL","\u5BF9\u5916\u7684\u5730\u5740\uFF08\u5982 https://assistant.example.com\uFF09\uFF0C\u63A5\u5165\u6587\u6863\u91CC\u7684 Base URL \u7528\u5B83\uFF1B\u5B83\u7684\u57DF\u540D\u81EA\u52A8\u52A0\u8FDB\u5141\u8BB8\u7684 Host"],["ALLOWED_HOSTS","\u53E6\u5916\u5141\u8BB8\u7684 Host\uFF08\u9017\u53F7\u5206\u9694\uFF0C\u5982 assistant.example.com,10.0.0.5:8787\uFF09"],["BIND","\u76D1\u542C\u5730\u5740\uFF0C\u9ED8\u8BA4 127.0.0.1\uFF1B\u76F4\u63A5\u5BF9\u5C40\u57DF\u7F51\u5F00\u653E\u65F6\u8BBE\u4E3A 0.0.0.0"]]),i("\u989D\u5916\u7684 Host \u53EA\u5BF9 /api/v2/runtime/* \u548C /v1/route \u751F\u6548\uFF1B\u914D\u7F6E\u53F0\u3001\u7BA1\u7406\u63A5\u53E3\u548C\u9875\u9762\u59CB\u7EC8\u53EA\u5141\u8BB8\u672C\u673A\u8BBF\u95EE\u3002\u7528\u53CD\u5411\u4EE3\u7406\u65F6\u53EA\u8F6C\u53D1\u8FD9\u4E24\u7C7B\u8DEF\u5F84\uFF0C\u5E76\u4FDD\u7559\u539F\u6765\u7684 Host \u5934\u3002"),i("\u4ECE\u6D4F\u89C8\u5668\u76F4\u63A5\u8C03\u7528\uFF08\u8DE8\u6E90\uFF09\u65F6\uFF0C\u8981\u7528\u524D\u7AEF Key\uFF0C\u5E73\u53F0\u4F1A\u56DE CORS \u5934\u5E76\u5904\u7406\u9884\u68C0\u3002\u540E\u7AEF Key \u4E0D\u8981\u653E\u8FDB\u7F51\u9875\uFF1B\u670D\u52A1\u7AEF\u8F6C\u53D1\u7684\u793A\u4F8B\u89C1\u9879\u76EE\u91CC\u7684 examples/runtime-proxy\u3002"),i("\u524D\u7AEF\u5730\u5740\u91CC\u7684 Key \u7B49\u4E8E\u516C\u5F00\uFF0C\u522B\u7684\u7F51\u7AD9\u4E5F\u80FD\u501F\u7528\u3002\u9700\u8981\u66F4\u4E25\u683C\u65F6\uFF0C\u7528\u540E\u7AEF\u4EE3\u7801\u4ECE\u4F60\u7684\u670D\u52A1\u7AEF\u8F6C\u53D1\u3002")),d("Key \u7BA1\u7406",s(["\u64CD\u4F5C","\u5F71\u54CD"],[["\u751F\u6210","\u65B0\u589E Agent\u65F6\u81EA\u52A8\u751F\u6210\u524D\u7AEF\u5730\u5740\u3001\u540E\u7AEF Key \u548C\u6A21\u578B\u8DEF\u7531 Key\uFF0C\u4E4B\u540E\u968F\u65F6\u53EF\u4EE5\u5728\u4EA7\u54C1\u91CC\u67E5\u770B\u548C\u590D\u5236"],["\u91CD\u65B0\u751F\u6210","\u4E09\u6837\u5404\u81EA\u91CD\u65B0\u751F\u6210\uFF0C\u65E7\u7684\u90A3\u628A\u7ACB\u5373\u5931\u6548\uFF0C\u8C03\u7528\u65B9\u8981\u6362\u6210\u65B0 Key\uFF1B\u8FDB\u884C\u4E2D\u7684\u56DE\u7B54\u7167\u5E38\u5B8C\u6210"],["\u66F4\u6362\u7B56\u7565\u7EC4","Key \u4E0D\u53D8\uFF1B\u4F20\u65E7\u7EC4 policy_id \u7684\u8C03\u7528\u4F1A\u8FD4\u56DE 400"]])),d("\u65E7\u7248\u63A5\u53E3 POST /v1/route\uFF08\u517C\u5BB9\uFF09",i("\u7528\u6A21\u578B\u8DEF\u7531 Key \u8C03\u7528\uFF0C\u53EA\u4E3A\u517C\u5BB9\u5DF2\u6709\u96C6\u6210\uFF0C\u65B0\u96C6\u6210\u8BF7\u7528\u8FD0\u884C\u65F6\u63A5\u53E3\u3002\u548C\u8FD0\u884C\u65F6\u7528\u540C\u4E00\u5957\u8DEF\u7531\u914D\u7F6E\uFF08\u6A21\u578B\u3001\u7B56\u7565\u3001\u4EA7\u54C1\u7684\u9ED8\u8BA4\u7B56\u7565\uFF09\uFF1B\u4E0D\u7ECF\u8FC7\u7EC4\u4EF6\u5E93\uFF0C\u4E0D\u4FDD\u5B58\u4F1A\u8BDD\u3002"),s(["\u53C2\u6570","\u8BF4\u660E"],[["messages / text","\u5BF9\u8BDD\u6D88\u606F\u6570\u7EC4\uFF08\u226460 \u6761\uFF0C\u6BCF\u6761 \u226424000 \u5B57\uFF0C\u5408\u8BA1 \u226430000 \u5B57\uFF09\u6216\u5355\u6761\u6587\u672C"],["policy_id\u3001manual_model\u3001aggregate\u3001cost_effect_alpha\u3001second_model\u3001aggregator_model","\u4E0E\u8FD0\u884C\u65F6\u63A5\u53E3\u542B\u4E49\u76F8\u540C"]]),i("\u53EA\u8FD4\u56DE\u51B3\u7B56\u6458\u8981\uFF1Atrace_id\u3001status\u3001content\u3001components\u3001policy_id\u3001policy_name\u3001final_model\u3001final_model_name\u3001switch_result\u3001mock\u3001tokens_in\u3001tokens_out\u3001cost\u3001latency_ms\u3001deprecated\u3002\u4E0D\u8FD4\u56DE ranking\u3001steps\u3001calls \u7B49\u5185\u90E8\u7EC6\u8282\uFF1B\u5931\u8D25\u65F6 401 / 409 / 429 / 502\uFF0C\u5E26 code \u548C trace_id\u3002"))]))}export{rt as docs,Re as editProductDrawer,ve as productLogo,nt as products};
