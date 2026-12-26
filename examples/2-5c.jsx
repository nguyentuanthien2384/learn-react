import { useState, useEffect } from "react";

// API THẬT, miễn phí: dog.ceo — cần có mạng
export default function App() {
  const [photo, setPhoto] = useState(null);
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    fetch("https://dog.ceo/api/breeds/image/random")
      .then((res) => res.json())
      .then((data) => setPhoto(data.message));
  }, [turn]); // turn đổi → gọi API lần nữa

  return (
    <div className="card">
      {photo ? <img src={photo} height="200" /> : <p>⏳ Đang tìm...</p>}
      <button className="btn" onClick={() => setTurn(turn + 1)}>
        🐶 Cún khác
      </button>
    </div>
  );
}
