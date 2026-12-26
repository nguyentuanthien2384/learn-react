function Banana({ isRipe, stock }) {
  return (
    <div className="card">
      <img src="img/banana.png" width="64" />
      {isRipe
        ? <p>🟡 Chín rồi, ăn thôi!</p>
        : <p>🟢 Còn xanh, đợi thêm</p>}
      {stock === 0 && <span className="badge red">Hết hàng</span>}
    </div>
  );
}

export default function App() {
  return (
    <div className="row">
      <Banana isRipe={true} stock={5} />
      <Banana isRipe={false} stock={0} />
    </div>
  );
}
