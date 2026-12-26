import { useState } from "react";

export default function App() {
  const [pets, setPets] = useState(0);

  return (
    <div className="card">
      <img src="img/cat.png" width="96" />
      <button onClick={() => setPets(pets + 1)}>
        Vuốt ve mèo 🐾
      </button>
      <p>Đã vuốt ve {pets} lần</p>
    </div>
  );
}
