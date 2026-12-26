function Cat() {
  return (
    <div className="card">
      <img src="img/cat-face.png" width="64" />
      <p>Meo meo! 🐾</p>
    </div>
  );
}

// Dùng component như một thẻ HTML
export default function App() {
  return (
    <div className="row">
      <Cat />
      <Cat />
      <Cat />
    </div>
  );
}
