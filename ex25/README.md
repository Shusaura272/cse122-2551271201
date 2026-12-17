# Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 6)

Bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy lợi (TLU).

## Mục tiêu & Đặc tả kỹ thuật

- Sử dụng Bootstrap `6.0.0-alpha.2` nạp qua CDN (`type="module"` cho JS).
- Navbar `lg:navbar-expand` kết hợp `<dialog class="drawer">` trên màn hình nhỏ.
- Hero banner kèm lưới 3 thẻ địa danh `.row.g-7` + `md:col-4`, ảnh cao `180px`.
- Dark Mode, `prefers-reduced-motion` và JS đồng bộ liên kết active / đóng drawer.

## Cấu trúc thư mục

```text
ex25/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/Shusaura272/cse122-2551271201.git
cd cse122-2551271201
npm start
```

Sau đó mở trình duyệt tại `http://localhost:3000/ex25/` hoặc mở trực tiếp tệp `ex25/index.html` bằng VS Code Live Server.

## Tác giả

- **Họ và tên:** Vũ Minh Phương
- **MSSV:** `2551271201`
- **Email:** 2551271201@e.tlu.edu.vn
- **Repository:** https://github.com/Shusaura272/cse122-2551271201
- **Demo trực tuyến:** https://shusaura272.github.io/cse122-2551271201/ex25/

## Ảnh chụp giao diện

![Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 6)](../docs/ex25-preview.jpg)

## Kiểm thử & Xác minh

- [x] Giao diện khớp đặc tả màu sắc, bố cục và kích thước của đề bài.
- [x] Responsive ổn định trên màn hình di động (`375px`), không tràn ngang.
- [x] Hỗ trợ Dark Mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.
- [x] Đầy đủ thẻ ngữ nghĩa (`<h1>`, ARIA, `alt`), sạch lỗi cú pháp CSS/JS.

> **Cập nhật đối chiếu đặc tả (17/12/2026):** Đã rà soát toàn bộ tên tệp, tên lớp/ID, bảng màu và khả năng tương thích trình duyệt.
