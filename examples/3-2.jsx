import { BrowserRouter, Routes, Route, Link, useParams } from "react-router";

const ANIMALS = [
  { id: 1, name: "Gấu trúc", img: "img/panda.png", fact: "Ăn khoảng 12–38 kg tre mỗi ngày" },
  { id: 2, name: "Hổ", img: "img/tiger.png", fact: "Bộ vằn của mỗi con hổ là duy nhất" },
  { id: 3, name: "Cú mèo", img: "img/owl.png", fact: "Xoay đầu được khoảng 270 độ" },
];

function AnimalDetail() {
  const { id } = useParams(); // id là chuỗi: "1", "2"...
  const animal = ANIMALS.find((a) => a.id === Number(id));
  if (!animal) return <p>Không tìm thấy con vật số {id}</p>;
  return (
    <div className="card">
      <img src={animal.img} width="80" />
      <h3>{animal.name}</h3>
      <p>💡 {animal.fact}</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="nav">
        {ANIMALS.map((a) => (
          <Link key={a.id} to={`/animals/${a.id}`}>{a.name}</Link>
        ))}
        <Link to="/animals/99">Số 99?</Link>
      </nav>
      <Routes>
        <Route path="/" element={<p>👆 Chọn một con vật</p>} />
        <Route path="/animals/:id" element={<AnimalDetail />} />
      </Routes>
    </BrowserRouter>
  );
}
