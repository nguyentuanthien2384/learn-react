import { BrowserRouter, Routes, Route, Link } from "react-router";

function Home() {
  return <h2>🏡 Chào mừng đến sở thú!</h2>;
}

function OpenHours() {
  return <h2>⏰ Mở cửa 7:00 – 18:00 mỗi ngày</h2>;
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="nav">
        <Link to="/">Trang chủ</Link>
        <Link to="/gio-mo-cua">Giờ mở cửa</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gio-mo-cua" element={<OpenHours />} />
      </Routes>
    </BrowserRouter>
  );
}
