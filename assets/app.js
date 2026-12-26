/* Sân chơi React · Buổi 2 — dịch JSX bằng Babel ngay trên trình duyệt rồi chạy bằng React. */
(function () {
  'use strict';
  const EXAMPLES = window.EXAMPLES || [];
  const PARTS = window.EXAMPLE_PARTS || {};
  const $ = function (id) { return document.getElementById(id); };

  const ui = {
    shell: $('app-shell'), sidebarBtn: $('btn-sidebar'),
    nav: $('nav'), tag: $('ex-tag'), title: $('ex-title'), desc: $('ex-desc'),
    ok: $('mode-ok'), bad: $('mode-bad'), run: $('btn-run'), reset: $('btn-reset'),
    diffBtn: $('btn-diff'), shareBtn: $('btn-share'),
    diffPanel: $('diff-panel'), diffLeftTitle: $('diff-left-title'), diffRightTitle: $('diff-right-title'),
    diffStats: $('diff-stats'), diffNote: $('diff-note'), diffTable: $('diff-table'), diffClose: $('btn-diff-close'),
    apiBox: $('api-box'), apiMode: $('api-mode'), banner: $('bad-banner'),
    draftBadge: $('draft-badge'), fontDec: $('btn-font-dec'), fontInc: $('btn-font-inc'), copyBtn: $('btn-copy'),
    gutter: $('gutter'), lineBg: $('line-bg'),
    activeLine: $('active-line'), errorLine: $('error-line'),
    code: $('code'), hl: $('hl'), preview: $('preview-root'), errorBox: $('error-box'),
    tab: $('tab-title'), urlBack: $('url-back'), urlFwd: $('url-fwd'), urlForm: $('url-form'), urlInput: $('url-input'),
    logs: $('logs'), clear: $('btn-clear'),
    tries: $('tries'), triesBox: $('tries-box'), toast: $('toast'),
  };
  const ZOOM_STEPS = [
    { font: 13, lh: 21 },
    { font: 14.5, lh: 23 },
    { font: 16, lh: 26 },
    { font: 18, lh: 29 },
    { font: 20, lh: 32 },
  ];
  const state = {
    ex: null, mode: 'ok', root: null, runId: 0,
    timers: new Set(), hinted: new Set(), logCount: 0,
    activeLine: 1, errorLine: null, lineCount: 0,
    zoomIdx: 1, lineHeight: 23, sidebarCollapsed: false, diffOpen: false,
  };
  const DEFAULT_TITLE = 'Sở thú React';
  const PAD_TOP = 14;
  const DRAFT_KEY = 'rw-drafts-v1';
  const PREF_KEY = 'rw-prefs-v1';

  /* ---------- thông báo nhanh (toast) & chép clipboard ---------- */
  let toastTimer = null;
  function showToast(msg, ms) {
    ui.toast.hidden = false;
    ui.toast.textContent = msg;
    native.clearTimeout.call(window, toastTimer);
    toastTimer = native.setTimeout.call(window, function () { ui.toast.hidden = true; }, ms || 3200);
  }
  function copyText(text, okMsg) {
    function fallback() {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(okMsg);
      } catch (e) {
        showToast('Không chép tự động được — hãy nhấn Ctrl+C trên thanh địa chỉ.');
      }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showToast(okMsg); }, fallback);
    } else {
      fallback();
    }
  }

  /* ---------- chế độ trình chiếu: cỡ chữ & ẩn/hiện danh mục ---------- */
  function savePrefs() {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify({
        zoomIdx: state.zoomIdx,
        sidebarCollapsed: state.sidebarCollapsed,
      }));
    } catch (e) { /* bỏ qua */ }
  }
  function applyZoom(idx) {
    const clamped = Math.max(0, Math.min(ZOOM_STEPS.length - 1, idx));
    const step = ZOOM_STEPS[clamped];
    state.zoomIdx = clamped;
    state.lineHeight = step.lh;
    document.documentElement.style.setProperty('--code-font', step.font + 'px');
    document.documentElement.style.setProperty('--code-lh', step.lh + 'px');
    ui.fontDec.disabled = clamped === 0;
    ui.fontInc.disabled = clamped === ZOOM_STEPS.length - 1;
    updateLineBars();
    syncScroll();
  }
  function applySidebar(collapsed) {
    state.sidebarCollapsed = !!collapsed;
    ui.shell.classList.toggle('sidebar-collapsed', state.sidebarCollapsed);
    ui.sidebarBtn.textContent = state.sidebarCollapsed ? '☰ Hiện danh mục' : '☰ Ẩn danh mục';
  }
  try {
    const rawPrefs = localStorage.getItem(PREF_KEY);
    if (rawPrefs) {
      const prefs = JSON.parse(rawPrefs);
      if (prefs && typeof prefs.zoomIdx === 'number') state.zoomIdx = prefs.zoomIdx;
      if (prefs && typeof prefs.sidebarCollapsed === 'boolean') state.sidebarCollapsed = prefs.sidebarCollapsed;
    }
  } catch (e) { /* bỏ qua */ }

  /* ---------- mã hoá / giải mã đoạn code chia sẻ trên URL ---------- */
  function encodeShareCode(str) {
    try {
      const bytes = new TextEncoder().encode(str);
      let bin = '';
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    } catch (e) { return ''; }
  }
  function decodeShareCode(token) {
    try {
      const b64 = token.replace(/-/g, '+').replace(/_/g, '/');
      const pad = b64 + '==='.slice((b64.length + 3) % 4);
      const bin = atob(pad);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return new TextDecoder().decode(bytes);
    } catch (e) { return null; }
  }

  /* ---------- lưu code nháp tự động vào localStorage ---------- */
  let drafts = {};
  try {
    const rawDrafts = localStorage.getItem(DRAFT_KEY);
    if (rawDrafts) {
      const parsed = JSON.parse(rawDrafts);
      if (parsed && typeof parsed === 'object') drafts = parsed;
    }
  } catch (e) { /* trình duyệt chặn localStorage thì vẫn chạy bình thường */ }

  function persistDrafts() {
    try { localStorage.setItem(DRAFT_KEY, JSON.stringify(drafts)); } catch (e) { /* bỏ qua */ }
  }
  function draftSlot(id, mode) { return id + ':' + mode; }
  function hasSlotDraft(id, mode) { return Object.prototype.hasOwnProperty.call(drafts, draftSlot(id, mode)); }
  function hasAnyDraft(id) { return hasSlotDraft(id, 'ok') || hasSlotDraft(id, 'bad'); }
  function originalSourceFor(ex, mode) { return mode === 'bad' && ex.wrong ? ex.wrong : ex.code; }
  function effectiveSourceFor(ex, mode) {
    const slot = draftSlot(ex.id, mode);
    return Object.prototype.hasOwnProperty.call(drafts, slot) ? drafts[slot] : originalSourceFor(ex, mode);
  }
  function updateDraftIndicators() {
    const edited = !!(state.ex && hasSlotDraft(state.ex.id, state.mode));
    if (ui.draftBadge) ui.draftBadge.hidden = !edited;
    ui.reset.classList.toggle('has-draft', edited);
    Array.prototype.forEach.call(ui.nav.querySelectorAll('a'), function (a) {
      a.classList.toggle('edited', hasAnyDraft(a.dataset.id));
    });
  }
  function saveCurrentDraft() {
    if (!state.ex) return;
    const slot = draftSlot(state.ex.id, state.mode);
    const orig = originalSourceFor(state.ex, state.mode);
    if (ui.code.value === orig) delete drafts[slot];
    else drafts[slot] = ui.code.value;
    persistDrafts();
    updateDraftIndicators();
  }
  function clearCurrentDraft() {
    if (!state.ex) return;
    delete drafts[draftSlot(state.ex.id, state.mode)];
    persistDrafts();
    updateDraftIndicators();
  }

  /* ---------- chống vòng lặp vô hạn (Babel plugin + bộ đếm thời gian thực) ---------- */
  const loopState = { total: 0, perLoop: Object.create(null), start: 0, armed: false };
  const MAX_PER_LOOP = 20000;
  const MAX_TOTAL_LOOP = 100000;
  const MAX_SYNC_MS = 500;

  function resetLoopGuard() {
    loopState.total = 0;
    loopState.perLoop = Object.create(null);
    loopState.start = 0;
    loopState.armed = false;
  }
  function loopGuard(id, line) {
    if (!loopState.armed) {
      loopState.armed = true;
      loopState.total = 0;
      loopState.perLoop = Object.create(null);
      loopState.start = performance.now();
      Promise.resolve().then(resetLoopGuard);
    }
    loopState.total += 1;
    const count = (loopState.perLoop[id] = (loopState.perLoop[id] || 0) + 1);
    const timedOut = (loopState.total & 255) === 0 && (performance.now() - loopState.start) > MAX_SYNC_MS;
    if (count > MAX_PER_LOOP || loopState.total > MAX_TOTAL_LOOP || timedOut) {
      resetLoopGuard();
      const err = new Error(
        'Phát hiện vòng lặp vô hạn' + (line ? ' ở dòng ' + line : '') +
        ' (vòng lặp chạy quá nhiều lần không dừng) — đã tự động ngắt để tránh treo trình duyệt.'
      );
      err.line = line || null;
      err.isLoopGuard = true;
      throw err;
    }
  }
  function loopGuardPlugin(babel) {
    const t = babel.types;
    let nextLoopId = 1;
    function instrumentLoop(path) {
      if (path.node.__loopGuarded) return;
      path.node.__loopGuarded = true;
      const line = (path.node.loc && path.node.loc.start && path.node.loc.start.line) || 0;
      const guardCall = t.expressionStatement(
        t.callExpression(t.identifier('__loopGuard'), [
          t.numericLiteral(nextLoopId++),
          t.numericLiteral(line),
        ])
      );
      const body = path.node.body;
      if (t.isBlockStatement(body)) body.body.unshift(guardCall);
      else if (t.isEmptyStatement(body)) path.node.body = t.blockStatement([guardCall]);
      else path.node.body = t.blockStatement([guardCall, body]);
    }
    return {
      visitor: {
        WhileStatement: instrumentLoop,
        DoWhileStatement: instrumentLoop,
        ForStatement: instrumentLoop,
        ForInStatement: instrumentLoop,
        ForOfStatement: instrumentLoop,
      },
    };
  }

  /* độ lệch dòng của new Function() trên từng trình duyệt (Chrome/Edge = 2, Firefox = 2) */
  const FN_LINE_OFFSET = (function () {
    try {
      new Function('throw new Error();\n//# sourceURL=__probe__.js')();
    } catch (e) {
      const m = String((e && e.stack) || '').match(/__probe__\.js:(\d+)/);
      if (m) return Number(m[1]) - 1;
    }
    return 2;
  })();

  /* ---------- theo dõi hẹn giờ của code ví dụ để dọn khi chạy lại ---------- */
  const native = { setTimeout: window.setTimeout, setInterval: window.setInterval, clearTimeout: window.clearTimeout };
  applyZoom(state.zoomIdx);
  applySidebar(state.sidebarCollapsed);
  window.setTimeout = function () { const id = native.setTimeout.apply(window, arguments); state.timers.add(id); return id; };
  window.setInterval = function () { const id = native.setInterval.apply(window, arguments); state.timers.add(id); return id; };
  function clearTimers() {
    state.timers.forEach(function (id) { native.clearTimeout.call(window, id); window.clearInterval(id); });
    state.timers.clear();
  }

  /* ---------- gợi ý tiếng Việt cho các lỗi hay gặp ---------- */
  const HINTS = [
    [/unique "key" prop/, 'Thiếu key: mỗi phần tử tạo bằng map() cần key không trùng, thường là id (mục 1.6).'],
    [/same key/, 'Có hai phần tử trùng key. Dùng id riêng cho từng phần tử thay vì tên hoặc vị trí (mục 2.2).'],
    [/unrecognized in this browser|incorrect casing/, 'Tên component phải viết hoa chữ cái đầu: <Cat />, không phải <cat /> (mục 1.1).'],
    [/Invalid DOM property `class`/, 'Trong JSX dùng className thay cho class (mục 1.2).'],
    [/Adjacent JSX elements/, 'JSX chỉ được trả về MỘT phần tử gốc. Bọc các phần tử trong <>...</> (mục 1.2).'],
    [/Too many re-renders/, 'Component vẽ lại vô hạn. Thường do gọi hàm ngay khi vẽ: onClick={handle()} → phải là onClick={handle} (mục 1.5).'],
    [/Maximum update depth exceeded/, 'Component cập nhật state liên tục không dừng. Thường do gọi setState trong useEffect mà thiếu mảng phụ thuộc [] hoặc phụ thuộc chính state vừa đổi (mục 2.4 – 2.5).'],
    [/vòng lặp vô hạn|quá nhiều lần không dừng/i, 'Kiểm tra điều kiện dừng của vòng lặp (while / for): biến đếm đã được tăng/giảm đúng hướng chưa, hoặc điều kiện lặp có luôn đúng không?'],
    [/Maximum call stack|too much recursion/i, 'Hàm đang tự gọi lại chính nó vô hạn (đệ quy thiếu điều kiện dừng).'],
    [/read only property|object is not extensible/, 'Props chỉ được đọc, không được sửa. Muốn thay đổi thì dùng state (mục 1.3).'],
    [/more hooks than|fewer hooks than|order of Hooks/, 'Hook phải được gọi ở cấp cao nhất, không đặt trong if hay vòng lặp (mục 2.1).'],
    [/is not defined/, 'Có biến/hàm chưa khai báo hoặc gõ sai tên. Kiểm tra lại chính tả và import.'],
    [/is not a function/, 'Đang gọi một thứ không phải hàm. Kiểm tra tên hàm, hoặc thứ tự [giá trị, hàmĐổi] khi dùng useState.'],
    [/Unexpected token|Unterminated/, 'Lỗi cú pháp: kiểm tra dấu ngoặc (), {}, thẻ đóng </...> và dấu nháy.'],
    [/Objects are not valid as a React child/, 'Không hiển thị trực tiếp object trong JSX. Hãy lấy từng trường, ví dụ {animal.name}.'],
    [/inside <BrowserRouter>/, 'Link, Routes, useParams... phải nằm bên trong <BrowserRouter> (mục 3.1).'],
  ];
  function hintFor(msg) {
    for (const pair of HINTS) if (pair[0].test(msg)) return pair[1];
    return '';
  }

  /* ---------- console ---------- */
  const SKIP = [/^The above error occurred/, /Consider adding an error boundary/, /Download the React DevTools/,
    /You are using the in-browser Babel transformer/, /^%c/];
  function fmt(v) {
    if (typeof v === 'string') return v;
    if (v instanceof Error) return v.message;
    try { return JSON.stringify(v); } catch (e) { return String(v); }
  }
  function formatArgs(args) {
    args = Array.prototype.slice.call(args);
    if (typeof args[0] === 'string' && /%s/.test(args[0])) {
      let i = 1;
      const first = args[0].replace(/%s/g, function () { return i < args.length ? fmt(args[i++]) : ''; });
      args = [first].concat(args.slice(i));
    }
    let text = args.map(fmt).join(' ');
    text = text.split('\n').filter(function (l) { return !/^\s+at /.test(l); }).join('\n');
    text = text.replace(/\s*See https:\/\/reactjs\.org\S*.*$/s, '').replace(/^Warning: /, '⚠️ ');
    return text.length > 320 ? text.slice(0, 320) + '…' : text;
  }
  function addLog(level, text) {
    const li = document.createElement('li');
    li.className = level;
    li.textContent = text;
    const empty = ui.logs.querySelector('.empty');
    if (empty) empty.remove();
    ui.logs.appendChild(li);
    state.logCount += 1;
    while (ui.logs.children.length > 150) ui.logs.removeChild(ui.logs.firstChild);
    ui.logs.scrollTop = ui.logs.scrollHeight;
  }
  ['log', 'info', 'warn', 'error'].forEach(function (level) {
    const orig = console[level].bind(console);
    console[level] = function () {
      orig.apply(null, arguments);
      const text = formatArgs(arguments);
      if (SKIP.some(function (r) { return r.test(text); })) return;
      addLog(level, text);
      const hint = hintFor(text);
      if (hint && !state.hinted.has(hint)) {
        state.hinted.add(hint);
        addLog('hint', '💡 ' + hint);
      }
    };
  });
  function resetConsole() {
    ui.logs.innerHTML = '<li class="empty">Chưa có dòng nào. Lệnh console.log() trong code sẽ hiện ở đây.</li>';
    state.hinted.clear();
    state.logCount = 0;
  }
  ui.clear.onclick = resetConsole;

  /* ---------- khung lỗi & xác định dòng lỗi ---------- */
  function extractErrorLine(err, message) {
    const total = Math.max(1, ui.code.value.split('\n').length);
    if (err && typeof err.line === 'number' && err.line > 0) return Math.min(err.line, total);
    if (err && err.loc && typeof err.loc.line === 'number' && err.loc.line > 0) return Math.min(err.loc.line, total);
    const stack = String((err && err.stack) || '');
    const sm = stack.match(/playground-app\.jsx:(\d+)/);
    if (sm) {
      const mapped = Number(sm[1]) - FN_LINE_OFFSET;
      if (mapped >= 1 && mapped <= total) return mapped;
    }
    const mm = String(message || (err && err.message) || '').match(/\((\d+):\d+\)/);
    if (mm) {
      const parsed = Number(mm[1]);
      if (parsed >= 1) return Math.min(parsed, total);
    }
    return null;
  }

  function setErrorLine(line) {
    const prev = state.errorLine;
    state.errorLine = line || null;
    if (prev && ui.gutter.children[prev - 1]) ui.gutter.children[prev - 1].classList.remove('err');
    if (state.errorLine && ui.gutter.children[state.errorLine - 1]) {
      ui.gutter.children[state.errorLine - 1].classList.add('err');
    }
    updateLineBars();
  }

  function jumpToLine(line) {
    const lines = ui.code.value.split('\n');
    const target = Math.max(1, Math.min(line, lines.length));
    let pos = 0;
    for (let i = 0; i < target - 1; i++) pos += lines[i].length + 1;
    const indent = (lines[target - 1].match(/^\s*/) || [''])[0].length;
    pos += indent;
    ui.code.focus();
    ui.code.setSelectionRange(pos, pos);
    const lineY = PAD_TOP + (target - 1) * state.lineHeight;
    if (lineY < ui.code.scrollTop + 20 || lineY > ui.code.scrollTop + ui.code.clientHeight - 40) {
      ui.code.scrollTop = Math.max(0, lineY - Math.floor(ui.code.clientHeight / 3));
    }
    updateActiveLine();
    syncScroll();
  }

  function showError(title, message, line) {
    setErrorLine(line);
    const hint = hintFor(message);
    ui.errorBox.hidden = false;
    ui.errorBox.innerHTML = '';
    const head = document.createElement('div');
    head.className = 'err-head';
    const b = document.createElement('b');
    b.textContent = '🛑 ' + title;
    head.appendChild(b);
    if (line) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'err-line-btn';
      btn.textContent = 'Dòng ' + line + ' ↗';
      btn.title = 'Nhảy con trỏ tới dòng ' + line;
      btn.onclick = function () { jumpToLine(line); };
      head.appendChild(btn);
    }
    const pre = document.createElement('pre');
    pre.textContent = message;
    ui.errorBox.append(head, pre);
    if (hint) {
      const h = document.createElement('div');
      h.className = 'hint';
      h.textContent = '💡 ' + hint;
      ui.errorBox.appendChild(h);
    }
  }
  function hideError() {
    setErrorLine(null);
    ui.errorBox.hidden = true;
    ui.errorBox.innerHTML = '';
  }
  window.addEventListener('error', function (e) {
    if (!state.ex) return;
    const msg = (e.error && e.error.message) || e.message || '';
    if (/ResizeObserver/.test(msg)) return;
    showError('Lỗi khi chạy', msg, extractErrorLine(e.error, msg));
  });
  window.addEventListener('unhandledrejection', function (e) {
    const msg = (e.reason && e.reason.message) || String(e.reason);
    console.error('Promise bị lỗi mà không có .catch(): ' + msg);
  });

  class Boundary extends React.Component {
    constructor(props) { super(props); this.state = { error: null }; }
    static getDerivedStateFromError(error) { return { error: error }; }
    componentDidCatch(error) { showError('Lỗi khi chạy', error.message, extractErrorLine(error, error.message)); }
    render() { return this.state.error ? null : this.props.children; }
  }

  /* ---------- import trong code ví dụ ---------- */
  function requireShim(name) {
    if (name === 'react') return React;
    if (name === 'react-dom' || name === 'react-dom/client') return ReactDOM;
    if (name === 'react-router') return window.RouterShim;
    if (name === 'react-router-dom') {
      console.warn('React Router 7: nên import từ "react-router" (react-router-dom chỉ còn để tương thích).');
      return window.RouterShim;
    }
    if (name === 'zoo-api') return window.ZooApi;
    throw new Error('Sân chơi không có thư viện "' + name + '". Có sẵn: react, react-router, zoo-api.');
  }

  /* ---------- chạy code ---------- */
  function run() {
    state.runId += 1;
    clearTimers();
    resetLoopGuard();
    resetConsole();
    hideError();
    window.RouterShim.reset();
    window.ZooApi.reset();
    window.ZooApi.setMode(ui.apiMode.value);
    if (state.root) {
      try { state.root.unmount(); } catch (e) { /* bỏ qua */ }
      state.root = null;
    }
    document.title = DEFAULT_TITLE;
    ui.preview.innerHTML = '';

    let compiled;
    try {
      compiled = Babel.transform(ui.code.value, {
        presets: ['react'],
        plugins: ['transform-modules-commonjs', loopGuardPlugin],
        filename: 'App.jsx',
        sourceType: 'module',
        retainLines: true,
      }).code;
    } catch (e) {
      const cleanMsg = e.message.replace(/^\/?App\.jsx: /, '');
      showError('Lỗi cú pháp (code chưa dịch được)', cleanMsg, extractErrorLine(e, cleanMsg));
      return;
    }
    const mod = { exports: {} };
    try {
      new Function(
        'require', 'module', 'exports', 'React', '__loopGuard',
        compiled + '\n//# sourceURL=playground-app.jsx'
      )(requireShim, mod, mod.exports, React, loopGuard);
    } catch (e) {
      showError('Lỗi khi chạy', e.message, extractErrorLine(e, e.message));
      return;
    }
    const App = mod.exports.default;
    if (typeof App !== 'function') {
      showError('Chưa có component để hiển thị', 'Hãy viết: export default function App() { return ...; }');
      return;
    }
    const node = document.createElement('div');
    ui.preview.appendChild(node);
    state.root = ReactDOM.createRoot(node);
    state.root.render(React.createElement(Boundary, { key: state.runId }, React.createElement(App)));
  }

  /* ---------- trình soạn code có tô màu & cột số dòng ---------- */
  const TOKEN = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|\{\/\*[\s\S]*?\*\/\})|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|(<\/?[A-Za-z][\w.]*|(?<![=\-])\/?>|<>|<\/>)|\b(import|from|export|default|function|return|const|let|if|else|true|false|null|new|async|await|while|for|do|of|in|break|continue)\b|\b(\d+(?:\.\d+)?)\b/g;
  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function highlight(src) {
    let out = '';
    let last = 0;
    let m;
    TOKEN.lastIndex = 0;
    while ((m = TOKEN.exec(src))) {
      out += esc(src.slice(last, m.index));
      const cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 't' : m[4] ? 'k' : 'n';
      out += '<span class="tk-' + cls + '">' + esc(m[0]) + '</span>';
      last = TOKEN.lastIndex;
    }
    return out + esc(src.slice(last)) + '\n';
  }

  function updateLineBars() {
    const total = Math.max(1, state.lineCount);
    const hasErr = !!(state.errorLine && state.errorLine >= 1 && state.errorLine <= total);
    if (ui.errorLine) {
      ui.errorLine.hidden = !hasErr;
      if (hasErr) ui.errorLine.style.top = (PAD_TOP + (state.errorLine - 1) * state.lineHeight) + 'px';
    }
    if (ui.activeLine) {
      const showActive = state.activeLine >= 1 && state.activeLine <= total && state.activeLine !== state.errorLine;
      ui.activeLine.hidden = !showActive;
      if (showActive) ui.activeLine.style.top = (PAD_TOP + (state.activeLine - 1) * state.lineHeight) + 'px';
    }
  }

  function renderGutter() {
    const count = Math.max(1, ui.code.value.split('\n').length);
    if (count !== state.lineCount) {
      state.lineCount = count;
      let html = '';
      for (let i = 1; i <= count; i++) {
        let cls = 'ln';
        if (i === state.activeLine) cls += ' active';
        if (i === state.errorLine) cls += ' err';
        html += '<span class="' + cls + '" data-line="' + i + '">' + i + '</span>';
      }
      ui.gutter.innerHTML = html;
    }
    updateLineBars();
  }

  function updateActiveLine() {
    const pos = ui.code.selectionStart || 0;
    const prefix = ui.code.value.slice(0, pos);
    let line = 1;
    for (let i = 0; i < prefix.length; i++) if (prefix.charCodeAt(i) === 10) line += 1;
    if (line !== state.activeLine) {
      const prev = state.activeLine;
      state.activeLine = line;
      if (prev && ui.gutter.children[prev - 1]) ui.gutter.children[prev - 1].classList.remove('active');
      if (ui.gutter.children[line - 1]) ui.gutter.children[line - 1].classList.add('active');
    }
    updateLineBars();
  }

  function syncScroll() {
    ui.hl.scrollTop = ui.code.scrollTop;
    ui.hl.scrollLeft = ui.code.scrollLeft;
    ui.gutter.scrollTop = ui.code.scrollTop;
    if (ui.lineBg) ui.lineBg.style.transform = 'translateY(' + (-ui.code.scrollTop) + 'px)';
  }

  function paint() {
    ui.hl.innerHTML = highlight(ui.code.value);
    renderGutter();
    updateActiveLine();
    syncScroll();
  }

  ui.gutter.addEventListener('click', function (e) {
    const target = e.target && e.target.closest ? e.target.closest('.ln') : null;
    if (target && target.dataset.line) jumpToLine(Number(target.dataset.line));
  });

  let debounce = null;
  ui.code.addEventListener('input', function () {
    paint();
    saveCurrentDraft();
    if (state.diffOpen && state.ex && state.ex.solution) renderDiffPanel();
    native.clearTimeout.call(window, debounce);
    debounce = native.setTimeout.call(window, run, 700);
  });
  ui.code.addEventListener('scroll', syncScroll);
  ['click', 'keyup', 'mouseup', 'focus'].forEach(function (ev) {
    ui.code.addEventListener(ev, updateActiveLine);
  });
  ui.code.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') {
      e.preventDefault();
      const val = ui.code.value;
      const start = ui.code.selectionStart;
      const end = ui.code.selectionEnd;
      if (e.shiftKey) {
        const lineStart = val.lastIndexOf('\n', start - 1) + 1;
        const remove = val.slice(lineStart, lineStart + 2) === '  ' ? 2 : (val[lineStart] === ' ' || val[lineStart] === '\t' ? 1 : 0);
        if (remove > 0) {
          ui.code.setRangeText('', lineStart, lineStart + remove, 'preserve');
          ui.code.setSelectionRange(Math.max(lineStart, start - remove), Math.max(lineStart, end - remove));
          ui.code.dispatchEvent(new Event('input'));
        }
      } else {
        ui.code.setRangeText('  ', start, end, 'end');
        ui.code.dispatchEvent(new Event('input'));
      }
      return;
    }
    if (e.key === 'Enter' && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      const val = ui.code.value;
      const start = ui.code.selectionStart;
      const end = ui.code.selectionEnd;
      const lineStart = val.lastIndexOf('\n', start - 1) + 1;
      const lineBefore = val.slice(lineStart, start);
      const baseIndent = (lineBefore.match(/^[ \t]*/) || [''])[0];
      const trimmedBefore = lineBefore.trimEnd();
      const lastCh = trimmedBefore.slice(-1);
      const nextCh = val.slice(end).trimStart().charAt(0);
      if ((lastCh === '{' && nextCh === '}') || (lastCh === '(' && nextCh === ')')) {
        const inner = '\n' + baseIndent + '  ';
        const closing = '\n' + baseIndent;
        ui.code.setRangeText(inner + closing, start, end, 'start');
        ui.code.setSelectionRange(start + inner.length, start + inner.length);
      } else {
        const extra = (lastCh === '{' || lastCh === '(') ? '  ' : '';
        ui.code.setRangeText('\n' + baseIndent + extra, start, end, 'end');
      }
      ui.code.dispatchEvent(new Event('input'));
      return;
    }
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); run(); }
  });

  /* ---------- so sánh Đúng / Sai (LCS Side-by-Side Diff) ---------- */
  function inlineDiffPair(a, b) {
    let p = 0;
    const minLen = Math.min(a.length, b.length);
    while (p < minLen && a.charCodeAt(p) === b.charCodeAt(p)) p += 1;
    let s = 0;
    while (s < minLen - p && a.charCodeAt(a.length - 1 - s) === b.charCodeAt(b.length - 1 - s)) s += 1;
    const aMid = a.slice(p, a.length - s);
    const bMid = b.slice(p, b.length - s);
    return {
      leftHtml: esc(a.slice(0, p)) + (aMid ? '<mark class="dm-del">' + esc(aMid) + '</mark>' : '') + esc(a.slice(a.length - s)),
      rightHtml: esc(b.slice(0, p)) + (bMid ? '<mark class="dm-add">' + esc(bMid) + '</mark>' : '') + esc(b.slice(b.length - s)),
    };
  }

  function lineSimilarity(a, b) {
    const ta = a.trim();
    const tb = b.trim();
    if (!ta || !tb) return 0;
    const maxLen = Math.max(ta.length, tb.length);
    const minLen = Math.min(ta.length, tb.length);
    let p = 0;
    while (p < minLen && ta.charCodeAt(p) === tb.charCodeAt(p)) p += 1;
    let s = 0;
    while (s < minLen - p && ta.charCodeAt(ta.length - 1 - s) === tb.charCodeAt(tb.length - 1 - s)) s += 1;
    return (p + s) / maxLen;
  }

  function pairHunk(delBlock, addBlock, rows) {
    const dn = delBlock.length;
    const an = addBlock.length;
    const score = Array.from({ length: dn + 1 }, function () { return new Float32Array(an + 1); });
    for (let x = dn - 1; x >= 0; x--) {
      for (let y = an - 1; y >= 0; y--) {
        let best = Math.max(score[x + 1][y], score[x][y + 1]);
        const sim = lineSimilarity(delBlock[x].left, addBlock[y].right);
        if (sim >= 0.45) best = Math.max(best, sim + score[x + 1][y + 1]);
        score[x][y] = best;
      }
    }
    let x = 0;
    let y = 0;
    const pendingDels = [];
    const pendingAdds = [];
    function flushPending() {
      const len = Math.max(pendingDels.length, pendingAdds.length);
      for (let t = 0; t < len; t++) {
        const d = pendingDels[t] || null;
        const ad = pendingAdds[t] || null;
        rows.push({
          type: 'change',
          paired: false,
          left: d ? d.left : null,
          lNum: d ? d.lNum : '',
          right: ad ? ad.right : null,
          rNum: ad ? ad.rNum : '',
        });
      }
      pendingDels.length = 0;
      pendingAdds.length = 0;
    }
    while (x < dn && y < an) {
      const sim = lineSimilarity(delBlock[x].left, addBlock[y].right);
      if (sim >= 0.45 && Math.abs(score[x][y] - (sim + score[x + 1][y + 1])) < 1e-5) {
        flushPending();
        rows.push({
          type: 'change',
          paired: true,
          left: delBlock[x].left,
          lNum: delBlock[x].lNum,
          right: addBlock[y].right,
          rNum: addBlock[y].rNum,
        });
        x += 1;
        y += 1;
      } else if (score[x + 1][y] >= score[x][y + 1]) {
        pendingDels.push(delBlock[x++]);
      } else {
        pendingAdds.push(addBlock[y++]);
      }
    }
    while (x < dn) pendingDels.push(delBlock[x++]);
    while (y < an) pendingAdds.push(addBlock[y++]);
    flushPending();
  }

  function buildDiffRows(leftSrc, rightSrc) {
    const a = leftSrc.replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n');
    const b = rightSrc.replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n');
    const n = a.length;
    const m = b.length;
    const dp = Array.from({ length: n + 1 }, function () { return new Uint16Array(m + 1); });
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }
    const ops = [];
    let i = 0;
    let j = 0;
    while (i < n && j < m) {
      if (a[i] === b[j]) {
        ops.push({ type: 'same', left: a[i], right: b[j], lNum: i + 1, rNum: j + 1 });
        i += 1;
        j += 1;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        ops.push({ type: 'del', left: a[i], lNum: i + 1 });
        i += 1;
      } else {
        ops.push({ type: 'add', right: b[j], rNum: j + 1 });
        j += 1;
      }
    }
    while (i < n) { ops.push({ type: 'del', left: a[i], lNum: i + 1 }); i += 1; }
    while (j < m) { ops.push({ type: 'add', right: b[j], rNum: j + 1 }); j += 1; }

    const rows = [];
    let dels = 0;
    let adds = 0;
    let k = 0;
    while (k < ops.length) {
      if (ops[k].type === 'same') {
        rows.push(ops[k]);
        k += 1;
        continue;
      }
      const delBlock = [];
      const addBlock = [];
      while (k < ops.length && ops[k].type !== 'same') {
        if (ops[k].type === 'del') delBlock.push(ops[k]);
        else addBlock.push(ops[k]);
        k += 1;
      }
      dels += delBlock.length;
      adds += addBlock.length;
      pairHunk(delBlock, addBlock, rows);
    }
    return { rows: rows, dels: dels, adds: adds };
  }

  function renderDiffPanel() {
    if (!state.ex || !state.ex.wrong) return;
    const isSol = !!state.ex.solution;
    const leftSrc = isSol ? ui.code.value : state.ex.wrong;
    const rightSrc = isSol ? state.ex.wrong : state.ex.code;
    ui.diffLeftTitle.textContent = isSol ? '✍️ Bài đang viết' : '🙀 Bản sai';
    ui.diffRightTitle.textContent = isSol ? '💡 Lời giải tham khảo' : '✅ Bản đúng';
    if (!isSol && state.ex.wrongNote) {
      ui.diffNote.hidden = false;
      ui.diffNote.innerHTML = '💡 <b>Điểm khác biệt cần chú ý:</b> ' + state.ex.wrongNote;
    } else {
      ui.diffNote.hidden = true;
      ui.diffNote.innerHTML = '';
    }

    const diff = buildDiffRows(leftSrc, rightSrc);
    ui.diffStats.textContent = (diff.dels === 0 && diff.adds === 0)
      ? 'Giống hệt nhau ✅'
      : '(-' + diff.dels + ' / +' + diff.adds + ' dòng khác)';

    let html = '';
    diff.rows.forEach(function (r) {
      if (r.type === 'same') {
        const safe = esc(r.left);
        html += '<tr><td class="d-ln">' + r.lNum + '</td><td class="d-code">' + safe + '</td>' +
          '<td class="d-ln d-sep">' + r.rNum + '</td><td class="d-code">' + safe + '</td></tr>';
      } else if (r.paired && r.left !== null && r.right !== null) {
        const pair = inlineDiffPair(r.left, r.right);
        html += '<tr><td class="d-ln d-del">' + r.lNum + '</td><td class="d-code d-del">' + pair.leftHtml + '</td>' +
          '<td class="d-ln d-sep d-add">' + r.rNum + '</td><td class="d-code d-add">' + pair.rightHtml + '</td></tr>';
      } else if (r.left !== null && r.right !== null) {
        html += '<tr><td class="d-ln d-del">' + r.lNum + '</td><td class="d-code d-del">' + esc(r.left) + '</td>' +
          '<td class="d-ln d-sep d-add">' + r.rNum + '</td><td class="d-code d-add">' + esc(r.right) + '</td></tr>';
      } else if (r.left !== null) {
        html += '<tr><td class="d-ln d-del">' + r.lNum + '</td><td class="d-code d-del">' + esc(r.left) + '</td>' +
          '<td class="d-ln d-sep d-empty"></td><td class="d-code d-empty"></td></tr>';
      } else {
        html += '<tr><td class="d-ln d-empty"></td><td class="d-code d-empty"></td>' +
          '<td class="d-ln d-sep d-add">' + r.rNum + '</td><td class="d-code d-add">' + esc(r.right) + '</td></tr>';
      }
    });
    ui.diffTable.innerHTML = html;
  }

  function setDiffOpen(open) {
    state.diffOpen = !!(open && state.ex && state.ex.wrong);
    ui.diffPanel.hidden = !state.diffOpen;
    ui.diffBtn.classList.toggle('on', state.diffOpen);
    if (state.diffOpen) renderDiffPanel();
  }

  /* ---------- chọn ví dụ ---------- */
  function setCode(src) {
    state.activeLine = 1;
    state.errorLine = null;
    state.lineCount = 0;
    ui.code.value = src;
    ui.code.scrollTop = 0;
    ui.code.scrollLeft = 0;
    if (document.activeElement === ui.code) {
      try { ui.code.setSelectionRange(0, 0); } catch (e) { /* bỏ qua */ }
    }
    paint();
  }
  function currentSource() { return originalSourceFor(state.ex, state.mode); }

  function select(id, mode, sharedCode) {
    const prevId = state.ex && state.ex.id;
    const ex = EXAMPLES.find(function (x) { return x.id === id; }) || EXAMPLES[0];
    state.ex = ex;
    state.mode = mode === 'bad' && ex.wrong ? 'bad' : 'ok';
    if (prevId !== ex.id || !ex.wrong) setDiffOpen(false);
    ui.tag.textContent = ex.id.startsWith('T') ? 'Thực hành' : 'Ví dụ ' + ex.id;
    ui.title.textContent = ex.title;
    ui.desc.innerHTML = ex.desc || '';
    ui.ok.classList.toggle('on', state.mode === 'ok');
    ui.bad.classList.toggle('on', state.mode === 'bad');
    ui.bad.disabled = !ex.wrong;
    ui.bad.title = ex.wrong ? '' : 'Ví dụ này không có bản sai';
    ui.diffBtn.hidden = !ex.wrong;
    ui.diffBtn.textContent = ex.solution ? '🔍 So sánh với lời giải' : '🔍 So sánh đúng / sai';
    ui.banner.hidden = state.mode !== 'bad';
    ui.bad.textContent = ex.solution ? '💡 Xem lời giải' : '🙀 Thử bản sai';
    ui.ok.textContent = ex.solution ? '✍️ Đề bài' : '✅ Bản đúng';
    ui.banner.classList.toggle('solution', !!ex.solution);
    const lead = ex.solution ? '💡 <b>Lời giải.</b> ' : '🙀 <b>Bản SAI có chủ đích.</b> ';
    ui.banner.innerHTML = state.mode === 'bad' ? lead + (ex.wrongNote || '') : '';
    ui.apiBox.hidden = !ex.api;
    if (!ex.api) ui.apiMode.value = 'ok';
    ui.tries.innerHTML = (ex.tries || []).map(function (t) { return '<li>' + t + '</li>'; }).join('');
    ui.triesBox.hidden = !(ex.tries && ex.tries.length);
    Array.prototype.forEach.call(ui.nav.querySelectorAll('a'), function (a) {
      a.classList.toggle('on', a.dataset.id === ex.id);
    });
    const codeToLoad = typeof sharedCode === 'string' ? sharedCode : effectiveSourceFor(ex, state.mode);
    setCode(codeToLoad);
    updateDraftIndicators();
    if (state.diffOpen) renderDiffPanel();
    run();
    if (typeof sharedCode === 'string') {
      showToast('🔗 Đang mở đoạn code từ link chia sẻ');
    }
    try { sessionStorage.setItem('rw-last', JSON.stringify({ id: ex.id, mode: state.mode })); } catch (e) { /* bỏ qua */ }
  }

  function go(id, mode) {
    const hash = '#' + id + (mode === 'bad' ? '/sai' : '');
    if (location.hash === hash) select(id, mode);
    else location.hash = hash;
  }
  function fromHash() {
    const rawHash = location.hash.slice(1);
    if (!rawHash) return null;
    const qIdx = rawHash.indexOf('?');
    const routePart = qIdx >= 0 ? rawHash.slice(0, qIdx) : rawHash;
    const queryPart = qIdx >= 0 ? rawHash.slice(qIdx + 1) : '';
    let decoded = routePart;
    try { decoded = decodeURIComponent(routePart); } catch (e) { /* bỏ qua */ }
    const parts = decoded.split('/');
    let sharedCode = null;
    if (queryPart) {
      const m = queryPart.match(/(?:^|&)code=([A-Za-z0-9\-_]+)/);
      if (m) sharedCode = decodeShareCode(m[1]);
    }
    return { id: parts[0], mode: parts[1] === 'sai' ? 'bad' : 'ok', sharedCode: sharedCode };
  }

  function buildNav() {
    let html = '';
    let lastPart = null;
    EXAMPLES.forEach(function (ex) {
      if (ex.part !== lastPart) {
        html += '<h4>' + (PARTS[ex.part] || ex.part) + '</h4>';
        lastPart = ex.part;
      }
      html += '<a href="#' + ex.id + '" data-id="' + ex.id + '"><span class="id">' +
        (ex.id.startsWith('T') ? '✍️' : ex.id) + '</span><span>' + esc(ex.short || ex.title) + '</span></a>';
    });
    ui.nav.innerHTML = html;
  }

  ui.ok.onclick = function () { go(state.ex.id, 'ok'); };
  ui.bad.onclick = function () { if (state.ex.wrong) go(state.ex.id, 'bad'); };
  ui.run.onclick = run;
  ui.reset.onclick = function () {
    clearCurrentDraft();
    setCode(currentSource());
    if (state.diffOpen && state.ex && state.ex.solution) renderDiffPanel();
    run();
  };
  ui.diffBtn.onclick = function () { setDiffOpen(!state.diffOpen); };
  ui.diffClose.onclick = function () { setDiffOpen(false); };
  ui.shareBtn.onclick = function () {
    if (!state.ex) return;
    const base = location.href.split('#')[0];
    let hash = '#' + state.ex.id + (state.mode === 'bad' ? '/sai' : '');
    if (ui.code.value !== originalSourceFor(state.ex, state.mode)) {
      const encoded = encodeShareCode(ui.code.value);
      if (encoded) hash += '?code=' + encoded;
    }
    try { history.replaceState(null, '', hash); } catch (e) { /* bỏ qua */ }
    copyText(base + hash, '🔗 Đã chép link chia sẻ bài ' + state.ex.id + '!');
  };
  ui.copyBtn.onclick = function () {
    copyText(ui.code.value, '📋 Đã chép code App.jsx vào bộ nhớ tạm!');
  };
  ui.fontDec.onclick = function () { applyZoom(state.zoomIdx - 1); savePrefs(); };
  ui.fontInc.onclick = function () { applyZoom(state.zoomIdx + 1); savePrefs(); };
  ui.sidebarBtn.onclick = function () { applySidebar(!state.sidebarCollapsed); savePrefs(); };
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && state.diffOpen) setDiffOpen(false);
  });
  ui.apiMode.onchange = run;
  window.addEventListener('hashchange', function () {
    const h = fromHash();
    if (h) select(h.id, h.mode, h.sharedCode);
  });

  /* thanh địa chỉ tương tác + tiêu đề tab của khung trình duyệt giả */
  function syncBrowserBar() {
    if (document.activeElement !== ui.urlInput) ui.urlInput.value = window.RouterShim.getPath();
    ui.urlBack.disabled = !window.RouterShim.canBack();
    ui.urlFwd.disabled = !window.RouterShim.canForward();
  }
  window.RouterShim.subscribe(syncBrowserBar);
  ui.urlBack.onclick = function () { window.RouterShim.back(); };
  ui.urlFwd.onclick = function () { window.RouterShim.forward(); };
  ui.urlForm.onsubmit = function (e) {
    e.preventDefault();
    window.RouterShim.go(ui.urlInput.value);
    ui.urlInput.value = window.RouterShim.getPath();
    ui.urlInput.blur();
  };
  syncBrowserBar();
  new MutationObserver(function () { ui.tab.textContent = document.title; })
    .observe(document.querySelector('title'), { childList: true, characterData: true, subtree: true });

  /* bỏ preventDefault() thì form gửi đi và trang tải lại: báo cho học viên biết */
  window.addEventListener('beforeunload', function () {
    try { sessionStorage.setItem('rw-reloaded', '1'); } catch (e) { /* bỏ qua */ }
  });

  buildNav();
  let start = fromHash();
  let reloaded = false;
  try {
    reloaded = sessionStorage.getItem('rw-reloaded') === '1';
    sessionStorage.removeItem('rw-reloaded');
    if (!start && reloaded) start = JSON.parse(sessionStorage.getItem('rw-last') || 'null');
  } catch (e) { /* bỏ qua */ }
  // form gửi đi (method GET) làm địa chỉ có thêm dấu ?; F5 bình thường thì không
  const formReload = reloaded && location.href.split('#')[0].includes('?');
  if (formReload) {
    showToast('😱 Trang vừa bị TẢI LẠI (form gửi đi mà không có e.preventDefault()) — mọi thứ đã nhập đều mất!', 6000);
    history.replaceState(null, '', location.pathname + location.hash);
  }
  if (start) {
    if (location.hash) select(start.id, start.mode, start.sharedCode);
    else go(start.id, start.mode);
  } else {
    select(EXAMPLES[0].id, 'ok');
  }
})();
