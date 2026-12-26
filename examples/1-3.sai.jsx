function FruitCard(props) {
  props.price = 0; // ❌ con tự sửa props của cha
  return (
    <div className="card">
      <img src={props.img} width="64" />
      <h3>{props.name}</h3>
      <p className="price">{props.price} ₫/kg</p>
    </div>
  );
}

export default function App() {
  return (
    <div className="row">
      <FruitCard name="Xoài" img="img/mango.png" price={35000} />
    </div>
  );
}
