# Hướng dẫn Quản trị Website 6 Thọ Coffee bằng Muse AI (Dành cho Chị Bích)

Chào chị Bích! Toàn bộ mã nguồn website **`https://6thocoffee.com/`** đã được thiết kế tách riêng **phần nội dung** và **phần giao diện**, kèm file luật bảo vệ [`AGENTS.md`](./AGENTS.md) để khi chị dùng **Muse AI** chỉnh sửa hay thêm bài viết mới, AI sẽ **tự giữ nguyên thiết kế đẹp, chuẩn SEO và không bao giờ làm vỡ layout**.

---

## 1. Bắt đầu nhanh trong 3 bước

1. **Nhận quyền truy cập GitHub:** Chấp nhận lời mời vào kho mã nguồn `Edeys/6thocoffee-web` (từ email GitHub của chị).
2. **Mở dự án trong Muse AI:** Kết nối GitHub và mở kho `6thocoffee-web` (hoặc kéo về máy làm workspace của Muse AI).
3. **Nhắn bằng tiếng Việt cho Muse AI** theo các câu lệnh mẫu bên dưới → nhờ Muse AI **tạo Pull Request (PR)** thay vì đẩy thẳng vào `main` → GitHub tự kiểm tra lỗi build (`✓`), bấm **Merge** là website tự cập nhật!

---

## 2. Chị chỉ cần biết đúng 3 nơi chứa nội dung

| Muốn chỉnh gì? | Nằm ở file nào? |
|---|---|
| Tên nhân sự, số điện thoại, giá tham chiếu, sản phẩm, chứng nhận OCOP/ATTP, bảng giá sỉ, FAQ, ảnh sự kiện | [`src/data/brand.ts`](./src/data/brand.ts) |
| Bài viết Nhật ký Nông trại, Lịch mùa vụ 12 tháng | [`src/data/journal.ts`](./src/data/journal.ts) |
| Ảnh mới (ảnh sản phẩm, ảnh gia đình, ảnh sự kiện, bản scan ATTP gia hạn) | Thư mục [`public/images/real/`](./public/images/real/) |

> **Lưu ý an toàn:** Không cần (và không nên) nhờ AI sửa màu thương hiệu `#1f5210`, cấu trúc layout, hay các file hệ thống trong `src/app/` trừ khi muốn đổi tính năng lớn.

---

## 3. 6 Câu lệnh mẫu (Copy-Paste thẳng vào Muse AI)

### A. Cập nhật tên thật em trai thế hệ 2 hoặc thêm thành viên mới
> *"Đọc kỹ `AGENTS.md`. Cập nhật thông tin thành viên `em-trai` trong `src/data/brand.ts`: đổi tên thành **Trần Văn [Tên thật]**, giữ nguyên ảnh `/images/real/team-em-trai.webp`, cập nhật vai trò và mô tả tiếng Việt + tiếng Anh cho chuẩn. Kiểm tra `npm run build` rồi tạo Pull Request."*

### B. Cập nhật bản scan giấy ATTP gia hạn mới theo Công ty TNHH
> *"Đọc kỹ `AGENTS.md`. Thay file ảnh giấy ATTP mới tôi vừa gửi vào `public/images/cert-attp.png`, đồng thời cập nhật số chứng nhận và thời hạn mới ở mục `CERTIFICATES` trong `src/data/brand.ts`. Chạy `npm run build` kiểm tra rồi tạo Pull Request."*

### C. Thêm 1 dòng cà phê mới hoặc lô đặc sản mùa vụ mới
> *"Đọc kỹ `AGENTS.md`. Tối ưu ảnh mới này thành WebP dưới 90KB lưu tại `public/images/real/prod-ten-moi.webp`, rồi thêm sản phẩm mới vào `PORTFOLIO_LOTS` trong `src/data/brand.ts` (đầy đủ cả bản VI và EN). Lưu ý trang chi tiết `/san-pham/[slug]` và `sitemap.xml` sẽ tự sinh theo mảng này. Chạy `npm run build` kiểm tra giúp tôi."*

### D. Viết thêm 1 bài Nhật ký Nông trại mới (tốt cho Google SEO)
> *"Đọc kỹ `AGENTS.md`. Thêm 1 bài viết mới vào mảng `JOURNAL_POSTS` trong `src/data/journal.ts` với nội dung chính sau: [dán ghi chú / câu chuyện của chị]. Giữ giọng văn mộc mạc, chân thực, không phóng đại, không bịa số liệu, viết đủ cả bản tiếng Việt và tiếng Anh. Kiểm tra `npm run build` rồi tạo Pull Request."*

### E. Thêm đánh giá thật từ khách Shopee hoặc quán đối tác
> *"Đọc kỹ `AGENTS.md`. Tạo một mục trích dẫn đánh giá thật từ khách hàng / quán đối tác trong `src/data/brand.ts` từ các nội dung thật sau: [dán đánh giá thật]. Giữ đúng phong cách tối giản nền trắng viền mảnh 1px, không thêm màu mè. Kiểm tra `npm run build`."*

### F. Cập nhật thông số thật của nông trại (độ cao, sản lượng vụ)
> *"Đọc kỹ `AGENTS.md`. Cập nhật thêm thông số thật của nông trại Blah Yằng: độ cao **[XXX]m**, sản lượng **[XX] tấn/vụ** vào `COMPANY_META` và `METRICS` trong `src/data/brand.ts`. Không bịa thêm số liệu khác. Kiểm tra `npm run build`."*

---

## 4. Quy trình xuất bản lên `https://6thocoffee.com/` (Không sợ hỏng web)

1. Muse AI chỉnh sửa xong sẽ tạo **Pull Request (PR)** trên GitHub.
2. Hệ thống tự động chạy kiểm tra (`Build & Typecheck`). Khi thấy dấu tick xanh `✓`, chỉ cần bấm **Merge pull request**.
3. Nếu đã cấu hình tự động xuất bản trong GitHub Secrets (`DNCLOUD_FTP_HOST`, `DNCLOUD_FTP_USER`, `DNCLOUD_FTP_PASS`, `DNCLOUD_FTP_DIR`), website `https://6thocoffee.com/` sẽ **tự động cập nhật sau ~1 phút** mà không cần thao tác tay!
4. **Cần lấy Hồ sơ Năng lực (PDF) gửi đối tác?** Chỉ cần mở `https://6thocoffee.com/si-quan-ca-phe/` trên trình duyệt và bấm nút **"In / Lưu Hồ sơ Năng lực (PDF)"** — trang đã được căn sẵn khổ A4 gọn đẹp.
