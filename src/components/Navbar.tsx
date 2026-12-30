"use client";

import { useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BRAND_LINKS, FARM_CHAPTERS, type Lang } from "@/data/brand";
import { OutboundClickTrackingLink } from "@/components/ShopeeClickTracking";

interface NavbarProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

const navigation = [
  { href: "#nhan-su", vi: "Nhà 6 Thọ", en: "Our family" },
  { href: "#portfolio", vi: "Cà phê", en: "Coffee", compact: true },
  { href: "/si-quan-ca-phe/", vi: "Sỉ cho quán", en: "Wholesale", compact: true },
  { href: "/nhat-ky-nong-trai/", vi: "Nhật ký", en: "Journal" },
];

export default function Navbar({ lang, onLangChange }: NavbarProps) {
  const menu = useRef<HTMLDialogElement>(null);
  const vi = lang === "vi";
  const language = (
    <button
      type="button"
      className="farm-language"
      onClick={() => onLangChange(vi ? "en" : "vi")}
      aria-label={vi ? "Switch to English" : "Chuyển sang tiếng Việt"}
    >
      {vi ? "EN" : "VI"}
    </button>
  );

  return (
    <header className="farm-header">
      <nav aria-label={vi ? "Điều hướng chính" : "Main navigation"} className="farm-inner">
        <a className="farm-name" href="#top">
          <span><img src="/images/real/emblem.webp" alt="" width={594} height={594} /></span>
          6 Thọ Coffee
        </a>
        {navigation.map(link => (
          <a key={link.href} href={link.href} className={link.compact ? "" : "farm-wide"}>
            {link[lang]}
          </a>
        ))}
        <OutboundClickTrackingLink
          className="farm-wide farm-store"
          href={BRAND_LINKS.shopee}
          eventType="shopee_store_click"
          clickSource="navbar_desktop"
        >
          Shopee <ArrowUpRight size={15} aria-hidden="true" />
        </OutboundClickTrackingLink>
        <div className="farm-wide">{language}</div>
        <button
          type="button"
          className="farm-menu-toggle"
          aria-haspopup="dialog"
          aria-label={vi ? "Mở mục lục" : "Open navigation"}
          onClick={() => menu.current?.showModal()}
        >
          <span className="farm-wide">{vi ? "Mục lục" : "Contents"}</span>
          <Menu size={21} aria-hidden="true" />
        </button>
      </nav>
      <dialog
        ref={menu}
        className="native-drawer farm-menu"
        aria-label={vi ? "Mục lục" : "Navigation"}
        {...({ closedby: "any" } as Record<string, string>)}
        onPointerDown={e => { if (e.target === e.currentTarget) menu.current?.close(); }}
      >
        <div className="min-h-full px-6 py-5">
          <div className="mb-4 flex items-center gap-4">
            <p className="farm-label mr-auto">{vi ? "Mục lục" : "Navigation"}</p>
            {language}
            <form method="dialog">
              <button className="farm-close" aria-label={vi ? "Đóng mục lục" : "Close menu"}>
                <X size={20} aria-hidden="true" />
              </button>
            </form>
          </div>
          <div className="farm-menu-links" onClick={e => {
            if ((e.target as Element).closest("a")) menu.current?.close();
          }}>
            <a href="#nhan-su">{vi ? "Gặp nhà 6 Thọ" : "Meet the family"}</a>
            <a href="#gu-nguyen-ban">{vi ? "Gu Nguyên Bản" : "Gu Nguyen Ban"}</a>
            {FARM_CHAPTERS.map(link => <a key={link.href} href={link.href}>{link[lang]}</a>)}
            {navigation.filter(link => link.href.startsWith("/")).map(link => (
              <a key={link.href} href={link.href}>{link[lang]} <ArrowUpRight size={16} aria-hidden="true" /></a>
            ))}
            <OutboundClickTrackingLink
              className="text-[var(--brand)]"
              href={BRAND_LINKS.shopee}
              eventType="shopee_store_click"
              clickSource="navbar_mobile"
            >
              {vi ? "Gian hàng Shopee" : "Shopee store"} <ArrowUpRight size={16} aria-hidden="true" />
            </OutboundClickTrackingLink>
          </div>
        </div>
      </dialog>
    </header>
  );
}
