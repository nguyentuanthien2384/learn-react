import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    // ❌ quên e.preventDefault() → trang bị TẢI LẠI
    setMessage(`🎉 Bạn đã nhận nuôi bé ${name}`);
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <img src="img/chick.png" width="64" />
      <input value={name} placeholder="Đặt tên cho gà con"
        onChange={(e) => setName(e.target.value)} />
      <button>Nhận nuôi</button>
      <p>{message}</p>
    </form>
  );
}
