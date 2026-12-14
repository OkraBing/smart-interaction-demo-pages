// Deterministic example records. A record represents one turn with at least one effective impression.
export function createExampleTurns(choices) {
  const items = [
    '需求澄清卡 预约登记表 地址填写卡 联系信息表 反馈表单 备注输入框',
    '偏好选择卡 方案比选卡 日期选择器 快捷追问卡 标签选择器 评分卡',
    '信息确认卡 操作确认卡 订单确认卡 预约确认卡 退款确认卡 授权确认卡',
    '商品推荐卡 指标展示卡 物流进度卡 门店信息卡 日程卡 费用明细卡',
  ];
  const counts = [
    [2660, 1330, 345, 260, 176, 122],
    [2012, 540, 368, 264, 192, 119],
    [1525, 220, 144, 96, 68, 44],
    [848, 128, 82, 52, 34, 21],
  ];
  const catalog = [];
  let records = [],
    seed = 201;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  items.forEach((line, t) =>
    line.split(' ').forEach((name, j) => {
      const component = {
        name,
        id: 'C' + (1001 + t * 6 + j),
        cat: choices.cat[t],
        form: choices.form[+(j < 2 || j === 4)],
        source: choices.source[(t + j) % 3],
        cap: choices.cap[t === 3 ? 2 : t === 1 && j > 2 ? 1 : 0],
      };
      catalog.push(component);
      for (let q = 0; q < counts[t][j]; q++) {
        const m = random(),
          day = new Date(
            Date.UTC(2026, 10, 13 + Math.floor(30 * Math.pow(random(), 0.83))),
          )
            .toISOString()
            .slice(0, 10);
        records.push({
          ...component,
          day,
          model: choices.model[m < 0.4 ? 0 : m < 0.7 ? 1 : m < 0.9 ? 2 : 3],
          device: choices.device[+(random() < 0.44)],
          effectiveExp: 1,
          score: random() + [0.07, 0.05, -0.04, 0][t] - j * 0.025,
        });
      }
    }),
  );
  function give(arr, key, n) {
    for (let j = 0; j < n; j++) arr[Math.floor(random() * arr.length)][key]++;
  }
  choices.cat.forEach((v, i) =>
    give(
      records.filter((r) => r.cat === v),
      'effectiveExp',
      [349, 249, 149, 83][i],
    ),
  );
  let left = 7683,
    engaged = [];
  for (const r of [...records].sort((a, b) => b.score - a.score)) {
    r.eligible = r.cap === '纯展示' ? 0 : r.effectiveExp;
    r.inter = Math.min(left, r.eligible);
    left -= r.inter;
    r.ops = r.inter;
    if (r.inter) engaged.push(r);
  }
  give(engaged, 'ops', 15876 - 7683);
  const lens = Array(8216).fill(1);
  for (let n = 0; n < 3434; n++) lens[Math.floor(random() * 2290)]++;
  for (let n = lens.length - 1; n > 0; n--) {
    let j = Math.floor(random() * (n + 1));
    [lens[n], lens[j]] = [lens[j], lens[n]];
  }
  let offset = 0;
  records.sort((x, y) => x.day.localeCompare(y.day));
  lens.forEach((len, i) => {
    for (let n = 0; n < len; n++) records[offset++].session = i;
  });

  // Newly enabled components with no effective impressions yet.
  catalog.push(
    { ...catalog[6], id: 'C1025', name: '时段选择卡' },
    { ...catalog[20], id: 'C1026', name: '配送进度卡' },
  );
  return { records, catalog };
}
