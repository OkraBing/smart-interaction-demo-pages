// 仅允许同一列表内移动。排序卡和基础列表共用拖放逻辑。
export function allowReorder(container, move) {
  let from = -1;
  Array.from(container.children).forEach((row, i) => {
    row.draggable = true;
    row.style.cursor = 'grab';
    row.ondragstart = (e) => {
      from = i;
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', String(i));
    };
    row.ondragover = (e) => {
      if (from < 0 || from === i) return;
      e.preventDefault();
      row.style.boxShadow = 'inset 0 ' + (from < i ? '-2' : '2') + 'px #3969dc';
    };
    row.ondragleave = () => (row.style.boxShadow = '');
    row.ondragend = () => {
      from = -1;
      for (const item of container.children) item.style.boxShadow = '';
    };
    row.ondrop = (e) => {
      if (from < 0) return;
      e.preventDefault();
      row.style.boxShadow = '';
      const start = from;
      from = -1;
      if (start !== i) move(start, i);
    };
  });
}
export function sortableList(container, p, emit) {
  if (![true, 'true'].includes(p.sortable) || p.disabled) return container;
  const items = [...container.children],
    order = items.map((_, i) => String(p.items[i]?.[p.rowKey || 'id'] ?? i));
  function render() {
    container.replaceChildren(...items);
    function move(i, j) {
      items.splice(j, 0, items.splice(i, 1)[0]);
      order.splice(j, 0, order.splice(i, 1)[0]);
      render();
      emit('onReorder', { order: [...order] });
    }
    items.forEach((item, i) => {
      let actions = item.querySelector('.sx-sort');
      if (!actions) {
        actions = document.createElement('span');
        actions.className = 'sx-sort';
        item.append(actions);
      }
      actions.replaceChildren();
      for (const delta of [-1, 1]) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = delta < 0 ? '↑' : '↓';
        btn.setAttribute('aria-label', (delta < 0 ? '上移' : '下移') + '第' + (i + 1) + '项');
        btn.disabled = i + delta < 0 || i + delta >= items.length;
        btn.onclick = (e) => {
          e.stopPropagation();
          move(i, i + delta);
          item.querySelector('.sx-sort button:enabled')?.focus();
        };
        actions.append(btn);
      }
    });
    allowReorder(container, move);
  }
  render();
  return container;
}
