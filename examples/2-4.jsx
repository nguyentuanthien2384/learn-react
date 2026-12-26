import { useState, useEffect } from "react";

export default function App() {
  const [fish, setFish] = useState(0);
  const [bones, setBones] = useState(0);

  useEffect(() => {
    console.log("① không có mảng → chạy sau MỖI lần vẽ");
  });

  useEffect(() => {
    console.log("② [] → chỉ chạy 1 lần khi xuất hiện");
  }, []);

  useEffect(() => {
    console.log("③ [fish] → chạy khi fish đổi");
  }, [fish]);

  return (
    <div className="card">
      <button onClick={() => setFish(fish + 1)}>🐟 Cá: {fish}</button>
      <button onClick={() => setBones(bones + 1)}>🦴 Xương: {bones}</button>
      <p className="muted">Bấm từng nút rồi xem Console ↓</p>
    </div>
  );
}
