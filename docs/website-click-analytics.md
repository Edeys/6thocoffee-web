# Website Click & Referral Analytics (6 Thọ Coffee)

Hệ thống đo lường ẩn danh (không lưu PII, không yêu cầu cookie banner xâm lấn) cho website tĩnh `6thocoffee.com`, lưu dữ liệu về project Supabase riêng biệt của tổ chức **6 Thọ Coffee**.

## Supabase Project & MCP

- **Organization:** `6 Thọ Coffee` (`xwzumansdqjkfgbcpvra`)
- **Project:** `6thocoffee-analytics` (`whlfjamkopneyncjkghu`)
- **Project URL:** `https://whlfjamkopneyncjkghu.supabase.co`
- **MCP Endpoint (đã cấu hình riêng cho project `6 thọ cà phê` trong T3 Code):** `https://mcp.supabase.com/mcp?project_ref=whlfjamkopneyncjkghu`
- **Schema SQL:** [`website-click-analytics.sql`](./website-click-analytics.sql)

### Bảo mật RLS (Zero Public Read)

- Trình duyệt chỉ dùng `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (`sb_publishable_...`), tuyệt đối không dùng `secret` / `service_role`.
- Bảng `public.website_analytics_events` bật RLS, thu hồi toàn bộ quyền từ `public`, `anon`, `authenticated`, chỉ cấp duy nhất quyền `INSERT` cho `anon` đối với 4 loại sự kiện hợp lệ:
  - `page_view`: lượt xem từng trang (tự động nhận diện `product_slug` khi xem `/san-pham/[slug]/` và lưu domain nguồn ngoài `referrer_host`).
  - `shopee_product_click` ghi nhận lượt mở sản phẩm từ phần nổi bật, hồ sơ hạt, kết quả chọn gu và mọi nút Shopee trên trang sản phẩm, kể cả đầu và cuối trang.
  - `shopee_store_click` ghi nhận lượt mở gian hàng chung từ đầu và cuối trang chủ, nhật ký và trang sỉ.
  - `zalo_click`: lượt bấm nút đặt hàng / xin mẫu qua Zalo (có đính kèm `product_slug` khi bấm từ sản phẩm cụ thể).
- Không có policy `SELECT`/`UPDATE`/`DELETE` cho `anon` hoặc `authenticated`, nên khách truy cập hoặc bên ngoài không thể đọc ngược số liệu.

> **Lưu ý về đơn hàng Shopee:** Hệ thống ghi nhận chính xác lượt xem trang, mã `ref`/UTM và lượt bấm chọn sản phẩm đi sang Shopee/Zalo. Click đi sang Shopee không đồng nghĩa đơn đã thanh toán xong trên sàn; nếu cần đối soát doanh thu thực, có thể nhập/đồng bộ dữ liệu đơn Shopee ở giai đoạn sau.

## Biến môi trường build

Cấu hình trong `.env.local` (local build) và GitHub Actions Repository Variables (CI build):

```text
NEXT_PUBLIC_SUPABASE_URL=https://whlfjamkopneyncjkghu.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_...
```

## Cách gắn link Referral / CTV

Gắn tham số `?ref=...` (hoặc `?referral=...`) và tùy chọn UTM vào bất kỳ URL nào của website:

- Trang chủ: `https://6thocoffee.com/?ref=CTV01&utm_source=facebook&utm_campaign=tet2027`
- Trang sản phẩm: `https://6thocoffee.com/san-pham/gu-nguyen-ban/?ref=CTV01&utm_source=tiktok`

Khi khách bấm link có `?ref=` hoặc UTM mới, mã mới sẽ được lưu vào `localStorage` trong **30 ngày** (last-touch wins khi có tham số mới, giữ nguyên mã suốt 30 ngày cho các lần quay lại trực tiếp sau đó) và tự động gắn kèm vào mọi lượt xem trang và lượt click Shopee/Zalo. `session_id` sinh theo từng phiên tab (`sessionStorage`), dùng để phân biệt phiên trình duyệt chứ không định danh cá nhân.

## Gắn link Shopee cho từng sản phẩm

Trong `PORTFOLIO_LOTS` tại [brand.ts](../src/data/brand.ts), điền `shopeeUrl` bằng hàm `shopeeProduct(mãSảnPhẩm, tênTrongĐườngDẫn)`. Dùng mã của đúng sản phẩm thuộc gian hàng 6 Thọ Coffee & Farm (`573276615`). Ví dụ, Gu Phê Mạnh có tên Gu Mạnh trên Shopee và mã `24921955372`. Bỏ các tham số sau dấu `?` để khách tự chọn quy cách.

Với lô theo vụ chưa có trang bán riêng, đặt `shopeeUrl: null`. Khách có thể xin mẫu hoặc hỏi qua Zalo. Khi thêm sản phẩm hoặc đổi mã, cập nhật mã đối chiếu trong [check-shopee-links.py](../scripts/check-shopee-links.py) và chạy `python scripts/check-shopee-links.py` sau `npm run build`.

## Xem báo cáo số liệu (SQL Editor hoặc hỏi trực tiếp qua Supabase MCP)

### 1. Lượt click sản phẩm sang Shopee theo ngày, vị trí nút & mã referral

```sql
select *
from private.shopee_clicks_by_product_and_referral
order by click_day desc, clicks desc;
```

### 2. Phễu Referral & UTM theo ngày (lượt xem -> phiên -> click Shopee/Zalo -> CTR%)

```sql
select *
from private.referral_funnel_daily
order by event_day desc, unique_sessions desc;
```

### 3. Hiệu quả từng trang trên website theo ngày

```sql
select *
from private.page_performance_daily
order by event_day desc, page_views desc;
```
