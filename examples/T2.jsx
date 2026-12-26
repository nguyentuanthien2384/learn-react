import { useState, useEffect } from "react";
import { fetchAnimals } from "zoo-api";

// ✍️ THỰC HÀNH: tách phần gọi API thành custom hook useAnimals()
// 1. Viết function useAnimals() trả về { animals, isLoading, error }
// 2. App chỉ còn: const { animals, isLoading, error } = useAnimals();
// 3. Đổi "zoo-api trả về" trên thanh công cụ để thử đủ 3 trạng thái
// 4. (Nâng cao) Thêm nút "Tải lại" gọi API lần nữa

export default function App() {
  const [animals, setAnimals] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchAnimals()
      .then((data) => setAnimals(data))
      .catch(() => setError("Không gọi được sở thú 😿"))
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) return <p>⏳ Đang tải...</p>;
  if (error) return <p className="error">{error}</p>;
  if (animals.length === 0) return <p>🍃 Sở thú đang trống</p>;
  return (
    <ul className="list">
      {animals.map((a) => <li key={a.id}><img src={a.img} width="32" /> {a.name}</li>)}
    </ul>
  );
}
