# Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

Bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy lợi (TLU).

## Mục tiêu & Đặc tả kỹ thuật

- Bootstrap `6.0.0-alpha.2`, khung toàn màn hình `.container-fluid > .row.g-0.min-vh-100`.
- Sidebar cố định `230px` (`.bg-inverse`), menu dọc và khu vực chính `main.col.p-7`.
- 4 thẻ KPI `md:col-3` kèm thanh tiến độ `.progress` cao `6px` có thuộc tính ARIA.
- Khối Tiến độ theo chương dùng `.list-group-flush` và JS chuyển mục menu Sidebar.

## Cấu trúc thư mục

```text
ex30/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/Shusaura272/cse122-2551271201.git
cd cse122-2551271201
npm start
```

Sau đó mở trình duyệt tại `http://localhost:3000/ex30/` hoặc mở trực tiếp tệp `ex30/index.html` bằng VS Code Live Server.

## Tác giả

- **Họ và tên:** Vũ Minh Phương
- **MSSV:** `2551271201`
- **Email:** 2551271201@e.tlu.edu.vn
- **Repository:** https://github.com/Shusaura272/cse122-2551271201
- **Demo trực tuyến:** https://shusaura272.github.io/cse122-2551271201/ex30/

## Ảnh chụp giao diện

![Bài 30: Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)](../docs/ex30-preview.png)

## Kiểm thử & Xác minh

- [x] Giao diện khớp đặc tả màu sắc, bố cục và kích thước của đề bài.
- [x] Responsive ổn định trên màn hình di động (`375px`), không tràn ngang.
- [x] Hỗ trợ Dark Mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.
- [x] Đầy đủ thẻ ngữ nghĩa (`<h1>`, ARIA, `alt`), sạch lỗi cú pháp CSS/JS.

> **Cập nhật đối chiếu đặc tả (17/12/2026):** Đã rà soát toàn bộ tên tệp, tên lớp/ID, bảng màu và khả năng tương thích trình duyệt.
