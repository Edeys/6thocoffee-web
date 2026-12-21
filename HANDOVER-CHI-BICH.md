# Hướng dẫn Quản trị Website 6 Thọ Coffee bằng Muse AI (Dành cho Chị Bích)

Chào chị Bích! Toàn bộ mã nguồn website **`https://6thocoffee.com/`** đã được thiết kế tách riêng **phần nội dung** và **phần giao diện**, kèm file luật bảo vệ [`AGENTS.md`](./AGENTS.md) để khi chị dùng **Muse AI** chỉnh sửa hay thêm bài viết mới, AI sẽ **tự giữ nguyên thiết kế đẹp, chuẩn SEO và không bao giờ làm vỡ layout**.

---

## 1. Bắt đầu nhanh trong 4 bước

1. **Có tài khoản GitHub cá nhân:** Nếu chưa có, tạo miễn phí tại [github.com/signup](https://github.com/signup) rồi gửi tên đăng nhập (username) cho anh Lợi.
2. **Nhận quyền truy cập kho mã nguồn:** Mở email lời mời từ GitHub (hoặc vào `https://github.com/Edeys/6thocoffee-web`) và bấm **Accept invitation** để vào kho mã nguồn riêng tư `Edeys/6thocoffee-web`. *(Tuyệt đối không chia sẻ mật khẩu GitHub cho bất kỳ ai.)*
3. **Kết nối Muse AI với GitHub:** Trong Muse AI, vào phần kết nối GitHub / nguồn dự án → cấp quyền cho Muse AI truy cập kho `6thocoffee-web` (chọn đúng repo này). Nếu Muse AI chạy theo thư mục trên máy, nhờ anh Lợi clone repo về máy rồi mở đúng thư mục dự án trong Muse AI.
4. **Bắt đầu sửa an toàn:** Nhắn bằng tiếng Việt cho Muse AI theo các câu lệnh mẫu bên dưới → luôn yêu cầu Muse AI **tạo nhánh mới + Pull Request (PR)** thay vì đẩy thẳng vào `main` → chờ GitHub báo tick xanh `✓` → bấm **Merge** là website tự động cập nhật sau khoảng 1 phút.

> **Câu lệnh mở đầu nên gửi Muse AI ở lần đầu tiên:**
> *"Hãy đọc kỹ 2 file `AGENTS.md` và `HANDOVER-CHI-BICH.md` trong dự án này trước khi làm. Mọi thay đổi nội dung phải tạo nhánh mới và mở Pull Request vào `main`, không sửa trực tiếp trên `main`. Sau khi sửa xong, báo lại file nào đã đổi và chờ tôi duyệt."*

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
2. Hệ thống tự động chạy kiểm tra (`Type-check` + `Build static export`). Khi thấy dấu tick xanh `✓`, bấm **Merge pull request**.
3. Nếu ô kiểm tra báo dấu đỏ `✗`: **chưa bấm Merge**. Chỉ cần nhắn Muse AI *"Build đang lỗi, đọc log lỗi và sửa lại giúp tôi"* rồi chờ kiểm tra lại.
4. Sau khi Merge vào `main`, GitHub Actions tự build và đẩy bản mới lên DNCloud — website `https://6thocoffee.com/` tự cập nhật sau khoảng 1 phút.
5. **Cần lấy Hồ sơ Năng lực (PDF) gửi đối tác?** Chỉ cần mở `https://6thocoffee.com/si-quan-ca-phe/` trên trình duyệt và bấm nút **"In / Lưu Hồ sơ Năng lực (PDF)"** — trang đã được căn sẵn khổ A4 gọn đẹp.

> **Muốn chắc chắn hơn:** Có thể nhờ Muse AI tạo PR, rồi báo anh Lợi xem qua trước khi bấm Merge. Không cần cài phần mềm lập trình trên máy chị — tất cả thao tác nằm trong Muse AI và trình duyệt GitHub.
