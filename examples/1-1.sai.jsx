// ❌ Tên component viết thường
function cat() {
  return (
    <div className="card">
      <img src="img/cat-face.png" width="64" />
      <p>Meo meo! 🐾</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="row">
      <cat />
      <cat />
      <cat />
    </div>
  );
}
