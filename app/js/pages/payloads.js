import {
  el,
  clear,
  head,
  productBar,
  I,
  api,
  curProductId,
} from '../core.js?v=mx8rdqrp-294';
import { hasExampleRecords, exampleRecords, exampleImpressions } from '../mock/payload-records.js?v=mx8rdqrp-294-drawer1';

const stamp = (time = Date.now()) =>
  new Date(time + 8 * 3600000).toISOString().slice(0, 19).replace('T', ' ');
const day = (offset) => stamp(Date.now() - offset * 86400000).slice(0, 10);
const retentionDays = 3;
const summaryPeriods = [3, 7, 15, 30];
const liveLabels = ['今天', '昨天', '前天', '近 3 天'];
const escapeText = (value) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

export function mountPayloads(
  root,
  params,
  { safeCell, downloadBlob, fetchLiveAnalyticsBundle },
) {
  if (!document.getElementById('payload-css')) {
    const link = document.createElement('link');
    link.id = 'payload-css';
    link.rel = 'stylesheet';
    link.href = new URL('../../css/payloads.css?v=drawer2', import.meta.url).href;
    document.head.append(link);
  }
  const help = el(
    'button.payload-help',
    {
      type: 'button',
      title: '数据说明',
      'aria-label': '数据说明',
      'aria-haspopup': 'dialog',
      'aria-controls': 'helpBox',
    },
    I('help'),
  );
  const rangeBtn = el('button.btn', {
    type: 'button',
    id: 'rangeBtn',
    popovertarget: 'dates',
    'aria-label': '提交时间',
  });
  const out = el('button.btn.p', { type: 'button' }, [I('export'), '导出明细']);
  const content = el('div.payload-content');
  content.innerHTML = /* HTML */ `
    <section aria-label="回传数据筛选">
      <label
        ><span>组件名称</span
        ><select id="cmp" aria-label="组件名称">
          <option value="">全部</option>
        </select></label
      >
      <label
        ><span>终端设备</span
        ><select id="dev" aria-label="终端设备">
          <option value="">全部</option>
          <option>移动端</option>
          <option>桌面端</option>
        </select></label
      >
      <label class="query-field"
        ><span>关键词</span>
        <input
          type="search"
          id="q"
          aria-label="搜索组件、用户 ID、实例 ID、轮次 ID 或回传内容"
          placeholder="搜索组件、用户 ID、实例 ID、轮次 ID 或回传内容"
        />
      </label>
      <button class="payload-link" data-do="clear">重置</button>
    </section>
    <article>
      <div class="flex-row table-heading">
        <div
          class="flex-row payload-tabs"
          role="group"
          aria-label="回传数据视图"
        >
          <button id="detail" data-do="detail">实时回传明细</button>
          <button id="sumTab" data-do="summary">组件汇总</button>
        </div>
        <div class="flex-row info" id="info"><i></i><small class="stat"></small></div>
      </div>
      <div class="table-scroll">
        <table id="grid">
          <thead id="cols"></thead>
          <tbody id="rows"></tbody>
        </table>
      </div>
      <footer id="pager"></footer>
    </article>
    <dialog id="componentDrawer" aria-labelledby="componentTitle">
      <header>
        <h2 id="componentTitle">回传明细</h2>
        <i></i>
        <button class="payload-link" aria-label="关闭明细" data-do="close-list">×</button>
      </header>
      <div class="inside">
        <div class="flex-row list-context"><b></b><small></small></div>
        <div class="table-scroll">
          <table class="stream">
            <thead><tr>
              <th><button class="payload-link" data-do="list-sort">提交时间 ↓</button></th>
              <th>组件名称 / 组件 ID</th>
              <th>用户 ID / 实例 ID</th>
              <th>会话 ID / 轮次 ID</th>
              <th>形态 / 终端</th>
              <th>操作点击数</th>
              <th>回传内容 JSON</th>
            </tr></thead>
            <tbody></tbody>
          </table>
        </div>
      </div>
      <footer></footer>
    </dialog>
    <dialog id="drawer"></dialog>
    <div popover id="dates" aria-label="提交时间">
      <b>提交时间</b>　<small></small>
      <div class="flex-row date-presets" id="quick"></div>
      <div id="summaryDates">
        <div class="flex-row">
          <label>开始日期<input type="date" id="startDay" /></label>
          <label>结束日期<input type="date" id="endDay" /></label>
        </div>
        <div class="flex-row">
          <span id="err" role="alert"></span
          ><button data-do="cancel-date">取消</button>
          <button class="blue" data-do="apply-date">确定</button>
        </div>
      </div>
    </div>
    <dialog id="exp">
      <h2 id="expTitle"></h2>
      <p id="scope"></p>
      文件格式<select data-native id="fmt">
        <option>CSV</option>
        <option>JSON</option>
      </select>
      <div class="flex-row">
        <i></i><button data-do="cancel-export">取消</button
        ><button class="blue" data-do="export">确认导出</button>
      </div>
    </dialog>
    <dialog id="helpBox" aria-labelledby="payloadHelpTitle">
      <header>
        <h2 id="payloadHelpTitle">数据说明</h2>
        <button type="button" aria-label="关闭数据说明" data-do="help-close">
          ×
        </button>
      </header>
      <div class="help-switch" role="group" aria-label="查看指标说明">
        <button data-do="explain:realtime">实时回传明细</button>
        <button data-do="explain:history">组件汇总</button>
      </div>
      <div class="help-body">
        <div data-explanation="history">
          <h3>统计范围</h3>
          <p>
            按组件 ID 汇总所选历史日期内的回传记录。按北京时间统计，最晚可选昨天，不含今天。查看明细和导出沿用所选日期。
          </p>
          <h3>列表指标</h3>
          <dl>
            <dt>回传条数<small>单位 · 条</small></dt>
            <dd>
              该组件的提交和编辑记录总数。同一用户多次提交或编辑，每次单独计数。
            </dd>
            <dt>触达轮次数<small>单位 · 轮</small></dt>
            <dd>
              在所选日期和终端内，该组件至少有效曝光一次的对话轮次数。按轮次 ID
              去重，同一轮多次曝光只计 1 轮，未提交的轮次也计入。
            </dd>
            <dt>提交用户数<small>单位 · 人</small></dt>
            <dd>
              提交或编辑过该组件的用户数。按用户 ID 去重，同一用户只计 1
              人，缺少用户 ID 的记录不计入。
            </dd>
            <dt>回传占比<small>单位 · %</small></dt>
            <dd>
              <strong>提交用户数 ÷ 触达轮次数 × 100%</strong
              >按组件计算，保留一位小数。例如 20 位用户提交，触达 80
              轮，回传占比为 25.0%。触达轮次数为 0 时显示「—」。
            </dd>
            <dt>最近提交时间</dt>
            <dd>该组件在筛选范围内最后一次提交或编辑的时间。</dd>
          </dl>
          <p>
            关键词只筛选回传记录，不改变触达轮次数。
          </p>
        </div>
        <div data-explanation="realtime">
          <h3>统计范围</h3>
          <p>
            可查看今天及前两天的回传记录。页面打开且可见时每 4
            秒同步一次，更新时间为最近一次成功同步的时间。
          </p>
          <h3>明细字段</h3>
          <dl>
            <dt>提交时间与终端</dt>
            <dd>本次提交或编辑发生的时间，以及用户使用的终端设备。</dd>
            <dt>组件名称 / 实例 ID</dt>
            <dd>
              实例 ID 标识组件在对话中的一次具体展示。编辑同一实例会保留原实例
              ID。
            </dd>
            <dt>回传内容</dt>
            <dd>
              本次提交或编辑的 JSON 数据。点击「详情」可查看轮次 ID、会话 ID
              和格式化的 JSON。
            </dd>
          </dl>
        </div>
      </div>
      <div class="help-note">时间均为北京时间。<span></span></div>
    </dialog>
  `;
  const shell = el('div.page.payload-page', {}, [
    head('回传数据', '', [rangeBtn, out], null, null, productBar()),
    content,
  ]);
  shell.querySelector('.head h1').after(help);
  clear(root, shell);
  const {
    detail,
    sumTab,
    cmp,
    dev,
    q,
    info,
    grid,
    cols,
    rows,
    pager,
    drawer,
    componentDrawer,
    dates,
    quick,
    summaryDates,
    startDay,
    endDay,
    err,
    exp,
    expTitle,
    scope,
    fmt,
    helpBox,
  } = Object.fromEntries(
    [...content.querySelectorAll('[id]')].map((node) => [node.id, node]),
  );
  function livePeriod(index = retentionDays) {
    const all = index === retentionDays;
    return { index, from: day(all ? retentionDays - 1 : index), to: day(all ? 0 : index) };
  }
  function summaryPeriod(days) {
    return { rollingDays: days, from: day(days), to: day(1) };
  }
  const periods = {
    realtime: livePeriod(),
    history: summaryPeriod(summaryPeriods[0]),
  };
  let historical = false;
  let page = 1,
    filtered,
    groups,
    summaryRows,
    output,
    filename,
    asc = false,
    activeRecord;
  let data = [],
    updatedAt = stamp();
  const searchIndex = new WeakMap(),
    recordIndex = new WeakMap();
  const users = (arr) =>
    new Set(arr.map((r) => r.用户ID).filter((id) => id !== '—')).size;
  const periodKey = () => (historical ? 'history' : 'realtime');
  function toggleView(showSummary) {
    historical = showSummary;
    render();
  }
  function clearAll() {
    periods[periodKey()] = historical ? summaryPeriod(summaryPeriods[0]) : livePeriod();
    cmp.value = dev.value = q.value = '';
    asc = false;
    render();
  }
  function jsonCell(obj) {
    if (
      !obj ||
      typeof obj !== 'object' ||
      Array.isArray(obj) ||
      !Object.keys(obj).length
    )
      return '<code>' + escapeText(JSON.stringify(obj)) + '</code>';
    const parts = Object.entries(obj).map(
      ([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v),
    );
    return (
      '<code>' +
      parts
        .map(
          (v, i) =>
            '<span>' +
            (i ? '' : '{ ') +
            escapeText(v) +
            (i === parts.length - 1 ? ' }' : ',') +
            '</span>',
        )
        .join(' ') +
      '</code>'
    );
  }
  function syncLabel() {
    return (examples ? '示例数据 · ' : '') + '更新于 ' + updatedAt.slice(5);
  }
  // Count all reached turns, including those with no matching submission.
  function summarize(groups, from, to) {
    const turns = new Map();
    const impressions = examples ? demoImpressions : liveImpressions.values();
    for (const { date, component, device, turn } of impressions) {
      if (date < from || date > to || (dev.value && device !== dev.value))
        continue;
      if (!turns.has(component)) turns.set(component, new Set());
      turns.get(component).add(turn);
    }
    return groups.map((records) => {
      const first = records[0];
      const reached = turns.get(first.组件ID)?.size ?? 0;
      const submitted = users(records);
      return {
        组件名称: first.组件名称,
        组件ID: first.组件ID,
        形态: first.形态,
        回传条数: records.length,
        触达轮次数: reached,
        提交用户数: submitted,
        回传占比: reached
          ? ((submitted * 100) / reached).toFixed(1) + '%'
          : '—',
        最近提交时间: first.提交时间,
      };
    });
  }
  function render(p = 1) {
    const { from, to, rollingDays } = periods[periodKey()];
    const summary = historical;
    page = p;
    if (historical && !summaryDates.isConnected) dates.append(summaryDates);
    if (!historical) summaryDates.remove();
    detail.className = historical ? '' : 'on';
    sumTab.className = historical ? 'on' : '';
    detail.setAttribute('aria-pressed', String(!historical));
    sumTab.setAttribute('aria-pressed', String(historical));
    grid.className = summary ? '' : 'stream';
    cmp.classList.toggle('filtered', Boolean(cmp.value));
    dev.classList.toggle('filtered', Boolean(dev.value));
    rangeBtn.classList.toggle(
      'filtered',
      historical ? rollingDays !== summaryPeriods[0] : periods.realtime.index !== retentionDays,
    );
    const dateText =
      from === to
        ? from.replaceAll('-', '/')
        : from.replaceAll('-', '/') + ' – ' + to.replaceAll('-', '/');
    const rangeLabel = historical ? dateText : liveLabels[periods.realtime.index];
    rangeBtn.title = rangeLabel;
    rangeBtn.setAttribute('aria-label', '提交时间 ' + rangeLabel);
    rangeBtn.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 5H21V21H3ZM3 10H21M8 2V7M16 2V7"/></svg><span>' +
      rangeLabel +
      '</span>⌄';
    dates.querySelector('small').textContent = historical ? dateText : '';
    const term = q.value.trim().toLowerCase();
    filtered = data.filter(
      (r) =>
        r.提交时间.slice(0, 10) >= from &&
        r.提交时间.slice(0, 10) <= to &&
        (!cmp.value || r.组件ID === cmp.value) &&
        (!dev.value || r.终端 === dev.value) &&
        searchIndex.get(r).includes(term),
    );
    const byComponent = new Map();
    for (const r of filtered) {
      if (!byComponent.has(r.组件ID)) byComponent.set(r.组件ID, []);
      byComponent.get(r.组件ID).push(r);
    }
    groups = [...byComponent.values()].sort((a, b) => b.length - a.length);
    summaryRows = summary ? summarize(groups, from, to) : [];
    out.disabled = !filtered.length;
    out.lastChild.nodeValue = summary ? '导出汇总' : '导出明细';
    info.querySelector('.stat').textContent = syncLabel();
    cols.innerHTML =
      '<tr>' +
      (summary
        ? [
            '组件名称 / ID',
            '形态',
            '回传条数 ↓',
            '触达轮次数',
            '提交用户数',
            '回传占比',
            '最近提交时间',
            '操作',
          ]
        : [
            '<button class=payload-link data-do="sort">提交时间 ' +
              (asc ? '↑' : '↓') +
              '</button>',
            '组件名称 / 实例 ID',
            '用户 ID',
            '终端',
            '回传内容',
            '操作',
          ]
      )
        .map((v) => '<th>' + v + '</th>')
        .join('') +
      '</tr>';
    const list = summary ? groups : asc ? [...filtered].reverse() : filtered;
    page = p = Math.min(p, Math.max(1, Math.ceil(list.length / 8)));
    rows.innerHTML =
      list
        .slice((p - 1) * 8, p * 8)
        .map((r, j) => {
          if (summary) {
            const groupIndex = (p - 1) * 8 + j;
            const f = summaryRows[groupIndex];
            const meter = f.触达轮次数
              ? `<div class="meter"><span style="width:${Math.min(100, parseFloat(f.回传占比))}%"></span></div>`
              : '';
            return (
              `<tr data-do="drill:${groupIndex}"><td><b>${escapeText(f.组件名称)}</b><small>${escapeText(f.组件ID)}</small></td>
              <td>${escapeText(f.形态)}</td><td><b>${f.回传条数}</b></td>
              <td>${f.触达轮次数}</td><td>${f.提交用户数}</td>
              <td>${meter}${f.回传占比}</td><td>${f.最近提交时间.slice(5)}` +
              '</td><td><button class=payload-link>查看明细</button>　<button class=payload-link data-do="export:' +
              groupIndex +
              '">导出</button></td></tr>'
            );
          }
          return recordRow(r, 'show:' + recordIndex.get(r));
        })
        .join('') ||
      '<tr><td colspan=' +
        (summary ? 8 : 6) +
        ' style="height:250px;text-align:center">没有符合条件的回传记录　<button class=payload-link data-do="clear">重置筛选</button></td></tr>';
    renderPager(pager, list, p, summary);
  }
  function recordRow(r, action) {
    return (
      '<tr data-do="' + action +
      '"><td>' +
      r.提交时间.slice(5) +
      '</td><td>' +
      '<b>' + escapeText(r.组件名称) + '</b><small>' + escapeText(r.实例ID) + '</small>' +
      '</td><td>' +
      escapeText(r.用户ID) +
      '</td><td class=device><svg width=16 height=16 viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=1.6>' +
      (r.终端 === '—'
        ? ''
        : r.终端 === '桌面端'
          ? '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M12 17v4m-5 0h10"/>'
          : '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 19h4"/>') +
      '</svg>' +
      escapeText(r.终端) +
      '</td><td>' +
      jsonCell(r.回传内容) +
      '</td><td><button class=payload-link>详情</button></td></tr>'
    );
  }
  function renderPager(target, list, p, summary = false) {
    const last = Math.ceil(list.length / 8);
    target.innerHTML =
      '共 ' +
      list.length +
      (summary ? ' 个组件' : ' 条记录') +
      '<i></i>' +
      (last > 1
        ? '<button ' +
          (p === 1 ? 'disabled' : '') +
          ' data-do="page:' +
          (p - 1) +
          '">‹</button>' +
          Array.from({ length: last }, (_, j) => j + 1)
            .map((v) =>
              v === 1 || v === last || Math.abs(v - p) <= 2
                ? '<button class="' +
                  (v === p ? 'sel' : '') +
                  '" data-do="page:' +
                  v +
                  '">' +
                  v +
                  '</button>'
                : Math.abs(v - p) === 3
                  ? '…'
                  : '',
            )
            .join('') +
          '<button ' +
          (p === last ? 'disabled' : '') +
          ' data-do="page:' +
          (p + 1) +
          '">›</button>'
        : '');
  }
  let listRecords = [], listAsc = false;
  function drill(j) {
    listRecords = groups[j].slice();
    listAsc = false;
    const first = listRecords[0];
    const { from, to } = periods.history;
    componentDrawer.querySelector('.list-context b').textContent = first.组件名称;
    componentDrawer.querySelector('.list-context small').textContent =
      first.组件ID + '　·　' + (from === to ? from : from + ' – ' + to);
    renderList();
    componentDrawer.showModal();
  }
  function renderList(p = 1) {
    const offset = (p - 1) * 8;
    componentDrawer.querySelector('[data-do="list-sort"]').textContent =
      listAsc ? '提交时间 ↑' : '提交时间 ↓';
    componentDrawer.querySelector('tbody').innerHTML = listRecords
      .slice(offset, offset + 8)
      .map((r) => `<tr>
        <td>${escapeText(r.提交时间.slice(0, 10))}<small>${escapeText(r.提交时间.slice(11))}</small></td>
        <td><b>${escapeText(r.组件名称)}</b><small>${escapeText(r.组件ID)}</small></td>
        <td>${escapeText(r.用户ID)}<small>${escapeText(r.实例ID)}</small></td>
        <td>${escapeText(r.会话ID)}<small>${escapeText(r.轮次ID)}</small></td>
        <td>${escapeText(r.形态)}<small>${escapeText(r.终端)}</small></td>
        <td>${escapeText(r.操作点击数)}</td>
        <td>${jsonCell(r.回传内容)}</td>
      </tr>`)
      .join('');
    renderPager(componentDrawer.querySelector('footer'), listRecords, p);
    componentDrawer.querySelector('.inside').scrollTop = 0;
  }
  componentDrawer.onclose = () => { listRecords = []; };
  function showRecord(r) {
    activeRecord = r;
    drawer.innerHTML =
      '<header><h2>回传详情</h2><i></i><button aria-label="关闭" class=payload-link style="font-size:23px;color:#68778d" data-do="close">×</button></header><div class=inside><h2>' +
      escapeText(r.组件名称) +
      '</h2><dl>' +
      [
        '提交时间',
        '用户ID',
        '实例ID',
        '会话ID',
        '轮次ID',
        '组件ID',
        '形态',
        '终端',
        '操作点击数',
      ]
        .map(
          (a) =>
            `<div${a === '轮次ID' ? ' class="turn-id"' : ''}><dt>${a}</dt><dd>${escapeText(r[a])}</dd></div>`,
        )
        .join('') +
      '</dl><div class=flex-row><h3>回传内容 JSON</h3><i></i><button class=payload-link data-do="copy">复制 JSON</button></div><pre></pre></div><footer>敏感字段已脱敏<i></i><button data-do="close">关闭</button><button class=blue data-do="download">下载完整记录 JSON</button></footer>';
    drawer.querySelector('pre').textContent = JSON.stringify(
      r.回传内容,
      null,
      2,
    );
    drawer.showModal();
  }
  async function copyData(b) {
    try {
      await navigator.clipboard.writeText(
        drawer.querySelector('pre').textContent,
      );
      b.textContent = '已复制';
    } catch {
      b.textContent = '请手动复制';
    }
  }
  function exportBox(j) {
    const { from, to } = periods[periodKey()];
    const grouped = historical && j === undefined;
    output = grouped ? summaryRows : groups[j] || filtered;
    filename = grouped ? '组件汇总' : '回传明细';
    expTitle.textContent = '导出' + filename;
    scope.textContent =
      (from === to ? from : from + ' 至 ' + to) +
      ' · ' +
      (groups[j]?.[0].组件名称 ||
        (cmp.value ? cmp.selectedOptions[0].textContent : '全部组件')) +
      ' · ' +
      (dev.value || '全部终端') +
      '。按当前筛选条件导出全部 ' +
      output.length +
      ' 行，敏感字段已脱敏。';
    exp.showModal();
  }
  function saveExport() {
    const { from, to } = periods[periodKey()];
    download(output, filename + '_' + from + '_' + to, fmt.value);
    exp.close();
  }
  function download(arr, name, format) {
    const mime =
      format === 'JSON' ? 'application/json' : 'text/csv;charset=utf-8';
    const content =
      format === 'JSON'
        ? JSON.stringify(arr, null, 2)
        : '\ufeff' +
          [Object.keys(arr[0]), ...arr.map((r) => Object.values(r))]
            .map((row) =>
              row
                .map((v) =>
                  safeCell(typeof v === 'object' ? JSON.stringify(v) : v),
                )
                .join(','),
            )
            .join('\r\n');
    downloadBlob(name + '.' + format.toLowerCase(), content, mime);
  }
  dates.onbeforetoggle = (event) => {
    if (event.newState !== 'open') return;
    refreshWindow();
    const { from, to, rollingDays } = periods[periodKey()];
    quick.innerHTML = historical
      ? summaryPeriods.map(n => `<button data-do="days:${n}">近 ${n} 天</button>`).join('') +
        '<button data-do="custom">自定义</button>'
      : liveLabels.map((label, i) => `<button data-do="live-day:${i}">${label}</button>`).join('');
    const selected = historical
      ? (rollingDays ? 'days:' + rollingDays : 'custom')
      : 'live-day:' + periods.realtime.index;
    const rect = rangeBtn.getBoundingClientRect();
    dates.style.left =
      Math.max(8, Math.min(rect.right - 350, innerWidth - 358)) + 'px';
    dates.style.top = rect.bottom + 7 + 'px';
    if (historical) {
      startDay.max = endDay.max = day(1);
      startDay.value = from;
      endDay.value = to;
      err.textContent = '';
    }
    for (const button of quick.children) {
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.do === selected),
      );
    }
  };
  function markCustomRange() {
    for (const btn of quick.children)
      btn.setAttribute('aria-pressed', String(btn.dataset.do === 'custom'));
    err.textContent = '';
  }
  startDay.oninput = endDay.oninput = markCustomRange;
  function applyDates(period = null) {
    if (!startDay.value || !endDay.value || startDay.value > endDay.value) {
      err.textContent = '请选择有效的起止日期';
      return;
    }
    if (endDay.value > day(1)) {
      err.textContent = '组件汇总最晚可选昨天';
      return;
    }
    periods.history = {
      rollingDays: period,
      from: startDay.value,
      to: endDay.value,
    };
    dates.hidePopover();
    render();
  }
  cmp.onchange = () => {
    render();
  };
  dev.onchange = q.oninput = () => render();
  function explain(view) {
    for (const button of helpBox.querySelectorAll('.help-switch button')) {
      button.setAttribute(
        'aria-pressed',
        String(button.dataset.do === 'explain:' + view),
      );
    }
    for (const panel of helpBox.querySelectorAll('[data-explanation]')) {
      panel.hidden = panel.dataset.explanation !== view;
    }
    helpBox.querySelector('.help-body').scrollTop = 0;
  }
  help.onclick = () => {
    explain(periodKey());
    helpBox.showModal();
  };
  out.onclick = () => {
    refreshWindow();
    if (filtered.length) exportBox();
  };
  content.addEventListener('click', (event) => {
    const control = event.target.closest('[data-do]');
    if (!control || refreshWindow()) return;
    const [action, index] = control.dataset.do.split(':');
    switch (action) {
      case 'detail':
        toggleView(false);
        break;
      case 'summary':
        toggleView(true);
        break;
      case 'clear':
        clearAll();
        break;
      case 'cancel-date':
        dates.hidePopover();
        break;
      case 'apply-date':
        applyDates();
        break;
      case 'custom':
        markCustomRange();
        startDay.focus();
        break;
      case 'live-day':
        periods.realtime = livePeriod(Number(index));
        dates.hidePopover();
        render();
        break;
      case 'days': {
        const range = summaryPeriod(Number(index));
        startDay.value = range.from;
        endDay.value = range.to;
        applyDates(Number(index));
        break;
      }
      case 'cancel-export':
        exp.close();
        break;
      case 'export':
        index === undefined ? saveExport() : exportBox(Number(index));
        break;
      case 'explain':
        explain(index);
        break;
      case 'help-close':
        helpBox.close();
        break;
      case 'sort':
        asc = !asc;
        render();
        break;
      case 'drill':
        drill(Number(index));
        break;
      case 'show':
        showRecord(data[Number(index)]);
        break;
      case 'close-list':
        componentDrawer.close();
        break;
      case 'list-sort':
        listAsc = !listAsc;
        listRecords.reverse();
        renderList();
        break;
      case 'close':
        drawer.close();
        break;
      case 'copy':
        copyData(control);
        break;
      case 'download':
        download(activeRecord, activeRecord.实例ID, 'JSON');
        break;
      case 'page':
        if (componentDrawer.contains(control)) renderList(Number(index));
        else render(Number(index));
        break;
    }
  });
  const pid = curProductId();
  const live = new Map();
  const liveImpressions = new Map();
  let demoImpressions = [];
  const catalog = new Map();
  let disposed = false,
    loading = false,
    examples,
    initial = params[0];
  function updateRecords() {
    const selected = initial || cmp.value;
    helpBox.querySelector('.help-note span').textContent = live.size
      ? '按当前产品已保存的提交及编辑记录统计。'
      : examples
        ? '当前为示例数据。'
        : '';
    data = live.size
      ? [...live.values()].sort((a, b) => b.提交时间.localeCompare(a.提交时间))
      : examples || [];
    const options = new Map();
    for (const [id, c] of catalog)
      if (c.cap === 'submittable' && (live.size || !examples || initial))
        options.set(id, c.name);
    data.forEach((record, i) => {
      recordIndex.set(record, i);
      if (!searchIndex.has(record))
        searchIndex.set(record, JSON.stringify(record).toLowerCase());
      options.set(record.组件ID, record.组件名称);
    });
    if (selected && !options.has(selected)) options.set(selected, selected);
    cmp.replaceChildren(
      new Option('全部', ''),
      ...Array.from(options, ([key, label]) => new Option(label, key)),
    );
    cmp.value = selected;
    initial = null;
    render(page);
  }
  function redact(key, value) {
    if (
      /password|secret|token|密码|身份证|银行卡|email|邮箱|手机|电话|phone|mobile/i.test(
        key,
      )
    )
      return '***';
    if (typeof value === 'string')
      return value.replace(/\b(1\d{2})\d{4}(\d{4})\b/g, '$1****$2');
    return value;
  }
  function deviceName(ev) {
    return ['mobile', '移动端'].includes(ev.device)
      ? '移动端'
      : ['desktop', '桌面端'].includes(ev.device)
        ? '桌面端'
        : '—';
  }
  function collectImpressions(events) {
    const count = liveImpressions.size;
    for (const ev of events) {
      if (
        ev.type !== 'card_shown' ||
        !ev.event_id ||
        liveImpressions.has(ev.event_id)
      )
        continue;
      const time = Date.parse(ev.ts);
      if (
        !Number.isFinite(time) ||
        ev.turn_id == null ||
        ev.turn_id === '' ||
        ev.turn_id === '—'
      )
        continue;
      liveImpressions.set(ev.event_id, {
        date: stamp(time).slice(0, 10),
        component: ev.component_id || ev.component_name,
        device: deviceName(ev),
        turn: ev.turn_id,
      });
    }
    return liveImpressions.size !== count;
  }
  function mapEvent(ev) {
    const c = catalog.get(ev.component_id);
    const time = Date.parse(ev.ts);
    return {
      提交时间: stamp(Number.isFinite(time) ? time : Date.now()),
      组件名称: c?.name || ev.component_name || ev.component_id || '—',
      组件ID: ev.component_id || ev.component_name || '—',
      实例ID: ev.instance_id || ev.event_id,
      用户ID: ev.user_id || '—',
      会话ID: ev.conversation_id || '—',
      轮次ID: ev.turn_id ?? '—',
      终端: deviceName(ev),
      形态: c?.structure || ev.structure || '—',
      操作点击数: ev.clicks ?? '—',
      动作: ev.type,
      回传内容: JSON.parse(JSON.stringify(ev.values ?? null, redact)),
    };
  }
  // The demo event feed is newest-first. Submissions and edits share an instance ID.
  // Consume matching messages in reverse chronological order, once per submission.
  async function readSubmissions(events) {
    const now = Date.now();
    const pending = events.filter(
      (ev) =>
        ev.event_id &&
        !live.has(ev.event_id) &&
        Date.parse(ev.ts) <= now &&
        ['card_submit', 'card_edit'].includes(ev.type),
    );
    const conversations = new Map();
    for (const ev of pending) {
      if (!ev.conversation_id || !ev.instance_id) continue;
      if (ev.values != null && ev.turn_id != null) continue;
      if (!conversations.has(ev.conversation_id))
        conversations.set(ev.conversation_id, []);
      conversations.get(ev.conversation_id).push(ev);
    }
    const matchedMessages = new Map();
    for (const [id, submissions] of conversations) {
      if (disposed) return [];
      try {
        const conversation = await api(
          '/api/v2/conversations/' + encodeURIComponent(id),
        );
        const history = new Map();
        for (const message of conversation.messages || []) {
          if (message.kind !== 'card_submit') continue;
          if (!history.has(message.instance_id))
            history.set(message.instance_id, []);
          history.get(message.instance_id).push(message);
        }
        for (const ev of submissions) {
          const messages = history.get(ev.instance_id);
          if (!messages?.length) continue;
          const time = Date.parse(ev.ts);
          const idx = messages.findLastIndex(
            (m) => Math.abs(Date.parse(m.created_at) - time) < 2000,
          );
          if (idx < 0) continue;
          const [matched] = messages.splice(idx, 1);
          matchedMessages.set(ev.event_id, matched);
        }
      } catch (error) {
        console.warn('无法读取提交内容', error);
      }
    }
    return pending.map((ev) => ({
      ...ev,
      turn_id: ev.turn_id ?? matchedMessages.get(ev.event_id)?.turn_id,
      values: ev.values ?? matchedMessages.get(ev.event_id)?.values,
    }));
  }
  let currentDay = day(0);
  let hasSubmissions = false;
  function refreshWindow() {
    const today = day(0);
    if (today === currentDay) return;
    currentDay = today;
    periods.realtime = livePeriod(periods.realtime.index);
    if (periods.history.rollingDays)
      periods.history = summaryPeriod(periods.history.rollingDays);
    examples = null;
    if (drawer.open && (historical || activeRecord.提交时间.slice(0, 10) < periods.realtime.from))
      drawer.close();
    if (componentDrawer.open) componentDrawer.close();
    if (exp.open) exp.close();
    if (dates.matches(':popover-open')) dates.hidePopover();
    updateRecords();
    return true;
  }
  // Read older events in pages on first load. Subsequent polls stop at the previous head.
  let lastEventId;
  async function readEvents() {
    const events = [];
    const url =
      '/api/v2/events?product_id=' + encodeURIComponent(pid) + '&limit=200';
    while (!disposed) {
      const result = await api(url + '&offset=' + events.length);
      const batch = result.events || [];
      if (
        !batch.length ||
        (events.length && batch[0].event_id === events[0].event_id)
      )
        break;
      events.push(...batch);
      if (
        events.length >= result.total ||
        batch.some((e) => e.event_id === lastEventId)
      )
        break;
    }
    return events;
  }
  async function sync() {
    if (disposed || loading || document.hidden) return;
    refreshWindow();
    loading = true;
    try {
      const events = await readEvents();
      if (disposed) return;
      const count = live.size;
      const impressionsChanged = collectImpressions(events);
      hasSubmissions ||= events.some((ev) =>
        ['card_submit', 'card_edit'].includes(ev.type),
      );
      const submissions = await readSubmissions(events);
      if (disposed) return;
      lastEventId = events[0]?.event_id;
      for (const event of submissions)
        live.set(event.event_id, mapEvent(event));
      const useExamples =
        !hasSubmissions && !examples && hasExampleRecords(pid) && !params[0];
      if (useExamples) {
        const now = Date.now();
        examples = exampleRecords(
          day,
          Math.max(...summaryPeriods) + 1,
          Math.floor((now + 8 * 3600000) / 1000) % 86400,
          pid,
        );
        demoImpressions = exampleImpressions(examples);
      }
      updatedAt = stamp();
      if (
        impressionsChanged ||
        useExamples ||
        count !== live.size ||
        (hasSubmissions && examples) ||
        !cmp.dataset.ready
      ) {
        if (hasSubmissions && examples) {
          cmp.value = '';
          examples = null;
        }
        updateRecords();
        cmp.dataset.ready = 'true';
      } else info.querySelector('.stat').textContent = syncLabel();
    } catch (error) {
      console.warn('回传数据同步失败', error);
    } finally {
      loading = false;
    }
  }
  render();
  fetchLiveAnalyticsBundle([])
    .then(({ mapped }) => {
      if (disposed) return;
      for (const c of mapped) catalog.set(c.id, c);
      for (const r of live.values()) {
        const c = catalog.get(r.组件ID);
        if (c) {
          r.组件名称 = c.name;
          r.形态 = c.structure;

          searchIndex.delete(r);
        }
      }
      updateRecords();
    })
    .catch((error) => console.warn('组件信息加载失败', error));
  sync();
  document.addEventListener('visibilitychange', sync);
  const timer = setInterval(sync, 4000);
  return () => {
    disposed = true;
    document.removeEventListener('visibilitychange', sync);
    clearInterval(timer);
    content.querySelectorAll('dialog[open]').forEach((d) => d.close());
  };
}
