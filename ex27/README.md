# Bài 27: Trang sản phẩm du lịch với Card, Dialog & Accordion (Bootstrap 6)

Bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** — Trường Đại học Thủy lợi (TLU).

## Mục tiêu & Đặc tả kỹ thuật

- Bootstrap `6.0.0-alpha.2`, lưới responsive `sm:col-6 lg:col-4` với 3 thẻ địa danh.
- Ảnh `.card-img-top` cao `175px` (`object-fit: cover`) và nút `btn-solid theme-danger`.
- Hộp thoại `<dialog class="dialog" id="md">` cập nhật động qua sự kiện `show.bs.dialog`.
- Accordion độc quyền dựng trên `<details class="accordion-item" name="ac">` không cần JS.

## Cấu trúc thư mục

```text
ex27/
├── index.html
├── css/
│   └── style.css
├── images/
└── README.md
```

## Cài đặt & Chạy thử

```bash
git clone https://github.com/Shusaura272/cse122-2551271201.git
cd cse122-2551271201
npm start
```

Sau đó mở trình duyệt tại `http://localhost:3000/ex27/` hoặc mở trực tiếp tệp `ex27/index.html` bằng VS Code Live Server.

## Tác giả

- **Họ và tên:** Vũ Minh Phương
- **MSSV:** `2551271201`
- **Email:** 2551271201@e.tlu.edu.vn
- **Repository:** https://github.com/Shusaura272/cse122-2551271201
- **Demo trực tuyến:** https://shusaura272.github.io/cse122-2551271201/ex27/

## Ảnh chụp giao diện

![Bài 27: Trang sản phẩm du lịch với Card, Dialog & Accordion (Bootstrap 6)](../docs/ex27-preview.jpg)

## Kiểm thử & Xác minh

- [x] Giao diện khớp đặc tả màu sắc, bố cục và kích thước của đề bài.
- [x] Responsive ổn định trên màn hình di động (`375px`), không tràn ngang.
- [x] Hỗ trợ Dark Mode (`prefers-color-scheme: dark`) và `prefers-reduced-motion`.
- [x] Đầy đủ thẻ ngữ nghĩa (`<h1>`, ARIA, `alt`), sạch lỗi cú pháp CSS/JS.

> **Cập nhật đối chiếu đặc tả (17/12/2026):** Đã rà soát toàn bộ tên tệp, tên lớp/ID, bảng màu và khả năng tương thích trình duyệt.
