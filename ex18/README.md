# Bài 18: Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột

Bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy lợi (TLU).

## Mục tiêu & Đặc tả kỹ thuật

- Bố cục CSS Grid 2 cột (`2fr 1fr`), tiêu đề 2 dòng màu cam `#E65100`.
- Chữ cái đầu Drop Cap `3rem`, ảnh `images/Diendien.jpg` bo góc `8px`.
- Hộp `<aside>` viền xanh lá với danh sách 7 món ăn chia 2 cột (`columns: 2`).
- Responsive mobile, Dark Mode tự động, `prefers-reduced-motion` và JS đánh dấu món ăn.

## Cấu trúc thư mục

```text
ex18/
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

Sau đó mở trình duyệt tại `http://localhost:3000/ex18/` hoặc mở trực tiếp tệp `ex18/index.html` bằng VS Code Live Server.

## Tác giả

- **Họ và tên:** Vũ Minh Phương
- **MSSV:** `2551271201`
- **Email:** 2551271201@e.tlu.edu.vn
- **Repository:** https://github.com/Shusaura272/cse122-2551271201
- **Demo trực tuyến:** https://shusaura272.github.io/cse122-2551271201/ex18/

## Ảnh chụp giao diện

![Bài 18: Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột](../docs/ex18-preview.jpg)

## Kiểm thử & Xác minh

- [x] Giao diện khớp đặc tả màu sắc, bố cục và kích thước của đề bài.
- [x] Responsive ổn định trên màn hình di động (`375px`), không tràn ngang.
- [x] Hỗ trợ Dark Mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.
- [x] Đầy đủ thẻ ngữ nghĩa (`<h1>`, ARIA, `alt`), sạch lỗi cú pháp CSS/JS.

> **Cập nhật đối chiếu đặc tả (17/12/2026):** Đã rà soát toàn bộ tên tệp, tên lớp/ID, bảng màu và khả năng tương thích trình duyệt.
