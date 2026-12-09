#!/usr/bin/env python3
"""从已确认的设计稿 console/themes-design/index.html 生成正式页面模块 app/js/pages/themes.js。

- 复用设计稿的样式、DOM 结构和渲染逻辑；
- 类名前缀 th-/thc-/thg-/thp-/ths-/th2- 统一换成 tz-* ，避免与 library.js 旧主题页样式冲突；
- 数据层替换为真实接口（/api/v2/themes、/api/v2/workspace），产品切换复用配置端原生 productBar。
"""
import re
import sys
from pathlib import Path

ROOT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.cwd()
SRC = ROOT / "smart-interaction-demo-pages/console/themes-design/index.html"
OUT = ROOT / "smart-interaction-demo-pages/app/js/pages/themes.js"

src = SRC.read_text(encoding="utf-8")

css = src.split("<style>", 1)[1].split("</style>", 1)[0]
script = src.split('<script type="module">', 1)[1].split("</script>", 1)[0]
page_html = src.split('<div class="page th2-page">', 1)[1].split("</main>", 1)[0]
# 去掉 page div 自身的闭合标签（最后一个 </div>）
page_html = page_html[: page_html.rstrip().rfind("</div>")]


def rename(text: str) -> str:
    return re.sub(r"\bth(2|c|g|p|s)?-", lambda m: "tz" + (m.group(1) or "") + "-", text)


# ---------------- CSS ----------------
css = css.replace("    .shell { min-width: 0; }\n", "")
css = css.replace("      .tree { display: none; }\n", "")
css = css.replace(
    "      height: 100vh;\n      display: flex;\n      flex-direction: column;\n      overflow: hidden;",
    "      flex: 1 1 0;\n      min-height: 0;\n      display: flex;\n      flex-direction: column;\n      overflow: hidden;",
    1,
)
css = re.sub(r"(^|\n)(\s*)\.phead ", r"\1\2.th2-page .phead ", css)
css = rename(css)

# ---------------- HTML ----------------
page_html = re.sub(r"\s*<a class=\"btn s g\" href=\"\.\./#/themes\" id=\"link-legacy\">.*?</a>", "", page_html)
page_html = re.sub(r"<!--.*?-->", "", page_html, flags=re.S)
page_html = re.sub(r"\n\s*\n+", "\n", page_html)
page_html = rename(page_html).strip()

# ---------------- Script ----------------
lines = script.split("\n")


def find_block(name_regex: str):
    pat = re.compile(r"^    " + name_regex)
    for i, line in enumerate(lines):
        if pat.match(line):
            for j in range(i + 1, len(lines)):
                if lines[j] in ("    }", "    };"):
                    return i, j
    raise SystemExit(f"block not found: {name_regex}")


def replace_block(name_regex: str, new_text: str):
    i, j = find_block(name_regex)
    lines[i : j + 1] = new_text.strip("\n").split("\n")


def replace_text(old: str, new: str):
    global lines
    joined = "\n".join(lines)
    if old not in joined:
        raise SystemExit("text not found: " + old[:80])
    lines = joined.replace(old, new, 1).split("\n")


replace_block(r"const state = \{", r"""
    const PID = curProductId() || 'assistant';
    const state = {
      productName: '',
      themes: [],
      components: [],
      activeId: '',
      draftName: '',
      draftTokens: null,
      editorTab: 'colors',    // colors | shape | typo
      colorEditMode: 'light', // light | dark（跟随右栏预览浅色/深色）
      openGroups: new Set(['主色与交互态']),
      pvView: 'chat',         // chat | bench | all
      pvDevice: 'desktop',    // desktop | phone
      pvMode: 'light',        // light | dark | dual
      pvCat: '',
      pvQuery: '',
      mobPane: 'editor'
    };
""")

replace_text(
    "    const curProduct = () => state.products.find(p => p.product_id === state.curProductId) || state.products[0];",
    "    const curProduct = () => ({\n"
    "      product_id: PID,\n"
    "      name: state.productName || '当前产品',\n"
    "      theme_id: (state.themes.find(t => t.is_default) || {}).id\n"
    "    });",
)

replace_text(
    "      delete base.density;\n      return base;",
    "      delete base.density;\n"
    "      const strip = obj => { for (const k of Object.keys(obj)) if (obj[k] === '' || obj[k] == null) delete obj[k]; };\n"
    "      strip(base);\n"
    "      if (base.dark && typeof base.dark === 'object') strip(base.dark);\n"
    "      return base;",
)

replace_block(r"function productsUsingTheme\(", r"""
    // 主题被哪些产品使用（接口 used_by 返回产品名称）
    function productsUsingTheme(themeId) {
      const t = state.themes.find(x => x.id === themeId);
      return (t?.used_by || []).map(name => ({ name, product_id: name === state.productName ? PID : name }));
    }

    const AUTO_KEYS = TOKEN_GROUPS.flatMap(([, items]) => items.filter(it => it[3]).map(it => it[0]));
    // 保存时把「恢复自动派生」的字段显式置空，后端据此清掉旧值
    function serializeTokens(tokens) {
      const out = structuredClone(tokens);
      for (const k of AUTO_KEYS) if (!(k in out)) out[k] = '';
      return out;
    }
    const failToast = err => { if (err?.message) toast(err.message, { error: true }); };
""")

replace_block(r"function mountShellChrome\(", r"""
    function mountShellChrome() {
      $('btn-new-theme').replaceChildren(I('plus'), '新增主题');
      $('btn-theme-more').replaceChildren(I('more'));
      $('pv-comp-search-wrap').prepend(I('search'));
      // 产品切换复用配置端原生组件：切换后整页重载，自动加载目标产品正在使用的主题
      $('prod-switcher-mount').replaceChildren(productBar());
      renderMobileSeg();
    }
""")

replace_block(r"function renderProductSwitcher\(", "    function renderProductSwitcher() {}")
replace_block(r"function openProductPopover\(", "    function openProductPopover() {}")

replace_block(r"async function openRenameThemeModal\(", r"""
    async function openRenameThemeModal(th) {
      if (!th || th.builtin) return;
      const inp = el('input.in', { maxlength: 20, value: th.name, placeholder: '输入新的主题名称' });
      const err = el('div.help.err');
      const saved = await dialog({
        title: '重命名主题',
        okText: '确定',
        body: el('div.field', { style: 'margin-bottom:4px' }, [el('label.req', {}, '主题名称'), inp, err]),
        onOk: async () => {
          const v = inp.value.trim();
          err.textContent = '';
          if (!v) { err.textContent = '请填写主题名称'; throw new Error(''); }
          if (state.themes.some(t => t.id !== th.id && t.name.toLowerCase() === v.toLowerCase())) {
            err.textContent = '已有同名主题';
            throw new Error('');
          }
          if (v === th.name) return th;
          try {
            return (await api('/api/v2/themes/' + th.id, {
              method: 'PUT',
              body: { name: v, base_version: th.version || 1 }
            })).theme;
          } catch (e) {
            err.textContent = e.message;
            throw new Error('');
          }
        }
      });
      if (saved && saved !== th) {
        th.name = saved.name;
        th.version = saved.version;
        th.used_by = saved.used_by;
        state.draftName = saved.name;
        toast(`已重命名为「${saved.name}」`);
        renderAll();
      }
    }
""")

replace_block(r"function duplicateCurrentTheme\(", r"""
    async function duplicateCurrentTheme() {
      const th = activeTheme();
      if (!th) return;
      try {
        const res = await api('/api/v2/themes', {
          body: {
            name: uniqueThemeName(`${state.draftName.trim() || th.name}_副本`),
            tokens: serializeTokens(state.draftTokens)
          }
        });
        state.themes.push(res.theme);
        await selectTheme(res.theme.id, { silentCheck: true });
        toast(`已复制为「${res.theme.name}」`);
      } catch (e) {
        failToast(e);
      }
    }
""")

replace_block(r"async function deleteCurrentTheme\(", r"""
    async function deleteCurrentTheme() {
      const th = activeTheme();
      if (!th || th.builtin || productsUsingTheme(th.id).length) return;
      const ok = await confirm(`确认删除主题「${th.name}」？`, '删除后不可恢复。', { okText: '删除', danger: true });
      if (!ok) return;
      try {
        await api('/api/v2/themes/' + th.id, { method: 'DELETE' });
      } catch (e) {
        failToast(e);
        return;
      }
      state.themes = state.themes.filter(t => t.id !== th.id);
      state.activeId = '';
      const fallback = preferredThemeForProduct();
      if (fallback) await selectTheme(fallback.id, { silentCheck: true });
      toast(`已删除「${th.name}」`);
    }
""")

replace_text(
    "      state.draftTokens = normalizeDraftTokens(target.tokens);\n      state.renaming = false;\n      renderAll();",
    "      state.draftTokens = normalizeDraftTokens(target.tokens);\n      replaceRoute('themes/' + target.id);\n      renderAll();",
)

replace_block(r"async function handleSaveTheme\(", r"""
    async function handleSaveTheme() {
      const th = activeTheme();
      if (!th) return;
      if (th.builtin) {
        await openCreateThemeModal({
          fromTokens: state.draftTokens,
          defaultName: uniqueThemeName(`${th.name}_定制`)
        });
        return;
      }
      const nm = state.draftName.trim();
      if (!nm) { toast('主题名称不能为空', { error: true }); return; }
      if (state.themes.some(t => t.id !== th.id && t.name.toLowerCase() === nm.toLowerCase())) {
        toast('已有同名主题，请重命名', { error: true });
        return;
      }
      const isBound = curProduct().theme_id === th.id;
      const users = productsUsingTheme(th.id);
      const others = users.filter(p => p.product_id !== PID);
      if (others.length) {
        const ok = await confirm(
          `保存「${nm}」并同步更新 ${users.length} 个产品？`,
          `此主题同时被「${others.map(p => p.name).join('、')}」使用，保存后这些产品的卡片会立即一起变化。`,
          { okText: '确认保存并生效' }
        );
        if (!ok) return;
      }
      try {
        const res = await api('/api/v2/themes/' + th.id, {
          method: 'PUT',
          body: {
            tokens: serializeTokens(state.draftTokens),
            base_version: th.version || 1,
            ...(nm !== th.name ? { name: nm } : {})
          }
        });
        Object.assign(th, res.theme);
        state.draftName = th.name;
        state.draftTokens = normalizeDraftTokens(th.tokens);
        toast(isBound ? `「${th.name}」已保存，并在「${curProduct().name}」生效` : `「${th.name}」已保存`);
        renderAll();
      } catch (e) {
        toast(e.message, {
          error: true,
          ...(e.status === 409 ? { action: '刷新', onAction: () => loadData(th.id) } : {})
        });
      }
    }
""")

replace_text(
    """      if (!confirmed) return;

      if (dirty) {
        th.name = nextName;
        th.tokens = structuredClone(state.draftTokens);
      }
      prod.theme_id = th.id;
      toast(`已将「${th.name}」应用到「${prod.name}」`);
      renderAll();""",
    """      if (!confirmed) return;

      try {
        if (dirty) {
          const res = await api('/api/v2/themes/' + th.id, {
            method: 'PUT',
            body: {
              tokens: serializeTokens(state.draftTokens),
              base_version: th.version || 1,
              ...(nextName !== th.name ? { name: nextName } : {})
            }
          });
          Object.assign(th, res.theme);
          state.draftName = th.name;
          state.draftTokens = normalizeDraftTokens(th.tokens);
        }
        const ws = await api('/api/v2/workspace', { method: 'PUT', body: { theme_id: th.id } });
        if (coreState.boot && ws?.workspace) coreState.boot.workspace = ws.workspace;
        // 重新拉取主题列表，刷新绑定关系与 used_by
        const fresh = await api('/api/v2/themes');
        state.themes = fresh.themes || state.themes;
        toast(`已将「${th.name}」应用到「${prod.name}」`);
        renderAll();
      } catch (e) {
        failToast(e);
      }""",
)

replace_text(
    """          const initTokens = fromTokens
            ? structuredClone(fromTokens)
            : buildTokensFromBrandColor(pickedColor);
          return {
            id: 'theme-design-' + Date.now().toString(36),
            name: nm,
            builtin: false,
            tokens: initTokens
          };""",
    """          const initTokens = fromTokens
            ? serializeTokens(fromTokens)
            : buildTokensFromBrandColor(pickedColor);
          try {
            return (await api('/api/v2/themes', { body: { name: nm, tokens: initTokens } })).theme;
          } catch (e) {
            errEl.textContent = e.message;
            throw new Error('');
          }""",
)

replace_block(r"function wireEvents\(", r"""
    function wireEvents() {
      $('btn-new-theme').onclick = () => openCreateThemeModal();
      $('btn-theme-more').onclick = e => openThemeMoreMenu(e.currentTarget);

      let searchTimer;
      $('pv-comp-search').oninput = e => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => {
          state.pvQuery = e.target.value;
          renderPreviewStage();
        }, 100);
      };
    }
""")

replace_block(r"async function bootstrap\(", r"""
    async function loadData(preferId) {
      const [thRes, cmpRes, prodRes] = await Promise.all([
        api('/api/v2/themes'),
        api('/api/v2/components'),
        PID === 'assistant' ? Promise.resolve(null) : api('/api/v2/products').catch(() => null)
      ]);
      state.themes = thRes.themes || [];
      state.components = (cmpRes.components || []).filter(c => c.status === 'active' && (!c.group || c.group === PID));
      state.productName = PID === 'assistant'
        ? (coreState.boot?.workspace?.assistant_name || '智能交互助手')
        : (prodRes?.products?.find(p => p.product_id === PID)?.name || '当前产品');

      // 默认选中：路由指定的主题 → 当前产品正在使用的主题 → 系统默认主题
      let target = preferId ? state.themes.find(t => t.id === preferId) : null;
      if (preferId && !target) toast('这套主题不存在或已删除，已打开当前产品正在使用的主题');
      target ||= preferredThemeForProduct();
      state.activeId = target?.id || '';
      state.draftName = target?.name || '';
      state.draftTokens = target ? normalizeDraftTokens(target.tokens) : null;
      if (target && target.id !== params?.[0]) replaceRoute('themes/' + target.id);
      renderAll();
    }
""")

body = "\n".join(lines)

# 去掉原始 import 与 $ 定义，由模块头部重新声明
body = re.sub(r"\s*import \{[^}]*\} from '[^']*core\.js[^']*';", "", body)
body = re.sub(r"\s*import \{[^}]*\} from '[^']*cards\.js[^']*';", "", body)
body = body.replace("    const $ = id => document.getElementById(id);\n", "")
body = body.replace("    bootstrap();\n", "")
body = rename(body)

# 函数体缩进：设计稿脚本是 4 空格，模块内包在 themes() 里，保持 4 空格 + 外层 2 空格即可
body = "\n".join(("  " + l) if l.strip() else "" for l in body.split("\n"))

css_js = css.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")
html_js = page_html.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")

module = f"""// 风格主题页（/#/themes）
// 由 console/themes-design/index.html 设计稿生成：tools/build_themes_page.py
import {{
  api, el, clear, I, seg, menu, toast, dialog, confirm, copyText,
  productBar, guardLeave, replaceRoute, curProductId, state as coreState
}} from '../core.js?v=mx8rdqrp-10';
import {{
  renderInstance, applyStyle, normTheme, deriveDark,
  FONT_LIST, SHADOW_STOPS, PAD_STOPS, shadowCss
}} from '../cards.js?v=mx8rdqrp-6';

const PAGE_CSS = `{css_js}`;
const PAGE_HTML = `{html_js}`;

function ensureStyle() {{
  let tag = document.querySelector('style[data-page="themes"]');
  if (!tag) {{
    tag = document.createElement('style');
    tag.dataset.page = 'themes';
    document.head.append(tag);
  }}
  if (tag.textContent !== PAGE_CSS) tag.textContent = PAGE_CSS;
}}

export async function themes(view, params) {{
  ensureStyle();
  const root = document.createElement('div');
  root.className = 'page tz2-page';
  root.innerHTML = PAGE_HTML;
  view.append(root);
  const $ = id => root.querySelector('#' + id);

{body}

  // ==================== 离开保护与清理 ====================
  const releaseGuard = guardLeave(() => countModifiedTokens() > 0
    ? {{ title: '放弃未保存的修改？', body: '离开后，当前主题未保存的调整会丢失。' }}
    : null);
  const onBeforeUnload = e => {{
    if (countModifiedTokens() > 0) {{ e.preventDefault(); e.returnValue = ''; }}
  }};
  addEventListener('beforeunload', onBeforeUnload);

  mountShellChrome();
  wireEvents();
  try {{
    await loadData(params?.[0]);
  }} catch (err) {{
    toast('加载风格主题失败：' + (err?.message || err), {{ error: true }});
  }}

  return () => {{
    releaseGuard();
    removeEventListener('beforeunload', onBeforeUnload);
    document.querySelectorAll('.tz-pop, .tz2-prod-pop').forEach(n => n.remove());
  }};
}}
"""

OUT.write_text(module, encoding="utf-8")
print("wrote", OUT, len(module), "bytes")
