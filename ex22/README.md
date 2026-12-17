# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

Bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy lợi (TLU).

## Mục tiêu & Đặc tả kỹ thuật

- Tổ chức hệ biến màu `:root` và `body.dark-theme` chuyển màu mượt `0.3s`.
- Nút gạt pill `64×32px` có núm tròn trượt bằng `transform: translateX(32px)`.
- Lưu trạng thái người dùng vào `localStorage` và đồng bộ `prefers-color-scheme`.
- Hỗ trợ đầy đủ thuộc tính ARIA (`aria-pressed`, `aria-live`) và Responsive.

## Cấu trúc thư mục

```text
ex22/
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

Sau đó mở trình duyệt tại `http://localhost:3000/ex22/` hoặc mở trực tiếp tệp `ex22/index.html` bằng VS Code Live Server.

## Tác giả

- **Họ và tên:** Vũ Minh Phương
- **MSSV:** `2551271201`
- **Email:** 2551271201@e.tlu.edu.vn
- **Repository:** https://github.com/Shusaura272/cse122-2551271201
- **Demo trực tuyến:** https://shusaura272.github.io/cse122-2551271201/ex22/

## Ảnh chụp giao diện

![Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS](../docs/ex22-preview.png)

## Bảng biến màu

| Biến | Sáng (`:root`) | Tối (`body.toi`) |
|---|---|---|
| `--nen` | `#ffffff` | `#0f172a` |
| `--chu` | `#0f172a` | `#e2e8f0` |
| `--the` | `#f1f5f9` | `#1e293b` |
| `--vien` | `#e2e8f0` | `#334155` |
| `--nhan` | `#2563eb` | `#60a5fa` |

## Kiểm thử & Xác minh

- [x] Giao diện khớp đặc tả màu sắc, bố cục và kích thước của đề bài.
- [x] Responsive ổn định trên màn hình di động (`375px`), không tràn ngang.
- [x] Hỗ trợ Dark Mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.
- [x] Đầy đủ thẻ ngữ nghĩa (`<h1>`, ARIA, `alt`), sạch lỗi cú pháp CSS/JS.
