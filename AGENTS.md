# 6 Thọ Coffee — Project Engineering & Brand Guidelines (`AGENTS.md`)

## 1. Brand Truth & Verified Facts (Zero Fabrication)
- **Legal Entity:** Công ty TNHH 6 Thọ Coffee — MST `5801526869` (incorporated `10/12/2024`).
- **OCOP 3★ Holder:** Hộ kinh doanh Trần Văn Thọ — `QĐ 02/QĐ-UBND` (issued `02/01/2024`, valid 36 months, UBND Huyện Di Linh).
- **Food Safety (ATTP):** `09/2023/NNPTNT-DILINH` (issued `30/10/2023`, valid to `30/10/2026`; renewal under Co., Ltd. in progress — always note transparently).
- **Address:** Số 230, Thôn Hiệp Thành 2, Xã Gia Hiệp, Tỉnh Lâm Đồng (pre-2025: Xã Tam Bố, Huyện Di Linh).
- **Verified Channels:** Hotline `0388 033 262`, Zalo `0966 229 704`, Email `6thocoffee@gmail.com`, Shopee `https://shopee.vn/6thocoffee`, Facebook `https://www.facebook.com/6ThoCoffee`, TikTok `https://www.tiktok.com/@6thocoffee`. Do not invent Instagram/YouTube/Threads links or unverified elevation/cupping scores.

## 2. Verified Family & Team Portraits (Strict Identity Rules)
Never substitute visitor photos or images with baked TikTok/poster captions into team slots:
- `public/images/real/team-sau-tho.webp` — **Trần Văn Thọ (Chú Sáu Thọ)**, Gen 1 Founder (clean crop from `LABEL ROBUSTA 2.png`).
- `public/images/real/team-le-bich.webp` — **Trần Thị Lệ Bích**, Gen 2 Managing Director (cream áo dài holding Gu Sành Điệu from `IMG_3043.JPG`).
- `public/images/real/team-em-trai.webp` — **Gen 2 Farm, Processing & R&D Lead** (brother wearing glasses & plaid shirt holding cherries on drying beds from `CHẾ BIẾN KHÔ ROBUSTA FINAL.tif`).
- `public/images/real/team-women-sorting.webp` — **Di Linh Women's Hand-Sorting Team** (clean candid cherry sorting from `copy_A62322CD`).

## 3. Design & Modern Web Guidance Standards
- **Visual Direction:** Pure OKLCH monochrome architectural minimalism inspired by Cà Kể Specialty Coffee, 1px hairline structure, single disciplined brand accent `#1f5210` (sampled from official 6 Thọ emblem). Zero AI-slop gradients, floating chat badges, or discount popups.
- **Native Platform Primitives First:**
  - Modals & drawers use native `<dialog>` + `showModal()`, `closedby="any"` (with outside-pointerdown fallback), `<form method="dialog">` close buttons, top-layer `@starting-style` + `transition-behavior: allow-discrete`, and NEVER set `display` on closed `dialog`.
  - Accordions/FAQs use native `<details>` + `<summary>` with `::details-content` transitions (never place heading elements inside `<summary>`).
  - Scroll progress bar (`#scroll-progress`) uses pure CSS `animation-timeline: scroll(root block)` gated by `@supports` and `@media (prefers-reduced-motion: no-preference)`.
  - Forms use `:user-invalid` / `:user-valid` (excluding range inputs), `field-sizing: content` on textareas, visible inline error text (`aria-invalid`, `aria-describedby`), and declarative WebMCP attributes (`toolname`, `tooldescription`, `toolparamdescription` — never `toolautosubmit`).
  - Typography uses `text-wrap: balance` on headings and `text-wrap: pretty` on body copy.
- **Performance & SEO Discipline:**
  - Fonts are self-hosted in `public/fonts/` + `src/app/fonts.css`; never reintroduce `next/font/google` network fetching because GitHub Actions CI must build reliably without external font requests.
  - Hero Slide 1 LCP image (`hero-drying.webp` / `hero-drying-800.webp`) must be preloaded in `src/app/layout.tsx` with `imageSrcSet`, `imageSizes="100vw"`, and `fetchPriority="high"` (never `loading="lazy"`).
  - All below-the-fold images carry explicit `width`, `height`, `loading="lazy"`, `decoding="async"`, and stay under `100 KB` (WebP). Below-the-fold sections use `.cv-auto` (`content-visibility: auto`).
  - Social cards point to `/images/og-6thocoffee.jpg` (`1200×630`). JSON-LD uses `Organization`, `LocalBusiness`, `WebSite`, and `ItemList` of `Product` (with `hasCertification` for OCOP 3★); never add deprecated `HowTo` schema.

## 4. Verification & Deploy Workflow
1. Type-check & static export build:
   ```powershell
   npx tsc --noEmit
   npm run build
   ```
2. Run Modern Web Guidance legacy scan (target `0 findings`):
   ```powershell
   npx.cmd -y modern-web-guidance@latest legacy-scan "F:\6 thọ cà phê\src" --json
   ```
3. Commit cleanly on `main` and push to `origin` (`https://github.com/Edeys/6thocoffee-web`). Never commit `raw-assets/`, `out/`, `.next/`, or credentials.
4. Deploy static `out/` to DNCloud CP-2 (`6thocoffee.com`):
   ```powershell
   python scripts/deploy-dncloud.py
   ```

## 5. Content-Editing Guardrails for Muse AI & Brand Team
When assisting non-developer team members (e.g., Chị Trần Thị Lệ Bích via Muse AI) with content updates:
- **Edit data files first:** Keep copy, products, team bios, prices, certificates, and FAQs inside `src/data/brand.ts` and articles/seasons inside `src/data/journal.ts`. Product pages (`/san-pham/[slug]/`), journal pages (`/nhat-ky-nong-trai/[slug]/`), and `sitemap.xml` generate automatically from those arrays.
- **Image optimization rule:** Convert newly uploaded photos to WebP under `100 KB` in `public/images/real/` and append `?v=N` whenever overwriting an existing filename so Cloudflare edge caches refresh immediately.
- **Preserve visual discipline:** Do NOT alter the `#1f5210` brand accent, pure-white monochrome OKLCH surfaces, 1px hairline layout, native `<dialog>`/`<details>` primitives, or SEO JSON-LD schemas unless explicitly requested.
- **Safe publishing workflow:** Always create edits on a new branch and open a Pull Request against `main` so GitHub Actions verifies `npx tsc --noEmit` and `npm run build` before merging live. See `HANDOVER-CHI-BICH.md` for Vietnamese copy-paste prompt templates.
