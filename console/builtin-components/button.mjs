import {el, I} from '../../app/js/core.js?v=mx8rdqrp-250';

const shadowMap = {
  none: 'none',
  sm: '0 1px 2px rgba(16, 24, 40, 0.08)',
  md: '0 6px 18px -4px rgba(16, 24, 40, 0.14)',
  lg: '0 16px 36px -8px rgba(16, 24, 40, 0.22)'
};

const weightMap = {normal: '400', medium: '500', semibold: '600', bold: '700'};

export const buttonDefaults = Object.freeze({
  label: '', variant: 'default', size: 'medium', shape: 'default',
  autoInsertSpace: true, actionType: 'action', href: '', target: '_self',
  iconPlacement: 'start', block: false, danger: false, disabled: false
});

export function createButton(props, {onAction, onError = console.error} = {}) {
  const configuration = {...buttonDefaults, ...props};
  const actionType = configuration.actionType || configuration.behavior || 'action';
  const {href, target, actionId, icon} = configuration;
  const linkHref = actionType === 'navigate' ? validButtonHref(href) : '';
  const isLink = Boolean(linkHref);
  const attributes = isLink ? {target, rel: target === '_blank' ? 'noopener' : null} : {
    type: ['submit', 'reset'].includes(actionType) ? actionType : 'button',
    'data-action-id': actionType === 'action' ? actionId : null
  };
  const iconElement = el('span.button-demo-icon', {'aria-hidden': 'true'}, icon ? I(icon) : null);
  const element = el((isLink ? 'a' : 'button') + '.btn.button-demo', attributes, [iconElement, el('span')]);
  let state = 'ready';
  let pending = false;

  function render() {
    const loading = pending || state === 'loading' || Boolean(configuration.loading);
    const disabled = loading || state === 'disabled' || buttonIsDisabled(configuration);
    renderButtonAppearance(element, configuration, loading);
    iconElement.hidden = loading || !icon;
    element.setAttribute('aria-busy', String(loading));
    if (isLink) {
      element.setAttribute('aria-disabled', String(disabled));
      if (disabled) element.removeAttribute('href');
      else element.setAttribute('href', linkHref);
    } else {
      element.disabled = disabled;
    }
  }

  if (actionType === 'action' && onAction) {
    element.addEventListener('click', async () => {
      if (element.disabled) return;
      pending = true;
      render();
      try {
        await onAction({actionId});
      } catch (error) {
        onError(error);
      } finally {
        pending = false;
        render();
      }
    });
  }

  render();
  return {
    element,
    setState(value) {
      state = value;
      render();
    }
  };
}

export function validButtonHref(value) {
  const href = String(value ?? '').trim();
  if (!href) return '';
  try {
    const {protocol} = new URL(href, location.href);
    return protocol === 'https:' || protocol === 'http:' ? href : '';
  } catch {
    return '';
  }
}

export function buttonIsDisabled(configuration) {
  const actionType = configuration.actionType || configuration.behavior || 'action';
  return Boolean(configuration.disabled)
    || !String(configuration.label ?? '').trim()
    || (actionType === 'navigate' && !validButtonHref(configuration.href));
}

export function renderButtonAppearance(button, configuration, loading = false) {
  const {
    label = '', icon, iconPlacement, autoInsertSpace = true, variant = 'default', size = 'medium', shape = 'default',
    block, danger, fontSize, fontWeight, lineHeight, textAlign,
    backgroundColor, textColor, borderColor, borderWidth, borderStyle, borderRadius, boxShadow, opacity,
    width, height, maxWidth, maxHeight, padding, margin
  } = configuration;
  const text = String(label).trim();
  const spacedLabel = autoInsertSpace && !icon && /^\p{Script=Han}{2}$/u.test(text);
  const [iconElement, labelElement] = button.children;
  labelElement.textContent = loading ? '处理中…' : spacedLabel
    ? [...text].join(' ') : text || '请填写按钮文案';
  iconElement.classList.toggle('button-demo-icon-end', iconPlacement === 'end');
  Object.assign(button.dataset, {variant, size, shape});
  button.classList.toggle('button-demo-block', Boolean(block));
  button.classList.toggle('button-demo-danger', Boolean(danger));

  const customBackground = ['text', 'link'].includes(variant) ? null : backgroundColor;
  button.style.backgroundColor = customBackground ?? '';
  button.style.borderColor = borderColor ?? customBackground ?? '';
  button.style.color = textColor ?? (customBackground ? readableTextColor(customBackground) : '');
  button.style.borderWidth = borderWidth == null ? '' : borderWidth + 'px';
  button.style.borderStyle = borderStyle ?? '';
  button.style.borderRadius = borderRadius == null ? '' : borderRadius + 'px';
  button.style.boxShadow = boxShadow ? (shadowMap[boxShadow] || '') : '';
  button.style.opacity = opacity == null ? '' : String(opacity);
  button.style.fontSize = fontSize == null ? '' : fontSize + 'px';
  button.style.fontWeight = fontWeight ? (weightMap[fontWeight] || fontWeight) : '';
  button.style.lineHeight = lineHeight == null ? '' : String(lineHeight);
  button.style.textAlign = textAlign ?? '';
  button.style.width = width ?? '';
  button.style.height = height ?? '';
  button.style.maxWidth = maxWidth ?? '';
  button.style.maxHeight = maxHeight ?? '';
  button.style.padding = padding ?? '';
  button.style.margin = margin ?? '';
}

function readableTextColor(color) {
  if (!/^#[0-9a-f]{6}$/i.test(color)) return '';
  const channels = color.slice(1).match(/.{2}/g).map(channel => parseInt(channel, 16) / 255);
  const [red, green, blue] = channels.map(value => value <= 0.04045
    ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  const luminance = red * 0.2126 + green * 0.7152 + blue * 0.0722;
  return luminance > 0.179 ? '#000' : '#fff';
}
