import { useState } from "react";

export default function App() {
  const [name, setName] = useState("Mực");
  const [message, setMessage] = useState("");

  function handleCall() {
    setMessage(`${name} ơi! Gâu gâu! 🐶`);
  }

  return (
    <div className="card">
      <img src="img/dog.png" width="96" />
      {/* ❌ có () → hàm chạy NGAY khi vẽ */}
      <button className="btn" onClick={handleCall()}>Gọi tên</button>
      <p>{message}</p>
    </div>
  );
}
