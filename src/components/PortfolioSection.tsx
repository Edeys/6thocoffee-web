"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, X, Copy, Check } from "lucide-react";
import type { Lang, PortfolioLot, ProductCategory } from "@/data/brand";
import { PORTFOLIO_LOTS, BRAND_LINKS } from "@/data/brand";
import TasteFinderQuiz from "@/components/TasteFinderQuiz";
import {
  OutboundClickTrackingLink,
  ShopeeClickTrackingLink,
} from "@/components/ShopeeClickTracking";

interface PortfolioSectionProps {
  lang: Lang;
}

const FILTERS: { key: ProductCategory; vi: string; en: string }[] = [
  { key: "all", vi: "Tất cả", en: "All coffees" },
  { key: "roasted", vi: "Cà phê rang mộc", en: "Roasted coffee" },
  { key: "coldbrew", vi: "Cold Brew túi lọc", en: "Cold brew packs" },
  { key: "special", vi: "Lô nhỏ và phối riêng", en: "Lots and blends" },
];

function MiniMeter({ label, val }: { label: string; val: number }) {
  return (
    <div className="flex items-center justify-between gap-1.5 text-[11.5px] sm:gap-3">
      <span className="text-[14px] text-[var(--ink-2)]">
        {label}
      </span>
      <div className="flex items-center gap-1">
        <span className="sr-only">{val}/5</span>
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={`h-[3px] w-3.5 ${
              n <= val ? "bg-[var(--brand)]" : "bg-[var(--line)]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function PortfolioSection({ lang }: PortfolioSectionProps) {
  const [filter, setFilter] = useState<ProductCategory>("all");
  const [selectedLot, setSelectedLot] = useState<PortfolioLot | null>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const pointerDownOnBackdrop = useRef(false);

  // Minimalist Cold Brew Ratio Calculator (upgraded from original 6thocoffee.com guide)
  const [waterMl, setWaterMl] = useState(1000);
  const [ratio, setRatio] = useState<12 | 10 | 6>(10);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    if (selectedLot) {
      if (!drawer.open) drawer.showModal();
    } else if (drawer.open) {
      drawer.close();
    }
  }, [selectedLot]);

  const visibleLots =
    filter === "all"
      ? PORTFOLIO_LOTS
      : PORTFOLIO_LOTS.filter((item) => item.category === filter);

  const coffeeGrams = Math.round(waterMl / ratio);
  const yieldMl = Math.round((waterMl * 0.85) / 10) * 10;
  const steepHours = ratio === 12 ? "14–16h" : ratio === 10 ? "16–20h" : "18–24h";

  const handleCopyRecipe = async () => {
    const text =
      lang === "vi"
        ? `COLD BREW 6 THỌ COFFEE (1:${ratio})\n• Cà phê xay thô: ${coffeeGrams}g\n• Nước lọc mát: ${waterMl}ml\n• Ủ ngăn mát: ${steepHours}\n• Thành phẩm: ~${yieldMl}ml`
        : `6 THO COFFEE COLD BREW (1:${ratio})\n• Coarse ground coffee: ${coffeeGrams}g\n• Cold filtered water: ${waterMl}ml\n• Fridge steep: ${steepHours}\n• Estimated yield: ~${yieldMl}ml`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="portfolio"
      className="cv-auto border-b border-[var(--line)] bg-[var(--surface)]"
    >
      <div className="chapter-inner">
        <div className="chapter-heading">
          <div>
            <p className="eyebrow-mono">
              {lang === "vi"
                ? "06 · Chọn gu cà phê"
                : "06 · Find your coffee"}
            </p>
            <h2>
              {lang === "vi" ? "Bạn thích gu nào?" : "Find your flavour"}
            </h2>
          </div>
          <p>
            {lang === "vi"
              ? "Chọn một gói để xem hương vị, cách pha và quy cách đóng gói."
              : "Select a coffee to explore its flavour, brewing tips and pack sizes."}
            <br />
            <a className="farm-link" href="#chon-gu">
              {lang === "vi" ? "Tìm gu qua 3 câu hỏi ↓" : "Take the coffee quiz ↓"}
            </a>
          </p>
        </div>
        <div
          className="chapter-tabs"
          role="group"
          aria-label={lang === "vi" ? "Lọc danh mục cà phê" : "Filter coffee portfolio"}
        >
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {f[lang]}
            </button>
          ))}
        </div>

        <div className="catalog-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleLots.map((lot) => (
            <article
              key={lot.id}
              className="group relative flex flex-col border border-[var(--line)] bg-white transition-colors hover:border-[var(--brand)]"
            >
              <div className="photo-frame aspect-square w-full">
                <img
                  src={lot.image}
                  style={{ objectPosition: lot.imagePosition }}
                  width={800}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  alt={lot.name[lang]}
                  className="h-full w-full object-cover motion-safe:group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 w-full">
                <div>
                  <div className="flex flex-wrap justify-between gap-1 text-[12px] font-medium uppercase tracking-[.06em] text-[var(--brand)]">
                    <span>{lot.code}</span>
                    {lot.badge && <span>{lot.badge[lang]}</span>}
                  </div>
                  <h3 className="mt-2 text-[22px] font-medium leading-tight group-hover:text-[var(--brand)]">
                    {lot.name[lang]}
                  </h3>
                  <p className="mt-2 text-[15px] leading-snug">
                    {lot.subtitle[lang]}
                  </p>
                  <p className="mt-3 text-[14px] text-[var(--ink-2)]">{lot.process[lang]}</p>
                  <p className="text-[14px] text-[var(--ink-2)]">{lot.notes.map(n => n[lang]).join(" · ")}</p>
                </div>

                <div className="mt-5 space-y-1.5 border-t border-[var(--line)] pt-4">
                  <MiniMeter
                    label={lang === "vi" ? "Đậm đắng" : "Body"}
                    val={lot.sensory.bitterness}
                  />
                  <MiniMeter
                    label={lang === "vi" ? "Chua thanh" : "Acidity"}
                    val={lot.sensory.acidity}
                  />
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => setSelectedLot(lot)}
                    className="flex w-full items-center justify-between pt-2.5 text-[15px] font-medium text-[var(--brand)] after:absolute after:inset-0"
                  >
                    <span>{lang === "vi" ? "Xem hồ sơ hạt" : "View tasting sheet"}<span className="sr-only"> {lot.name[lang]}</span></span>
                    <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                      →
                    </span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 20-Second Interactive Taste Finder Quiz */}
        <div id="chon-gu">
          <TasteFinderQuiz lang={lang} onInspectLot={setSelectedLot} />
        </div>

        {/* Minimalist Cold Brew Calculator Utility Strip */}
        <div className="mt-14 rounded-[4px] border border-[var(--line)] bg-white p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--brand)]">
                {lang === "vi"
                  ? "Tiện ích pha chế · Cold Brew 6 Thọ"
                  : "Brew Utility · 6 Tho Cold Brew"}
              </span>
              <h3 className="mt-2 text-[21px] font-medium tracking-[-0.025em] text-[var(--ink)]">
                {lang === "vi"
                  ? "Tính nhanh công thức ủ lạnh tại nhà"
                  : "Quick Cold Brew ratio calculator"}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--ink-2)]">
                {lang === "vi"
                  ? "Chọn dung tích bình nước và độ đậm mong muốn (1:12 thanh nhẹ · 1:10 chuẩn uống liền · 1:6 cốt đậm pha sữa/trái cây)."
                  : "Pick your batch volume and strength (1:12 light · 1:10 ready-to-drink · 1:6 concentrate for milk or fruit)."}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11.5px]">
                    <label htmlFor="coldbrew-water-slider" className="text-[var(--ink-3)]">
                      {lang === "vi" ? "Lượng nước lọc" : "Filtered water"}
                    </label>
                    <span className="font-semibold text-[var(--ink)]">
                      {waterMl} ml
                    </span>
                  </div>
                  <input
                    id="coldbrew-water-slider"
                    type="range"
                    min={300}
                    max={2000}
                    step={100}
                    value={waterMl}
                    onChange={(e) => setWaterMl(Number(e.target.value))}
                    className="mt-2 w-full accent-[var(--brand)]"
                  />
                </div>

                <div
                  className="flex items-center gap-2"
                  role="group"
                  aria-label={lang === "vi" ? "Chọn tỉ lệ ủ lạnh" : "Select Cold Brew ratio"}
                >
                  {([12, 10, 6] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      aria-pressed={ratio === r}
                      onClick={() => setRatio(r)}
                      className={`flex-1 cursor-pointer rounded-[4px] py-2 font-mono text-[12px] font-medium transition-colors ${
                        ratio === r
                          ? "bg-[var(--ink)] text-white"
                          : "border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--ink)]"
                      }`}
                    >
                      1 : {r}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-4">
                <div className="grid grid-cols-3 gap-2 text-center" aria-live="polite">
                  <div>
                    <div className="font-mono text-[18px] font-semibold text-[var(--ink)]">
                      {coffeeGrams}g
                    </div>
                    <div className="font-mono text-[10px] uppercase text-[var(--ink-3)]">
                      {lang === "vi" ? "Cà phê thô" : "Coffee"}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[18px] font-semibold text-[var(--ink)]">
                      {steepHours}
                    </div>
                    <div className="font-mono text-[10px] uppercase text-[var(--ink-3)]">
                      {lang === "vi" ? "Ủ ngăn mát" : "Steep"}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[18px] font-semibold text-[var(--brand)]">
                      ~{yieldMl}ml
                    </div>
                    <div className="font-mono text-[10px] uppercase text-[var(--ink-3)]">
                      {lang === "vi" ? "Thành phẩm" : "Yield"}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyRecipe}
                  className="mt-3 flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-[4px] border border-[var(--line)] bg-white font-mono text-[11.5px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[var(--brand)]" aria-hidden="true" />
                      {lang === "vi" ? "Đã chép công thức" : "Recipe copied"}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      {lang === "vi" ? "Sao chép công thức" : "Copy recipe"}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Native <dialog> Slide-Over Specialty Tasting Sheet Drawer */}
      <dialog
        ref={drawerRef}
        className="native-drawer"
        aria-labelledby="lot-drawer-title"
        onClose={() => setSelectedLot(null)}
        onPointerDown={(e) => {
          pointerDownOnBackdrop.current = e.target === drawerRef.current;
        }}
        onClick={(e) => {
          if (e.target === drawerRef.current && pointerDownOnBackdrop.current) {
            drawerRef.current?.close();
          }
          pointerDownOnBackdrop.current = false;
        }}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {selectedLot && (
          <div className="tasting-sheet">
            <div className="tasting-sheet__head">
              <div className="flex min-w-0 items-start gap-3 sm:gap-3.5">
                <img
                  src={selectedLot.image}
                  style={{ objectPosition: selectedLot.imagePosition }}
                  loading="lazy"
                  width={128}
                  height={128}
                  decoding="async"
                  alt={selectedLot.name[lang]}
                  className="tasting-sheet__thumb"
                />
                <div className="min-w-0">
                  <div className="tasting-sheet__meta flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="text-[var(--brand)] font-semibold">
                      {selectedLot.code}
                    </span>
                    <span className="text-[var(--ink-3)]">·</span>
                    <span className="text-[var(--ink-3)]">
                      {selectedLot.process[lang]}
                    </span>
                  </div>
                  <h3 id="lot-drawer-title" className="tasting-sheet__title">
                    {selectedLot.name[lang]}
                  </h3>
                  <p className="tasting-sheet__subtitle">
                    {selectedLot.subtitle[lang]}
                  </p>
                </div>
              </div>
              <form method="dialog" className="shrink-0">
                <button
                  type="submit"
                  className="cursor-pointer rounded-full border border-[var(--line)] p-1.5 text-[var(--ink)] hover:bg-[var(--surface)]"
                  aria-label={lang === "vi" ? "Đóng hồ sơ hạt" : "Close tasting sheet"}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            {/* Technical Spec Table */}
            <dl className="tasting-sheet__specs divide-y divide-[var(--line)] border-b border-[var(--line)]">
              {[
                { k: lang === "vi" ? "Vùng trồng" : "Origin", v: selectedLot.origin[lang] },
                { k: lang === "vi" ? "Thành phần" : "Composition", v: selectedLot.composition[lang] },
                { k: lang === "vi" ? "Sơ chế" : "Process", v: selectedLot.process[lang] },
                { k: lang === "vi" ? "Mức rang" : "Roast", v: selectedLot.roast[lang] },
                { k: lang === "vi" ? "Quy cách" : "Packaging", v: selectedLot.packSizes[lang] },
                { k: lang === "vi" ? "Giá tham chiếu" : "Reference Price", v: selectedLot.priceRef[lang] },
              ].map((row) => (
                <div key={row.k}>
                  <dt>{row.k}</dt>
                  <dd>{row.v}</dd>
                </div>
              ))}
            </dl>

            {/* Sensory Breakdown */}
            <div className="tasting-sheet__sensory">
              <MiniMeter
                label={lang === "vi" ? "Đậm đắng" : "Body"}
                val={selectedLot.sensory.bitterness}
              />
              <MiniMeter
                label={lang === "vi" ? "Chua thanh" : "Acidity"}
                val={selectedLot.sensory.acidity}
              />
              <MiniMeter
                label={lang === "vi" ? "Hương thơm" : "Aroma"}
                val={selectedLot.sensory.aroma}
              />
              <MiniMeter label="Caffeine" val={selectedLot.sensory.caffeine} />
            </div>

            {/* Brew Tip */}
            <div className="tasting-sheet__tip">
              <p className="tasting-sheet__tip-label">
                {lang === "vi" ? "Gợi ý chọn gu & pha chế" : "Brewing & selection note"}
              </p>
              <p className="tasting-sheet__tip-text">
                {selectedLot.brewTip[lang]}
              </p>
            </div>

            {/* Clean CTAs */}
            <div className="tasting-sheet__cta">
              <OutboundClickTrackingLink
                href={BRAND_LINKS.zaloUrl}
                eventType="zalo_click"
                clickSource="portfolio_modal"
                productId={selectedLot.id}
                productName={selectedLot.name.vi}
                className="tasting-sheet__btn flex items-center justify-center text-center rounded-full bg-[var(--ink)] px-2 font-medium leading-tight text-white transition-colors hover:bg-[var(--brand)] sm:px-5"
              >
                {lang === "vi" ? "Đặt / Xin mẫu qua Zalo" : "Order / Sample via Zalo"}
              </OutboundClickTrackingLink>
              {selectedLot.shopeeUrl ? (
                <ShopeeClickTrackingLink
                  href={selectedLot.shopeeUrl}
                  productId={selectedLot.id}
                  productName={selectedLot.name.vi}
                  clickSource="portfolio_modal"
                  className="tasting-sheet__btn flex items-center justify-center gap-1 rounded-full border border-[var(--line)] px-2 font-medium leading-tight text-[var(--ink)] transition-colors hover:border-[var(--ink)] sm:gap-1.5 sm:px-5"
                >
                  {lang === "vi" ? "Mua lẻ trên Shopee" : "Buy on Shopee"}
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                </ShopeeClickTrackingLink>
              ) : (
                <a
                  href="#phieu-yeu-cau-lo-nho"
                  onClick={() => drawerRef.current?.close()}
                  className="tasting-sheet__btn flex items-center justify-center rounded-full border border-[var(--line)] px-2 text-center font-medium leading-tight hover:border-[var(--ink)]"
                >
                  {lang === "vi" ? "Xin mẫu và báo giá" : "Samples and pricing"}
                </a>
              )}
              <Link
                href={`/san-pham/${selectedLot.id}/`}
                className="tasting-sheet__link flex items-center justify-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 font-mono font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] sm:px-5"
              >
                <span>
                  {lang === "vi"
                    ? "Mở trang chi tiết & link chia sẻ sản phẩm"
                    : "Open full product page & shareable URL"}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
