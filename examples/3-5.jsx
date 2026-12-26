import { createContext, useContext, useState } from "react";

const TimeContext = createContext("day");

function Cage({ img, name, day, night }) {
  const time = useContext(TimeContext); // lấy thẳng, không cần props
  return (
    <div className={`card ${time}`}>
      <img src={img} width="56" />
      <b>{name}</b>
      <p>{time === "day" ? day : night}</p>
    </div>
  );
}

function Zoo() {
  return (
    <div className="row">
      <Cage img="img/rooster.png" name="Gà trống" day="Đi kiếm ăn" night="Ngủ trong chuồng 💤" />
      <Cage img="img/owl.png" name="Cú mèo" day="Ngủ trên cây 💤" night="Đi săn chuột" />
    </div>
  );
}

export default function App() {
  const [time, setTime] = useState("day");
  const toggle = () => setTime(time === "day" ? "night" : "day");
  return (
    <TimeContext.Provider value={time}>
      <button className="btn" onClick={toggle}>
        {time === "day" ? "🌙 Chuyển sang đêm" : "🌞 Chuyển sang ngày"}
      </button>
      <Zoo />
    </TimeContext.Provider>
  );
}
