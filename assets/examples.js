// Tệp sinh tự động bởi tools/build.mjs — sửa examples/*.jsx rồi chạy lại lệnh.
window.EXAMPLE_PARTS = {
  "0": "Mở đầu",
  "1": "Phần 1 · Component, JSX, props, state",
  "2": "Phần 2 · Hooks",
  "3": "Phần 3 · Routing, form, chia sẻ state"
};
window.EXAMPLES = [
  {
    "id": "0.1",
    "file": "0-1.jsx",
    "part": "0",
    "title": "React là gì: vuốt ve mèo",
    "short": "Vuốt ve mèo",
    "desc": "Chỉ đổi <b>dữ liệu</b> (<code>pets</code>), React tự vẽ lại giao diện. Không cần tự tìm phần tử rồi sửa chữ như JavaScript thuần.",
    "tries": [
      "Đổi chữ <code>Vuốt ve mèo</code> thành <code>Gãi cằm mèo</code>.",
      "Đổi <code>pets + 1</code> thành <code>pets + 10</code> rồi bấm thử."
    ],
    "shot": [
      [
        "click",
        "button",
        3
      ]
    ],
    "code": "import { useState } from \"react\";\n\nexport default function App() {\n  const [pets, setPets] = useState(0);\n\n  return (\n    <div className=\"card\">\n      <img src=\"img/cat.png\" width=\"96\" />\n      <button onClick={() => setPets(pets + 1)}>\n        Vuốt ve mèo 🐾\n      </button>\n      <p>Đã vuốt ve {pets} lần</p>\n    </div>\n  );\n}\n",
    "wrong": null
  },
  {
    "id": "1.1",
    "file": "1-1.jsx",
    "wrong": "// ❌ Tên component viết thường\nfunction cat() {\n  return (\n    <div className=\"card\">\n      <img src=\"img/cat-face.png\" width=\"64\" />\n      <p>Meo meo! 🐾</p>\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <div className=\"row\">\n      <cat />\n      <cat />\n      <cat />\n    </div>\n  );\n}\n",
    "part": "1",
    "title": "Component: viết một lần, dùng nhiều lần",
    "short": "Component",
    "desc": "Component là một <b>hàm trả về giao diện</b>. Tên viết hoa chữ cái đầu và dùng như một thẻ HTML: <code>&lt;Cat /&gt;</code>.",
    "tries": [
      "Thêm một <code>&lt;Cat /&gt;</code> nữa: có 4 con mèo.",
      "Viết thêm component <code>Dog</code> (ảnh <code>img/dog-face.png</code>, chữ <code>Gâu gâu!</code>) và dùng trong App."
    ],
    "wrongNote": "Tên component viết thường (<code>cat</code>) → React tưởng là thẻ HTML lạ <code>&lt;cat&gt;</code> nên không hiện gì. Xem cảnh báo trong Console.",
    "shot": [],
    "code": "function Cat() {\n  return (\n    <div className=\"card\">\n      <img src=\"img/cat-face.png\" width=\"64\" />\n      <p>Meo meo! 🐾</p>\n    </div>\n  );\n}\n\n// Dùng component như một thẻ HTML\nexport default function App() {\n  return (\n    <div className=\"row\">\n      <Cat />\n      <Cat />\n      <Cat />\n    </div>\n  );\n}\n"
  },
  {
    "id": "1.2",
    "file": "1-2.jsx",
    "wrong": "export default function App() {\n  const name = \"Miu\";\n  const age = 2;\n\n  // ❌ Trả về HAI phần tử gốc cạnh nhau\n  return (\n    <h2 class=\"title\">Bé {name}</h2>\n    <p>Năm nay {age} tuổi</p>\n  );\n}\n",
    "part": "1",
    "title": "JSX: viết giao diện ngay trong JavaScript",
    "short": "JSX",
    "desc": "Ba quy tắc: dùng <code>{ }</code> để chèn biến hoặc biểu thức; dùng <code>className</code> thay cho <code>class</code>; chỉ trả về <b>một</b> phần tử gốc.",
    "tries": [
      "Đổi <code>name</code> thành tên thú cưng của bạn.",
      "Thêm dòng <code>&lt;p&gt;Tên viết hoa: {name.toUpperCase()}&lt;/p&gt;</code>."
    ],
    "wrongNote": "Trả về hai phần tử gốc cạnh nhau → lỗi ngay khi dịch. Sửa bằng cách bọc trong <code>&lt;&gt;...&lt;/&gt;</code>. Dòng đó còn dùng <code>class</code> thay vì <code>className</code>.",
    "shot": [],
    "code": "export default function App() {\n  const name = \"Miu\";\n  const age = 2;\n  const photo = \"img/cat.png\";\n\n  return (\n    <div className=\"card\">\n      <img src={photo} width=\"96\" />\n      <h2 className=\"title\">Bé {name}</h2>\n      <p>Năm nay {age} tuổi, sang năm {age + 1} tuổi</p>\n      <p>Tên có {name.length} chữ cái</p>\n    </div>\n  );\n}\n"
  },
  {
    "id": "1.3",
    "file": "1-3.jsx",
    "wrong": "function FruitCard(props) {\n  props.price = 0; // ❌ con tự sửa props của cha\n  return (\n    <div className=\"card\">\n      <img src={props.img} width=\"64\" />\n      <h3>{props.name}</h3>\n      <p className=\"price\">{props.price} ₫/kg</p>\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <div className=\"row\">\n      <FruitCard name=\"Xoài\" img=\"img/mango.png\" price={35000} />\n    </div>\n  );\n}\n",
    "part": "1",
    "title": "Props: cha truyền dữ liệu xuống con",
    "short": "Props",
    "desc": "Props giống <b>tham số của hàm</b>: cha truyền vào, con chỉ được đọc. Chuỗi viết trong <code>\"...\"</code>, số và biểu thức viết trong <code>{ }</code>.",
    "tries": [
      "Thêm thẻ <code>Dưa hấu</code> với ảnh <code>img/watermelon.png</code>, giá 15000.",
      "Thêm prop <code>isSale</code> và hiện chữ <code>Giảm giá</code> khi đúng."
    ],
    "wrongNote": "Con tự sửa props (<code>props.price = 0</code>) → React báo lỗi vì props chỉ được đọc. Muốn đổi giá trị thì dùng state.",
    "shot": [],
    "code": "function FruitCard({ name, img, price }) {\n  return (\n    <div className=\"card\">\n      <img src={img} width=\"64\" />\n      <h3>{name}</h3>\n      <p className=\"price\">{price.toLocaleString(\"vi\")} ₫/kg</p>\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <div className=\"row\">\n      <FruitCard name=\"Xoài\" img=\"img/mango.png\" price={35000} />\n      <FruitCard name=\"Chuối\" img=\"img/banana.png\" price={20000} />\n      <FruitCard name=\"Dứa\" img=\"img/pineapple.png\" price={25000} />\n    </div>\n  );\n}\n"
  },
  {
    "id": "1.4",
    "file": "1-4.jsx",
    "wrong": "export default function App() {\n  let fish = 0; // ❌ biến thường, không phải state\n\n  function handleFeed() {\n    fish = fish + 1;\n    console.log(\"Biến fish bây giờ là\", fish);\n  }\n\n  return (\n    <div className=\"card\">\n      <img src=\"img/sad-cat.png\" width=\"96\" />\n      <p>Mèo đã ăn {fish} con cá 🐟</p>\n      <button className=\"btn\" onClick={handleFeed}>Cho ăn</button>\n    </div>\n  );\n}\n",
    "part": "1",
    "title": "State: cho mèo ăn",
    "short": "State",
    "desc": "<code>useState(0)</code> tạo dữ liệu riêng của component, giá trị ban đầu là 0. Gọi <code>setFish</code> để đổi → React <b>vẽ lại</b> với giá trị mới.",
    "tries": [
      "Đổi điều kiện no thành <code>fish &gt;= 5</code>.",
      "Thêm nút <code>Bớt cá</code> giảm 1, không cho xuống dưới 0."
    ],
    "wrongNote": "Dùng biến thường <code>let fish</code>: Console cho thấy biến có tăng, nhưng màn hình đứng yên ở 0 vì React không biết để vẽ lại.",
    "shot": [
      [
        "click",
        "button",
        3
      ]
    ],
    "wrongShot": [
      [
        "click",
        "button",
        3
      ]
    ],
    "code": "import { useState } from \"react\";\n\nexport default function App() {\n  const [fish, setFish] = useState(0);\n  const isFull = fish >= 3;\n  const face = isFull ? \"img/happy-cat.png\" : \"img/sad-cat.png\";\n\n  return (\n    <div className=\"card\">\n      <img src={face} width=\"96\" />\n      <p>Mèo đã ăn {fish} con cá 🐟</p>\n      <button className=\"btn\" onClick={() => setFish(fish + 1)}>\n        Cho ăn\n      </button>\n    </div>\n  );\n}\n"
  },
  {
    "id": "1.5",
    "file": "1-5.jsx",
    "wrong": "import { useState } from \"react\";\n\nexport default function App() {\n  const [name, setName] = useState(\"Mực\");\n  const [message, setMessage] = useState(\"\");\n\n  function handleCall() {\n    setMessage(`${name} ơi! Gâu gâu! 🐶`);\n  }\n\n  return (\n    <div className=\"card\">\n      <img src=\"img/dog.png\" width=\"96\" />\n      {/* ❌ có () → hàm chạy NGAY khi vẽ */}\n      <button className=\"btn\" onClick={handleCall()}>Gọi tên</button>\n      <p>{message}</p>\n    </div>\n  );\n}\n",
    "part": "1",
    "title": "Xử lý sự kiện: đặt tên cho cún",
    "short": "Sự kiện",
    "desc": "<code>onChange</code> chạy mỗi khi gõ, <code>onClick</code> chạy khi bấm. Truyền <b>tên hàm</b> (<code>onClick={handleCall}</code>), không gọi hàm.",
    "tries": [
      "Bấm <b>Gọi tên</b> khi ô còn trống: nên hiện gì? Thêm điều kiện cho trường hợp đó.",
      "Thêm sự kiện <code>onMouseEnter</code> vào ảnh cún để hiện <code>Cún vẫy đuôi</code>."
    ],
    "wrongNote": "<code>onClick={handleCall()}</code> có dấu <code>()</code> → hàm chạy ngay khi vẽ, gọi <code>setMessage</code> → vẽ lại → lại chạy... React dừng lại và báo lỗi.",
    "shot": [
      [
        "fill",
        "input",
        "Mực"
      ],
      [
        "click",
        "button",
        1
      ]
    ],
    "code": "import { useState } from \"react\";\n\nexport default function App() {\n  const [name, setName] = useState(\"\");\n  const [message, setMessage] = useState(\"\");\n\n  function handleCall() {\n    setMessage(`${name} ơi! Gâu gâu! 🐶`);\n  }\n\n  return (\n    <div className=\"card\">\n      <img src=\"img/dog.png\" width=\"96\" />\n      <input\n        value={name}\n        placeholder=\"Đặt tên cho cún\"\n        onChange={(e) => setName(e.target.value)}\n      />\n      <button className=\"btn\" onClick={handleCall}>Gọi tên</button>\n      <p>{message}</p>\n    </div>\n  );\n}\n"
  },
  {
    "id": "1.6",
    "file": "1-6.jsx",
    "wrong": "const FRUITS = [\n  { id: 1, name: \"Táo\", img: \"img/apple.png\" },\n  { id: 2, name: \"Nho\", img: \"img/grapes.png\" },\n  { id: 3, name: \"Dâu tây\", img: \"img/strawberry.png\" },\n];\n\nexport default function App() {\n  return (\n    <ul className=\"list\">\n      {FRUITS.map((fruit) => (\n        <li>{/* ❌ quên key */}\n          <img src={fruit.img} width=\"32\" /> {fruit.name}\n        </li>\n      ))}\n    </ul>\n  );\n}\n",
    "part": "1",
    "title": "Danh sách: giỏ trái cây",
    "short": "Danh sách",
    "desc": "Dùng <code>map</code> biến mảng dữ liệu thành mảng phần tử. Mỗi phần tử cần <code>key</code> không trùng, thường là <code>id</code>.",
    "tries": [
      "Thêm quả Xoài (<code>img/mango.png</code>) vào mảng.",
      "Chỉ hiện các quả có tên dài hơn 3 chữ cái: dùng <code>filter</code> trước <code>map</code>."
    ],
    "wrongNote": "Quên <code>key</code> → vẫn hiện đúng nhưng React cảnh báo trong Console. Khi danh sách thêm, xoá, đổi chỗ, React có thể cập nhật nhầm phần tử.",
    "shot": [],
    "code": "const FRUITS = [\n  { id: 1, name: \"Táo\", img: \"img/apple.png\" },\n  { id: 2, name: \"Nho\", img: \"img/grapes.png\" },\n  { id: 3, name: \"Dâu tây\", img: \"img/strawberry.png\" },\n  { id: 4, name: \"Dứa\", img: \"img/pineapple.png\" },\n];\n\nexport default function App() {\n  return (\n    <ul className=\"list\">\n      {FRUITS.map((fruit) => (\n        <li key={fruit.id}>\n          <img src={fruit.img} width=\"32\" /> {fruit.name}\n        </li>\n      ))}\n    </ul>\n  );\n}\n"
  },
  {
    "id": "1.7",
    "file": "1-7.jsx",
    "wrong": "function Banana({ stock }) {\n  return (\n    <div className=\"card\">\n      <img src=\"img/banana.png\" width=\"64\" />\n      {/* ❌ stock = 0 → && trả về số 0, React vẽ luôn số 0 */}\n      {stock && <p>Còn {stock} nải</p>}\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <div className=\"row\">\n      <Banana stock={5} />\n      <Banana stock={0} />\n    </div>\n  );\n}\n",
    "part": "1",
    "title": "Hiển thị có điều kiện: chuối chín chưa?",
    "short": "Điều kiện",
    "desc": "<code>điều kiện ? A : B</code> để chọn một trong hai. <code>điều kiện &amp;&amp; A</code> để chỉ hiện A khi điều kiện đúng.",
    "tries": [
      "Thêm quả chuối thứ ba: chín, còn 2 nải.",
      "Hiện <code>Sắp hết</code> khi <code>stock</code> từ 1 đến 2."
    ],
    "wrongNote": "<code>{stock &amp;&amp; ...}</code> với <code>stock = 0</code> → biểu thức trả về số 0 và React vẽ luôn số 0 lên màn hình. Viết rõ: <code>{stock &gt; 0 &amp;&amp; ...}</code>.",
    "shot": [],
    "code": "function Banana({ isRipe, stock }) {\n  return (\n    <div className=\"card\">\n      <img src=\"img/banana.png\" width=\"64\" />\n      {isRipe\n        ? <p>🟡 Chín rồi, ăn thôi!</p>\n        : <p>🟢 Còn xanh, đợi thêm</p>}\n      {stock === 0 && <span className=\"badge red\">Hết hàng</span>}\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <div className=\"row\">\n      <Banana isRipe={true} stock={5} />\n      <Banana isRipe={false} stock={0} />\n    </div>\n  );\n}\n"
  },
  {
    "id": "T1",
    "file": "T1.jsx",
    "wrong": "import { useState } from \"react\";\n\nexport default function App() {\n  const [text, setText] = useState(\"\");\n  const [sent, setSent] = useState(\"\");\n\n  return (\n    <div className=\"card\">\n      <img src=\"img/cat.png\" width=\"80\" />\n      <input\n        value={text}\n        placeholder=\"Viết lời nhắn cho mèo...\"\n        onChange={(e) => setText(e.target.value)}\n      />\n      <p className=\"muted\">Đã nhập {text.length} ký tự</p>\n      {text.length > 0 && (\n        <button onClick={() => setSent(text)}>Gửi</button>\n      )}\n      {sent && <p>🐱 Mèo đã nhận: {sent}</p>}\n    </div>\n  );\n}\n",
    "solution": true,
    "part": "1",
    "title": "Thực hành Phần 1: Hộp thư gửi mèo",
    "short": "Thực hành: Hộp thư gửi mèo",
    "desc": "Làm theo 4 bước trong phần chú thích. Dùng lại: state (1.4), sự kiện (1.5), điều kiện (1.7).",
    "tries": [
      "Gửi xong thì xoá trắng ô nhập.",
      "Không cho gửi quá 50 ký tự: hiện chữ đỏ khi vượt."
    ],
    "wrongNote": "Đây là lời giải tham khảo — tự làm trước rồi mới xem nhé!",
    "wrongShot": [
      [
        "fill",
        "input",
        "Chiều nay ăn cá nha"
      ],
      [
        "click",
        "button",
        1
      ]
    ],
    "code": "import { useState } from \"react\";\n\n// ✍️ THỰC HÀNH: Hộp thư gửi mèo\n// 1. Tạo state text, gắn vào ô nhập (value + onChange)\n// 2. Hiện \"Đã nhập X ký tự\" bên dưới\n// 3. Chưa nhập gì thì ẩn nút Gửi\n// 4. Bấm Gửi → hiện \"🐱 Mèo đã nhận: <nội dung>\"\n\nexport default function App() {\n  return (\n    <div className=\"card\">\n      <img src=\"img/cat.png\" width=\"80\" />\n      <input placeholder=\"Viết lời nhắn cho mèo...\" />\n      <button className=\"btn\">Gửi</button>\n    </div>\n  );\n}\n"
  },
  {
    "id": "2.1",
    "file": "2-1.jsx",
    "wrong": "import { useState } from \"react\";\n\nexport default function App() {\n  const [isOpen, setIsOpen] = useState(false);\n  let fish = 0;\n\n  if (isOpen) {\n    const [count] = useState(3); // ❌ gọi hook bên trong if\n    fish = count;\n  }\n\n  return (\n    <div className=\"card\">\n      <button className=\"btn\" onClick={() => setIsOpen(!isOpen)}>\n        Mở hộp cá 🐟\n      </button>\n      {isOpen && <p>Trong hộp còn {fish} con cá</p>}\n    </div>\n  );\n}\n",
    "part": "2",
    "title": "Quy tắc dùng hook",
    "short": "Quy tắc hook",
    "desc": "Hook là hàm bắt đầu bằng <code>use</code>. Chỉ gọi ở <b>cấp cao nhất</b> của component hoặc custom hook — không đặt trong <code>if</code>, vòng lặp, hàm con.",
    "tries": [
      "Bấm mở hộp, lấy cá đến khi hết: thêm điều kiện không cho số cá âm."
    ],
    "wrongNote": "Hook nằm trong <code>if</code>: lần đầu React thấy 1 hook, sau khi mở hộp lại thấy 2 hook → React báo lỗi. Bấm <b>Mở hộp cá</b> để thấy.",
    "shot": [
      [
        "click",
        "button",
        1
      ]
    ],
    "wrongShot": [
      [
        "click",
        "button",
        1
      ]
    ],
    "code": "import { useState } from \"react\";\n\nexport default function App() {\n  // ✅ Gọi hook ở cấp cao nhất: lần vẽ nào cũng đủ, đúng thứ tự\n  const [isOpen, setIsOpen] = useState(false);\n  const [fish, setFish] = useState(3);\n\n  return (\n    <div className=\"card\">\n      <button className=\"btn\" onClick={() => setIsOpen(!isOpen)}>\n        {isOpen ? \"Đóng hộp\" : \"Mở hộp cá 🐟\"}\n      </button>\n      {isOpen && <p>Trong hộp còn {fish} con cá</p>}\n      {isOpen && (\n        <button className=\"ghost\" onClick={() => setFish(fish - 1)}>\n          Lấy 1 con\n        </button>\n      )}\n    </div>\n  );\n}\n"
  },
  {
    "id": "2.2",
    "file": "2-2.jsx",
    "wrong": "import { useState } from \"react\";\n\nconst NEWCOMERS = [\"🐼 Gấu trúc\", \"🦁 Sư tử\", \"🐧 Cánh cụt\", \"🐘 Voi\"];\n\nexport default function App() {\n  const [zoo, setZoo] = useState([]);\n\n  function handleAdd() {\n    const name = NEWCOMERS[zoo.length % NEWCOMERS.length];\n    zoo.push({ id: zoo.length + 1, name }); // ❌ sửa thẳng mảng cũ\n    setZoo(zoo); // vẫn mảng cũ → React tưởng không đổi\n    console.log(\"Thật ra mảng đã có\", zoo.length, \"con\");\n  }\n\n  return (\n    <div className=\"card\">\n      <button onClick={handleAdd}>Đón thú mới</button>\n      <p>Sở thú có {zoo.length} con</p>\n      <ul className=\"list\">\n        {zoo.map((a) => <li key={a.id}>{a.name}</li>)}\n      </ul>\n    </div>\n  );\n}\n",
    "part": "2",
    "title": "State là mảng: đón thú mới",
    "short": "State mảng",
    "desc": "Với mảng và object, luôn tạo <b>bản mới</b> (<code>[...zoo, conMới]</code>) thay vì sửa trực tiếp. React so sánh bản cũ và bản mới để biết có gì đổi.",
    "tries": [
      "Thêm nút <code>Tiễn con cuối</code>: <code>setZoo(zoo.slice(0, -1))</code>.",
      "Thêm nút xoá ở từng dòng: dùng <code>filter</code> theo <code>id</code>."
    ],
    "wrongNote": "<code>zoo.push(...)</code> sửa mảng cũ rồi đưa lại đúng mảng đó → React thấy \"vẫn là mảng cũ\" nên không vẽ lại. Console cho thấy mảng thật ra đã dài thêm.",
    "shot": [
      [
        "click",
        "button",
        3
      ]
    ],
    "wrongShot": [
      [
        "click",
        "button",
        3
      ]
    ],
    "code": "import { useState } from \"react\";\n\nconst NEWCOMERS = [\"🐼 Gấu trúc\", \"🦁 Sư tử\", \"🐧 Cánh cụt\", \"🐘 Voi\"];\n\nexport default function App() {\n  const [zoo, setZoo] = useState([]);\n\n  function handleAdd() {\n    const name = NEWCOMERS[zoo.length % NEWCOMERS.length];\n    // ✅ tạo MẢNG MỚI: chép các con cũ + thêm con mới\n    setZoo([...zoo, { id: zoo.length + 1, name }]);\n  }\n\n  return (\n    <div className=\"card\">\n      <button onClick={handleAdd}>Đón thú mới</button>\n      <p>Sở thú có {zoo.length} con</p>\n      <ul className=\"list\">\n        {zoo.map((a) => <li key={a.id}>{a.name}</li>)}\n      </ul>\n    </div>\n  );\n}\n"
  },
  {
    "id": "2.2b",
    "file": "2-2b.jsx",
    "part": "2",
    "title": "Cập nhật dựa trên giá trị cũ",
    "short": "setState(prev => ...)",
    "desc": "Trong một lần bấm, <code>fish</code> giữ nguyên giá trị cũ. Khi giá trị mới dựa trên giá trị cũ, viết <code>setFish(prev =&gt; prev + 1)</code>.",
    "tries": [
      "Bấm <b>+3 (cách sai)</b> rồi <b>+3 (cách đúng)</b> và so sánh.",
      "Thêm nút <code>Về 0</code>."
    ],
    "shot": [
      [
        "click",
        "button:nth-of-type(2)",
        1
      ]
    ],
    "code": "import { useState } from \"react\";\n\nexport default function App() {\n  const [fish, setFish] = useState(0);\n\n  function feedThreeWrong() {\n    setFish(fish + 1); // cả 3 dòng đều là 0 + 1\n    setFish(fish + 1);\n    setFish(fish + 1);\n  }\n\n  function feedThree() {\n    setFish((prev) => prev + 1); // prev = giá trị mới nhất\n    setFish((prev) => prev + 1);\n    setFish((prev) => prev + 1);\n  }\n\n  return (\n    <div className=\"card\">\n      <p>Mèo đã ăn {fish} con cá 🐟</p>\n      <button onClick={feedThreeWrong}>+3 (cách sai)</button>\n      <button onClick={feedThree}>+3 (cách đúng)</button>\n    </div>\n  );\n}\n",
    "wrong": null
  },
  {
    "id": "2.3",
    "file": "2-3.jsx",
    "part": "2",
    "title": "useEffect: tiêu đề tab đổi theo giỏ táo",
    "short": "useEffect",
    "desc": "<code>useEffect</code> chạy <b>sau khi vẽ xong</b>, dùng cho việc nằm ngoài giao diện: đổi tiêu đề tab, gọi API, hẹn giờ.",
    "tries": [
      "Thêm <code>console.log</code> trong useEffect để thấy lúc nào nó chạy.",
      "Khi có từ 5 quả, đổi tiêu đề thành <code>🧺 Giỏ đầy rồi!</code>."
    ],
    "shot": [
      [
        "click",
        "button",
        3
      ]
    ],
    "code": "import { useState, useEffect } from \"react\";\n\nexport default function App() {\n  const [apples, setApples] = useState(0);\n\n  // Chạy SAU khi vẽ xong, và mỗi khi apples đổi\n  useEffect(() => {\n    document.title = `🧺 Giỏ có ${apples} quả táo`;\n  }, [apples]);\n\n  return (\n    <div className=\"card\">\n      <img src=\"img/basket.png\" width=\"80\" />\n      <button className=\"btn\" onClick={() => setApples(apples + 1)}>\n        Hái táo 🍎\n      </button>\n      <p className=\"big\">{\"🍎\".repeat(apples)}</p>\n      <p className=\"muted\">Nhìn tiêu đề tab phía trên ↑</p>\n    </div>\n  );\n}\n",
    "wrong": null
  },
  {
    "id": "2.4",
    "file": "2-4.jsx",
    "part": "2",
    "title": "Mảng phụ thuộc: khi nào useEffect chạy lại?",
    "short": "Mảng phụ thuộc",
    "desc": "Không có mảng → chạy sau mỗi lần vẽ. <code>[]</code> → một lần. <code>[fish]</code> → lần đầu và mỗi khi <code>fish</code> đổi. Bấm hai nút rồi xem Console.",
    "tries": [
      "Đổi <code>[fish]</code> thành <code>[fish, bones]</code> và quan sát."
    ],
    "shot": [
      [
        "click",
        "button:nth-of-type(1)",
        1
      ],
      [
        "click",
        "button:nth-of-type(2)",
        1
      ]
    ],
    "code": "import { useState, useEffect } from \"react\";\n\nexport default function App() {\n  const [fish, setFish] = useState(0);\n  const [bones, setBones] = useState(0);\n\n  useEffect(() => {\n    console.log(\"① không có mảng → chạy sau MỖI lần vẽ\");\n  });\n\n  useEffect(() => {\n    console.log(\"② [] → chỉ chạy 1 lần khi xuất hiện\");\n  }, []);\n\n  useEffect(() => {\n    console.log(\"③ [fish] → chạy khi fish đổi\");\n  }, [fish]);\n\n  return (\n    <div className=\"card\">\n      <button onClick={() => setFish(fish + 1)}>🐟 Cá: {fish}</button>\n      <button onClick={() => setBones(bones + 1)}>🦴 Xương: {bones}</button>\n      <p className=\"muted\">Bấm từng nút rồi xem Console ↓</p>\n    </div>\n  );\n}\n",
    "wrong": null
  },
  {
    "id": "2.5",
    "file": "2-5.jsx",
    "wrong": "import { useState, useEffect } from \"react\";\nimport { fetchAnimals } from \"zoo-api\";\n\nexport default function App() {\n  const [animals, setAnimals] = useState([]);\n\n  useEffect(() => {\n    fetchAnimals().then((data) => setAnimals(data));\n  }); // ❌ quên [] → gọi API mãi không dừng\n\n  return (\n    <div className=\"grid\">\n      {animals.map((a) => (\n        <div className=\"card\" key={a.id}>\n          <img src={a.img} width=\"56\" />\n          <b>{a.name}</b>\n        </div>\n      ))}\n    </div>\n  );\n}\n",
    "part": "2",
    "title": "Gọi API bằng useEffect",
    "short": "Gọi API",
    "api": true,
    "desc": "Gọi API sau khi component xuất hiện, có dữ liệu thì cất vào state. <code>zoo-api</code> là API giả, trả về sau 1 giây — chạy được cả khi không có mạng.",
    "tries": [
      "Hiện thêm <code>a.home</code> (nơi sống) dưới tên mỗi con.",
      "Đổi <b>zoo-api trả về: lỗi mạng</b> trên thanh công cụ: chuyện gì xảy ra? (gợi ý: xem 2.5b)"
    ],
    "wrongNote": "Quên <code>[]</code> → vẽ xong gọi API → có dữ liệu thì vẽ lại → lại gọi API... không bao giờ dừng. Xem Console: số lần gọi cứ tăng.",
    "shot": [
      [
        "wait",
        1400
      ]
    ],
    "wrongShot": [
      [
        "wait",
        4300
      ]
    ],
    "code": "import { useState, useEffect } from \"react\";\nimport { fetchAnimals } from \"zoo-api\"; // API giả, chờ 1 giây\n\nexport default function App() {\n  const [animals, setAnimals] = useState([]);\n  const [isLoading, setIsLoading] = useState(true);\n\n  useEffect(() => {\n    fetchAnimals().then((data) => {\n      setAnimals(data);\n      setIsLoading(false);\n    });\n  }, []); // [] → chỉ gọi API một lần\n\n  if (isLoading) return <p>⏳ Đang gọi các bạn thú...</p>;\n\n  return (\n    <div className=\"grid\">\n      {animals.map((a) => (\n        <div className=\"card\" key={a.id}>\n          <img src={a.img} width=\"56\" />\n          <b>{a.name}</b>\n        </div>\n      ))}\n    </div>\n  );\n}\n"
  },
  {
    "id": "2.5b",
    "file": "2-5b.jsx",
    "part": "2",
    "title": "Đủ 3 trạng thái: đang tải · lỗi · rỗng",
    "short": "Đang tải / lỗi / rỗng",
    "api": true,
    "desc": "Trang nào gọi API cũng phải lo đủ: <b>đang tải</b>, <b>lỗi</b> và <b>rỗng</b>. Đổi <b>zoo-api trả về</b> trên thanh công cụ để thử từng trường hợp.",
    "tries": [
      "Thêm nút <code>Thử lại</code> khi bị lỗi.",
      "Đổi chữ đang tải thành ảnh <code>img/chick.png</code> kèm chữ."
    ],
    "shot": [
      [
        "wait",
        1400
      ]
    ],
    "code": "import { useState, useEffect } from \"react\";\nimport { fetchAnimals } from \"zoo-api\";\n\nexport default function App() {\n  const [animals, setAnimals] = useState([]);\n  const [isLoading, setIsLoading] = useState(true);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    fetchAnimals()\n      .then((data) => setAnimals(data))\n      .catch(() => setError(\"Không gọi được sở thú 😿\"))\n      .finally(() => setIsLoading(false));\n  }, []);\n\n  if (isLoading) return <p>⏳ Đang tải...</p>;\n  if (error) return <p className=\"error\">{error}</p>;\n  if (animals.length === 0) return <p>🍃 Sở thú đang trống</p>;\n\n  return (\n    <ul className=\"list\">\n      {animals.map((a) => (\n        <li key={a.id}>\n          <img src={a.img} width=\"32\" /> {a.name}\n        </li>\n      ))}\n    </ul>\n  );\n}\n",
    "wrong": null
  },
  {
    "id": "2.5c",
    "file": "2-5c.jsx",
    "part": "2",
    "title": "Thêm: gọi API thật (cần mạng)",
    "short": "API thật: ảnh cún",
    "desc": "API miễn phí <code>dog.ceo</code> trả về ảnh cún ngẫu nhiên. Mảng phụ thuộc <code>[turn]</code>: mỗi lần <code>turn</code> đổi thì gọi API lần nữa.",
    "tries": [
      "Đổi địa chỉ thành <code>https://dog.ceo/api/breed/husky/images/random</code> để chỉ lấy chó husky."
    ],
    "code": "import { useState, useEffect } from \"react\";\n\n// API THẬT, miễn phí: dog.ceo — cần có mạng\nexport default function App() {\n  const [photo, setPhoto] = useState(null);\n  const [turn, setTurn] = useState(0);\n\n  useEffect(() => {\n    fetch(\"https://dog.ceo/api/breeds/image/random\")\n      .then((res) => res.json())\n      .then((data) => setPhoto(data.message));\n  }, [turn]); // turn đổi → gọi API lần nữa\n\n  return (\n    <div className=\"card\">\n      {photo ? <img src={photo} height=\"200\" /> : <p>⏳ Đang tìm...</p>}\n      <button className=\"btn\" onClick={() => setTurn(turn + 1)}>\n        🐶 Cún khác\n      </button>\n    </div>\n  );\n}\n",
    "wrong": null
  },
  {
    "id": "2.6",
    "file": "2-6.jsx",
    "wrong": "import { useState, useEffect } from \"react\";\n\nfunction Rooster() {\n  const [crows, setCrows] = useState(0);\n\n  useEffect(() => {\n    setInterval(() => {\n      console.log(\"🐓 Ò ó o!\");\n      setCrows((c) => c + 1);\n    }, 2000);\n    // ❌ không return hàm dọn dẹp\n  }, []);\n\n  return <p><img src=\"img/rooster.png\" width=\"56\" /> Gáy {crows} lần</p>;\n}\n\nexport default function App() {\n  const [isOpen, setIsOpen] = useState(true);\n  return (\n    <div className=\"card\">\n      <button className=\"btn\" onClick={() => setIsOpen(!isOpen)}>\n        {isOpen ? \"Đóng chuồng gà\" : \"Mở chuồng gà\"}\n      </button>\n      {isOpen && <Rooster />}\n    </div>\n  );\n}\n",
    "part": "2",
    "title": "Dọn dẹp (cleanup): chú gà gáy",
    "short": "Dọn dẹp",
    "desc": "Hàm <code>return</code> trong useEffect chạy khi component <b>biến mất</b>: dùng để huỷ hẹn giờ, huỷ lắng nghe sự kiện.",
    "tries": [
      "Đổi 2000 thành 1000: gà gáy nhanh gấp đôi.",
      "Đóng chuồng rồi xem Console: gà còn gáy không?"
    ],
    "wrongNote": "Không dọn dẹp: bấm <b>Đóng chuồng gà</b> rồi xem Console — gà đã biến mất mà vẫn gáy mãi. Mở/đóng vài lần là có nhiều \"con gà ma\" gáy cùng lúc.",
    "shot": [
      [
        "wait",
        4300
      ]
    ],
    "wrongShot": [
      [
        "wait",
        2200
      ],
      [
        "click",
        "button",
        1
      ],
      [
        "wait",
        4300
      ]
    ],
    "code": "import { useState, useEffect } from \"react\";\n\nfunction Rooster() {\n  const [crows, setCrows] = useState(0);\n\n  useEffect(() => {\n    const timer = setInterval(() => {\n      console.log(\"🐓 Ò ó o!\");\n      setCrows((c) => c + 1);\n    }, 2000);\n    return () => clearInterval(timer); // ✅ dọn dẹp\n  }, []);\n\n  return <p><img src=\"img/rooster.png\" width=\"56\" /> Gáy {crows} lần</p>;\n}\n\nexport default function App() {\n  const [isOpen, setIsOpen] = useState(true);\n  return (\n    <div className=\"card\">\n      <button className=\"btn\" onClick={() => setIsOpen(!isOpen)}>\n        {isOpen ? \"Đóng chuồng gà\" : \"Mở chuồng gà\"}\n      </button>\n      {isOpen && <Rooster />}\n    </div>\n  );\n}\n"
  },
  {
    "id": "2.7",
    "file": "2-7.jsx",
    "part": "2",
    "title": "Custom hook: tách logic để dùng lại",
    "short": "Custom hook",
    "desc": "Logic giống nhau ở nhiều component → tách ra hàm <code>useXxx</code>. Mỗi component dùng hook có <b>state riêng</b>: hook chia sẻ cách làm, không chia sẻ dữ liệu.",
    "tries": [
      "Thêm <code>decrease</code> vào useCounter và nút bớt tim.",
      "Cho useCounter nhận giá trị ban đầu: <code>useCounter(10)</code>."
    ],
    "shot": [
      [
        "click",
        "button:nth-of-type(1)",
        2
      ],
      [
        "click",
        "button:nth-of-type(3)",
        1
      ]
    ],
    "code": "import { useState } from \"react\";\n\n// Custom hook: hàm tên bắt đầu bằng \"use\", bên trong dùng hook\nfunction useCounter() {\n  const [count, setCount] = useState(0);\n  const increase = () => setCount((c) => c + 1);\n  return { count, increase };\n}\n\nfunction LikeButton({ img, name }) {\n  const { count, increase } = useCounter();\n  return (\n    <button className=\"btn like\" onClick={increase}>\n      <img src={img} width=\"28\" /> {name} ❤️ {count}\n    </button>\n  );\n}\n\nexport default function App() {\n  return (\n    <div className=\"row\">\n      <LikeButton img=\"img/cat-face.png\" name=\"Mèo\" />\n      <LikeButton img=\"img/dog-face.png\" name=\"Chó\" />\n      <LikeButton img=\"img/panda.png\" name=\"Gấu trúc\" />\n    </div>\n  );\n}\n",
    "wrong": null
  },
  {
    "id": "T2",
    "file": "T2.jsx",
    "wrong": "import { useState, useEffect } from \"react\";\nimport { fetchAnimals } from \"zoo-api\";\n\nfunction useAnimals() {\n  const [animals, setAnimals] = useState([]);\n  const [isLoading, setIsLoading] = useState(true);\n  const [error, setError] = useState(null);\n  const [turn, setTurn] = useState(0);\n\n  useEffect(() => {\n    setIsLoading(true);\n    setError(null);\n    fetchAnimals()\n      .then((data) => setAnimals(data))\n      .catch(() => setError(\"Không gọi được sở thú 😿\"))\n      .finally(() => setIsLoading(false));\n  }, [turn]);\n\n  const reload = () => setTurn((t) => t + 1);\n  return { animals, isLoading, error, reload };\n}\n\nexport default function App() {\n  const { animals, isLoading, error, reload } = useAnimals();\n\n  if (isLoading) return <p>⏳ Đang tải...</p>;\n  if (error) return <p className=\"error\">{error} <button className=\"btn\" onClick={reload}>Tải lại</button></p>;\n  if (animals.length === 0) return <p>🍃 Sở thú đang trống</p>;\n  return (\n    <ul className=\"list\">\n      {animals.map((a) => <li key={a.id}><img src={a.img} width=\"32\" /> {a.name}</li>)}\n    </ul>\n  );\n}\n",
    "solution": true,
    "part": "2",
    "title": "Thực hành Phần 2: custom hook useAnimals()",
    "short": "Thực hành: useAnimals()",
    "api": true,
    "desc": "Tách phần gọi API ra custom hook. Dùng lại: useEffect (2.5), 3 trạng thái (2.5b), custom hook (2.7).",
    "tries": [
      "Dùng <code>useAnimals()</code> ở một component thứ hai đếm số con: <code>Có {animals.length} con</code>."
    ],
    "wrongNote": "Đây là lời giải tham khảo — tự làm trước rồi mới xem nhé!",
    "code": "import { useState, useEffect } from \"react\";\nimport { fetchAnimals } from \"zoo-api\";\n\n// ✍️ THỰC HÀNH: tách phần gọi API thành custom hook useAnimals()\n// 1. Viết function useAnimals() trả về { animals, isLoading, error }\n// 2. App chỉ còn: const { animals, isLoading, error } = useAnimals();\n// 3. Đổi \"zoo-api trả về\" trên thanh công cụ để thử đủ 3 trạng thái\n// 4. (Nâng cao) Thêm nút \"Tải lại\" gọi API lần nữa\n\nexport default function App() {\n  const [animals, setAnimals] = useState([]);\n  const [isLoading, setIsLoading] = useState(true);\n  const [error, setError] = useState(null);\n\n  useEffect(() => {\n    fetchAnimals()\n      .then((data) => setAnimals(data))\n      .catch(() => setError(\"Không gọi được sở thú 😿\"))\n      .finally(() => setIsLoading(false));\n  }, []);\n\n  if (isLoading) return <p>⏳ Đang tải...</p>;\n  if (error) return <p className=\"error\">{error}</p>;\n  if (animals.length === 0) return <p>🍃 Sở thú đang trống</p>;\n  return (\n    <ul className=\"list\">\n      {animals.map((a) => <li key={a.id}><img src={a.img} width=\"32\" /> {a.name}</li>)}\n    </ul>\n  );\n}\n"
  },
  {
    "id": "3.1",
    "file": "3-1.jsx",
    "part": "3",
    "title": "Routing: chuyển trang không tải lại",
    "short": "Routing",
    "desc": "Mỗi đường dẫn hiện một trang. Dùng <code>Link</code> thay cho thẻ <code>&lt;a&gt;</code> để chuyển trang mà không tải lại. Nhìn thanh địa chỉ khi bấm.",
    "tries": [
      "Thêm trang <code>/ve</code> hiện giá vé: <code>Người lớn 50.000 ₫</code>.",
      "Thêm <code>&lt;Route path=\"*\" ...&gt;</code> hiện <code>Không tìm thấy trang</code>."
    ],
    "shot": [
      [
        "click",
        "nav a:nth-of-type(2)",
        1
      ]
    ],
    "code": "import { BrowserRouter, Routes, Route, Link } from \"react-router\";\n\nfunction Home() {\n  return <h2>🏡 Chào mừng đến sở thú!</h2>;\n}\n\nfunction OpenHours() {\n  return <h2>⏰ Mở cửa 7:00 – 18:00 mỗi ngày</h2>;\n}\n\nexport default function App() {\n  return (\n    <BrowserRouter>\n      <nav className=\"nav\">\n        <Link to=\"/\">Trang chủ</Link>\n        <Link to=\"/gio-mo-cua\">Giờ mở cửa</Link>\n      </nav>\n      <Routes>\n        <Route path=\"/\" element={<Home />} />\n        <Route path=\"/gio-mo-cua\" element={<OpenHours />} />\n      </Routes>\n    </BrowserRouter>\n  );\n}\n",
    "wrong": null
  },
  {
    "id": "3.2",
    "file": "3-2.jsx",
    "part": "3",
    "title": "Đường dẫn có tham số: trang chi tiết con vật",
    "short": "useParams",
    "desc": "<code>/animals/:id</code> — phần <code>:id</code> thay đổi theo từng con. Đọc bằng <code>useParams()</code>; giá trị luôn là <b>chuỗi</b> nên phải đổi sang số.",
    "tries": [
      "Bấm <b>Số 99?</b>: trang xử lý ra sao?",
      "Thêm con thứ tư (<code>img/elephant.png</code>, Voi, <code>Động vật trên cạn lớn nhất</code>)."
    ],
    "shot": [
      [
        "click",
        "nav a:nth-of-type(1)",
        1
      ]
    ],
    "code": "import { BrowserRouter, Routes, Route, Link, useParams } from \"react-router\";\n\nconst ANIMALS = [\n  { id: 1, name: \"Gấu trúc\", img: \"img/panda.png\", fact: \"Ăn khoảng 12–38 kg tre mỗi ngày\" },\n  { id: 2, name: \"Hổ\", img: \"img/tiger.png\", fact: \"Bộ vằn của mỗi con hổ là duy nhất\" },\n  { id: 3, name: \"Cú mèo\", img: \"img/owl.png\", fact: \"Xoay đầu được khoảng 270 độ\" },\n];\n\nfunction AnimalDetail() {\n  const { id } = useParams(); // id là chuỗi: \"1\", \"2\"...\n  const animal = ANIMALS.find((a) => a.id === Number(id));\n  if (!animal) return <p>Không tìm thấy con vật số {id}</p>;\n  return (\n    <div className=\"card\">\n      <img src={animal.img} width=\"80\" />\n      <h3>{animal.name}</h3>\n      <p>💡 {animal.fact}</p>\n    </div>\n  );\n}\n\nexport default function App() {\n  return (\n    <BrowserRouter>\n      <nav className=\"nav\">\n        {ANIMALS.map((a) => (\n          <Link key={a.id} to={`/animals/${a.id}`}>{a.name}</Link>\n        ))}\n        <Link to=\"/animals/99\">Số 99?</Link>\n      </nav>\n      <Routes>\n        <Route path=\"/\" element={<p>👆 Chọn một con vật</p>} />\n        <Route path=\"/animals/:id\" element={<AnimalDetail />} />\n      </Routes>\n    </BrowserRouter>\n  );\n}\n",
    "wrong": null
  },
  {
    "id": "3.3",
    "file": "3-3.jsx",
    "wrong": "import { useState } from \"react\";\n\nexport default function App() {\n  const [name, setName] = useState(\"\");\n  const [message, setMessage] = useState(\"\");\n\n  function handleSubmit(e) {\n    // ❌ quên e.preventDefault() → trang bị TẢI LẠI\n    setMessage(`🎉 Bạn đã nhận nuôi bé ${name}`);\n  }\n\n  return (\n    <form className=\"card\" onSubmit={handleSubmit}>\n      <img src=\"img/chick.png\" width=\"64\" />\n      <input value={name} placeholder=\"Đặt tên cho gà con\"\n        onChange={(e) => setName(e.target.value)} />\n      <button>Nhận nuôi</button>\n      <p>{message}</p>\n    </form>\n  );\n}\n",
    "part": "3",
    "title": "Form: nhận nuôi gà con",
    "short": "Form",
    "desc": "Ô nhập gắn với state (<code>value</code> + <code>onChange</code>) gọi là <b>controlled input</b>. Khi gửi form, gọi <code>e.preventDefault()</code> để trang không tải lại.",
    "tries": [
      "Thêm ô chọn loài bằng <code>&lt;select&gt;</code>: 🐱 Mèo, 🐶 Chó, 🐥 Gà con (thêm một state nữa).",
      "Gửi xong thì xoá trắng ô tên."
    ],
    "wrongNote": "Quên <code>e.preventDefault()</code> → gõ tên rồi bấm <b>Nhận nuôi</b>: trình duyệt gửi form và <b>tải lại cả trang</b>, mọi thứ vừa nhập biến mất.",
    "shot": [
      [
        "fill",
        "input",
        "Bông"
      ],
      [
        "click",
        "button",
        1
      ]
    ],
    "code": "import { useState } from \"react\";\n\nexport default function App() {\n  const [name, setName] = useState(\"\");\n  const [message, setMessage] = useState(\"\");\n\n  function handleSubmit(e) {\n    e.preventDefault(); // chặn trình duyệt tải lại trang\n    if (name.trim() === \"\") {\n      setMessage(\"⚠️ Bé cần có tên nha!\");\n      return;\n    }\n    setMessage(`🎉 Bạn đã nhận nuôi bé ${name}`);\n  }\n\n  return (\n    <form className=\"card\" onSubmit={handleSubmit}>\n      <img src=\"img/chick.png\" width=\"64\" />\n      <input value={name} placeholder=\"Đặt tên cho gà con\"\n        onChange={(e) => setName(e.target.value)} />\n      <button>Nhận nuôi</button>\n      <p>{message}</p>\n    </form>\n  );\n}\n"
  },
  {
    "id": "3.4",
    "file": "3-4.jsx",
    "part": "3",
    "title": "Đưa state lên cha: giỏ hàng trái cây",
    "short": "Đưa state lên cha",
    "desc": "Hai component con cần dùng chung dữ liệu → đặt state ở <b>cha</b>, truyền giá trị xuống bằng props và truyền <b>hàm</b> để con báo ngược lên.",
    "tries": [
      "Thêm nút <code>Xoá giỏ</code> nằm trong Header."
    ],
    "shot": [
      [
        "click",
        "button:nth-of-type(1)",
        2
      ],
      [
        "click",
        "button:nth-of-type(3)",
        1
      ]
    ],
    "code": "import { useState } from \"react\";\n\nfunction Header({ count }) {\n  return <h3>🧺 Giỏ hàng: {count} quả</h3>;\n}\n\nfunction FruitButton({ name, onAdd }) {\n  return <button className=\"btn\" onClick={onAdd}>+ {name}</button>;\n}\n\nexport default function App() {\n  const [count, setCount] = useState(0); // state đặt ở CHA\n  const handleAdd = () => setCount((c) => c + 1);\n\n  return (\n    <div className=\"card\">\n      <Header count={count} />\n      <div>\n        <FruitButton name=\"🍎 Táo\" onAdd={handleAdd} />\n        <FruitButton name=\"🍌 Chuối\" onAdd={handleAdd} />\n        <FruitButton name=\"🥭 Xoài\" onAdd={handleAdd} />\n      </div>\n    </div>\n  );\n}\n",
    "wrong": null
  },
  {
    "id": "3.5",
    "file": "3-5.jsx",
    "part": "3",
    "title": "Context: sở thú ngày và đêm",
    "short": "Context",
    "desc": "Nhiều component ở nhiều cấp cần cùng dữ liệu → <code>Provider</code> phát, component nào cần thì <code>useContext</code> để lấy. <code>Zoo</code> không nhận props nhưng các chuồng vẫn biết đang ngày hay đêm.",
    "tries": [
      "Thêm chuồng Hổ (<code>img/tiger.png</code>): ngày <code>Nằm nghỉ trong bóng râm</code>, đêm <code>Đi săn</code>."
    ],
    "shot": [
      [
        "click",
        "button",
        1
      ]
    ],
    "code": "import { createContext, useContext, useState } from \"react\";\n\nconst TimeContext = createContext(\"day\");\n\nfunction Cage({ img, name, day, night }) {\n  const time = useContext(TimeContext); // lấy thẳng, không cần props\n  return (\n    <div className={`card ${time}`}>\n      <img src={img} width=\"56\" />\n      <b>{name}</b>\n      <p>{time === \"day\" ? day : night}</p>\n    </div>\n  );\n}\n\nfunction Zoo() {\n  return (\n    <div className=\"row\">\n      <Cage img=\"img/rooster.png\" name=\"Gà trống\" day=\"Đi kiếm ăn\" night=\"Ngủ trong chuồng 💤\" />\n      <Cage img=\"img/owl.png\" name=\"Cú mèo\" day=\"Ngủ trên cây 💤\" night=\"Đi săn chuột\" />\n    </div>\n  );\n}\n\nexport default function App() {\n  const [time, setTime] = useState(\"day\");\n  const toggle = () => setTime(time === \"day\" ? \"night\" : \"day\");\n  return (\n    <TimeContext.Provider value={time}>\n      <button className=\"btn\" onClick={toggle}>\n        {time === \"day\" ? \"🌙 Chuyển sang đêm\" : \"🌞 Chuyển sang ngày\"}\n      </button>\n      <Zoo />\n    </TimeContext.Provider>\n  );\n}\n",
    "wrong": null
  }
];
