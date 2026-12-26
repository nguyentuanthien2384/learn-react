import { useState } from "react";

export default function App() {
  const [fish, setFish] = useState(0);

  function feedThreeWrong() {
    setFish(fish + 1); // cả 3 dòng đều là 0 + 1
    setFish(fish + 1);
    setFish(fish + 1);
  }

  function feedThree() {
    setFish((prev) => prev + 1); // prev = giá trị mới nhất
    setFish((prev) => prev + 1);
    setFish((prev) => prev + 1);
  }

  return (
    <div className="card">
      <p>Mèo đã ăn {fish} con cá 🐟</p>
      <button onClick={feedThreeWrong}>+3 (cách sai)</button>
      <button onClick={feedThree}>+3 (cách đúng)</button>
    </div>
  );
}
