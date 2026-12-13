# Minimalist Redesign — Việc cần làm thủ công

- [ ] 1. Kiểm tra trang admin sau khi đổi tokens
  - **Ở đâu:** `http://localhost:3000/admin` (sau `npm run dev`) hoặc trên preview deploy.
  - **Cách làm:** đăng nhập bằng tài khoản admin, mở lần lượt Dashboard, Projects, Blogs (thử markdown editor và preview), Testimonials, SEO. Kiểm tra cả light và dark.
  - **Vì sao:** cần đăng nhập bằng tài khoản thật nên Claude không tự kiểm tra được.
  - **Kiểm tra:** không có layout vỡ, chữ không bị mất do tương phản, dialog/select/toast hiển thị đúng.

- [ ] 2. Duyệt trực quan và deploy
  - **Ở đâu:** Vercel (preview của branch/commit này), sau đó production.
  - **Cách làm:** commit và push, mở preview URL, xem lướt `/`, `/projects`, `/blogs`, một bài blog có callout/highlight và một project có case study. Ổn thì promote lên production.
  - **Vì sao:** deploy và duyệt nội dung là quyết định của chủ site.
  - **Kiểm tra:** production hiển thị nền trắng ấm, chữ serif cho heading, không còn viền đen dày/bóng cứng.

- [ ] 3. (Tuỳ chọn) Cập nhật dữ liệu
  - **Ở đâu:** admin, mục Testimonials và Projects.
  - **Cách làm:** thay avatar testimonial đang dùng link LinkedIn đã hết hạn (Albert Capdevila, Laura McAllister) bằng ảnh upload lên Supabase Storage. Gộp các category project trùng chữ hoa/thường (`web` / `Web` / `website` / `Website`).
  - **Vì sao:** đây là dữ liệu trong DB, không nằm trong code.
  - **Kiểm tra:** avatar hiện ảnh thật thay cho chữ cái đầu. Filter ở `/projects` không còn category trùng.

- [ ] 4. (Tuỳ chọn) Ảnh OG mới theo phong cách tối giản
  - **Ở đâu:** `public/og-image.png`.
  - **Cách làm:** thiết kế lại ảnh 1200×630 nền `#FBFBFA`, chữ serif.
  - **Vì sao:** việc thiết kế đồ hoạ nằm ngoài phạm vi code.
  - **Kiểm tra:** chia sẻ link lên Facebook/X thấy ảnh mới (có thể cần scrape lại cache qua Facebook Sharing Debugger).
