"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import type { Lang } from "@/data/brand";
import { BRAND_LINKS } from "@/data/brand";
import { OutboundClickTrackingLink } from "@/components/ShopeeClickTracking";

interface NavbarProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

const NAV_ITEMS = [
  { href: "#cau-chuyen", vi: "Câu chuyện", en: "Story" },
  { href: "#quy-trinh", vi: "Quy trình", en: "Process" },
  { href: "#vung-trong", vi: "Vùng trồng", en: "Terroir" },
  { href: "#portfolio", vi: "Portfolio", en: "Portfolio" },
  { href: "/si-quan-ca-phe/", vi: "Giá sỉ & B2B", en: "Wholesale" },
  { href: "/nhat-ky-nong-trai/", vi: "Nhật ký", en: "Journal" },
];

export default function Navbar({ lang, onLangChange }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLight = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isLight
          ? "bg-white/95 backdrop-blur-md text-[var(--ink)] border-b border-[var(--line)]"
          : "bg-transparent text-white border-b border-white/15"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:px-8">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="6 Thọ Coffee"
        >
          <span
            className={`flex h-9 w-9 items-center justify-center overflow-hidden rounded-full transition-colors ${
              isLight ? "bg-white ring-1 ring-[var(--line)]" : "bg-white/95"
            }`}
          >
            <img
              src="/images/logo.png"
              alt="Logo 6 Thọ Coffee"
              width={32}
              height={32}
              decoding="async"
              className="h-8 w-8 object-contain"
            />
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-[-0.02em]">
              6 Thọ Coffee
            </span>
            <span
              className={`font-mono text-[9.5px] uppercase tracking-[0.14em] mt-0.5 ${
                isLight ? "text-[var(--ink-3)]" : "text-white/75"
              }`}
            >
              Di Linh · Est. 30Y
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label={lang === "vi" ? "Điều hướng chính" : "Primary navigation"} className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-[13px] font-medium tracking-[-0.01em] transition-opacity hover:opacity-65 ${
                isLight ? "text-[var(--ink)]" : "text-white/90"
              }`}
            >
              {item[lang]}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Language Toggle */}
          <div
            className={`inline-flex items-center rounded-full p-0.5 text-[11px] font-mono ${
              isLight
                ? "border border-[var(--line)] bg-[var(--surface)]"
                : "border border-white/25 bg-black/20"
            }`}
            role="group"
            aria-label="Language switcher"
          >
            {(["vi", "en"] as const).map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLangChange(code)}
                  className={`cursor-pointer rounded-full px-2.5 py-1 uppercase transition-colors ${
                    active
                      ? isLight
                        ? "bg-[var(--ink)] text-white"
                        : "bg-white text-[var(--ink)]"
                      : isLight
                      ? "text-[var(--ink-2)] hover:text-[var(--ink)]"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          <OutboundClickTrackingLink
            href={BRAND_LINKS.shopee}
            eventType="shopee_store_click"
            clickSource="navbar_desktop"
            className={`inline-flex items-center gap-1 px-3 py-2 text-[12.5px] font-medium transition-opacity hover:opacity-70 ${
              isLight ? "text-[var(--ink-2)]" : "text-white/85"
            }`}
          >
            Shopee
            <ArrowUpRight className="h-3.5 w-3.5" />
          </OutboundClickTrackingLink>

          <a
            href="#hop-tac"
            className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-[12.5px] font-medium transition-colors ${
              isLight
                ? "bg-[var(--ink)] text-white hover:bg-[var(--brand)]"
                : "bg-white text-[var(--ink)] hover:bg-white/90"
            }`}
          >
            {lang === "vi" ? "Hợp tác & Mẫu thử" : "Partner & Samples"}
          </a>
        </div>

        {/* Mobile & Tablet Menu Button (< 1024px) */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => onLangChange(lang === "vi" ? "en" : "vi")}
            className={`cursor-pointer rounded-full px-3 py-1.5 font-mono text-[11px] uppercase ${
              isLight
                ? "border border-[var(--line)] text-[var(--ink)]"
                : "border border-white/30 text-white"
            }`}
          >
            {lang === "vi" ? "EN" : "VI"}
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="cursor-pointer p-2.5"
            aria-label={lang === "vi" ? "Mở hoặc đóng menu" : "Toggle navigation menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer (< 1024px) */}
      {menuOpen && (
        <div className="border-t border-[var(--line)] bg-white px-5 py-6 text-[var(--ink)] shadow-lg lg:hidden">
          <nav aria-label={lang === "vi" ? "Điều hướng di động" : "Mobile navigation"} className="flex flex-col divide-y divide-[var(--line)]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-3.5 text-[15px] font-medium"
              >
                {item[lang]}
              </a>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-2.5">
            <a
              href="#hop-tac"
              onClick={() => setMenuOpen(false)}
              className="flex h-11 items-center justify-center rounded-full bg-[var(--ink)] text-[13.5px] font-medium text-white"
            >
              {lang === "vi" ? "Hợp tác & Xin mẫu thử" : "Partner & Sample Request"}
            </a>
            <OutboundClickTrackingLink
              href={BRAND_LINKS.shopee}
              eventType="shopee_store_click"
              clickSource="navbar_mobile"
              className="flex h-11 items-center justify-center gap-1.5 rounded-full border border-[var(--line)] text-[13.5px] font-medium text-[var(--ink)]"
            >
              {lang === "vi" ? "Gian hàng Shopee chính hãng" : "Official Shopee Store"}
              <ArrowUpRight className="h-4 w-4" />
            </OutboundClickTrackingLink>
          </div>
        </div>
      )}
    </header>
  );
}
