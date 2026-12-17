# Bài 20: Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter

Bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy lợi (TLU).

## Mục tiêu & Đặc tả kỹ thuật

- 13 nút hiệu ứng ảnh CSS3 (`filter`, `transform`, `mask-image`) và SVG `<filter id="wave-filter">`.
- Chữ nghệ thuật ánh kim `Special For You` bằng `background-clip: text`.
- Khung tối `#1c2226` bo góc `12px`, nút trạng thái `.is-active` xanh `#0d6efd`.
- Điều khiển bằng ES6 JavaScript (`addEventListener`, hỗ trợ điều hướng bàn phím).

## Cấu trúc thư mục

```text
ex20/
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

Sau đó mở trình duyệt tại `http://localhost:3000/ex20/` hoặc mở trực tiếp tệp `ex20/index.html` bằng VS Code Live Server.

## Tác giả

- **Họ và tên:** Vũ Minh Phương
- **MSSV:** `2551271201`
- **Email:** 2551271201@e.tlu.edu.vn
- **Repository:** https://github.com/Shusaura272/cse122-2551271201
- **Demo trực tuyến:** https://shusaura272.github.io/cse122-2551271201/ex20/

## Ảnh chụp giao diện

![Bài 20: Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter](../docs/ex20-preview.png)

## Kiểm thử & Xác minh

- [x] Giao diện khớp đặc tả màu sắc, bố cục và kích thước của đề bài.
- [x] Responsive ổn định trên màn hình di động (`375px`), không tràn ngang.
- [x] Hỗ trợ Dark Mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.
- [x] Đầy đủ thẻ ngữ nghĩa (`<h1>`, ARIA, `alt`), sạch lỗi cú pháp CSS/JS.

> **Cập nhật đối chiếu đặc tả (17/12/2026):** Đã rà soát toàn bộ tên tệp, tên lớp/ID, bảng màu và khả năng tương thích trình duyệt.
