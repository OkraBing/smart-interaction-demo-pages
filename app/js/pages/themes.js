// 风格主题页（#/themes）
// 由已确认的设计稿 console/themes-design/index.html 生成，见 scratch/build_themes_page.py。
import {
  api, el, clear, I, seg, menu, toast, dialog, confirm, copyText, failed,
  productBar, guardLeave, replaceRoute, curProductId, state as coreState
} from "../core.js?v=mx8rdqrp-249";
import {
  renderInstance, applyStyle, normTheme, deriveDark,
  FONT_LIST, SHADOW_STOPS, PAD_STOPS, shadowCss
} from "../cards.js?v=mx8rdqrp-249";

const STYLE = `
    /* ==========================================================================
       风格主题页 · 极简头部版优化设计稿
       严格沿用配置端原生变量 (--bg, --panel, --line, --blue, --t1~t4, --r)
       极简双层顶栏 (~98px)，把 85%+ 屏幕空间留给参数编辑与实时对话预览
       ========================================================================== */
    .page.tz2-page {
      height: 100vh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      padding: var(--s6) var(--page-px) 16px;
      gap: 16px;
    }
    .page.tz2-page > * {
      width: 100%;
      flex: none;
    }

    /* ---------------- 1. 统一标准页头（与组件库、智能组件分析完全一致） ---------------- */
    .page.tz2-page > .phead {
      position: static;
      margin: 0;
      padding: 0;
      background: transparent;
    }
    .tz2-page .phead .head {
      align-items: flex-start;
      margin-bottom: 0;
      gap: var(--s4);
    }
    .tz2-page .phead .head-t {
      gap: 12px;
      min-height: 44px;
      flex-wrap: wrap;
    }
    .tz2-page .phead .head .acts {
      min-height: 44px;
      align-items: center;
      padding-top: 0;
    }
    .tz-pick-btn {
      height: 44px;
      padding: 0 12px 0 10px;
      border-radius: 12px;
      gap: 8px;
      background: #fff;
      border: 1px solid var(--line);
      box-shadow: 0 1px 2px #1018280d, 0 1px 6px -2px #1018280f;
      display: inline-flex;
      align-items: center;
      color: var(--t1);
      cursor: pointer;
      transition: border-color var(--d1), box-shadow var(--d1), background var(--d1);
    }
    .tz-pick-btn:hover {
      background: #fff;
      border-color: var(--line2);
      box-shadow: 0 2px 8px -2px #1018281f;
    }
    .tz-pick-btn.open,
    .tz-pick-btn:focus-visible {
      outline: none;
      border-color: var(--blue);
      box-shadow: var(--ring);
    }
    .tz-pick-sub {
      font-size: 12px;
      color: var(--t3);
      font-weight: 400;
    }
    .tz-pick-name {
      font-size: var(--fs-14);
      font-weight: 600;
      color: var(--t1);
      max-width: 160px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tz-pick-state {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 20px;
      padding: 0 7px;
      border-radius: 99px;
      font-size: 11px;
      font-weight: 500;
      background: var(--sunken);
      color: var(--t3);
      white-space: nowrap;
    }
    .tz-pick-state.ok {
      background: var(--green-w);
      color: var(--green);
      font-weight: 600;
    }
    .tz-pick-state.ok::before {
      content: "";
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: currentColor;
    }
    .tz-pick-btn > .i {
      width: 14px;
      height: 14px;
      color: var(--t3);
      margin-left: 2px;
      transition: transform var(--d1);
    }
    .tz-pick-btn.open > .i { transform: rotate(180deg); color: var(--blue); }

    .tz-more-btn {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      border: 1px solid var(--line);
      background: var(--panel);
      box-shadow: 0 1px 2px rgba(16, 24, 40, .05);
      display: inline-grid;
      place-items: center;
      color: var(--t2);
      cursor: pointer;
      transition: border-color var(--d1), background var(--d1), color var(--d1);
    }
    .tz-more-btn:hover {
      border-color: var(--line2);
      color: var(--t1);
      background: var(--soft);
    }

    .tz-pick-btn { height: 34px !important; border-radius: 9px !important; box-shadow: none !important; padding: 0 10px !important; }
    .tz-pick-btn:hover { box-shadow: none !important; }
    .tz-more-btn { width: 34px !important; height: 34px !important; border-radius: 9px !important; box-shadow: none !important; }
    .tz2-head-acts {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .tz2-head-acts .btn.p {
      height: 34px;
      border-radius: 9px;
    }

    .tzg-swatches {
      display: inline-flex;
      height: 15px;
      border-radius: 4px;
      overflow: hidden;
      box-shadow: inset 0 0 0 1px rgba(16, 24, 40, .14);
      flex: none;
    }
    .tzg-swatches i { width: 8px; height: 100%; }
    .tzg-swatches i:first-child { width: 14px; }

    .tz-dirty-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--amber-s);
      flex: none;
    }

    /* 主题切换下拉面板（优先展示当前产品使用 & 默认主题） */
    .tz-pop {
      position: fixed;
      z-index: 95;
      width: 336px;
      max-width: calc(100vw - 24px);
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 12px;
      box-shadow: 0 14px 36px rgba(16, 24, 40, .16), 0 2px 6px rgba(16, 24, 40, .06);
      padding: 8px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      animation: selIn .12s ease-out;
    }
    .tz-pop-search {
      position: relative;
      display: flex;
      align-items: center;
    }
    .tz-pop-search .i {
      position: absolute;
      left: 9px;
      width: 14px;
      height: 14px;
      color: var(--t3);
      pointer-events: none;
    }
    .tz-pop-search input {
      width: 100%;
      padding-left: 28px;
    }
    .tz-pop-list {
      max-height: 320px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .tz-pop-grp {
      font-size: 11px;
      font-weight: 600;
      color: var(--t3);
      padding: 6px 8px 3px;
      letter-spacing: .02em;
    }
    .tz-pop-item {
      display: flex;
      align-items: center;
      gap: 9px;
      width: 100%;
      padding: 7px 9px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      cursor: pointer;
      text-align: left;
      color: var(--t1);
    }
    .tz-pop-item:hover { background: var(--hover); }
    .tz-pop-item.on {
      background: var(--blue-w);
      color: var(--blue-a);
    }
    .tz-pop-main {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .tz-pop-main b {
      font-size: var(--fs-13);
      font-weight: 500;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .tz-pop-item.on .tz-pop-main b { font-weight: 600; }
    .tz-pop-tag {
      font-size: 11px;
      height: 18px;
      padding: 0 6px;
      border-radius: 99px;
      background: var(--sunken);
      color: var(--t3);
      display: inline-flex;
      align-items: center;
      white-space: nowrap;
      flex: none;
    }
    .tz-pop-tag.ok {
      background: var(--green-w);
      color: var(--green);
      font-weight: 600;
    }
    .tz-pop-foot {
      border-top: 1px solid var(--line);
      padding-top: 6px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    /* ---------------- 3. 窄屏工作区切换条 ---------------- */
    .tz2-mob-switch {
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: var(--s2);
      padding: 6px 12px;
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: var(--r-md);
    }

    /* ---------------- 4. 双栏主工作区 (占满剩余视口，左右独立滚动) ---------------- */
    .tz2-ws {
      flex: 1 1 0 !important;
      min-height: 0;
      display: grid;
      grid-template-columns: minmax(380px, 436px) minmax(0, 1fr);
      gap: 16px;
      align-items: stretch;
    }

    /* === 左栏：三页签聚焦编辑器（无重复头部，底部常驻保存栏始终可见） === */
    .tz-studio {
      padding: 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      min-width: 0;
      min-height: 0;
    }
    .tzs-tabs {
      padding: 0 16px;
      height: 44px;
      display: flex;
      align-items: stretch;
      border-bottom: 1px solid var(--line);
      background: var(--panel);
      flex: none;
    }
    .tzs-tabs .tabs {
      margin: 0;
      border-bottom: 0;
      gap: 22px;
      height: 100%;
    }
    .tzs-tabs .tabs button {
      height: 100%;
      font-size: var(--fs-13);
    }
    .tzs-tab-dot {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 16px;
      height: 16px;
      padding: 0 5px;
      border-radius: 99px;
      font-size: 11px;
      font-weight: 600;
      background: var(--amber-w);
      color: var(--amber);
    }

    .tzs-body {
      flex: 1 1 0;
      min-height: 0;
      overflow-y: auto;
      padding: 14px 16px 18px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      scrollbar-gutter: stable;
    }

    /* 色彩页签顶栏 */
    .tzc-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 7px 10px;
      border-radius: var(--r-md);
      background: var(--soft);
      border: 1px solid var(--line);
      flex-wrap: wrap;
    }
    .tzc-wcag {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 24px;
      padding: 0 9px;
      border-radius: var(--r-pill);
      font-size: 12px;
      font-weight: 500;
      border: 0;
    }
    .tzc-wcag.ok { background: var(--green-w); color: var(--green); }
    .tzc-wcag.bad {
      background: var(--amber-w);
      color: var(--amber);
      cursor: pointer;
      border: 1px solid var(--amber-b);
    }
    .tzc-wcag.bad:hover { background: #f8e8c8; }

    .tzs-sec-title {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 7px;
    }
    .tzs-sec-title b {
      font-size: var(--fs-13);
      font-weight: 600;
      color: var(--t1);
    }
    .tzs-sec-title small {
      font-size: 11px;
      color: var(--t3);
    }

    /* 2x2 核心色卡 */
    .tzc-core-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .tzc-core-card {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 8px 10px;
      border-radius: var(--r-md);
      border: 1px solid var(--line);
      background: var(--panel);
      cursor: pointer;
      transition: border-color var(--d1), box-shadow var(--d1);
      min-width: 0;
    }
    .tzc-core-card:hover {
      border-color: var(--line3);
      box-shadow: 0 2px 6px rgba(16, 24, 40, .04);
    }
    .tzc-swatch-btn {
      position: relative;
      width: 28px;
      height: 28px;
      border-radius: 7px;
      border: 1px solid rgba(16, 24, 40, .14);
      flex: none;
      overflow: hidden;
      cursor: pointer;
    }
    .tzc-swatch-btn input[type="color"] {
      position: absolute;
      inset: -6px;
      width: calc(100% + 12px);
      height: calc(100% + 12px);
      opacity: 0;
      cursor: pointer;
      border: 0;
      padding: 0;
    }
    .tzc-core-info { min-width: 0; flex: 1; }
    .tzc-core-info b {
      display: block;
      font-size: var(--fs-13);
      font-weight: 500;
      color: var(--t1);
      line-height: 1.25;
    }
    .tzc-core-info code {
      display: block;
      font-family: var(--mono);
      font-size: 11px;
      color: var(--t3);
      margin-top: 2px;
    }

    /* 高级配色折叠组 */
    .tzc-groups { display: flex; flex-direction: column; gap: 6px; }
    details.tzc-grp {
      border: 1px solid var(--line);
      border-radius: var(--r-md);
      background: var(--panel);
      overflow: hidden;
    }
    details.tzc-grp[open] { border-color: var(--line2); }
    details.tzc-grp > summary {
      list-style: none;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 11px;
      cursor: pointer;
      user-select: none;
      font-size: var(--fs-13);
      font-weight: 500;
      color: var(--t1);
    }
    details.tzc-grp > summary::-webkit-details-marker { display: none; }
    details.tzc-grp > summary:hover { background: var(--soft); }
    .tzc-chev {
      width: 14px;
      height: 14px;
      color: var(--t3);
      transition: transform var(--d1);
      flex: none;
    }
    details.tzc-grp[open] .tzc-chev { transform: rotate(90deg); color: var(--t1); }
    .tzc-gbad {
      font-size: 11px;
      padding: 1px 6px;
      border-radius: 99px;
      background: var(--amber-w);
      color: var(--amber);
      font-weight: 500;
    }
    .tzc-dots {
      margin-left: auto;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .tzc-dots i {
      width: 12px;
      height: 12px;
      border-radius: 4px;
      border: 1px solid rgba(16, 24, 40, .14);
      display: inline-block;
    }
    .tzc-rows {
      border-top: 1px solid var(--line);
      padding: 6px 11px 10px;
      background: #FCFDFE;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .tzc-row {
      display: grid;
      grid-template-columns: 24px minmax(82px, 1fr) auto;
      gap: 4px 8px;
      align-items: center;
      padding-top: 6px;
      border-top: 1px dashed var(--line);
    }
    .tzc-row:first-child { border-top: 0; padding-top: 2px; }
    .tzc-tp, .tzc-swatch-s.tp { background: conic-gradient(#C9CED6 25%, #fff 0 50%, #C9CED6 0 75%, #fff 0) 0 0 / 8px 8px; }
    .tzc-tp { display: block; width: 16px; height: 16px; border-radius: 4px; border: 1px solid var(--line2); }
    .tzc-tpbtn.on { background: var(--blue-w); }
    .tzc-tpbtn.on .tzc-tp { border-color: var(--blue); box-shadow: 0 0 0 1px var(--blue); }
    .tzc-swatch-s {
      position: relative;
      width: 24px;
      height: 24px;
      border-radius: 6px;
      border: 1px solid rgba(16, 24, 40, .14);
      overflow: hidden;
    }
    .tzc-swatch-s input[type="color"] {
      position: absolute;
      inset: -4px;
      width: 34px;
      height: 34px;
      opacity: 0;
      cursor: pointer;
    }
    .tzc-rlab b { display: block; font-size: var(--fs-12); font-weight: 500; color: var(--t1); line-height: 1.25; }
    .tzc-rlab small { display: block; font-size: 11px; color: var(--t3); line-height: 1.25; }
    .tzc-rctl { display: flex; align-items: center; gap: 4px; }
    .tzc-hex { width: 82px; height: 26px; padding: 0 7px; font-family: var(--mono); font-size: 12px; }
    .tzc-rmeta {
      grid-column: 2 / -1;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      flex-wrap: wrap;
    }
    .tzc-rdesc { font-size: 11px; color: var(--t3); }
    .tzc-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 11px;
      font-variant-numeric: tabular-nums;
      padding: 1px 6px;
      border-radius: 99px;
    }
    .tzc-badge.ok { background: var(--green-w); color: var(--green); }
    .tzc-badge.bad { background: var(--red-w); color: var(--red); font-weight: 500; }
    .tzc-fixbtn {
      border: 1px solid var(--blue-b);
      background: var(--blue-w);
      color: var(--blue-a);
      border-radius: 5px;
      font-size: 11px;
      padding: 1px 6px;
      cursor: pointer;
      font-family: var(--mono);
    }
    .tzc-fixbtn:hover { background: #dfe8fc; }
    .tzc-chart-bar { display: flex; height: 10px; border-radius: 99px; overflow: hidden; gap: 2px; margin-bottom: 4px; }
    .tzc-chart-bar i { flex: 1; height: 100%; }

    /* === 页签 2：形状与质感 === */
    .tz-anat-box {
      padding: 12px;
      border-radius: var(--r-md);
      border: 1px solid var(--line);
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .tz-anat-card { border: 1px solid; transition: all var(--d1); }
    .tz-anat-tags { display: flex; flex-wrap: wrap; gap: 6px; }
    .tz-anat-tag {
      font-size: 11px;
      font-family: var(--mono);
      padding: 2px 7px;
      border-radius: 5px;
      background: rgba(255, 255, 255, .85);
      border: 1px solid var(--line2);
      color: var(--t2);
    }
    .tz-tile-grid5 { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
    .tz-tile-grid4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
    .tz-tile {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      padding: 7px 4px;
      border-radius: var(--rc);
      border: 1px solid var(--line);
      background: var(--panel);
      cursor: pointer;
      font-size: 12px;
      color: var(--t2);
      transition: all var(--d1);
      min-width: 0;
    }
    .tz-tile:hover { border-color: var(--line3); background: var(--soft); color: var(--t1); }
    .tz-tile.on {
      border-color: var(--blue);
      background: var(--blue-w);
      color: var(--blue-a);
      font-weight: 600;
      box-shadow: inset 0 0 0 1px var(--blue);
    }
    .tz-tile small { font-size: 11px; color: var(--t3); font-variant-numeric: tabular-nums; }
    .tz-tile.on small { color: var(--blue-a); }
    .tz-corner-ico { width: 20px; height: 15px; border-top: 2px solid currentColor; border-left: 2px solid currentColor; }
    .tz-elev-ico { width: 24px; height: 14px; border-radius: 4px; background: var(--panel); border: 1px solid var(--line2); }
    .tz-slider-row { display: flex; align-items: center; gap: 10px; margin-top: 7px; }
    .tz-slider-row input[type="range"] { flex: 1; accent-color: var(--blue); cursor: pointer; }
    .tz-num-unit { display: inline-flex; align-items: center; gap: 4px; font-size: var(--fs-12); color: var(--t3); }
    .tz-num-unit input { width: 54px; height: 28px; text-align: center; padding: 0 4px; font-variant-numeric: tabular-nums; }
    .tz-shcustom-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; margin-top: 8px; }
    .tz-shcustom-grid label { display: flex; flex-direction: column; gap: 3px; font-size: 11px; color: var(--t3); }
    .tz-shcustom-grid input { height: 28px; padding: 0 6px; text-align: center; font-variant-numeric: tabular-nums; }

    /* === 页签 3：字体与排版 === */
    .tz-typo-spec {
      padding: 12px 14px;
      border-radius: var(--r-md);
      border: 1px solid var(--line);
      background: var(--soft);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .tz-weight-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
    .tz-wcard {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 4px;
      padding: 9px 6px;
      border-radius: var(--rc);
      border: 1px solid var(--line);
      background: var(--panel);
      cursor: pointer;
      transition: all var(--d1);
    }
    .tz-wcard:hover { border-color: var(--line3); background: var(--soft); }
    .tz-wcard.on {
      border-color: var(--blue);
      background: var(--blue-w);
      color: var(--blue-a);
      box-shadow: inset 0 0 0 1px var(--blue);
    }
    .tz-wcard-glyph { font-size: 19px; line-height: 1.2; color: var(--t1); }
    .tz-wcard.on .tz-wcard-glyph { color: var(--blue-a); }
    .tz-wcard-lbl { font-size: 11px; color: var(--t3); white-space: nowrap; }
    .tz-wcard.on .tz-wcard-lbl { color: var(--blue-a); font-weight: 600; }

    /* 左栏常驻底栏（始终固定在视口左下） */
    .tzs-foot {
      padding: 10px 16px;
      border-top: 1px solid var(--line);
      background: var(--panel);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex: none;
    }
    .tzs-fstate {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: var(--fs-12);
      color: var(--t3);
      min-width: 0;
    }
    .tzs-fstate.dirty { color: var(--t1); font-weight: 500; }
    .tzs-fdot { width: 7px; height: 7px; border-radius: 50%; background: var(--green-s); flex: none; }
    .tzs-fstate.dirty .tzs-fdot { background: var(--amber-s); }
    .tzs-facts { display: flex; align-items: center; gap: 6px; flex: none; }

    /* === 右栏：单行顶栏 + 全高独立滚动预览画布 === */
    .tzp-card {
      padding: 0;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      min-width: 0;
      min-height: 0;
    }
    .tzp-head {
      padding: 0 14px;
      min-height: 44px;
      border-bottom: 1px solid var(--line);
      background: var(--panel);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex: none;
      flex-wrap: wrap;
    }
    .tzp-head-l, .tzp-head-r {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .tzp-subbar {
      padding: 8px 14px;
      border-bottom: 1px solid var(--line);
      background: var(--soft);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex: none;
      flex-wrap: wrap;
    }
    .tzp-fchips { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }
    .tzp-fchip {
      height: 25px;
      padding: 0 9px;
      border-radius: var(--r-pill);
      border: 1px solid var(--line2);
      background: var(--panel);
      color: var(--t2);
      font-size: 12px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .tzp-fchip:hover { border-color: var(--line3); color: var(--t1); }
    .tzp-fchip.on { background: var(--ink); border-color: var(--ink); color: #fff; font-weight: 500; }
    .tzp-fchip span { opacity: .75; font-variant-numeric: tabular-nums; }

    .tzp-body {
      flex: 1 1 0;
      min-height: 0;
      overflow-y: auto;
    }
    .tzp-split-stage {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      min-height: 100%;
    }
    .tzp-split-stage.is-dual { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .tzp-split-stage.is-dual > .tzp-canvas + .tzp-canvas { border-left: 1px solid var(--line); }
    .tzp-canvas {
      padding: 20px;
      background: var(--page-bg, #F5F7FB);
      color: var(--t1);
      min-width: 0;
      transition: background var(--d1), color var(--d1);
    }
    .tzp-canvas-tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 10px;
      border-radius: var(--r-pill);
      font-size: 11px;
      font-weight: 600;
      margin-bottom: 14px;
      background: rgba(128, 136, 152, .14);
      color: var(--t2);
    }

    /* 真实对话场景预览 */
    .tz-chat-frame {
      max-width: 650px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .tz-chat-frame.is-phone {
      max-width: 375px;
      padding: 16px 14px;
      border-radius: 24px;
      border: 1px solid var(--line);
      box-shadow: 0 12px 32px rgba(15, 23, 42, .08);
      background: var(--page-bg, #F5F7FB);
    }
    .tz-msg-user {
      align-self: flex-end;
      max-width: 82%;
      padding: 10px 14px;
      border-radius: 14px 14px 3px 14px;
      background: var(--blue);
      color: var(--btn-fg, #fff);
      font-size: var(--fs-14);
      line-height: 1.55;
      box-shadow: 0 2px 6px rgba(16, 24, 40, .06);
    }
    .tz-msg-ai {
      display: grid;
      grid-template-columns: 32px minmax(0, 1fr);
      gap: 10px;
      align-items: start;
    }
    .tz-ai-av {
      width: 32px;
      height: 32px;
      border-radius: 9px;
      background: linear-gradient(135deg, var(--blue), var(--violet, #6E4BD8));
      color: #fff;
      display: grid;
      place-items: center;
      font-weight: 700;
      font-size: 13px;
      flex: none;
    }
    .tz-ai-col { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
    .tz-ai-lead { font-size: var(--fs-14); color: var(--t1); line-height: 1.65; padding: 2px 0; }
    .tz-chat-chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .tz-chat-chip {
      padding: 5px 11px;
      border-radius: var(--r-pill);
      background: var(--panel);
      border: 1px solid var(--line);
      color: var(--t2);
      font-size: var(--fs-12);
      cursor: pointer;
      transition: border-color var(--d1), color var(--d1);
    }
    .tz-chat-chip:hover { border-color: var(--cmp-hover, var(--blue)); color: var(--blue); }
    .tz-chat-inputbar {
      margin-top: 2px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 10px 8px 14px;
      border-radius: var(--cmp-r, 12px);
      background: var(--panel);
      border: 1px solid var(--line);
      box-shadow: var(--sh);
      color: var(--t3);
      font-size: var(--fs-13);
    }
    .tz-chat-send {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: var(--btn-bg, var(--blue));
      color: var(--btn-fg, #fff);
      display: grid;
      place-items: center;
      flex: none;
    }

    /* 组件网格 */
    .tz-bench-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
      align-items: start;
    }
    .tzp-split-stage.is-dual .tz-bench-grid { grid-template-columns: minmax(0, 1fr); }
    .tz-item-box { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
    .tz-item-cap {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: var(--fs-12);
      color: var(--t3);
      padding: 0 2px;
    }
    .tz-item-cap a { color: var(--t2); font-weight: 500; }
    .tz-item-cap a:hover { color: var(--blue); }
    .tz-cat-group + .tz-cat-group { margin-top: 20px; }
    .tz-cat-head {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
      font-size: var(--fs-14);
      font-weight: 600;
      color: var(--t1);
    }
    .tz-cat-head span { font-size: var(--fs-12); color: var(--t3); font-weight: 400; font-variant-numeric: tabular-nums; }

    .tz-status-demo { display: flex; flex-direction: column; gap: 10px; }
    .tz-status-pills { display: flex; flex-wrap: wrap; gap: 8px; }
    .tz-sp {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 99px;
      font-size: var(--fs-12);
      font-weight: 500;
    }
    .tz-sp.ok { background: var(--green-w); color: var(--green); border: 1px solid var(--green-b); }
    .tz-sp.warn { background: var(--amber-w); color: var(--amber); border: 1px solid var(--amber-b); }
    .tz-sp.err { background: var(--red-w); color: var(--red); border: 1px solid var(--red-b); }

    /* 应用到产品二次确认弹窗对比卡 */
    .tz-confirm-box {
      margin: 10px 0 6px;
      padding: 12px 14px;
      border-radius: var(--r-md);
      background: var(--soft);
      border: 1px solid var(--line);
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .tz-confirm-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      font-size: var(--fs-13);
    }
    .tz-confirm-row > span:first-child { color: var(--t3); flex: none; }
    .tz-confirm-flow {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-weight: 600;
      color: var(--t1);
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    .tz-confirm-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 9px;
      border-radius: 7px;
      background: var(--panel);
      border: 1px solid var(--line2);
      font-size: 12px;
    }
    .tz-confirm-pill.target {
      border-color: var(--blue-b);
      background: var(--blue-w);
      color: var(--blue-a);
    }
    /* 新建主题弹窗：品牌主色快选与实时派生预览 */
    .dlg:has(.tz-hue-row) { width: 476px; }
    .tz-hue-row {
      display: flex;
      align-items: center;
      gap: 7px;
      flex-wrap: nowrap;
      margin-top: 6px;
    }
    .tz-hue-dot {
      width: 27px;
      height: 27px;
      border-radius: 8px;
      border: 2px solid rgba(16, 24, 40, .1);
      cursor: pointer;
      display: grid;
      place-items: center;
      color: #fff;
      padding: 0;
      flex: none;
      transition: transform var(--d1), box-shadow var(--d1);
    }
    .tz-hue-dot:hover { transform: translateY(-1px); }
    .tz-hue-dot.on {
      border-color: #fff;
      box-shadow: 0 0 0 2px var(--blue);
    }
    .tz-hue-dot .i { width: 14px; height: 14px; stroke-width: 2.4; }
    .tz-hue-custom {
      margin-left: auto;
      padding-left: 10px;
      border-left: 1px solid var(--line);
      display: inline-flex;
      align-items: center;
      gap: 6px;
      flex: none;
    }
    .tz-derive-box {
      margin-top: 12px;
      padding: 11px 12px;
      border-radius: var(--r-md);
      background: var(--soft);
      border: 1px solid var(--line);
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
    .tz-derive-chips {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 6px;
    }
    .tz-dchip {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 5px 7px;
      border-radius: 7px;
      background: var(--panel);
      border: 1px solid var(--line);
      min-width: 0;
    }
    .tz-dchip i {
      width: 14px;
      height: 14px;
      border-radius: 4px;
      border: 1px solid rgba(16, 24, 40, .12);
      flex: none;
    }
    .tz-dchip span {
      font-size: 11px;
      color: var(--t2);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .tz-derive-demo {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 8px;
      background: #fff;
      border: 1px solid #DFE3EA;
    }

    /* 响应式适配 */
    @media (max-width: 1240px) {
      .tz-bench-grid { grid-template-columns: minmax(0, 1fr); }
    }
    @media (max-width: 1080px) {
      .page.tz2-page { height: auto; min-height: 100vh; overflow-y: auto; }
      .tz2-mob-switch { display: flex; }
      .tz2-ws { grid-template-columns: minmax(0, 1fr); flex: none !important; }
      .tz-studio, .tzp-card { overflow: visible; }
      .tzs-body, .tzp-body { overflow: visible; flex: none; }
      .tz2-ws[data-pane="preview"] .tz-studio { display: none; }
      .tz2-ws[data-pane="editor"] .tzp-card { display: none; }
      .tzp-split-stage.is-dual { grid-template-columns: minmax(0, 1fr); }
      .tzp-split-stage.is-dual > .tzp-canvas + .tzp-canvas {
        border-left: 0;
        border-top: 1px solid var(--line);
      }
    }
    @media (max-width: 760px) {
      .tz-preset-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
  `;

const MARKUP = `

        <!-- 统一标准页头：与组件库、智能组件分析共享同一套 .phead 结构与坐标 -->
        <div class="phead">
          <div class="head">
            <div style="min-width:0">
              <div class="head-t">
                <h1>风格主题</h1>
                <span class="head-sep" aria-hidden="true"></span>
                <div id="prod-switcher-mount"></div>
              </div>
              <p class="head-d">管理卡片的颜色、形状和字体，绑定到产品后生效。</p>
            </div>
            <div class="acts tz2-head-acts">
              <!-- 2026-12-11 用户反馈：主题切换卡片悬在标题中间很怪，挪到右侧操作区，和按钮同高 -->
              <div id="theme-picker-mount"></div>
              <button type="button" class="tz-more-btn" id="btn-theme-more" aria-label="当前主题更多操作" title="重命名、复制、导出或删除"></button>
              <button type="button" class="btn p" id="btn-new-theme"></button>
            </div>
          </div>
        </div>

        <!-- 窄屏模式配置/预览切换条（<1080px 显示） -->
        <div class="tz2-mob-switch" id="mob-pane-switch">
          <span class="xs muted">视图切换</span>
          <div id="mob-seg-mount"></div>
        </div>

        <!-- 主体双栏（占据 85%+ 屏幕高度，左右独立滚动，底部保存栏常驻可见） -->
        <div class="tz2-ws" id="workspace" data-pane="editor">

          <!-- ==================== 左栏：直达三段式参数配置 ==================== -->
          <section class="card tz-studio" aria-label="主题参数配置">
            <div class="tzs-tabs" id="editor-tabs-mount"></div>
            <div class="tzs-body" id="editor-body"></div>
            <footer class="tzs-foot">
              <div class="tzs-fstate" id="dirty-status">
                <span class="tzs-fdot"></span>
                <span id="dirty-text">所有配置已同步</span>
              </div>
              <div class="tzs-facts" id="footer-actions-mount"></div>
            </footer>
          </section>

          <!-- ==================== 右栏：单行控制栏 + 多维实时预览台 ==================== -->
          <section class="card tzp-card" aria-label="实时主题预览">
            <div class="tzp-head">
              <div class="tzp-head-l">
                <div id="pv-view-seg"></div>
              </div>
              <div class="tzp-head-r">
                <div id="pv-device-seg"></div>
                <div id="pv-appearance-seg"></div>
              </div>
            </div>

            <div class="tzp-subbar" id="pv-library-toolbar" hidden>
              <div class="tzp-fchips" id="pv-cat-chips" role="group" aria-label="组件分类筛选"></div>
              <div class="tz-pop-search" id="pv-comp-search-wrap" style="width:180px">
                <input type="search" class="in s" id="pv-comp-search" placeholder="搜索组件名称或 ID..." aria-label="搜索组件">
              </div>
            </div>

            <div class="tzp-body">
              <div class="tzp-split-stage" id="pv-split-stage"></div>
            </div>
          </section>

        </div>
      `;

export async function themes(view, params = []) {
  if (!document.querySelector('style[data-page="themes"]')) {
    document.head.append(el("style", { "data-page": "themes", html: STYLE }));
  }
  const root = el("div.page.tz2-page", { html: MARKUP });
  view.append(root);
  const $ = id => root.querySelector("#" + id);

const isHex = v => /^#[0-9a-fA-F]{6}$/.test(v || '');

  // ==================== 1. 预设模板与语义 Token 元数据 ====================
  const DEFAULT_SHAPE = { radius: 12, shadow: 1, pad: 16, font: 'pingfang', weight: 400, font_size: 14 };

  const INDUSTRY_PRESETS = [
    ['政企风', '沉稳深蓝 · 6px 小圆角 · 紧凑排版', {
      primary: '#1A5FA8', primary_weak: '#E8F0F9', accent: '#2F7BC8',
      page_bg: '#F3F5F8', surface: '#FFFFFF', subtle: '#F7F9FB', border: '#DCE3EB',
      text: '#16202E', text_2: '#4C5A6E', text_3: '#667284',
      success: '#1F7A4D', warning: '#986D08', danger: '#C0392B',
      chart_1: '#1A5FA8', chart_2: '#2E9E8F', chart_3: '#B07D2E', chart_4: '#6B5BA8', chart_5: '#C05A6B',
      radius: 6, shadow: 1, pad: 13, font_size: 13, font: 'pingfang', weight: 400
    }],
    ['科技简约', '靛紫现代 · 12px 标准圆角 · 悬浮中阴影', {
      primary: '#5B5BD6', primary_weak: '#EEEEFB', accent: '#7C7CEB',
      page_bg: '#F6F6FA', surface: '#FFFFFF', subtle: '#FAFAFC', border: '#E4E4ED',
      text: '#1A1A24', text_2: '#54546B', text_3: '#6F6F87',
      success: '#278659', warning: '#9E6D09', danger: '#CF464A',
      chart_1: '#5B5BD6', chart_2: '#0EA5A5', chart_3: '#C38932', chart_4: '#D6549B', chart_5: '#4A98E3',
      radius: 12, shadow: 2, pad: 16, font_size: 14, font: 'pingfang', weight: 400
    }],
    ['自然清新', '松石翠绿 · 16px 大圆角 · 宽松圆体', {
      primary: '#27855A', primary_weak: '#E7F5EE', accent: '#4DB585',
      page_bg: '#F4F6F1', surface: '#FFFFFF', subtle: '#F7F9F5', border: '#DFE7DB',
      text: '#1C2A22', text_2: '#4F6055', text_3: '#64746A',
      success: '#27855A', warning: '#986E0A', danger: '#CB4B3F',
      chart_1: '#2E9E6B', chart_2: '#C08040', chart_3: '#4C8DE0', chart_4: '#A56CC1', chart_5: '#D46A5A',
      radius: 16, shadow: 1, pad: 20, font_size: 14, font: 'yuan', weight: 400
    }],
    ['数字电商', '红橙高转化 · 12px 圆角 · 紧凑排版', {
      primary: '#D53F28', primary_weak: '#FDECE8', accent: '#F5A623',
      page_bg: '#F7F3F2', surface: '#FFFFFF', subtle: '#FBF8F7', border: '#EBE2DF',
      text: '#241816', text_2: '#5E4D49', text_3: '#816D69',
      success: '#27854C', warning: '#A16B08', danger: '#D03A2E',
      chart_1: '#E8452C', chart_2: '#C4851C', chart_3: '#2E9E5B', chart_4: '#3E7BDD', chart_5: '#9B59B6',
      radius: 12, shadow: 2, pad: 13, font_size: 13, font: 'pingfang', weight: 500
    }],
    ['金融专业', '藏青描金 · 4px 小圆角 · 高密数据', {
      primary: '#1B3A6B', primary_weak: '#E9EEF6', accent: '#A8802B',
      page_bg: '#F2F4F7', surface: '#FFFFFF', subtle: '#F8F9FB', border: '#DEE3EB',
      text: '#151C29', text_2: '#4A5567', text_3: '#677284',
      success: '#1D7A4A', warning: '#976E07', danger: '#B93A2E',
      chart_1: '#1B3A6B', chart_2: '#A8802B', chart_3: '#3F8F8A', chart_4: '#7A5BA8', chart_5: '#B9584A',
      radius: 4, shadow: 1, pad: 10, font_size: 12, font: 'pingfang', weight: 400
    }],
    ['医疗健康', '青蓝舒缓 · 10px 柔和圆角 · 宽留白易读', {
      primary: '#0E7C94', primary_weak: '#E4F3F6', accent: '#4C8DE0',
      page_bg: '#F1F6F7', surface: '#FFFFFF', subtle: '#F6FAFB', border: '#DAE7EA',
      text: '#152A30', text_2: '#4A5F66', text_3: '#61757C',
      success: '#1C865D', warning: '#986D08', danger: '#C74438',
      chart_1: '#0E7C94', chart_2: '#4C8DE0', chart_3: '#1E8F63', chart_4: '#B5820A', chart_5: '#8A63C9',
      radius: 10, shadow: 1, pad: 20, font_size: 14, font: 'pingfang', weight: 400
    }]
  ];

  const TOKEN_GROUPS = [
    ['主色与交互态', [
      ['primary', '品牌主色', '主按钮、链接、选中描边与滑杆高亮', false, '--primary'],
      ['primary_weak', '选中浅底', '选中项背景色，留空按主色 8% 自动派生', true, '--primary-weak'],
      ['accent', '悬停高亮', '鼠标悬停在选项或卡片上的强调色', false, '--accent'],
      ['ring', '聚焦光环', '输入框与控件键盘聚焦描边，留空跟随主色', true, '--ring']
    ]],
    ['容器背景与边框', [
      ['page_bg', '对话区背景', '组件外层对话画布底色', true, '--background'],
      ['surface', '卡片背景', '交互组件卡片表面底色', false, '--card'],
      ['subtle', '内嵌控件底色', '输入框、表头、摘要块等次级表面底色', true, '--muted'],
      ['border', '容器边框', '卡片外框与内部分割线色', false, '--border']
    ]],
    ['文字层级', [
      ['text', '主要文字', '卡片标题、正文、核心指标数值 (≥4.5:1)', false, '--foreground'],
      ['text_2', '次要文字', '辅助说明、表头与字段标签 (≥4.5:1)', true, '--muted-foreground'],
      ['text_3', '弱化文字', '单位、时间戳、占位提示 (≥4.5:1)', true, '--subtle-foreground']
    ]],
    ['状态语义色', [
      ['success', '成功状态', '已完成、正向增长、校验通过', true, '--success'],
      ['warning', '警告提示', '需留意但不阻断流程的提醒', true, '--warning'],
      ['danger', '高危与错误', '删除确认、必填报错、负向警示', true, '--destructive']
    ]],
    ['选项与按钮专色', [
      ['opt_bg', '选项行底色', '单选/多选条目背景，留空同卡片背景', true, '--option'],
      ['opt_bc', '选项行边框', '未选中时选项描边，留空跟随容器边框', true, '--option-border'],
      ['btn_bg', '主按钮背景', '提交与确认主操作填充色，留空同主色', true, '--button'],
      ['btn_fg', '主按钮文字', '主操作按钮前景色，自动保障 ≥4.5 对比度', true, '--button-foreground']
    ]],
    ['图表序列色板', [
      ['chart_1', '序列 1 (主序列)', '折线/柱状图第 1 系列 (≥3.0:1)', true, '--chart-1'],
      ['chart_2', '序列 2', '多维对比第 2 系列 (≥3.0:1)', true, '--chart-2'],
      ['chart_3', '序列 3', '多维对比第 3 系列 (≥3.0:1)', true, '--chart-3'],
      ['chart_4', '序列 4', '多维对比第 4 系列 (≥3.0:1)', true, '--chart-4'],
      ['chart_5', '序列 5', '多维对比第 5 系列 (≥3.0:1)', true, '--chart-5']
    ]]
  ];

  const LIGHT_FALLBACKS = {
    primary: '#3E63DD', primary_weak: '#EEF2FD', accent: '#6E4BD8', ring: '#3E63DD',
    page_bg: '#F5F7FB', surface: '#FFFFFF', subtle: '#F7F8FA', border: '#DFE3EA',
    text: '#151922', text_2: '#475164', text_3: '#667085',
    success: '#0B6B44', warning: '#986D08', danger: '#B02A32',
    opt_bg: '#FFFFFF', opt_bc: '#D6DBE3', btn_bg: '#3E63DD', btn_fg: '#FFFFFF',
    chart_1: '#3E63DD', chart_2: '#17A398', chart_3: '#D08A0B', chart_4: '#8A63E8', chart_5: '#D9558C'
  };

  const RADIUS_PRESETS = [
    [0, '直角'], [6, '轻微'], [12, '标准'], [16, '圆润'], [24, '大圆角']
  ];

  // ==================== 2. WCAG 对比度实时计算与自动修复 ====================
  // 透明色：色值写成 transparent。参与亮度、混色计算时按白色处理，不做对比度检查
  const isClear = v => v === 'transparent';
  const isColor = v => isHex(v) || isClear(v);
  function luminance(hex) {
    if (!isHex(hex)) hex = '#FFFFFF';
    const rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  }
  function contrastRatio(a, b) {
    const l1 = luminance(a), l2 = luminance(b);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }
  function mixHex(a, b, t) {
    if (!isHex(a)) a = '#FFFFFF';
    if (!isHex(b)) b = '#FFFFFF';
    return '#' + [1, 3, 5].map(i =>
      Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
        .toString(16).padStart(2, '0')
    ).join('').toUpperCase();
  }
  function suggestAccessibleHex(fg, bgs, minRatio) {
    const target = luminance(bgs[0]) > 0.42 ? '#000000' : '#FFFFFF';
    for (let t = 0.02; t <= 1; t += 0.02) {
      const candidate = mixHex(fg, target, t);
      if (bgs.every(bg => contrastRatio(candidate, bg) >= minRatio)) return candidate;
    }
    return target;
  }

  const CONTRAST_RULES = {
    text: [p => [p.surface, p.subtle], 4.5, '正文与卡片/输入框底色对比'],
    text_2: [p => [p.surface, p.subtle], 4.5, '次要文字与卡片底色对比'],
    text_3: [p => [p.surface, p.subtle], 4.5, '弱化说明与卡片底色对比'],
    primary: [p => [p.surface], 4.5, '主色用作链接文字时与卡片底色对比'],
    success: [p => [p.surface], 4.5, '成功文字与卡片底色对比'],
    warning: [p => [p.surface], 4.5, '警告文字与卡片底色对比'],
    danger: [p => [p.surface], 4.5, '警示文字与卡片底色对比'],
    btn_fg: [p => [p.btn_bg || p.primary], 4.5, '主按钮文字与按钮背景对比'],
    chart_1: [p => [p.surface], 3.0, '图表图形与卡片底色对比'],
    chart_2: [p => [p.surface], 3.0, '图表图形与卡片底色对比'],
    chart_3: [p => [p.surface], 3.0, '图表图形与卡片底色对比'],
    chart_4: [p => [p.surface], 3.0, '图表图形与卡片底色对比'],
    chart_5: [p => [p.surface], 3.0, '图表图形与卡片底色对比']
  };

  const cleanTokens = obj => Object.fromEntries(
    Object.entries(obj || {}).filter(([k, v]) => k !== 'dark' && v !== '' && v != null)
  );

  function resolveEffectivePalette(tokens, mode) {
    const base = cleanTokens(normTheme(tokens || {}));
    if (mode === 'dark') {
      const autoDark = deriveDark(base);
      const merged = { ...LIGHT_FALLBACKS, ...base, ...autoDark, ...cleanTokens(tokens?.dark) };
      if (!isColor(merged.accent)) merged.accent = autoDark.accent || base.accent || '#8A7BEA';
      if (!isColor(merged.ring)) merged.ring = merged.primary;
      if (!isColor(merged.btn_bg)) merged.btn_bg = merged.primary;
      if (!isColor(merged.opt_bg)) merged.opt_bg = autoDark.opt_bg;
      if (!isColor(merged.opt_bc)) merged.opt_bc = autoDark.opt_bc;
      return merged;
    }
    const p = { ...LIGHT_FALLBACKS, ...base };
    if (!isColor(base.primary_weak) && isHex(p.primary)) p.primary_weak = mixHex(p.primary, '#FFFFFF', 0.9);
    if (!isColor(base.ring)) p.ring = p.primary;
    if (!isColor(base.btn_bg)) p.btn_bg = p.primary;
    if (!isColor(base.opt_bg)) p.opt_bg = p.surface;
    if (!isColor(base.opt_bc)) p.opt_bc = p.border;
    if (!isColor(base.btn_fg)) {
      p.btn_fg = contrastRatio('#FFFFFF', p.btn_bg) >= 4.5 ? '#FFFFFF' : '#151922';
    }
    return p;
  }

  function checkTokenContrast(key, palette) {
    const rule = CONTRAST_RULES[key];
    if (!rule) return null;
    const bgs = rule[0](palette).filter(isHex);
    const fg = palette[key];
    if (!isHex(fg) || !bgs.length) return null;
    const ratio = Math.min(...bgs.map(bg => contrastRatio(fg, bg)));
    if (ratio >= rule[1]) return { ok: true, ratio, min: rule[1], why: rule[2] };
    const fix = key === 'btn_fg'
      ? (contrastRatio('#FFFFFF', bgs[0]) >= contrastRatio('#151922', bgs[0]) ? '#FFFFFF' : '#151922')
      : suggestAccessibleHex(fg, bgs, rule[1]);
    return { ok: false, ratio, min: rule[1], why: rule[2], fix };
  }

  function auditPaletteIssues(tokens, mode) {
    const pal = resolveEffectivePalette(tokens, mode);
    const labelMap = Object.fromEntries(TOKEN_GROUPS.flatMap(([, list]) => list.map(item => [item[0], item[1]])));
    const issues = [];
    for (const key of Object.keys(CONTRAST_RULES)) {
      const res = checkTokenContrast(key, pal);
      if (res && !res.ok) issues.push({ key, label: labelMap[key] || key, ...res });
    }
    return issues;
  }

  // ==================== 3. 页面响应式状态 ====================
  const state = {
    productName: '智能交互助手',
    themes: [],
    components: [],
    activeId: '',
    draftName: '',
    draftTokens: null,
    renaming: false,
    editorTab: 'colors',    // colors | shape | typo
    colorEditMode: 'light', // light | dark
    openGroups: new Set(['主色与交互态']),
    pvView: 'chat',         // chat | bench | all
    pvDevice: 'desktop',    // desktop | phone
    pvMode: 'light',        // light | dark | dual
    pvCat: '',
    pvQuery: '',
    mobPane: 'editor'
  };

  const curProduct = () => ({
    product_id: curProductId(),
    name: state.productName,
    get theme_id() { return state.themes.find(t => t.is_default)?.id || ''; }
  });
  const systemDefaultTheme = () => state.themes.find(t => t.builtin) || state.themes[0];
  // 默认聚焦「当前产品正在使用的主题」，未绑定时回退到「系统默认主题」
  const preferredThemeForProduct = () => state.themes.find(t => t.is_default) || systemDefaultTheme();
  const activeTheme = () => state.themes.find(t => t.id === state.activeId) || preferredThemeForProduct();

  function normalizeDraftTokens(raw) {
    const base = { ...DEFAULT_SHAPE, ...normTheme(structuredClone(raw || {})) };
    delete base.density;
    return base;
  }

  function countModifiedTokens() {
    const th = activeTheme();
    if (!th || !state.draftTokens) return 0;
    const orig = normalizeDraftTokens(th.tokens);
    const cur = state.draftTokens;
    let diff = (state.draftName.trim() !== th.name) ? 1 : 0;
    const keys = new Set([...Object.keys(orig), ...Object.keys(cur)]);
    for (const k of keys) {
      if (k === 'dark') {
        const d1 = orig.dark || {}, d2 = cur.dark || {};
        for (const dk of new Set([...Object.keys(d1), ...Object.keys(d2)])) {
          if ((d1[dk] || '') !== (d2[dk] || '')) diff++;
        }
      } else if (JSON.stringify(orig[k] ?? '') !== JSON.stringify(cur[k] ?? '')) {
        diff++;
      }
    }
    return diff;
  }

  const isCurrentProductName = name =>
    name === state.productName || (curProductId() === 'assistant' && name === '智能交互助手');

  function productsUsingTheme(themeId) {
    const t = state.themes.find(x => x.id === themeId);
    return (t?.used_by || []).map(name => ({
      name,
      product_id: isCurrentProductName(name) ? curProductId() : name
    }));
  }

  // 「自动」项保存为空值，服务端据此回到自动派生
  const AUTO_KEYS = TOKEN_GROUPS.flatMap(([, list]) => list.filter(item => item[3]).map(item => item[0]));
  function serializeTokens(tok) {
    const out = structuredClone(tok || {});
    for (const k of AUTO_KEYS) if (!(k in out)) out[k] = '';
    return out;
  }

  async function refreshThemeList() {
    const res = await api('/api/v2/themes');
    state.themes = res.themes || [];
  }

  // 保存当前草稿到服务端（带版本号，防止覆盖别处的修改）
  async function persistTheme(th) {
    const nm = (state.draftName || '').trim() || th.name;
    const res = await api('/api/v2/themes/' + th.id, {
      method: 'PUT',
      body: {
        tokens: serializeTokens(state.draftTokens),
        base_version: th.version || 1,
        ...(nm !== th.name && !th.builtin ? { name: nm } : {})
      }
    });
    await refreshThemeList();
    const fresh = state.themes.find(t => t.id === th.id) || res.theme;
    state.draftName = fresh.name;
    state.draftTokens = normalizeDraftTokens(fresh.tokens);
    return fresh;
  }

  const conflictToast = err => toast(err.message || '操作失败', {
    error: true,
    ...(err.status === 409 ? { action: '刷新', onAction: () => load(state.activeId) } : {})
  });

  function renderFourSwatches(pal) {
    return el('span.tzg-swatches', {}, ['primary', 'accent', 'surface', 'text'].map(k =>
      el('i', { style: `background:${pal[k] || '#FFFFFF'}` })
    ));
  }

  // ==================== 4. 挂载左侧主导航与顶栏基础控件 ====================
  function mountShellChrome() {
    $('btn-new-theme').replaceChildren(I('plus'), '新增主题');
    $('btn-theme-more').replaceChildren(I('more'));
    $('pv-comp-search-wrap').prepend(I('search'));
    renderMobileSeg();
  }

  function renderMobileSeg() {
    $('mob-seg-mount').replaceChildren(
      seg([['editor', '参数配置'], ['preview', '实时预览']], state.mobPane, val => {
        state.mobPane = val;
        $('workspace').dataset.pane = val;
        renderMobileSeg();
      }, { small: true })
    );
  }

  // ==================== 5. 紧凑产品切换器（切换产品自动切到该产品正在使用的主题） ====================
  let productBarMounted = false;
  function renderProductSwitcher() {
    if (productBarMounted) return;
    productBarMounted = true;
    $('prod-switcher-mount').replaceChildren(productBar());
  }


  // ==================== 6. 顶栏内联主题切换器与「⋯」更多菜单 ====================
  function renderThemeBar() {
    const th = activeTheme();
    if (!th || !state.draftTokens) return;
    const prod = curProduct();
    const isBound = prod.theme_id === th.id;
    const pal = resolveEffectivePalette(state.draftTokens, 'light');
    const dirty = countModifiedTokens() > 0;

    const pickBtn = el('button.tz-pick-btn', {
      type: 'button',
      'aria-haspopup': 'listbox',
      title: '切换要查看或编辑的风格主题',
      onclick: e => openThemePickerPopover(e.currentTarget)
    }, [
      renderFourSwatches(pal),
      el('span.tz-pick-sub', {}, '当前主题'),
      dirty ? el('i.tz-dirty-dot', { title: '有未保存修改' }) : null,
      el('span.tz-pick-name', {}, state.draftName.trim() || th.name),
      isBound
        ? el('span.tz-pick-state.ok', {}, '使用中')
        : el('span.tz-pick-state', {}, th.builtin ? '默认' : '未应用'),
      I('down')
    ]);
    $('theme-picker-mount').replaceChildren(pickBtn);
  }

  function openThemeMoreMenu(anchor) {
    const th = activeTheme();
    if (!th) return;
    const users = productsUsingTheme(th.id);
    const delBlocked = !!(th.builtin || users.length);
    const delHint = th.builtin
      ? '系统默认'
      : (users.length ? `${users.length} 产品使用中` : '');

    menu(anchor, [
      {
        label: '重命名主题',
        icon: 'edit',
        disabled: !!th.builtin,
        hint: th.builtin ? '系统默认' : '',
        onClick: () => openRenameThemeModal(th)
      },
      {
        label: '复制为新主题',
        icon: 'copy',
        onClick: () => duplicateCurrentTheme()
      },
      {
        label: '导出 CSS 变量',
        icon: 'export',
        onClick: () => openExportCssModal()
      },
      '-',
      {
        label: '删除主题',
        icon: 'trash',
        danger: true,
        disabled: delBlocked,
        hint: delHint,
        onClick: () => deleteCurrentTheme()
      }
    ], { align: 'left' });
  }

  async function openRenameThemeModal(th) {
    if (!th || th.builtin) return;
    const inp = el('input.in', {
      maxlength: 20,
      value: state.draftName || th.name,
      placeholder: '输入新的主题名称'
    });
    const err = el('div.help.err');
    const res = await dialog({
      title: '重命名主题',
      okText: '确定',
      body: el('div.field', { style: 'margin-bottom:4px' }, [
        el('label.req', {}, '主题名称'),
        inp,
        err
      ]),
      onOk: async () => {
        const v = inp.value.trim();
        err.textContent = '';
        if (!v) { err.textContent = '请填写主题名称'; throw new Error(''); }
        if (state.themes.some(t => t.id !== th.id && t.name.toLowerCase() === v.toLowerCase())) {
          err.textContent = '已有同名主题';
          throw new Error('');
        }
        return api('/api/v2/themes/' + th.id, { method: 'PUT', body: { name: v, base_version: th.version || 1 } });
      }
    });
    if (res?.theme) {
      await refreshThemeList();
      state.draftName = res.theme.name;
      toast(`已重命名为「${res.theme.name}」`);
      renderAll();
    }
  }

  async function duplicateCurrentTheme() {
    const th = activeTheme();
    if (!th) return;
    try {
      const res = await api('/api/v2/themes', {
        method: 'POST',
        body: {
          name: uniqueThemeName(`${state.draftName.trim() || th.name}_副本`),
          tokens: serializeTokens(state.draftTokens)
        }
      });
      await refreshThemeList();
      state.activeId = '';
      await selectTheme(res.theme.id, { silentCheck: true });
      toast(`已复制为「${res.theme.name}」`);
    } catch (err) {
      conflictToast(err);
    }
  }

  async function deleteCurrentTheme() {
    const th = activeTheme();
    if (!th || th.builtin || productsUsingTheme(th.id).length) return;
    const ok = await confirm(`确认删除主题「${th.name}」？`, '删除后不可恢复。', {
      okText: '删除',
      danger: true
    });
    if (!ok) return;
    try {
      await api('/api/v2/themes/' + th.id, { method: 'DELETE' });
      await refreshThemeList();
      state.activeId = '';
      await selectTheme(preferredThemeForProduct()?.id, { silentCheck: true });
      toast(`已删除「${th.name}」`);
    } catch (err) {
      conflictToast(err);
    }
  }

  // 主题选择弹出层：把「当前产品使用中 & 系统默认主题」置顶，其他主题按需检索
  function openThemePickerPopover(anchor) {
    document.querySelector('.tz-pop')?.remove();
    const prod = curProduct();
    const sysDef = systemDefaultTheme();
    let query = '';

    const searchIn = el('input.in.s', {
      type: 'search',
      placeholder: '搜索主题...',
      'aria-label': '搜索主题',
      oninput: ev => {
        query = ev.target.value.trim().toLowerCase();
        drawList();
      }
    });
    const listBox = el('div.tz-pop-list', { role: 'listbox' });

    function renderRow(t) {
      const isCur = t.id === state.activeId;
      const isBound = t.id === prod.theme_id;
      const isDef = t.id === sysDef?.id;
      const pal = resolveEffectivePalette(
        isCur && state.draftTokens ? state.draftTokens : normalizeDraftTokens(t.tokens),
        'light'
      );
      const users = productsUsingTheme(t.id);

      return el('button.tz-pop-item' + (isCur ? '.on' : ''), {
        type: 'button',
        role: 'option',
        'aria-selected': String(isCur),
        onclick: () => {
          close();
          selectTheme(t.id);
        }
      }, [
        renderFourSwatches(pal),
        el('span.tz-pop-main', {}, [
          el('b', {}, isCur ? (state.draftName.trim() || t.name) : t.name),
          isBound ? el('span.tz-pop-tag.ok', {}, '当前使用') : null,
          (!isBound && isDef) ? el('span.tz-pop-tag', {}, '默认') : null,
          (!isBound && !isDef && users.length > 0) ? el('span.tz-pop-tag', {}, `${users.length} 产品在用`) : null
        ]),
        isCur ? I('check') : null
      ]);
    }

    function drawList() {
      const matched = state.themes.filter(t => !query || t.name.toLowerCase().includes(query));
      if (!matched.length) {
        clear(listBox, el('div.xs.muted', { style: 'padding:14px;text-align:center' }, '没有匹配的主题'));
        return;
      }
      const pinned = matched.filter(t => t.id === prod.theme_id || t.id === sysDef?.id)
        .sort((a, b) => (b.id === prod.theme_id ? 1 : 0) - (a.id === prod.theme_id ? 1 : 0));
      const pinnedIds = new Set(pinned.map(t => t.id));
      const others = matched.filter(t => !pinnedIds.has(t.id));

      clear(
        listBox,
        pinned.length ? el('div.tz-pop-grp', {}, '当前产品与默认') : null,
        ...pinned.map(renderRow),
        others.length ? el('div.tz-pop-grp', {}, `其他主题 (${others.length})`) : null,
        ...others.map(renderRow)
      );
    }

    drawList();

    const pop = el('div.tz-pop', {}, [
      state.themes.length > 5 ? el('div.tz-pop-search', {}, [I('search'), searchIn]) : null,
      listBox
    ]);

    document.body.append(pop);
    const rect = anchor.getBoundingClientRect();
    Object.assign(pop.style, {
      left: Math.min(rect.left, innerWidth - 348) + 'px',
      top: (rect.bottom + 6) + 'px'
    });
    anchor.classList.add('open');

    const onOut = ev => { if (!pop.contains(ev.target) && !anchor.contains(ev.target)) close(); };
    const onEsc = ev => { if (ev.key === 'Escape') close(); };
    function close() {
      pop.remove();
      anchor.classList.remove('open');
      document.removeEventListener('mousedown', onOut);
      document.removeEventListener('keydown', onEsc);
    }
    setTimeout(() => {
      document.addEventListener('mousedown', onOut);
      document.addEventListener('keydown', onEsc);
      searchIn?.focus();
    });
  }

  async function selectTheme(id, { silentCheck = false } = {}) {
    if (id === state.activeId && state.draftTokens) return;
    if (!silentCheck && countModifiedTokens() > 0) {
      const ok = await confirm('放弃当前未保存的主题修改？', '切换主题后，当前未保存的参数调整将被还原。', {
        okText: '放弃并切换',
        danger: true
      });
      if (!ok) return;
    }
    const target = state.themes.find(t => t.id === id) || preferredThemeForProduct();
    if (!target) return;
    state.activeId = target.id;
    state.draftName = target.name;
    state.draftTokens = normalizeDraftTokens(target.tokens);
    state.renaming = false;
    try { replaceRoute('themes/' + target.id); } catch {}
    renderAll();
  }

  // ==================== 7. 左栏：三段式聚焦编辑器 ====================
  function renderStudioTabs() {
    const tabItems = [
      ['colors', '色彩体系'],
      ['shape', '形状与质感'],
      ['typo', '字体与排版']
    ];

    $('editor-tabs-mount').replaceChildren(
      el('div.tabs', { role: 'tablist' }, tabItems.map(([key, label]) =>
        el('button' + (state.editorTab === key ? '.on' : ''), {
          type: 'button',
          role: 'tab',
          'aria-selected': String(state.editorTab === key),
          onclick: () => {
            state.editorTab = key;
            renderStudioTabs();
            renderStudioBody();
          }
        }, label)
      ))
    );
  }

  function getEditableTargetObj() {
    if (state.colorEditMode === 'dark') {
      if (!state.draftTokens.dark) {
        state.draftTokens.dark = { ...deriveDark(state.draftTokens) };
      }
      return state.draftTokens.dark;
    }
    return state.draftTokens;
  }

  function renderStudioBody() {
    const container = $('editor-body');
    if (state.editorTab === 'colors') renderColorsTab(container);
    else if (state.editorTab === 'shape') renderShapeTab(container);
    else renderTypoTab(container);
  }

  function renderColorsTab(container) {
    const mode = state.colorEditMode;
    const pal = resolveEffectivePalette(state.draftTokens, mode);

    const coreDefs = [
      ['primary', '品牌主色', '派生选中底、焦点环与主按钮'],
      ['accent', '悬停强调', '选项与交互态高亮描边'],
      ['page_bg', '对话区底色', '聊天画布整体背景'],
      ['surface', '卡片底色', '组件容器表面颜色']
    ];

    const coreSection = el('div', {}, [
      el('div.tzs-sec-title', {}, [
        el('b', {}, '核心品牌与表面'),
        el('small', {}, mode === 'dark' ? '微调深色派生值' : '修改主色自动联动派生链')
      ]),
      el('div.tzc-core-grid', {}, coreDefs.map(([key, title, hint]) => {
        const val = pal[key];
        const picker = el('input', {
          type: 'color',
          value: val,
          'aria-label': title,
          oninput: ev => updateColorToken(key, ev.target.value.toUpperCase())
        });
        return el('label.tzc-core-card', { title: hint }, [
          el('span.tzc-swatch-btn', { style: `background:${val}` }, picker),
          el('div.tzc-core-info', {}, [
            el('b', {}, title),
            el('code', {}, val)
          ])
        ]);
      }))
    ]);

    const groupsWrap = el('div', {}, [
      el('div.tzs-sec-title', {}, [
        el('b', {}, '精细语义 Token'),
        el('small', {}, '留空项自动跟随核心色派生')
      ]),
      el('div.tzc-groups', {}, TOKEN_GROUPS.map(([groupName, items]) => {
        const groupBadCount = items.filter(([k]) => {
          const c = checkTokenContrast(k, pal);
          return c && !c.ok;
        }).length;

        return el('details.tzc-grp', {
          open: state.openGroups.has(groupName),
          ontoggle: ev => {
            if (ev.currentTarget.open) state.openGroups.add(groupName);
            else state.openGroups.delete(groupName);
          }
        }, [
          el('summary', {}, [
            el('span.tzc-chev', {}, I('right')),
            el('span', {}, groupName),
            groupBadCount ? el('span.tzc-gbad', {}, `${groupBadCount} 项不足`) : null,
            el('span.tzc-dots', {}, items.map(([k]) =>
              el('i', { style: `background:${pal[k]}` })
            ))
          ]),
          el('div.tzc-rows', {}, [
            groupName === '图表序列色板'
              ? el('div.tzc-chart-bar', {}, ['chart_1', 'chart_2', 'chart_3', 'chart_4', 'chart_5'].map(ck =>
                  el('i', { style: `background:${pal[ck]}` })
                ))
              : null,
            ...items.map(item => renderFineTokenRow(item, pal))
          ])
        ]);
      }))
    ]);

    clear(container, coreSection, groupsWrap);
  }

  function renderFineTokenRow([key, label, desc, isAutoCapable, cssVar], pal) {
    const target = state.colorEditMode === 'dark' ? (state.draftTokens.dark || {}) : state.draftTokens;
    const rawVal = target[key] || '';
    const effVal = pal[key];
    const contrast = checkTokenContrast(key, pal);

    const colorInput = el('input', {
      type: 'color',
      value: isHex(effVal) ? effVal : '#FFFFFF',
      'aria-label': `${label}取色`,
      oninput: ev => updateColorToken(key, ev.target.value.toUpperCase())
    });

    const hexInput = el('input.in.tzc-hex', {
      type: 'text',
      maxlength: 7,
      value: isClear(rawVal) ? '透明' : rawVal,
      placeholder: isAutoCapable ? `自动 ${isClear(effVal) ? '透明' : effVal}` : '#RRGGBB',
      'aria-label': `${label}色值`,
      onchange: ev => {
        const v = ev.target.value.trim();
        if (!v && isAutoCapable) {
          clearColorTokenToAuto(key);
          return;
        }
        if (v === '透明' || v.toLowerCase() === 'transparent') updateColorToken(key, 'transparent');
        else if (isHex(v)) updateColorToken(key, v.toUpperCase());
        else {
          toast('请输入 #RRGGBB 格式的色值，或输入「透明」', { error: true });
          ev.target.value = isClear(rawVal) ? '透明' : rawVal || effVal;
        }
      }
    });

    // 2026-12-10 用户定：右侧是「透明色」按钮，每一行都有。点一下设为透明，再点一下恢复
    // （恢复：可自动的回到自动，其余回到默认值）。要恢复自动也可以把色值清空。
    const cleared = isClear(rawVal);
    const resetAutoBtn = el('button.ib.s.tzc-tpbtn' + (cleared ? '.on' : ''), {
      type: 'button',
      'aria-pressed': String(cleared),
      'aria-label': cleared ? `${label}：取消透明` : `${label}：设为透明`,
      'data-tip': cleared ? '取消透明' : '设为透明',
      onclick: () => (cleared ? clearColorTokenToAuto(key) : updateColorToken(key, 'transparent'))
    }, el('span.tzc-tp', { 'aria-hidden': 'true' }));

    return el('div.tzc-row', {}, [
      el('span.tzc-swatch-s' + (isClear(effVal) ? '.tp' : ''), isClear(effVal) ? {} : { style: `background:${effVal}` }, colorInput),
      el('div.tzc-rlab', {}, [
        el('b', {}, label),
        el('small.mono', {}, cssVar)
      ]),
      el('div.tzc-rctl', {}, [hexInput, resetAutoBtn]),
      el('div.tzc-rmeta', {}, [
        el('span.tzc-rdesc', {}, desc),
        contrast
          ? contrast.ok
            ? el('span.tzc-badge.ok', {}, `${contrast.ratio.toFixed(2)} 达标`)
            : el('span.row', { style: 'gap:4px' }, [
                el('span.tzc-badge.bad', {}, `${contrast.ratio.toFixed(2)} < ${contrast.min}`),
                el('button.tzc-fixbtn', {
                  type: 'button',
                  onclick: () => updateColorToken(key, contrast.fix)
                }, `改用 ${contrast.fix}`)
              ])
          : null
      ])
    ]);
  }

  function updateColorToken(key, hex) {
    const target = getEditableTargetObj();
    target[key] = hex;
    if (state.colorEditMode === 'light' && key === 'primary' && state.draftTokens.dark) {
      state.draftTokens.dark.primary = deriveDark(state.draftTokens).primary;
    }
    refreshAfterTokenMutation();
  }

  function clearColorTokenToAuto(key) {
    delete getEditableTargetObj()[key];
    refreshAfterTokenMutation();
  }

  function fixAllContrastIssues(mode, issues) {
    const target = getEditableTargetObj();
    for (const item of issues) {
      if (item.fix) target[item.key] = item.fix;
    }
    toast(`已自动修复 ${issues.length} 项对比度不足的颜色`);
    refreshAfterTokenMutation();
  }

  function renderShapeTab(container) {
    const tok = state.draftTokens;
    const pal = resolveEffectivePalette(tok, state.pvMode === 'dark' ? 'dark' : 'light');
    const curRadius = Number(tok.radius ?? 12);
    const curShadowIdx = Number(tok.shadow ?? 1);
    const curPad = Number(tok.pad ?? 16);
    const padLabel = (PAD_STOPS.find(p => p[0] === curPad) || [curPad, '自定义'])[1];
    const shLabel = tok.shadow_custom ? '自定义阴影' : (SHADOW_STOPS[curShadowIdx]?.[0] || '轻');

    const anatomyBox = el('div.tz-anat-box', { style: `background:${pal.page_bg}` }, [
      el('div.tz-anat-card', {
        style: [
          `background:${pal.surface}`,
          `border-color:${pal.border}`,
          `border-radius:${curRadius}px`,
          `padding:${curPad}px ${curPad + 4}px`,
          `box-shadow:${shadowCss(tok) || 'none'}`,
          `color:${pal.text}`
        ].join(';')
      }, [
        el('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:8px' }, [
          el('b', { style: 'font-size:13px' }, '组件容器几何预览'),
          el('span', {
            style: `padding:2px 9px;background:${pal.btn_bg};color:${pal.btn_fg};border-radius:${Math.max(2, Math.round(curRadius * 0.6))}px;font-size:12px;font-weight:500`
          }, '内部按钮圆角联动')
        ]),
        el('div', { style: `font-size:12px;color:${pal.text_2};margin-top:4px` },
          '外层圆角按 0.6 倍自动联动内部输入框与按钮，保持内外曲率协调。'
        )
      ]),
      el('div.tz-anat-tags', {}, [
        `圆角 ${curRadius}px`,
        `内边距 ${curPad}px (${padLabel})`,
        `阴影 ${shLabel}`
      ].map(txt => el('span.tz-anat-tag', {
        style: `background:${pal.surface};border-color:${pal.border};color:${pal.text_2}`
      }, txt)))
    ]);

    const radiusSec = el('div', {}, [
      el('div.tzs-sec-title', {}, [el('b', {}, '卡片与控件圆角'), el('small.mono', {}, '--radius')]),
      el('div.tz-tile-grid5', {}, RADIUS_PRESETS.map(([val, name]) =>
        el('button.tz-tile' + (curRadius === val ? '.on' : ''), {
          type: 'button',
          onclick: () => { tok.radius = val; refreshAfterTokenMutation(); }
        }, [
          el('span.tz-corner-ico', { style: `border-top-left-radius:${Math.min(13, val)}px` }),
          el('span', {}, name),
          el('small', {}, `${val}px`)
        ])
      )),
      el('div.tz-slider-row', {}, [
        el('input', {
          type: 'range', min: 0, max: 28, step: 1, value: curRadius,
          'aria-label': '圆角滑杆',
          oninput: ev => { tok.radius = Number(ev.target.value); refreshAfterTokenMutation(); }
        }),
        el('span.tz-num-unit', {}, [
          el('input.in', {
            type: 'number', min: 0, max: 28, value: curRadius,
            'aria-label': '圆角像素值',
            onchange: ev => {
              tok.radius = Math.max(0, Math.min(28, Math.round(Number(ev.target.value) || 0)));
              refreshAfterTokenMutation();
            }
          }),
          'px'
        ])
      ])
    ]);

    const customSh = tok.shadow_custom || { x: 0, y: 4, blur: 12, spread: 0, alpha: 12 };
    const shadowSec = el('div', {}, [
      el('div.tzs-sec-title', {}, [el('b', {}, '卡片立体阴影'), el('small.mono', {}, '--shadow')]),
      el('div.tz-tile-grid4', {}, SHADOW_STOPS.map(([name, cssVal], idx) =>
        el('button.tz-tile' + (!tok.shadow_custom && curShadowIdx === idx ? '.on' : ''), {
          type: 'button',
          onclick: () => { tok.shadow = idx; delete tok.shadow_custom; refreshAfterTokenMutation(); }
        }, [
          el('span.tz-elev-ico', { style: `box-shadow:${cssVal}` }),
          el('span', {}, name),
          el('small', {}, ['0px', '模糊 3px', '模糊 12px', '模糊 24px'][idx])
        ])
      )),
      el('details.lib-det', {
        open: !!tok.shadow_custom,
        style: 'margin-top:8px;padding:7px 10px;border:1px solid var(--line);border-radius:var(--rc);background:var(--soft)'
      }, [
        el('summary', { style: 'font-size:12px;font-weight:500;cursor:pointer;color:var(--t2)' },
          tok.shadow_custom ? '自定义阴影参数（已启用）' : '自定义阴影参数'
        ),
        el('div.tz-shcustom-grid', {}, [
          ['x', 'X', -24, 24], ['y', 'Y', -24, 24], ['blur', '模糊', 0, 64], ['spread', '扩散', -12, 16], ['alpha', '透明%', 0, 60]
        ].map(([k, lbl, min, max]) =>
          el('label', {}, [
            lbl,
            el('input.in', {
              type: 'number', min, max, value: customSh[k],
              onchange: ev => {
                tok.shadow_custom = { ...customSh, [k]: Math.max(min, Math.min(max, Math.round(Number(ev.target.value) || 0))) };
                refreshAfterTokenMutation();
              }
            })
          ])
        ))
      ])
    ]);

    const padSec = el('div', {}, [
      el('div.tzs-sec-title', {}, [el('b', {}, '卡片呼吸感与内边距'), el('small.mono', {}, '--card-padding')]),
      el('div.tz-tile-grid5', {}, PAD_STOPS.map(([pxVal, label]) =>
        el('button.tz-tile' + (curPad === pxVal ? '.on' : ''), {
          type: 'button',
          onclick: () => { tok.pad = pxVal; refreshAfterTokenMutation(); }
        }, [
          el('span', {}, label),
          el('small', {}, `${pxVal}px`)
        ])
      ))
    ]);

    clear(container, anatomyBox, radiusSec, shadowSec, padSec);
  }

  function renderTypoTab(container) {
    const tok = state.draftTokens;
    const fontMeta = FONT_LIST.find(f => f[0] === tok.font) || FONT_LIST[0];
    const weights = fontMeta[3];
    if (!weights.some(w => w[0] === Number(tok.weight))) {
      tok.weight = weights.find(w => w[0] === 400)?.[0] || weights[0][0];
    }
    const curSize = Number(tok.font_size ?? 14);

    const specimen = el('div.tz-typo-spec', {
      style: `font-family:${fontMeta[2]};font-weight:${tok.weight};font-size:${curSize}px`
    }, [
      el('div', { style: 'display:flex;align-items:baseline;justify-content:space-between;gap:8px' }, [
        el('b', { style: `font-size:${curSize + 2}px;font-weight:600;color:var(--t1)` }, '季度智能交互转化总览'),
        el('span.num', { style: 'font-weight:600;color:var(--blue)' }, '¥ 128,450.00 (+18.4%)')
      ]),
      el('div', { style: 'color:var(--t2);line-height:1.6' },
        '在多轮对话中自动匹配交互卡片，兼顾中英文混排清晰度与表格数字等宽对齐（0123456789）。'
      ),
      el('div.xs.muted.mono', {}, `${fontMeta[1]} · 字重 ${tok.weight} · 字号 ${curSize}px`)
    ]);

    const fontSelect = el('select.in', {
      'aria-label': '字体家族',
      style: `font-family:${fontMeta[2]}`,
      onchange: ev => { tok.font = ev.target.value; refreshAfterTokenMutation(); }
    }, FONT_LIST.map(([id, name, stack, wList]) =>
      el('option', { value: id, selected: id === fontMeta[0], style: `font-family:${stack}` }, `${name}（${wList.length} 档字重）`)
    ));

    const cols = Math.min(4, Math.max(2, weights.length));
    const weightSec = el('div', {}, [
      el('div.tzs-sec-title', {}, [el('b', {}, '正文字重'), el('small.mono', {}, '--font-weight')]),
      el('div.tz-weight-grid', { style: `grid-template-columns: repeat(${cols}, minmax(0, 1fr))` },
        weights.map(([wNum, wName]) => {
          const active = Number(tok.weight) === wNum;
          return el('button.tz-wcard' + (active ? '.on' : ''), {
            type: 'button',
            onclick: () => { tok.weight = wNum; refreshAfterTokenMutation(); }
          }, [
            el('span.tz-wcard-glyph', { style: `font-family:${fontMeta[2]};font-weight:${wNum}` }, '永A'),
            el('span.tz-wcard-lbl', {}, `${wName} ${wNum}`)
          ]);
        })
      )
    ]);

    const sizeStops = [[12, '紧凑'], [13, '精细'], [14, '标准'], [15, '舒适'], [16, '醒目']];
    const sizeSec = el('div', {}, [
      el('div.tzs-sec-title', {}, [el('b', {}, '基准正文字号'), el('small.mono', {}, '--font-size')]),
      el('div.tz-tile-grid5', {}, sizeStops.map(([px, tag]) =>
        el('button.tz-tile' + (curSize === px ? '.on' : ''), {
          type: 'button',
          onclick: () => { tok.font_size = px; refreshAfterTokenMutation(); }
        }, [el('span', {}, tag), el('small', {}, `${px}px`)])
      )),
      el('div.tz-slider-row', {}, [
        el('input', {
          type: 'range', min: 11, max: 18, step: 1, value: curSize,
          'aria-label': '正文字号滑杆',
          oninput: ev => { tok.font_size = Number(ev.target.value); refreshAfterTokenMutation(); }
        }),
        el('span.tz-num-unit', {}, [
          el('input.in', {
            type: 'number', min: 11, max: 18, value: curSize,
            'aria-label': '正文字号像素',
            onchange: ev => {
              tok.font_size = Math.max(11, Math.min(18, Math.round(Number(ev.target.value) || 14)));
              refreshAfterTokenMutation();
            }
          }),
          'px'
        ])
      ])
    ]);

    clear(
      container,
      specimen,
      el('div', {}, [el('div.tzs-sec-title', {}, [el('b', {}, '字体家族'), el('small.mono', {}, '--font-sans')]), fontSelect]),
      weightSec,
      sizeSec
    );
  }

  function handleResetDraft() {
    const th = activeTheme();
    if (!th) return;
    state.draftName = th.name;
    state.draftTokens = normalizeDraftTokens(th.tokens);
    toast('已还原未保存的修改');
    renderAll();
  }

  async function handleSaveTheme() {
    const th = activeTheme();
    if (!th) return;
    if (th.builtin) {
      await openCreateThemeModal({
        fromTokens: state.draftTokens,
        defaultName: uniqueThemeName(`${th.name}_定制`)
      });
      return;
    }
    const nm = state.draftName.trim();
    if (!nm) { toast('主题名称不能为空', { error: true }); return; }
    if (state.themes.some(t => t.id !== th.id && t.name.toLowerCase() === nm.toLowerCase())) {
      toast('已有同名主题，请重命名', { error: true });
      return;
    }
    const prod = curProduct();
    const boundProducts = productsUsingTheme(th.id);
    if (boundProducts.length > 1) {
      const ok = await confirm(
        `保存「${nm}」并同步更新 ${boundProducts.length} 个产品？`,
        `此主题当前正在被「${boundProducts.map(p => p.name).join('、')}」使用，保存后将立即同步生效。`,
        { okText: '确认保存并生效' }
      );
      if (!ok) return;
    }
    try {
      const fresh = await persistTheme(th);
      toast(prod.theme_id === fresh.id
        ? `「${fresh.name}」已保存并在「${prod.name}」生效`
        : `「${fresh.name}」修改已保存`);
      renderAll();
    } catch (err) {
      conflictToast(err);
    }
  }

  function renderStudioFooter() {
    const th = activeTheme();
    if (!th) return;
    const prod = curProduct();
    const isBound = prod.theme_id === th.id;
    const diff = countModifiedTokens();
    const dirty = diff > 0;

    $('dirty-status').classList.toggle('dirty', dirty);
    $('dirty-text').textContent = dirty
      ? `已调整 ${diff} 项参数`
      : (isBound ? '当前产品已同步生效' : '配置已保存');

    const resetBtn = el('button.btn.s', {
      type: 'button',
      disabled: !dirty,
      onclick: handleResetDraft
    }, dirty ? '放弃' : '放弃修改');

    // 保存按钮文案区分：已绑定当前产品时为「保存并生效」，未绑定时为「保存修改」，系统内置时为「另存为新主题」
    const saveLabel = th.builtin
      ? '另存为新主题'
      : (isBound ? '保存并生效' : '保存修改');

    // 当主题尚未应用到当前产品时，主视觉强调「应用到产品」（或内置主题有修改时引导先另存）
    const showApplyBtn = !isBound;
    const saveIsPrimary = isBound || (th.builtin && dirty);

    const saveBtn = el('button.btn.s' + (saveIsPrimary ? '.p' : ''), {
      type: 'button',
      disabled: !dirty,
      onclick: handleSaveTheme
    }, saveLabel);

    let applyBtn = null;
    if (showApplyBtn) {
      const blockedByBuiltinEdit = th.builtin && dirty;
      applyBtn = el('button.btn.s' + (blockedByBuiltinEdit ? '' : '.p'), {
        type: 'button',
        disabled: blockedByBuiltinEdit,
        title: blockedByBuiltinEdit
          ? '系统默认主题有未保存试调参数，请先点击「另存为新主题」或「放弃」后再应用'
          : `将此主题应用到当前产品「${prod.name}」（需二次确认）`,
        onclick: () => confirmAndApplyToProduct(th)
      }, [I('check'), '应用到产品']);
    }

    clear($('footer-actions-mount'), resetBtn, saveBtn, applyBtn);
  }

  // 应用到当前产品：严格执行二次确认（Double Confirm），清晰展示变更前后主题与未保存修改合并提示
  async function confirmAndApplyToProduct(th) {
    const prod = curProduct();
    if (!th || prod.theme_id === th.id) return;

    const diff = countModifiedTokens();
    const dirty = diff > 0 && !th.builtin;
    const nextName = (state.draftName || th.name).trim();
    if (dirty) {
      if (!nextName) {
        toast('主题名称不能为空', { error: true });
        return;
      }
      if (state.themes.some(t => t.id !== th.id && t.name.toLowerCase() === nextName.toLowerCase())) {
        toast('已有同名主题，请先重命名', { error: true });
        return;
      }
    }

    const prevTheme = state.themes.find(t => t.id === prod.theme_id) || systemDefaultTheme();
    const prevPal = resolveEffectivePalette(normalizeDraftTokens(prevTheme?.tokens || {}), 'light');
    const nextPal = resolveEffectivePalette(state.draftTokens, 'light');
    const totalIssues =
      auditPaletteIssues(state.draftTokens, 'light').length +
      auditPaletteIssues(state.draftTokens, 'dark').length;

    const body = el('div', {}, [
      el('p', { style: 'margin:0;color:var(--t2)' },
        dirty
          ? `将先保存当前已调整的 ${diff} 项参数，并把「${prod.name}」的风格主题切换为「${nextName}」。`
          : `确认后，「${prod.name}」的所有线上交互组件将立即切换为「${nextName}」的配色、圆角与排版规范，其他产品不受影响。`
      ),
      el('div.tz-confirm-box', {}, [
        el('div.tz-confirm-row', {}, [
          el('span', {}, '目标产品'),
          el('b', { style: 'color:var(--t1)' }, prod.name)
        ]),
        el('div.tz-confirm-row', {}, [
          el('span', {}, '主题切换'),
          el('span.tz-confirm-flow', {}, [
            el('span.tz-confirm-pill', {}, [
              renderFourSwatches(prevPal),
              prevTheme ? prevTheme.name : '默认蓝紫'
            ]),
            el('span.muted', {}, '→'),
            el('span.tz-confirm-pill.target', {}, [
              renderFourSwatches(nextPal),
              nextName
            ])
          ])
        ])
      ]),
      totalIssues > 0
        ? el('div.tzs-banner.warn', {
            style: 'margin-top:8px;padding:7px 10px;border-radius:8px;background:var(--amber-w);border:1px solid var(--amber-b);color:var(--amber);font-size:12px;display:flex;gap:6px;align-items:flex-start'
          }, [
            I('info'),
            el('span', {}, `提示：该主题在浅/深色下共有 ${totalIssues} 项对比度低于推荐标准，仍可应用，建议后续优化。`)
          ])
        : null
    ]);

    const confirmed = await dialog({
      title: dirty
        ? `保存并应用「${nextName}」到产品？`
        : `确认将「${nextName}」应用到产品？`,
      okText: dirty ? '保存并确认应用' : '确认应用',
      cancelText: '取消',
      body,
      onOk: () => true
    });

    if (!confirmed) return;

    try {
      if (dirty) await persistTheme(th);
      const res = await api('/api/v2/workspace', { method: 'PUT', body: { theme_id: th.id } });
      if (coreState.boot && res?.workspace) coreState.boot.workspace = res.workspace;
      await refreshThemeList();
      toast(`已将「${nextName}」应用到「${prod.name}」`);
      renderAll();
    } catch (err) {
      conflictToast(err);
    }
  }

  // ==================== 8. 右栏：单行顶栏 + 多维实时预览台 ====================
  const DISPLAY_RENDERERS = new Set([
    'chart', 'table', 'timeline', 'card', 'card_list', 'kpi', 'steps',
    'compare', 'sources', 'product_list', 'contact', 'itinerary', 'budget'
  ]);

  function buildComponentNode(comp, isDark) {
    try {
      const kind = comp.kind || (DISPLAY_RENDERERS.has(comp.renderer) ? 'display' : 'interactive');
      const effStyle = comp.renderer === 'custom'
        ? resolveEffectivePalette(state.draftTokens, isDark ? 'dark' : 'light')
        : null;
      return renderInstance({
        id: `pv-${isDark ? 'dk' : 'lt'}-${comp.id}`,
        component_id: comp.id,
        component_name: comp.name,
        renderer: comp.renderer,
        kind,
        version: comp.current || 1,
        params: comp.sample || { title: comp.name || '示例卡片' },
        texts: comp.texts || {},
        state: kind === 'display' ? 'shown' : 'interactive',
        values: null,
        code: comp.code,
        values_schema: comp.values_schema,
        style: effStyle
      }, { latest: false });
    } catch {
      return el('div.empty-s', {}, `「${comp.name}」预览加载中`);
    }
  }

  function applyThemeToCanvas(canvasEl, isDark) {
    canvasEl.removeAttribute('style');
    const pal = resolveEffectivePalette(state.draftTokens, isDark ? 'dark' : 'light');
    applyStyle(canvasEl, {
      ...state.draftTokens,
      ...pal,
      dark: isDark ? pal : state.draftTokens.dark
    }, { dark: isDark });
    canvasEl.style.background = pal.page_bg;
    canvasEl.style.color = pal.text;
  }

  function renderPreviewToolbar() {
    const total = state.components.length;
    $('pv-view-seg').replaceChildren(
      seg([
        ['chat', '对话场景'],
        ['bench', '核心样板 (6)'],
        ['all', `生效中的组件 (${total})`]
      ], state.pvView, nextView => {
        state.pvView = nextView;
        renderPreviewPane();
      }, { small: true })
    );

    const showDevice = state.pvView === 'chat' && state.pvMode !== 'dual';
    $('pv-device-seg').hidden = !showDevice;
    if (showDevice) {
      $('pv-device-seg').replaceChildren(
        seg([['desktop', '桌面'], ['phone', '手机']], state.pvDevice, dev => {
          state.pvDevice = dev;
          renderPreviewPane();
        }, { small: true })
      );
    }

    $('pv-appearance-seg').replaceChildren(
      seg([
        ['light', '浅色'],
        ['dark', '深色']
      ], state.pvMode, nextMode => {
        state.pvMode = nextMode;
        if (nextMode === 'light' || nextMode === 'dark') {
          state.colorEditMode = nextMode;
          renderStudioBody();
        }
        renderPreviewPane();
      }, { small: true })
    );

    const libBar = $('pv-library-toolbar');
    libBar.hidden = state.pvView !== 'all';
    if (state.pvView === 'all') {
      const cats = ['全部', '展示', '选择', '填写', '确认'];
      const countByCat = c => state.components.filter(item => !c || item.category === c).length;
      $('pv-cat-chips').replaceChildren(...cats.map(c => {
        const val = c === '全部' ? '' : c;
        return el('button.tzp-fchip' + (state.pvCat === val ? '.on' : ''), {
          type: 'button',
          onclick: () => { state.pvCat = val; renderPreviewPane(); }
        }, [c, el('span', {}, String(countByCat(val)))]);
      }));
    }
  }

  function renderPreviewStage() {
    const stage = $('pv-split-stage');
    const modes = state.pvMode === 'dual' ? [false, true] : [state.pvMode === 'dark'];
    stage.classList.toggle('is-dual', modes.length === 2);

    const canvases = modes.map(isDark => {
      const canvas = el('div.tzp-canvas');
      applyThemeToCanvas(canvas, isDark);
      if (modes.length === 2) {
        canvas.append(el('div.tzp-canvas-tag', {}, isDark ? '☾ 深色模式自动派生' : '☀ 浅色模式实时预览'));
      }
      if (state.pvView === 'chat') canvas.append(buildChatContextPreview(isDark));
      else if (state.pvView === 'bench') canvas.append(buildBenchmarkPreview(isDark));
      else canvas.append(buildAllComponentsPreview(isDark));
      return canvas;
    });

    clear(stage, ...canvases);
  }

  function buildChatContextPreview(isDark) {
    const byRenderer = r => state.components.find(c => c.renderer === r);
    const chartComp = byRenderer('chart') || state.components[0];
    const plansComp = byRenderer('plans') || byRenderer('options') || state.components[1];
    const confirmComp = byRenderer('confirm') || state.components[2];
    const prod = curProduct();
    const isPhone = state.pvDevice === 'phone' && state.pvMode !== 'dual';

    return el('div.tz-chat-frame' + (isPhone ? '.is-phone' : ''), {}, [
      el('div.tz-msg-user', {}, '帮我看下最近六周的客单价走势，并推荐一套适合 20 人团队的服务方案。'),
      el('div.tz-msg-ai', {}, [
        el('span.tz-ai-av', {}, '✦'),
        el('div.tz-ai-col', {}, [
          el('div.tz-ai-lead', {}, `已为您调取近六周均价趋势，并按 20 人团队规模匹配了 3 套可选方案（当前产品：${prod.name}）：`),
          chartComp ? buildComponentNode(chartComp, isDark) : null,
          plansComp ? buildComponentNode(plansComp, isDark) : null,
          confirmComp ? buildComponentNode(confirmComp, isDark) : null,
          el('div.tz-chat-chips', {}, [
            '对比标准版与专业版差异',
            '导出近六周明细数据',
            '申请 14 天免费试用'
          ].map(txt => el('button.tz-chat-chip', {
            type: 'button',
            onclick: () => toast(`追问胶囊交互预览：「${txt}」`)
          }, `${txt} →`)))
        ])
      ]),
      el('div.tz-chat-inputbar', {}, [
        el('span', {}, '继续提问，或直接在上方卡片交互...'),
        el('span.tz-chat-send', {}, I('send'))
      ])
    ]);
  }

  function buildBenchmarkPreview(isDark) {
    const picked = ['chart', 'table', 'options', 'form', 'confirm']
      .map(r => state.components.find(c => c.renderer === r))
      .filter(Boolean);

    const pal = resolveEffectivePalette(state.draftTokens, isDark ? 'dark' : 'light');
    const semanticCard = el('div.tz-item-box', {}, [
      el('div.tz-item-cap', {}, [el('span', {}, '语义状态与五色序列全集'), el('span.mono', {}, 'Token 自检')]),
      el('div.cmp.tz-status-demo', {}, [
        el('div.chd', {}, [
          el('div', {}, [
            el('div.ct', {}, '状态语义与序列色板验收'),
            el('div.cd', {}, '覆盖成功、警告、警示状态与 5 组图表序列色')
          ])
        ]),
        el('div.tz-status-pills', {}, [
          el('span.tz-sp.ok', {}, '● 运行正常 (+99.9%)'),
          el('span.tz-sp.warn', {}, '▲ 额度即将触达阈值'),
          el('span.tz-sp.err', {}, '✕ 必填项未通过')
        ]),
        el('div', {}, [
          el('div.xs', { style: 'color:var(--t2);margin-bottom:6px;font-weight:500' }, '五色图表序列 (--chart-1 ~ --chart-5)'),
          el('div', { style: 'display:flex;height:14px;border-radius:99px;overflow:hidden;gap:2px' },
            [1, 2, 3, 4, 5].map(idx =>
              el('i', { style: `flex:${7 - idx};background:${pal['chart_' + idx]}` })
            )
          )
        ]),
        el('div.cft', {}, [
          el('button.btn.p', { type: 'button' }, '主操作按钮'),
          el('button.btn', { type: 'button' }, '次要操作'),
          el('span.cft-r.muted', {}, '弱化说明文字')
        ])
      ])
    ]);

    return el('div.tz-bench-grid', {}, [
      ...picked.map(c =>
        el('div.tz-item-box', {}, [
          el('div.tz-item-cap', {}, [
            el('a', { href: `../#/library/c/${c.id}` }, c.name),
            el('span', {}, c.category || '')
          ]),
          buildComponentNode(c, isDark)
        ])
      ),
      semanticCard
    ]);
  }

  function buildAllComponentsPreview(isDark) {
    const q = state.pvQuery.trim().toLowerCase();
    const filtered = state.components.filter(c => {
      if (state.pvCat && c.category !== state.pvCat) return false;
      if (q && ![c.name, c.id, c.intent].some(s => (s || '').toLowerCase().includes(q))) return false;
      return true;
    });

    if (!filtered.length) {
      return el('div.empty', {}, [
        el('h4', {}, '没有匹配的组件'),
        el('button.btn.s', {
          type: 'button',
          onclick: () => {
            state.pvCat = '';
            state.pvQuery = '';
            $('pv-comp-search').value = '';
            renderPreviewPane();
          }
        }, '清除筛选')
      ]);
    }

    const renderTile = c => el('div.tz-item-box', {}, [
      el('div.tz-item-cap', {}, [
        el('a', { href: `../#/library/c/${c.id}` }, c.name),
        el('span.mono', {}, c.renderer)
      ]),
      buildComponentNode(c, isDark)
    ]);

    if (!state.pvCat && !q) {
      return el('div', {}, ['展示', '选择', '填写', '确认']
        .map(cat => [cat, filtered.filter(c => c.category === cat)])
        .filter(([, list]) => list.length > 0)
        .map(([cat, list]) =>
          el('div.tz-cat-group', {}, [
            el('div.tz-cat-head', {}, [cat, el('span', {}, `${list.length} 个`)]),
            el('div.tz-bench-grid', {}, list.map(renderTile))
          ])
        )
      );
    }
    return el('div.tz-bench-grid', {}, filtered.map(renderTile));
  }

  function renderPreviewPane() {
    renderPreviewToolbar();
    renderPreviewStage();
  }

  // ==================== 9. 弹窗动作：新增主题、套用预设、导出 CSS ====================
  function refreshAfterTokenMutation() {
    renderThemeBar();
    renderStudioTabs();
    renderStudioBody();
    renderStudioFooter();
    renderPreviewStage();
  }

  function renderAll() {
    renderProductSwitcher();
    renderThemeBar();
    renderStudioTabs();
    renderStudioBody();
    renderStudioFooter();
    renderPreviewPane();
  }

  function uniqueThemeName(base) {
    const existing = new Set(state.themes.map(t => t.name));
    let candidate = base.slice(0, 20);
    let n = 2;
    while (existing.has(candidate)) {
      const suffix = `_${n++}`;
      candidate = base.slice(0, 20 - suffix.length) + suffix;
    }
    return candidate;
  }

  const BRAND_SWATCHES = [
    ['#3E63DD', '经典蓝'],
    ['#1A5FA8', '政企深蓝'],
    ['#6E4BD8', '科技紫'],
    ['#0E7C94', '医疗青'],
    ['#0E7A4F', '松石绿'],
    ['#C87D0A', '琥珀金'],
    ['#D53F28', '活力红橙'],
    ['#1E293B', '极简深灰']
  ];

  function buildTokensFromBrandColor(primaryHex) {
    const p = primaryHex.toUpperCase();
    const weak = mixHex(p, '#FFFFFF', 0.90);
    const accent = mixHex(p, '#4F46E5', 0.22);
    const btnFg = contrastRatio('#FFFFFF', p) >= 4.5 ? '#FFFFFF' : '#151922';
    const base = {
      ...DEFAULT_SHAPE,
      primary: p,
      primary_weak: weak,
      accent,
      page_bg: '#F5F7FB',
      surface: '#FFFFFF',
      subtle: '#F7F8FA',
      border: '#DFE3EA',
      text: '#151922',
      text_2: '#475164',
      text_3: '#667085',
      success: '#0B6B44',
      warning: '#986D08',
      danger: '#B02A32',
      btn_fg: btnFg,
      chart_1: p,
      chart_2: '#17A398',
      chart_3: '#D08A0B',
      chart_4: '#8A63E8',
      chart_5: '#D9558C'
    };
    base.dark = deriveDark(base);
    return base;
  }

  async function openCreateThemeModal({ fromTokens = null, defaultName = '' } = {}) {
    let pickedColor = '#3E63DD';
    const nameIn = el('input.in', {
      maxlength: 20,
      value: defaultName,
      placeholder: '例如：企业品牌蓝、春季活动橙'
    });
    const errEl = el('div.help.err');

    const colorNative = el('input', {
      type: 'color',
      value: pickedColor,
      'aria-label': '自定义品牌主色',
      oninput: ev => {
        pickedColor = ev.target.value.toUpperCase();
        hexIn.value = pickedColor;
        refreshColorUI();
      }
    });
    const colorChip = el('span.tzc-swatch-s', {
      style: `background:${pickedColor};width:28px;height:28px;border-radius:7px`
    }, colorNative);

    const hexIn = el('input.in.tzc-hex', {
      type: 'text',
      maxlength: 7,
      value: pickedColor,
      'aria-label': '品牌主色 HEX',
      style: 'width:88px;height:28px',
      oninput: ev => {
        const v = ev.target.value.trim();
        if (isHex(v)) {
          pickedColor = v.toUpperCase();
          colorNative.value = pickedColor;
          refreshColorUI();
        }
      }
    });

    const hueRow = el('div.tz-hue-row');
    const deriveBox = el('div.tz-derive-box');

    function refreshColorUI() {
      colorChip.style.background = pickedColor;
      const derived = buildTokensFromBrandColor(pickedColor);

      clear(
        hueRow,
        ...BRAND_SWATCHES.map(([hex, label]) => {
          const on = pickedColor.toUpperCase() === hex.toUpperCase();
          return el('button.tz-hue-dot' + (on ? '.on' : ''), {
            type: 'button',
            title: `${label} ${hex}`,
            'aria-label': label,
            style: `background:${hex}`,
            onclick: () => {
              pickedColor = hex.toUpperCase();
              colorNative.value = pickedColor;
              hexIn.value = pickedColor;
              refreshColorUI();
            }
          }, on ? I('check') : null);
        }),
        el('span.tz-hue-custom', {}, [colorChip, hexIn])
      );

      clear(
        deriveBox,
        el('div.row', { style: 'justify-content:space-between' }, [
          el('span.xs.t2', { style: 'font-weight:500' }, '将自动生成全套浅色与深色派生配色'),
          el('span.xs.muted.mono', {}, '创建后可在工作台细调')
        ]),
        el('div.tz-derive-chips', {}, [
          [derived.primary, '品牌主色'],
          [derived.primary_weak, '选中浅底'],
          [derived.accent, '悬停高亮'],
          [derived.dark.primary, '深色主色']
        ].map(([c, lbl]) =>
          el('div.tz-dchip', { title: `${lbl}: ${c}` }, [
            el('i', { style: `background:${c}` }),
            el('span', {}, lbl)
          ])
        )),
        el('div.tz-derive-demo', {}, [
          el('span', {
            style: `padding:4px 10px;border-radius:6px;background:${derived.primary_weak};border:1px solid ${derived.primary};color:${derived.primary};font-size:12px;font-weight:500`
          }, '✓ 选中项效果'),
          el('span', {
            style: `padding:5px 12px;border-radius:6px;background:${derived.primary};color:${derived.btn_fg};font-size:12px;font-weight:600`
          }, '主操作按钮')
        ])
      );
    }

    if (!fromTokens) refreshColorUI();

    // 2026-12-10：新增主题可以从主色生成，也可以基于现有主题（复制它的全部参数再改）
    let srcMode = 'color', baseId = (activeTheme() || state.themes[0])?.id || '';
    const srcSeg = el('div.seg', { role: 'group', 'aria-label': '创建方式', style: 'margin-bottom:12px' });
    const colorPane = el('div.field', { style: 'margin-bottom:4px' }, [el('label', {}, '选择品牌主色'), hueRow, deriveBox]);
    const baseSel = el('select.in', { 'aria-label': '现有主题', onchange: ev => { baseId = ev.target.value; drawBase(); } },
      state.themes.map(t => el('option', { value: t.id, selected: t.id === baseId }, t.name)));
    const baseInfo = el('div.tz-derive-box');
    const basePane = el('div.field', { style: 'margin-bottom:4px', hidden: true }, [el('label', {}, '基于哪个主题'), baseSel, baseInfo]);
    function drawBase() {
      const t = state.themes.find(x => x.id === baseId)?.tokens || {};
      clear(baseInfo,
        el('div.row', { style: 'justify-content:space-between' }, [
          el('span.xs.t2', { style: 'font-weight:500' }, '复制它的颜色、圆角、阴影和排版'),
          el('span.xs.muted.mono', {}, '创建后可在工作台细调')]),
        el('div.tz-derive-chips', {}, [[t.primary, '主色'], [t.surface, '卡片底色'], [t.border, '边框'], [t.text, '主文字']].filter(([c]) => c).map(([c, lbl]) =>
          el('div.tz-dchip', { title: `${lbl}: ${c}` }, [el('i', { style: `background:${c}` }), el('span', {}, lbl)]))));
    }
    function drawSrc() {
      clear(srcSeg, ...[['color', '从主色生成'], ['base', '基于现有主题']].map(([k, lbl]) =>
        el('button' + (srcMode === k ? '.on' : ''), { type: 'button', 'aria-pressed': String(srcMode === k), onclick: () => { srcMode = k; drawSrc(); } }, lbl)));
      colorPane.hidden = srcMode !== 'color';
      basePane.hidden = srcMode !== 'base';
      if (srcMode === 'base') drawBase();
    }
    if (!fromTokens) drawSrc();

    const created = await dialog({
      title: fromTokens ? '另存为新主题' : '新增主题',
      okText: fromTokens ? '保存新主题' : '创建并进入编辑',
      body: el('div', {}, [
        el('div.field', { style: 'margin-bottom:14px' }, [
          el('label.req', {}, '主题名称'),
          nameIn,
          errEl
        ]),
        fromTokens
          ? el('div.tz-derive-box', { style: 'margin-top:0' }, [
              el('span.xs.t2', {}, '将保存当前在工作台中已调整好的配色、圆角与排版参数（不会自动替换当前产品正在使用的线上主题）。')
            ])
          : el('div', {}, state.themes.length ? [srcSeg, colorPane, basePane] : [colorPane])
      ]),
      onOk: async () => {
        const nm = nameIn.value.trim();
        errEl.textContent = '';
        if (!nm) { errEl.textContent = '请填写主题名称'; throw new Error(''); }
        if (state.themes.some(t => t.name.toLowerCase() === nm.toLowerCase())) {
          errEl.textContent = '已有同名主题，请换一个名称';
          throw new Error('');
        }
        const initTokens = fromTokens
          ? structuredClone(fromTokens)
          : buildTokensFromBrandColor(pickedColor);
        const baseTheme = !fromTokens && srcMode === 'base' ? state.themes.find(x => x.id === baseId) : null;
        return api('/api/v2/themes', {
          method: 'POST',
          body: { name: nm, tokens: baseTheme ? structuredClone(baseTheme.tokens || {}) : serializeTokens(initTokens) }
        });
      }
    });

    if (created) {
      if (fromTokens) {
        const prev = activeTheme();
        if (prev) {
          state.draftName = prev.name;
          state.draftTokens = normalizeDraftTokens(prev.tokens);
        }
      }
      await refreshThemeList();
      state.activeId = '';
      await selectTheme(created.theme.id, { silentCheck: true });
      toast(`已创建「${created.theme.name}」，细调满意后可在左下角应用到产品`);
    }
  }


  function openExportCssModal() {
    const th = activeTheme();
    const name = (state.draftName || th?.name || '风格主题').trim();
    const lightPal = resolveEffectivePalette(state.draftTokens, 'light');
    const darkPal = resolveEffectivePalette(state.draftTokens, 'dark');
    const tok = state.draftTokens;
    const fontStack = (FONT_LIST.find(f => f[0] === tok.font) || FONT_LIST[0])[2];

    const pairs = [
      ['primary', '--primary'], ['primary_weak', '--primary-weak'], ['accent', '--accent'], ['ring', '--ring'],
      ['page_bg', '--background'], ['surface', '--card'], ['subtle', '--muted'], ['border', '--border'],
      ['text', '--foreground'], ['text_2', '--muted-foreground'], ['text_3', '--subtle-foreground'],
      ['success', '--success'], ['warning', '--warning'], ['danger', '--destructive'],
      ['opt_bg', '--option'], ['opt_bc', '--option-border'], ['btn_bg', '--button'], ['btn_fg', '--button-foreground'],
      ['chart_1', '--chart-1'], ['chart_2', '--chart-2'], ['chart_3', '--chart-3'], ['chart_4', '--chart-4'], ['chart_5', '--chart-5']
    ];

    const cssText = [
      `/* ${name} */`,
      `:root {`,
      ...pairs.map(([k, v]) => `  ${v}: ${lightPal[k]};`),
      `  --radius: ${tok.radius ?? 12}px;`,
      `  --shadow: ${shadowCss(tok) || 'none'};`,
      `  --card-padding: ${tok.pad ?? 16}px;`,
      `  --font-sans: ${fontStack};`,
      `  --font-weight: ${tok.weight ?? 400};`,
      `  --font-size: ${tok.font_size ?? 14}px;`,
      `}`,
      ``,
      `.dark {`,
      ...pairs.map(([k, v]) => `  ${v}: ${darkPal[k]};`),
      `}`
    ].join('\n');

    dialog({
      title: `导出「${name}」CSS 变量`,
      wide: true,
      okText: '复制 CSS',
      cancelText: '关闭',
      body: el('pre.code', { style: 'max-height:380px;overflow:auto' }, cssText),
      onOk: () => { copyText(cssText); toast('已复制 CSS 变量'); }
    });
  }

  // ==================== 10. 事件绑定与初始化 ====================
  function wireEvents() {
    $('btn-new-theme').onclick = () => openCreateThemeModal();
    $('btn-theme-more').onclick = e => openThemeMoreMenu(e.currentTarget);

    let searchTimer;
    $('pv-comp-search').oninput = e => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.pvQuery = e.target.value;
        renderPreviewStage();
      }, 100);
    };
  }

  async function load(preferId) {
    const pid = curProductId();
    const [thRes, cmpRes] = await Promise.all([
      api('/api/v2/themes'),
      api('/api/v2/components')
    ]);
    state.themes = thRes.themes || [];
    state.components = (cmpRes.components || []).filter(c => c.status === 'active' && (!c.group || c.group === pid));
    if (pid === 'assistant') {
      state.productName = coreState.boot?.workspace?.assistant_name || '智能交互助手';
    } else {
      try {
        const pr = await api('/api/v2/products');
        state.productName = (pr.products || []).find(p => p.product_id === pid)?.name || '当前产品';
      } catch {
        state.productName = '当前产品';
      }
    }
    const wanted = preferId ? state.themes.find(t => t.id === preferId) : null;
    const initial = wanted || preferredThemeForProduct();
    if (initial) {
      state.activeId = initial.id;
      state.draftName = initial.name;
      state.draftTokens = normalizeDraftTokens(initial.tokens);
      state.renaming = false;
    }
    if (preferId && !wanted && initial) {
      toast('这套主题不存在或已删除，已打开当前产品使用的主题');
      try { replaceRoute('themes/' + initial.id); } catch {}
    }
    renderAll();
  }


  const releaseGuard = guardLeave(() => countModifiedTokens() > 0
    ? { title: "放弃未保存的修改？", body: "离开后，修改会丢失。" }
    : null);
  const onBeforeUnload = e => {
    if (countModifiedTokens() > 0) { e.preventDefault(); e.returnValue = ""; }
  };
  addEventListener("beforeunload", onBeforeUnload);
  const cleanup = () => {
    releaseGuard();
    removeEventListener("beforeunload", onBeforeUnload);
    document.querySelector(".tz-pop")?.remove();
  };

  mountShellChrome();
  wireEvents();
  try {
    const first = params[0] && params[0] !== "new" ? params[0] : null;
    await load(first);
    if (params[0] === "new") setTimeout(() => openCreateThemeModal());
  } catch (err) {
    clear(root, failed(err, () => location.reload()));
  }
  return cleanup;
}
