import { el, clear, head, I, productBar } from '../core.js?v=mx8rdqrp-294';
import { createExampleTurns } from '../mock/component-turns.js?v=mx8rdqrp-294-exposure4';

export function mountComponentDashboard(root, { safeCell, downloadBlob }) {
  if (!document.getElementById('component-dashboard-css')) {
    const css = document.createElement('link');
    css.id = 'component-dashboard-css';
    css.rel = 'stylesheet';
    css.href = new URL(
      '../../css/component-dashboard.css?v=exposure3',
      import.meta.url,
    ).href;
    document.head.append(css);
  }
  const report = el('button.btn.p', { type: 'button' }, [
    I('export'),
    '导出报表',
  ]);
  const dashboard = el('div.dashboard-content');
  dashboard.innerHTML = /* HTML */ `<input
      type="hidden"
      id="since"
      value="2026-11-13"
    /><input type="hidden" id="until" value="2026-12-12" />
    <div popover id="dash-calendar" aria-label="有效曝光日期范围">
      <b>有效曝光时间</b>　<small>2026/11/13 – 2026/12/12</small>
      <article>
        <button data-days="7">近 7 天</button
        ><button data-days="14">近 14 天</button
        ><button data-days="30">近 30 天</button>
      </article>
      <article>
        <label
          >开始日期<input
            id="dateStart"
            type="date"
            min="2026-11-13"
            max="2026-12-12" /></label
        ><label
          >结束日期<input
            id="dateEnd"
            type="date"
            min="2026-11-13"
            max="2026-12-12"
        /></label>
      </article>
      <article>
        <span id="dateError" role="alert"></span
        ><button id="dateCancel">取消</button
        ><button id="dateApply" class="primary">确定</button>
      </article>
    </div>
    <div class="panel" id="global">
      <div class="filters" id="fields"></div>
      <div id="actions">
        <button id="more" aria-expanded="false">更多筛选 ⌄</button
        ><button id="resetAll">重置</button>
      </div>
    </div>
    <div class="row kpis" id="cards"></div>
    <div class="row" style="grid-template-columns:1fr">
      <div class="panel">
        <article>
          <h2 id="trendTitle">有效曝光与互动趋势</h2>
          <i></i>
          <div class="tabs" id="granularity" style="cursor:pointer">
            <button class="on">按日</button><button>按周</button>
          </div>
        </article>
        <div class="legend" id="trendLegend">
          <div id="metricPicker" role="group" aria-label="选择趋势指标"></div>
          <small id="trendUnits"></small>
        </div>
        <svg
          id="trend"
          class="plot"
          viewBox="0 0 680 222"
          preserveAspectRatio="none"
        ></svg>
      </div>
    </div>
    <div class="row low">
      <div class="panel">
        <article>
          <h2>触达轮次数构成</h2>
        </article>
        <article style="margin:15px 4px 9px;gap:8%">
          <div class="ring">
            <div><small>触达总轮次</small><b>11,650</b></div>
          </div>
          <div class="parts" id="mix"></div>
        </article>
        <small style="font-size:12px"
          >同一轮出现多个组件时，按首次有效曝光的组件归类。</small
        >
      </div>
      <div class="panel">
        <article>
          <h2>会话触达频次</h2>
          <i></i
          ><small id="avgs"
            >触达轮次 <b>11,650</b>　平均每会话 <b>1.41</b> 轮</small
          >
        </article>
        <svg
          id="freq"
          viewBox="0 0 600 162"
          style="display:block;width:100%;height:162px;margin-top:17px"
          preserveAspectRatio="none"
        ></svg>
      </div>
    </div>
    <div class="panel" id="detail">
      <article>
        <h2>多维分析明细</h2>
        <i></i
        ><button class="primary" data-icon="export" id="download">
          导出明细
        </button>
      </article>
      <article class="filterbar" id="groupBy"><small>汇总维度</small></article>
      <div class="metric-scroll">
        <table>
          <thead id="columns"></thead>
          <tbody id="rows"></tbody>
        </table>
      </div>
      <article id="pager" style="margin-top:15px"></article>
    </div>
    <dialog id="definitions" aria-labelledby="specTitle">
      <div class="spec-top">
        <h2 id="specTitle">数据说明</h2>
        <button
          type="button"
          id="closeSpec"
          autofocus
          aria-label="关闭数据说明"
        >
          ×
        </button>
      </div>
      <div class="spec-filters" role="group" aria-label="分析模块">
        <button type="button" aria-pressed="true">全部</button
        ><button type="button" aria-pressed="false">组件供给</button
        ><button type="button" aria-pressed="false">曝光触达</button
        ><button type="button" aria-pressed="false">用户互动</button
        ><button type="button" aria-pressed="false">触达频次</button>
      </div>
      <div class="spec-body">
        <div data-module="组件供给">
          <h3>组件供给</h3>
          <dl>
            <dt>
              <b>可用组件数</b><span>主要指标</span><small>单位 · 个</small>
            </dt>
            <dd>
              当前 Agent 下处于已启用且生效状态的组件总数，按 component_id
              去重。
            </dd>
            <dt><b>有效曝光组件数</b><span>主要指标</span><small>单位 · 个</small></dt>
            <dd>
              统计周期内至少有效曝光 1 次的可用组件数，按 component_id 去重。同一组件的多个版本合计为 1 个。
            </dd>
            <dt>
              <b>组件使用率</b><span>衍生指标</span><small>单位 · %</small>
            </dt>
            <dd>
              有效曝光组件数 ÷ 可用组件数 ×
              100%。明细表对周期内无有效曝光的可用组件标记「无有效曝光」。
            </dd>
          </dl>
        </div>
        <div data-module="曝光触达">
          <h3>曝光触达</h3>
          <dl>
            <dt><b>有效曝光数</b><span>主要指标</span><small>单位 · 次</small></dt>
            <dd>
              组件成功渲染后，可见面积 ≥ 50% 的累计时长达到 1 秒，计为 1 次有效曝光。按出卡实例 instance_id 去重，重复滚动、刷新和历史回放不重复计数，预览和测试不计入。
            </dd>
            <dt>
              <b>触达会话数</b><span>主要指标</span><small>单位 · 个</small>
            </dt>
            <dd>
              统计周期内，至少产生过 1 次组件有效曝光的去重会话数，按 session_id
              去重。
            </dd>
            <dt>
              <b>触达轮次数</b><span>主要指标</span><small>单位 · 轮</small>
            </dt>
            <dd>
              统计周期内，至少产生过 1 次组件有效曝光的去重对话轮次数，按
              session_id 和 turn_id 组合去重。
            </dd>
            <dt>
              <b>会话组件密度</b><span>衍生指标</span
              ><small>单位 · 次/会话</small>
            </dt>
            <dd>
              触达轮次数 ÷ 触达会话数，衡量每个被触达会话中组件的平均出现次数。
            </dd>
          </dl>
        </div>
        <div data-module="用户互动">
          <h3>用户互动</h3>
          <dl>
            <dt>
              <b>操作次数</b><span>主要指标</span><small>单位 · 次</small>
            </dt>
            <dd>
              统计周期内，用户在组件及其子控件上产生的点击、点选、输入、切换等有效操作总次数。重复操作分别计数，同一事件重复上报仅计
              1 次。
            </dd>
            <dt><b>互动数</b><span>主要指标</span><small>单位 · 次</small></dt>
            <dd>
              有效曝光后，发生过至少 1
              次有效操作的组件实例数。单组件和组合组件均按整体统计，同一实例多次操作仅计
              1 次互动。
            </dd>
            <dt><b>互动率</b><span>衍生指标</span><small>单位 · %</small></dt>
            <dd>互动数 ÷ 可交互组件有效曝光数 × 100%。分母排除纯展示组件。</dd>
            <dt>
              <b>操作深度</b><span>衍生指标</span
              ><small>单位 · 次/互动实例</small>
            </dt>
            <dd>
              操作次数 ÷
              互动数，衡量用户在已产生互动的组件上平均进行了多少次操作。
            </dd>
          </dl>
        </div>
        <div data-module="触达频次">
          <h3>触达频次</h3>
          <dl>
            <dt>
              <b>会话触达频次分布</b><span>分布指标</span
              ><small>单位 · 个</small>
            </dt>
            <dd>
              按单个会话内组件触达轮次数分组，统计分别触达 1 次、2 次、3 次……10
              次及以上的去重会话数。
            </dd>
            <dt>
              <b>会话触达频次占比</b><span>分布指标</span
              ><small>单位 · %</small>
            </dt>
            <dd>各频次区间的触达会话数 ÷ 触达会话总数 × 100%。</dd>
          </dl>
        </div>
      </div>
      <div class="spec-note">
        本页使用演示数据，环比为完整周期的示例值。<a href="#/effect/configured"
          >查看当前配置数据 →</a
        >
      </div>
    </dialog> `;
  const page = el('div.page.component-dashboard', {}, [
    head('数据分析', '', [report], null, null, productBar()),
    dashboard,
  ]);
  clear(root, page);

  const blue = '#4365ef',
    green = '#12afa4',
    purple = '#9581ec',
    colors = [blue, green, purple, '#ffba63'];
  function curve(d, c, id, x, y, w, h, m) {
    let pts = d.map((v, i) => [
        x + (w * i) / (d.length - 1),
        y + h - (v * h) / m,
      ]),
      path = 'M' + pts[0];
    pts.slice(1).forEach(([u, v], i) => {
      let [j, k] = pts[i],
        t = (u - j) * 0.43;
      path +=
        ' C' + (j + t) + ' ' + k + ' ' + (u - t) + ' ' + v + ' ' + u + ' ' + v;
    });
    return (
      '<defs><linearGradient id="' +
      id +
      '" x2="0" y2="1"><stop stop-color="' +
      c +
      '" stop-opacity=".17"/><stop offset="1" stop-color="' +
      c +
      '" stop-opacity=".01"/></linearGradient></defs><path d="' +
      path +
      ' V' +
      (y + h) +
      ' H' +
      x +
      ' Z" fill="url(#' +
      id +
      ')"/><path d="' +
      path +
      '" stroke="' +
      c +
      '" stroke-width="2.4" fill="none"/>'
    );
  }

  function makeCards(values, series, full) {
    const metrics = [
      ['有效曝光组件数', '个', '14.3%', '#5376ef'],
      ['触达会话数', '个', '18.2%', '#3898ec'],
      ['触达轮次数', '轮', '19.6%', blue],
      ['互动数', '次', '24.1%', green],
      ['互动率', '', '3.4 个百分点', purple],
    ];
    cards.innerHTML = metrics
      .map(
        ([name, unit, delta, color], i) => `
<div class="panel"><b>${name}</b>
<div class="num">${values[i]}<small>${unit}</small></div>
${full ? '<small>较前 30 天</small><span class="up">↑ ' + delta + '</span>' : '<small>当前筛选范围</small>'}
<svg class="spark" viewBox="0 0 100 46">${curve(series[i], color, 's' + i, 1, 1, 98, 44, Math.max(1, ...series[i]) * 1.08)}</svg>
</div>`,
      )
      .join('');
  }

  const $ = (id) => dashboard.querySelector('#' + id),
    fmt = (n) => n.toLocaleString('en-US');
  const cards = $('cards'),
    trend = $('trend'),
    freq = $('freq');
  $('download').prepend(I('export'));
  const dims = {
    cat: '组件类型',
    model: '调用模型',
    device: '终端设备',
    form: '组件形态',
    source: '组件来源',
  };
  const choices = {
    cat: ['填写类', '选择类', '确认类', '展示类'],
    model: [
      'Qwen3.7 Max',
      'DeepSeek V4 Pro',
      'Claude Sonnet 5.5',
      'Gemini 3.8 Flash',
    ],
    device: ['桌面端', '移动端'],
    form: ['单组件', '组合组件'],
    source: ['内置', '基于内置', '自定义'],
    cap: ['可提交', '仅交互', '纯展示'],
  };
  for (const [k, label] of Object.entries(dims)) {
    if (k === 'form')
      $('fields').insertAdjacentHTML(
        'beforeend',
        '<label><span>组件名称</span><input id="keyword" placeholder="名称或 ID" type=search></label>',
      );
    $('fields').insertAdjacentHTML(
      'beforeend',
      '<label><span>' +
        label +
        '</span><select id="f' +
        k +
        '"><option value="">全部</option>' +
        choices[k].map((v) => '<option>' + v + '</option>').join('') +
        '</select></label>',
    );
  }
  const groups = {
    day: '日期',
    name: '组件',
    cat: dims.cat,
    form: dims.form,
    source: dims.source,
    model: dims.model,
    device: dims.device,
  };
  for (const [k, v] of Object.entries(groups))
    $('groupBy').insertAdjacentHTML(
      'beforeend',
      '<button data-key="' + k + '">' + v + '</button>',
    );
  $('groupBy').insertAdjacentHTML(
    'beforeend',
    '<i></i><small id="summary"></small>',
  );
  const { records, catalog } = createExampleTurns(choices);
  let scope = records,
    weekly = false;
  function donut(reached) {
    let angle = 0,
      arcs = [],
      parts = '';
    choices.cat.forEach((v, i) => {
      const n = reached.filter((r) => r.cat === v).length,
        pct = (n / Math.max(1, reached.length)) * 100;
      if (pct > 0)
        arcs.push(
          colors[i] +
            ' ' +
            angle +
            '% ' +
            (angle + pct - Math.min(pct, 0.5)) +
            '%',
          'white ' +
            (angle + pct - Math.min(pct, 0.5)) +
            '% ' +
            (angle + pct) +
            '%',
        );
      angle += pct;
      parts +=
        '<span><b class=dot style="background:' +
        colors[i] +
        '"></b>' +
        v +
        '</span><small>' +
        fmt(n) +
        '</small><b>' +
        Number(pct.toFixed(1)) +
        '%</b>';
    });
    $('mix').innerHTML = parts;
    dashboard.querySelector('.ring').style.background = reached.length
      ? 'conic-gradient(' + arcs.join(',') + ')'
      : '#e9edf5';
  }
  let dimension = 'name',
    pageNo = 1,
    csv = [];
  let sortKey = null,
    sortDir = -1;
  $('columns').onclick = (e) => {
    const col = e.target.closest('th');
    if (!col) return;
    const key = Number(col.dataset.sort);
    sortDir =
      (sortKey ?? Number($('columns').dataset.defaultSort)) === key
        ? -sortDir
        : -1;
    sortKey = key;
    pageNo = 1;
    renderList();
  };
  const percent = (n, d) => (d ? ((100 * n) / d).toFixed(1) + '%' : '—');
  const ratio = (n, d) => (d ? (n / d).toFixed(2) : '—');
  function renderList() {
    const keyword = $('keyword').value.trim().toLowerCase();
    const available = catalog.filter(
      (c) =>
        (c.name + c.id).toLowerCase().includes(keyword) &&
        ['cat', 'form', 'source'].every(
          (k) => !$('f' + k).value || $('f' + k).value === c[k],
        ),
    );
    const ids = new Set(available.map((c) => c.id));
    const start = $('since').value,
      end = $('until').value;
    scope = records.filter(
      (r) =>
        ids.has(r.id) &&
        r.day >= start &&
        r.day <= end &&
        ['model', 'device'].every(
          (k) => !$('f' + k).value || $('f' + k).value === r[k],
        ),
    );
    refresh();
    const component = dimension === 'name';
    const map = new Map();
    function ensure(key, label, cat) {
      if (!map.has(key))
        map.set(key, {
          label,
          cat,
          available: new Set(),
          effective: new Set(),
          sessions: new Set(),
          turns: 0,
          effectiveExp: 0,
          eligible: 0,
          inter: 0,
          ops: 0,
        });
      return map.get(key);
    }
    // The component catalog is independent of the filtered turns. Time, model
    // and device restrict exposures, not the set of enabled components.
    if (dimension === 'day') {
      for (let t = Date.parse(start); t <= Date.parse(end); t += 86400000) {
        const day = new Date(t).toISOString().slice(0, 10);
        if (ids.size) ensure(day, day).available = ids;
      }
    } else if (['model', 'device'].includes(dimension)) {
      for (const value of choices[dimension]) {
        if (
          ids.size &&
          (!$('f' + dimension).value || $('f' + dimension).value === value)
        )
          ensure(value, value).available = ids;
      }
    } else {
      for (const c of available)
        ensure(
          component ? c.id : c[dimension],
          c[dimension],
          c.cat,
        ).available.add(c.id);
    }
    for (const r of scope) {
      const g = map.get(component ? r.id : r[dimension]);
      if (r.effectiveExp) {
        g.effective.add(r.id);
        g.sessions.add(r.session);
        g.turns++;
      }
      for (const k of ['effectiveExp', 'eligible', 'inter', 'ops']) g[k] += r[k];
    }
    const result = [...map.values()].sort((x, y) =>
      dimension === 'day' ? y.label.localeCompare(x.label) : y.effectiveExp - x.effectiveExp,
    );
    const columns = [
      [component ? '组件名称' : groups[dimension], (r) => r.label],
      ...(component ? [['组件类型', (r) => r.cat]] : []),
      ['可用组件数', (r) => r.available.size],
      ['有效曝光组件数', (r) => r.effective.size],
      ['组件使用率', (r) => percent(r.effective.size, r.available.size)],
      ['有效曝光数', (r) => r.effectiveExp],
      ['触达会话数', (r) => r.sessions.size],
      ['触达轮次数', (r) => r.turns],
      ['会话组件密度', (r) => ratio(r.turns, r.sessions.size)],
      ['操作次数', (r) => r.ops],
      ['互动数', (r) => r.inter],
      ['互动率', (r) => percent(r.inter, r.eligible)],
      ['操作深度', (r) => ratio(r.ops, r.inter)],
    ];
    $('detail').classList.toggle('by-component', component);
    const header = columns.map(([name]) => name);
    const data = result.map((g) => ({
      cells: columns.map(([, get]) => get(g)),
      zero: component && !g.effectiveExp,
    }));
    if (sortKey != null) {
      const numeric = (v) => (typeof v === 'number' ? v : parseFloat(v));
      data.sort((a, b) => {
        const x = a.cells[sortKey],
          y = b.cells[sortKey];
        if (x === '—' || y === '—')
          return Number(x === '—') - Number(y === '—');
        return (
          sortDir *
          (sortKey < (component ? 2 : 1)
            ? x.localeCompare(y, 'zh-CN')
            : numeric(x) - numeric(y))
        );
      });
    }
    csv = [
      header,
      ...data.map(({ cells, zero }) => [
        cells[0] + (zero ? '（无有效曝光）' : ''),
        ...cells.slice(1),
      ]),
    ];
    const defaultSort = dimension === 'day' ? 0 : header.indexOf('有效曝光数');
    $('columns').dataset.defaultSort = defaultSort;
    $('columns').innerHTML =
      '<tr>' +
      header
        .map(
          (v, i) =>
            '<th data-sort="' +
            i +
            '">' +
            v +
            (i === (sortKey ?? defaultSort)
              ? sortDir === 1
                ? ' ↑'
                : ' ↓'
              : '') +
            '</th>',
        )
        .join('') +
      '</tr>';
    const shown = data.slice((pageNo - 1) * 5, pageNo * 5);
    $('rows').innerHTML =
      shown
        .map(({ cells, zero }) => {
          const badge = zero ? '<span class="zero-exp">无有效曝光</span>' : '';
          return (
            '<tr>' +
            cells
              .map((v, j) => '<td>' + fmt(v) + (j === 0 ? badge : '') + '</td>')
              .join('') +
            '</tr>'
          );
        })
        .join('') ||
      '<tr><td colspan="' +
        header.length +
        '" style="text-align:center;padding:38px">没有符合条件的记录，请调整筛选条件</td></tr>';
    $('summary').textContent =
      '共 ' + data.length + (dimension === 'name' ? ' 个组件' : ' 组');
    const pages = Math.ceil(data.length / 5);
    $('pager').innerHTML =
      '<small>每页 5 条　共 ' +
      data.length +
      ' 条</small><i></i>' +
      (!pages
        ? ''
        : Array.from(
            { length: pages + 2 },
            (_, n) =>
              '<button data-page="' +
              (n === 0 ? pageNo - 1 : n > pages ? pageNo + 1 : n) +
              '" ' +
              ((n === 0 && pageNo === 1) || (n > pages && pageNo === pages)
                ? 'disabled'
                : '') +
              ' class="' +
              (n === pageNo ? 'primary' : '') +
              '">' +
              (n === 0 ? '‹' : n > pages ? '›' : n) +
              '</button>',
          ).join(''));
    dashboard
      .querySelectorAll('#groupBy button')
      .forEach((btn) =>
        btn.classList.toggle('active', dimension === btn.dataset.key),
      );
    dashboard
      .querySelectorAll('#fields select')
      .forEach((el) => el.classList.toggle('chosen', !!el.value));
    report.disabled = $('download').disabled = !data.length;
  }
  $('pager').onclick = (e) => {
    if (e.target.dataset.page) {
      pageNo = +e.target.dataset.page;
      renderList();
    }
  };
  $('groupBy').onclick = (e) => {
    if (e.target.dataset.key) {
      sortKey = null;
      sortDir = -1;
      dimension = e.target.dataset.key;
      pageNo = 1;
      renderList();
    }
  };
  $('fields').onchange = $('fields').oninput = (event) => {
    if ((event.target.tagName === 'SELECT') !== (event.type === 'change'))
      return;
    pageNo = 1;
    renderList();
  };
  $('resetAll').onclick = () => {
    $('since').value = firstDay;
    $('until').value = lastDay;
    syncDate();
    dashboard.querySelectorAll('#fields input,#fields select').forEach((el) => {
      el.value = el.defaultValue || '';
      if (el.tagName === 'SELECT') el.dispatchEvent(new Event('change'));
    });
    sortKey = null;
    sortDir = -1;
    pageNo = 1;
    dimension = 'name';
    renderList();
  };
  function exportCSV(title, lines) {
    const rows = lines.map((row) => row.map(safeCell).join(',')).join('\r\n');
    downloadBlob(
      title + '-' + $('since').value + '-' + $('until').value + '.csv',
      '\ufeff' + rows,
    );
  }
  $('download').onclick = () =>
    exportCSV('组件明细-按' + groups[dimension], csv);
  let reportEffectiveTotal;
  report.onclick = () =>
    exportCSV('数据分析报告', [
      ['演示数据', $('since').value, $('until').value],
      ['有效曝光数', ...Array.from(cards.querySelectorAll('.panel>b'), (e) => e.textContent)],
      [reportEffectiveTotal, ...Array.from(cards.querySelectorAll('.num'), (e) => e.firstChild.textContent)],
      [],
      ...csv,
    ]);
  const dateBtn = document.createElement('button');
  dateBtn.className = 'btn dash-date';
  dateBtn.type = 'button';
  dateBtn.setAttribute('popovertarget', 'dash-calendar');
  dateBtn.innerHTML =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 5H21V21H3ZM3 10H21M8 2V7M16 2V7"/></svg><span></span>⌄';
  report.before(dateBtn);
  const calendar = $('dash-calendar');
  const firstDay = $('since').defaultValue,
    lastDay = $('until').defaultValue;
  const quickStart = (n) =>
    new Date(Date.parse(lastDay) - (n - 1) * 86400000)
      .toISOString()
      .slice(0, 10);
  function syncDate() {
    const start = $('since').value,
      end = $('until').value;
    let label = '自定义';
    for (const btn of calendar.querySelectorAll('[data-days]')) {
      const active = end === lastDay && start === quickStart(+btn.dataset.days);
      btn.classList.toggle('selected', active);
      if (active) label = btn.textContent;
    }
    dateBtn.querySelector('span').textContent =
      label +
      '  ·  ' +
      start.replaceAll('-', '/') +
      ' – ' +
      end.replaceAll('-', '/');
  }
  calendar.onbeforetoggle = (e) => {
    if (e.newState !== 'open') return;
    const rect = dateBtn.getBoundingClientRect();
    calendar.style.left =
      Math.max(8, Math.min(rect.right - 350, innerWidth - 358)) + 'px';
    calendar.style.top = rect.bottom + 7 + 'px';
    $('dateStart').value = $('since').value;
    $('dateEnd').value = $('until').value;
    $('dateError').textContent = '';
  };
  function applyDates(start, end) {
    if (!start || !end || start < firstDay || end > lastDay || start > end) {
      $('dateError').textContent = '请检查起止顺序和可选日期范围';
      return;
    }
    $('since').value = start;
    $('until').value = end;
    calendar.hidePopover();
    syncDate();
    pageNo = 1;
    renderList();
  }
  calendar.onclick = (e) => {
    const n = Number(e.target.dataset.days);
    if (n) applyDates(quickStart(n), lastDay);
  };
  $('dateApply').onclick = () =>
    applyDates($('dateStart').value, $('dateEnd').value);
  $('dateCancel').onclick = () => calendar.hidePopover();
  syncDate();
  const trendMetrics = [
    ['effectiveExp', '有效曝光数', '次', blue],
    ['inter', '互动数', '次', green],
    ['rate', '互动率', '%', purple],
    ['effectiveComponents', '有效曝光组件数', '个', '#59782a'],
    ['sessions', '触达会话数', '个', '#0284c7'],
    ['turn', '触达轮次数', '轮', '#db5786'],
    ['ops', '操作次数', '次', '#975cc0'],
  ];
  const selected = new Set(['effectiveExp', 'inter']);
  const picker = $('metricPicker');
  for (const [key, name, unit, color] of trendMetrics) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.metric = key;
    button.style.setProperty('--series-color', color);
    button.textContent = name;
    button.title = name + '（' + unit + '）';
    button.onclick = () => {
      if (selected.has(key)) {
        if (selected.size === 1) return;
        selected.delete(key);
      } else selected.add(key);
      refresh();
    };
    picker.append(button);
  }
  function drawTrend(days, total) {
    const metrics = trendMetrics.filter(([key]) => selected.has(key));
    for (const btn of picker.children) {
      const on = selected.has(btn.dataset.metric);
      btn.setAttribute('aria-pressed', String(on));
      btn.disabled = on && selected.size === 1;
    }
    const mixed = selected.has('rate') && selected.size > 1;
    const onlyRate = selected.has('rate') && !mixed;
    const units = [
      ...new Set(metrics.map((m) => m[2]).filter((v) => v !== '%')),
    ].join('/');
    $('trendUnits').textContent = mixed
      ? '左轴 · ' + units + '　右轴 · %'
      : '单位 · ' + (units || '%');
    $('trendTitle').textContent =
      selected.size === 2 && selected.has('effectiveExp') && selected.has('inter')
        ? '有效曝光与互动趋势'
        : selected.size === 1
          ? metrics[0][1] + '趋势'
          : '指标趋势对比';
    const dates = [...days.keys()],
      buckets = [];
    const interval = weekly ? 7 : 1;
    for (let i = 0; i < dates.length; i += interval) {
      const keys = dates.slice(i, i + interval),
        batch = keys.map((key) => days.get(key));
      const sum = (key) => batch.reduce((a, d) => a + (d[key] || 0), 0);
      const distinct = (key) => new Set(batch.flatMap((d) => [...d[key]])).size;
      const eligible = sum('e');
      buckets.push({
        label: keys[0].slice(5).replace('-', '/'),
        effectiveExp: sum('effectiveExp'),
        inter: sum('inter'),
        turn: sum('turn'),
        ops: sum('ops'),
        e: eligible,
        effectiveComponents: distinct('effectiveNames'),
        sessions: distinct('s'),
        rate: eligible ? (100 * sum('inter')) / eligible : null,
      });
    }
    const width = Math.max(180, trend.clientWidth),
      w = width - (mixed ? 110 : 74),
      paths = [];
    trend.setAttribute('viewBox', '0 0 ' + width + ' 222');
    const max = Math.max(
      1,
      ...metrics
        .filter((m) => m[0] !== 'rate')
        .flatMap(([key]) => buckets.map((b) => b[key])),
    );
    const step = max > 1000 ? 250 : max > 100 ? 25 : max > 30 ? 5 : 1,
      m = onlyRate ? 100 : Math.ceil(max / (step * 4)) * step * 4;
    for (let j = 0; j < 5; j++) {
      const y = 13 + 45 * j;
      paths.push(
        '<text x="39" text-anchor="end" y="' +
          (y + 4) +
          '">' +
          fmt(m - (j * m) / 4) +
          (onlyRate ? '%' : '') +
          '</text><path d="M50 ' +
          y +
          'h' +
          w +
          '" stroke="#e2e7f0" stroke-dasharray="4 4"/>',
      );
      if (mixed)
        paths.push(
          '<text x="' +
            (width - 6) +
            '" text-anchor="end" y="' +
            (y + 4) +
            '">' +
            (100 - j * 25) +
            '%</text>',
        );
    }
    const dx = w / Math.max(1, buckets.length - 1);
    const x = (i) => 50 + (buckets.length === 1 ? w / 2 : dx * i);
    const ticks = Math.min(buckets.length, 8);
    for (let j = 0; j < ticks; j++) {
      const n = Math.round((j * (buckets.length - 1)) / Math.max(1, ticks - 1));
      paths.push(
        '<text x="' +
          x(n) +
          '" y="217" text-anchor="middle">' +
          buckets[n].label +
          '</text>',
      );
    }
    let visible = false;
    if (total)
      for (const [key, name, unit, color] of metrics) {
        const ceiling = key === 'rate' ? 100 : m;
        // Gaps represent periods with no eligible impressions.
        let run = [];
        for (let i = 0; i <= buckets.length; i++) {
          const v = buckets[i]?.[key];
          if (v != null) {
            run.push(v);
            continue;
          }
          if (!run.length) continue;
          visible = true;
          const start = x(i - run.length);
          paths.push(
            run.length === 1
              ? '<circle cx="' +
                  start +
                  '" cy="' +
                  (193 - (run[0] * 180) / ceiling) +
                  '" r="4" fill="' +
                  color +
                  '"/>'
              : curve(
                  run,
                  color,
                  'trend-' + key + i,
                  start,
                  13,
                  dx * (run.length - 1),
                  180,
                  ceiling,
                ),
          );
          run = [];
        }
      }
    if (!visible)
      paths.push(
        '<text x="50%" y="49%" text-anchor="middle">' +
          (total ? '当前范围无可交互组件有效曝光' : '暂无符合条件的数据') +
          '</text>',
      );
    trend.innerHTML = paths.join('');
  }

  function refresh() {
    const reached = scope.filter((r) => r.effectiveExp > 0),
      total = reached.length,
      effectiveNames = new Set(),
      sessions = new Map(),
      days = new Map();
    let start = Date.parse($('since').value || '2026-11-13'),
      end = Date.parse($('until').value || '2026-12-12');
    for (
      let t = Math.max(start, Date.parse('2026-11-13'));
      t <= Math.min(end, Date.parse('2026-12-12'));
      t += 86400000
    )
      days.set(new Date(t).toISOString().slice(0, 10), {
        effectiveNames: new Set(),
        s: new Set(),
        turn: 0,
        effectiveExp: 0,
        inter: 0,
        e: 0,
      });
    let effectiveExp = 0, inter = 0,
      eligible = 0;
    for (const r of scope) {
      const d = days.get(r.day);
      if (!r.effectiveExp) continue;
      sessions.set(r.session, (sessions.get(r.session) || 0) + 1);
      effectiveNames.add(r.id);
      d.effectiveNames.add(r.id);
      effectiveExp += r.effectiveExp;
      d.effectiveExp += r.effectiveExp;
      inter += r.inter;
      eligible += r.eligible;
      d.s.add(r.session);
      d.turn++;
      d.inter += r.inter;
      d.e += r.eligible;
      d.ops = (d.ops || 0) + r.ops;
    }
    reportEffectiveTotal = fmt(effectiveExp);
    let vals = [
      fmt(effectiveNames.size),
      fmt(sessions.size),
      fmt(total),
      fmt(inter),
      eligible ? ((100 * inter) / eligible).toFixed(1) + '%' : '—',
    ];
    let ds = [...days.values()],
      series = [
        (d) => d.effectiveNames.size,
        (d) => d.s.size,
        (d) => d.turn,
        (d) => d.inter,
        (d) => (d.e ? (d.inter / d.e) * 100 : 0),
      ].map((fn) => {
        let v = ds.map(fn);
        return v.length > 1 ? v : [v[0] || 0, v[0] || 0];
      });
    makeCards(vals, series, scope.length === records.length);
    dashboard.querySelector('.ring b').textContent = fmt(total);
    donut(reached);
    $('avgs').textContent =
      '触达轮次 ' +
      fmt(total) +
      '　平均每会话 ' +
      (total ? (total / sessions.size).toFixed(2) : '—') +
      ' 轮';
    const counts = Array(10).fill(0);
    for (const n of sessions.values()) counts[Math.min(10, n) - 1]++;
    const bars = counts.map(
      (n) => +((100 * n) / Math.max(1, sessions.size)).toFixed(1),
    );
    freq.innerHTML =
      bars
        .map(
          (n, i) =>
            '<rect x="' +
            (14 + 60 * i) +
            '" y="' +
            (133 - n * 1.1) +
            '" width="32" height="' +
            n * 1.1 +
            '" fill="' +
            (i ? '#94afff' : blue) +
            '" rx="4"/><text text-anchor="middle" x="' +
            (30 + 60 * i) +
            '" y="' +
            (124 - n * 1.1) +
            '">' +
            n +
            '%</text><text text-anchor="middle" x="' +
            (30 + 60 * i) +
            '" y="155">' +
            (i === 9 ? '10次以上' : i + 1 + '次') +
            '</text>',
        )
        .join('') + '<path d="M0 134H600" stroke="#e1e7f1"/>';
    drawTrend(days, scope.length);
    const extra = [
      ...dashboard.querySelectorAll(
        '#fields label:nth-child(n+5) :is(select,input)',
      ),
    ].filter((e) => e.value).length;
    $('more').textContent = $('global').classList.contains('open')
      ? '收起筛选 ⌃'
      : '更多筛选' + (extra ? ' (' + extra + ')' : '') + ' ⌄';
  }
  $('more').onclick = () => {
    $('more').setAttribute(
      'aria-expanded',
      $('global').classList.toggle('open'),
    );
    refresh();
  };

  dashboard.querySelectorAll('#granularity button').forEach(
    (el, i) =>
      (el.onclick = () => {
        weekly = !!i;
        for (let e of el.parentNode.children)
          e.classList.toggle('on', e === el);
        refresh();
      }),
  );

  const drawer = $('definitions');
  const help = document.createElement('button');
  help.id = 'metricHelp';
  help.type = 'button';
  help.title = '数据说明';
  help.setAttribute('aria-label', help.title);
  help.setAttribute('aria-haspopup', 'dialog');
  help.setAttribute('aria-controls', 'definitions');
  help.innerHTML =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M9.4 9a2.7 2.7 0 1 1 4.3 2.2Q12 12.2 12 14M12 17v.1"/></svg>';
  help.append('数据说明');
  page.querySelector('.head h1').after(help);
  const modules = drawer.querySelectorAll('.spec-filters button');
  function selectModule(button) {
    modules.forEach((item) =>
      item.setAttribute('aria-pressed', String(item === button)),
    );
    drawer.querySelectorAll('[data-module]').forEach((group) => {
      group.hidden =
        button !== modules[0] &&
        group.dataset.module !== button.textContent.trim();
    });
    drawer.querySelector('.spec-body').scrollTop = 0;
  }
  modules.forEach((button) => (button.onclick = () => selectModule(button)));
  help.onclick = () => {
    drawer.showModal();
    selectModule(modules[0]);
  };
  $('closeSpec').onclick = () => drawer.close();
  drawer.onclick = (e) => {
    if (e.target === drawer && e.clientX < drawer.getBoundingClientRect().left)
      drawer.close();
  };
  renderList();
  const resize = new ResizeObserver(() => refresh());
  resize.observe(trend);
  return () => resize.disconnect();
}
