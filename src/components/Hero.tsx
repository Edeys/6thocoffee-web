"use client";

import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import type { Lang } from "@/data/brand";
import { COMPANY_META } from "@/data/brand";

interface HeroProps {
  lang: Lang;
}

const SLIDES = [
  {
    src: "/images/real/hero-drying.webp?v=2",
    srcSet: "/images/real/hero-drying-800.webp 800w, /images/real/hero-drying.webp?v=2 1440w",
    width: 1440,
    height: 960,
    altVi: "Giàn phơi cà phê thực tế tại nông trại 9 ha 6 Thọ Coffee, Di Linh",
    altEn: "Sun-drying raised beds at 6 Tho Coffee's 9-hectare farm in Di Linh",
    captionVi: "Giàn phơi nắng tự nhiên giữa vườn 9 ha · Triền núi Blah Yằng, Di Linh",
    captionEn: "Natural raised drying beds across 9 ha · Blah Yang slopes, Di Linh",
  },
  {
    src: "/images/real/hero-cherries.webp?v=2",
    srcSet: "/images/real/hero-cherries-800.webp 800w, /images/real/hero-cherries.webp?v=2 1600w",
    width: 1600,
    height: 1067,
    altVi: "Rổ cà phê chín đỏ tuyển chọn trên nông trại 6 Thọ Coffee, Di Linh",
    altEn: "Basket of hand-selected ripe red cherries at 6 Tho Coffee Farm, Di Linh",
    captionVi: "Thu hái chọn lọc quả chín đỏ >95–98% ngay tại nông trại",
    captionEn: "Hand-selected >95–98% ripe red cherries directly at origin",
  },
];

export default function Hero({ lang }: HeroProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[88svh] max-h-[960px] w-full flex-col justify-end overflow-hidden bg-[#121210] text-white"
    >
      {/* Crossfading Full-Bleed Authentic 6 Thọ Farm Photography */}
      {SLIDES.map((slide, idx) => {
        const isFirst = idx === 0;
        return (
          <div
            key={slide.src}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-out ${
              idx === active ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={idx !== active}
          >
            <img
              src={slide.src}
              srcSet={slide.srcSet}
              sizes="100vw"
              width={slide.width}
              height={slide.height}
              fetchPriority={isFirst ? "high" : "low"}
              loading={isFirst ? "eager" : "lazy"}
              decoding={isFirst ? "sync" : "async"}
              alt={lang === "vi" ? slide.altVi : slide.altEn}
              className="h-full w-full object-cover object-center scale-[1.01]"
            />
          </div>
        );
      })}

      {/* Disciplined Architectural Scrim */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,16,14,0.52) 0%, rgba(16,16,14,0.22) 38%, rgba(16,16,14,0.78) 100%)",
        }}
      />

      {/* Top Subtle Farm Provenance Bar */}
      <div className="relative z-10 mx-auto hidden w-full max-w-[1320px] items-center justify-between px-5 pt-24 sm:flex sm:px-8">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/85">
          {COMPANY_META.terroir[lang]}
        </span>
        <span className="font-mono text-[11px] tracking-[0.14em] text-white/80">
          {COMPANY_META.coordinates} · OCOP 3★
        </span>
      </div>

      {/* Main Monumental Editorial Content */}
      <div className="relative z-10 mx-auto mt-auto w-full max-w-[1320px] px-5 pb-12 pt-28 sm:px-8 sm:pb-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-white/85">
              {lang === "vi"
                ? "From Farm to Cup · Công ty TNHH 6 Thọ Coffee"
                : "From Farm to Cup · 6 Tho Coffee Company Limited"}
            </p>

            <h1 className="display-hero mt-4 text-[clamp(2.4rem,5.4vw,4.5rem)] font-medium text-white">
              {lang === "vi" ? (
                <>
                  Mỗi hạt cà phê mang theo{" "}
                  <span className="font-serif italic font-normal text-white/95">
                    hương vị nhà.
                  </span>
                </>
              ) : (
                <>
                  Every bean carries the{" "}
                  <span className="font-serif italic font-normal text-white/95">
                    taste of home.
                  </span>
                </>
              )}
            </h1>

            <p className="mt-5 max-w-[54ch] text-[15.5px] leading-[1.65] text-white/88 sm:text-[17px]">
              {lang === "vi"
                ? "Nông trại cà phê 2 thế hệ tại triền núi Blah Yằng, Di Linh — nơi ba giữ cái gốc rang mộc hơn 30 năm, còn thế hệ sau trực tiếp sơ chế Natural, Honey, lên men yếm khí và rang Hot Air hồi khí ngay tại nguồn."
                : "A two-generation family coffee farm and processing mill on Blah Yang slopes, Di Linh — preserving 30 years of pure-roast roots while pioneering Natural, Honey, Anaerobic processing and Hot Air roasting at origin."}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#quy-trinh"
                className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-[13.5px] font-medium text-[var(--ink)] transition-colors hover:bg-white/90"
              >
                {lang === "vi" ? "Khám phá 6 khâu chế biến" : "Explore 6 Processing Stages"}
              </a>
              <a
                href="#nhan-su"
                className="inline-flex h-11 items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 text-[13.5px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                {lang === "vi" ? "Con người & Năng lực" : "People & Capabilities"}
              </a>
            </div>
          </div>

          {/* Bottom-Right Minimal Slide Control & Scroll Cue */}
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/20 pt-5 lg:col-span-4 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
            <div className="min-w-0 flex-1 text-left lg:flex-none lg:text-right">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/70">
                0{active + 1} / 0{SLIDES.length}
              </div>
              <p className="mt-1 text-[12.5px] leading-[1.45] text-white/90">
                {lang === "vi" ? SLIDES[active].captionVi : SLIDES[active].captionEn}
              </p>
              <div className="mt-2.5 flex items-center gap-1.5 lg:justify-end">
                {SLIDES.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={lang === "vi" ? `Xem ảnh ${idx + 1}` : `View slide ${idx + 1}`}
                    aria-pressed={idx === active}
                    className={`h-1 cursor-pointer transition-all ${
                      idx === active ? "w-8 bg-white" : "w-4 bg-white/35 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>

            <a
              href="#chi-so"
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] text-white/80 transition-colors hover:text-white lg:mt-6"
            >
              <span>{lang === "vi" ? "Cuộn xuống" : "Scroll"}</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
