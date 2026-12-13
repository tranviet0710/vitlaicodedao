# Minimalist Redesign — chuyển portfolio từ neo-brutalism sang minimalism

**Trạng thái:** Xong   <!-- Chờ duyệt | Đã duyệt | Đang làm | Xong -->
**Ngày tạo:** 2026-12-13

## Yêu cầu
Đổi toàn bộ giao diện public của portfolio từ phong cách neo-brutalism hiện tại (nền vàng,
viền đen 2px, bóng cứng, violet/hồng/cyan, chữ in hoa đậm) sang phong cách minimalist /
editorial theo skill `minimalist-ui` (nexu-io/open-design): warm monochrome, typography
serif + sans tương phản, khoảng trắng lớn, viền 1px `#EAEAEA`, component phẳng, accent
pastel nhạt, không gradient/neon/bóng nặng. Nội dung, dữ liệu, route và logic giữ nguyên.

## Giả định & quyết định
- **Phạm vi:** trang public (home, `/projects`, `/project/[slug]`, `/blogs`, `/blog/[slug]`,
  `/auth`, 404, loading) + design tokens + shadcn ui dùng chung. Admin chỉ đổi gián tiếp qua
  tokens/ui, không chỉnh từng trang admin.
- **Dark mode:** giữ toggle, mặc định **light**. Light là bản chính theo skill; thêm bản dark
  ấm (nền `#191919`, card `#202020`, viền `rgba(255,255,255,0.08)`, chữ `#EDEDEC`).
- **Hero 3D:** bỏ `HeroScene` / `HeroSceneLazy`, gỡ dependency `three` (chỉ dùng ở đó).
  Thay bằng hero typography lớn + radial light spot ấm opacity ~0.03 + line pattern mờ.
- **Icon:** cài `@phosphor-icons/react` (weight Bold), thay Lucide ở các component/trang
  public. Admin và `src/components/ui/*` giữ Lucide.
- **Font (tự quyết theo skill, có thể đổi khi review):**
  - Sans: `Space Grotesk` → **`Be Vietnam Pro`** (v1.1: Geist không có subset vietnamese trên Google Fonts → chữ có dấu bị lẫn font fallback).
  - Serif heading: giữ **`Playfair Display`** (skill cho phép), weight 400–500 thay vì black,
    letter-spacing -0.03em, line-height 1.1.
  - Mono: giữ **`JetBrains Mono`** (skill cho phép).
  - Cập nhật mục Fonts trong `AGENTS.md` cho khớp.
- **Tokens (light):** canvas `#FBFBFA`, card `#FFFFFF`, text `#111111`, secondary `#787774`,
  border `#EAEAEA`, primary (button) `#111111`, radius 8px (card) / 6px (button) / 4px (input,kbd).
- **Accent pastel** chỉ dùng cho tag, inline code, nền icon nhỏ: đỏ `#FDEBEC/#9F2F2D`,
  xanh dương `#E1F3FE/#1F6C9F`, xanh lá `#EDF3EC/#346538`, vàng `#FBF3DB/#956400`.
- **Motion:** giữ framer-motion nhưng chuẩn hoá về 1 preset: `y: 12 → 0`, opacity, 600ms,
  `cubic-bezier(0.16,1,0.3,1)`, `whileInView` (IntersectionObserver), stagger 80ms. Bỏ các hiệu
  ứng translate/rotate kiểu neo. Card hover: shadow `0 2px 8px rgba(0,0,0,0.04)`; button
  `active:scale-[0.98]`.
- **Blog rich content** (`.hl-*`, `.tx-*`, `.callout-*`, `.neo-img`): giữ nguyên tên class (vì
  là allowlist của `markdown-schema.ts`), chỉ đổi màu sang pastel/desaturated. `.neo-img`
  giữ tên, đổi style thành viền 1px + radius 8px.
- Bỏ 2 emoji trong empty state (`BlogsContent`, `ProjectsContent`) → icon Phosphor.
- Copy hiện tại không chứa từ cliché bị cấm → không sửa nội dung text.

## Ngoài phạm vi
- Chỉnh layout/từng trang trong `app/admin/*` và `AdminLayout` (chỉ hưởng tokens mới).
- Thay Lucide trong `src/components/ui/*` và admin.
- Thay đổi nội dung, i18n, data, SEO, route.
- `src/components/Services.tsx` (không được dùng ở đâu) — không đụng.
- Ảnh minh hoạ / ảnh mới (ink sketch, grain overlay) — dùng ảnh hiện có từ Supabase.

## Tasks
- [x] 1. Design foundation
  - [x] 1.1 `app/globals.css`: viết lại CSS variables light/dark theo tokens trên; xoá utility
        neo (`neo-shadow*`, `neo-border`, `card-hover` kiểu neo, `glass-effect`, `text-glow`,
        `neon-text`) → thay bằng utility minimal (`card-minimal`, `card-hover` shadow 0.04,
        `tag-*` pastel, `kbd`, `section-ambient`). Giữ alias tên cũ nếu còn chỗ dùng ở admin
        để không vỡ.
  - [x] 1.2 Typography base: h1–h4 serif weight thường, tracking âm, body line-height 1.6,
        màu `#111`/secondary `#787774`, `::selection` trung tính.
  - [x] 1.3 Blog rich content: đổi màu `.hl-*`, `.tx-*`, `.callout*`, `.neo-img`, `.lead`
        sang palette pastel, bỏ bóng cứng.
  - [x] 1.4 `tailwind.config.ts`: bỏ `boxShadow.neo*`/`glow*` (map về shadow nhẹ), bỏ
        `gradient-shine`, thêm màu pastel (`pastel.red/blue/green/yellow`), keyframe fade-up.
  - [x] 1.5 `app/layout.tsx`: Space Grotesk → Be Vietnam Pro; cập nhật font variable trong tailwind.
  - [x] 1.6 `app/providers.tsx`: `defaultTheme="light"`.
  - [x] 1.7 Tạo `src/lib/motion.ts`: preset `fadeUp`, `stagger` dùng chung cho framer-motion.
- [x] 2. Shadcn UI dùng chung (`src/components/ui`)
  - [x] 2.1 `button.tsx`: bỏ border-2/neo-shadow/translate; default `#111` radius 6px,
        hover `#333`, active scale 0.98; outline viền 1px; ghost/link nhẹ.
  - [x] 2.2 `badge.tsx`: pill, text-xs uppercase tracking 0.05em, variant pastel.
  - [x] 2.3 `card.tsx`, `input.tsx`, `textarea.tsx`, `select.tsx`, `dialog.tsx`, `sheet.tsx`,
        `alert-dialog.tsx`, `switch.tsx`, `slider.tsx`, `sonner.tsx`, `image-upload.tsx`,
        `sidebar.tsx`: viền 1px, radius theo token, bỏ neo-shadow/font-black.
  - [x] 2.4 `markdown-editor.tsx`: bỏ style neo (dùng ở admin nhưng là ui chung).
- [x] 3. Cài icon & gỡ 3D
  - [x] 3.1 `npm i @phosphor-icons/react`.
  - [x] 3.2 Xoá `HeroScene.tsx`, `HeroSceneLazy.tsx`; `npm uninstall three` (+ `@types/three`
        nếu có).
- [x] 4. Layout chung
  - [x] 4.1 `Navigation.tsx`: navbar mỏng, nền canvas + blur nhẹ, viền dưới 1px, link chữ
        secondary → foreground khi hover/active, toggle theme & ngôn ngữ dạng icon button
        phẳng; Phosphor icons.
  - [x] 4.2 `Footer.tsx`: viền trên 1px, chữ nhỏ secondary, Phosphor icons.
  - [x] 4.3 `Chatbot.tsx`: nút nổi phẳng `#111`, panel viền 1px radius 12px; Phosphor.
- [x] 5. Trang chủ
  - [x] 5.1 `Hero.tsx`: label tag nhỏ (mono, uppercase), tiêu đề serif lớn (không uppercase),
        subtitle sans secondary, mô tả max-w-2xl, 2 nút (primary đen + outline), social icon
        nhỏ; nền ambient radial 0.03 + line pattern mờ; py-32.
  - [x] 5.2 `Skills.tsx`: bento grid bất đối xứng, card viền 1px, nhóm skill dạng tag pastel.
  - [x] 5.3 `Projects.tsx`: bento grid (1 card lớn + các card nhỏ), ảnh cover radius 8px
        desaturate nhẹ, tag tech pastel, link "Xem tất cả" dạng text-link.
  - [x] 5.4 `Testimonials.tsx`: quote serif, không khung nặng, phân cách bằng border 1px.
  - [x] 5.5 `Blog.tsx`: danh sách bài dạng editorial (ngày mono + tiêu đề serif + excerpt),
        phân cách 1px.
  - [x] 5.6 `Contact.tsx`: form phẳng, input viền 1px, khối thông tin liên hệ tối giản.
  - [x] 5.7 Áp spacing chuẩn: section `py-24 md:py-32`, nội dung `max-w-5xl`, heading section
        thống nhất (eyebrow mono + h2 serif + mô tả secondary).
- [x] 6. Trang con
  - [x] 6.1 `ProjectsContent.tsx` (`/projects`): filter/search phẳng, grid card minimal,
        empty state icon Phosphor thay emoji.
  - [x] 6.2 `app/project/[slug]/page.tsx`: header editorial, meta mono, ảnh viền 1px, tag pastel.
  - [x] 6.3 `BlogsContent.tsx` (`/blogs`): search/filter phẳng, list/grid minimal, empty state
        Phosphor thay emoji.
  - [x] 6.4 `app/blog/[slug]/page.tsx` + `ReadingProgress`, `TableOfContents`,
        `MarkdownContent`, `CopyCodeButton`: prose `max-w-3xl`, code block nền `#F7F6F3`
        viền 1px, inline code pastel, progress bar 1px màu foreground.
  - [x] 6.5 `CoverImage.tsx`: radius 8px, viền 1px, bỏ bóng.
  - [x] 6.6 `app/not-found.tsx`, `app/loading.tsx`, `app/auth/page.tsx`: tối giản theo tokens.
- [x] 7. Dọn dẹp & tài liệu
  - [x] 7.1 `grep` toàn repo phần public: không còn `neo-shadow`, `border-2`/`border-4`,
        `font-black`, `shadow-[..px_..px_0px`, `rotate-`, `lucide-react`, emoji.
  - [x] 7.2 Cập nhật mục Fonts/Styling trong `AGENTS.md` (Be Vietnam Pro, phong cách minimalist).
  - [x] 7.3 Viết `docs/minimalist-redesign/implementation.md`.

## Kiểm thử
- `npm run lint` — không lỗi mới.
- `npm run build` — build thành công (type-check).
- `npm run dev` + mở trình duyệt (Claude in Chrome nếu được) kiểm tra: `/`, `/projects`,
  1 trang `/project/[slug]`, `/blogs`, 1 trang `/blog/[slug]`, `/auth`, trang 404 — ở cả
  light và dark, desktop và mobile (375px). Chụp màn hình đối chiếu.
- Mở `/admin` xác nhận không vỡ layout (chỉ đổi tokens).
- Kiểm tra blog post có callout/highlight vẫn render đúng (class allowlist không đổi).

## Việc cần làm thủ công (dự kiến)
- Review trực quan trên production sau khi deploy (Vercel).
- Nếu muốn ảnh OG (`og-image.png`) khớp phong cách mới thì cần thiết kế lại ảnh — ngoài phạm vi.

## Lịch sử thay đổi plan
- v1 — bản đầu
- v1.1 — Đổi font sans từ Geist sang Be Vietnam Pro vì Geist (Google Fonts) không hỗ trợ tiếng Việt.
- v1.2 — Thay đổi nhỏ khi implement: thêm `SectionHeader.tsx` dùng chung; link nav đổi thành `/#section` để chạy được từ trang con; bỏ link "Home" (logo đã về trang chủ); bỏ badge "Trending" gắn cứng trên mọi bài ở `/blogs`; thêm fallback avatar cho testimonial khi URL ảnh hết hạn.
