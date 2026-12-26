import { useState } from "react";

const NEWCOMERS = ["🐼 Gấu trúc", "🦁 Sư tử", "🐧 Cánh cụt", "🐘 Voi"];

export default function App() {
  const [zoo, setZoo] = useState([]);

  function handleAdd() {
    const name = NEWCOMERS[zoo.length % NEWCOMERS.length];
    zoo.push({ id: zoo.length + 1, name }); // ❌ sửa thẳng mảng cũ
    setZoo(zoo); // vẫn mảng cũ → React tưởng không đổi
    console.log("Thật ra mảng đã có", zoo.length, "con");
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
