import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  BRAND_LINKS,
  CERTIFICATES,
  CERTIFICATE_NOTE,
  COMPANY_META,
  GRIND_LEVELS,
  WHOLESALE_MATRIX,
} from "@/data/brand";
import { OutboundClickTrackingLink } from "@/components/ShopeeClickTracking";
import SubpageShell from "@/components/SubpageShell";
import PrintProfileButton from "@/components/PrintProfileButton";
import PartnerSection from "@/components/PartnerSection";
import { BlendRatioBar, GrindVisual } from "@/components/CoffeeVisuals";

export const metadata: Metadata = {
  title: "Cung ứng sỉ cà phê nguyên chất cho Quán & Đại lý · Hồ sơ Năng lực",
  description:
    "Nguồn sỉ cà phê rang mộc Hot Air 5 Không trực tiếp từ nông trại 9 ha Di Linh, Lâm Đồng. Hỗ trợ gửi mẫu thử, phối trộn riêng cho quán, xuất hóa đơn VAT từ Công ty TNHH 6 Thọ Coffee.",
  alternates: {
    canonical: "https://6thocoffee.com/si-quan-ca-phe/",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://6thocoffee.com/si-quan-ca-phe/",
    siteName: "6 Thọ Coffee",
    title: "Giá sỉ Cà phê Rang mộc & Hồ sơ Năng lực · Công ty TNHH 6 Thọ Coffee",
    description:
      "Cung ứng trực tiếp 6 dòng chủ lực & phối trộn riêng (Gu Cá Tính) cho quán cà phê, khách sạn, đại lý. Có hóa đơn VAT.",
    images: [{ url: "/images/og-6thocoffee.jpg", width: 1200, height: 630 }],
  },
};

export default function WholesalePage() {
  return (
    <SubpageShell breadcrumb={[{ label: "Sỉ cho Quán & Hồ sơ Năng lực B2B" }]}>
      {/* Hero & Printable Company Profile Header */}
      <section className="border-b border-[var(--line)] bg-white">
        <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow-mono">
                Hồ sơ Năng lực & Cung ứng Sỉ B2B · From Farm to Cup
              </p>
              <h1 className="display-section mt-3 text-[clamp(2rem,4.2vw,3.35rem)] font-medium text-[var(--ink)]">
                Nguồn hạt rang mộc ổn định trực tiếp từ nông trại 9 ha Di Linh.
              </h1>
              <p className="mt-4 max-w-[60ch] text-[15.5px] leading-[1.7] text-[var(--ink-2)]">
                Không qua thương lái trung gian. Công ty TNHH 6 Thọ Coffee chủ động từ vùng trồng triền núi Blah Yằng, sơ chế Natural · Honey · Anaerobic đến máy rang Hot Air hồi khí — giao hạt tươi đồng nhất cho quán cà phê, khách sạn và đối tác phân phối toàn quốc.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 print:hidden">
                <a
                  href="#phieu-yeu-cau"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-[var(--ink)] px-6 text-[13.5px] font-medium text-white transition-colors hover:bg-[var(--brand)]"
                >
                  Xin mẫu thử và báo giá sỉ
                </a>
                <PrintProfileButton />
                <OutboundClickTrackingLink
                  href={BRAND_LINKS.zaloUrl}
                  eventType="zalo_click"
                  clickSource="wholesale_intro"
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[var(--line)] px-5 text-[13px] font-medium text-[var(--ink)] hover:border-[var(--ink)]"
                >
                  <span>Zalo sỉ: {BRAND_LINKS.zaloDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </OutboundClickTrackingLink>
              </div>
            </div>

            {/* Verified Legal Dossier Box */}
            <div className="rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-5 lg:col-span-4">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[var(--brand)]">
                Thông tin pháp nhân & Chứng nhận
              </p>
              <dl className="mt-3 space-y-2 text-[13px]">
                <div>
                  <dt className="font-mono text-[10px] uppercase text-[var(--ink-3)]">
                    Đơn vị xuất hóa đơn VAT
                  </dt>
                  <dd className="font-semibold text-[var(--ink)]">
                    {COMPANY_META.legalName.vi}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase text-[var(--ink-3)]">
                    Mã số thuế · Ngày thành lập
                  </dt>
                  <dd className="font-mono text-[var(--ink)]">
                    {COMPANY_META.mst} · {COMPANY_META.incorporationDate}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase text-[var(--ink-3)]">
                    Chứng nhận chất lượng
                  </dt>
                  <dd className="text-[var(--ink-2)]">
                    {CERTIFICATE_NOTE.vi}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase text-[var(--ink-3)]">
                    Nông trại & Xưởng rang
                  </dt>
                  <dd className="text-[var(--ink-2)]">
                    {COMPANY_META.addressCurrent.vi}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* 4 B2B Commitments */}
          <div className="mt-12 grid gap-5 border-t border-[var(--line)] pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: "01",
                title: "Thử mẫu trước khi chốt",
                desc: "Gửi mẫu rang tươi 200g–500g để chủ quán tự test trên máy pha và phin thực tế tại quán.",
              },
              {
                num: "02",
                title: "Phối gu riêng (Gu Cá Tính)",
                desc: "Điều chỉnh tỷ lệ Robusta, Arabica, Culi, Liberica bám sát menu đen, sữa đá, bạc xỉu, cà phê muối.",
              },
              {
                num: "03",
                title: "Rang mới theo lịch định kỳ",
                desc: "Công nghệ Hot Air hồi khí 5 Không giúp ổn định hương vị giữa các mẻ, hạn chế cháy khét dầu.",
              },
              {
                num: "04",
                title: "Hóa đơn VAT và hồ sơ xưởng",
                desc: "Công ty TNHH 6 Thọ Coffee xuất hóa đơn. Xem ngày cấp và tình trạng từng hồ sơ ở bên dưới.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-[4px] border border-[var(--line)] bg-[var(--surface-subtle)] p-5"
              >
                <span className="font-mono text-[11px] font-semibold text-[var(--brand)]">
                  {item.num}
                </span>
                <h2 className="mt-2 text-[16px] font-semibold text-[var(--ink)]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--ink-2)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 Core Wholesale Releases with Visual Blend Ratio Bars */}
      <section className="cv-auto border-b border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20">
          <p className="eyebrow-mono">Danh mục sỉ chủ lực</p>
          <h2 className="display-section mt-2 text-[clamp(1.75rem,3.4vw,2.6rem)] font-medium text-[var(--ink)]">
            6 dòng cà phê chủ lực & thông số phối trộn
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {WHOLESALE_MATRIX.map((row) => (
              <article
                key={row.code}
                className="flex flex-col justify-between rounded-[4px] border border-[var(--line)] bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-semibold text-[var(--brand)]">
                      {row.code}
                    </span>
                    <span className="font-mono text-[10.5px] text-[var(--ink-3)]">
                      {row.format.vi}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-[17px] font-semibold text-[var(--ink)]">
                    {row.name.vi}
                  </h3>
                  <div className="mt-3.5">
                    <BlendRatioBar segments={row.segments} lang="vi" />
                  </div>
                  <p className="mt-3.5 text-[13px] leading-[1.55] text-[var(--ink-2)]">
                    {row.profile.vi}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--line)] pt-3">
                  <span className="font-mono text-[11px] text-[var(--ink)]">
                    {row.brew.vi}
                  </span>
                  <Link
                    href={`/san-pham/${
                      row.code === "ST-01"
                        ? "gu-nguyen-ban"
                        : row.code === "ST-02"
                        ? "gu-sanh-dieu"
                        : row.code === "ST-03"
                        ? "gu-phe-manh"
                        : row.code === "ST-04"
                        ? "gu-hoan-hao"
                        : row.code === "ST-05"
                        ? "cold-brew-hoa-dat"
                        : "cold-brew-huong-rung"
                    }/`}
                    className="font-mono text-[11px] text-[var(--brand)] hover:text-[var(--ink)] print:hidden"
                  >
                    Chi tiết →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Calibrated Grind Sizes & Proof Strip */}
      <section className="cv-auto border-b border-[var(--line)] bg-white">
        <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20">
          <p className="eyebrow-mono">Chuẩn cỡ xay & Chứng nhận đối chứng</p>
          <h2 className="mt-2 text-[22px] font-medium tracking-[-0.025em] text-[var(--ink)]">
            Hỗ trợ giao nguyên hạt hoặc xay chuẩn 5 cấp độ theo máy của quán
          </h2>

          <div className="mt-6 grid border-t border-l border-[var(--line)] sm:grid-cols-2 lg:grid-cols-5">
            {GRIND_LEVELS.map((g) => (
              <div
                key={g.step}
                className="border-r border-b border-[var(--line)] p-5"
              >
                <GrindVisual step={g.step} />
                <p className="text-[14.5px] font-semibold text-[var(--ink)]">
                  {g.step} · {g.name.vi}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[var(--ink-3)]">
                  {g.texture.vi}
                </p>
                <p className="mt-2 font-mono text-[11px] font-medium text-[var(--brand)]">
                  {g.methods.vi}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {CERTIFICATES.map((cert) => (
              <div
                key={cert.id}
                className="flex items-start gap-4 rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-4"
              >
                <img
                  src={cert.image}
                  width={76}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  alt={cert.title.vi}
                  className="h-24 w-20 shrink-0 rounded-[3px] border border-[var(--line)] object-cover"
                />
                <div>
                  <span className="font-mono text-[10.5px] font-semibold text-[var(--brand)]">
                    {cert.code}
                  </span>
                  <h3 className="mt-0.5 text-[15px] font-semibold text-[var(--ink)]">
                    {cert.title.vi}
                  </h3>
                  <p className="mt-1 text-[12.5px] text-[var(--ink-2)]">
                    {cert.issuer.vi}
                  </p>
                  <p className="mt-1 flex items-center gap-1 font-mono text-[11px] text-[var(--ink-3)]">
                    {cert.date.vi}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Wholesale Inquiry Form */}
      <div className="print:hidden">
        <PartnerSection lang="vi" />
      </div>
    </SubpageShell>
  );
}
