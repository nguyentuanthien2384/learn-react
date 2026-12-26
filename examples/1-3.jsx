function FruitCard({ name, img, price }) {
  return (
    <div className="card">
      <img src={img} width="64" />
      <h3>{name}</h3>
      <p className="price">{price.toLocaleString("vi")} ₫/kg</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="row">
      <FruitCard name="Xoài" img="img/mango.png" price={35000} />
      <FruitCard name="Chuối" img="img/banana.png" price={20000} />
      <FruitCard name="Dứa" img="img/pineapple.png" price={25000} />
    </div>
  );
}
