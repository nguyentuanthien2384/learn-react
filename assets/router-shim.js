/*
 * Bản mô phỏng rút gọn của React Router 7 (import từ "react-router") để chạy
 * ngay trong sân chơi, không cần server. Hỗ trợ: BrowserRouter, Routes, Route,
 * Link, NavLink, useParams, useNavigate, useLocation và đường dẫn có ":tham số".
 * Đường dẫn hiện trên thanh địa chỉ giả của khung trình duyệt.
 * Dự án thật: npm install react-router — cách viết code y hệt.
 */
window.RouterShim = (function () {
  const h = React.createElement;
  let path = '/';
  const subs = new Set();

  function setPath(p) {
    if (typeof p === 'number') return; // navigate(-1) không mô phỏng
    path = p.startsWith('/') ? p : '/' + p;
    subs.forEach(function (f) { f(); });
  }
  function subscribe(f) {
    subs.add(f);
    return function () { subs.delete(f); };
  }

  const RouterCtx = React.createContext(null);
  const ParamsCtx = React.createContext({});

  function BrowserRouter(props) {
    const p = React.useSyncExternalStore(subscribe, function () { return path; });
    return h(RouterCtx.Provider, { value: { path: p, navigate: setPath } }, props.children);
  }

  function useRouter(name) {
    const ctx = React.useContext(RouterCtx);
    if (!ctx) throw new Error(name + ' phải nằm bên trong <BrowserRouter>');
    return ctx;
  }

  function match(pattern, p) {
    if (pattern === '*') return {};
    const a = pattern.split('/').filter(Boolean);
    const b = p.split('/').filter(Boolean);
    if (a.length !== b.length) return null;
    const params = {};
    for (let i = 0; i < a.length; i++) {
      if (a[i].startsWith(':')) params[a[i].slice(1)] = decodeURIComponent(b[i]);
      else if (a[i] !== b[i]) return null;
    }
    return params;
  }

  function Routes(props) {
    const ctx = useRouter('<Routes>');
    const routes = React.Children.toArray(props.children);
    for (const r of routes) {
      const params = match(r.props.path || '*', ctx.path);
      if (params) return h(ParamsCtx.Provider, { value: params }, r.props.element);
    }
    return null;
  }

  function Route() {
    return null;
  }

  function Link(props) {
    const ctx = useRouter('<Link>');
    const rest = Object.assign({}, props);
    delete rest.to;
    return h(
      'a',
      Object.assign(rest, {
        href: props.to,
        onClick: function (e) {
          e.preventDefault();
          ctx.navigate(props.to);
        },
      }),
      props.children,
    );
  }

  function NavLink(props) {
    const ctx = useRouter('<NavLink>');
    const active = ctx.path === props.to;
    const cls = typeof props.className === 'function' ? props.className({ isActive: active }) : props.className;
    return h(Link, Object.assign({}, props, { className: cls, 'aria-current': active ? 'page' : undefined }));
  }

  return {
    BrowserRouter: BrowserRouter,
    Routes: Routes,
    Route: Route,
    Link: Link,
    NavLink: NavLink,
    useParams: function () { return React.useContext(ParamsCtx); },
    useNavigate: function () { return useRouter('useNavigate()').navigate; },
    useLocation: function () { return { pathname: useRouter('useLocation()').path }; },
    subscribe: subscribe,
    getPath: function () { return path; },
    reset: function () { setPath('/'); },
  };
})();
