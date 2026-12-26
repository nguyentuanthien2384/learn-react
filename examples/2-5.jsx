import { useState, useEffect } from "react";
import { fetchAnimals } from "zoo-api"; // API giả, chờ 1 giây

export default function App() {
  const [animals, setAnimals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchAnimals().then((data) => {
      setAnimals(data);
      setIsLoading(false);
    });
  }, []); // [] → chỉ gọi API một lần

  if (isLoading) return <p>⏳ Đang gọi các bạn thú...</p>;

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
