/* Sân chơi React · Buổi 2 — dịch JSX bằng Babel ngay trên trình duyệt rồi chạy bằng React. */
(function () {
  'use strict';
  const EXAMPLES = window.EXAMPLES || [];
  const PARTS = window.EXAMPLE_PARTS || {};
  const $ = function (id) { return document.getElementById(id); };

  const ui = {
    nav: $('nav'), tag: $('ex-tag'), title: $('ex-title'), desc: $('ex-desc'),
    ok: $('mode-ok'), bad: $('mode-bad'), run: $('btn-run'), reset: $('btn-reset'),
    apiBox: $('api-box'), apiMode: $('api-mode'), banner: $('bad-banner'),
    code: $('code'), hl: $('hl'), preview: $('preview-root'), errorBox: $('error-box'),
    tab: $('tab-title'), url: $('url'), logs: $('logs'), clear: $('btn-clear'),
    tries: $('tries'), triesBox: $('tries-box'), toast: $('toast'),
  };
  const state = { ex: null, mode: 'ok', root: null, runId: 0, timers: new Set(), hinted: new Set(), logCount: 0 };
  const DEFAULT_TITLE = 'Sở thú React';

  /* ---------- theo dõi hẹn giờ của code ví dụ để dọn khi chạy lại ---------- */
  const native = { setTimeout: window.setTimeout, setInterval: window.setInterval, clearTimeout: window.clearTimeout };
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

  /* ---------- khung lỗi ---------- */
  function showError(title, message) {
    const hint = hintFor(message);
    ui.errorBox.hidden = false;
    ui.errorBox.innerHTML = '';
    const b = document.createElement('b');
    b.textContent = '🛑 ' + title;
    const pre = document.createElement('pre');
    pre.textContent = message;
    ui.errorBox.append(b, pre);
    if (hint) {
      const h = document.createElement('div');
      h.className = 'hint';
      h.textContent = '💡 ' + hint;
      ui.errorBox.appendChild(h);
    }
  }
  function hideError() { ui.errorBox.hidden = true; ui.errorBox.innerHTML = ''; }
  window.addEventListener('error', function (e) {
    if (!state.ex) return;
    const msg = (e.error && e.error.message) || e.message || '';
    if (/ResizeObserver/.test(msg)) return;
    showError('Lỗi khi chạy', msg);
  });
  window.addEventListener('unhandledrejection', function (e) {
    const msg = (e.reason && e.reason.message) || String(e.reason);
    console.error('Promise bị lỗi mà không có .catch(): ' + msg);
  });

  class Boundary extends React.Component {
    constructor(props) { super(props); this.state = { error: null }; }
    static getDerivedStateFromError(error) { return { error: error }; }
    componentDidCatch(error) { showError('Lỗi khi chạy', error.message); }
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
        plugins: ['transform-modules-commonjs'],
        filename: 'App.jsx',
        sourceType: 'module',
      }).code;
    } catch (e) {
      showError('Lỗi cú pháp (code chưa dịch được)', e.message.replace(/^\/?App\.jsx: /, ''));
      return;
    }
    const mod = { exports: {} };
    try {
      new Function('require', 'module', 'exports', 'React', compiled)(requireShim, mod, mod.exports, React);
    } catch (e) {
      showError('Lỗi khi chạy', e.message);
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

  /* ---------- trình soạn code có tô màu ---------- */
  const TOKEN = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|\{\/\*[\s\S]*?\*\/\})|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)|(<\/?[A-Za-z][\w.]*|(?<![=\-])\/?>|<>|<\/>)|\b(import|from|export|default|function|return|const|let|if|else|true|false|null|new|async|await)\b|\b(\d+(?:\.\d+)?)\b/g;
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
  function paint() { ui.hl.innerHTML = highlight(ui.code.value); syncScroll(); }
  function syncScroll() { ui.hl.scrollTop = ui.code.scrollTop; ui.hl.scrollLeft = ui.code.scrollLeft; }
  let debounce = null;
  ui.code.addEventListener('input', function () {
    paint();
    native.clearTimeout.call(window, debounce);
    debounce = native.setTimeout.call(window, run, 700);
  });
  ui.code.addEventListener('scroll', syncScroll);
  ui.code.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') {
      e.preventDefault();
      ui.code.setRangeText('  ', ui.code.selectionStart, ui.code.selectionEnd, 'end');
      ui.code.dispatchEvent(new Event('input'));
    }
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); run(); }
  });

  /* ---------- chọn ví dụ ---------- */
  function setCode(src) { ui.code.value = src; ui.code.scrollTop = 0; paint(); }
  function currentSource() { return state.mode === 'bad' && state.ex.wrong ? state.ex.wrong : state.ex.code; }

  function select(id, mode) {
    const ex = EXAMPLES.find(function (x) { return x.id === id; }) || EXAMPLES[0];
    state.ex = ex;
    state.mode = mode === 'bad' && ex.wrong ? 'bad' : 'ok';
    ui.tag.textContent = ex.id.startsWith('T') ? 'Thực hành' : 'Ví dụ ' + ex.id;
    ui.title.textContent = ex.title;
    ui.desc.innerHTML = ex.desc || '';
    ui.ok.classList.toggle('on', state.mode === 'ok');
    ui.bad.classList.toggle('on', state.mode === 'bad');
    ui.bad.disabled = !ex.wrong;
    ui.bad.title = ex.wrong ? '' : 'Ví dụ này không có bản sai';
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
    setCode(currentSource());
    run();
    try { sessionStorage.setItem('rw-last', JSON.stringify({ id: ex.id, mode: state.mode })); } catch (e) { /* bỏ qua */ }
  }

  function go(id, mode) {
    const hash = '#' + id + (mode === 'bad' ? '/sai' : '');
    if (location.hash === hash) select(id, mode);
    else location.hash = hash;
  }
  function fromHash() {
    const raw = decodeURIComponent(location.hash.slice(1));
    if (!raw) return null;
    const parts = raw.split('/');
    return { id: parts[0], mode: parts[1] === 'sai' ? 'bad' : 'ok' };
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
  ui.reset.onclick = function () { setCode(currentSource()); run(); };
  ui.apiMode.onchange = run;
  window.addEventListener('hashchange', function () {
    const h = fromHash();
    if (h) select(h.id, h.mode);
  });

  /* thanh địa chỉ + tiêu đề tab của khung trình duyệt giả */
  window.RouterShim.subscribe(function () { ui.url.textContent = 'localhost:5173' + window.RouterShim.getPath(); });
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
    ui.toast.hidden = false;
    ui.toast.textContent = '😱 Trang vừa bị TẢI LẠI (form gửi đi mà không có e.preventDefault()) — mọi thứ đã nhập đều mất!';
    native.setTimeout.call(window, function () { ui.toast.hidden = true; }, 6000);
    history.replaceState(null, '', location.pathname + location.hash);
  }
  if (start) {
    if (location.hash) select(start.id, start.mode);
    else go(start.id, start.mode);
  } else {
    select(EXAMPLES[0].id, 'ok');
  }
})();
