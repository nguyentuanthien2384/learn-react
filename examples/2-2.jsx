import { useState } from "react";

const NEWCOMERS = ["🐼 Gấu trúc", "🦁 Sư tử", "🐧 Cánh cụt", "🐘 Voi"];

export default function App() {
  const [zoo, setZoo] = useState([]);

  function handleAdd() {
    const name = NEWCOMERS[zoo.length % NEWCOMERS.length];
    // ✅ tạo MẢNG MỚI: chép các con cũ + thêm con mới
    setZoo([...zoo, { id: zoo.length + 1, name }]);
  }

  return (
    <div className="card">
      <button onClick={handleAdd}>Đón thú mới</button>
      <p>Sở thú có {zoo.length} con</p>
      <ul className="list">
        {zoo.map((a) => <li key={a.id}>{a.name}</li>)}
      </ul>
    </div>
  );
}
