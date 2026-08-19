# AI Library — IPA Group

Thư viện AI nội bộ (HTML/CSS/JS tĩnh, chạy offline). Host bằng GitHub Pages.

## Cấu trúc (đặt ở GỐC repo — không lồng thêm thư mục)
```
<repo>/
├── index.html            khung trang (ít khi sửa)
├── styles/               ← THƯ MỤC, bên trong có main.css (giao diện)
│   └── main.css
├── scripts/              ← THƯ MỤC, bên trong có app.js (logic)
│   └── app.js
├── content/
│   └── content.js        ★ TOÀN BỘ NỘI DUNG — sửa ở đây
├── assets/
│   ├── img/              logo + ảnh foundation
│   ├── skills/           file skill (.skill / .md) cho tải về
│   ├── instructions/     instruction mẫu (.md)
│   ├── prompts/          prompt mẫu (.md)
│   └── brand/            skill brand IPAG
├── .github/workflows/deploy.yml   tự deploy Pages khi push
├── .nojekyll             tắt Jekyll của GitHub Pages
├── .gitignore
└── README.md
```
> "styles" và "scripts" là TÊN THƯ MỤC. File thật bên trong là `main.css` và `app.js`.

## Workflow: sửa → push → tự lên web
1. Sửa file trong **VS Code** (thường chỉ `content/content.js`).
2. **GitHub Desktop** thấy thay đổi → Commit → Push.
3. **GitHub Actions** (`deploy.yml`) tự chạy → deploy lên Pages.
   Xem tiến trình ở tab **Actions**. Xong thì web tự cập nhật.

### Cài đặt 1 lần
- Đưa toàn bộ file này lên nhánh `main` của repo.
- Repo trên github.com → **Settings → Pages → Source = "GitHub Actions"**.
- Push lần đầu → chờ Actions chạy → mở link `https://<user>.github.io/<repo>/`.

## Cập nhật nội dung (không cần biết code)
M�� `content/content.js`, sửa chữ trong `" ... "`. Thêm mục: copy một khối `{ ... }`, dán thêm, giữ dấu phẩy.

## Ảnh giao diện Module 1
`assets/img/foundation/layer-1..4.png` đang là ẢNH CHỜ — thay bằng ảnh chụp thật, giữ nguyên tên file.

## Bật thêm skill "ipag-bochu" (đang tắt)
File có sẵn ở `assets/skills/ipag-bochu.md` nhưng CHƯA hiển thị (do là nội dung giá trị/ranh nội bộ, chờ duyệt). Muốn bật: mở `content/content.js`, trong nhóm `"id": "skill"`, thêm vào mảng `items`:
```js
{ "title":"Bộ chữ IPAG — 4 giá trị cốt lõi (ranh thiết kế)", "code":"ipag-bochu",
  "purpose":"I·P·A·G: Insight&Integration · Pathway&Partnership · Action&Accountability · Greatness&Generation.",
  "when":"khi quyết một việc lớn hoặc trước khi phát hành một thiết kế ở tầng Quy tắc.",
  "actions":[{ "label":"Tải .md","type":"download","href":"assets/skills/ipag-bochu.md" }] }
```

## Lưu ý SCORM (offline)
Bản giao LMS là SCORM zip (skill scorm-packaging), KHÔNG lấy từ GitHub. Khi đóng SCORM cần host Google Fonts về `assets/fonts/` để chạy offline.
