# Minimalist Redesign — Implementation

## Đã làm
- **Nền tảng (Task 1):** viết lại design tokens light/dark theo skill `minimalist-ui` (canvas `#FBFBFA`, text `#111`, secondary `#787774`, viền `#EAEAEA`, radius 8px, bản dark ấm `#191919`). Thêm utility tối giản (`card-minimal`, `card-hover`, `eyebrow`, `tag-*`, `link-subtle`, `ambient-spot`, `line-grid`, `img-muted`) và màu pastel (`bg-pastel-*`). Các class neo cũ (`neo-shadow`, `gradient-text`, `glass-effect`…) vẫn giữ tên nhưng giờ cho ra style tối giản, nên admin không bị vỡ. Font sans đổi sang Be Vietnam Pro, heading Playfair dùng weight thường. Theme mặc định là light. Thêm preset motion dùng chung (`src/lib/motion.ts`): fade-up 12px, 600ms, `cubic-bezier(0.16,1,0.3,1)`, stagger 80ms.
- **Shadcn UI (Task 2):** bỏ viền 2px, bóng cứng và translate ở button/badge/card/input/textarea/select/dialog/sheet/alert-dialog/sonner/toast/image-upload/markdown-editor. Bóng `shadow-md/lg` chuyển sang `shadow-soft` (opacity 0.04). Button primary `#111` radius 6px, `active:scale-[0.98]`. Badge dạng pill uppercase, thêm variant pastel.
- **Icon và 3D (Task 3):** cài `@phosphor-icons/react`, gỡ `three`, xoá `HeroScene`/`HeroSceneLazy`.
- **Phần chung (Task 4):** Navigation mỏng, nền blur nhẹ khi cuộn, link `/#section` chạy được từ trang con. Footer và Chatbot phẳng, dùng icon Phosphor.
- **Trang chủ (Task 5):** Hero chữ serif lớn trên nền line-grid mờ và vệt sáng ấm. Skills là bento 4/2 – 2/4 với nền icon pastel. Projects là bento (1 card ngang lớn + 3 card nhỏ). Testimonials là quote serif ngăn bằng hairline. Blog là danh sách kiểu tạp chí (ngày mono + tiêu đề serif). Contact gồm card CTA, kênh liên hệ và form phẳng. Thêm `SectionHeader` dùng chung.
- **Trang con (Task 6):** `/projects` và `/blogs` có header editorial, filter dạng pill, grid card minimal, CTA nền muted (không còn nền màu primary). Empty state dùng icon thay emoji. `/project/[slug]` và `/blog/[slug]` có header editorial, ảnh viền 1px radius 12px, sidebar dạng hairline. Prose đã chỉnh lại: heading weight thường, link gạch chân mảnh, code block nền `#F7F6F3`. Callout và highlight trong blog đổi sang pastel (giữ nguyên tên class để sanitizer không chặn). 404, loading và auth tối giản theo tokens.
- **Dọn dẹp (Task 7):** grep phần public không còn `neo-shadow`, `font-black`, bóng offset, `lucide-react`, `react-icons`, emoji trong code. Đã cập nhật `AGENTS.md`.

## File thay đổi
- `app/globals.css`: tokens, utility minimal, alias cho class cũ, style rich-content của blog.
- `tailwind.config.ts`: màu `pastel`, font, `shadow-soft` (map luôn cả `neo`/`glow`), keyframe `fade-up`, bỏ `gradient-shine`.
- `app/layout.tsx`: Be Vietnam Pro, thêm subset `vietnamese` cho Playfair và JetBrains Mono.
- `app/providers.tsx`: `defaultTheme="light"`.
- `src/lib/motion.ts` (mới): preset framer-motion.
- `src/components/SectionHeader.tsx` (mới): eyebrow + heading + mô tả.
- `src/components/{Navigation,Footer,Chatbot,Hero,Skills,Projects,Testimonials,Blog,Contact,ProjectsContent,BlogsContent}.tsx`: layout và style mới.
- `src/components/HeroScene.tsx`, `HeroSceneLazy.tsx`: xoá.
- `src/components/blog/{ReadingProgress,TableOfContents}.tsx`, `src/components/markdown/{MarkdownContent,CopyCodeButton}.tsx`: style bài viết.
- `app/blog/[slug]/page.tsx`, `app/project/[slug]/page.tsx`, `app/not-found.tsx`, `app/loading.tsx`, `app/auth/page.tsx`: style trang.
- `src/components/ui/*` (21 file): bỏ style neo, chuyển sang shadow-soft.
- `package.json` / `package-lock.json`: thêm `@phosphor-icons/react`, bỏ `three`.
- `AGENTS.md`: mục Visual style, Icons, Fonts.

## Cách dùng / cách test
- `npm run build && npx next start -p 3124` rồi mở `http://localhost:3124`.
- Lưu ý khi chạy `npm run dev`: `next.config.js` set Cache-Control `immutable` cho `/_next/static`, nên trình duyệt có thể giữ JS cũ sau khi sửa code (dev server cũng cảnh báo điều này). Muốn thấy thay đổi thì hard-reload hoặc mở DevTools bật "Disable cache".

## Kết quả kiểm thử
- `npx tsc --noEmit`: **pass**.
- `npm run build`: **pass**, sinh 33 trang.
- `npm run lint`: **không chạy được**. Next 16 đã bỏ lệnh `next lint` nên script hỏng từ trước, không liên quan thay đổi này. Chạy `npx eslint` trên các file đã sửa: **0 lỗi mới**. Còn 1 error có từ trước (`textarea.tsx`, interface rỗng) và 10 warning `react-refresh` có từ trước.
- Kiểm tra trên trình duyệt (Chrome, bản production build):
  - `/` light và dark, desktop 1440px và mobile 390px (gồm menu mobile): OK.
  - `/projects` (dark), `/project/song-homestay`, `/blog/waka-time-programming` (TOC, prose, code block), `/auth`, trang 404: OK.
  - Console không có lỗi.
- Lỗi phát hiện và đã sửa trong lúc kiểm tra: avatar testimonial bị vỡ (URL ảnh LinkedIn trong DB đã hết hạn), giờ có fallback chữ cái đầu. Code block trong blog mất nền vì modifier `prose-pre:*` ghi đè, đã thêm `not-prose`.
- **Chưa kiểm tra:** `/admin` (cần đăng nhập). Admin chỉ bị ảnh hưởng qua tokens và alias class.

## Ghi chú / hạn chế còn lại
- Admin vẫn dùng Lucide và nhiều class `border-2` (viền giờ là màu `#EAEAEA` nên không còn thô), chưa được chỉnh từng trang (ngoài phạm vi).
- Code block markdown **không khai báo ngôn ngữ** vẫn không có nền. Lỗi này có từ trước, do react-markdown bọc `<pre>` ngoài.
- TOC hiện cả dấu escape markdown (vd `1\.`) trong text heading. Lỗi có từ trước, nằm ở `extractHeadings` trong `src/lib/slugify.ts`.
- Emoji trong tiêu đề bài blog và danh mục project trùng chữ hoa/thường (`web`/`Web`) là dữ liệu trong DB, không phải code.
- Nút Chatbot nổi đè lên menu mobile khi menu mở (cùng `z-50`), giống hành vi trước đây.
- `src/components/Services.tsx` (không được dùng) vẫn còn style neo.
- Dependency `react-icons` không còn dùng ở phần public. Có thể gỡ nếu admin cũng không dùng.
