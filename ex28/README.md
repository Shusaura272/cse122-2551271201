# Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

Bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy lợi (TLU).

## Mục tiêu & Đặc tả kỹ thuật

- Bootstrap `6.0.0-alpha.2`, bộ trình chiếu `.carousel.carousel-overlay` (`data-bs-autoplay="true"`).
- 3 slide ảnh cao `360px` với hộp chú thích dựng bằng lớp tiện ích và `.carousel-overlay-controls`.
- Thanh chuyển 3 tab `.nav.nav-pills` căn giữa kết hợp `.tab-content` tự fade.
- ES6 JavaScript hỗ trợ chuyển tab bằng phím mũi tên theo chuẩn WAI-ARIA.

## Cấu trúc thư mục

```text
ex28/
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

Sau đó mở trình duyệt tại `http://localhost:3000/ex28/` hoặc mở trực tiếp tệp `ex28/index.html` bằng VS Code Live Server.

## Tác giả

- **Họ và tên:** Vũ Minh Phương
- **MSSV:** `2551271201`
- **Email:** 2551271201@e.tlu.edu.vn
- **Repository:** https://github.com/Shusaura272/cse122-2551271201
- **Demo trực tuyến:** https://shusaura272.github.io/cse122-2551271201/ex28/

## Ảnh chụp giao diện

![Bài 28: Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)](../docs/ex28-preview.jpg)

## Kiểm thử & Xác minh

- [x] Giao diện khớp đặc tả màu sắc, bố cục và kích thước của đề bài.
- [x] Responsive ổn định trên màn hình di động (`375px`), không tràn ngang.
- [x] Hỗ trợ Dark Mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.
- [x] Đầy đủ thẻ ngữ nghĩa (`<h1>`, ARIA, `alt`), sạch lỗi cú pháp CSS/JS.
