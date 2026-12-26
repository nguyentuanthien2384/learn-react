import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleCall() {
    setMessage(`${name} ơi! Gâu gâu! 🐶`);
  }

  return (
    <div className="card">
      <img src="img/dog.png" width="96" />
      <input
        value={name}
        placeholder="Đặt tên cho cún"
        onChange={(e) => setName(e.target.value)}
      />
      <button className="btn" onClick={handleCall}>Gọi tên</button>
      <p>{message}</p>
    </div>
  );
}
