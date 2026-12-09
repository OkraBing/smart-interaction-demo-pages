// 授权动作清单：每个 Agent 允许组件触发的动作。
// 在「Agent 管理 › 动作」里维护；新增单组件、新增组合组件绑定动作时只能从这里选。
// 数据存在浏览器 localStorage 里，按 Agent（产品 ID）分开。
(function () {
  const KEY = 'sia-actions-v1';
  const TYPES = [
    { key: 'api', label: '调用业务接口', targetLabel: '接口地址', placeholder: 'POST /api/orders/{orderId}/refund' },
    { key: 'navigate', label: '页面跳转', targetLabel: '跳转地址', placeholder: 'https://example.com/orders/{orderId}' },
    { key: 'reply', label: '回写对话', targetLabel: '回写文案', placeholder: '申请订单 {orderId} 售后' },
  ];
  // refs：引用这个动作的组件。有引用时不能删除。
  const DEFAULTS = [
    { id: 'refund_order', name: '申请退款', type: 'api', target: 'POST /api/orders/{orderId}/refund', confirm: true, note: '退款原路退回，提交后不能撤销', refs: ['退订与退款确认卡'] },
    { id: 'delete_record', name: '删除记录', type: 'api', target: 'DELETE /api/records/{recordId}', confirm: true, note: '删除后不能恢复', refs: [] },
    { id: 'query_logistics_trace', name: '查询物流', type: 'api', target: 'GET /api/orders/{orderId}/logistics', confirm: false, note: '', refs: ['订单详情追踪卡'] },
    { id: 'save-settings', name: '保存设置', type: 'api', target: 'POST /api/settings', confirm: false, note: '', refs: [] },
    { id: 'open_order_detail', name: '查看订单详情', type: 'navigate', target: 'https://shop.example.com/orders/{orderId}', confirm: false, note: '', refs: [] },
    { id: 'apply_aftersale', name: '申请售后', type: 'reply', target: '申请订单 {orderId} 售后', confirm: false, note: '把这句话作为用户消息发回对话', refs: ['订单详情追踪卡'] },
  ];
  const clone = (v) => JSON.parse(JSON.stringify(v));
  const readAll = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; } };
  const currentProductId = () => { try { return localStorage.getItem('sia-cur-product') || 'assistant'; } catch { return 'assistant'; } };
  // 预置的 Agent 带默认动作；新建的 Agent 从空清单开始。
  const SEEDED = ['assistant', 'prod-7c3d6d54', 'prod-3fa2c91e', 'prod-b81d07a4'];
  const list = (productId = currentProductId()) => { const all = readAll(); return clone(Array.isArray(all[productId]) ? all[productId] : SEEDED.includes(productId) ? DEFAULTS : []); };
  const save = (items, productId = currentProductId()) => { const all = readAll(); all[productId] = clone(items); localStorage.setItem(KEY, JSON.stringify(all)); return list(productId); };
  const get = (id, productId) => list(productId).find((a) => a.id === id) || null;
  const typeOf = (key) => TYPES.find((t) => t.key === key) || TYPES[0];
  const typeLabel = (key) => typeOf(key).label;
  // 新增或修改。id 重复时覆盖同名动作。
  const upsert = (action, productId) => {
    const items = list(productId); const i = items.findIndex((a) => a.id === action.id);
    const next = { refs: [], note: '', confirm: false, ...(i >= 0 ? items[i] : {}), ...action };
    if (i >= 0) items[i] = next; else items.push(next);
    return save(items, productId);
  };
  // 被组件引用的动作不能删除，返回 false。
  const remove = (id, productId) => {
    const items = list(productId); const hit = items.find((a) => a.id === id);
    if (!hit) return true; if ((hit.refs || []).length) return false;
    save(items.filter((a) => a.id !== id), productId); return true;
  };
  const reset = (productId = currentProductId()) => { const all = readAll(); delete all[productId]; localStorage.setItem(KEY, JSON.stringify(all)); return list(productId); };
  window.SiaActions = { TYPES, DEFAULTS: clone(DEFAULTS), currentProductId, list, save, get, upsert, remove, reset, typeOf, typeLabel };
})();
