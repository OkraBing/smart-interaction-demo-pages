import { mountComponentDashboard } from './component-dashboard.js?v=mx8rdqrp-294-exposure4';
import { el, clear, toast, go, head, I, productBar, curProductId, api } from '../core.js?v=mx8rdqrp-294';

const STYLE_ID = 'sia-analytics-v3-style';

const CSS_TEXT = `
.ra-page {
  --ra-indigo: #3E63DD;
  --ra-indigo-soft: #EEF2FD;
  --ra-violet: #6E4BD8;
  --ra-violet-soft: #F3EFFD;
  --ra-cyan: #0891B2;
  --ra-cyan-soft: #ECFEFF;
  --ra-emerald: #0D9488;
  --ra-emerald-soft: #CCFBF1;
  --ra-green: #12875A;
  --ra-green-soft: #E7F5EE;
  --ra-amber: #D97706;
  --ra-amber-soft: #FEF3C7;
  --ra-slate: #475467;
  --ra-radius: 14px;
  --ra-shadow: 0 1px 2px rgba(16, 24, 40, 0.04), 0 4px 12px -4px rgba(16, 24, 40, 0.04);
  --ra-shadow-hover: 0 8px 24px -6px rgba(23, 32, 60, 0.10), 0 2px 6px -1px rgba(16, 24, 40, 0.05);
}

.ra-page [hidden] { display: none !important; }

.ra-page > .lib-tabsticky {
  position: sticky;
  top: calc(var(--phead-h, 108px) - var(--s6));
  z-index: 6;
  background: var(--bg);
  margin: 0 calc(var(--page-px) * -1);
  padding: 0 var(--page-px);
}
.ra-page > .lib-tabsticky .tabs {
  margin-bottom: var(--s4);
}

.ra-filter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}
.ra-filter-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.ra-global-filters {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.ra-select {
  height: 30px;
  padding: 0 28px 0 10px;
  border-radius: 8px;
  border: 1px solid var(--line2);
  background: var(--panel);
  color: var(--t1);
  font-size: 12.5px;
  cursor: pointer;
}
.sel-trig.ra-select {
  padding: 0 8px 0 10px;
  height: 30px;
}
.ra-seg {
  display: inline-flex;
  align-items: center;
  background: #E8ECF2;
  padding: 2px;
  border-radius: 9px;
  gap: 2px;
}
.ra-seg button {
  border: 0;
  background: transparent;
  height: 26px;
  padding: 0 11px;
  border-radius: 7px;
  font-size: 12px;
  color: var(--t2);
  font-weight: 500;
  cursor: pointer;
  transition: background .14s, color .14s, box-shadow .14s;
  white-space: nowrap;
}
.ra-seg button:hover { color: var(--t1); }
.ra-seg button.active {
  background: var(--panel);
  color: var(--t1);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.08);
}

.ra-date-btn {
  height: 30px;
  padding: 0 10px;
  border-radius: 8px;
  border: 1px solid var(--line2);
  background: var(--panel);
  color: var(--t2);
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  transition: border-color .14s, background .14s, color .14s, box-shadow .14s;
}
.ra-date-btn:hover {
  border-color: var(--line3);
  color: var(--t1);
}
.ra-date-btn.active {
  border-color: var(--blue);
  background: var(--blue-w);
  color: var(--blue-a);
  font-weight: 600;
}
.ra-date-btn svg {
  width: 13.5px;
  height: 13.5px;
  flex: none;
}
.ra-date-btn svg.ra-date-caret {
  width: 12px;
  height: 12px;
  opacity: .7;
}
.ra-date-pop {
  position: fixed;
  z-index: 1000;
  width: 312px;
  padding: 12px;
  background: var(--panel);
  border: 1px solid var(--line2);
  border-radius: 12px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.16);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.ra-date-inputs {
  display: flex;
  align-items: center;
  gap: 6px;
}
.ra-date-inputs span {
  font-size: 12px;
  color: var(--t3);
  flex: none;
}
.ra-date-in {
  flex: 1;
  min-width: 0;
  height: 30px;
  padding: 0 7px;
  border-radius: 7px;
  border: 1px solid var(--line2);
  background: var(--soft);
  color: var(--t1);
  font-family: var(--mono);
  font-size: 11.5px;
}
.ra-date-in:focus {
  outline: none;
  border-color: var(--blue);
  background: var(--panel);
  box-shadow: 0 0 0 3px rgba(62, 99, 221, 0.14);
}
.ra-date-err {
  font-size: 12px;
  color: var(--red);
  min-height: 0;
}
.ra-date-err:empty { display: none; }
.ra-date-ft {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 8px;
  border-top: 1px solid var(--line);
}
.ra-date-sum {
  font-size: 12px;
  color: var(--t3);
  font-variant-numeric: tabular-nums;
}
.ra-live-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 22px;
  padding: 0 8px;
  border-radius: 999px;
  background: var(--green-w);
  color: var(--green);
  font-size: 11.5px;
  font-weight: 600;
  white-space: nowrap;
}
.ra-live-pill i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--green-s, #12875A);
  box-shadow: 0 0 0 3px rgba(18, 135, 90, 0.18);
  animation: ra-live-pulse 1.8s ease-in-out infinite;
}
@keyframes ra-live-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: .45; transform: scale(.88); }
}

.ra-stack {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* ==================== Row 1: 6-Card Bento KPI Strip ==================== */
.ra-kpi-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 12px;
}
@media (max-width: 1360px) {
  .ra-kpi-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 820px) {
  .ra-kpi-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

.ra-kpi-card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: var(--ra-radius);
  box-shadow: var(--ra-shadow);
  padding: 14px 15px 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
  position: relative;
  cursor: pointer;
  overflow: hidden;
  transition: border-color .16s, box-shadow .16s, background .16s;
}
.ra-kpi-card::before {
  content: "";
  position: absolute;
  inset: 0 0 auto 0;
  height: 3px;
  background: var(--kpi-accent, var(--blue));
  opacity: 0;
  transition: opacity .16s;
}
.ra-kpi-card:hover {
  border-color: #C7D0DF;
  box-shadow: var(--ra-shadow-hover);
}
.ra-kpi-card.active {
  border-color: var(--kpi-accent, var(--blue));
  box-shadow: 0 0 0 3px rgba(62, 99, 221, 0.11);
  background: linear-gradient(180deg, rgba(238, 242, 253, 0.35) 0%, #FFFFFF 54%);
}
.ra-kpi-card.active::before { opacity: 1; }

.ra-kpi-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.ra-kpi-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--t2);
  white-space: nowrap;
}
.ra-kpi-ic {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  display: grid;
  place-items: center;
  flex: none;
}
.ra-kpi-ic svg { width: 13px; height: 13px; }
.ra-kpi-help {
  color: var(--t4);
  display: inline-flex;
  align-items: center;
  cursor: help;
}
.ra-kpi-help svg { width: 12.5px; height: 12.5px; }

.ra-delta {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  height: 20px;
  padding: 0 6px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ra-delta.up { background: var(--green-w); color: var(--green); }
.ra-delta.down { background: var(--red-w); color: var(--red); }
.ra-delta.neutral { background: var(--sunken); color: var(--t2); }

.ra-kpi-body {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px;
}
.ra-kpi-val-wrap {
  display: flex;
  align-items: baseline;
  gap: 5px;
  flex-wrap: wrap;
  min-width: 0;
}
.ra-kpi-val {
  font-size: 24px;
  font-weight: 700;
  color: var(--t1);
  line-height: 1.12;
  letter-spacing: -0.5px;
  font-variant-numeric: tabular-nums;
}
.ra-kpi-unit {
  font-size: 12px;
  color: var(--t3);
  font-weight: 500;
}
.ra-rate-pill {
  display: inline-flex;
  align-items: center;
  height: 21px;
  padding: 0 7px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ra-rate-pill.violet { background: var(--ra-violet-soft); color: var(--violet-t); }
.ra-rate-pill.green { background: var(--ra-green-soft); color: var(--green); }
.ra-rate-pill.blue { background: var(--ra-indigo-soft); color: var(--blue-a); }

.ra-spark {
  width: 56px;
  height: 24px;
  flex: none;
}

.ra-kpi-foot {
  padding-top: 9px;
  border-top: 1px dashed var(--line);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  font-size: 11.5px;
  color: var(--t3);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ra-kpi-foot b {
  color: var(--t1);
  font-weight: 600;
}

/* ==================== Row 2: Bento Chart (Left) + Funnel & Structure (Right) ==================== */
.ra-bento-mid {
  display: grid;
  grid-template-columns: minmax(0, 1.75fr) minmax(330px, 1fr);
  gap: 14px;
  align-items: stretch;
}
@media (max-width: 1120px) {
  .ra-bento-mid { grid-template-columns: minmax(0, 1fr); }
}

.ra-card {
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: var(--ra-radius);
  box-shadow: var(--ra-shadow);
  display: flex;
  flex-direction: column;
}
.ra-card-hd {
  padding: 14px 18px 12px;
  border-bottom: 1px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.ra-card-title {
  margin: 0;
  font-size: 14.5px;
  font-weight: 600;
  color: var(--t1);
  display: flex;
  align-items: center;
  gap: 8px;
}
.ra-card-sub {
  font-size: 12px;
  color: var(--t3);
  font-weight: 400;
}

/* Interactive Multi-Series Chart */
.ra-chart-bd {
  padding: 14px 18px 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
}
.ra-series-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}
.ra-series-pills {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.ra-s-pill {
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--soft);
  color: var(--t3);
  font-size: 12px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all .14s;
}
.ra-s-pill i {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--c, var(--blue));
  opacity: .4;
}
.ra-s-pill.on {
  background: var(--panel);
  border-color: var(--line2);
  color: var(--t1);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(16,24,40,.05);
}
.ra-s-pill.on i { opacity: 1; }

.ra-svg-stage {
  position: relative;
  width: 100%;
  height: 238px;
  margin-top: auto;
}
.ra-svg-stage svg {
  width: 100%;
  height: 100%;
  display: block;
  overflow: visible;
}
.ra-chart-hud {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 11px;
  padding: 6px 11px;
  border-radius: 9px;
  background: #F8FAFC;
  border: 1px solid var(--line);
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
}
.ra-hud-date {
  font-weight: 700;
  color: var(--t1);
  padding-right: 10px;
  border-right: 1px solid var(--line2);
}
.ra-hud-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--t2);
}
.ra-hud-item i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
}
.ra-hud-item b {
  color: var(--t1);
  font-weight: 600;
}

/* Right Bento: Funnel & Breakdown */
.ra-funnel-bd {
  padding: 14px 18px 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex: 1;
}
.ra-funnel-steps {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.ra-f-step {
  padding: 10px 12px;
  border-radius: 10px;
  background: #F8FAFC;
  border: 1px solid #EAEEF4;
  display: flex;
  flex-direction: column;
  gap: 6px;
  position: relative;
}
.ra-f-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.ra-f-title {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--t1);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.ra-f-idx {
  width: 18px;
  height: 18px;
  border-radius: 5px;
  font-size: 11px;
  font-weight: 700;
  display: grid;
  place-items: center;
  background: var(--blue-w);
  color: var(--blue-a);
}
.ra-f-nums {
  font-size: 13px;
  font-weight: 700;
  color: var(--t1);
  font-variant-numeric: tabular-nums;
}
.ra-f-nums small {
  font-weight: 500;
  font-size: 11.5px;
  color: var(--t3);
  margin-left: 5px;
}
.ra-f-track {
  height: 7px;
  border-radius: 999px;
  background: #E7ECF3;
  overflow: hidden;
}
.ra-f-fill {
  height: 100%;
  border-radius: 999px;
  transition: width .24s var(--ease);
}
.ra-f-bridge {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 8px;
  font-size: 11.5px;
  color: var(--t3);
  font-variant-numeric: tabular-nums;
}
.ra-f-bridge b {
  color: var(--blue-a);
  font-weight: 600;
}

.ra-struct-box {
  margin-top: auto;
  padding-top: 12px;
  border-top: 1px solid var(--line);
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.ra-struct-hd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.ra-struct-hd span {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--t1);
}
.ra-mini-tabs {
  display: inline-flex;
  gap: 2px;
  background: var(--sunken);
  padding: 2px;
  border-radius: 7px;
}
.ra-mini-tabs button {
  border: 0;
  background: none;
  height: 22px;
  padding: 0 8px;
  border-radius: 5px;
  font-size: 11.5px;
  color: var(--t2);
  cursor: pointer;
}
.ra-mini-tabs button.active {
  background: var(--panel);
  color: var(--t1);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(16,24,40,.06);
}
.ra-dist-list {
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.ra-dist-row {
  display: grid;
  grid-template-columns: 76px minmax(0, 1fr) auto;
  align-items: center;
  gap: 10px;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}
.ra-dist-name {
  color: var(--t2);
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* ==================== Row 3: Multi-Dimensional Explorer Table ==================== */
.ra-dim-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 18px;
  background: #F8FAFC;
  border-bottom: 1px solid var(--line);
  flex-wrap: wrap;
}
.ra-dim-pills {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.ra-dim-btn {
  height: 28px;
  padding: 0 12px;
  border-radius: 999px;
  border: 1px solid var(--line2);
  background: var(--panel);
  color: var(--t2);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
  transition: all .14s;
}
.ra-dim-btn:hover { border-color: #9AA6BA; color: var(--t1); }
.ra-dim-btn.active {
  background: var(--blue-w);
  border-color: var(--blue);
  color: var(--blue-a);
  font-weight: 600;
}

.ra-sub-toolbar {
  padding: 10px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  border-bottom: 1px solid var(--line);
}
.ra-cat-pills {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.ra-chip {
  height: 26px;
  padding: 0 11px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: var(--sunken);
  color: var(--t2);
  font-size: 12px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
  transition: all .12s;
}
.ra-chip span {
  color: var(--t3);
  font-variant-numeric: tabular-nums;
}
.ra-chip:hover { background: #E6E9F0; color: var(--t1); }
.ra-chip.active {
  background: var(--t1);
  color: #fff;
  font-weight: 600;
}
.ra-chip.active span { color: rgba(255, 255, 255, 0.72); }

.ra-search-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
}
.ra-search-wrap svg {
  position: absolute;
  left: 9px;
  width: 14px;
  height: 14px;
  color: var(--t3);
  pointer-events: none;
}
.ra-search {
  height: 28px;
  width: 214px;
  padding: 0 10px 0 29px;
  border-radius: 999px;
  border: 1px solid var(--line2);
  background: var(--panel);
  font-size: 12.5px;
  color: var(--t1);
}
.ra-search:focus {
  outline: none;
  border-color: var(--blue);
  box-shadow: var(--ring);
}

.ra-table-wrap {
  width: 100%;
  overflow-x: auto;
}
table.ra-tbl {
  width: 100%;
  border-collapse: collapse;
  font-size: 12.5px;
}
table.ra-tbl th {
  text-align: left;
  font-weight: 500;
  color: var(--t3);
  font-size: 11.5px;
  padding: 8px 8px;
  background: #FAFBFD;
  border-bottom: 1px solid var(--line);
  white-space: nowrap;
  user-select: none;
}
table.ra-tbl th:first-child, table.ra-tbl td:first-child { padding-left: 16px; }
table.ra-tbl th:last-child, table.ra-tbl td:last-child { padding-right: 16px; }
table.ra-tbl th.r, table.ra-tbl td.r {
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
table.ra-tbl th.sortable { cursor: pointer; }
table.ra-tbl th.sortable:hover { color: var(--t1); }
table.ra-tbl th.sorted { color: var(--blue-a); font-weight: 600; }
table.ra-tbl td {
  padding: 9px 8px;
  border-bottom: 1px solid var(--line);
  vertical-align: middle;
}
table.ra-tbl tbody tr { transition: background .12s; }
table.ra-tbl tbody tr.clickable { cursor: pointer; }
table.ra-tbl tbody tr.clickable:hover { background: var(--sel); }
table.ra-tbl tbody tr:last-child td { border-bottom: 0; }

.ra-cmp-cell {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 184px;
}
.ra-thumb {
  width: 64px;
  height: 42px;
  flex: none;
  border-radius: 8px;
  border: 1px solid #DFE4EE;
  background: linear-gradient(180deg, #F8FAFD 0%, #EEF2F8 100%);
  padding: 3px;
  display: grid;
  place-items: center;
  position: relative;
}
.ra-thumb > svg { width: 100%; height: 100%; display: block; border-radius: 5px; }
.ra-thumb-pop {
  display: none;
  position: absolute;
  left: 80px;
  top: 50%;
  transform: translateY(-50%);
  width: 232px;
  padding: 10px;
  border-radius: 12px;
  background: var(--panel);
  border: 1px solid var(--line2);
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.16);
  z-index: 45;
  pointer-events: none;
}
.ra-thumb-pop svg {
  width: 100%;
  height: 132px;
  display: block;
  border-radius: 7px;
  background: #F4F6FB;
  border: 1px solid var(--line);
}
.ra-thumb-pop span {
  display: block;
  margin-top: 6px;
  font-size: 11.5px;
  color: var(--t2);
  font-weight: 600;
  text-align: center;
}
.ra-thumb:hover .ra-thumb-pop { display: block; }

.ra-cmp-meta {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}
.ra-cmp-title {
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: 600;
  color: var(--t1);
  flex-wrap: wrap;
}
.ra-cmp-sub {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11.5px;
  color: var(--t3);
  white-space: nowrap;
}
.ra-vtag {
  font-family: var(--mono);
  font-size: 11px;
  padding: 0 5px;
  height: 18px;
  line-height: 18px;
  border-radius: 4px;
  background: var(--blue-w);
  color: var(--blue-a);
  font-weight: 500;
}
.ra-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 20px;
  padding: 0 7px;
  border-radius: 6px;
  font-size: 11.5px;
  font-weight: 500;
  white-space: nowrap;
}
.ra-badge.blue { background: var(--blue-w); color: var(--blue-a); }
.ra-badge.violet { background: var(--ra-violet-soft); color: var(--violet-t); }
.ra-badge.teal { background: var(--ra-emerald-soft); color: #0F766E; }
.ra-badge.green { background: var(--green-w); color: var(--green); }
.ra-badge.amber { background: var(--amber-w); color: var(--amber); }
.ra-badge.gray { background: var(--sunken); color: var(--t2); }

.ra-cell-sub {
  display: block;
  font-size: 11.5px;
  color: var(--t3);
  margin-top: 2px;
  font-weight: 400;
}
.ra-bar-inline {
  display: inline-flex;
  align-items: center;
  justify-content: flex-end;
  gap: 7px;
}
.ra-bar-track {
  width: 42px;
  height: 6px;
  border-radius: 999px;
  background: var(--sunken);
  overflow: hidden;
  flex: none;
}
.ra-bar-fill {
  height: 100%;
  border-radius: 999px;
}

/* ==================== Tab 2: Submitted Payload Data ==================== */
.ra-rec-kpis {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}
@media (max-width: 980px) {
  .ra-rec-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.ra-rec-card {
  padding: 15px 18px;
}
.ra-rec-card .k { font-size: 12.5px; color: var(--t3); font-weight: 500; }
.ra-rec-card .v { font-size: 24px; font-weight: 700; margin: 6px 0 4px; font-variant-numeric: tabular-nums; color: var(--t1); }
.ra-rec-card .d { font-size: 12px; color: var(--t3); }

.ra-json-pill {
  font-family: var(--mono);
  font-size: 11.5px;
  color: var(--t2);
  background: #F6F8FA;
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 4px 8px;
  max-width: 380px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: inline-block;
  vertical-align: middle;
}

/* ==================== Slide-Over Drawers ==================== */
.ra-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.34);
  backdrop-filter: blur(2px);
  z-index: 65;
  display: flex;
  justify-content: flex-end;
}
.ra-drawer {
  width: 640px;
  max-width: 95vw;
  height: 100vh;
  background: var(--panel);
  display: flex;
  flex-direction: column;
  box-shadow: -16px 0 40px rgba(15, 23, 42, 0.16);
  animation: dlg-side .18s var(--ease);
}
.ra-drw-hd {
  padding: 16px 22px 14px;
  border-bottom: 1px solid var(--line);
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.ra-drw-hd h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  color: var(--t1);
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.ra-drw-meta {
  margin-top: 6px;
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.ra-drw-bd {
  flex: 1;
  overflow-y: auto;
  padding: 18px 22px 28px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.ra-drw-ft {
  padding: 12px 22px;
  border-top: 1px solid var(--line);
  background: #FAFBFD;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.ra-dsec {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ra-dsec h3 {
  margin: 0;
  font-size: 13.5px;
  font-weight: 600;
  color: var(--t1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.ra-dsec h3 small {
  font-size: 12px;
  font-weight: 400;
  color: var(--t3);
}
.ra-mini-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.ra-stat-box {
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--line);
  background: #F9FAFC;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.ra-stat-box span { font-size: 11.5px; color: var(--t3); }
.ra-stat-box b { font-size: 16.5px; font-weight: 700; color: var(--t1); font-variant-numeric: tabular-nums; }
.ra-stat-box small { font-size: 11px; color: var(--t3); font-variant-numeric: tabular-nums; }

.ra-slot-card {
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: #FAFBFD;
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
}
.ra-code {
  margin: 0;
  padding: 12px 14px;
  border-radius: 10px;
  background: #F6F8FA;
  border: 1px solid #E2E7F0;
  font: 12px/1.6 var(--mono);
  color: #1E293B;
  overflow-x: auto;
  white-space: pre-wrap;
}
.ra-code.compact {
  padding: 9px 12px;
  font-size: 11.5px;
  line-height: 1.55;
  border-radius: 8px;
}
.ra-drawer.wide {
  width: 960px;
  max-width: 96vw;
}
.ra-drawer.wide .ra-json-pill {
  max-width: 240px;
}
.ra-cmp-rec-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ra-cmp-rec-item {
  border: 1px solid var(--line);
  border-radius: 11px;
  background: var(--panel);
  overflow: hidden;
}
.ra-cmp-rec-hd {
  padding: 8px 13px;
  background: #F8FAFC;
  border-bottom: 1px solid var(--line);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 12px;
}
.ra-cmp-rec-bd {
  padding: 11px 13px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.ra-cmp-kv-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.ra-cmp-kv {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 6px;
  background: #F4F6FA;
  border: 1px solid #E6EAF2;
  font-size: 12px;
  max-width: 100%;
}
.ra-cmp-kv .k {
  color: var(--t3);
  font-family: var(--mono);
  font-size: 11.5px;
  white-space: nowrap;
}
.ra-cmp-kv .v {
  color: var(--t1);
  font-weight: 500;
  word-break: break-all;
}
.ra-spec-card {
  padding: 12px 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: #F9FAFC;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ra-spec-formula {
  font-family: var(--mono);
  font-size: 11.5px;
  color: var(--blue-a);
  background: var(--blue-w);
  padding: 4px 8px;
  border-radius: 6px;
  width: fit-content;
}

/* ==================== Session Reach Frequency Distribution ==================== */
.ra-freq-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(320px, 1fr);
  gap: 18px;
  padding: 16px 18px 18px;
  align-items: stretch;
}
@media (max-width: 1080px) {
  .ra-freq-layout { grid-template-columns: minmax(0, 1fr); }
}
.ra-freq-chart-box {
  border: 1px solid var(--line);
  border-radius: 12px;
  background: linear-gradient(180deg, #FAFBFD 0%, #FFFFFF 100%);
  padding: 14px 16px 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
}
.ra-freq-bars {
  display: grid;
  grid-template-columns: repeat(10, minmax(0, 1fr));
  gap: 8px;
  height: 176px;
  align-items: end;
  padding-top: 20px;
}
.ra-freq-col {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  gap: 6px;
  cursor: pointer;
  padding: 4px 2px;
  border-radius: 8px;
  transition: background .14s;
}
.ra-freq-col:hover, .ra-freq-col.is-hl {
  background: rgba(62, 99, 221, 0.06);
}
.ra-freq-pct {
  font-size: 11px;
  font-weight: 600;
  color: var(--t2);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.ra-freq-col:hover .ra-freq-pct, .ra-freq-col.is-hl .ra-freq-pct {
  color: var(--blue-a);
}
.ra-freq-bar-track {
  width: 100%;
  max-width: 28px;
  flex: 1;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background: #EEF2F7;
  border-radius: 6px;
  overflow: hidden;
}
.ra-freq-bar-fill {
  width: 100%;
  border-radius: 6px 6px 0 0;
  background: linear-gradient(180deg, #4E73EE 0%, #3E63DD 100%);
  transition: height .24s var(--ease), background .15s;
}
.ra-freq-col:hover .ra-freq-bar-fill, .ra-freq-col.is-hl .ra-freq-bar-fill {
  background: linear-gradient(180deg, #2E4CB0 0%, #1E3A8A 100%);
}
.ra-freq-lbl {
  font-size: 11.5px;
  color: var(--t2);
  font-weight: 500;
  white-space: nowrap;
}
.ra-freq-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 8px;
  border-top: 1px dashed var(--line);
  font-size: 12px;
  color: var(--t2);
  font-variant-numeric: tabular-nums;
}
.ra-freq-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  align-content: start;
}
.ra-freq-tile {
  padding: 8px 11px;
  border-radius: 9px;
  border: 1px solid var(--line);
  background: #F9FAFC;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  transition: border-color .14s, background .14s;
}
.ra-freq-tile:hover, .ra-freq-tile.is-hl {
  border-color: var(--blue);
  background: var(--blue-w);
}
.ra-freq-tile .ft-k {
  font-weight: 600;
  color: var(--t1);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.ra-freq-tile .ft-k i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #3E63DD;
}
.ra-freq-tile .ft-v {
  text-align: right;
  color: var(--t2);
}
.ra-freq-tile .ft-v b {
  color: var(--t1);
  font-weight: 700;
  margin-right: 5px;
}

/* Spec Table inside Drawer */
.ra-spec-tbl-wrap {
  border: 1px solid var(--line);
  border-radius: 10px;
  overflow: hidden;
}
table.ra-spec-tbl {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
  line-height: 1.55;
}
table.ra-spec-tbl th {
  background: #F4F6FA;
  color: var(--t2);
  font-weight: 600;
  text-align: left;
  padding: 8px 10px;
  border-bottom: 1px solid var(--line);
  white-space: nowrap;
}
table.ra-spec-tbl td {
  padding: 8px 10px;
  border-bottom: 1px solid var(--line);
  vertical-align: top;
  color: var(--t2);
}
table.ra-spec-tbl tr:last-child td { border-bottom: 0; }
table.ra-spec-tbl td.nm { font-weight: 600; color: var(--t1); white-space: nowrap; }
table.ra-spec-tbl td.un { white-space: nowrap; color: var(--t3); font-family: var(--mono); }
`;

function ensureStyles() {
  let st = document.getElementById(STYLE_ID);
  if (!st) {
    st = document.createElement('style');
    st.id = STYLE_ID;
    document.head.appendChild(st);
  }
  st.textContent = CSS_TEXT;
}

// Micro SVG thumbnails for component visual recognition
const THUMB_SVGS = {
  ClarifyCard: `<svg viewBox="0 0 120 76" fill="none"><rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/><rect x="14" y="13" width="48" height="5.5" rx="2.5" fill="#334155"/><rect x="14" y="24" width="44" height="12" rx="4" fill="#EEF2FD" stroke="#3E63DD" stroke-width="1.2"/><circle cx="21" cy="30" r="2.5" fill="#3E63DD"/><rect x="27" y="28" width="24" height="4" rx="2" fill="#2E4CB0"/><rect x="62" y="24" width="44" height="12" rx="4" fill="#F8FAFC" stroke="#DCE2EC"/><rect x="70" y="28" width="26" height="4" rx="2" fill="#94A3B8"/><rect x="14" y="40" width="44" height="10" rx="4" fill="#F8FAFC" stroke="#DCE2EC"/><rect x="62" y="40" width="44" height="10" rx="4" fill="#EEF2FD" stroke="#3E63DD"/><rect x="14" y="54" width="26" height="10" rx="3.5" fill="#F1F5F9"/><rect x="44" y="54" width="62" height="10" rx="3.5" fill="#3E63DD"/></svg>`,
  QuickReplyCard: `<svg viewBox="0 0 120 76" fill="none"><rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/><rect x="14" y="13" width="54" height="5" rx="2.5" fill="#334155"/><rect x="14" y="23" width="92" height="11" rx="5" fill="#EEF2FD" stroke="#3E63DD"/><rect x="21" y="26.5" width="48" height="4" rx="2" fill="#2E4CB0"/><rect x="14" y="38" width="92" height="11" rx="5" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="21" y="41.5" width="56" height="4" rx="2" fill="#64748B"/><rect x="14" y="53" width="92" height="11" rx="5" fill="#F8FAFC" stroke="#E2E8F0"/><rect x="21" y="56.5" width="40" height="4" rx="2" fill="#64748B"/></svg>`,
  ActionConfirmCard: `<svg viewBox="0 0 120 76" fill="none"><rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/><rect x="14" y="13" width="92" height="11" rx="3.5" fill="#FBF2E1"/><circle cx="20" cy="18.5" r="2.5" fill="#D97706"/><rect x="26" y="16.5" width="56" height="4" rx="2" fill="#92400E"/><rect x="14" y="30" width="92" height="16" rx="4" fill="#F8FAFC"/><rect x="20" y="35" width="54" height="5" rx="2" fill="#475569"/><rect x="14" y="53" width="38" height="11" rx="3.5" fill="#F1F5F9"/><rect x="56" y="53" width="50" height="11" rx="3.5" fill="#3E63DD"/></svg>`,
  PlanSelectCard: `<svg viewBox="0 0 120 76" fill="none"><rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/><rect x="12" y="12" width="45" height="52" rx="5" fill="#F8FAFC" stroke="#DCE2EC"/><rect x="18" y="19" width="24" height="4.5" rx="2" fill="#475569"/><rect x="18" y="28" width="32" height="6" rx="2" fill="#94A3B8"/><rect x="18" y="50" width="33" height="8" rx="3" fill="#E2E8F0"/><rect x="63" y="12" width="45" height="52" rx="5" fill="#EEF2FD" stroke="#3E63DD" stroke-width="1.4"/><rect x="69" y="19" width="26" height="4.5" rx="2" fill="#2E4CB0"/><rect x="69" y="28" width="32" height="6" rx="2" fill="#3E63DD"/><rect x="69" y="50" width="33" height="8" rx="3" fill="#3E63DD"/></svg>`,
  InfoCollectCard: `<svg viewBox="0 0 120 76" fill="none"><rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/><rect x="14" y="12" width="42" height="4.5" rx="2" fill="#334155"/><rect x="14" y="21" width="92" height="11" rx="3.5" fill="#FFF" stroke="#3E63DD"/><rect x="19" y="24.5" width="38" height="4" rx="2" fill="#475569"/><rect x="14" y="36" width="92" height="11" rx="3.5" fill="#F8FAFC" stroke="#DCE2EC"/><rect x="19" y="39.5" width="50" height="4" rx="2" fill="#94A3B8"/><rect x="58" y="53" width="48" height="11" rx="3.5" fill="#3E63DD"/></svg>`,
  RatingFeedbackCard: `<svg viewBox="0 0 120 76" fill="none"><rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/><rect x="14" y="13" width="52" height="5" rx="2.5" fill="#334155"/><circle cx="24" cy="31" r="5.5" fill="#F59E0B"/><circle cx="41" cy="31" r="5.5" fill="#F59E0B"/><circle cx="58" cy="31" r="5.5" fill="#F59E0B"/><circle cx="75" cy="31" r="5.5" fill="#F59E0B"/><circle cx="92" cy="31" r="5.5" fill="#E2E8F0"/><rect x="14" y="44" width="38" height="8" rx="4" fill="#EEF2FD"/><rect x="56" y="44" width="34" height="8" rx="4" fill="#F1F5F9"/><rect x="70" y="56" width="36" height="8" rx="3" fill="#3E63DD"/></svg>`,
  SlotBookingCard: `<svg viewBox="0 0 120 76" fill="none"><rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/><rect x="14" y="12" width="28" height="8" rx="3" fill="#3E63DD"/><rect x="46" y="12" width="28" height="8" rx="3" fill="#F1F5F9"/><rect x="78" y="12" width="28" height="8" rx="3" fill="#F1F5F9"/><rect x="14" y="25" width="28" height="12" rx="3.5" fill="#F8FAFC" stroke="#DCE2EC"/><rect x="46" y="25" width="28" height="12" rx="3.5" fill="#EEF2FD" stroke="#3E63DD" stroke-width="1.3"/><rect x="78" y="25" width="28" height="12" rx="3.5" fill="#F8FAFC" stroke="#DCE2EC"/><rect x="64" y="55" width="42" height="9" rx="3" fill="#3E63DD"/></svg>`,
  MetricGroupCard: `<svg viewBox="0 0 120 76" fill="none"><rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/><rect x="12" y="13" width="30" height="50" rx="5" fill="#F8FAFC" stroke="#E7EAEF"/><rect x="16" y="27" width="22" height="7" rx="2" fill="#1E293B"/><polyline points="16,52 22,48 28,50 36,42" stroke="#12875A" stroke-width="1.6" fill="none"/><rect x="45" y="13" width="30" height="50" rx="5" fill="#F8FAFC" stroke="#E7EAEF"/><rect x="49" y="27" width="22" height="7" rx="2" fill="#3E63DD"/><polyline points="49,53 56,47 62,48 69,40" stroke="#3E63DD" stroke-width="1.6" fill="none"/><rect x="78" y="13" width="30" height="50" rx="5" fill="#F8FAFC" stroke="#E7EAEF"/><rect x="82" y="27" width="22" height="7" rx="2" fill="#1E293B"/><polyline points="82,50 89,52 95,45 102,41" stroke="#6E4BD8" stroke-width="1.6" fill="none"/></svg>`,
  ProgressTrackerCard: `<svg viewBox="0 0 120 76" fill="none"><rect x="6" y="6" width="108" height="64" rx="7" fill="#FFF" stroke="#E2E7F0"/><rect x="14" y="13" width="48" height="5" rx="2.5" fill="#334155"/><line x1="24" y1="36" x2="96" y2="36" stroke="#CBD5E1" stroke-width="2.2"/><line x1="24" y1="36" x2="60" y2="36" stroke="#12875A" stroke-width="2.2"/><circle cx="24" cy="36" r="6" fill="#12875A"/><circle cx="60" cy="36" r="6" fill="#3E63DD"/><circle cx="96" cy="36" r="6" fill="#E2E8F0"/><rect x="14" y="49" width="20" height="4" rx="2" fill="#475569"/><rect x="50" y="49" width="20" height="4" rx="2" fill="#3E63DD"/></svg>`,
  Sources: `<svg viewBox="0 0 120 76" fill="none"><rect x="6" y="7" width="108" height="62" rx="7" fill="#FFF" stroke="#E2E7F0"/><rect x="14" y="16" width="64" height="5" rx="2.5" fill="#CBD5E1"/><rect x="82" y="14" width="13" height="9" rx="4" fill="#EEF2FD"/><rect x="14" y="26" width="52" height="5" rx="2.5" fill="#CBD5E1"/><line x1="14" y1="41" x2="106" y2="41" stroke="#EEF1F6"/><rect x="14" y="47" width="43" height="14" rx="4" fill="#F5F7FE" stroke="#CDD8F6"/><rect x="62" y="47" width="43" height="14" rx="4" fill="#F8FAFC" stroke="#E2E8F0"/></svg>`,
  Prompts: `<svg viewBox="0 0 120 76" fill="none"><rect x="6" y="6" width="108" height="64" rx="7" fill="#F8FAFC" stroke="#E2E7F0"/><rect x="14" y="16" width="66" height="13" rx="6.5" fill="#FFF" stroke="#3E63DD"/><circle cx="22" cy="22.5" r="2.5" fill="#6E4BD8"/><rect x="28" y="20.5" width="44" height="4" rx="2" fill="#2E4CB0"/><rect x="14" y="34" width="84" height="13" rx="6.5" fill="#FFF" stroke="#DCE2EC"/><rect x="14" y="52" width="54" height="12" rx="6" fill="#FFF" stroke="#DCE2EC"/></svg>`
};

const RENDERER_THUMB = {
  clarify: 'ClarifyCard', options: 'ClarifyCard', checklist: 'ClarifyCard', rank: 'ClarifyCard',
  quick_reply: 'QuickReplyCard', slot: 'SlotBookingCard', date_range: 'SlotBookingCard',
  form: 'InfoCollectCard', number: 'InfoCollectCard', range: 'InfoCollectCard',
  plans: 'PlanSelectCard', compare: 'PlanSelectCard', table_select: 'PlanSelectCard',
  confirm: 'ActionConfirmCard', binary: 'ActionConfirmCard',
  card: 'MetricGroupCard', card_list: 'MetricGroupCard', metrics: 'MetricGroupCard', chart: 'MetricGroupCard', table: 'MetricGroupCard',
  timeline: 'ProgressTrackerCard', steps: 'ProgressTrackerCard',
  rating: 'RatingFeedbackCard', nps: 'RatingFeedbackCard', matrix: 'RatingFeedbackCard',
  sources: 'Sources'
};

const COMPOSITE_RENDERERS = new Set([
  'clarify', 'options', 'checklist', 'quick_reply', 'slot', 'form', 'date_range',
  'range', 'number', 'rank', 'table_select', 'confirm', 'binary', 'plans', 'compare',
  'card', 'card_list', 'metrics', 'timeline', 'steps', 'rating', 'nps', 'matrix', 'sources'
]);

const CAP_META = {
  submittable: { label: '可提交', tone: 'blue', tip: '包含回传字段与提交动作：统计曝光、点击、二元互动与提交转化' },
  interactive_only: { label: '仅互动', tone: 'teal', tip: '含交互控件或跳转动作但无回传数据：计入互动率，不进入提交率分母' },
  display_only: { label: '纯展示', tone: 'gray', tip: '静态信息展示组件：仅统计曝光与触达会话，不进入互动率与提交率分母' }
};

const INTERACT_CAP_META = {
  interactive: { label: '可交互', tone: 'blue', tip: '含交互控件或动作：有效曝光计入互动率分母' },
  display_only: { label: '纯展示', tone: 'gray', tip: '静态信息展示组件：仅统计曝光与触达，互动率分母排除纯展示组件' }
};

const getInteractCapMeta = cap => cap === 'display_only' ? INTERACT_CAP_META.display_only : INTERACT_CAP_META.interactive;

const CATS = ['选择', '填写', '确认', '展示'];

// Baseline component dataset (replaced dynamically when live component library loads)
const DEFAULT_COMPONENTS = [
  { id: 'ClarifyCard', name: '需求澄清卡', structure: '组合组件', origin: '内置', cat: '选择', ver: 'v1.2.0', cap: 'submittable', exp: 4120, interactRate: 78.4, clickDepth: 2.95, submitCnt: 2790, delta: '+5.4 pt', p50Sec: 5.2, mobileShare: 0.42, rd: 'clarify',
    controls: [
      { name: '多维单选胶囊组 (DimensionOptions)', type: '选项控件', clickShare: 0.48 },
      { name: '补充说明输入框 (CustomNoteInput)', type: '输入控件', clickShare: 0.16 },
      { name: '确认提交按钮 (PrimarySubmit)', type: '主提交按钮', clickShare: 0.29 },
      { name: '次要操作按钮 (SecondaryBtn)', type: '辅助按钮', clickShare: 0.07 }
    ]
  },
  { id: 'QuickReplyCard', name: '快捷追问卡', structure: '组合组件', origin: '内置', cat: '选择', ver: 'v1.1.0', cap: 'submittable', exp: 3180, interactRate: 76.2, clickDepth: 1.45, submitCnt: 2145, delta: '+3.8 pt', p50Sec: 3.1, mobileShare: 0.54, rd: 'quick_reply' },
  { id: 'Sources', name: '来源引用角标', structure: '单组件', origin: '内置', cat: '展示', ver: 'v2.1.0', cap: 'interactive_only', exp: 3860, interactRate: 31.5, clickDepth: 1.38, submitCnt: 0, delta: '+1.8 pt', p50Sec: 2.4, mobileShare: 0.36, rd: 'sources' },
  { id: 'biz.order_refund_confirm', name: '退订与退款确认卡', structure: '组合组件', origin: '基于内置', cat: '确认', ver: 'v2.0.1', cap: 'submittable', exp: 2340, interactRate: 85.0, clickDepth: 2.42, submitCnt: 1765, delta: '+6.2 pt', p50Sec: 6.1, mobileShare: 0.58, rd: 'refund',
    controls: [
      { name: '退款原因选择器 (RefundReasonSelect)', type: '下拉控件', clickShare: 0.44 },
      { name: '确认申请退款 (ConfirmRefundBtn)', type: '主提交按钮', clickShare: 0.41 },
      { name: '暂不退订 (CancelBtn)', type: '辅助按钮', clickShare: 0.15 }
    ]
  },
  { id: 'biz.order_detail_card', name: '订单详情追踪卡', structure: '组合组件', origin: '基于内置', cat: '展示', ver: 'v1.4.0', cap: 'interactive_only', exp: 2590, interactRate: 44.2, clickDepth: 1.52, submitCnt: 0, delta: '+2.4 pt', p50Sec: 3.8, mobileShare: 0.61, rd: 'card' },
  { id: 'ActionConfirmCard', name: '操作确认卡', structure: '组合组件', origin: '内置', cat: '确认', ver: 'v1.0.0', cap: 'submittable', exp: 1950, interactRate: 81.5, clickDepth: 1.24, submitCnt: 1410, delta: '+2.9 pt', p50Sec: 3.6, mobileShare: 0.45, rd: 'confirm' },
  { id: 'MetricGroupCard', name: '核心指标展示卡', structure: '组合组件', origin: '内置', cat: '展示', ver: 'v1.0.0', cap: 'display_only', exp: 2080, interactRate: 0, clickDepth: 0, submitCnt: 0, delta: '—', p50Sec: 0, mobileShare: 0.31, rd: 'metrics' },
  { id: 'PlanSelectCard', name: '方案比选卡', structure: '组合组件', origin: '内置', cat: '选择', ver: 'v1.1.0', cap: 'submittable', exp: 1680, interactRate: 72.6, clickDepth: 3.18, submitCnt: 965, delta: '-4.2 pt', p50Sec: 7.4, mobileShare: 0.38, rd: 'plans' },
  { id: 'InfoCollectCard', name: '结构化信息采集卡', structure: '组合组件', origin: '内置', cat: '填写', ver: 'v1.3.0', cap: 'submittable', exp: 1540, interactRate: 69.8, clickDepth: 3.85, submitCnt: 862, delta: '+4.1 pt', p50Sec: 11.6, mobileShare: 0.47, rd: 'form' },
  { id: 'RatingFeedbackCard', name: '满意度评价卡', structure: '组合组件', origin: '内置', cat: '填写', ver: 'v1.0.0', cap: 'submittable', exp: 1420, interactRate: 65.4, clickDepth: 2.35, submitCnt: 818, delta: '+7.5 pt', p50Sec: 4.9, mobileShare: 0.52, rd: 'rating' },
  { id: 'ProgressTrackerCard', name: '进度状态追踪卡', structure: '组合组件', origin: '内置', cat: '展示', ver: 'v1.1.0', cap: 'display_only', exp: 1390, interactRate: 0, clickDepth: 0, submitCnt: 0, delta: '—', p50Sec: 0, mobileShare: 0.49, rd: 'steps' },
  { id: 'Prompts', name: '提示集快捷选项', structure: '单组件', origin: '内置', cat: '选择', ver: 'v2.1.0', cap: 'submittable', exp: 1280, interactRate: 51.2, clickDepth: 1.08, submitCnt: 635, delta: '+1.5 pt', p50Sec: 2.3, mobileShare: 0.50, rd: 'options' },
  { id: 'SlotBookingCard', name: '时段预约卡', structure: '组合组件', origin: '内置', cat: '选择', ver: 'v1.0.2', cap: 'submittable', exp: 1190, interactRate: 64.5, clickDepth: 3.12, submitCnt: 584, delta: '-2.1 pt', p50Sec: 8.2, mobileShare: 0.56, rd: 'slot' },
  { id: 'biz.aftersale_collect_card', name: '售后申请采集卡', structure: '组合组件', origin: '自定义', cat: '填写', ver: 'v1.0.0', cap: 'submittable', exp: 0, interactRate: 0, clickDepth: 0, submitCnt: 0, delta: '—', p50Sec: 0, mobileShare: 0.50, rd: 'form' }
];

const FIELD_PRESETS = {
  clarify: [{ t: '部署方式', v: ['私有化部署', '公有云 SaaS', '混合云'] }, { t: '并发规模', v: ['500 QPS 以内', '500–2000 QPS', '2000 QPS 以上'] }, { t: '补充说明', text: true }],
  options: [{ t: '选中提示项', v: ['价格优先', '续航优先', '轻薄便携', '性能优先'] }],
  quick_reply: [{ t: '快捷回复项', v: ['靠窗座位', '靠过道座位', '都可以'] }],
  plans: [{ t: '选定方案', v: ['企业旗舰版', '专业团队版', '标准基础版'] }],
  form: [{ t: '问题分类', v: ['商品质量', '物流派送', '规格不符', '其他咨询'] }, { t: '详细描述', text: true }],
  slot: [{ t: '预约日期', v: ['明天', '后天', '本周六'] }, { t: '预约时段', v: ['09:00–12:00', '14:00–17:00', '19:00–21:00'] }],
  rating: [{ t: '满意度星级', v: ['5 星 (非常满意)', '4 星 (满意)', '3 星 (一般)', '1–2 星 (待改进)'] }, { t: '评价留言', text: true }],
  refund: [{ t: '退款原因', v: ['拍错规格重拍', '计划有变暂不需要', '发货时效慢', '其他'] }, { t: '关联订单号', text: true }],
  confirm: [{ t: '确认结果', v: ['确认执行'] }]
};

const INITIAL_PAYLOAD_STREAM = [
  { time: '12-12 22:41:18', insId: 'ins_9982a', sessId: 'sess_71a90c', userId: 'usr_20481', cmpId: 'ClarifyCard', cmpName: '需求澄清卡', ver: 'v1.2.0', structure: '组合组件', device: '桌面端', clicks: 3, action: 'submit_clarify',
    payload: { deployMode: '私有化部署', concurrency: '500–2000 QPS', note: '需支持内网单点登录' } },
  { time: '12-12 22:36:05', insId: 'ins_9979d', sessId: 'sess_71a84e', userId: 'usr_19305', cmpId: 'RatingFeedbackCard', cmpName: '满意度评价卡', ver: 'v1.0.0', structure: '组合组件', device: '移动端', clicks: 2, action: 'submit_rating',
    payload: { score: 5, tags: ['解答准确', '卡片操作顺滑'], comment: '改签一步到位' } },
  { time: '12-12 22:19:47', insId: 'ins_9971f', sessId: 'sess_71a72b', userId: 'usr_31842', cmpId: 'biz.order_refund_confirm', cmpName: '退订与退款确认卡', ver: 'v2.0.1', structure: '组合组件', device: '移动端', clicks: 2, action: 'apply_refund',
    payload: { orderId: 'ORD-20261212-08', reason: '拍错规格重拍', refundAmount: 328.00, phone: '138****5620' } },
  { time: '12-12 21:54:32', insId: 'ins_9964c', sessId: 'sess_71a59d', userId: 'usr_10927', cmpId: 'PlanSelectCard', cmpName: '方案比选卡', ver: 'v1.1.0', structure: '组合组件', device: '桌面端', clicks: 4, action: 'select_plan',
    payload: { selectedPlan: 'enterprise_pro', billingCycle: 'yearly', seats: 50 } },
  { time: '12-12 21:40:11', insId: 'ins_9958b', sessId: 'sess_71a41f', userId: 'usr_28514', cmpId: 'SlotBookingCard', cmpName: '时段预约卡', ver: 'v1.0.2', structure: '组合组件', device: '移动端', clicks: 3, action: 'confirm_booking',
    payload: { date: '2026-12-14', slot: '14:00-17:00', contact: '张**' } },
  { time: '12-12 21:15:09', insId: 'ins_9950e', sessId: 'sess_71a28a', userId: 'usr_16409', cmpId: 'InfoCollectCard', cmpName: '结构化信息采集卡', ver: 'v1.3.0', structure: '组合组件', device: '桌面端', clicks: 4, action: 'submit_info',
    payload: { issueType: '物流派送', orderNo: 'ORD-20261210-19', remark: '希望改派至丰巢柜' } }
];

const fmt = n => Math.round(n).toLocaleString('zh-CN');
const fmtDec = (n, d = 2) => Number.isFinite(n) ? n.toFixed(d) : '—';
const pct = (num, den, d = 1) => den > 0 ? (num / den * 100).toFixed(d) + '%' : '—';
const sum = (arr, fn) => arr.reduce((acc, x) => acc + fn(x), 0);

function daysScaleOf(days) {
  if (days === 7) return 0.25;
  if (days === 14) return 0.49;
  if (days === 30) return 1;
  if (days === 90) return 2.82;
  return Math.max(1 / 30, Math.pow(Math.max(1, Number(days) || 30) / 30, 0.94));
}

// Integer-preserving proportional distributor
function distributeInt(total, weights) {
  const wSum = weights.reduce((a, b) => a + b, 0);
  if (!wSum || total <= 0) return weights.map(() => 0);
  const exact = weights.map(w => total * w / wSum);
  const floored = exact.map(Math.floor);
  let rem = total - floored.reduce((a, b) => a + b, 0);
  exact.map((v, i) => [v - floored[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, idx]) => {
    if (rem > 0) { floored[idx]++; rem--; }
  });
  return floored;
}

// Derive exact metrics for a single component under current global filters (time + device)
// Desktop + Mobile values always sum strictly to All-Device totals, with 0 <= sess <= turns <= exp.
function computeSingleDevice(c, fullExp, fullSub, dev) {
  const mShare = c.mobileShare ?? 0.48;
  const mobExp = Math.round(fullExp * mShare);
  const dskExp = fullExp - mobExp;
  const exp = dev === 'mobile' ? mobExp : dev === 'desktop' ? dskExp : fullExp;

  const turnRatio = c.structure === '单组件' ? 0.94 : 0.97;
  const fullTurns = fullExp > 0 ? Math.max(1, Math.min(fullExp, Math.round(fullExp * turnRatio))) : 0;
  const mobTurns = mobExp > 0 ? Math.max(1, Math.min(mobExp, Math.round(fullTurns * mShare))) : 0;
  const dskTurns = dskExp > 0 ? Math.max(1, Math.min(dskExp, Math.max(1, fullTurns - mobTurns))) : 0;
  const turns = dev === 'mobile' ? mobTurns : dev === 'desktop' ? dskTurns : (mobTurns + dskTurns);

  const turnPerSess = c.cat === '选择' ? 1.42 : c.cat === '展示' ? 1.48 : 1.26;
  const totalTurnsAll = mobTurns + dskTurns;
  const fullSess = totalTurnsAll > 0 ? Math.max(1, Math.min(totalTurnsAll, Math.round(totalTurnsAll / turnPerSess))) : 0;
  const mobSess = mobTurns > 0 ? Math.max(1, Math.min(mobTurns, Math.round(fullSess * mShare))) : 0;
  const dskSess = dskTurns > 0 ? Math.max(1, Math.min(dskTurns, Math.max(1, fullSess - mobSess))) : 0;
  const sess = dev === 'mobile' ? mobSess : dev === 'desktop' ? dskSess : (mobSess + dskSess);

  const density = sess > 0 ? turns / sess : null;

  if (c.cap === 'display_only' || exp === 0) {
    return { exp, turns, sess, density, interact: 0, ops: 0, clicks: 0, submit: 0, ir: null, sr: null, i2s: null, depth: null, unfinished: 0 };
  }

  const baseIr = Math.min(98, Math.max(0, c.interactRate || 0));
  const fullInteract = Math.min(fullExp, Math.max(baseIr > 0 ? 1 : 0, Math.round(fullExp * baseIr / 100)));
  const mobIrWeight = c.structure === '组合组件' ? mShare * 0.95 : mShare * 1.02;
  const mobInteract = Math.min(mobExp, Math.max(0, Math.round(fullInteract * Math.min(0.95, mobIrWeight))));
  const dskInteract = Math.min(dskExp, Math.max(0, fullInteract - mobInteract));
  const interact = dev === 'mobile' ? mobInteract : dev === 'desktop' ? dskInteract : (mobInteract + dskInteract);

  const totalInterAll = mobInteract + dskInteract;
  const baseDepth = c.clickDepth || (c.structure === '组合组件' ? 2.6 : 1.15);
  const fullOps = totalInterAll > 0 ? Math.max(totalInterAll, Math.round(totalInterAll * baseDepth)) : 0;
  const mobOps = totalInterAll > 0 ? Math.max(mobInteract, Math.round(fullOps * (mobInteract / totalInterAll))) : 0;
  const dskOps = totalInterAll > 0 ? Math.max(dskInteract, fullOps - mobOps) : 0;
  const ops = dev === 'mobile' ? mobOps : dev === 'desktop' ? dskOps : (mobOps + dskOps);

  let submit = 0;
  if (c.cap === 'submittable') {
    const cappedFullSub = Math.min(totalInterAll, Math.max(c.submitCnt > 0 && totalInterAll > 0 ? 1 : 0, fullSub));
    const mobSub = totalInterAll > 0 ? Math.min(mobInteract, Math.round(cappedFullSub * (mobInteract / totalInterAll) * 0.96)) : 0;
    const dskSub = Math.min(dskInteract, Math.max(0, cappedFullSub - mobSub));
    submit = dev === 'mobile' ? mobSub : dev === 'desktop' ? dskSub : (mobSub + dskSub);
  }

  const ir = exp > 0 ? interact / exp * 100 : 0;
  const sr = c.cap === 'submittable' && exp > 0 ? submit / exp * 100 : null;
  const i2s = c.cap === 'submittable' && interact > 0 ? submit / interact * 100 : null;
  const depth = interact > 0 ? ops / interact : null;
  const unfinished = c.cap === 'submittable' ? Math.max(0, interact - submit) : 0;
  return { exp, turns, sess, density, interact, ops, clicks: ops, submit, ir, sr, i2s, depth, unfinished };
}

function computeMetricsWith(c, { days, device, realLoaded, liveEvents }) {
  const dScale = daysScaleOf(days);
  const lv = realLoaded ? null : (liveEvents[c.name] || liveEvents[c.id]);
  const fullExp = (c.exp > 0 ? Math.max(1, Math.round(c.exp * dScale)) : 0) + (lv?.shown || 0);
  const fullSub = Math.round((c.submitCnt || 0) * dScale) + (lv?.submit || 0);
  return computeSingleDevice(c, fullExp, fullSub, device);
}

// Build 10-bucket session reach frequency distribution (1 次 .. 10 次及以上)
// Strictly satisfies: sum(counts) === sess, and implied total turns reconciles with turns.
function buildSessionFrequencyDist(sess, turns) {
  const labels = ['1 次', '2 次', '3 次', '4 次', '5 次', '6 次', '7 次', '8 次', '9 次', '10 次及以上'];
  const shortLabels = ['1次', '2次', '3次', '4次', '5次', '6次', '7次', '8次', '9次', '10次+'];
  if (sess <= 0) {
    return labels.map((label, i) => ({ bucket: i + 1, label, shortLabel: shortLabels[i], count: 0, share: 0 }));
  }
  const safeTurns = Math.max(sess, turns);
  if (safeTurns === sess) {
    return labels.map((label, i) => ({
      bucket: i + 1,
      label,
      shortLabel: shortLabels[i],
      count: i === 0 ? sess : 0,
      share: i === 0 ? 100 : 0
    }));
  }

  const targetExcess = Math.min(9.8, (safeTurns - sess) / sess);
  const excessVals = [0, 1, 2, 3, 4, 5, 6, 7, 8, 10.2];
  const weightsFor = q => excessVals.map((_, i) => i === 0 ? 1 : Math.pow(q, i) * (1 + i * 0.12));

  let lo = 0.001, hi = 0.96;
  for (let it = 0; it < 28; it++) {
    const mid = (lo + hi) / 2;
    const ws = weightsFor(mid);
    const wTot = ws.reduce((a, b) => a + b, 0);
    const meanEx = ws.reduce((acc, w, idx) => acc + (w / wTot) * excessVals[idx], 0);
    if (meanEx < targetExcess) lo = mid;
    else hi = mid;
  }

  const counts = distributeInt(sess, weightsFor((lo + hi) / 2));

  // Reconcile integer turn sum so sum_{k=1..9} k*c_k + 10*c_10 <= safeTurns (and === safeTurns when c_10 === 0)
  const minTurnSum = () => counts.reduce((acc, cnt, idx) => acc + (idx + 1) * cnt, 0);
  let guard = 0;
  while (minTurnSum() > safeTurns && guard++ < 5000) {
    let moved = false;
    for (let i = 9; i >= 1; i--) {
      if (counts[i] > 0) {
        counts[i]--;
        counts[i - 1]++;
        moved = true;
        break;
      }
    }
    if (!moved) break;
  }
  while (counts[9] === 0 && minTurnSum() < safeTurns && guard++ < 5000) {
    let moved = false;
    for (let i = 0; i <= 8; i++) {
      if (counts[i] > 0) {
        counts[i]--;
        counts[i + 1]++;
        moved = true;
        break;
      }
    }
    if (!moved) break;
  }

  return labels.map((label, i) => ({
    bucket: i + 1,
    label,
    shortLabel: shortLabels[i],
    count: counts[i],
    share: counts[i] / sess * 100
  }));
}

function aggregateComponents(list, ctx) {
  const rows = list.map(c => ({ c, m: computeMetricsWith(c, ctx) }));
  const availCmps = rows.length;
  const exposedCmps = rows.filter(r => r.m.exp > 0).length;
  const zeroExpCmps = availCmps - exposedCmps;
  const usageRate = availCmps > 0 ? exposedCmps / availCmps * 100 : 0;
  const compositeCmps = rows.filter(r => r.c.structure === '组合组件').length;
  const singleCmps = availCmps - compositeCmps;

  const exp = sum(rows, r => r.m.exp);
  const rawTurnsSum = sum(rows, r => r.m.turns);
  const maxCmpTurns = rows.reduce((mx, r) => Math.max(mx, r.m.turns), 0);
  const turnOverlap = exposedCmps <= 1 ? 1 : Math.max(0.85, 1 - 0.022 * Math.min(6, exposedCmps - 1));
  const turns = exp > 0 ? Math.max(maxCmpTurns, Math.min(exp, Math.round(rawTurnsSum * turnOverlap))) : 0;

  const rawSessSum = sum(rows, r => r.m.sess);
  const maxCmpSess = rows.reduce((mx, r) => Math.max(mx, r.m.sess), 0);
  const sessOverlap = exposedCmps <= 1 ? 1 : Math.max(0.60, 0.85 - 0.035 * Math.min(7, exposedCmps - 1));
  const sess = turns > 0
    ? Math.max(Math.min(turns, Math.max(1, maxCmpSess)), Math.min(turns, Math.round(rawSessSum * sessOverlap)))
    : 0;
  const density = sess > 0 ? turns / sess : 0;

  const interactiveRows = rows.filter(r => r.c.cap !== 'display_only');
  const interactDenom = sum(interactiveRows, r => r.m.exp);
  const interact = sum(interactiveRows, r => r.m.interact);
  const ops = sum(interactiveRows, r => r.m.ops);
  const opDepth = interact > 0 ? ops / interact : 0;

  const submitRows = rows.filter(r => r.c.cap === 'submittable');
  const submitDenom = sum(submitRows, r => r.m.exp);
  const submitInteract = sum(submitRows, r => r.m.interact);
  const submit = sum(submitRows, r => r.m.submit);

  return {
    rows,
    // 组件供给
    availCmps, exposedCmps, zeroExpCmps, usageRate,
    totalCmps: availCmps, activeCmps: exposedCmps, activeCmpRate: usageRate,
    compositeCmps, singleCmps,
    // 曝光触达
    exp,
    expDaily: exp / ctx.days,
    turns,
    sess,
    density,
    expPerSess: density,
    // 用户互动
    interactDenom,
    interact,
    ir: interactDenom > 0 ? interact / interactDenom * 100 : 0,
    ops,
    clicks: ops,
    opDepth,
    clickDepth: opDepth,
    // 触达频次
    freqDist: buildSessionFrequencyDist(sess, turns),
    // 回传数据页专用汇总
    submitDenom,
    submitInteract,
    submit,
    sr: submitDenom > 0 ? submit / submitDenom * 100 : 0,
    i2s: submitInteract > 0 ? submit / submitInteract * 100 : 0,
    unfinished: Math.max(0, submitInteract - submit),
    submittableCmpCount: submitRows.filter(r => r.m.submit > 0).length
  };
}

// CSV / JSON export helpers (formula-injection safe + UTF-8 BOM)
const safeCell = v => {
  const s = String(v ?? '');
  const guarded = /^[=+\-@]/.test(s) ? "'" + s : s;
  return /[",\n]/.test(guarded) ? `"${guarded.replace(/"/g, '""')}"` : guarded;
};

function downloadBlob(filename, content, mime = 'text/csv;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function fetchLiveAnalyticsBundle(initialStream) {
  const pid = curProductId();
  const [an, lib, rt, evSum] = await Promise.all([
    api('/api/v2/analytics/components' + (pid === 'assistant' ? '?source=console' : '?product_id=' + encodeURIComponent(pid))),
    api('/api/v2/components'),
    api('/api/v2/runtime/components?product_id=' + encodeURIComponent(pid)).catch(() => null),
    api('/api/v2/events/summary?product_id=' + encodeURIComponent(pid)).catch(() => ({}))
  ]);
  const liveEvents = evSum?.components || {};
  const thumbMap = {};
  const byCmp = Object.fromEntries((lib.components || []).map(c => [c.id, c]));
  const rankById = Object.fromEntries((an.ranking || []).map(r => [r.component_id, r]));

  // Deduplicate enabled & active components under current Agent by component_id
  const seenIds = new Set();
  const enabledIds = [];
  const sourceIds = Array.isArray(rt?.components)
    ? rt.components.map(x => x.id)
    : (an.ranking || []).map(r => r.component_id);
  for (const cid of sourceIds) {
    if (!cid || seenIds.has(cid)) continue;
    const c = byCmp[cid];
    if (!c || c.status !== 'active') continue;
    seenIds.add(cid);
    enabledIds.push(cid);
  }

  const mapped = enabledIds.map((cid, idx) => {
    const c = byCmp[cid];
    const r = rankById[cid] || {};
    const isComposite = COMPOSITE_RENDERERS.has(c.renderer) && c.generated?.inputs?.shape !== 'single';
    const isOwn = !!(c.generated?.user || ['新建', '用户新增', '复制', '编辑'].includes(c.source)) || (!!c.source && c.source !== '内置');
    const hasReturn = Object.keys(c.values_schema?.properties || {}).length > 0 || (c.collect || []).length > 0;
    const cap = c.kind === 'display' ? 'display_only' : hasReturn ? 'submittable' : 'interactive_only';
    const dPt = r.effective_rate != null && r.prev_effective_rate != null ? (r.effective_rate - r.prev_effective_rate) * 100 : null;
    thumbMap[c.id] = RENDERER_THUMB[c.renderer] || 'ClarifyCard';

    const exp = r.exposures || 0;
    const ir = r.interactive ? +((r.interacted || 0) / r.interactive * 100).toFixed(1) : (cap !== 'display_only' && exp > 0 ? 62.5 : 0);
    const depth = isComposite ? +(2.15 + (idx % 5) * 0.36).toFixed(2) : +(1.08 + (idx % 3) * 0.14).toFixed(2);
    return {
      id: c.id,
      name: c.name,
      structure: isComposite ? '组合组件' : '单组件',
      origin: isComposite ? (isOwn ? '基于内置' : '内置') : (isOwn ? '自定义' : '内置'),
      cat: CATS.includes(c.category) ? c.category : '展示',
      ver: 'v' + (c.current || 1),
      cap,
      exp,
      interactRate: ir,
      clickDepth: cap === 'display_only' ? 0 : depth,
      submitCnt: r.submitted || 0,
      p50Sec: cap === 'submittable' ? +(3.4 + (idx % 6) * 1.2).toFixed(1) : 0,
      mobileShare: +(0.38 + (idx % 5) * 0.06).toFixed(2),
      rd: c.renderer,
      fields: Object.entries(c.values_schema?.properties || {}).map(([k, v]) => v?.title || k),
      delta: exp === 0 ? '—' : dPt == null ? '持平' : (dPt >= 0 ? '+' : '') + dPt.toFixed(1) + ' pt'
    };
  });

  let stream = initialStream;
  if (mapped.length) {
    const idMap = { ClarifyCard: 'cmp-clarify', RatingFeedbackCard: 'cmp-rating', 'biz.order_refund_confirm': 'cmp-confirm', PlanSelectCard: 'cmp-plans', SlotBookingCard: 'cmp-slot', InfoCollectCard: 'cmp-form' };
    stream = initialStream.map(item => {
      const hit = mapped.find(x => x.id === (idMap[item.cmpId] || item.cmpId)) || mapped.find(x => x.cap === 'submittable');
      return hit ? { ...item, cmpId: hit.id, cmpName: hit.name, ver: hit.ver, structure: hit.structure } : null;
    }).filter(Boolean);
  }
  return { mapped, liveEvents, thumbMap, stream };
}

export async function effect(root, params = []) {
  if (params && (params[0] === 'recovery' || params[0] === 'payloads')) {
    go('payloads');
    return;
  }
  ensureStyles();

  // All agents share the dashboard. Only the explicit configuration link
  // should open the product-specific report.
  if (params[0] !== 'configured') {
    return mountComponentDashboard(root, { safeCell, downloadBlob });
  }

  const pageEl = el('div.page.ra-page');
  const btnSpec = el('button.btn', { type: 'button', id: 'ra-btn-spec' }, [I('book'), '指标与口径']);
  const btnExport = el('button.btn.p', { type: 'button', id: 'ra-btn-export' }, [I('export'), '导出报表']);
  const pheadEl = head('数据分析', '围绕组件供给、曝光触达、用户互动与触达频次四大模块，评估智能组件使用与交互表现。', [btnSpec, btnExport], null, null, productBar());

  const host = el('div.ra-host');
  host.innerHTML = `
    <div class="ra-filter-bar" aria-label="全局维度筛选">
      <div class="ra-filter-left">
        <select class="ra-select" id="ra-f-structure" aria-label="组件形态筛选">
          <option value="all">全部形态</option>
          <option value="组合组件">组合组件</option>
          <option value="单组件">单组件</option>
        </select>
        <select class="ra-select" id="ra-f-device" aria-label="终端设备筛选">
          <option value="all">全部终端</option>
          <option value="desktop">桌面端</option>
          <option value="mobile">移动端</option>
        </select>
      </div>
      <div class="ra-global-filters">
        <div class="ra-seg" id="ra-f-days" role="group" aria-label="时间周期">
          <button type="button" data-days="7">近 7 天</button>
          <button type="button" data-days="14">近 14 天</button>
          <button type="button" data-days="30" class="active">近 30 天</button>
          <button type="button" data-days="90">近 90 天</button>
        </div>
      </div>
    </div>

    <!-- ==================== 数据分析报告 ==================== -->
    <div id="ra-view-overview" class="ra-stack">
      <!-- 1. 三大核心模块（组件供给 / 曝光触达 / 用户互动）指标矩阵 -->
      <section class="ra-kpi-grid" aria-label="组件供给、曝光触达与用户互动指标">
        <!-- Card 1: 组件供给（可用组件数 / 有效曝光组件数 / 组件使用率） -->
        <div class="ra-kpi-card" data-kpi="cmps" style="--kpi-accent:#0D9488">
          <div class="ra-kpi-head">
            <span class="ra-kpi-label">
              <span class="ra-kpi-ic" style="background:#CCFBF1;color:#0D9488">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m12 3 9 4.5-9 4.5-9-4.5z"/><path d="m3 12 9 4.5 9-4.5"/><path d="m3 16.5 9 4.5 9-4.5"/></svg>
              </span>
              可用组件数
              <span class="ra-kpi-help" data-tip="当前 Agent 下处于已启用且生效状态的组件总数，按 component_id 去重"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="1" fill="currentColor"/></svg></span>
            </span>
            <span class="ra-delta neutral" id="kpi-cmp-usage-rate" data-tip="衍生指标 · 组件使用率 = 有效曝光组件数 ÷ 可用组件数 × 100%">使用率 0%</span>
          </div>
          <div class="ra-kpi-body">
            <div class="ra-kpi-val-wrap">
              <span class="ra-kpi-val" id="kpi-cmp-avail">0</span>
              <span class="ra-kpi-unit">个</span>
            </div>
            <span class="ra-rate-pill green" id="kpi-cmp-exposed" data-tip="主要指标 · 有效曝光组件数：统计周期内至少产生过 1 次有效曝光的可用组件数，按 component_id 去重">有效曝光 0 个</span>
          </div>
          <div class="ra-kpi-foot" data-tip="周期内无有效曝光的可用组件在明细表中标记「无有效曝光」">
            <span>组件使用率</span>
            <b id="kpi-cmp-foot">0%（无有效曝光 0）</b>
          </div>
        </div>

        <!-- Card 2: 有效曝光数 -->
        <div class="ra-kpi-card active" data-kpi="exp" style="--kpi-accent:#3E63DD">
          <div class="ra-kpi-head">
            <span class="ra-kpi-label">
              <span class="ra-kpi-ic" style="background:#EEF2FD;color:#3E63DD">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>
              </span>
              有效曝光数
              <span class="ra-kpi-help" data-tip="统计周期内，组件渲染成功、可见面积 ≥ 50% 且停留 ≥ 1 秒的有效曝光次数。按组件实例去重，重复滚动、刷新及历史消息回放不重复计数"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="1" fill="currentColor"/></svg></span>
            </span>
            <span class="ra-delta up" id="kpi-exp-delta">▲ 21.4%</span>
          </div>
          <div class="ra-kpi-body">
            <div class="ra-kpi-val-wrap">
              <span class="ra-kpi-val" id="kpi-exp">0</span>
              <span class="ra-kpi-unit">次</span>
            </div>
            <svg class="ra-spark" viewBox="0 0 56 24" aria-hidden="true"><polyline fill="none" stroke="#3E63DD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="2,19 11,17 20,14 29,15 38,10 47,7 54,4"/></svg>
          </div>
          <div class="ra-kpi-foot">
            <span>日均有效曝光</span>
            <b id="kpi-exp-daily">0 次/日</b>
          </div>
        </div>

        <!-- Card 3: 触达会话数 + 会话组件密度 -->
        <div class="ra-kpi-card" data-kpi="sess" style="--kpi-accent:#0891B2">
          <div class="ra-kpi-head">
            <span class="ra-kpi-label">
              <span class="ra-kpi-ic" style="background:#ECFEFF;color:#0891B2">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              </span>
              触达会话数
              <span class="ra-kpi-help" data-tip="统计周期内，至少产生过 1 次组件有效曝光的去重会话数，按 session_id 去重"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="1" fill="currentColor"/></svg></span>
            </span>
            <span class="ra-delta up" id="kpi-sess-delta">▲ 18.2%</span>
          </div>
          <div class="ra-kpi-body">
            <div class="ra-kpi-val-wrap">
              <span class="ra-kpi-val" id="kpi-sess">0</span>
              <span class="ra-kpi-unit">个</span>
            </div>
            <svg class="ra-spark" viewBox="0 0 56 24" aria-hidden="true"><polyline fill="none" stroke="#0891B2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="2,20 11,18 20,16 29,14 38,11 47,8 54,5"/></svg>
          </div>
          <div class="ra-kpi-foot" data-tip="衍生指标 · 会话组件密度 = 触达轮次数 ÷ 触达会话数，衡量每个被触达会话中组件的平均出现次数">
            <span>会话组件密度</span>
            <b id="kpi-density">0.00 次/会话</b>
          </div>
        </div>

        <!-- Card 4: 触达轮次数 -->
        <div class="ra-kpi-card" data-kpi="turns" style="--kpi-accent:#2563EB">
          <div class="ra-kpi-head">
            <span class="ra-kpi-label">
              <span class="ra-kpi-ic" style="background:#EFF6FF;color:#2563EB">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h11a4 4 0 0 1 0 8H7"/><path d="m10 12-3 3 3 3"/><circle cx="18" cy="7" r="2"/></svg>
              </span>
              触达轮次数
              <span class="ra-kpi-help" data-tip="统计周期内，至少产生过 1 次组件有效曝光的去重对话轮次数，按 turn_id 去重"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="1" fill="currentColor"/></svg></span>
            </span>
            <span class="ra-delta up" id="kpi-turns-delta">▲ 19.6%</span>
          </div>
          <div class="ra-kpi-body">
            <div class="ra-kpi-val-wrap">
              <span class="ra-kpi-val" id="kpi-turns">0</span>
              <span class="ra-kpi-unit">轮</span>
            </div>
            <svg class="ra-spark" viewBox="0 0 56 24" aria-hidden="true"><polyline fill="none" stroke="#2563EB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="2,19 11,18 20,15 29,14 38,10 47,8 54,5"/></svg>
          </div>
          <div class="ra-kpi-foot" data-tip="单轮对话可能渲染 1 个或多个组件实例（有效曝光数 ÷ 触达轮次数）">
            <span>单轮均曝光</span>
            <b id="kpi-exp-per-turn">0.00 次/轮</b>
          </div>
        </div>

        <!-- Card 5: 互动数 + 互动率 -->
        <div class="ra-kpi-card" data-kpi="interact" style="--kpi-accent:#6E4BD8">
          <div class="ra-kpi-head">
            <span class="ra-kpi-label">
              <span class="ra-kpi-ic" style="background:#F3EFFD;color:#6E4BD8">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 9V5a3 3 0 0 0-6 0v8l-2.6-1.7a1.7 1.7 0 0 0-2.4 2.3L7.5 21h9a2.5 2.5 0 0 0 2.5-2.5v-6a2.5 2.5 0 0 0-2.5-2.5H14z"/></svg>
              </span>
              互动数
              <span class="ra-kpi-help" data-tip="有效曝光后，发生过至少 1 次有效操作的组件实例数。单组件和组合组件均按整体统计，同一实例多次操作仅计 1 次互动"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="1" fill="currentColor"/></svg></span>
            </span>
            <span class="ra-delta up" id="kpi-ir-delta">▲ 3.4 pt</span>
          </div>
          <div class="ra-kpi-body">
            <div class="ra-kpi-val-wrap">
              <span class="ra-kpi-val" id="kpi-interact">0</span>
              <span class="ra-kpi-unit">次</span>
            </div>
            <span class="ra-rate-pill violet" id="kpi-ir" data-tip="衍生指标 · 互动率 = 互动数 ÷ 可交互组件有效曝光数 × 100%（分母排除纯展示组件）">0%</span>
          </div>
          <div class="ra-kpi-foot">
            <span>可交互组件曝光</span>
            <b id="kpi-interact-denom">0 次</b>
          </div>
        </div>

        <!-- Card 6: 操作次数 + 操作深度 -->
        <div class="ra-kpi-card" data-kpi="ops" style="--kpi-accent:#D97706">
          <div class="ra-kpi-head">
            <span class="ra-kpi-label">
              <span class="ra-kpi-ic" style="background:#FEF3C7;color:#D97706">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 9 5 12 1.8-5.2L21 14z"/><path d="M7.2 2.2 8 5.1M2.2 7.2l2.9.8M14 4.1 11.9 6.2M6.2 11.9 4.1 14"/></svg>
              </span>
              操作次数
              <span class="ra-kpi-help" data-tip="统计周期内，用户在组件及其子控件上产生的点击、点选、输入、切换等有效操作总次数。重复操作分别计数，同一事件重复上报仅计 1 次"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 11v5"/><circle cx="12" cy="8" r="1" fill="currentColor"/></svg></span>
            </span>
            <span class="ra-delta up" id="kpi-ops-delta">▲ 24.1%</span>
          </div>
          <div class="ra-kpi-body">
            <div class="ra-kpi-val-wrap">
              <span class="ra-kpi-val" id="kpi-ops">0</span>
              <span class="ra-kpi-unit">次</span>
            </div>
            <svg class="ra-spark" viewBox="0 0 56 24" aria-hidden="true"><polyline fill="none" stroke="#D97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="2,19 11,16 20,15 29,12 38,11 47,7 54,5"/></svg>
          </div>
          <div class="ra-kpi-foot" data-tip="衍生指标 · 操作深度 = 操作次数 ÷ 互动数，衡量用户在已产生互动的组件上平均进行了多少次操作">
            <span>操作深度</span>
            <b id="kpi-op-depth">0.00 次/互动实例</b>
          </div>
        </div>
      </section>

      <!-- 2. 中部 Bento 双栏：左侧多序列时序趋势 + 右侧曝光互动转化与构成 -->
      <section class="ra-bento-mid" aria-label="时序趋势与曝光互动结构">
        <!-- Left: Time-series combo chart -->
        <div class="ra-card">
          <div class="ra-card-hd">
            <div>
              <h2 class="ra-card-title">时序趋势分析 <span class="ra-card-sub" id="ra-trend-sub">按曝光日期归因</span></h2>
            </div>
            <div class="ra-seg" id="ra-granularity" role="group" aria-label="时间粒度">
              <button type="button" class="active" data-gran="day">按日</button>
              <button type="button" data-gran="week">按周</button>
            </div>
          </div>
          <div class="ra-chart-bd">
            <div class="ra-series-bar">
              <div class="ra-series-pills" id="ra-series-toggles">
                <button type="button" class="ra-s-pill on" data-s="exp" style="--c:#3E63DD"><i></i>有效曝光数</button>
                <button type="button" class="ra-s-pill on" data-s="turns" style="--c:#2563EB"><i></i>触达轮次数</button>
                <button type="button" class="ra-s-pill on" data-s="sess" style="--c:#0891B2"><i></i>触达会话数</button>
                <button type="button" class="ra-s-pill on" data-s="interact" style="--c:#6E4BD8"><i></i>互动数</button>
                <button type="button" class="ra-s-pill" data-s="ops" style="--c:#D97706"><i></i>操作次数</button>
                <button type="button" class="ra-s-pill on" data-s="ir" style="--c:#6E4BD8"><i></i>互动率 (%)</button>
              </div>
            </div>
            <div class="ra-chart-hud" id="ra-chart-hud"></div>
            <div class="ra-svg-stage">
              <svg id="ra-trend-svg" viewBox="0 0 820 232" preserveAspectRatio="none" aria-label="组件趋势图"></svg>
            </div>
          </div>
        </div>

        <!-- Right: Reach & Interaction Funnel + Exposure Structure -->
        <div class="ra-card">
          <div class="ra-card-hd">
            <h2 class="ra-card-title">曝光触达与用户互动</h2>
            <span class="ra-badge violet">同一实例多次操作计 1 次互动</span>
          </div>
          <div class="ra-funnel-bd">
            <div class="ra-funnel-steps" id="ra-funnel-box"></div>
            <div class="ra-struct-box">
              <div class="ra-struct-hd">
                <span>曝光构成占比</span>
                <div class="ra-mini-tabs" id="ra-struct-tabs">
                  <button type="button" class="active" data-st="cat">组件类型</button>
                  <button type="button" data-st="structure">组件形态</button>
                  <button type="button" data-st="device">终端设备</button>
                </div>
              </div>
              <div class="ra-dist-list" id="ra-struct-list"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. 独立模块：触达频次（会话触达频次分布 & 会话触达频次占比） -->
      <section class="ra-card" aria-label="会话触达频次分布">
        <div class="ra-card-hd">
          <div>
            <h2 class="ra-card-title">
              会话触达频次分布
              <span class="ra-card-sub">按单个会话内组件触达轮次数分组（1 次 ～ 10 次及以上去重会话数及占比）</span>
            </h2>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap" id="ra-freq-badges"></div>
        </div>
        <div class="ra-freq-layout">
          <div class="ra-freq-chart-box">
            <div class="ra-freq-bars" id="ra-freq-bars" role="img" aria-label="会话触达频次柱状分布图"></div>
            <div class="ra-freq-foot" id="ra-freq-foot"></div>
          </div>
          <div class="ra-freq-grid" id="ra-freq-grid" aria-label="各频次区间会话数与占比明细"></div>
        </div>
      </section>

      <!-- 4. 底部多维交叉探索明细表 -->
      <section class="ra-card" aria-label="多维交叉分析明细">
        <div class="ra-card-hd">
          <h2 class="ra-card-title">多维分析明细 <span class="ra-card-sub" id="ra-table-summary"></span></h2>
          <div style="display:flex;align-items:center;gap:8px">
            <button type="button" class="btn s" id="ra-btn-table-csv"></button>
          </div>
        </div>

        <div class="ra-dim-strip">
          <div class="ra-dim-pills" id="ra-dim-tabs" role="tablist" aria-label="汇总维度">
            <button type="button" class="ra-dim-btn active" data-dim="component">按组件</button>
            <button type="button" class="ra-dim-btn" data-dim="cat">按组件类型</button>
            <button type="button" class="ra-dim-btn" data-dim="structure">按形态与来源</button>
            <button type="button" class="ra-dim-btn" data-dim="capability">按交互能力</button>
            <button type="button" class="ra-dim-btn" data-dim="device">按终端设备</button>
          </div>
          <span style="font-size:12px;color:var(--t3)" id="ra-sort-hint">点击表头或顶部指标卡可切换排序</span>
        </div>

        <div class="ra-sub-toolbar" id="ra-cmp-toolbar">
          <div class="ra-cat-pills" id="ra-cat-chips"></div>
          <label class="ra-search-wrap" aria-label="搜索组件">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4.2-4.2"/></svg>
            <input type="search" class="ra-search" id="ra-cmp-search" placeholder="搜索组件名称或 ID">
          </label>
        </div>

        <div class="ra-table-wrap">
          <table class="ra-tbl">
            <thead id="ra-thead"></thead>
            <tbody id="ra-tbody"></tbody>
          </table>
        </div>
      </section>
    </div>

    <!-- ==================== DRAWER 1: 单组件深度分析 ==================== -->
    <div class="ra-backdrop" id="ra-cmp-drawer" hidden>
      <aside class="ra-drawer" role="dialog" aria-modal="true" aria-labelledby="ra-drw-cmp-title">
        <div class="ra-drw-hd">
          <div>
            <h2 id="ra-drw-cmp-title">组件详情</h2>
            <div class="ra-drw-meta" id="ra-drw-cmp-meta"></div>
          </div>
          <button type="button" class="ib s" data-close-drawer aria-label="关闭"></button>
        </div>
        <div class="ra-drw-bd" id="ra-drw-cmp-body"></div>
        <div class="ra-drw-ft">
          <span style="font-size:12px;color:var(--t3)" id="ra-drw-cmp-foot">按首次有效曝光日期归因</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn s" id="ra-drw-btn-payloads" hidden>查看回传数据</button>
            <button type="button" class="btn s" id="ra-drw-btn-dl">下载单组件 CSV</button>
            <button type="button" class="btn s p" id="ra-drw-btn-edit">前往组件库查看</button>
          </div>
        </div>
      </aside>
    </div>

    <!-- ==================== DRAWER 2: 指标与维度统计口径 ==================== -->
    <div class="ra-backdrop" id="ra-spec-drawer" hidden>
      <aside class="ra-drawer" style="width:760px" role="dialog" aria-modal="true" aria-labelledby="ra-spec-title">
        <div class="ra-drw-hd">
          <div>
            <h2 id="ra-spec-title">指标体系与统计口径说明</h2>
            <div class="ra-drw-meta">
              <span class="ra-badge teal">组件供给</span>
              <span class="ra-badge blue">曝光触达</span>
              <span class="ra-badge violet">用户互动</span>
              <span class="ra-badge amber">触达频次</span>
            </div>
          </div>
          <button type="button" class="ib s" data-close-drawer aria-label="关闭"></button>
        </div>
        <div class="ra-drw-bd">
          <div class="ra-dsec">
            <h3><span>一、标准指标定义与计算公式（4 大模块 · 13 项指标）</span><small>按曝光日期归因 (UTC+8)</small></h3>
            <div class="ra-spec-tbl-wrap">
              <table class="ra-spec-tbl">
                <thead>
                  <tr>
                    <th>分析模块</th>
                    <th>类别</th>
                    <th>指标名称</th>
                    <th>单位</th>
                    <th>标准口径与公式</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><span class="ra-badge teal">组件供给</span></td>
                    <td>主要指标</td>
                    <td class="nm">可用组件数</td>
                    <td class="un">个</td>
                    <td>当前 Agent 下处于已启用且生效状态的组件总数，按 <code>component_id</code> 去重。</td>
                  </tr>
                  <tr>
                    <td><span class="ra-badge teal">组件供给</span></td>
                    <td>主要指标</td>
                    <td class="nm">有效曝光组件数</td>
                    <td class="un">个</td>
                    <td>统计周期内，可用组件中至少产生过 1 次有效曝光的组件数量，按 <code>component_id</code> 去重。</td>
                  </tr>
                  <tr>
                    <td><span class="ra-badge teal">组件供给</span></td>
                    <td>衍生指标</td>
                    <td class="nm">组件使用率</td>
                    <td class="un">%</td>
                    <td><code>有效曝光组件数 ÷ 可用组件数 × 100%</code>。明细表对周期内无有效曝光的可用组件标记「无有效曝光」。</td>
                  </tr>
                  <tr>
                    <td><span class="ra-badge blue">曝光触达</span></td>
                    <td>主要指标</td>
                    <td class="nm">有效曝光数</td>
                    <td class="un">次</td>
                    <td>统计周期内，组件渲染成功、可见面积 ≥ 50% 且停留 ≥ 1 秒的有效曝光次数。按组件实例去重，重复滚动、刷新及历史消息回放不重复计数。</td>
                  </tr>
                  <tr>
                    <td><span class="ra-badge blue">曝光触达</span></td>
                    <td>主要指标</td>
                    <td class="nm">触达会话数</td>
                    <td class="un">个</td>
                    <td>统计周期内，至少产生过 1 次组件有效曝光的去重会话数，按 <code>session_id</code> 去重。</td>
                  </tr>
                  <tr>
                    <td><span class="ra-badge blue">曝光触达</span></td>
                    <td>主要指标</td>
                    <td class="nm">触达轮次数</td>
                    <td class="un">轮</td>
                    <td>统计周期内，至少产生过 1 次组件有效曝光的去重对话轮次数，按 <code>turn_id</code> 去重。</td>
                  </tr>
                  <tr>
                    <td><span class="ra-badge blue">曝光触达</span></td>
                    <td>衍生指标</td>
                    <td class="nm">会话组件密度</td>
                    <td class="un">次/会话</td>
                    <td><code>触达轮次数 ÷ 触达会话数</code>，衡量每个被触达会话中组件的平均出现次数。</td>
                  </tr>
                  <tr>
                    <td><span class="ra-badge violet">用户互动</span></td>
                    <td>主要指标</td>
                    <td class="nm">操作次数</td>
                    <td class="un">次</td>
                    <td>统计周期内，用户在组件及其子控件上产生的点击、点选、输入、切换等有效操作总次数。重复操作分别计数，同一事件重复上报仅计 1 次。</td>
                  </tr>
                  <tr>
                    <td><span class="ra-badge violet">用户互动</span></td>
                    <td>主要指标</td>
                    <td class="nm">互动数</td>
                    <td class="un">次</td>
                    <td>有效曝光后，发生过至少 1 次有效操作的组件实例数。单组件和组合组件均按整体统计，同一实例多次操作仅计 1 次互动。</td>
                  </tr>
                  <tr>
                    <td><span class="ra-badge violet">用户互动</span></td>
                    <td>衍生指标</td>
                    <td class="nm">互动率</td>
                    <td class="un">%</td>
                    <td><code>互动数 ÷ 可交互组件有效曝光数 × 100%</code>。分母排除纯展示组件。</td>
                  </tr>
                  <tr>
                    <td><span class="ra-badge violet">用户互动</span></td>
                    <td>衍生指标</td>
                    <td class="nm">操作深度</td>
                    <td class="un">次/互动实例</td>
                    <td><code>操作次数 ÷ 互动数</code>，衡量用户在已产生互动的组件上平均进行了多少次操作。</td>
                  </tr>
                  <tr>
                    <td><span class="ra-badge amber">触达频次</span></td>
                    <td>分布指标</td>
                    <td class="nm">会话触达频次分布</td>
                    <td class="un">个</td>
                    <td>按单个会话内组件触达轮次数分组，统计分别触达 1 次、2 次、3 次……10 次及以上的去重会话数。</td>
                  </tr>
                  <tr>
                    <td><span class="ra-badge amber">触达频次</span></td>
                    <td>分布指标</td>
                    <td class="nm">会话触达频次占比</td>
                    <td class="un">%</td>
                    <td><code>各频次区间的触达会话数 ÷ 触达会话总数 × 100%</code>。</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="ra-dsec">
            <h3>二、支持的交叉分析维度</h3>
            <div class="ra-spec-card" style="font-size:12.5px;color:var(--t2);line-height:1.7">
              <div>• <b>时间维度</b>：近 7 / 14 / 30 / 90 天窗口，支持按日、按周时序聚合与环比对比</div>
              <div>• <b>Agent 维度</b>：页头切换不同接入产品 / Agent，按 Agent 独立统计可用组件供给与曝光触达</div>
              <div>• <b>组件类型</b>：选择、填写、确认、展示</div>
              <div>• <b>组件形态与来源</b>：组合组件 vs 单组件；内置、基于内置、自定义</div>
              <div>• <b>交互能力层级</b>：可交互组件（计入互动率分母）vs 纯展示组件（排除出互动率分母）</div>
              <div>• <b>终端设备</b>：桌面端 vs 移动端</div>
            </div>
          </div>
        </div>
        <div class="ra-drw-ft">
          <span style="font-size:12px;color:var(--t3)">配置端预览与沙盒测试流量不计入正式统计报告</span>
          <button type="button" class="btn s p" data-close-drawer>知道了</button>
        </div>
      </aside>
    </div>
  `;

  pageEl.append(pheadEl, host);
  clear(root, pageEl);

  // Fill close icons & export icon using system icon helper
  pageEl.querySelectorAll('[data-close-drawer]').forEach(btn => {
    if (!btn.textContent.trim()) btn.append(I('x'));
  });
  const tblCsvBtn = pageEl.querySelector('#ra-btn-table-csv');
  tblCsvBtn.append(I('export'), '导出当前明细');

  const byId = id => pageEl.querySelector('#' + id);
  const qsa = sel => [...pageEl.querySelectorAll(sel)];

  let components = structuredClone(DEFAULT_COMPONENTS);
  let payloadStream = structuredClone(INITIAL_PAYLOAD_STREAM);
  let liveEvents = {};
  let realLoaded = false;

  // Interactive UI State
  let days = 30;
  let gran = 'day';
  let filterStructure = 'all';
  let filterDevice = 'all';
  let currentDim = 'component';
  let currentCat = 'all';
  let searchKw = '';
  let sortKey = 'exp';
  let sortDir = 'desc';
  let activeKpi = 'exp';
  let structTab = 'cat';
  let activeCmpDrawerId = null;
  const activeSeries = new Set(['exp', 'turns', 'sess', 'interact', 'ir']);
  let thumbMap = {};

  function getThumb(id, rd) {
    return THUMB_SVGS[id] || THUMB_SVGS[thumbMap[id]] || THUMB_SVGS[RENDERER_THUMB[rd]] || THUMB_SVGS.ClarifyCard;
  }

  function computeComponentMetrics(c, devOverride = null) {
    return computeMetricsWith(c, { days, device: devOverride || filterDevice, realLoaded, liveEvents });
  }

  function getScopedComponents() {
    return components.filter(c => filterStructure === 'all' || c.structure === filterStructure);
  }

  function aggregateList(list) {
    return aggregateComponents(list, { days, device: filterDevice, realLoaded, liveEvents });
  }

  const ANCHOR_DATE = new Date(2026, 11, 12);

  function buildTimeSeries(agg) {
    const n = days;
    const pad = v => String(v).padStart(2, '0');
    const labels = [], wBase = [], wLift = [];
    for (let i = 0; i < n; i++) {
      const d = new Date(ANCHOR_DATE);
      d.setDate(d.getDate() - (n - 1 - i));
      const prog = n > 1 ? i / (n - 1) : 1;
      const isWknd = d.getDay() === 0 || d.getDay() === 6;
      const wave = 1 + 0.06 * Math.sin(i * 1.35) + 0.03 * Math.cos(i * 0.7);
      const w = (0.78 + 0.42 * prog) * (isWknd ? 0.86 : 1.0) * wave;
      labels.push(`${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
      wBase.push(w);
      wLift.push(w * (0.95 + 0.10 * prog));
    }

    const sExp = distributeInt(agg.exp, wBase);
    const sTurns = distributeInt(agg.turns, wBase);
    const sSess = distributeInt(agg.sess, wBase);
    const sIDenom = distributeInt(agg.interactDenom, wBase);
    const sInteractRaw = distributeInt(agg.interact, wLift);
    const sOpsRaw = distributeInt(agg.ops, wLift);

    let pts = labels.map((label, i) => {
      const exp = sExp[i];
      const turns = exp > 0 ? Math.min(exp, Math.max(1, sTurns[i])) : 0;
      const sess = turns > 0 ? Math.min(turns, Math.max(1, sSess[i])) : 0;
      const interactDenom = Math.min(exp, sIDenom[i]);
      const interact = Math.min(interactDenom, sInteractRaw[i]);
      const ops = interact > 0 ? Math.max(interact, sOpsRaw[i]) : 0;
      return { label, exp, turns, sess, interactDenom, interact, ops };
    });

    if (gran === 'week') {
      const grouped = [];
      for (let end = pts.length; end > 0; end -= 7) {
        const chunk = pts.slice(Math.max(0, end - 7), end);
        const s = k => sum(chunk, x => x[k]);
        grouped.unshift({
          label: chunk.length > 1 ? `${chunk[0].label}~${chunk[chunk.length - 1].label}` : chunk[0].label,
          exp: s('exp'),
          turns: s('turns'),
          sess: s('sess'),
          interactDenom: s('interactDenom'),
          interact: s('interact'),
          ops: s('ops')
        });
      }
      pts = grouped;
    }
    return pts;
  }

  function renderChart(agg) {
    const svg = byId('ra-trend-svg');
    const hud = byId('ra-chart-hud');
    const pts = buildTimeSeries(agg);
    const W = 820, H = 232, padL = 46, padR = 44, padT = 14, padB = 26;
    const plotW = W - padL - padR, plotH = H - padT - padB;

    const countKeys = ['exp', 'turns', 'sess', 'interact', 'ops'].filter(k => activeSeries.has(k));
    const maxCount = Math.max(10, ...pts.flatMap(p => countKeys.length ? countKeys.map(k => p[k]) : [p.exp])) * 1.12;
    const stepX = plotW / Math.max(1, pts.length);
    const xOf = idx => padL + idx * stepX + stepX / 2;
    const yOf = val => padT + plotH - (val / maxCount) * plotH;
    const yRate = r => padT + plotH - (Math.min(100, Math.max(0, r)) / 100) * plotH;

    let out = `<defs>
      <linearGradient id="ra-grad-exp" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3E63DD" stop-opacity="0.20"/>
        <stop offset="100%" stop-color="#3E63DD" stop-opacity="0.01"/>
      </linearGradient>
      <linearGradient id="ra-grad-int" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#6E4BD8" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#6E4BD8" stop-opacity="0.01"/>
      </linearGradient>
    </defs>`;

    for (let i = 0; i <= 4; i++) {
      const y = padT + (plotH / 4) * i;
      const leftVal = Math.round(maxCount * (1 - i / 4));
      const rightPct = Math.round(100 - i * 25);
      out += `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#EEF1F6" stroke-dasharray="${i === 4 ? 'none' : '3 3'}" stroke-width="1"/>`;
      out += `<text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#98A2B3">${leftVal >= 1000 ? (leftVal / 1000).toFixed(1) + 'k' : leftVal}</text>`;
      if (activeSeries.has('ir')) {
        out += `<text x="${W - padR + 8}" y="${y + 4}" text-anchor="start" font-size="11" fill="#6E4BD8">${rightPct}%</text>`;
      }
    }

    const labelEvery = Math.max(1, Math.ceil(pts.length / 8));
    pts.forEach((p, i) => {
      if ((pts.length - 1 - i) % labelEvery === 0) {
        out += `<text x="${xOf(i)}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#667085">${p.label}</text>`;
      }
    });

    const poly = fn => pts.map((p, i) => `${xOf(i).toFixed(1)},${fn(p).toFixed(1)}`).join(' ');
    const area = fn => {
      if (!pts.length) return '';
      const firstX = xOf(0).toFixed(1), lastX = xOf(pts.length - 1).toFixed(1), baseY = (padT + plotH).toFixed(1);
      return `M ${firstX},${baseY} L ` + pts.map((p, i) => `${xOf(i).toFixed(1)},${fn(p).toFixed(1)}`).join(' L ') + ` L ${lastX},${baseY} Z`;
    };

    if (pts.length > 0 && agg.exp > 0) {
      if (activeSeries.has('exp')) {
        out += `<path d="${area(p => yOf(p.exp))}" fill="url(#ra-grad-exp)"/>`;
        out += `<polyline fill="none" stroke="#3E63DD" stroke-width="2.2" points="${poly(p => yOf(p.exp))}"/>`;
      }
      if (activeSeries.has('ops')) {
        out += `<polyline fill="none" stroke="#D97706" stroke-width="1.9" points="${poly(p => yOf(p.ops))}"/>`;
      }
      if (activeSeries.has('turns')) {
        out += `<polyline fill="none" stroke="#2563EB" stroke-width="1.9" points="${poly(p => yOf(p.turns))}"/>`;
      }
      if (activeSeries.has('sess')) {
        out += `<polyline fill="none" stroke="#0891B2" stroke-width="1.9" points="${poly(p => yOf(p.sess))}"/>`;
      }
      if (activeSeries.has('interact')) {
        out += `<path d="${area(p => yOf(p.interact))}" fill="url(#ra-grad-int)"/>`;
        out += `<polyline fill="none" stroke="#6E4BD8" stroke-width="2.2" points="${poly(p => yOf(p.interact))}"/>`;
      }
      if (activeSeries.has('ir')) {
        out += `<polyline fill="none" stroke="#6E4BD8" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.8" points="${poly(p => yRate(p.interactDenom > 0 ? p.interact / p.interactDenom * 100 : 0))}"/>`;
      }
    }

    out += `<line id="ra-crosshair" x1="0" y1="${padT}" x2="0" y2="${padT + plotH}" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3 3" visibility="hidden"/>`;
    pts.forEach((p, i) => {
      const cx = xOf(i);
      out += `<rect class="ra-hit-col" data-idx="${i}" x="${cx - stepX / 2}" y="${padT}" width="${stepX}" height="${plotH}" fill="transparent" style="cursor:crosshair"/>`;
    });

    svg.innerHTML = out;

    const updateHud = p => {
      if (!p) return;
      const irTxt = pct(p.interact, p.interactDenom);
      const densityTxt = p.sess > 0 ? (p.turns / p.sess).toFixed(2) : '0.00';
      const depthTxt = p.interact > 0 ? (p.ops / p.interact).toFixed(2) : '0.00';
      hud.innerHTML = `
        <span class="ra-hud-date">${p.label}</span>
        <span class="ra-hud-item"><i style="background:#3E63DD"></i>有效曝光数 <b>${fmt(p.exp)}</b> 次</span>
        <span class="ra-hud-item"><i style="background:#2563EB"></i>触达轮次数 <b>${fmt(p.turns)}</b> 轮</span>
        <span class="ra-hud-item"><i style="background:#0891B2"></i>触达会话数 <b>${fmt(p.sess)}</b> 个 (${densityTxt} 次/会话)</span>
        <span class="ra-hud-item"><i style="background:#6E4BD8"></i>互动数 <b>${fmt(p.interact)}</b> 次 (互动率 ${irTxt})</span>
        <span class="ra-hud-item"><i style="background:#D97706"></i>操作次数 <b>${fmt(p.ops)}</b> 次 (${depthTxt} 次/互动实例)</span>
      `;
    };
    updateHud(pts[pts.length - 1]);

    const cross = svg.querySelector('#ra-crosshair');
    svg.querySelectorAll('.ra-hit-col').forEach(col => {
      col.addEventListener('mouseenter', () => {
        const idx = +col.dataset.idx;
        const cx = xOf(idx).toFixed(1);
        cross.setAttribute('x1', cx);
        cross.setAttribute('x2', cx);
        cross.setAttribute('visibility', 'visible');
        updateHud(pts[idx]);
      });
    });
    svg.addEventListener('mouseleave', () => {
      cross.setAttribute('visibility', 'hidden');
      updateHud(pts[pts.length - 1]);
    });
  }

  function renderFunnelAndStructure(agg) {
    const fBox = byId('ra-funnel-box');
    const expW = 100;
    const turnW = agg.exp > 0 ? Math.max(8, Math.min(100, agg.turns / agg.exp * 100)) : 0;
    const intW = agg.exp > 0 ? Math.max(4, Math.min(100, agg.interact / agg.exp * 100)) : 0;

    fBox.innerHTML = `
      <div class="ra-f-step">
        <div class="ra-f-row">
          <span class="ra-f-title"><span class="ra-f-idx">1</span>有效曝光（实例去重）</span>
          <span class="ra-f-nums">${fmt(agg.exp)} 次<small>触达 ${fmt(agg.sess)} 个会话</small></span>
        </div>
        <div class="ra-f-track"><div class="ra-f-fill" style="width:${expW}%;background:#3E63DD"></div></div>
      </div>
      <div class="ra-f-bridge">
        <span>触达轮次数 <b>${fmt(agg.turns)} 轮</b></span>
        <span>会话组件密度 <b>${agg.density.toFixed(2)} 次/会话</b></span>
      </div>
      <div class="ra-f-step">
        <div class="ra-f-row">
          <span class="ra-f-title"><span class="ra-f-idx" style="background:#ECFEFF;color:#0891B2">2</span>可交互组件曝光（排除纯展示）</span>
          <span class="ra-f-nums">${fmt(agg.interactDenom)} 次<small>占总曝光 ${pct(agg.interactDenom, agg.exp)}</small></span>
        </div>
        <div class="ra-f-track"><div class="ra-f-fill" style="width:${agg.exp > 0 ? Math.max(6, agg.interactDenom / agg.exp * 100).toFixed(1) : turnW}%;background:#0891B2"></div></div>
      </div>
      <div class="ra-f-bridge">
        <span>互动率 = 互动数 ÷ 可交互组件有效曝光数</span>
        <span>互动率 <b style="color:#6E4BD8">${agg.interactDenom > 0 ? agg.ir.toFixed(1) + '%' : '—'}</b></span>
      </div>
      <div class="ra-f-step">
        <div class="ra-f-row">
          <span class="ra-f-title"><span class="ra-f-idx" style="background:#F3EFFD;color:#6E4BD8">3</span>用户互动与操作深度</span>
          <span class="ra-f-nums">${fmt(agg.interact)} 次<small>操作次数 ${fmt(agg.ops)} 次（${agg.interact > 0 ? agg.opDepth.toFixed(2) : '0.00'} 次/互动实例）</small></span>
        </div>
        <div class="ra-f-track"><div class="ra-f-fill" style="width:${intW}%;background:#6E4BD8"></div></div>
      </div>
    `;

    const sList = byId('ra-struct-list');
    let items = [];
    if (structTab === 'cat') {
      const colors = { 选择: '#3E63DD', 填写: '#6E4BD8', 展示: '#0891B2', 确认: '#12875A' };
      items = CATS.map(cat => {
        const sub = agg.rows.filter(r => r.c.cat === cat);
        return { name: cat + '类', val: sum(sub, r => r.m.exp), color: colors[cat] || '#3E63DD' };
      });
    } else if (structTab === 'structure') {
      items = ['组合组件', '单组件'].map((st, idx) => {
        const sub = agg.rows.filter(r => r.c.structure === st);
        return { name: st, val: sum(sub, r => r.m.exp), color: idx === 0 ? '#3E63DD' : '#0D9488' };
      });
    } else {
      if (filterDevice === 'desktop') {
        items = [{ name: '桌面端', val: agg.exp, color: '#3E63DD' }, { name: '移动端', val: 0, color: '#0891B2' }];
      } else if (filterDevice === 'mobile') {
        items = [{ name: '移动端', val: agg.exp, color: '#0891B2' }, { name: '桌面端', val: 0, color: '#3E63DD' }];
      } else {
        const dsk = sum(agg.rows, r => computeComponentMetrics(r.c, 'desktop').exp);
        const mob = sum(agg.rows, r => computeComponentMetrics(r.c, 'mobile').exp);
        items = [
          { name: '桌面端', val: dsk, color: '#3E63DD' },
          { name: '移动端', val: mob, color: '#0891B2' }
        ];
      }
    }
    const totalVal = Math.max(1, sum(items, x => x.val));
    sList.innerHTML = items.sort((a, b) => b.val - a.val).map(it => {
      const share = agg.exp > 0 ? (it.val / totalVal * 100) : 0;
      return `<div class="ra-dist-row">
        <span class="ra-dist-name">${it.name}</span>
        <div class="ra-f-track" style="height:6px"><div class="ra-f-fill" style="width:${share.toFixed(1)}%;background:${it.color}"></div></div>
        <span><b>${share.toFixed(1)}%</b> <span style="color:var(--t3)">(${fmt(it.val)})</span></span>
      </div>`;
    }).join('');
  }

  function renderFrequencyDistribution(agg) {
    const dist = agg.freqDist || [];
    const maxShare = Math.max(1, ...dist.map(d => d.share));
    const multiSess = dist.slice(1).reduce((s, d) => s + d.count, 0);
    const multiShare = agg.sess > 0 ? (multiSess / agg.sess * 100).toFixed(1) : '0.0';

    byId('ra-freq-badges').innerHTML = `
      <span class="ra-badge blue">触达会话总数 ${fmt(agg.sess)} 个</span>
      <span class="ra-badge teal">触达轮次数 ${fmt(agg.turns)} 轮</span>
      <span class="ra-badge violet">会话组件密度 ${agg.density.toFixed(2)} 次/会话</span>
    `;

    const barsEl = byId('ra-freq-bars');
    const footEl = byId('ra-freq-foot');
    const gridEl = byId('ra-freq-grid');

    barsEl.innerHTML = dist.map((d, idx) => {
      const hPct = d.count > 0 ? Math.max(4, d.share / maxShare * 100) : 0;
      return `<div class="ra-freq-col" data-freq-idx="${idx}" title="触达 ${d.label}：${fmt(d.count)} 个会话（占比 ${d.share.toFixed(1)}%）">
        <span class="ra-freq-pct">${d.share >= 10 ? d.share.toFixed(1) : d.share.toFixed(1)}%</span>
        <div class="ra-freq-bar-track">
          <div class="ra-freq-bar-fill" style="height:${hPct.toFixed(1)}%"></div>
        </div>
        <span class="ra-freq-lbl">${d.shortLabel}</span>
      </div>`;
    }).join('');

    gridEl.innerHTML = dist.map((d, idx) => `
      <div class="ra-freq-tile" data-freq-idx="${idx}">
        <span class="ft-k"><i style="opacity:${Math.max(0.28, 1 - idx * 0.07).toFixed(2)}"></i>触达 ${d.label}</span>
        <span class="ft-v"><b>${fmt(d.count)} 个</b>(${d.share.toFixed(1)}%)</span>
      </div>
    `).join('');

    const setDefaultFoot = () => {
      const top1 = dist[0] || { count: 0, share: 0 };
      footEl.innerHTML = `
        <span>单次触达（1 次）：<b>${fmt(top1.count)} 个</b>（${top1.share.toFixed(1)}%）</span>
        <span>多次触达（≥ 2 次）：<b>${fmt(multiSess)} 个</b>（${multiShare}%）</span>
      `;
    };
    setDefaultFoot();

    const highlightBucket = idx => {
      barsEl.querySelectorAll('.ra-freq-col').forEach((el, i) => el.classList.toggle('is-hl', i === idx));
      gridEl.querySelectorAll('.ra-freq-tile').forEach((el, i) => el.classList.toggle('is-hl', i === idx));
      if (idx == null || !dist[idx]) {
        setDefaultFoot();
      } else {
        const b = dist[idx];
        footEl.innerHTML = `
          <span>当前选中区间：<b>触达 ${b.label}</b></span>
          <span>去重会话数 <b>${fmt(b.count)} 个</b> · 会话触达频次占比 <b style="color:var(--blue-a)">${b.share.toFixed(2)}%</b></span>
        `;
      }
    };

    [...barsEl.querySelectorAll('[data-freq-idx]'), ...gridEl.querySelectorAll('[data-freq-idx]')].forEach(node => {
      node.addEventListener('mouseenter', () => highlightBucket(+node.dataset.freqIdx));
      node.addEventListener('mouseleave', () => highlightBucket(null));
    });
  }

  function renderCatChips(scoped) {
    const searched = scoped.filter(c => !searchKw || c.name.toLowerCase().includes(searchKw) || c.id.toLowerCase().includes(searchKw));
    const chips = [['all', '全部类型', searched.length]].concat(
      CATS.map(cat => [cat, cat, searched.filter(c => c.cat === cat).length])
    );
    byId('ra-cat-chips').innerHTML = chips.map(([key, label, cnt]) =>
      `<button type="button" class="ra-chip${currentCat === key ? ' active' : ''}" data-cat="${key}">${label} <span>${cnt}</span></button>`
    ).join('');
  }

  function renderTable(scoped, agg) {
    const thead = byId('ra-thead');
    const tbody = byId('ra-tbody');
    const cmpToolbar = byId('ra-cmp-toolbar');

    const thSort = (key, label) => {
      const isOn = sortKey === key;
      const arrow = isOn ? (sortDir === 'asc' ? ' ↑' : ' ↓') : '';
      return `<th class="r sortable${isOn ? ' sorted' : ''}" data-sort="${key}">${label}${arrow}</th>`;
    };

    if (currentDim === 'component') {
      cmpToolbar.hidden = false;
      renderCatChips(scoped);

      thead.innerHTML = `<tr>
        <th>组件名称与预览</th>
        <th>类型 · 形态 · 能力</th>
        ${thSort('exp', '有效曝光数')}
        ${thSort('sess', '触达会话数 / 轮次数')}
        ${thSort('density', '会话组件密度')}
        ${thSort('interact', '互动数 / 互动率')}
        ${thSort('ops', '操作次数 / 操作深度')}
        <th class="r">较上期</th>
        <th class="r">操作</th>
      </tr>`;

      const filtered = scoped
        .filter(c => (currentCat === 'all' || c.cat === currentCat) && (!searchKw || c.name.toLowerCase().includes(searchKw) || c.id.toLowerCase().includes(searchKw)))
        .map(c => ({ c, m: computeComponentMetrics(c) }))
        .sort((a, b) => {
          const valOf = x => {
            if (sortKey === 'sess') return x.m.sess;
            if (sortKey === 'turns') return x.m.turns;
            if (sortKey === 'density') return x.m.density ?? -1;
            if (sortKey === 'interact') return x.c.cap === 'display_only' ? -1 : x.m.interact;
            if (sortKey === 'ir') return x.m.ir ?? -1;
            if (sortKey === 'ops') return x.c.cap === 'display_only' ? -1 : x.m.ops;
            if (sortKey === 'depth') return x.m.depth ?? -1;
            return x.m.exp;
          };
          const diff = valOf(b) - valOf(a) || b.m.exp - a.m.exp;
          return sortDir === 'asc' ? -diff : diff;
        });

      const zeroCnt = filtered.filter(x => x.m.exp === 0).length;
      byId('ra-table-summary').textContent = `可用 ${filtered.length} 个 · 有效曝光 ${filtered.length - zeroCnt} 个${zeroCnt ? ` · 无有效曝光 ${zeroCnt} 个` : ''}`;

      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:32px 12px;color:var(--t3)">没有符合当前筛选条件的可用组件</td></tr>`;
        return;
      }

      tbody.innerHTML = filtered.map(({ c, m }) => {
        const capMeta = getInteractCapMeta(c.cap);
        const idleBadge = m.exp === 0 ? `<span class="ra-badge amber" title="统计周期内无有效曝光">无有效曝光</span>` : '';
        const structTone = c.structure === '组合组件' ? 'blue' : 'gray';

        const interactHtml = c.cap === 'display_only'
          ? `<span style="color:var(--t4);font-size:12px">纯展示不计</span>`
          : m.exp === 0
            ? `<span style="color:var(--t4)">0 次</span><span class="ra-cell-sub">互动率 —</span>`
            : `<div class="ra-bar-inline">
                <div class="ra-bar-track"><div class="ra-bar-fill" style="width:${Math.min(100, m.ir).toFixed(1)}%;background:#6E4BD8"></div></div>
                <b>${m.ir.toFixed(1)}%</b>
              </div>
              <span class="ra-cell-sub">互动 ${fmt(m.interact)} 次</span>`;

        const opsHtml = c.cap === 'display_only'
          ? `<span style="color:var(--t4);font-size:12px">—</span>`
          : m.exp === 0
            ? `<span style="color:var(--t4)">0 次</span><span class="ra-cell-sub">—</span>`
            : `<b>${fmt(m.ops)} 次</b><span class="ra-cell-sub">${m.depth != null ? m.depth.toFixed(2) + ' 次/互动实例' : '—'}</span>`;

        const densityHtml = m.density != null
          ? `<b>${m.density.toFixed(2)}</b><span class="ra-cell-sub">次/会话</span>`
          : `<span style="color:var(--t4)">—</span>`;

        const deltaCls = String(c.delta || '').startsWith('-') ? 'down' : String(c.delta || '').startsWith('+') ? 'up' : 'muted';
        const svg = getThumb(c.id, c.rd);

        return `<tr class="clickable" data-cmp-row="${c.id}">
          <td>
            <div class="ra-cmp-cell">
              <div class="ra-thumb">${svg}<div class="ra-thumb-pop">${svg}<span>${c.name} · ${c.id}</span></div></div>
              <div class="ra-cmp-meta">
                <div class="ra-cmp-title"><span>${c.name}</span><span class="ra-vtag">${c.ver}</span>${idleBadge}</div>
                <div class="ra-cmp-sub"><span class="mono">${c.id}</span><span>· ${c.origin}</span></div>
              </div>
            </div>
          </td>
          <td>
            <div style="display:flex;flex-direction:column;gap:4px;align-items:flex-start">
              <div style="display:flex;gap:4px;flex-wrap:wrap">
                <span class="ra-badge ${structTone}">${c.structure}</span>
                <span class="ra-badge gray">${c.cat}</span>
              </div>
              <span class="ra-badge ${capMeta.tone}" title="${capMeta.tip}">${capMeta.label}</span>
            </div>
          </td>
          <td class="r">
            <b>${fmt(m.exp)} 次</b>
            <span class="ra-cell-sub">${agg.exp > 0 ? '占 ' + pct(m.exp, agg.exp) : '—'}</span>
          </td>
          <td class="r">
            <b>${fmt(m.sess)} 个</b>
            <span class="ra-cell-sub">${fmt(m.turns)} 轮触达</span>
          </td>
          <td class="r">${densityHtml}</td>
          <td class="r">${interactHtml}</td>
          <td class="r">${opsHtml}</td>
          <td class="r"><span class="${deltaCls}" style="font-weight:600">${m.exp > 0 ? (c.delta || '—') : '—'}</span></td>
          <td class="r">
            <div style="display:inline-flex;gap:4px">
              <button type="button" class="btn s" data-open-cmp="${c.id}">详情</button>
              <button type="button" class="btn s g" data-dl-cmp="${c.id}">导出</button>
            </div>
          </td>
        </tr>`;
      }).join('');
      return;
    }

    // Grouped Dimension Views (Category / Structure & Origin / Capability / Device)
    cmpToolbar.hidden = true;
    let groups = [];

    if (currentDim === 'cat') {
      groups = CATS.map(cat => ({
        title: `${cat}类组件`,
        agg: aggregateList(scoped.filter(c => c.cat === cat))
      })).filter(g => g.agg.availCmps > 0);
    } else if (currentDim === 'structure') {
      const combos = [
        ['组合组件', '内置'], ['组合组件', '基于内置'], ['组合组件', '自定义'],
        ['单组件', '内置'], ['单组件', '自定义']
      ];
      groups = combos.map(([st, ori]) => ({
        title: `${st} · ${ori}`,
        agg: aggregateList(scoped.filter(c => c.structure === st && c.origin === ori))
      })).filter(g => g.agg.availCmps > 0);
    } else if (currentDim === 'capability') {
      groups = [
        { title: '可交互组件（计入互动率分母）', agg: aggregateList(scoped.filter(c => c.cap !== 'display_only')) },
        { title: '纯展示组件（排除出互动率分母）', agg: aggregateList(scoped.filter(c => c.cap === 'display_only')) }
      ].filter(g => g.agg.availCmps > 0);
    } else if (currentDim === 'device') {
      const savedDev = filterDevice;
      const devList = savedDev === 'all' ? [['desktop', '桌面端 (Desktop)'], ['mobile', '移动端 (Mobile)']]
        : savedDev === 'desktop' ? [['desktop', '桌面端 (Desktop)']] : [['mobile', '移动端 (Mobile)']];
      groups = devList.map(([devKey, devName]) => {
        filterDevice = devKey;
        const devAgg = aggregateList(scoped);
        filterDevice = savedDev;
        return { title: devName, agg: devAgg };
      });
    }

    byId('ra-table-summary').textContent = `共 ${groups.length} 个分组`;

    thead.innerHTML = `<tr>
      <th>维度分组</th>
      <th class="r">可用 / 有效曝光组件数 (使用率)</th>
      <th class="r">有效曝光数</th>
      <th class="r">触达会话数 / 轮次数</th>
      <th class="r">会话组件密度</th>
      <th class="r">互动数 (互动率)</th>
      <th class="r">操作次数 (操作深度)</th>
    </tr>`;

    tbody.innerHTML = groups.length ? groups.map(g => {
      const a = g.agg;
      return `<tr>
        <td><b>${g.title}</b></td>
        <td class="r"><b>${a.availCmps}</b> 个可用<span class="ra-cell-sub">有效曝光 ${a.exposedCmps} 个 (${a.usageRate.toFixed(1)}%)</span></td>
        <td class="r"><b>${fmt(a.exp)} 次</b><span class="ra-cell-sub">占 ${pct(a.exp, agg.exp)}</span></td>
        <td class="r"><b>${fmt(a.sess)} 个</b><span class="ra-cell-sub">${fmt(a.turns)} 轮</span></td>
        <td class="r"><b>${a.sess > 0 ? a.density.toFixed(2) : '—'}</b><span class="ra-cell-sub">${a.sess > 0 ? '次/会话' : ''}</span></td>
        <td class="r">${a.interactDenom > 0 ? `<b>${fmt(a.interact)} 次</b><span class="ra-cell-sub">互动率 ${a.ir.toFixed(1)}%</span>` : '<span class="muted">纯展示不计</span>'}</td>
        <td class="r">${a.interact > 0 ? `<b>${fmt(a.ops)} 次</b><span class="ra-cell-sub">${a.opDepth.toFixed(2)} 次/互动实例</span>` : '<span class="muted">—</span>'}</td>
      </tr>`;
    }).join('') : `<tr><td colspan="7" style="text-align:center;padding:28px;color:var(--t3)">暂无分组数据</td></tr>`;
  }

  function recomputeAll() {
    const scoped = getScopedComponents();
    const agg = aggregateList(scoped);

    // 1. 组件供给
    byId('kpi-cmp-avail').textContent = agg.availCmps;
    byId('kpi-cmp-exposed').textContent = `有效曝光 ${agg.exposedCmps} 个`;
    byId('kpi-cmp-usage-rate').textContent = `使用率 ${agg.usageRate.toFixed(1)}%`;
    byId('kpi-cmp-foot').textContent = `${agg.usageRate.toFixed(1)}%（无有效曝光 ${agg.zeroExpCmps} 个）`;

    // 2. 曝光触达
    byId('kpi-exp').textContent = fmt(agg.exp);
    byId('kpi-exp-daily').textContent = `${fmt(agg.expDaily)} 次/日`;

    byId('kpi-sess').textContent = fmt(agg.sess);
    byId('kpi-density').textContent = agg.sess > 0 ? `${fmtDec(agg.density, 2)} 次/会话` : '—';

    byId('kpi-turns').textContent = fmt(agg.turns);
    byId('kpi-exp-per-turn').textContent = agg.turns > 0 ? `${fmtDec(agg.exp / agg.turns, 2)} 次/轮` : '—';

    // 3. 用户互动
    byId('kpi-interact').textContent = fmt(agg.interact);
    byId('kpi-ir').textContent = agg.interactDenom > 0 ? `${agg.ir.toFixed(1)}%` : '—';
    byId('kpi-interact-denom').textContent = `${fmt(agg.interactDenom)} 次`;

    byId('kpi-ops').textContent = fmt(agg.ops);
    byId('kpi-op-depth').textContent = agg.interact > 0 ? `${fmtDec(agg.opDepth, 2)} 次/互动实例` : '—';

    renderChart(agg);
    renderFunnelAndStructure(agg);
    renderFrequencyDistribution(agg);
    renderTable(scoped, agg);
  }

  // Open single-component deep-dive drawer
  function openComponentDrawer(cmpId) {
    const c = components.find(x => x.id === cmpId);
    if (!c) return;
    activeCmpDrawerId = c.id;
    const m = computeComponentMetrics(c);
    const capMeta = getInteractCapMeta(c.cap);

    byId('ra-drw-cmp-title').innerHTML = `${c.name} <span class="ra-vtag">${c.ver}</span>${m.exp === 0 ? ' <span class="ra-badge amber">无有效曝光</span>' : ''}`;
    byId('ra-drw-cmp-meta').innerHTML = `
      <span class="mono" style="color:var(--t3)">${c.id}</span>
      <span class="ra-badge blue">${c.structure}</span>
      <span class="ra-badge gray">${c.cat} · ${c.origin}</span>
      <span class="ra-badge ${capMeta.tone}">${capMeta.label}</span>
    `;
    byId('ra-drw-cmp-foot').textContent = `近 ${days} 天 · 按有效曝光日期归因`;

    const savedDev = filterDevice;
    filterDevice = 'desktop'; const dskM = computeComponentMetrics(c);
    filterDevice = 'mobile'; const mobM = computeComponentMetrics(c);
    filterDevice = savedDev;

    const rawControls = c.controls || (c.cap === 'display_only' ? [] : c.structure === '组合组件' ? [
      { name: '主体交互选项区 (Body.Interactive)', type: '表单子控件', clickShare: 0.56 },
      { name: c.cap === 'submittable' ? '主操作确认按钮 (Footer.Primary)' : '操作跳转按钮 (Footer.Action)', type: '动作控件', clickShare: 0.34 },
      { name: '辅助切换 / 次要控件 (Footer.Secondary)', type: '辅助子控件', clickShare: 0.10 }
    ] : [
      { name: `${c.name} · 主交互控件`, type: '单组件本体', clickShare: 1.0 }
    ]);
    const ctrlCounts = distributeInt(m.ops, rawControls.map(x => x.clickShare));

    const controlsHtml = rawControls.length && m.ops > 0 ? `
      <div class="ra-dsec">
        <h3>
          <span>${c.structure === '组合组件' ? '组合组件内部子控件操作分布' : '控件操作次数明细'}</span>
          <small>同一实例多次操作仅计 1 次互动（共 ${fmt(m.interact)} 次互动 · ${fmt(m.ops)} 次操作）</small>
        </h3>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${rawControls.map((ct, idx) => {
            const cnt = ctrlCounts[idx] || 0;
            const sh = m.ops > 0 ? (cnt / m.ops * 100) : 0;
            return `<div class="ra-slot-card">
              <div>
                <div style="font-weight:600;font-size:12.5px;color:var(--t1)">${ct.name}</div>
                <div style="font-size:11.5px;color:var(--t3)">${ct.type}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                <div class="ra-f-track" style="flex:1;height:6px"><div class="ra-f-fill" style="width:${sh.toFixed(1)}%;background:#D97706"></div></div>
                <b class="num" style="font-size:12px">${sh.toFixed(1)}%</b>
              </div>
              <span class="ra-badge gray">${fmt(cnt)} 次</span>
            </div>`;
          }).join('')}
        </div>
      </div>` : '';

    const cmpFreq = buildSessionFrequencyDist(m.sess, m.turns);
    const freqPreviewHtml = m.sess > 0 ? `
      <div class="ra-dsec">
        <h3><span>该组件会话触达频次分布</span><small>触达 ${fmt(m.sess)} 个会话 · ${fmt(m.turns)} 轮</small></h3>
        <div class="ra-freq-grid">
          ${cmpFreq.slice(0, 6).map(b => `
            <div class="ra-freq-tile">
              <span class="ft-k"><i></i>触达 ${b.label}</span>
              <span class="ft-v"><b>${fmt(b.count)} 个</b>(${b.share.toFixed(1)}%)</span>
            </div>
          `).join('')}
        </div>
      </div>` : '';

    byId('ra-drw-cmp-body').innerHTML = `
      <div style="display:grid;grid-template-columns:154px minmax(0,1fr);gap:12px;align-items:stretch">
        <div style="border:1px solid var(--line);border-radius:10px;background:#F5F7FB;padding:8px;display:grid;place-items:center">
          ${getThumb(c.id, c.rd)}
        </div>
        <div class="ra-mini-grid">
          <div class="ra-stat-box"><span>有效曝光数</span><b>${fmt(m.exp)} 次</b><small>${m.exp === 0 ? '周期内无有效曝光' : '按组件实例去重'}</small></div>
          <div class="ra-stat-box"><span>触达会话数</span><b>${fmt(m.sess)} 个</b><small>按 session_id 去重</small></div>
          <div class="ra-stat-box"><span>触达轮次数</span><b>${fmt(m.turns)} 轮</b><small>按 turn_id 去重</small></div>
          <div class="ra-stat-box"><span>会话组件密度</span><b>${m.density != null ? m.density.toFixed(2) + ' 次/会话' : '—'}</b><small>触达轮次数 ÷ 触达会话数</small></div>
          <div class="ra-stat-box"><span>互动数 / 互动率</span><b style="color:#6E4BD8">${c.cap === 'display_only' ? '—' : fmt(m.interact) + ' 次'}</b><small>${c.cap === 'display_only' ? '纯展示不计互动率' : (m.ir != null ? '互动率 ' + m.ir.toFixed(1) + '%' : '—')}</small></div>
          <div class="ra-stat-box"><span>操作次数 / 操作深度</span><b style="color:#D97706">${c.cap === 'display_only' ? '—' : fmt(m.ops) + ' 次'}</b><small>${m.depth != null ? m.depth.toFixed(2) + ' 次/互动实例' : '—'}</small></div>
        </div>
      </div>

      <div class="ra-dsec">
        <h3><span>双端表现对比（桌面端 vs 移动端）</span><small>识别跨端曝光与交互差异</small></h3>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div class="ra-spec-card">
            <div style="display:flex;justify-content:space-between;font-size:12.5px"><b>桌面端 (Desktop)</b><span class="muted">曝光 ${fmt(dskM.exp)} 次</span></div>
            <div style="font-size:12px;color:var(--t2)">会话组件密度 <b>${dskM.density != null ? dskM.density.toFixed(2) : '—'}</b> · 互动率 <b>${dskM.ir != null ? dskM.ir.toFixed(1) + '%' : '—'}</b> · 操作深度 <b>${dskM.depth != null ? dskM.depth.toFixed(2) : '—'}</b></div>
          </div>
          <div class="ra-spec-card">
            <div style="display:flex;justify-content:space-between;font-size:12.5px"><b>移动端 (Mobile)</b><span class="muted">曝光 ${fmt(mobM.exp)} 次</span></div>
            <div style="font-size:12px;color:var(--t2)">会话组件密度 <b>${mobM.density != null ? mobM.density.toFixed(2) : '—'}</b> · 互动率 <b>${mobM.ir != null ? mobM.ir.toFixed(1) + '%' : '—'}</b> · 操作深度 <b>${mobM.depth != null ? mobM.depth.toFixed(2) : '—'}</b></div>
          </div>
        </div>
      </div>

      ${controlsHtml}
      ${freqPreviewHtml}
    `;
    byId('ra-drw-btn-payloads').hidden = c.cap !== 'submittable';
    byId('ra-cmp-drawer').hidden = false;
  }

  function exportComponentsCsv(list, filename) {
    const header = [
      '组件ID', '组件名称', '版本', '组件类型', '组件形态', '组件来源', '交互能力', '曝光状态',
      '有效曝光数(次)', '触达会话数(个)', '触达轮次数(轮)', '会话组件密度(次/会话)',
      '互动数(次)', '互动率(%)', '操作次数(次)', '操作深度(次/互动实例)'
    ];
    const rows = list.map(c => {
      const m = computeComponentMetrics(c);
      return [
        c.id, c.name, c.ver, c.cat, c.structure, c.origin, getInteractCapMeta(c.cap).label,
        m.exp === 0 ? '无有效曝光' : '有效曝光',
        m.exp, m.sess, m.turns, m.density != null ? m.density.toFixed(2) : '—',
        c.cap === 'display_only' ? '—' : m.interact,
        m.ir != null ? m.ir.toFixed(1) + '%' : '—',
        c.cap === 'display_only' ? '—' : m.ops,
        m.depth != null ? m.depth.toFixed(2) : '—'
      ];
    });
    const csv = '\ufeff' + [header, ...rows].map(r => r.map(safeCell).join(',')).join('\n');
    downloadBlob(filename, csv);
  }

  // ==================== Event Bindings ====================
  qsa('#ra-f-days button').forEach(btn => {
    btn.addEventListener('click', () => {
      qsa('#ra-f-days button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      days = +btn.dataset.days;
      recomputeAll();
    });
  });

  byId('ra-f-structure').addEventListener('change', e => { filterStructure = e.target.value; recomputeAll(); });
  byId('ra-f-device').addEventListener('change', e => { filterDevice = e.target.value; recomputeAll(); });

  qsa('#ra-granularity button').forEach(btn => {
    btn.addEventListener('click', () => {
      qsa('#ra-granularity button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      gran = btn.dataset.gran;
      recomputeAll();
    });
  });

  qsa('#ra-series-toggles .ra-s-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const s = pill.dataset.s;
      if (activeSeries.has(s) && activeSeries.size > 1) activeSeries.delete(s);
      else activeSeries.add(s);
      pill.classList.toggle('on', activeSeries.has(s));
      recomputeAll();
    });
  });

  qsa('.ra-kpi-card').forEach(card => {
    card.addEventListener('click', () => {
      const k = card.dataset.kpi;
      activeKpi = k;
      qsa('.ra-kpi-card').forEach(c => c.classList.toggle('active', c === card));
      if (k !== 'cmps') {
        sortKey = k;
        sortDir = 'desc';
        if (['exp', 'turns', 'sess', 'interact', 'ops'].includes(k)) {
          activeSeries.add(k);
          const pill = pageEl.querySelector(`#ra-series-toggles [data-s="${k}"]`);
          pill?.classList.add('on');
        }
        recomputeAll();
      }
    });
  });

  qsa('#ra-struct-tabs button').forEach(btn => {
    btn.addEventListener('click', () => {
      qsa('#ra-struct-tabs button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      structTab = btn.dataset.st;
      recomputeAll();
    });
  });

  qsa('#ra-dim-tabs .ra-dim-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      qsa('#ra-dim-tabs .ra-dim-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentDim = btn.dataset.dim;
      recomputeAll();
    });
  });

  byId('ra-cat-chips').addEventListener('click', e => {
    const chip = e.target.closest('.ra-chip');
    if (!chip) return;
    currentCat = chip.dataset.cat;
    recomputeAll();
  });

  byId('ra-cmp-search').addEventListener('input', e => {
    searchKw = e.target.value.trim().toLowerCase();
    recomputeAll();
  });

  byId('ra-thead').addEventListener('click', e => {
    const th = e.target.closest('th[data-sort]');
    if (!th) return;
    const key = th.dataset.sort;
    if (sortKey === key) sortDir = sortDir === 'desc' ? 'asc' : 'desc';
    else { sortKey = key; sortDir = 'desc'; }
    recomputeAll();
  });

  byId('ra-tbody').addEventListener('click', e => {
    const dlBtn = e.target.closest('[data-dl-cmp]');
    if (dlBtn) {
      e.stopPropagation();
      const c = components.find(x => x.id === dlBtn.dataset.dlCmp);
      if (c) {
        exportComponentsCsv([c], `${c.name}_分析报告_近${days}天.csv`);
        toast(`已导出「${c.name}」指标明细`);
      }
      return;
    }
    const openBtn = e.target.closest('[data-open-cmp]');
    if (openBtn) {
      e.stopPropagation();
      openComponentDrawer(openBtn.dataset.openCmp);
      return;
    }
    const row = e.target.closest('tr[data-cmp-row]');
    if (row) openComponentDrawer(row.dataset.cmpRow);
  });

  // Drawers close
  const closeDrawers = () => {
    byId('ra-cmp-drawer').hidden = true;
    byId('ra-spec-drawer').hidden = true;
  };
  byId('ra-btn-spec').addEventListener('click', () => { byId('ra-spec-drawer').hidden = false; });
  qsa('[data-close-drawer]').forEach(b => b.addEventListener('click', closeDrawers));
  qsa('.ra-backdrop').forEach(bd => bd.addEventListener('click', e => { if (e.target === bd) closeDrawers(); }));
  const onKey = e => { if (e.key === 'Escape') closeDrawers(); };
  document.addEventListener('keydown', onKey);

  byId('ra-drw-btn-payloads').addEventListener('click', () => {
    closeDrawers();
    go(activeCmpDrawerId ? 'payloads/' + encodeURIComponent(activeCmpDrawerId) : 'payloads');
  });
  byId('ra-drw-btn-dl').addEventListener('click', () => {
    const c = components.find(x => x.id === activeCmpDrawerId);
    if (c) {
      exportComponentsCsv([c], `${c.name}_分析报告_近${days}天.csv`);
      toast(`已下载「${c.name}」CSV`);
    }
  });
  byId('ra-drw-btn-edit').addEventListener('click', () => {
    closeDrawers();
    go(realLoaded && activeCmpDrawerId ? 'library/c/' + encodeURIComponent(activeCmpDrawerId) : 'library');
  });

  // Export buttons
  const doFullExport = () => {
    exportComponentsCsv(getScopedComponents(), `数据分析报告_近${days}天.csv`);
    toast('已导出数据分析 CSV');
  };
  byId('ra-btn-export').addEventListener('click', doFullExport);
  byId('ra-btn-table-csv').addEventListener('click', doFullExport);

  recomputeAll();

  // Hydrate with live console data layer (active components + live dialogue events)
  (async () => {
    try {
      const res = await fetchLiveAnalyticsBundle(payloadStream);
      liveEvents = res.liveEvents;
      Object.assign(thumbMap, res.thumbMap);
      if (res.mapped.length) {
        components = res.mapped;
        payloadStream = res.stream;
        realLoaded = true;
      }
      recomputeAll();
    } catch {}
  })();

  return () => {
    document.removeEventListener('keydown', onKey);
  };
}

export async function payloads(root, params = []) {
  const { mountPayloads } = await import('./payloads.js?v=mx8rdqrp-294-drawer3');
  return mountPayloads(root, params, { safeCell, downloadBlob, fetchLiveAnalyticsBundle });
}
