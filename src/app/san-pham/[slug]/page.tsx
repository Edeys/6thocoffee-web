import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import {
  BRAND_LINKS,
  COMPANY_META,
  FARM_STORY,
  PORTFOLIO_LOTS,
  WHOLESALE_MATRIX,
} from "@/data/brand";
import SubpageShell from "@/components/SubpageShell";
import { BlendRatioBar } from "@/components/CoffeeVisuals";
import {
  OutboundClickTrackingLink,
  ShopeeClickTrackingLink,
} from "@/components/ShopeeClickTracking";

export function generateStaticParams() {
  return PORTFOLIO_LOTS.map((lot) => ({ slug: lot.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const lot = PORTFOLIO_LOTS.find((l) => l.id === slug);
  if (!lot) return {};

  const title = `${lot.name.vi} · ${lot.subtitle.vi}`;
  const description = `${lot.name.vi} — ${lot.composition.vi}. ${lot.process.vi}, ${lot.roast.vi}. ${lot.brewTip.vi}`;
  const url = `https://6thocoffee.com/san-pham/${lot.id}/`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "vi_VN",
      url,
      siteName: "6 Thọ Coffee",
      title: `${lot.name.vi} · 6 Thọ Coffee`,
      description,
      images: [
        {
          url: "/images/og-6thocoffee.jpg",
          width: 1200,
          height: 630,
          alt: `${lot.name.vi} — 6 Thọ Coffee Di Linh`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${lot.name.vi} · 6 Thọ Coffee`,
      description,
      images: ["/images/og-6thocoffee.jpg"],
    },
  };
}

function MeterRow({ label, val }: { label: string; val: number }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-3)]">
        {label}
      </span>
      <div className="flex items-center gap-1" aria-label={`${label}: ${val}/5`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={`h-2 w-5 ${
              n <= val ? "bg-[var(--brand)]" : "bg-[var(--line)]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lot = PORTFOLIO_LOTS.find((l) => l.id === slug);
  if (!lot) notFound();

  const wholesaleMatch = WHOLESALE_MATRIX.find((w) => w.code === lot.code);
  const related = PORTFOLIO_LOTS.filter((l) => l.id !== lot.id).slice(0, 3);
  const purchaseClass = "inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-[var(--brand)] px-2.5 min-[360px]:px-4 text-[13.5px] font-medium text-white transition-colors hover:bg-[var(--brand-hover)]";

  const productSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Trang chủ",
            item: "https://6thocoffee.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Danh mục cà phê",
            item: "https://6thocoffee.com/#portfolio",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: lot.name.vi,
            item: `https://6thocoffee.com/san-pham/${lot.id}/`,
          },
        ],
      },
      {
        "@type": "Product",
        name: `${lot.name.vi} — 6 Thọ Coffee`,
        sku: lot.code,
        description: `${lot.composition.vi}. ${lot.process.vi}. ${lot.brewTip.vi}`,
        image: `https://6thocoffee.com${lot.image}`,
        url: `https://6thocoffee.com/san-pham/${lot.id}/`,
        countryOfOrigin: "VN",
        brand: {
          "@type": "Brand",
          name: "6 Thọ Coffee",
        },
        manufacturer: {
          "@type": "Organization",
          name: COMPANY_META.legalName.vi,
          url: "https://6thocoffee.com/",
        },
        ...(lot.id === "gu-nguyen-ban"
          ? {
              hasCertification: {
                "@type": "Certification",
                name: "Sản phẩm OCOP 3 Sao Huyện Di Linh",
                validFrom: "2024-01-02",
                validUntil: "2027-01-02",
                certificationIdentification: "QĐ 02/QĐ-UBND",
                issuedBy: {
                  "@type": "Organization",
                  name: "UBND Huyện Di Linh, Tỉnh Lâm Đồng",
                },
              },
            }
          : {}),
      },
    ],
  };

  return (
    <SubpageShell
      product={lot}
      breadcrumb={[
        { label: "Cà phê", href: "/#portfolio" },
        { label: lot.name.vi },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <article className="mx-auto max-w-[1320px] px-5 py-4 sm:px-8 sm:py-10 lg:py-16">
        <div className="grid gap-x-7 gap-y-3 md:grid-cols-12 md:items-start md:gap-y-5 lg:gap-x-12">
          <div className="md:col-span-7 md:col-start-6 md:row-start-1">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
              <span className="rounded-full bg-[var(--brand-soft)] px-3 py-1 font-semibold text-[var(--brand)]">
                {lot.code}
              </span>
              {lot.badge && (
                <span className="rounded-full bg-[var(--brand)] px-3 py-1 font-medium text-white">
                  {lot.badge.vi}
                </span>
              )}
              <span className="hidden text-[var(--ink-2)] md:inline">{lot.process.vi}</span>
            </div>

            <h1 className="display-section mt-2 md:mt-3 text-[clamp(2rem,4vw,3.1rem)] font-medium text-[var(--ink)]">
              {lot.name.vi}
            </h1>
            <p className="mt-1 text-[16px] text-[var(--ink-2)] md:mt-2">
              {lot.subtitle.vi}
            </p>
          </div>
          <div className="mx-auto w-full max-w-[clamp(260px,47svh,440px)] md:sticky md:top-32 md:col-span-5 md:col-start-1 md:row-span-2 md:row-start-1 md:max-w-none lg:top-24">
            <div className="overflow-hidden bg-[var(--surface)]">
              <img
                src={lot.image}
                style={{ objectPosition: lot.imagePosition }}
                width={900}
                height={900}
                fetchPriority="high"
                alt={`${lot.name.vi} — ${lot.subtitle.vi}`}
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>
          <div className="flex flex-col md:col-span-7">
            <p className="text-[14px] font-medium">{lot.packSizes.vi}</p>
            <p className="mt-1.5 text-[13.5px] text-[var(--ink-2)]">{lot.priceRef.vi}</p>
            {/* Direct Action Buttons */}
            <div className="order-first mb-3 flex flex-wrap gap-2 md:order-none md:mt-4 md:mb-0">
              {lot.shopeeUrl ? (
                <ShopeeClickTrackingLink
                  href={lot.shopeeUrl}
                  productId={lot.id}
                  productName={lot.name.vi}
                  clickSource="product_page"
                  className={purchaseClass}
                >
                  Mua trên Shopee
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ShopeeClickTrackingLink>
              ) : (
                <a href="/#phieu-yeu-cau-lo-nho" className={purchaseClass}>
                  Xin mẫu và báo giá
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <OutboundClickTrackingLink
                href={BRAND_LINKS.zaloUrl}
                eventType="zalo_click"
                clickSource="product_page"
                productId={lot.id}
                productName={lot.name.vi}
                className="inline-flex h-12 items-center justify-center rounded-full border border-[var(--line-strong)] px-2.5 min-[360px]:px-4 text-[13.5px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--brand)]"
              >
                Hỏi qua Zalo
              </OutboundClickTrackingLink>
              <Link
                href="/si-quan-ca-phe/"
                className="inline-flex h-12 items-center justify-center gap-1.5 rounded-full border border-[var(--line)] px-5 text-[13px] font-medium text-[var(--ink-2)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
              >
                <span>Sỉ cho quán</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Flavor Note Chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {lot.notes.map((n, i) => (
                <span
                  key={i}
                  className="rounded-[3px] border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-[12.5px] font-medium text-[var(--ink)]"
                >
                  {n.vi}
                </span>
              ))}
            </div>

            {/* Visual Blend Ratio Bar (when matched) */}
            {wholesaleMatch && (
              <div className="mt-6 rounded-[4px] border border-[var(--line)] bg-[var(--surface-subtle)] p-4">
                <p className="mb-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-3)]">
                  Tỷ lệ phối trộn hạt
                </p>
                <BlendRatioBar segments={wholesaleMatch.segments} lang="vi" />
              </div>
            )}

            {/* Technical Specification Table */}
            <dl className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)] text-[14px]">
              {[
                { k: "Vùng nguyên liệu", v: lot.origin.vi },
                { k: "Thành phần", v: lot.composition.vi },
                { k: "Phương pháp sơ chế", v: lot.process.vi },
                { k: "Công nghệ & Mức rang", v: lot.roast.vi },
                { k: "Phương pháp pha gợi ý", v: lot.brewMethods.map((m) => m.vi).join(" · ") },
              ].map((row) => (
                <div
                  key={row.k}
                  className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:gap-3"
                >
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--ink-3)] sm:col-span-4 sm:text-[11px]">
                    {row.k}
                  </dt>
                  <dd className="font-medium text-[var(--ink)] sm:col-span-8">
                    {row.v}
                  </dd>
                </div>
              ))}
            </dl>

            {/* 4-Axis Sensory Profile */}
            <div className="mt-6 grid gap-3.5 rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:grid-cols-2">
              <MeterRow label="Đậm đắng (Body)" val={lot.sensory.bitterness} />
              <MeterRow label="Chua thanh (Acidity)" val={lot.sensory.acidity} />
              <MeterRow label="Hương thơm (Aroma)" val={lot.sensory.aroma} />
              <MeterRow label="Caffeine" val={lot.sensory.caffeine} />
            </div>

            {/* Roastery Brewing Tip */}
            <div className="mt-6 rounded-[4px] border-l-2 border-[var(--brand)] bg-[var(--surface)] px-5 py-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--brand)]">
                Hướng dẫn chọn gu & pha chế từ xưởng 6 Thọ
              </p>
              <p className="mt-1.5 text-[14px] leading-[1.65] text-[var(--ink-2)]">
                {lot.brewTip.vi}
              </p>
            </div>

            {/* Five-Zero Guarantee Strip */}
            <div className="mt-4 rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-4">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--brand)]">
                Rang mộc theo đơn · 5 cam kết của xưởng
              </p>
              <ul className="mt-2.5 grid grid-cols-2 gap-2 text-[12.5px] text-[var(--ink-2)]">
                {[
                  "Không tẩm bơ",
                  "Không bắp / đậu nành",
                  "Không hương liệu",
                  "Không chất tạo màu, tạo sánh",
                  "Không chất bảo quản",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[var(--brand)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {lot.id === "gu-nguyen-ban" && (
          <section className="cv-auto mt-14 border-t border-[var(--line)] pt-12">
            <p className="eyebrow-mono">Gu Nguyên Bản · 100% Robusta</p>
            <h2 className="display-section mt-3 text-[clamp(2.2rem,4vw,3.5rem)] font-medium">
              Từ ly phin <em className="font-serif font-normal text-[var(--brand)]">về vườn.</em>
            </h2>
            <div className="mt-8 grid gap-7 sm:grid-cols-3">
              {FARM_STORY.phinStory.map((step) => (
                <figure key={step.title}>
                  <img
                    src={step.image}
                    width={640}
                    height={480}
                    alt={step.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="mt-4">
                    <h3 className="text-lg font-medium">{step.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-2)]">{step.text}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-x-7 text-sm font-medium text-[var(--brand)]">
              <Link className="py-3" href="/#nhan-su">Gặp nhà 6 Thọ →</Link>
              <Link className="py-3" href="/nhat-ky-nong-trai/cam-nang-pha-phin-cold-brew-va-5-cap-do-xay/">
                Xem cách pha phin →
              </Link>
            </div>
          </section>
        )}

        {/* Related Releases */}
        <section className="cv-auto mt-16 border-t border-[var(--line)] pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
            <div>
              <p className="eyebrow-mono">Khám phá thêm</p>
              <h2 className="mt-2 text-[22px] font-medium tracking-[-0.025em] text-[var(--ink)]">
                Các dòng cà phê khác từ nông trại 6 Thọ
              </h2>
            </div>
            <Link
              href="/#portfolio"
              className="font-mono text-[11.5px] text-[var(--brand)] hover:text-[var(--ink)]"
            >
              Xem tất cả các dòng cà phê →
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/san-pham/${item.id}/`}
                className="group flex flex-col overflow-hidden rounded-[4px] border border-[var(--line)] bg-white transition-colors hover:border-[var(--ink)]"
              >
                <div className="photo-frame aspect-square w-full">
                  <img
                    src={item.image}
                    style={{ objectPosition: item.imagePosition }}
                    width={640}
                    height={640}
                    loading="lazy"
                    decoding="async"
                    alt={item.name.vi}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <span className="font-mono text-[10.5px] text-[var(--brand)]">
                    {item.code} · {item.process.vi}
                  </span>
                  <h3 className="mt-1 text-[16.5px] font-semibold text-[var(--ink)] group-hover:text-[var(--brand)]">
                    {item.name.vi}
                  </h3>
                  <p className="mt-1 text-[13px] text-[var(--ink-2)]">
                    {item.subtitle.vi}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </article>
    </SubpageShell>
  );
}
