# Luồng Gửi Yêu Cầu Hợp Tác & Email Tự Động (Supabase + Resend)

Biểu mẫu hợp tác & xin mẫu thử ở [PartnerSection.tsx](../src/components/PartnerSection.tsx) (hiển thị trên trang chủ `/#hop-tac` và trang sỉ `/si-quan-ca-phe/#hop-tac`) gửi trực tiếp về Supabase Edge Function `send-partner-inquiry`:

1. **Lưu trữ trước tại Supabase (`public.partner_inquiries`):**
   - Bật RLS và thu hồi toàn bộ quyền từ `public`, `anon`, `authenticated` — chỉ Edge Function dùng `SUPABASE_SERVICE_ROLE_KEY` được ghi dữ liệu.
   - Đảm bảo không bao giờ thất lạc yêu cầu của khách kể cả khi dịch vụ gửi mail tạm lỗi.
   - Xem nhanh danh sách yêu cầu mới nhất qua view `private.recent_partner_inquiries` trong Supabase SQL Editor.

2. **Chống spam nhiều lớp:**
   - Allowlist CORS (`https://6thocoffee.com`, `https://www.6thocoffee.com`, `http://localhost:3000`).
   - Giới hạn kích thước payload (`8 KB`) và validate định dạng trường dữ liệu.
   - Trường honeypot ẩn `website`.
   - Rate limit tối đa `5` yêu cầu / giờ theo mã băm SHA-256 của IP khách (không lưu IP thô).

3. **Gửi email tự động qua Resend API:**
   - Edge Function mã nguồn: [supabase/functions/send-partner-inquiry/index.ts](../supabase/functions/send-partner-inquiry/index.ts)
   - Schema SQL: [docs/partner-inquiries.sql](./partner-inquiries.sql)

## Biến bí mật (Supabase Edge Function Secrets)

Cấu hình trong Supabase Dashboard → Project `6thocoffee-analytics` (`whlfjamkopneyncjkghu`) → **Edge Functions → Secrets**:

| Tên secret | Bắt buộc | Mặc định / Ghi chú |
|---|---|---|
| `RESEND_API_KEY` | Có | Khóa API tạo tại [resend.com/api-keys](https://resend.com/api-keys) (`re_...`) |
| `RESEND_FROM_EMAIL` | Tùy chọn | Mặc định `6 Thọ Coffee <lienhe@6thocoffee.com>`. Nếu chưa xác minh domain `6thocoffee.com` trên Resend, tạm đặt `6 Thọ Coffee <onboarding@resend.dev>` (chỉ gửi được tới chính email đăng ký tài khoản Resend). |
| `INQUIRY_TO_EMAIL` | Tùy chọn | Mặc định `6thocoffee@gmail.com`. Có thể nhập nhiều email cách nhau bằng dấu phẩy `,` để đồng thời gửi cho cả anh Lợi và chị Bích. |

## Xác minh tên miền `6thocoffee.com` trên Resend (khuyên dùng)

Để gửi email từ `lienhe@6thocoffee.com` tới `6thocoffee@gmail.com` (và bất kỳ email nhận nào khác) vào thẳng hộp thư chính:

1. Vào [resend.com/domains](https://resend.com/domains) → **Add Domain** → nhập `6thocoffee.com` (chọn region Singapore `ap-northeast-1` hoặc mặc định).
2. Copy các bản ghi DNS (`TXT` cho DKIM `resend._domainkey`, `MX` + `TXT` SPF cho subdomain `send`) vào **Cloudflare DNS** của `6thocoffee.com` (để trạng thái **DNS only / mây xám**).
3. Bấm **Verify DNS Records** trên Resend (thường xác minh trong 1–3 phút).
