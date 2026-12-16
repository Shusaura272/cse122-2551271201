# Bài 26: Form đăng ký CLB Lập trình Web (Bootstrap 6)

Bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy lợi (TLU).

## Mục tiêu & Đặc tả kỹ thuật

- Bootstrap `6.0.0-alpha.2`, thẻ `.club-card` rộng tối đa `720px` căn giữa.
- Dùng `.form-field`, `<select class="form-control">`, `input.radio`, `input.check` và `data-bs-validate`.
- Nút `btn-solid theme-secondary` / `theme-success` và hộp kết quả `.alert.theme-success`.
- Xử lý kiểm tra hợp lệ `checkValidity()` và in tóm tắt đăng ký bằng `js/script.js`.

## Cấu trúc thư mục

```text
ex26/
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

Sau đó mở trình duyệt tại `http://localhost:3000/ex26/` hoặc mở trực tiếp tệp `ex26/index.html` bằng VS Code Live Server.

## Tác giả

- **Họ và tên:** Vũ Minh Phương
- **MSSV:** `2551271201`
- **Email:** 2551271201@e.tlu.edu.vn
- **Repository:** https://github.com/Shusaura272/cse122-2551271201
- **Demo trực tuyến:** https://shusaura272.github.io/cse122-2551271201/ex26/

## Ảnh chụp giao diện

![Bài 26: Form đăng ký CLB Lập trình Web (Bootstrap 6)](../docs/ex26-preview.jpg)

## Kiểm thử & Xác minh

- [x] Giao diện khớp đặc tả màu sắc, bố cục và kích thước của đề bài.
- [x] Responsive ổn định trên màn hình di động (`375px`), không tràn ngang.
- [x] Hỗ trợ Dark Mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.
- [x] Đầy đủ thẻ ngữ nghĩa (`<h1>`, ARIA, `alt`), sạch lỗi cú pháp CSS/JS.
