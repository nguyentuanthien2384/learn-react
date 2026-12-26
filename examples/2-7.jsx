import { useState } from "react";

// Custom hook: hàm tên bắt đầu bằng "use", bên trong dùng hook
function useCounter() {
  const [count, setCount] = useState(0);
  const increase = () => setCount((c) => c + 1);
  return { count, increase };
}

function LikeButton({ img, name }) {
  const { count, increase } = useCounter();
  return (
    <button className="btn like" onClick={increase}>
      <img src={img} width="28" /> {name} ❤️ {count}
    </button>
  );
}

export default function App() {
  return (
    <div className="row">
      <LikeButton img="img/cat-face.png" name="Mèo" />
      <LikeButton img="img/dog-face.png" name="Chó" />
      <LikeButton img="img/panda.png" name="Gấu trúc" />
    </div>
  );
}
