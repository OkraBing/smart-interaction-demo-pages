export function interactive({ element: el, stack, row, button, list, text, choices, citation }) {
  const title = (t) => el('strong', {}, text(t));
  function jsonViewer(p) {
    let data;
    try {
      data = typeof p.json === 'string' ? JSON.parse(p.json) : p.json;
    } catch {
      return stack('JSON 格式不正确');
    }
    function tree(key, value, depth) {
      if (value === null || typeof value !== 'object')
        return el('div', {}, key + ' · ', el('code', {}, JSON.stringify(value)));
      if (depth > 20) return el('span', {}, '层级过深');
      const entries = Object.entries(value);
      return el(
        'details',
        { open: depth < 2 },
        el('summary', {}, key + ' (' + entries.length + ')'),
        ...entries.map(([k, v]) => tree(k, v, depth + 1)),
      );
    }
    return el('div', { class: 'sia-extra sx-json' }, tree(Array.isArray(data) ? 'Array' : 'JSON', data, 0));
  }
  function table(headers, rows) {
    return el(
      'div',
      { class: 'sx-table' },
      el(
        'table',
        {},
        el('thead', {}, el('tr', {}, ...headers.map((v) => el('th', {}, text(v))))),
        el('tbody', {}, ...rows),
      ),
    );
  }
  function voice(p, emit) {
    const audio = el('audio', { controls: true, hidden: true }),
      status = el('span', { 'aria-live': 'polite' });
    let recorder, stream, url, start, duration, timer, observer;
    const stopTracks = () => {
      clearTimeout(timer);
      stream?.getTracks().forEach((t) => t.stop());
    };
    const cleanup = () => {
      stopTracks();
      if (url) URL.revokeObjectURL(url);
      observer?.disconnect();
    };
    const send = button('提交语音', () => emit('onSubmit', { src: url, duration }));
    send.disabled = true;
    const toggle = button('开始录音', async () => {
      if (recorder?.state === 'recording') {
        toggle.disabled = true;
        recorder.stop();
        return;
      }
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        status.textContent = '当前浏览器或页面不支持录音';
        return;
      }
      toggle.disabled = true;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!root.isConnected) {
          stopTracks();
          return;
        }
        observer ??= new MutationObserver(() => {
          if (!root.isConnected) cleanup();
        });
        observer.observe(document.body, { childList: true, subtree: true });
        const chunks = [];
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (e) => {
          if (e.data.size) chunks.push(e.data);
        };
        recorder.onstop = () => {
          stopTracks();
          toggle.disabled = false;
          toggle.textContent = '重新录音';
          if (!root.isConnected) return;
          if (!chunks.length) {
            status.textContent = '未录到声音，请重试';
            return;
          }
          if (url) URL.revokeObjectURL(url);
          url = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType }));
          audio.src = url;
          audio.hidden = false;
          send.disabled = false;
          duration = Math.round((Date.now() - start) / 100) / 10;
          status.textContent = duration + ' 秒 · 仅在本次预览中有效';
        };
        recorder.start();
        start = Date.now();
        send.disabled = true;
        toggle.disabled = false;
        audio.pause();
        audio.hidden = true;
        toggle.textContent = '停止录音';
        status.textContent = '录音中，最长 60 秒';
        timer = setTimeout(() => {
          if (recorder.state === 'recording') recorder.stop();
        }, 60000);
      } catch {
        stopTracks();
        toggle.disabled = false;
        status.textContent = '无法录音，请检查麦克风和浏览器权限';
      }
    });
    const root = stack(title(p.title), row(toggle, send), status, audio);
    return root;
  }
  function actionPair(label, first, second, emit) {
    return stack(
      label,
      choices(
        {
          options: [
            { key: 'yes', label: first },
            { key: 'no', label: second },
          ],
        },
        emit,
        true,
      ),
    );
  }
  return {
    MatrixChoice(p, emit) {
      const rows = list(p.rows),
        opts = list(p.options),
        answers = new Map();
      const submit = button('提交评价', () =>
        emit('onSubmit', { answers: rows.map((r, i) => ({ label: r.label, key: answers.get(i) })) }),
      );
      submit.disabled = true;
      const group = 'matrix-' + Math.random().toString(36).slice(2);
      return stack(
        title(p.title),
        table(
          ['维度', ...opts.map((o) => o.label)],
          rows.map((r, i) =>
            el(
              'tr',
              {},
              el('th', {}, r.label),
              ...opts.map((o) =>
                el(
                  'td',
                  {},
                  el('input', {
                    type: 'radio',
                    name: group + i,
                    'aria-label': r.label + ' ' + o.label,
                    onchange: () => {
                      answers.set(i, o.key ?? o.label);
                      submit.disabled = answers.size !== rows.length;
                    },
                  }),
                ),
              ),
            ),
          ),
        ),
        submit,
      );
    },
    TagInput(p, emit) {
      const tags = new Set(
          list(p.tags)
            .map((t) => t.label)
            .filter(Boolean),
        ),
        box = row(),
        input = el('input', { placeholder: '输入标签后按回车', 'aria-label': '标签' });
      function render(send = true) {
        box.replaceChildren(
          ...Array.from(tags, (t) =>
            button(t + ' ×', () => {
              tags.delete(t);
              render();
            }),
          ),
        );
        if (send) emit('onChange', { tags: [...tags] });
      }
      function add() {
        const v = input.value.trim();
        if (v) {
          tags.add(v);
          input.value = '';
          render();
        }
      }
      input.onkeydown = (e) => {
        if (e.key === 'Enter' && !e.isComposing) {
          e.preventDefault();
          add();
        }
      };
      render(false);
      return stack(title(p.title), box, row(input, button('添加', add)));
    },
    EditableText(p, emit) {
      const area = el('textarea', { 'aria-label': '编辑内容', rows: 4 }, text(p.text));
      return stack(
        area,
        row(
          button('还原', () => (area.value = text(p.text))),
          button('提交修改', () => emit('onSubmit', { text: area.value })),
        ),
      );
    },
    CodeBlock(p, emit) {
      const pre = el('pre', { class: 'sx-code' }),
        status = el('span', { 'aria-live': 'polite' });
      const code = text(p.code);
      for (const token of code.split(
        /(\/\/[^\n]*|"[^"\n]*"|'[^'\n]*'|\b(?:let|const|var|function|import|return|def|if|else|from|class|true|false|null|\d+)\b)/g,
      )) {
        pre.append(
          el(
            'span',
            {
              style:
                'color:' +
                (/^["']/.test(token)
                  ? '#8de3c5'
                  : /^\/\//.test(token)
                    ? '#aab8ce'
                    : /^\d/.test(token)
                      ? '#ffcc82'
                      : /^(let|const|var|function|import|return|def|if|else|from|class|true|false|null)$/.test(
                            token,
                          )
                        ? '#beaaff'
                        : 'inherit'),
            },
            token,
          ),
        );
      }
      return stack(
        row(
          title(p.language),
          button('复制代码', async () => {
            try {
              await navigator.clipboard.writeText(code);
              status.textContent = '已复制';
              emit('onCopy', { text: code });
            } catch {
              status.textContent = '请手动复制';
            }
          }),
          status,
        ),
        el('details', { open: true }, el('summary', {}, '代码'), pre),
      );
    },
    JsonViewer: jsonViewer,
    ComparisonTable(p) {
      const only = el('input', { type: 'checkbox' }),
        rows = list(p.rows).map((d) =>
          el(
            'tr',
            { class: d.left !== d.right ? 'sx-diff' : '' },
            ...[d.label, d.left, d.right].map((t) => el('td', {}, text(t))),
          ),
        );
      only.onchange = () =>
        rows.forEach((r) => (r.hidden = only.checked && !r.classList.contains('sx-diff')));
      return stack(el('label', {}, only, ' 只看差异'), table(['对比项', p.left, p.right], rows));
    },
    VoteFeedback(p, emit) {
      const controls = ['有帮助', '没帮助'].map((v, i) =>
        button(v, () => {
          controls.forEach((b, j) => b.setAttribute('aria-pressed', i === j));
          emit('onChange', { vote: i ? 'down' : 'up' });
        }),
      );
      return stack(title(p.title), row(...controls));
    },
    ExecutionStatus(p) {
      const v =
        p.status === '已完成'
          ? 100
          : p.status === '待执行'
            ? 0
            : Math.min(100, Math.max(0, Number(p.progress) || 0));
      return stack(
        row(title(p.title), text(p.status), v + '%'),
        el('progress', { max: 100, value: v, 'aria-label': p.title }),
      );
    },
    VoiceInput: voice,
    FollowupCard: (p, e) => choices(p, e, true),
    InlineFillCard(p, emit) {
      const field = el('input', { placeholder: p.placeholder, 'aria-label': p.placeholder, size: 6 });
      const send = button('提交', () => emit('onSubmit', { text: p.before + field.value.trim() + p.after }));
      send.disabled = true;
      field.oninput = () => (send.disabled = !field.value.trim());
      return stack(row(p.before, field, p.after), send);
    },
    ParameterCard: (p, e) =>
      actionPair(
        stack(...list(p.items).map((d) => row(title(d.label), text(d.value)))),
        '确认参数',
        '返回修改',
        e,
      ),
    RewriteCard: (p, e) =>
      stack(
        ...list(p.items).map((d, index) =>
          stack(
            title(d.label),
            text(d.text),
            button('重新生成此段', () => e('onSelect', { index, text: d.text })),
          ),
        ),
      ),
    TaskStepsCard: (p) =>
      stack(...list(p.steps).map((d, i) => row(title(i + 1 + ' · ' + d.label), text(d.status)))),
    ToolCallCard: (p) => stack(row(title(p.title), text(p.status)), jsonViewer(p)),
    EvidenceCard: (p, e) => stack(text(p.text), citation({ ...p, text: p.quote }, e)),
    HandoffCard: (p, e) => actionPair(text(p.text), '请求人工服务', '继续自助', e),
  };
}
