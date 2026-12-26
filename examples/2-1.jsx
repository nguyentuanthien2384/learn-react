import { useState } from "react";

export default function App() {
  // ✅ Gọi hook ở cấp cao nhất: lần vẽ nào cũng đủ, đúng thứ tự
  const [isOpen, setIsOpen] = useState(false);
  const [fish, setFish] = useState(3);

  return (
    <div className="card">
      <button className="btn" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "Đóng hộp" : "Mở hộp cá 🐟"}
      </button>
      {isOpen && <p>Trong hộp còn {fish} con cá</p>}
      {isOpen && (
        <button className="ghost" onClick={() => setFish(fish - 1)}>
          Lấy 1 con
        </button>
      )}
    </div>
  );
}
