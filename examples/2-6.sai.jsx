import { useState, useEffect } from "react";

function Rooster() {
  const [crows, setCrows] = useState(0);

  useEffect(() => {
    setInterval(() => {
      console.log("🐓 Ò ó o!");
      setCrows((c) => c + 1);
    }, 2000);
    // ❌ không return hàm dọn dẹp
  }, []);

  return <p><img src="img/rooster.png" width="56" /> Gáy {crows} lần</p>;
}

export default function App() {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="card">
      <button className="btn" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "Đóng chuồng gà" : "Mở chuồng gà"}
      </button>
      {isOpen && <Rooster />}
    </div>
  );
}
