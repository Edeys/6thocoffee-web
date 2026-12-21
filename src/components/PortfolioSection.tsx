"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, X, Copy, Check } from "lucide-react";
import type { Lang, PortfolioLot, ProductCategory } from "@/data/brand";
import { PORTFOLIO_LOTS, BRAND_LINKS } from "@/data/brand";
import TasteFinderQuiz from "@/components/TasteFinderQuiz";

interface PortfolioSectionProps {
  lang: Lang;
}

const FILTERS: { key: ProductCategory; vi: string; en: string }[] = [
  { key: "all", vi: "Tất cả", en: "All Lots" },
  { key: "roasted", vi: "Rang mộc theo Gu", en: "Pure Roasted" },
  { key: "coldbrew", vi: "Cold Brew túi lọc", en: "Cold Brew Packs" },
  { key: "special", vi: "Lô đặc sản & Phối riêng", en: "Micro-lots & Custom" },
];

function MiniMeter({ label, val }: { label: string; val: number }) {
  return (
    <div className="flex items-center justify-between gap-1.5 text-[11.5px] sm:gap-3">
      <span className="whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.02em] text-[var(--ink-3)] sm:text-[10.5px] sm:tracking-[0.06em]">
        {label}
      </span>
      <div className="flex items-center gap-[2px] sm:gap-1" aria-label={`${label}: ${val}/5`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={`h-1.5 w-2.5 sm:w-3.5 ${
              n <= val ? "bg-[var(--ink)]" : "bg-[var(--line)]"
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
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-28">
        {/* Heading + Filter Row */}
        <div className="flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow-mono">
              {lang === "vi"
                ? "06 · Portfolio Cà phê chuẩn Specialty"
                : "06 · Specialty Coffee Portfolio"}
            </p>
            <h2 className="display-section mt-3 text-[clamp(2rem,4vw,3.25rem)] font-medium text-[var(--ink)]">
              {lang === "vi"
                ? "Hồ sơ từng dòng cà phê của nhà 6 Thọ."
                : "Every release, transparently profiled."}
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label={lang === "vi" ? "Lọc danh mục cà phê" : "Filter coffee portfolio"}
          >
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.key)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors ${
                    active
                      ? "bg-[var(--ink)] text-white"
                      : "border border-[var(--line)] bg-white text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                  }`}
                >
                  {f[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural Portfolio Grid (Zero discount noise, pure Specialty Tasting Cards) */}
        <div className="scroll-reveal grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleLots.map((lot) => (
            <article
              key={lot.id}
              className="group flex flex-col overflow-hidden rounded-[4px] border border-[var(--line)] bg-white transition-colors hover:border-[var(--ink)]"
            >
              <button
                type="button"
                onClick={() => setSelectedLot(lot)}
                className="flex h-full w-full cursor-pointer flex-col text-left"
              >
                <div className="photo-frame relative aspect-[4/3] w-full border-b border-[var(--line)]">
                  <img
                    src={lot.image}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    alt={lot.name[lang]}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute left-3 top-3 flex items-center gap-1.5">
                    <span className="rounded-full bg-white/95 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--ink)]">
                      {lot.code}
                    </span>
                    {lot.badge && (
                      <span className="rounded-full bg-[var(--brand)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-white">
                        {lot.badge[lang]}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 w-full">
                  <div>
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--ink-3)]">
                      {lot.process[lang]}
                    </p>
                    <h3 className="mt-1.5 text-[17px] font-semibold tracking-[-0.02em] text-[var(--ink)] group-hover:text-[var(--brand)] transition-colors">
                      {lot.name[lang]}
                    </h3>
                    <p className="mt-1 text-[13px] text-[var(--ink-2)]">
                      {lot.subtitle[lang]}
                    </p>

                    {/* Flavor Notes */}
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {lot.notes.map((n, idx) => (
                        <span
                          key={idx}
                          className="rounded-[3px] border border-[var(--line)] bg-[var(--surface)] px-2 py-0.5 text-[11px] text-[var(--ink-2)]"
                        >
                          {n[lang]}
                        </span>
                      ))}
                    </div>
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
                    <div className="flex items-center justify-between pt-2.5 font-mono text-[11px] text-[var(--ink)]">
                      <span>{lang === "vi" ? "Xem hồ sơ hạt" : "View tasting sheet"}</span>
                      <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                        →
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>

        {/* 20-Second Interactive Taste Finder Quiz */}
        <TasteFinderQuiz lang={lang} onInspectLot={(lot) => setSelectedLot(lot)} />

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
          <div className="flex h-full flex-col overflow-y-auto bg-white px-4 py-3.5 sm:px-7 sm:py-6">
            <div className="flex items-start justify-between gap-3 border-b border-[var(--line)] pb-3 sm:pb-4">
              <div className="flex min-w-0 items-start gap-3 sm:gap-3.5">
                <img
                  src={selectedLot.image}
                  width={128}
                  height={128}
                  decoding="async"
                  alt={selectedLot.name[lang]}
                  className="h-11 w-11 shrink-0 rounded-[4px] border border-[var(--line)] object-cover sm:h-16 sm:w-16"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10px] uppercase tracking-[0.1em] sm:text-[10.5px] sm:tracking-[0.12em]">
                    <span className="text-[var(--brand)] font-semibold">
                      {selectedLot.code}
                    </span>
                    <span className="text-[var(--ink-3)]">·</span>
                    <span className="text-[var(--ink-3)]">
                      {selectedLot.process[lang]}
                    </span>
                  </div>
                  <h3
                    id="lot-drawer-title"
                    className="mt-0.5 text-[18px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--ink)] sm:mt-1 sm:text-[22px]"
                  >
                    {selectedLot.name[lang]}
                  </h3>
                  <p className="mt-0.5 text-[12px] leading-snug text-[var(--ink-2)] sm:text-[13px]">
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
            <dl className="divide-y divide-[var(--line)] border-b border-[var(--line)] text-[12px] leading-snug sm:text-[13px]">
              {[
                { k: lang === "vi" ? "Vùng trồng" : "Origin", v: selectedLot.origin[lang] },
                { k: lang === "vi" ? "Thành phần" : "Composition", v: selectedLot.composition[lang] },
                { k: lang === "vi" ? "Sơ chế" : "Process", v: selectedLot.process[lang] },
                { k: lang === "vi" ? "Mức rang" : "Roast", v: selectedLot.roast[lang] },
                { k: lang === "vi" ? "Quy cách" : "Packaging", v: selectedLot.packSizes[lang] },
                { k: lang === "vi" ? "Giá tham chiếu" : "Reference Price", v: selectedLot.priceRef[lang] },
              ].map((row) => (
                <div
                  key={row.k}
                  className="grid grid-cols-[84px_1fr] items-baseline gap-2 py-[3px] sm:grid-cols-12 sm:gap-3 sm:py-2"
                >
                  <dt className="font-mono text-[9.5px] uppercase tracking-[0.05em] text-[var(--ink-3)] sm:col-span-3 sm:text-[10.5px] sm:tracking-[0.06em]">
                    {row.k}
                  </dt>
                  <dd className="font-medium text-[var(--ink)] sm:col-span-9">
                    {row.v}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Sensory Breakdown */}
            <div className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-1 rounded-[4px] border border-[var(--line)] bg-[var(--surface)] px-3 py-2 sm:mt-3 sm:gap-y-1.5 sm:px-3.5 sm:py-2.5">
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
            <div className="mt-2.5 rounded-[4px] border-l-2 border-[var(--brand)] bg-[var(--surface)] px-3 py-2 sm:mt-3 sm:px-3.5 sm:py-2.5">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-[var(--brand)] sm:text-[10px]">
                {lang === "vi" ? "Gợi ý chọn gu & pha chế" : "Brewing & selection note"}
              </p>
              <p className="mt-0.5 text-[12px] leading-[1.45] text-[var(--ink-2)] sm:text-[13px] sm:leading-[1.5]">
                {selectedLot.brewTip[lang]}
              </p>
            </div>

            {/* Clean CTAs */}
            <div className="mt-2.5 grid grid-cols-2 gap-2 sm:mt-4">
              <a
                href={BRAND_LINKS.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 items-center justify-center text-center rounded-full bg-[var(--ink)] px-2 text-[12px] font-medium leading-tight text-white transition-colors hover:bg-[var(--brand)] sm:px-5 sm:text-[12.5px]"
              >
                {lang === "vi" ? "Đặt / Xin mẫu qua Zalo" : "Order / Sample via Zalo"}
              </a>
              <a
                href={BRAND_LINKS.shopee}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 items-center justify-center gap-1 rounded-full border border-[var(--line)] px-2 text-[12px] font-medium leading-tight text-[var(--ink)] transition-colors hover:border-[var(--ink)] sm:gap-1.5 sm:px-5 sm:text-[12.5px]"
              >
                {lang === "vi" ? "Mua lẻ trên Shopee" : "Buy Retail on Shopee"}
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
              </a>
              <Link
                href={`/san-pham/${selectedLot.id}/`}
                className="col-span-2 flex h-8 items-center justify-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 font-mono text-[10.5px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)] sm:h-9 sm:px-5 sm:text-[11px]"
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
