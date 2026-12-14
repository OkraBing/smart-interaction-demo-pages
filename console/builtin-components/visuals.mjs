const palette = ['#3969dc', '#10a390', '#dd9135', '#8a64cc', '#d75972'];
const land = new URL('./land.svg', import.meta.url).href;
const ns = 'http://www.w3.org/2000/svg';
function graph(kind, caption) {
  return (p, emit) => {
    const root = document.createElement('div');
    root.className = 'sia-extra';
    const heading = document.createElement('strong'),
      out = document.createElement('output');
    heading.textContent = p.title || caption;
    out.setAttribute('aria-live', 'polite');
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 360 204');
    svg.setAttribute('aria-label', caption);
    root.append(heading, svg, out);
    const unit = p.unit || '';
    const valid = (x) => x !== '' && x != null && Number.isFinite(Number(x));
    const data = (Array.isArray(p.data) ? p.data : [])
      .filter((d) => d && valid(d.value))
      .map((d) => ({ ...d, value: +d.value }));
    const n = data.length,
      values = data.map((d) => d.value),
      max = Math.max(1, ...values);
    const error = (message) => {
      svg.remove();
      out.textContent = message;
      return root;
    };
    if (!n) return error('暂无数据');
    function add(tag, attrs, parent = svg) {
      const el = document.createElementNS(ns, tag);
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
      parent.append(el);
      return el;
    }
    const label = (x, y, s, size = 11, fill = 'currentColor', anchor = 'middle') => {
      const t = add('text', {
        x,
        y,
        'text-anchor': anchor,
        'font-size': size,
        fill,
        'pointer-events': 'none',
      });
      t.textContent = s;
      return t;
    };
    const rect = (x, y, width, height, fill) => add('rect', { x, y, width, height, fill, rx: 2 });
    const line = (x1, y1, x2, y2, stroke = '#cbd5e1') =>
      add('line', { x1, y1, x2, y2, stroke, 'stroke-width': 1.5 });
    function point(shape, d, detail = d.label + ' · ' + d.value + unit) {
      const show = () => (out.textContent = detail);
      const select = () => {
        show();
        emit('onSelect', { label: String(d.label), value: d.value });
      };
      shape.setAttribute('tabindex', 0);
      shape.setAttribute('role', 'button');
      shape.setAttribute('aria-label', detail);
      shape.style.cursor = 'pointer';
      shape.onpointerenter = shape.onfocus = show;
      shape.onclick = select;
      shape.onkeydown = (e) => {
        if (['Enter', ' '].includes(e.key)) {
          e.preventDefault();
          select();
        }
      };
      add('title', {}, shape).textContent = detail;
    }
    const blue = palette[0],
      green = palette[1];
    const circle = (cx, cy, r, fill = blue) =>
      add('circle', { cx, cy, r, fill, stroke: '#fff', 'stroke-width': 1 });
    const interval = (v, lo, hi) => (hi === lo ? 0.5 : (v - lo) / (hi - lo));
    const has = (...keys) => data.every((d) => keys.every((k) => valid(d[k])));
    if (kind === 'GeoMap') {
      if (
        !has('lon', 'lat') ||
        data.some((d) => Math.abs(d.lon) > 180 || Math.abs(d.lat) > 90 || d.value < 0)
      )
        return error('请检查经纬度和访问量');
      rect(0, 12, 360, 180, '#eef6ff');
      add('image', { href: land, x: 0, y: 12, width: 360, height: 180 });
      for (const d of data)
        point(circle(180 + Number(d.lon), 102 - d.lat, 3 + 7 * Math.sqrt(d.value / max)), d);
    } else if (kind === 'GaugeChart') {
      const d = data[0];
      if (d.value < 0 || d.value > 100) return error('完成率须在 0 到 100 之间');
      for (const [color, value] of [
        ['#dce6f4', 100],
        [blue, d.value],
      ]) {
        const arc = add('path', {
          d: 'M60 155 A120 120 0 0 1 300 155',
          stroke: color,
          'stroke-width': 22,
          fill: 'none',
          pathLength: 100,
          'stroke-dasharray': value + ' 100',
        });
        if (color === blue) point(arc, d);
      }
      label(180, 128, d.value + unit, 32);
      label(180, 154, d.label, 13);
      label(60, 183, '0');
      label(300, 183, '100');
    } else if (kind === 'RadarChart') {
      if (n < 3 || values.some((v) => v < 0 || v > 100))
        return error('至少需要三个维度，评分范围为 0 到 100');
      const coord = (i, r) => [
        180 + r * Math.sin((2 * Math.PI * i) / n),
        102 - r * Math.cos((2 * Math.PI * i) / n),
      ];
      for (const r of [18, 36, 54, 72])
        add('polygon', {
          points: data.map((d, i) => coord(i, r)).join(' '),
          stroke: '#ced9ed',
          fill: 'none',
        });
      data.forEach((d, i) => {
        line(180, 102, ...coord(i, 72));
        label(...coord(i, 91), d.label);
      });
      add('polygon', {
        points: data.map((d, i) => coord(i, 0.72 * d.value)).join(' '),
        fill: '#3969dc35',
        stroke: blue,
        'stroke-width': 2,
      });
      data.forEach((d, i) => point(circle(...coord(i, 0.72 * d.value), 5), d));
    } else if (kind === 'FunnelChart') {
      if (values.some((v) => v < 0)) return error('阶段数量不能为负');
      data.forEach((d, i) => {
        const a = (108 * d.value) / max,
          b = (108 * (values[i + 1] ?? d.value * 0.75)) / max,
          y = (194 * i) / n,
          h = 194 / n - 2;
        point(
          add('polygon', {
            points: [
              [120 - a, y],
              [120 + a, y],
              [120 + b, y + h],
              [120 - b, y + h],
            ].join(' '),
            fill: palette[i % 5],
          }),
          d,
        );
        label(238, y + h / 2 + 4, d.label + ' ' + d.value + unit, 11, 'currentColor', 'start');
      });
    } else if (kind === 'Heatmap') {
      const xs = [...new Set(data.map((d) => d.label))],
        ys = [...new Set(data.map((d) => d.slot))],
        w = 306 / xs.length,
        h = 162 / ys.length;
      xs.forEach((v, i) => label(48 + (i + 0.5) * w, 191, v));
      ys.forEach((v, i) => label(23, 12 + (i + 0.5) * h, v));
      const lo = Math.min(0, ...values);
      for (const d of data) {
        const x = 48 + xs.indexOf(d.label) * w,
          y = 8 + ys.indexOf(d.slot) * h,
          f = interval(d.value, lo, max);
        const cell = rect(x, y, Math.max(1, w - 3), Math.max(1, h - 3), blue);
        cell.setAttribute('opacity', 0.12 + 0.88 * f);
        point(cell, { ...d, label: d.label + d.slot });
        if (w > 26 && h > 18)
          label(x + w / 2, y + h / 2 + 3, d.value, 12, f > 0.6 ? 'white' : 'currentColor');
      }
    } else if (kind === 'Treemap') {
      if (values.some((v) => v <= 0)) return error('面积值必须大于零');
      const groups = new Map(),
        sum = values.reduce((a, b) => a + b, 0);
      for (const d of data) {
        if (!groups.has(d.group)) groups.set(d.group, []);
        groups.get(d.group).push(d);
      }
      let x = 0,
        i = 0;
      for (const [name, items] of groups) {
        const total = items.reduce((a, d) => a + d.value, 0),
          w = (360 * total) / sum;
        let y = 22;
        if (w > 36) label(x + w / 2, 15, name || '合计');
        items.forEach((d, j) => {
          const h = (180 * d.value) / total,
            cell = rect(x, y, Math.max(0, w - 2), Math.max(0, h - 2), palette[i % 5]);
          cell.setAttribute('opacity', 1 - 0.13 * (j % 4));
          point(cell, d);
          if (w > 65 && h > 22) label(x + w / 2, y + h / 2 + 4, d.label + ' ' + d.value, 12, 'white');
          y += h;
        });
        x += w;
        i++;
      }
    } else {
      const mixed = kind === 'MixedChart',
        stacked = kind === 'StackedColumn',
        box = kind === 'BoxPlot',
        scatter = kind === 'ScatterChart';
      if (
        box &&
        (!has('min', 'q1', 'q3', 'max') ||
          data.some((d) => !(+d.min <= +d.q1 && +d.q1 <= d.value && d.value <= +d.q3 && +d.q3 <= +d.max)))
      )
        return error('请检查五数概括的顺序');
      if (scatter && !has('x')) return error('散点需要横坐标 x');
      if (
        (mixed || stacked) &&
        (!has(mixed ? 'rate' : 'second') ||
          data.some((d) => d.value < 0 || (mixed ? d.rate < 0 || d.rate > 100 : d.second < 0)))
      )
        return error('请检查第二组数据及数值范围');
      const high = Math.max(
        1,
        ...data.map((d) => (box ? +d.max : stacked ? d.value + Number(d.second) : d.value)),
      );
      const low = Math.min(0, ...data.map((d) => (box ? +d.min : d.value))),
        y = (v) => 175 - 144 * interval(v, low, high);
      const step = 286 / n,
        cx = (i) => 42 + (i + 0.5) * step;
      for (let i = 0; i <= 3; i++) {
        const v = low + ((high - low) * i) / 3;
        line(40, y(v), 330, y(v), '#dfe7f3');
        label(36, y(v) + 4, +v.toFixed(1), 10, 'currentColor', 'end');
        if (mixed) label(345, y(v) + 4, Math.round((100 * i) / 3) + '%', 9, green);
      }
      if (mixed || stacked) {
        label(110, 15, stacked ? p.firstName : unit, 11, blue);
        label(230, 15, stacked ? p.secondName : p.rateName, 11, green);
      }
      const xmin = Math.min(...data.map((d) => +d.x)),
        xmax = Math.max(...data.map((d) => +d.x));
      if (scatter) {
        label(48, 194, xmin);
        label(322, 194, xmax);
        label(180, 194, 'x');
      }
      data.forEach((d, i) => {
        const x = cx(i),
          w = Math.min(38, step * 0.65);
        if (!scatter) label(x, 194, d.label, 10);
        if (scatter)
          point(
            circle(48 + 274 * interval(+d.x, xmin, xmax), y(d.value), 6),
            d,
            d.label + ' · x=' + d.x + ' · ' + d.value + unit,
          );
        if (box) {
          for (const v of [d.min, d.max]) line(x - w / 3, y(v), x + w / 3, y(v), blue);
          line(x, y(d.min), x, y(d.max), blue);
          point(
            rect(x - w / 2, y(d.q3), w, Math.max(1, y(d.q1) - y(d.q3)), blue),
            d,
            d.label + ' · ' + [d.min, d.q1, d.value, d.q3, d.max].join(' / ') + unit,
          );
          line(x - w / 2, y(d.value), x + w / 2, y(d.value), 'white').style.pointerEvents = 'none';
        }
        if (mixed || stacked) point(rect(x - w / 2, y(d.value), w, 175 - y(d.value), blue), d);
        if (stacked)
          point(
            rect(
              x - w / 2,
              y(d.value + Number(d.second)),
              w,
              y(d.value) - y(d.value + Number(d.second)),
              green,
            ),
            { label: d.label + ' ' + p.secondName, value: +d.second },
          );
      });
      if (mixed) {
        const rateY = (d) => 175 - 1.44 * d.rate;
        add('polyline', {
          points: data.map((d, i) => [cx(i), rateY(d)]).join(' '),
          fill: 'none',
          stroke: green,
          'stroke-width': 2,
        });
        data.forEach((d, i) =>
          point(
            circle(cx(i), rateY(d), 5, green),
            { label: d.label + ' ' + p.rateName, value: +d.rate },
            d.label + ' ' + d.rate + '%',
          ),
        );
      }
    }
    return root;
  };
}
export const visuals = Object.fromEntries(
  Object.entries({
    ScatterChart: '散点图',
    RadarChart: '雷达图',
    FunnelChart: '漏斗图',
    GaugeChart: '仪表盘',
    Heatmap: '热力图',
    StackedColumn: '堆叠柱状图',
    MixedChart: '混合图',
    BoxPlot: '箱线图',
    Treemap: '树状矩形图',
    GeoMap: '地图',
  }).map(([key, name]) => [key, graph(key, name)]),
);
