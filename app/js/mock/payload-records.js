export function exampleRecords(day, days, lastSecond, pid = 'assistant') {
  const profile = productSamples.get(pid);
  if (profile) return productRecords(profile, day, days, lastSecond);
  // 2026-12-14 用户定：示例数据用智能交互助手里真实存在的组件（名称、ID、提交内容都对得上）
  const specs = [
    ['cmp-clarify', '需求澄清卡', '组合组件', { 业务: '企业咨询', 部署方式: '私有化部署', 团队规模: '50–200 人' }, { 业务: '产品试用', 部署方式: '公有云', 团队规模: '10–50 人' }],
    ['cmp-02b37a', '选座偏好追问', '单组件', { 回答: '靠窗，两个连座' }, { 回答: '前排，靠过道' }],
    ['cmp-demo-plans', '客服套餐比选', '组合组件', { 所选方案: '标准版' }, { 所选方案: '企业版' }],
    ['cmp-demo-slot', '工程师上门预约', '单组件', { 日期: '12 月 16 日', 时段: '14:00–16:00' }, { 日期: '12 月 18 日', 时段: '09:00–11:00' }],
    ['cmp-demo-confirm', '套餐开通确认', '组合组件', { 操作: '开通标准版', 确认: true }, { 操作: '开通企业版', 确认: true }],
    ['cmp-demo-form', '客户回访登记', '组合组件', { 联系人: '王**', 电话: '138****6209', 回访方式: '电话' }, { 联系人: '李**', 电话: '186****1172', 回访方式: '企业微信' }],
    ['cmp-demo-priority', '采购条件排序', '单组件', { 排序结果: ['价格', '售后', '交付周期'] }, { 排序结果: ['交付周期', '价格', '售后'] }],
    ['cmp-demo-address', '寄送地址登记', '组合组件', { 收件人: '张**', 地址: '上海市浦东新区**路 88 号', 电话: '139****5521' }, { 收件人: '陈**', 地址: '杭州市西湖区**街 12 号', 电话: '137****0815' }],
    ['cmp-demo-rating', '售后服务评价', '单组件', { 评分: 5 }, { 评分: 4 }],
    ['cmp-demo-number', '年度预算采集', '单组件', { 数值: 300000 }, { 数值: 120000 }],
    ['cmp-demo-options', '选型偏好收集', '单组件', { 所选选项: ['价格透明', '本地部署'] }, { 所选选项: ['上手简单'] }],
  ];
  const earliest = day(days - 1);
  return Array.from({ length: days * 42 }, (_, k) => {
    let d = Math.floor(k / 42),
      j = k % 42,
      n =
        k < 11
          ? k
          : [
              0, 0, 1, 3, 0, 4, 1, 2, 0, 5, 3, 2, 6, 4, 0, 1, 7, 5, 3, 1, 0, 2,
              4, 6, 0, 3, 1, 5, 0, 7, 1,
            ][(k * 13 + d * 5) % 31] + ((k * 7 + d) % 11 > 7 ? 8 : 0),
      [cid, name, shape, first, second] = specs[n % specs.length],
      t = new Date((lastSecond - j * 1080 - ((j * 31) % 271)) * 1000)
        .toISOString()
        .slice(11, 19);
    return {
      提交时间:
        day(d + (lastSecond < j * 1080 + ((j * 31) % 271) ? 1 : 0)) + ' ' + t,
      组件名称: name,
      组件ID: cid,
      实例ID: 'ins_' + (628121 - k * 17).toString(16),
      用户ID:
        'usr_' + (10481 + ((k * 7937 + Math.floor(k / 9) * 17) % 229) * 83),
      终端: [0, 3, 5, 7].includes(k % 9) ? '桌面端' : '移动端',
      会话ID: 'sess_' + (938019 - k * 29).toString(16),
      轮次ID: 'turn_' + (825408 - k).toString(16),
      形态: shape,
      操作点击数: 1 + ((k + 2) % 4),
      回传内容: k < 8 || (k + d) % 3 ? first : second,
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
        形态: ['clarify', 'form', 'confirm', 'plans'].includes(id) ? '组合组件' : '单组件',
        操作点击数: 1 + (seed + i) % 4,
        回传内容: (seed + i) % 3 ? first : secondChoice,
      });
    }
  }
  return records;
}
