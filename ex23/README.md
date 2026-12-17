# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

Bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy lợi (TLU).

## Mục tiêu & Đặc tả kỹ thuật

- Lưới CSS Grid 3 cột (`repeat(3, 1fr)`) hiển thị 6 danh thắng Việt Nam.
- Ảnh cao đồng đều `180px` với `object-fit: cover` và `overflow: hidden`.
- Hiệu ứng phóng to `transform: scale(1.12)` kèm lớp phủ gradient đáy khi hover/focus.
- Responsive (3 → 2 → 1 cột), Dark Mode và JS điều hướng phím mũi tên.

## Cấu trúc thư mục

```text
ex23/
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

Sau đó mở trình duyệt tại `http://localhost:3000/ex23/` hoặc mở trực tiếp tệp `ex23/index.html` bằng VS Code Live Server.

## Tác giả

- **Họ và tên:** Vũ Minh Phương
- **MSSV:** `2551271201`
- **Email:** 2551271201@e.tlu.edu.vn
- **Repository:** https://github.com/Shusaura272/cse122-2551271201
- **Demo trực tuyến:** https://shusaura272.github.io/cse122-2551271201/ex23/

## Ảnh chụp giao diện

![Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom](../docs/ex23-preview.jpg)

## Kiểm thử & Xác minh

- [x] Giao diện khớp đặc tả màu sắc, bố cục và kích thước của đề bài.
- [x] Responsive ổn định trên màn hình di động (`375px`), không tràn ngang.
- [x] Hỗ trợ Dark Mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.
- [x] Đầy đủ thẻ ngữ nghĩa (`<h1>`, ARIA, `alt`), sạch lỗi cú pháp CSS/JS.

> **Cập nhật đối chiếu đặc tả (17/12/2026):** Đã rà soát toàn bộ tên tệp, tên lớp/ID, bảng màu và khả năng tương thích trình duyệt.
