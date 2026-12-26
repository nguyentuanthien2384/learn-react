import { useState } from "react";

export default function App() {
  const [fish, setFish] = useState(0);
  const isFull = fish >= 3;
  const face = isFull ? "img/happy-cat.png" : "img/sad-cat.png";

  return (
    <div className="card">
      <img src={face} width="96" />
      <p>Mèo đã ăn {fish} con cá 🐟</p>
      <button className="btn" onClick={() => setFish(fish + 1)}>
        Cho ăn
      </button>
    </div>
  );
}
