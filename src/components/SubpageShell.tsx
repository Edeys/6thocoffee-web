import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BRAND_LINKS, CERTIFICATE_NOTE, COMPANY_META, type PortfolioLot } from "@/data/brand";
import { OutboundClickTrackingLink, ShopeeClickTrackingLink } from "@/components/ShopeeClickTracking";

interface SubpageShellProps {
  children: React.ReactNode;
  breadcrumb: { label: string; href?: string }[];
  product?: PortfolioLot;
}

export default function SubpageShell({
  children,
  breadcrumb,
  product,
}: SubpageShellProps) {
  function shopeeLink(clickSource: string, className: string, iconSize?: string) {
    const label = (
      <>
        Shopee
        {iconSize && <ArrowUpRight className={iconSize} aria-hidden="true" />}
      </>
    );
    if (product) {
      return (
        <ShopeeClickTrackingLink
          href={product.shopeeUrl}
          productId={product.id}
          productName={product.name.vi}
          clickSource={clickSource}
          className={className}
        >
          {label}
        </ShopeeClickTrackingLink>
      );
    }
    return (
      <OutboundClickTrackingLink
        href={BRAND_LINKS.shopee}
        eventType="shopee_store_click"
        clickSource={clickSource}
        className={className}
      >
        {label}
      </OutboundClickTrackingLink>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[var(--ink)] [--bar:104px] lg:[--bar:65px]">
      {/* Pure CSS Scroll-Driven Reading Progress Indicator */}
      <div id="scroll-progress" className="print:hidden" aria-hidden="true" />

      {/* Clean Fixed Architectural Subpage Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-white/95 backdrop-blur-md print:hidden">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between whitespace-nowrap px-4 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white ring-1 ring-[var(--line)]">
              <img
                src="/images/real/emblem.webp"
                alt="Logo 6 Thọ Coffee"
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
              />
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-[15px] font-semibold tracking-[-0.02em]">
                6 Thọ Coffee
              </span>
              <span className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.04em] text-[var(--ink-3)] min-[360px]:tracking-[0.14em]">
                Di Linh · Lâm Đồng
              </span>
            </div>
          </Link>

          <nav
            aria-label="Điều hướng trang phụ"
            className="hidden items-center gap-6 lg:flex"
          >
            <Link
              href="/#portfolio"
              className="text-[13px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)]"
            >
              Cà phê
            </Link>
            <Link
              href="/si-quan-ca-phe/"
              className="text-[13px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)]"
            >
              Sỉ cho Quán & B2B
            </Link>
            <Link
              href="/nhat-ky-nong-trai/"
              className="text-[13px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)]"
            >
              Nhật ký Nông trại
            </Link>
            {shopeeLink(
              "subpage_header",
              "inline-flex items-center gap-1 text-[13px] font-medium text-[var(--ink-2)] hover:text-[var(--ink)]",
              "h-3.5 w-3.5"
            )}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] px-3.5 text-[12.5px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Trang chủ</span>
            </Link>
            <OutboundClickTrackingLink
              href={BRAND_LINKS.zaloUrl}
              eventType="zalo_click"
              clickSource="subpage_header"
              className="hidden h-9 items-center justify-center rounded-full bg-[var(--ink)] px-4 text-[12.5px] font-medium text-white transition-colors hover:bg-[var(--brand)] sm:inline-flex"
            >
              Zalo {BRAND_LINKS.zaloDisplay}
            </OutboundClickTrackingLink>
          </div>
        </div>

        {/* Compact navigation below the desktop breakpoint */}
        <nav
          aria-label="Điều hướng nhanh di động"
          className="no-scrollbar flex items-center gap-3 overflow-x-auto border-t border-[var(--line)] bg-[var(--surface-subtle)] px-4 py-2.5 text-[12px] font-medium text-[var(--ink-2)] min-[390px]:gap-4 sm:px-8 lg:hidden"
        >
          <Link href="/#portfolio" className="shrink-0 whitespace-nowrap hover:text-[var(--ink)]">
            Cà phê
          </Link>
          <Link href="/si-quan-ca-phe/" className="shrink-0 whitespace-nowrap hover:text-[var(--ink)]">
            Giá sỉ & PDF
          </Link>
          <Link href="/nhat-ky-nong-trai/" className="shrink-0 whitespace-nowrap hover:text-[var(--ink)]">
            Nhật ký<span className="max-[390px]:hidden"> nông trại</span>
          </Link>
          {shopeeLink(
            "subpage_mobile_strip",
            "inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[var(--brand)]",
            "h-3 w-3"
          )}
        </nav>
      </header>

      {/* Breadcrumb Bar */}
      <div className="border-b border-[var(--line)] bg-[var(--surface-subtle)] print:hidden">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-2 px-5 py-3 font-mono text-[11px] text-[var(--ink-3)] sm:px-8"
        >
          <Link href="/" className="hover:text-[var(--ink)]">
            Trang chủ
          </Link>
          {breadcrumb.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-2">
              <span aria-hidden="true">/</span>
              {item.href ? (
                <Link href={item.href} className="hover:text-[var(--ink)]">
                  {item.label}
                </Link>
              ) : (
                <span className="font-medium text-[var(--ink)]">{item.label}</span>
              )}
            </span>
          ))}
        </nav>
      </div>

      <main>{children}</main>

      {/* Compact Verified Legal Footer */}
      <footer className="border-t border-[var(--line)] bg-[#141412] text-white print:bg-white print:text-black">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center">
          <div className="space-y-1 max-w-[72ch] text-[13px] text-white/75 print:text-black">
            <p className="font-semibold text-white print:text-black">
              {COMPANY_META.legalName.vi} · MST {COMPANY_META.mst}
            </p>
            <p>{COMPANY_META.addressCurrent.vi}</p>
            <p className="font-mono text-[11px] text-white/75 print:text-black/70">
              {CERTIFICATE_NOTE.vi} · Hotline{" "}
              {BRAND_LINKS.hotlineDisplay} · Zalo {BRAND_LINKS.zaloDisplay}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 print:hidden">
            <Link
              href="/si-quan-ca-phe/"
              className="rounded-full border border-white/20 px-4 py-1.5 font-mono text-[11px] text-white/85 hover:border-white"
            >
              Sỉ cho Quán & PDF
            </Link>
            <Link
              href="/nhat-ky-nong-trai/"
              className="rounded-full border border-white/20 px-4 py-1.5 font-mono text-[11px] text-white/85 hover:border-white"
            >
              Nhật ký Nông trại
            </Link>
            {shopeeLink(
              "subpage_footer",
              "rounded-full border border-white/20 px-4 py-1.5 font-mono text-[11px] text-white/85 hover:border-white"
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
