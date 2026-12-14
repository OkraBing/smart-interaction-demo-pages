// 详情嵌入新建、编辑工作台。宿主页负责面包屑、版本和操作，工作台只负责展示与试用。
(() => {
  if (!window.SiaEdit?.viewOnly) return;
  const css = document.createElement('style');
  css.textContent = `
    .shell > .design-nav, .wizard-head, .sia-edit-note, #btn-publish, #btn-save-draft,
    #btn-draft, #btn-edit-confirm, #btn-edit-publish, #btn-edit-cancel,
    .cb-tools, #cb-clear, .config-scroll [data-act="del"], .config-scroll [data-act="edit"] { display:none!important }
    .shell .wizard-page { padding:5px; min-height:100dvh; --wb-pb:5px }
    .wb-grid { gap:20px; grid-template-columns:minmax(0,1.35fr) minmax(380px,.9fr) }
    .config-scroll :disabled, #stage-data :disabled { opacity:1; cursor:default; -webkit-text-fill-color:currentColor }
    .config-scroll .sp-btn::after { display:none }
    .config-scroll textarea[readonly] { resize:vertical; min-height:100px }
    .config-scroll .cb-item { cursor:default }
    @media(min-width:1021px) {
      .stepper .step-node:not(.active) .step-meta { position:static; width:auto; height:auto; overflow:visible; clip:auto }
      .pv-toolbar .pv-lbl { display:inline }
      .stepper .step-line { min-width:6px; margin-inline:5px }
    }
    @media(max-width:1020px) {
      .wb-grid { gap:16px; grid-template-columns:minmax(0,1.15fr) minmax(340px,.85fr) }
    }
    @media(max-width:759px) {
      .wb-grid { grid-template-columns:minmax(0,1fr) }
      .wb-grid .wb-config,.wb-grid .wb-stage { position:static!important; height:auto!important; min-height:0 }
      .wb-grid .wb-stage { min-height:520px }
      .wb-config .config-scroll { flex:auto }
    }
  `;
  document.head.append(css);
  // 配置区会随步骤重绘。保留原生文本选择、展开、复制和设备切换，右侧预览仍可交互。
  const allowed = '[data-config-tab],[data-sxc],[data-sxk],#btn-copy-prompts,#btn-copy-prompts2,[data-cbdev],[data-cprops],[data-grp],summary';
  const controls = 'input,textarea,select,button,[contenteditable],[draggable="true"]';
  function lock(node) {
    if (node.matches(allowed)) return;
    if (node.matches('textarea,input:not([type=checkbox],[type=radio],[type=color],[type=range],[type=file])')) {
      if (!node.readOnly) node.readOnly = true;
    } else if (!node.disabled && node.matches('input,select,button')) node.disabled = true;
    if (node.isContentEditable) node.contentEditable = 'false';
    if (node.draggable) node.draggable = false;
  }
  function protect(el) {
    if (el.matches(controls)) lock(el);
    el.querySelectorAll(controls).forEach(lock);
  }
  for (const root of document.querySelectorAll('.config-scroll,#stage-data')) {
    protect(root);
    new MutationObserver(records => {
      for (const r of records) {
        if (r.type === 'attributes') lock(r.target);
        for (const el of r.addedNodes) if (el.nodeType === 1) protect(el);
      }
    }).observe(root, { childList:true, subtree:true, attributeFilter:['disabled','readonly','draggable'] });
    root.addEventListener('click', e => {
      if (e.target.closest(allowed)) return;
      if (!e.target.closest('input[readonly],textarea[readonly]')) e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
    root.addEventListener('drop', e => { e.preventDefault(); e.stopImmediatePropagation(); }, true);
  }
})();
