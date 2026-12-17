# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

Bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy lợi (TLU).

## Mục tiêu & Đặc tả kỹ thuật

- Xử lý ngày bằng `new Date(year, monthIndex, day)` và `Intl.DateTimeFormat("vi-VN")`.
- Chặn reload form bằng `event.preventDefault()`, kiểm tra tính hợp lệ của ngày.
- Tách riêng `js/script.js`, ảnh nền `images/Nen.gif`, Responsive và Dark Mode.

## Cấu trúc thư mục

```text
ex12/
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

Mở trình duyệt tại `http://localhost:3000/ex12/` hoặc mở trực tiếp `ex12/index.html` bằng VS Code Live Server.

## Tác giả

- **Họ và tên:** Vũ Minh Phương
- **MSSV:** `2551271201`
- **Email:** 2551271201@e.tlu.edu.vn
- **Repository:** https://github.com/Shusaura272/cse122-2551271201
- **Demo trực tuyến:** https://shusaura272.github.io/cse122-2551271201/ex12/

## Ảnh chụp giao diện

![Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm](../docs/ex12-preview.png)

> **Cập nhật đối chiếu đặc tả (17/12/2026):** Đã rà soát toàn bộ tên tệp, tên lớp/ID, bảng màu và khả năng tương thích trình duyệt.
