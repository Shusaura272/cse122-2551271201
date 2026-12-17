# Bài 19: Trang địa danh "Mũi Né – Huyền bí và quyến rũ"

Bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy lợi (TLU).

## Mục tiêu & Đặc tả kỹ thuật

- Bố cục CSS Grid 2 cột (`300px 1fr`) hiển thị ảnh `images/muine.jpg` bên trái.
- Tiêu đề vàng `#C9A227` kết hợp `text-shadow` kép tạo chiều sâu.
- Khung nội dung viền nét đứt `2px dashed #E07B00`, 2 địa danh in đậm đỏ `#C62828`.
- Responsive, Dark Mode tự động, `prefers-reduced-motion` và JS tương tác địa danh.

## Cấu trúc thư mục

```text
ex19/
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

Sau đó mở trình duyệt tại `http://localhost:3000/ex19/` hoặc mở trực tiếp tệp `ex19/index.html` bằng VS Code Live Server.

## Tác giả

- **Họ và tên:** Vũ Minh Phương
- **MSSV:** `2551271201`
- **Email:** 2551271201@e.tlu.edu.vn
- **Repository:** https://github.com/Shusaura272/cse122-2551271201
- **Demo trực tuyến:** https://shusaura272.github.io/cse122-2551271201/ex19/

## Ảnh chụp giao diện

![Bài 19: Trang địa danh "Mũi Né – Huyền bí và quyến rũ"](../docs/ex19-preview.png)

## Kiểm thử & Xác minh

- [x] Giao diện khớp đặc tả màu sắc, bố cục và kích thước của đề bài.
- [x] Responsive ổn định trên màn hình di động (`375px`), không tràn ngang.
- [x] Hỗ trợ Dark Mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.
- [x] Đầy đủ thẻ ngữ nghĩa (`<h1>`, ARIA, `alt`), sạch lỗi cú pháp CSS/JS.

> **Cập nhật đối chiếu đặc tả (17/12/2026):** Đã rà soát toàn bộ tên tệp, tên lớp/ID, bảng màu và khả năng tương thích trình duyệt.
