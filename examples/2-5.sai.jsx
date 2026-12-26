import { useState, useEffect } from "react";
import { fetchAnimals } from "zoo-api";

export default function App() {
  const [animals, setAnimals] = useState([]);

  useEffect(() => {
    fetchAnimals().then((data) => setAnimals(data));
  }); // ❌ quên [] → gọi API mãi không dừng

  return (
    <div className="grid">
      {animals.map((a) => (
        <div className="card" key={a.id}>
          <img src={a.img} width="56" />
          <b>{a.name}</b>
        </div>
      ))}
    </div>
  );
}
