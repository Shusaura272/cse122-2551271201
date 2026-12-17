# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

Bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy lợi (TLU).

## Mục tiêu & Đặc tả kỹ thuật

- Lưới CSS Grid 3 cột (`repeat(3, 1fr)`), Flexbox `flex: 1` cân bằng đáy 3 thẻ.
- Gói nổi bật `.plan.hot` viền `#4f46e5`, đổ bóng và nhấc cao `translateY(-10px)`.
- Responsive `≤ 768px` xếp 1 cột gọn gàng, hỗ trợ Dark Mode tự động.
- ES6 JavaScript cho phép tương tác chọn và làm nổi bật gói dịch vụ.

## Cấu trúc thư mục

```text
ex24/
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

Sau đó mở trình duyệt tại `http://localhost:3000/ex24/` hoặc mở trực tiếp tệp `ex24/index.html` bằng VS Code Live Server.

## Tác giả

- **Họ và tên:** Vũ Minh Phương
- **MSSV:** `2551271201`
- **Email:** 2551271201@e.tlu.edu.vn
- **Repository:** https://github.com/Shusaura272/cse122-2551271201
- **Demo trực tuyến:** https://shusaura272.github.io/cse122-2551271201/ex24/

## Ảnh chụp giao diện

![Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)](../docs/ex24-preview.jpg)

## Kiểm thử & Xác minh

- [x] Giao diện khớp đặc tả màu sắc, bố cục và kích thước của đề bài.
- [x] Responsive ổn định trên màn hình di động (`375px`), không tràn ngang.
- [x] Hỗ trợ Dark Mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.
- [x] Đầy đủ thẻ ngữ nghĩa (`<h1>`, ARIA, `alt`), sạch lỗi cú pháp CSS/JS.

> **Cập nhật đối chiếu đặc tả (17/12/2026):** Đã rà soát toàn bộ tên tệp, tên lớp/ID, bảng màu và khả năng tương thích trình duyệt.
