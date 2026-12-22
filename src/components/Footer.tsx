import { ArrowUpRight } from "lucide-react";
import type { Lang } from "@/data/brand";
import { BRAND_LINKS, COMPANY_META } from "@/data/brand";
import { OutboundClickTrackingLink } from "@/components/ShopeeClickTracking";

interface FooterProps {
  lang: Lang;
}

export default function Footer({ lang }: FooterProps) {
  return (
    <footer className="cv-auto bg-[#141412] text-white">
      {/* Quiet Monumental Closing Statement (Cà Kể architectural finale) */}
      <div className="border-b border-white/12">
        <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">
            6 Thọ Coffee · From Farm to Cup
          </p>
          <h2 className="display-section mt-4 max-w-[22ch] text-[clamp(1.9rem,4vw,3.35rem)] font-medium text-white">
            {lang === "vi" ? (
              <>
                Cà phê tử tế bắt đầu từ những{" "}
                <span className="font-serif italic font-normal text-white/85">
                  người nông dân tử tế.
                </span>
              </>
            ) : (
              <>
                Honest coffee begins with{" "}
                <span className="font-serif italic font-normal text-white/85">
                  honest farmers.
                </span>
              </>
            )}
          </h2>
          <p className="mt-4 max-w-[54ch] text-[14.5px] leading-[1.7] text-white/65">
            {lang === "vi"
              ? "Mang theo hương vị nhà từ 9 ha đất đỏ bazan triền núi Blah Yằng, Di Linh — mỗi mùa vụ vẫn được viết tiếp bằng đôi tay của hai thế hệ."
              : "Carrying the taste of home from 9 hectares on Blah Yang mountain, Di Linh — written harvest by harvest across two generations."}
          </p>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Summary */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white">
                <img
                  src="/images/logo.png"
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  alt="Logo 6 Thọ Coffee"
                  className="h-9 w-9 object-contain"
                />
              </span>
              <div>
                <div className="text-[16px] font-semibold tracking-[-0.02em]">
                  6 Thọ Coffee
                </div>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                  Mang theo hương vị nhà
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-1.5 text-[13px] leading-[1.65] text-white/65">
              <p className="font-medium text-white/90">
                {COMPANY_META.legalName[lang]}
              </p>
              <p>
                {lang === "vi" ? "Mã số thuế" : "Tax ID"}:{" "}
                <span className="font-mono text-white/85">{COMPANY_META.mst}</span>{" "}
                · {lang === "vi" ? "Cấp ngày" : "Est."} {COMPANY_META.incorporationDate}
              </p>
              <p>{COMPANY_META.addressCurrent[lang]}</p>
              <p className="text-[12px] text-white/45">
                {COMPANY_META.householdEntity[lang]}
              </p>
            </div>
          </div>

          {/* Index Column */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
              {lang === "vi" ? "Điều hướng" : "Navigation"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/75">
              {[
                { href: "#cau-chuyen", vi: "Câu chuyện 2 thế hệ", en: "Two-Generation Story" },
                { href: "#quy-trinh", vi: "6 khâu chế biến", en: "6 Processing Stages" },
                { href: "#vung-trong", vi: "Vùng trồng & Sơ chế", en: "Terroir & Processing" },
                { href: "#nang-luc", vi: "Năng lực & Chứng nhận", en: "Capabilities & Proof" },
                { href: "#nhan-su", vi: "Đội ngũ & Dấu ấn", en: "People & Milestones" },
                { href: "#portfolio", vi: "Portfolio cà phê", en: "Coffee Portfolio" },
                { href: "/si-quan-ca-phe/", vi: "Giá sỉ Quán & Hồ sơ PDF", en: "Wholesale & PDF Profile" },
                { href: "/nhat-ky-nong-trai/", vi: "Nhật ký Nông trại", en: "Di Linh Farm Journal" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Verified Channels Only */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/50">
              {lang === "vi" ? "Liên hệ & Kênh chính thức" : "Direct & Official Channels"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/75">
              <li>
                <a
                  href={BRAND_LINKS.hotlineTel}
                  className="transition-colors hover:text-white"
                >
                  Hotline: {BRAND_LINKS.hotlineDisplay}
                </a>
              </li>
              <li>
                <OutboundClickTrackingLink
                  href={BRAND_LINKS.zaloUrl}
                  eventType="zalo_click"
                  clickSource="footer_contact"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  Zalo: {BRAND_LINKS.zaloDisplay}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </OutboundClickTrackingLink>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND_LINKS.email}`}
                  className="transition-colors hover:text-white"
                >
                  Email: {BRAND_LINKS.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              <OutboundClickTrackingLink
                href={BRAND_LINKS.shopee}
                eventType="shopee_store_click"
                clickSource="footer_badge"
                className="inline-flex items-center gap-1 rounded-full border border-white/18 px-3.5 py-1.5 font-mono text-[11px] text-white/80 transition-colors hover:border-white hover:text-white"
              >
                Shopee (4.9★)
                <ArrowUpRight className="h-3 w-3" />
              </OutboundClickTrackingLink>
              {[
                { label: "Facebook", href: BRAND_LINKS.facebook },
                { label: "TikTok", href: BRAND_LINKS.tiktok },
              ].map((ch) => (
                <a
                  key={ch.label}
                  href={ch.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/18 px-3.5 py-1.5 font-mono text-[11px] text-white/80 transition-colors hover:border-white hover:text-white"
                >
                  {ch.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
              <OutboundClickTrackingLink
                href={BRAND_LINKS.zaloUrl}
                eventType="zalo_click"
                clickSource="footer_badge"
                className="inline-flex items-center gap-1 rounded-full border border-white/18 px-3.5 py-1.5 font-mono text-[11px] text-white/80 transition-colors hover:border-white hover:text-white"
              >
                Zalo
                <ArrowUpRight className="h-3 w-3" />
              </OutboundClickTrackingLink>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/12 pt-6 font-mono text-[11px] text-white/45 sm:flex-row">
          <span>© 2026 {COMPANY_META.legalName[lang]}.</span>
          <span>
            OCOP 3★ (QĐ 02/QĐ-UBND) · ATTP (09/2023/NNPTNT-DILINH)
          </span>
        </div>
      </div>
    </footer>
  );
}
