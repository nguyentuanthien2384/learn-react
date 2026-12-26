import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState("");

  return (
    <div className="card">
      <img src="img/cat.png" width="80" />
      <input
        value={text}
        placeholder="Viết lời nhắn cho mèo..."
        onChange={(e) => setText(e.target.value)}
      />
      <p className="muted">Đã nhập {text.length} ký tự</p>
      {text.length > 0 && (
        <button onClick={() => setSent(text)}>Gửi</button>
      )}
      {sent && <p>🐱 Mèo đã nhận: {sent}</p>}
    </div>
  );
}
