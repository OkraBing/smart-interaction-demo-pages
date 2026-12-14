// 系统原件沿用历史数据的“内置”标记。复制和新建的记录有各自的来源。
export function isSystemComponent(component) {
  return component?.source === "内置" || component?.source === "系统";
}
