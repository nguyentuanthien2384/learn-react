/*
 * zoo-api — API GIẢ cho các ví dụ. Không gọi mạng: trả dữ liệu sau 1 giây
 * giống như đang chờ server. Trong code ví dụ dùng:
 *   import { fetchAnimals, fetchAnimal } from "zoo-api";
 * Thanh công cụ của sân chơi đổi được kết quả: danh sách / rỗng / lỗi mạng.
 * Thông tin về các con vật là thông tin phổ thông, đã đối chiếu nguồn bách khoa.
 */
window.ZooApi = (function () {
  const ANIMALS = [
    { id: 1, name: 'Gấu trúc', img: 'img/panda.png', home: 'Trung Quốc', food: 'Tre', fact: 'Ăn khoảng 12–38 kg tre mỗi ngày' },
    { id: 2, name: 'Sư tử', img: 'img/lion.png', home: 'Châu Phi', food: 'Thịt', fact: 'Có thể nghỉ ngơi tới 20 giờ mỗi ngày' },
    { id: 3, name: 'Chim cánh cụt', img: 'img/penguin.png', home: 'Chủ yếu ở Nam bán cầu', food: 'Cá, nhuyễn thể', fact: 'Không bay được nhưng bơi rất giỏi' },
    { id: 4, name: 'Voi', img: 'img/elephant.png', home: 'Châu Phi, châu Á', food: 'Cỏ, lá, vỏ cây', fact: 'Động vật trên cạn lớn nhất thế giới' },
    { id: 5, name: 'Cú mèo', img: 'img/owl.png', home: 'Mọi châu lục trừ Nam Cực', food: 'Chuột, côn trùng', fact: 'Xoay đầu được khoảng 270 độ' },
    { id: 6, name: 'Hổ', img: 'img/tiger.png', home: 'Châu Á', food: 'Thịt', fact: 'Bộ vằn của mỗi con hổ là duy nhất' },
  ];

  let mode = 'ok';
  let calls = 0;

  function later(value) {
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        if (value instanceof Error) reject(value);
        else resolve(value);
      }, 1000);
    });
  }

  function fetchAnimals() {
    calls += 1;
    console.info('zoo-api: fetchAnimals() được gọi lần thứ ' + calls);
    if (mode === 'error') return later(new Error('Lỗi mạng (giả lập)'));
    if (mode === 'empty') return later([]);
    return later(ANIMALS.map(function (a) { return Object.assign({}, a); }));
  }

  function fetchAnimal(id) {
    calls += 1;
    console.info('zoo-api: fetchAnimal(' + JSON.stringify(id) + ') được gọi lần thứ ' + calls);
    if (mode === 'error') return later(new Error('Lỗi mạng (giả lập)'));
    const found = ANIMALS.find(function (a) { return a.id === Number(id); });
    return later(found ? Object.assign({}, found) : null);
  }

  return {
    fetchAnimals: fetchAnimals,
    fetchAnimal: fetchAnimal,
    ANIMALS: ANIMALS,
    setMode: function (m) { mode = m; },
    reset: function () { calls = 0; },
  };
})();
