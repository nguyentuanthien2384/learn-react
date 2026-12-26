import { useState } from "react";

// ✍️ THỰC HÀNH: Hộp thư gửi mèo
// 1. Tạo state text, gắn vào ô nhập (value + onChange)
// 2. Hiện "Đã nhập X ký tự" bên dưới
// 3. Chưa nhập gì thì ẩn nút Gửi
// 4. Bấm Gửi → hiện "🐱 Mèo đã nhận: <nội dung>"

export default function App() {
  return (
    <div className="card">
      <img src="img/cat.png" width="80" />
      <input placeholder="Viết lời nhắn cho mèo..." />
      <button className="btn">Gửi</button>
    </div>
  );
}
