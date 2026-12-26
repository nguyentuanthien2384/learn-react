import { useState } from "react";

function Header({ count }) {
  return <h3>🧺 Giỏ hàng: {count} quả</h3>;
}

function FruitButton({ name, onAdd }) {
  return <button className="btn" onClick={onAdd}>+ {name}</button>;
}

export default function App() {
  const [count, setCount] = useState(0); // state đặt ở CHA
  const handleAdd = () => setCount((c) => c + 1);

  return (
    <div className="card">
      <Header count={count} />
      <div>
        <FruitButton name="🍎 Táo" onAdd={handleAdd} />
        <FruitButton name="🍌 Chuối" onAdd={handleAdd} />
        <FruitButton name="🥭 Xoài" onAdd={handleAdd} />
      </div>
    </div>
  );
}
