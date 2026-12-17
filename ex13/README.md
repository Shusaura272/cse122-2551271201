# Bài 13: Đồng hồ số điện tử thời gian thực

Bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy lợi (TLU).

## Mục tiêu & Đặc tả kỹ thuật

- Hiển thị giờ/phút/giây bằng bộ ảnh LED 7 đoạn (`00.gif`–`09.gif`, `haicham.gif`).
- Tách chữ số hàng chục/đơn vị bằng `Math.floor(n / 10)` và `n % 10`, cập nhật `setInterval`.
- Preload ảnh tránh nhấp nháy, hỗ trợ Responsive và Dark Mode.

## Cấu trúc thư mục

```text
ex13/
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

Mở trình duyệt tại `http://localhost:3000/ex13/` hoặc mở trực tiếp `ex13/index.html` bằng VS Code Live Server.

## Tác giả

- **Họ và tên:** Vũ Minh Phương
- **MSSV:** `2551271201`
- **Email:** 2551271201@e.tlu.edu.vn
- **Repository:** https://github.com/Shusaura272/cse122-2551271201
- **Demo trực tuyến:** https://shusaura272.github.io/cse122-2551271201/ex13/

## Ảnh chụp giao diện

![Bài 13: Đồng hồ số điện tử thời gian thực](../docs/ex13-preview.png)

> **Cập nhật đối chiếu đặc tả (17/12/2026):** Đã rà soát toàn bộ tên tệp, tên lớp/ID, bảng màu và khả năng tương thích trình duyệt.
