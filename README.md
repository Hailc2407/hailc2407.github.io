# Hai Canh LE: personal homepage

Source of [hailc2407.github.io](https://hailc2407.github.io): a single-page academic homepage in plain HTML, CSS and JavaScript (no build step), with interactive diagrams of my research on optimization, dynamical systems and mathematical modelling.

## Structure

```
index.html            page skeleton
content.js            all text on the site (edit this file)
assets/css/style.css  colours, fonts, layout
assets/js/main.js     rendering and interactions
assets/js/diagrams.js animated research diagrams
assets/img/           photo and favicon
assets/files/         CV (opened in the on-page viewer, downloadable from it)
assets/js/gate.js     hidden entrance to the study pages (Ctrl + Shift + L)
study/index.html      redirect to the study pages, which moved to the StudyToeic repo
notes/index.html      Notes: list of notes grouped by series (opened from the menu)
notes/<slug>/         one note per folder (index.html); notes/_template/ is the starting copy
notes/notes.css       extra styles for the Notes pages
notes/notes.js        menu, theme, note list and prev/next links for the Notes pages,
                      and the Activities list
research/, publications/ research themes, publication list, one page per paper
                      (drawn by assets/js/research.js from content.js)
cv/index.html         CV page: same script as the homepage, sections marked `cv: true`
activities/index.html Activities page (text in content.js → activities; photos in activities/img/)
```

## Hướng dẫn cập nhật

**Xem thử trên máy:**

```bash
cd ~/Downloads/Web && python3 -m http.server 8000
```

Sau đó mở http://localhost:8000.

**Sửa nội dung:** mọi chữ trên web nằm trong `content.js`.

| Muốn làm gì | Sửa ở đâu |
|---|---|
| Thêm tin mới | Thêm một dòng lên đầu `news.items`: `{ date: "Nov 2026", key: true, text: "..." }` |
| Thêm bài báo / dự án | Thêm một mục vào `research.items`. Thêm `links: [{ text: "Paper", url: "https://..." }]` để có nút link |
| Thêm Google Scholar, ORCID, GitHub, LinkedIn | Dán URL vào `profile.links` |
| Ghi các lần trượt/từ chối (Setbacks) | Thêm vào `setbacks`. Để trống thì mục tự ẩn |
| Ẩn hoặc hiện lại một mục | Thêm hoặc xoá tên mục trong `hiddenSections` (đang ẩn: honors, skills). Nhóm Leadership & Service trong `experience` đang ẩn bằng `hidden: true` |
| Đổi chữ trên 3 thẻ ở đầu trang | `hero.loop` |
| Đổi dải trích dẫn chạy ngang | `quotes` (hàng lớn) và `quotesSmall` (hàng nhỏ) |
| Viết bài Notes mới | Chép thư mục `notes/_template/` thành `notes/<ten-bai>/` và làm theo ghi chú ở đầu file `index.html`, rồi thêm một mục vào `notes.posts` (slug, series, part, title, date, summary). Công thức viết bằng `$...$` và `$$...$$` (KaTeX) |
| Thêm/đổi chuỗi bài | `notes.series`. Chuỗi chưa có bài thì không hiện |
| Thêm mục menu mở trang khác | `navLinks` |

Định dạng trong chuỗi: `<b>đậm</b>`, `<mark>tô tím</mark>`, `<span class='hl'>tô xanh</span>`, `<a href='https://...'>link</a>`.

**Đổi CV:** thay file `assets/files/CV_Le_Canh_Hai.pdf`, giữ nguyên tên. Nút *View CV* mở CV ngay trên trang (dùng PDF.js); trong khung xem có nút *Download* để tải file.

**Đổi ảnh:** thay `assets/img/avatar.jpg` bằng một ảnh vuông.

**Đổi màu:** sửa `--coral` (màu nhấn chính) và `--gold` (màu nhấn phụ) ở đầu `assets/css/style.css`.

**Đưa thay đổi lên mạng:** `git add . && git commit -m "Update" && git push`. GitHub Pages tự cập nhật sau khoảng 1 phút.

## Phòng học tiếng Anh (ẩn)

Phòng học đã chuyển sang repo riêng [Hailc2407/StudyToeic](https://github.com/Hailc2407/StudyToeic), chạy ở
https://hailc2407.github.io/StudyToeic/. Trên trang chủ bấm **Ctrl + Shift + L** (trên Mac là phím Control,
không phải Command) để mở; link cũ https://hailc2407.github.io/study/ tự chuyển sang link mới (giữ cả phần `#…`).
Hướng dẫn soạn bài, mã hoá vault và skill Claude Code nằm trong repo StudyToeic.
