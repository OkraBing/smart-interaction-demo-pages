import {libraryPager} from './library-pager.js?v=mx8rdqrp-295';
import { isSystemComponent } from "../component-source.js?v=mx8rdqrp-295";
import{setCurProduct as Da,curProductId as Bn,productBar as An,curProductName as wt,api as N,el as e,clear as _,I as w,toast as F,dialog as ht,confirm as Fe,menu as Rt,busy as Ee,pct as $i,n0 as Ut,when as Ht,fullTime as _i,head as kt,crumbs as Vt,empty as At,emptyS as Kt,loading as Tt,failed as ai,alert as Ei,tabs as ri,seg as $t,table as Tn,st as oi,tag as dt,meter as qn,go as Be,viewState as La,setViewState as Ia,redirectTo as Ja,guardLeave as Qi,copyText as Fi,replaceRoute as _t,state as Ci,tzParts as Pn,toggle as Ra}from"../core.js?v=mx8rdqrp-295";import{renderInstance as qt,applyStyle as Nn,normTheme as si,deriveDark as Et,FONT_LIST as rt,SHADOW_STOPS as zi,PAD_STOPS as Ft,shadowCss as Mn}from"../cards.js?v=mx8rdqrp-295";import{editProductDrawer as Ua,productLogo as Ha}from"./products.js?v=mx8rdqrp-295";import{ECHO_NO as Va,ECHO_FIELDS as Ka,echoBaseline as Dn,echoOK as Si,echoNorm as Ln}from"../echo.js?v=mx8rdqrp-295-mx8rdqrp-6";document.querySelector('style[data-page="library"]')||document.head.append(e("style",{"data-page":"library",html:`
.lib-mb3{margin-bottom:var(--s3)}.lib-mb4{margin-bottom:var(--s4)}.lib-mb5{margin-bottom:var(--s5)}.lib-mt3{margin-top:var(--s3)}.lib-mt4{margin-top:var(--s4)}
.lib-full{width:100%}
.cp-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--s4);align-items:start}
.lib-create{display:inline-flex}
dialog.lib-create-dialog{box-sizing:border-box;position:fixed;inset:0;margin:auto;padding:0;width:min(580px,calc(100vw - 32px));max-width:none;height:fit-content;max-height:90dvh;border:0;border-radius:15px;background:var(--panel,#fff);color:var(--t1);box-shadow:0 16px 60px #0e224e30;overflow:auto;text-align:left;white-space:normal}
.lib-create-dialog::backdrop{background:#14234256}
.lib-create-dialog .create-head,.lib-create-dialog .create-bottom{display:flex;align-items:center;justify-content:space-between}
.lib-create-dialog .create-head{min-height:56px;padding:0 20px 0 22px;border-bottom:1px solid var(--line)}
.lib-create-dialog .create-head h2{font-size:16px;font-weight:600;margin:0}
.lib-create-dialog .create-head button{border:0;background:none;color:inherit;padding:7px;cursor:pointer;display:flex;border-radius:6px}
.lib-create-dialog .create-head button:hover{background:var(--bg)}
.lib-create-dialog .create-choices{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;padding:22px}
.lib-create-dialog .create-choice{width:100%;box-sizing:border-box;display:flex;align-items:center;gap:15px;padding:16px;border:1px solid var(--line2,#d5ddea);border-radius:10px;background:var(--panel,#fff);color:var(--t1);text-align:left;font:inherit;line-height:1.55;text-decoration:none;cursor:pointer;white-space:normal}
.lib-create-dialog .create-choice:hover,.lib-create-dialog .create-choice:focus-visible{background:#f4f7ff;border-color:#7597fb;color:#1b2940;outline:none}
.lib-create-dialog .create-choice strong{display:block;font-size:15px;font-weight:550}
.lib-create-dialog .create-choices small{display:block;font-size:13px;font-weight:400;color:var(--t2);line-height:1.55}
.lib-create-dialog .create-choice small{margin-top:4px}
.lib-create-dialog .create-symbol{display:grid;place-items:center;flex:none;width:38px;height:38px;border-radius:9px;background:#eaf0ff;color:#365ede}
.lib-create-dialog .create-symbol svg{width:21px;height:21px}
.lib-create-dialog .create-choice>svg{margin-left:auto;flex:none;color:#8897ad}
.lib-create-dialog .create-examples{display:flex;gap:8px;flex-wrap:wrap}
.lib-create-dialog .create-result{font-size:13px;color:var(--blue);padding:4px 0}
.lib-create-dialog textarea{width:100%;resize:vertical}
@media(max-width:540px){.lib-create-dialog .create-choices{padding:14px}.lib-create-dialog .create-choice{padding:12px;gap:10px}}
.cp-left{padding:18px 20px}.cp-right{position:sticky;top:0;padding:18px 20px;max-height:calc(100vh - 32px);overflow:auto}
.cp-lh{display:flex;justify-content:space-between;align-items:baseline}.cp-cnt{font-size:var(--fs-12);color:var(--t3);font-variant-numeric:tabular-nums}
.cp-left textarea.in,.cp-left :is(select,.sel-trig).in{width:100%}
.cp-modes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.cp-mode{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:10px 12px;border:1px solid var(--line2);border-radius:10px;background:var(--panel);font:inherit;text-align:left;color:var(--t1);cursor:pointer;transition:border-color var(--d1),box-shadow var(--d1)}
.cp-mode b{font-size:var(--fs-13);font-weight:600}.cp-mode span{font-size:var(--fs-12);color:var(--t3)}.cp-mode:hover{border-color:var(--line3)}.cp-mode.on{border-color:var(--blue);background:var(--blue-w);box-shadow:var(--ring)}
.cp-sec{margin:20px 0 8px;font-size:var(--fs-12);color:var(--t3);font-weight:500}
.cp-opt{border:1px solid var(--line);border-radius:10px;margin-bottom:8px}.cp-opt>summary{padding:10px 12px;cursor:pointer;font-size:var(--fs-13);font-weight:500;display:flex;gap:8px;align-items:baseline}.cp-opt>summary span{font-size:var(--fs-12);color:var(--t3);font-weight:400}
.cp-opt[open]>summary{border-bottom:1px solid var(--line)}.cp-optb{padding:10px 12px}.cp-optb textarea.in{width:100%}
.cp-frow{display:grid;grid-template-columns:minmax(0,1fr) 104px 92px auto auto;gap:6px;align-items:center;margin-bottom:6px}
.cp-frow :is(select,.sel-trig).mono{font-family:var(--mono,ui-monospace,monospace);font-size:var(--fs-13)}
.cp-hint{min-height:18px}.cp-hint.is-err{color:var(--red)}
.cp-tpl{margin-bottom:8px;border:1px dashed var(--line);border-radius:8px;background:var(--soft)}
.cp-tpl>summary{display:flex;align-items:center;gap:6px;padding:4px 6px 4px 10px;font-size:var(--fs-12);color:var(--t2);cursor:pointer;list-style:none}
.cp-tpl>summary::-webkit-details-marker{display:none}
.cp-tpl>summary>span:first-child::before{content:"\u25B8";display:inline-block;width:12px;color:var(--t3);transition:transform var(--d1)}
.cp-tpl[open]>summary>span:first-child::before{transform:rotate(90deg)}
.cp-tpl .sp{flex:1}
.cp-tpl-code{margin:0;padding:8px 10px;border-top:1px dashed var(--line);max-height:180px;overflow:auto;font:12px/1.55 var(--mono,ui-monospace,monospace);color:var(--t2);white-space:pre;user-select:text}.cp-req{display:inline-flex;align-items:center;gap:4px;font-size:var(--fs-12);color:var(--t2)}
.cp-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.cp-foot{display:flex;align-items:center;gap:10px;margin-top:16px;padding-top:12px;border-top:1px solid var(--line)}.cp-foot .sp{flex:1}
.cp-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:320px;text-align:center;color:var(--t3)}.cp-empty .i{width:26px;height:26px;color:var(--blue)}.cp-empty b{color:var(--t1);font-size:var(--fs-14)}.cp-empty span{max-width:300px;font-size:var(--fs-13);line-height:1.6}
.cp-rh{display:flex;align-items:center;gap:8px;margin-bottom:12px}.cp-rh>b{font-size:var(--fs-15);font-weight:600}.cp-rh .sp{flex:1}.cp-ver{display:inline-flex;align-items:center;gap:4px;font-size:var(--fs-12);color:var(--t2)}
.cp-stage{margin-bottom:14px}
.cp-chg{margin:6px 0 12px;padding-left:18px;font-size:var(--fs-13);color:var(--t2);line-height:1.8}
.cp-again{display:flex;gap:8px}.cp-again .in{flex:1}
@media (max-width:1100px){.cp-grid{grid-template-columns:minmax(0,1fr)}.cp-right{position:static;max-height:none}}
.lib-pcard{padding:10px 12px 10px 10px;margin-bottom:var(--s4)}.lib-pcard.is-lib{background:linear-gradient(180deg,#F5F8FF,#fff);border-color:#DCE4FB}
.lib-prow{display:flex;align-items:center;gap:8px}.lib-prow .sp{flex:1}
.lib-ptrig{display:inline-flex;align-items:center;gap:10px;width:260px;height:40px;padding:0 10px 0 6px;text-align:left;border:1px solid transparent;border-radius:10px;background:none;font:inherit;cursor:pointer;color:var(--t1)}
.lib-ptrig:hover,.lib-ptrig.open{background:#F4F6FA;border-color:var(--line)}.lib-ptrig>.i{width:16px;height:16px;color:var(--t3)}
.lib-pname{flex:1;min-width:0;font-size:var(--fs-15);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis} /* \u89E6\u53D1\u5668\u5B9A\u5BBD\uFF1A\u5207\u6362\u4EA7\u54C1\u65F6\u4E0D\u6539\u53D8\u5BBD\u5EA6 */
.lib-pav{width:28px;height:28px;border-radius:8px;flex:none;display:grid;place-items:center;background:#EEF1F6;color:#3B4456;font-size:var(--fs-13);font-weight:600}
.lib-pav.lib{background:var(--blue);color:#fff}.lib-pav.lib .i{width:16px;height:16px}
.lib-pid{height:22px;padding:0 7px;border-radius:6px;background:#F1F3F7;color:#5A6474;font-size:var(--fs-12);display:inline-flex;align-items:center}
.lib-pcopy .i{width:14px;height:14px}
.lib-pstats{display:flex;gap:18px;margin-right:6px;font-size:var(--fs-13);color:var(--t3)}.lib-pstats b{color:var(--t1);font-size:var(--fs-15);font-weight:600;margin-right:4px;font-variant-numeric:tabular-nums}
.lib-pop{position:fixed;z-index:60;width:340px;max-height:min(460px,calc(100vh - 80px));overflow:auto;padding:6px;background:#fff;border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 32px rgba(16,24,40,.14)}
.lib-pop button{display:flex;align-items:center;gap:10px;width:100%;padding:8px;border:0;border-radius:8px;background:none;font:inherit;text-align:left;cursor:pointer;color:var(--t1)}
.lib-pop button:hover,.lib-pop button:focus-visible{background:#F4F6FA;outline:none}.lib-pop button>.i{width:16px;height:16px;color:var(--blue);margin-left:auto;flex:none}
.lib-pop .lib-plib{background:#F3F6FF;border:1px solid #DCE4FB;padding:10px 8px;margin-bottom:4px}.lib-pop .lib-plib:hover{background:#EAF0FF}
.lib-pt{display:flex;flex-direction:column;gap:2px;min-width:0}.lib-pt .n{font-size:var(--fs-14);font-weight:500;display:flex;align-items:center;gap:6px}.lib-pt>span:last-child{font-size:var(--fs-12);color:var(--t3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lib-ph{padding:10px 8px 4px;font-size:var(--fs-12);color:var(--t3)}
.lib-sec+.lib-sec{margin-top:var(--s5)}
.lib-sech{display:flex;align-items:baseline;gap:8px;margin:0 0 10px;font-size:var(--fs-13);color:var(--t3)}.lib-sech b{font-size:var(--fs-14);color:var(--t1);font-weight:600}.lib-sech .mono{font-size:var(--fs-12)}.lib-sech .n{margin-left:2px;padding:0 7px;border-radius:999px;background:#F1F3F7;color:var(--t2);font-size:var(--fs-12)}
.lib-dc{position:relative}
.lib-boxbar{align-items:center}.lib-pickall{display:inline-flex;align-items:center;gap:8px;height:32px;padding:0 12px;border:1px solid var(--line);border-radius:var(--rc);background:var(--panel);font-size:var(--fs-13);cursor:pointer}.lib-pickall input{accent-color:var(--blue);margin:0}
.lib-src{display:flex;align-items:center;gap:6px;width:100%;min-width:0;padding:7px 10px;border:1px dashed var(--line2);border-radius:10px;background:none;font:inherit;font-size:var(--fs-13);color:var(--t2);text-align:left;cursor:pointer}
.lib-src:hover{border-color:var(--blue-b);background:var(--sel)}.lib-src .k{color:var(--t3);flex:none}.lib-src .q{flex:1;min-width:0;color:var(--t1);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lib-src .n{flex:none;color:var(--t3)}.lib-src .i{width:13px;height:13px;color:var(--t3);flex:none}
div.lib-src{cursor:default;border-style:solid;background:#F7F8FA}
.lib-gen{display:flex;align-items:center;gap:8px;margin-bottom:var(--s3);padding:9px 12px;border-radius:10px;background:var(--blue-w);color:var(--blue-a);font-size:var(--fs-13)}.lib-gen .i{width:15px;height:15px}
.th-sws{position:relative;display:inline-flex;flex:none;height:18px;border-radius:5px;overflow:hidden}.th-sws::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(16,24,40,.12);pointer-events:none}.th-sws i{width:12px;height:100%}.th-sws i:first-child{width:22px}.th-preset .th-sws{height:20px;margin-bottom:4px}.th-preset .th-sws i{width:14px}.th-preset .th-sws i:first-child{width:28px}
.th-top{position:sticky;top:-24px;z-index:5;box-shadow:0 -24px 0 0 var(--bg);padding:var(--s4) var(--s5) var(--s3);border-bottom:1px solid var(--line);background:var(--panel);border-radius:var(--r) var(--r) 0 0}.th-trow .btn{flex:none}.th-trow .grow{flex:none;margin-right:4px;font-size:var(--fs-12)}.th-trow{display:flex;align-items:center;gap:var(--s2)}.th-trow .sp{flex:1}
.th-trig{display:inline-flex;align-items:center;gap:10px;height:40px;padding:0 10px 0 8px;margin-left:-8px;border:1px solid transparent;border-radius:10px;background:none;font:inherit;cursor:pointer;color:var(--t1)}
.th-trig:hover{background:#F4F6FA;border-color:var(--line)}.th-trig b{font-size:var(--fs-16);font-weight:600}.th-trig>.i{width:16px;height:16px;color:var(--t3)}
.th-used{margin-top:4px;font-size:var(--fs-13);color:var(--t3)}
.th-pop{position:fixed;z-index:60;width:320px;max-height:min(460px,calc(100vh - 80px));overflow:auto;padding:6px;background:#fff;border:1px solid var(--line);border-radius:12px;box-shadow:0 12px 32px rgba(16,24,40,.14)}
.th-pop hr{border:0;border-top:1px solid var(--line);margin:6px 0}.th-psearch{width:100%;margin-bottom:6px}
.th-popt{display:flex;align-items:center;gap:10px;width:100%;padding:8px;border:0;border-radius:8px;background:none;font:inherit;text-align:left;cursor:pointer;color:var(--t1)}
.th-popt:hover,.th-popt:focus-visible{background:#F4F6FA;outline:none}.th-popt>.i{width:16px;height:16px;color:var(--blue);margin-left:auto}.th-popt.th-new{color:var(--blue-a)}.th-popt.th-new>.i{margin:0;color:var(--blue)}
.th-pt{display:flex;flex-direction:column;gap:2px}.th-pt b{font-weight:500;font-size:var(--fs-14)}.th-pt span{font-size:var(--fs-12);color:var(--t3)}
.th-sws-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 16px}
.th-sw{display:flex;align-items:center;gap:10px;min-width:0}.th-sw i{width:28px;height:28px;border-radius:8px;flex:none;box-shadow:inset 0 0 0 1px rgba(16,24,40,.1)}
.th-sw span{display:flex;flex-direction:column;min-width:0}.th-sw b{font-size:var(--fs-13);font-weight:500}.th-sw code{font-size:var(--fs-12);color:var(--t3);font-family:var(--mono,ui-monospace,monospace)}
.th-auto{margin-top:12px;font-size:var(--fs-12);color:var(--t3)}
.th-kvs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.th-kv{padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--soft)}
.th-kv span{display:block;font-size:var(--fs-12);color:var(--t3)}.th-kv b{font-size:var(--fs-15);font-weight:600}
.th-shape{margin-top:12px;height:44px;border:1px solid;background:#fff}
.th-ph{padding:var(--s4) var(--s5) var(--s3);border-bottom:1px solid var(--line)}.th-pt1{display:flex;align-items:baseline;gap:8px;margin-bottom:10px}.th-pt1 h3{margin:0;font-size:var(--fs-15)}
.th-tools{display:flex;align-items:center;gap:8px}.th-tools>.th-search{flex:1 1 0;min-width:120px}.th-tools .sel-trig{flex:none;width:112px;min-width:0!important}.th-tools .sel-trig:last-child{width:132px} /* \u641C\u7D22\u3001\u7C7B\u578B\u3001\u7EC4\u4EF6\u4E00\u884C\uFF0C\u4E0B\u62C9\u5B9A\u5BBD */ /* \u641C\u7D22\u5355\u72EC\u4E00\u884C\u5360\u6EE1\uFF0C\u7C7B\u578B\u548C\u7EC4\u4EF6\u4E24\u4E2A\u4E0B\u62C9\u5404\u5360\u4E00\u534A\uFF1B\u4E09\u8005\u540C\u9AD8 */
.th-search{flex:1;min-width:180px;position:relative}.th-search>.i{position:absolute;left:10px;top:50%;transform:translateY(-50%);width:15px;height:15px;color:var(--t3)}.th-search input{width:100%;padding-left:32px}
.th-none{display:flex;flex-direction:column;align-items:center;gap:10px;padding:56px 0;color:var(--t3);font-size:var(--fs-13)}
.th-cap a{color:var(--t2);font-weight:500;text-decoration:none}.th-cap a:hover{color:var(--blue-a);text-decoration:underline}
.th-edit.is-edit .th-top{background:linear-gradient(180deg,#F6F8FF,#fff)}
.th-var{font-family:var(--mono,ui-monospace,monospace);font-size:var(--fs-12);color:var(--t3);background:#F2F4F7;border-radius:4px;padding:1px 5px;margin-left:auto}
.th-nm{display:flex;align-items:center;gap:8px}.th-nm .sp{flex:1}.th-help{font-size:var(--fs-12);color:var(--t3);margin:-2px 0 8px}
.th-adv{margin-top:var(--s2)}.th-advh{font-size:var(--fs-14);font-weight:500;margin-bottom:8px}
.th-grp{border:1px solid var(--line);border-radius:10px;margin-bottom:8px;background:#fff}
.th-grp>summary{display:flex;align-items:center;gap:10px;padding:9px 14px;cursor:pointer;font-size:var(--fs-13);font-weight:600;color:var(--t2);list-style:none}.th-grp>summary::-webkit-details-marker{display:none}
.th-grp>summary::before{content:'';width:6px;height:6px;border-right:1.5px solid var(--t3);border-bottom:1.5px solid var(--t3);transform:rotate(-45deg);transition:transform .15s}.th-grp[open]>summary::before{transform:rotate(45deg)}
.th-grp[open]>summary{border-bottom:1px solid var(--line)}.th-sumsw{display:inline-flex;gap:3px;margin-left:auto}.th-sumsw i{width:14px;height:14px;border-radius:4px;box-shadow:inset 0 0 0 1px rgba(16,24,40,.12)}
.th-gnote{margin:10px 14px 0;font-size:var(--fs-12);color:var(--t3)}
.th-row{display:grid;grid-template-columns:26px 76px minmax(0,1fr) auto;gap:4px 10px;align-items:center;padding:8px 14px;border-top:1px solid var(--line)}.th-grp>summary+.th-row,.th-gnote+.th-row{border-top:0}
.th-rn{font-size:var(--fs-13);font-weight:500}.th-rd{grid-column:2/-1;display:flex;align-items:center;gap:8px;font-size:var(--fs-12);color:var(--t3)}.th-rd .th-var{margin-left:0}.th-row .lib-ferr{grid-column:2/-1}
.th-demo{display:inline-flex;align-items:center;justify-content:center;width:46px;height:24px;border-radius:6px;border:1px solid var(--line);overflow:hidden}.th-demo i{display:block}
.th-slrow{display:flex;align-items:center;gap:10px}.th-slwrap{position:relative;flex:1;height:28px;display:flex;align-items:center}
.th-range{width:100%;margin:0;-webkit-appearance:none;appearance:none;height:4px;border-radius:2px;background:linear-gradient(90deg,var(--blue) var(--fill,0%),#E3E7EE var(--fill,0%));outline:none}
.th-range::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:#fff;border:2px solid var(--blue);box-shadow:0 1px 3px rgba(16,24,40,.2);cursor:pointer;position:relative;z-index:2}
.th-stops{position:absolute;left:8px;right:8px;top:50%;height:0;pointer-events:none}.th-stop{position:absolute;top:-4px;width:8px;height:8px;margin-left:-4px;border-radius:50%;border:0;padding:0;background:#C9D0DB;pointer-events:auto;cursor:pointer}.th-stop:hover{background:var(--blue)}
.th-num{width:64px;height:30px;text-align:center}.th-slab{min-width:92px;font-size:var(--fs-13);color:var(--t2)}
.th-shc{margin-top:8px}.th-shc>summary{font-size:var(--fs-13);color:var(--t2);cursor:pointer}.th-shgrid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:8px}.th-shgrid label{display:flex;flex-direction:column;gap:4px;font-size:var(--fs-12);color:var(--t3)}.th-shgrid .th-num{width:100%}
.th-fcards{display:flex;flex-wrap:wrap;gap:8px}.th-fcard{display:flex;flex-direction:column;align-items:center;gap:4px;width:82px;padding:10px 0 8px;border:1px solid var(--line);border-radius:10px;background:#fff;font:inherit;font-size:var(--fs-12);color:var(--t2);cursor:pointer}
.th-fcard:hover{border-color:var(--line3)}.th-fcard.on{border-color:var(--blue);box-shadow:var(--ring);color:var(--blue-a)}.th-fdemo{font-size:var(--fs-20);color:var(--t1);line-height:1.2}
.th-rgrp+.th-rgrp{margin-top:14px}.th-rgrp .th-gt{margin:0 0 8px}
.th-sw.auto i{background-image:repeating-linear-gradient(45deg,transparent 0 3px,rgba(16,24,40,.06) 3px 5px)!important}.th-sw.auto code{font-family:inherit}
.th-sw i.dk{width:14px;height:14px;border-radius:4px;margin-left:auto}
.th-chartsw{display:flex;gap:6px}.th-chartsw i{width:28px;height:28px;border-radius:8px}
.th-kv code{display:block;margin-top:2px;font-size:var(--fs-12);color:var(--t3);font-family:var(--mono,ui-monospace,monospace)}
.th-shape{display:flex;align-items:center;height:auto;min-height:44px}
.th-stage.is-dark .th-cap,.th-stage.is-dark .th-cap a{color:#A9B1BD}
.th-row .th-in{display:flex;align-items:center;gap:2px}
.th-split{display:grid;grid-template-columns:minmax(380px,46fr) minmax(0,54fr);gap:var(--s4);align-items:start}
.th-edit{padding:0}.th-edit>.ch{padding:var(--s4) var(--s5);margin:0;border-bottom:1px solid var(--line)}
.th-body{padding:0 var(--s5)}
.th-sec{padding:var(--s5) 0;border-bottom:1px solid var(--line)}.th-sec:last-child{border-bottom:0}
.th-sh{display:flex;align-items:baseline;gap:var(--s2);margin-bottom:var(--s3)}.th-sh h3{margin:0;font-size:var(--fs-15);font-weight:600}.th-sh span{font-size:var(--fs-13);color:var(--t3)}
.th-field{margin-bottom:var(--s4)}.th-field:last-child{margin-bottom:0}
.th-nm{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 8px;margin-bottom:6px;min-width:0}.th-nm b{font-size:var(--fs-14);font-weight:500}.th-nm span{font-size:var(--fs-12);color:var(--t3)}
.th-presets{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--s2)}
.th-preset{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:10px 12px;border:1px solid var(--line);border-radius:var(--r-md);background:var(--panel);font:inherit;text-align:left;color:var(--t1);cursor:pointer;transition:border-color var(--d1)}
.th-preset:hover{border-color:var(--blue)}.th-preset b{font-size:var(--fs-13);font-weight:600}.th-preset span:last-child{font-size:var(--fs-12);color:var(--t3);line-height:1.5}
.th-quick{display:flex;flex-wrap:wrap;gap:var(--s3)}
.th-q{display:inline-flex;align-items:center;gap:8px;padding:6px 10px 6px 6px;border:1px solid var(--line);border-radius:var(--rc);font-size:var(--fs-13);cursor:pointer}
.th-chipc{width:26px;height:26px;padding:1px;border:1px solid var(--line);border-radius:7px;background:var(--panel);cursor:pointer;flex:none}
.th-gt{font-size:var(--fs-12);color:var(--t3);font-weight:500;margin:6px 0 2px}
.th-in{display:flex;align-items:center;gap:2px}.th-hex{width:100%;min-width:0;height:30px;font-family:var(--mono,ui-monospace,monospace);font-size:var(--fs-12);text-transform:uppercase}
.th-foot{position:sticky;bottom:0;display:flex;align-items:center;gap:var(--s2);padding:12px var(--s5);border-top:1px solid var(--line);background:var(--panel)}
.th-prev{position:sticky;top:0;max-height:calc(100vh - 32px);display:flex;flex-direction:column;padding:0;overflow:hidden}
.th-prev .ch{padding:var(--s4) var(--s5) 0;margin-bottom:var(--s2)}.th-prev h3{display:flex;align-items:center;gap:6px}.th-n{font-size:var(--fs-12);color:var(--t3);font-weight:400}
.th-stage{flex:1;overflow-y:auto;overscroll-behavior:contain;background:var(--page-bg,var(--sunken));padding:var(--s4);display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:var(--s4);align-content:start}
.th-stage>.th-none{grid-column:1/-1}
.th-stage{display:block!important}.th-cols{columns:2 260px;column-gap:var(--s4)}.th-cols>.th-item{break-inside:avoid;margin-bottom:var(--s4)}.th-pgrp+.th-pgrp{margin-top:var(--s2)}.th-gh,.th-cap{font-family:var(--font)}.th-gh{display:flex;align-items:baseline;gap:6px;margin:0 0 10px;font-size:var(--fs-14);font-weight:600;color:var(--t1)}.th-gh>span{font-size:var(--fs-12);font-weight:400;color:var(--t3)}.th-stage.is-dark .th-gh{color:#E6E9EE}
.th-tools2{flex-wrap:wrap;gap:10px}.th-tools2>.th-search{flex:1 1 160px;min-width:140px}.th-tools2 .lib-fchip{width:auto;min-width:64px;padding:0 10px}.th-cap{font-size:var(--fs-13)}
.th-item{display:flex;flex-direction:column;gap:6px}
.th-cap{display:flex;align-items:baseline;gap:8px;font-size:var(--fs-12);color:var(--t3)}.th-cap b{color:var(--t2);font-weight:500}
.page.lib-epage{display:flex;flex-direction:column;overflow:hidden;padding-bottom:0}
.lib-epage>*{width:100%;flex:none}
.lib-epage>.lib-edit2{flex:1 1 0;min-height:0;grid-template-rows:minmax(0,1fr);align-items:stretch}
.lib-epage>.lib-edit2>.col{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding-bottom:var(--s6);scrollbar-gutter:stable;position:static;max-height:none}
.lib-edit2>.col:last-child,.lib-wscol>aside.col{overflow:hidden!important;display:flex;flex-direction:column;gap:var(--s3);padding-bottom:var(--s5)}
.lib-edit2>.col:last-child>.lib-pv,.lib-wscol>aside>.lib-pv{flex:0 0 auto!important;min-height:0;display:flex;flex-direction:column}
.lib-edit2 .lib-pv>.lib-stage,.lib-wscol .lib-pv>.lib-stage{flex:1 1 auto;min-height:0!important;overflow:hidden}
.lib-edit2>.col:last-child>.lib-dbg{flex:none;max-height:30%;overflow:auto}
.lib-epage>.lib-stylebox{flex:1 1 0;min-height:0;overflow-y:auto;margin-bottom:var(--s5)}
.lib-etabs .tabs{margin-bottom:var(--s4)}
.lib-edit2{grid-template-columns:minmax(0,1fr) minmax(380px,460px)}
.lib-aibar{display:block;position:sticky;top:0;z-index:4;padding:10px 12px;border:1px solid color-mix(in srgb,var(--blue) 30%,var(--line));background:linear-gradient(180deg,#F7F8FF,#fff);box-shadow:0 4px 12px rgba(16,24,40,.05)}
.lib-genrow{display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;align-items:start;gap:8px}
.lib-genic{flex:none;width:30px;height:30px;border-radius:8px;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,#3E63DD,#7C5CFA)}.lib-genic .i{width:16px;height:16px}
.lib-genrow textarea.lib-askq{width:100%;min-height:32px;height:32px;resize:none;padding:5px 10px;line-height:20px}.lib-genrow .btn,.lib-genrow :is(select,.sel-trig){height:32px}
.lib-askm{width:auto;flex:none}
.lib-askres{display:flex;align-items:center;flex-wrap:wrap;gap:4px 12px;font-size:var(--fs-12);color:var(--t2)}.lib-askres:not(:empty){margin-top:8px;padding-top:8px;border-top:1px dashed var(--line)}.lib-askres .sp{flex:1}
.lib-mod{transition:background var(--d2),box-shadow var(--d2)}
.lib-mod>.ch{display:flex;align-items:baseline;gap:8px}.lib-msub{font-size:var(--fs-12);color:var(--t3)}
.lib-updb{display:none;margin-left:auto;align-self:center;height:20px;padding:0 8px;border-radius:999px;font-size:var(--fs-12);font-weight:600;color:#6B4BD8;background:#EFEAFE}
.lib-mod.is-upd{background:linear-gradient(180deg,#FAF8FF,#fff 120px);box-shadow:0 0 0 1px #D9CFFB,var(--sh1)}.lib-mod.is-upd .lib-updb{display:inline-flex;align-items:center}
.lib-mod .in.upd{background:#F6F2FF;border-color:#CFC2FA}
.lib-2f{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 var(--s4)}
.lib-roval{display:flex;align-items:center;gap:8px;height:var(--h-md,36px)}
.lib-lsub{margin-left:6px;font-size:var(--fs-12);color:var(--t3);font-weight:400}
.lib-kws{display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-height:38px;padding:5px 8px;border:1px solid var(--line2);border-radius:var(--rc);background:var(--panel)}
.lib-kws:focus-within{border-color:var(--blue);box-shadow:var(--ring)}
.lib-kwchip{display:inline-flex;align-items:center;gap:2px;height:24px;padding:0 4px 0 9px;border-radius:999px;background:var(--blue-w);color:var(--blue-a);font-size:var(--fs-13)}
.lib-kwchip button{display:grid;place-items:center;width:18px;height:18px;border:0;border-radius:50%;background:none;color:inherit;cursor:pointer;padding:0}.lib-kwchip button:hover{background:rgba(62,99,221,.15)}.lib-kwchip .i{width:12px;height:12px}
.lib-kwin{flex:1;min-width:120px;border:0;outline:0;background:none;font:inherit;font-size:var(--fs-13);height:24px}
.lib-exs{display:flex;flex-direction:column;gap:6px}
.lib-exrow{display:flex;align-items:center;gap:8px}.lib-exrow .in{flex:1}
.lib-exn{flex:none;width:20px;font-size:var(--fs-12);color:var(--t3);text-align:center;font-variant-numeric:tabular-nums}
.lib-hit,.lib-miss{flex:none;font-size:var(--fs-12);padding:0 6px;height:20px;line-height:20px;border-radius:999px;cursor:default}.lib-hit{background:var(--green-w,#E7F6EC);color:var(--green-t,#1E7A3E)}.lib-miss{background:#FFF4E5;color:#A15C00}
.lib-exadd{align-self:flex-start}
.lib-empty{padding:14px;border:1px dashed var(--line2);border-radius:var(--rc);text-align:center;font-size:var(--fs-13);color:var(--t3);background:var(--sunken)}
.lib-sthead{display:flex;align-items:center;gap:8px;margin-bottom:8px}.lib-sthr{display:inline-flex;align-items:center;gap:12px}.lib-det summary .lib-rst{margin-left:10px}.lib-sthead .sp{flex:1}
.lib-stwrap{border:1px solid var(--line);border-radius:var(--rc);overflow:auto;margin-bottom:8px}
.lib-ftab{width:100%;border-collapse:collapse;font-size:var(--fs-13)}
.lib-ftab th{text-align:left;font-weight:500;font-size:var(--fs-12);color:var(--t3);background:var(--sunken);padding:7px 8px;white-space:nowrap}
.lib-ftab td{padding:6px 8px;border-top:1px solid var(--line);vertical-align:middle}.lib-ftab td.c{text-align:center}
.lib-ftab .in.s{width:100%;min-width:72px}.lib-ftab td:nth-child(5) .in{width:84px;min-width:0}
.lib-ftab.ro{border:1px solid var(--line);border-radius:var(--rc)}
.lib-ftabwrap.empty .lib-ftab{opacity:.7}.lib-stnone{text-align:center;color:var(--t3);padding:16px!important;background:var(--sunken)}
.lib-bh{display:grid;grid-template-columns:96px minmax(0,1fr);align-items:center;gap:10px;margin-bottom:10px}.lib-bh>b{font-size:var(--fs-13);font-weight:500}
.lib-bh.off>b{color:var(--t3)}.lib-bh.off .in{background:var(--sunken)}
.lib-pv{padding:0;overflow:hidden;flex-shrink:0} /* U-1202\uFF1A\u53F3\u680F\u653E\u4E0D\u4E0B\u65F6\u6574\u680F\u6EDA\uFF0C\u5361\u7247\u4E0D\u88AB\u88C1 */
.lib-pvh{padding:12px 14px 10px;border-bottom:1px solid var(--line)}
.lib-pvt{display:flex;align-items:center;gap:8px}.lib-pvt>b{font-size:var(--fs-15);font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lib-pvt .sp{flex:1}
.lib-vchip{display:inline-flex;align-items:center;gap:4px;width:150px;justify-content:space-between;height:24px;padding:0 6px 0 8px;border:1px solid var(--line2);border-radius:999px;background:var(--panel);font:inherit;font-size:var(--fs-12);color:var(--t2);cursor:pointer;flex:none;max-width:180px}
.lib-vchip span{flex:1;min-width:0;text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lib-vchip .i{width:13px;height:13px;flex:none}.lib-vchip:hover{border-color:var(--blue);color:var(--blue-a)}
.lib-pvsub{display:flex;align-items:center;gap:8px;margin-top:8px;font-size:var(--fs-12);color:var(--t3)}.lib-pvsub>.mono{margin-right:auto}
.lib-pv>.lib-stage{border-radius:0;border:0;min-height:220px;background:var(--page-bg,var(--sunken))}
.lib-dbg{padding:10px 14px}.lib-dbg>summary{cursor:pointer;font-size:var(--fs-13);font-weight:500}
/* \u6EDA\u52A8\u8303\u56F4\uFF082026-12-02\uFF09\uFF1A\u5217\u8868\u9875\u6574\u9875\u6EDA\u3001\u9875\u7B7E\u5438\u9876\uFF1B\u5DE6\u53F3\u5206\u680F\u7684\u5DE5\u4F5C\u9875\uFF08\u65B0\u589E\u7EC4\u4EF6\u3001\u7EC4\u4EF6\u8BE6\u60C5\u3001\u7EC4\u4EF6\u7F16\u8F91\u3001\u98CE\u683C\u4E3B\u9898\uFF09\u9875\u5934\u4E0D\u52A8\uFF0C\u5404\u680F\u81EA\u5DF1\u6EDA */
.lib-tabsticky{position:sticky;top:calc(var(--phead-h, 0px) - var(--s6));z-index:6;background:var(--bg);margin:0 calc(var(--page-px) * -1);padding:var(--s2) var(--page-px) 0}
.lib-tabsticky .tabs{margin-bottom:var(--s4)}
@media (min-width:1101px){
.page.cp-page{display:flex;flex-direction:column;overflow:hidden;padding-bottom:0}
.cp-page>*{width:100%;flex:none}
.cp-page>.cp-grid{flex:1 1 0;min-height:0;grid-template-rows:minmax(0,1fr);align-items:stretch;padding-bottom:var(--s5)}
.cp-page>.cp-grid>*{min-height:0;max-height:none;overflow-y:auto;overscroll-behavior:contain;position:static}
}
.lib-req{padding:0;overflow:hidden}
.lib-req>summary{display:flex;align-items:center;gap:10px;padding:12px 16px;cursor:pointer;list-style:none}.lib-req>summary::-webkit-details-marker{display:none}
.lib-req>summary>b{font-size:var(--fs-14);font-weight:600;flex:none}
.lib-reqic{flex:none;width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:var(--violet-w,#F1ECFE);color:var(--violet-t,#6B4BD8)}
.lib-reqsum{flex:1;min-width:0;display:flex;align-items:center;gap:6px;font-size:var(--fs-13);color:var(--t2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lib-reqsum .i{width:12px;height:12px;color:var(--t4,#B4BBC7);flex:none}
.lib-reqtog{flex:none;display:inline-flex;align-items:center;gap:4px;font-size:var(--fs-12);color:var(--blue-a)}.lib-reqtog .c{display:none}.lib-req[open] .lib-reqtog .o{display:none}.lib-req[open] .lib-reqtog .c{display:inline}.lib-reqtog .i{width:13px;height:13px;transition:transform var(--d1)}.lib-req[open] .lib-reqtog .i{transform:rotate(180deg)}
.lib-rqflow{display:grid;grid-template-columns:minmax(0,1.5fr) 20px minmax(0,1fr) 20px minmax(0,.8fr);align-items:stretch;gap:8px;padding:14px 16px 16px;border-top:1px solid var(--line);background:linear-gradient(180deg,#F8F9FC,#fff);background-image:radial-gradient(#E3E7EF 1px,transparent 1px);background-size:14px 14px}
.dlg .lib-req{box-shadow:none;border:0}.dlg .lib-req>summary{display:none}.dlg .lib-rqflow{border-top:0;padding:4px 0 0;background:none}
.lib-rqn{display:flex;flex-direction:column;gap:6px;min-width:0;padding:12px;border:1px solid var(--line);border-radius:12px;background:#fff;box-shadow:0 1px 2px rgba(16,24,40,.04)}
.lib-rqh{display:flex;align-items:center;gap:8px}.lib-rqh b{font-size:var(--fs-13);font-weight:600}.lib-rqm{margin-left:auto;font-size:var(--fs-12);color:var(--t3)}
.lib-rqar{display:grid;place-items:center;color:var(--t4,#B4BBC7)}.lib-rqar .i{width:16px;height:16px}
.lib-rqq{max-height:216px;overflow:auto;border:1px solid var(--line);border-radius:8px;overscroll-behavior:contain}
.lib-rqq table{width:100%;border-collapse:collapse;font-size:var(--fs-12)}.lib-rqq th{position:sticky;top:0;background:var(--sunken);text-align:left;font-weight:500;color:var(--t3);padding:6px 8px}
.lib-rqq td{padding:6px 8px;border-top:1px solid var(--line);vertical-align:top;color:var(--t1)}.lib-rqq td.mono{color:var(--t2);white-space:nowrap}.lib-rqq td.nw{white-space:nowrap;color:var(--t3)}
.lib-rqexp{align-self:flex-start}
.lib-rqp{margin:0;font-size:var(--fs-13);line-height:1.6;color:var(--t1)}.lib-rqk{font-size:var(--fs-12);color:var(--t3);margin-top:4px}
.lib-rqc{display:flex;flex-direction:column;gap:2px;padding:8px 10px;border-radius:8px;background:var(--blue-w)}.lib-rqc b{color:var(--blue-a)}.lib-rqc span{font-size:var(--fs-12);color:var(--t2)}
@media (max-width:1280px){.lib-rqflow{grid-template-columns:minmax(0,1fr)}.lib-rqar{transform:rotate(90deg);height:16px}}
.lib-dsrc{display:inline-flex;align-items:center;gap:5px;align-self:flex-start;height:22px;padding:0 8px;border-radius:6px;background:var(--sunken);color:var(--t2);font-size:var(--fs-12)}.lib-dsrc .i{width:12px;height:12px;color:var(--t3)}
.lib-act{font:500 var(--fs-12)/1 var(--mono,ui-monospace,monospace);padding:2px 6px;border-radius:5px;background:#EEF2FF;color:var(--blue-a)}.lib-ftab td.nw{white-space:nowrap}.lib-ftab.ro td:not(:last-child),.lib-ftab.ro th{white-space:nowrap}.lib-ftab.ro td{font-size:var(--fs-13)}.lib-ftab.ro{width:100%;border:1px solid var(--line);border-radius:var(--rc);overflow:hidden}
.lib-trtabs .tabs{margin:0 0 4px;gap:var(--s5)}.lib-trbody>.lib-tsec,.lib-trbody>div>.lib-tsec:first-child{border-top:0;padding-top:12px}.lib-trbody>.lib-tsec>h4{display:none} /* \u9875\u7B7E\u5DF2\u7ECF\u662F\u6807\u9898 */
.lib-stfollow{display:grid;grid-template-columns:minmax(260px,.8fr) minmax(0,1.2fr);gap:var(--s4);align-items:start}.lib-stinfo{display:flex;flex-direction:column;gap:10px;padding:16px;border:1px solid var(--line);border-radius:12px;background:var(--sunken)}.lib-stinfo p{margin:0;line-height:1.7}.lib-stcur{display:flex;align-items:center;gap:8px}.lib-stcur b{font-size:var(--fs-14)}
.lib-mod .in.chg,.lib-kws.chg,.lib-exs.chg .in,.lib-stwrap.chg{background:#F2F6FF;border-color:#9DB2F2;box-shadow:inset 3px 0 0 var(--blue)}
.lib-chgb{display:inline-flex;align-items:center;gap:6px;margin-left:auto;font-size:var(--fs-12);color:var(--blue-a)}.lib-chgb:empty{display:none}.lib-chgb button{border:0;background:none;padding:0;color:var(--t3);font:inherit;font-size:var(--fs-12);cursor:pointer;text-decoration:underline}.lib-chgb button:hover{color:var(--t1)}
.lib-mod.is-upd .lib-chgb{margin-left:8px}
.lib-askerr{display:inline-flex;align-items:center;gap:6px;color:var(--red,#C0392B)}.lib-askerr .i{width:14px;height:14px}
.lib-genrow{grid-template-columns:auto minmax(0,1fr) auto auto auto!important}.lib-askgm .lib-genm{gap:0}.lib-askgm .lib-genm>.i{display:none}
.lib-pcs{display:flex;gap:12px;overflow-x:auto;padding:4px 2px 10px;scroll-snap-type:x proximity;scrollbar-width:thin}.lib-pcs.one{overflow:visible;align-items:stretch}.lib-pcs.one .lib-pc{flex:0 1 460px}
.lib-pcsw{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:4px;padding:0 18px;border-radius:16px;border:1px dashed var(--line3);background:rgba(255,255,255,.6);color:var(--t1);font:inherit;cursor:pointer;transition:border-color var(--d1),background var(--d1)}.lib-pcsw:hover{border-color:var(--blue);background:#fff;color:var(--blue-a)}.lib-pcsw .i{width:16px;height:16px;transform:rotate(90deg)}.lib-pcsw span{font-size:var(--fs-14);font-weight:600}.lib-pcsw small{font-size:var(--fs-12);color:var(--t3)}
.lib-pc{position:relative;flex:0 0 244px;scroll-snap-align:start;display:flex;flex-direction:column;justify-content:space-between;gap:14px;min-height:104px;padding:14px 14px 12px;border-radius:16px;cursor:pointer;overflow:hidden;
  background:linear-gradient(135deg,color-mix(in srgb,var(--c1) 9%,#fff) 0%,color-mix(in srgb,var(--c2) 7%,#fff) 100%);border:1px solid color-mix(in srgb,var(--c1) 18%,transparent);transition:transform var(--d1),box-shadow var(--d1),border-color var(--d1)}
.lib-pc:hover{transform:translateY(-1px);border-color:color-mix(in srgb,var(--c1) 38%,transparent);box-shadow:0 8px 20px -14px color-mix(in srgb,var(--c1) 70%,transparent)}
.lib-pc:focus-visible{outline:2px solid var(--c1);outline-offset:2px}
.lib-pc.on{background:linear-gradient(135deg,var(--c1) 0%,var(--c2) 100%);border-color:transparent;color:#fff;box-shadow:0 12px 26px -14px color-mix(in srgb,var(--c1) 85%,transparent);cursor:default;transform:none}
.lib-pc-top{position:relative;z-index:1;display:flex;align-items:center;gap:10px;min-width:0}
.lib-pc-lg{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;object-fit:cover;background:#fff;color:var(--c1);font-weight:700;font-size:15px;box-shadow:0 2px 6px -2px rgba(16,24,40,.18)}.lib-pc-lg .i{width:17px;height:17px}
.lib-pc-n{flex:1;min-width:0}.lib-pc-n b{display:flex;align-items:center;gap:6px;font-size:var(--fs-14);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lib-pc-n small,.lib-pc-id{display:block;margin-top:2px;font-size:var(--fs-12);color:var(--t3);background:none;border:0;padding:0;text-align:left;cursor:pointer;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lib-pc-n small{cursor:inherit}
.lib-pc-id:hover{text-decoration:underline}
.lib-pc.on .lib-pc-n small,.lib-pc.on .lib-pc-id{color:rgba(255,255,255,.78)}
.lib-pc-tag{flex:none;height:18px;padding:0 6px;border-radius:999px;font-size:12px;font-weight:500;background:color-mix(in srgb,var(--c1) 14%,#fff);color:var(--c1);display:inline-flex;align-items:center}.lib-pc.on .lib-pc-tag{background:rgba(255,255,255,.22);color:#fff}
.lib-pc-edit{flex:none;width:28px;height:28px;border-radius:8px;border:0;display:grid;place-items:center;background:rgba(255,255,255,.2);color:#fff;cursor:pointer}.lib-pc-edit:hover{background:rgba(255,255,255,.32)}.lib-pc-edit .i{width:14px;height:14px}
.lib-pc-bt{position:relative;z-index:1;display:flex;align-items:flex-end;justify-content:space-between;gap:8px}
.lib-pc-st{display:flex;gap:10px;font-size:var(--fs-12);color:var(--t3);white-space:nowrap}.lib-pc-st span{white-space:nowrap}.lib-pc-st b{margin-right:3px;font-size:var(--fs-16);font-weight:600;color:var(--t1);font-variant-numeric:tabular-nums}
.lib-pc.on .lib-pc-st{color:rgba(255,255,255,.8)}.lib-pc.on .lib-pc-st b{color:#fff}
.lib-pc-th{display:inline-flex;align-items:center;gap:5px;flex:none;font-size:12px;color:var(--t3);white-space:nowrap;overflow:hidden}.lib-pc.on .lib-pc-th{color:rgba(255,255,255,.8)}.lib-pc-th .lib-stsw{flex:none}
.lib-pc-art{position:absolute;right:-8px;top:-10px;width:96px;height:70px;pointer-events:none}
.lib-pc-art i{position:absolute;border-radius:12px 12px 12px 4px;background:color-mix(in srgb,var(--c1) 10%,transparent)}
.lib-pc-art i:first-child{right:14px;top:16px;width:52px;height:18px}.lib-pc-art i:last-child{right:2px;top:40px;width:40px;height:14px;border-radius:12px 12px 4px 12px;background:color-mix(in srgb,var(--c2) 10%,transparent)}
.lib-pc.on .lib-pc-art i{background:rgba(255,255,255,.16)}.lib-pc.on .lib-pc-art i:last-child{background:rgba(255,255,255,.24)}
.lib-pc.on .lib-pc-top .lib-pc-edit~*{display:none}
.lib-ktabs{position:sticky;top:0;z-index:3;background:var(--bg);margin:0 0 4px}.lib-ktabs .tabs{margin:0;gap:var(--s5)}
.lib-kpanes{display:flex;flex-direction:column;gap:var(--s4)}.lib-kpanes>[hidden]{display:none!important}
.lib-editing{color:var(--blue-a);font-weight:500}
.lib-verpane .lib-vt{margin-top:6px}
.lib-cg-pts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--s4);margin-bottom:var(--s6)}.lib-cg-pt{padding:18px 20px}.lib-cg-pt b{display:block;margin:12px 0 4px;font-size:var(--fs-15)}.lib-cg-pt p{margin:0;font-size:var(--fs-13);color:var(--t2);line-height:1.6}
.lib-cg-ic{display:grid;place-items:center;width:32px;height:32px;border-radius:9px;background:var(--blue-w);color:var(--blue)}.lib-cg-ic .i{width:17px;height:17px}
.lib-cg-h{display:flex;align-items:baseline;gap:8px;margin:0 0 var(--s3)}.lib-cg-h h3{margin:0;font-size:var(--fs-16)}
@media (max-width:900px){.lib-cg-pts{grid-template-columns:1fr}}
.lib-wscol{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)!important}
/* \u5207\u6362\u77E5\u8BC6\u5757\u9875\u7B7E\u65F6\u5361\u7247\u9AD8\u5EA6\u4E0D\u53D8\uFF1A\u5361\u7247\u6491\u6EE1\u5DE6\u680F\uFF0C\u5185\u5BB9\u5728\u5361\u7247\u91CC\u6EDA */
.lib-wscol>.col:first-child{display:flex;flex-direction:column;gap:var(--s4);overflow-y:auto!important;overscroll-behavior:contain;padding-bottom:var(--s5)!important}.lib-trblk{flex:none}.lib-trblk>.lib-tsec:first-child,.lib-trblk>div>.lib-tsec:first-child{border-top:0;padding-top:0}.lib-trblk .lib-tsec>h4{font-size:var(--fs-15);font-weight:600;margin-bottom:12px}
.lib-ecol{display:flex;flex-direction:column}.lib-statspane{max-width:720px}
.cg-ws{display:grid;grid-template-columns:minmax(0,1fr) minmax(360px,440px);gap:var(--s5);align-items:start}
.cg-left{display:flex;flex-direction:column;gap:12px;min-width:0}
.cg-mod{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px 18px 16px;transition:opacity .25s,border-color .25s,box-shadow .25s}
.cg-mod header{display:flex;align-items:center;gap:10px}.cg-mod header b{font-size:var(--fs-14);font-weight:600}
.cg-mod.wait{opacity:.5}.cg-mod.run{border-color:#C9D4FF;box-shadow:0 0 0 3px rgba(62,99,221,.08)}
.cg-ic{flex:none;width:20px;height:20px;border-radius:50%;display:grid;place-items:center;border:1.5px solid var(--line2);color:var(--blue)}.cg-mod.run .cg-ic{border:0}.cg-mod.run .cg-ic .spin{width:16px;height:16px;border-width:2px}
.cg-mod.done .cg-ic{border:0;background:var(--blue);color:#fff}.cg-mod.fail .cg-ic{border:0;background:#C0392B;color:#fff}.cg-ic .i{width:12px;height:12px}
.cg-body{display:flex;flex-direction:column;gap:8px;margin-top:12px}.cg-mod.done .cg-body,.cg-mod.run .cg-body{margin-top:12px}
.cg-kv{display:grid;grid-template-columns:72px minmax(0,1fr);gap:8px 14px;margin:0}.cg-kv dt{font-size:var(--fs-13);color:var(--t3)}.cg-kv dd{margin:0;font-size:var(--fs-13);color:var(--t1);white-space:pre-wrap;line-height:1.6;min-height:20px}
.cg-kv dd.typing::after{content:'';display:inline-block;width:2px;height:14px;margin-left:2px;vertical-align:-2px;background:var(--blue);animation:cgBlink .8s steps(1) infinite}@keyframes cgBlink{50%{opacity:0}}
.cg-err{font-size:var(--fs-13);color:#C0392B}
.cg-st{display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 9px;border-radius:999px;font-size:var(--fs-12);font-weight:500;background:var(--blue-w);color:var(--blue-a);vertical-align:middle}.cg-st i{width:6px;height:6px;border-radius:50%;background:currentColor;animation:cgPulse 1s ease-in-out infinite}@keyframes cgPulse{50%{opacity:.25}}
.cg-st.ok{background:#E8F6EE;color:#1E7F4F}.cg-st.ok i,.cg-st.fail i{animation:none}.cg-st.fail{background:#FDECEC;color:#B42318}
.cg-right{position:sticky;top:0}.cg-pv{padding:0;overflow:hidden}.cg-pvh{display:flex;align-items:center;gap:8px;padding:14px 16px;border-bottom:1px solid var(--line)}.cg-pvh b{font-size:var(--fs-15);font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cg-pvst{margin-left:auto;font-size:var(--fs-12);color:var(--t3)}
.cg-stage{background:var(--sunken);padding:16px;min-height:320px}
.cg-cardsk{display:flex;flex-direction:column;gap:12px;padding:18px;border-radius:12px;background:var(--panel);box-shadow:0 1px 2px rgba(21,25,34,.05)}
.cg-real{animation:cgIn .4s var(--ease,ease-out)}@keyframes cgIn{from{opacity:0;transform:translateY(6px) scale(.98)}}
.cg-fail{text-align:center;padding:40px 16px}.cg-fail b{display:block;font-size:var(--fs-15);color:#B42318}.cg-fail p{margin:6px 0 16px;font-size:var(--fs-13);color:var(--t2)}
@media (prefers-reduced-motion:reduce){.cg-kv dd.typing::after,.cg-st i,.cg-real{animation:none}}
@media (max-width:1000px){.cg-ws{grid-template-columns:1fr}.cg-right{position:static}}
.cp-ws{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(360px,1fr);gap:var(--s5);align-items:start}.cp-colL{display:flex;flex-direction:column;gap:var(--s4);min-width:0}.cp-colR{position:sticky;top:calc(var(--phead-h,120px) + 8px)}.cp-stage2{min-height:240px;padding:16px}
/* New component workspace */
.cp-create-workspace {grid-template-columns:minmax(0,1.45fr) minmax(300px,1fr);gap:var(--s4)}
.cp-create-workspace[hidden],.cp-create-workspace [hidden] {display:none!important}
.cp-create-workspace .cp-colL {gap:0;background:var(--panel);border:1px solid var(--line);border-radius:var(--r2,12px)}
.cp-create-section {min-width:0;padding:17px 22px}
.cp-create-section + .cp-create-section {border-top:1px solid var(--line)}
.cp-create-section h3,.cp-create-previewhead h3 {margin:0;font-size:var(--fs-15);font-weight:600}
.cp-create-section h3 {margin-bottom:10px}
.cp-create-workspace .cp-mode {min-width:0;min-height:52px}
.cp-create-bases {margin-top:12px;padding-top:12px;border-top:1px solid var(--line)}
.cp-create-basehead {display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:4px 12px;margin-bottom:8px;font-size:var(--fs-13)}
.cp-create-basehead span,.cp-create-help {color:var(--t2);font-size:var(--fs-12)}
.cp-create-bases .cp-bases {grid-template-columns:repeat(3,minmax(0,1fr))}
.cp-create-bases .cp-base {padding:8px 10px;min-height:50px}
.cp-create-info .field {margin-bottom:10px}
.cp-create-info .field:last-child {margin-bottom:0}
.cp-create-info textarea.in {min-height:60px}
.cp-create-info .err-t:empty {display:none}
.cp-create-help {margin:0 0 8px}
.cp-create-prompt textarea.in.lib-code {min-height:105px;white-space:pre-wrap;overflow-wrap:anywhere;padding-right:42px}
.cp-create-echo h3 {margin-bottom:7px}
.cp-create-editor textarea.in.lib-code {min-height:clamp(270px,46vh,500px)}
.cp-create-preview {min-width:0}
.cp-create-preview .lib-pvh {border:0;padding:0 0 10px}
.cp-create-previewhead {display:flex;align-items:center;justify-content:space-between;gap:10px}
.cp-create-preview .lib-pvmsg:empty {display:none}
.cp-create-preview .lib-pvmsg:not(:empty) {margin-top:8px}
.cp-create-preview .lib-stage {min-height:255px;padding:18px;background:var(--sunken);border:1px solid var(--line)}
@media (max-width:1024px) {
  .shell:has(.cp-create-workspace) {min-width:0}
  .shell:has(.cp-create-workspace) .view {min-width:0}
}
@media (max-width:1000px) {
  .cp-create-workspace {grid-template-columns:minmax(0,1fr)}
  .cp-create-preview {position:static}
}
@media (max-width:700px) {
  .shell:has(.cp-create-workspace) > .tree {display:none}
}
@media (max-width:480px) {
  .cp-create-section {padding:13px 14px}
  .cp-create-bases .cp-bases {grid-template-columns:repeat(2,minmax(0,1fr))}
  .cp-create-preview .lib-stage {padding:12px}
}
.lib-codes{display:flex;flex-direction:column;gap:12px}.lib-codes .field{margin:0}.lib-codes label.mono{font-size:var(--fs-12);color:var(--t2)}.lib-codes .lib-code{font-family:var(--mono);font-size:var(--fs-12);line-height:1.6;white-space:pre;tab-size:2}
@media (max-width:1000px){.cp-ws{grid-template-columns:1fr}.cp-colR{position:static}}
.th-switch{display:inline-flex;align-items:center;gap:10px;min-width:0;max-width:100%;height:40px;padding:0 12px 0 10px;border:1px solid var(--line2);border-radius:12px;background:var(--panel);font:inherit;color:var(--t1);cursor:pointer}.th-switch:hover{border-color:var(--blue)}.th-switch b{font-size:var(--fs-15);font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.th-switch>.i{width:14px;height:14px;color:var(--t3);flex:none}
.th-top .th-trow{flex-wrap:wrap;row-gap:8px}.th-top .th-switch{flex:1 1 200px}.th-top .th-trow>.sp{display:none}
.th-nrow{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:10px}.th-nrow .th-used{margin-top:0}
.th-pop .th-sws{flex:none}.th-export{max-height:min(60vh,520px);overflow:auto;margin:0;font-size:var(--fs-12);line-height:1.6;white-space:pre}
.th-hero{padding:16px 20px;margin:0 0 var(--s4)}
.th-hero .th-top{position:static;padding:0;border:0;background:none;box-shadow:none;border-radius:0}
.th-hero .th-top .th-trow{display:flex;align-items:center;gap:16px;flex-wrap:wrap}.th-hero .th-top .th-trow>.sp{display:block;flex:1}
.th-hero .th-top .th-switch{flex:0 1 300px;min-width:220px}
.th-hero .th-nrow{display:flex;align-items:center;gap:8px;margin:0}.th-hero .th-nrow label{font-size:var(--fs-13);color:var(--t2)}.th-hero .th-nin{width:200px}
.lib-gate{display:inline-flex}.lib-tog{display:inline-flex;align-items:center;gap:6px;cursor:pointer}.lib-togt.enabled{color:var(--green)}.lib-togt{font-size:var(--fs-12);color:var(--t3);min-width:3em}.lib-flat{padding-top:8px} .lib-del:not(:disabled){color:var(--red)}.lib-del:not(:disabled):hover{border-color:var(--red-b,var(--red));background:var(--red-w,#FEF3F2)}
.th-hacts{display:flex;align-items:center;gap:8px}.th-delbtn:not(:disabled){color:var(--red)}.th-delbtn:not(:disabled):hover{border-color:var(--red-b,var(--red));background:var(--red-w,#FEF3F2)}
.th-optrow{position:relative}.th-optrow>.np-opt{padding-right:40px}.th-omore{position:absolute;right:6px;top:50%;transform:translateY(-50%);opacity:0;transition:opacity var(--d1)}.th-optrow:hover .th-omore,.th-omore:focus-visible,.th-omore[aria-expanded=true]{opacity:1}.th-optrow:hover>.np-opt>.i{visibility:hidden}
.th-bind{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 2px;font-size:var(--fs-13);color:var(--t1);cursor:pointer;white-space:nowrap}.th-bind input{width:16px;height:16px;accent-color:var(--blue);margin:0;cursor:pointer}.th-bind.on,.th-bind.on input{cursor:default} /* 2026-12-04 \u7528\u6237\u5B9A\uFF1A\u548C\u5176\u4ED6\u9875\u9762\u7684\u52FE\u9009\u4E00\u6837\uFF0C\u53EA\u6709\u52FE\u9009\u6846 + \u6587\u5B57\uFF0C\u4E0D\u5957\u6846\uFF1B\u5DF2\u7ED1\u5B9A\u65F6\u662F\u84DD\u8272\u7684\u52FE\uFF0C\u4E0D\u662F\u7070\u8272\u7981\u7528 */
.th-namesec{padding-bottom:16px;margin-bottom:16px;border-bottom:1px solid var(--line)}.th-namesec .th-nwrap{display:block}.th-namesec .th-nin{width:100%}.th-sect{font-weight:600;font-size:var(--fs-14);color:var(--t1)}.th-namesec .th-sech{margin-bottom:8px}
.th-hero .th-top .th-state{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:10px;padding:0;border:0;min-height:0;font-size:var(--fs-13)}
.lib-chip-cm{background:#EEF2FF;color:var(--blue-a)}.lib-chip-ai{background:#F3EEFF;color:#6B4BD8}
.lib-dc-th.lazy{background:linear-gradient(90deg,#F3F5F9,#F8F9FB,#F3F5F9);background-size:200% 100%;animation:sk 1.2s infinite}
.cp-left{position:relative}.cp-left.is-gen>:not(.cp-prog){visibility:hidden}
.cp-prog{position:absolute;inset:0;z-index:2;border-radius:inherit;background:var(--panel);display:flex;align-items:center;justify-content:center;padding:28px;animation:cpIn var(--d2,.2s) ease-out}
.cp-prog[hidden]{display:none}.cp-prog-in{width:min(420px,100%)}
.cp-prog-h b{display:block;font-size:var(--fs-16)}.cp-prog-h small{display:block;margin-top:4px;font-size:var(--fs-12);color:var(--t3)}
.cp-prog-bar{height:4px;margin:16px 0 18px;border-radius:2px;background:var(--sunken);overflow:hidden}.cp-prog-bar i{display:block;height:100%;width:0;border-radius:inherit;background:linear-gradient(90deg,var(--blue),#7B8CFF);transition:width .6s ease}
.cp-prog ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}
.cp-prog li{display:flex;align-items:center;gap:10px;font-size:var(--fs-14);color:var(--t3);transition:color .2s}.cp-prog li.run{color:var(--t1);font-weight:500}.cp-prog li.done{color:var(--t2)}.cp-prog li.fail{color:#C0392B}
.cp-prog li .ic{flex:none;width:18px;height:18px;border-radius:50%;display:grid;place-items:center;border:1.5px solid var(--line2)}.cp-prog li.run .ic{border:0;color:var(--blue)}.cp-prog li.done .ic{border:0;background:var(--blue);color:#fff}.cp-prog li.fail .ic{border:0;background:#C0392B;color:#fff}
.cp-prog li .ic .i{width:11px;height:11px}.cp-prog li .ic .spin{width:16px;height:16px;border-width:2px}
.cp-prog-sk{display:flex;flex-direction:column;gap:8px;margin-top:22px;padding:14px;border-radius:12px;background:var(--soft)}
@keyframes cpIn{from{opacity:0}to{opacity:1}}
.cp-step .n em{font-style:normal}.cp-step .n .spin,.cp-step .n .i{display:none}.cp-step .n .i{width:12px;height:12px}
.cp-step.on:not(:first-child) .n em{display:none}.cp-step.on:not(:first-child) .n .spin{display:inline-block;width:12px;height:12px;border-color:#fff;border-right-color:transparent}
.cp-step.done .n{background:#E7ECFF;color:var(--blue)}.cp-step.done .n em{display:none}.cp-step.done .n .i{display:block}
.cp-one{display:grid;grid-template-columns:minmax(0,640px) 260px;gap:var(--s5);align-items:start}.cp-steps{display:flex;flex-direction:column;gap:10px;padding-top:4px}.cp-step{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:12px;color:var(--t3)}.cp-step.on{background:var(--panel);border:1px solid var(--line);color:var(--t1)}.cp-step .n{flex:none;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:600;background:var(--sunken);color:var(--t2)}.cp-step.on .n{background:var(--blue);color:#fff}.cp-step b{display:block;font-size:var(--fs-13)}.cp-step small{font-size:var(--fs-12);color:var(--t3)}
@media (max-width:1000px){.cp-one{grid-template-columns:1fr}.cp-steps{display:none}}
.lib-epage .head .acts{flex-wrap:nowrap;white-space:nowrap}.lib-epage .head .acts .btn{flex:none}
.lib-flab{display:flex;align-items:center;gap:8px}.lib-flab label{margin-bottom:6px}.lib-rst{margin-left:auto}.lib-rst button{display:inline-flex;align-items:center;gap:4px;border:0;background:none;padding:0;font:inherit;font-size:var(--fs-12);color:var(--blue-a);cursor:pointer}.lib-rst .i{width:12px;height:12px}
.lib-pvsub{flex-wrap:wrap}.lib-pvsub .lib-genm select,.lib-pvsub .lib-genm .sel-trig{min-width:0!important;width:150px}.lib-pvsub .lib-genm>.i,.lib-pvsub .lib-genm>span{display:none}
.lib-pvmsg:not(:empty){display:flex;align-items:center;gap:6px;margin:8px 14px 0;padding:6px 10px;border-radius:8px;background:#FFF7E6;color:#8A5A00;font-size:var(--fs-12)}.lib-pvmsg .i{width:13px;height:13px}
.lib-pvload{display:flex;flex-direction:column;gap:12px;margin:8px;padding:18px;border-radius:12px;background:var(--panel);box-shadow:inset 0 0 0 1px var(--line)}.lib-pvload .h{display:flex;align-items:center;gap:8px;font-size:var(--fs-13);color:var(--blue-a);margin-bottom:4px}
.lib-stage.stale{opacity:.55;filter:grayscale(.3);transition:opacity var(--d1)}
.lib-pvfail{margin:8px;padding:14px 16px;border-radius:12px;border:1px solid #F5C2C2;background:#FFF5F5;color:#7A1F1F}.lib-pvfail .h{display:flex;align-items:center;gap:6px;font-size:var(--fs-14)}.lib-pvfail .h .i{width:16px;height:16px;color:#C0392B}
.lib-pvfail ul{margin:8px 0 0;padding-left:18px;font-size:var(--fs-13);line-height:1.8}.lib-pvfail li .btn{margin-left:8px;vertical-align:middle}
.lib-vtag{flex:none;display:inline-flex;align-items:center;height:20px;padding:0 7px;border-radius:6px;background:var(--blue-w);color:var(--blue-a);font:600 12px/1 var(--mono,ui-monospace,monospace)}
.lib-dc-th .cmp .pie{flex-wrap:nowrap;gap:16px}.lib-dc-th .cmp .pie ul{min-width:0}
.lib-dc-ft .btn.s{height:30px}
.lib-ftool{align-items:center;gap:10px}
.lib-batchbtn{height:32px;min-width:78px;color:var(--t2)}.lib-batchbtn:hover{background:var(--panel);border-color:var(--line2);color:var(--t1)}.lib-batchbtn.on,.lib-batchbtn.on:hover{background:var(--blue-w);border-color:var(--blue-b);color:var(--blue-a,var(--blue))}
.lib-tabacts{gap:6px;align-items:center}.lib-pickin{border:0!important;background:none!important;height:30px;padding:0 6px!important;font-size:var(--fs-13);color:var(--t1);cursor:pointer}.lib-pickin input{width:16px;height:16px;margin:0}
.lib-boxbar{min-height:44px;padding:6px 8px 6px 14px;gap:10px;border-radius:12px;background:var(--blue-w);box-shadow:none}.lib-boxbar .btn.s{background:var(--panel)}.lib-boxbar .btn.s.p{background:var(--blue)}
.lib-boxbar .lib-pickall{border:0;padding:0;height:auto;background:none;font-weight:500;color:var(--t1)}.lib-pickall input{width:16px;height:16px}.lib-pickall small{margin-left:2px;font-size:var(--fs-12);font-weight:400;color:var(--t3)}
.th-namein{position:relative;display:flex;align-items:center;min-width:0;flex:0 1 280px}.th-namei{width:100%;height:36px;font-size:var(--fs-16);font-weight:600;padding-right:32px}.th-nameic{position:absolute;right:10px;top:50%;transform:translateY(-50%);color:var(--t3);pointer-events:none}.th-namein.dis .th-nameic{opacity:.4}.th-namein.dis .th-namei{background:var(--sunken);color:var(--t2);cursor:not-allowed}
.lib-fchips{display:flex;flex-wrap:wrap;gap:6px}
.lib-fchip{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border:0;border-radius:999px;background:var(--panel);box-shadow:inset 0 0 0 1px var(--line2);font:inherit;font-size:var(--fs-13);color:var(--t2);cursor:pointer;transition:background var(--d1),color var(--d1),box-shadow var(--d1)}
.lib-fchip>span{font-size:var(--fs-12);color:var(--t3);font-variant-numeric:tabular-nums;display:inline-block;width:2.4ch;text-align:left}
.lib-fchip{width:84px;justify-content:center} /* 2026-12-04 \u7528\u6237\u5B9A\uFF1A\u7B5B\u9009\u6807\u7B7E\u5B9A\u5BBD\uFF0C\u4E0D\u968F\u6570\u5B57\u4F4D\u6570\u53D8\u5BBD\u53D8\u7A84 */
.lib-fchip:hover{color:var(--t1);box-shadow:inset 0 0 0 1px var(--line3)}
.lib-fchip.on{background:var(--t1,#151922);color:#fff;font-weight:500;box-shadow:none}.lib-fchip.on>span{color:rgba(255,255,255,.7)}
.lib-fchip:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.th-split.th-3{grid-template-columns:232px minmax(360px,42fr) minmax(0,58fr)}
.th-list{padding:0;display:flex;flex-direction:column;overflow:hidden;background:none}
.th-lhead{display:flex;flex-direction:column;gap:10px;padding:var(--s2) 0 var(--s3)}
.th-lt1{display:flex;align-items:baseline;gap:6px;padding:0 4px}.th-lt1 h3{margin:0;font-size:var(--fs-15);font-weight:600}
.th-add{margin-left:auto;width:28px;height:28px;border-radius:8px;background:var(--blue-w);color:var(--blue-a)}.th-add:hover{background:#DFE6FF;color:var(--blue-a)} /* \u6D45\u5E95\u84DD\u5B57\uFF0C\u4E0D\u62A2\u5217\u8868 */.th-lt1{align-items:center!important}
.th-lbox{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 0 var(--s4);display:flex;flex-direction:column;gap:2px}
.th-li{display:flex;align-items:center;gap:10px;padding:8px 6px 8px 10px;border-radius:var(--r-md);cursor:pointer;position:relative;border:1px solid transparent}
.th-li:hover{background:rgba(16,24,40,.04)}.th-li.on{background:var(--panel);border-color:var(--line);box-shadow:0 1px 3px rgba(16,24,40,.06)}
.th-li:focus-visible{outline:2px solid var(--blue);outline-offset:-2px}
.th-li .th-sws{flex:none}.th-li .th-sws i{width:9px}
.th-lt{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
.th-lt b{display:flex;align-items:center;gap:6px;font-size:var(--fs-13);font-weight:500;color:var(--t1);min-width:0}.th-lt b>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.th-lt>span{font-size:var(--fs-12);color:var(--t3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.th-li.on .th-lt b{color:var(--blue-a);font-weight:600}
.th-lmore{flex:none;color:var(--t3);opacity:0;transition:opacity var(--d1)}.th-li:hover .th-lmore,.th-li:focus-within .th-lmore,.th-lmore[aria-expanded=true]{opacity:1} /* \u98CE\u683C\u5217\u8868\u7684\u66F4\u591A\uFF1A\u60AC\u505C\u65F6\u51FA\u73B0 */
.th-lnone{padding:var(--s4);text-align:center;font-size:var(--fs-13);color:var(--t3)}
.th-name{margin:0;font-size:var(--fs-16);font-weight:600;line-height:1.3;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.th-trow{display:flex;align-items:center;gap:8px}
.th-used{display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-top:8px}.th-used>span:first-child{font-size:var(--fs-12);color:var(--t3);margin-right:2px}
.th-more{cursor:default}.th-none0{font-size:var(--fs-12);color:var(--t3)}
.th-dk{flex:none;border:1px solid var(--line)}.th-dk.on{background:#1F2430;color:#F5C451;border-color:#1F2430}
@media (max-width:900px){.th-split{grid-template-columns:minmax(0,1fr)}.th-split.th-3{grid-template-columns:minmax(0,1fr)}.th-lbox{max-height:240px}.th-prev{position:static;max-height:none}.th-presets{grid-template-columns:repeat(2,minmax(0,1fr))}}
/* U-1204\uFF1A901\u20131200 \u5BBD\u4E5F\u4E0D\u8BA9\u6574\u9875\u6EDA\u2014\u2014\u5DE6\u680F\u4E0A\u9762\u662F\u4E3B\u9898\u5217\u8868\u3001\u4E0B\u9762\u662F\u7F16\u8F91\uFF0C\u53F3\u680F\u662F\u9884\u89C8\uFF0C\u5404\u81EA\u6EDA\u52A8 */
@media (min-width:901px) and (max-width:1200px){
.th-tools{flex-wrap:wrap}.th-tools .th-search{flex:1 1 100%}
.page.th-page>.th-split.th-3{grid-template-columns:minmax(0,1fr) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}
.th-split.th-3>:nth-child(1){grid-column:1;grid-row:1;max-height:200px;overflow:auto}
.th-split.th-3>:nth-child(2){grid-column:1;grid-row:2;min-height:0}
.th-split.th-3>:nth-child(3){grid-column:2;grid-row:1 / span 2;min-height:0}
.th-presets{grid-template-columns:repeat(2,minmax(0,1fr))}
}
/* \u5BBD\u5C4F\uFF1A\u9875\u9762\u672C\u8EAB\u4E0D\u6EDA\uFF0C\u5DE6\u8FB9\u4E3B\u9898\u8BE6\u60C5\u3001\u53F3\u8FB9\u7EC4\u4EF6\u9884\u89C8\u5404\u81EA\u5728\u5361\u7247\u91CC\u6EDA\u52A8\uFF08\u7528\u6237 2026-12-02\uFF09 */
@media (min-width:901px){
.page.th-page{display:flex;flex-direction:column;overflow:hidden;padding-bottom:var(--s5)}
.th-page>*{width:100%;flex:none}
.th-page>.th-split{flex:1 1 0;min-height:0;grid-template-rows:minmax(0,1fr);align-items:stretch}
.th-page .th-edit{display:flex;flex-direction:column;min-height:0;overflow:hidden}
.th-page .th-body{position:relative} /* \u81EA\u7ED8\u4E0B\u62C9\u91CC\u85CF\u8D77\u6765\u7684\u539F\u751F select \u662F\u7EDD\u5BF9\u5B9A\u4F4D\uFF1A\u4EE5\u6EDA\u52A8\u533A\u4E3A\u5B9A\u4F4D\u6846\uFF0C\u4E0D\u518D\u628A\u6574\u9875\u6491\u51FA\u4E00\u622A\u7A7A\u767D\u6EDA\u52A8 */
.th-page .th-top{position:static;box-shadow:none;flex:none}
.th-page .th-list{min-height:0}.th-lhead .th-search{min-width:0;flex:none}.th-lhead .th-search input{padding-left:32px;height:32px}.th-ldef{flex:none;height:18px;padding:0 6px;border-radius:999px;background:var(--blue-w);color:var(--blue-a);font-size:var(--fs-12);font-weight:500;line-height:18px}.th-li{min-height:44px}
.th-page .th-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain}
.th-page .th-foot{flex:none}
.th-page .th-prev{position:static;max-height:none;min-height:0}
}
.lib-vchip.lib-vchip-h{width:auto;max-width:none;height:28px;padding:0 8px;gap:6px;border-radius:var(--rc);font-size:var(--fs-13);color:var(--t2);margin-left:4px}.lib-vchip-h span{font-variant-numeric:tabular-nums}.lib-vchip-h .i{width:14px;height:14px;color:var(--t3)}.lib-vchip-h.ro{cursor:default;border-color:var(--line)}.lib-vchip-h.ro:hover{border-color:var(--line);color:var(--t2)}
.lib-unsaved{display:inline-flex;align-items:center;gap:6px;font-size:var(--fs-12);color:var(--amber)}.lib-unsaved::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--amber-s)}
/* VA-17 / 18 / 19 / 37\uFF08\u89C6\u89C9\u7A3F m05\uFF09\uFF1A\u5DE6\u680F 400 \u56FA\u5B9A\u5BBD\uFF1B\u4E3B\u9898\u680F = \u4E0B\u62C9 + \u66F4\u591A\uFF1B\u72B6\u6001\u4E00\u884C\uFF1B\u4FDD\u5B58\u680F\u6709\u4FEE\u6539\u624D\u51FA\u73B0\uFF1B\u989C\u8272\u884C\u5E26\u5BF9\u6BD4\u5EA6 */
@media (min-width:901px){.th-split{grid-template-columns:400px minmax(0,1fr)}}
.th-top{padding:var(--s4) var(--s4) 0;border-bottom:0;background:var(--panel)}.th-edit.is-edit .th-top{background:var(--panel)}
.th-top .th-trow{flex-wrap:nowrap;gap:8px}.th-top .th-switch{flex:1 1 auto;height:40px;border-radius:var(--rc)}.th-switch .sp{flex:1}.th-tmore{flex:none;width:40px;height:40px;border:1px solid var(--line2);border-radius:var(--rc)}
.th-state{display:flex;align-items:center;flex-wrap:wrap;gap:6px 10px;padding:12px 0;border-bottom:1px solid var(--line);font-size:var(--fs-12);color:var(--t3)}
.th-on,.th-off{display:inline-flex;align-items:center;gap:6px;color:var(--green);font-weight:500}.th-on::before,.th-off::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--green-s)}
.th-off{color:var(--t2)}.th-off::before{background:var(--t4)}
.th-also{position:relative;padding-left:11px}.th-also::before{content:"";position:absolute;left:0;top:2px;bottom:2px;width:1px;background:var(--line2)}
.th-uselink{border:0;background:none;padding:0;font:inherit;font-size:var(--fs-12);color:var(--blue-a);cursor:pointer}.th-uselink:hover{text-decoration:underline}
.th-nrow{display:flex;align-items:center;gap:8px;margin-top:8px}.th-nrow>label{flex:none;width:28px;font-size:var(--fs-12);color:var(--t3)}.th-nrow .th-nwrap{flex:1;min-width:0;display:flex}.th-nrow .th-nin{flex:1;min-width:0;height:32px}.th-nrow .th-nin:disabled{color:var(--t2);background:var(--soft);cursor:not-allowed}.th-nrow+.lib-ferr:empty{display:none}
.th-fwarn{display:inline-flex;align-items:center;gap:4px;color:var(--amber);font-weight:500}
.th-body{padding:0 var(--s4)}.th-sec{padding:var(--s4) 0}.th-sh{align-items:center}.th-sh .sp{flex:1}.th-sh h3{font-size:var(--fs-14)}.th-sh span:not(.sp){font-size:var(--fs-12)}
.th-advh{display:flex;align-items:baseline;gap:8px}.th-advh span{font-size:var(--fs-12);color:var(--t3);font-weight:400}
.th-row{padding:8px 12px}.th-rd{flex-wrap:wrap;row-gap:4px}.th-ct{margin-left:auto;display:inline-flex;align-items:center;gap:6px}.th-ct:empty{display:none}
.th-ctb{display:inline-flex;align-items:center;height:20px;padding:0 6px;border-radius:var(--r-xs);font:500 12px/1 var(--mono);white-space:nowrap}.th-ctb.ok{background:var(--green-w);color:var(--green)}.th-ctb.bad{background:var(--red-w);color:var(--red)}
.th-ctfix{border:0;background:none;padding:0;font:500 12px/1 var(--mono);color:var(--blue-a);cursor:pointer;white-space:nowrap}.th-ctfix:hover{text-decoration:underline}
.th-grbad{font-size:var(--fs-12);font-weight:500;color:var(--red)}.th-grbad:empty{display:none}
.th-foot{padding:12px var(--s4);gap:8px}.th-foot .sp{flex:1}.th-foot[hidden]{display:none}
.th-fmsg{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px;font-size:var(--fs-12);color:var(--amber);min-width:0}.th-fmsg .dot{width:6px;height:6px;border-radius:50%;background:var(--amber-s);flex:none}.th-fmsg .dot.err{background:var(--red-s)}
.th-fsub{color:var(--t3)}.th-fbad{color:var(--red)}
.th-pt1{align-items:center}.th-pt1 .sp{flex:1}.th-pt1 h3{font-size:var(--fs-14)}
.th-stage{grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}
.th-shc>summary{list-style:none;display:inline-flex;align-items:center;gap:8px}.th-shc>summary::-webkit-details-marker{display:none}.th-shc>summary::before{content:'';width:6px;height:6px;border-right:1.5px solid var(--t3);border-bottom:1.5px solid var(--t3);transform:rotate(-45deg);transition:transform var(--d2)}.th-shc[open]>summary::before{transform:rotate(45deg)} /* R-9\uFF1A\u6298\u53E0\u7EDF\u4E00\u7528 chevron */
.th-edit .th-quick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.th-edit .th-q{min-width:0}
.lib-list.tw{overflow-x:auto;container-type:inline-size}
.lib-list .lib-idc{align-self:flex-start;max-width:100%;text-align:left;padding:0!important}
.lib-list .lib-summary{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;line-height:1.5;color:var(--t2);font-size:12px;overflow-wrap:anywhere}
.lib-list .lib-echo{display:inline-flex;align-items:center;gap:5px;color:var(--t3)}
.lib-list .lib-echo::before{content:"";width:6px;height:6px;border-radius:50%;background:#b8bfcc}
.lib-list .lib-echo.enabled{color:var(--t1)}
.lib-list .lib-echo.enabled::before{background:#17a673}
.lib-list .lib-gt>*{max-width:100%}
.lib-list .row-acts{display:flex;justify-content:flex-end;gap:16px}
.lib-list .lib-action{display:inline-flex;align-items:center;gap:3px;border:0;background:none;padding:4px 0;color:var(--blue);font:inherit;white-space:nowrap;cursor:pointer}
.lib-list .lib-action:hover:not(:disabled){color:var(--blue-a);text-decoration:underline;text-underline-offset:3px}
.lib-list .lib-action:disabled{color:var(--t4,#a1a9b8);cursor:not-allowed}
.lib-list .tfoot{flex-wrap:wrap;gap:8px}
.lib-list .lib-action .i{width:12px;height:12px}
.lib-list .lib-source{color:var(--t2);white-space:nowrap}
.lib-list .lib-time{word-break:keep-all}
.lib-list .lib-gt{flex-wrap:nowrap}
.lib-list .lib-gt b{min-width:0;max-width:100%}
.lib-list .lib-gt .lib-idc{min-width:0;max-width:48%;align-self:center;text-overflow:ellipsis}
.lib-list .lib-gt .tag{flex:none}
/* Tricky R1：整表最小宽 1212px，原来 1140 才切紧凑，1141–1211 之间会横向滚动、「更多」被裁 */
@container (max-width: 1220px){
  .lib-list table.t{min-width:var(--list-min)!important}
  .lib-list table.t :is(th,td){padding-inline:5px}
  .lib-list table.t :is(th,td):first-child{padding-left:10px}
  .lib-list table.t :is(th,td):last-child{padding-right:10px}
  .lib-list .t th{width:var(--compact-width)!important}
  .lib-list .lib-thwrap{zoom:.72}
  .lib-list .lib-time{font-size:12px}
  .lib-list .row-acts{gap:10px}
  .lib-list .lib-idc{font-size:11px}
}
.lib-tbl table.t{table-layout:fixed;width:100%}
.lib-tbl .t td{height:64px;padding-top:8px;padding-bottom:8px;vertical-align:middle}
.lib-tbl .t th:has(.lib-thck),.lib-tbl .t td.lib-ckcol{width:44px;padding-right:0}
.lib-tbl .t th:has(.lib-thck)+th,.lib-tbl .t td.lib-ckcol+td{padding-left:8px}
.lib-thck,.lib-tdck{display:inline-grid;place-items:center;width:24px;height:24px;margin:0 -4px;cursor:pointer}
.lib-thck input,.lib-tdck input{width:16px;height:16px;margin:0;accent-color:var(--blue);cursor:pointer}
.lib-filters .lib-flabel,.lib-filters .lib-fsp{display:none}
.lib-filters{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.lib-filters .lib-fchips{order:3;margin-left:8px}
.lib-filters .lib-fchip{height:32px;display:inline-flex;align-items:center}
/* 2026-12-11 Tricky：下拉框里的数字随筛选变化，定宽，旁边的类型标签不再跟着移动 */
.lib-filters .sel-trig.lib-fsel{width:136px;flex:none;justify-content:space-between}
.lib-filters .sel-trig.lib-fsel>span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lib-groups{display:flex;flex-direction:column;gap:12px}
.lib-grp{overflow:hidden}
.lib-groups>.lib-grp{margin:0!important}
.lib-sec:has(>.lib-groups){padding:0!important;margin:0!important}
.lib-boxbar:empty{display:none!important}
.lib-groups{margin-top:16px}
.lib-ftool .lib-tabacts{margin-left:auto;padding:0}
.lib-bbar:empty{display:none}
.lib-bbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:10px 14px;margin:0 0 12px;background:var(--blue-w);border:1px solid var(--blue-b);border-radius:10px;font-size:var(--fs-13)}
.lib-bbar .lib-pickin{padding:0!important;white-space:nowrap}
.lib-bbar .lib-selected{color:var(--blue);font-weight:600;white-space:nowrap;font-variant-numeric:tabular-nums}
.lib-bbar-sep{width:1px;height:16px;background:var(--blue-b);margin:0 4px}
.lib-bbar .lib-bbar-del:not(:disabled){color:var(--red,#c43b36)}
.lib-bbar .lib-batchbtn{margin-left:auto}
.lib-bbar .btn:disabled{opacity:.5}
@media(max-width:760px){.lib-tabrow{flex-wrap:wrap}.lib-tabrow .tabs{flex-basis:100%}.lib-tabq{flex:1}.lib-tabq .lib-q{width:100%}.lib-bbar{gap:6px;padding:8px}.lib-bbar-sep{display:none}}
.lib-pv>.lib-pvh{padding:14px 20px 12px!important}
.lib-2col>.col{gap:16px!important}
.lib-sec>.lib-groups{margin-top:3px}
.lib-gh{display:flex;align-items:center;gap:10px;padding:12px 20px 12px 14px;cursor:pointer;user-select:none;border-bottom:1px solid var(--line)}
.lib-gh.closed{border-bottom:0}
.lib-gh:hover{background:var(--soft)}
.lib-gh .grow{display:flex;flex-direction:column;min-width:0}
.lib-gh b{font-size:var(--fs-15);font-weight:600}
.lib-gh .n{font-size:var(--fs-12);color:var(--t3)}
.lib-gchev .i{transition:transform var(--d1)}
.lib-gh.closed .lib-gchev .i{transform:rotate(-90deg)}
.lib-grows{background:var(--soft);padding:4px 0}
.lib-grow{display:flex;align-items:center;gap:14px;padding:12px 20px 12px 56px;border-top:1px solid #EFF1F5;cursor:pointer;transition:background var(--d1)}
.lib-grow:first-child{border-top:0}
.lib-grow:hover{background:#F3F5F9}
.lib-grow.on{background:var(--blue-w)}
.lib-grow:focus-visible{outline:2px solid var(--blue);outline-offset:-2px}
.lib-grow .lib-dc-th{width:64px;height:42px}
.lib-gpick{display:inline-flex;flex:none;width:24px;margin-left:-38px}
.lib-gmain{flex:1;min-width:0}
.lib-gt{display:flex;align-items:center;gap:8px;min-width:0;flex-wrap:wrap}
.lib-gt b{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:260px}
.lib-idc{height:20px;padding:0 7px;border:0;border-radius:6px;background:#F1F3F7;color:#4A5568;font-size:var(--fs-12);cursor:pointer;max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lib-idc:hover{background:#E6EAF1}
.lib-gs{font-size:var(--fs-12);color:var(--t3);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lib-gst{flex:none;min-width:64px;display:flex;justify-content:flex-end}
.lib-grow .row-acts{display:flex;align-items:center;gap:8px;flex:none}
.lib-gall{display:flex;align-items:center;gap:8px;color:var(--t3);font-size:var(--fs-12);padding:0 4px}
.lib-gfoot{color:var(--t3);font-size:var(--fs-12);text-align:center;padding:4px 0}
.lib-thwrap{display:inline-flex;vertical-align:middle;border-radius:6px;cursor:zoom-in}
.lib-thwrap:hover .lib-dc-th{border-color:var(--blue-b);box-shadow:0 2px 6px rgba(62,99,221,.14)}
.page .lib-dc-th,.lib-dc-th{width:76px;height:48px;flex:none;margin:0;padding:3px 4px;border-radius:6px;border:1px solid var(--line);background:#F5F7FA;overflow:hidden;position:relative;pointer-events:none;display:flex;align-items:center;justify-content:center;transition:border-color var(--d1),box-shadow var(--d1)}
.lib-dc-th.is-tall{align-items:flex-start}
.lib-dc-th::after{display:none}
.lib-dc-th.is-tall::after{content:"";display:block;position:absolute;left:0;right:0;bottom:0;height:10px;background:linear-gradient(rgba(245,247,250,0),#F5F7FA)}
.page .lib-dc-th>.inner,.lib-dc-th>.inner{width:320px;flex:none;max-height:none;zoom:.2}
.lib-dc-th>.inner .cmp{box-shadow:0 1px 2px rgba(16,24,40,.06)}
.lib-dc-ph{width:100%;height:100%;display:flex;align-items:center;justify-content:center;color:var(--t4);font-size:11px}
.lib-dc-ph .i{width:15px;height:15px}
.lib-dc-ph span{display:none}
.lib-tcell{display:flex;flex-direction:column;gap:2px;min-width:0}
.lib-tname{display:flex;align-items:center;gap:6px;min-width:0;flex-wrap:wrap}
.lib-tname>b{font-size:var(--fs-14);font-weight:600;color:var(--t1);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%}
.lib-tbl tr.click:hover .lib-tname>b{color:var(--blue-a)}
.lib-tsub{display:flex;align-items:center;min-width:0;font-size:var(--fs-12);color:var(--t3);line-height:1.45}
.lib-tsub .mono{flex:none;font-size:var(--fs-12);color:var(--t3)}
.lib-tsub .sep{flex:none;margin:0 6px;color:var(--t4)}
.lib-tsub .desc{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--t3)}
.lib-tcell .lib-note.err{margin-top:2px}
.lib-thpop{position:fixed;z-index:75;width:360px;max-width:calc(100vw - 24px);background:var(--panel);border:1px solid var(--line);border-radius:12px;box-shadow:var(--sh2);overflow:hidden;pointer-events:none;animation:selIn .12s ease-out}
.lib-thpop-h{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-bottom:1px solid var(--line);font-size:var(--fs-13)}
.lib-thpop-h b{font-weight:600;color:var(--t1);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lib-thpop-h .mono{color:var(--t3);font-size:var(--fs-12)}
.lib-thpop-b{padding:12px;background:#F5F7FA;max-height:340px;overflow:hidden}
.lib-thpop-b>*{pointer-events:none}
.lib-tabrow{display:flex;align-items:flex-end;gap:12px;border-bottom:1px solid var(--line);margin-bottom:var(--s4)}.lib-tabrow .tabs{flex:1;margin:0;border-bottom:0}.lib-tabacts{display:flex;gap:8px;padding-bottom:6px}.lib-tabacts:empty{display:none}
.lib-span{grid-column:1/-1}
.lib-chip{display:inline-flex;align-items:center;height:20px;padding:0 6px;border-radius:6px;background:#F1F3F7;color:#3B4456;font-size:var(--fs-12);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lib-chip.t{background:var(--blue-w);color:var(--blue-a)}
.lib-chip .ell{--ell-w:140px}
.lib-foot{margin-top:var(--s3);font-size:var(--fs-13);color:var(--t3)}
.lib-part>textarea.in,.lib-det>textarea.in{display:block;width:100%}
.lib-g2{gap:2px}.lib-g8{gap:var(--s2)}
.lib-p{margin:0 0 10px}
.lib-scroll{max-height:240px;overflow:auto}
.lib-dc-sw{display:inline-flex;align-items:center;gap:8px;margin-right:auto;height:32px;font-size:var(--fs-13);color:var(--t2);cursor:pointer}
.cp-stale{display:flex;align-items:center;gap:8px;margin:-4px 0 12px;padding:8px 10px;border-radius:8px;background:var(--amber-w);color:var(--amber);font-size:var(--fs-13)}.cp-stale .btn{margin-left:auto}.cp-right.is-stale .cp-stage{opacity:.55}
.field.lib-f0{margin:0}.field.lib-fend{margin:var(--s4) 0 0}
.lib-pre{white-space:pre-wrap}
.cfoot.lib-cfcol{flex-direction:column;align-items:flex-start;gap:4px}
.lib-note{font-size:var(--fs-12);color:var(--t3);margin-top:var(--s2);line-height:1.55}
.lib-note.err{color:var(--red)}
.lib-h5{display:flex;align-items:baseline;gap:6px;margin:0 0 var(--s2);font-size:var(--fs-13);font-weight:500;color:var(--t1)}
.lib-h5 span{font-weight:400;color:var(--t3);font-size:var(--fs-12)}
.lib-n{margin-left:4px;font-size:var(--fs-12);color:var(--t3);font-weight:400;font-variant-numeric:tabular-nums}

/* \u76EE\u5F55\u8868 */
.lib-name{display:block;width:308px;max-width:100%}
.lib-name b{display:block;font-weight:500;color:var(--t1)}
.lib-name .sub{display:block;font-size:var(--fs-12);color:var(--t3);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lib-st{display:flex;gap:6px;flex-wrap:nowrap}
.lib-eff{display:inline-flex;align-items:baseline;justify-content:flex-end;gap:6px;white-space:nowrap}
.lib-eff .few{font-size:var(--fs-12);color:var(--t3)}
.lib-sel{width:128px}
.toolbar.lib-ftool{container-type:inline-size;align-items:flex-start;flex-wrap:nowrap}
.lib-ftool .lib-filters{flex:1;min-width:0}
.lib-ftool .lib-tabacts{min-width:78px;display:flex;align-items:center;height:32px}
.lib-ftool .lib-tabq{width:220px;max-width:100%;min-width:0}
.lib-tabq .search,.lib-tabq .lib-q{width:100%;height:32px}
@container (max-width:1080px){
  .lib-ftool .lib-tabq{width:198px}
  .lib-ftool .lib-filters .lib-fsel{width:120px;min-width:120px}
}
@container (max-width:550px){
  .lib-ftool .lib-tabq{flex-basis:100%}
  .lib-ftool .lib-tabacts:empty{display:none}
}

/* \u9884\u89C8\u533A\uFF1A\u5355\u5C42\u6D45\u5E95\uFF0C\u5361\u7247\u4FDD\u6301\u539F\u6837\uFF08\u4E0D\u964D\u900F\u660E\u5EA6\uFF09 */
.lib-stage{background:var(--soft);border:1px solid var(--line);border-radius:var(--r-md);padding:var(--s6);display:flex;flex-direction:column;align-items:center;gap:var(--s3)}
.lib-stage>*{width:100%;max-width:620px}
.lib-stage.s{padding:var(--s4)}
.lib-stage .cmp.ro{opacity:1}
.lib-stage.scroll{max-height:280px;overflow:auto}

/* \u7EC4\u4EF6\u8BE6\u60C5 */
.lib-2col{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:var(--s4);align-items:start}
.lib-side{display:flex;flex-direction:column;gap:var(--s4);position:sticky;top:var(--s6)}
/* \u7EC4\u4EF6\u7F16\u8F91 \u203A \u89C6\u89C9\u6837\u5F0F */
.lib-stgrid{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:var(--s5);align-items:start;margin-top:var(--s3)}
.lib-stsec{font-size:var(--fs-12);font-weight:600;color:var(--t3);margin:var(--s4) 0 var(--s2)}.lib-stsec:first-child{margin-top:0}
.lib-stgrp{border:1px solid var(--line);border-radius:10px;margin-bottom:8px;background:var(--panel)}
.lib-stgrp>summary{display:flex;align-items:center;gap:8px;padding:9px 12px;font-size:var(--fs-13);font-weight:500;cursor:pointer}
.lib-stgrp[open]>summary{border-bottom:1px solid var(--line)}.lib-stgrp .sp{flex:1}
.lib-stsw{display:inline-flex;height:14px;border-radius:4px;overflow:hidden;box-shadow:inset 0 0 0 1px rgba(16,24,40,.12)}.lib-stsw i{width:10px;height:100%}
.lib-stbody{padding:4px 12px 8px}
.lib-strow{display:grid;grid-template-columns:28px minmax(0,1fr) 78px 74px;gap:8px;align-items:center;padding:5px 0}
.lib-strow input[type=color]{width:26px;height:26px;padding:0;border:1px solid var(--line2);border-radius:6px;background:none;cursor:pointer}
.lib-strow .nm{font-size:var(--fs-13)}.lib-strow>.tag,.lib-strow>.ib{justify-self:end}
.lib-stfield{padding:8px 0;border-top:1px solid var(--line)}.lib-stfield:first-of-type{border-top:0}
.lib-stlh{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;font-size:var(--fs-13)}
.lib-stslide{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.lib-strange{flex:1;min-width:160px;accent-color:var(--blue)}
.lib-ststops{display:flex;gap:4px;width:100%}.lib-ststops button{flex:1;height:26px;border:1px solid var(--line);border-radius:6px;background:var(--panel);font:inherit;font-size:var(--fs-12);color:var(--t2);cursor:pointer}.lib-ststops button.on{border-color:var(--blue);background:var(--blue-w);color:var(--blue-a)}
.lib-stpbox{position:sticky;top:0;border:1px solid var(--line);border-radius:12px;background:var(--sunken);padding:12px}
.lib-stph{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:10px;font-size:var(--fs-13)}
.lib-stprev{max-height:56vh;overflow:auto}
.lib-cpage>.lib-dbody{flex:1 1 0;min-height:0;display:flex;flex-direction:column}.lib-dbody>.lib-2col{flex:1 1 0;min-height:0;grid-template-rows:minmax(0,1fr);align-items:stretch}.lib-dbody>.lib-2col>*{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding-bottom:var(--s6)}.lib-dbody>.card{overflow-y:auto}
.lib-dbody .lib-2col{grid-template-columns:minmax(0,1fr) minmax(0,1.15fr)}
.lib-tsec{padding:12px 0;border-top:1px solid var(--line)}.lib-tsec:first-of-type{border-top:0}.lib-tsec h4{display:flex;align-items:baseline;gap:8px;margin:0 0 8px;font-size:var(--fs-14)}.lib-tsec h4 .d{font-size:var(--fs-12);color:var(--t3);font-weight:400}
.lib-grey{padding:12px;border:1px dashed var(--line2);border-radius:8px;background:var(--soft);color:var(--t4);font-size:var(--fs-13);text-align:center}
.lib-ro{margin-bottom:8px}.lib-ro input:disabled{background:var(--soft);color:var(--t2)}.lib-ro input:disabled:placeholder-shown{color:var(--t4);border-style:dashed}
.lib-stmode{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}.lib-stopt{display:flex;gap:10px;align-items:flex-start;padding:12px;border:1px solid var(--line);border-radius:10px;background:var(--panel);font:inherit;text-align:left;cursor:pointer;color:var(--t1)}.lib-stopt b{display:block;margin-bottom:2px}.lib-stopt .r{width:16px;height:16px;border-radius:50%;border:1.5px solid var(--line3);flex:none;margin-top:2px}.lib-stopt.on{border-color:var(--blue);background:var(--blue-w)}.lib-stopt.on .r{border:5px solid var(--blue)}
.lib-stthemeprev{border:1px solid var(--line);border-radius:12px;background:var(--sunken);padding:12px;max-width:520px}
.lib-pmeta{display:flex;align-items:center;gap:8px}.lib-pid{display:inline-flex;align-items:center;gap:4px;border:0;cursor:pointer;font:inherit;font-size:var(--fs-12)}.lib-pid .i{width:12px;height:12px;opacity:.6}.lib-pid:hover{background:#E9ECF2}
.lib-ptheme{display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 8px;border-radius:6px;background:#F1F3F7;color:#5A6474;font-size:var(--fs-12);text-decoration:none}
.lib-pcard .pp-logo{flex:none;border-radius:9px;object-fit:cover;box-shadow:0 0 0 1px var(--line)}.lib-pcard .pp-logo.ph{display:inline-grid;place-items:center;background:var(--blue-w);color:var(--blue-a);font-weight:600;box-shadow:none}
.cp-nomodel{display:flex;gap:8px;align-items:flex-start;padding:10px 12px;margin-top:6px;border-radius:8px;background:var(--amber-w);color:var(--amber);font-size:var(--fs-13)}.cp-nomodel .i{width:16px;height:16px;flex:none;margin-top:2px}
.cp-desc{margin:8px 0;font-size:var(--fs-14);line-height:1.7}.cp-tabbody{margin:8px 0 12px}.cp-tabbody>.card{box-shadow:none;border:1px solid var(--line)}.cp-code{max-height:320px;overflow:auto;white-space:pre-wrap}
.lib-src2{display:grid!important;grid-template-columns:minmax(0,1fr) auto;row-gap:4px;align-items:center}.lib-src2 .lr{display:flex;gap:8px;min-width:0;grid-column:1}.lib-src2 .lr .q{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lib-src2>.i{grid-column:2;grid-row:1/3}
.lib-gproc{display:flex;flex-direction:column;gap:14px}.lib-gstep{display:grid;grid-template-columns:26px minmax(0,1fr);gap:10px}.lib-gstep b.lib-gt{display:block;font-size:var(--fs-14);margin-bottom:4px}
.lib-gn{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--violet-w);color:var(--violet-t);font-size:var(--fs-12);font-weight:600}
.lib-gkv{grid-template-columns:84px minmax(0,1fr)}.lib-gcard{margin-bottom:var(--s4)}
.lib-genbar{display:flex;align-items:center;gap:10px;margin-bottom:var(--s3);padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--panel)}.lib-genbar .sp{flex:1}
.lib-genm{display:inline-flex;align-items:center;gap:6px;white-space:nowrap;font-size:var(--fs-13);color:var(--t2)}.lib-genm .i{width:14px;height:14px;color:var(--violet)}.lib-genm :is(select,.sel-trig){min-width:150px}
.lib-stgrid.ro .lib-stctl{pointer-events:none;opacity:.6}
/* \u5355\u4E2A\u7EC4\u4EF6\u9875\uFF1A\u6807\u9898\u548C\u6309\u94AE\u56FA\u5B9A\u5728\u9876\u90E8\uFF0C\u5DE6\u53F3\u4E24\u680F\u5404\u81EA\u6EDA\u52A8\uFF08v2.8 \u7528\u6237\u8981\u6C42\u9876\u90E8\u6309\u94AE\u4E0D\u968F\u6EDA\u52A8\u53D8\u5316\uFF09 */
.lib-cpage .lib-component-view{border:0;width:calc(100% + 10px);margin:-5px;flex:1;min-height:0}
.lib-cpage>.lib-dbody:has(.lib-component-view){padding-bottom:24px;overflow:visible}
.page.lib-cpage{display:flex;flex-direction:column;overflow:hidden;padding-bottom:0}
.lib-cpage>*{width:100%;flex:none}
.lib-cpage>.lib-2col{flex:1 1 0;min-height:0;grid-template-rows:minmax(0,1fr);align-items:stretch}
.lib-cpage>.lib-2col>*{min-height:0;overflow-y:auto;overscroll-behavior:contain;padding-bottom:var(--s6);scrollbar-gutter:stable}
.lib-cpage .lib-side{position:static}
.lib-sec{padding:var(--s5) 0;border-top:1px solid var(--line)}
.ch+.lib-sec{border-top:0;padding-top:0}
.lib-sec:last-child{padding-bottom:0}
.lib-sec>h4{display:flex;align-items:center;gap:var(--s2);margin:0 0 var(--s3);font-size:var(--fs-14);font-weight:600}
.lib-sec>h4 .d{font-weight:400;color:var(--t3);font-size:var(--fs-13)}
.lib-no{width:20px;height:20px;border-radius:var(--r-xs);background:var(--sunken);color:var(--t2);display:inline-grid;place-items:center;font-size:var(--fs-12);font-weight:600;flex:none}
.kv.lib-kvw{grid-template-columns:88px minmax(0,1fr)}
.lib-kw{display:flex;flex-wrap:wrap;gap:6px}
.lib-ex{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:2px}
.lib-mt{border:1px solid var(--line);border-radius:var(--r-md);overflow:hidden}
.lib-det>summary{cursor:pointer;font-size:var(--fs-13);color:var(--t2);width:max-content}
.lib-det>summary:hover{color:var(--t1)}
.lib-det[open]>summary{margin-bottom:var(--s2)}
.lib-det.b>summary{font-size:var(--fs-14);font-weight:500;color:var(--t1);margin:4px 0 10px}
.lib-big{display:flex;align-items:baseline;gap:var(--s2);margin-bottom:var(--s4)}
.lib-big .v{font-size:var(--fs-24);font-weight:600;line-height:1.25;font-variant-numeric:tabular-nums}
.lib-big .k{font-size:var(--fs-13);color:var(--t3)}
.lib-meters .meter.skip .bar i{background:var(--t4)}
.lib-grp+.lib-grp{margin-top:var(--s5)}
.grid2>.lib-grp+.lib-grp{margin-top:0}
.lib-subh{display:flex;align-items:baseline;gap:var(--s2);margin-bottom:var(--s3);font-size:var(--fs-14);font-weight:500}
.lib-subh span{font-weight:400;color:var(--t3);font-size:var(--fs-12)}
.lib-dist{display:flex;flex-direction:column;gap:var(--s4)}
.lib-dist .gh{font-size:var(--fs-13);font-weight:500;margin-bottom:var(--s2)}
.lib-dist .gh span{font-weight:400;color:var(--t3);margin-left:6px}
.lib-vt{list-style:none;margin:0;padding:0}
.lib-vt li{position:relative;padding:0 0 var(--s4) 24px}
.lib-vt li:last-child{padding-bottom:0}
.lib-vt li:not(:last-child)::before{content:"";position:absolute;left:5px;top:18px;bottom:2px;width:1px;background:var(--line2)}
.lib-vt .d{position:absolute;left:0;top:6px;width:11px;height:11px;border-radius:50%;border:2px solid var(--line3);background:var(--panel)}
.lib-vt li.cur .d{border-color:var(--blue);background:var(--blue)}
.lib-vt li.exp .d{border-color:var(--violet);background:var(--violet)}
.lib-vt .h{display:flex;align-items:center;gap:var(--s2)}
.lib-vt .h b{font-weight:600}
.lib-vt .c{font-size:var(--fs-13);color:var(--t2);margin-top:2px}
.lib-vt .m{font-size:var(--fs-12);color:var(--t3);margin-top:2px}
.lib-xr{display:flex;align-items:center;justify-content:space-between;gap:var(--s3);padding:var(--s2) 0}
.ch+.lib-xr{padding-top:0}
.lib-xr+.lib-xr{border-top:1px solid var(--line)}
.lib-xr .xs{margin-top:2px}

/* \u5217\u8868 + \u8BE6\u60C5\uFF08\u9700\u6C42\u6C60\u3001\u5F85\u5BA1\u6838\uFF09 */
.lib-split{display:grid;grid-template-columns:400px minmax(0,1fr);gap:var(--s4);align-items:start}
.lib-sticky-head{position:sticky;top:calc(var(--s6) * -1);z-index:6;background:var(--bg);margin:calc(var(--s6) * -1) calc(var(--page-px) * -1) 0;padding:var(--s6) var(--page-px) var(--s3);box-shadow:0 1px 0 var(--line)} /* v2.5 U-D506\uFF1A\u8349\u7A3F\u7F16\u8F91\u5668\u7684\u9875\u5934\uFF08\u4FDD\u5B58\u3001\u63D0\u4EA4\u5BA1\u6838\uFF09\u5438\u9876 */
.lib-split>div:last-child .card>.ch{position:sticky;top:0;z-index:2;background:var(--panel)} /* \u5BA1\u6838\u8BE6\u60C5\u7684\u300C\u9A73\u56DE / \u901A\u8FC7\u300D\u8DDF\u7740\u7559\u5728\u89C6\u53E3\u91CC */
.lib-split>div:last-child{position:sticky;top:0;max-height:calc(100vh - 32px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin} /* v2.5 U-D502\uFF1A\u957F\u5217\u8868\u70B9\u4E0B\u9762\u4E00\u9879\uFF0C\u8BE6\u60C5\u8DDF\u7740\u5728\u89C6\u53E3\u91CC */
.lib-lcard{overflow:hidden}
.lib-lhd{padding:var(--s3) var(--s4);border-bottom:1px solid var(--line)}
.lib-pad{padding:var(--s4)}
.lib-list{display:flex;flex-direction:column}
.lib-li{display:flex;flex-direction:column;align-items:stretch;gap:4px;width:100%;padding:var(--s3) var(--s4);border:0;border-bottom:1px solid var(--line);background:none;text-align:left;font:inherit;color:inherit;cursor:pointer;transition:background var(--d1)}
.lib-li:last-child{border-bottom:0}
.lib-li:hover{background:var(--soft)}
.lib-li.on{background:var(--sel);box-shadow:inset 2px 0 0 var(--blue)}
.lib-li .top{display:flex;align-items:center;justify-content:space-between;gap:var(--s2)}
.lib-li .top b{font-weight:500;min-width:0}
.lib-li .sub{font-size:var(--fs-13);color:var(--t3);line-height:1.55}
.lib-li>.st{align-self:flex-start}
.lib-kp{box-shadow:none;margin-bottom:var(--s4)}
.lib-diff{font-family:var(--mono);font-size:var(--fs-12);line-height:1.6;background:#F6F8FA;color:#1F2937;border:1px solid #E3E7ED;border-radius:var(--r-md);padding:12px 14px;margin:0;overflow:auto;max-height:420px;white-space:pre}
.lib-diff .add{background:#DDF4E7;color:#0B6B4F;display:block}.lib-diff .del{background:#FCE4E4;color:#B42318;display:block}
.lib-diffs{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}
.lib-diffs .xs{margin-bottom:4px}
.lib-samples{margin:0;padding-left:18px;font-size:var(--fs-13);color:var(--t2)}
.lib-samples li{margin:2px 0}

/* \u5B9E\u9A8C */
.lib-chg{font-size:var(--fs-13);color:var(--t2);margin:calc(var(--s2) * -1) 0 var(--s3)}
.lib-good{margin-left:6px;font-size:var(--fs-12);color:var(--t3)}
.lib-delta{font-weight:500}

/* \u8349\u7A3F\u7F16\u8F91\u5668 */
.lib-edit{display:grid;grid-template-columns:minmax(0,1fr) minmax(360px,440px);gap:var(--s4);align-items:start}
.lib-edit>.col:last-child{position:sticky;top:var(--s6);max-height:calc(100vh - 48px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin} /* v2.5 U-D515\uFF1A\u53F3\u680F\u6BD4\u89C6\u53E3\u9AD8\u65F6\u81EA\u5DF1\u6EDA\u52A8 */
.lib-notes{display:flex;flex-direction:column;gap:var(--s2);margin-bottom:var(--s4)}
.lib-part .field:last-child{margin-bottom:0}
.lib-pbar{display:flex;align-items:center;justify-content:space-between;gap:var(--s2);margin-bottom:var(--s3)}
.lib-code{font-family:var(--mono);font-size:var(--fs-13);line-height:1.55;white-space:pre;tab-size:2}
textarea.in.lib-code{min-height:320px;font-family:var(--mono);font-size:var(--fs-13);line-height:1.55;white-space:pre;overflow-wrap:normal;overflow-x:auto}
textarea.in.lib-json{font-family:var(--mono);font-size:var(--fs-13);line-height:1.55;min-height:140px}
.lib-ferr{color:var(--red);font-size:var(--fs-12);margin-top:4px}
.lib-ferr:empty{display:none}
.lib-codeview{font-family:var(--mono);font-size:var(--fs-12);line-height:1.55;background:var(--sunken);border-radius:var(--r-md);padding:10px 12px;margin:0;overflow:auto;max-height:320px;white-space:pre;color:var(--t2)}
.lib-checks{display:flex;flex-direction:column;gap:6px;font-size:var(--fs-13)}
.lib-checks .it{display:flex;gap:8px;align-items:flex-start}
.lib-checks .it .i{margin-top:2px}
.lib-checks .it.bad{color:var(--red)}.lib-checks .it.warn{color:var(--amber)}.lib-checks .it.good{color:var(--green)}
.lib-log{display:flex;flex-direction:column;gap:6px;max-height:220px;overflow:auto}
.lib-log .it{border:1px solid var(--line);border-radius:var(--rc);padding:6px 10px;font-size:var(--fs-13)}
.lib-log .it .top{display:flex;align-items:center;justify-content:space-between;gap:var(--s2)}
.lib-log .it pre{margin:4px 0 0;font:var(--fs-12)/1.5 var(--mono);white-space:pre-wrap;word-break:break-all;color:var(--t2)}
.lib-acts{display:flex;flex-wrap:wrap;gap:6px}

/* \u98CE\u683C\u4E3B\u9898 */
.lib-allow{display:flex;flex-direction:column;gap:8px}.lib-chk{display:flex;align-items:center;gap:8px;font-size:var(--fs-14);cursor:pointer}.lib-chk code{font-family:var(--mono)}
.lib-themes{display:grid;grid-template-columns:260px 340px minmax(0,1fr);gap:var(--s4);align-items:start}
.lib-themes>:not(:first-child){position:sticky;top:0;max-height:calc(100vh - 32px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin} /* v2.5 U-D502\uFF1A\u4E3B\u9898\u5217\u8868\u5F88\u957F\u65F6\uFF0C\u7F16\u8F91\u548C\u9884\u89C8\u8DDF\u7740\u5728\u89C6\u53E3\u91CC */
.lib-tlist{display:flex;flex-direction:column;gap:var(--s3)}
.lib-theme{display:block;width:100%;border:1px solid var(--line);border-radius:var(--r);padding:var(--s3) var(--s4);background:var(--panel);box-shadow:var(--sh);cursor:pointer;text-align:left;font:inherit;color:inherit;transition:border-color var(--d1),box-shadow var(--d1)}
.lib-theme:hover{border-color:var(--line3)}
.lib-theme.on{border-color:var(--blue);box-shadow:var(--ring)}
.lib-theme .top{display:flex;align-items:center;justify-content:space-between;gap:var(--s2)}
.lib-theme .top b{font-weight:600}
.lib-ci{margin-bottom:var(--s4)}
.lib-ci .lb{display:flex;align-items:baseline;flex-wrap:wrap;gap:2px 8px;margin-bottom:6px}
.lib-ci .lb b{font-size:var(--fs-14);font-weight:500}
.lib-ci .lb span{font-size:var(--fs-12);color:var(--t3)}
.lib-color{display:flex;gap:var(--s2);align-items:center}
.lib-color .in{flex:1;font-family:var(--mono);font-size:var(--fs-13)}
.lib-color input[type=color]{width:32px;height:32px;padding:3px;border:1px solid var(--line2);border-radius:var(--rc);background:var(--panel);cursor:pointer;flex:none}
.lib-color input[type=color]:hover{border-color:var(--line3)}
.lib-color input[type=color]:focus-visible{outline:none;border-color:var(--blue);box-shadow:var(--ring)}
.lib-color input[type=color]::-webkit-color-swatch-wrapper{padding:0}
.lib-color input[type=color]::-webkit-color-swatch{border:0;border-radius:var(--r-xs)}
.lib-end{justify-content:flex-end}

/* \u7A84\u5C4F\uFF1A\u76EE\u5F55\u8868\u540D\u79F0\u5217\u6536\u7A84\uFF0C\u4E24\u4E2A\u72B6\u6001\u4E0A\u4E0B\u6392\uFF0C\u5B9E\u9A8C\u4FE1\u606F\u6362\u5230\u7248\u672C\u53F7\u4E0B\u9762\u4E00\u884C */
@media (max-width:1520px){.lib-cat .t th:first-child{width:236px!important}.lib-name{width:216px}} /* v2.5 U-D512\uFF1A\u7EC4\u4EF6\u540D\u5217\u6536\u7A84\uFF0C\u8868\u683C\u4E0D\u6BD4\u5916\u6846\u5BBD */
@media (max-width:1420px){
  .lib-cat .t th:first-child{width:220px!important}
  .lib-name{width:200px}
  .lib-cat .lib-st{flex-direction:column;align-items:flex-start;gap:4px}
  .lib-cat .lib-ver .x{display:block;font-size:var(--fs-12);color:var(--t3);margin-top:2px}
  .lib-cat .t th,.lib-cat .t td{padding-left:10px;padding-right:10px}
  .lib-cat .t th:first-child,.lib-cat .t td:first-child{padding-left:16px}
  .lib-cat .t th:last-child,.lib-cat .t td:last-child{padding-right:16px}
}
@media (max-width:1360px){
  .lib-split{grid-template-columns:340px minmax(0,1fr)}
  .lib-themes{grid-template-columns:200px minmax(0,1fr) minmax(0,1fr)}
}
@media (max-width:1180px){
  .lib-split{grid-template-columns:300px minmax(0,1fr)}
  .lib-edit{grid-template-columns:minmax(0,1fr) minmax(300px,360px)}
  .lib-themes{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
  .lib-themes>:first-child{grid-column:1 / -1}
  .lib-tlist{flex-direction:row;flex-wrap:wrap}
  .lib-tlist>.lib-theme{width:calc(50% - 6px)}
}
`}));const Wa={active:["已启用","ok"],experiment:["已启用","exp"],reviewing:["\u5BA1\u6838\u4E2D","rev"],draft:["草稿","rev"],archived:["\u5DF2\u5F52\u6863","off"],rolled_back:["\u5DF2\u56DE\u6EDA","err"],rejected:["\u5DF2\u9A73\u56DE","err"],withdrawn:["\u5DF2\u64A4\u56DE","off"],deprecated:["\u5DF2\u5220\u9664","off"],offline:["已停用","off"],offline_all:["已停用","off"],offline_here:["已停用","off"]},Mr={running:["\u8FD0\u884C\u4E2D","exp"],paused:["\u5DF2\u6682\u505C","off"],promoted:["\u5DF2\u8F6C\u6B63","ok"],rolled_back:["\u5DF2\u56DE\u6EDA","err"]},Dr={pending:["\u5F85\u5BA1\u6838","rev"],approved:["\u5DF2\u901A\u8FC7","ok"],rejected:["\u5DF2\u9A73\u56DE","err"]},Lr={pending:["\u5F85\u5904\u7406","rev"],rejected:["\u5DF2\u62D2\u7EDD","off"],converted:["\u5DF2\u8F6C\u4E3A\u7EC4\u4EF6","ok"],rollout:["\u5DF2\u8F6C\u4E3A\u7EC4\u4EF6","exp"],reviewing:["\u5BA1\u6838\u4E2D","rev"],drafted:["\u5DF2\u751F\u6210\u8349\u7A3F","off"],ignored:["\u5DF2\u5FFD\u7565","off"]},Xi=(t,a,n)=>{const[r,i]=t[a]||[a,"off"];return oi(i,r,n)},Wt=(t,a)=>Xi(Wa,t,a),li=new Set(["chart","table","timeline","metrics","card","card_list"]),Ya={submit:"\u63D0\u4EA4",link:"\u8DF3\u8F6C\u94FE\u63A5",tool:"\u8C03\u7528\u4E1A\u52A1\u63A5\u53E3"},In=(t,a,n="")=>e("table.lib-ftab.ro"+n,{},[e("thead",{},e("tr",{},t.map(r=>e("th",{},r)))),e("tbody",{},a.map(r=>e("tr",{},r.map((i,d)=>e(d===0?"td.nw":"td",{},i)))))]);function Jn(t,a=[]){if(t.kind==="display")return e("div.lib-empty",{},"\u5C55\u793A\u7C7B\u7EC4\u4EF6\u6CA1\u6709\u6309\u94AE\uFF0C\u4E0D\u7ED1\u5B9A\u52A8\u4F5C");const n=t.actions||["submit"],r=d=>e("code.lib-act",{},d),i=[[`\u4E3B\u6309\u94AE\u300C${t.texts?.submit||"\u63D0\u4EA4"}\u300D`,r("submit"),"\u628A\u6536\u96C6\u5B57\u6BB5\u56DE\u4F20\u7ED9\u56DE\u7B54\u6A21\u578B\uFF0C\u5361\u7247\u53D8\u4E3A\u5DF2\u63D0\u4EA4"],[`\u6B21\u6309\u94AE\u300C${t.texts?.skip||"\u8DF3\u8FC7"}\u300D`,r("skip"),"\u544A\u8BC9\u56DE\u7B54\u6A21\u578B\u7528\u6237\u8DF3\u8FC7\uFF0C\u7EE7\u7EED\u7528\u6587\u5B57\u56DE\u7B54"]];return n.includes("link")&&i.push(["\u5361\u7247\u91CC\u7684\u94FE\u63A5",r("link"),"\u7528\u6237\u70B9\u4E86\u624D\u5728\u65B0\u7A97\u53E3\u6253\u5F00 https \u94FE\u63A5"]),(n.includes("tool")||a.length)&&i.push(["\u4E1A\u52A1\u64CD\u4F5C\u6309\u94AE",r("tool"),`\u7528\u6237\u786E\u8BA4\u540E\u8C03\u7528\u4E1A\u52A1\u63A5\u53E3${a.length?`\uFF08${a.map(d=>d.label||d.name).join("\u3001")}\uFF09`:""}`]),In(["\u754C\u9762\u5143\u7D20","action","\u505A\u4EC0\u4E48"],i)}function Rn(t){const a="\u901A\u7528\u5B57\u6BB5",n=[["\u66DD\u5149",e("code.lib-act",{},"card_shown"),"\u5361\u7247\u6E32\u67D3\u5B8C\u6210","\u2014",a]];return t.kind!=="display"&&n.push(["\u9996\u6B21\u4EA4\u4E92",e("code.lib-act",{},"card_interact"),"\u7B2C\u4E00\u6B21\u70B9\u9009\u6216\u8F93\u5165","\u2014",a+"\u3001\u5B57\u6BB5\u540D"],["\u63D0\u4EA4",e("code.lib-act",{},"card_submit"),"\u70B9\u4E3B\u6309\u94AE","submit \u524D",a+"\u3001\u63D0\u4EA4\u7684\u5B57\u6BB5\u540D\uFF08\u4E0D\u542B\u503C\uFF09"],["\u8DF3\u8FC7",e("code.lib-act",{},"card_skip"),"\u70B9\u6B21\u6309\u94AE","skip \u524D",a],["\u4FEE\u6539",e("code.lib-act",{},"card_edit"),"\u63D0\u4EA4\u540E\u518D\u6B21\u4FEE\u6539","submit \u524D",a+"\u3001\u6539\u4E86\u54EA\u4E9B\u5B57\u6BB5"]),(t.actions||[]).some(r=>r==="link"||r==="tool")&&n.push(["\u52A8\u4F5C\u7ED3\u679C",e("code.lib-act",{},"action_done"),"\u8DF3\u8F6C\u6216\u63A5\u53E3\u8FD4\u56DE","link / tool \u540E",a+"\u3001\u52A8\u4F5C\u540D\u3001\u6210\u529F\u6216\u5931\u8D25"]),e("div",{},[In(["\u4E8B\u4EF6","\u4E8B\u4EF6\u540D","\u4EC0\u4E48\u65F6\u5019","\u4E0A\u62A5\u65F6\u673A","\u5E26\u7684\u5B57\u6BB5"],n),e("div.help",{style:"margin-top:6px"},"\u901A\u7528\u5B57\u6BB5\uFF1A\u7EC4\u4EF6 ID\u3001\u7248\u672C\u3001\u4EA7\u54C1 ID\u3001\u5BF9\u8BDD ID\u3001\u8C03\u7528\u8BB0\u5F55 ID")])}const Ir={clarify:"\u8FFD\u95EE / \u6F84\u6E05",collect:"\u6536\u96C6\u4FE1\u606F",display:"\u5C55\u793A\u5185\u5BB9"},Un={string:"\u6587\u672C",number:"\u6570\u5B57",integer:"\u6574\u6570",boolean:"\u662F/\u5426",object:"\u5BF9\u8C61",array:"\u6570\u7EC4"},he=encodeURIComponent,Ct=t=>JSON.stringify(t??{},null,2),Jr=t=>String(t).padStart(2,"0"),Ga=t=>{if(!t)return"\u2014";const a=Pn(Date.parse(t)),n=Pn(Date.now()).year;return a.year===n?`${a.month}-${a.day}`:`${a.year}-${a.month}-${a.day}`},ji=t=>t?Date.now()-Date.parse(t)<7*864e5?Ht(t):Ga(t):"\u2014",Hn=t=>e("span",{title:_i(t)},ji(t)),Zi=()=>e("span.muted",{},"\u2014"),en=(t,a)=>e("div.ch",{},[e("h3",{},t),a==null?null:typeof a=="string"?e("div.meta-r",{},a):a]),Rr=(t,a)=>[t,e("span.lib-n",{},String(a))],Ur=(t,a)=>(t.classList.add(...a.split(" ")),t);function Pt(t,a={},n=0){return n>12||a.enum&&!a.enum.includes(t)?!1:a.type==="object"?!t||typeof t!="object"||Array.isArray(t)||(a.required||[]).some(r=>!(r in t))?!1:Object.entries(t).every(([r,i])=>!a.properties?.[r]||Pt(i,a.properties[r],n+1)):a.type==="array"?Array.isArray(t)&&t.length>=(a.minItems||0)&&t.length<=(a.maxItems||100)&&t.every(r=>Pt(r,a.items||{},n+1)):a.type==="string"?typeof t=="string"&&t.length<=(a.maxLength||2e4):a.type==="number"||a.type==="integer"?typeof t=="number"&&Number.isFinite(t):a.type==="boolean"?typeof t=="boolean":!0}function Qa(t){const a=new Set(t?.required||[]);return Object.entries(t?.properties||{}).map(([n,r])=>({key:n,type:r.type==="array"?`\u6570\u7EC4${r.items?.type?" \xB7 "+(Un[r.items.type]||r.items.type):""}`:Un[r.type]||r.type||"\u4EFB\u610F",req:a.has(n),limit:[r.maxLength?`\u2264 ${r.maxLength} \u5B57`:"",r.minItems?`\u2265 ${r.minItems} \u9879`:"",r.maxItems?`\u2264 ${r.maxItems} \u9879`:"",r.enum?`\u53EF\u9009 ${r.enum.join(" / ")}`:""].filter(Boolean).join("\uFF0C")||"\u2014",desc:r.description||r.title||""}))}const Oi=t=>{const a=Qa(t);if(!a.length)return e("div.sm.muted",{},"\u6CA1\u6709\u5B57\u6BB5");const n=[{label:"\u5B57\u6BB5",nowrap:!0,render:r=>e("span.mono",{},r.key)},{label:"\u7C7B\u578B",key:"type",nowrap:!0},{label:"\u5FC5\u586B",nowrap:!0,render:r=>r.req?"\u662F":e("span.muted",{},"\u5426")},{label:"\u9650\u5236",key:"limit",cls:"t2"}];return a.some(r=>r.desc)&&n.push({label:"\u8BF4\u660E",render:r=>r.desc||Zi()}),e("div.lib-mt",{},Tn(n,a,{dense:!0}))};function Vn(t,{stale:a}={}){if(!t)return e("div.sm.muted",{},"\u8FD8\u6CA1\u6709\u68C0\u67E5");const n=i=>i?.message||String(i),r=[...t.issues.map(i=>e("div.it.bad",{},[w("x"),n(i)])),...t.warnings.map(i=>e("div.it.warn",{},[w("warn"),n(i)]))];return e("div.lib-checks",{},[a?e("div.it.warn",{},[w("refresh"),"\u4EE3\u7801\u6539\u8FC7\u4E86\uFF0C\u8FD9\u662F\u4E0A\u4E00\u6B21\u7684\u7ED3\u679C"]):null,t.ok?e("div.it.good",{},[w("check"),t.warnings.length?`\u901A\u8FC7\uFF0C\u6709 ${t.warnings.length} \u6761\u5EFA\u8BAE`:"\u901A\u8FC7"]):e("div.it.bad",{},[w("x"),`\u6CA1\u901A\u8FC7\uFF0C${t.issues.length} \u9879\u8981\u6539`]),...r])}const Hr=t=>t?t.ok?oi("ok",t.warnings.length?`\u901A\u8FC7 \xB7 ${t.warnings.length} \u6761\u5EFA\u8BAE`:"\u901A\u8FC7",{plain:!0}):oi("err",`\u6CA1\u901A\u8FC7 \xB7 ${t.issues.length} \u9879`,{plain:!0}):Zi(),tn=t=>t.mock?"\u5185\u7F6E\u751F\u6210\u5668":t.model;async function Vr({compact:t=!1}={}){let a=[],n="";try{const[i,d]=await Promise.all([N("/v1/models"),N("/api/v2/bootstrap")]);a=i.models.filter(o=>o.status==="active"&&o.model_id!=="llama-3.1-8b"),n=d.workspace.generator_model||a[0]?.model_id||""}catch{}if(!a.length)return e("span.sm.lib-genm",{},["\u8FD8\u6CA1\u6709\u53EF\u7528\u7684\u6A21\u578B\uFF0C",e("a",{href:"#/models"},"\u53BB\u63A5\u5165\u6A21\u578B")]);const r=e("select.in.s",{"aria-label":"\u751F\u6210\u7EC4\u4EF6\u7528\u7684\u6A21\u578B",onchange:async()=>{if(r.value==="__add"){r.value=n,sessionStorage.setItem("models-open-add","1"),Be("models");return}n=r.value;try{await N("/api/v2/workspace",{method:"PUT",body:{generator_model:r.value}}),F(`\u751F\u6210\u6A21\u578B\u5DF2\u6539\u4E3A ${r.selectedOptions[0].text}`)}catch(i){F(i.message,{error:!0})}}},[...a.map(i=>e("option",{value:i.model_id,selected:i.model_id===n},i.display_name)),e("option",{disabled:!0},"\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500"),e("option",{value:"__add","data-icon":"plug","data-accent":"1"},"\u63A5\u5165\u65B0\u6A21\u578B")]);return e("label.lib-genm",{},[w("spark"),t?null:e("span",{},"\u751F\u6210\u6A21\u578B"),r])}const di={clarify:"\u9700\u8981\u5148\u95EE\u6E05\u7528\u6237\u7684\u504F\u597D",collect:"\u9700\u8981\u6536\u96C6\u7528\u6237\u7684\u4FE1\u606F",display:"\u9700\u8981\u7528\u5361\u7247\u5C55\u793A\u4FE1\u606F",confirm:"\u9700\u8981\u7528\u6237\u786E\u8BA4",none:"\u2014"},Kn={display:"\u5C55\u793A",interactive:"\u4EA4\u4E92"};function Kr(t,a,n){const r=[...new Set(a?.samples?.length?a.samples:t?.samples||(t?.query?[t.query]:[]))],i=(d,o,s)=>e("div.lib-gstep",{},[e("span.lib-gn",{},String(d)),e("div",{},[e("b.lib-gt",{},o),...s])]);return e("div.lib-gproc",{},[i(1,"\u539F\u59CB Query",[e("div.help",{},a?`\u7528\u6237\u5728\u5BF9\u8BDD\u91CC\u8FD9\u6837\u95EE\uFF0C\u8FD1 7 \u5929 ${a.count7d||0} \u6B21\u3001\u7D2F\u8BA1 ${a.total||0} \u6B21${a.products?`\uFF0C\u6765\u81EA ${a.products} \u4E2A\u4EA7\u54C1`:""}`:"\u7528\u6237\u5728\u5BF9\u8BDD\u91CC\u8FD9\u6837\u95EE"),r.length?e("ul.lib-samples",{},r.slice(0,5).map(d=>e("li",{},`\u201C${d}\u201D`))):e("div.sm.muted",{},"\u63D0\u95EE\u6240\u5728\u7684\u5BF9\u8BDD\u5DF2\u5220\u9664\uFF0C\u539F\u6587\u4E0D\u518D\u4FDD\u7559")]),i(2,"\u7EC4\u4EF6\u9700\u6C42",[e("dl.kv.lib-gkv",{},[e("dt",{},"\u8981\u505A\u7684\u4E8B"),e("dd",{},t?.intent||a?.intent||"\u2014"),e("dt",{},"\u4EA4\u4E92\u9700\u8981"),e("dd",{},di[t?.need||a?.need]||"\u2014"),...(t?.missing||[]).length?[e("dt",{},"\u7F3A\u5C11\u7684\u4FE1\u606F"),e("dd",{},t.missing.join("\u3001"))]:[],e("dt",{},"\u4E3A\u4EC0\u4E48\u751F\u6210"),e("dd",{},a?.structure||"\u7EC4\u4EF6\u5E93\u91CC\u6CA1\u6709\u5339\u914D\u7684\u7EC4\u4EF6")])]),i(3,"\u751F\u6210\u7EC4\u4EF6",[e("div.sm.t2",{},[`\u7528\u300C${tn(t||{})}\u300D\u751F\u6210${t?.at?`\uFF0C${_i(t.at)}`:""}\uFF1B\u751F\u6210\u7684\u662F\u901A\u7528\u7684`,e("b",{},`\u300C${n.name}\u300D`),`\uFF08${n.category||Kn[n.kind]||""}\u7C7B${n.renderer==="custom"?"\u4EE3\u7801\u7EC4\u4EF6":"\u6A21\u677F\u7EC4\u4EF6"}\uFF09`])])])}function Xa(t,a,n,{open:r=!1}={}){const i=a?.queries?.length?a.queries:[...new Set(a?.samples?.length?a.samples:t?.samples||(t?.query?[t.query]:[]))].map(f=>({text:f,user:"\u2014",at:null})),d=t?.intent||a?.intent||n.intent||"\u2014",o=n.description||`${d}\u3002${di[t?.need||a?.need]?di[t?.need||a?.need]+"\uFF0C":""}\u7EC4\u4EF6\u5E93\u91CC\u6CA1\u6709\u80FD\u76F4\u63A5\u7528\u7684\u7EC4\u4EF6\u3002`,s=n.scenario||`\u7528\u6237\u5728\u5BF9\u8BDD\u91CC\u63D0\u51FA\u300C${d}\u300D\u8FD9\u7C7B\u8BF7\u6C42\u65F6`,c=()=>{const f=D=>{let R=String(D??"");return/^[=+\-@\t\r]/.test(R)&&(R="'"+R),`"${R.replace(/"/g,'""')}"`},j=e("a",{href:URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8"})),download:`${n.name}-\u539F\u59CBQuery.csv`});document.body.append(j),j.click(),j.remove(),F(`\u5DF2\u5BFC\u51FA ${i.length} \u6761 Query`)},b=(f,j,D,R)=>e("div.lib-rqn",{},[e("div.lib-rqh",{},[e("span.lib-gn",{},String(f)),e("b",{},j),D?e("span.lib-rqm",{},D):null]),...R]),v=e("div.lib-rqflow",{},[b(1,"\u539F\u59CB Query",`${i.length} \u6761${a?` \xB7 \u8FD1 7 \u5929 ${a.count7d||0} \u6B21`:""}`,[i.length?e("div.lib-rqq",{},e("table",{},[e("thead",{},e("tr",{},[e("th",{},"Query \u539F\u6587"),e("th",{},"\u7528\u6237 ID"),e("th",{},"\u65F6\u95F4")])),e("tbody",{},i.map(f=>e("tr",{},[e("td",{},f.text),e("td.mono",{},f.user),e("td.nw",{},f.at?ji(f.at):"\u2014")])))])):e("div.lib-empty",{},"\u63D0\u95EE\u6240\u5728\u7684\u5BF9\u8BDD\u5DF2\u5220\u9664\uFF0C\u539F\u6587\u4E0D\u518D\u4FDD\u7559"),i.length&&a?.queries?.length?e("button.btn.g.s.lib-rqexp",{type:"button",onclick:c},[w("export"),"\u5BFC\u51FA CSV"]):null]),e("span.lib-rqar",{"aria-hidden":"true"},w("right")),b(2,"\u6574\u5408\u9700\u6C42",null,[e("p.lib-rqp",{},o),e("div.lib-rqk",{},"\u89E6\u53D1\u573A\u666F"),e("p.lib-rqp",{},s),e("div.lib-rqk",{},"\u4EA4\u4E92\u9700\u8981"),e("p.lib-rqp",{},di[t?.need||a?.need]||"\u2014")]),e("span.lib-rqar",{"aria-hidden":"true"},w("right")),b(3,"\u751F\u6210\u7EC4\u4EF6",null,[e("div.lib-rqc",{},[e("b",{},n.name),e("span",{},`${n.category||Kn[n.kind]||""}\u7C7B \xB7 ${n.renderer==="custom"?"\u4EE3\u7801\u7EC4\u4EF6":"\u6A21\u677F\u7EC4\u4EF6"}`)]),e("div.lib-rqk",{},"\u751F\u6210\u6A21\u578B"),e("p.lib-rqp",{},tn(t||{})),t?.at?e("div.lib-rqk",{},"\u751F\u6210\u65F6\u95F4"):null,t?.at?e("p.lib-rqp",{},_i(t.at)):null])]);return e("details.card.lib-req",r?{open:!0}:{},[e("summary",{},[e("span.lib-reqic",{},w("doc")),e("b",{},"\u9700\u6C42\u8BF4\u660E"),e("span.lib-reqsum",{},[`${i.length} \u6761 Query`,w("right"),d,w("right"),`\u300C${n.name}\u300D`]),e("span.lib-reqtog",{},[e("span.o",{},"\u5C55\u5F00"),e("span.c",{},"\u6536\u8D77"),w("down")])]),v])}const Za=t=>t?`${t.intent?`\u6839\u636E\u9700\u6C42\u300C${t.intent}\u300D\u751F\u6210\uFF0C`:""}${tn(t)}\uFF0C${Ht(t.at)}`:"",pi=["\u5168\u90E8","\u5C55\u793A","\u9009\u62E9","\u586B\u5199","\u786E\u8BA4"],Wr=(t,a)=>a?e("span.lib-eff",{},[a<30?e("span.few",{"data-tip":"\u6837\u672C\u4E0D\u5230 30 \u6B21\uFF0C\u6570\u503C\u8FD8\u4E0D\u7A33\u5B9A"},"\u6837\u672C\u5C11"):null,e("span.num",{},$i(t))]):Zi(),Yr=t=>t==="AI \u751F\u6210"?dt("ai","AI \u751F\u6210"):e("span.t2",{},t||"\u65B0\u5EFA");function ci(t){if(t.sample)return t.sample;switch(t.renderer){case"clarify":return{title:"\u5148\u4E86\u89E3\u4E24\u70B9",description:"\u6309\u56E2\u961F\u89C4\u6A21\u548C\u9884\u7B97\u7ED9\u4F60\u63A8\u8350\u65B9\u6848",groups:[{key:"team",label:"\u56E2\u961F\u89C4\u6A21",options:["10 \u4EBA\u4EE5\u5185","10\u201350 \u4EBA","50\u2013200 \u4EBA","200 \u4EBA\u4EE5\u4E0A"]},{key:"budget",label:"\u5E74\u5EA6\u9884\u7B97",options:["1 \u4E07\u4EE5\u5185","1\u20133 \u4E07","3\u201310 \u4E07","\u8FD8\u6CA1\u60F3\u597D"]}]};case"plans":return{title:"\u7B26\u5408\u6761\u4EF6\u7684 3 \u4E2A\u65B9\u6848",description:"\u6309\u56E2\u961F 10 \u4EBA\u4EE5\u5185\u3001\u9884\u7B97 1\u20133 \u4E07\u7B5B\u9009",recommend:"\u6807\u51C6\u7248",items:[{name:"\u57FA\u7840\u7248",price:"\xA59,800",unit:"/\u5E74",features:["5 \u5750\u5E2D","\u5DE5\u4F5C\u65E5 9\u201318 \u70B9"]},{name:"\u6807\u51C6\u7248",price:"\xA519,800",unit:"/\u5E74",features:["10 \u5750\u5E2D","7\xD712 \u5C0F\u65F6\u670D\u52A1"]},{name:"\u4E13\u4E1A\u7248",price:"\xA529,800",unit:"/\u5E74",features:["20 \u5750\u5E2D","7\xD724 \u5C0F\u65F6\u670D\u52A1"]}]};case"form":return{title:"\u767B\u8BB0\u4FE1\u606F",description:"\u63D0\u4EA4\u540E\u4F1A\u6709\u4E13\u4EBA\u8054\u7CFB\u4F60",fields:[{key:"name",label:"\u8054\u7CFB\u4EBA",type:"text",required:!0},{key:"phone",label:"\u624B\u673A\u53F7",type:"phone",required:!0}]};case"confirm":return{title:"\u786E\u8BA4\u5F00\u901A\u6807\u51C6\u7248\uFF1F",rows:[{label:"\u65B9\u6848",value:"\u6807\u51C6\u7248 \xB7 10 \u5750\u5E2D"},{label:"\u5E74\u8D39",value:"\xA519,800"}]};case"rating":return{title:"\u8FD9\u6B21\u670D\u52A1\u6EE1\u610F\u5417\uFF1F",low:"\u5F88\u4E0D\u6EE1\u610F",high:"\u975E\u5E38\u6EE1\u610F"};case"chart":return{title:"\u8FD1\u516D\u5468\u8D8B\u52BF",type:"line",unit:"\u5143",note:"\u5747\u4EF7",categories:["\u7B2C1\u5468","\u7B2C2\u5468","\u7B2C3\u5468","\u7B2C4\u5468","\u7B2C5\u5468","\u7B2C6\u5468"],series:[{name:"\u4EF7\u683C",values:[120,125,122,132,138,142]}]};case"table":return{title:t.name||"\u5BF9\u6BD4\u8868",columns:["","\u65B9\u6848 A","\u65B9\u6848 B"],rows:[["\u4EF7\u683C","\xA59,800","\xA519,800"],["\u4EA4\u4ED8\u5468\u671F","3 \u5929","5 \u5929"]]};default:return{title:t.name||"\u7EC4\u4EF6",blocks:[{type:"text",text:"\u9884\u89C8"}]}}}const nn=(t,a,n=null)=>{try{return Wn(t,a,n)}catch{return Kt("\u8FD9\u4E2A\u7EC4\u4EF6\u7684\u793A\u4F8B\u53C2\u6570\u548C\u6A21\u677F\u5BF9\u4E0D\u4E0A\uFF0C\u5361\u7247\u6E32\u67D3\u4E0D\u51FA\u6765","warn")}},Wn=(t,a,n=null)=>{const r=a||t,i=t.kind||(li.has(r.renderer)?"display":"interactive");return qt({id:"preview-"+t.id,component_id:t.id,component_name:t.name,renderer:r.renderer,kind:i,version:t.current,params:ci({...t,...r}),texts:r.texts||{},state:i==="display"?"shown":"interactive",values:null,code:r.code,values_schema:r.values_schema,builtin_id:r.builtin_id||t.builtin_id,builtin_action:r.builtin_action||t.builtin_action||null,style:n},{readonly:!0})};async function bi(t,a,{texts:n=()=>({}),onChange:r=()=>{}}={}){const i={...a.style||t.style||{}},d=JSON.stringify(i);let o={};try{const E=await N("/api/v2/themes");o=si((E.themes.find(T=>T.is_default)||E.themes[0])?.tokens||{})||{}}catch{}const s=e("div.lib-stprev"),c=e("div.lib-stctl"),b=()=>_(s,a.sample||t.sample?qt({id:"st-prev-"+t.id,component_id:t.id,component_name:t.name,renderer:t.renderer,kind:t.kind,params:a.sample||t.sample,texts:{...a.texts||{},...n()},state:t.kind==="display"?"shown":"interactive",values:null,code:a.code,values_schema:a.values_schema,style:Gt({...o,...i})},{onAction:async()=>{throw new Error("\u9884\u89C8\u91CC\u4E0D\u80FD\u63D0\u4EA4")}}):e("p.sm.muted",{},"\u8FD9\u4E2A\u7EC4\u4EF6\u6CA1\u6709\u9884\u89C8")),v=E=>e("button.ib.s",{type:"button","aria-label":"\u6062\u590D\u8DDF\u968F\u4E3B\u9898","data-tip":"\u6062\u590D\u8DDF\u968F\u4E3B\u9898",onclick:()=>{delete i[E],R()}},w("x")),f=()=>e("span.tag",{},"\u8DDF\u968F\u4E3B\u9898"),j=([E,T,H])=>{const K=i[E]||o[E]||"",A=e("span.mono.xs.t2",{},(K||"\u2014").toUpperCase()),ce=e("input",{type:"color",value:Lt(K)?K:"#000000","aria-label":T});return ce.addEventListener("input",()=>{i[E]=ce.value.toUpperCase(),A.textContent=i[E],b()}),ce.addEventListener("change",()=>R()),e("div.lib-strow",{title:H},[ce,e("span.nm",{},T),A,E in i?v(E):f()])},D=(E,T,H)=>e("div.lib-stfield",{},[e("div.lib-stlh",{},[e("b",{},E),T.some(K=>K in i)?e("button.btn.g.s",{type:"button",onclick:()=>{for(const K of T)delete i[K];R()}},[w("refresh"),"\u6062\u590D\u8DDF\u968F"]):f()]),H]),R=()=>{const E=Qt.map(([L,Z])=>[L,Z.filter(be=>be[0]!=="page_bg")]).filter(([,L])=>L.length),T=t.renderer==="chart"?[["\u56FE\u8868\u8272",zt.map((L,Z)=>[L,`\u5E8F\u5217 ${Z+1}`,"\u56FE\u8868\u91CC\u7B2C "+(Z+1)+" \u7EC4\u6570\u636E\u7684\u989C\u8272"])]]:[],H=i.radius??o.radius??12,K=e("span.mono.sm",{},`${H}px`),A=e("input.lib-strange",{type:"range",min:0,max:28,step:1,value:H,"aria-label":"\u5706\u89D2"});A.addEventListener("input",()=>{i.radius=Number(A.value),K.textContent=`${i.radius}px`,b()}),A.addEventListener("change",()=>R());const ce=i.font_size??o.font_size??14,ve=e("span.mono.sm",{},`${ce}px`),O=e("input.lib-strange",{type:"range",min:12,max:18,step:1,value:ce,"aria-label":"\u5B57\u53F7"});O.addEventListener("input",()=>{i.font_size=Number(O.value),ve.textContent=`${i.font_size}px`,b()}),O.addEventListener("change",()=>R());const h=i.font??o.font??"pingfang",J=rt.find(L=>L[0]===h)||rt[0],C=e("select.in.s",{"aria-label":"\u5B57\u4F53",onchange:L=>{i.font=L.target.value;const Z=rt.find(be=>be[0]===i.font)?.[3]||[];i.weight&&!Z.some(([be])=>be===i.weight)&&delete i.weight,R()}},rt.map(([L,Z])=>e("option",{value:L,selected:L===h},Z))),U=i.weight??o.weight??400,W=e("select.in.s",{"aria-label":"\u6B63\u6587\u5B57\u91CD",onchange:L=>{i.weight=Number(L.target.value),R()}},J[3].map(([L,Z])=>e("option",{value:L,selected:L===U},`${Z} ${L}`)));_(c,e("div.lib-stsec",{},"\u989C\u8272"),...[...E,...T].map(([L,Z],be)=>e("details.lib-stgrp",be===0?{open:!0}:{},[e("summary",{},[L,e("span.sp"),e("span.lib-stsw",{},Z.slice(0,4).map(([Se])=>e("i",{style:`background:${i[Se]||o[Se]||"transparent"}`}))),Z.some(([Se])=>Se in i)?e("span.tag.b",{},`\u6539\u4E86 ${Z.filter(([Se])=>Se in i).length} \u9879`):null]),e("div.lib-stbody",{},Z.map(j))])),e("div.lib-stsec",{},"\u5916\u89C2"),D("\u5706\u89D2",["radius"],e("div.lib-stslide",{},[A,K,e("div.lib-ststops",{},fn.map(([L,Z])=>e("button",{type:"button",class:H===L?"on":"",onclick:()=>{i.radius=L,R()}},Z)))])),D("\u9634\u5F71",["shadow"],$t(zi.map(([L],Z)=>[Z,L]),i.shadow??o.shadow??1,L=>{i.shadow=L,delete i.shadow_custom,R()},{small:!0})),D("\u5185\u8FB9\u8DDD",["pad"],$t(Ft.map(([L,Z])=>[L,Z]),i.pad??o.pad??16,L=>{i.pad=L,R()},{small:!0})),e("div.lib-stsec",{},"\u6392\u7248"),D("\u5B57\u4F53",["font"],C),D("\u6B63\u6587\u5B57\u91CD",["weight"],W),D("\u5B57\u53F7",["font_size"],e("div.lib-stslide",{},[O,ve])),Object.keys(i).length?e("button.btn.g.s",{type:"button",style:"margin-top:12px",onclick:()=>{for(const L of Object.keys(i))delete i[L];R()}},[w("refresh"),"\u5168\u90E8\u6062\u590D\u8DDF\u968F\u4E3B\u9898"]):null),b(),r()},p=e("div.lib-stgrid",{},[c,e("div.lib-stpbox",{},[e("div.lib-stph",{},[e("b",{},"\u9884\u89C8"),e("span.xs.muted",{},"\u6CA1\u6539\u7684\u9879\u8DDF\u968F\u4EA7\u54C1\u7684\u9ED8\u8BA4\u4E3B\u9898")]),s])]);return R(),{pane:p,sty:i,initial:d,draw:R,changed:()=>JSON.stringify(i)!==d,count:()=>Object.keys(i).length}}let yt=null;
const COMPOSITE_RENDERER_SPEC = {
  clarify: { tpl: "clarify_card", builtinId: "composite.clarify_card", atoms: [["Card", "basic.card"], ["Typography", "basic.typography"], ["Radio / Checkbox", "basic.radio"], ["Button × 2", "basic.button"]] },
  options: { tpl: "clarify_card", builtinId: "composite.clarify_card", atoms: [["Card", "basic.card"], ["Radio / Checkbox", "basic.checkbox"], ["Button × 2", "basic.button"]] },
  checklist: { tpl: "clarify_card", builtinId: "composite.clarify_card", atoms: [["Card", "basic.card"], ["Checkbox", "basic.checkbox"], ["Button × 2", "basic.button"]] },
  quick_reply: { tpl: "clarify_card", builtinId: "composite.clarify_card", atoms: [["Card", "basic.card"], ["Radio", "basic.radio"], ["Input", "basic.input"], ["Button × 2", "basic.button"]] },
  slot: { tpl: "clarify_card", atoms: [["Card", "basic.card"], ["Segmented", "basic.segmented"], ["Radio", "basic.radio"], ["Button × 2", "basic.button"]] },
  form: { tpl: "entity_detail_card", atoms: [["Card", "basic.card"], ["Form", "basic.form"], ["Input / Select", "basic.input"], ["Button × 2", "basic.button"]] },
  date_range: { tpl: "clarify_card", atoms: [["Card", "basic.card"], ["DatePicker", "basic.datepicker"], ["Button × 2", "basic.button"]] },
  range: { tpl: "clarify_card", atoms: [["Card", "basic.card"], ["Slider", "basic.slider"], ["InputNumber", "basic.inputnumber"], ["Button × 2", "basic.button"]] },
  number: { tpl: "clarify_card", atoms: [["Card", "basic.card"], ["Slider", "basic.slider"], ["InputNumber", "basic.inputnumber"], ["Button × 2", "basic.button"]] },
  rank: { tpl: "clarify_card", atoms: [["Card", "basic.card"], ["Listy", "basic.listy"], ["Button × 2", "basic.button"]] },
  table_select: { tpl: "plan_select_card", atoms: [["Card", "basic.card"], ["Table", "basic.table"], ["Radio", "basic.radio"], ["Button × 2", "basic.button"]] },
  confirm: { tpl: "action_confirm_card", builtinId: "composite.action_confirm_card", atoms: [["Card", "basic.card"], ["Alert", "basic.alert"], ["Descriptions", "basic.descriptions"], ["Button × 2", "basic.button"]] },
  binary: { tpl: "action_confirm_card", builtinId: "composite.action_confirm_card", atoms: [["Card", "basic.card"], ["Radio", "basic.radio"], ["Tag", "basic.tag"], ["Button × 2", "basic.button"]] },
  plans: { tpl: "plan_select_card", builtinId: "composite.plan_select_card", atoms: [["Card", "basic.card"], ["Grid", "basic.grid"], ["Tag", "basic.tag"], ["Listy", "basic.listy"], ["Button × 2", "basic.button"]] },
  compare: { tpl: "plan_select_card", atoms: [["Card", "basic.card"], ["Grid", "basic.grid"], ["Listy", "basic.listy"], ["Alert", "basic.alert"]] },
  card: { tpl: "entity_detail_card", builtinId: "composite.entity_detail_card", atoms: [["Card", "basic.card"], ["Image", "basic.image"], ["Tag", "basic.tag"], ["Descriptions", "basic.descriptions"], ["Button", "basic.button"]] },
  card_list: { tpl: "entity_detail_card", atoms: [["Card", "basic.card"], ["Listy", "basic.listy"], ["Image", "basic.image"], ["Tag", "basic.tag"], ["Button", "basic.button"]] },
  metrics: { tpl: "entity_detail_card", atoms: [["Card", "basic.card"], ["Grid", "basic.grid"], ["Statistic", "basic.statistic"], ["Tag", "basic.tag"]] },
  timeline: { tpl: "entity_detail_card", atoms: [["Card", "basic.card"], ["Timeline", "basic.timeline"], ["Tag", "basic.tag"]] },
  steps: { tpl: "entity_detail_card", atoms: [["Card", "basic.card"], ["Steps", "basic.steps"], ["Typography", "basic.typography"]] },
  rating: { tpl: "clarify_card", atoms: [["Card", "basic.card"], ["Rate", "basic.rate"], ["Button × 2", "basic.button"]] },
  nps: { tpl: "clarify_card", atoms: [["Card", "basic.card"], ["Segmented", "basic.segmented"], ["Input", "basic.input"], ["Button × 2", "basic.button"]] },
  matrix: { tpl: "clarify_card", atoms: [["Card", "basic.card"], ["Radio × N", "basic.radio"], ["Button × 2", "basic.button"]] },
  sources: { tpl: "entity_detail_card", atoms: [["Card", "basic.card"], ["Listy", "basic.listy"], ["Typography", "basic.typography"]] }
};
// 2026-12-10 用户定：组件 Prompts = 组件描述 + 参数字段，在页头按钮的弹窗里看
function libPromptText(c, h = {}) {
  const lines = [`# ${c.name}（${c.id}）`, "", "## 组件描述", `- 何时使用：${h.intent || c.intent || "—"}`, `- 何时不用：${h.anti || c.anti || "—"}`];
  const ex = h.examples || c.examples || [];
  if (ex.length) lines.push("- 示例问法：" + ex.join("；"));
  const guide = h.guide || c.guide;
  if (guide && !libIsFixed(c)) lines.push("- 填参要求：" + guide);
  const props = c.params_schema?.properties || {}, req = new Set(c.params_schema?.required || []);
  const open = Object.entries(props).filter(([, d]) => !("const" in d) && !["fixed", "runtime"].includes(d["x-ai-access"]));
  lines.push("", "## 参数字段");
  if (libIsFixed(c)) lines.push("内容固化：不传参数，只决定何时调用。");
  else if (!open.length) lines.push("没有交给模型填的字段。");
  else for (const [k, d] of open) {
    const t = d.enum ? "可选值 " + d.enum.map(v => "`" + v + "`").join(" | ") : d.type === "array" ? `数组${d.minItems != null || d.maxItems != null ? `，${d.minItems ?? 0}–${d.maxItems ?? "不限"} 项` : ""}` : d.type || "string";
    const lim = d.maxLength ? `，≤ ${d.maxLength} 字` : d.minimum != null || d.maximum != null ? `，${d.minimum ?? ""}–${d.maximum ?? ""}` : "";
    lines.push(`- \`${k}\`（${req.has(k) ? "必填" : "可选"}）${d.title || d.description || ""} ${t}${lim}`.replace(/\s+$/, ""));
  }
  return lines.join("\n");
}
function libPromptDialog(c, h) {
  const text = libPromptText(c, h);
  ht({ title: `组件 Prompts · ${c.name}`, wide: !0, okText: "关闭", cancelText: "", body: e("div", {}, [
    e("div.row", { style: "align-items:center;gap:8px;margin-bottom:8px" }, [e("span.sm.t3", {}, "组件描述和参数字段拼在一起，进入候选时交给模型"), e("button.btn.s", { type: "button", style: "margin-left:auto", onclick: () => navigator.clipboard?.writeText(text) }, "复制")]),
    e("pre.lib-promptpre", { style: "max-height:60vh" }, text)
  ]) });
}
function compositeRowTags(comp) {
  const base = [libSource(comp)];
  if (comp?.echo?.on) base.push("群体回显");
  return base;
}

/* ================================================================
 * 2026-12-09 改版：组件库列表、组件详情
 * 形态、来源、AI 使用方式、token 占用、AI 权限都从现有数据推出来，不改数据层。
 * ================================================================ */
document.querySelector('style[data-page="library-1209"]') ||
  document.head.append(
    e("style", {
      "data-page": "library-1209",
      html: `
.lib-budget{display:inline-flex;align-items:center;gap:6px;color:var(--t2);font-variant-numeric:tabular-nums}
.lib-budget:empty{display:none}
.head-d .sep:has(+.lib-budget:empty){display:none}
.lib-budget i{font-style:normal;color:var(--t4)}
.lib-budget b{font-weight:500}
.lib-budget.over{color:var(--red)}
.lib-filters{display:flex;align-items:center;flex-wrap:wrap;gap:8px}
.lib-wscol aside > .lib-pv{flex:0 0 auto} /* 预览卡按内容高，组件版本紧跟在下面 */
.lib-wscol aside > .lib-pv .lib-stage{min-height:0}
.lib-filters .lib-fsp{flex:1}
.lib-filters .lib-fsel{width:auto;min-width:132px;height:32px}
.lib-filters .lib-fsel + .lib-fsel{margin-left:4px}
.lib-flabel{font-size:var(--fs-12);color:var(--t3)}
.lib-fchips+.lib-flabel{margin-left:12px}
.lib-fshape .lib-fchip{width:auto;min-width:84px;padding:0 12px}
.lib-tbl .t th,.lib-tbl .t td{padding-left:10px;padding-right:10px}
.lib-tbl .t th:first-child,.lib-tbl .t td:first-child{padding-left:var(--s5)}
.lib-tbl .t th:last-child,.lib-tbl .t td:last-child{padding-right:var(--s5)}
.lib-tbl>table.t td>.ell{max-width:100%}
.lib-promptfold summary{cursor:pointer;color:var(--blue-a);font-size:var(--fs-13)}
.lib-promptpre{margin:8px 0 0;padding:10px 12px;border-radius:var(--r-md);background:#F6F8FA;border:1px solid #E3E7ED;font:12px/1.6 var(--mono);white-space:pre-wrap;color:#1F2937;max-height:320px;overflow:auto}
.lib-xchev{display:inline-grid;place-items:center;width:24px;height:24px;color:var(--t3);transition:transform var(--d1)}
.lib-xchev .i{width:14px;height:14px}
tr.lib-xhead.open .lib-xchev{transform:rotate(180deg);color:var(--blue)}
tr.lib-xhead.open>td{border-bottom-color:transparent}
.lib-tlink{color:inherit;text-decoration:none}.lib-tlink:hover b{color:var(--blue-a);text-decoration:underline}
tr.lib-xrow>td{padding:0 var(--s5) 14px!important;background:transparent;cursor:default}
tr.lib-xrow:hover>td{background:transparent!important}
.lib-xbody{display:flex;align-items:center;gap:16px;margin-left:118px;padding:12px 16px;border-radius:var(--r-md);background:var(--soft);border:1px solid var(--line)}
.lib-xgrid{flex:1;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:8px 20px}
.lib-xitem small{display:block;margin-bottom:3px;font-size:var(--fs-12);color:var(--t3)}
.lib-xitem>div{font-size:var(--fs-13);color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media (max-width:1100px){.lib-xgrid{grid-template-columns:repeat(3,minmax(0,1fr))}.lib-xbody{margin-left:0}}
.lib-lv{display:inline-flex;align-items:center;height:20px;padding:0 6px;border-radius:var(--r-xs);font-size:var(--fs-12);line-height:1;white-space:nowrap;background:var(--sunken);color:var(--t2)}
.lib-lv.free{background:var(--blue-w);color:var(--blue-a)}
.lib-fcell{display:flex;flex-direction:column;gap:2px;min-width:0}.lib-fcell small{font-size:var(--fs-12);color:var(--t3);white-space:normal}
.lib-lv.limit{background:#F3EFFD;color:#6A4BC4}
.lib-lv.runtime{background:var(--violet-w);color:var(--violet-t)}
.lib-ftab.ro.lib-wrap td{white-space:normal;vertical-align:top;line-height:1.5}
.lib-ftab.ro.lib-wrap td.nw{white-space:nowrap}
.lib-ftab.ro.lib-wrap td .lib-act{display:inline-block;line-height:1.4;margin-left:4px}
.lib-ftab.ro.lib-wrap td:first-child .lib-act,.lib-ftab.ro.lib-wrap td>.lib-act:first-child{margin-left:0}
.lib-ftab.ro.lib-wrap tr.off td{color:var(--t4)}
.lib-ftab.ro.lib-wrap tr.off .lib-act{background:var(--sunken);color:var(--t4)}
.lib-na{display:block;font-size:11px;line-height:1.3;color:var(--t4)}
.lib-unset{color:var(--t4)}
.lib-kvnote{margin-left:8px;font-size:var(--fs-12);color:var(--t3)}
.lib-swv{display:inline-flex;align-items:center;gap:6px;font-family:var(--mono,ui-monospace,monospace);font-size:var(--fs-12)}
.lib-swv i{width:12px;height:12px;border-radius:3px;box-shadow:inset 0 0 0 1px rgba(16,24,40,.12)}
.lib-stlv{margin-top:var(--s4);padding-top:var(--s4);border-top:1px solid var(--line)}
.lib-stlv .lib-ftab{max-width:560px}
`,
    }),
  );

const LIB_TOKEN_BUDGET = 6000; // 候选组件的 token 预算
const LIB_TOKEN_KEY = "sia-candidate-tokens"; // 其他页面从这里读当前产品的候选占用
const LIB_SHAPES = ["全部", "单组件", "组合组件"];
const LIB_COMPOSITE_NAMES = {
  clarify_card: "需求澄清卡",
  entity_detail_card: "对象详情卡",
  plan_select_card: "方案比选卡",
  action_confirm_card: "操作确认卡",
};
const libNum = (n) => Number(n || 0).toLocaleString("en-US");

// 形态：带内置组合规格的是组合组件，其余是单组件。
// 新增单组件页基于内置组件建的组件，数据层借用的是组合模板，创建时记了 generated.inputs.shape = "single"，仍算单组件
// 画布拼出来的组合卡片：内置卡片 basic.card + compose 结构
const libIsCanvas = (comp) => comp?.renderer === "builtin" && !!comp?.compose?.children?.length;
const libIsComposite = (comp) => libIsCanvas(comp) || comp?.generated?.inputs?.shape === "composite" || (!!COMPOSITE_RENDERER_SPEC[comp?.renderer] && comp?.generated?.inputs?.shape !== "single");
const libSpecOf = (comp) => (libIsComposite(comp) ? COMPOSITE_RENDERER_SPEC[comp.renderer] : null);
const libShape = (comp) => (libIsComposite(comp) ? "组合组件" : "单组件");

function libCreationMethod(comp) {
  if (comp.source === "AI 生成" || comp.generated?.inputs?.assisted) return "AI 生成";
  if (isSystemComponent(comp)) return "—";
  if (comp.renderer === "custom") return "自定义代码";
  return comp.generated?.inputs?.shape || comp.renderer === "builtin" || libIsComposite(comp) ? "可视化配置" : "—";
}

const libSource = comp => isSystemComponent(comp) ? "系统" : "自定义";

// AI 使用方式：开了群体回显的内容固化，其余由 AI 填写
const libIsFixed = (comp) => !!comp?.echo?.on;
const libAiMode = (comp, full = false) => (libIsFixed(comp) ? "内容固化" : full ? "AI 填写内容" : "AI 填写");

// token 占用粗估：固定开销 20 +（意图描述、填参要求、示例问法的字数）× 0.6 + 待填字段数 × 10，取整到十位。
// 内容固化的组件模型不传参，不算填参要求和字段。只看组件自己的数据，同一个组件每次算出来一样。
function libTokens(comp) {
  if (!comp) return 0;
  const fixed = libIsFixed(comp);
  const text = [comp.intent, fixed ? "" : comp.guide, ...(comp.examples || [])].filter(Boolean).join("");
  const fields = fixed ? 0 : Object.keys(comp.params_schema?.properties || {}).length;
  return Math.round((20 + text.length * 0.6 + fields * 10) / 10) * 10;
}

// 候选：当前产品生效中的组件
const libCandidates = (components) => (components || []).filter((c) => pn(c) && Nt(c));
function libUsage(components) {
  const list = libCandidates(components);
  return { productId: ie.id, used: list.reduce((sum, c) => sum + libTokens(c), 0), budget: LIB_TOKEN_BUDGET, count: list.length };
}
function libSaveUsage(usage) {
  try {
    localStorage.setItem(LIB_TOKEN_KEY, JSON.stringify(usage));
  } catch {}
  return usage;
}
const libBudgetEl = e("span.lib-budget", { role: "status" });
function libPaintUsage(usage) {
  const over = usage.used - usage.budget;
  _(
    libBudgetEl,
    `候选 ${usage.count} 个`,
    e("i", { "aria-hidden": "true" }, "·"),
    `约 ${libNum(usage.used)} / ${libNum(usage.budget)} tokens`,
    over > 0 ? e("b", {}, `已超出 ${libNum(over)} tokens`) : null,
  );
  libBudgetEl.classList.toggle("over", over > 0);
  return usage;
}

// 启用前算一遍：这次启用后，当前产品的候选会占多少。
// items：[{ comp, here, replaces }]。here = 明确在当前产品启用；replaces = 这次启用要替换掉的组件 ID（编辑草稿、改动审核）。
function libBudgetPlan(all, items) {
  const current = libCandidates(all);
  const byId = new Map((all || []).map((c) => [c.id, c]));
  const inNow = new Set(current.map((c) => c.id));
  const used = current.reduce((sum, c) => sum + libTokens(c), 0);
  const joins = (c) => pn(c) && Nt({ ...c, status: "active" });
  let add = 0;
  for (const { comp, here = false, replaces = null } of items) {
    if (replaces) {
      const old = byId.get(replaces);
      if (!old) continue;
      if (inNow.has(old.id)) add += libTokens(comp) - libTokens(old);
      else if (old.status === "offline" && joins(old)) add += libTokens(comp);
      continue;
    }
    if (inNow.has(comp.id)) continue;
    if (here || joins(comp)) add += libTokens(comp);
  }
  return { used, add, total: used + add, over: used + add - LIB_TOKEN_BUDGET };
}
// 超出预算时抛错，由调用处现有的报错提示显示
async function libBudgetCheck(items) {
  const all = (await N("/api/v2/components")).components;
  const plan = libBudgetPlan(all, items);
  if (plan.over <= 0) return;
  const what = items.length === 1 ? `「${items[0].comp.name}」` : `选中的 ${items.length} 个组件`;
  throw new Error(
    `${what}启用后候选占用约 ${libNum(plan.total)} / ${libNum(LIB_TOKEN_BUDGET)} tokens，超出 ${libNum(plan.over)} tokens。先关闭其他组件再启用。`,
  );
}
// 超出预算时直接提示，返回 false
async function libBudgetOk(items) {
  try {
    await libBudgetCheck(items);
    return true;
  } catch (err) {
    F(err.message, { error: true });
    return false;
  }
}
// 草稿箱里的一项 → 预算检查用的条目
const libDraftItem = (item, comp = item.c) =>
  ft(item)
    ? { comp: { ...comp, ...(item.r.after || {}), id: comp.id, name: comp.name }, replaces: comp.id }
    : { comp, replaces: comp.edit_of || comp.generated?.edit_of || null };

/* ---------------- 组件详情 ---------------- */

const LIB_LEVEL_CLASS = { "自由生成": "free", 受限生成: "limit", 固定赋值: "fixed", 禁止使用: "runtime" };
const libLevel = (name) => e("span.lib-lv." + (LIB_LEVEL_CLASS[name] || "fixed"), {}, name);
const libUnset = (text = "未填写") => e("span.lib-unset", {}, text);
const libTypeText = (def) =>
  !def ? "" : def.type === "array" ? `数组${def.items?.type ? " · " + (Un[def.items.type] || def.items.type) : ""}` : Un[def.type] || def.type || "";

// 取值范围：可选值、长度、项数、数值区间
function libRange(def = {}) {
  const span = (min, max, unit) =>
    min != null && max != null ? (min === max ? `${min}${unit}` : `${min}–${max}${unit}`) : max != null ? `≤ ${max}${unit}` : min != null ? `≥ ${min}${unit}` : "";
  return [
    def.enum ? `可选 ${def.enum.join(" / ")}` : "",
    span(def.minLength || null, def.maxLength ?? null, " 字"),
    span(def.minItems || null, def.maxItems ?? null, " 项"),
    span(def.minimum ?? null, def.maximum ?? null, ""),
    def.type === "array" && def.items?.maxLength ? `每项 ≤ ${def.items.maxLength} 字` : "",
  ]
    .filter(Boolean)
    .join("，");
}
function libValueText(value) {
  if (value == null || value === "") return "";
  if (typeof value === "boolean") return value ? "是" : "否";
  if (Array.isArray(value))
    return value.map((x) => (x && typeof x === "object" ? x.label || x.title || x.name || JSON.stringify(x) : String(x))).join("、");
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

const LIB_ACCESS_LEVEL = { allow: "自由生成", restrict: "受限生成", fixed: "固定赋值", runtime: "禁止使用" };
// 待填字段：有取值限制的是「限定范围」，没有的是「AI 生成」；内容固化的组件全部是「固定内容」；按钮文案是「固定内容」
function libParamRows(comp) {
  const schema = comp.params_schema || {};
  const required = new Set(schema.required || []);
  const fixed = libIsFixed(comp);
  const rows = Object.entries(schema.properties || {}).map(([key, def]) => {
    // 编辑页存过AI 权限的，用存的 AI 权限（x-ai-access）；固定内容的值在 const 里
    const saved = LIB_ACCESS_LEVEL[def["x-ai-access"]];
    const range = fixed
      ? libValueText(comp.echo?.params?.[key])
      : saved === "固定赋值"
        ? libValueText(def.const)
        : saved === "禁止使用"
          ? ""
          : libRange(def);
    return {
      key,
      type: libTypeText(def) || "任意",
      req: required.has(key),
      level: fixed ? "固定赋值" : saved || (range ? "受限生成" : "自由生成"),
      range: range || (fixed || saved === "固定赋值" ? "未设置" : ""),
      desc: def.description || def.title || "",
    };
  });
  if (comp.kind !== "display") {
    for (const [name, label] of [
      ["submit", "主按钮文案"],
      ["skip", "次按钮文案"],
    ])
      if (comp.texts?.[name]) rows.push({ label, type: "文本", req: null, level: "固定赋值", range: comp.texts[name], desc: "" });
  }
  return rows;
}
function libParamTable(comp) {
  const rows = libParamRows(comp);
  if (!rows.length) return e("div.lib-grey", {}, "没有待填字段");
  // 2026-12-10 交互稿 K3：四列（字段 / 取值方式 / 取值 / 必填），类型和说明并进字段格
  const cols = [
    { label: "字段", render: (r) => e("div.lib-fcell", {}, [r.key ? e("span.mono", {}, r.key) : e("b", {}, r.label), e("small", {}, [r.key && r.label && r.label !== r.key ? r.label : null, r.type, r.desc].filter(Boolean).join(" · "))]) },
    { label: "AI 权限", nowrap: true, render: (r) => libLevel(r.level) },
    { label: "取值", cls: "t2", render: (r) => r.range || (r.level === "自由生成" ? e("span.muted", {}, "由模型生成") : Zi()) },
    { label: "必填", nowrap: true, render: (r) => (r.req == null ? Zi() : r.req ? "是" : e("span.muted", {}, "否")) },
  ];
  return e("div.lib-mt", {}, Tn(cols, rows, { dense: true }));
}

// 回传字段：类型、必填从回传定义里取，取不到显示「—」
function libReturnRows(comp) {
  const schema = comp.values_schema || {};
  const props = schema.properties || {};
  const required = new Set(schema.required || []);
  const collect = comp.collect || [];
  const descOf = (text, def) => [text, def ? libRange(def) : ""].filter(Boolean).join("，");
  if (collect.length)
    return collect.map((f) => ({
      key: f.key,
      type: libTypeText(props[f.key]),
      req: props[f.key] ? required.has(f.key) : null,
      desc: descOf(f.desc || props[f.key]?.title || "", props[f.key]),
    }));
  return Object.entries(props).map(([key, def]) => ({ key, type: libTypeText(def), req: required.has(key), desc: descOf(def.description || def.title || "", def) }));
}
function libReturnTable(comp) {
  const rows = libReturnRows(comp);
  if (!rows.length) return e("div.lib-grey", {}, comp.kind === "display" ? "展示类组件没有回传字段" : "没有回传字段");
  return e(
    "div.lib-mt",
    {},
    Tn(
      [
        { label: "字段", nowrap: true, render: (r) => e("span.mono", {}, r.key) },
        { label: "类型", nowrap: true, render: (r) => r.type || Zi() },
        { label: "必填", nowrap: true, render: (r) => (r.req == null ? Zi() : r.req ? "是" : e("span.muted", {}, "否")) },
        { label: "说明", render: (r) => r.desc || Zi() },
      ],
      rows,
      { dense: true },
    ),
  );
}

// 只读表格：除第一列外可以换行；off 的行置灰
function libPlainTable(heads, rows) {
  return e("table.lib-ftab.ro.lib-wrap", {}, [
    e(
      "thead",
      {},
      e(
        "tr",
        {},
        heads.map((h) => e("th", {}, h)),
      ),
    ),
    e(
      "tbody",
      {},
      rows.map((row) =>
        e(
          "tr" + (row.off ? ".off" : ""),
          {},
          row.cells.map((cell, idx) => e(idx === 0 || row.nowrap?.includes(idx) ? "td.nw" : "td", {}, cell)),
        ),
      ),
    ),
  ]);
}

// 动作：内置的提交、跳过，加上卡片里的链接和绑定的业务动作
const libFirstLink = (sample) => JSON.stringify(sample || {}).match(/https:\/\/[^"\\]+/)?.[0] || "";
function libActionRows(comp, tools = [], sample = null) {
  const code = (id) => e("code.lib-act", {}, id);
  const actions = comp.actions || [];
  const rows = [];
  // 内置动作的名称短，整格不换行；绑定的业务动作名称可能长，允许换行
  const builtin = (...cells) => rows.push({ cells, nowrap: [1, 2, 3] });
  const bound = (...cells) => rows.push({ cells, nowrap: [2, 3] });
  if (comp.kind !== "display") {
    builtin(`主按钮「${comp.texts?.submit || "提交"}」`, ["提交", code("submit")], "内置", "否", "卡片变为已提交，并以用户身份在对话里发出所选内容，回答模型按这句话重新判断意图");
    builtin(`次按钮「${comp.texts?.skip || "跳过"}」`, ["跳过", code("skip")], "内置", "否", "卡片收起，并以用户身份发出「跳过」，回答模型继续用文字回答");
  }
  if (actions.includes("link")) {
    const url = libFirstLink(sample);
    builtin(
      "卡片里的链接",
      ["打开链接", code("link")],
      "页面跳转",
      "否",
      url ? ["新窗口打开 ", e("span.mono", { style: "word-break:break-all" }, url)] : "新窗口打开 https 链接",
    );
  }
  // 内置单组件模板（builtin）在新增页绑定的动作
  if (comp.renderer === "builtin" && comp.builtin_action?.id) {
    const act = comp.builtin_action;
    const known = window.SiaActions?.get?.(act.id) || null;
    bound(
      "组件里的按钮",
      [known?.name || act.name || act.id, code(act.id)],
      window.SiaActions?.typeLabel?.(act.type) || act.type,
      known?.confirm || act.confirm ? "是" : "否",
      act.type === "reply" ? `回写「${act.target || ""}」` : act.target || "—",
    );
  }
  if (tools.length) {
    for (const tool of tools) {
      const known = window.SiaActions?.get?.(tool.name) || null; // 授权动作清单里登记过的，用清单里的名称、类型和二次确认
      bound(
        `按钮「${tool.label || tool.name}」`,
        [known?.name || tool.label || tool.name, code(tool.name)],
        known ? window.SiaActions.typeLabel(known.type) : "调用业务接口",
        known?.confirm || tool.confirm ? "是" : "否",
        tool.description || known?.note || tool.url || "—",
      );
    }
  } else if (actions.includes("tool")) {
    bound("业务操作按钮", libUnset("未绑定"), "调用业务接口", "—", "绑定动作后，用户点击按钮触发");
  }
  return rows;
}
function libActionTable(comp, tools, sample) {
  const rows = libActionRows(comp, tools, sample);
  if (!rows.length) return e("div.lib-grey", {}, "展示类组件没有动作");
  return libPlainTable(["界面元素", "动作", "类型", "二次确认", "做什么"], rows);
}

// 监测画像：纯展示 → 纯展示；有动作、没有回传字段 → 仅看点击；有回传字段 → 看回收
function libProfile(comp, tools = []) {
  if (libReturnRows(comp).length) return ["看回收", "有回传字段"];
  if (libActionRows(comp, tools).length) return ["仅看点击", "有动作，没有回传字段"];
  return ["纯展示", "没有动作，也没有回传字段"];
}

// 埋点：和智能组件分析用同一套事件
const LIB_EVENTS = [
  ["渲染", "card_render", "组件包收到组件调用", "参数校验是否通过、是否降级", "all"],
  ["曝光", "card_shown", "卡片可见面积 ≥ 50% 且停留 ≥ 1 秒", "—", "all"],
  ["首次交互", "card_interact", "第一次点选或输入", "字段名", "interactive"],
  ["提交", "card_submit", "点主按钮", "提交的字段名（不含值）", "interactive"],
  ["跳过", "card_skip", "点次按钮", "—", "interactive"],
  ["修改", "card_edit", "提交后再次修改", "改了哪些字段", "interactive"],
  ["动作结果", "card_action_result", "接入方回报动作执行结果", "动作标识、状态码", "action"],
];
function libTrackBlock(comp, tools = []) {
  const interactive = comp.kind !== "display";
  const bound = tools.length > 0 || (comp.actions || []).some((a) => a === "link" || a === "tool");
  const applies = { all: true, interactive, action: bound };
  const [profile, basis] = libProfile(comp, tools);
  return e("div", {}, [
    e("dl.kv.lib-kvw.lib-mb3", {}, [e("dt", {}, "监测画像"), e("dd", {}, [e("span.tag.b", {}, profile), e("span.lib-kvnote", {}, basis)])]),
    libPlainTable(
      ["事件", "事件名", "什么时候记", "额外字段"],
      LIB_EVENTS.map(([name, id, when, extra, scope]) => ({
        off: !applies[scope],
        nowrap: [1],
        cells: [applies[scope] ? name : [name, e("span.lib-na", {}, "不上报")], e("code.lib-act", {}, id), when, extra],
      })),
    ),
  ]);
}

// 结构：组合组件的子组件构成
// 内置组件库不展示的分组（布局、导航）里的组件，没有详情页可跳
const LIB_HIDDEN_ATOMS = new Set(["basic.grid", "basic.steps"]);
function libStructure(comp) {
  const spec = COMPOSITE_RENDERER_SPEC[comp.renderer];
  if (!spec) return null;
  return [
    e("div.lib-subh", {}, `子组件 · ${spec.atoms.length} 种`),
    libPlainTable(
      ["子组件", "基础组件"],
      spec.atoms.map(([label, id]) => ({ cells: [label, LIB_HIDDEN_ATOMS.has(id) ? e("span.mono.t2", { title: "布局、导航类组件不在内置组件库里展示" }, id) : e("a.mono", { href: "#/builtin/" + id, style: "color:var(--blue-a)" }, id)] })),
    ),
  ];
}
const libStructureNote = (comp) => {
  const spec = COMPOSITE_RENDERER_SPEC[comp.renderer];
  const name = spec && LIB_COMPOSITE_NAMES[spec.tpl];
  return name ? `内置组合「${name}」` : "";
};

// 样式权限：组件自己覆盖的样式是固定内容，其余跟随风格主题
function libStyleLevels(comp) {
  const style = comp.style || {};
  const keys = Object.keys(style);
  const head = e("div.lib-subh", {}, "样式权限");
  if (!keys.length) return e("div.lib-stlv", {}, [head, e("div.sm.t2", {}, "样式跟随风格主题")]);
  const names = Object.fromEntries(Qt.flatMap(([, list]) => list.map(([key, label]) => [key, label])));
  Object.assign(names, { radius: "圆角", shadow: "阴影", shadow_custom: "阴影", pad: "内边距", font: "字体", weight: "正文字重", font_size: "字号" });
  const nameOf = (key) => names[key] || (/^chart_\d+$/.test(key) ? `图表色 · 序列 ${key.slice(6)}` : key);
  const valueOf = (key, value) => {
    if (typeof value === "string" && /^#[0-9a-fA-F]{3,8}$/.test(value)) return e("span.lib-swv", {}, [e("i", { style: `background:${value}` }), value.toUpperCase()]);
    if (key === "radius" || key === "font_size") return `${value}px`;
    if (key === "pad") return Ft.find((p) => p[0] === value)?.[1] || `${value}px`;
    if (key === "shadow") return zi[value]?.[0] || String(value);
    if (key === "font") return rt.find((f) => f[0] === value)?.[1] || String(value);
    return typeof value === "object" ? JSON.stringify(value) : String(value);
  };
  return e("div.lib-stlv", {}, [
    head,
    libPlainTable(
      ["参数", "AI 权限", "取值范围"],
      keys.map((key) => ({ nowrap: [1], cells: [nameOf(key), libLevel("固定赋值"), valueOf(key, style[key])] })),
    ),
    e("div.help", { style: "margin-top:6px" }, "其余样式跟随风格主题"),
  ]);
}
/* ---------------- 组件编辑（2026-12-09） ----------------
 * 「编辑」打开和新增相同的分步页面：组合组件 → 新增组合组件页，单组件 → 新增单组件页，地址带 ?edit=<组件 ID>。
 * 已有编辑中的草稿时，接着改那份草稿。草稿的详情按组件详情显示，不再进旧的编辑器。 */
function libEditUrl(comp, mode = "edit") {
  const page = libIsComposite(comp) ? "composite-component-create-design" : "single-component-create-design";
  return `./${page}/?${mode}=${encodeURIComponent(comp.id)}`;
}
const systemEditHint = "系统组件不可编辑，可复制后编辑";
function libOpenEdit(comp) {
  if (isSystemComponent(comp)) return F(systemEditHint);
  location.href = libEditUrl(comp.status !== "draft" && comp.editing_draft ? { ...comp, id: comp.editing_draft } : comp);
}
// 旧的编辑地址 #/library/c/<id>/edit：转到新的编辑页
async function libRedirectEdit(id) {
  let comp = null;
  try {
    comp = (await N("/api/v2/components/" + encodeURIComponent(id))).component;
  } catch {}
  if (isSystemComponent(comp)) return Ja("#/library/c/" + encodeURIComponent(id));
  location.replace(libEditUrl(comp && comp.status !== "draft" && comp.editing_draft ? { ...comp, id: comp.editing_draft } : comp || { id }));
}
// 草稿详情的面包屑：编辑草稿挂在原组件下面，其余挂在草稿箱下面
function libDraftCrumbs(comp, all = []) {
  const base = comp.edit_of ? all.find((c) => c.id === comp.edit_of) : null;
  return [["组件库", "#/library"], comp.edit_of ? [base?.name || comp.name, "#/library/c/" + comp.edit_of] : ["草稿箱", "#/library/drafts"], comp.name];
}
// 草稿详情的页头按钮：编辑、启用、删除（编辑草稿是「放弃编辑」）
function libDraftActions(comp, refresh, all = []) {
  const reviewing = !!comp.reviewing;
  const tip = (node, text) => (text ? e("span.lib-gate", { "data-tip": text, tabindex: 0 }, node) : node);
  const editing = !!comp.edit_of;
  return [
    tip(
      e("button.btn", { type: "button", disabled: reviewing || isSystemComponent(comp), onclick: () => libOpenEdit(comp) }, [w("edit"), "编辑"]),
      isSystemComponent(comp) ? systemEditHint : reviewing ? "在审核中，审核完再改" : "",
    ),
    tip(
      e("button.btn.p", { type: "button", disabled: reviewing, onclick: (ev) => libPublishDraft(ev.currentTarget, comp) }, [w("online"), "启用"]),
      reviewing ? "在审核中" : "",
    ),
    isSystemComponent(comp) ? null : e("button.btn.lib-del", { type: "button", onclick: (ev) => libDropDraft(ev.currentTarget, comp, all) }, [w("trash"), editing ? "放弃编辑" : "删除"]),
  ];
}
async function libPublishDraft(button, comp) {
  if (!(await libBudgetOk([{ comp, replaces: comp.edit_of || null }]))) return;
  const res = await ht({
    title: `启用「${comp.name}」？`,
    okText: "启用",
    body: e(
      "p.lib-p",
      {},
      comp.edit_of
        ? da(comp.name)
        : comp.group
          ? `启用后，在「${comp.group_name || "这个产品"}」里马上可用。`
          : "启用后，模型可在当前产品中调用此组件。其他产品的状态不变。",
    ),
    onOk: () => hn({ c: comp }, comp.updated_at).then((id) => ({ id })),
  });
  if (!res?.id) return;
  F(comp.edit_of ? "已启用新版本" : `已启用，组件 ID ${res.id}`);
  Be("library/c/" + res.id);
}
async function libDropDraft(button, comp, all = []) {
  const editing = !!comp.edit_of;
  const base = editing ? all.find((c) => c.id === comp.edit_of) : null;
  const ok = await Fe(
    editing ? "放弃这次编辑？" : `删除草稿「${comp.name}」？`,
    editing ? `编辑中的草稿会删除，「${base?.name || comp.name}」保持 v${base?.current ?? ""} 不变。` : "草稿和版本记录一起删除，不能恢复。",
    { okText: editing ? "放弃编辑" : "删除草稿", cancelText: editing ? "继续编辑" : "取消", danger: true },
  );
  if (!ok) return;
  await Ee(button, async () => {
    try {
      await N(`/api/v2/components/${he(comp.id)}`, { method: "DELETE" });
      F(editing ? "已放弃编辑" : "草稿已删除");
      Be(editing ? "library/c/" + comp.edit_of : "library/drafts");
    } catch (err) {
      F(err.message, { error: true });
    }
  });
}

function componentCreateButton({buttonClass = "btn.p", panelId = "lib-create-panel"} = {}) {
  const trigger = e("button." + buttonClass, {
    type:"button", "aria-haspopup":"dialog", "aria-controls":panelId
  }, [w("plus"), "新增组件"]);
  const title = e("h2", {id:panelId+"-title"}, "新增组件");
  const body = e("div.create-choices");
  const panel = e("dialog.lib-create-dialog", {id:panelId, "aria-labelledby":title.id}, [
    e("div.create-head", {}, [title, e("button", {type:"button", "aria-label":"关闭", onclick:()=>panel.close()}, w("x"))]),
    body
  ]);
  const single = "./single-component-create-design/";
  function showChoices() {
    title.textContent="新增组件";
    const choices = [
      ["box","从基础组件构建","选择按钮、输入框、图表等基础控件，配置样式、参数和交互。","#/builtin/pick/new"],
      ["layers","自由组合搭建","从空白画布开始，添加多个组件，编排布局和交互逻辑。","./composite-component-create-design/?source=free"],
      ["code","自定义代码","编写 HTML、CSS 和 JavaScript，实现自定义组件。",single+"?source=custom"],
    ];
    body.replaceChildren(...choices.map(([icon,label,description,href])=>
      e("a.create-choice", {href,onclick:()=>panel.close()},[
        e("span.create-symbol",{},w(icon)),
        e("span",{},[e("strong",{},label),e("small",{},description)]),w("right")
      ])));
  }
  panel.onclick=ev=>{
    if(ev.target!==panel)return;
    const r=panel.getBoundingClientRect();
    if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)panel.close();
  };
  trigger.onclick=()=>{showChoices();panel.showModal()};
  return e("div.lib-create",{},[trigger,panel]);
}
async function er(t,a){const[n="",r,i]=a,d=e("div.page");if(t.append(d),n==="c"&&r)return i==="edit"?libRedirectEdit(r):Ai(d,r);if(n==="common"||n==="new"){Ja("#/library");return}if(["candidates","reviews","review"].includes(n)){Ja("#/library/drafts");return}if(n==="offline"){Ja("#/library");return}const o=[["","全部组件"],["drafts","\u8349\u7A3F\u7BB1"]],s=e("div"),c=e("div.lib-tabsticky"),b=e("div",{},Tt(4));_(d,kt("交互组件","管理当前产品的交互组件。模型只会调用已启用的组件。",[componentCreateButton()],null,[],An()),c,b);const f=p=>_(c,e("div.lib-tabrow",{},[ri(o.map(([E,T])=>[E,T,p?.[E]||null]),n,E=>Be("library"+(E?"/"+E:"")))]));f();try{await pt()}catch{ie={id:"assistant",kind:"assistant",products:[],product:null,scope:null}}const j=async p=>{try{await pt(p)}catch(E){F(E.message,{error:!0});return}d.remove(),er(t,a)};let D=N("/api/v2/components");yt=(p=N("/api/v2/components"))=>Promise.all([p,N("/api/v2/candidates").catch(()=>({candidates:[]})),N("/api/v2/reviews").catch(()=>({reviews:[]})),N("/api/v2/themes").catch(()=>({themes:[]})),N("/api/v2/bootstrap").catch(()=>({}))]).then(([E,T,H,K,A])=>{const ce=new Map(T.candidates.filter(C=>C.type==="gap").map(C=>[C.key,C])),ve=new Map(E.components.map(C=>[C.id,C])),O=C=>ce.get(C?.generated?.from),h=H.reviews.filter(C=>C.status==="pending"&&ve.has(C.component_id)&&cn(ve.get(C.component_id),O(ve.get(C.component_id)))),J=E.components.filter(C=>C.status==="draft"&&!C.reviewing&&cn(C,O(C)));libPaintUsage(libSaveUsage(libUsage(E.components))),f({"":E.components.filter(C=>pn(C)&&["active","offline"].includes(C.status)).length,drafts:J.length+h.length})}).catch(()=>{}),yt(D);const R={"":(p,E)=>oa(p,E,"active"),offline:(p,E)=>oa(p,E,"offline"),drafts:p=>un(p,"draft")}[n];if(!R){_(b,e("div.card",{},At("\u8FD9\u4E2A\u9875\u7B7E\u4E0D\u5B58\u5728",null,e("button.btn",{onclick:()=>Be("library")},"回到全部组件"),"help")));return}await R(b,D)}const Yn=t=>{const a=String(t||""),n=r=>[...a.matchAll(r)].map(i=>i[1].trim()).join(`

`);return{css:n(/<style[^>]*>([\s\S]*?)<\/style>/gi),js:n(/<script[^>]*>([\s\S]*?)<\/script>/gi),html:a.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi,"").trim()}},an=({css:t="",html:a="",js:n=""})=>`<style>
${t}
</style>
${a}
<script>
${n}
<\/script>`,Gn=(t,a)=>e("div.lib-cpw",{},[t,e("button.ib.s.lib-cpb",{type:"button","aria-label":`\u590D\u5236 ${a}`,"data-tip":`\u590D\u5236 ${a}`,onclick:()=>t.value.trim()?Fi(t.value):F(`${a} \u662F\u7A7A\u7684`)},w("copy"))]);function rn(t,a=null){let n=0;const r=e("div.lib-ctabs",{role:"tablist","aria-label":"\u4EE3\u7801"}),i=e("div.lib-cbody"),d=e("button.ib.s.lib-ccp",{type:"button","aria-label":"\u590D\u5236\u4EE3\u7801","data-tip":"\u590D\u5236",onclick:()=>{const b=t[n];b.el.value.trim()?Fi(b.el.value):F(`${b.label} \u662F\u7A7A\u7684`)}},w("copy")),o=()=>{_(r,t.map((b,v)=>e("button.lib-ctab"+(v===n?".on":""),{type:"button",role:"tab","aria-selected":String(v===n),onclick:()=>{n=v,o()}},b.label))),t.forEach((b,v)=>{b.el.hidden=v!==n})};i.append(...t.map(b=>b.el)),o();const s=a?e("button.ib.s.lib-crun",{type:"button","aria-label":"\u8FD0\u884C","data-tip":"\u8FD0\u884C",onclick:b=>a(b.currentTarget)},w("play")):null,c=e("div.lib-cbox",{},[e("div.lib-chead",{},[r,s,d]),i]);return c.runBtn=s,c.show=b=>{const v=t.findIndex(f=>f.key===b);v>=0&&v!==n&&(n=v,o())},c}function tr(t,a=!0,n=null,r=null){const i=(s,c,b,v)=>{const f=e("textarea.in.lib-code",{rows:b,spellcheck:"false",disabled:!a,placeholder:v,"aria-label":c});return[s,c,f]},d=[i("css","CSS",16,".card { padding: 16px; }"),i("js","JS",16,"\u7528 CMP.params \u62FF\u5230\u5F85\u586B\u5B57\u6BB5\uFF0CCMP.submit(values) \u63D0\u4EA4"),i("html","HTML\uFF08\u9009\u586B\uFF09",16,'<div id="root"></div>')],o=()=>{const s=Yn(t.value);for(const[c,,b]of d)b.value=s[c]};for(const[,,s]of d)s.addEventListener("input",()=>{t.value=an(Object.fromEntries(d.map(([c,,b])=>[c,b.value]))),t.dispatchEvent(new Event("input",{bubbles:!0}))});return o(),n?.push(o),rn(d.map(([s,c,b])=>({key:s,label:c,el:b})),r)}function Qn(t){const a=()=>{const n=[...t.children];for(const s of n)s.style.zoom="";const r=getComputedStyle(t),i=parseFloat(r.paddingTop)+parseFloat(r.paddingBottom),d=t.clientHeight-i,o=t.scrollHeight-i;if(d>60&&o>d+1){const s=Math.max(.4,d/o).toFixed(3);for(const c of n)c.style.zoom=s}};!t._fit&&"ResizeObserver"in window&&(t._fit=new ResizeObserver(()=>a()),t._fit.observe(t)),requestAnimationFrame(a)}const Xn=t=>[t.intent||t.description||"",t.guide?`
\u8C03\u7528\u8BF4\u660E\uFF1A
${t.guide}`:"",(t.keywords||[]).length?`
\u5173\u952E\u8BCD\uFF1A${t.keywords.join("\u3001")}`:"",(t.examples||[]).length?`
\u793A\u4F8B\u95EE\u6CD5\uFF1A
${t.examples.map(a=>`- ${a}`).join(`
`)}`:""].filter(Boolean).join(`
`).trim(),Zn=t=>`/* \u5E73\u53F0\u6A21\u677F\u300C${t}\u300D\u7684\u6837\u5F0F\u8DDF\u968F\u98CE\u683C\u4E3B\u9898\u3002
   \u8FD9\u91CC\u5199\u7684\u89C4\u5219\u53EA\u4F5C\u7528\u4E8E\u8FD9\u5F20\u5361\u7247\uFF0C\u4F1A\u8986\u76D6\u6A21\u677F\u6837\u5F0F\u3002
   \u5E38\u7528\u9009\u62E9\u5668\uFF1A.cmp \u5361\u7247  .ct \u6807\u9898  .cd \u8BF4\u660E  .opt \u9009\u9879  .btn.p \u4E3B\u6309\u94AE */
`,ea=t=>`// \u5E73\u53F0\u6A21\u677F\u300C${t}\u300D\u7531\u5E73\u53F0\u6E32\u67D3\uFF0C\u6E32\u67D3\u5B8C\u6210\u540E\u6267\u884C\u8FD9\u91CC\u7684\u811A\u672C\u3002
// CMP.el \u5361\u7247\u6839\u8282\u70B9\uFF0CCMP.params \u53C2\u6570\uFF0CCMP.readonly \u662F\u5426\u53EA\u8BFB
`;function ir(t,a,n,r,i=null,d=null){if(!t&&i)return rn([{key:"css",label:"CSS",el:i.css},{key:"js",label:"JS",el:i.js}],d);const o=(j,D,R)=>e("textarea.in.lib-code",{rows:D,spellcheck:"false","aria-label":j,placeholder:R,disabled:!a||!t});if(!t){const j=D=>{D.preventDefault(),D.currentTarget.closest(".page")?.querySelectorAll(".lib-etabs [role=tab]")[1]?.click()};return e("div",{},{css:e("div.lib-tplnote",{},[e("span.tag.b",{},"\u8DDF\u968F\u4E3B\u9898"),e("span",{},`\u5E73\u53F0\u6A21\u677F\u7EC4\u4EF6\uFF08${r}\uFF09\u7684\u6837\u5F0F\u8DDF\u968F\u98CE\u683C\u4E3B\u9898\uFF0C\u5728\u300C\u89C6\u89C9\u6837\u5F0F\u300D\u91CC\u8C03\u6574\u3002`),e("button.lnk",{type:"button",onclick:j},"\u53BB\u89C6\u89C9\u6837\u5F0F")]),js:e("div.lib-tplnote",{},[e("span.tag",{},"\u5E73\u53F0\u6E32\u67D3"),e("span",{},`\u5E73\u53F0\u6A21\u677F\u7EC4\u4EF6\uFF08${r}\uFF09\u7531\u5E73\u53F0\u6E32\u67D3\uFF0C\u6CA1\u6709\u81EA\u5B9A\u4E49\u811A\u672C\u3002`)])}.css)}const s=o("CSS",18,".card { padding: 16px; }"),c=o("JS",18,"\u7528 CMP.params \u62FF\u53C2\u6570\uFF0CCMP.submit(values) \u63D0\u4EA4");let b="";const v=()=>{const j=Yn(t.value);s.value=j.css,c.value=j.js,b=j.html},f=()=>{t.value=an({css:s.value,html:b,js:c.value}),t.dispatchEvent(new Event("input",{bubbles:!0}))};return s.addEventListener("input",f),c.addEventListener("input",f),v(),n?.push(v),rn([{key:"css",label:"CSS",el:s},{key:"js",label:"JS",el:c}],d)}async function nr(t){_(t,kt("\u901A\u7528\u7EC4\u4EF6",null,[],Vt([["\u7EC4\u4EF6\u5E93","#/library"],"\u901A\u7528\u7EC4\u4EF6"])),Tt(3));let a=[],n=[];try{[a,n]=await Promise.all([N("/api/v2/components").then(s=>s.components),N("/api/v2/products").then(s=>s.products)])}catch(s){_(t,kt("\u901A\u7528\u7EC4\u4EF6",null,[],Vt([["\u7EC4\u4EF6\u5E93","#/library"],"\u901A\u7528\u7EC4\u4EF6"])),ai(s.message));return}const r=a.filter(s=>!s.group&&s.status==="active"),i=(s,c)=>{const b=c.scope||{};return(!!b.auto_new||(b.known||[]).includes(s.id))&&!(b.disabled||[]).includes(s.id)},d=n.length+1,o=[["layers","\u6240\u6709\u4EA7\u54C1\u90FD\u80FD\u7528","\u901A\u7528\u7EC4\u4EF6\u4E0D\u5C5E\u4E8E\u67D0\u4E2A\u4EA7\u54C1\uFF0C\u63A5\u5165\u7684\u4EA7\u54C1\u90FD\u53EF\u4EE5\u8C03\u7528\u3002"],["online","\u6309\u4EA7\u54C1启用\u548C关闭","\u5728\u7EC4\u4EF6\u5E93\u91CC\u5207\u5230\u67D0\u4E2A\u4EA7\u54C1\uFF0C启用\u6216关闭\u53EA\u5F71\u54CD\u8FD9\u4E2A\u4EA7\u54C1\u3002"],["refresh","\u65B0\u7EC4\u4EF6\u6309\u4EA7\u54C1启用","\u65B0启用\u7684\u901A\u7528\u7EC4\u4EF6\u4F1A\u51FA\u73B0\u5728\u5404\u4EA7\u54C1\u7684\u7EC4\u4EF6\u5E93\u91CC\uFF0C\u6BCF\u4E2A\u4EA7\u54C1\u6309\u9700启用\u6216关闭\u3002"]];_(t,kt("\u901A\u7528\u7EC4\u4EF6",null,[],Vt([["\u7EC4\u4EF6\u5E93","#/library"],"\u901A\u7528\u7EC4\u4EF6"])),e("div.lib-cg-pts",{},o.map(([s,c,b])=>e("div.card.lib-cg-pt",{},[e("span.lib-cg-ic",{},w(s)),e("b",{},c),e("p",{},b)]))),e("div.lib-cg-h",{},[e("h3",{},"\u73B0\u6709\u901A\u7528\u7EC4\u4EF6"),e("span.muted",{},`${r.length} \u4E2A`)]),r.length?sn(r.map(s=>{const c=1+n.filter(b=>i(s,b)).length;return{key:s.id,id:s.id,name:s.name,desc:s.description||s.intent,comp:s,thumb:on(s,"cg-"+s.id),status:e("span.sm.muted",{},`${c} / ${d} \u4E2A\u4EA7\u54C1启用`),type:ln(s),tags:compositeRowTags(s),version:dn(s),updated:Hn(s.updated_at),onOpen:()=>Be("library/c/"+s.id)}}),{statusLabel:"启用\u4EA7\u54C1",hideScope:!0,foot:`\u5171 ${r.length} \u4E2A\u901A\u7528\u7EC4\u4EF6`}):e("div.card",{},At("\u8FD8\u6CA1\u6709\u901A\u7528\u7EC4\u4EF6","",null,"layers")))}const ui=new Map;let Bi=null;function on(t,a=t.id){const n=`${a}|${t.current||""}|${t.updated_at||""}|${t.renderer}`,r=ui.get(n);if(r)return r;const i=e("div.lib-dc-th",{"aria-hidden":"true",inert:!0});return(t.renderer==="custom"?!t.code:!t.sample)?i.append(e("div.lib-dc-ph",{},[w("layers"),e("span",{},"\u6CA1\u6709\u793A\u4F8B\u53C2\u6570")])):(i.classList.add("lazy"),i._render=()=>{i.classList.remove("lazy");const d=t.kind||(li.has(t.renderer)?"display":"interactive");try{i.classList.add("r-"+t.renderer),i.append(e("div.inner",{},qt({id:"thumb-"+a,component_id:t.id,component_name:t.name,renderer:t.renderer,kind:d,params:t.renderer==="custom"?t.sample||ci(t):rr(t.renderer,t.sample||ci(t)),texts:t.texts||{},state:d==="display"?"shown":"interactive",values:null,code:t.code,values_schema:t.values_schema,style:null},{readonly:!0,latest:!1}))),requestAnimationFrame(()=>ta(i)),setTimeout(()=>ta(i),60)}catch{_(i,e("div.lib-dc-ph",{},w("layers")))}},Bi||=new IntersectionObserver(d=>{for(const o of d)if(o.isIntersecting){Bi.unobserve(o.target);const s=o.target._render;o.target._render=null,s?.()}},{rootMargin:"400px 0px"}),Bi.observe(i),setTimeout(()=>{if(!i._render||!i.isConnected)return;const d=i.getBoundingClientRect();if(d.bottom>-400&&d.top<innerHeight+400){Bi.unobserve(i);const o=i._render;i._render=null,o()}},900)),ui.set(n,i),ui.size>240&&ui.delete(ui.keys().next().value),i}const ar={fields:2,items:2,options:4,rows:2,groups:1,steps:2,dimensions:2,days:2,slots:2,features:2,blocks:2,reasons:0};function rr(t,a){if(!a||typeof a!="object")return a;const n={...ar,...t==="timeline"?{items:3}:t==="options"||t==="checklist"?{items:3,options:3}:null},r={...a};delete r.description,delete r.note;const i=t==="plans"?0:3;for(const[d,o]of Object.entries(n))Array.isArray(r[d])&&(r[d]=r[d].slice(0,o).map(s=>s&&typeof s=="object"&&!Array.isArray(s)?Object.fromEntries(Object.entries(s).map(([c,b])=>[c,Array.isArray(b)&&c!=="cells"&&c!=="values"?b.slice(0,i):b])):s));if(Array.isArray(r.columns)&&r.columns.length>3&&Array.isArray(r.rows)&&(r.columns=r.columns.slice(0,3),r.rows=r.rows.map(d=>Array.isArray(d)?d.slice(0,3):d?.cells?{...d,cells:d.cells.slice(0,3)}:d)),t==="chart"){const d=r.type==="pie"?3:5;r._h=r.type==="pie"?84:104,Array.isArray(r.categories)&&(r.categories=r.categories.slice(0,d)),Array.isArray(r.series)&&(r.series=r.series.slice(0,2).map(o=>({...o,values:(o.values||[]).slice(0,d)})))}return t==="compare"&&(delete r.verdict,Array.isArray(r.options)&&(r.options=r.options.slice(0,2).map(d=>({name:d.name,pros:(d.pros||[]).slice(0,1),cons:[]})))),t==="nps"&&delete r.ask_reason,t==="card_list"&&Array.isArray(r.items)&&(r.items=r.items.map(({desc:d,...o})=>({...o,tags:(o.tags||[]).slice(0,1)}))),r}function ta(t){const a=t.querySelector(":scope>.inner");if(!a||!t.isConnected)return;const i=getComputedStyle(t),d=parseFloat(i.paddingTop)+parseFloat(i.paddingBottom),p=parseFloat(i.paddingLeft)+parseFloat(i.paddingRight),o=t.clientHeight-d,u=t.clientWidth-p;if(o<=16||u<=30)return;const w0=320,n=Math.min(.5,u/w0),r=.15;a.style.width=w0+"px",a.style.zoom=n.toFixed(3);const s=a.getBoundingClientRect().height;if(s>o+1){const v=Math.max(r,n*o/s);a.style.zoom=v.toFixed(3)}const f=a.getBoundingClientRect().height;t.classList.toggle("is-tall",f>o+2)}let _thPop=null,_thTm=null;function _thHide(){clearTimeout(_thTm),_thTm=null,_thPop?.remove(),_thPop=null}typeof window<"u"&&(addEventListener("scroll",_thHide,!0),addEventListener("mousedown",_thHide,!0),addEventListener("hashchange",_thHide));function _thWrap(t,a){const n=e("div.lib-thwrap",{},t);return a&&(n.addEventListener("mouseenter",()=>{_thHide(),_thTm=setTimeout(()=>{if(!n.isConnected)return;const r=e("div.lib-thpop",{"aria-hidden":"true"},[e("div.lib-thpop-h",{},[e("b",{},a.name),a.current?e("span.mono",{},`v${a.current}`):null]),e("div.lib-thpop-b",{},nn(a,null,Object.keys(a.style||{}).length?a.style:null))]);document.body.append(r),_thPop=r;const i=n.getBoundingClientRect(),d=r.offsetWidth||360,o=r.offsetHeight||220;let s=i.right+12;s+d>innerWidth-12&&(s=Math.max(12,i.left-d-12));const c=Math.max(12,Math.min(i.top+i.height/2-o/2,innerHeight-o-12));Object.assign(r.style,{left:`${Math.round(s)}px`,top:`${Math.round(c)}px`})},120)}),n.addEventListener("mouseleave",_thHide)),n}const Gr=t=>t.group?e("span.ell",{title:t.group_name,style:"--ell-w:100px"},t.group_name):e("span.t2",{},"\u901A\u7528");/* 2026-12-10 交互稿 K1/K2：组件库列表改成分组卡片（与路由策略同一版式） */
const libGrpOpen=new Map();
function libraryTypeFilter(current,count,onChange){
  return e("select.in.lib-fsel",{"aria-label":"交互类型",onchange:ev=>onChange(ev.target.value)},
    pi.map(type=>e("option",{value:type,selected:type===current},
      `${type==="全部"?"全部类型":type}  ${count(type)}`)));
}
function libraryPageCheckbox(rows,selected,key,redraw){
  const box=e("input",{type:"checkbox","aria-label":"全选本页"});
  const total=rows.filter(row=>selected.has(row[key])).length;
  box.checked=total===rows.length;
  box.indeterminate=total>0&&!box.checked;
  box.onchange=()=>{
    for(const row of rows) box.checked?selected.add(row[key]):selected.delete(row[key]);
    redraw();
  };
  return e("label.lib-thck",{},box);
}
function componentVersionTag(row) {
  const version = row.version || dn(row.comp);
  return version ? e("span.lib-vtag", {title:"组件版本 " + version}, version) : null;
}
function libraryTable(rows,{pickAll,foot,nav,draft=false,sortKey,sortDir,onSort,timeLabel="更新时间"}={}){
  const columns=[];
  if(pickAll) columns.push({key:"pick",label:pickAll,w:"44px",cls:"lib-ckcol"});
  columns.push({key:"live",label:"状态",w:"110px",render:p=>draft?p.status:p.acts[0]});
  // 2026-12-14 敏鸣：列按重要程度从左到右——先看是什么（交互类型、结构），再看从哪来、哪一版、什么时候改的
  columns.push(
    {key:"thumb",label:"预览",w:"102px",render:p=>_thWrap(p.thumb,p.comp)},
    {key:"name",label:"组件信息",render:p=>e("div.lib-tcell",{},[
      e("div.lib-gt",{},[e("b",{title:p.name},p.name),
        p.id?e("button.lib-idc.mono",{type:"button",title:p.id,"data-tip":"复制组件 ID",onclick:()=>{Fi(p.id);F("已复制 "+p.id)}},p.id):e("span.muted",{},"未分配 ID"),
        p.sample?e("span.tag",{},"示例"):null]),
      p.desc?e("div.lib-summary",{title:p.desc},p.desc):null,
      ...(p.extra||[])
    ])},
    {key:"type",label:"交互类型",w:"86px",nowrap:true},
    {key:"shape",label:"组件结构",w:"86px",nowrap:true,render:p=>libShape(p.comp)},
    {key:"source",label:"来源",w:"72px",render:p=>e("span.lib-source",{},p.source)},
    {key:"version",label:"版本",w:"68px",nowrap:true,render:p=>componentVersionTag(p)||"—"},
    {key:"updated",label:timeLabel,w:"100px",cls:"muted lib-time",sort:!!onSort},
    {key:"echo",label:"群体回显",w:"86px",render:p=>p.comp.echo?.on
      ?e("span.lib-echo.enabled",{},"开启"):e("span.lib-echo",{},"关闭")},
    {key:"method",label:"创建方式",w:"100px",nowrap:true,render:p=>libCreationMethod(p.comp)}
  );
  columns.push({key:"acts",label:"操作",w:"162px",align:"right",
    render:p=>e("div.row-acts.keep",{onclick:ev=>ev.stopPropagation()},draft?p.acts:p.acts.slice(1))});
  const table=Tn(columns,rows,{caption:draft?"组件草稿列表":"全部组件列表",
    onRow:p=>pickAll?p.pick.querySelector("input").click():p.onOpen(),rowClass:p=>p.selected?"on":"",sortKey,sortDir,onSort});
  table.classList.add("lib-tbl","lib-list");
  const compact={thumb:72,version:52,source:54,type:64,shape:64,method:84,echo:64,updated:82,acts:126,live:94};
  table.style.setProperty("--list-min",columns.reduce((sum,col)=>sum+(compact[col.key]||parseInt(col.w)||180),0)+"px");
  table.querySelectorAll(":scope > table > thead > tr > th").forEach((th,index)=>{
    const {key,w}=columns[index];
    th.style.setProperty("--compact-width",compact[key]?compact[key]+"px":w||"auto");
  });
  table.querySelector("table").style.minWidth=columns.reduce((sum,col)=>sum+(parseInt(col.w)||0),240)+"px";
  if(foot) table.append(e("div.tfoot",{},[e("span",{},foot),nav]));
  return table;
}
;function sn(t,{pickAll:a=null,sortKey:n=null,sortDir:r="desc",onSort:i=null,statusLabel:d="状态",timeLabel:o="更新时间",hideScope:s=!1,actsWidth:c="108px",statusWidth:libStW="96px",foot:b=null}={}){const v=t.some(p=>(p.acts||[]).some(Boolean)),f=[];a&&f.push({key:"pick",w:"44px",cls:"lib-ckcol",nowrap:!0,label:a,render:p=>p.pick}),f.push({key:"thumb",label:"\u9884\u89C8",w:a?"96px":"108px",nowrap:!0,render:p=>_thWrap(p.thumb,p.comp)},{key:"name",label:"\u7EC4\u4EF6",render:p=>e("div.lib-tcell",{},[e("div.lib-tname",{},[e("b",{title:p.name},p.name),p.sample?e("span.tag",{},"\u793A\u4F8B"):null,...(p.tags||[]).filter(Boolean).map(E=>e("span.lib-chip.lib-chip-"+(E==="AI \u751F\u6210"?"ai":"cm"),{},E))]),e("div.lib-tsub",{title:p.desc||""},[p.id?e("span.mono",{},p.id):e("span.muted",{},"\u672A\u5206\u914D ID"),p.desc?e("span.sep",{},"·"):null,p.desc?e("span.desc",{},p.desc):null]),...[].concat(p.extra||[])])},{key:"type",label:"类型",w:"60px",nowrap:!0,render:p=>p.type?e("span.lib-chip.t",{},p.type):Zi()},{key:"shape",label:"形态",w:"76px",nowrap:!0,render:p=>p.comp?e("span.t2",{},libShape(p.comp)):Zi()}),f.push({key:"ver",label:"版本",w:"48px",nowrap:!0,render:p=>p.version?e("span.mono.t2",{},p.version):Zi()},{key:"status",label:d,w:d==="启用产品"?"132px":libStW,nowrap:!0,render:p=>p.status||Zi()},{key:"updated",label:o,w:"100px",nowrap:!0,cls:"muted",sort:!!i,render:p=>p.updated||Zi()}),v&&f.push({key:"acts",label:"\u64CD\u4F5C",w:c,align:"right",nowrap:!0,render:p=>{const E=(p.acts||[]).filter(Boolean);return E.length?e("div.row-acts.keep",{onclick:T=>T.stopPropagation()},E):Zi()}});const j=Tn(f,t,{onRow:p=>p.onOpen?.(),rowClass:p=>p.selected?"on":"",sortKey:n,sortDir:r,onSort:i,caption:"\u7EC4\u4EF6\u5217\u8868"});return j.classList.add("lib-tbl"),j.querySelector("table").style.minWidth=f.reduce((x,y)=>x+(parseInt(y.w)||0),0)+180+"px",b&&j.append(e("div.tfoot",{},e("span",{},b))),j}const Qr=t=>!!(t&&(t.generated?.user||["\u65B0\u5EFA","\u7528\u6237\u65B0\u589E","\u590D\u5236","\u7F16\u8F91"].includes(t.source))),ia=t=>[t.group?null:"\u901A\u7528\u7EC4\u4EF6",t.echo?.on?"\u7FA4\u4F53\u56DE\u663E":null],ln=t=>t.category||(t.renderer==="custom"?"\u4EE3\u7801\u7EC4\u4EF6":"\u2014"),dn=t=>t.current?`v${t.current}`:null;async function or(t,a,n,r){n&&!await Fe(`关闭\u300C${a.name}\u300D\uFF1F`,"\u5BF9\u8BDD\u91CC\u4E0D\u518D\u51FA\u73B0\u8FD9\u4E2A\u7EC4\u4EF6\u3002\u5DF2\u53D1\u51FA\u7684\u5361\u7247\u53EA\u80FD\u67E5\u770B\uFF0C\u6570\u636E\u4FDD\u7559\uFF0C\u53EF\u4EE5\u968F\u65F6\u91CD\u65B0启用\u3002",{okText:"关闭",danger:!0})||await Ee(t,async()=>{try{n||await libBudgetCheck([{comp:a}]),await N(`/api/v2/components/${he(a.id)}/offline`,{body:{offline:n}}),F(n?`「${a.name}」已在所有产品关闭`:`\u300C${a.name}\u300D\u5DF2\u5728\u6240\u6709\u4EA7\u54C1\u6062\u590D启用`),yt?.(),r()}catch(i){F(i.message,{error:!0})}})}const sr="sia-cur-product";let ie={id:"assistant",kind:"assistant",products:[],product:null,scope:null};async function pt(t=Bn()){(t==="common"||t==="all")&&(t="assistant");const a=await N("/api/v2/products"),n=a.products;t!=="assistant"&&!n.some(o=>o.product_id===t)&&(t="assistant");const r=t==="assistant"?"assistant":"product";let i=null,d=r==="assistant"?a.assistant?.scope||{}:null;return r==="product"&&(i=(await N(`/api/v2/products/${he(t)}`)).product,d=i.scope||{}),ie={id:t,kind:r,products:n,product:i,scope:d},localStorage.setItem(sr,t),ie}function pn(component) {
  if (ie.kind === "all") return true;
  if (ie.kind !== "product") return !component.group;
  if (component.group) return component.group === ie.id;
  return !ie.scope?.assigned_only || ie.scope.auto_new || (ie.scope.known || []).includes(component.id);
}
const Nt=t=>{const a=ie.scope||{};return t.status!=="active"||(a.disabled||[]).includes(t.id)?!1:ie.kind==="assistant"?!t.group:t.group===ie.id||!!a.auto_new||(a.known||[]).includes(t.id)},cn=(t,a)=>ie.kind==="all"||ie.kind==="common"?!0:t.status!=="draft"?ie.kind==="product"?!t.group||t.group===ie.id:!t.group:!t.group||ie.kind==="product"&&t.group===ie.id,na="assistant",aa=e("div.lib-tabacts"),libQSlot=e("div.lib-tabq"),Mt=(...t)=>{
  if(!t.length){
    _(libQSlot);
    _(libBarEl);
  }
  _(aa,...t);
};function Xr(t,a,n=[],r={}){const i=ie,d=t.filter(p=>p.status==="active"),o=d.filter(p=>!p.group),s=p=>d.filter(E=>E.group===p).length,c=i.kind==="product"?{name:i.product?.name,id:i.id,logo:i.product?.logo,theme_id:i.product?.theme_id}:i.kind==="assistant"?{name:"\u667A\u80FD\u4EA4\u4E92\u52A9\u624B",id:na,logo:r.logo,theme_id:r.theme_id}:null,b=e("button.lib-ptrig",{type:"button","aria-haspopup":"listbox","aria-label":"\u5207\u6362\u4EA7\u54C1"},c?[Ha(c,34),e("span.lib-pname",{},c.name),w("down")]:[e("span.lib-pav.lib",{},w("layers")),e("span.lib-pname",{},"\u5185\u7F6E\u7EC4\u4EF6\u5E93"),w("down")]);b.onclick=()=>lr(b,i,d,a);let v=[];if(i.kind==="product"){
  const total=i.scope?.assigned_only?t.filter(component=>pn(component)&&["active","offline"].includes(component.status)).length:o.length+s(i.id);
  v=[["已启用",`${d.filter(component=>pn(component)&&Nt(component)).length} / ${total}`]];
};const f=c&&n.find(p=>p.id===c.theme_id),j=c?e("button.lib-pid.mono",{type:"button",title:"\u590D\u5236\u4EA7\u54C1 ID",onclick:async()=>{await Fi(c.id),F("\u5DF2\u590D\u5236\u4EA7\u54C1 ID")}},[c.id,w("copy")]):null,D=f?e("span.lib-ptheme",{title:"\u98CE\u683C\u4E3B\u9898\uFF08\u5728\u300C\u7F16\u8F91\u300D\u91CC\u6539\uFF09"},[e("span.lib-stsw",{},["primary","accent","surface","text"].map(p=>e("i",{style:`background:${f.tokens[p]||"#fff"}`}))),f.name]):null,R=c?e("button.btn.s",{type:"button",onclick:async()=>{await Ua(c.id)&&(F("\u5DF2\u4FDD\u5B58"),await pt(i.id).catch(()=>{}),yt?.())}},[w("edit"),"\u7F16\u8F91"]):null;return e("div.card.lib-pcard"+(c?"":".is-lib"),{},[e("div.lib-prow",{},[b,c?e("div.lib-pmeta",{},[j,D]):e("span.sm.muted",{},"\u6240\u6709\u4EA7\u54C1\u90FD\u80FD\u7528\u7684\u901A\u7528\u7EC4\u4EF6"),e("span.sp"),e("div.lib-pstats",{},v.map(([p,E])=>e("span",{},[e("b",{},E),p]))),R])])}function lr(t,a,n,r){document.querySelector(".lib-pop")?.remove();const i=j=>{f(),j!==a.id&&r(j)},d=(j,D,R,p)=>e("button.lib-popt"+(a.id===j?".on":""),{type:"button",role:"option","aria-selected":a.id===j?"true":"false",onclick:()=>i(j)},[e("span.lib-pav",{},D.slice(0,1)),e("span.lib-pt",{},[e("span.n",{},[D,p]),e("span.mono",{},R)]),a.id===j?w("check"):null]),o=a.products.slice().sort((j,D)=>j.name.localeCompare(D.name,"zh")),s=e("div.lib-pop",{role:"listbox","aria-label":"\u5207\u6362\u4EA7\u54C1"},[e("div.lib-ph",{},`\u4EA7\u54C1 ${o.length+1}`),d("assistant","\u667A\u80FD\u4EA4\u4E92\u52A9\u624B",na,e("span.tag.b",{},"\u9ED8\u8BA4")),...o.map(j=>d(j.product_id,j.name,j.product_id))]);document.body.append(s);const c=t.getBoundingClientRect();Object.assign(s.style,{top:c.bottom+6+"px",left:c.left+"px",width:c.width+"px",minWidth:"0",maxWidth:"none"}),t.classList.add("open"),t.setAttribute("aria-expanded","true");const b=j=>{!s.contains(j.target)&&!t.contains(j.target)&&f()},v=j=>{j.key==="Escape"&&(f(),t.focus())};function f(){s.remove(),t.classList.remove("open"),t.setAttribute("aria-expanded","false"),document.removeEventListener("mousedown",b),document.removeEventListener("keydown",v),removeEventListener("hashchange",f)}setTimeout(()=>{document.addEventListener("mousedown",b),document.addEventListener("keydown",v),addEventListener("hashchange",f),s.querySelector(".on, button")?.focus()})}async function bn(t,a,n){await pt(ie.id);a&&await libBudgetCheck([{comp:t,here:!0}]);const r=new Set(ie.scope?.disabled||[]);a?r.delete(t.id):r.add(t.id),await N(`/api/v2/products/${he(ie.id)}`,{method:"PUT",body:{scope:{disabled:[...r],known:a?[t.id]:[]}}}),await pt(ie.id),yt?.(),n?.()}async function Zr(t,a,n,r){await Ee(t,async()=>{try{await pt(ie.id);const i=new Set(ie.scope?.disabled||[]);n?i.delete(a.id):i.add(a.id),await N(`/api/v2/products/${he(ie.id)}`,{method:"PUT",body:{scope:{disabled:[...i],known:n?[a.id]:[]}}}),await pt(ie.id),F(n?`\u5DF2\u5728\u300C${ie.product.name}\u300D\u542F\u7528`:`\u5DF2\u5728\u300C${ie.product.name}\u300D\u505C\u7528`),yt?.(),r()}catch(i){F(i.message,{error:!0})}})}const eo=[["string",50],["int",10],["float",12],["boolean",0],["date",0],["phone",0],["email",64]],to={string:"\u6587\u672C\uFF0C\u8D85\u8FC7 100 \u5B57\u7528\u591A\u884C\u8F93\u5165",int:"\u6574\u6570",float:"\u5C0F\u6570",boolean:"\u662F / \u5426",date:"\u65E5\u671F",phone:"11 \u4F4D\u624B\u673A\u53F7",email:"\u90AE\u7BB1\u5730\u5740"},io={sample_json:`{
  "\u8BA2\u5355\u53F7": "E20261201",
  "\u539F\u56E0": "\u5C3A\u7801\u4E0D\u5BF9",
  "\u624B\u673A\u53F7": "13800000000",
  "\u671F\u671B\u5904\u7406\u65B9\u5F0F": "\u6362\u8D27"
}`,css:`/* \u989C\u8272\u3001\u5706\u89D2\u3001\u5B57\u4F53\u7528\u4E3B\u9898\u53D8\u91CF\uFF0C\u6362\u4E3B\u9898\u65F6\u4F1A\u8DDF\u7740\u53D8 */
.card { padding: var(--padding); background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); color: var(--text); font-family: var(--font-family); font-size: var(--font-size); }
.title { font-weight: 600; margin-bottom: 8px; }
.desc { color: var(--text-2); font-size: 13px; }
.option { padding: 8px 12px; border: 1px solid var(--opt-border); border-radius: var(--radius-control); background: var(--opt-bg); }
.option.on { border-color: var(--primary); background: var(--primary-weak); }
.btn-primary { padding: 6px 14px; border: 0; border-radius: var(--radius-control); background: var(--btn-bg); color: var(--btn-fg); }`,code:`<!-- \u4EE3\u7801\u7EC4\u4EF6\u6A21\u677F
  CMP.params   \u6A21\u578B\u4F20\u8FDB\u6765\u7684\u6570\u636E\uFF0C\u7ED3\u6784\u548C\u300C\u793A\u4F8B\u6570\u636E\u300D\u4E00\u81F4
  CMP.readonly \u5361\u7247\u5DF2\u63D0\u4EA4\u6216\u5DF2\u8FC7\u671F\u65F6\u4E3A true\uFF0C\u8FD9\u65F6\u53EA\u5C55\u793A CMP.values
  CMP.submit({...})  \u63D0\u4EA4\u7528\u6237\u586B\u7684\u5185\u5BB9\uFF08\u5FC5\u987B\u662F\u5BF9\u8C61\uFF09
  CMP.skip()         \u7528\u6237\u9009\u62E9\u8DF3\u8FC7
  \u989C\u8272\u3001\u5706\u89D2\u3001\u5B57\u4F53\u8BF7\u7528 var(--primary) \u8FD9\u7C7B\u4E3B\u9898\u53D8\u91CF\uFF0C\u4E0D\u8981\u5199\u6B7B -->
<style>
  .card { padding: var(--padding); border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); color: var(--text); font-family: var(--font-family); }
  .opt { display: block; width: 100%; margin-top: 6px; padding: 8px 12px; text-align: left; border: 1px solid var(--opt-border); border-radius: var(--radius-control); background: var(--opt-bg); cursor: pointer; }
  .opt.on { border-color: var(--primary); background: var(--primary-weak); }
  .ok { margin-top: 10px; padding: 6px 14px; border: 0; border-radius: var(--radius-control); background: var(--btn-bg); color: var(--btn-fg); }
</style>
<div class="card">
  <b id="title"></b>
  <div id="list"></div>
  <button class="ok" id="ok">\u786E\u8BA4</button>
</div>
<script>
  const p = CMP.params || {};
  let picked = CMP.values?.picked || null;
  document.getElementById('title').textContent = p.title || '\u8BF7\u9009\u62E9';
  const list = document.getElementById('list');
  const draw = () => {
    list.innerHTML = '';
    (p.options || []).forEach(o => {
      const b = document.createElement('button');
      b.className = 'opt' + (picked === o ? ' on' : '');
      b.textContent = o; b.disabled = CMP.readonly;
      b.onclick = () => { picked = o; draw(); };
      list.append(b);
    });
  };
  draw();
  const ok = document.getElementById('ok');
  ok.hidden = CMP.readonly;
  ok.onclick = () => picked && CMP.submit({ picked });
<\/script>`},no=t=>t.renderer==="custom"?t.code||"":[`/* \u300C${t.name}\u300D\u7684\u6837\u5F0F\uFF1A\u989C\u8272\u3001\u5706\u89D2\u3001\u9634\u5F71\u3001\u5B57\u4F53\u90FD\u7528\u4E3B\u9898\u53D8\u91CF\uFF0C\u6362\u4E3B\u9898\u65F6\u8DDF\u7740\u53D8 */`,".card { padding: var(--padding); background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius); box-shadow: var(--shadow); color: var(--text); font-family: var(--font-family); font-size: var(--font-size); }",".card .title { font-weight: 600; } .card .desc { color: var(--text-2); }",...t.renderer==="options"?[".option { padding: 8px 12px; border: 1px solid var(--opt-border); border-radius: var(--radius-control); background: var(--opt-bg); }",".option.on { border-color: var(--primary); background: var(--primary-weak); }"]:t.renderer==="form"?[".field input, .field textarea, .field select { border: 1px solid var(--border); border-radius: var(--radius-control); background: var(--subtle); }",".field input:focus { border-color: var(--brand-ring, var(--primary)); }"]:t.renderer==="confirm"?[".kv dt { color: var(--text-3); } .kv dd { color: var(--text); }"]:[".item + .item { border-top: 1px solid var(--border); }"],...t.kind==="display"?[]:[".btn-primary { background: var(--btn-bg); color: var(--btn-fg); border-radius: var(--radius-control); }",".btn-ghost { color: var(--text-2); }"]].join(`
`),ao=[["\u9009\u62E9","\u9009\u62E9"],["\u586B\u5199","\u586B\u5199"],["\u5C55\u793A","\u5C55\u793A"]],Yt=`button { font: inherit; padding: 6px 14px; border: 0; border-radius: var(--radius-control); background: var(--btn-bg); color: var(--btn-fg); cursor: pointer; }
button:disabled { opacity: .5; cursor: default; }
button.ghost { background: transparent; color: var(--text-2); }`,Dt=`.card { padding: 16px; border: 1px solid var(--border); border-radius: var(--radius); background: var(--surface); color: var(--text); }
.t { font-weight: 600; margin-bottom: 12px; }
.ft { display: flex; gap: 8px; justify-content: flex-end; margin-top: 14px; }`,ra=[{key:"blank",echoNo:"\u7A7A\u767D\u7EC4\u4EF6\u7684\u63D0\u4EA4\u7ED3\u6784\u7531\u4F60\u7684\u4EE3\u7801\u51B3\u5B9A\uFF0C\u6CA1\u6CD5\u7EDF\u8BA1",name:"\u7A7A\u767D",kind:"\u4ECE\u96F6\u5199",prompt:"",sample:{title:"\u8FD9\u91CC\u662F\u6807\u9898"},css:`${Dt}
${Yt}`,js:`const p = CMP.params;
const root = document.getElementById('root');
root.innerHTML = '<div class="card"><div class="t"></div><button>\u786E\u8BA4</button></div>';
root.querySelector('.t').textContent = p.title || '\u6807\u9898';
const btn = root.querySelector('button');
btn.disabled = CMP.readonly;
btn.onclick = () => CMP.submit({ ok: true });
CMP.resize();`},{key:"single",echo:{kind:"choice",key:"choice",list:"options",obj:"label"},name:"\u5355\u9009",kind:"\u9009\u62E9",sample:{title:"\u4F60\u66F4\u770B\u91CD\u54EA\u4E00\u70B9\uFF1F",options:[{label:"\u4EF7\u683C",desc:"\u9884\u7B97\u6709\u9650\uFF0C\u8D8A\u4FBF\u5B9C\u8D8A\u597D"},{label:"\u8D28\u91CF",desc:"\u8D35\u4E00\u70B9\u4E5F\u53EF\u4EE5"},{label:"\u552E\u540E",desc:"\u4FDD\u4FEE\u548C\u9000\u6362\u65B9\u4FBF"}]},prompt:`\u7528\u6237\u8981\u4ECE\u51E0\u4E2A\u9009\u9879\u91CC\u9009\u4E00\u4E2A\u65F6\u8C03\u7528\u3002
\u53C2\u6570\uFF1Atitle \u95EE\u9898\uFF1Boptions \u9009\u9879\uFF0C\u6BCF\u9879 label\u3001desc\uFF08\u9009\u586B\uFF09\uFF0C2\u20136 \u9879\u3002
\u6536\u96C6\uFF1Achoice \u9009\u4E2D\u7684 label\u3002
## \u5173\u952E\u8BCD
\u9009\u54EA\u4E2A\u3001\u66F4\u770B\u91CD\u3001\u504F\u597D
## \u793A\u4F8B\u95EE\u6CD5
- \u5E2E\u6211\u6311\u4E00\u4E2A\u9002\u5408\u6211\u7684\u65B9\u6848`,css:`${Dt}
.opt { display: block; width: 100%; text-align: left; padding: 10px 12px; margin-top: 8px; border: 1px solid var(--border); border-radius: var(--radius-control); background: var(--surface); color: var(--text); cursor: pointer; font: inherit; }
.opt.on { border-color: var(--primary); background: var(--subtle); }
.opt small { display: block; color: var(--text-3); margin-top: 2px; }
${Yt}
.echo-bar { display: flex; align-items: center; gap: 8px; margin-top: 6px; }
.echo-bar .t { flex: 1; height: 6px; border-radius: 99px; background: var(--border); overflow: hidden; }
.echo-bar .t i { display: block; height: 100%; border-radius: 99px; background: var(--text-3); }
.echo-bar.own .t i { background: var(--primary); }
.echo-bar .p { min-width: 34px; text-align: right; font-size: 12px; color: var(--text-3); }
.echo-bar.own .p { color: var(--primary); font-weight: 600; }`,js:`const p = CMP.params, root = document.getElementById('root');
let pick = CMP.values?.choice || null;
const card = document.createElement('div'); card.className = 'card';
const t = document.createElement('div'); t.className = 't'; t.textContent = p.title || '\u8BF7\u9009\u62E9'; card.append(t);
const opts = (p.options || []).map(o => { const b = document.createElement('button'); b.type = 'button'; b.className = 'opt'; b.textContent = o.label; if (o.desc) { const s = document.createElement('small'); s.textContent = o.desc; b.append(s); } b.disabled = CMP.readonly; b.onclick = () => { pick = o.label; draw(); }; card.append(b); return [o, b]; });
const ft = document.createElement('div'); ft.className = 'ft'; const ok = document.createElement('button'); ok.textContent = '\u786E\u5B9A'; ok.onclick = () => CMP.submit({ choice: pick }); ft.append(ok); card.append(ft);
const draw = () => { opts.forEach(([o, b]) => b.classList.toggle('on', o.label === pick)); ok.disabled = CMP.readonly || !pick; };
// \u7FA4\u4F53\u51B3\u7B56\u56DE\u663E\uFF1A\u63D0\u4EA4\u540E CMP.echo \u7ED9\u51FA\u6BCF\u4E2A\u9009\u9879\u7684\u5360\u6BD4\uFF0C\u753B\u5728\u9009\u9879\u4E0B\u65B9
const E = CMP.echo; if (E && E.enough) { card.dataset.echoInline = '1'; opts.forEach(([o, b]) => { const x = E.rows.find(r => r.label === o.label); if (!x) return; const bar = document.createElement('div'); bar.className = 'echo-bar' + (x.own ? ' own' : ''); bar.innerHTML = '<span class=t><i style=width:' + x.pct + '%></i></span><span class=p>' + x.pct + '%</span>'; b.append(bar); }); }
root.append(card); draw(); CMP.resize();`},{key:"multi",echo:{kind:"multi",key:"selected",list:"items"},name:"\u591A\u9009",kind:"\u9009\u62E9",sample:{title:"\u8FD9\u6B21\u51FA\u884C\u9700\u8981\u54EA\u4E9B\u670D\u52A1\uFF1F",items:["\u63A5\u9001\u673A","\u9152\u5E97","\u666F\u70B9\u95E8\u7968","\u9910\u5385\u9884\u8BA2"]},prompt:`\u7528\u6237\u53EF\u4EE5\u540C\u65F6\u9009\u591A\u9879\u65F6\u8C03\u7528\u3002
\u53C2\u6570\uFF1Atitle \u95EE\u9898\uFF1Bitems \u9009\u9879\u6587\u5B57\u5217\u8868\uFF0C2\u20138 \u9879\u3002
\u6536\u96C6\uFF1Aselected \u9009\u4E2D\u7684\u9009\u9879\u5217\u8868\u3002
## \u5173\u952E\u8BCD
\u54EA\u4E9B\u3001\u90FD\u8981\u3001\u591A\u9009
## \u793A\u4F8B\u95EE\u6CD5
- \u5E2E\u6211\u5B89\u6392\u4E00\u4E0B\u51FA\u884C\u8981\u8BA2\u7684\u4E1C\u897F`,css:`${Dt}
.row { display: flex; align-items: center; gap: 8px; padding: 8px 0; }
.row + .row { border-top: 1px solid var(--border); }
${Yt}
.echo-bar { display: flex; align-items: center; gap: 8px; margin-top: 6px; }
.echo-bar .t { flex: 1; height: 6px; border-radius: 99px; background: var(--border); overflow: hidden; }
.echo-bar .t i { display: block; height: 100%; border-radius: 99px; background: var(--text-3); }
.echo-bar.own .t i { background: var(--primary); }
.echo-bar .p { min-width: 34px; text-align: right; font-size: 12px; color: var(--text-3); }
.echo-bar.own .p { color: var(--primary); font-weight: 600; }`,js:`const p = CMP.params, root = document.getElementById('root');
const sel = new Set(CMP.values?.selected || []);
const card = document.createElement('div'); card.className = 'card';
const t = document.createElement('div'); t.className = 't'; t.textContent = p.title || '\u53EF\u4EE5\u591A\u9009'; card.append(t);
for (const it of p.items || []) { const l = document.createElement('label'); l.className = 'row'; const c = document.createElement('input'); c.type = 'checkbox'; c.checked = sel.has(it); c.disabled = CMP.readonly; c.onchange = () => { c.checked ? sel.add(it) : sel.delete(it); ok.disabled = CMP.readonly || !sel.size; }; l.append(c, it); card.append(l); }
const ft = document.createElement('div'); ft.className = 'ft'; const ok = document.createElement('button'); ok.textContent = '\u786E\u5B9A'; ok.disabled = CMP.readonly || !sel.size; ok.onclick = () => CMP.submit({ selected: [...sel] }); ft.append(ok); card.append(ft);
// \u7FA4\u4F53\u51B3\u7B56\u56DE\u663E\uFF1A\u6BCF\u9879\u4E0B\u9762\u5199\u9009\u4E86\u5B83\u7684\u4EBA\u5360\u6BD4
const E = CMP.echo; if (E && E.enough) { card.dataset.echoInline = '1'; card.querySelectorAll('.row').forEach((l, i) => { const x = E.rows[i]; if (!x) return; const bar = document.createElement('div'); bar.className = 'echo-bar' + (x.own ? ' own' : ''); bar.innerHTML = '<span class=t><i style=width:' + x.pct + '%></i></span><span class=p>' + x.pct + '%</span>'; l.after(bar); }); }
root.append(card); CMP.resize();`},{key:"form",echoNo:"\u586B\u5199\u8868\u5355\u662F\u81EA\u7531\u586B\u5199\uFF0C\u5185\u5BB9\u56E0\u4EBA\u800C\u5F02\uFF0C\u4E0D\u80FD\u7EDF\u8BA1",name:"\u586B\u5199\u8868\u5355",kind:"\u586B\u5199",sample:{title:"\u7559\u4E0B\u8054\u7CFB\u65B9\u5F0F\uFF0C\u6211\u4EEC\u5C3D\u5FEB\u56DE\u590D",fields:[{key:"name",label:"\u79F0\u547C",placeholder:"\u4F8B\u5982\uFF1A\u738B\u5148\u751F"},{key:"phone",label:"\u624B\u673A\u53F7",placeholder:"11 \u4F4D\u624B\u673A\u53F7"}]},prompt:`\u9700\u8981\u7528\u6237\u8865\u5145\u51E0\u9879\u4FE1\u606F\u65F6\u8C03\u7528\u3002
\u53C2\u6570\uFF1Atitle \u6807\u9898\uFF1Bfields \u5B57\u6BB5\uFF0C\u6BCF\u9879 key\u3001label\u3001placeholder\uFF08\u9009\u586B\uFF09\uFF0C1\u20136 \u9879\u3002
\u6536\u96C6\uFF1A\u6309 key \u8FD4\u56DE\u586B\u5199\u7684\u503C\u3002
## \u5173\u952E\u8BCD
\u7559\u4E2A\u7535\u8BDD\u3001\u586B\u4E00\u4E0B\u3001\u8865\u5145\u4FE1\u606F
## \u793A\u4F8B\u95EE\u6CD5
- \u6211\u60F3\u8BA9\u987E\u95EE\u8054\u7CFB\u6211`,css:`${Dt}
.f { margin-top: 10px; }
.f label { display: block; font-size: 13px; color: var(--text-2); margin-bottom: 4px; }
.f input { width: 100%; box-sizing: border-box; padding: 7px 10px; border: 1px solid var(--border); border-radius: var(--radius-control); background: var(--subtle); color: var(--text); font: inherit; }
${Yt}`,js:`const p = CMP.params, root = document.getElementById('root'), v = CMP.values || {};
const card = document.createElement('div'); card.className = 'card';
const t = document.createElement('div'); t.className = 't'; t.textContent = p.title || '\u8BF7\u586B\u5199'; card.append(t);
const ins = (p.fields || []).map(f => { const w = document.createElement('div'); w.className = 'f'; const l = document.createElement('label'); l.textContent = f.label; const i = document.createElement('input'); i.placeholder = f.placeholder || ''; i.value = v[f.key] || ''; i.disabled = CMP.readonly; w.append(l, i); card.append(w); return [f.key, i]; });
const ft = document.createElement('div'); ft.className = 'ft'; const ok = document.createElement('button'); ok.textContent = '\u63D0\u4EA4'; ok.disabled = CMP.readonly; ok.onclick = () => CMP.submit(Object.fromEntries(ins.map(([k, i]) => [k, i.value.trim()]))); ft.append(ok); card.append(ft);
root.append(card); CMP.resize();`},{key:"confirm",echo:{kind:"confirm",key:"confirmed",list:"rows"},name:"\u786E\u8BA4\u4FE1\u606F",kind:"\u786E\u8BA4",sample:{title:"\u786E\u8BA4\u9884\u7EA6\u4FE1\u606F",rows:[["\u95E8\u5E97","\u5F90\u6C47\u65D7\u8230\u5E97"],["\u65F6\u95F4","\u5468\u516D 14:00"],["\u4EBA\u6570","2 \u4EBA"]]},prompt:`\u6267\u884C\u524D\u8981\u7528\u6237\u786E\u8BA4\u4E00\u7EC4\u4FE1\u606F\u65F6\u8C03\u7528\u3002
\u53C2\u6570\uFF1Atitle \u6807\u9898\uFF1Brows \u4FE1\u606F\u884C\uFF0C\u6BCF\u884C [\u540D\u79F0, \u503C]\u3002
\u6536\u96C6\uFF1Aconfirmed \u4E3A true\uFF1B\u7528\u6237\u9009\u300C\u4FEE\u6539\u300D\u65F6\u8DF3\u8FC7\uFF0C\u7531\u5BF9\u8BDD\u7EE7\u7EED\u8FFD\u95EE\u3002
## \u5173\u952E\u8BCD
\u786E\u8BA4\u4E00\u4E0B\u3001\u6CA1\u95EE\u9898\u5427
## \u793A\u4F8B\u95EE\u6CD5
- \u5C31\u6309\u8FD9\u4E2A\u65F6\u95F4\u5E2E\u6211\u7EA6`,css:`${Dt}
.kv { display: grid; grid-template-columns: 72px 1fr; gap: 8px 12px; margin: 0; }
.kv dt { color: var(--text-3); }
.kv dd { margin: 0; color: var(--text); }
${Yt}`,js:`const p = CMP.params, root = document.getElementById('root');
const card = document.createElement('div'); card.className = 'card';
const t = document.createElement('div'); t.className = 't'; t.textContent = p.title || '\u8BF7\u786E\u8BA4'; card.append(t);
const dl = document.createElement('dl'); dl.className = 'kv'; for (const [k, v] of p.rows || []) { const a = document.createElement('dt'); a.textContent = k; const b = document.createElement('dd'); b.textContent = v; dl.append(a, b); } card.append(dl);
const ft = document.createElement('div'); ft.className = 'ft'; const edit = document.createElement('button'); edit.className = 'ghost'; edit.textContent = '\u4FEE\u6539'; edit.onclick = () => CMP.skip(); const ok = document.createElement('button'); ok.textContent = '\u786E\u8BA4'; ok.onclick = () => CMP.submit({ confirmed: true }); edit.disabled = ok.disabled = CMP.readonly; ft.append(edit, ok); card.append(ft);
root.append(card); CMP.resize();`},{key:"info",echoNo:"\u4FE1\u606F\u5361\u7247\u53EA\u5C55\u793A\uFF0C\u6CA1\u6709\u4EA4\u4E92\uFF0C\u4E0D\u9700\u8981\u56DE\u663E",name:"\u4FE1\u606F\u5361\u7247",kind:"\u5C55\u793A",sample:{title:"\u5B98\u65B9\u5BA2\u670D\u4E2D\u5FC3",desc:"\u5DE5\u4F5C\u65E5 9:00\u201318:00",rows:[["\u7535\u8BDD","400-000-0000"],["\u5730\u5740","\u4E0A\u6D77\u5E02\u793A\u4F8B\u8DEF 100 \u53F7"]]},prompt:`\u56DE\u7B54\u91CC\u9700\u8981\u4E00\u5F20\u7ED3\u6784\u5316\u7684\u4FE1\u606F\u5361\u65F6\u8C03\u7528\uFF0C\u53EA\u5C55\u793A\uFF0C\u4E0D\u6536\u96C6\u3002
\u53C2\u6570\uFF1Atitle \u6807\u9898\uFF1Bdesc \u8BF4\u660E\uFF08\u9009\u586B\uFF09\uFF1Brows \u4FE1\u606F\u884C\uFF0C\u6BCF\u884C [\u540D\u79F0, \u503C]\u3002
## \u5173\u952E\u8BCD
\u7535\u8BDD\u591A\u5C11\u3001\u5730\u5740\u5728\u54EA\u3001\u8425\u4E1A\u65F6\u95F4
## \u793A\u4F8B\u95EE\u6CD5
- \u4F60\u4EEC\u5BA2\u670D\u7535\u8BDD\u662F\u591A\u5C11`,css:`${Dt}
.t { margin-bottom: 2px; }
.d { color: var(--text-3); font-size: 13px; margin-bottom: 12px; }
.kv { display: grid; grid-template-columns: 72px 1fr; gap: 8px 12px; margin: 0; }
.kv dt { color: var(--text-3); }
.kv dd { margin: 0; }`,js:`const p = CMP.params, root = document.getElementById('root');
const card = document.createElement('div'); card.className = 'card';
const t = document.createElement('div'); t.className = 't'; t.textContent = p.title || ''; card.append(t);
if (p.desc) { const d = document.createElement('div'); d.className = 'd'; d.textContent = p.desc; card.append(d); }
const dl = document.createElement('dl'); dl.className = 'kv'; for (const [k, v] of p.rows || []) { const a = document.createElement('dt'); a.textContent = k; const b = document.createElement('dd'); b.textContent = v; dl.append(a, b); } card.append(dl);
root.append(card); CMP.resize();`},{key:"rating",echo:{kind:"scale",key:"score",maxKey:"max"},name:"\u8BC4\u5206",kind:"\u586B\u5199",sample:{title:"\u8FD9\u6B21\u670D\u52A1\u4F60\u6253\u51E0\u5206\uFF1F",max:5},prompt:`\u8BF7\u7528\u6237\u6253\u5206\u65F6\u8C03\u7528\u3002
\u53C2\u6570\uFF1Atitle \u95EE\u9898\uFF1Bmax \u6EE1\u5206\uFF0C\u9ED8\u8BA4 5\u3002
\u6536\u96C6\uFF1Ascore \u5206\u6570\u3002
## \u5173\u952E\u8BCD
\u6253\u5206\u3001\u8BC4\u4EF7\u3001\u6EE1\u610F\u5417
## \u793A\u4F8B\u95EE\u6CD5
- \u6211\u60F3\u8BC4\u4EF7\u4E00\u4E0B\u8FD9\u6B21\u670D\u52A1`,css:`${Dt}
.stars { display: flex; gap: 6px; }
.star { all: unset; cursor: pointer; font-size: 24px; color: var(--border); }
.star.on { color: var(--primary); }
.star:disabled { cursor: default; }
${Yt}
.echo-bar { display: flex; align-items: center; gap: 8px; margin-top: 6px; }
.echo-bar .t { flex: 1; height: 6px; border-radius: 99px; background: var(--border); overflow: hidden; }
.echo-bar .t i { display: block; height: 100%; border-radius: 99px; background: var(--text-3); }
.echo-bar.own .t i { background: var(--primary); }
.echo-bar .p { min-width: 34px; text-align: right; font-size: 12px; color: var(--text-3); }
.echo-bar.own .p { color: var(--primary); font-weight: 600; }
.echo-pcts { gap: 6px; } .echo-pcts .ep { width: 24px; text-align: center; font-size: 11px; color: var(--text-3); } .echo-pcts .ep.own { color: var(--primary); font-weight: 600; }`,js:`const p = CMP.params, root = document.getElementById('root');
let score = CMP.values?.score || 0; const max = p.max || 5;
const card = document.createElement('div'); card.className = 'card';
const t = document.createElement('div'); t.className = 't'; t.textContent = p.title || '\u8BF7\u6253\u5206'; card.append(t);
const row = document.createElement('div'); row.className = 'stars'; const stars = [];
for (let i = 1; i <= max; i++) { const s = document.createElement('button'); s.type = 'button'; s.className = 'star'; s.textContent = '\u2605'; s.setAttribute('aria-label', i + ' \u5206'); s.disabled = CMP.readonly; s.onclick = () => { score = i; draw(); }; stars.push(s); row.append(s); }
card.append(row);
const ft = document.createElement('div'); ft.className = 'ft'; const ok = document.createElement('button'); ok.textContent = '\u63D0\u4EA4'; ok.onclick = () => CMP.submit({ score }); ft.append(ok); card.append(ft);
const draw = () => { stars.forEach((s, i) => s.classList.toggle('on', i < score)); ok.disabled = CMP.readonly || !score; };
// \u7FA4\u4F53\u51B3\u7B56\u56DE\u663E\uFF1A\u6BCF\u9897\u661F\u4E0B\u9762\u5199\u9009\u8FD9\u4E2A\u5206\u6570\u7684\u4EBA\u5360\u6BD4
const E = CMP.echo; if (E && E.enough) { card.dataset.echoInline = '1'; const pr = document.createElement('div'); pr.className = 'stars echo-pcts'; stars.forEach((s, i) => { const h = E.hist[i], t = document.createElement('span'); t.className = 'ep' + (h && h.own ? ' own' : ''); t.textContent = h ? h.pct + '%' : ''; pr.append(t); }); row.after(pr); }
root.append(card); draw(); CMP.resize();`}];async function dr(t){const a=Q=>an({css:Q.css,js:Q.js,html:'<div id="root"></div>'});let n=ra[0],r=n.sample,i=a(n);const blank = ra[0], builtins = ra.slice(1);
const d=e("textarea",{hidden:!0});d.value=JSON.stringify({on:!1});let o=null;const s=()=>{try{return JSON.parse(d.value)}catch{return{on:!1}}},c=e("div"),b=()=>_(c,fa({renderer:"custom",sample:r,texts:{},echo:n.echo?{spec:n.echo}:null,echoNo:n.echoNo},d,!0,()=>{const Q=s();r=Q.on?structuredClone(Q.params):n.sample,o=null,L(Z)}));let v=!1,f=null,j="content",D={};N("/api/v2/themes").then(Q=>{D=si((Q.themes.find(ue=>ue.is_default)||Q.themes[0])?.tokens||{})||{}}).catch(()=>{});const R=()=>f&&f.count()?Gt({...D,...f.sty}):null,p=e("input.in",{id:"component-create-name",maxlength:20,required:!0,placeholder:"例如：服务评价卡","aria-label":"\u7EC4\u4EF6\u540D\u79F0"}),E=e("div.err-t"),T=e("textarea.in",{id:"component-create-description",rows:2,maxlength:200,placeholder:"简述组件用途和适用场景","aria-label":"\u7EC4\u4EF6\u63CF\u8FF0"}),H=e("textarea.in.lib-code",{id:"component-create-prompt",rows:4,maxlength:4e3,spellcheck:"false",placeholder:"\u4EC0\u4E48\u65F6\u5019\u8C03\u7528\u3001\u53C2\u6570\u600E\u4E48\u586B\uFF1B\u53EF\u4EE5\u52A0\u300C## \u5173\u952E\u8BCD\u300D\u300C## \u793A\u4F8B\u95EE\u6CD5\u300D\u4E24\u6BB5","aria-label":"Prompts"}),K=e("textarea",{hidden:!0});K.value=i;const A=[],ce=tr(K,!0,A,Q=>L(Q)),ve = e("div.cp-bases", {role:"group", "aria-label":"内置组件"}),
  modes = e("div.cp-modes", {role:"group", "aria-label":"创建方式"}),
  basePicker = e("div.cp-create-bases", {}, [
    e("div.cp-create-basehead", {}, [e("b", {}, "选择内置组件"), e("span", {}, "带入示例、Prompts 和代码")]),
    ve
  ]),
  O = () => {
    const builtin = n !== blank;
    const modeButton = (label, description, active, target) => e("button.cp-mode" + (active ? ".on" : ""), {
      type: "button",
      "aria-pressed": String(active),
      onclick: async () => {
        await h(target);
        modes.querySelector('[aria-pressed="true"]')?.focus();
      }
    }, [e("b", {}, label), e("span", {}, description)]);
    _(modes,
      modeButton("基于内置组件", "选择一个内置组件作为起点", builtin, builtin ? n : builtins[0]),
      modeButton("其他", "从空白组件开始编写", !builtin, blank)
    );
    basePicker.hidden = !builtin;
    _(ve, builtins.map(base => e("button.cp-base" + (base === n ? ".on" : ""), {
      type: "button",
      "aria-pressed": String(base === n),
      onclick: async () => {
        await h(base);
        ve.querySelector('[aria-pressed="true"]')?.focus();
      }
    }, [e("b", {}, base.name), e("small", {}, base.kind)])));
  };
  async function h(base) {
    if (base === n) return;
    const hasEdits = H.value.trim() !== n.prompt.trim() || K.value !== i;
    if (hasEdits && !await Fe(
      base === blank ? "从空白组件开始？" : `换成「${base.name}」？`,
      "现有 Prompts 和代码将替换为所选组件的内容。",
      {okText: base === blank ? "从空白开始" : "换成" + base.name}
    )) return;

    n = base;
    r = base.sample;
    i = a(base);
    H.value = base.prompt;
    K.value = i;
    for (const syncCodeEditor of A) syncCodeEditor();
    d.value = JSON.stringify({on:false});
    o = null;
    O();
    b();
    L(Z);
  }
  O();const J=e("div.lib-stage.cp-stage2"),C=e("div.lib-pvmsg", {role:"status"});let U=null,W=!1;const L=async Q=>Ee(Q,async()=>{_(J,e("div.lib-pvload",{role:"status"},[e("div.h",{},[e("span.spin"),"\u6B63\u5728\u8FD0\u884C"]),e("div.skel",{style:"width:46%;height:14px"}),e("div.skel",{style:"width:100%;height:36px;border-radius:10px"}),e("div.skel",{style:"width:30%;height:32px;border-radius:10px"})])),await new Promise(pe=>setTimeout(pe,500));const ue=[];try{const pe=await N("/api/v2/components/check",{body:{code:K.value}});pe.ok||ue.push(...pe.issues.map(Ne=>Ne.message||Ne))}catch(pe){ue.push(pe.message)}let Pe=null;if(!ue.length){try{Pe=qt({id:"new-preview",component_id:"new",component_name:p.value.trim()||"\u65B0\u7EC4\u4EF6",renderer:"custom",kind:"interactive",params:r,texts:{},state:"interactive",values:null,code:K.value,values_schema:{type:"object"},style:R(),...(()=>{const Ne=s(),bt=Ne.on?Ln("custom",r,Ne.spec):null;return bt?{echo_on:!0,echo_spec:Ne.spec,...o?{state:"submitted",values:o,echo:{others:Dn(bt.r,bt.p,"new-preview")}}:{}}:{}})()},{onAction:(Ne,bt,St)=>{bt==="submit"&&s().on&&(o=St,L(Z))}})}catch(Ne){ue.push(`\u6E32\u67D3\u5931\u8D25\uFF1A${Ne.message}`)}const pe=Pe?.querySelector?.("[data-run-error]")?.dataset.runError;pe&&ue.push(`\u4EE3\u7801\u8FD0\u884C\u51FA\u9519\uFF1A${pe}`)}if(W=ue.length>0,U=K.value,be(),ue.length){_(J,e("div.lib-pvfail",{},[e("div.h",{},[w("warn"),e("b",{},"\u65E0\u6CD5\u6B63\u5E38\u8FD0\u884C")]),e("ul",{},ue.map(pe=>e("li",{},pe)))]));return}_(J,Pe)}),Z=ce.runBtn,be=()=>{const Q=U!=null&&U!==K.value;J.classList.toggle("stale",Q),_(C,Q?e("span",{},[w("info"),"\u4EE3\u7801\u6709\u4FEE\u6539\uFF0C\u8FD0\u884C\u9884\u89C8\u540E\u67E5\u770B\u66F4\u65B0"]):null)};K.addEventListener("input",be);const Se=async Q=>{const ue=p.value.trim();if (!ue) {
      await switchTab("content");
      nameError("请填写组件名称");
      p.focus();
      return;
    }
    nameError("");if(U!==K.value&&await L(Z),W){await switchTab("code");
      F("代码运行失败，请修正后再创建", {error:!0});
      return}await Ee(Q,async()=>{try{const Pe=await N("/api/v2/components/create",{body:{name:ue,description:T.value.trim(),prompt:H.value.trim(),code:K.value,...s().on?{echo:s()}:{},sample:r,style:f?{...f.sty}:{}}});v=!0,F(`\u5DF2\u521B\u5EFA\u300C${ue}\u300D\uFF0C\u8C03\u6574\u597D\u540E启用`),Be("library/c/"+Pe.component_id)}catch(Pe){if (/名称|同名/.test(Pe.message)) {
      await switchTab("content");
      nameError(Pe.message);
      p.focus();
    } else F(Pe.message, {error: !0});}})},fe=()=>!v&&(p.value.trim()||T.value.trim()||H.value.trim()!==n.prompt.trim()||K.value!==i||s().on||!!f?.count());b();const xe=Qi(()=>fe()?{title:"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF1F",body:"\u79BB\u5F00\u540E\uFF0C\u4FEE\u6539\u4F1A\u4E22\u5931\u3002"}:null),Ae=Q=>{fe()&&(Q.preventDefault(),Q.returnValue="")};addEventListener("beforeunload",Ae);const content = e("div.cp-colL");
  const code = e("div.cp-colL", {hidden: true});
  const style = e("div.card.lib-stylebox", {hidden: true});
  const preview = e("aside.cp-colR.cp-create-preview", {"aria-label":"组件预览"});
  const workspace = e("div.cp-ws.cp-create-workspace", {}, [content, code, preview]);
  const tabs = e("div.lib-etabs");
  const nameError = message => {
    E.textContent = message;
    if (message) p.setAttribute("aria-invalid", "true");
    else p.removeAttribute("aria-invalid");
  };
  E.id = "component-create-name-error";
  p.setAttribute("aria-describedby", E.id);
  p.addEventListener("input", () => {
    nameError("");
    const card = J.querySelector(".cmp.custom");
    const label = card?.querySelector(".chd .cn");
    const name = p.value.trim() || "新组件";
    card?.setAttribute("aria-label", name);
    if (label?.lastChild?.nodeType === Node.TEXT_NODE) label.lastChild.textContent = name;
  });

  const renderTabs = () => _(tabs, ri([
    ["content", "内容"],
    ["style", "视觉样式", f?.count() || null],
    ["code", "代码"]
  ], j, switchTab));
  async function switchTab(tab) {
    if (j === tab) return;
    j = tab;
    content.hidden = tab !== "content";
    code.hidden = tab !== "code";
    style.hidden = tab !== "style";
    workspace.hidden = tab === "style";
    renderTabs();

    if (tab === "style") {
      const component = {
        id: "new",
        name: p.value.trim() || "新组件",
        renderer: "custom",
        kind: "interactive",
        sample: r,
        code: K.value,
        values_schema: {type: "object"}
      };
      _(style, e("div.sm.muted", {role:"status"}, "加载中…"));
      f = await bi(component, {...component, style: f ? {...f.sty} : {}}, {onChange: renderTabs});
      _(style, f.pane);
    } else if (f) {
      L(Z);
    }
  }

  const runPreview = e("button.btn.s", {
    type: "button",
    onclick: async event => {
      const button = event.currentTarget;
      await Ee(button, () => L(Z));
    }
  }, [w("play"), "运行预览"]);

  const section = (className, title, ...children) => e("section.cp-create-section." + className, {}, [
    e("h3", {}, title), ...children
  ]);
  _(content,
    section("cp-create-source", "创建方式", modes, basePicker),
    section("cp-create-info", "基本信息",
      e("div.field", {}, [e("label.req", {for:p.id}, "组件名称"), p, E]),
      e("div.field", {}, [e("label", {for:T.id}, "组件描述"), T])
    ),
    section("cp-create-prompt", "Prompts",
      e("p.cp-create-help", {}, "说明模型何时调用该组件，以及应传入哪些参数。"),
      Gn(H, "Prompts")
    ),
    section("cp-create-echo", "群体决策回显", c)
  );
  _(code, section("cp-create-editor", "组件代码",
    ce,
    e("details.lib-det.lib-mt3", {}, [
      e("summary", {}, "桥接接口 window.CMP"),
      e("pre.lib-codeview", {}, `CMP.params    回答模型填入的待填字段
CMP.readonly  true 时只读展示，要禁用所有输入
CMP.values    已提交的值（只读或修改时回显）
CMP.submit(values)        提交收集字段
CMP.skip()                跳过
CMP.action(name, payload) 触发行为
CMP.resize()              内容高度变化后调用`)
    ])
  ));
  _(preview,
    e("div.lib-pvh", {}, [
      e("div.cp-create-previewhead", {}, [e("h3", {}, "预览"), runPreview]),
      C
    ]),
    J
  );

  renderTabs();
  _(t,
    kt("新增组件", null, [
      e("button.btn", {type:"button", onclick:()=>Be("library")}, "取消"),
      e("button.btn.p", {type:"button", onclick:event=>Se(event.currentTarget)}, "创建")
    ], Vt([["组件库", "#/library"]], "新增组件")),
    tabs, workspace, style
  );
  L(Z);
  return () => {xe(); removeEventListener("beforeunload", Ae);};
}
async function oa(t,a,n="active"){Mt();let r=a||null;const i={cat:"全部",shape:"全部",live:"全部",q:"",dir:"desc",...La("lib")||{}};const LIB_LIVE=["全部","已启用","已停用"];LIB_LIVE.includes(i.live)||(i.live="全部");pi.includes(i.cat)||(i.cat="全部");LIB_SHAPES.includes(i.shape)||(i.shape="全部");const d=new Set,o=async()=>{_(t,Tt(4));let s;try{const h=r||N("/api/v2/components");r=null,s=await h}catch(h){_(t,ai(h,o));return}const c=s.components.filter(h=>pn(h)&&["active","offline"].includes(h.status));const libLiveOf=h=>Nt(h)?"已启用":"已停用",libLiveN=h=>c.filter(J=>(h==="全部"||libLiveOf(J)===h)&&(i.cat==="全部"||J.category===i.cat)&&(i.shape==="全部"||libShape(J)===i.shape)).length;for(const h of[...d])c.some(J=>J.id===h)||d.delete(h);const b=e("div"),f=e("input.in.lib-q",{placeholder:"\u641C\u7D22\u540D\u79F0\u3001ID \u6216\u610F\u56FE","aria-label":"\u641C\u7D22\u7EC4\u4EF6"});f.value=i.q;let j;f.addEventListener("input",()=>{clearTimeout(j),j=setTimeout(()=>{p(),i.q=f.value.trim(),O()},300)});const D=e("div.lib-filters"),R=h=>c.filter(J=>(h==="全部"||J.category===h)&&(i.shape==="全部"||libShape(J)===i.shape)).length,libShapeN=h=>c.filter(J=>(h==="全部"||libShape(J)===h)&&(i.cat==="全部"||J.category===i.cat)).length,p=()=>{d.clear();b.style.minHeight=b.offsetHeight+"px"},E=()=>_(D,libQSlot,libraryTypeFilter(i.cat,R,h=>{p();i.cat=h;E();O()}),e("select.in.lib-fsel",{"aria-label":"组件结构",onchange:ev=>{p(),i.shape=ev.target.value,E(),O()}},LIB_SHAPES.map(h=>e("option",{value:h,selected:h===i.shape},(h==="全部"?"全部结构":h)+"  "+libShapeN(h)))),e("select.in.lib-fsel",{"aria-label":"状态",onchange:ev=>{p(),i.live=ev.target.value,E(),O()}},LIB_LIVE.map(h=>e("option",{value:h,selected:h===i.live},(h==="全部"?"全部状态":h)+"  "+libLiveN(h)))));E();let T=!1;_(t,e("div.toolbar.lib-ftool",{},[D,aa]),libBarEl,b),_(libQSlot,e("label.search",{},[w("search"),f]));let K=[];const paginate=libraryPager(O);const A=()=>{yt?.(),o()},ce=()=>librarySelection(K,d,"id",T,value=>{T=value},O,A),ve=h=>{const J=Nt(h),C=e("input",{type:"checkbox","aria-label":`\u9009\u62E9 ${h.name}`});return C.checked=d.has(h.id),C.onchange=()=>{C.checked?d.add(h.id):d.delete(h.id),O()},{key:h.id,id:h.id,name:h.name,desc:h.description||h.intent,comp:h,thumb:on(h),sample:h.is_sample,selected:T&&C.checked,pick:T?e("label.lib-tdck",{},C):null,live:J,status:h.reviewing?Wt("reviewing"):Wt(J?"active":"offline",{plain:!0}),type:ln(h),scope:Gr(h),source:libSource(h),updated:Hn(h.updated_at),onOpen:()=>Be("library/c/"+h.id),acts:(()=>{const builtin=isSystemComponent(h);
const tog=Ra(J,async v=>{try{if(v&&h.status==="offline"){await libBudgetCheck([{comp:h}]);await N(`/api/v2/components/${he(h.id)}/offline`,{body:{offline:!1}});await pt(ie.id)}else await bn(h,v,null);F(v?`「${h.name}」已启用`:`「${h.name}」已停用`);A()}catch(er){F(er.message,{error:!0});A()}},{label:`${J?"停用":"启用"} ${h.name}`});
const more=e("button.lib-action",{type:"button","aria-label":"\u66F4\u591A","aria-haspopup":"menu"},["更多",w("down")]);
more.onclick=ev=>{ev.stopPropagation();Rt(more,[{label:"\u590D\u5236",icon:"copy",onClick:()=>pa(h,A)},"-",{label:"\u5220\u9664",icon:"trash",danger:!0,disabled:J||builtin,hint:builtin?"系统组件不可删除，可以停用":J?"先停用再删除":"",onClick:()=>{if(J||builtin)return F(builtin?"系统组件不可删除，可以停用":"先停用再删除",{error:!0});cr(more,h,A)}}],{align:"right"})};

const ed=e("button.lib-action",{type:"button",disabled:builtin||J,"data-tip":builtin?systemEditHint:J?"停用后才能编辑":"",onclick:U=>{U.stopPropagation();!J&&la(U.currentTarget,h)}},"编辑");
return[e("label.lib-tog",{"data-tip":J?"模型会在对话里选用这个组件；停用后不再出这张卡":"启用后，模型才会在对话里选用这个组件"},[tog,e("span.lib-togt"+(J?".enabled":""),{},J?"已启用":"已停用")]),ed,more] /* 2026-12-11 用户定：开关看不懂，旁边写明状态 */})()}};function O(){Ia("lib",{...i}),K=c.filter(C=>(i.cat==="全部"||C.category===i.cat)&&(i.shape==="全部"||libShape(C)===i.shape)&&(i.live==="全部"||libLiveOf(C)===i.live)&&(!i.q||[C.name,C.id,C.description,C.intent].join(" ").toLowerCase().includes(i.q.toLowerCase()))).sort((C,U)=>(i.dir==="asc"?1:-1)*(Date.parse(C.updated_at)-Date.parse(U.updated_at))),ce();const h=i.q||i.cat!=="全部"||i.shape!=="全部"||i.live!=="全部";if(!K.length){_(b,e("div.card",{},At(h?"\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u7EC4\u4EF6":n==="offline"?"没有已停用\u7684\u7EC4\u4EF6":ie.kind==="product"?"\u8FD9\u4E2A\u4EA7\u54C1\u8FD8\u6CA1\u6709\u53EF\u7528\u7684\u7EC4\u4EF6":"\u8FD8\u6CA1\u6709启用\u7684\u7EC4\u4EF6",null,h?e("button.btn",{onclick:()=>{Object.assign(i,{cat:"全部",shape:"全部",live:"全部",q:""}),f.value="",E(),O()}},"\u6E05\u9664\u7B5B\u9009"):ie.scope?.assigned_only&&n==="active"?e("a.btn",{href:"#/builtin"},"去内置组件库"):null,"box")));return}const page=paginate(K,i),J=T?libraryPageCheckbox(page.rows,d,"id",O):null;_(b,libraryTable(page.rows.map(ve),{nav:page.nav,pickAll:J,sortKey:"updated",sortDir:i.dir,onSort:()=>{i.dir=i.dir==="desc"?"asc":"desc",O()},foot:h?`\u7B5B\u51FA ${K.length} \u4E2A\uFF0C\u5171 ${c.length} \u4E2A\u7EC4\u4EF6`:`\u5171 ${K.length} \u4E2A\u7EC4\u4EF6`}))}O()};await o()}function sa(t,a,{draftItem:n=null,lead:r=null,tail:i=null}={}){const d=e("button.lib-action",{type:"button","aria-label":"\u66F4\u591A","aria-haspopup":"menu"},["更多",w("down")]);return d.onclick=o=>{o.stopPropagation(),Rt(d,[...(r?.(d)||[]).filter(Boolean),{label:"\u590D\u5236",icon:"copy",disabled:n&&ft(n),onClick:()=>pa(t,a)},"-",...(i?.(d)||[]).filter(Boolean),{label:n&&ft(n)?"\u653E\u5F03\u6539\u52A8":"\u5220\u9664",icon:"trash",danger:!0,disabled:isSystemComponent(t),hint:isSystemComponent(t)?"系统组件不可删除":"",onClick:()=>n?xr(d,n,a):cr(d,t,a)}],{align:"right"})},d}async function la(t,a){return libOpenEdit(a)}const da=t=>`在当前产品启用「${t}」的新版本。其他已启用此组件的产品也会使用新版本，已停用的产品保持停用。`;async function pr(t,a){await Ee(t,async()=>{try{const n=await N(`/api/v2/components/${he(a.id)}/edit-draft`,{body:{}});F(n.existing?"\u5DF2\u6709\u4E00\u4EFD\u7F16\u8F91\u4E2D\u7684\u8349\u7A3F\uFF0C\u63A5\u7740\u6539":"\u5DF2\u5728\u8349\u7A3F\u7BB1\u5EFA\u4E86\u7F16\u8F91\u8349\u7A3F\uFF0C\u6539\u597D\u540E启用"),Be("library/c/"+n.component_id)}catch(n){F(n.message,{error:!0})}})}async function pa(t,a){try{const n=await N(`/api/v2/components/${he(t.id)}/duplicate`,{body:{}});F(`\u5DF2\u590D\u5236\u4E3A\u300C${n.name}\u300D\uFF0C\u653E\u5728\u8349\u7A3F\u7BB1`,{action:"\u53BB\u8349\u7A3F\u7BB1",onAction:()=>Be("library/drafts")}),a()}catch(n){F(n.message,{error:!0})}}async function cr(t,a,n){try{await N(`/api/v2/components/${he(a.id)}/deprecate`,{body:{check:!0}})}catch(r){F(r.message,{error:!0});return}await Fe(`\u5220\u9664\u300C${a.name}\u300D\uFF1F`,"\u5BF9\u8BDD\u91CC\u4E0D\u518D\u7528\u8FD9\u4E2A\u7EC4\u4EF6\uFF0C\u5DF2\u53D1\u51FA\u7684\u5361\u7247\u53D8\u6210\u53EA\u8BFB\uFF1B\u7F16\u8F91\u4E2D\u7684\u8349\u7A3F\u4E00\u8D77\u5220\u9664\u3002\u5220\u9664\u540E\u4E0D\u80FD\u6062\u590D\u3002",{okText:"\u5220\u9664",danger:!0})&&await Ee(t,async()=>{try{await N(`/api/v2/components/${he(a.id)}/deprecate`,{body:{}}),F("\u5DF2\u5220\u9664"),n()}catch(r){F(r.message,{error:!0})}})}function br(t,a,n=null){const r=ie.kind==="assistant"?"\u667A\u80FD\u4EA4\u4E92\u52A9\u624B":ie.product?.name||"\u8FD9\u4E2A\u4EA7\u54C1",i=t.filter(s=>s.status==="active"),d=t.filter(s=>s.status==="offline"),o=s=>async c=>{const libBtn=c.currentTarget;if(s&&!await libBudgetOk([...i.map(v=>({comp:v,here:!0})),...d.map(v=>({comp:v}))]))return;await Fe(`在「${r}」${s?"启用":"关闭"} ${t.length} 个组件？`,s&&d.length?`\u5176\u4E2D ${d.length} \u4E2A\u662F\u6240\u6709\u4EA7\u54C1未生效\uFF0C\u4F1A\u5728\u6240\u6709\u4EA7\u54C1\u6062\u590D启用\uFF1B\u5176\u4F59\u53EA\u5F71\u54CD\u300C${r}\u300D\u3002`:`\u53EA\u5F71\u54CD\u300C${r}\u300D\uFF0C\u5176\u4ED6\u4EA7\u54C1\u4E0D\u53D8\u3002`,{okText:s?"启用":"关闭",danger:!s})&&await Ee(libBtn,async()=>{try{if(i.length){await pt(ie.id);const b=new Set(ie.scope?.disabled||[]);for(const v of i)s?b.delete(v.id):b.add(v.id);await N(`/api/v2/products/${he(ie.id)}`,{method:"PUT",body:{scope:{disabled:[...b],known:s?i.map(v=>v.id):[]}}})}if(s)for(const b of d)await N(`/api/v2/components/${he(b.id)}/offline`,{body:{offline:!1}});await pt(ie.id),yt?.(),F(`\u5DF2\u5728\u300C${r}\u300D${s?"启用":"关闭"} ${t.length} \u4E2A`),a()}catch(b){F(b.message,{error:!0})}})};/* 2026-12-10 审查：全部组件里生效、未生效混在一起，按钮各自只数能改的那些 */const nOn=t.filter(x=>Nt(x)).length,nOff=t.length-nOn;return[nOn?e("button.btn.s",{type:"button","data-tip":"\u53EA\u5728\u8FD9\u4E2A\u4EA7\u54C1关闭",onclick:o(!1)},[w("archive"),`关闭 ${nOn} \u4E2A`]):null,nOff?e("button.btn.s.p",{type:"button","data-tip":"\u53EA\u5728\u8FD9\u4E2A\u4EA7\u54C1启用",onclick:o(!0)},[w("online"),`启用 ${nOff} \u4E2A`]):null]}async function ur(t,a,n,r){const i={offline:"关闭",online:"启用",delete:"\u5220\u9664"}[n],d=a.map(o=>`\u300C${o.name}\u300D`).slice(0,6).join("\u3001")+(a.length>6?` \u7B49 ${a.length} \u4E2A`:"");await Fe(`${i} ${a.length} \u4E2A\u7EC4\u4EF6\uFF1F`,`${d}\u3002${n==="offline"?"\u5BF9\u8BDD\u91CC\u4E0D\u518D\u51FA\u73B0\uFF0C\u5DF2\u53D1\u51FA\u7684\u5361\u7247\u53EA\u80FD\u67E5\u770B\uFF0C\u53EF\u4EE5\u968F\u65F6\u91CD\u65B0启用\u3002":n==="delete"?"\u5BF9\u8BDD\u91CC\u4E0D\u518D\u7528\uFF0C\u5DF2\u53D1\u51FA\u7684\u5361\u7247\u53D8\u6210\u53EA\u8BFB\u3002":"启用\u540E\u5BF9\u8BDD\u91CC\u9A6C\u4E0A\u80FD\u7528\u3002"}`,{okText:`${i} ${a.length} \u4E2A`,danger:n!=="online"})&&await Ee(t,async()=>{let o=0;const s=[];for(const c of a)try{n==="delete"?await N(`/api/v2/components/${he(c.id)}/deprecate`,{body:{}}):await N(`/api/v2/components/${he(c.id)}/offline`,{body:{offline:n==="offline"}}),o++}catch(b){s.push(`${c.name}\uFF1A${b.message}`)}F(s.length?`${i}\u4E86 ${o} \u4E2A\uFF0C${s.length} \u4E2A\u6CA1\u6210\u529F\uFF1A${s[0]}`:`\u5DF2${i} ${o} \u4E2A`,{error:!!s.length}),r()})}function ca(t,a=[],{disabled:n=!1,onChange:r}={}){const i=new Set(a),d=new Map((t.tools||[]).map(c=>[c.name,c])),o=[...d.keys(),...a.filter(c=>!d.has(c))],s=e("div.lib-allow");Object.defineProperty(s,"value",{get:()=>JSON.stringify([...i].sort())}),s.changed=()=>s.value!==JSON.stringify([...a].sort()),s.list=()=>[...i].sort(),o.length||s.append(e("div.help",{},t.group?"\u8FD9\u4E2A\u7EC4\u4EF6\u8FD8\u6CA1\u6709\u767B\u8BB0\u4E1A\u52A1\u63A5\u53E3":"\u901A\u7528\u7EC4\u4EF6\u4E0D\u80FD\u8C03\u7528\u4E1A\u52A1\u63A5\u53E3\uFF0C\u590D\u5236\u5230\u4EA7\u54C1\u540E\u53EF\u4EE5\u767B\u8BB0"));for(const c of o){const b=d.get(c),v=e("input",{type:"checkbox",disabled:n,checked:i.has(c)});v.addEventListener("change",()=>{v.checked?i.add(c):i.delete(c),r?.(),s.dispatchEvent(new Event("input"))}),s.append(e("label.lib-chk",{},[v,e("span",{},b&&b.label||c),e("code.xs.muted",{},c),b?b.enabled===!1?dt(null,"\u5DF2\u505C\u7528"):null:dt("line","\u7EC4\u4EF6\u4E0A\u6CA1\u6709\u8FD9\u4E2A\u63A5\u53E3")]))}return s}function mr(t,a){const n=structuredClone(t.tools||[]),r=/^[a-z][a-z0-9_]{1,31}$/,i=b=>/^https:\/\/[^\s/]+/.test(b)||/^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?\//.test(b),d=async b=>{try{await N(`/api/v2/components/${he(t.id)}/tools`,{method:"PUT",body:{tools:b,if_updated_at:t.updated_at}})}catch(v){throw v.data?.code==="CONFLICT"&&a(),v}await a()};async function o(b){const v=!b;if(v&&n.length>=20)return F("\u6700\u591A 20 \u4E2A\u4E1A\u52A1\u63A5\u53E3",{error:!0});const f=e("input.in",{value:b?.label||"",maxlength:12,placeholder:"\u4F8B\u5982\uFF1A\u6536\u85CF",style:"width:100%"}),j=e("input.in.mono",{value:b?.name||"",maxlength:32,placeholder:"save_item",style:"width:100%",disabled:!v}),D=e("input.in.mono",{value:b?.url||"https://",maxlength:300,style:"width:100%"}),R=e("textarea.in",{rows:2,maxlength:100,placeholder:"\u4F8B\u5982\uFF1A\u628A\u5546\u54C1\u52A0\u5165\u6536\u85CF\uFF0C\u7528\u6237\u8BF4\u60F3\u6536\u85CF\u65F6\u7528",style:"width:100%"});R.value=b?.description||"";const p=e("input",{type:"checkbox",checked:b?!!b.confirm:!0}),E=(H,K,A,ce)=>e("div.field",{},[e("label",{class:ce?"req":""},H),K,A?e("div.help",{},A):null]),T=await ht({title:v?"\u767B\u8BB0\u4E1A\u52A1\u63A5\u53E3":`\u7F16\u8F91\u300C${b.label}\u300D`,okText:v?"\u767B\u8BB0":"\u4FDD\u5B58",wide:!0,body:e("div",{},[e("div.grid2",{},[E("\u6309\u94AE\u540D\u79F0",f,"\u6700\u591A 12 \u4E2A\u5B57",!0),E("\u63A5\u53E3\u540D",j,v?"\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u4E0B\u5212\u7EBF\uFF0C\u5B57\u6BCD\u5F00\u5934\uFF1B\u767B\u8BB0\u540E\u4E0D\u80FD\u6539":"\u767B\u8BB0\u540E\u4E0D\u80FD\u6539",!0)]),E("\u5730\u5740",D,"\u8981\u7528 https\uFF1B\u672C\u673A\u8C03\u8BD5\u53EF\u4EE5\u7528 http://localhost",!0),E("\u8BF4\u660E",R,"\u56DE\u7B54\u6A21\u578B\u4F1A\u8BFB\u5230\uFF0C\u6700\u591A 100 \u5B57"),e("label.ck",{},[p,e("span",{},"\u6267\u884C\u524D\u8BF7\u7528\u6237\u786E\u8BA4\uFF08\u4E0B\u5355\u3001\u652F\u4ED8\u3001\u5220\u9664\u8FD9\u7C7B\u4E0D\u80FD\u64A4\u56DE\u7684\u64CD\u4F5C\uFF09")])]),onOk:async()=>{const H={name:j.value.trim(),label:f.value.trim(),url:D.value.trim(),description:R.value.trim(),confirm:p.checked,enabled:b?b.enabled!==!1:!0};if(!H.label)throw new Error("\u8BF7\u586B\u5199\u6309\u94AE\u540D\u79F0");if(!r.test(H.name))throw new Error("\u63A5\u53E3\u540D\u8981\u7528 2\u201332 \u4F4D\u5C0F\u5199\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u4E0B\u5212\u7EBF\uFF0C\u4EE5\u5B57\u6BCD\u5F00\u5934");if(v&&n.some(K=>K.name===H.name))throw new Error(`\u5DF2\u7ECF\u6709\u63A5\u53E3\u300C${H.name}\u300D`);if(!i(H.url))throw new Error("\u5730\u5740\u8981\u7528 https\uFF08\u672C\u673A\u8C03\u8BD5\u53EF\u4EE5\u7528 http://localhost\uFF09");return await d(v?[...n,H]:n.map(K=>K.name===b.name?H:K)),!0}});if(T&&F(v?"\u5DF2\u767B\u8BB0":"\u5DF2\u4FDD\u5B58"),T&&v){const H=f.value.trim(),K=[...document.querySelectorAll(".page button[aria-label]")].find(A=>A.getAttribute("aria-label").endsWith(" "+H));K&&(K.scrollIntoView({block:"center"}),K.focus({preventScroll:!0}))}}const s=(b,v)=>Ee(v,async()=>{if(!(b.confirm&&!await Fe(`\u6D4B\u8BD5\u300C${b.label}\u300D\uFF1F`,"\u6D4B\u8BD5\u4F1A\u771F\u7684\u8BF7\u6C42\u8FD9\u4E2A\u63A5\u53E3\u3002\u8BF7\u6C42\u5E26 X-Assistant-Test: 1 \u8BF7\u6C42\u5934\uFF0C\u4E1A\u52A1\u65B9\u6CA1\u6309\u5B83\u8DF3\u8FC7\u65F6\u4F1A\u771F\u7684\u6267\u884C\uFF0C\u6BD4\u5982\u4E0B\u5355\u3002",{okText:"\u53D1\u9001\u6D4B\u8BD5\u8BF7\u6C42"})))try{const f=await N(`/api/v2/components/${he(t.id)}/tools/${encodeURIComponent(b.name)}/test`,{body:{}});F(f.ok?`\u300C${b.label}\u300D\u6D4B\u8BD5\u901A\u8FC7${f.ms!=null?` \xB7 ${f.ms} ms`:""}`:`\u300C${b.label}\u300D\u6D4B\u8BD5\u5931\u8D25\uFF1A${f.error}`,{error:!f.ok})}catch(f){F(f.message,{error:!0})}}),c=b=>e("div.lib-xr",{},[e("div",{},[e("div.sm",{},[e("b",{},b.label)," ",e("span.mono.muted",{},b.name),b.confirm?" ":null,b.confirm?dt("b","\u9700\u786E\u8BA4"):null,b.enabled===!1?" ":null,b.enabled===!1?dt(null,"\u5DF2\u505C\u7528"):null]),e("div.xs.muted",{title:b.url,style:"max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"},b.url)]),e("div.row",{style:"gap:2px"},[e("button.btn.s",{type:"button",onclick:v=>s(b,v.currentTarget)},"\u6D4B\u8BD5"),e("button.ib.s",{type:"button","aria-label":`\u7F16\u8F91 ${b.label}`,"data-tip":"\u7F16\u8F91",onclick:()=>o(b)},w("edit")),Ra(b.enabled!==!1,v=>d(n.map(f=>f.name===b.name?{...f,enabled:v}:f)),{label:`\u542F\u7528 ${b.label}`}),e("button.ib.s",{type:"button","aria-label":`\u5220\u9664 ${b.label}`,"data-tip":"\u5220\u9664",onclick:async()=>{await Fe(`\u5220\u9664\u300C${b.label}\u300D\uFF1F`,"\u5DF2\u7ECF\u53D1\u51FA\u7684\u5361\u7247\u4E0A\u7684\u8FD9\u4E2A\u6309\u94AE\u4F1A\u5931\u6548\u3002",{okText:"\u5220\u9664",danger:!0})&&await d(n.filter(v=>v.name!==b.name))}},w("trash"))])]);return e("div.card",{},[en("\u4E1A\u52A1\u63A5\u53E3",e("button.btn.s",{type:"button",onclick:()=>o()},[w("plus"),"\u767B\u8BB0\u63A5\u53E3"])),n.length?e("div",{},n.map(c)):e("p.sm.muted",{style:"margin:0"},`\u5361\u7247\u6309\u94AE\u53EF\u4EE5\u8C03\u7528\u300C${t.group_name}\u300D\u7684\u63A5\u53E3`)])}function hr(t){const a="cmp-from:"+t;let n=null;try{const r=sessionStorage.getItem("route-prev")||"";/^(library(\/(offline|drafts|common))?|(effect|payloads)(\/[\w-]+)?)$/.test(r)?(n=r,sessionStorage.setItem(a,r)):n=sessionStorage.getItem(a)}catch{}return n?.startsWith("effect")?["\u667A\u80FD\u7EC4\u4EF6\u5206\u6790","#/"+n]:n?.startsWith("payloads")?["\u56DE\u4F20\u6570\u636E","#/"+n]:["\u7EC4\u4EF6\u5E93","#/"+(n||"library")]}async function Ai(t,a,n=!1){_(t,Tt(5)),await pt().catch(()=>{});let r;try{r=await N("/api/v2/components/"+encodeURIComponent(a))}catch(g){_(t,g.status===404?At("\u7EC4\u4EF6\u4E0D\u5B58\u5728",null,e("button.btn",{onclick:()=>Be("library")},"\u56DE\u5230\u7EC4\u4EF6\u5E93"),"box"):ai(g,()=>Ai(t,a)));return}const libAll=(await N("/api/v2/components").catch(()=>({components:[]}))).components;libAll.length&&libPaintUsage(libSaveUsage(libUsage(libAll)));const i=r.component,d=i.versions.find(g=>g.v===i.current),o=ie.kind==="assistant"?"\u667A\u80FD\u4EA4\u4E92\u52A9\u624B":ie.product?.name||"\u5F53\u524D\u4EA7\u54C1",s=Nt(i),c=!!i.group&&i.group!==(ie.kind==="product"?ie.id:null);if(i.status==="deleted"){if(i.published_to)return _t("library/c/"+i.published_to),Ai(t,i.published_to);_(t,At("\u8FD9\u4E2A\u8349\u7A3F\u5DF2\u7ECF\u5220\u9664",null,e("button.btn",{onclick:()=>Be("library/drafts")},"\u56DE\u5230\u8349\u7A3F\u7BB1"),"box"));return}i.id!==a&&_t("library/c/"+i.id);const b=()=>Ai(t,a),v=r.reviews.some(g=>g.status==="pending"),f=i.versions.filter(g=>g.status==="archived"),j=()=>{Da(i.group),location.reload()},D=i.status==="active"&&s,R=D?`\u5148\u5728\u300C${o}\u300D关闭`:"",p=(g,q)=>q?e("span.lib-gate",{"data-tip":q,tabindex:0},g):g,E=i.status==="draft"?libDraftActions(i,b,libAll):c?[i.status==="deprecated"?null:e("button.btn",{type:"button",onclick:j},[w("updown"),`\u5207\u5230\u300C${i.group_name}\u300D`])]:i.status==="deprecated"?[]:[e("a.btn.p",{href:libEditUrl(i,"copy")},[w("copy"),"复制并编辑"]),p(e("button.btn",{type:"button",disabled:isSystemComponent(i)||D||v,onclick:g=>la(g.currentTarget,i)},[w("edit"),"\u7F16\u8F91"]),isSystemComponent(i)?systemEditHint:R?"在组件列表里停用后才能编辑":v?"\u6709\u6539\u52A8\u5728\u5BA1\u6838\uFF0C\u5904\u7406\u540E\u624D\u80FD\u7F16\u8F91":""),isSystemComponent(i)?null:p(e("button.btn.lib-del",{type:"button",disabled:D,onclick:g=>ve(g.currentTarget)},[w("trash"),"\u5220\u9664"]),R?"在组件列表里停用后才能删除":"")];{const libSp=sessionStorage.getItem("sia-show-prompts");if(libSp&&(libSp===i.id||libSp===a)){sessionStorage.removeItem("sia-show-prompts");setTimeout(()=>libPromptDialog(i,h),300)}}async function T(g,q){await Ee(g,async()=>{try{const ne=await N(`/api/v2/components/${he(i.id)}/edit-draft`,{body:{}});q&&sessionStorage.setItem("draft-tab:"+ne.component_id,q),F(ne.existing?"\u5DF2\u6709\u4E00\u4EFD\u7F16\u8F91\u4E2D\u7684\u8349\u7A3F\uFF0C\u63A5\u7740\u6539":"\u5DF2\u5728\u8349\u7A3F\u7BB1\u5EFA\u4E86\u7F16\u8F91\u8349\u7A3F\uFF0C\u6539\u597D\u540E启用"),Be("library/c/"+ne.component_id)}catch(ne){F(ne.message,{error:!0})}})}async function H(g){let q;try{q=(await N("/api/v2/products")).products}catch(I){F(I.message,{error:!0});return}if(!q.length){F("\u8FD8\u6CA1\u6709\u63A5\u5165\u4EA7\u54C1",{error:!0});return}const ne=new Set((await N("/api/v2/components").catch(()=>({components:[]}))).components.filter(I=>I.id.startsWith(i.id+"--")&&I.status!=="deleted").map(I=>I.group));Rt(g,q.map(I=>({label:I.name,hint:ne.has(I.product_id)?"\u5DF2\u6709\u526F\u672C":I.product_id,disabled:ne.has(I.product_id),onClick:async()=>{try{const Me=await N(`/api/v2/components/${he(i.id)}/copy`,{body:{group:I.product_id}});F(`\u5DF2\u590D\u5236\u5230\u300C${I.name}\u300D`),Be("library/c/"+Me.component_id)}catch(Me){F(Me.message,{error:!0})}}})),{align:"right"})}async function K(g){if(await Fe(`\u56DE\u6EDA\u5230 v${g.v}\uFF1F`,`v${g.v} \u7ACB\u5373\u6210\u4E3A\u6B63\u5F0F\u7248\u672C\uFF0Cv${i.current} \u5F52\u6863\uFF0C\u4E4B\u540E\u8FD8\u80FD\u518D\u56DE\u6EDA\u3002`,{okText:"\u56DE\u6EDA"}))try{await N(`/api/v2/components/${i.id}/rollback`,{body:{version:g.v}}),F(`\u5DF2\u56DE\u6EDA\u5230 v${g.v}`),b()}catch(q){F(q.message,{error:!0})}}const A=(g,q)=>(async()=>{!q&&!await Fe(`\u5728\u300C${o}\u300D关闭\u300C${i.name}\u300D\uFF1F`,`\u53EA\u5F71\u54CD\u300C${o}\u300D\uFF0C\u5176\u4ED6\u4EA7\u54C1\u7167\u5E38\u7528\u3002`,{okText:"关闭",danger:!0})||await Ee(g,async()=>{try{await bn(i,q,null),F(q?`\u5DF2\u5728\u300C${o}\u300D启用`:`\u5DF2\u5728\u300C${o}\u300D关闭`),b()}catch(ne){F(ne.message,{error:!0})}})})();async function ce(g){const q=i.status!=="offline";q&&!await Fe(`\u6240\u6709\u4EA7\u54C1关闭\u300C${i.name}\u300D\uFF1F`,"\u6240\u6709\u4EA7\u54C1\u7684\u5BF9\u8BDD\u91CC\u90FD\u4E0D\u518D\u51FA\u73B0\u8FD9\u4E2A\u7EC4\u4EF6\uFF0C关闭\u540E\u53EF\u4EE5\u7F16\u8F91\u3002\u5DF2\u53D1\u51FA\u7684\u5361\u7247\u53EA\u80FD\u67E5\u770B\u3002",{okText:"\u6240\u6709\u4EA7\u54C1关闭",danger:!0})||await Ee(g,async()=>{try{q||await libBudgetCheck([{comp:i}]),await N(`/api/v2/components/${he(i.id)}/offline`,{body:{offline:q}}),F(q?`「${i.name}」已在所有产品关闭`:`\u300C${i.name}\u300D\u5DF2\u5728\u6240\u6709\u4EA7\u54C1\u6062\u590D启用`),b()}catch(ne){F(ne.message,{error:!0})}})}async function ve(g){const q=i.status==="deprecated";if(!q)try{await N(`/api/v2/components/${i.id}/deprecate`,{body:{check:!0}})}catch(ne){F(ne.message,{error:!0});return}!q&&!await Fe(`\u5220\u9664\u300C${i.name}\u300D\uFF1F`,"\u5BF9\u8BDD\u91CC\u4E0D\u518D\u7528\u8FD9\u4E2A\u7EC4\u4EF6\uFF0C\u7EC4\u4EF6\u5E93\u91CC\u4E5F\u4E0D\u518D\u663E\u793A\uFF0C\u5DF2\u53D1\u51FA\u7684\u5361\u7247\u53D8\u6210\u53EA\u8BFB\uFF1B\u7F16\u8F91\u4E2D\u7684\u8349\u7A3F\u4E00\u8D77\u5220\u9664\u3002\u5220\u9664\u540E\u4E0D\u80FD\u6062\u590D\u3002",{okText:"\u5220\u9664",danger:!0})||await Ee(g,async()=>{try{await N(`/api/v2/components/${i.id}/deprecate`,{body:{restore:q}}),F(q?"\u5DF2\u6062\u590D":`\u5DF2\u5220\u9664\u300C${i.name}\u300D`),q?b():Be("library")}catch(ne){F(ne.message,{error:!0})}})}async function O(){const g=i.versions.find(oe=>oe.v===i.current).snapshot,q=(oe,Xe={})=>{const Ge=e("input.in",Xe);return Ge.value=oe||"",Ge},ne=(oe,Xe=3,Ge={})=>{const u=e("textarea.in",{rows:Xe,...Ge});return u.value=oe||"",u},I={intent:ne(g.intent,2,{maxlength:200}),anti:ne(g.anti,2,{maxlength:200}),keywords:q((g.keywords||[]).join("\u3001")),examples:ne((g.examples||[]).join(`
`),3),submit:q(g.texts?.submit,{maxlength:20}),skip:q(g.texts?.skip,{maxlength:20}),schema:ne(JSON.stringify(g.params_schema,null,2),8,{class:"mono",spellcheck:"false"}),reason:q("",{maxlength:60,placeholder:"\u4F8B\u5982\uFF1A\u7F29\u77ED\u6309\u94AE\u6587\u6848\uFF0C\u964D\u4F4E\u8DF3\u8FC7\u7387"})},Me=e("div.lib-mb3"),je=i.renderer==="custom";je&&(I.code=ne(g.code,14,{class:"mono",spellcheck:"false","aria-label":"\u7EC4\u4EF6\u4EE3\u7801"}),I.vs=ne(JSON.stringify(g.values_schema||{type:"object"},null,2),6,{class:"mono",spellcheck:"false","aria-label":"\u6536\u96C6\u5B57\u6BB5"}));const ye=je?ca(i,g.tools_allowed||[],{onChange:()=>Ye()}):null,Ue=()=>{if(!je)return!1;try{return JSON.stringify(JSON.parse(I.vs.value))!==JSON.stringify(g.values_schema||{type:"object"})}catch{return!0}},ke=()=>I.keywords.value.split(/[、,，\s]+/).filter(Boolean),He=()=>JSON.stringify(ke())!==JSON.stringify(g.keywords||[]),We=()=>{if(He())return!0;try{if(JSON.stringify(JSON.parse(I.schema.value))!==JSON.stringify(g.params_schema))return!0}catch{return!0}return je&&(I.code.value!==(g.code||"")||Ue()||ye.changed())},Ye=()=>_(Me,We()?Ei("warn","\u8FD9\u6B21\u6539\u52A8\u8981\u5BA1\u6838\uFF0C\u901A\u8FC7\u540E\u751F\u6548"):Ei("info","\u63D0\u4EA4\u540E\u76F4\u63A5\u751F\u6548\uFF0C\u53EF\u4EE5\u56DE\u6EDA"));I.schema.addEventListener("input",Ye),I.keywords.addEventListener("input",Ye),je&&(I.code.addEventListener("input",Ye),I.vs.addEventListener("input",Ye)),Ye();const Oe=(oe,Xe,Ge)=>e("div.field",{},[e("label",{},oe),Xe,Ge?e("div.help",{},Ge):null]),nt=e("div",{},[Me,Oe("\u610F\u56FE\u63CF\u8FF0",I.intent),Oe("\u5173\u952E\u8BCD",I.keywords),Oe("\u793A\u4F8B\u95EE\u6CD5",I.examples,"\u4E00\u884C\u4E00\u6761\uFF0C\u6700\u591A 5 \u6761"),je?null:e("div.grid2",{},[Oe("\u4E3B\u6309\u94AE\u6587\u6848",I.submit,i.renderer==="plans"?"\u53EF\u7528 {name} \u4EE3\u8868\u6240\u9009\u65B9\u6848":""),Oe("\u6B21\u6309\u94AE\u6587\u6848",I.skip)]),e("details.lib-det.b",{},[e("summary",{},"\u53C2\u6570 Schema\uFF08\u6539\u52A8\u9700\u8981\u5BA1\u6838\uFF09"),I.schema]),je?e("details.lib-det.b",{},[e("summary",{},"\u4EE3\u7801\u4E0E\u6536\u96C6\u5B57\u6BB5\uFF08\u6539\u52A8\u9700\u8981\u5BA1\u6838\uFF09"),Oe("\u7EC4\u4EF6\u4EE3\u7801",I.code),Oe("\u6536\u96C6\u5B57\u6BB5",I.vs)]):null,je?Oe("\u5141\u8BB8\u8C03\u7528\u7684\u4E1A\u52A1\u63A5\u53E3",ye,"\u53EA\u80FD\u8C03\u7528\u52FE\u9009\u7684\u63A5\u53E3\uFF0C\u4E14\u8981\u7528\u6237\u5728\u5361\u7247\u91CC\u64CD\u4F5C\u624D\u89E6\u53D1"):null,Oe("\u6539\u52A8\u8BF4\u660E",I.reason)]);let Te=null;const qe=await bi(i,g,{texts:()=>({...I.submit.value?{submit:I.submit.value}:{},...I.skip.value?{skip:I.skip.value}:{}}),onChange:()=>{Ye(),Te?.()}}),De=qe.sty,at=qe.initial,hi=qe.draw,Qe=qe.pane,tt=nt;let vt="content";const Ot=e("div");Te=()=>_(Ot,ri([["content","\u5185\u5BB9"],["style","\u89C6\u89C9\u6837\u5F0F",JSON.stringify(De)!==at?Object.keys(De).length:null]],vt,oe=>{vt=oe,tt.hidden=oe!=="content",Qe.hidden=oe!=="style",Te(),oe==="style"&&hi()})),Qe.hidden=!0,Te();const It=e("div",{},[Ot,tt,Qe]),Bt=()=>JSON.stringify([...Object.values(I).map(oe=>oe.value),ye?[...ye.querySelectorAll("input:checked")].map(oe=>oe.value):null,De]),xt=Bt(),ut=await ht({title:`\u7F16\u8F91\u300C${i.name}\u300D`,wide:!0,size:"xl",okText:"\u63D0\u4EA4",body:It,dirty:()=>Bt()!==xt,onOk:async()=>{const oe={intent:I.intent.value,anti:I.anti.value,keywords:I.keywords.value.split(/[、,，\s]+/).filter(Boolean),examples:I.examples.value.split(`
`).map(Xe=>Xe.trim()).filter(Boolean),texts:{submit:I.submit.value,skip:I.skip.value},reason:I.reason.value.trim()};if(We())try{oe.params_schema=JSON.parse(I.schema.value)}catch{throw Object.assign(new Error("\u53C2\u6570 Schema \u4E0D\u662F\u5408\u6CD5\u7684 JSON"),{field:I.schema})}if(je&&I.code.value!==(g.code||"")&&(oe.code=I.code.value),Ue())try{oe.values_schema=JSON.parse(I.vs.value)}catch{throw Object.assign(new Error("\u6536\u96C6\u5B57\u6BB5\u4E0D\u662F\u5408\u6CD5\u7684 JSON"),{field:I.vs})}if(je&&ye.changed()&&(oe.tools_allowed=ye.list()),JSON.stringify(De)!==at&&(oe.style={...De},!oe.reason&&Bt().replace(JSON.stringify(De),"")===xt.replace(at,"")&&(oe.reason="\u89C6\u89C9\u6837\u5F0F\u8C03\u6574")),!oe.intent.trim())throw Object.assign(new Error("\u8BF7\u586B\u5199\u610F\u56FE\u63CF\u8FF0"),{field:I.intent});if(oe.examples.length>5)throw Object.assign(new Error("\u793A\u4F8B\u95EE\u6CD5\u6700\u591A 5 \u6761"),{field:I.examples});return N(`/api/v2/components/${i.id}/draft`,{body:{...oe,base_updated_at:i.updated_at}})}});ut&&(F(ut.component?.versions?.at(-1)?.status==="reviewing"?"\u5DF2\u63D0\u4EA4\u5BA1\u6838\uFF0C\u5728\u8349\u7A3F\u7BB1\u5904\u7406":"\u65B0\u7248\u672C\u5DF2\u751F\u6548"),b())}const h=d?.snapshot||i,J=[e("span.mono",{},i.id),`${i.category}`,i.group?`${i.group_name||i.group}\u4E13\u5C5E`:"\u901A\u7528"],C=d?.created_at||i.updated_at,U=i.status!=="deprecated"&&!(i.status==="active"&&s),W=e("button.lib-vchip.lib-vchip-h.lib-vchip-d",{type:"button","aria-haspopup":"menu","aria-label":`\u7248\u672C v${i.current}\uFF0C\u67E5\u770B\u548C\u56DE\u6EDA`,onclick:g=>Rt(g.currentTarget,[{header:U?"\u7248\u672C":"\u7248\u672C \xB7 关闭\u540E\u624D\u80FD\u56DE\u6EDA"},{label:`v${i.current}`,hint:"\u5F53\u524D",checked:!0,onClick:()=>{}},...i.versions.filter(q=>q.status==="archived").slice().sort((q,ne)=>ne.v-q.v).map(q=>({label:`v${q.v}`,hint:q.changes||"",disabled:!U,onClick:()=>K(q)}))],{matchWidth:!0})},[e("span",{},`v${i.current}`),w("down")]),L=r.reviews.filter(g=>g.type==="structure").at(-1),Z=null;let be="content"; /* 2026-12-10 用户定：详情页不要页签，视觉样式在参数字段里编辑 */const Se=e("div"),fe=e("div.lib-dbody"),xe=(g,q,ne)=>e("section.lib-tsec",{},[e("h4",{},[g,q?e("span.d",{},q):null]),...[].concat(ne)]),Ae=g=>e("dl.kv.lib-kvw",{},g.flatMap(([q,ne])=>[e("dt",{},q),e("dd",{},ne==null||ne===""||Array.isArray(ne)&&!ne.length?e("span.muted",{},"\u2014"):ne)])),ze=g=>e("div.lib-grey",{},g),Ke=g=>{const q=JSON.stringify(g||{}).match(/https:\/\/[^"\\]+/);return q?q[0]:""},ct=(g,q,ne)=>e("div.field.lib-ro",{},[e("label",{},g),e("input.in",{value:q||"",placeholder:ne,disabled:!0,"aria-label":g})]),ot=(i.tools||[]).filter(g=>g.enabled!==!1),Q=libReturnTable(i),ue=[["ver","\u7248\u672C",i.versions.length,xe("\u7EC4\u4EF6\u7248\u672C",`\u5F53\u524D v${i.current} \xB7 \u5171 ${i.versions.length} \u4E2A`,e("ul.lib-vt",{},i.versions.slice().reverse().map(g=>e("li",{class:g.status==="active"?"cur":""},[e("span.d"),e("div.h",{},[e("b",{},"v"+g.v),Wt(g.status),g.status==="archived"&&i.status!=="deprecated"?e("button.btn.g.s",{type:"button",style:"margin-left:auto",onclick:()=>K(g)},[w("rollback"),"\u56DE\u6EDA"]):null]),e("div.sm.t2",{},`${g.changes||"\u2014"} \xB7 ${g.author||""} \xB7 ${Ht(g.created_at)}`)]))))],["rule","组件 Prompts",null,xe("组件 Prompts","给回答模型看，决定什么时候用这个组件、怎么填参数",Ae([["何时使用",h.intent||i.intent||libUnset()],["何时不用",h.anti||i.anti||libUnset()],["相似组件区分",h.similar||i.similar||libUnset()],["示例问法",(h.examples||i.examples||[]).length?e("ul.lib-ex",{},(h.examples||i.examples).map(g=>e("li",{},g))):null],["填参要求",libIsFixed(i)?libUnset("内容固化，回答模型不传参数"):h.guide||i.guide?e("span.lib-pre",{},h.guide||i.guide):null],["关键词",(h.keywords||i.keywords||[]).length?e("div.lib-kw",{},(h.keywords||i.keywords).map(g=>dt(null,g))):null],["Prompt 原文",(h.prompt||i.prompt)?e("details.lib-promptfold",{},[e("summary",{},"展开"),e("pre.lib-promptpre",{},h.prompt||i.prompt)]):libUnset()]]))],["field","参数字段",Object.keys(i.params_schema?.properties||{}).length+(Object.keys(i.values_schema?.properties||{}).length||(i.collect||[]).length),xe("参数字段","组件的调用签名（Signature）",[e("div.lib-subh",{},libIsFixed(i)?"内容字段 · 内容固化，回答模型不传参数":"内容字段 · 回答模型只填「自由生成」「受限生成」的字段"),libParamTable(i),e("div.lib-subh",{style:"margin-top:16px"},"交互"),i.group?e("div.row",{style:"justify-content:flex-end;margin-bottom:8px"},e("button.btn.s",{type:"button",onclick:()=>gt()},[w("plug"),"配置业务接口"])):null,libActionTable(i,ot,h.sample||i.sample),...(libIsComposite(i)?[e("div.lib-subh",{style:"margin-top:16px"},"布局 · "+libStructureNote(i)),...(libStructure(i)||[])]:[])])],["act","动作",null,xe("动作","",[i.group?e("div.row",{style:"justify-content:flex-end;margin-bottom:8px"},e("button.btn.s",{type:"button",onclick:()=>gt()},[w("plug"),"配置业务接口"])):null,libActionTable(i,ot,h.sample||i.sample)])],["track","埋点",null,xe("埋点","组件包自动上报，不用配置",libTrackBlock(i,ot))]],Pe=xe("组件描述","",Ae([["何时使用",h.intent||i.intent||libUnset()],["何时不用",h.anti||i.anti||libUnset()]])),pe=ue.find(g=>g[0]==="act"),Ne=ue.find(g=>g[0]==="track");ue.push(["basic","组件描述",null,Pe],["acttrack","事件与回传",null,xe("事件与回传","",[e("div.lib-subh",{},"回传字段 · 用户提交后写进发回对话的那句话，回答模型据此重新判断"),Q,e("div.lib-subh",{style:"margin-top:16px"},"监测事件 · 组件包自动上报，不用配置"),libTrackBlock(i,ot)])]);void pe,void Ne;const Xt=["basic","field","acttrack"].map(g=>ue.find(q=>q[0]===g)).filter(Boolean).map(([g,,,q])=>e("div.card.lib-trblk",{"data-blk":g},q));function gt(){ht({title:`\u300C${i.name}\u300D\u7684\u4E1A\u52A1\u63A5\u53E3`,wide:!0,okText:"\u5173\u95ED",cancelText:"",body:mr(i,()=>{b()})})}const jt=()=>e("iframe.lib-component-view",{
  title:i.name+" · 组件详情与预览",src:libEditUrl(i)+"&view=detail"
}),Zt=()=>e("div.lib-statspane",{},fr(r.stats,i));async function Re(){const g=Object.keys(i.style||{}).length>0;let q=g?"custom":"theme";const ne=e("div"),I=e("div");let Me=null;const je=e("button.btn.p",{type:"button",onclick:We=>Ee(We.currentTarget,async()=>{const Ye=q==="custom"?{...Me?.sty||{}}:{};try{const Oe=await N(`/api/v2/components/${he(i.id)}/edit-draft`,{body:{}}),nt=await N(`/api/v2/components/${he(Oe.component_id)}`);await N(`/api/v2/components/${he(Oe.component_id)}/draft-edit`,{method:"PUT",body:{style:Ye,base_updated_at:nt.component.updated_at}}),F(q==="custom"?"\u6837\u5F0F\u5DF2\u5B58\u8FDB\u7F16\u8F91\u8349\u7A3F\uFF0C启用\u540E\u751F\u6548":"\u5DF2\u6539\u56DE\u8DDF\u968F\u98CE\u683C\u4E3B\u9898\uFF0C\u5B58\u8FDB\u7F16\u8F91\u8349\u7A3F\uFF0C启用\u540E\u751F\u6548",{action:"\u53BB\u8349\u7A3F启用",onAction:()=>Be("library/c/"+Oe.component_id)})}catch(Oe){F(Oe.message,{error:!0})}})},"\u5B58\u4E3A\u8349\u7A3F");let ye=null;try{const We=await N("/api/v2/themes");ye=We.themes.find(Ye=>Ye.is_default)||We.themes[0]}catch{}const Ue=e("span"),ke=i.status!=="offline",He=async()=>{if(_(Ue,ke?dt("line",q==="custom"?"\u81EA\u5B9A\u4E49":"\u8DDF\u968F\u98CE\u683C\u4E3B\u9898"):$t([["theme","\u8DDF\u968F\u98CE\u683C\u4E3B\u9898"],["custom","\u81EA\u5B9A\u4E49"]],q,We=>{q=We,He()})),je.disabled=q==="theme"&&!g,q==="custom"&&ke){_(I,e("div.lib-stage",{},nn(i,h,i.style)));return}if(q==="custom"){Me||(Me=await bi(i,h)),_(I,Me.pane);return}_(I,e("div.lib-stfollow",{},[e("div.lib-stinfo",{},[e("div.lib-subh",{},"\u73B0\u5728\u7528\u7684\u4E3B\u9898"),ye?e("div.lib-stcur",{},[e("span.th-sws",{},["primary","accent","surface","text"].map(We=>e("i",{style:`background:${ye.tokens[We]||"#fff"}`}))),e("b",{},ye.name),e("span.xs.muted",{},"\u9ED8\u8BA4")]):null,e("div.row",{style:"gap:8px;flex-wrap:wrap;margin-top:12px"},[e("a.btn.s",{href:"#/themes"+(ye?"/"+ye.id:"")},[w("palette"),"\u67E5\u770B\u98CE\u683C\u4E3B\u9898"]),ke?null:e("button.btn.s",{type:"button",onclick:()=>{q="custom",He()}},[w("sliders"),"\u6539\u6210\u81EA\u5B9A\u4E49"])])]),e("div.lib-stthemeprev",{},[e("div.lib-stph",{},[e("b",{},"\u9884\u89C8"),e("span.xs.muted",{},ye?`\u300C${ye.name}\u300D`:"")]),e("div.lib-stage",{},nn(i,h,null))])]))};return await He(),e("div.card",{},[e("div.ch",{},[e("h3",{},"\u7EC4\u4EF6\u6837\u5F0F"),Ue,e("span.sp",{style:"flex:1"}),ke?null:e("span.xs.muted",{},"存为草稿，启用后生效"),ke?null:je]),I,libStyleLevels(i)])}const et=async()=>{sessionStorage.setItem("cmp-tab:"+i.id,be),Se.hidden=!0,be==="stats"&&(be="content"),be==="content"?_(fe,jt()):(_(fe,Tt(3)),_(fe,await Re()))};t.classList.add("lib-cpage"),_(t,kt([i.name,c&&i.status!=="deprecated"?oi("off",`${i.group_name}\u4E13\u5C5E \xB7 \u5F53\u524D\u4EA7\u54C1\u4E0D\u53EF\u7528`):Wt(i.status==="active"&&!s?"offline_here":i.status==="offline"?"offline_all":i.status),v?Wt("reviewing"):null,W],null,E,Vt(i.status==="draft"?libDraftCrumbs(i,libAll):[hr(i.id),i.name]),J),Z?e("div.lib-mb4",{},Z):null,Se,fe),await et(),n&&i.status==="offline"&&!v&&E[0]&&T(E[0])}function fr(t,a){const n=e("div.card",{},en("\u5168\u5E73\u53F0\u6570\u636E",e("div.meta-r",{"data-tip":"\u5168\u90E8\u6765\u6E90\uFF0C\u4E0D\u542B\u9884\u89C8\u5BF9\u8BDD"},"\u8FD1 30 \u5929")));if(!t.exposures)return n.append(Kt("\u8FD8\u6CA1\u6709\u66DD\u5149")),n;const r=t.exposures<30?"\u66DD\u5149\u4E0D\u5230 30 \u6B21\uFF0C\u6570\u503C\u8FD8\u4E0D\u7A33\u5B9A":"";if(a.kind==="display")return n.append(...[e("div.lib-big",{},[e("span.v",{},Ut(t.exposures)),e("span.k",{},"\u6B21\u66DD\u5149")]),e("div.sm.muted",{},"\u5C55\u793A\u7C7B\u7EC4\u4EF6\u53EA\u7EDF\u8BA1\u66DD\u5149"),r?e("div.cfoot",{},r):null].filter(Boolean)),n;const i=(o,s,c,b)=>{const v=qn(o,c,Ut(s),$i(c));return b&&v.classList.add(b),v},d=[t.text_answered?`\u53E6\u6709 ${Ut(t.text_answered)} \u6B21\u6539\u7528\u6587\u5B57\u56DE\u7B54`:"",t.pending?`${Ut(t.pending)} \u6B21\u5F85\u5224\u5B9A`:""].filter(Boolean).join("\uFF0C");return n.append(...[e("div.lib-big",{"data-tip":"\u5361\u7247\u63D0\u4EA4\u540E\u4E24\u8F6E\u5185\uFF0C\u7528\u6237\u6CA1\u518D\u7528\u6587\u5B57\u91CD\u590D\u89E3\u91CA\u7684\u6BD4\u4F8B"},[e("span.v",{},$i(t.effective_rate)),e("span.k",{},`\u6709\u6548\u7387 \xB7 \u66DD\u5149 ${Ut(t.exposures)} \u6B21`)]),e("div.meters.lib-meters",{},[i("\u4EA4\u4E92",t.interacted,t.interaction_rate),i("\u63D0\u4EA4",t.submitted,t.submit_rate),i("\u6709\u6548",t.effective,t.effective_rate),i("\u8DF3\u8FC7",t.skipped,t.skip_rate,"skip")]),d||r?e("div.cfoot.lib-cfcol",{},[d?e("span",{},d):null,r?e("span",{},r):null]):null].filter(Boolean)),n}function ro(t,a="\u7EC4\u4EF6\u7ED3\u6784"){const n=(o,s,c)=>e("div.lib-sec",{},[e("h4",{},[o,s?e("span.d",{},s):null]),c]),r=t.renderer==="custom"&&t.values_schema?Oi(t.values_schema):(t.collect||[]).length?e("dl.kv.lib-kvw",{},t.collect.flatMap(o=>[e("dt.mono",{},o.key),e("dd",{},o.desc||"\u2014")])):e("div.sm.muted",{},t.kind==="display"?"\u5C55\u793A\u7C7B\u7EC4\u4EF6\u4E0D\u6536\u96C6\u4FE1\u606F":"\u7531\u6E32\u67D3\u6A21\u677F\u51B3\u5B9A"),i=t.renderer!=="custom"&&t.kind!=="display"?t.texts||{}:{},d=i.submit||i.skip?e("dl.kv.lib-kvw.lib-mt3",{},[...i.submit?[e("dt",{},"\u4E3B\u6309\u94AE\u6587\u6848"),e("dd",{},`\u300C${i.submit}\u300D`)]:[],...i.skip?[e("dt",{},"\u6B21\u6309\u94AE\u6587\u6848"),e("dd",{},`\u300C${i.skip}\u300D`)]:[]]):null;return e("div.card",{},[en(a,`${t.kind==="display"?"\u5C55\u793A\u7C7B":"\u4EA4\u4E92\u7C7B"} \xB7 ${t.renderer==="custom"?"\u4EE3\u7801\u7EC4\u4EF6":"\u6A21\u677F "+t.renderer}`),n("\u8C03\u7528\u89C4\u5219","",e("dl.kv.lib-kvw",{},[e("dt",{},"\u610F\u56FE\u63CF\u8FF0"),e("dd",{},t.intent||"\u2014"),e("dt",{},"\u8C03\u7528\u8BF4\u660E"),e("dd.lib-pre",{},t.guide||"\u2014"),e("dt",{},"\u5173\u952E\u8BCD"),e("dd",{},(t.keywords||[]).length?e("div.lib-kw",{},t.keywords.map(o=>dt(null,o))):"\u2014"),e("dt",{},"\u793A\u4F8B\u95EE\u6CD5"),e("dd",{},(t.examples||[]).length?e("ul.lib-ex",{},t.examples.map(o=>e("li",{},o))):"\u2014")])),n("\u5F85\u586B\u5B57\u6BB5","\u56DE\u7B54\u6A21\u578B\u8C03\u7528\u65F6\u586B",e("div",{},[Oi(t.params_schema),e("details.lib-det.lib-mt3",{},[e("summary",{},"\u67E5\u770B JSON Schema"),e("pre.lib-codeview",{},Ct(t.params_schema))])])),n("\u6536\u96C6\u5B57\u6BB5","\u7528\u6237\u63D0\u4EA4\u7684\u4FE1\u606F",r),n(d?"\u884C\u4E3A\u4E0E\u6587\u6848":"\u884C\u4E3A","",e("div",{},[e("div.lib-acts",{},(t.actions||[]).length?t.actions.map(o=>dt(null,Ya[o]||o)):[e("span.sm.muted",{},"\u53EA\u5C55\u793A\uFF0C\u6CA1\u6709\u64CD\u4F5C")]),d])),n("\u89C6\u89C9\u6837\u5F0F","",(()=>{const o=Object.keys(t.style||{}),s=Object.fromEntries([...Qt.flatMap(([,c])=>c.map(b=>[b[0],b[1]])),["radius","\u5706\u89D2"],["shadow","\u9634\u5F71"],["pad","\u5185\u8FB9\u8DDD"],["font","\u5B57\u4F53"],["weight","\u5B57\u91CD"],["border_w","\u8FB9\u6846\u7C97\u7EC6"],["title_weight","\u6807\u9898\u5B57\u91CD"],["opt_fg","\u9009\u9879\u6587\u5B57"],["sel_bd","\u9009\u4E2D\u8FB9\u6846"],["sel_fg","\u9009\u4E2D\u6587\u5B57"],["font_size","\u5B57\u53F7"]]);return e("div.sm.t2",{},o.length?[`\u6539\u4E86 ${o.length} \u9879\uFF1A`,o.slice(0,6).map(c=>s[c]||c).join("\u3001")+(o.length>6?" \u7B49":""),"\uFF1B\u5176\u4F59\u8DDF\u968F\u4EA7\u54C1\u9009\u7684",e("a",{href:"#/themes"},"\u98CE\u683C\u4E3B\u9898"),"\u3002"]:["\u8DDF\u968F\u4EA7\u54C1\u9009\u7684",e("a",{href:"#/themes"},"\u98CE\u683C\u4E3B\u9898"),"\u3002\u5728\u300C\u7F16\u8F91 \u203A \u89C6\u89C9\u6837\u5F0F\u300D\u91CC\u53EF\u4EE5\u5355\u72EC\u6539\u8FD9\u4E2A\u7EC4\u4EF6\u3002"])})())])}function oo(t,a){const n=Object.entries(t||{});return n.length?{empty:!1,node:e("div.lib-dist",{},n.map(([r,i])=>{const d=Object.values(i).reduce((o,s)=>o+s,0);return e("div",{},[e("div.gh",{},[r,e("span",{},`${d} \u6B21`)]),e("div.meters",{},Object.entries(i).sort((o,s)=>s[1]-o[1]).map(([o,s])=>qn(o,s/d,Ut(s),$i(s/d,0))))])}))}:{empty:!0,node:Kt(a.renderer==="clarify"?"\u8FD8\u6CA1\u6709\u63D0\u4EA4\u8BB0\u5F55":"\u53EA\u7EDF\u8BA1\u8FFD\u95EE\u7EC4\u4EF6")}}const gr={draft:["草稿","rev"],rolled_back:["启用\u540E\u56DE\u6EDA","err"],review:["\u6539\u52A8\u5F85\u5BA1\u6838","rev"]};async function un(t,a="draft"){Mt(),_(t,Tt(4));let n,r=0;try{const[j,D,R]=await Promise.all([N("/api/v2/components"),N("/api/v2/reviews"),N("/api/v2/candidates")]),p=new Map(j.components.map(A=>[A.id,A]));ba=new Map(j.components.map(A=>[A.id,A.name]));const E=new Map(R.candidates.filter(A=>A.type==="gap").map(A=>[A.key,A]));r=R.candidates.filter(A=>A.type==="gap"&&A.status==="pending").length;const T=D.reviews.filter(A=>A.status==="pending"&&p.has(A.component_id)),H=j.components.filter(A=>A.status==="draft"&&!A.reviewing),K=await Promise.all(H.map(A=>N("/api/v2/components/"+he(A.id)).catch(()=>null)));n=[...H.map((A,ce)=>{const ve=K[ce],O=ve?.component.versions.find(J=>J.v===A.current),h=ve?.component.generated||null;return{kind:"draft",st:O?.status==="rolled_back"?"rolled_back":"draft",key:"c:"+A.id,c:A,gen:h,gap:h?.from?E.get(h.from):null,checks:ve?.checks||null,at:A.updated_at,rej:(ve?.reviews||[]).some(J=>J.status==="rejected")}}),...T.map(A=>({kind:"review",st:A.type==="new"?"draft":"review",key:"r:"+A.id,c:p.get(A.component_id),r:A,checks:A.checks||null,at:A.created_at}))].filter(A=>cn(A.c,A.gap||E.get(A.c.generated?.from))).sort((A,ce)=>Date.parse(ce.at||0)-Date.parse(A.at||0))}catch(j){_(t,ai(j,()=>un(t,a)));return}const i=()=>(yt?.(),un(t,a)),d=null;if(!n.length){_(t,d,e("div.card",{},a==="review"?At("\u6CA1\u6709\u5F85\u5BA1\u6838\u7684\u7EC4\u4EF6","",null,"inbox"):At("\u8349\u7A3F\u7BB1\u662F\u7A7A\u7684","",componentCreateButton({ buttonClass: "btn", panelId: "lib-create-empty-panel" }),"inbox")));return}const o=new Set;let s=!1;const b=e("div"),v=()=>librarySelection(n.filter(dfMatch),o,"key",s,value=>{s=value},()=>{v();f()},i,true),paginate=libraryPager(()=>f()),f=()=>{const nf=n.filter(dfMatch);if(fs.dir==="asc")nf.reverse();const page=paginate(nf,fs),j=s?libraryPageCheckbox(page.rows,o,"key",()=>{v();f()}):null;_(b,nf.length?libraryTable(page.rows.map(D=>vr(D,i,s?o.has(D.key):null,R=>{R?o.add(D.key):o.delete(D.key),v(),f()})),{draft:!0,nav:page.nav,pickAll:j,sortKey:"updated",sortDir:fs.dir,onSort:()=>{fs.dir=fs.dir==="desc"?"asc":"desc";f()},foot:nf.length<n.length?`筛出 ${nf.length} 个，共 ${n.length} 个草稿`:`\u5171 ${n.length} \u4E2A\u8349\u7A3F`}):e("div.card",{},At("没有符合条件的草稿",null,e("button.btn",{onclick:()=>{Object.assign(fs,{cat:"全部",shape:"全部",q:""}),qIn.value="",drawF(),v(),f()}},"清除筛选"),"box")))};
/* 2026-12-10 用户定：草稿箱的筛选和搜索同全部组件（类型标签 + 形态下拉 + 搜索），没有「状态」 */
const fs={cat:"全部",shape:"全部",q:"",dir:"desc"},dfMatch=D=>(fs.cat==="全部"||D.c?.category===fs.cat)&&(fs.shape==="全部"||libShape(D.c)===fs.shape)&&(!fs.q||[D.c?.name,D.c?.id,D.c?.description,D.c?.intent].join(" ").toLowerCase().includes(fs.q.toLowerCase()));
const ftb=e("div.lib-filters"),drawF=()=>_(ftb,libQSlot,libraryTypeFilter(fs.cat,h=>n.filter(D=>h==="全部"||D.c?.category===h).length,h=>{fs.cat=h;o.clear();drawF();v();f()}),e("select.in.lib-fsel",{"aria-label":"组件结构",onchange:ev=>{fs.shape=ev.target.value,o.clear(),v(),f()}},LIB_SHAPES.map(h=>e("option",{value:h,selected:h===fs.shape},(h==="全部"?"全部结构":h)+"  "+n.filter(D=>h==="全部"||libShape(D.c)===h).length))));drawF();
const qIn=e("input.in.lib-q",{placeholder:"\u641C\u7D22\u540D\u79F0\u3001ID \u6216\u610F\u56FE","aria-label":"搜索草稿"});let qT=0;qIn.addEventListener("input",()=>{clearTimeout(qT),qT=setTimeout(()=>{fs.q=qIn.value.trim(),o.clear(),v(),f()},250)});_(libQSlot,e("label.search",{},[w("search"),qIn]));
_(t,d,e("div.toolbar.lib-ftool",{},[ftb,aa]),libBarEl,b),v(),f()}function so(t){if(ft(t))return e("div.lib-src",{},[e("span.k",{},"\u6539\u52A8\u8BF4\u660E"),e("span.q",{},t.r.reason||"\u2014")]);const a=t.gap?.samples||t.gen?.samples||[];if(!t.gen)return null;if(t.gen.user){const r=t.gen.inputs||{};return e("button.lib-src",{type:"button",title:"\u67E5\u770B\u586B\u5199\u5185\u5BB9",onclick:()=>ht({title:`\u300C${t.c.name}\u300D\u7684\u586B\u5199\u5185\u5BB9`,okText:"\u5173\u95ED",cancelText:null,body:e("dl.kv",{},[["\u7EC4\u4EF6\u540D\u79F0",r.name],["\u7528\u9014\u63CF\u8FF0",r.desc],["\u4EA4\u4E92\u65B9\u5F0F",r.mode],["\u6240\u5C5E\u4EA7\u54C1",r.group?t.c.group_name||r.group:"\u901A\u7528"],["\u793A\u4F8B\u63D0\u95EE",[].concat(r.questions||[]).join(`
`)],["\u793A\u4F8B\u6570\u636E",r.sample_json],["\u8981\u6536\u96C6\u7684\u5B57\u6BB5",(r.fields||[]).filter(i=>i.label).map(i=>`${i.label}${i.required?"\uFF08\u5FC5\u586B\uFF09":""}`).join("\u3001")],["\u53C2\u8003\u6837\u5F0F",r.css?`${r.css.length} \u5B57\u7B26`:""],["\u73B0\u6210\u4EE3\u7801",r.code?`${r.code.length} \u5B57\u7B26`:""],["\u6309\u94AE\u6587\u6848",[r.submit,r.skip].filter(Boolean).join(" / ")]].filter(([,i])=>i).flatMap(([i,d])=>[e("dt",{},i),e("dd.lib-pre",{},d)]))})},[e("span.k",{},"\u7528\u6237\u65B0\u589E"),e("span.q",{},t.gen.user),w("right")])}return e("button.lib-src.lib-src2",{type:"button",title:"\u67E5\u770B\u751F\u6210\u8FC7\u7A0B",onclick:()=>ht({title:`\u300C${t.c.name}\u300D\u7684\u9700\u6C42\u8BF4\u660E`,okText:"\u5173\u95ED",cancelText:null,size:"xl",body:Xa(t.gen,t.gap,t.c,{open:!0})})},[e("span.lr",{},[e("span.k",{},"\u539F\u59CB Query"),e("span.q",{},a[0]?`\u201C${a[0]}\u201D`:t.gen.query?`\u201C${t.gen.query}\u201D`:"\u5BF9\u8BDD\u5DF2\u5220\u9664"),t.gap?.total>1?e("span.n",{},`\u7B49 ${t.gap.total} \u6B21`):null]),e("span.lr",{},[e("span.k",{},"\u7EC4\u4EF6\u9700\u6C42"),e("span.q",{},[t.gen.intent||t.gap?.intent||"\u2014"," \xB7 ",di[t.gen.need||t.gap?.need]||"\u2014"])]),w("right")])}let ba=new Map;const lo=t=>t?ba.get(t)||t:"";function vr(t,a,n,r){const i=t.c,d=t.r?.after?{...i,...t.r.after,id:i.id,name:i.name}:i,o=e("input",{type:"checkbox","aria-label":`\u9009\u62E9 ${i.name}`});return o.checked=n,o.onchange=()=>r(o.checked),{key:t.key,id:i.id,name:i.name,desc:d.description||d.intent||i.description||i.intent,comp:d,sample:i.is_sample,thumb:on(d),selected:!!n,status:t.st==="draft"?Xi({draft:["草稿","rev"]},"draft",{plain:!0}):Xi(gr,t.st,{plain:!0}),pick:n==null?null:e("label.lib-tdck",{},o),type:ln(i),scope:Gr(i),source:libSource(i),version:t.r?`v${t.r.version}`:dn(i),updated:Hn(t.at),extra:[mn(t)?e("div.lib-note.err",{},`\u4E0D\u80FD发布\uFF1A${t.bad[0]}`):null],onOpen:()=>Be("library/c/"+i.id),acts:[e("button.lib-action",{type:"button",disabled:!ft(t)&&isSystemComponent(i),"data-tip":!ft(t)&&isSystemComponent(i)?systemEditHint:"",onclick:s=>{s.stopPropagation(),ft(t)?Be(`library/c/${t.c.id}`):libOpenEdit(t.c)}},ft(t)?"查看":"编辑"),e("button.lib-action",{type:"button",disabled:mn(t),onclick:s=>kr(s.currentTarget,t,a)},"发布"),sa(i,a,{draftItem:t})]}}function ua(t,a){const n=[];if(t.params_schema&&!Pt(t.sample,t.params_schema)&&n.push("\u793A\u4F8B\u53C2\u6570\u4E0D\u7B26\u5408\u5F85\u586B\u5B57\u6BB5"),a&&!a.ok&&n.push(`\u4EE3\u7801\u68C0\u67E5\u6CA1\u901A\u8FC7${a.issues?.[0]?.message?"\uFF1A"+a.issues[0].message:""}`),!n.length){const r=e("div");try{r.append(Wn(t,null,null))}catch{n.push("\u5361\u7247\u6E32\u67D3\u4E0D\u51FA\u6765")}!n.length&&r.querySelector(".empty-s, .lib-note.err")&&n.push("\u5361\u7247\u6E32\u67D3\u4E0D\u51FA\u6765\uFF0C\u68C0\u67E5\u793A\u4F8B\u53C2\u6570\u548C\u6A21\u677F");const i=r.querySelector("[data-run-error]")?.dataset.runError;i&&n.push(`\u4EE3\u7801\u8FD0\u884C\u51FA\u9519\uFF1A${i}`)}return n}const mn=t=>!!(t.bad||=t.c?ua(t.r?.after?{...t.c,...t.r.after}:t.c,t.checks):[]).length;async function hn(t,a){let n=t.r?.id;if(n||(await N(`/api/v2/components/${he(t.c.id)}/submit`,{body:{reason:t.c.source==="AI \u751F\u6210"?"AI \u751F\u6210\uFF0C\u5BA1\u6838启用":"\u5BA1\u6838启用",base_updated_at:a||t.c.updated_at}}),n=(await N("/api/v2/reviews")).reviews.find(r=>r.component_id===t.c.id&&r.status==="pending")?.id),!n)throw new Error("\u63D0\u4EA4\u540E\u6CA1\u6709\u627E\u5230\u5BA1\u6838\u5355\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5");try{return(await N(`/api/v2/reviews/${n}/approve`,{body:{comment:""}})).review?.component_id}catch(r){throw t.r||await N(`/api/v2/reviews/${n}/reject`,{body:{undo:!0}}).catch(()=>{}),r}}const ft=t=>t.kind==="review"&&t.r.type!=="new";async function ma(t){if(isSystemComponent(t.c))throw new Error("系统组件不可删除");if(t.kind==="review"){await N(`/api/v2/reviews/${t.r.id}/reject`,{body:{comment:t.r.type==="new"?"\u5220\u9664\u8349\u7A3F":"\u653E\u5F03\u8FD9\u6B21\u6539\u52A8",withdrawn:t.r.type!=="new"}}),t.r.type==="new"&&await N(`/api/v2/components/${he(t.c.id)}`,{method:"DELETE"});return}return N(`/api/v2/components/${he(t.c.id)}`,{method:"DELETE"})}async function xr(t,a,n){try{const i=await N("/api/v2/components/"+he(a.c.id));if(!ft(a)&&i.component.status!=="draft"){F(`\u300C${a.c.name}\u300D\u5DF2\u5728\u522B\u5904启用`),n();return}}catch(i){if(i.status===404){F(`\u300C${a.c.name}\u300D\u5DF2\u5728\u522B\u5904\u5220\u9664`),n();return}}await Fe(ft(a)?`\u653E\u5F03\u300C${a.c.name}\u300D\u8FD9\u6B21\u6539\u52A8\uFF1F`:`\u5220\u9664\u300C${a.c.name}\u300D\uFF1F`,ft(a)?"\u6B63\u5F0F\u7248\u672C\u4E0D\u53D7\u5F71\u54CD\u3002":"\u5220\u9664\u540E\u4E0D\u80FD\u6062\u590D\u3002",{okText:ft(a)?"\u653E\u5F03\u6539\u52A8":"\u5220\u9664",danger:!0})&&await Ee(t,async()=>{try{await ma(a),F(ft(a)?"\u5DF2\u653E\u5F03\u6539\u52A8":"\u5DF2\u5220\u9664"),n()}catch(i){F(i.message,{error:!0})}})}async function ha(t,a,n,r,i){let d=0;const o=[],s=c=>c.status===404?"\u5DF2\u5728\u522B\u5904\u5220\u9664":/只有草稿/.test(c.message)?"\u5DF2\u5728\u522B\u5904发布":c.message;await Ee(t,async()=>{for(const c of a)try{await n(c),d++}catch(b){o.push(`${c.c.name}\uFF1A${s(b)}`)}}),o.length?F(`\u5DF2${r} ${d} \u4E2A\uFF0C${o.length} \u4E2A\u6CA1\u6210\u529F\uFF1A${o.slice(0,2).join("\uFF1B")}${o.length>2?"\u2026":""}`,{error:!0}):F(`\u5DF2${r} ${d} \u4E2A\u7EC4\u4EF6`),i()}async function yr(t,a,n){const r=a.filter(o=>!mn(o)),i=a.length-r.length;if(!r.length){F(`选中的组件都没通过运行检查，不能发布：${a[0]?.bad?.[0]||""}`,{error:!0});return}if(!await libBudgetOk(r.map(o=>libDraftItem(o))))return;await Fe(`发布 ${r.length} 个组件？`,e("div",{},[e("p.lib-p",{},"发布后，模型可在当前产品中调用所选组件。其他产品的状态不变。"),e("ul.lib-samples.lib-scroll",{},r.map(o=>e("li",{},[o.c.name,ft(o)?e("span.muted",{},` \xB7 v${o.r.version} \u6539\u52A8`):null,o.rej?e("span.muted",{}," \xB7 \u4E0A\u6B21\u88AB\u9A73\u56DE"):null]))),i?e("div.lib-note.err",{},`\u53E6\u6709 ${i} \u4E2A\u6CA1\u901A\u8FC7\u8FD0\u884C\u68C0\u67E5\uFF0C\u4F1A\u8DF3\u8FC7`):null]),{okText:`发布 ${r.length} \u4E2A`})&&ha(t,r,hn,"发布",n)}async function wr(t,a,n){await Fe(`\u5220\u9664 ${a.length} \u4E2A\uFF1F`,"\u4E0D\u80FD\u6062\u590D\u3002",{okText:`\u5220\u9664 ${a.length} \u4E2A`,danger:!0})&&ha(t,a,ma,"\u5220\u9664",n)}async function kr(t,a,n){if(t.classList.contains("busy")||document.querySelector(".dlg"))return;let r=a.r,i;const d=c=>{F(c),n()};try{i=await Ee(t,()=>N("/api/v2/components/"+he(a.c.id)))}catch(c){if(c.status===404)return d(`\u300C${a.c.name}\u300D\u5DF2\u5728\u522B\u5904\u5220\u9664`);F(c.message,{error:!0});return}if(!i)return;const o=i.component;if(!r&&o.status!=="draft")return d(`\u300C${o.name}\u300D\u5DF2\u5728\u522B\u5904发布`);if(r&&!i.reviews.some(c=>c.id===r.id&&c.status==="pending"))return d(`\u300C${o.name}\u300D\u8FD9\u6B21\u6539\u52A8\u5DF2\u5728\u522B\u5904\u5904\u7406`);if(!r){const c=o.versions.find(b=>b.v===o.current);a={...a,seen:o.updated_at},r={type:"new",component_id:o.id,component_name:o.name,version:o.current,after:c?.snapshot||o,before:null,checks:i.checks||null,group:o.group||null,group_name:a.c.group_name,source:o.source,generated:o.generated||null,draft:!0}}r={...r,rejected:i.reviews.filter(c=>c.status==="rejected").at(-1)||null};{const c=ua(o,i.checks);if(c.length){F(`不能发布：${c[0]}。打开编辑改好后再发布`,{error:!0});return}}if(!await libBudgetOk([libDraftItem(a,o)]))return;const s=await ht({title:`发布「${r.component_name}」？`,okText:"发布",body:o.edit_of?da(o.name):r.type==="new"?o.group?`发布后\u5728\u300C${a.c.group_name||"\u8FD9\u4E2A\u4EA7\u54C1"}\u300D\u91CC\u9A6C\u4E0A\u53EF\u7528\u3002`:"发布后，模型可在当前产品中调用所选组件。其他产品的状态不变。":`发布\u540E v${r.version} \u9A6C\u4E0A\u751F\u6548\uFF0C\u65E7\u7248\u672C\u53EF\u4EE5\u56DE\u6EDA\u3002`,onOk:async()=>({id:await hn(a,a.seen)})});s?.id&&(F(r.type==="new"?`\u300C${r.component_name}\u300D已发布\uFF0C\u7EC4\u4EF6 ID ${s.id}`:`v${r.version} \u5DF2\u751F\u6548`),n())}function po(t,a){const n=t.after?.renderer==="custom",r=!!(t.checks&&!t.checks.ok),i=li.has(t.after?.renderer)?"display":"interactive",[d,o]=$r(t.type==="new"?{}:t.before?.params_schema,t.after?.params_schema);return e("div",{},[t.rejected?Ei("warn",`${t.rejected.comment||"\u2014"}\uFF08${t.rejected.decided_by||"\u5BA1\u6838\u4EBA"}${t.rejected.decided_at||t.rejected.created_at?" \xB7 "+Ht(t.rejected.decided_at||t.rejected.created_at):""}\uFF09`,{title:"\u4E0A\u6B21\u88AB\u9A73\u56DE\u7684\u610F\u89C1"}):null,e("div.lib-stage.lib-mb4",{},qt({id:"preview-rev-"+(t.id||t.component_id),component_id:t.component_id,component_name:t.component_name,renderer:t.after?.renderer,kind:i,params:t.after?.sample||ci({renderer:t.after?.renderer}),texts:t.after?.texts||{},state:i==="display"?"shown":"interactive",values:null,code:t.after?.code,values_schema:t.after?.values_schema,style:null},{onAction:async()=>F("\u8FD9\u662F\u9884\u89C8\uFF0C\u4E0D\u4F1A\u63D0\u4EA4")})),e("dl.kv.lib-mb4",{},[e("dt",{},"\u5F71\u54CD\u8303\u56F4"),e("dd",{},t.group?`\u53EA\u5728\u300C${t.group_name}\u300D\u91CC\u53EF\u7528`:t.type==="new"?"\u667A\u80FD\u4EA4\u4E92\u52A9\u624B\u76F4\u63A5\u53EF\u7528\uFF1B\u5404\u4E2A\u4EA7\u54C1\u4E5F\u76F4\u63A5\u53EF\u7528\uFF1B\u4E0D\u60F3\u7528\u7684\u5728\u7EC4\u4EF6\u5E93\u91CC\u5207\u5230\u90A3\u4E2A\u4EA7\u54C1\u505C\u7528":`${t.products} \u4E2A\u4EA7\u54C1\u5728\u7528`),t.reason&&!t.draft?e("dt",{},"\u6539\u52A8\u8BF4\u660E"):null,t.reason&&!t.draft?e("dd",{},t.reason):null,t.source?e("dt",{},"\u6765\u6E90"):null,t.source?e("dd",{},t.generated?.user?`\u7528\u6237\u65B0\u589E\uFF08${t.generated.user}\uFF09`:t.generated?`AI ${Za(t.generated)}`:t.source):null,e("dt",{},"\u5F62\u6001"),e("dd",{},n?"\u4EE3\u7801\u7EC4\u4EF6":`\u6A21\u677F ${t.after?.renderer||"\u2014"}`)]),t.checks?e("div.lib-mb4",{},[e("div.lib-h5",{},"\u4EE3\u7801\u68C0\u67E5"),Vn(t.checks),r?e("div.lib-note.err",{},"\u6539\u597D\u4EE3\u7801\u624D\u80FD启用"):null]):null,t.type==="new"?null:(()=>{const s=t.before||{},c=t.after||{},b=[],v=f=>(f||[]).join("\u3001")||"\u65E0";return JSON.stringify(s.keywords||[])!==JSON.stringify(c.keywords||[])&&b.push(["\u5173\u952E\u8BCD",`${v(s.keywords)} \u2192 ${v(c.keywords)}`]),(s.code||"")!==(c.code||"")&&b.push(["\u4EE3\u7801","\u6709\u6539\u52A8"]),JSON.stringify(s.tools_allowed||[])!==JSON.stringify(c.tools_allowed||[])&&b.push(["\u5141\u8BB8\u8C03\u7528\u7684\u4E1A\u52A1\u63A5\u53E3",`${v(s.tools_allowed)} \u2192 ${v(c.tools_allowed)}`]),JSON.stringify(s.values_schema||{})!==JSON.stringify(c.values_schema||{})&&b.push(["\u6536\u96C6\u5B57\u6BB5","\u6709\u6539\u52A8"]),b.length?e("dl.kv.lib-mb4",{},b.flatMap(([f,j])=>[e("dt",{},f),e("dd",{},j)])):null})(),t.type==="new"||!(o.querySelectorAll(".add").length+d.querySelectorAll(".del").length)?null:e("details.lib-det.lib-mb4",{},[e("summary",{},`\u53C2\u6570 Schema \u6539\u52A8\uFF1A\u65B0\u589E ${o.querySelectorAll(".add").length} \u884C\uFF0C\u5220\u9664 ${d.querySelectorAll(".del").length} \u884C`),e("div.lib-diffs",{},[d,o])]),a?e("div.field.lib-f0",{},[e("label",{},"\u5BA1\u6838\u610F\u89C1"),a]):null])}function fa(t,a,n,r){const i=(O,h,J,C)=>{const U=$t(O,h,J,{small:!0});return C&&U.querySelectorAll("button").forEach(W=>{W.disabled=!0}),U},d=e("div.ec-box"),o=t.renderer;let s;try{s=JSON.parse(a.value)||{on:!1}}catch{s={on:!1}}const c=s.spec||t.echo?.spec||null,b=o==="custom";if(!Si(o,c))return e("div.ec-no",{},[i([["on","\u662F"],["off","\u5426"]],"off",()=>{},!0),e("span.sm.muted",{},t.echoNo||(b?"\u8FD9\u4E2A\u7EC4\u4EF6\u7684\u63D0\u4EA4\u7ED3\u6784\u4E0D\u56FA\u5B9A\uFF0C\u6CA1\u6CD5\u7EDF\u8BA1\u3002\u4ECE\u300C\u5355\u9009\u300D\u300C\u591A\u9009\u300D\u300C\u8BC4\u5206\u300D\u300C\u786E\u8BA4\u4FE1\u606F\u300D\u57FA\u7840\u7EC4\u4EF6\u65B0\u5EFA\u7684\u53EF\u4EE5\u5F00\u542F":Va[o]||"\u5C55\u793A\u7C7B\u7EC4\u4EF6\u6CA1\u6709\u4EA4\u4E92\uFF0C\u4E0D\u9700\u8981\u56DE\u663E"))]);const v=b?{choice:[["list",c.list,"\u9009\u9879",{obj:c.obj,min:2,max:8}]],multi:[["list",c.list,"\u9009\u9879",{obj:c.obj,min:2,max:8}]],scale:[["num",c.maxKey||"max","\u6EE1\u5206"]],confirm:[["kv",c.list||"rows","\u786E\u8BA4\u5185\u5BB9"]]}[c.kind]||[]:Ka[o]||[],f=structuredClone(s.params||t.sample||{}),j={submit:t.texts?.submit||"\u63D0\u4EA4",skip:t.texts?.skip||"\u8DF3\u8FC7",...s.texts||{}};let D=!!s.on,R=e("div.lib-ferr",{role:"alert"});const p=O=>{a.value=JSON.stringify(O),a.dispatchEvent(new Event("input"))},E=(O,h,J={})=>{const C=e("input.in",{disabled:!n,...J});return C.value=O??"",C.oninput=()=>h(J.type==="number"?C.value===""?"":Number(C.value):C.value),C},T=(O,h,J)=>e("div.field.ec-f",{},[e("label",{},O),h,J?e("div.help",{},J):null]),H=(O,{obj:h,key:J,cell0:C,min:U=1,max:W=8}={},L="")=>{const Z=e("div.ec-list"),be=xe=>(C?xe?.cells?.[0]:h?xe?.[h]:xe)??"",Se=(xe,Ae)=>{C?(O[xe].cells=[...O[xe].cells||[]],O[xe].cells[0]=Ae):h?O[xe]={...typeof O[xe]=="object"?O[xe]:{},[h]:Ae}:O[xe]=Ae},fe=()=>_(Z,...O.map((xe,Ae)=>e("div.ec-li",{},[e("span.ec-ix",{},String(Ae+1)),E(be(xe),ze=>Se(Ae,ze),{placeholder:L,"aria-label":`\u7B2C ${Ae+1} \u9879`}),e("button.ib.s",{type:"button",disabled:!n||O.length<=U,"aria-label":"\u5220\u9664\u8FD9\u4E00\u9879","data-tip":"\u5220\u9664",onclick:()=>{O.splice(Ae,1),fe()}},w("x"))])),O.length<W?e("button.btn.g.s",{type:"button",disabled:!n,onclick:()=>{O.push(C?{key:"r"+Date.now().toString(36),cells:[""]}:h?{[h]:"",...J?{key:"k"+Date.now().toString(36)}:{}}:""),fe(),Z.querySelectorAll("input")[O.length-1]?.focus()}},[w("plus"),"\u6DFB\u52A0"]):null);return fe(),Z},K=()=>v.map(([O,h,J,C={}])=>{if(O==="list")return f[h]=Array.isArray(f[h])?f[h]:[],T(J,H(f[h],C),C.min?`${C.min}\u2013${C.max} \u9879`:null);if(O==="text")return T(J,E(f[h],U=>{f[h]=U}));if(O==="num")return T(J,E(f[h],U=>{f[h]=U},{type:"number"}));if(O==="bool"){const U=e("input",{type:"checkbox",disabled:!n});return U.checked=!!f[h],U.onchange=()=>{f[h]=U.checked},e("label.ec-ck",{},[U,J])}if(O==="groups")return f[h]=Array.isArray(f[h])?f[h]:[],e("div.ec-groups",{},f[h].map((U,W)=>e("div.ec-grp",{},[T(`\u95EE\u9898 ${W+1}`,E(U.label,L=>{U.label=L})),T("\u9009\u9879",H(U.options||=[],{min:2,max:8}))])));if(O==="kv"){f[h]=Array.isArray(f[h])?f[h]:[];const U=W=>Array.isArray(W);return T(J,e("div.ec-list",{},f[h].map((W,L)=>e("div.ec-li.kv",{},[E(U(W)?W[0]:W.label,Z=>{U(W)?W[0]=Z:W.label=Z},{placeholder:"\u540D\u79F0","aria-label":`\u7B2C ${L+1} \u884C\u540D\u79F0`}),E(U(W)?W[1]:W.value,Z=>{U(W)?W[1]=Z:W.value=Z},{placeholder:"\u5185\u5BB9","aria-label":`\u7B2C ${L+1} \u884C\u5185\u5BB9`})]))))}return null}),A=()=>{const O=[];String(f.title||"").trim()||O.push("\u6807\u9898");for(const[h,J,C,U={}]of v){if(h==="list"){const W=(f[J]||[]).map(L=>U.cell0?L?.cells?.[0]:U.obj?L?.[U.obj]:L);W.some(L=>!String(L??"").trim())&&O.push(`${C}\u6709\u7A7A\u7684`),W.length<(U.min??1)&&O.push(`${C}\u81F3\u5C11 ${U.min??1} \u9879`),new Set(W.map(L=>String(L).trim())).size!==W.length&&O.push(`${C}\u6709\u91CD\u590D`)}h==="text"&&!String(f[J]??"").trim()&&O.push(C),h==="num"&&(f[J]===""||f[J]==null||Number.isNaN(Number(f[J])))&&O.push(C),h==="groups"&&(f[J]||[]).forEach((W,L)=>{(!String(W.label||"").trim()||(W.options||[]).some(Z=>!String(Z).trim())||(W.options||[]).length<2)&&O.push(`\u95EE\u9898 ${L+1}`)})}return["number","range"].includes(o)&&Number(f.min)>=Number(f.max)&&O.push("\u6700\u5927\u503C\u8981\u5927\u4E8E\u6700\u5C0F\u503C"),!b&&!String(j.submit||"").trim()&&O.push("\u63D0\u4EA4\u6309\u94AE"),O},ce=e("button.btn.p.s",{type:"button",disabled:!n,onclick:()=>{const O=A();if(R.textContent=O.length?`\u8FD8\u6CA1\u586B\u597D\uFF1A${O.slice(0,3).join("\u3001")}${O.length>3?" \u7B49":""}`:"",O.length)return;o==="rank"&&(f.items=f.items.map(J=>String(J).trim())),o==="checklist"&&(f.items=f.items.map((J,C)=>({key:J.key||`item${C+1}`,...J}))),s={on:!0,params:structuredClone(f),texts:{...j},...c?{spec:c}:{}},p(s),r();const h=d.querySelector(".ec-act .xs");h&&(h.textContent="\u5DF2\u66F4\u65B0\u53F3\u4FA7\u9884\u89C8\u3002\u5728\u9884\u89C8\u91CC\u63D0\u4EA4\uFF0C\u7EC4\u4EF6\u4E0B\u65B9\u4F1A\u51FA\u73B0\u7FA4\u4F53\u56DE\u663E\uFF1B\u70B9\u300C\u786E\u8BA4\u5E76\u8FD0\u884C\u300D\u540E\u4FDD\u5B58")}},"\u786E\u8BA4"),ve=()=>_(d,e("div.ec-q",{},[e("span",{},"\u662F\u5426\u7FA4\u4F53\u51B3\u7B56\u56DE\u663E"),i([["on","\u662F"],["off","\u5426"]],D?"on":"off",O=>{D=O==="on",D||(s={...s,on:!1,...c?{spec:c}:{}},p(s),r()),ve()},!n)]),D?e("div.ec-form",{},[e("div.help.ec-tip",{},"\u5F00\u542F\u540E\u7EC4\u4EF6\u5185\u5BB9\u5199\u6B7B\u3001\u7EDF\u4E00\u4E0B\u53D1\uFF1A\u6A21\u578B\u53EA\u51B3\u5B9A\u4EC0\u4E48\u65F6\u5019\u8C03\u7528\uFF0C\u4E0D\u80FD\u6539\u4E0B\u9762\u7684\u6587\u5B57\u3002"),T("\u6807\u9898",E(f.title,O=>{f.title=O},{maxlength:40})),"description"in(t.sample||{})||"description"in f?T("\u8BF4\u660E\uFF08\u9009\u586B\uFF09",E(f.description,O=>{f.description=O},{maxlength:60})):null,...K(),b?null:e("div.ec-two",{},[T("\u63D0\u4EA4\u6309\u94AE",E(j.submit,O=>{j.submit=O},{maxlength:10})),T("\u8DF3\u8FC7\u6309\u94AE",E(j.skip,O=>{j.skip=O},{maxlength:10}))]),e("div.ec-act",{},[ce,e("span.xs.muted",{},s.on?"\u786E\u8BA4\u540E\u53F3\u4FA7\u9884\u89C8\u6309\u56FA\u5B9A\u5185\u5BB9\u663E\u793A\uFF1B\u5728\u9884\u89C8\u91CC\u63D0\u4EA4\uFF0C\u7EC4\u4EF6\u4E0B\u65B9\u51FA\u73B0\u7FA4\u4F53\u56DE\u663E":"\u786E\u8BA4\u540E\u53F3\u4FA7\u9884\u89C8\u6309\u56FA\u5B9A\u5185\u5BB9\u663E\u793A"),R])]):null);return ve(),d}function ga(t,a){const n=a.component,r=n.versions.find(l=>l.v===n.current),i=r?.status==="draft"||r?.status==="rolled_back",d=n.renderer==="custom",o=a.reviews.filter(l=>l.version===n.current&&l.status==="rejected").at(-1),s=a.reviews.find(l=>l.version===n.current&&l.status==="pending");let c=a.checks,b=d?n.code||"":null,v=!1;const f=async()=>{try{const l=await N("/api/v2/components/"+he(n.id));_(t),ga(t,l)}catch(l){F(l.message,{error:!0})}},j=(l,m={})=>{const k=e("input.in",{disabled:!i,...m});return k.value=l??"",k},D=(l,m,k={})=>{const S=e("textarea.in",{rows:m,disabled:!i,...k});return S.value=l??"",S},R=l=>D(Ct(l),10,{class:"lib-json",spellcheck:"false"}),p={name:j(n.name,{maxlength:20}),description:D(n.description||n.intent,2,{maxlength:200}),scenario:D(n.scenario||"",2,{maxlength:200}),examples:D((n.examples||[]).join(`
`),3,{maxlength:400}),intent:D(n.intent,2,{maxlength:200}),anti:D(n.anti,2,{maxlength:200}),guide:D(n.guide,4,{maxlength:800}),keywords:j((n.keywords||[]).join("\u3001"),{maxlength:200}),params_schema:R(n.params_schema),sample:R(n.sample),prompt:D(n.prompt??Xn(n),14,{class:"lib-code",spellcheck:"false","aria-label":"Prompts",maxlength:4e3})};d?(p.values_schema=R(n.values_schema||{type:"object"}),p.code=D(n.code||"",22,{class:"lib-code",spellcheck:"false","aria-label":"\u7EC4\u4EF6\u4EE3\u7801"}),p.tools_allowed=ca(n,n.tools_allowed||[],{disabled:!i})):(p.tpl_css=D(n.tpl_css??Zn(n.renderer),10,{class:"lib-code",spellcheck:"false","aria-label":"CSS"}),p.tpl_js=D(n.tpl_js??ea(n.renderer),10,{class:"lib-code",spellcheck:"false","aria-label":"JS"})),p.echo=e("textarea",{hidden:!0}),p.echo.value=JSON.stringify(n.echo||{on:!1});const E=Object.fromEntries(Object.keys(p).map(l=>[l,e("div.lib-ferr",{role:"alert"})])),T=()=>Object.fromEntries(Object.entries(p).map(([l,m])=>[l,m.value]));let H=T();p.code&&p.code.addEventListener("keydown",l=>{if(l.key!=="Tab"||l.shiftKey)return;l.preventDefault();const m=p.code.selectionStart,k=p.code.selectionEnd;p.code.setRangeText("  ",m,k,"end"),p.code.dispatchEvent(new Event("input"))});const K=l=>{E[l].textContent="";try{const m=JSON.parse(p[l].value);if(!m||typeof m!="object"||Array.isArray(m))throw new Error("\u9700\u8981\u662F\u4E00\u4E2A JSON \u5BF9\u8C61");return m}catch(m){E[l].textContent=`JSON \u683C\u5F0F\u4E0D\u5BF9\uFF1A${m.message}`;return}},A=e("div.lib-stage.s"),ce=e("div.lib-log"),ve=e("div");let O="live";const h=e("div"),J=(l,m,k)=>{ce.prepend(e("div.it",{},[e("div.top",{},[e("b",{},l),k==null?null:oi(k?"ok":"err",k?"\u7B26\u5408\u6536\u96C6\u5B57\u6BB5":"\u4E0D\u7B26\u5408\u6536\u96C6\u5B57\u6BB5",{plain:!0})]),m!==void 0?e("pre",{},JSON.stringify(m,null,2)):null,e("div.xs.muted",{},new Date().toLocaleTimeString())]))};let C=null;const U=()=>{let l;try{l=JSON.parse(p.sample.value)}catch{_(A,Kt("\u793A\u4F8B\u53C2\u6570\u4E0D\u662F\u5408\u6CD5\u7684 JSON","warn"));return}let m=null;if(p.values_schema)try{m=JSON.parse(p.values_schema.value)}catch{m=null}let k=null;try{k=JSON.parse(p.params_schema.value)}catch{}const S=n.kind||(li.has(n.renderer)?"display":"interactive"),$={id:"preview-"+n.id,component_id:n.id,component_name:p.name.value||n.name,renderer:n.renderer,kind:S,params:l,texts:n.texts||{},state:S==="display"?"shown":O==="ro"?"expired":"interactive",values:null,code:p.code?p.code.value:void 0,tpl_css:p.tpl_css?.value,tpl_js:p.tpl_js?.value,values_schema:m,style:null};{let ae=null;try{ae=JSON.parse(p.echo.value)}catch{}if(ae?.on&&Si(n.renderer,ae.spec)&&ae.params&&$.kind!=="display"){const we=Ln(n.renderer,ae.params,ae.spec);Object.assign($,{params:ae.params,texts:{...$.texts||{},...ae.texts||{}},echo_on:!0,echo_spec:ae.spec}),C&&O!=="ro"&&we&&Object.assign($,{state:"submitted",values:C,echo:{others:Dn(we.r,we.p,"preview|"+n.id)}})}}const Y=k&&!Pt(l,k)?e("div.lib-note.err",{},"\u793A\u4F8B\u53C2\u6570\u4E0D\u7B26\u5408\u5F85\u586B\u5B57\u6BB5\uFF0C\u4E0D\u80FD启用"):null;let re;try{re=qt($,{onAction:async(ae,we,se)=>{if(we==="submit"){J("\u63D0\u4EA4",se,m?Pt(se,m):null);let Ve=null;try{Ve=JSON.parse(p.echo.value)}catch{}Ve?.on&&Si(n.renderer,Ve.spec)&&(C=se,U())}else we==="skip"?J("\u8DF3\u8FC7"):we==="link"?J("\u6253\u5F00\u94FE\u63A5",se):we==="tool"&&J(`\u8C03\u7528\u4E1A\u52A1\u63A5\u53E3 ${se?.name||""}\uFF08\u8C03\u8BD5\u65F6\u4E0D\u771F\u7684\u8C03\u7528\uFF09`,se?.payload||{})}})}catch{re=Kt(`\u793A\u4F8B\u53C2\u6570\u548C\u6A21\u677F ${n.renderer} \u5BF9\u4E0D\u4E0A\uFF0C\u6539\u793A\u4F8B\u53C2\u6570\u6216\u6362\u56DE\u539F\u6765\u7684\u4EA4\u4E92\u5F62\u5F0F`,"warn")}_(A,Y,re),_n(),Qn(A)},W=()=>_(h,$t([["live","\u53EF\u4EA4\u4E92"],["ro","\u53EA\u8BFB"]],O,l=>{O=l,W(),U()},{small:!0})),L=()=>d&&b!==p.code.value,Z=()=>_(ve,d?Vn(c,{stale:L()&&!!c}):e("div.sm.muted",{},"\u6A21\u677F\u7EC4\u4EF6\u5728启用\u65F6\u68C0\u67E5\u793A\u4F8B\u53C2\u6570"));let be=null,Se=!1;const fe=()=>be!=null&&JSON.stringify(T())!==be,xe=()=>`${Ue} \xB7 ${v?"\u672A\u786E\u8BA4":n.updated_at?ji(n.updated_at):"\u672A\u4FDD\u5B58\u8FC7"}`;let Ae,ze=null;const Ke=()=>{v=JSON.stringify(T())!==JSON.stringify(H)||!!ze?.changed(),oe?.(),gi?.(),Z(),pe()};for(const l of Object.values(p))l.addEventListener("input",Ke);const ct=d?e("button.btn.s",{type:"button",disabled:!i,onclick:l=>Ee(l.currentTarget,async()=>{try{c=await N("/api/v2/components/check",{body:{code:p.code.value}}),b=p.code.value,Z(),pe()}catch(m){F(m.message,{error:!0})}})},[w("shield"),"\u68C0\u67E5\u4EE3\u7801"]):null,ot=e("button.btn",{type:"button",onclick:l=>Ee(l.currentTarget,St)},"\u4FDD\u5B58"),Q=e("button.btn.p",{type:"button",onclick:Xt},"启用"),ue=e("button.btn",{type:"button",onclick:async l=>{const m=l.currentTarget;await Vi(m,!0),!Se&&(v?await Ee(m,St):F("\u5DF2\u786E\u8BA4\uFF0C\u5185\u5BB9\u6CA1\u6709\u53D8\u5316"))}},"\u786E\u8BA4\u5E76\u8FD0\u884C"),Pe=e("span.xs.muted");function pe(){let l=!0;try{const $=JSON.parse(p.sample.value),Y=JSON.parse(p.params_schema.value);l=Pt($,Y)}catch{l=!1}const m=fe(),k=Ne(),S=i?Se?"\u5361\u7247\u8FD0\u884C\u4E0D\u4E86\uFF0C\u6539\u597D\u540E\u518D\u70B9\u300C\u786E\u8BA4\u300D":m?"\u5185\u5BB9\u6709\u4FEE\u6539\uFF0C\u5148\u70B9\u300C\u786E\u8BA4\u300D":v?"\u6709\u4FEE\u6539\u8FD8\u6CA1\u786E\u8BA4":l?d&&!c?"\u5148\u68C0\u67E5\u4EE3\u7801":d&&L()?"\u4EE3\u7801\u6539\u8FC7\u4E86\uFF0C\u8981\u91CD\u65B0\u68C0\u67E5":d&&!c.ok?"\u4EE3\u7801\u68C0\u67E5\u6CA1\u901A\u8FC7":"":"\u793A\u4F8B\u53C2\u6570\u4E0D\u7B26\u5408\u5F85\u586B\u5B57\u6BB5":"";ot.disabled=!i||!v,Q.disabled=!i||!!S||k,ue.disabled=!i,Pe.textContent=i?v?"\u6709\u672A\u786E\u8BA4\u7684\u4FEE\u6539":S:"",Pe.className=i&&v?"lib-unsaved":"xs muted"}function Ne(){if(!n.edit_of||!ke||v)return!1;const l=ke.versions?.find(S=>S.v===ke.current)?.snapshot;if(!l)return!1;const m=I(l),k=T();return m.name=ke.name,Object.keys(m).every(S=>m[S]===k[S])&&JSON.stringify(n.style||{})===JSON.stringify(l.style||{})}async function bt(l){await Fe(`\u5220\u9664\u8349\u7A3F\u300C${n.name}\u300D\uFF1F`,"\u8349\u7A3F\u548C\u7248\u672C\u8BB0\u5F55\u4E00\u8D77\u5220\u9664\uFF0C\u4E0D\u80FD\u6062\u590D\u3002",{okText:"\u5220\u9664\u8349\u7A3F",danger:!0})&&await Ee(l,async()=>{try{await N(`/api/v2/components/${he(n.id)}`,{method:"DELETE"}),v=!1,F("\u8349\u7A3F\u5DF2\u5220\u9664"),Be("library/drafts")}catch(m){F(m.message,{error:!0})}})}async function St(){M?.value.trim()&&(V([...B(),M.value.trim()]),M.value="");const l={...De?{change_note:De.slice(0,60)}:{},...at?{mode:at}:{},prompt:p.prompt.value,name:p.name.value.trim(),description:p.description.value.trim(),scenario:p.scenario.value.trim(),examples:p.examples.value.split(`
`).map($=>$.trim()).filter(Boolean).slice(0,5),intent:p.intent.value.trim(),anti:p.anti.value.trim(),guide:p.guide.value.trim(),keywords:p.keywords.value.split(/[、,，\s]+/).map($=>$.trim()).filter(Boolean),...p.tpl_css?{tpl_css:p.tpl_css.value,tpl_js:p.tpl_js.value}:{}};E.name.textContent=l.name?"":"\u8BF7\u586B\u5199\u7EC4\u4EF6\u540D\u79F0";let m=!l.name;for(const $ of["params_schema","sample","values_schema"]){if(!p[$])continue;const Y=K($);Y===void 0?m=!0:l[$]=Y}l.params_schema&&l.params_schema.type!=="object"&&(E.params_schema.textContent='\u5F85\u586B\u5B57\u6BB5\u7684 type \u5FC5\u987B\u662F "object"',m=!0),l.values_schema&&l.values_schema.type!=="object"&&(E.values_schema.textContent='\u6536\u96C6\u5B57\u6BB5\u7684 type \u5FC5\u987B\u662F "object"',m=!0),p.code&&(l.code=p.code.value);try{l.echo=JSON.parse(p.echo.value)}catch{}p.tools_allowed&&(l.tools_allowed=JSON.parse(p.tools_allowed.value));const k=!!ze?.changed();if(k&&(l.style={...ze.sty}),m){const $=Object.keys(E).find(ae=>E[ae]?.textContent),Y=$&&p[$],re=$&&E[$].closest(".field")?.querySelector("label")?.textContent.trim();if(F(re?`\u300C${re}\u300D\u9700\u8981\u4FEE\u6B63\uFF1A${E[$].textContent}`:$?`${{params_schema:"\u5F85\u586B\u5B57\u6BB5",values_schema:"\u6536\u96C6\u5B57\u6BB5",sample:"\u793A\u4F8B\u53C2\u6570"}[$]||"\u5B57\u6BB5"}\u9700\u8981\u4FEE\u6B63\uFF1A${E[$].textContent}`:"\u6709\u5B57\u6BB5\u9700\u8981\u4FEE\u6B63",{error:!0}),Y){wn=$==="name"?"basic":$==="code"?"code":"field",Y.closest("details")?.setAttribute("open",""),Y.setAttribute("aria-invalid","true");{const we=Y.closest(".col");we&&we.scrollTo({top:we.scrollTop+Y.getBoundingClientRect().top-we.getBoundingClientRect().top-we.clientHeight/3,behavior:"smooth"})}Y.focus({preventScroll:!0}),Y.addEventListener("input",()=>Y.removeAttribute("aria-invalid"),{once:!0})}return}const S=H;try{const $=await N(`/api/v2/components/${he(n.id)}/draft-edit`,{method:"PUT",body:{...l,base_updated_at:n.updated_at}});if(n.updated_at=$.component.updated_at,H=T(),v=!1,$.checks&&(c=$.checks,b=p.code.value),n.current=$.component.current,n.versions=$.component.versions||n.versions,Ue=`v${n.current}`,Ki(),ne(),oe(),vi(),k&&(n.style={...ze.sty},ze=null,ti(),Wi==="style"&&(ze=await bi(n,n,{onChange:()=>{Ke(),ti()}}),_(xi,ze.pane))),r?.status==="rolled_back"){F(`\u5DF2\u4FDD\u5B58\u4E3A\u65B0\u7248\u672C v${$.component.current}`),f();return}if(l.mode){F(`\u5DF2\u4FDD\u5B58\uFF0C\u7C7B\u578B\u6539\u4E3A\u300C${l.mode}\u300D`),f();return}jn.textContent=l.name,Z(),pe(),gi(),document.activeElement===Q&&Q.blur(),F(`\u5DF2\u4FDD\u5B58\u4E3A v${n.current}`)}catch($){if($.status===404){F("\u8FD9\u4EFD\u8349\u7A3F\u5DF2\u5728\u522B\u5904\u5220\u9664\uFF0C\u6CA1\u80FD\u4FDD\u5B58\u3002\u8FD9\u9875\u7684\u5185\u5BB9\u8FD8\u5728\uFF0C\u53EF\u4EE5\u590D\u5236 Prompts \u548C\u4EE3\u7801\u540E\u65B0\u5EFA\u7EC4\u4EF6",{error:!0,action:"\u65B0\u5EFA\u7EC4\u4EF6",onAction:()=>window.open("./single-component-create-design/","_blank")});return}/同名|名称/.test($.message)&&(E.name.textContent=$.message,Ri("basic")),F($.message,{error:!0,...$.status===409?{action:"\u5237\u65B0",onAction:async()=>{v&&!await Fe("\u5237\u65B0\u5E76\u4E22\u6389\u8FD9\u9875\u7684\u4FEE\u6539\uFF1F","\u8FD9\u9875\u8FD8\u6CA1\u4FDD\u5B58\u7684\u4FEE\u6539\u4F1A\u4E22\u5931\u3002",{okText:"\u5237\u65B0",danger:!0})||(v=!1,f())}}:{}})}}async function Xt(){{const m=await Cn(!0);if(m.length){const k=m.some(([,S])=>S==="field"||S==="code");Se=k,k?Fn(m):(_(ei,e("span",{},[w("warn"),`启用\u524D\u8981\u8865\u4E0A\uFF1A${m.map(S=>S[0]).join("\uFF1B")}`])),Ri(m[0][1])),pe(),F(k?"卡片运行不了，不能启用":"还有内容没填好，不能启用",{error:!0});return}}if(!await libBudgetOk([{comp:n,replaces:n.edit_of||null}]))return;const l=await ht({title:`启用「${p.name.value.trim()||n.name}」？`,okText:"启用",body:e("p.lib-p",{},n.edit_of?da(n.name):n.group?`启用\u540E\u5728\u300C${n.group_name||"\u8FD9\u4E2A\u4EA7\u54C1"}\u300D\u91CC\u9A6C\u4E0A\u53EF\u7528\u3002`:"启用后，模型可在当前产品中调用所选组件。其他产品的状态不变。"),onOk:()=>hn({c:n},n.updated_at).then(m=>({id:m}))});l?.id&&(v=!1,F(n.edit_of?"已启用新版本":`已启用\uFF0C\u7EC4\u4EF6 ID ${l.id}`),Be("library/c/"+l.id))}const gt=async l=>{if(!v)return;const m=l.target.closest('#nav button:not(.np-trig), a[href^="#"]');m&&(l.preventDefault(),l.stopImmediatePropagation(),await Fe("\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF1F","\u79BB\u5F00\u540E\uFF0C\u4FEE\u6539\u4F1A\u4E22\u5931\u3002",{okText:"\u653E\u5F03\u4FEE\u6539",danger:!0})&&(v=!1,m.click()))},jt=l=>{v&&(l.preventDefault(),l.returnValue="")};document.addEventListener("click",gt,!0),addEventListener("beforeunload",jt);const Zt=Qi(()=>v?{title:"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF1F",body:"\u79BB\u5F00\u540E\uFF0C\u4FEE\u6539\u4F1A\u4E22\u5931\u3002"}:null),Re=()=>{Zt(),document.removeEventListener("click",gt,!0),removeEventListener("beforeunload",jt),clearTimeout(Ae)},et={echo:["echo"],prompt:["prompt"],basic:["name","description","scenario"],rule:["intent","anti","guide","keywords","examples"],params:["params_schema","sample"],collect:["values_schema"],code:["code","tpl_css","tpl_js"]},g={},q=(l,m=!0)=>{for(const[k,S]of Object.entries(et))g[k]&&S.some($=>l.has($))&&g[k].classList.toggle("is-upd",m);for(const k of Object.keys(p))p[k].classList?.toggle("upd",m&&l.has(k))},ne=()=>{for(const l of Object.values(g))l.classList.remove("is-upd");for(const l of Object.values(p))l.classList?.remove("upd")},I=l=>({prompt:l.prompt??Xn(l),name:l.name||n.name||"",description:l.description||"",scenario:l.scenario||"",intent:l.intent||"",anti:l.anti||"",guide:l.guide||"",keywords:(l.keywords||[]).join("\u3001"),examples:(l.examples||[]).join(`
`),params_schema:Ct(l.params_schema||{type:"object",properties:{}}),sample:Ct(l.sample||{}),...p.values_schema?{values_schema:Ct(l.values_schema||{type:"object"})}:{},...p.code?{code:l.code||""}:{},...p.tpl_css?{tpl_css:l.tpl_css??Zn(n.renderer),tpl_js:l.tpl_js??ea(n.renderer)}:{}}),Me=[],je=(l,m)=>{const k=new Set;for(const[S,$]of Object.entries(l))p[S]&&S!=="tools_allowed"&&p[S].value!==$&&(p[S].value=$,k.add(S));return Me.forEach(S=>S()),ne(),q(k),Ke(),vi(),Ea(),k},ye=[];let Ue=`v${n.current}`,ke=null,He=I(n.init_snapshot||n.versions[0]?.snapshot||n);n.edit_of&&N("/api/v2/components/"+he(n.edit_of)).then(l=>{ke=l.component;const m=ke.versions?.find(k=>k.v===(n.generated?.base_version??ke.current));m?.snapshot&&!n.init_snapshot&&(He=I(m.snapshot)),vi(),pe()}).catch(()=>{});const We={live:"\u7EBF\u4E0A",archived:"\u5386\u53F2",rolled_back:"\u5DF2\u56DE\u6EDA",draft:"\u8349\u7A3F",reviewing:"\u5BA1\u6838\u4E2D",rejected:"\u9A73\u56DE"},Ye=l=>{const k=(n.versions||[]).slice().sort((S,$)=>$.v-S.v).filter(S=>S.snapshot).map(S=>({label:`v${S.v}${S.v===n.current?"\uFF08\u5F53\u524D\uFF09":""}`,hint:`${S.changes||"\u4FDD\u5B58"} \xB7 ${Ht(S.created_at)}`,icon:S.v===n.current?"check":"rollback",disabled:S.v===n.current&&!v,onClick:()=>Oe(`v${S.v}`,S.snapshot)}));k.length||k.push({label:"\u8FD8\u6CA1\u6709\u5176\u4ED6\u7248\u672C",disabled:!0}),Rt(l,k,{align:"left",matchWidth:!0})},Oe=async(l,m)=>{if(!await Fe(`\u56DE\u6EDA\u5230\u300C${l}\u300D\uFF1F`,"\u628A\u90A3\u4E00\u7248\u7684\u5185\u5BB9\u586B\u8FDB\u7F16\u8F91\u5668\uFF0C\u4FDD\u5B58\u540E\u751F\u6548\uFF1B\u73B0\u5728\u7684\u6539\u52A8\u4F1A\u88AB\u66FF\u6362\u3002",{okText:"\u56DE\u6EDA"}))return;const k=je(I(m),l);F(k.size?`\u5DF2\u56DE\u6EDA\u5230\u300C${l}\u300D\uFF0C\u4FDD\u5B58\u540E\u751F\u6548`:"\u5185\u5BB9\u548C\u73B0\u5728\u4E00\u6837")},nt=async()=>{await Fe("\u6062\u590D\u9ED8\u8BA4\uFF1F",n.edit_of?"\u5185\u5BB9\u6062\u590D\u6210\u7EBF\u4E0A\u7248\u672C\uFF0C\u6CA1\u4FDD\u5B58\u7684\u6539\u52A8\u548C\u8FD9\u6B21\u751F\u6210\u7684\u5185\u5BB9\u4F1A\u88AB\u66FF\u6362\u3002":"\u5185\u5BB9\u6062\u590D\u6210\u6700\u521D\u751F\u6210\u7684\u7248\u672C\uFF0C\u6CA1\u4FDD\u5B58\u7684\u6539\u52A8\u4F1A\u88AB\u66FF\u6362\u3002",{okText:"\u6062\u590D\u9ED8\u8BA4"})&&(je(He,n.edit_of?"\u7EBF\u4E0A\u7248\u672C":"\u6700\u521D\u7248\u672C"),ne(),F("\u5DF2\u6062\u590D\u9ED8\u8BA4\uFF0C\u4FDD\u5B58\u540E\u751F\u6548"))},Te=e("textarea.in.lib-askq",{rows:1,maxlength:300,placeholder:"\u8BF4\u8BF4\u8981\u600E\u4E48\u6539\uFF0C\u4F8B\u5982\uFF1A\u6539\u6210\u591A\u9009\uFF0C\u6700\u591A\u9009 3 \u9879","aria-label":"\u4FEE\u6539\u8981\u6C42",disabled:!i});Te.addEventListener("input",()=>{Te.style.height="auto",Te.style.height=Math.min(Te.scrollHeight,120)+"px"});let qe="",De="",at="";const hi=e("select.in.s.lib-askm",{"aria-label":"\u4EA4\u4E92\u5F62\u5F0F",disabled:!i,onchange:l=>{qe=l.target.value}},[["","\u5F62\u5F0F\u4E0D\u53D8"],["\u9009\u62E9","\u6539\u6210\u9009\u62E9"],["\u586B\u5199","\u6539\u6210\u586B\u5199"],["\u5C55\u793A","\u6539\u6210\u5C55\u793A"]].map(([l,m])=>e("option",{value:l},m))),Qe=e("div.lib-askres"),tt=e("button.btn.p.s",{type:"button",disabled:!i,onclick:l=>Ee(l.currentTarget,async()=>{const m=Te.value.trim();if(!m&&!qe){Te.focus(),_(Qe,e("span.lib-askerr",{},[w("warn"),"\u5199\u4E00\u53E5\u4FEE\u6539\u8981\u6C42\uFF0C\u6216\u6362\u4E2A\u4EA4\u4E92\u5F62\u5F0F"]));return}_(Qe,e("span.muted",{},`\u6B63\u5728\u7528\u300C${Bt()}\u300D\u751F\u6210\u2026`));try{const k=await N("/api/v2/components/compose",{body:{inputs:{name:p.name.value.trim()||n.name,desc:p.description.value.trim().length>=10?p.description.value.trim():n.intent||n.name+"\uFF0C\u6309\u9700\u8981\u8C03\u6574",mode:qe||n.category,sample_json:p.sample.value,questions:p.examples.value.split(`
`).map(se=>se.trim()).filter(Boolean)},instruction:m||`\u6539\u6210${qe}`,prev:{name:p.name.value.trim(),instructions:[]}}}),S=k.def,$={},Y=(se,Ve)=>{Ve!=null&&p[se]&&($[se]=typeof Ve=="string"?Ve:Ct(Ve))};if(qe&&qe!==n.category)Y("intent",S.intent),Y("description",S.description),Y("scenario",S.scenario),Y("keywords",[...new Set([...p.keywords.value.split(/[、,，\s]+/).filter(Boolean),...S.keywords||[]])].join("\u3001")),Y("params_schema",S.params_schema),Y("sample",S.sample);else if(!d&&S.sample){let se={};try{se=JSON.parse(p.sample.value)||{}}catch{}Object.keys(S.sample).every(lt=>lt in se)&&Object.keys(se).every(lt=>lt in S.sample)&&Y("sample",S.sample)}if(!Object.entries($).some(([se,Ve])=>p[se]&&p[se].value!==Ve)){_(Qe,e("span.lib-askerr",{},[w("warn"),"\u8FD9\u6761\u8981\u6C42\u6CA1\u80FD\u6539\u51FA\u65B0\u5185\u5BB9\uFF0C\u6362\u4E2A\u8BF4\u6CD5\uFF0C\u6216\u76F4\u63A5\u7F16\u8F91\u4E0B\u9762\u7684\u5B57\u6BB5"]));return}qe&&qe!==n.category&&(at=qe),ye.length||ye.push({label:"\u751F\u6210\u524D",sub:"\u8FD9\u6B21\u751F\u6210\u4E4B\u524D\u7684\u5185\u5BB9",vals:T()});const re=`\u751F\u6210 ${ye.length}`;De=m||`\u6539\u6210${qe}`;const ae=je($,re);ye.push({label:re,sub:De.slice(0,30),vals:T()});const we=Object.entries({basic:"\u57FA\u672C\u4FE1\u606F",rule:"\u8C03\u7528\u89C4\u5219",params:"\u5F85\u586B\u5B57\u6BB5",collect:"\u6536\u96C6\u5B57\u6BB5",code:"\u4EE3\u7801"}).filter(([se])=>et[se].some(Ve=>ae.has(Ve))).map(([,se])=>se);_(Qe,e("span",{},[e("b",{},re),we.length?` \xB7 \u6539\u4E86${we.join("\u3001")}`:" \xB7 \u5185\u5BB9\u6CA1\u6709\u53D8\u5316"]),...(k.changes||[]).filter(se=>!/重名|匹配关键词|示例提问当作/.test(se)).slice(0,3).map(se=>e("span.muted",{},se)),e("span.sp"),vt()),Te.value="",Te.style.height=""}catch(k){_(Qe,e("span.lib-askerr",{},[w("warn"),k.code==="NO_MODEL"||/模型/.test(k.message)?`\u751F\u6210\u5931\u8D25\uFF1A${k.message}`:`\u751F\u6210\u5931\u8D25\uFF1A${k.message||"\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u7ED3\u679C"}`]),e("span.sp"),e("button.btn.s",{type:"button",onclick:()=>tt.click()},[w("refresh"),"\u91CD\u8BD5"]))}})},[w("spark"),"\u751F\u6210"]),vt=()=>{const l=ye.findIndex(m=>m.label===Ue);return l>0?e("button.btn.g.s",{type:"button",onclick:()=>{const m=ye[l-1];je(m.vals,m.label),_(Qe,e("span",{},[e("b",{},`\u5DF2\u64A4\u9500\u5230\u300C${m.label}\u300D`)]),e("span.sp"),vt())}},[w("rollback"),"\u64A4\u9500"]):null},Ot=e("span.lib-askgm");let It=null;const Bt=()=>It?.selectedOptions?.[0]?.textContent||"\u751F\u6210\u6A21\u578B",xt=e("div.card.lib-aibar",{},[e("div.lib-genrow",{},[e("span.lib-genic",{},w("spark")),Te,hi,Ot,tt]),Qe]),ut={code:()=>Ji,keywords:()=>z,examples:()=>X,params_schema:()=>g.params?.querySelector(".lib-stwrap"),values_schema:()=>g.collect?.querySelector(".lib-stwrap")},oe=()=>{$n?.();const l=T();for(const[m,k]of Object.entries(Xe))_(k,i&&He[m]!=null&&l[m]!==He[m]?e("button",{type:"button",onclick:S=>{S.preventDefault(),S.stopPropagation(),je({[m]:He[m],...m==="params_schema"&&He.sample!=null?{sample:He.sample}:{}},Ue)}},"\u6062\u590D\u9ED8\u8BA4"):null);for(const m of Object.keys(p)){const k=l[m]!==H[m];p[m].classList?.toggle("chg",k),ut[m]?.()?.classList.toggle("chg",k)}for(const[m,k]of Object.entries(et)){const S=g[m];if(!S)continue;const $=k.filter(re=>p[re]&&l[re]!==H[re]).length,Y=S.querySelector(".lib-chgb");Y&&_(Y,$?[e("span",{},`\u5DF2\u6539 ${$} \u5904`),e("button",{type:"button",onclick:()=>{const re={};for(const ae of k)p[ae]&&(re[ae]=H[ae]);je(re,Ue),ne(),F("\u5DF2\u64A4\u9500\u672C\u6A21\u5757\u7684\u4FEE\u6539")}},"\u64A4\u9500")]:[])}},Xe={},Ge=l=>Xe[l]||=e("span.lib-rst"),u=(l,m)=>e("div.lib-flab",{},[m,Ge(l)]),y=(l,m,k,S,$)=>{const Y=Object.keys(p).find(ae=>p[ae]===m),re=e("span.lib-rst");return Y&&(Xe[Y]=re),e("div.field",{},[e("div.lib-flab",{},[e("label",{class:$?"req":""},l),re]),m,S?e("div.help",{},S):null,k?E[k]:null])},x=(l,m,k,S)=>{const $=e("section.card.lib-part.lib-mod",{"data-mod":l},[e("div.ch",{},[e("h3",{},m),k?e("span.lib-msub",{},k):null,e("span.lib-updb",{},"\u5DF2\u66F4\u65B0"),e("span.lib-chgb")]),...S]);return l&&(g[l]=$),$},z=e("div.lib-kws"),M=e("input.lib-kwin",{placeholder:"\u52A0\u5173\u952E\u8BCD\uFF0C\u56DE\u8F66\u786E\u8BA4",maxlength:12,disabled:!i,"aria-label":"\u6DFB\u52A0\u5173\u952E\u8BCD"}),B=()=>p.keywords.value.split(/[、,，\s]+/).map(l=>l.trim()).filter(Boolean),V=l=>{p.keywords.value=[...new Set(l)].join("\u3001"),p.keywords.dispatchEvent(new Event("input")),te(),Le()},te=()=>_(z,[...B().map(l=>e("span.lib-kwchip",{},[l,i?e("button",{type:"button","aria-label":`\u5220\u9664\u5173\u952E\u8BCD ${l}`,onclick:()=>V(B().filter(m=>m!==l))},w("x")):null])),M]);M.addEventListener("keydown",l=>{if((l.key==="Enter"||l.key==="\u3001"||l.key===",")&&!l.isComposing){l.preventDefault();const m=M.value.trim();m&&(V([...B(),m]),M.value="",z.querySelector(".lib-kwin")?.focus())}else l.key==="Backspace"&&!M.value&&B().length&&(V(B().slice(0,-1)),M.focus())});const X=e("div.lib-exs"),ge=()=>p.examples.value.split(`
`).map(l=>l.trim()).filter(Boolean),$e=l=>{p.examples.value=l.join(`
`),p.examples.dispatchEvent(new Event("input"))},Le=()=>{const l=ge(),m=B();_(X,[...l.map((k,S)=>{const $=e("input.in",{value:k,maxlength:80,disabled:!i,"aria-label":`\u793A\u4F8B\u95EE\u6CD5 ${S+1}`});$.value=k,$.addEventListener("input",()=>{const re=ge();re[S]=$.value,p.examples.value=re.join(`
`),p.examples.dispatchEvent(new Event("input"))}),$.addEventListener("change",()=>{$e(ge().map(re=>re.trim()).filter(Boolean)),Le()});const Y=m.filter(re=>k.includes(re));return e("div.lib-exrow",{},[e("span.lib-exn",{},String(S+1)),$,e("span"+(Y.length?".lib-hit":".lib-miss"),{"data-tip":Y.length?`\u547D\u4E2D\u5173\u952E\u8BCD\uFF1A${Y.join("\u3001")}`:"\u6CA1\u547D\u4E2D\u4EFB\u4F55\u5173\u952E\u8BCD\uFF0C\u53EF\u4EE5\u628A\u95EE\u6CD5\u91CC\u7684\u8BCD\u52A0\u6210\u5173\u952E\u8BCD"},Y.length?`\u547D\u4E2D ${Y.length}`:"\u672A\u547D\u4E2D"),i?e("button.ib.s",{type:"button","aria-label":"\u5220\u9664\u8FD9\u6761\u95EE\u6CD5",onclick:()=>{$e(ge().filter((re,ae)=>ae!==S)),Le()}},w("trash")):null])}),i&&l.length<5?e("button.btn.g.s.lib-exadd",{type:"button",onclick:()=>{$e([...ge(),"\u65B0\u7684\u95EE\u6CD5"]),Le(),X.querySelectorAll("input")[ge().length-1]?.select()}},[w("plus"),"\u6DFB\u52A0\u95EE\u6CD5"]):null,!l.length&&!i?e("div.lib-empty",{},"\u6CA1\u6709\u793A\u4F8B\u95EE\u6CD5"):null])};Me.push(te,Le),te(),Le();const Je=[["string","\u6587\u672C"],["integer","\u6574\u6570"],["number","\u6570\u503C"],["boolean","\u662F / \u5426"],["array","\u5217\u8868"],["object","\u5BF9\u8C61"]],P=(l,m)=>{const k=e("div");let S="table";const $=()=>{try{const ae=JSON.parse(p[l].value);return ae&&typeof ae=="object"&&!Array.isArray(ae)?ae:null}catch{return null}},Y=(ae,we)=>{if(p[l].value=Ct(ae),p[l].dispatchEvent(new Event("input")),m&&we){let se={};try{se=JSON.parse(p.sample.value)||{}}catch{}we(se),p.sample.value=Ct(se),p.sample.dispatchEvent(new Event("input"))}re()},re=()=>{const ae=$(),we=e("span.lib-sthr",{},[Ge(l),$t([["table","\u8868\u683C"],["json","JSON"]],S,le=>{S=le,re()},{small:!0})]);if(S==="json"||!ae)return _(k,e("div.lib-sthead",{},[ae?null:e("span.lib-note.err",{},"JSON \u683C\u5F0F\u4E0D\u5BF9\uFF0C\u4FEE\u597D\u540E\u624D\u80FD\u7528\u8868\u683C"),e("span.sp"),we]),p[l],E[l]);const se=Object.entries(ae.properties||{}),Ve=new Set(ae.required||[]),lt=(le,Ie)=>{const it=structuredClone(ae);it.properties||={},le(it),Y(it,Ie)},Ta=([le,Ie])=>{const it=e("input.in.s.mono",{value:le,maxlength:40,disabled:!i,"aria-label":"\u5B57\u6BB5\u540D"});it.value=le,it.onchange=()=>{const ee=it.value.trim().replace(/\s+/g,"_");if(!ee||ee===le||ae.properties[ee]){it.value=le,ee&&ee!==le&&F("\u5B57\u6BB5\u540D\u91CD\u590D",{error:!0});return}lt(de=>{de.properties=Object.fromEntries(Object.entries(de.properties).map(([ni,Ma])=>[ni===le?ee:ni,Ma])),de.required&&(de.required=de.required.map(ni=>ni===le?ee:ni))},de=>{le in de&&(de[ee]=de[le],delete de[le])})};const Gi=Array.isArray(Ie.type)?Ie.type[0]:Ie.type||"string",ii=e("select.in.s",{disabled:!i,"aria-label":"\u7C7B\u578B"},Je.map(([ee,de])=>e("option",{value:ee},de)));ii.value=Gi;const Pa=(ee,de)=>de==="integer"?Math.round(Number(ee))||0:de==="number"?Number(ee)||0:de==="boolean"?ee===!0||ee==="true"||ee==="\u662F":de==="array"?Array.isArray(ee)?ee:ee==null||ee===""?[]:[ee]:de==="object"?ee&&typeof ee=="object"&&!Array.isArray(ee)?ee:{}:Array.isArray(ee)?ee.join("\u3001"):ee==null?"":String(ee);ii.onchange=()=>lt(ee=>{const de=ee.properties[le];de.type=ii.value,de.type!=="string"&&delete de.maxLength,de.type==="array"&&!de.items&&(de.items={type:"string"})},m?ee=>{le in ee&&(ee[le]=Pa(ee[le],ii.value))}:null);const yi=e("input",{type:"checkbox",disabled:!i,"aria-label":"\u5FC5\u586B"});yi.checked=Ve.has(le),yi.onchange=()=>lt(ee=>{const de=new Set(ee.required||[]);yi.checked?de.add(le):de.delete(le),ee.required=[...de]});const wi=e("input.in.s",{maxlength:30,disabled:!i,placeholder:"\u663E\u793A\u540D","aria-label":"\u663E\u793A\u540D"});wi.value=Ie.title||Ie.description||"",wi.onchange=()=>lt(ee=>{ee.properties[le].title=wi.value.trim()});const ki=e("input.in.s",{type:"number",min:1,max:2e3,disabled:!i||Gi!=="string",placeholder:Gi==="string"?"\u4E0D\u9650":"\u2014","aria-label":"\u6700\u5927\u957F\u5EA6"});ki.value=Ie.maxLength??"",ki.onchange=()=>lt(ee=>{const de=Math.round(Number(ki.value));de>0?ee.properties[le].maxLength=Math.min(2e3,de):delete ee.properties[le].maxLength});const Na=Ie.enum?`${Ie.enum.length} \u4E2A\u9009\u9879`:Ie.items?.enum?`${Ie.items.enum.length} \u4E2A\u9009\u9879`:Ie.type==="array"&&Ie.items?.type==="object"?`${Object.keys(Ie.items.properties||{}).length} \u4E2A\u5B50\u5B57\u6BB5`:"";return e("tr",{},[e("td",{},it),e("td",{},ii),e("td.c",{},yi),e("td",{},wi),e("td",{},ki),e("td.sm.muted",{},Na||"\u2014"),e("td",{},i?e("button.ib.s",{type:"button","aria-label":`\u5220\u9664\u5B57\u6BB5 ${le}`,onclick:()=>lt(ee=>{delete ee.properties[le],ee.required&&(ee.required=ee.required.filter(de=>de!==le))},ee=>{delete ee[le]})},w("trash")):null)])},qa=i?e("button.btn.g.s",{type:"button",onclick:()=>{let le=se.length+1;for(;ae.properties?.[`field_${le}`];)le++;const Ie=`field_${le}`;lt(it=>{it.properties[Ie]={type:"string",title:"\u65B0\u5B57\u6BB5"}},it=>{it[Ie]=""})}},[w("plus"),"\u6DFB\u52A0\u5B57\u6BB5"]):null;_(k,e("div.lib-sthead",{},[e("span.sm.t2",{},se.length?`${se.length} \u4E2A\u5B57\u6BB5 \xB7 ${Ve.size} \u4E2A\u5FC5\u586B`:""),e("span.sp"),we]),e("div.lib-stwrap"+(se.length?"":".empty"),{},e("table.lib-ftab",{},[e("thead",{},e("tr",{},["\u5B57\u6BB5\u540D","\u7C7B\u578B","\u5FC5\u586B","\u663E\u793A\u540D","\u6700\u5927\u957F\u5EA6","\u9009\u9879",""].map(le=>e("th",{},le)))),e("tbody",{},se.length?se.map(Ta):e("tr",{},e("td.lib-stnone",{colspan:7},"\u8FD8\u6CA1\u6709\u5B57\u6BB5")))])),qa,E[l])};return Me.push(re),re(),k},G=e("details.lib-det.lib-mt3",{},[e("summary",{},["\u793A\u4F8B\u53C2\u6570\uFF08\u9884\u89C8\u7528\uFF0C\u8981\u7B26\u5408\u5F85\u586B\u5B57\u6BB5\uFF09",Ge("sample")]),p.sample,E.sample]),me=(l,m,k)=>e("div.lib-bh"+(m?"":".off"),{},[e("b",{},l),...k]),_e=n.actions||[],Ze=n.group?`\u53EA\u5728\u300C${n.group_name||n.group}\u300D\u91CC\u7528`:"\u901A\u7528\uFF1A\u6240\u6709\u4EA7\u54C1\u90FD\u80FD\u7528",mt=x("basic","\u57FA\u672C\u4FE1\u606F",null,[e("div.lib-2f",{},[y("\u7EC4\u4EF6\u540D\u79F0",p.name,"name","\u6700\u591A 20 \u5B57\uFF0C\u4E0D\u80FD\u548C\u5DF2\u6709\u7EC4\u4EF6\u91CD\u540D",!0),e("div.field",{},[e("label",{},"\u7EC4\u4EF6\u7C7B\u578B"),e("div.lib-roval",{},[dt("b",`${n.category}`),e("span.sm.muted",{},d?"\u4EE3\u7801\u7EC4\u4EF6":`\u6A21\u677F ${n.renderer}`)])])]),y("\u7EC4\u4EF6\u63CF\u8FF0",p.description,null,"\u4E00\u4E24\u53E5\u8BDD\u8BF4\u8FD9\u4E2A\u7EC4\u4EF6\u662F\u4EC0\u4E48\u3001\u505A\u4EC0\u4E48"),y("\u9002\u7528\u573A\u666F",p.scenario,null,"\u7528\u6237\u5728\u4EC0\u4E48\u60C5\u51B5\u4E0B\u4F1A\u7528\u5230\u5B83"),e("div.lib-2f",{},[e("div.field",{},[e("label",{},"\u9002\u7528\u8303\u56F4"),e("div.lib-roval",{},[w(n.group?"box":"layers"),e("span",{},Ze)])]),e("div.field",{},[e("label",{},"\u6765\u6E90"),e("div.lib-roval",{},e("span",{},n.edit_of?`\u7F16\u8F91\u81EA ${n.edit_of}`:n.source==="\u590D\u5236"?"\u590D\u5236":n.generated?.user?"\u65B0\u589E":"AI \u751F\u6210"))])])]),st=x("rule","\u8C03\u7528\u89C4\u5219","\u51B3\u5B9A\u56DE\u7B54\u6A21\u578B\u4EC0\u4E48\u65F6\u5019\u8C03\u7528",[y("\u610F\u56FE\u63CF\u8FF0",p.intent,null,"\u81F3\u5C11 6 \u4E2A\u5B57",!0),y("\u8C03\u7528\u8BF4\u660E",p.guide,null,"\u5199\u7ED9\u56DE\u7B54\u6A21\u578B\uFF1A\u6BCF\u4E2A\u5F85\u586B\u5B57\u6BB5\u600E\u4E48\u53D6\u503C\uFF0C\u54EA\u4E9B\u4FE1\u606F\u4E0D\u80FD\u7F16\u9020"),e("div.field",{},[u("keywords",e("label",{},"\u5173\u952E\u8BCD")),z]),e("div.field",{},[u("examples",e("label",{},["\u793A\u4F8B\u95EE\u6CD5",e("span.lib-lsub",{},"\u6700\u591A 5 \u6761")])),X])]),Jt=x("params","\u5F85\u586B\u5B57\u6BB5","\u56DE\u7B54\u6A21\u578B\u8C03\u7528\u65F6\u586B",[P("params_schema",!0),G]),xn=x("collect","\u6536\u96C6\u5B57\u6BB5","\u7528\u6237\u5728\u5361\u7247\u91CC\u63D0\u4EA4\u7684\u4FE1\u606F",[p.values_schema?P("values_schema",!1):(n.collect||[]).length?e("table.lib-ftab.ro",{},[e("thead",{},e("tr",{},[e("th",{},"\u5B57\u6BB5\u540D"),e("th",{},"\u8BF4\u660E")])),e("tbody",{},n.collect.map(l=>e("tr",{},[e("td.mono",{},l.key),e("td",{},l.desc||"\u2014")])))]):e("div.lib-empty",{},n.kind==="display"?"\u5C55\u793A\u7C7B\u7EC4\u4EF6\u4E0D\u6536\u96C6\u4FE1\u606F":"\u7531\u6E32\u67D3\u6A21\u677F\u51B3\u5B9A")]),ka=x("behave","\u884C\u4E3A",null,[me("\u8DF3\u8F6C\u94FE\u63A5",_e.includes("link"),[e("input.in",{disabled:!0,placeholder:_e.includes("link")?"\u7531\u56DE\u7B54\u6A21\u578B\u6309\u53C2\u6570\u586B\u5165 https \u94FE\u63A5":"\u8FD9\u4E2A\u7EC4\u4EF6\u6CA1\u6709\u8DF3\u8F6C"})]),me("\u8C03\u7528\u4E1A\u52A1\u63A5\u53E3",!!p.tools_allowed||_e.includes("tool"),[p.tools_allowed||e("input.in",{disabled:!0,placeholder:"\u8FD9\u4E2A\u7EC4\u4EF6\u4E0D\u8C03\u7528\u4E1A\u52A1\u63A5\u53E3"})]),e("div.lib-subh",{style:"margin-top:4px"},"\u52A8\u4F5C\u7ED1\u5B9A \xB7 \u6309\u94AE \u2192 action"),Jn(n)]),fi=x("track","\u57CB\u70B9","\u7FFB\u8BD1\u5668\u81EA\u52A8\u4E0A\u62A5\uFF0C\u4E0D\u7528\u914D\u7F6E",[Rn(n)]),$a=e("section.card.lib-part.lib-verpane"),_a=l=>{const m=I(l),k=T();return Object.keys(m).every(S=>S==="name"||m[S]===k[S])},Ea=()=>{const l=($,Y,re,ae)=>e("li"+(re?".cur":""),{},[e("span.d"),e("div.h",{},[e("b",{},$),re?dt("b","\u5F53\u524D\u7F16\u8F91"):null,ae]),Y?e("div.sm.t2",{},Y):null]),m=($,Y)=>i?e("button.btn.g.s",{type:"button",style:"margin-left:auto",onclick:Y},[w("rollback"),$]):null,k=ye.slice().reverse().map($=>l($.label,$.sub,$.label===Ue&&!fe(),$.label===Ue&&!fe()?null:m("\u5207\u5230\u8FD9\u4E00\u7248",()=>{je($.vals,$.label),F(`\u5DF2\u5207\u5230\u300C${$.label}\u300D`)}))),S=(ke?.versions||n.versions||[]).slice().sort(($,Y)=>Y.v-$.v).filter($=>$.snapshot);_($a,e("div.ch",{},[e("h3",{},"\u7248\u672C"),e("span.lib-msub",{},"\u5207\u5230\u4EFB\u610F\u4E00\u7248\uFF0C\u5185\u5BB9\u586B\u8FDB\u7F16\u8F91\u5668\uFF0C\u4FDD\u5B58\u540E\u751F\u6548")]),k.length?[e("div.lib-subh",{},"\u8FD9\u6B21\u7F16\u8F91"),e("ul.lib-vt",{},k)]:null,e("div.lib-subh",{style:k.length?"margin-top:12px":""},ke?`\u7EBF\u4E0A\u7EC4\u4EF6 ${n.edit_of}`:"\u5DF2\u4FDD\u5B58\u7684\u7248\u672C"),S.length?e("ul.lib-vt",{},S.map($=>l(`v${$.v}`,`${ke&&$.v===ke.current?"\u7EBF\u4E0A\u5F53\u524D \xB7 ":""}${$.changes||"\u2014"} \xB7 ${$.author||""} \xB7 ${Ht($.created_at)}`,!1,_a($.snapshot)?e("span.sm.muted",{style:"margin-left:auto"},"\u548C\u73B0\u5728\u4E00\u6837"):m("\u56DE\u6EDA\u5230\u8FD9\u4E00\u7248",()=>Oe(`v${$.v}`,$.snapshot))))):e("div.lib-empty",{},"\u8FD8\u6CA1\u6709\u5176\u4ED6\u7248\u672C"))},Fa=x("prompt","Prompts",null,[u("prompt",e("span")),Gn(p.prompt,"Prompts"),E.prompt]),Ji=ir(d?p.code:null,i,Me,n.renderer,d?null:{css:p.tpl_css,js:p.tpl_js},i?l=>Vi(l):null),Ca=x("code","\u4EE3\u7801",d?"\u901A\u8FC7 window.CMP \u62FF\u53C2\u6570\u3001\u63D0\u4EA4\u7ED3\u679C":null,[d?u("code",e("span")):null,Ji,d?E.code:null,d?e("details.lib-det.lib-mt3",{},[e("summary",{},"\u6865\u63A5\u63A5\u53E3 window.CMP"),e("pre.lib-codeview",{},`CMP.params    \u56DE\u7B54\u6A21\u578B\u586B\u5165\u7684\u53C2\u6570
CMP.readonly  true \u65F6\u53EA\u8BFB\u5C55\u793A\uFF0C\u8981\u7981\u7528\u6240\u6709\u8F93\u5165
CMP.values    \u5DF2\u63D0\u4EA4\u7684\u503C
CMP.submit(values)        \u63D0\u4EA4
CMP.skip()                \u8DF3\u8FC7
CMP.action(name, payload) \u89E6\u53D1\u884C\u4E3A
CMP.resize()              \u5185\u5BB9\u9AD8\u5EA6\u53D8\u5316\u540E\u8C03\u7528`)]):null]),za=x("echo","\u7FA4\u4F53\u51B3\u7B56\u56DE\u663E",Si(n.renderer,n.echo?.spec)?"\u63D0\u4EA4\u540E\u5728\u7EC4\u4EF6\u4E0B\u65B9\u663E\u793A\u5927\u5BB6\u7684\u9009\u62E9":null,[fa(n,p.echo,i,()=>{C=null,U(),be=JSON.stringify(T()),gi?.()})]),yn=[["prompt","Prompts",[Fa],["prompt"]],["echo","\u7FA4\u4F53\u51B3\u7B56\u56DE\u663E",[za],["echo"]],["code","\u4EE3\u7801",[Ca],["code"]]];let wn="basic";const kn=e("div.lib-kpanes",{},yn.flatMap(l=>l[2])),$n=()=>{},Ri=l=>{const m={basic:"prompt",rule:"prompt",field:"code",code:"code"}[l]||l;m==="code"&&Ji.show?.("js"),wn=m;const k=yn.find($=>$[0]===m)?.[2][0];if(!k)return;const S=k.closest(".col");S&&S.scrollTo({top:S.scrollTop+k.getBoundingClientRect().top-S.getBoundingClientRect().top-8,behavior:"smooth"}),k.querySelector("input:not([disabled]), textarea:not([disabled])")?.focus({preventScroll:!0})},Sa=e("div.col.lib-ecol",{},[kn]);let Ui=!1,Hi=null;N("/api/v2/themes").then(l=>{const m=l.themes.find(k=>k.is_default)||l.themes[0];Hi=m?{...qi,...si(structuredClone(m.tokens))}:null,_n()}).catch(()=>{});const _n=()=>{if(A.removeAttribute("style"),A.classList.toggle("is-dark",Ui),!Hi)return;const l={...Hi,...n.style||{}};Nn(A,Ui?{...l,dark:l.dark||Et(l)}:Gt(l),{dark:Ui})},En=e("div.lib-pvh"),ei=e("div.lib-pvmsg"),Fn=(l,m="\u65E0\u6CD5\u6B63\u5E38\u8FD0\u884C")=>{_(A,e("div.lib-pvfail",{},[e("div.h",{},[w("warn"),e("b",{},m)]),e("ul",{},l.map(([k,S])=>e("li",{},[k,S?e("button.btn.g.s",{type:"button",onclick:()=>Ri(S)},"\u53BB\u4FEE\u6539"):null])))])),_(ei)},gi=()=>{if(Ki(),!i)return;const l=JSON.stringify(T())!==be;A.classList.toggle("stale",l),_(ei,l?e("span",{},[w("info"),"\u5185\u5BB9\u6709\u4FEE\u6539\uFF0C\u70B9\u300C\u786E\u8BA4\u300D\u67E5\u770B\u65B0\u5361\u7247"]):null)};async function Cn(l=!1){const m=[],k=(Y,re,ae)=>{if(!p[Y])return null;try{const we=JSON.parse(p[Y].value);if(!we||typeof we!="object"||Array.isArray(we))throw 0;return we}catch{return m.push([`${re}\u7684 JSON \u683C\u5F0F\u4E0D\u5BF9`,ae]),null}},S=k("params_schema","\u5F85\u586B\u5B57\u6BB5","field"),$=k("sample","\u793A\u4F8B\u53C2\u6570","field");if(k("values_schema","\u6536\u96C6\u5B57\u6BB5","field"),S&&$&&!Pt($,S)&&m.push(["\u793A\u4F8B\u53C2\u6570\u4E0D\u7B26\u5408\u5F85\u586B\u5B57\u6BB5\uFF08\u7F3A\u5FC5\u586B\u9879\u6216\u7C7B\u578B\u4E0D\u5BF9\uFF09","field"]),l&&!p.name.value.trim()&&m.push(["\u7EC4\u4EF6\u540D\u79F0\u6CA1\u586B","basic"]),l&&p.intent.value.trim().length<6&&m.push(["\u610F\u56FE\u63CF\u8FF0\u81F3\u5C11 6 \u4E2A\u5B57","rule"]),d)try{const Y=await N("/api/v2/components/check",{body:{code:p.code.value}});if(c=Y,b=p.code.value,Z(),!Y.ok)for(const re of Y.issues||[])m.push([`\u4EE3\u7801\uFF1A${re.message||re}`,"code"])}catch(Y){m.push([`\u4EE3\u7801\u68C0\u67E5\u5931\u8D25\uFF1A${Y.message}`,"code"])}if(!m.length){U(),A.querySelector(".empty-s, .lib-note.err")&&m.push(["\u5361\u7247\u6E32\u67D3\u4E0D\u51FA\u6765\uFF0C\u68C0\u67E5\u793A\u4F8B\u53C2\u6570\u548C\u6A21\u677F\u662F\u5426\u5339\u914D","field"]);const Y=A.querySelector("[data-run-error]")?.dataset.runError;Y&&m.push([`\u4EE3\u7801\u8FD0\u884C\u51FA\u9519\uFF1A${Y}`,"code"])}return m}async function Vi(l,m=!1){await Ee(l,async()=>{_(ei),A.classList.remove("stale"),_(A,e("div.lib-pvload",{role:"status"},[e("div.h",{},[e("span.spin"),"\u6B63\u5728\u8FD0\u884C"]),e("div.skel",{style:"width:46%;height:14px"}),e("div.skel",{style:"width:82%"}),e("div.skel",{style:"width:100%;height:36px;border-radius:10px"}),e("div.skel",{style:"width:100%;height:36px;border-radius:10px"}),e("div.skel",{style:"width:30%;height:32px;border-radius:10px;align-self:flex-end"})])),await new Promise($=>setTimeout($,1200));const k=await Cn();if(Se=k.length>0,k.length){Fn(k),pe(),F("\u65E0\u6CD5\u6B63\u5E38\u8FD0\u884C\uFF0C\u6309\u63D0\u793A\u4FEE\u6539\u540E\u518D\u8BD5",{error:!0});return}const S=be===JSON.stringify(T())&&!Se;be=JSON.stringify(T()),gi(),pe(),m||F(S?"\u5185\u5BB9\u6CA1\u6709\u53D8\u5316":"\u8FD0\u884C\u901A\u8FC7")})}const zr=e("button.btn",{type:"button",disabled:!i,onclick:l=>Vi(l.currentTarget)},[w("play"),"\u8FD0\u884C"]),zn=e("button.lib-vchip.lib-vchip-h",{type:"button","aria-haspopup":"menu","data-tip":"\u7248\u672C\u4E0E\u56DE\u6EDA",onclick:l=>Ye(l.currentTarget)},[w("clock"),e("span",{},""),w("down")]);function Ki(){const l=zn.querySelector("span");l&&(l.textContent=xe())}const vi=()=>_(En,e("div.lib-pvt",{},[e("b",{},"\u9884\u89C8")]),ei),ja=e("div.col.lib-ecol",{},[e("div.card.lib-pv",{},[En,A]),e("details.card.lib-det.lib-dbg",{},[e("summary",{},"\u8C03\u8BD5\u8BB0\u5F55"),ce])]);let Wi="content";const Sn=e("div.lib-edit.lib-edit2",{},[Sa,ja]),xi=e("div.card.lib-stylebox",{hidden:!0},e("div.sm.muted",{},"\u52A0\u8F7D\u4E2D\u2026")),Yi=e("div.lib-etabs"),ti=()=>_(Yi,ri([["content","\u5185\u5BB9"],["style","\u89C6\u89C9\u6837\u5F0F",ze?ze.count()||null:Object.keys(n.style||{}).length||null]],Wi,async l=>{Wi=l,Sn.hidden=l!=="content",xi.hidden=l!=="style",ti(),l==="style"&&!ze&&(ze=await bi(n,n,{onChange:()=>{Ke(),ti()}}),i||ze.pane.classList.add("ro"),_(xi,ze.pane))}));ti(),sessionStorage.getItem("draft-tab:"+n.id)==="style"&&(sessionStorage.removeItem("draft-tab:"+n.id),setTimeout(()=>Yi.querySelectorAll("[role=tab]")[1]?.click(),0));const jn=e("span",{},n.name),Oa=r?.status==="reviewing"?"reviewing":r?.status==="rolled_back"?"rolled_back":"draft",On=[r?.status==="rolled_back"?Ei("warn",`\u4FDD\u5B58\u4FEE\u6539\u4F1A\u751F\u6210\u65B0\u7248\u672C v${Math.max(...n.versions.map(l=>l.v))+1}\uFF0Cv${n.current} \u7559\u5728\u7248\u672C\u8BB0\u5F55\u91CC\u3002`,{title:"启用\u540E\u88AB\u56DE\u6EDA"}):null].filter(Boolean);if(On.length){const l=e("div.lib-notes",{},On);kn.before(l)}const Ba=[e("span.mono",{},n.edit_of||n.id),`${n.category}\u7C7B`,n.group?`${n.group_name||n.group}\u4E13\u5C5E`:"\u901A\u7528"],Aa=isSystemComponent(n)?null:n.edit_of?e("button.btn.lib-del",{type:"button",onclick:l=>Ee(l.currentTarget,async()=>{if(await Fe("\u653E\u5F03\u8FD9\u6B21\u7F16\u8F91\uFF1F",`\u7F16\u8F91\u4E2D\u7684\u8349\u7A3F\u4F1A\u5220\u9664\uFF0C\u300C${ke?.name||n.name}\u300D\u4FDD\u6301 v${ke?.current??n.generated?.base_version??""} \u4E0D\u53D8${ke?.status==="offline"?"\uFF0C\u4ECD\u662F\u6240\u6709\u4EA7\u54C1未生效\uFF0C\u9700\u8981\u65F6\u5728\u8BE6\u60C5\u9875\u6062\u590D启用":""}\u3002`,{okText:"\u653E\u5F03\u7F16\u8F91",cancelText:"\u7EE7\u7EED\u7F16\u8F91",danger:!0}))try{await N(`/api/v2/components/${he(n.id)}`,{method:"DELETE"}),v=!1,F("\u5DF2\u653E\u5F03\u7F16\u8F91"),Be("library/c/"+n.edit_of)}catch(m){F(m.message,{error:!0})}})},[w("trash"),"\u5220\u9664"]):e("button.btn.lib-del",{type:"button",onclick:l=>bt(l.currentTarget)},[w("trash"),"\u5220\u9664"]);return Ki(),_(t,kt([jn,Wt(Oa),zn],null,i?[Pe,ue,Q,Aa]:[],Vt([["\u7EC4\u4EF6\u5E93","#/library"],n.edit_of?[ke?.name||n.name,"#/library/c/"+n.edit_of]:["\u8349\u7A3F\u7BB1","#/library/drafts"],n.name]),Ba),Yi,Sn,xi),t.classList.add("lib-epage"),W(),$n(),vi(),U(),be=JSON.stringify(T()),Se=!!A.querySelector(".empty-s, .lib-note.err, [data-run-error]"),oe(),Z(),pe(),Re}function $r(t,a){const n=JSON.stringify(t??{},null,2).split(`
`),r=JSON.stringify(a??{},null,2).split(`
`),i=new Set(n),d=new Set(r);return[e("pre.lib-diff",{"aria-label":"\u4FEE\u6539\u524D"},n.map(o=>e("span",{class:d.has(o)?"":"del"},o+`
`))),e("pre.lib-diff",{"aria-label":"\u4FEE\u6539\u540E"},r.map(o=>e("span",{class:i.has(o)?"":"add"},o+`
`)))]}async function co(t,a=!1){const n=e("textarea.in",{rows:3,maxlength:300,placeholder:"\u4F8B\u5982\uFF1A\u6700\u591A 8 \u9879\uFF1B\u6BCF\u9879\u540E\u9762\u53EF\u4EE5\u5199\u5907\u6CE8"}),r=await ht({title:"AI \u751F\u6210\u7EC4\u4EF6",okText:"\u751F\u6210\u8349\u7A3F",body:e("div",{},[e("dl.kv.lib-mb3",{},[e("dt",{},"\u9700\u6C42"),e("dd",{},t.intent||t.title)]),e("div.field.lib-f0",{},[e("label",{},"\u8865\u5145\u8981\u6C42\uFF08\u9009\u586B\uFF09"),n,e("div.help",{},"\u7528\u771F\u5B9E\u6A21\u578B\u751F\u6210\u53EF\u80FD\u8981\u51E0\u5341\u79D2")])]),onOk:()=>N(`/api/v2/candidates/${he(t.key)}/generate`,{body:{instruction:n.value.trim(),again:a}})});r&&(F("\u8349\u7A3F\u5DF2\u751F\u6210"),Be("library/c/"+r.component_id))}const Lt=t=>/^#[0-9a-fA-F]{6}$/.test(t),Gt=t=>{if(!t)return t;const{dark:a,...n}=t;return n},Qt=[["\u4E3B\u8272\u4E0E\u4EA4\u4E92",[["primary","\u4E3B\u8272","\u6309\u94AE\u586B\u5145\u3001\u88AB\u9009\u4E2D\u7684\u9009\u9879\u3001\u6ED1\u6746\u5DF2\u9009\u6BB5",0,"--primary","btn"],["primary_weak","\u9009\u4E2D\u80CC\u666F","\u9009\u4E2D\u9879\u7684\u6D45\u8272\u5E95\uFF0C\u7559\u7A7A\u7528\u4E3B\u8272\u7684 8%",1,"--primary-weak","optsel"],["accent","\u60AC\u505C\u9AD8\u4EAE","\u9F20\u6807\u79FB\u5230\u9009\u9879\u4E0A\u65F6\u7684\u63CF\u8FB9",0,"--brand-accent","opthover"],["ring","\u805A\u7126\u63CF\u8FB9","\u8F93\u5165\u6846\u83B7\u5F97\u7126\u70B9\u65F6\u7684\u63CF\u8FB9\u4E0E\u5149\u6655\uFF0C\u7559\u7A7A\u8DDF\u968F\u4E3B\u8272",1,"--brand-ring","focus"]]],["\u80CC\u666F\u4E0E\u8FB9\u6846",[["page_bg","\u5BF9\u8BDD\u533A\u80CC\u666F","\u7EC4\u4EF6\u5916\u9762\u90A3\u5C42\u5BF9\u8BDD\u6D41\u7684\u5E95\u8272",1,"--bg-page","page"],["surface","\u5361\u7247\u80CC\u666F","\u7EC4\u4EF6\u5361\u7247\u672C\u8EAB\u7684\u5E95\u8272",0,"--bg-elevated","card"],["subtle","\u8F93\u5165\u6846\u80CC\u666F","\u8F93\u5165\u6846\u3001\u6458\u8981\u5757\u7B49\u5185\u5D4C\u533A\u57DF\u7684\u5E95",1,"--bg-surface","input"],["border","\u8FB9\u6846","\u5361\u7247\u4E0E\u9009\u9879\u7684\u63CF\u8FB9",0,"--border","border"]]],["\u6587\u5B57",[["text","\u4E3B\u6587\u5B57","\u6807\u9898\u3001\u9009\u9879\u6587\u5B57\u3001\u6307\u6807\u6570\u503C",0,"--text-primary","t1"],["text_2","\u6B21\u8981\u6587\u5B57","\u63CF\u8FF0\u3001\u8865\u5145\u8BF4\u660E",1,"--text-secondary","t2"],["text_3","\u5F31\u5316\u6587\u5B57","\u65F6\u95F4\u6233\u3001\u5360\u4F4D\u7B26\u3001\u5355\u4F4D",1,"--text-muted","t3"]]],["\u72B6\u6001",[["success","\u6210\u529F","\u63D0\u4EA4\u6210\u529F\u3001\u4E0A\u6DA8\u3001生效中",1,"--success","chip"],["warning","\u8B66\u544A","\u9700\u8981\u6CE8\u610F\u4F46\u4E0D\u963B\u65AD\u7684\u63D0\u793A",1,"--warning","chip"],["danger","\u8B66\u793A\u8272","\u786E\u8BA4\u6267\u884C\u3001\u6821\u9A8C\u5931\u8D25\u3001\u4E0B\u8DCC",1,"--danger","chip"]]],["\u9009\u9879\u4E0E\u6309\u94AE",[["opt_bg","\u9009\u9879\u80CC\u666F","\u9009\u9879\u884C\u7684\u5E95\u8272\uFF0C\u7559\u7A7A\u540C\u5361\u7247\u80CC\u666F",1,"--opt-bg","optsel"],["opt_bc","\u9009\u9879\u8FB9\u6846","\u9009\u9879\u884C\u7684\u63CF\u8FB9\uFF0C\u7559\u7A7A\u7528\u8FB9\u6846\u8272",1,"--opt-bc","border"],["btn_bg","\u6309\u94AE\u80CC\u666F","\u63D0\u4EA4\u3001\u786E\u8BA4\u6309\u94AE\u7684\u586B\u5145\u8272\uFF0C\u7559\u7A7A\u7528\u4E3B\u8272",1,"--btn-bg","btn"],["btn_fg","\u6309\u94AE\u6587\u5B57","\u7559\u7A7A\u4E3A\u767D\u8272",1,"--btn-fg","btnfg"]]]],zt=["chart_1","chart_2","chart_3","chart_4","chart_5"],mi=["#3E63DD","#17A398","#D08A0B","#8A63E8","#D9558C"],va=new Set([...Qt.flatMap(([,t])=>t.filter(a=>a[3]).map(a=>a[0])),...zt]),Ti={primary_weak:"--blue-w",ring:"--blue",page_bg:"--sunken",subtle:"--soft",text_2:"--t2",text_3:"--t3",success:"--green",warning:"--amber",danger:"--red",opt_bg:"--panel",opt_bc:"--line2",btn_bg:"--blue",btn_fg:null},_r=[["primary","\u4E3B\u8272"],["text","\u4E3B\u6587\u5B57"],["surface","\u5361\u7247\u80CC\u666F"],["accent","\u60AC\u505C\u9AD8\u4EAE"]],qi={radius:12,shadow:1,pad:16,font:"pingfang",weight:400,font_size:14},fn=[[0,"\u76F4\u89D2"],[8,"\u8F7B\u5FAE"],[16,"\u6807\u51C6"],[22,"\u5706\u6DA6"],[28,"\u5168\u5706"]],gn=t=>{const a=fn.reduce((n,r)=>Math.abs(r[0]-t)<Math.abs(n[0]-t)?r:n);return Math.abs(a[0]-t)<=2?a[1]:`${t}px`},bo={shadow:zi.map(([t],a)=>[a,t]),pad:Ft.map(([t,a])=>[t,a])},Pi=[["\u653F\u4F01\u98CE","\u5C0F\u5706\u89D2\uFF0C\u6392\u5F97\u7D27\u51D1",{primary:"#1A5FA8",primary_weak:"#E8F0F9",accent:"#2F7BC8",page_bg:"#F3F5F8",surface:"#FFFFFF",subtle:"#F7F9FB",border:"#DCE3EB",text:"#16202E",text_2:"#4C5A6E",text_3:"#667284",success:"#1F7A4D",warning:"#986D08",danger:"#C0392B",chart_1:"#1A5FA8",chart_2:"#2E9E8F",chart_3:"#B07D2E",chart_4:"#6B5BA8",chart_5:"#C05A6B",radius:6,shadow:1,pad:13,font_size:13}],["\u79D1\u6280\u7B80\u7EA6","\u4E2D\u5706\u89D2\uFF0C\u9634\u5F71\u7A0D\u91CD",{primary:"#5B5BD6",primary_weak:"#EEEEFB",accent:"#7C7CEB",page_bg:"#F6F6FA",surface:"#FFFFFF",subtle:"#FAFAFC",border:"#E4E4ED",text:"#1A1A24",text_2:"#54546B",text_3:"#6F6F87",success:"#278659",warning:"#9E6D09",danger:"#CF464A",chart_1:"#5B5BD6",chart_2:"#0EA5A5",chart_3:"#C38932",chart_4:"#D6549B",chart_5:"#4A98E3",radius:12,shadow:2,pad:16,font_size:14}],["\u81EA\u7136\u6E05\u65B0","\u5927\u5706\u89D2\uFF0C\u5706\u4F53\u5B57",{primary:"#27855A",primary_weak:"#E7F5EE",accent:"#4DB585",page_bg:"#F4F6F1",surface:"#FFFFFF",subtle:"#F7F9F5",border:"#DFE7DB",text:"#1C2A22",text_2:"#4F6055",text_3:"#64746A",success:"#27855A",warning:"#986E0A",danger:"#CB4B3F",chart_1:"#2E9E6B",chart_2:"#C08040",chart_3:"#4C8DE0",chart_4:"#A56CC1",chart_5:"#D46A5A",radius:16,shadow:1,pad:20,font_size:14,font:"yuan"}],["\u6570\u5B57\u7535\u5546","\u7EA2\u6A59\u649E\u8272\uFF0C\u6392\u5F97\u7D27\u51D1",{primary:"#D53F28",primary_weak:"#FDECE8",accent:"#F5A623",page_bg:"#F7F3F2",surface:"#FFFFFF",subtle:"#FBF8F7",border:"#EBE2DF",text:"#241816",text_2:"#5E4D49",text_3:"#816D69",success:"#27854C",warning:"#A16B08",danger:"#D03A2E",chart_1:"#E8452C",chart_2:"#C4851C",chart_3:"#2E9E5B",chart_4:"#3E7BDD",chart_5:"#9B59B6",radius:12,shadow:2,pad:13,font_size:13}],["\u91D1\u878D\u4E13\u4E1A","\u76F4\u89D2\uFF0C\u5C0F\u5B57\u53F7\uFF0C\u6700\u7D27\u51D1",{primary:"#1B3A6B",primary_weak:"#E9EEF6",accent:"#A8802B",page_bg:"#F2F4F7",surface:"#FFFFFF",subtle:"#F8F9FB",border:"#DEE3EB",text:"#151C29",text_2:"#4A5567",text_3:"#677284",success:"#1D7A4A",warning:"#976E07",danger:"#B93A2E",chart_1:"#1B3A6B",chart_2:"#A8802B",chart_3:"#3F8F8A",chart_4:"#7A5BA8",chart_5:"#B9584A",radius:4,shadow:1,pad:10,font_size:12}],["\u533B\u7597\u5065\u5EB7","\u7559\u767D\u5BBD\uFF0C\u5B57\u53F7\u9002\u4E2D",{primary:"#0E7C94",primary_weak:"#E4F3F6",accent:"#4C8DE0",page_bg:"#F1F6F7",surface:"#FFFFFF",subtle:"#F6FAFB",border:"#DAE7EA",text:"#152A30",text_2:"#4A5F66",text_3:"#61757C",success:"#1C865D",warning:"#986D08",danger:"#C74438",chart_1:"#0E7C94",chart_2:"#4C8DE0",chart_3:"#1E8F63",chart_4:"#B5820A",chart_5:"#8A63C9",radius:10,shadow:1,pad:20,font_size:14}]],Er=(t,a,n)=>{const r=n.surface||"#fff",i=n.border||"#E4E9F0",d=n.primary||"#3E63DD",o=(c,b="")=>e("span.th-demo",{style:`background:${r};${b}`},c),s=c=>e("i",{style:c});switch(t){case"btn":return o(s(`background:${a};width:30px;height:13px;border-radius:4px`));case"btnfg":return o(e("i",{style:`background:${n.btn_bg||d};width:30px;height:13px;border-radius:4px;display:grid;place-items:center`},s(`width:14px;height:4px;border-radius:2px;background:${a}`)));case"optsel":return o(s(`background:${a};border:1px solid ${d};width:34px;height:13px;border-radius:4px`));case"opthover":return o(s(`background:${r};border:1.5px solid ${a};width:34px;height:13px;border-radius:4px`));case"focus":return o(s(`background:${r};border:1.5px solid ${a};box-shadow:0 0 0 2.5px ${a}33;width:30px;height:12px;border-radius:3px`));case"page":return o(s(`background:${r};border:1px solid ${i};width:26px;height:12px;border-radius:3px`),`background:${a}`);case"card":return o(s(`background:${a};border:1px solid ${i};width:34px;height:14px;border-radius:4px`),`background:${n.page_bg||"#F2F3F5"}`);case"input":return o(s(`background:${a};border:1px solid ${i};width:34px;height:12px;border-radius:3px`));case"border":return o(s(`border:1.5px solid ${a};width:34px;height:13px;border-radius:4px`));case"t1":return o(s(`background:${a};width:28px;height:5px;border-radius:2px`));case"t2":return o(s(`background:${a};width:22px;height:4px;border-radius:2px`));case"t3":return o(s(`background:${a};width:16px;height:3.5px;border-radius:2px`));case"chip":return o(e("i",{style:`background:${a}22;border:1px solid ${a};width:26px;height:12px;border-radius:999px;display:grid;place-items:center`},s(`width:5px;height:5px;border-radius:50%;background:${a}`)));default:return o(s(`background:${a};width:26px;height:13px;border-radius:4px`))}},uo=Lt,Ni=t=>t?getComputedStyle(document.documentElement).getPropertyValue(t).trim():"",Mi=t=>{if(Lt(t))return t.toUpperCase();const a=String(t).match(/\d+/g);return a&&a.length>=3?"#"+a.slice(0,3).map(n=>(+n).toString(16).padStart(2,"0")).join("").toUpperCase():"#FFFFFF"},Di=t=>JSON.stringify(Object.keys(t).sort().reduce((a,n)=>(a[n]=t[n],a),{})),vn=t=>{const a=[1,3,5].map(n=>parseInt(t.slice(n,n+2),16)/255).map(n=>n<=.03928?n/12.92:((n+.055)/1.055)**2.4);return .2126*a[0]+.7152*a[1]+.0722*a[2]},Li=(t,a)=>{const n=vn(t),r=vn(a);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)},Fr=(t,a,n)=>"#"+[1,3,5].map(r=>Math.round(parseInt(t.slice(r,r+2),16)*(1-n)+parseInt(a.slice(r,r+2),16)*n).toString(16).padStart(2,"0")).join("").toUpperCase(),xa=(t,a,n)=>{const r=vn(a[0])>.4?"#000000":"#FFFFFF";for(let i=.02;i<=1;i+=.02){const d=Fr(t,r,i);if(a.every(o=>Li(d,o)>=n))return d}return r},ya={text:[t=>[t.surface,t.subtle],4.5,"\u5361\u7247\u548C\u8F93\u5165\u6846\u4E0A\u7684\u6B63\u6587"],text_2:[t=>[t.surface,t.subtle],4.5,"\u5361\u7247\u548C\u8F93\u5165\u6846\u4E0A\u7684\u6B21\u8981\u6587\u5B57"],text_3:[t=>[t.surface,t.subtle],4.5,"\u5361\u7247\u548C\u8F93\u5165\u6846\u4E0A\u7684\u8BF4\u660E\u6587\u5B57"],primary:[t=>[t.surface],4.5,"\u4F5C\u94FE\u63A5\u6587\u5B57"],warning:[t=>[t.surface],4.5,"\u4F5C\u6587\u5B57"],success:[t=>[t.surface],4.5,"\u4F5C\u6587\u5B57"],danger:[t=>[t.surface],4.5,"\u4F5C\u6587\u5B57"],btn_fg:[t=>[t.btn_bg||t.primary],4.5,"\u4E3B\u6309\u94AE\u4E0A\u7684\u6587\u5B57"],btn_bg:[t=>[t.btn_bg||t.primary],4.5,"\u4E3B\u6309\u94AE\u4E0A\u7684\u6587\u5B57",t=>t.btn_fg||"#FFFFFF"],chart_1:[t=>[t.surface],3,"\u56FE\u8868\u8272\uFF0C\u4E0D\u5230 3 \u8981\u6709\u76F4\u63A5\u6807\u7B7E"],chart_2:[t=>[t.surface],3,"\u56FE\u8868\u8272\uFF0C\u4E0D\u5230 3 \u8981\u6709\u76F4\u63A5\u6807\u7B7E"],chart_3:[t=>[t.surface],3,"\u56FE\u8868\u8272\uFF0C\u4E0D\u5230 3 \u8981\u6709\u76F4\u63A5\u6807\u7B7E"],chart_4:[t=>[t.surface],3,"\u56FE\u8868\u8272\uFF0C\u4E0D\u5230 3 \u8981\u6709\u76F4\u63A5\u6807\u7B7E"],chart_5:[t=>[t.surface],3,"\u56FE\u8868\u8272\uFF0C\u4E0D\u5230 3 \u8981\u6709\u76F4\u63A5\u6807\u7B7E"]},wa=(t,a)=>{const n=ya[t];if(!n)return null;const r=n[0](a).filter(Lt),i=n[3]?n[3](a):a[t];if(!Lt(i)||!r.length)return null;const d=Math.min(...r.map(s=>Li(i,s)));if(d>=n[1])return{r:d,ok:!0,min:n[1],why:n[2]};const o=t==="btn_fg"?[a.text,"#FFFFFF","#0F1116"].filter(Lt).sort((s,c)=>Li(c,r[0])-Li(s,r[0]))[0]:t==="btn_bg"?xa(a[t],[i],n[1]):xa(i,r,n[1]);return{r:d,ok:!1,min:n[1],why:n[2],fix:o}},Ce={q:"",cat:"",cid:"",dark:!1},Cr={radius:t=>gn(t).endsWith("px")?`${t}px`:`${t}px \xB7 ${gn(t)}`,shadow:(t,a)=>a.shadow_custom?"\u81EA\u5B9A\u4E49":zi[t]?.[0]??"\u8F7B",pad:t=>`${(Ft.find(a=>a[0]===t)||[,`${t}px`])[1]} \xB7 ${t}px`,font:t=>(rt.find(a=>a[0]===t)||rt[0])[1],weight:(t,a)=>`${((rt.find(n=>n[0]===a.font)||rt[0])[3].find(n=>n[0]===Number(t))||[,""])[1]} ${t}`,font_size:t=>`${t}px`},Ii=t=>{const a={...qi,...si(structuredClone(t))};return delete a.density,a};async function mo(t,a){const n=e("div.page.th-page");t.append(n);let r,i=[],d=[],o,s,c=!1,b=!1,v="light";const f=async()=>!c||await Fe("\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF1F","\u79BB\u5F00\u540E\uFF0C\u4FEE\u6539\u4F1A\u4E22\u5931\u3002",{okText:"\u653E\u5F03\u4FEE\u6539",danger:!0}),j=async u=>{if(!c)return;const y=u.target.closest('#nav button:not(.np-trig), a[href^="#"]');y&&(u.preventDefault(),u.stopImmediatePropagation(),await f()&&(c=!1,y.click()))},D=u=>{c&&(u.preventDefault(),u.returnValue="")};document.addEventListener("click",j,!0),addEventListener("beforeunload",D);const R=Qi(()=>c?{title:"\u653E\u5F03\u672A\u4FDD\u5B58\u7684\u4FEE\u6539\uFF1F",body:"\u79BB\u5F00\u540E\uFF0C\u4FEE\u6539\u4F1A\u4E22\u5931\u3002"}:null),p=()=>{R(),document.removeEventListener("click",j,!0),removeEventListener("beforeunload",D),document.querySelector(".th-pop")?.remove()},E=()=>{s=Ii(o.tokens),fe=null,c=!1,v="light",Ce.dark=!1,r&&tt();for(const u in Re)delete Re[u];et.clear()},T=()=>v==="dark"?s.dark||=Et(s):s,H=async u=>{_(n,L(),Tt(5));try{const[z,M]=await Promise.all([N("/api/v2/themes"),N("/api/v2/components")]);r=z;{const B=Bn();i=M.components.filter(V=>V.status==="active"&&(!V.group||V.group===B))}d=M.groups||[]}catch(z){_(n,L(),ai(z,()=>H(u)));return}const y=!u&&a[0]==="new",x=u||(y?null:a[0]);o=r.themes.find(z=>z.id===x)||r.themes.find(z=>z.is_default)||r.themes[0],x&&o.id!==x&&(F("\u8FD9\u5957\u4E3B\u9898\u4E0D\u5B58\u5728\u6216\u5DF2\u5220\u9664\uFF0C\u5DF2\u6253\u5F00\u9ED8\u8BA4\u4E3B\u9898"),_t("themes/"+o.id)),b=!0,E(),Z(),y&&(a[0]="",_t("themes/"+o.id),setTimeout(()=>oe()))},K=e("div.th-nslot"),A=e("div.th-top.th-herotop"),ce=e("div.th-body"),ve=e("div.th-foot"),O=e("div.card.th-edit",{},[ce,ve]),h=e("section.card.th-hero",{"aria-label":"\u5F53\u524D\u4E3B\u9898"},A),J=e("div.th-ph"),C=e("div.th-stage"),U=e("div.card.th-prev",{},[J,C]),W=e("nav.th-list",{"aria-label":"\u98CE\u683C\u5217\u8868"});function L(){return kt("\u98CE\u683C\u4E3B\u9898",null,[e("button.btn",{type:"button",onclick:()=>r?oe():null},[w("plus"),"\u65B0\u589E\u98CE\u683C\u4E3B\u9898"])],null,null,An())}function Z(){_(n,L(),h,e("div.th-split",{},[O,U])),ue(),Q(),Pe(),De(),tt(),xt()}const be=u=>e("span.th-sws",{},["primary","accent","surface","text"].map(y=>e("i",{style:`background:${u[y]||"#fff"}`}))),Se=u=>u.used_by||[];let fe=null;const xe=e("div.lib-ferr",{role:"alert"}),Ae=u=>u.builtin?"\u5185\u7F6E\u4E3B\u9898\u4E0D\u80FD\u5220\u9664":u.used_by.length?`${u.used_by.join("\u3001")}\u7ED1\u5B9A\u4E86\u8FD9\u5957\u4E3B\u9898`:"",ze=u=>[{label:`\u7ED1\u5B9A\u5230${wt()}`,icon:"check",disabled:u.is_default,onClick:()=>Xe(u)},{label:"\u590D\u5236\u4E3B\u9898",icon:"copy",onClick:()=>oe(u,!0)},"-",{label:"\u5220\u9664\u4E3B\u9898",icon:"trash",danger:!0,disabled:!!Ae(u),onClick:()=>Ge(u)}],Ke=async u=>{u===o||!await f()||(o=u,b=!0,E(),_t("themes/"+u.id),Q(),Pe(),De(),ut())},ct=e("input.in.s",{type:"search",placeholder:"\u641C\u7D22\u4E3B\u9898","aria-label":"\u641C\u7D22\u4E3B\u9898"}),ot=e("div.th-lbox");function Q(){const u=ct.value.trim(),y=r.themes.filter(x=>!u||x.name.includes(u)).sort((x,z)=>(z.is_default?1:0)-(x.is_default?1:0));_(ot,y.length?y.map(x=>{const z=Se(x).length,M=e("button.ib.s.th-lmore",{type:"button","aria-label":`${x.name}\u7684\u66F4\u591A\u64CD\u4F5C`,onclick:B=>{B.stopPropagation(),Rt(B.currentTarget,ze(x),{align:"right"})}},w("more"));return e("div.th-li"+(x===o?".on":""),{role:"button",tabindex:0,"aria-current":x===o?"true":null,onclick:()=>Ke(x),onkeydown:B=>{B.target===B.currentTarget&&(B.key==="Enter"||B.key===" ")&&(B.preventDefault(),Ke(x))}},[be(x.tokens),e("span.th-lt",{},e("b",{title:z?`${z} \u4E2A\u4EA7\u54C1\u5728\u7528`:""},[e("span",{},x.name),x.is_default?e("span.th-ldef",{},"\u5DF2\u7ED1\u5B9A"):null])),M])}):e("div.th-lnone",{},"\u6CA1\u6709\u5339\u914D\u7684\u4E3B\u9898"))}ct.oninput=Q;function ue(){_(W,e("div.th-lhead",{},e("div.th-lt1",{},[e("h3",{},"\u98CE\u683C\u5217\u8868"),e("span.th-n",{},String(r.themes.length)),e("button.ib.s.th-add",{type:"button","aria-label":"\u65B0\u589E\u98CE\u683C\u4E3B\u9898","data-tip":"\u65B0\u589E\u98CE\u683C\u4E3B\u9898",onclick:()=>oe()},w("plus"))])),ot)}function Pe(){const u=wt(),y=Se(o).filter($e=>$e!==u),x=y.slice(0,2),z=y.slice(2),M=e("div.th-hacts",{},[e("button.btn.s",{type:"button",onclick:()=>oe(o,!0)},[w("copy"),"\u590D\u5236"]),e("button.btn.s",{type:"button",onclick:()=>Xt()},[w("export"),"\u5BFC\u51FA CSS"]),e("span.th-hdel",Ae(o)?{"data-tip":Ae(o),tabindex:0}:{},e("button.btn.s.th-delbtn",{type:"button",disabled:!!Ae(o),onclick:()=>Ge(o)},[w("trash"),"\u5220\u9664"]))]),B=(fe??o.name).trim()||o.name,V=e("b",{},B),te=e("button.th-switch",{type:"button","aria-haspopup":"listbox","aria-label":`\u5F53\u524D\u4E3B\u9898\uFF1A${B}\uFF0C\u5207\u6362\u4E3B\u9898`,onclick:$e=>St($e.currentTarget)},[be(o.tokens),V,e("span.sp"),w("down")]);pe=e("input.in.th-nin",{id:"th-name",maxlength:20,"aria-label":"\u4E3B\u9898\u540D\u79F0",disabled:!!o.builtin,"aria-invalid":Ne()?"true":null}),pe.value=fe??o.name,pe.oninput=()=>{fe=pe.value,V.textContent=pe.value.trim()||o.name,xe.textContent=Ne(),pe.setAttribute("aria-invalid",Ne()?"true":"false"),q()},xe.textContent=Ne(),_(K,e("div.th-sec.th-namesec",{},[e("div.th-sech",{},e("label.th-sect",{for:"th-name"},"\u98CE\u683C\u540D\u79F0")),e("span.th-nwrap",o.builtin?{"data-tip":"\u5185\u7F6E\u4E3B\u9898\u4E0D\u80FD\u6539\u540D\uFF0C\u53EF\u4EE5\u590D\u5236\u540E\u518D\u6539",tabindex:0}:{},pe),xe]));const X=e("input",{type:"checkbox",checked:!!o.is_default,"aria-disabled":o.is_default?"true":null,onclick:$e=>{o.is_default&&$e.preventDefault()},onchange:async()=>{X.checked=!1,await Xe(o)}}),ge=e("label.th-bind"+(o.is_default?".on":""),o.is_default?{"data-tip":`${u}\u5728\u7528\u8FD9\u5957\uFF1B\u8981\u6362\u6210\u522B\u7684\uFF0C\u5207\u5230\u90A3\u5957\u4E3B\u9898\u518D\u52FE\u9009`,tabindex:0}:{},[X,e("span",{},"\u7ED1\u5B9A\u5F53\u524D\u98CE\u683C\u5230\u4EA7\u54C1")]);_(A,e("div.th-trow",{},[te,ge,e("span.sp"),M])),q()}let pe=null;const Ne=()=>{if(fe==null||o.builtin)return"";const u=fe.trim();return u?r.themes.some(y=>y!==o&&y.name.toLowerCase()===u.toLowerCase())?"\u5DF2\u6709\u540C\u540D\u4E3B\u9898\uFF0C\u6362\u4E2A\u540D\u5B57":"":"\u8BF7\u586B\u5199\u4E3B\u9898\u540D\u79F0"},bt=()=>{pe?.focus(),pe?.select()};function St(u){document.querySelector(".th-pop")?.remove();const y=r.themes.slice().sort((te,X)=>(X.is_default?1:0)-(te.is_default?1:0)),x=e("div.th-pop.np-pop",{role:"listbox","aria-label":"\u5207\u6362\u4E3B\u9898"},[e("div.np-ph",{},[e("span",{},`\u4E3B\u9898 ${y.length}`),e("a.np-manage",{href:"#",onclick:te=>{te.preventDefault(),V(),oe()}},[w("plus"),"\u65B0\u5EFA\u4E3B\u9898"])]),...y.map(te=>e("div.th-optrow",{},[e("button.np-opt"+(te===o?".on":""),{type:"button",role:"option","aria-selected":String(te===o),onclick:()=>{V(),Ke(te)}},[be(te.tokens),e("span.n",{},[e("b",{},te.name),te.is_default?e("small",{},"\u5DF2\u7ED1\u5B9A"):null]),te===o?w("check"):null]),e("button.ib.s.th-omore",{type:"button","aria-label":`${te.name}\u7684\u66F4\u591A\u64CD\u4F5C`,"data-tip":"\u66F4\u591A",onclick:X=>{X.stopPropagation(),Rt(X.currentTarget,[{label:"\u590D\u5236\u4E3B\u9898",icon:"copy",onClick:()=>{V(),oe(te,!0)}},"-",{label:"\u5220\u9664\u4E3B\u9898",icon:"trash",danger:!0,disabled:!!Ae(te),onClick:()=>{V(),Ge(te)}}],{align:"right"})}},w("more"))]))]);document.body.append(x);const z=u.getBoundingClientRect();Object.assign(x.style,{left:z.left+"px",top:z.bottom+6+"px",width:Math.max(280,z.width)+"px",maxHeight:Math.max(200,innerHeight-z.bottom-20)+"px"});const M=te=>{!x.contains(te.target)&&!u.contains(te.target)&&!te.target.closest?.(".menu, [role=menu]")&&V()},B=te=>{te.key==="Escape"&&(V(),u.focus())};function V(){x.remove(),document.removeEventListener("mousedown",M),document.removeEventListener("keydown",B)}setTimeout(()=>{document.addEventListener("mousedown",M),document.addEventListener("keydown",B),x.querySelector(".on, button")?.focus()})}function Xt(){const u=[["primary","--primary"],["primary_weak","--primary-weak"],["accent","--accent"],["ring","--ring"],["page_bg","--background"],["surface","--card"],["subtle","--muted"],["border","--border"],["text","--foreground"],["text_2","--muted-foreground"],["text_3","--subtle-foreground"],["success","--success"],["warning","--warning"],["danger","--destructive"],["opt_bg","--option"],["opt_bc","--option-border"],["btn_bg","--button"],["btn_fg","--button-foreground"],["chart_1","--chart-1"],["chart_2","--chart-2"],["chart_3","--chart-3"],["chart_4","--chart-4"],["chart_5","--chart-5"]],y=z=>{const M=si(z?{...s,...s.dark||Et(s)}:Gt(s)),B=u.filter(([V])=>M[V]).map(([V,te])=>`  ${te}: ${M[V]};`);if(!z){M.radius!=null&&M.radius!==""&&B.push(`  --radius: ${M.radius}px;`);const V=Mn(M);V&&B.push(`  --shadow: ${V};`),M.pad&&B.push(`  --card-padding: ${M.pad}px;`);const te=rt.find(X=>X[0]===M.font)?.[2];te&&B.push(`  --font-sans: ${te};`),M.weight&&B.push(`  --font-weight: ${M.weight};`),M.font_size&&B.push(`  --font-size: ${M.font_size}px;`)}return B.join(`
`)},x=`/* ${(fe??o.name).trim()||o.name} */
:root {
${y(!1)}
}

.dark {
${y(!0)}
}
`;ht({title:`\u5BFC\u51FA\u300C${(fe??o.name).trim()||o.name}\u300D`,wide:!0,okText:"\u590D\u5236 CSS",cancelText:"\u5173\u95ED",body:e("div",{},[e("pre.code.th-export",{},x)]),onOk:async()=>{await Fi(x)}})}const gt=e("button.btn.p",{type:"button"},"\u4FDD\u5B58\u4E3B\u9898"),jt=e("button.btn.g",{type:"button"},"\u653E\u5F03"),Zt=e("span.th-fmsg"),Re={},et=new Set,g=()=>{const u=Ii(o.tokens);let x=[...new Set([...Object.keys(u),...Object.keys(s)].filter(B=>B!=="dark"))].filter(B=>JSON.stringify(u[B])!==JSON.stringify(s[B])).length;const z=u.dark||{},M=s.dark||{};if(JSON.stringify(z)!==JSON.stringify(M)){const B=new Set([...Object.keys(z),...Object.keys(M)]);x+=[...B].filter(V=>z[V]!==M[V]).length||1}return fe!=null&&fe.trim()!==o.name&&x++,x},q=()=>{c=Di(s)!==Di(Ii(o.tokens))||fe!=null&&fe.trim()!==o.name||Object.keys(Re).length>0;const u=Object.keys(Re).length,y=He().length,x=Ne(),z=ne();gt.disabled=u>0||!!x,ve.hidden=!c,_(Zt,u?[e("i.dot.err"),`${u} \u4E2A\u989C\u8272\u683C\u5F0F\u4E0D\u5BF9`]:x?[e("i.dot.err"),x]:[e("i.dot"),`${g()} \u5904\u4FEE\u6539\u672A\u4FDD\u5B58`,z.length&&I()?e("span.th-fwarn",{"data-tip":"\u8FD9\u51E0\u4E2A\u4EA7\u54C1\u5171\u7528\u8FD9\u5957\u4E3B\u9898\uFF0C\u5361\u7247\u4F1A\u4E00\u8D77\u53D8"},`\u4E5F\u4F1A\u6539\u5230\uFF1A${z.join("\u3001")}`):null,y?e("span.th-fbad",{"data-tip":He().join("\u3001")},`${y} \u9879\u5BF9\u6BD4\u5EA6\u4E0D\u8DB3`):null]),Ye(),ut()},ne=()=>(o?.used_by||[]).filter(u=>u!==wt()),I=()=>!!s&&Di(s)!==Di(Ii(o.tokens));jt.onclick=async()=>{c&&!await Fe(g()?`\u653E\u5F03 ${g()} \u5904\u4FEE\u6539\uFF1F`:"\u653E\u5F03\u4FEE\u6539\uFF1F","\u56DE\u5230\u8FD9\u5957\u4E3B\u9898\u4E0A\u6B21\u4FDD\u5B58\u7684\u6837\u5B50\u3002",{okText:"\u653E\u5F03\u4FEE\u6539",danger:!0})||(b=!0,E(),Pe(),De(),ut())},gt.onclick=()=>Ee(gt,async()=>{const u={...s};for(const x of va)x in s||(u[x]="");const y=fe==null?null:fe.trim();if(Ne()){F(Ne(),{error:!0}),bt();return}{const x=I()?ne():[],z=We();if((x.length||z.length)&&!await Fe(`\u4FDD\u5B58\u300C${y||o.name}\u300D\uFF1F`,e("div",{},[x.length?e("p.lib-p",{},[e("b",{},`\u4E5F\u4F1A\u6539\u5230\uFF1A${x.join("\u3001")}`),`\u3002${x.length>1?"\u8FD9\u51E0\u4E2A\u4EA7\u54C1":"\u8FD9\u4E2A\u4EA7\u54C1"}\u4E5F\u7ED1\u5B9A\u4E86\u8FD9\u5957\u4E3B\u9898\uFF0C\u4FDD\u5B58\u540E${x.length>1?"\u5B83\u4EEC":"\u5B83"}\u7684\u5361\u7247\u7ACB\u5373\u4E00\u8D77\u53D8\u3002`]):null,z.length?e("div",{},[e("p.lib-p",{},`${z.length} \u9879\u5BF9\u6BD4\u5EA6\u4E0D\u8DB3\uFF0C\u7528\u6237\u7AEF\u53EF\u80FD\u770B\u4E0D\u6E05\uFF1A`),e("ul.lib-samples",{},z.map(B=>e("li",{},`${B.label}\uFF1A${B.r.toFixed(2)}\uFF0C\u8981\u6C42 ${B.min}\uFF0C\u5EFA\u8BAE\u6539\u7528 ${B.fix}`))),e("p.sm.muted",{},`\u53EF\u4EE5\u5148\u53D6\u6D88\uFF0C\u5728\u9AD8\u7EA7\u914D\u8272\u91CC\u70B9\u300C\u6539\u7528 ${z[0].fix}\u300D\u8FD9\u7C7B\u6309\u94AE\u6362\u6210\u5EFA\u8BAE\u8272\u3002`)]):null]),{okText:z.length?"\u4ECD\u7136\u4FDD\u5B58":"\u4FDD\u5B58",danger:!!z.length}))return}try{if(c){const z=await N("/api/v2/themes/"+o.id,{method:"PUT",body:{tokens:u,base_version:o.version||1,...y&&y!==o.name&&!o.builtin?{name:y}:{}}});o.tokens=z.theme.tokens,o.version=z.theme.version,o.name=z.theme.name}const x=!1;if(x){const z=await N("/api/v2/workspace",{method:"PUT",body:{theme_id:o.id}});Ci.boot&&(Ci.boot.workspace=z.workspace);for(const M of r.themes)M.is_default=M===o;o.used_by=[...new Set([...o.used_by||[],wt()])]}F(x?`\u5DF2\u4FDD\u5B58\uFF0C${wt()}\u6539\u7528\u300C${o.name}\u300D`:"\u5DF2\u4FDD\u5B58\uFF0C\u7ACB\u5373\u751F\u6548"),b=!0,E(),Pe(),De(),ut()}catch(x){F(x.message,{error:!0,...x.status===409?{action:"\u5237\u65B0",onAction:()=>{c=!1,H(o.id)}}:{}})}});const Me=()=>null,je=([u,y,x,z,M,B])=>{const V=()=>u.startsWith("chart_")?mi[zt.indexOf(u)]:Mi(Ni(Ti[u])||"#FFFFFF"),te=e("input.th-chipc",{type:"color","aria-label":y+"\u53D6\u8272"}),X=e("input.in.th-hex",{maxlength:7,"aria-label":y,placeholder:z?"\u81EA\u52A8":"#RRGGBB"}),ge=e("div.lib-ferr",{role:"alert"}),$e=e("span.th-demohost"),Le=z?e("button.ib.s",{type:"button","aria-label":`${y}\u6539\u56DE\u81EA\u52A8`,"data-tip":"\u6539\u56DE\u81EA\u52A8"},w("x")):null,Je=()=>{const G=T()[u];X.value=G||"",te.value=G||V(),Le&&(Le.hidden=!G),B&&_($e,Er(B,G||V(),T()))};X.addEventListener("input",()=>{et.add(u);const G=X.value.trim();if(!G&&z){delete T()[u],delete Re[u],ge.textContent="",X.classList.remove("err"),Je(),q();return}Lt(G)?(delete Re[u],ge.textContent="",X.classList.remove("err"),T()[u]=G.toUpperCase(),Je()):(Re[u]=1,ge.textContent="\u7528 #RRGGBB \u683C\u5F0F",X.classList.add("err")),q()}),te.addEventListener("input",()=>{et.add(u),T()[u]=te.value.toUpperCase(),delete Re[u],ge.textContent="",X.classList.remove("err"),Je(),q()}),Le&&(Le.onclick=()=>{delete T()[u],Je(),q()}),Je();const P=e("span.th-ct");return ye.push([u,P,()=>{delete Re[u],ge.textContent="",X.classList.remove("err"),Je()}]),e("div.th-row",{},[te,e("b.th-rn",{},y),e("div.th-in",{},[X,Le]),$e,e("div.th-rd",{},[Me(M),e("span",{},x),P]),ge])};let ye=[];const Ue=u=>{const y=u==="dark"?{...Et(s),...s.dark||{}}:{...Gt(s)};if(u!=="dark")for(const[x,z]of Object.entries(Ti))!y[x]&&z&&(y[x]=Mi(Ni(z)||"#FFFFFF"));return zt.forEach((x,z)=>{y[x]||(y[x]=mi[z])}),y},ke=Object.fromEntries([...Qt.flatMap(([,u])=>u.map(y=>[y[0],y[1]])),...zt.map((u,y)=>[u,`\u56FE\u8868\u5E8F\u5217 ${y+1}`])]),He=()=>We().map(u=>u.label),We=()=>s?["light",...s.dark?["dark"]:[]].flatMap(u=>{const y=Ue(u);return Object.keys(ya).map(x=>[x,wa(x,y)]).filter(([,x])=>x?.ok===!1).map(([x,z])=>({k:x,mode:u,fix:z.fix,r:z.r,min:z.min,label:ke[x]+(u==="dark"?"\uFF08\u6DF1\u8272\uFF09":"")}))}):[],Ye=()=>{ye=ye.filter(([,y])=>y.isConnected);const u=Ue(v);for(const[y,x,z]of ye){const M=wa(y,u),B=M?`${M.why}\uFF1A${M.r.toFixed(2)}\uFF0C\u8981\u6C42 ${M.min}`:null;_(x,M?M.ok?e("span.th-ctb.ok",{"data-tip":B},`${M.r.toFixed(2)} \u8FBE\u6807`):[e("span.th-ctb.bad",{"data-tip":B},`${M.r.toFixed(2)} \u4E0D\u5230 ${M.min}`),e("button.th-ctfix",{type:"button","data-tip":"\u6362\u6210\u540C\u8272\u76F8\u4E0B\u6700\u8FD1\u7684\u8FBE\u6807\u503C",onclick:()=>{T()[y]=M.fix,et.add(y),z(),q()}},`\u6539\u7528 ${M.fix}`)]:null)}for(const y of O.querySelectorAll(".th-grp")){const x=y.querySelectorAll(".th-ctb.bad").length,z=y.querySelector(".th-grbad");z&&(z.textContent=x?`${x} \u9879\u5BF9\u6BD4\u5EA6\u4E0D\u8DB3`:"")}},Oe=({min:u,max:y,step:x=1,get:z,set:M,stops:B=[],unit:V="",name:te=null,input:X=!0})=>{const ge=e("input.th-range",{type:"range",min:u,max:y,step:x}),$e=X?e("input.in.th-num",{type:"number",min:u,max:y,step:x}):null,Le=e("span.th-slab"),Je=()=>ge.style.setProperty("--fill",(z()-u)/(y-u)*100+"%"),P=()=>{ge.value=z(),$e&&($e.value=z()),Le.textContent=te?te(z()):"",Je()},G=_e=>{if(_e=Math.max(u,Math.min(y,Math.round(Number(_e)/x)*x)),!Number.isFinite(_e))return P();M(_e),P(),q()};ge.oninput=()=>G(ge.value),$e&&($e.onchange=()=>G($e.value));const me=e("div.th-stops",{},B.map(([_e,Ze])=>e("button.th-stop",{type:"button",style:`left:${(_e-u)/(y-u)*100}%`,title:Ze?`${Ze} ${_e}${V}`:String(_e),"aria-label":Ze||String(_e),onclick:()=>G(_e)})));return P(),e("div.th-slrow",{},[e("div.th-slwrap",{},[ge,me]),$e,$e&&V?e("span.sm.muted",{},V):null,Le])},nt=(u,y,x,...z)=>e("div.th-field",{},[e("div.th-nm",{},[e("b",{},u),Me(y)]),x?e("div.th-help",{},x):null,...z]),Te=(u,y,x,z=null)=>e("section.th-sec",{},[e("div.th-sh",{},[e("h3",{},u),y?e("span",{},y):null,z?e("span.sp"):null,z]),...x]),qe=()=>rt.find(u=>u[0]===s.font)||rt[0];function De(){if(O.classList.toggle("is-edit",b),!b){const P=s,G=P.dark,me=([mt,st])=>e("div.th-rgrp",{},[e("div.th-gt",{},mt),e("div.th-sws-grid",{},st.map(([Jt,xn,,,ka])=>{const fi=P[Jt];return e("div.th-sw"+(fi?"":".auto"),{},[e("i",{style:`background:${fi||Mi(Ni(Ti[Jt])||"#FFFFFF")}`}),e("span",{},[e("b",{},xn),e("code",{},fi||"\u81EA\u52A8")]),G?.[Jt]?e("i.dk",{style:`background:${G[Jt]}`,title:`\u6DF1\u8272\uFF1A${G[Jt]}`}):null])}))]),_e=e("div.th-rgrp",{},[e("div.th-gt",{},"\u56FE\u8868\u5E8F\u5217\u8272"),e("div.th-chartsw",{},zt.map((mt,st)=>e("i",{style:`background:${P[mt]||mi[st]}`,title:P[mt]||`\u81EA\u52A8 ${mi[st]}`})))]),Ze=(mt,st)=>e("div.th-kv",{},[e("span",{},mt),e("b",{},Cr[st](P[st],P))]);_(ce,Te("\u989C\u8272",G?"\u6D45\u8272\u548C\u6DF1\u8272\u4E24\u5957":"\u6D45\u8272",[...Qt.map(me),_e]),Te("\u7EC4\u4EF6\u5916\u89C2",null,[e("div.th-kvs",{},[Ze("\u5706\u89D2","radius","--radius-card"),Ze("\u9634\u5F71","shadow","--shadow-card"),Ze("\u5361\u7247\u5185\u8FB9\u8DDD","pad","--card-pad")]),e("div.th-shape",{style:`border-radius:${P.radius}px;box-shadow:${Mn(P)||"none"};border-color:${P.border};padding:${P.pad}px ${P.pad+4}px`},e("span",{style:`font-family:${qe()[2]};font-weight:${P.weight};font-size:${P.font_size}px;color:${P.text}`},"\u5361\u7247\u5916\u89C2\u793A\u610F"))]),Te("\u6392\u7248",null,[e("div.th-kvs",{},[Ze("\u5B57\u4F53","font","--font-family"),Ze("\u6B63\u6587\u5B57\u91CD","weight","--font-weight-base"),Ze("\u6B63\u6587\u5B57\u53F7","font_size","--font-base")])])),_(ve),ve.hidden=!0;return}const u=$t([["light","\u6D45\u8272"],["dark","\u6DF1\u8272"]],v,P=>{v=P,P==="dark"?(s.dark||=Et(s),Ce.dark=!0):Ce.dark=!1,De(),q(),tt()},{small:!0}),y=e("div.th-presets",{},Pi.map(([P,G,me])=>e("button.th-preset",{type:"button",onclick:()=>{et.clear();for(const _e of va)delete s[_e];delete s.dark,delete s.shadow_custom,Object.assign(s,{...qi,...me}),v="light",Ce.dark=!1;for(const _e in Re)delete Re[_e];De(),q(),tt(),F(`\u5DF2\u5957\u7528\u300C${P}\u300D\uFF0C\u4FDD\u5B58\u540E\u751F\u6548`)}},[e("span.th-sws",{},["primary","accent","surface","text"].map(_e=>e("i",{style:`background:${me[_e]}`}))),e("b",{},P)]))),x=e("div.th-quick",{},_r.map(([P,G])=>{const me=e("input.th-chipc",{type:"color","aria-label":G});return me.value=T()[P]||"#FFFFFF",me.addEventListener("input",()=>{if(T()[P]=me.value.toUpperCase(),delete Re[P],P==="primary")for(const _e of["primary_weak","ring","btn_bg"])et.has(_e)||delete T()[_e];M(),q()}),e("label.th-q",{},[me,G])})),z=e("div"),M=()=>_(z,[...Qt,["\u56FE\u8868\u5E8F\u5217\u8272",zt.map((P,G)=>[P,`\u5E8F\u5217 ${G+1}`,G===0?"\u56FE\u8868\u7B2C 1 \u4E2A\u7CFB\u5217\uFF0C\u997C\u56FE\u7B2C 1 \u5757":"",1,G===0?"--cat-1 \u2026 --cat-5":null,null])]].map(([P,G])=>e("details.th-grp",{},[e("summary",{},[e("span",{},P),e("span.th-grbad"),e("span.th-sumsw",{},G.map(([me])=>e("i",{style:`background:${T()[me]||(me.startsWith("chart_")?mi[zt.indexOf(me)]:Mi(Ni(Ti[me])||"#FFFFFF"))}`})))]),...G.map(je)])));M();const B=Oe({min:0,max:3,get:()=>s.shadow??1,set:P=>{s.shadow=P,delete s.shadow_custom,X()},stops:zi.map(([P],G)=>[G,P]),name:P=>s.shadow_custom?"\u81EA\u5B9A\u4E49":["\u65E0","\u8F7B \xB7 \u6A21\u7CCA 3px","\u4E2D \xB7 \u6A21\u7CCA 12px","\u91CD \xB7 \u6A21\u7CCA 24px"][P],input:!1}),V=[["x","X",-32,32,0],["y","Y",-32,32,4],["blur","\u6A21\u7CCA",0,80,12],["spread","\u6269\u6563",-16,16,0],["alpha","\u4E0D\u900F\u660E\u5EA6 %",0,80,12]],te=Object.fromEntries(V.map(([P,,G,me])=>[P,e("input.in.th-num",{type:"number",min:G,max:me})])),X=()=>{const P=s.shadow_custom;for(const[G,,,,me]of V)te[G].value=P?P[G]:me};for(const[P,,G,me,_e]of V)te[P].onchange=()=>{const Ze=s.shadow_custom||=Object.fromEntries(V.map(st=>[st[0],st[4]])),mt=Math.round(Number(te[P].value));Ze[P]=Number.isFinite(mt)?Math.max(G,Math.min(me,mt)):_e,X(),B.querySelector(".th-slab").textContent="\u81EA\u5B9A\u4E49",q()};X();const ge=e("details.th-shc",s.shadow_custom?{open:!0}:{},[e("summary",{},"\u81EA\u5B9A\u4E49\u9634\u5F71"),e("div.th-shgrid",{},V.map(([P,G])=>e("label",{},[e("span",{},G),te[P]])))]),$e=e("div.th-fcards"),Le=()=>{const P=qe()[3];P.some(G=>G[0]===Number(s.weight))||(s.weight=P.find(G=>G[0]===400)?.[0]||P[0][0]),_($e,P.map(([G,me])=>e("button.th-fcard"+(Number(s.weight)===G?".on":""),{type:"button",onclick:()=>{s.weight=G,Le(),q()}},[e("span.th-fdemo",{style:`font-weight:${G};font-family:${qe()[2]}`},"\u6C38A"),e("span",{},`${me} ${G}`)])))},Je=e("select.in",{"aria-label":"\u5B57\u4F53"},rt.map(([P,G,me])=>e("option",{value:P,style:`font-family:${me}`},G)));Je.value=qe()[0],Je.onchange=()=>{s.font=Je.value,Je.style.fontFamily=qe()[2],Le(),q()},Je.style.fontFamily=qe()[2],Le(),_(ce,K,Te("\u4E3B\u9898\u9884\u8BBE","\u9009\u4E00\u4E2A\u8D77\u70B9\uFF0C\u4E0B\u9762\u53EF\u4EE5\u518D\u8C03",[y]),Te("\u989C\u8272",null,[nt("\u5FEB\u901F\u914D\u8272",null,null,x),e("div.th-adv",{},[e("div.th-advh",{},["\u9AD8\u7EA7\u914D\u8272",e("span",{},"\u6BCF\u4E2A\u989C\u8272\u65C1\u662F\u548C\u5361\u7247\u5E95\u7684\u5BF9\u6BD4\u5EA6")]),z])],u),Te("\u7EC4\u4EF6\u5916\u89C2",null,[nt("\u5706\u89D2","--radius-card",null,Oe({min:0,max:28,get:()=>s.radius,set:P=>{s.radius=P},stops:fn,unit:"px",name:gn})),nt("\u9634\u5F71","--shadow-card",null,B,ge),nt("\u5361\u7247\u5185\u8FB9\u8DDD","--card-pad",null,Oe({min:0,max:4,get:()=>Math.max(0,Ft.findIndex(P=>P[0]===s.pad)),set:P=>{s.pad=Ft[P][0]},stops:Ft.map(([P,G],me)=>[me,G]),name:P=>`${Ft[P][1]} \xB7 ${Ft[P][0]}px`,input:!1}))]),Te("\u6392\u7248",null,[nt("\u5B57\u4F53","--font-family",null,Je),nt("\u6B63\u6587\u5B57\u91CD","--font-weight-base",null,$e),nt("\u6B63\u6587\u5B57\u53F7","--font-base",null,Oe({min:10,max:18,get:()=>s.font_size,set:P=>{s.font_size=P},unit:"px"}))])),_(ve,Zt,e("span.sp"),jt,gt),Pe(),q()}const at=e("input.in",{type:"search",placeholder:"\u641C\u7D22\u7EC4\u4EF6","aria-label":"\u641C\u7D22\u5185\u7F6E\u7EC4\u4EF6\u5E93"}),hi=(u,y,x,z)=>{const M=e("select.in",{"aria-label":u},y.map(([B,V])=>e("option",{value:B},V)));return M.value=Ce[x],M.onchange=()=>{Ce[x]=M.value,z?.(),xt()},M},Qe=e("span.th-n");function tt(){at.value=Ce.q;let u;at.oninput=()=>{clearTimeout(u),u=setTimeout(()=>{Ce.q=at.value.trim(),xt()},120)};const y=x=>i.filter(z=>!x||z.category===x).length;_(J,e("div.th-pt1",{},[e("h3",{},"\u9884\u89C8"),Qe,e("span.sp"),$t([["light","\u6D45\u8272"],["dark","\u6DF1\u8272"]],v,x=>{v=x,x==="dark"?(s.dark||=Et(s),Ce.dark=!0):Ce.dark=!1,De(),q(),tt()},{small:!0})]),e("div.th-tools.th-tools2",{},[e("div.lib-fchips",{role:"group","aria-label":"\u7EC4\u4EF6\u7C7B\u578B"},pi.map(x=>{const z=x==="\u5168\u90E8"?"":x;return e("button.lib-fchip"+(Ce.cat===z?".on":""),{type:"button","aria-pressed":String(Ce.cat===z),onclick:()=>{Ce.cat=z,tt(),xt()}},[x,e("span",{},String(y(z)))])})),e("div.th-search",{},[w("search"),at])])),Ce.cid=""}let vt=[],Ot=null;const It=u=>{try{return Bt(u)}catch{return Kt(`\u300C${u.name}\u300D\u6E32\u67D3\u4E0D\u51FA\u6765`,"warn")}},Bt=u=>{const y=u,x=u.kind||(li.has(y.renderer)?"display":"interactive");return qt({id:"preview-"+u.id,component_id:u.id,component_name:u.name,renderer:y.renderer,kind:x,version:u.current,params:ci(u),texts:y.texts||{},state:x==="display"?"shown":"interactive",values:null,code:y.code,values_schema:y.values_schema,style:u.renderer==="custom"?Ce.dark?{...s,...s.dark||Et(s)}:Gt(s):null},{latest:!1})};function xt(){const u=Ce.q.toLowerCase(),y=i.filter(B=>(!Ce.cat||B.category===Ce.cat)&&(!Ce.cid||B.id===Ce.cid)&&(!u||[B.name,B.id,B.intent].some(V=>(V||"").toLowerCase().includes(u))));Qe.textContent=y.length===i.length?`${i.length} \u4E2A\u7EC4\u4EF6`:`${y.length} / ${i.length} \u4E2A\u7EC4\u4EF6`,vt=[];const x=B=>{const V=e("div",{},It(B));return B.renderer==="custom"&&vt.push({c:B,box:V}),e("div.th-item",{},[e("div.th-cap",{},e("a",{href:"#/library/c/"+B.id,title:B.id},B.name)),V])},z=!Ce.cat&&!u?pi.slice(1).map(B=>[B,y.filter(V=>V.category===B)]).filter(([,B])=>B.length):null,M=z?y.filter(B=>!pi.includes(B.category)):[];_(C,y.length?z?[...z,...M.length?[["\u5176\u4ED6",M]]:[]].map(([B,V])=>e("div.th-pgrp",{},[e("div.th-gh",{},[B,e("span",{},String(V.length))]),e("div.th-cols",{},V.map(x))])):e("div.th-cols",{},y.map(x)):e("div.th-none",{},[e("span",{},"\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u7EC4\u4EF6"),e("button.btn.s",{type:"button",onclick:()=>{Object.assign(Ce,{q:"",cat:""}),tt(),xt()}},"\u6E05\u9664\u7B5B\u9009")])),ut(),C.scrollTop=0}function ut(){C.removeAttribute("style"),Nn(C,Ce.dark?{...s,dark:s.dark||Et(s)}:s,{dark:Ce.dark}),C.classList.toggle("is-dark",Ce.dark),clearTimeout(Ot),Ot=setTimeout(()=>{for(const u of vt)u.box.isConnected&&_(u.box,It(u.c))},300)}async function oe(u,y){if(!await f())return;const x=new Set(r.themes.map(X=>X.name)),z=X=>{let ge=X,$e=2;for(;x.has(ge);)ge=`${X}${$e++}`;return ge};if(y){try{const X=await N("/api/v2/themes",{body:{name:z(`${u.name}_\u526F\u672C`).slice(0,20),copy_from:u.id}});F(`\u5DF2\u590D\u5236\u4E3A\u300C${X.theme.name}\u300D`),c=!1,_t("themes/"+X.theme.id),H(X.theme.id)}catch(X){F(X.message,{error:!0})}return}const M=e("input.in",{maxlength:20,placeholder:"\u4F8B\u5982\uFF1A\u54C1\u724C\u84DD"}),B=e("div.help.err"),V=e("select.in",{},[e("optgroup",{label:"\u4ECE\u9884\u8BBE\u5F00\u59CB"},Pi.map(([X])=>e("option",{value:"preset:"+X},X))),e("optgroup",{label:"\u590D\u5236\u5DF2\u6709\u4E3B\u9898"},r.themes.map(X=>e("option",{value:X.id},X.name)))]);V.value=u?u.id:"preset:"+Pi[0][0];const te=await ht({title:"\u65B0\u589E\u98CE\u683C\u4E3B\u9898",okText:"\u521B\u5EFA",body:e("div",{},[e("div.field",{},[e("label.req",{},"\u4E3B\u9898\u540D\u79F0"),M,B]),e("div.field.lib-f0",{},[e("label",{},"\u8D77\u6B65\u6837\u5F0F"),V])]),onOk:async()=>{const X=M.value.trim();if(B.textContent="",!X)throw B.textContent="\u8BF7\u586B\u5199\u4E3B\u9898\u540D\u79F0",new Error("");if(x.has(X))throw B.textContent="\u5DF2\u6709\u540C\u540D\u4E3B\u9898",new Error("");const ge=V.value.startsWith("preset:")?Pi.find($e=>"preset:"+$e[0]===V.value):null;return N("/api/v2/themes",{body:ge?{name:X,tokens:{...qi,...ge[2]}}:{name:X,copy_from:V.value}})}});te&&(F("\u5DF2\u521B\u5EFA"),c=!1,_t("themes/"+te.theme.id),H(te.theme.id))}async function Xe(u){if(await f()&&await Fe(`\u628A\u300C${u.name}\u300D\u7ED1\u5B9A\u5230${wt()}\uFF1F`,`${wt()}\u7684\u5361\u7247\u4F1A\u9A6C\u4E0A\u6362\u6210\u8FD9\u5957\uFF0C\u5176\u4ED6\u4EA7\u54C1\u4E0D\u53D8\u3002`,{okText:"\u7ED1\u5B9A"}))try{const y=await N("/api/v2/workspace",{method:"PUT",body:{theme_id:u.id}});Ci.boot&&(Ci.boot.workspace=y.workspace),F(`${wt()}\u5DF2\u6539\u7528\u300C${u.name}\u300D`),c=!1,H(o.id)}catch(y){F(y.message,{error:!0})}}async function Ge(u){if(!(u===o&&!await f())&&await Fe(`\u5220\u9664\u300C${u.name}\u300D\uFF1F`,"\u5220\u9664\u540E\u4E0D\u80FD\u6062\u590D\u3002",{okText:"\u5220\u9664",danger:!0}))try{await N("/api/v2/themes/"+u.id,{method:"DELETE"}),F("\u5DF2\u5220\u9664"),u===o?(c=!1,_t("themes"),H()):(r.themes=r.themes.filter(y=>y!==u),ue(),Q())}catch(y){F(y.message,{error:!0})}}return await H(),p}export{er as library,mo as themes};

function librarySelection(rows,selected,key,active,setActive,redraw,reload,draft=false){
  const clear=()=>{selected.clear();redraw()};
  const toggle=e("button.btn.s.lib-batchbtn"+(active?".on":""),{
    type:"button","aria-pressed":String(active),disabled:!active&&!rows.length,
    onclick:()=>{setActive(!active);clear()}
  },[w(active?"check":"multi"),active?"完成":"多选"]);
  if(!active){
    Mt(toggle);
    _(libBarEl);
    return;
  }
  Mt(null);
  const list=rows.filter(row=>selected.has(row[key]));
  const all=e("input",{type:"checkbox",disabled:!rows.length});
  all.checked=!!rows.length&&list.length===rows.length;
  all.indeterminate=!!list.length&&!all.checked;
  all.onchange=()=>{
    selected.clear();
    if(all.checked) for(const row of rows) selected.add(row[key]);
    redraw();
  };
  const actions=list.length
    ?(draft?draftBatchActions(list,reload):componentBatchActions(list,clear,reload))
    :[["check","启用"],...draft?[]:[["x","停用"]],["trash","删除"]].map(([icon,label])=>
      e("button.btn.s",{type:"button",disabled:true},[w(icon),label]));
  _(libBarEl,
    e("label.lib-pickall.lib-pickin",{},[all,`全选 ${rows.length} 个`]),
    e("span.lib-bbar-sep"),
    e("span.lib-selected",{"aria-live":"polite"},`已选 ${list.length} 个`),
    e("button.btn.g.s.lib-clear",{type:"button",disabled:!list.length,onclick:clear},"清空选择"),
    e("span.lib-bbar-sep"),...actions,toggle);
}

function draftBatchActions(list,reload){
  const removable=list.filter(item=>!isSystemComponent(item.c));
  const enable=e("button.btn.s",{type:"button",disabled:list.every(mn),
    onclick:ev=>yr(ev.currentTarget,list,reload)},[w("check"),"发布"]);
  const del=e("button.btn.s.lib-bbar-del",{type:"button",disabled:!removable.length,
    onclick:ev=>wr(ev.currentTarget,removable,reload)},[w("trash"),"删除"]);
  return [batchGate(enable,enable.disabled?"所选草稿都未通过运行检查":null),
    batchGate(del,removable.length<list.length?"系统组件不可删除，只删除选中的自定义组件":null)];
}
const batchGate=(btn,tip)=>tip?e("span.lib-gate",{"data-tip":tip,tabindex:0},btn):btn;
function componentBatchActions(list,clear,reload){
  const live=list.filter(c=>Nt(c)),off=list.filter(c=>!Nt(c)),del=list.filter(c=>!Nt(c)&&!isSystemComponent(c));
  const run=async(btn,fn,msg)=>{btn.disabled=!0;try{await fn();F(msg);clear();reload()}catch(er){F(er.message,{error:!0});btn.disabled=!1}};
  const bOn=e("button.btn.s",{type:"button",disabled:!off.length,onclick:ev=>run(ev.currentTarget,async()=>{await libBudgetCheck(off.map(c=>({comp:c})));for(const c of off)c.status==="offline"?await N(`/api/v2/components/${he(c.id)}/offline`,{body:{offline:!1}}):await bn(c,!0,null);await pt(ie.id)},`已启用 ${off.length} 个组件`)},[w("check"),"启用"]);
  /* 2026-12-11 Tricky：批量关闭线上组件一点就生效，补「撤销」 */
  const bOff=e("button.btn.s",{type:"button",disabled:!live.length,onclick:async ev=>{const btn=ev.currentTarget;btn.disabled=!0;try{for(const c of live)await bn(c,!1,null);F(`已停用 ${live.length} 个组件`,{ms:6e3,action:"撤销",onAction:async()=>{try{for(const c of live)await bn(c,!0,null);F(`已重新启用 ${live.length} 个组件`);reload()}catch(er){F(er.message,{error:!0})}}});clear();reload()}catch(er){F(er.message,{error:!0});btn.disabled=!1}}},[w("x"),"停用"]);
  const bDel=e("button.btn.s.lib-bbar-del",{type:"button",disabled:!del.length,onclick:ev=>{ev.stopPropagation();ur(ev.currentTarget,del,"delete",()=>{clear();reload()})}},[w("trash"),"删除"]);
  const skipDel=list.length-del.length;
  return [
    batchGate(bOn,off.length?null:"选中的组件都已启用"),
    batchGate(bOff,live.length?null:"选中的组件都已停用"),
    batchGate(bDel,del.length?(skipDel?`另有 ${skipDel} 个已启用或系统组件会跳过`:null):"系统组件不可删除，自定义组件请先停用"),
  ];
}
const libBarEl=e("div.lib-bbar",{role:"group","aria-label":"批量操作"});
addEventListener("keydown",ev=>{
  if(ev.key!=="Escape"||!libBarEl.isConnected||document.querySelector("[aria-modal=true],body > .menu,.dlg"))return;
  libBarEl.querySelector(".lib-clear:enabled,.lib-batchbtn")?.click();
});
