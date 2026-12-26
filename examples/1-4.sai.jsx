export default function App() {
  let fish = 0; // ❌ biến thường, không phải state

  function handleFeed() {
    fish = fish + 1;
    console.log("Biến fish bây giờ là", fish);
  }

  return (
    <div className="card">
      <img src="img/sad-cat.png" width="96" />
      <p>Mèo đã ăn {fish} con cá 🐟</p>
      <button className="btn" onClick={handleFeed}>Cho ăn</button>
    </div>
  );
}
