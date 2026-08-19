---
name: ipag-brand
description: >
  Áp dụng đúng nhận diện thương hiệu IPAG Group khi tạo slide PowerPoint (.pptx)
  hoặc HTML e-learning modules. Dùng skill này BẤT CỨ KHI NÀO người dùng yêu cầu:
  làm slide IPAG, thiết kế module học, tạo presentation theo brand IPAG, cần đúng
  màu sắc / font / layout của IPA Group, hay nói "làm theo style IPAG", "đúng brand",
  "nhận diện thương hiệu". Áp dụng cả cho HTML banner, template e-learning, hay bất
  kỳ visual output nào mang danh IPAG / IPA Group.
---

# IPAG Brand Design Skill

Skill này encode toàn bộ design system của IPA Group (IPAG) dựa trên bộ slide
chuẩn đã được duyệt. Áp dụng nhất quán cho cả PPTX và HTML output.

---

## 1. Bảng màu (Color Palette)

### Màu cốt lõi

| Vai trò | Tên | Hex | Dùng ở đâu |
|---------|-----|-----|------------|
| **Primary Navy** | IPAG Navy | `#043057` | Background tối (cover, section divider), sidebar accent |
| **Secondary Navy** | IPAG Steel | `#5B7A8E` | Header bar, stat box, decorative elements |
| **Accent Orange** | IPAG Orange | `#E46C0A` | Card highlight title, bold emphasis, border accent, CTA |
| **Light Orange** | IPAG Amber | `#E1841D` | Gradient/variation của Orange |
| **Background Warm** | IPAG Sand | `#EBE4DB` | Nền slide content (phổ biến nhất) |
| **Background Light** | IPAG Linen | `#E6DFD4` | Nền biến thể nhạt hơn một chút |
| **Separator** | IPAG Taupe | `#D1BDA4` | Đường kẻ, divider nhẹ |
| **Text Dark** | IPAG Black | `#000000` / `#1A1A1A` | Body text trên nền sáng |
| **Text on Dark** | White | `#FFFFFF` | Mọi text trên nền navy |

### Quy tắc phối màu theo loại slide

```
Cover slide:        Navy bg (#043057) + White text + Orange accent
Section divider:    Navy bg (#043057) + White/Cream text + logo watermark
Content slide:      Sand bg (#EBE4DB) + Black text + Steel header + Orange accent
Closing slide:      Linen bg (#E6DFD4) + Navy text + logo watermark
```

### KHÔNG được dùng

- Màu xanh lá, đỏ, tím — không thuộc palette IPAG
- Nền trắng thuần (`#FFFFFF`) cho content slides — dùng Sand (#EBE4DB)
- Orange làm màu nền diện tích lớn — chỉ dùng làm accent/border/text
- Gradient lòe loẹt — nếu cần gradient, chỉ dùng navy → steel rất tinh tế

---

## 2. Typography

### Font chính

| Font | Vai trò | Fallback HTML | Notes |
|------|---------|---------------|-------|
| **UTM Hanzel** | Display / Heading all-caps | `'Arial Black', Impact, sans-serif` | Font riêng của IPAG, cần cài local |
| **SVN-Gilroy** | Body text, subheading | `'Be Vietnam Pro', Calibri, Arial, sans-serif` | Font riêng của IPAG |
| **SVN-Gilroy Bold** | Bold emphasis trong body | `'Be Vietnam Pro', Calibri, sans-serif` | |

> **Lưu ý cho PPTX:** UTM Hanzel và SVN-Gilroy cần được cài vào máy mới hiển thị đúng.
> Nếu người xem không có font → PowerPoint tự thay thế, có thể bị lệch layout.
> **Lưu ý cho HTML:** Dùng `'Be Vietnam Pro'` từ Google Fonts làm primary — gần nhất với SVN-Gilroy,
> có thể load được. UTM Hanzel không có trên CDN → dùng fallback.

### Scale font (PPTX — đơn vị pt)

| Element | Size | Weight | Transform |
|---------|------|--------|-----------|
| Cover title lớn | 72–96pt | Regular (UTM Hanzel tự bold bởi design) | ALL CAPS |
| Section divider title | 52–60pt | Regular | ALL CAPS |
| Slide title (content) | 32–40pt | Bold | ALL CAPS |
| Card header / subheading | 18–22pt | SemiBold | Title Case |
| Body text | 16–18pt | Regular | Sentence case |
| Caption / label nhỏ | 12–14pt | Regular | Sentence case |
| Stat number lớn | 40–52pt | Bold | — |

### Scale font (HTML — đơn vị rem/px)

| Element | Size | Notes |
|---------|------|-------|
| Display heading | 3.5–5rem | ALL CAPS, letter-spacing: 0.05em |
| Section title | 2–2.5rem | ALL CAPS |
| Content heading | 1.5–1.75rem | ALL CAPS hoặc Bold Title Case |
| Card title | 1.1–1.25rem | SemiBold, orange màu |
| Body | 1rem (16px) | Line-height: 1.7 |
| Caption | 0.8rem | Muted |

---

## 3. Slide Layouts — 7 loại chuẩn

### Layout 1: Cover (Trang bìa)

```
Background: Navy #043057 (full bleed)
Logo: Top-center hoặc top-left, trên nền vuông Sand (#EBE4DB)
Title: Center-left, 72–96pt UTM Hanzel, WHITE, ALL CAPS
Subtitle: Center-left, 16–18pt SVN-Gilroy, WHITE, italic
Visual: Right side — 3D illustration hoặc infographic
URL pill: Bottom-left, bordered pill, white outline
```

### Layout 2: Section Divider (Slide chuyển chương)

```
Background: Navy #043057 (full bleed)
Logo: Top-left, small, WHITE version
Logo watermark: Bottom-left, oversized, very low opacity (~15%), WHITE
Title: Center hoặc center-right, 52–60pt, WHITE, ALL CAPS
Sidebar: Thin rectangle (~12px wide) màu Steel #5B7A8E, left edge
```

### Layout 3: Content Standard (Slide nội dung chính — phổ biến nhất)

```
Background: Sand #EBE4DB
Header bar: Top row gồm:
  - Logo IPAG (trái)
  - Vertical separator line, màu Steel #5B7A8E, ~2px, 40px cao
  - Slide title: 32–40pt, UTM Hanzel, Steel #5B7A8E, ALL CAPS
Left accent: Rectangle ~18px wide, full height, màu Navy #043057, sát left edge
Body: Black text, 16–18pt SVN-Gilroy, line-height 1.6–1.7
```

### Layout 4: Cards Grid (2×2 hoặc 2×3)

```
Base: Layout 3 (header + sand bg)
Cards: White (#FFFFFF) rounded corners (~10px), subtle shadow
Card header: Orange (#E46C0A), 18–20pt, SemiBold
Card body: Black, 14–16pt, Regular
Orange accent: Có thể là left border bar (4px) hoặc top-left corner color block
```

### Layout 5: Two-Column (Text trái, Visual phải)

```
Base: Layout 3 (header + sand bg)
Left col (55%): Text content — subheading Orange, body Black
Right col (45%): Image / diagram / infographic
Image style: Có thể có border navy hoặc để tự nhiên
```

### Layout 6: Stats / Highlights

```
Base: Layout 3 (header + sand bg)
Stats element: Circular photo frame (clip-path: circle) + 
               Teal/Steel box (#5B7A8E) bên dưới với số liệu lớn + label nhỏ
Number: 40–52pt, White, Bold
Label: 14–16pt, White, Regular
```

### Layout 7: Closing (Trang kết)

```
Background: Linen #E6DFD4 (ấm hơn Sand một chút)
Logo: Top-left, dark version
Logo watermark: Right side, oversized, low opacity (~10%), dark version
Left accent: Rectangle navy, left edge
Title: Center, 52–72pt, UTM Hanzel, Steel #5B7A8E, ALL CAPS
URL pill: Bottom-center, border Steel, Steel text
```

---

## 4. Các yếu tố lặp lại (Motifs)

### Logo placement
- **Trên nền tối:** Logo white version
- **Trên nền sáng:** Logo dark/color version
- **Watermark:** Logo outline rất nhạt, góc dưới trái hoặc phải, opacity 10–15%

### Left accent bar
Xuất hiện trên hầu hết content slides: rectangle ~18px wide, full height của content area,
màu Navy #043057, sát left edge. Đây là signature visual element của IPAG slides.

### Header separator
Giữa logo và tiêu đề slide: đường vertical line, màu Steel #5B7A8E, khoảng 40px cao,
2px wide. Luôn có trên content slides.

### Orange emphasis
Trong body text: tên riêng, thuật ngữ quan trọng in đậm màu Orange.
Trong cards: tiêu đề card màu Orange.
Border: card có thể có left border 4px màu Orange.

### Rounded cards
White cards: border-radius ~10–12px, subtle box-shadow (`0 2px 8px rgba(0,0,0,0.08)`).
Không dùng gradient trong cards — flat white fill.

---

## 5. Rules cho HTML E-learning

### CSS Variables chuẩn IPAG

```css
:root {
  /* Core palette */
  --ipag-navy:    #043057;
  --ipag-steel:   #5B7A8E;
  --ipag-orange:  #E46C0A;
  --ipag-amber:   #E1841D;
  --ipag-sand:    #EBE4DB;
  --ipag-linen:   #E6DFD4;
  --ipag-taupe:   #D1BDA4;
  --ipag-white:   #FFFFFF;
  --ipag-text:    #1A1A1A;

  /* Typography */
  --font-display: 'Be Vietnam Pro', 'Arial Black', sans-serif;
  --font-body:    'Be Vietnam Pro', Calibri, Arial, sans-serif;

  /* Spacing */
  --section-pad: 3rem 4rem;
  --card-pad:    1.5rem;
  --card-radius: 10px;
}
```

### Google Fonts import

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Header chuẩn cho HTML module

```html
<header class="ipag-header">
  <div class="logo-area">
    <!-- Logo IPAG SVG hoặc img -->
    <img src="assets/ipag-logo.png" alt="IPA Group" height="40">
    <div class="separator"></div>
    <h1 class="slide-title">TÊN MODULE</h1>
  </div>
</header>

<style>
.ipag-header {
  background: var(--ipag-sand);
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  border-bottom: 2px solid var(--ipag-taupe);
}
.logo-area { display: flex; align-items: center; gap: 1rem; }
.separator {
  width: 2px; height: 40px;
  background: var(--ipag-steel);
}
.slide-title {
  font-family: var(--font-display);
  font-size: 1.5rem;
  color: var(--ipag-steel);
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin: 0;
}
</style>
```

### Card component

```html
<div class="ipag-card">
  <h3 class="card-title">Tên mục</h3>
  <p class="card-body">Nội dung...</p>
</div>

<style>
.ipag-card {
  background: var(--ipag-white);
  border-radius: var(--card-radius);
  padding: var(--card-pad);
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}
.card-title {
  color: var(--ipag-orange);
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
}
.card-body {
  color: var(--ipag-text);
  line-height: 1.7;
  font-size: 1rem;
}
</style>
```

### Slide-style section (full-width)

```html
<!-- Dark section (cover/chapter style) -->
<section class="ipag-dark-section">
  <h2>TÊN CHƯƠNG</h2>
</section>

<!-- Light section (content) -->
<section class="ipag-content-section">
  <div class="left-accent"></div>
  <div class="content">...</div>
</section>

<style>
.ipag-dark-section {
  background: var(--ipag-navy);
  color: var(--ipag-white);
  padding: var(--section-pad);
  text-align: center;
}
.ipag-dark-section h2 {
  font-family: var(--font-display);
  font-size: 3rem;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.ipag-content-section {
  background: var(--ipag-sand);
  padding: 2rem 2rem 2rem 0;
  display: flex;
  min-height: 400px;
}
.left-accent {
  width: 18px;
  background: var(--ipag-navy);
  flex-shrink: 0;
  margin-right: 2rem;
}
</style>
```

---

## 6. PPTX — Quy tắc kỹ thuật

Khi tạo PPTX bằng pptxgenjs, dùng các giá trị này:

```javascript
// Slide dimensions (standard widescreen)
pptx.layout = 'LAYOUT_WIDE'; // 33.87 x 19.05 cm

// Font mapping (pptxgenjs sử dụng tên font đúng)
const FONTS = {
  display: 'UTM Hanzel',     // hoặc 'Arial Black' nếu UTM không có
  body:    'SVN-Gilroy 2',   // hoặc 'Be Vietnam Pro' / 'Calibri'
  bodyBold:'SVN-Gilroy 2 Bold'
};

// Colors
const C = {
  navy:   '043057',
  steel:  '5B7A8E',
  orange: 'E46C0A',
  amber:  'E1841D',
  sand:   'EBE4DB',
  linen:  'E6DFD4',
  taupe:  'D1BDA4',
  white:  'FFFFFF',
  black:  '1A1A1A'
};
```

Đọc thêm: `references/pptx-components.md` — code snippet cho từng layout type.

---

## 7. QA Checklist

Trước khi deliver slide/HTML, kiểm tra:

- [ ] Màu nền content slides là Sand (#EBE4DB), KHÔNG phải trắng thuần
- [ ] Màu nền dark slides là Navy (#043057), KHÔNG phải đen
- [ ] Left accent bar có mặt trên content slides
- [ ] Header separator line giữa logo và title
- [ ] Font: UTM Hanzel cho title, SVN-Gilroy/Be Vietnam Pro cho body
- [ ] Title ALL CAPS trên mọi slide type
- [ ] Orange CHỈ dùng làm accent, KHÔNG làm nền lớn
- [ ] Logo đúng version (white trên nền tối, dark trên nền sáng)
- [ ] Tiếng Việt encoding đúng, không vỡ dấu
- [ ] Không dùng màu ngoài palette (không xanh lá, đỏ, tím)
