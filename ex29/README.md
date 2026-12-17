# Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

Bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy lợi (TLU).

## Mục tiêu & Đặc tả kỹ thuật

- Bootstrap `6.0.0-alpha.2`, bảng dữ liệu `.table-responsive` với `table-striped table-hover`.
- Đầu bảng tối `<thead data-bs-theme="dark">` và huy hiệu `.badge.theme-success` / `theme-warning`.
- Huy hiệu học kỳ `.badge.badge-lg.theme-primary` trên thanh tiêu đề.
- Thanh phân trang `.pagination` tương tác chuyển trạng thái `.active` bằng ES Module.

## Cấu trúc thư mục

```text
ex29/
├── index.html
├── css/
│   └── style.css
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/Shusaura272/cse122-2551271201.git
cd cse122-2551271201
npm start
```

Sau đó mở trình duyệt tại `http://localhost:3000/ex29/` hoặc mở trực tiếp tệp `ex29/index.html` bằng VS Code Live Server.

## Tác giả

- **Họ và tên:** Vũ Minh Phương
- **MSSV:** `2551271201`
- **Email:** 2551271201@e.tlu.edu.vn
- **Repository:** https://github.com/Shusaura272/cse122-2551271201
- **Demo trực tuyến:** https://shusaura272.github.io/cse122-2551271201/ex29/

## Ảnh chụp giao diện

![Bài 29: Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)](../docs/ex29-preview.png)

## Kiểm thử & Xác minh

- [x] Giao diện khớp đặc tả màu sắc, bố cục và kích thước của đề bài.
- [x] Responsive ổn định trên màn hình di động (`375px`), không tràn ngang.
- [x] Hỗ trợ Dark Mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.
- [x] Đầy đủ thẻ ngữ nghĩa (`<h1>`, ARIA, `alt`), sạch lỗi cú pháp CSS/JS.

> **Cập nhật đối chiếu đặc tả (17/12/2026):** Đã rà soát toàn bộ tên tệp, tên lớp/ID, bảng màu và khả năng tương thích trình duyệt.
