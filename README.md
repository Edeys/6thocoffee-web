# 6 Thọ Coffee — Website Redesign (Next.js + Tailwind CSS)

Website giới thiệu công ty, quy trình chế biến, con người và portfolio cà phê đặc sản cho **Công ty TNHH 6 Thọ Coffee** (Di Linh, Lâm Đồng) — xây dựng theo ngôn ngữ thiết kế tối giản hiện đại (**Crisp Editorial Minimal**, tham chiếu nhịp kể chuyện & kỹ thuật trình bày của *Cà Kể Specialty Coffee*).

## Khởi chạy local

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`.

## Build production (Static Export)

```bash
npm run build
```

Xuất toàn bộ bản tĩnh vào thư mục `out/`.

## Deploy lên DNCloud CP-2 (`6thocoffee.com`)

```bash
npm run build
python scripts/deploy-dncloud.py
```

Script tự đọc cấu hình FTP + cPanel API từ `D:\Websites\xuanloi.me\scripts\deploy-config.json` (không lưu mật khẩu trong repo), nén `out/`, upload lên `/public_html/6thocoffee`, giải nén qua cPanel API, dọn file nén tạm và kiểm tra HTTP 200 trực tiếp tại origin `103.116.38.9`.

## Cấu trúc nội dung & dữ liệu

- `src/data/brand.ts` — Toàn bộ dữ liệu song ngữ `VI / EN` (pháp lý, chỉ số thật, 6 khâu chế biến, 4 hồ sơ vùng trồng/sơ chế, 5 dây chuyền sản xuất, 6 tiêu chuẩn QC, chứng nhận OCOP 3 sao & ATTP, đội ngũ, dấu ấn 1990s–2026 và 8 dòng trong Portfolio).
- `public/images/` — Bộ ảnh thực tế đang sử dụng (`logo.png`, `farmer.webp`, `contact.webp`, `product-sack.webp`, `6tho-story.webp`, `robusta.webp`, `arabica.webp`, `coldbrew-1..3.webp`, `cert-ocop.png`, `cert-attp.png`).
- `docs/brand-research-6thocoffee.md` — Hồ sơ đối chiếu dữ liệu gốc đa kênh.

## Khi có ảnh gốc từ bạn anh (Google Drive)

1. Thả ảnh chân dung thật của **Chú Sáu Thọ**, **Chị Trần Thị Lệ Bích** và **Tổ Sơ chế R&D** vào `public/images/team/` rồi gắn trường `image` tương ứng trong `TEAM_MEMBERS` (`src/data/brand.ts`).
2. Thay ảnh sản phẩm từng dòng trong `PORTFOLIO_LOTS` và cập nhật bảng giá chuẩn theo size `250g / 500g / 1kg`.
