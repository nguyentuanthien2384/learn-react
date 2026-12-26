# Sân chơi React · Buổi 2 (Sở thú & Vườn trái cây)

Trang web tĩnh đi kèm slide `Training - Buoi2-ReactJS.pptx`. Có 25 ví dụ React chạy ngay trên trình duyệt:
sửa code bên trái thì kết quả bên phải đổi theo. Phần lớn ví dụ có thêm **bản sai có chủ đích** để học viên
thấy lỗi thật trông như thế nào.

## Mở sân chơi

- **Cách nhanh nhất:** mở `index.html` bằng Chrome/Edge/Firefox (nhấp đúp). Chạy được **không cần mạng**, không
  cần cài gì: React, ReactDOM và Babel nằm sẵn trong `vendor/`.
- **Từ slide:** bấm nút cam "▶ Chạy thử …" trên slide. Link trỏ tới `buoi-2-react-playground/vi-du/<mã>.html`
  tính từ chỗ đặt file pptx, nên **thư mục này phải nằm cạnh file pptx** (cùng một thư mục cha).
- Mở thẳng một ví dụ: `index.html#2.5` (bản đúng) hoặc `index.html#2.5/sai` (bản sai).

Ví dụ duy nhất cần mạng: **2.5c** (gọi API thật `dog.ceo` lấy ảnh cún ngẫu nhiên).

## Dùng trên lớp

| Nút | Tác dụng |
|---|---|
| ✅ Bản đúng / 🙀 Thử bản sai | Đổi giữa code chuẩn và code lỗi có chủ đích |
| ▶ Chạy lại (Ctrl/Cmd + Enter) | Chạy lại từ đầu (code cũng tự chạy sau khi ngừng gõ ~0,7 giây) |
| ↺ Về code gốc | Bỏ hết chỗ đã sửa |
| zoo-api trả về | Chỉ hiện ở ví dụ gọi API: giả lập có dữ liệu / rỗng / lỗi mạng |

Khung **Console** bên dưới giống tab Console của DevTools, có thêm dòng 💡 giải thích lỗi bằng tiếng Việt.
Hai bài thực hành (T1, T2) dùng nút "💡 Xem lời giải" / "✍️ Đề bài".

Sân chơi dùng React 18.3 (bản UMD chạy offline). Mọi cú pháp trong buổi học giống hệt React 19.
`react-router` ở đây là bản mô phỏng gọn (BrowserRouter, Routes, Route, Link, NavLink, useParams,
useNavigate, useLocation), đủ cho các ví dụ Phần 3. Dự án thật thì cài `react-router` bản 7.

## Sửa hoặc thêm ví dụ

1. Code nằm ở `examples/<mã>.jsx`, bản sai là `<mã>.sai.jsx`, lời giải thực hành là `<mã>.giai.jsx`.
   Mỗi file có `export default function App()`.
2. Tiêu đề, mô tả, gợi ý "Thử thêm" nằm trong `examples/meta.json`.
3. Chạy `node tools/build.mjs` (Node 18 trở lên) để tạo lại `assets/examples.js` và các trang `vi-du/*.html`.

Ảnh dùng trong ví dụ đặt ở `img/`, gọi bằng đường dẫn `img/<tên>.png`.

## Bài tập về nhà: Sổ tay sở thú

`bai-tap-ve-nha/zooApi.js` là API giả cho dự án Vite thật của học viên:

```js
import { getAnimals, getAnimal, addAnimal } from "./zooApi";
// getAnimals() → Promise<Animal[]> (chờ khoảng 1 giây)
// getAnimal(id) → Promise<Animal | null>
// addAnimal({ name, img, home, food, fact }) → Promise<Animal>
```

Sửa `SIMULATE_ERROR = true` trong file để thử trạng thái lỗi. Chép thư mục `img/` vào `public/img/` của dự án
để ảnh hiện đúng.

## Đưa lên mạng (tuỳ chọn)

Thư mục này là trang tĩnh thuần, có thể đưa lên GitHub Pages, Netlify hoặc bất kỳ hosting tĩnh nào mà không cần
build. Lưu ý: link trong slide là link tương đối tới file trên máy; muốn link tới bản online thì sửa `PG_REL`
trong `deck-tools/buoi-2/build.py` rồi build lại slide.

## Giấy phép

| Thành phần | Nguồn | Giấy phép |
|---|---|---|
| Hình 3D (thư mục `img/`) | Microsoft Fluent Emoji, github.com/microsoft/fluentui-emoji | MIT (`img/LICENSE-fluent-emoji.txt`) |
| React 18.3.1, ReactDOM | npm `react`, `react-dom` | MIT (`vendor/`) |
| Babel Standalone 7 | npm `@babel/standalone` | MIT (`vendor/`) |
| Ảnh cún ví dụ 2.5c | dog.ceo/dog-api (tải trực tiếp khi chạy, không lưu trong thư mục) | API công khai, miễn phí |
