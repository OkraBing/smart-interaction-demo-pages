import { el, clear, toast, go, head, I, productBar, curProductId, api, dialog } from '../core.js?v=mx8rdqrp-234';

const STYLE_ID = 'ca-effect-page-style';
const CSS_TEXT = '\n.ca-page {\n  --teal: #0F8A7E;\n  --teal-w: #E6F6F4;\n  --r-card: 14px;\n  --sh-pop: 0 12px 32px rgba(15,23,42,.14);\n}\n.ca-page [hidden] { display: none !important; }\n.ca-page svg.ic { width: 16px; height: 16px; flex: none; stroke: currentColor; fill: none; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }\n.ca-page .ca-btn {\n  height: 32px; padding: 0 12px; border-radius: var(--rc, 8px);\n  border: 1px solid var(--line2); background: var(--panel); color: var(--t1);\n  display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 500;\n  transition: border-color .14s, background .14s; white-space: nowrap; cursor: pointer;\n}\n.ca-page .ca-btn:hover { border-color: #AEB7C6; background: var(--soft); }\n.ca-page .ca-btn.primary { background: var(--blue); border-color: var(--blue); color: #fff; }\n.ca-page .ca-btn.primary:hover { background: var(--blue-h); border-color: var(--blue-h); }\n.ca-page .ca-btn.sm { height: 28px; padding: 0 10px; font-size: 12px; border-radius: 7px; }\n.ca-page .ca-btn.xs { height: 24px; padding: 0 8px; font-size: 12px; border-radius: 6px; }\n\n.ca-page .tab-cnt {\n  padding: 1px 7px; border-radius: 999px; font-size: 11.5px;\n  background: var(--sunken); color: var(--t3); font-weight: 500; font-variant-numeric: tabular-nums;\n}\n.ca-page .tabs button.on .tab-cnt { background: var(--blue-w); color: var(--blue-a); }\n\n.ca-page .content { padding: 0; }\n.ca-page .content-inner { display: flex; flex-direction: column; gap: 16px; }\n\n.ca-page .filter-bar { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }\n.ca-page .filter-group { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }\n.ca-page .filter-item { display: inline-flex; align-items: center; gap: 6px; }\n.ca-page .filter-label { font-size: 12px; color: var(--t3); white-space: nowrap; }\n.ca-page select.ca-in, .ca-page input.ca-in {\n  height: 32px; padding: 0 10px; border-radius: var(--rc, 8px);\n  border: 1px solid var(--line2); background: var(--panel); color: var(--t1); font-size: 13px;\n}\n.ca-page select.ca-in { padding-right: 26px; cursor: pointer; }\n.ca-x { width: 28px; height: 28px; border: 0; border-radius: 8px; background: transparent; color: var(--t3); font-size: 18px; line-height: 1; cursor: pointer; } .ca-x:hover { background: var(--soft); color: var(--t1); }\n.ca-page .ca-tabrow { display: flex; align-items: center; justify-content: space-between; gap: 12px; }\n.ca-page .ca-tabrow > .tabs { flex: 1; min-width: 0; }\n.ca-page .ca-tabrow > #f-days { flex: none; margin-bottom: 6px; }\n.ca-page #dim-switcher { scroll-margin-top: 80px; }\n.ca-page .ca-card:has(#dim-switcher) { min-height: calc(100vh - 140px); }\n.ca-live { display: flex; align-items: center; gap: 10px; margin: 0; font-size: 12px; color: var(--t3); }\n.ca-page .sel-trig.ca-in { height: 32px; padding: 0 8px 0 10px; border: 1px solid var(--line2); border-radius: var(--rc, 8px); background: var(--panel); color: var(--t1); font-size: 13px; }\n.ca-page select.ca-in:focus, .ca-page input.ca-in:focus { outline: none; border-color: var(--blue); box-shadow: 0 0 0 3px rgba(62,99,221,.14); }\n\n.ca-page .ca-seg {\n  display: inline-flex; align-items: center; background: #E7EAF0;\n  padding: 2px; border-radius: 9px; gap: 2px;\n}\n.ca-page .ca-seg button {\n  border: 0; background: transparent; height: 28px; padding: 0 11px;\n  border-radius: 7px; font-size: 12px; color: var(--t2); font-weight: 500; cursor: pointer;\n}\n.ca-page .ca-seg button.active { background: var(--panel); color: var(--t1); font-weight: 600; box-shadow: 0 1px 2px rgba(16,24,40,.08); }\n\n.ca-page .hero-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; }\n.ca-page .hero-card {\n  background: var(--panel); border: 1px solid var(--line); border-radius: var(--r-card);\n  box-shadow: var(--sh); padding: 16px 16px 13px; display: flex; flex-direction: column;\n  justify-content: space-between; gap: 10px; position: relative; cursor: pointer;\n  transition: border-color .16s, box-shadow .16s, background .16s;\n}\n.ca-page .hero-card:hover { border-color: #C3CCD9; box-shadow: var(--sh-hover); }\n.ca-page .hero-card.active { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(62,99,221,.12); }\n.ca-page .hero-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }\n.ca-page .hero-name { display: inline-flex; align-items: center; gap: 7px; font-size: 13px; font-weight: 600; color: var(--t2); }\n.ca-page .hero-icon { width: 24px; height: 24px; border-radius: 7px; display: grid; place-items: center; flex: none; }\n.ca-page .hero-icon svg { width: 14px; height: 14px; }\n.ca-page .hi-exp { background: var(--blue-w); color: var(--blue-a); }\n.ca-page .hi-clk { background: var(--violet-w); color: var(--violet-t); }\n.ca-page .hi-rec { background: var(--green-w); color: var(--green); }\n.ca-page .hi-eff { background: var(--teal-w); color: var(--teal); }\n.ca-page .delta-pill {\n  display: inline-flex; align-items: center; gap: 3px; padding: 2px 7px; border-radius: 999px;\n  font-size: 11.5px; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap;\n}\n.ca-page .delta-pill.up { background: var(--green-w); color: var(--green); }\n.ca-page .delta-pill.down { background: var(--red-w); color: var(--red); }\n.ca-page .hero-mid { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px; }\n.ca-page .hero-main-num { display: flex; align-items: baseline; gap: 8px; flex-wrap: nowrap; min-width: 0; }\n.ca-page .hero-big { font-size: 28px; font-weight: 700; color: var(--t1); line-height: 1.1; letter-spacing: -0.6px; font-variant-numeric: tabular-nums; }\n.ca-page .hero-unit { font-size: 13px; font-weight: 500; color: var(--t3); margin-left: -4px; }\n.ca-page .hero-paired { font-size: 13px; font-weight: 600; color: var(--t2); background: var(--sunken); padding: 2px 8px; border-radius: 6px; font-variant-numeric: tabular-nums; white-space: nowrap; }\n.ca-page .hero-paired.green { background: var(--green-w); color: var(--green); }\n.ca-page .spark { width: 68px; height: 26px; flex: none; }\n.ca-page .tri-rates { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; width: 100%; }\n.ca-page .tri-item { display: flex; flex-direction: column; gap: 2px; }\n.ca-page .tri-item small { font-size: 11px; color: var(--t3); white-space: nowrap; }\n.ca-page .tri-item b { font-size: 17px; font-weight: 700; font-variant-numeric: tabular-nums; line-height: 1.2; }\n.ca-page .hero-foot {\n  padding-top: 10px; border-top: 1px solid var(--line); display: flex; align-items: center;\n  justify-content: space-between; gap: 6px; font-size: 11.5px; color: var(--t3);\n  font-variant-numeric: tabular-nums; white-space: nowrap;\n}\n.ca-page .hero-foot b { color: var(--t2); font-weight: 600; }\n\n.ca-page .ca-card { background: var(--panel); border: 1px solid var(--line); border-radius: var(--r-card); box-shadow: var(--sh); }\n.ca-page .card-head {\n  padding: 14px 20px 12px; display: flex; align-items: center; justify-content: space-between;\n  gap: 12px; flex-wrap: wrap; border-bottom: 1px solid var(--line);\n}\n.ca-page .card-title { display: flex; align-items: center; gap: 8px; font-size: 14.5px; font-weight: 600; color: var(--t1); margin: 0; }\n.ca-page .card-sub { font-size: 12px; color: var(--t3); font-weight: 400; }\n.ca-page .up-good { color: var(--green-s); font-weight: 600; }\n.ca-page .down-bad { color: var(--red-s); font-weight: 600; }\n\n.ca-page .chart-body { padding: 14px 20px 16px; display: flex; flex-direction: column; gap: 10px; }\n.ca-page .chart-legend { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; font-size: 12px; }\n.ca-page .legend-items { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }\n.ca-page .lg-i { display: inline-flex; align-items: center; gap: 6px; color: var(--t2); }\n.ca-page .lg-line { width: 12px; height: 3px; border-radius: 2px; }\n.ca-page .svg-wrap { width: 100%; height: 210px; position: relative; }\n.ca-page .svg-wrap svg { width: 100%; height: 100%; display: block; overflow: visible; }\n.ca-page .chart-tip {\n  position: absolute; top: 6px; right: 10px; background: rgba(21,25,34,.92); color: #fff;\n  padding: 7px 11px; border-radius: 8px; font-size: 12px; pointer-events: none;\n  display: flex; gap: 12px; font-variant-numeric: tabular-nums; box-shadow: 0 6px 18px rgba(15,23,42,.18);\n}\n\n.ca-page .dim-tabs {\n  display: flex; align-items: center; gap: 6px; flex-wrap: wrap;\n  padding: 11px 20px; background: var(--soft); border-bottom: 1px solid var(--line);\n}\n.ca-page .dim-pill {\n  height: 29px; padding: 0 12px; border-radius: 999px; border: 1px solid var(--line2);\n  background: var(--panel); color: var(--t2); font-size: 12.5px; font-weight: 500;\n  display: inline-flex; align-items: center; gap: 6px; cursor: pointer;\n}\n.ca-page .dim-pill:hover { border-color: #9AA6BA; color: var(--t1); }\n.ca-page .dim-pill.active { background: var(--blue-w); border-color: var(--blue); color: var(--blue-a); font-weight: 600; }\n\n.ca-page .table-toolbar {\n  padding: 10px 20px; display: flex; align-items: center; justify-content: space-between;\n  gap: 12px; flex-wrap: wrap; border-bottom: 1px solid var(--line);\n}\n.ca-page .chip-row { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }\n.ca-page .fchip {\n  height: 26px; padding: 0 10px; border-radius: 999px; border: 1px solid transparent;\n  background: var(--sunken); color: var(--t2); font-size: 12px; display: inline-flex; align-items: center; gap: 5px; cursor: pointer;\n}\n.ca-page .fchip span { color: var(--t3); font-variant-numeric: tabular-nums; }\n.ca-page .fchip.active { background: var(--t1); color: #fff; font-weight: 500; }\n.ca-page .fchip.active span { color: rgba(255,255,255,.75); }\n\n.ca-page .table-wrap { width: 100%; overflow-x: auto; }\n.ca-page table.dt { width: 100%; border-collapse: collapse; font-size: 13px; }\n.ca-page table.dt th {\n  text-align: left; font-weight: 500; color: var(--t3); font-size: 12px;\n  padding: 9px 10px; background: var(--soft); border-bottom: 1px solid var(--line);\n  white-space: nowrap; user-select: none;\n}\n.ca-page table.dt th:first-child, .ca-page table.dt td:first-child { padding-left: 18px; }\n.ca-page table.dt th:last-child, .ca-page table.dt td:last-child { padding-right: 18px; }\n.ca-page table.dt th.sort-col { color: var(--blue-a); font-weight: 600; }\n.ca-page table.dt th.r, .ca-page table.dt td.r { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }\n.ca-page table.dt td { padding: 10px 10px; border-bottom: 1px solid var(--line); vertical-align: middle; }\n.ca-page table.dt tbody tr { transition: background .12s; cursor: pointer; }\n.ca-page table.dt tbody tr:hover { background: var(--sel); }\n.ca-page table.dt tbody tr:last-child td { border-bottom: 0; }\n\n.ca-page .cmp-media-row { display: flex; align-items: center; gap: 10px; min-width: 204px; }\n.ca-page .cmp-thumb {\n  width: 74px; height: 48px; flex: none; border-radius: 7px; border: 1px solid #DFE3EC;\n  background: linear-gradient(180deg, #F7F9FC 0%, #EFF2F8 100%); padding: 3px;\n  display: grid; place-items: center; position: relative; box-shadow: inset 0 1px 0 #fff;\n}\n.ca-page .cmp-thumb > svg { width: 100%; height: 100%; display: block; border-radius: 4px; }\n.ca-page .cmp-thumb-pop {\n  display: none; position: absolute; left: 82px; top: 50%; transform: translateY(-50%);\n  width: 236px; padding: 10px; border-radius: 12px; background: var(--panel);\n  border: 1px solid var(--line2); box-shadow: var(--sh-pop); z-index: 45; pointer-events: none;\n}\n.ca-page .cmp-thumb-pop svg { width: 100%; height: 136px; display: block; border-radius: 7px; background: #F4F6FB; border: 1px solid var(--line); }\n.ca-page .cmp-thumb-pop span { display: block; margin-top: 6px; font-size: 11.5px; color: var(--t2); font-weight: 600; text-align: center; }\n.ca-page .cmp-thumb:hover .cmp-thumb-pop { display: block; }\n.ca-page .cmp-cell { display: flex; flex-direction: column; gap: 2px; min-width: 0; }\n.ca-page .cmp-name-line { display: flex; align-items: center; gap: 5px; font-weight: 600; color: var(--t1); flex-wrap: wrap; }\n.ca-page .cmp-sub { display: flex; align-items: center; gap: 6px; min-width: 0; max-width: 224px; font-size: 11px; color: var(--t3); white-space: nowrap; }\n.ca-page .cmp-id { font-family: var(--mono); font-size: 11px; color: var(--t3); white-space: nowrap; flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }\n.ca-page .cmp-origin { flex: none; }\n.ca-page .cmp-origin::before { content: \'·\'; margin-right: 6px; color: var(--t4); }\n.ca-page .sub-num { display: block; font-size: 11.5px; color: var(--t3); margin-top: 2px; font-weight: 400; }\n\n.ca-page .ca-tag {\n  display: inline-flex; align-items: center; gap: 4px; height: 20px; padding: 0 7px;\n  border-radius: 5px; font-size: 11.5px; font-weight: 500; white-space: nowrap;\n}\n.ca-page .ca-tag.blue { background: var(--blue-w); color: var(--blue-a); }\n.ca-page .ca-tag.violet { background: var(--violet-w); color: var(--violet-t); }\n.ca-page .ca-tag.teal { background: var(--teal-w); color: var(--teal); }\n.ca-page .ca-tag.gray { background: var(--sunken); color: var(--t2); }\n.ca-page .ca-tag.green { background: var(--green-w); color: var(--green); }\n.ca-page .ca-tag.amber { background: var(--amber-w); color: var(--amber); }\n.ca-page .ca-tag.red { background: var(--red-w); color: var(--red); }\n.ca-page .vtag { font-family: var(--mono); font-size: 11px; padding: 0 5px; height: 18px; line-height: 18px; border-radius: 4px; background: var(--blue-w); color: var(--blue-a); }\n\n.ca-page .rate-bar-cell { display: inline-flex; align-items: center; justify-content: flex-end; gap: 6px; min-width: 86px; }\n.ca-page .mini-track { width: 38px; height: 6px; border-radius: 999px; background: var(--sunken); overflow: hidden; flex: none; }\n.ca-page .mini-fill { height: 100%; border-radius: 999px; }\n\n.ca-page .rec-summary { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; }\n.ca-page .rec-card { padding: 16px 18px; }\n.ca-page .rec-card .k { font-size: 12px; color: var(--t3); font-weight: 500; }\n.ca-page .rec-card .v { font-size: 24px; font-weight: 700; margin: 5px 0 3px; font-variant-numeric: tabular-nums; }\n.ca-page .rec-card .d { font-size: 12px; color: var(--t3); }\n.ca-page .payload-preview {\n  font-family: var(--mono); font-size: 11.5px; color: var(--t2); background: var(--sunken);\n  border: 1px solid var(--line); border-radius: 6px; padding: 4px 8px; max-width: 340px;\n  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; display: inline-block; vertical-align: middle;\n}\n.ca-page table.rec-stream td.payload-cell { width: 100%; max-width: 0; min-width: 240px; }\n.ca-page table.rec-stream .payload-preview { display: block; width: fit-content; max-width: 100%; }\n.ca-page table.rec-stream .rec-cmp-name { font-weight: 600; white-space: nowrap; }\n.ca-page table.dt td.empty-row { text-align: center; color: var(--t3); padding: 28px 10px; cursor: default; }\n.ca-page .matrix-cell { display: inline-flex; align-items: center; gap: 7px; font-variant-numeric: tabular-nums; cursor: pointer; }\n.ca-page .matrix-cell input { accent-color: var(--blue); cursor: pointer; }\n\n.ca-page .drawer-backdrop {\n  position: fixed; inset: 0; background: rgba(15, 23, 42, 0.32);\n  z-index: 60; display: flex; justify-content: flex-end;\n}\n.ca-page .ca-drawer {\n  width: 600px; max-width: 94vw; height: 100vh; background: var(--panel);\n  display: flex; flex-direction: column; box-shadow: -12px 0 36px rgba(15,23,42,.16);\n}\n.ca-page .drawer-head {\n  padding: 16px 22px 14px; border-bottom: 1px solid var(--line);\n  display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;\n}\n.ca-page .drawer-head h2 { margin: 0; font-size: 16px; font-weight: 600; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }\n.ca-page .drawer-meta { margin-top: 6px; display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }\n.ca-page .drawer-body { flex: 1; overflow-y: auto; padding: 18px 22px 28px; display: flex; flex-direction: column; gap: 18px; }\n.ca-page .drawer-foot {\n  padding: 12px 22px; border-top: 1px solid var(--line);\n  display: flex; align-items: center; justify-content: space-between; gap: 10px; background: var(--soft);\n}\n.ca-page .d-sec { display: flex; flex-direction: column; gap: 10px; }\n.ca-page .d-sec h3 { margin: 0; font-size: 14px; font-weight: 600; color: var(--t1); display: flex; align-items: center; justify-content: space-between; }\n.ca-page .slot-list { display: flex; flex-direction: column; gap: 8px; }\n.ca-page .slot-item {\n  padding: 10px 12px; border: 1px solid var(--line); border-radius: 10px; background: var(--soft);\n  display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) auto; align-items: center; gap: 12px;\n}\n.ca-page .code-block {\n  margin: 0; padding: 12px 14px; border-radius: 10px; background: #F6F8FA; color: #1F2937; border: 1px solid #E3E7ED; font: 12px/1.6 var(--mono); overflow-x: auto; white-space: pre-wrap;\n}\n.ca-page .def-card {\n  padding: 12px 14px; border: 1px solid var(--line); border-radius: 10px; background: var(--soft);\n  display: flex; flex-direction: column; gap: 5px;\n}\n.ca-page .def-card b { font-size: 13px; color: var(--t1); display: flex; align-items: center; justify-content: space-between; }\n.ca-page .def-formula { font-family: var(--mono); font-size: 11.5px; color: var(--blue-a); background: var(--blue-w); padding: 4px 8px; border-radius: 6px; width: fit-content; }\n.ca-page .def-desc { font-size: 12.5px; color: var(--t2); margin: 0; line-height: 1.6; }\n.ca-page .def-desc code, .ca-page .def-list code, .ca-page .ev-table code { font-family: var(--mono); font-size: 11.5px; color: var(--blue-a); background: var(--blue-w); padding: 1px 5px; border-radius: 4px; white-space: nowrap; }\n.ca-page .def-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 7px; }\n.ca-page .def-list li { display: grid; grid-template-columns: 64px minmax(0, 1fr); gap: 10px; font-size: 12.5px; line-height: 1.6; color: var(--t2); }\n.ca-page .def-list li > b { display: block; font-size: 12.5px; font-weight: 600; color: var(--t1); }\n.ca-page table.dt.plain { border: 1px solid var(--line); border-radius: 10px; border-collapse: separate; border-spacing: 0; overflow: hidden; font-size: 12.5px; }\n.ca-page table.dt.plain tbody tr { cursor: default; }\n.ca-page table.dt.plain tbody tr:hover { background: transparent; }\n.ca-page table.dt.plain th, .ca-page table.dt.plain td { padding: 8px 10px; vertical-align: top; line-height: 1.55; }\n.ca-page table.dt.plain th:first-child, .ca-page table.dt.plain td:first-child { padding-left: 12px; white-space: nowrap; }\n.ca-page table.dt.plain th:last-child, .ca-page table.dt.plain td:last-child { padding-right: 12px; }\n.ca-page table.dt.plain td { color: var(--t2); }\n.ca-page table.dt.plain td:first-child { color: var(--t1); font-weight: 600; }\n\n@media (max-width: 1220px) {\n  .ca-page .hero-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }\n}\n';
const TEMPLATE_HTML = '\n\n\n    <!-- ==================== TAB 1: 组件多维分析 ==================== -->\n    <main class="content" id="panel-report">\n      <div class="content-inner">\n        <!-- 全局筛选器 -->\n        <section class="filter-bar" aria-label="维度筛选">\n          <div class="filter-group">\n            <label class="filter-item">\n              <span class="filter-label">形态</span>\n              <select class="ca-in" id="f-kind">\n                <option value="all" selected>全部形态</option>\n                <option value="组合组件">组合组件</option>\n                <option value="单组件">单组件</option>\n              </select>\n            </label>\n            <label class="filter-item">\n              <span class="filter-label">监测画像</span>\n              <select class="ca-in" id="f-profile">\n                <option value="all" selected>全部画像</option>\n                <option value="recovery">看回收</option>\n                <option value="click_only">仅看点击</option>\n                <option value="display_only">纯展示</option>\n              </select>\n            </label>\n          </div>\n\n          <div class="ca-seg" id="f-days" role="group" aria-label="时间范围">\n            <button type="button" data-days="7">近 7 天</button>\n            <button type="button" data-days="14">近 14 天</button>\n            <button type="button" data-days="30" class="active">近 30 天</button>\n            <button type="button" data-days="90">近 90 天</button>\n          </div>\n        </section>\n\n        <!-- ==================== 头部四张指标卡（有效曝光量 · 组件点击率 · 数据回收率 · 渲染与动作质量） ==================== -->\n        <section class="hero-kpis" aria-label="头部核心指标">\n          <!-- 1. 有效曝光量 -->\n          <div class="hero-card active" data-metric="exp" title="卡片可见面积 ≥ 50% 且停留 ≥ 1 秒的组件实例数">\n            <div class="hero-top">\n              <span class="hero-name">\n                <span class="hero-icon hi-exp">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>\n                </span>\n                有效曝光量\n              </span>\n              <span class="delta-pill up" id="kpi-exp-d">▲ 24.6%</span>\n            </div>\n            <div class="hero-mid">\n              <div class="hero-main-num">\n                <span class="hero-big" id="kpi-exp">28,620</span>\n                <span class="hero-unit">次</span>\n              </div>\n              <svg class="spark" viewBox="0 0 68 26" aria-hidden="true">\n                <polyline fill="none" stroke="#3E63DD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="2,21 13,19 24,16 35,17 46,11 57,7 66,4"/>\n              </svg>\n            </div>\n            <div class="hero-foot">\n              <span>渲染请求 <b id="kpi-invoke">29,040</b></span>\n              <span>曝光成功率 <b id="kpi-exp-rate">98.6%</b></span>\n            </div>\n          </div>\n\n          <!-- 2. 组件点击率（纯展示组件不进分母） -->\n          <div class="hero-card" data-metric="ctr" title="有首次交互的实例数 ÷ 需点击组件的有效曝光量，纯展示组件不进分母">\n            <div class="hero-top">\n              <span class="hero-name">\n                <span class="hero-icon hi-clk">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 9V5a3 3 0 0 0-6 0v8l-2.6-1.7a1.7 1.7 0 0 0-2.4 2.3L7.5 21h9a2.5 2.5 0 0 0 2.5-2.5v-6a2.5 2.5 0 0 0-2.5-2.5H14z"/></svg>\n                </span>\n                组件点击率\n              </span>\n              <span class="delta-pill up" id="kpi-ctr-d">▲ 3.4 pt</span>\n            </div>\n            <div class="hero-mid">\n              <div class="hero-main-num">\n                <span class="hero-big" id="kpi-ctr">64.9%</span>\n                <span class="hero-paired" id="kpi-clk-cnt">16,375 次</span>\n              </div>\n            </div>\n            <div class="hero-foot">\n              <span>纯展示不计</span>\n              <span>需点击组件曝光 <b id="kpi-click-denom">25,220</b></span>\n            </div>\n          </div>\n\n          <!-- 3. 数据回收率（只算采集类组件） -->\n          <div class="hero-card" data-metric="rec" title="已提交且回传成功的实例数 ÷ 采集类组件的有效曝光量">\n            <div class="hero-top">\n              <span class="hero-name">\n                <span class="hero-icon hi-rec">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>\n                </span>\n                数据回收率\n              </span>\n              <span class="delta-pill up" id="kpi-rec-d">▲ 4.8 pt</span>\n            </div>\n            <div class="hero-mid">\n              <div class="hero-main-num">\n                <span class="hero-big" id="kpi-rec-rate">66.0%</span>\n              </div>\n              <svg class="spark" viewBox="0 0 68 26" aria-hidden="true">\n                <polyline fill="none" stroke="#12875A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="2,22 13,19 24,17 35,18 46,12 57,8 66,5"/>\n              </svg>\n            </div>\n            <div class="hero-foot">\n              <span>回收 <b id="kpi-rec-cnt">12,186</b> 条</span>\n              <span>采集类组件曝光 <b id="kpi-rec-denom">18,460</b></span>\n            </div>\n          </div>\n\n          <!-- 4. 填参失败率 / 渲染降级率 / 动作成功率 -->\n          <div class="hero-card" data-metric="err" title="组件包收到调用时的参数校验失败率、渲染降级率，以及接入方回报的动作成功率">\n            <div class="hero-top">\n              <span class="hero-name">\n                <span class="hero-icon" style="background:var(--amber-w);color:var(--amber)">\n                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>\n                </span>\n                渲染与动作质量\n              </span>\n              <span class="ca-tag green" id="kpi-health">健康</span>\n            </div>\n            <div class="hero-mid">\n              <div class="tri-rates">\n                <div class="tri-item">\n                  <small>填参失败</small>\n                  <b id="kpi-schema-err">0.9%</b>\n                </div>\n                <div class="tri-item">\n                  <small>渲染降级</small>\n                  <b id="kpi-fallback">0.5%</b>\n                </div>\n                <div class="tri-item">\n                  <small>API 成功</small>\n                  <b style="color:var(--green)" id="kpi-api-ok">99.2%</b>\n                </div>\n              </div>\n            </div>\n            <div class="hero-foot">\n              <span>降级兜底 <b id="kpi-fb-cnt">150</b> 次</span>\n              <span>动作 API 调用 <b id="kpi-api-cnt">4,754</b> 次</span>\n            </div>\n          </div>\n        </section>\n\n        <!-- 第二区：曝光 · 点击 · 回收趋势图 -->\n        <section class="ca-card" aria-label="曝光点击与数据回收趋势">\n          <div class="card-head">\n            <h2 class="card-title">曝光、点击与数据回收趋势</h2>\n            <div class="ca-seg" id="chart-granularity">\n              <button type="button" class="active" data-gran="day">按日</button>\n              <button type="button" data-gran="week">按周</button>\n            </div>\n          </div>\n          <div class="chart-body">\n            <div class="chart-legend">\n              <div class="legend-items">\n                <span class="lg-i"><i class="lg-line" style="background:#DCE4FA;height:8px;border-radius:2px"></i>有效曝光量</span>\n                <span class="lg-i"><i class="lg-line" style="background:#6E4BD8"></i>组件点击量</span>\n                <span class="lg-i"><i class="lg-line" style="background:#12875A"></i>数据回收量</span>\n                <span class="lg-i"><i class="lg-line" style="border-top:2px dashed #3E63DD;height:0"></i>数据回收率 (%)</span>\n              </div>\n            </div>\n            <div class="svg-wrap" style="height:210px">\n              <div class="chart-tip" id="chart-tip">\n                <span>12-08</span>\n                <span>曝光 <b>742</b></span>\n                <span style="color:#C4B5FD">点击 <b>586</b> (79.0%)</span>\n                <span style="color:#6EE7B7">回收 <b>495</b> (66.7%)</span>\n              </div>\n              <svg id="trend-svg" viewBox="0 0 1160 210" preserveAspectRatio="none" aria-label="趋势图"></svg>\n            </div>\n          </div>\n        </section>\n\n        <!-- 第三区：多维分析明细 -->\n        <section class="ca-card" aria-label="多维交叉分析">\n          <div class="card-head">\n            <h2 class="card-title">多维分析明细</h2>\n            <div style="display:flex;align-items:center;gap:8px">\n              <input type="search" class="ca-in" id="cmp-search" placeholder="搜索组件名称或 ID" style="width:196px;height:30px;font-size:12.5px">\n              <button type="button" class="ca-btn sm" onclick="showToast(\'已导出当前维度 CSV\')">导出明细</button>\n            </div>\n          </div>\n\n          <div class="dim-tabs" id="dim-switcher" role="tablist">\n            <button type="button" class="dim-pill active" data-dim="component">按组件</button>\n            <button type="button" class="dim-pill" data-dim="kind_source">按形态与来源</button>\n            <button type="button" class="dim-pill" data-dim="model">按回答模型</button>\n          </div>\n\n          <div class="table-toolbar" id="cmp-cat-toolbar">\n            <div class="chip-row" id="cat-chips"></div>\n            <span style="font-size:12px;color:var(--t3)" id="sort-indicator">当前按「有效曝光量」降序 · 指标卡可切换排序</span>\n          </div>\n\n          <div class="table-wrap">\n            <table class="dt" id="multi-dim-table">\n              <thead id="md-thead"></thead>\n              <tbody id="md-tbody"></tbody>\n            </table>\n          </div>\n        </section>\n      </div>\n    </main>\n\n    <!-- ==================== TAB 2: 数据回收明细 ==================== -->\n    <main class="content" id="panel-recovery" hidden>\n      <div class="content-inner">\n        <section class="rec-summary">\n          <div class="ca-card rec-card">\n            <div class="k">累计回收数据条数</div>\n            <div class="v" id="rec-sum-cnt">12,186</div>\n            <div class="d"><span id="rec-sum-range">近 30 天</span> · 较上期 <span class="up-good">▲ 29.4%</span> · 涉及 <span id="rec-sum-cmp">10</span> 个组件</div>\n          </div>\n          <div class="ca-card rec-card">\n            <div class="k">整体数据回收率</div>\n            <div class="v" style="color:var(--green)" id="rec-sum-rate">66.0%</div>\n            <div class="d">较上期 <span class="up-good">▲ 4.8 pt</span> · 点击转回收 <span id="rec-sum-c2r">86.5%</span></div>\n          </div>\n          <div class="ca-card rec-card">\n            <div class="k">字段平均填充完整度</div>\n            <div class="v" id="rec-sum-fill">92.1%</div>\n            <div class="d">必填项 100% · 选填项填充率 68.2%</div>\n          </div>\n        </section>\n\n        <section class="ca-card">\n          <div class="card-head">\n            <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">\n              <div class="ca-seg" id="rec-view-mode">\n                <button type="button" class="active" data-rmode="stream">回收载荷明细</button>\n                <button type="button" data-rmode="matrix">按组件批量导出</button>\n              </div>\n              <span class="card-sub">敏感字段默认脱敏展示</span>\n            </div>\n            <div style="display:flex;align-items:center;gap:8px">\n              <select class="ca-in" id="rec-export-fmt" style="height:30px;font-size:12.5px">\n                <option value="CSV">CSV</option>\n                <option value="JSON">JSON</option>\n              </select>\n              <button type="button" class="ca-btn sm primary" onclick="showToast(\'已导出所选回收数据\')">导出所选数据</button>\n            </div>\n          </div>\n\n          <div id="rec-stream-view">\n            <div class="table-toolbar">\n              <div class="filter-group">\n                <select class="ca-in" id="rec-filter-cmp" style="height:30px;font-size:12.5px">\n                  <option value="all">全部组件</option>\n                  <option value="ClarifyCard">需求澄清卡 (ClarifyCard)</option>\n                  <option value="biz.order_refund_confirm">退订与退款确认卡</option>\n                  <option value="PlanSelectCard">方案比选卡 (PlanSelectCard)</option>\n                  <option value="RatingFeedbackCard">满意度评价卡</option>\n                </select>\n              </div>\n            </div>\n            <div class="table-wrap">\n              <table class="dt rec-stream">\n                <thead>\n                  <tr>\n                    <th>回收时间</th>\n                    <th>组件 / 实例 ID</th>\n                    <th>触发动作</th>\n                    <th>回收内容（JSON）</th>\n                    <th class="r">字段完整度</th>\n                    <th>操作</th>\n                  </tr>\n                </thead>\n                <tbody id="rec-stream-tbody"></tbody>\n              </table>\n            </div>\n          </div>\n\n          <div id="rec-matrix-view" hidden>\n            <div class="table-toolbar">\n              <span style="font-size:12.5px;color:var(--t2)" id="rec-batch-scope">导出范围：当前产品 · 近 30 天</span>\n              <span style="font-size:12.5px;font-weight:600;color:var(--blue-a)" id="rec-batch-summary">已选 10 个组件 · 12,186 条</span>\n            </div>\n            <div class="table-wrap">\n              <table class="dt">\n                <thead>\n                  <tr>\n                    <th>组件预览与名称</th>\n                    <th>来源 · 形态</th>\n                    <th class="r">字段平均完整度</th>\n                    <th class="r">可导出回收条数</th>\n                  </tr>\n                </thead>\n                <tbody id="rec-matrix-tbody"></tbody>\n              </table>\n            </div>\n          </div>\n        </section>\n      </div>\n    </main>\n\n    <!-- ==================== TAB 3: 调用抽检 ==================== -->\n    <main class="content" id="panel-quality" hidden>\n      <div class="content-inner">\n        <section class="ca-card">\n          <div class="card-head">\n            <div>\n              <h2 class="card-title">组件调用抽检</h2>\n              <span class="card-sub">核验模型选卡准确性与参数校验结果</span>\n            </div>\n            <span class="ca-tag green">触发准确率 91.7% (已标 180 条)</span>\n          </div>\n          <div class="table-wrap">\n            <table class="dt">\n              <thead>\n                <tr>\n                  <th>时间</th>\n                  <th>用户问题</th>\n                  <th>调用组件 · 模型</th>\n                  <th>校验状态</th>\n                  <th>结果</th>\n                  <th>标注</th>\n                </tr>\n              </thead>\n              <tbody id="audit-tbody"></tbody>\n            </table>\n          </div>\n        </section>\n      </div>\n    </main>\n\n<!-- 右侧抽屉 1：单组件下钻详情 -->\n<div class="drawer-backdrop" id="cmp-drawer-backdrop" hidden>\n  <aside class="ca-drawer" role="dialog" aria-modal="true" aria-labelledby="cmp-drawer-title">\n    <div class="drawer-head">\n      <div>\n        <h2 id="cmp-drawer-title">需求澄清卡 <span class="vtag">v1.2.0</span></h2>\n        <div class="drawer-meta" id="cmp-drawer-meta"></div>\n      </div>\n      <button type="button" class="ca-x" aria-label="关闭" onclick="closeDrawers()">×</button>\n    </div>\n    <div class="drawer-body" id="cmp-drawer-body"></div>\n    <div class="drawer-foot">\n      <span style="font-size:12px;color:var(--t3)" id="cmp-drawer-note">近 30 天 · 按曝光日期归因</span>\n      <div style="display:flex;gap:8px">\n        <button type="button" class="ca-btn sm" onclick="switchTopTab(\'recovery\');closeDrawers();">查看回收明细</button>\n        <button type="button" class="ca-btn sm primary" onclick="showToast(\'已打开组件编辑页\')">编辑组件</button>\n      </div>\n    </div>\n  </aside>\n</div>\n\n<!-- 右侧抽屉 2：统计口径 -->\n<div class="drawer-backdrop" id="defs-drawer-backdrop" hidden>\n  <aside class="ca-drawer" role="dialog" aria-modal="true" aria-labelledby="defs-title">\n    <div class="drawer-head">\n      <div>\n        <h2 id="defs-title">统计口径</h2>\n        <div class="drawer-meta">\n          <span class="ca-tag blue">按曝光日期归因</span>\n          <span class="ca-tag gray">工作区时区 UTC+8</span>\n          <span class="ca-tag green">比例对比看百分点 (pt)</span>\n        </div>\n      </div>\n      <button type="button" class="ca-x" aria-label="关闭" onclick="closeDrawers()">×</button>\n    </div>\n    <div class="drawer-body">\n      <div class="d-sec">\n        <h3>监测事件</h3>\n        <table class="dt plain ev-table">\n          <thead>\n            <tr><th>事件</th><th>事件名</th><th>记录时机</th><th>额外字段</th></tr>\n          </thead>\n          <tbody>\n            <tr><td>渲染</td><td><code>card_render</code></td><td>组件包收到组件调用</td><td>参数校验是否通过、是否降级</td></tr>\n            <tr><td>曝光</td><td><code>card_shown</code></td><td>卡片可见面积 ≥ 50% 且停留 ≥ 1 秒</td><td>—</td></tr>\n            <tr><td>首次交互</td><td><code>card_interact</code></td><td>第一次点选或输入</td><td>字段名</td></tr>\n            <tr><td>提交</td><td><code>card_submit</code></td><td>点主按钮</td><td>提交的字段名（不含值）</td></tr>\n            <tr><td>跳过</td><td><code>card_skip</code></td><td>点次按钮</td><td>—</td></tr>\n            <tr><td>修改</td><td><code>card_edit</code></td><td>提交后再次修改</td><td>改了哪些字段</td></tr>\n            <tr><td>动作结果</td><td><code>card_action_result</code></td><td>接入方回报动作执行结果</td><td>动作标识、状态码</td></tr>\n          </tbody>\n        </table>\n        <p class="def-desc">通用字段：事件 ID、时间、组件 ID、版本、产品 ID、对话 ID、调用记录 ID、回答模型、来源（正式 / 测试）。</p>\n      </div>\n\n      <div class="d-sec">\n        <h3>指标口径</h3>\n        <div class="def-card">\n          <b><span>1. 有效曝光量与渲染请求</span><span class="ca-tag blue">规模基数</span></b>\n          <div class="def-formula">有效曝光量 = card_shown 的实例数</div>\n          <div class="def-formula">渲染请求 = card_render 的次数</div>\n          <p class="def-desc">卡片可见面积 ≥ 50% 且停留 ≥ 1 秒才记 <code>card_shown</code>，同一个卡片实例只算一次。渲染请求是组件包收到的组件调用次数。曝光成功率 = 有效曝光量 ÷ 渲染请求。</p>\n        </div>\n        <div class="def-card">\n          <b><span>2. 组件点击率</span><span class="ca-tag violet">纯展示组件不计</span></b>\n          <div class="def-formula">组件点击率 = 有 card_interact 的实例数 ÷ 需点击组件的有效曝光量 × 100%</div>\n          <p class="def-desc">需点击组件指监测画像为「看回收」或「仅看点击」的组件。纯展示组件不算点击率，曝光量也不进分母。</p>\n        </div>\n        <div class="def-card">\n          <b><span>3. 数据回收率</span><span class="ca-tag green">仅计采集类组件</span></b>\n          <div class="def-formula">数据回收率 = 有 card_submit 且回传成功的实例数 ÷ 采集类组件的有效曝光量 × 100%</div>\n          <p class="def-desc">采集类组件指监测画像为「看回收」的组件。「仅看点击」的组件没有回传字段，不进分母。点击转回收 = 回收实例数 ÷ 有 <code>card_interact</code> 的实例数。</p>\n        </div>\n        <div class="def-card">\n          <b><span>4. 填参失败率与渲染降级率</span><span class="ca-tag amber">渲染质量</span></b>\n          <div class="def-formula">填参失败率 = 参数校验未通过的 card_render 数 ÷ card_render 总数</div>\n          <div class="def-formula">渲染降级率 = 发生降级的 card_render 数 ÷ card_render 总数</div>\n          <p class="def-desc">两项都取自 <code>card_render</code> 记录的校验结果。</p>\n        </div>\n        <div class="def-card">\n          <b><span>5. 动作成功率</span><span class="ca-tag amber">动作质量</span></b>\n          <div class="def-formula">动作成功率 = 状态码为 2xx 的 card_action_result 数 ÷ card_action_result 总数</div>\n          <p class="def-desc">接入方回报动作执行结果时记录，对应表格的「API 成功」列。没有绑定动作的组件显示「—」。</p>\n        </div>\n        <div class="def-card">\n          <b><span>6. 行内告警标签</span></b>\n          <ul class="def-list">\n            <li><b>填参告警</b><span>填参失败率 ≥ 3%</span></li>\n            <li><b>高放弃</b><span>有 <code>card_interact</code>、但没有 <code>card_submit</code> 也没有 <code>card_skip</code> 的实例数 ÷ 有 <code>card_interact</code> 的实例数 ≥ 20%</span></li>\n            <li><b>高跳过</b><span>有 <code>card_skip</code> 的实例数 ÷ 有 <code>card_interact</code> 的实例数 ≥ 20%</span></li>\n          </ul>\n        </div>\n      </div>\n\n      <div class="d-sec">\n        <h3>监测画像</h3>\n        <div class="def-card">\n          <p class="def-desc">监测画像由组件的动作配置自动得出，无需手动设置。</p>\n          <ul class="def-list">\n            <li><b>纯展示</b><span>没有动作。只看有效曝光量</span></li>\n            <li><b>仅看点击</b><span>有动作，没有回传字段。看有效曝光量和点击率</span></li>\n            <li><b>看回收</b><span>有回传字段。看有效曝光量、点击率和数据回收率</span></li>\n          </ul>\n        </div>\n      </div>\n\n      <div class="d-sec">\n        <h3>回传数据</h3>\n        <div class="def-card">\n          <p class="def-desc">提交的值不进埋点，走回传通道整块存 JSON，只展示和导出，不按内容统计。<code>card_submit</code> 只记提交了哪些字段，不记值。</p>\n          <div class="def-formula">字段完整度 = 已填写的回传字段数 ÷ 组件声明的回传字段数</div>\n          <p class="def-desc">字段完整度只看组件声明的回传字段有没有填写。敏感字段在明细和载荷里默认脱敏展示。</p>\n        </div>\n      </div>\n\n      <div class="d-sec">\n        <h3>时间归属与对比</h3>\n        <div class="def-card">\n          <ul class="def-list">\n            <li><b>跨天归因</b><span>点击率和回收率按卡片曝光日期归因，跨天提交不会让单日回收率超过 100%；数据回收明细按提交时间排序和导出</span></li>\n            <li><b>较上期</b><span>与紧邻的前一段等长时间对比；次数看增减百分比（%），比例看相差百分点（pt）</span></li>\n            <li><b>测试流量</b><span>来源为「测试」的事件（预览对话、调试时触发）不计入报表</span></li>\n          </ul>\n        </div>\n      </div>\n    </div>\n    <div class="drawer-foot">\n      <span style="font-size:12px;color:var(--t3)">来源为「测试」的事件不计入报表</span>\n      <button type="button" class="ca-btn sm primary" onclick="closeDrawers()">知道了</button>\n    </div>\n  </aside>\n</div>\n\n';

function ensureStyles() {
  if (!document.getElementById(STYLE_ID)) {
    const st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent = CSS_TEXT;
    document.head.appendChild(st);
  }
}

export async function effect(root, params = []) {
  ensureStyles();
  const pageEl = el('div.page.ca-page');

  const btnDefs = el('button.btn', { id: 'btn-open-defs', type: 'button' }, [I('info'), '统计口径']);
  const btnExport = el('button.btn.p', { id: 'btn-export-report', type: 'button' }, [I('export'), '导出数据']);
  const pheadEl = head('智能组件分析', null, [btnDefs, btnExport], null, null, productBar());

  const tabBarEl = el('div.lib-tabsticky', {}, [
    el('div.tabs', { role: 'tablist', 'aria-label': '组件分析视图' }, [
      el('button.on', { type: 'button', 'data-top-tab': 'report', role: 'tab', 'aria-selected': 'true' }, '组件多维分析'),
      el('button', { type: 'button', 'data-top-tab': 'recovery', role: 'tab', 'aria-selected': 'false' }, [
        '数据回收明细', el('span.tab-cnt', { id: 'badge-rec-cnt' }, '12,186')
      ])
    ])
  ]);

  const bodyWrap = el('div.ca-body-wrap');
  bodyWrap.innerHTML = TEMPLATE_HTML;

  pageEl.append(pheadEl, tabBarEl, bodyWrap);
  clear(root, pageEl);
  // 2026-12-10 用户定：时间范围放到页签行右侧
  { const days = pageEl.querySelector('#f-days'); if (days) { tabBarEl.classList.add('ca-tabrow'); tabBarEl.append(days); } }

  const byId = id => pageEl.querySelector('#' + id) || document.getElementById(id);
  const qsa = sel => pageEl.querySelectorAll(sel);

  function switchTopTab(key) {
    qsa('[data-top-tab]').forEach(b => {
      const on = b.dataset.topTab === key;
      b.classList.toggle('on', on);
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on);
    });
    byId('panel-report').hidden = key !== 'report';
    byId('panel-recovery').hidden = key !== 'recovery';
    byId('panel-quality').hidden = key !== 'quality';
  }
  window.switchTopTab = switchTopTab;
  window.showToast = msg => toast(msg);


  // ==================== 数据模型 ====================
  // 所有指标都能从监测事件直接算出：
  //   exp    有效曝光（card_shown 的实例数）
  //   ctr    点击率 %（有 card_interact 的实例 ÷ 有效曝光）
  //   recCnt 回收条数（有 card_submit 且回传成功的实例数），只有「看回收」的组件有
  //   api    动作成功率 %（card_action_result），只有绑定了动作接口的组件有
  //   fill   字段完整度 %（已填写的回传字段 ÷ 组件声明的回传字段），缺省 93.0
  // cat 是组件类型：展示 / 选择 / 填写 / 确认；profile 是监测画像，缺省为 recovery（看回收）。
  const COMPONENTS = [
    {
      id: 'ClarifyCard', name: '需求澄清卡', kind: '组合组件', origin: '内置', cat: '选择', ver: 'v1.2.0',
      exp: 3840, ctr: 83.8, recCnt: 2865, deltaRec: '+5.4 pt',
      slots: [
        { name: 'Body.DimensionOptions (多维选项槽)', action: 'select_option', share: '96.2%', avgTime: '2.8s' },
        { name: 'Body.CustomNoteInput (补充说明输入槽)', action: 'input_note', share: '31.5%', avgTime: '9.4s' },
        { name: 'Footer.PrimarySubmit (确认提交按钮)', action: 'submit_clarify', role: 'submit', avgTime: '5.1s' },
        { name: 'Footer.SkipButton (跳过按钮)', action: 'skip_clarify', role: 'skip', share: '7.3%', avgTime: '3.2s' }
      ]
    },
    {
      id: 'QuickReplyCard', name: '快捷追问卡', kind: '组合组件', origin: '内置', cat: '选择', ver: 'v1.1.0',
      exp: 2950, ctr: 81.4, recCnt: 2248, deltaRec: '+3.8 pt'
    },
    {
      id: 'biz.order_refund_confirm', name: '退订与退款确认卡', kind: '组合组件', origin: '基于内置', cat: '确认', ver: 'v2.0.1',
      exp: 2180, ctr: 88.5, recCnt: 1731, api: 99.2, deltaRec: '+6.2 pt',
      slots: [
        { name: 'Body.RefundReasonSelect (退款原因选择槽)', action: 'pick_reason', share: '94.1%', avgTime: '3.6s' },
        { name: 'Footer.ConfirmRefundBtn (确认申请退款 · API)', action: 'apply_refund', role: 'submit', avgTime: '6.2s' },
        { name: 'Footer.CancelBtn (暂不退订)', action: 'cancel_refund', role: 'skip', share: '8.4%', avgTime: '4.0s' }
      ]
    },
    {
      id: 'ActionConfirmCard', name: '操作确认卡', kind: '组合组件', origin: '内置', cat: '确认', ver: 'v1.0.0',
      exp: 1890, ctr: 82.0, recCnt: 1351, api: 99.2, deltaRec: '+2.9 pt'
    },
    {
      id: 'PlanSelectCard', name: '方案比选卡', kind: '组合组件', origin: '内置', cat: '选择', ver: 'v1.1.0',
      exp: 1540, ctr: 74.2, recCnt: 902, deltaRec: '-11.2 pt', warn: '填参告警'
    },
    {
      id: 'InfoCollectCard', name: '结构化信息采集卡', kind: '组合组件', origin: '内置', cat: '填写', ver: 'v1.3.0',
      exp: 1460, ctr: 71.5, recCnt: 815, fill: 85.2, deltaRec: '+4.1 pt'
    },
    {
      id: 'RatingFeedbackCard', name: '满意度评价卡', kind: '组合组件', origin: '内置', cat: '填写', ver: 'v1.0.0',
      exp: 1380, ctr: 66.4, recCnt: 814, deltaRec: '+7.5 pt'
    },
    {
      id: 'Prompts', name: '提示集快捷选项', kind: '单组件', origin: '内置', cat: '选择', ver: 'v2.1.0',
      exp: 1240, ctr: 46.8, recCnt: 580, deltaRec: '+1.2 pt',
      slots: [
        { name: 'Items (提示项)', action: 'select_prompt', role: 'submit', avgTime: '4.2s' }
      ]
    },
    {
      id: 'SlotBookingCard', name: '时段预约卡', kind: '组合组件', origin: '内置', cat: '选择', ver: 'v1.0.2',
      exp: 1120, ctr: 63.8, recCnt: 550, api: 99.2, deltaRec: '-3.6 pt', warn: '高跳过',
      slots: [
        { name: 'Body.SlotGrid (时段选择槽)', action: 'pick_slot', share: '95.8%', avgTime: '4.6s' },
        { name: 'Footer.ConfirmBookingBtn (确认预约 · API)', action: 'confirm_booking', role: 'submit', avgTime: '6.8s' },
        { name: 'Footer.SkipButton (暂不预约)', action: 'skip_booking', role: 'skip', share: '21.4%', avgTime: '3.5s' }
      ]
    },
    {
      id: 'biz.aftersale_collect_card', name: '售后申请采集卡', kind: '组合组件', origin: '基于内置', cat: '填写', ver: 'v1.1.0',
      exp: 860, ctr: 68.2, recCnt: 330, fill: 78.4, deltaRec: '-8.4 pt', warn: '高放弃'
    },
    {
      id: 'biz.order_detail_card', name: '订单详情追踪卡', kind: '组合组件', origin: '基于内置', cat: '展示', ver: 'v1.4.0',
      exp: 2640, ctr: 42.5, api: 99.4, deltaRec: '+2.4 pt', profile: 'click_only',
      slots: [
        { name: 'Footer.TraceBtn (查询物流 · API)', action: 'query_logistics_trace', share: '100.0%', avgTime: '5.4s' }
      ]
    },
    {
      id: 'Sources', name: '来源引用角标', kind: '单组件', origin: '内置', cat: '展示', ver: 'v2.1.0',
      exp: 4120, ctr: 28.4, deltaRec: '+1.8 pt', profile: 'click_only',
      slots: [
        { name: 'Badge (来源角标)', action: 'open_source', share: '100.0%', avgTime: '6.3s' }
      ]
    },
    {
      id: 'MetricGroupCard', name: '核心指标展示卡', kind: '组合组件', origin: '内置', cat: '展示', ver: 'v1.0.0',
      exp: 1960, ctr: null, deltaRec: '+1.5 pt', profile: 'display_only'
    },
    {
      id: 'ProgressTrackerCard', name: '进度状态追踪卡', kind: '组合组件', origin: '内置', cat: '展示', ver: 'v1.1.0',
      exp: 1440, ctr: null, deltaRec: '+2.0 pt', profile: 'display_only'
    }
  ];

  const CATS = ['展示', '选择', '填写', '确认'];

  const PROFILES = {
    recovery: { label: '看回收', tone: 'blue', tip: '有回传字段：看有效曝光量、点击率和数据回收率' },
    click_only: { label: '仅看点击', tone: 'teal', tip: '有动作、没有回传字段：看有效曝光量和点击率' },
    display_only: { label: '纯展示', tone: 'gray', tip: '没有动作：只看有效曝光量' }
  };

  // 「按形态与来源」的分组，数值由 COMPONENTS 汇总得出
  const KIND_SOURCE_GROUPS = [
    { origin: '内置', kind: '组合组件', tone: 'blue', delta: '+5.2 pt' },
    { origin: '基于内置', kind: '组合组件', tone: 'violet', delta: '+4.6 pt' },
    { origin: '内置', kind: '单组件', tone: 'gray', delta: '+1.2 pt' }
  ];

  // 「按回答模型」：share 是各模型承接的调用占比，其余是相对全局水平的权重，
  // 各模型的次数由当前合计按权重拆分，加起来等于指标卡上的合计
  const ANSWER_MODELS = [
    { name: 'DeepSeek V4 Pro', policy: '专家模式', share: 0.559, trigger: '94.8%', errW: 0.5, fbW: 0.6, clkW: 1.03, recW: 1.04 },
    { name: 'Qwen3.7 Max', policy: '均衡模式', share: 0.277, trigger: '92.5%', errW: 1.0, fbW: 1.0, clkW: 1.00, recW: 1.00 },
    { name: 'Llama 3.1 8B', policy: '省钱模式', share: 0.164, trigger: '82.4%', errW: 5.0, fbW: 2.6, clkW: 0.89, recW: 0.83 }
  ];

  // 回传数据整块存 JSON，只展示和导出
  const RECOVERED_STREAM = [
    {
      time: '12-08 23:28:49', insId: 'ins_9949e', cmpId: 'ClarifyCard', cmpName: '需求澄清卡', ver: 'v1.2.0',
      action: 'submit_clarify', fill: '2 / 3 (67%)',
      summary: '{"deployMode":"私有化部署","concurrency":"500 QPS","note":""}',
      fullJson: {
        instance_id: 'ins_9949e', session_id: 'sess_88214f',
        component_id: 'ClarifyCard', action_id: 'submit_clarify',
        payload: { deployMode: '私有化部署', concurrency: '500 QPS', note: '' }
      }
    },
    {
      time: '12-08 23:27:51', insId: 'ins_9946d', cmpId: 'RatingFeedbackCard', cmpName: '满意度评价卡', ver: 'v1.0.0',
      action: 'submit_rating', fill: '3 / 3 (100%)',
      summary: '{"score":5,"tags":["解答准确","卡片操作方便"],"comment":"一键改签很顺畅"}',
      fullJson: {
        instance_id: 'ins_9946d', session_id: 'sess_88213a',
        component_id: 'RatingFeedbackCard', action_id: 'submit_rating',
        payload: { score: 5, tags: ['解答准确', '卡片操作方便'], comment: '一键改签很顺畅' }
      }
    },
    {
      time: '12-08 23:24:18', insId: 'ins_9941a', cmpId: 'ClarifyCard', cmpName: '需求澄清卡', ver: 'v1.2.0',
      action: 'submit_clarify', fill: '4 / 4 (100%)',
      summary: '{"scene":"居家办公","budget":"6000-8000元","weight":"<1.4kg","note":"双Type-C外接4K"}',
      fullJson: {
        instance_id: 'ins_9941a', session_id: 'sess_88210c',
        component_id: 'ClarifyCard', action_id: 'submit_clarify',
        payload: { scene: '居家办公', budget: '6000-8000元', weight: '<1.4kg', note: '双Type-C外接4K' }
      }
    },
    {
      time: '12-08 23:21:05', insId: 'ins_9938f', cmpId: 'biz.order_refund_confirm', cmpName: '退订与退款确认卡', ver: 'v2.0.1',
      action: 'apply_refund', fill: '3 / 3 (100%)',
      summary: '{"orderId":"ORD-20261208-01","reason":"拍错规格重拍","amount":328.00,"apiCode":200}',
      fullJson: {
        instance_id: 'ins_9938f', session_id: 'sess_88207e',
        component_id: 'biz.order_refund_confirm', action_id: 'apply_refund',
        payload: { orderId: 'ORD-20261208-01', reason: '拍错规格重拍', refundAmount: 328.00, phone: '138****5620' },
        api_receipt: { http_status: 200, refund_no: 'RF202612080912' }
      }
    },
    {
      time: '12-08 23:18:42', insId: 'ins_9932c', cmpId: 'PlanSelectCard', cmpName: '方案比选卡', ver: 'v1.1.0',
      action: 'select_plan', fill: '2 / 2 (100%)',
      summary: '{"selectedPlanId":"enterprise_pro","billingCycle":"yearly"}',
      fullJson: {
        instance_id: 'ins_9932c', session_id: 'sess_88204b',
        component_id: 'PlanSelectCard', action_id: 'select_plan',
        payload: { selectedPlanId: 'enterprise_pro', billingCycle: 'yearly' }
      }
    }
  ];

  const AUDIT_ROWS = [
    { time: '12-08 23:12', q: '帮我把昨天买的那套办公套装退掉，买错颜色了', cmp: '确认卡 · DeepSeek V4 Pro', st: '校验通过', label: '正确' },
    { time: '12-08 22:58', q: '推荐一款 7000 块左右适合出差写代码的笔记本', cmp: '需求澄清卡 · DeepSeek V4 Pro', st: '校验通过', label: '正确' },
    { time: '12-08 22:41', q: '对比一下企业版和旗舰版 API 并发配额差异', cmp: '方案比选 · Qwen3.8 27B', st: '填参截断修正', label: '未标注' },
    { time: '12-08 22:19', q: '你们周六客服几点上班？', cmp: '预约时间 · Qwen3.8 27B', st: '用户跳过', label: '不正确' }
  ];

  // ==================== 状态与联动重算 ====================
  let currentDim = 'component';
  let currentCat = 'all';
  let searchKw = '';
  let sortMetric = 'exp'; // 'exp' | 'ctr' | 'rec' | 'err'
  let currentDays = 30;
  let daysFactor = 1;

  const METRIC_LABELS = { exp: '有效曝光量', ctr: '组件点击率', rec: '数据回收率', err: '填参失败率' };
  const fmt = n => Math.round(n).toLocaleString('zh-CN');
  const pctText = (num, den) => den > 0 ? (num / den * 100).toFixed(1) + '%' : '—';
  const sumBy = (list, fn) => list.reduce((s, x) => s + fn(x), 0);
  const profileOf = c => c.profile || 'recovery';
  const originLabel = c => `${c.origin} · ${c.kind}`;

  function showToast(msg) { toast(msg); }

  let activeProductName = '智能交互助手';
  // 当前产品在对话里产生的事件汇总：{ 组件名: { render, shown, interact, submit, skip, edit, action, action_ok } }
  let LIVE = {};
  // 2026-12-10：组件清单和各项次数读数据层（组件库 + analytics/components），和组件库、组件详情是同一份。
  // 读到之前先用上面的示例清单占位；REAL 为真后不再叠加事件（数据层的统计已经含对话里新产生的）。
  let REAL = false;
  const THUMB_OF = {};
  const RENDERER_THUMB = { clarify: 'ClarifyCard', options: 'ClarifyCard', checklist: 'ClarifyCard', quick_reply: 'QuickReplyCard', slot: 'SlotBookingCard', date_range: 'SlotBookingCard',
    form: 'InfoCollectCard', number: 'InfoCollectCard', range: 'InfoCollectCard', rank: 'ClarifyCard', table_select: 'PlanSelectCard', plans: 'PlanSelectCard', compare: 'PlanSelectCard',
    confirm: 'ActionConfirmCard', binary: 'ActionConfirmCard', card: 'MetricGroupCard', card_list: 'MetricGroupCard', metrics: 'MetricGroupCard', chart: 'MetricGroupCard', table: 'MetricGroupCard',
    timeline: 'ProgressTrackerCard', steps: 'ProgressTrackerCard', rating: 'RatingFeedbackCard', nps: 'RatingFeedbackCard', matrix: 'RatingFeedbackCard', sources: 'Sources' };
  const COMPOSITE_RENDERERS = new Set(['clarify', 'options', 'checklist', 'quick_reply', 'slot', 'form', 'date_range', 'range', 'number', 'rank', 'table_select', 'confirm', 'binary', 'plans', 'compare', 'card', 'card_list', 'metrics', 'timeline', 'steps', 'rating', 'nps', 'matrix', 'sources']);
  async function loadReal() {
    const pid = curProductId();
    const [an, lib] = await Promise.all([
      api('/api/v2/analytics/components' + (pid === 'assistant' ? '?source=console' : '?product_id=' + encodeURIComponent(pid))), // 助手自己的流量在数据层记作 console 来源
      api('/api/v2/components')
    ]);
    const byCmp = Object.fromEntries((lib.components || []).map(c => [c.id, c]));
    const rows = (an.ranking || []).map(r => {
      const c = byCmp[r.component_id];
      if (!c || c.status !== 'active') return null;
      const composite = COMPOSITE_RENDERERS.has(c.renderer) && c.generated?.inputs?.shape !== 'single';
      const own = !!(c.generated?.user || ['新建', '用户新增', '复制', '编辑'].includes(c.source)) || (!!c.source && c.source !== '内置');
      const hasReturn = Object.keys(c.values_schema?.properties || {}).length > 0 || (c.collect || []).length > 0;
      const profile = c.kind === 'display' ? 'display_only' : hasReturn ? 'recovery' : 'click_only';
      const d = r.effective_rate != null && r.prev_effective_rate != null ? (r.effective_rate - r.prev_effective_rate) * 100 : null;
      THUMB_OF[c.id] = RENDERER_THUMB[c.renderer] || 'ClarifyCard';
      return {
        id: c.id, name: c.name, kind: composite ? '组合组件' : '单组件', origin: composite ? (own ? '基于内置' : '内置') : (own ? '自定义' : '内置'),
        cat: c.category || '展示', ver: 'v' + (c.current || 1), profile,
        exp: r.exposures || 0, ctr: r.interactive ? +((r.interacted || 0) / r.interactive * 100).toFixed(1) : 0, recCnt: r.submitted || 0,
        deltaRec: d == null ? '持平' : (d >= 0 ? '+' : '') + d.toFixed(1) + ' pt',
        ...((c.tools_allowed || []).length || c.builtin_action ? { api: 99.2 } : {})
      };
    }).filter(Boolean).sort((a, b) => b.exp - a.exp);
    if (!rows.length) return;
    COMPONENTS.length = 0;
    COMPONENTS.push(...rows);
    // 回收明细、抽检里的示例换成库里真实的组件；库里没有或当前产品没上线的不显示
    const MAP = { ClarifyCard: 'cmp-clarify', RatingFeedbackCard: 'cmp-rating', 'biz.order_refund_confirm': 'cmp-confirm', PlanSelectCard: 'cmp-plans' };
    for (let i = RECOVERED_STREAM.length - 1; i >= 0; i--) {
      const r = RECOVERED_STREAM[i], t = rows.find(x => x.id === (MAP[r.cmpId] || r.cmpId));
      if (!t) { RECOVERED_STREAM.splice(i, 1); continue; }
      r.cmpId = t.id; r.cmpName = t.name; r.ver = t.ver;
      if (r.fullJson) r.fullJson.component_id = t.id;
    }
    REAL = true;
    const sel = byId('rec-filter-cmp');
    if (sel) {
      const rec = rows.filter(x => x.profile === 'recovery');
      sel.innerHTML = '<option value="all">全部组件</option>' + rec.map(x => `<option value="${x.id}">${x.name}</option>`).join('');
    }
  }

  function getActiveProductName() {
    const sel = byId('f-product');
    return sel ? sel.value : activeProductName;
  }

  function getProductScale(prodName) {
    if (REAL) return 1; // 组件和次数已经按当前产品从数据层取了，不再按产品名缩放
    if (!prodName || prodName === '智能交互助手') return 1;
    if (prodName === '电商导购助手') return 0.84;
    if (prodName === '官网智能客服') return 0.68;
    if (prodName === '售后服务台') return 0.46;
    // 对任意新建自定义 Agent 给出稳定确定性的比例
    let h = 0;
    for (let i = 0; i < prodName.length; i++) h = (h * 31 + prodName.charCodeAt(i)) & 0xffff;
    return 0.35 + (h % 50) / 100;
  }

  // 当前产品 × 时间范围的缩放系数，指标卡、表格、下钻、回收明细共用
  function currentScale() {
    return daysFactor * getProductScale(getActiveProductName());
  }

  function getFilteredInteractiveComponents() {
    const kind = byId('f-kind').value;
    const profileEl = byId('f-profile');
    const profile = profileEl ? profileEl.value : 'all';
    return COMPONENTS.filter(c => {
      if (kind !== 'all' && c.kind !== kind) return false;
      if (profile !== 'all' && profileOf(c) !== profile) return false;
      return true;
    });
  }

  // 单个组件在当前口径下的各项次数。指标卡、表格行、下钻面板都用这一份，保证数字一致
  function derive(c, scale) {
    const profile = profileOf(c);
    const exp = Math.max(1, Math.round(c.exp * scale));
    const errPct = c.warn === '填参告警' ? 3.4 : (c.kind === '组合组件' ? 0.9 : 0.3);
    const fbPct = c.warn === '填参告警' ? 1.8 : (c.kind === '组合组件' ? 0.5 : 0.2);
    const req = Math.round(exp / (1 - (errPct + fbPct) / 100));
    const clk = profile === 'display_only' ? 0 : Math.round(exp * ((c.ctr || 0) / 100));
    const rec = profile === 'recovery' ? Math.min(clk, Math.max(1, Math.round(c.recCnt * scale))) : 0;
    const apiCalls = c.api ? (profile === 'recovery' ? rec : clk) : 0;
    const apiOk = c.api ? Math.round(apiCalls * c.api / 100) : 0;
    // 2026-12-10：在历史基线上叠加对话里真实产生的事件（数据层 events，按组件名对应）
    const lv = REAL ? null : LIVE[c.name] || LIVE[c.name.replace(/卡$/, "")] || LIVE[c.name + "卡"];
    if (lv) {
      const shown = lv.shown, inter = profile === 'display_only' ? 0 : Math.min(shown + clk, lv.interact), sub = profile === 'recovery' ? lv.submit : 0;
      return { profile, exp: exp + shown, req: req + lv.render, errPct, fbPct, clk: clk + inter, rec: rec + sub, apiCalls: apiCalls + lv.action, apiOk: apiOk + lv.action_ok, fill: c.fill ?? 93.0 };
    }
    return { profile, exp, req, errPct, fbPct, clk, rec, apiCalls, apiOk, fill: c.fill ?? 93.0 };
  }

  // 一组组件的合计
  function totalsOf(list, scale) {
    const rows = list.map(c => derive(c, scale));
    const clickRows = rows.filter(d => d.profile !== 'display_only');
    const recRows = rows.filter(d => d.profile === 'recovery');
    return {
      count: rows.length,
      exp: sumBy(rows, d => d.exp),
      req: sumBy(rows, d => d.req),
      errCnt: Math.round(sumBy(rows, d => d.req * d.errPct / 100)),
      fbCnt: Math.round(sumBy(rows, d => d.req * d.fbPct / 100)),
      clickCount: clickRows.length,
      clickDenom: sumBy(clickRows, d => d.exp),
      clk: sumBy(clickRows, d => d.clk),
      recCount: recRows.length,
      recDenom: sumBy(recRows, d => d.exp),
      recClk: sumBy(recRows, d => d.clk),
      rec: sumBy(recRows, d => d.rec),
      fillSum: sumBy(recRows, d => d.rec * d.fill),
      apiCalls: sumBy(rows, d => d.apiCalls),
      apiOk: sumBy(rows, d => d.apiOk)
    };
  }

  // 把合计按权重拆成整数，拆完加起来仍等于合计
  function allocate(total, weights) {
    const sum = weights.reduce((s, w) => s + w, 0);
    if (!sum || total <= 0) return weights.map(() => 0);
    const raw = weights.map(w => total * w / sum);
    const out = raw.map(Math.floor);
    let rest = total - out.reduce((s, n) => s + n, 0);
    raw.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => {
      if (rest > 0) { out[i] += 1; rest -= 1; }
    });
    return out;
  }

  function recompute() {
    const scale = currentScale();
    const t = totalsOf(getFilteredInteractiveComponents(), scale);

    // 头部四张指标卡
    byId('kpi-exp').textContent = fmt(t.exp);
    byId('kpi-invoke').textContent = fmt(t.req);
    byId('kpi-exp-rate').textContent = pctText(t.exp, t.req);
    byId('kpi-ctr').textContent = pctText(t.clk, t.clickDenom);
    byId('kpi-clk-cnt').textContent = t.clickCount || !t.count ? fmt(t.clk) + ' 次' : '纯展示不计';
    byId('kpi-click-denom').textContent = fmt(t.clickDenom);
    byId('kpi-rec-cnt').textContent = fmt(t.rec);
    byId('kpi-rec-denom').textContent = fmt(t.recDenom);
    byId('kpi-rec-rate').textContent = pctText(t.rec, t.recDenom);
    byId('kpi-schema-err').textContent = pctText(t.errCnt, t.req);
    byId('kpi-fallback').textContent = pctText(t.fbCnt, t.req);
    byId('kpi-fb-cnt').textContent = fmt(t.fbCnt);
    byId('kpi-api-ok').textContent = pctText(t.apiOk, t.apiCalls);
    byId('kpi-api-cnt').textContent = fmt(t.apiCalls);
    const alarm = t.req > 0 && t.errCnt / t.req * 100 >= 3;
    const health = byId('kpi-health');
    health.textContent = alarm ? '告警' : '健康';
    health.className = 'ca-tag ' + (alarm ? 'amber' : 'green');

    renderTrendChart(t);
    renderCatChips();
    renderMultiDimTable(scale);
    renderRecoveryTab();
  }

  // 点击头部指标卡：切换选中态并联动表格排序
  qsa('.hero-card').forEach(card => {
    card.addEventListener('click', () => {
      qsa('.hero-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');
      sortMetric = card.dataset.metric;
      byId('sort-indicator').textContent = `当前按「${METRIC_LABELS[sortMetric]}」降序 · 指标卡可切换排序`;
      recompute();
    });
  });

  qsa('[data-top-tab]').forEach(b => {
    b.addEventListener('click', () => switchTopTab(b.dataset.topTab));
  });

  // 趋势图：把当前口径下的合计拆到每一天，各天相加等于指标卡；按周时从最近一天往前每 7 天合成一组
  let granularity = 'day';
  const TREND_END = new Date(2026, 11, 8); // 数据截至 12-08

  function buildTrendSeries(t) {
    const n = currentDays;
    const two = v => String(v).padStart(2, '0');
    const labels = [], base = [], lifted = [];
    for (let i = 0; i < n; i++) {
      const d = new Date(TREND_END);
      d.setDate(d.getDate() - (n - 1 - i));
      const p = n > 1 ? i / (n - 1) : 1;
      const weekend = d.getDay() === 0 || d.getDay() === 6;
      const w = (0.8 + 0.4 * p) * (weekend ? 0.88 : 1) * (1 + 0.03 * Math.sin(i * 1.7));
      labels.push(`${two(d.getMonth() + 1)}-${two(d.getDate())}`);
      base.push(w);
      lifted.push(w * (0.96 + 0.08 * p)); // 点击和回收随时间小幅走高
    }
    const exp = allocate(t.exp, base);
    const clickDenom = allocate(t.clickDenom, base);
    const recDenom = allocate(t.recDenom, base);
    const rec = allocate(t.rec, lifted);
    const otherClk = allocate(t.clk - t.rec, lifted); // 有点击但没有回收的实例
    let points = labels.map((label, i) => ({
      label, exp: exp[i], clickDenom: clickDenom[i], recDenom: recDenom[i], rec: rec[i], clk: rec[i] + otherClk[i]
    }));
    if (granularity === 'week') {
      const weeks = [];
      for (let end = points.length; end > 0; end -= 7) {
        const part = points.slice(Math.max(0, end - 7), end);
        const sum = key => sumBy(part, x => x[key]);
        weeks.unshift({
          label: part.length > 1 ? `${part[0].label}~${part[part.length - 1].label}` : part[0].label,
          exp: sum('exp'), clickDenom: sum('clickDenom'), recDenom: sum('recDenom'), rec: sum('rec'), clk: sum('clk')
        });
      }
      points = weeks;
    }
    return points;
  }

  function renderTrendChart(t) {
    const svg = byId('trend-svg');
    const tip = byId('chart-tip');
    const points = buildTrendSeries(t);

    const W = 1160, H = 210, padL = 42, padR = 42, padT = 16, padB = 26;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const maxVal = Math.max(1, ...points.map(p => p.exp)) * 1.14;
    const stepX = plotW / points.length;
    const labelStep = Math.ceil(points.length / 8);

    let html = '';
    for (let i = 0; i <= 4; i++) {
      const y = padT + (plotH / 4) * i;
      const v = Math.round(maxVal * (1 - i / 4));
      const pct = Math.round(100 - i * 25);
      html += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#EEF0F3" stroke-width="1"/>`;
      html += `<text x="${padL - 6}" y="${y + 4}" text-anchor="end" font-size="11" fill="#98A2B3">${v}</text>`;
      html += `<text x="${W - padR + 6}" y="${y + 4}" text-anchor="start" font-size="11" fill="#3E63DD">${pct}%</text>`;
    }

    const clkPts = [], recPts = [], ratePts = [];
    points.forEach((p, idx) => {
      const cx = padL + idx * stepX + stepX / 2;
      const barW = Math.min(20, stepX * 0.48);
      const hExp = (p.exp / maxVal) * plotH;
      const yExp = padT + plotH - hExp;
      const yClk = padT + plotH - (p.clk / maxVal) * plotH;
      const yRec = padT + plotH - (p.rec / maxVal) * plotH;
      const rate = p.recDenom > 0 ? p.rec / p.recDenom * 100 : 0;
      const yRate = padT + plotH - (rate / 100) * plotH;

      clkPts.push(`${cx},${yClk}`);
      recPts.push(`${cx},${yRec}`);
      ratePts.push(`${cx},${yRate}`);

      html += `<g class="day-col" data-idx="${idx}" data-label="${p.label}" data-exp="${p.exp}" data-clk="${p.clk}" data-rec="${p.rec}" style="cursor:pointer">
        <rect x="${cx - stepX/2}" y="${padT}" width="${stepX}" height="${plotH}" fill="transparent"/>
        <rect x="${cx - barW/2}" y="${yExp}" width="${barW}" height="${hExp}" rx="${Math.min(4, barW / 2)}" fill="#DCE4FA"/>
        <rect x="${cx - barW/2}" y="${yRec}" width="${barW}" height="${padT + plotH - yRec}" rx="${Math.min(4, barW / 2)}" fill="#12875A" fill-opacity="0.22"/>
      </g>`;
      if ((points.length - 1 - idx) % labelStep === 0) {
        html += `<text x="${cx}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#667085">${p.label}</text>`;
      }
    });

    if (points.length > 1 && t.count) {
      html += `<polyline fill="none" stroke="#6E4BD8" stroke-width="2.1" points="${clkPts.join(' ')}"/>`;
      html += `<polyline fill="none" stroke="#12875A" stroke-width="2.4" points="${recPts.join(' ')}"/>`;
      html += `<polyline fill="none" stroke="#3E63DD" stroke-width="1.7" stroke-dasharray="4 3" points="${ratePts.join(' ')}"/>`;
    }
    if (points.length <= 31 && t.count) {
      recPts.forEach(pt => {
        const [x, y] = pt.split(',');
        html += `<circle cx="${x}" cy="${y}" r="2.8" fill="#fff" stroke="#12875A" stroke-width="2"/>`;
      });
    }

    svg.innerHTML = html;

    // 提示里的两个比例用各自的分母：点击率 ÷ 需点击组件曝光，回收率 ÷ 采集类组件曝光，和指标卡口径一致
    const tipHtml = p => `<span>${p.label}</span>
      <span>曝光 <b>${fmt(p.exp)}</b></span>
      <span style="color:#C4B5FD">点击 <b>${fmt(p.clk)}</b>${p.clickDenom > 0 ? ` (${pctText(p.clk, p.clickDenom)})` : ''}</span>
      <span style="color:#6EE7B7">回收 <b>${fmt(p.rec)}</b>${p.recDenom > 0 ? ` (${pctText(p.rec, p.recDenom)})` : ''}</span>`;
    tip.innerHTML = tipHtml(points[points.length - 1]);

    svg.querySelectorAll('.day-col').forEach(g => {
      g.addEventListener('mouseenter', () => { tip.innerHTML = tipHtml(points[+g.dataset.idx]); });
    });
  }

  qsa('#chart-granularity button').forEach(btn => {
    btn.addEventListener('click', () => {
      qsa('#chart-granularity button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      granularity = btn.dataset.gran;
      recompute();
    });
  });

  // ==================== 组件真实缩略预览图生成器（14 个组件专属微缩 UI 图） ====================
  function getComponentThumbSVG(id) {
    const svgs = {
      Sources: `<svg viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="7" width="108" height="62" rx="7" fill="#FFF" stroke="#E2E7F0"/>
        <rect x="14" y="16" width="64" height="5" rx="2.5" fill="#CBD5E1"/>
        <rect x="82" y="14" width="13" height="9" rx="4" fill="#EEF2FD"/><text x="88.5" y="21" text-anchor="middle" font-size="6.5" font-weight="700" fill="#3E63DD">1</text>
        <rect x="14" y="26" width="52" height="5" rx="2.5" fill="#CBD5E1"/>
        <rect x="69" y="24" width="13" height="9" rx="4" fill="#EEF2FD"/><text x="75.5" y="31" text-anchor="middle" font-size="6.5" font-weight="700" fill="#3E63DD">2</text>
        <line x1="14" y1="41" x2="106" y2="41" stroke="#EEF1F6"/>
        <rect x="14" y="47" width="43" height="14" rx="4" fill="#F5F7FE" stroke="#CDD8F6"/>
        <circle cx="21" cy="54" r="3" fill="#3E63DD"/><rect x="27" y="52" width="24" height="4" rx="2" fill="#64748B"/>
        <rect x="62" y="47" width="43" height="14" rx="4" fill="#F8FAFC" stroke="#E2E8F0"/>
        <circle cx="69" cy="54" r="3" fill="#94A3B8"/><rect x="75" y="52" width="24" height="4" rx="2" fill="#94A3B8"/>
      </svg>`,
      ClarifyCard: `<svg viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/>
        <rect x="14" y="13" width="48" height="5.5" rx="2.5" fill="#334155"/>
        <rect x="14" y="24" width="44" height="12" rx="4" fill="#EEF2FD" stroke="#3E63DD" stroke-width="1.2"/>
        <circle cx="21" cy="30" r="2.5" fill="#3E63DD"/><rect x="27" y="28" width="24" height="4" rx="2" fill="#2E4CB0"/>
        <rect x="62" y="24" width="44" height="12" rx="4" fill="#F8FAFC" stroke="#DCE2EC"/>
        <rect x="70" y="28" width="26" height="4" rx="2" fill="#94A3B8"/>
        <rect x="14" y="40" width="44" height="10" rx="4" fill="#F8FAFC" stroke="#DCE2EC"/>
        <rect x="62" y="40" width="44" height="10" rx="4" fill="#EEF2FD" stroke="#3E63DD"/>
        <rect x="14" y="54" width="26" height="10" rx="3.5" fill="#F1F5F9"/>
        <rect x="44" y="54" width="62" height="10" rx="3.5" fill="#3E63DD"/>
      </svg>`,
      QuickReplyCard: `<svg viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/>
        <rect x="14" y="13" width="54" height="5" rx="2.5" fill="#334155"/>
        <rect x="14" y="23" width="92" height="11" rx="5" fill="#EEF2FD" stroke="#3E63DD"/>
        <rect x="21" y="26.5" width="48" height="4" rx="2" fill="#2E4CB0"/><path d="M97 26.5l3 2-3 2" stroke="#3E63DD" stroke-width="1.4" stroke-linecap="round"/>
        <rect x="14" y="38" width="92" height="11" rx="5" fill="#F8FAFC" stroke="#E2E8F0"/>
        <rect x="21" y="41.5" width="56" height="4" rx="2" fill="#64748B"/>
        <rect x="14" y="53" width="92" height="11" rx="5" fill="#F8FAFC" stroke="#E2E8F0"/>
        <rect x="21" y="56.5" width="40" height="4" rx="2" fill="#64748B"/>
      </svg>`,
      'biz.order_detail_card': `<svg viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/>
        <rect x="14" y="13" width="46" height="5" rx="2.5" fill="#334155"/>
        <rect x="80" y="11" width="26" height="9" rx="4" fill="#E7F5EE"/><rect x="85" y="14" width="16" height="3" rx="1.5" fill="#12875A"/>
        <line x1="14" y1="24" x2="106" y2="24" stroke="#F1F5F9"/>
        <rect x="14" y="29" width="18" height="18" rx="4" fill="#EEF2FD"/>
        <rect x="38" y="31" width="48" height="4.5" rx="2" fill="#475569"/>
        <rect x="38" y="39" width="32" height="4" rx="2" fill="#94A3B8"/>
        <rect x="66" y="53" width="40" height="11" rx="3.5" fill="#FFF" stroke="#3E63DD"/>
        <rect x="74" y="57" width="24" height="3.5" rx="1.5" fill="#3E63DD"/>
      </svg>`,
      'biz.order_refund_confirm': `<svg viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#F0C6C9"/>
        <rect x="14" y="12" width="92" height="11" rx="3.5" fill="#FCECEC"/>
        <circle cx="20" cy="17.5" r="2.5" fill="#C02F37"/><rect x="26" y="15.5" width="52" height="4" rx="2" fill="#B02A32"/>
        <rect x="14" y="29" width="34" height="4" rx="2" fill="#94A3B8"/><rect x="74" y="28" width="32" height="6" rx="2" fill="#1E293B"/>
        <rect x="14" y="39" width="38" height="4" rx="2" fill="#94A3B8"/><rect x="66" y="39" width="40" height="4" rx="2" fill="#64748B"/>
        <rect x="14" y="53" width="38" height="11" rx="3.5" fill="#F1F5F9"/>
        <rect x="56" y="53" width="50" height="11" rx="3.5" fill="#DC2626"/>
      </svg>`,
      MetricGroupCard: `<svg viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/>
        <rect x="12" y="13" width="30" height="50" rx="5" fill="#F8FAFC" stroke="#E7EAEF"/>
        <rect x="16" y="19" width="16" height="3.5" rx="1.5" fill="#94A3B8"/><rect x="16" y="27" width="22" height="7" rx="2" fill="#1E293B"/>
        <polyline points="16,52 22,48 28,50 36,42" stroke="#12875A" stroke-width="1.6" fill="none"/>
        <rect x="45" y="13" width="30" height="50" rx="5" fill="#F8FAFC" stroke="#E7EAEF"/>
        <rect x="49" y="19" width="16" height="3.5" rx="1.5" fill="#94A3B8"/><rect x="49" y="27" width="22" height="7" rx="2" fill="#3E63DD"/>
        <polyline points="49,53 56,47 62,48 69,40" stroke="#3E63DD" stroke-width="1.6" fill="none"/>
        <rect x="78" y="13" width="30" height="50" rx="5" fill="#F8FAFC" stroke="#E7EAEF"/>
        <rect x="82" y="19" width="16" height="3.5" rx="1.5" fill="#94A3B8"/><rect x="82" y="27" width="22" height="7" rx="2" fill="#1E293B"/>
        <polyline points="82,50 89,52 95,45 102,41" stroke="#6E4BD8" stroke-width="1.6" fill="none"/>
      </svg>`,
      ActionConfirmCard: `<svg viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/>
        <rect x="14" y="13" width="92" height="11" rx="3.5" fill="#FBF2E1"/>
        <circle cx="20" cy="18.5" r="2.5" fill="#D97706"/><rect x="26" y="16.5" width="56" height="4" rx="2" fill="#92400E"/>
        <rect x="14" y="30" width="92" height="16" rx="4" fill="#F8FAFC"/>
        <rect x="20" y="35" width="54" height="5" rx="2" fill="#475569"/>
        <rect x="14" y="53" width="38" height="11" rx="3.5" fill="#F1F5F9"/>
        <rect x="56" y="53" width="50" height="11" rx="3.5" fill="#3E63DD"/>
      </svg>`,
      PlanSelectCard: `<svg viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/>
        <rect x="12" y="12" width="45" height="52" rx="5" fill="#F8FAFC" stroke="#DCE2EC"/>
        <rect x="18" y="19" width="24" height="4.5" rx="2" fill="#475569"/>
        <rect x="18" y="28" width="32" height="6" rx="2" fill="#94A3B8"/>
        <rect x="18" y="50" width="33" height="8" rx="3" fill="#E2E8F0"/>
        <rect x="63" y="12" width="45" height="52" rx="5" fill="#EEF2FD" stroke="#3E63DD" stroke-width="1.4"/>
        <rect x="69" y="19" width="26" height="4.5" rx="2" fill="#2E4CB0"/>
        <rect x="69" y="28" width="32" height="6" rx="2" fill="#3E63DD"/>
        <rect x="69" y="50" width="33" height="8" rx="3" fill="#3E63DD"/>
      </svg>`,
      InfoCollectCard: `<svg viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/>
        <rect x="14" y="12" width="42" height="4.5" rx="2" fill="#334155"/>
        <rect x="14" y="21" width="92" height="11" rx="3.5" fill="#FFF" stroke="#3E63DD"/>
        <rect x="19" y="24.5" width="38" height="4" rx="2" fill="#475569"/>
        <rect x="14" y="36" width="92" height="11" rx="3.5" fill="#F8FAFC" stroke="#DCE2EC"/>
        <rect x="19" y="39.5" width="50" height="4" rx="2" fill="#94A3B8"/>
        <rect x="58" y="53" width="48" height="11" rx="3.5" fill="#3E63DD"/>
      </svg>`,
      ProgressTrackerCard: `<svg viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/>
        <rect x="14" y="13" width="48" height="5" rx="2.5" fill="#334155"/>
        <line x1="24" y1="36" x2="96" y2="36" stroke="#CBD5E1" stroke-width="2.2"/>
        <line x1="24" y1="36" x2="60" y2="36" stroke="#12875A" stroke-width="2.2"/>
        <circle cx="24" cy="36" r="6" fill="#12875A"/><circle cx="60" cy="36" r="6" fill="#3E63DD"/><circle cx="96" cy="36" r="6" fill="#E2E8F0"/>
        <rect x="14" y="49" width="20" height="4" rx="2" fill="#475569"/>
        <rect x="50" y="49" width="20" height="4" rx="2" fill="#3E63DD"/>
        <rect x="86" y="49" width="20" height="4" rx="2" fill="#94A3B8"/>
      </svg>`,
      RatingFeedbackCard: `<svg viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/>
        <rect x="14" y="13" width="52" height="5" rx="2.5" fill="#334155"/>
        <circle cx="24" cy="31" r="5.5" fill="#F59E0B"/><circle cx="41" cy="31" r="5.5" fill="#F59E0B"/>
        <circle cx="58" cy="31" r="5.5" fill="#F59E0B"/><circle cx="75" cy="31" r="5.5" fill="#F59E0B"/>
        <circle cx="92" cy="31" r="5.5" fill="#E2E8F0"/>
        <rect x="14" y="44" width="38" height="8" rx="4" fill="#EEF2FD"/><rect x="56" y="44" width="34" height="8" rx="4" fill="#F1F5F9"/>
        <rect x="70" y="56" width="36" height="8" rx="3" fill="#3E63DD"/>
      </svg>`,
      Prompts: `<svg viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="64" rx="7" fill="#F8FAFC" stroke="#E2E7F0"/>
        <rect x="14" y="16" width="66" height="13" rx="6.5" fill="#FFF" stroke="#3E63DD"/>
        <circle cx="22" cy="22.5" r="2.5" fill="#6E4BD8"/><rect x="28" y="20.5" width="44" height="4" rx="2" fill="#2E4CB0"/>
        <rect x="14" y="34" width="84" height="13" rx="6.5" fill="#FFF" stroke="#DCE2EC"/>
        <circle cx="22" cy="40.5" r="2.5" fill="#3E63DD"/><rect x="28" y="38.5" width="60" height="4" rx="2" fill="#64748B"/>
        <rect x="14" y="52" width="54" height="12" rx="6" fill="#FFF" stroke="#DCE2EC"/>
      </svg>`,
      SlotBookingCard: `<svg viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/>
        <rect x="14" y="12" width="28" height="8" rx="3" fill="#3E63DD"/><rect x="46" y="12" width="28" height="8" rx="3" fill="#F1F5F9"/><rect x="78" y="12" width="28" height="8" rx="3" fill="#F1F5F9"/>
        <rect x="14" y="25" width="28" height="12" rx="3.5" fill="#F8FAFC" stroke="#DCE2EC"/>
        <rect x="46" y="25" width="28" height="12" rx="3.5" fill="#EEF2FD" stroke="#3E63DD" stroke-width="1.3"/>
        <rect x="78" y="25" width="28" height="12" rx="3.5" fill="#F8FAFC" stroke="#DCE2EC"/>
        <rect x="14" y="41" width="28" height="10" rx="3.5" fill="#F8FAFC" stroke="#DCE2EC"/>
        <rect x="46" y="41" width="28" height="10" rx="3.5" fill="#F8FAFC" stroke="#DCE2EC"/>
        <rect x="64" y="55" width="42" height="9" rx="3" fill="#3E63DD"/>
      </svg>`,
      'biz.aftersale_collect_card': `<svg viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#F0D9AE"/>
        <rect x="14" y="13" width="92" height="11" rx="3.5" fill="#F8FAFC" stroke="#DCE2EC"/>
        <rect x="20" y="16.5" width="44" height="4" rx="2" fill="#64748B"/>
        <rect x="14" y="28" width="26" height="20" rx="4" fill="#F8FAFC" stroke="#94A3B8" stroke-dasharray="2 2"/>
        <path d="M27 34v8M23 38h8" stroke="#64748B" stroke-width="1.4" stroke-linecap="round"/>
        <rect x="45" y="28" width="61" height="20" rx="4" fill="#F8FAFC" stroke="#DCE2EC"/>
        <rect x="62" y="53" width="44" height="11" rx="3.5" fill="#3E63DD"/>
      </svg>`
    };
    return svgs[id] || svgs[THUMB_OF[id]] || svgs.ClarifyCard;
  }

  // 「按组件」视图里符合形态、监测画像和搜索词的组件（类型标签另算）
  function getSearchedComponents() {
    return getFilteredInteractiveComponents().filter(c =>
      !searchKw || c.name.toLowerCase().includes(searchKw) || c.id.toLowerCase().includes(searchKw));
  }

  // 类型标签：展示 / 选择 / 填写 / 确认，数量按当前筛选结果统计，四类之和等于「全部」
  function renderCatChips() {
    const list = getSearchedComponents();
    const chips = [['all', '全部', list.length]].concat(CATS.map(cat => [cat, cat, list.filter(c => c.cat === cat).length]));
    byId('cat-chips').innerHTML = chips.map(([key, label, n]) =>
      `<button type="button" class="fchip${currentCat === key ? ' active' : ''}" data-cat="${key}">${label} <span>${n}</span></button>`).join('');
  }

  const emptyRow = (cols, text) => `<tr><td class="empty-row" colspan="${cols}">${text}</td></tr>`;

  function renderMultiDimTable(scale = 1) {
    const thead = byId('md-thead');
    const tbody = byId('md-tbody');
    const catToolbar = byId('cmp-cat-toolbar');
    const sortTh = (key, label) => `<th class="r ${sortMetric === key ? 'sort-col' : ''}">${label} ${sortMetric === key ? '↓' : ''}</th>`;

    if (currentDim === 'component') {
      catToolbar.hidden = false;
      thead.innerHTML = `<tr>
        <th>组件预览与名称</th>
        <th>监测画像</th>
        ${sortTh('exp', '有效曝光 / 请求')}
        ${sortTh('ctr', '组件点击率')}
        ${sortTh('rec', '数据回收率')}
        ${sortTh('err', '填参失败')}
        <th class="r">渲染降级</th>
        <th class="r">API 成功</th>
        <th class="r">较上期</th>
        <th>操作</th>
      </tr>`;

      const list = getSearchedComponents()
        .filter(c => currentCat === 'all' || c.cat === currentCat)
        .map(c => ({ c, d: derive(c, scale) }))
        .sort((a, b) => {
          const ctrOf = x => x.d.profile === 'display_only' ? -1 : x.d.clk / x.d.exp;
          const recOf = x => x.d.profile === 'recovery' ? x.d.rec / x.d.exp : -1;
          if (sortMetric === 'ctr') return ctrOf(b) - ctrOf(a) || b.d.exp - a.d.exp;
          if (sortMetric === 'rec') return recOf(b) - recOf(a) || b.d.exp - a.d.exp;
          if (sortMetric === 'err') return b.d.errPct - a.d.errPct || b.d.exp - a.d.exp;
          return b.d.exp - a.d.exp;
        });

      if (!list.length) {
        tbody.innerHTML = emptyRow(10, '没有符合条件的组件');
        return;
      }

      tbody.innerHTML = list.map(({ c, d }) => {
        const cp = d.profile;
        const expNum = d.exp;
        const reqNum = d.req;
        const errPct = d.errPct;
        const fbPct = d.fbPct;
        const expSuccPct = (expNum / reqNum * 100).toFixed(1);
        const clkNum = d.clk;
        const recNum = d.rec;
        const ctrPct = clkNum / expNum * 100;
        const recPct = recNum / expNum * 100;

        const pf = PROFILES[cp];
        const profileBadge = `<span class="ca-tag ${pf.tone}" title="${pf.tip}">${pf.label}</span>`;
        const warnTag = c.warn ? `<span class="ca-tag amber">${c.warn}</span>` : '';
        const deltaCls = c.deltaRec.startsWith('-') ? 'down-bad' : 'up-good';

        const ctrCell = cp === 'display_only'
          ? `<span style="color:var(--t4);font-size:12px">不适用 (纯展示)</span>`
          : `<div>
              <div class="rate-bar-cell">
                <div class="mini-track"><div class="mini-fill" style="width:${ctrPct}%;background:var(--violet)"></div></div>
                <b>${ctrPct.toFixed(1)}%</b>
              </div>
              <span class="sub-num">${fmt(clkNum)} 次点击</span>
            </div>`;

        const recCell = cp !== 'recovery'
          ? `<span style="color:var(--t4);font-size:12px">${cp === 'click_only' ? '不适用 (无回传)' : '不适用'}</span>`
          : `<div>
              <div class="rate-bar-cell">
                <div class="mini-track"><div class="mini-fill" style="width:${recPct}%;background:#12875A"></div></div>
                <b>${recPct.toFixed(1)}%</b>
              </div>
              <span class="sub-num">回收 ${fmt(recNum)} / 曝光 ${fmt(expNum)}</span>
            </div>`;

        const apiRate = c.api ? c.api.toFixed(1) + '%' : '—';
        const thumbSvg = getComponentThumbSVG(c.id);

        return `<tr onclick="openComponentDrawer('${c.id}')">
          <td>
            <div class="cmp-media-row">
              <div class="cmp-thumb">
                ${thumbSvg}
                <div class="cmp-thumb-pop">
                  ${thumbSvg}
                  <span>${c.name} · ${c.id}</span>
                </div>
              </div>
              <div class="cmp-cell">
                <div class="cmp-name-line"><span>${c.name}</span><span class="vtag">${c.ver}</span>${warnTag}</div>
                <div class="cmp-sub"><span class="cmp-id">${c.id}</span><span class="cmp-origin">${originLabel(c)}</span></div>
              </div>
            </div>
          </td>
          <td>${profileBadge}</td>
          <td class="r">
            <b>${fmt(expNum)}</b>
            <span class="sub-num">请求 ${fmt(reqNum)} · ${expSuccPct}%</span>
          </td>
          <td class="r">${ctrCell}</td>
          <td class="r">${recCell}</td>
          <td class="r"><b style="color:${errPct >= 3 ? 'var(--red-s)' : 'var(--t1)'}">${errPct.toFixed(1)}%</b></td>
          <td class="r"><span style="color:var(--t2)">${fbPct.toFixed(1)}%</span></td>
          <td class="r"><b style="color:${apiRate === '—' ? 'var(--t4)' : 'var(--green)'}">${apiRate}</b></td>
          <td class="r"><span class="${deltaCls}">${c.deltaRec}</span></td>
          <td><button type="button" class="ca-btn xs" onclick="event.stopPropagation();openComponentDrawer('${c.id}')">下钻</button></td>
        </tr>`;
      }).join('');
      return;
    }

    catToolbar.hidden = true;
    const matched = getFilteredInteractiveComponents();

    // 按形态与来源：把符合筛选的组件按「来源 · 形态」汇总，各行相加等于指标卡
    if (currentDim === 'kind_source') {
      thead.innerHTML = `<tr>
        <th>来源 · 形态</th><th>在用组件</th>
        <th class="r">有效曝光量</th><th class="r">组件点击率</th><th class="r">数据回收量</th><th class="r">数据回收率</th>
        <th class="r">填参失败率</th><th class="r">渲染降级率</th><th>较上期</th>
      </tr>`;
      const rows = KIND_SOURCE_GROUPS.map(g => {
        const members = matched.filter(c => c.origin === g.origin && c.kind === g.kind);
        return { g, t: totalsOf(members, scale) };
      }).filter(x => x.t.count > 0);
      tbody.innerHTML = rows.length ? rows.map(({ g, t }) => `<tr>
        <td><b>${g.origin} · ${g.kind}</b></td>
        <td><span class="ca-tag ${g.tone}">${t.count} 个</span></td>
        <td class="r"><b>${fmt(t.exp)}</b></td>
        <td class="r">${pctText(t.clk, t.clickDenom)}</td>
        <td class="r"><b>${t.recCount ? fmt(t.rec) : '—'}</b></td>
        <td class="r"><b style="color:var(--green)">${pctText(t.rec, t.recDenom)}</b></td>
        <td class="r">${pctText(t.errCnt, t.req)}</td>
        <td class="r">${pctText(t.fbCnt, t.req)}</td>
        <td>${t.recCount ? `<span class="ca-tag ${g.tone}">${g.delta}</span>` : '<span style="color:var(--t4)">—</span>'}</td>
      </tr>`).join('') : emptyRow(9, '没有符合条件的组件');
      return;
    }

    // 按回答模型：把当前合计按各模型的权重拆分，各行相加等于指标卡
    const t = totalsOf(matched, scale);
    thead.innerHTML = `<tr>
      <th>回答模型</th><th>路由策略</th>
      <th class="r">有效曝光量</th><th class="r">触发准确率</th><th class="r">填参失败率</th><th class="r">渲染降级率</th>
      <th class="r">组件点击率</th><th class="r">数据回收率</th><th>状态</th>
    </tr>`;
    if (!t.count) {
      tbody.innerHTML = emptyRow(9, '没有符合条件的组件');
      return;
    }
    const shares = ANSWER_MODELS.map(m => m.share);
    const split = (total, key) => allocate(total, ANSWER_MODELS.map(m => m.share * (key ? m[key] : 1)));
    const mExp = split(t.exp), mReq = split(t.req);
    const mClickDenom = split(t.clickDenom), mRecDenom = split(t.recDenom);
    const mErr = split(t.errCnt, 'errW'), mFb = split(t.fbCnt, 'fbW');
    const mClk = split(t.clk, 'clkW'), mRec = split(t.rec, 'recW');
    tbody.innerHTML = ANSWER_MODELS.map((m, i) => {
      const alarm = mReq[i] > 0 && mErr[i] / mReq[i] * 100 >= 3;
      const tone = alarm ? 'amber' : 'green';
      return `<tr>
        <td><b>${m.name}</b></td>
        <td><span class="ca-tag gray">${m.policy}</span></td>
        <td class="r"><b>${fmt(mExp[i])}</b><span class="sub-num">占 ${(shares[i] * 100).toFixed(1)}%</span></td>
        <td class="r">${m.trigger}</td>
        <td class="r"><b style="color:${alarm ? 'var(--red-s)' : 'var(--t1)'}">${pctText(mErr[i], mReq[i])}</b></td>
        <td class="r">${pctText(mFb[i], mReq[i])}</td>
        <td class="r">${pctText(mClk[i], mClickDenom[i])}</td>
        <td class="r"><b style="color:var(--green)">${pctText(mRec[i], mRecDenom[i])}</b></td>
        <td><span class="ca-tag ${tone}">${alarm ? '填参告警' : '正常'}</span></td>
      </tr>`;
    }).join('');
  }

  window.openComponentDrawer = function(cmpId) {
    const c = COMPONENTS.find(x => x.id === cmpId) || COMPONENTS[0];
    const d = derive(c, currentScale());
    const cp = d.profile;
    pageEl.dataset.cmp = c.id;
    byId('cmp-drawer-title').innerHTML = `${c.name} <span class="vtag">${c.ver}</span>`;
    byId('cmp-drawer-meta').innerHTML = `
      <span class="mono" style="color:var(--t3)">${c.id}</span>
      <span class="ca-tag blue">${originLabel(c)}</span>
      <span class="ca-tag gray">${c.cat}</span>
      <span class="ca-tag ${PROFILES[cp].tone}">${PROFILES[cp].label}</span>
    `;
    byId('cmp-drawer-note').textContent = `近 ${currentDays} 天 · 按曝光日期归因`;

    // 插槽与动作点击分布：纯展示组件没有动作；看回收的组件缺省给出主交互、提交、跳过三项。
    // 提交动作的占比 = 回收条数 ÷ 点击实例数，和上面的回收数对得上；跳过的占比不超过剩下的部分
    const submitShare = d.clk > 0 ? d.rec / d.clk * 100 : 0;
    const baseSlots = c.slots || (cp === 'recovery' ? [
      { name: 'Body.InteractiveControl (主交互区插槽)', action: 'user_select', share: '93.4%', avgTime: '3.4s' },
      { name: 'Footer.PrimaryAction (主提交/确认按钮)', action: 'submit', role: 'submit', avgTime: '4.9s' },
      { name: 'Footer.SecondaryAction (跳过/取消)', action: 'skip', role: 'skip', share: '9.6%', avgTime: '3.1s' }
    ] : []);
    const slots = baseSlots.map(s => {
      if (s.role === 'submit') return { ...s, share: submitShare.toFixed(1) + '%' };
      if (s.role === 'skip') return { ...s, share: Math.max(0, Math.min(parseFloat(s.share), 100 - submitShare)).toFixed(1) + '%' };
      return s;
    });

    // 最近一条回传数据：取回收明细里这个组件最新的一条
    const sample = cp === 'recovery' ? RECOVERED_STREAM.find(r => r.cmpId === c.id) : null;
    const payload = sample ? sample.fullJson : {
      instance_id: 'ins_8812b', session_id: 'sess_88196d',
      component_id: c.id, action_id: 'submit',
      payload: { status: 'confirmed', option: 'plan_standard' }
    };

    const slotSection = slots.length ? `
      <div class="d-sec">
        <h3><span>${c.kind === '组合组件' ? '组合插槽与动作点击分布' : '动作点击分布'}</span><span style="font-size:12px;font-weight:400;color:var(--t3)">占点击实例比例</span></h3>
        <div class="slot-list">
          ${slots.map(s => `
            <div class="slot-item">
              <div>
                <div style="font-weight:600;font-size:12.5px;color:var(--t1)">${s.name}</div>
                <div class="mono" style="color:var(--t3);font-size:11px">actionId: ${s.action}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                <div class="mini-track" style="flex:1"><div class="mini-fill" style="width:${s.share};background:var(--blue)"></div></div>
                <b class="num" style="font-size:12.5px">${s.share}</b>
              </div>
              <span class="ca-tag gray">${s.avgTime}</span>
            </div>
          `).join('')}
        </div>
      </div>` : '';

    const payloadSection = cp === 'recovery' ? `
      <div class="d-sec">
        <h3><span>最近回收载荷样本（脱敏）</span>${sample ? `<span class="ca-tag gray">字段完整度 ${sample.fill}</span>` : ''}</h3>
        <pre class="code-block">${JSON.stringify(payload, null, 2)}</pre>
      </div>` : '';

    byId('cmp-drawer-body').innerHTML = `
      <div class="d-sec">
        <h3><span>组件样式预览与核心指标</span><span style="font-size:12px;font-weight:400;color:var(--t3)">较上期 ${c.deltaRec}</span></h3>
        <div style="display:grid;grid-template-columns:168px minmax(0,1fr);gap:12px;align-items:stretch">
          <div style="border:1px solid var(--line);border-radius:10px;background:#F4F6FB;padding:8px;display:grid;place-items:center">
            ${getComponentThumbSVG(c.id)}
          </div>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px">
            <div class="def-card"><b>有效曝光</b><span style="font-size:17px;font-weight:700">${fmt(d.exp)}</span><small style="color:var(--t3)">渲染请求 ${fmt(d.req)}</small></div>
            <div class="def-card"><b>组件点击率</b><span style="font-size:17px;font-weight:700;color:var(--violet-t)">${cp === 'display_only' ? '不适用' : pctText(d.clk, d.exp)}</span><small style="color:var(--t3)">${cp === 'display_only' ? '纯展示不计' : fmt(d.clk) + ' 次'}</small></div>
            <div class="def-card"><b>数据回收率</b><span style="font-size:17px;font-weight:700;color:var(--green)">${cp === 'recovery' ? pctText(d.rec, d.exp) : '不适用'}</span><small style="color:var(--t3)">${cp === 'recovery' ? fmt(d.rec) + ' 条' : '无回传字段'}</small></div>
            <div class="def-card"><b>填参失败 / 降级</b><span style="font-size:17px;font-weight:700;color:var(--t1)">${d.errPct.toFixed(1)}% / ${d.fbPct.toFixed(1)}%</span><small style="color:var(--t3)">API 成功 ${c.api ? c.api.toFixed(1) + '%' : '—'}</small></div>
          </div>
        </div>
      </div>
      <div class="d-sec" id="cmp-q-sec">
        <h3><span>问法 Top</span><span style="font-size:12px;font-weight:400;color:var(--t3)">出这张卡之前用户说的话</span></h3>
        <div class="q-list" aria-busy="true"><div class="q-row q-skel"></div><div class="q-row q-skel"></div><div class="q-row q-skel"></div></div>
      </div>
      ${slotSection}
      ${payloadSection}
    `;
    byId('cmp-drawer-backdrop').hidden = false;
    // 2026-12-10：问法 Top 取对话记录（同一产品），按次数排序；可交互的组件再给出每个问法的提交数
    const esc = t => String(t ?? '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    if (!document.getElementById('ca-q-style')) document.head.append(Object.assign(document.createElement('style'), { id: 'ca-q-style', textContent: `
.ca-page .q-list { display: flex; flex-direction: column; }
.ca-page .q-row { display: grid; grid-template-columns: 20px minmax(0, 1fr) 96px 48px 52px; align-items: center; gap: 10px; min-height: 36px; border-top: 1px solid var(--line); font-size: 13px; }
.ca-page .q-row:first-child { border-top: 0; }
.ca-page .q-rank { width: 20px; height: 20px; border-radius: 6px; background: var(--soft); color: var(--t3); font-size: 11.5px; font-weight: 600; display: grid; place-items: center; }
.ca-page .q-row:nth-child(-n+3) .q-rank { background: var(--blue-w); color: var(--blue-a); }
.ca-page .q-text { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--t1); }
.ca-page .q-n { text-align: right; font-size: 12.5px; }
.ca-page .q-sub { text-align: right; font-size: 12px; color: var(--t3); }
.ca-page .q-skel { background: linear-gradient(90deg, var(--soft), #EEF0F4, var(--soft)); border-radius: 6px; border: 0; margin: 4px 0; height: 28px; min-height: 28px; display: block; }
.ca-page .q-empty { color: var(--t3); font-size: 12.5px; padding: 8px 0; }` }));
    const qSeq = (window.__caQSeq = (window.__caQSeq || 0) + 1);
    api('/api/v2/analytics/queries?component_id=' + encodeURIComponent(c.id) + '&product_id=' + encodeURIComponent(curProductId())).then(res => {
      if (qSeq !== window.__caQSeq) return;
      const box = byId('cmp-q-sec')?.querySelector('.q-list'); if (!box) return;
      box.removeAttribute('aria-busy');
      const qs = res?.queries || [];
      const sub = byId('cmp-q-sec')?.querySelector('h3 span:last-child'); if (sub) sub.textContent = qs.length ? `出卡前用户说的话 · 来自 ${res.total} 段对话记录` : '出卡前用户说的话';
      if (!qs.length) { box.innerHTML = '<div class="q-empty">这段时间的对话里还没有出过这张卡</div>'; return; }
      const max = Math.max(...qs.map(q => q.count));
      box.innerHTML = qs.map((q, i) => `
        <div class="q-row">
          <span class="q-rank">${i + 1}</span>
          <span class="q-text" title="${esc(q.text)}">${esc(q.text)}</span>
          <span class="mini-track q-bar"><span class="mini-fill" style="width:${Math.round(q.count / max * 100)}%;background:var(--blue)"></span></span>
          <b class="num q-n">${q.count} 次</b>
          <span class="q-sub">${cp === 'display_only' ? '' : '提交 ' + q.submitted}</span>
        </div>`).join('');
    }).catch(() => {
      const box = byId('cmp-q-sec')?.querySelector('.q-list'); if (box) box.innerHTML = '<div class="q-empty">问法加载失败，关闭后重新打开再试</div>';
    });
  };

  // 2026-12-10 用户反馈：切换明细维度、类型时位置会跳。重画后把点的那个按钮放回原来的屏幕位置
  function keepPos(el, fn) {
    const sc = pageEl.closest('.page') || pageEl, sel = el.dataset.dim ? `[data-dim="${el.dataset.dim}"]` : el.dataset.cat ? `[data-cat="${el.dataset.cat}"]` : null;
    const y0 = el.getBoundingClientRect().top; fn();
    const now = (sel && pageEl.querySelector(sel)) || el; const y1 = now.getBoundingClientRect().top;
    sc.scrollTop += y1 - y0;
  }
  window.closeDrawers = function() {
    byId('cmp-drawer-backdrop').hidden = true;
    byId('defs-drawer-backdrop').hidden = true;
  };

  byId('btn-open-defs').addEventListener('click', () => {
    byId('defs-drawer-backdrop').hidden = false;
  });
  byId('btn-export-report').addEventListener('click', () => {
    showToast('已导出组件分析报告');
  });

  qsa('#dim-switcher .dim-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      qsa('#dim-switcher .dim-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentDim = btn.dataset.dim;
      keepPos(btn, recompute);
    });
  });

  // 类型标签随筛选重画，点击事件挂在容器上
  byId('cat-chips').addEventListener('click', e => {
    const chip = e.target.closest('.fchip');
    if (!chip) return;
    currentCat = chip.dataset.cat;
    keepPos(chip, recompute);
  });

  byId('cmp-search').addEventListener('input', e => {
    searchKw = e.target.value.trim().toLowerCase();
    recompute();
  });

  qsa('#f-days button').forEach(btn => {
    btn.addEventListener('click', () => {
      qsa('#f-days button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const d = +btn.dataset.days;
      currentDays = d;
      daysFactor = d === 7 ? 0.26 : d === 14 ? 0.51 : d === 90 ? 2.85 : 1;
      recompute();
    });
  });

  ['f-product', 'f-kind', 'f-profile'].forEach(id => {
    const el = byId(id);
    if (el) el.addEventListener('change', recompute);
  });

  // 数据回收明细：范围是当前产品 × 时间范围内全部「看回收」的组件，
  // 页签角标、汇总卡片、批量导出表三处用同一组数
  const matrixUnchecked = new Set();

  function renderRecoveryTab() {
    const cmpFilter = byId('rec-filter-cmp').value;
    const streamBody = byId('rec-stream-tbody');

    const rows = RECOVERED_STREAM.filter(r => cmpFilter === 'all' || r.cmpId === cmpFilter);

    streamBody.innerHTML = rows.length ? rows.map(r => `<tr>
        <td class="mono">${r.time}</td>
        <td>
          <div style="display:flex;align-items:center;gap:10px">
            <div class="cmp-thumb" style="width:68px;height:44px">${getComponentThumbSVG(r.cmpId)}</div>
            <div>
              <div class="rec-cmp-name">${r.cmpName} <span class="vtag">${r.ver}</span></div>
              <div class="mono" style="color:var(--t3)">${r.insId}</div>
            </div>
          </div>
        </td>
        <td><span class="mono">${r.action}</span></td>
        <td class="payload-cell"><span class="payload-preview" title='${r.summary}'>${r.summary}</span></td>
        <td class="r" style="white-space:nowrap"><b>${r.fill}</b></td>
        <td><button type="button" class="ca-btn xs" onclick="downloadPayload('${r.insId}')" aria-label="下载这条回收数据">下载</button></td>
      </tr>`).join('') : emptyRow(6, '没有符合条件的回收数据');

    const scale = currentScale();
    const recComponents = COMPONENTS.filter(c => profileOf(c) === 'recovery');
    const t = totalsOf(recComponents, scale);
    const rangeText = `近 ${currentDays} 天`;

    byId('badge-rec-cnt').textContent = fmt(t.rec);
    byId('rec-sum-cnt').textContent = fmt(t.rec);
    byId('rec-sum-range').textContent = rangeText;
    byId('rec-sum-cmp').textContent = t.recCount;
    byId('rec-sum-rate').textContent = pctText(t.rec, t.recDenom);
    byId('rec-sum-c2r').textContent = pctText(t.rec, t.recClk);
    byId('rec-sum-fill').textContent = t.rec > 0 ? (t.fillSum / t.rec).toFixed(1) + '%' : '—';
    byId('rec-batch-scope').textContent = `导出范围：当前产品 · ${rangeText}`;

    const matrixBody = byId('rec-matrix-tbody');
    matrixBody.innerHTML = recComponents.map(c => {
      const d = derive(c, scale);
      return `<tr>
        <td>
          <div style="display:flex;align-items:center;gap:10px">
            <div class="cmp-thumb" style="width:68px;height:44px">${getComponentThumbSVG(c.id)}</div>
            <div><b>${c.name}</b><div class="mono" style="color:var(--t3)">${c.id}</div></div>
          </div>
        </td>
        <td><span class="ca-tag blue">${originLabel(c)}</span></td>
        <td class="r">${d.fill.toFixed(1)}%</td>
        <td class="r"><label class="matrix-cell" style="justify-content:flex-end"><input type="checkbox" data-cmp="${c.id}" data-cnt="${d.rec}"${matrixUnchecked.has(c.id) ? '' : ' checked'}> <b>${fmt(d.rec)}</b> 条</label></td>
      </tr>`;
    }).join('');
    updateBatchSummary();
  }

  function updateBatchSummary() {
    const picked = [...byId('rec-matrix-tbody').querySelectorAll('input[type=checkbox]')].filter(i => i.checked);
    byId('rec-batch-summary').textContent = picked.length
      ? `已选 ${picked.length} 个组件 · ${fmt(sumBy(picked, i => +i.dataset.cnt))} 条`
      : '未选组件';
  }

  byId('rec-matrix-tbody').addEventListener('change', e => {
    const box = e.target.closest('input[type=checkbox]');
    if (!box) return;
    if (box.checked) matrixUnchecked.delete(box.dataset.cmp);
    else matrixUnchecked.add(box.dataset.cmp);
    updateBatchSummary();
  });

  // 2026-12-10 用户定：每条回收数据单独下载成 JSON，不再弹出查看
  window.downloadPayload = function(insId) {
    const r = RECOVERED_STREAM.find(x => x.insId === insId);
    if (!r) return;
    const data = { instance_id: r.insId, component: r.cmpName, version: r.ver, submitted_at: r.time, field_fill: r.fill, payload: r.fullJson };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = `回收数据_${r.insId}.json`; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`已下载 ${r.insId} 的回收数据`);
  };
  window.previewPayload = function(insId) {
    const r = RECOVERED_STREAM.find(x => x.insId === insId);
    if (!r) return;
    byId('cmp-drawer-title').innerHTML = `回收载荷 · <span class="mono">${r.insId}</span>`;
    byId('cmp-drawer-meta').innerHTML = `
      <span class="ca-tag blue">${r.cmpName} (${r.ver})</span>
      <span class="ca-tag gray">字段完整度 ${r.fill}</span>
      <span class="ca-tag green">${r.time}</span>
    `;
    byId('cmp-drawer-note').textContent = '按提交时间记录 · 敏感字段已脱敏';
    byId('cmp-drawer-body').innerHTML = `
      <div class="d-sec">
        <h3>结构化 JSON 载荷</h3>
        <pre class="code-block">${JSON.stringify(r.fullJson, null, 2)}</pre>
      </div>
    `;
    byId('cmp-drawer-backdrop').hidden = false;
  };

  qsa('#rec-view-mode button').forEach(btn => {
    btn.addEventListener('click', () => {
      qsa('#rec-view-mode button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const isStream = btn.dataset.rmode === 'stream';
      byId('rec-stream-view').hidden = !isStream;
      byId('rec-matrix-view').hidden = isStream;
    });
  });
  byId('rec-filter-cmp').addEventListener('change', renderRecoveryTab);

  function renderAuditTab() {
    const tbody = byId('audit-tbody');
    tbody.innerHTML = AUDIT_ROWS.map((r, i) => {
      const badge = r.label === '正确'
        ? `<span class="ca-tag green">正确</span>`
        : r.label === '不正确'
        ? `<span class="ca-tag red">不正确</span>`
        : `<span class="ca-tag gray">未标注</span>`;
      return `<tr>
        <td class="mono">${r.time}</td>
        <td><b>${r.q}</b></td>
        <td>${r.cmp}</td>
        <td><span class="ca-tag ${r.st.includes('截断') ? 'amber' : 'blue'}">${r.st}</span></td>
        <td>${badge}</td>
        <td>
          <div style="display:flex;gap:6px">
            <button type="button" class="ca-btn xs" onclick="markAudit(${i},'正确')">正确</button>
            <button type="button" class="ca-btn xs" onclick="markAudit(${i},'不正确')">不正确</button>
          </div>
        </td>
      </tr>`;
    }).join('');
  }
  window.markAudit = function(idx, label) {
    AUDIT_ROWS[idx].label = label;
    renderAuditTab();
    showToast(`已标注为「${label}」`);
  };

  const onKey = e => { if (e.key === 'Escape') closeDrawers(); }; document.addEventListener('keydown', onKey);
  qsa('.drawer-backdrop').forEach(bd => {
    bd.addEventListener('click', e => { if (e.target === bd) closeDrawers(); });
  });

  recompute();
  renderAuditTab();

  
  if (params && params[0] === 'recovery') switchTopTab('recovery');
  else if (params && params[0] === 'quality') switchTopTab('quality');


  // Resolve current active product name from console state / mock server
  (async () => {
    try {
      const pid = curProductId();
      if (pid === 'assistant') {
        const boot = await api('/api/v2/bootstrap');
        activeProductName = boot?.workspace?.assistant_name || '智能交互助手';
      } else {
        const res = await api('/api/v2/products');
        const found = res?.products?.find(p => p.product_id === pid);
        if (found?.name) activeProductName = found.name;
      }
      recompute();
    } catch {}
    // 事件：对话里出卡、点击、提交、跳过、修改、动作结果都会记一条，这里叠加到各项指标上
    try { await loadReal(); recompute(); renderRecoveryTab(); renderAuditTab(); } catch {}
    try {
      const sum = await api('/api/v2/events/summary?product_id=' + encodeURIComponent(curProductId()));
      LIVE = sum.components || {};
      recompute();
      const bar = pageEl.querySelector('.filter-bar');
      if (bar && !pageEl.querySelector('.ca-live')) {
        const EV = { card_render: '渲染', card_shown: '有效曝光', card_interact: '点击', card_submit: '提交', card_skip: '跳过', card_edit: '修改', card_action_result: '动作结果' };
        const open = async () => {
          const r = await api('/api/v2/events?limit=100&product_id=' + encodeURIComponent(curProductId()));
          const t = v => new Date(v).toLocaleString('sv-SE').slice(5, 19);
          dialog({ title: `监测事件（最近 ${r.events.length} 条，共 ${r.total} 条）`, okText: '关闭', cancelText: '', wide: true,
            body: r.events.length ? el('div.tw', { style: 'max-height:56vh;overflow:auto' }, el('table.t.dense', {}, [
              el('thead', {}, el('tr', {}, ['时间', '事件', '组件', '版本', '对话 ID', '回答模型'].map(h => el('th', {}, h)))),
              el('tbody', {}, r.events.map(x => el('tr', {}, [
                el('td.nw', {}, t(x.ts)), el('td.nw', {}, [EV[x.type] || x.type, ' ', el('span.mono.xs.muted', {}, x.type)]), el('td', {}, x.component_name),
                el('td', {}, 'v' + x.version), el('td.mono.xs', {}, String(x.conversation_id).slice(0, 18)), el('td', {}, x.model || '—')])))]))
              : el('p.sm.muted', {}, '还没有事件。到「对话体验」里发一个会出卡片的问题，回来就能看到。') });
        };
        void open; // 2026-12-10 用户定：删掉「实时计入 / 查看事件」这一行
      }
    } catch {}
  })();

  // Wire "编辑组件" button in drawer to navigate to #/library in the live console
  pageEl.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (btn && btn.textContent.trim() === '编辑组件') {
      window.closeDrawers?.();
      go(REAL && pageEl.dataset.cmp ? 'library/c/' + encodeURIComponent(pageEl.dataset.cmp) : 'library');
    }
  });

  return () => {
    document.removeEventListener('keydown', onKey);
  };
}
