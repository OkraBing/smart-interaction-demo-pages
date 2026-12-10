import {el, I, tabs} from '../../app/js/core.js?v=mx8rdqrp-148';
import {modules, renderDefinition} from './definition.mjs';
import {createPreview} from './preview.mjs';

const $ = id => document.getElementById(id);
const hrefFor = id => '?' + new URLSearchParams({component: id});

async function start() {
  const response = await fetch('./catalog.json');
  if (!response.ok) throw new Error('目录加载失败');
  const {groups, source} = await response.json();
  const categories = Object.keys(groups);
  const entries = Object.values(groups).flat();
  const byId = new Map(entries.flatMap(entry => [[entry.metadata.component_id, entry], [entry.metadata.name, entry]]));
  const getComponent = () => byId.get(new URLSearchParams(location.search).get('component')) || byId.get('Button');
  const input = $('search');
  const groupList = $('groups');
  const directory = groupList.closest('nav');
  const directoryToggle = $('directory-toggle');
  const detail = $('definition');
  const tabbar = $('tabbar');
  let component = getComponent();
  let active = 'props_schema';
  let preview;
  const expanded = new Set([component.metadata.sub_category]);
  const searchCollapsed = new Set();

  function setDirectoryOpen(open) {
    directory.classList.toggle('directory-open', open);
    directoryToggle.setAttribute('aria-expanded', String(open));
    directoryToggle.textContent = open ? '收起目录' : '展开目录';
  }

  function renderDirectory() {
    const term = input.value.trim().toLowerCase();
    const matches = entries.filter(({metadata}) =>
      [metadata.name, metadata.display_name, metadata.component_id].some(value => value.toLowerCase().includes(term)));
    const scrollTop = groupList.scrollTop;
    $('count').textContent = matches.length + ' 个组件';
    const children = categories.flatMap((group, index) => {
      const items = matches.filter(entry => entry.metadata.sub_category === group);
      if (!items.length) return [];
      const open = term ? !searchCollapsed.has(group) : expanded.has(group);
      const groupId = 'group-' + index;
      const heading = el('button.group-name', {
        type: 'button', 'aria-expanded': String(open), 'aria-controls': groupId,
        onclick: () => {
          const state = term ? searchCollapsed : expanded;
          if (state.has(group)) state.delete(group);
          else state.add(group);
          renderDirectory();
          document.querySelector('[aria-controls="' + groupId + '"]').focus({preventScroll: true});
        }
      }, [I(open ? 'down' : 'right'), group, el('small', {}, String(items.length))]);
      return [el('div', {}, [heading, el('div.items', {id: groupId, hidden: !open}, open ? items.map(entry => el('a.component-row', {
        href: hrefFor(entry.metadata.component_id), title: entry.metadata.display_name + ' ' + entry.metadata.name,
        'aria-current': entry === component ? 'page' : null,
        onclick: event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          if (entry === component) return;
          history.pushState(null, '', hrefFor(entry.metadata.component_id));
          selectComponent(entry, true);
          setDirectoryOpen(false);
        }
      }, [el('span', {}, entry.metadata.display_name), el('code', {}, entry.metadata.name)])) : [])])];
    });
    groupList.replaceChildren(...children);
    if (!matches.length) groupList.append(el('p.directory-empty', {}, '没有匹配的组件。'));
    groupList.scrollTop = scrollTop;
  }

  function renderTabs(focus = false) {
    const bar = tabs(modules, active, key => {
      if (active === key) return;
      active = key;
      renderTabs(true);
    });
    bar.setAttribute('aria-label', '组件定义');
    bar.querySelectorAll('[role="tab"]').forEach((button, index) => {
      const key = modules[index][0];
      button.id = 'tab-' + key;
      button.tabIndex = key === active ? 0 : -1;
      button.setAttribute('aria-controls', detail.id);
      button.addEventListener('keydown', event => {
        const targets = {ArrowLeft: (index + modules.length - 1) % modules.length,
          ArrowRight: (index + 1) % modules.length, Home: 0, End: modules.length - 1};
        if (!Object.hasOwn(targets, event.key)) return;
        event.preventDefault();
        active = modules[targets[event.key]][0];
        renderTabs(true);
      });
    });
    tabbar.replaceChildren(bar);
    detail.setAttribute('aria-labelledby', 'tab-' + active);
    detail.replaceChildren(renderDefinition(component, active, source, preview));
    if (focus) bar.querySelector('[aria-selected="true"]').focus();
  }

  function selectComponent(entry, focus = false) {
    component = entry;
    active = 'props_schema';
    const {metadata} = component;
    detail.closest('.detail').classList.toggle('button-detail', metadata.name === 'Button');
    expanded.add(metadata.sub_category);
    document.title = metadata.display_name + ' · 内置组件库 · 配置端';
    const identity = [metadata.component_id, metadata.version, metadata.category].filter(Boolean).join(' · ');
    $('detail-header').replaceChildren(el('div.detail-header', {}, [
      el('h1.detail-title', {tabindex: -1}, [
        metadata.name + ' ' + metadata.display_name, el('span.tag.blue', {}, metadata.source)
      ]),
      el('p.detail-description', {}, [el('span.id', {}, identity)]),
      el('p.detail-description', {}, metadata.description)
    ]));
    preview = createPreview(component);
    renderDirectory();
    renderTabs();
    $('preview').replaceChildren(preview.element);
    if (focus) {
      $('detail-header').querySelector('h1').focus({preventScroll: true});
      detail.closest('.page').scrollTop = 0;
    }
  }

  input.addEventListener('input', () => {
    searchCollapsed.clear();
    groupList.scrollTop = 0;
    renderDirectory();
    setDirectoryOpen(true);
  });
  directoryToggle.addEventListener('click', () => {
    setDirectoryOpen(!directory.classList.contains('directory-open'));
  });
  addEventListener('popstate', () => selectComponent(getComponent()));
  $('back').prepend(I('left'));
  input.before(I('search'));
  $('catalog-status').hidden = true;
  detail.closest('.detail').hidden = false;
  selectComponent(component);
}

start().catch(error => {
  console.error(error);
  $('catalog-status').replaceChildren('组件目录加载失败。', el('button.btn', {
    type: 'button', onclick: () => location.reload()
  }, '重试'));
});
