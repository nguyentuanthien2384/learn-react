const FRUITS = [
  { id: 1, name: "Táo", img: "img/apple.png" },
  { id: 2, name: "Nho", img: "img/grapes.png" },
  { id: 3, name: "Dâu tây", img: "img/strawberry.png" },
];

export default function App() {
  return (
    <ul className="list">
      {FRUITS.map((fruit) => (
        <li>{/* ❌ quên key */}
          <img src={fruit.img} width="32" /> {fruit.name}
        </li>
      ))}
    </ul>
  );
}
