import { useState, useEffect } from "react";
import { fetchAnimals } from "zoo-api";

function useAnimals() {
  const [animals, setAnimals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    fetchAnimals()
      .then((data) => setAnimals(data))
      .catch(() => setError("Không gọi được sở thú 😿"))
      .finally(() => setIsLoading(false));
  }, [turn]);

  const reload = () => setTurn((t) => t + 1);
  return { animals, isLoading, error, reload };
}

export default function App() {
  const { animals, isLoading, error, reload } = useAnimals();

  if (isLoading) return <p>⏳ Đang tải...</p>;
  if (error) return <p className="error">{error} <button className="btn" onClick={reload}>Tải lại</button></p>;
  if (animals.length === 0) return <p>🍃 Sở thú đang trống</p>;
  return (
    <ul className="list">
      {animals.map((a) => <li key={a.id}><img src={a.img} width="32" /> {a.name}</li>)}
    </ul>
  );
}
