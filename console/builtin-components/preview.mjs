import {copyText, el, I} from '../../app/js/core.js?v=mx8rdqrp-106';

import {buttonIsDisabled, renderButtonAppearance, validButtonHref} from './button.mjs';
import {demoConfiguration} from './configuration.mjs';
import {applyFreeStyles, renderDemo} from './component-demo.mjs';

function title(text) {
  return el('h2.panel-title', {}, text);
}

function eventOutput(initial = '等待操作', heading = '事件输出') {
  const output = el('pre', {'aria-live': 'polite'}, initial);
  return {
    element: el('section.section', {}, [title(heading), output]),
    clear() {
      output.textContent = initial;
    },
    emit(name, payload) {
      output.replaceChildren(el('span.key', {}, name + '\n'), JSON.stringify(payload, null, 2));
    }
  };
}

function formatDate(year, month, day) {
  return [year, month + 1, day].map(value => String(value).padStart(2, '0')).join('-');
}

function datePreview(props, emit) {
  const wrap = content => applyFreeStyles(el('div.sample', {}, [
    props.label ? el('strong.sample-title', {}, props.label) : null,
    content,
    props.helperText ? el('p.setting-hint', {}, props.helperText) : null
  ]), props);

  if (props.mode === 'range') {
    const inputs = ['开始日期', '结束日期'].map(name => el('input.in', {
      type: 'date', 'aria-label': name, min: props.minDate, max: props.maxDate, disabled: Boolean(props.disabled)
    }));
    const values = Array.isArray(props.value) ? props.value : [props.value, props.value];
    inputs.forEach((input, index) => {
      input.value = values[index] ?? '';
      input.addEventListener('change', () => {
        const [start, end] = inputs.map(field => field.value);
        if (start && end && start <= end && inputs.every(field => field.validity.valid)) {
          emit('change', {value: [start, end]});
        }
      });
    });
    return wrap(el('div.demo-stack', {}, inputs));
  }
  let value = props.value;
  const focusDate = typeof value === 'string' && value ? value : props.minDate || props.maxDate;
  const today = new Date();
  const [initialYear, initialMonth] = focusDate?.split('-').map(Number) || [today.getFullYear(), today.getMonth() + 1];
  let year = initialYear;
  let month = initialMonth - 1;

  const placeholderText = props.placeholder || '选择日期';
  const valueLabel = el('span', {}, value || placeholderText);
  const calendar = el('div.calendar', {id: 'date-demo-calendar'});
  const trigger = el('button.btn.date-trigger', {
    type: 'button', 'aria-expanded': 'true', 'aria-controls': calendar.id, disabled: Boolean(props.disabled),
    onclick: () => {
      calendar.hidden = !calendar.hidden;
      trigger.setAttribute('aria-expanded', String(!calendar.hidden));
      emit('openChange', {open: !calendar.hidden});
    }
  }, [valueLabel, I('down')]);
  const clearButton = el('button.btn', {
    type: 'button', disabled: !value || Boolean(props.disabled), onclick: () => select(null)
  }, '清空');

  function select(next) {
    if (props.readOnly || props.disabled) return;
    value = next;
    valueLabel.textContent = next || placeholderText;
    clearButton.disabled = !next;
    markDays();
    emit('change', {value: next});
  }

  function markDays() {
    calendar.querySelectorAll('[data-value]').forEach(button => {
      const active = button.dataset.value === value;
      button.classList.toggle('on', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function renderCalendar() {
    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
    const total = new Date(year, month + 1, 0).getDate();
    const monthControl = (offset, label, icon) => {
      const next = new Date(year, month + offset, 1);
      const nextYear = next.getFullYear();
      const nextMonth = next.getMonth();
      const earliest = formatDate(nextYear, nextMonth, 1);
      const latest = formatDate(nextYear, nextMonth, new Date(nextYear, nextMonth + 1, 0).getDate());
      return el('button.ib.s', {
        type: 'button', 'aria-label': label,
        disabled: Boolean(props.disabled || (props.minDate && latest < props.minDate) || (props.maxDate && earliest > props.maxDate)),
        onclick: () => {
          year = nextYear;
          month = nextMonth;
          renderCalendar();
          const control = calendar.querySelector('[aria-label="' + label + '"]');
          const firstDay = calendar.querySelector('[data-value]:not([disabled])');
          (control.disabled ? firstDay : control)?.focus();
        }
      }, I(icon));
    };
    const days = Array.from({length: total}, (_, index) => {
      const day = index + 1;
      const date = formatDate(year, month, day);
      return el('button.dp-cd', {
        type: 'button', 'data-value': date, 'aria-label': date,
        disabled: Boolean(props.disabled || (props.minDate && date < props.minDate) || (props.maxDate && date > props.maxDate)),
        onclick: () => select(date)
      }, String(day));
    });
    calendar.replaceChildren(
      el('div.dp-ch', {}, [
        monthControl(-1, '上个月', 'left'),
        el('b', {'aria-live': 'polite'}, year + ' 年 ' + (month + 1) + ' 月'),
        monthControl(1, '下个月', 'right')
      ]),
      el('div.dp-cw', {'aria-hidden': 'true'}, Array.from('一二三四五六日', day => el('span', {}, day))),
      el('div.dp-cg', {}, [...Array.from({length: firstWeekday}, () => el('span', {})), ...days])
    );
    markDays();
  }

  renderCalendar();
  return wrap(el('div', {}, [
    el('div.date-controls', {}, [trigger, props.allowClear ? clearButton : null]),
    calendar
  ]));
}

function formPreview(props, emit, draft) {
  const fields = props.fields || (props.sections || []).flatMap(section => section.fields || []);
  const initialValues = props.initialValues || {};
  let sequence = 0;

  const buildField = field => {
    const refProps = field.controlRef?.props || field;
    const ftype = field.type || (field.controlRef?.componentId === 'Select' ? 'select' : field.controlRef?.componentId === 'DatePicker' ? 'date' : 'text');
    const value = Object.hasOwn(draft, field.key) ? draft[field.key] : initialValues[field.key];
    const name = 'demo-field-' + (++sequence);
    const attributes = {
      class: 'in', name, required: Boolean(field.required), disabled: Boolean(props.disabled),
      onchange: event => { draft[field.key] = event.currentTarget.value; },
      oninput: event => { draft[field.key] = event.currentTarget.value; }
    };
    const control = ftype === 'select'
      ? el('select', attributes, (refProps.options || []).map(option => el('option', {value: option.key, selected: value === option.key}, option.label)))
      : el('input', {
        ...attributes,
        type: ftype === 'date' ? 'date' : 'text',
        value: value ?? '',
        placeholder: refProps.placeholder || '',
        min: refProps.minDate,
        max: refProps.maxDate
      });
    return el('label.form-field', {}, [
      el('span', {}, [field.label, (field.required && props.requiredMark !== false) ? el('em', {'aria-hidden': 'true'}, ' *') : null]),
      control
    ]);
  };

  const groups = props.fields
    ? fields.map(buildField)
    : (props.sections || []).map(section => el('fieldset.demo-form-group', {}, [
      el('legend', {}, section.title), ...section.fields.map(buildField)
    ]));

  const formNode = el('form.sample', {
    onsubmit: event => {
      event.preventDefault();
      const values = Array.from(new FormData(event.currentTarget).values());
      emit('submit', {values: Object.fromEntries(fields.map((field, index) => [field.key, values[index]]))});
    },
    onreset: event => {
      event.preventDefault();
      for (const k of Object.keys(draft)) delete draft[k];
      emit('reset', {values: initialValues});
    }
  }, [
    props.title ? el('strong.sample-title', {}, props.title) : null,
    props.description ? el('p.setting-hint', {}, props.description) : null,
    ...groups,
    el('div.sample-footer.demo-row', {}, [
      el('button.btn.p', {type: 'submit', disabled: Boolean(props.disabled)}, props.submitLabel || '提交'),
      props.showReset ? el('button.btn', {type: 'reset', disabled: Boolean(props.disabled)}, props.resetLabel || '重置') : null
    ])
  ]);
  return applyFreeStyles(formNode, props);
}

function buttonPreview(component) {
  const configuration = demoConfiguration(component);
  configuration.state = configuration.loading ? 'loading' : configuration.disabled ? 'disabled' : 'ready';
  const output = eventOutput('等待操作', '最近一次事件');
  const label = el('span', {});
  const icon = el('span.button-demo-icon', {'aria-hidden': 'true'});
  const button = el('button.btn.button-demo', {
    type: 'button',
    onclick: () => {
      const actionType = configuration.actionType || 'action';
      const {actionId, href, target} = configuration;
      if (actionType === 'navigate') output.emit('onClick', {actionType, href: validButtonHref(href), target});
      else if (actionType === 'action') output.emit('onClick', {actionType, actionId});
      else output.emit('onClick', {actionType});
    }
  }, [icon, label]);
  const stage = el('div.stage', {}, button);
  const integration = buttonIntegrationCode(configuration);
  const stateControls = el('div.seg.s.button-preview-states', {role: 'group', 'aria-label': '预览状态'},
    [['ready', '可用'], ['disabled', '禁用'], ['loading', '加载中']].map(([value, text]) => el('button', {
      type: 'button', 'data-state': value,
      onclick: () => {
        configuration.state = value;
        configuration.loading = value === 'loading';
        configuration.disabled = value === 'disabled';
        update();
      }
    }, text)));
  const resetTest = el('button.btn.s', {
    type: 'button',
    onclick: () => {
      configuration.state = 'ready';
      configuration.loading = false;
      configuration.disabled = false;
      output.clear();
      update();
    }
  }, '重置测试');
  let displayedIcon;

  function update(changedField) {
    if (changedField === 'loading') configuration.state = configuration.loading ? 'loading' : (configuration.disabled ? 'disabled' : 'ready');
    else if (changedField === 'disabled') configuration.state = configuration.disabled ? 'disabled' : (configuration.loading ? 'loading' : 'ready');

    const {state, icon: iconName} = configuration;
    const loading = state === 'loading' || Boolean(configuration.loading);
    for (const control of stateControls.children) {
      const active = control.dataset.state === state;
      control.classList.toggle('on', active);
      control.setAttribute('aria-pressed', String(active));
    }
    renderButtonAppearance(button, configuration, loading);
    const nextIcon = loading ? '' : iconName;
    if (nextIcon !== displayedIcon) {
      icon.replaceChildren(...(nextIcon ? [I(nextIcon)] : []));
      icon.hidden = !nextIcon;
      displayedIcon = nextIcon;
    }
    button.disabled = state !== 'ready' || buttonIsDisabled(configuration);
    button.setAttribute('aria-busy', String(loading));
    integration.update();
  }

  update();
  return {
    configuration,
    update,
    element: el('div', {}, [
      el('div.button-panel-head', {}, [title('交互测试与实时样式预览'), resetTest]),
      stateControls,
      stage,
      output.element,
      integration.element
    ])
  };
}

function buttonHtml(configuration) {
  const actionType = configuration.actionType || 'action';
  const {icon, actionId, href, target} = configuration;
  const disabled = buttonIsDisabled(configuration);
  const link = actionType === 'navigate' && !disabled;
  const attributes = link ? {href: validButtonHref(href), target, rel: target === '_blank' ? 'noopener' : null} : {
    type: ['submit', 'reset'].includes(actionType) ? actionType : 'button',
    disabled,
    'data-action-id': actionType === 'action' ? actionId : null
  };
  const node = el((link ? 'a' : 'button') + '.btn.button-demo', attributes, [
    el('span.button-demo-icon', {'aria-hidden': 'true', hidden: !icon}, icon ? I(icon) : null),
    el('span')
  ]);
  renderButtonAppearance(node, configuration);
  if (!icon) node.firstElementChild.remove();
  if (!node.style.cssText) node.removeAttribute('style');
  return [
    '<link rel="stylesheet" href="./app/css/app.css">',
    '<link rel="stylesheet" href="./console/builtin-components/catalog.css">',
    '',
    node.outerHTML.replace(/></g, '>\n<')
  ].join('\n');
}

function buttonJavaScript(configuration) {
  const {state, loading, actionId, href, target, ...props} = configuration;
  if (props.actionType === 'action') props.actionId = actionId;
  if (props.actionType === 'navigate') Object.assign(props, {href: validButtonHref(href), target});
  const config = JSON.stringify(Object.fromEntries(Object.entries(props).filter(([, value]) => value != null && value !== '')), null, 2);
  const create = props.actionType === 'action' ? [
    'export function mountConfiguredButton(host, runAction) {',
    '  const button = createButton(config, {',
    '    onAction: ({ actionId }) => runAction(actionId)',
    '  });',
    '  host.append(button.element);',
    '  return button;',
    '}'
  ] : [
    'const button = createButton(config);',
    'document.querySelector("#button-host").append(button.element);'
  ];
  return [
    'import { createButton } from "./console/builtin-components/button.mjs";',
    '',
    'const config = ' + config + ';',
    '',
    ...create
  ].join('\n');
}

function buttonIntegrationCode(configuration) {
  const content = el('code');
  const html = el('code');
  const hint = el('p.setting-hint');
  const behaviorHint = {
    action: '调用 mountConfiguredButton，并传入容器和返回 Promise 的业务函数。动作执行期间显示加载中，完成或失败后恢复。',
    navigate: '填写有效地址后，组件会渲染可导航的链接。',
    submit: '放置在 Form.footer 插槽内用于触发表单校验与提交。',
    reset: '放置在 Form.footer 插槽内用于恢复表单初始值。'
  };

  function update() {
    const actionType = configuration.actionType || 'action';
    content.textContent = buttonJavaScript(configuration);
    html.textContent = buttonHtml(configuration);
    const hostHint = actionType === 'action' ? '' : '页面需提供 #button-host。';
    hint.textContent = '从项目根目录运行 ES 模块并加载项目样式。' + hostHint +
      (behaviorHint[actionType] || '');
  }

  const copy = el('button.btn.s', {type: 'button', onclick: () => copyText(content.textContent)}, '复制代码');
  const copyHtml = el('button.btn.s', {type: 'button', onclick: () => copyText(html.textContent)}, '复制 HTML');
  return {
    update,
    element: el('section.section.button-integration', {}, [
      el('div.button-panel-head', {}, [title('JavaScript 接入示例'), copy]),
      el('pre', {tabindex: 0, 'aria-label': '接入代码'}, content),
      hint,
      el('details', {}, [
        el('summary', {}, 'HTML 渲染参考'),
        el('pre', {tabindex: 0, 'aria-label': 'HTML 渲染参考代码'}, html),
        copyHtml
      ])
    ])
  };
}

export function createPreview(component) {
  const name = component.metadata.name;
  if (name === 'Button') return buttonPreview(component);
  const configuration = demoConfiguration(component);
  const defaultComp = component.composition_schema?.default_composition || {};
  const output = eventOutput(name === 'Form' || name === 'ProForm' ? '等待提交' : '等待操作');
  const body = el('div', {});
  let draft = {};

  function update(field) {
    if (field === 'initialValues') draft = {};
    const sample = name === 'DatePicker' ? datePreview(configuration, output.emit)
      : name === 'Form' || name === 'ProForm' ? formPreview(configuration, output.emit, draft)
      : renderDemo(name, configuration, output.emit, defaultComp);
    const assessment = component.assessment || {};
    const view = sample ? [title('组件实时预览'), el('div.stage', {}, sample), output.element] : [
      title('构建定位'), el('span.tag.blue', {}, assessment.decision || '基础组件'),
      el('p.catalog-copy', {}, assessment.scenario || component.metadata.description)
    ];
    body.replaceChildren(...view.filter(Boolean));
  }

  update();
  return {configuration, update, element: body};
}
