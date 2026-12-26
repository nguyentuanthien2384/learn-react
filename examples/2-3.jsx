import { useState, useEffect } from "react";

export default function App() {
  const [apples, setApples] = useState(0);

  // Chạy SAU khi vẽ xong, và mỗi khi apples đổi
  useEffect(() => {
    document.title = `🧺 Giỏ có ${apples} quả táo`;
  }, [apples]);

  return (
    <div className="card">
      <img src="img/basket.png" width="80" />
      <button className="btn" onClick={() => setApples(apples + 1)}>
        Hái táo 🍎
      </button>
      <p className="big">{"🍎".repeat(apples)}</p>
      <p className="muted">Nhìn tiêu đề tab phía trên ↑</p>
    </div>
  );
}
