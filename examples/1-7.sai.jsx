function Banana({ stock }) {
  return (
    <div className="card">
      <img src="img/banana.png" width="64" />
      {/* ❌ stock = 0 → && trả về số 0, React vẽ luôn số 0 */}
      {stock && <p>Còn {stock} nải</p>}
    </div>
  );
}

export default function App() {
  return (
    <div className="row">
      <Banana stock={5} />
      <Banana stock={0} />
    </div>
  );
}
