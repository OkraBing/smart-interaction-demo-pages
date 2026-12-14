export function exampleRecords(day, days, lastSecond, pid = 'assistant') {
  const profile = productSamples.get(pid);
  if (profile) return productRecords(profile, day, days, lastSecond);
  const specs = [
    [
      '需求澄清卡',
      '部署方式',
      '私有化部署|公有云部署',
      '并发量',
      '500–2000 QPS|200–500 QPS',
      { 备注: '需支持内网单点登录' },
    ],
    [
      '服务评价卡',
      '评分',
      '5 分|4 分',
      '评价',
      '解答清晰|响应及时',
      { 建议: '希望补充操作示例' },
    ],
    [
      '售后申请单',
      '类型',
      '申请退款|退换商品',
      '原因',
      '拍错规格|物流延迟',
      { 订单号: 'ORD-261210-29' },
    ],
    ['偏好选择卡', '座位', '靠窗|靠过道', '车厢', '静音车厢|普通车厢', {}],
    [
      '预约登记表',
      '日期',
      '12 月 15 日|12 月 16 日',
      '时段',
      '14:00–15:00|10:00–11:00',
      { 手机号: '138****6209' },
    ],
    ['信息确认卡', '方案', '企业版|标准版', '计费周期', '按年|按月', {}],
    [
      '问题反馈单',
      '分类',
      '功能建议|使用问题',
      '模块',
      '消息通知|账户管理',
      {},
    ],
    ['活动报名表', '场次', '上海站|杭州站', '人数', '2 人|1 人', {}],
  ];
  const earliest = day(days - 1);
  return Array.from({ length: days * 42 }, (_, k) => {
    let d = Math.floor(k / 42),
      j = k % 42,
      n =
        k < 8
          ? k
          : [
              0, 0, 1, 3, 0, 4, 1, 2, 0, 5, 3, 2, 6, 4, 0, 1, 7, 5, 3, 1, 0, 2,
              4, 6, 0, 3, 1, 5, 0, 7, 1,
            ][(k * 13 + d * 5) % 31],
      [name, a, x, b, y, extra] = specs[n],
      t = new Date((lastSecond - j * 1080 - ((j * 31) % 271)) * 1000)
        .toISOString()
        .slice(11, 19);
    return {
      提交时间:
        day(d + (lastSecond < j * 1080 + ((j * 31) % 271) ? 1 : 0)) + ' ' + t,
      组件名称: name,
      组件ID: 'cmp_10' + (21 + n),
      实例ID: 'ins_' + (628121 - k * 17).toString(16),
      用户ID:
        'usr_' + (10481 + ((k * 7937 + Math.floor(k / 9) * 17) % 229) * 83),
      终端: [0, 3, 5, 7].includes(k % 9) ? '桌面端' : '移动端',
      会话ID: 'sess_' + (938019 - k * 29).toString(16),
      轮次ID: 'turn_' + (825408 - k).toString(16),
      形态: n % 3 ? '单一组件' : '复合组件',
      操作点击数: 1 + ((k + 2) % 4),
      回传内容: {
        [a]: x.split('|')[k < 8 ? 0 : k % 2],
        [b]: y.split('|')[k < 8 ? 0 : Math.floor(k / 3) % 2],
        ...extra,
      },
    };
  }).filter((record) => record.提交时间.slice(0, 10) >= earliest);
}

// Demo impressions include turns without submissions; keep them out of the payload list.
export function exampleImpressions(records) {
  const impressions = [];
  const components = new Set();
  for (const row of records) {
    const date = row.提交时间.slice(0, 10);
    const component = row.组件ID;
    impressions.push({ date, component, device: row.终端, turn: row.轮次ID });
    const key = date + ':' + component;
    if (components.has(key)) continue;
    components.add(key);
    const seed = (Number(component.slice(-2)) || component.length) * 7 + Number(date.slice(-2));
    for (let i = 0; i < 6 + (seed % 15); i++) {
      impressions.push({
        date,
        component,
        device: (seed + i) % 2 ? '桌面端' : '移动端',
        turn: 'shown_' + key + '_' + i,
      });
    }
  }
  return impressions;
}

// Only the three built-in demo products use these scenarios.
const rating = ['rating', '满意度评分', { 评分: 5, 评价: '解答清晰' }, { 评分: 4, 评价: '响应及时' }];
const resolved = ['resolve', '是否解决', { 已解决: true }, { 已解决: false, 诉求: '转人工处理' }];
const productSamples = new Map([
  ['prod-7c3d6d54', {
    code: 1, volume: 35, mobile: 37,
    cards: [
      ['clarify', '需求澄清卡', { 业务: '企业咨询', 部署方式: '私有化部署' }, { 业务: '产品试用', 团队规模: '10–50 人' }],
      ['slot', '预约时间', { 时段: '10:00–11:00', 方式: '线上演示' }, { 时段: '15:00–16:00', 方式: '电话沟通' }],
      ['plans', '方案比选', { 方案: '标准版', 周期: '按月' }, { 方案: '企业版', 周期: '按年' }],
      rating, resolved,
    ],
  }],
  ['prod-3fa2c91e', {
    code: 2, volume: 54, mobile: 78,
    cards: [
      ['options', '多项选择', { 品类: '运动鞋', 偏好: ['透气', '轻量'] }, { 品类: '背包', 偏好: ['防水', '大容量'] }],
      ['priority', '优先级排序', { 排序: ['价格', '销量', '评价'] }, { 排序: ['评价', '销量', '价格'] }],
      ['number', '数值选择', { 购买数量: 2 }, { 购买数量: 1 }],
      ['confirm', '确认卡', { 操作: '加入购物车', 确认: true }, { 操作: '到货提醒', 确认: true }],
      rating,
    ],
  }],
  ['prod-b81d07a4', {
    code: 3, volume: 23, mobile: 65,
    cards: [
      ['form', '结构化表单', { 申请: '退货退款', 原因: '商品破损' }, { 申请: '换货', 原因: '尺码不符' }],
      ['slot', '预约时间', { 服务: '上门取件', 时段: '09:00–11:00' }, { 服务: '上门维修', 时段: '14:00–16:00' }],
      ['confirm', '确认卡', { 操作: '提交售后申请', 确认: true }, { 操作: '取消申请', 确认: true }],
      resolved, rating,
    ],
  }],
]);

export function hasExampleRecords(pid) {
  return pid === 'assistant' || productSamples.has(pid);
}

function productRecords(profile, day, days, lastSecond) {
  const { code, volume, mobile, cards } = profile;
  const records = [];
  for (let d = 0; d < days; d++) {
    const date = day(d);
    const seed = Date.parse(date) / 86400000 + code * 107;
    const count = volume + (seed * 7 % 13);
    // Use stable slots so a refresh never changes a previous submission.
    for (let i = count - 1; i >= 0; i--) {
      const second = Math.floor((i * 86400 + (seed + i * 271) % 900) / count);
      if (!d && second > lastSecond) continue;
      const time = new Date(second * 1000).toISOString().slice(11, 19);
      const key = code + '_' + (seed * 100 + i).toString(16);
      const [id, name, first, secondChoice] = cards[(seed + i * 3 + Math.floor(i / 7)) % cards.length];
      records.push({
        提交时间: date + ' ' + time,
        组件名称: name,
        组件ID: 'cmp-' + id,
        实例ID: 'ins_' + key,
        用户ID: 'usr_' + (code * 10000 + ((seed * 17 + i * 31 + Math.floor(i / 5)) % (volume * 4))),
        终端: (seed + i * 37) % 100 < mobile ? '移动端' : '桌面端',
        会话ID: 'sess_' + key,
        轮次ID: 'turn_' + key,
        形态: ['clarify', 'form', 'confirm', 'plans'].includes(id) ? '复合组件' : '单一组件',
        操作点击数: 1 + (seed + i) % 4,
        回传内容: (seed + i) % 3 ? first : secondChoice,
      });
    }
  }
  return records;
}
