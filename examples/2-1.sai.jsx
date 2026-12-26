import { useState } from "react";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  let fish = 0;

  if (isOpen) {
    const [count] = useState(3); // ❌ gọi hook bên trong if
    fish = count;
  }

  return (
    <div className="card">
      <button className="btn" onClick={() => setIsOpen(!isOpen)}>
        Mở hộp cá 🐟
      </button>
      {isOpen && <p>Trong hộp còn {fish} con cá</p>}
    </div>
  );
}
