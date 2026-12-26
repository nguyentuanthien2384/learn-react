export default function App() {
  const name = "Miu";
  const age = 2;
  const photo = "img/cat.png";

  return (
    <div className="card">
      <img src={photo} width="96" />
      <h2 className="title">Bé {name}</h2>
      <p>Năm nay {age} tuổi, sang năm {age + 1} tuổi</p>
      <p>Tên có {name.length} chữ cái</p>
    </div>
  );
}
