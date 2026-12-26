import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // chặn trình duyệt tải lại trang
    if (name.trim() === "") {
      setMessage("⚠️ Bé cần có tên nha!");
      return;
    }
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
