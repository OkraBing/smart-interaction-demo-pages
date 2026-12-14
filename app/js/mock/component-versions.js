// 每条记录依次给出模板、业务名称、调用场景、预览标题、可选的按钮文案和示例问法。
const demos = [
  ["plans", "客服套餐比选", "按团队规模和年度预算比较客服套餐", "适合 10 人团队的客服套餐", "选用此套餐", "十人客服团队每年预算三万，选哪个套餐？"],
  ["metrics", "订单周报", "汇总本周订单量、客单价和退款率", "本周订单表现", null, "这周订单量和退款率有什么变化？"],
  ["slot", "工程师上门预约", "为上门安装选择日期和服务时段", "工程师什么时候上门方便？", "预约上门", "帮我约个上门安装的时间"],
  ["confirm", "套餐开通确认", "开通客服套餐前核对坐席数量和年费", "确认开通 10 坐席标准版？", "确认开通"],
  ["form", "客户回访登记", "登记需要回访的客户联系方式和诉求", "请留下回访信息", "提交回访申请", "能安排客服给我回个电话吗？"],
  ["chart", "商品价格走势", "展示商品近六周的平均价格变化", "近六周商品均价"],
  ["priority", "采购条件排序", "按重要程度排列采购决策因素", "采购时优先考虑哪些条件？", "保存优先级"],
  ["address", "寄送地址登记", "寄送资料前收集收件人和详细地址", "资料需要寄到哪里？", "确认寄送地址", "请把资料寄到我公司"],
  ["rating", "售后服务评价", "售后服务结束时收集满意度评分", "你对本次售后服务满意吗？", "提交评价"],
  ["timeline", "订单配送跟踪", "展示订单从下单到签收的配送进度", "订单配送进度", null, "我的订单现在送到哪了？"],
  ["number", "年度预算采集", "收集企业采购的年度预算上限", "年度采购预算上限是多少？", "确认预算"],
  ["options", "选型偏好收集", "多选软件选型时关注的关键因素", "选软件时你最看重哪些方面？", "保存偏好", "帮我梳理软件选型的关注点"]
];

export function addVersionedDemos(db, snapshot, prompt) {
  const now = Date.now();
  demos.forEach(([key, name, intent, title, submit, example], index) => {
    const id = "cmp-demo-" + key;
    const base = db.components.find(c => c.id === "cmp-" + key && c.source === "内置");
    if (!base || db.components.some(c => c.id === id || c.name === name)) return;

    const config = structuredClone(snapshot(base));
    Object.assign(config, { description: intent, intent, scenario: intent, tools_allowed: [],
      examples: [], keywords: [name], ai_selectable: true });
    const versions = [];
    function record(changes) {
      config.prompt = prompt(config);
      versions.push({ v: versions.length + 1, changes, author: db.me.name,
        status: "archived", snapshot: structuredClone(config) });
    }
    record("创建" + name);
    config.sample.title = title;
    record("更新预览标题");
    if (submit) {
      config.texts.submit = submit;
      record("提交按钮改为「" + submit + "」");
    }
    if (example) {
      config.examples = [example];
      record("补充示例问法");
    }
    const latest = versions.at(-1);
    latest.status = "active";
    for (const version of versions) {
      version.created_at = new Date(now - (index + 1 + (latest.v - version.v) * 48) * 3600000).toISOString();
    }
    db.components.push({ ...config, id, name, source: "复制", group: null, status: "active",
      current: latest.v, updated_at: latest.created_at, versions });
  });
}
