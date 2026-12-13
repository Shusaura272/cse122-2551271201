# cse122-2551271201 — Bài tập HTML5, CSS3 & JavaScript (CSE122 — TLU)

Bộ bài tập thực hành môn **Phát triển ứng dụng Web cơ bản (CSE122)** tại Trường Đại học Thủy lợi (TLU), tuân thủ chuẩn HTML5 ngữ nghĩa, tách riêng CSS (`css/style.css`), JavaScript (`js/script.js`), tổ chức tài nguyên ảnh trong `images/`, hỗ trợ Responsive và Dark Mode (`prefers-color-scheme: dark`).

## Cấu trúc thư mục

```text
cse122-2551271201/
├── ex01/
│   ├── index.html
│   └── css/style.css
├── ex02/
│   ├── index.html
│   ├── css/style.css
│   └── images/greatwall.jpg
├── ex03/
│   ├── index.html
│   ├── css/style.css
│   └── images/vinh-ha-long.jpg
├── ex04/
│   ├── index.html
│   ├── css/style.css
│   └── images/da-nang.jpg
├── ex05/
│   ├── index.html
│   ├── css/style.css
│   └── images/Rose.gif
├── ex06/
│   ├── index.html
│   ├── css/style.css
│   └── images/Bat.gif
├── ex07/
│   ├── index.html
│   ├── css/style.css
│   └── images/DoubleRich.jpg
├── ex08/
│   ├── index.html
│   ├── css/style.css
│   └── images/ (7 ảnh chuyên mục)
├── ex09/
│   ├── index.html
│   └── css/style.css
├── ex10/
│   ├── index.html
│   └── css/style.css
├── ex11/
│   ├── index.html
│   ├── css/style.css
│   └── images/
│       ├── 1-vinh-ha-long.jpg
│       ├── 2-son-doong.jpg
│       ├── 3-thac-ban-gioc.jpg
│       ├── 4-fansipan.jpg
│       ├── 5-mekong.jpg
│       └── 6-phong-nha.jpg
├── ex12/
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── images/Nen.gif
├── ex13/
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── images/ (00.gif–09.gif, haicham.gif)
├── ex14/
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── images/ (1-vinh-ha-long.jpg … 6-phong-nha.jpg)
├── ex15/
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── ex16/
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── ex17/
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── ex18/
│   ├── index.html
│   ├── css/style.css
│   └── images/Diendien.jpg
├── ex19/
│   ├── index.html
│   ├── css/style.css
│   └── images/muine.jpg
├── ex20/
│   ├── index.html
│   ├── css/style.css
│   ├── js/script.js
│   └── images/hoahong.gif
├── ex21/
│   ├── index.html
│   ├── css/style.css
│   └── images/ (LogoTT.gif, Nen_banner.jpg, Qcao01.gif, Qcao02.gif)
├── ex22/
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── ex23/
│   ├── index.html
│   ├── css/style.css
│   └── images/ (1-vinh-ha-long.jpg … 6-phong-nha.jpg)
├── ex24/
│   ├── index.html
│   └── css/style.css
├── ex25/
│   ├── index.html
│   ├── css/style.css
│   └── images/ (1-vinh-ha-long.jpg, 3-thac-ban-gioc.jpg, 4-fansipan.jpg)
├── ex26/
│   ├── index.html
│   ├── css/style.css
│   └── js/script.js
├── ex27/
│   ├── index.html
│   ├── css/style.css
│   └── images/ (2-son-doong.jpg, 5-mekong.jpg, 6-phong-nha.jpg)
├── ex28/
│   ├── index.html
│   ├── css/style.css
│   └── images/ (1-vinh-ha-long.jpg, 2-son-doong.jpg, 3-thac-ban-gioc.jpg)
├── ex29/
│   ├── index.html
│   └── css/style.css
├── ex30/
│   ├── index.html
│   └── css/style.css
├── docs/ (ảnh chụp minh họa giao diện)
├── .gitignore
├── package.json
└── README.md
```

## Installation & Usage (Cài đặt & Chạy thử)

### 1. Clone repository
```bash
git clone https://github.com/Shusaura272/cse122-2551271201.git
cd cse122-2551271201
```

### 2. Chạy cục bộ (Local)
- **Cách 1 (Mở trực tiếp):** Mở tệp `index.html` trong từng thư mục `ex01/` – `ex30/` bằng Chrome, Edge hoặc Firefox.
- **Cách 2 (VS Code Live Server):** Mở thư mục dự án bằng VS Code → chuột phải vào `exXX/index.html` → chọn **Open with Live Server**.
- **Cách 3 (Static server bằng Node.js / npm):**
  ```bash
  npm start
  ```
  *(hoặc `npx serve .`)* — Sau đó truy cập `http://localhost:3000/ex01/` (đổi `ex01` thành `ex02`…`ex30`).

### 3. Xem trực tuyến (GitHub Pages)
Xem từng bài trực tiếp qua cột **Demo trực tuyến** trong bảng dưới đây.

## Danh sách bài tập

| Thư mục | Chủ đề | Kỹ thuật nổi bật | Demo trực tuyến |
|---|---|---|---|
| `ex01` | Trang thơ "Bốn mùa" | Semantic HTML5, 640px card, full-bleed header, Flexbox, `<hr>`, responsive, Dark Mode | [Xem ex01](https://shusaura272.github.io/cse122-2551271201/ex01/) |
| `ex02` | Quảng cáo tour Trung Hoa | Linear gradient `#C9A227 → #A8861B`, `float: right` + clearfix, `figcaption`, `justify` | [Xem ex02](https://shusaura272.github.io/cse122-2551271201/ex02/) |
| `ex03` | Di sản Vịnh Hạ Long | Ocean gradient `#7ec8e3 → #0a5c8a`, lead box `#0b3d5c`, `3rem` Drop Cap `::first-letter` | [Xem ex03](https://shusaura272.github.io/cse122-2551271201/ex03/) |
| `ex04` | Thành phố Đà Nẵng | 2-line uppercase heading `#1565C0`, `280px` banner, red Drop Cap `#C62828`, right-aligned bar | [Xem ex04](https://shusaura272.github.io/cse122-2551271201/ex04/) |
| `ex05` | Công ty Hoa tươi Nhân Ái | 2-column Flexbox, `list-style: square / circle`, full-width badges, `images/Rose.gif` | [Xem ex05](https://shusaura272.github.io/cse122-2551271201/ex05/) |
| `ex06` | Các món ngon Hà Nội | Semantic `<table>` with `<caption>`, STT `60px`, zebra striping, `images/Bat.gif` | [Xem ex06](https://shusaura272.github.io/cse122-2551271201/ex06/) |
| `ex07` | Khuyến mãi Double Rich | Red/pink header bands, 2-column Grid with vertical divider, `images/DoubleRich.jpg` | [Xem ex07](https://shusaura272.github.io/cse122-2551271201/ex07/) |
| `ex08` | Trang tin "Ai? Cái gì? Ở đâu?" | Sticky sidebar nav, smooth anchor links, 140px `object-fit: cover` thumbnails | [Xem ex08](https://shusaura272.github.io/cse122-2551271201/ex08/) |
| `ex09` | Hồ sơ cá nhân (CV Online) | CSS Grid `280px 1fr`, pure CSS circle avatar, rounded skill chips | [Xem ex09](https://shusaura272.github.io/cse122-2551271201/ex09/) |
| `ex10` | Trang liên hệ (Form HTML) | `<form>`, `<fieldset>`, `<label>`, `input`/`select`/`textarea`/`checkbox`, focus ring | [Xem ex10](https://shusaura272.github.io/cse122-2551271201/ex10/) |
| `ex11` | Thư viện ảnh Việt Nam | Dark theme `#0f172a`, 3-col Grid `gap: 18px`, 170px uniform `figure`/`figcaption` | [Xem ex11](https://shusaura272.github.io/cse122-2551271201/ex11/) |
| `ex12` | Ứng dụng In lịch tờ theo Ngày – Tháng – Năm | `new Date(year, monthIndex, day)`, `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`, `event.preventDefault()`, date validation, Dark Mode | [Xem ex12](https://shusaura272.github.io/cse122-2551271201/ex12/) |
| `ex13` | Đồng hồ số điện tử thời gian thực | LED 7-segment GIFs (`00.gif`–`09.gif`, `haicham.gif`), `Math.floor(n / 10)` & `n % 10`, `setInterval`, asset preloading, Dark Mode | [Xem ex13](https://shusaura272.github.io/cse122-2551271201/ex13/) |
| `ex14` | 6 Kỳ quan thiên nhiên Việt Nam | Dynamic DOM card rendering from JS object array (`DocumentFragment`), 3-col CSS Grid, `150px` `object-fit: cover` + green bottom border, Dark Mode | [Xem ex14](https://shusaura272.github.io/cse122-2551271201/ex14/) |
| `ex15` | Ứng dụng Máy tính bỏ túi đơn giản | 4×5 CSS Grid (`span 2` for `0`), LCD `#022c22`/`#4ade80`, safe recursive-descent math parser (no `eval`), keyboard support, Dark Mode | [Xem ex15](https://shusaura272.github.io/cse122-2551271201/ex15/) |
| `ex16` | Ứng dụng Quản lý việc cần làm (To-do List) | State array CRUD (add/toggle/delete), `DocumentFragment` DOM rendering, live remaining counter, `localStorage` persistence, Dark Mode | [Xem ex16](https://shusaura272.github.io/cse122-2551271201/ex16/) |
| `ex17` | Kiểm tra dữ liệu biểu mẫu (Form Validation) | Client-side validation (`submit`, `input`, `blur`), RegExp email diagnostics, password match cross-check, green `#16a34a` / red `#dc2626` feedback, Dark Mode | [Xem ex17](https://shusaura272.github.io/cse122-2551271201/ex17/) |
| `ex18` | Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột | 2-col Grid (`2fr 1fr`), `p:first-of-type::first-letter` (`3rem` Drop Cap), `<aside>` with `columns: 2`, `images/Diendien.jpg`, Dark Mode | [Xem ex18](https://shusaura272.github.io/cse122-2551271201/ex18/) |
| `ex19` | Trang địa danh "Mũi Né – Huyền bí và quyến rũ" | 2-col Grid (`300px 1fr`), dual `text-shadow` gold title `#C9A227`, `2px dashed #E07B00` content box, highlighted places, `images/muine.jpg`, Dark Mode | [Xem ex19](https://shusaura272.github.io/cse122-2551271201/ex19/) |
| `ex20` | Phòng thí nghiệm hiệu ứng ảnh CSS3 & SVG Filter | 13 interactive effects (`filter`, `transform`, SVG `<filter>` Wave), metallic gold `background-clip: text`, `#1c2226` frame, `images/hoahong.gif` | [Xem ex20](https://shusaura272.github.io/cse122-2551271201/ex20/) |
| `ex21` | Bố cục cổng thông tin 4 vùng với CSS Grid Areas | `grid-template-areas` (`banner`, `menu`, `main`, `ads`), red gradient menu `#C62828 → #8E0000`, mobile 1-column collapse, Dark Mode | [Xem ex21](https://shusaura272.github.io/cse122-2551271201/ex21/) |
| `ex22` | Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS | `:root` & `.dark-theme` variables, `64×32px` pill toggle switch, smooth `transition`, `localStorage` + OS `prefers-color-scheme` sync | [Xem ex22](https://shusaura272.github.io/cse122-2551271201/ex22/) |
| `ex23` | Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom | 3-col Grid, `180px` `object-fit: cover`, `overflow: hidden`, `scale(1.12)` hover zoom, bottom `linear-gradient` overlay, Dark Mode | [Xem ex23](https://shusaura272.github.io/cse122-2551271201/ex23/) |
| `ex24` | Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table) | Pure CSS 3-col Grid (`repeat(3, 1fr)`), Flexbox `flex: 1` equal-height cards, `.plan.hot` (`#4f46e5`, `translateY(-10px)`), Responsive `≤ 768px`, Dark Mode | [Xem ex24](https://shusaura272.github.io/cse122-2551271201/ex24/) |
| `ex25` | Trang du lịch với Navbar & Grid (Bootstrap 6) | Bootstrap `6.0.0-alpha.2` (`type="module"`), `lg:navbar-expand` + `<dialog class="drawer">`, `row g-7` + `md:col-4`, `180px` equal-height cards | [Xem ex25](https://shusaura272.github.io/cse122-2551271201/ex25/) |
| `ex26` | Form đăng ký CLB Lập trình Web (Bootstrap 6) | Bootstrap 6 `.form-field`, `select.form-control`, `.radio`/`.check`, `data-bs-validate`, `btn-solid`, `.alert.theme-success` + JS validation | [Xem ex26](https://shusaura272.github.io/cse122-2551271201/ex26/) |
| `ex27` | Trang sản phẩm du lịch với Card, Dialog & Accordion | Bootstrap 6 `sm:col-6 lg:col-4`, `175px` `.card-img-top`, `<dialog class="dialog">` (`show.bs.dialog`), `<details name="ac">` Accordion | [Xem ex27](https://shusaura272.github.io/cse122-2551271201/ex27/) |
| `ex28` | Trình chiếu ảnh Carousel & Tabs (Bootstrap 6) | Bootstrap 6 `.carousel-overlay` (`data-bs-autoplay="true"`), utility caption overlay, `.carousel-overlay-controls`, `.nav-pills` + `.tab-content` | [Xem ex28](https://shusaura272.github.io/cse122-2551271201/ex28/) |
| `ex29` | Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6) | Bootstrap 6 `.table-responsive`, `<thead data-bs-theme="dark">`, `.badge.theme-*`, `.badge-lg`, `.pagination` + interactive ES module switcher | [Xem ex29](https://shusaura272.github.io/cse122-2551271201/ex29/) |
| `ex30` | Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6) | Bootstrap 6 `.container-fluid > .row.g-0.min-vh-100`, `230px` `.sidebar.bg-inverse`, 4× `md:col-3` KPI cards + `6px` `.progress`, `.list-group-flush` | [Xem ex30](https://shusaura272.github.io/cse122-2551271201/ex30/) |

### Bảng ánh xạ ảnh chuyên mục `ex08`
| Ảnh trong đề | Tệp trong `ex08/images/` |
|---|---|
| `traucau.jpg` | `betel-areca.jpg` |
| `comtrua.jpg` | `family-meal.jpg` |
| `Suc_khoe_03.jpg` | `nutrition.jpg` |
| `nosmoke.jpg` | `no-smoking.jpg` |
| `Am_thuc.jpg` | `cuisine.jpg` |
| `nhac_thieu_nhi.jpg` | `kids-music.jpg` |
| `Nhac_dan_ca.jpg` | `folk-music.jpg` |

## Ảnh chụp giao diện (Screenshots)

| Bài 12 — Lịch tờ bloc | Bài 13 — Đồng hồ LED |
|---|---|
| ![Bài 12 Preview](docs/ex12-preview.png) | ![Bài 13 Preview](docs/ex13-preview.png) |

| Bài 14 — 6 Kỳ quan Việt Nam | Bài 15 — Máy tính bỏ túi |
|---|---|
| ![Bài 14 Preview](docs/ex14-preview.jpg) | ![Bài 15 Preview](docs/ex15-preview.png) |

| Bài 16 — To-do List | Bài 17 — Form Validation |
|---|---|
| ![Bài 16 Preview](docs/ex16-preview.png) | ![Bài 17 Preview](docs/ex17-preview.jpg) |

| Bài 18 — Bông điên điển | Bài 19 — Mũi Né |
|---|---|
| ![Bài 18 Preview](docs/ex18-preview.jpg) | ![Bài 19 Preview](docs/ex19-preview.png) |

| Bài 20 — Phòng thí nghiệm Filter | Bài 21 — Cổng thông tin Grid Areas |
|---|---|
| ![Bài 20 Preview](docs/ex20-preview.png) | ![Bài 21 Preview](docs/ex21-preview.jpg) |

| Bài 22 — Chế độ Sáng / Tối | Bài 23 — Thư viện ảnh Hover Zoom |
|---|---|
| ![Bài 22 Preview](docs/ex22-preview.png) | ![Bài 23 Preview](docs/ex23-preview.jpg) |

| Bài 24 — Bảng giá dịch vụ 3 gói | Bài 25 — Trang du lịch Bootstrap 6 |
|---|---|
| ![Bài 24 Preview](docs/ex24-preview.jpg) | ![Bài 25 Preview](docs/ex25-preview.jpg) |

| Bài 26 — Form đăng ký CLB Bootstrap 6 | Bài 27 — Du lịch Card, Dialog & Accordion |
|---|---|
| ![Bài 26 Preview](docs/ex26-preview.jpg) | ![Bài 27 Preview](docs/ex27-preview.jpg) |

| Bài 28 — Trình chiếu ảnh Carousel & Tabs | Bài 29 — Bảng dữ liệu sinh viên & Phân trang |
|---|---|
| ![Bài 28 Preview](docs/ex28-preview.jpg) | ![Bài 29 Preview](docs/ex29-preview.png) |

| Bài 30 — Bảng điều khiển quản trị Admin Dashboard |
|---|
| ![Bài 30 Preview](docs/ex30-preview.png) |

## Tác giả & Liên hệ (Author & Contact)

- **Họ và tên:** Vũ Minh Phương
- **Mã sinh viên:** `2551271201`
- **Email:** 2551271201@e.tlu.edu.vn
- **Môn học:** CSE122 — Phát triển ứng dụng Web cơ bản (Trường Đại học Thủy lợi — TLU)
- **GitHub:** https://github.com/Shusaura272/cse122-2551271201
