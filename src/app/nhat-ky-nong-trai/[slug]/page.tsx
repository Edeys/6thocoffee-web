import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { COMPANY_META, PORTFOLIO_LOTS } from "@/data/brand";
import { JOURNAL_POSTS, getJournalPost } from "@/data/journal";
import SubpageShell from "@/components/SubpageShell";

export function generateStaticParams() {
  return JOURNAL_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) return {};

  const url = `https://6thocoffee.com/nhat-ky-nong-trai/${post.slug}/`;
  return {
    title: post.title.vi,
    description: post.excerpt.vi,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "vi_VN",
      url,
      siteName: "6 Thọ Coffee",
      title: post.title.vi,
      description: post.excerpt.vi,
      publishedTime: post.date,
      images: [{ url: post.coverImage, width: 1200, height: 800, alt: post.coverAlt.vi }],
    },
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();

  const relatedLots = PORTFOLIO_LOTS.filter((l) =>
    post.relatedProductSlugs.includes(l.id)
  );
  const otherPosts = JOURNAL_POSTS.filter((p) => p.slug !== post.slug);

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Trang chủ", item: "https://6thocoffee.com/" },
          { "@type": "ListItem", position: 2, name: "Nhật ký Nông trại", item: "https://6thocoffee.com/nhat-ky-nong-trai/" },
          { "@type": "ListItem", position: 3, name: post.title.vi, item: `https://6thocoffee.com/nhat-ky-nong-trai/${post.slug}/` },
        ],
      },
      {
        "@type": "Article",
        headline: post.title.vi,
        description: post.excerpt.vi,
        image: `https://6thocoffee.com${post.coverImage.split("?")[0]}`,
        datePublished: post.date,
        author: {
          "@type": "Organization",
          name: COMPANY_META.legalName.vi,
          url: "https://6thocoffee.com/",
        },
        publisher: {
          "@type": "Organization",
          name: COMPANY_META.legalName.vi,
          logo: {
            "@type": "ImageObject",
            url: "https://6thocoffee.com/images/logo.png",
          },
        },
      },
    ],
  };

  return (
    <SubpageShell
      breadcrumb={[
        { label: "Nhật ký Nông trại", href: "/nhat-ky-nong-trai/" },
        { label: post.category.vi },
      ]}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="mx-auto max-w-[860px] px-5 py-14 sm:px-8 sm:py-20">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
          <span className="font-semibold text-[var(--brand)]">{post.category.vi}</span>
          <span className="text-[var(--ink-3)]">·</span>
          <time dateTime={post.date} className="text-[var(--ink-3)]">
            {post.date}
          </time>
          <span className="text-[var(--ink-3)]">·</span>
          <span className="text-[var(--ink-3)]">{post.readTime.vi}</span>
        </div>

        <h1 className="display-section mt-4 text-[clamp(1.9rem,4vw,3rem)] font-medium text-[var(--ink)]">
          {post.title.vi}
        </h1>
        <p className="mt-4 text-[16px] leading-[1.7] text-[var(--ink-2)]">
          {post.excerpt.vi}
        </p>

        <figure className="mt-8 overflow-hidden rounded-[4px] border border-[var(--line)]">
          <img
            src={post.coverImage}
            width={1200}
            height={750}
            fetchPriority="high"
            alt={post.coverAlt.vi}
            className="aspect-[16/10] w-full object-cover"
          />
          <figcaption className="border-t border-[var(--line)] bg-[var(--surface-subtle)] px-4 py-2.5 font-mono text-[11px] text-[var(--ink-3)]">
            {post.coverAlt.vi}
          </figcaption>
        </figure>

        {/* Body Sections */}
        <div className="mt-10 space-y-10">
          {post.sections.map((sec, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                {sec.heading.vi}
              </h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p
                  key={pIdx}
                  className="text-[15.5px] leading-[1.8] text-[var(--ink-2)]"
                >
                  {p.vi}
                </p>
              ))}
              {sec.callout && (
                <blockquote className="rounded-[4px] border-l-2 border-[var(--brand)] bg-[var(--surface)] px-5 py-4 text-[15px] italic leading-[1.7] text-[var(--ink)]">
                  {sec.callout.vi}
                </blockquote>
              )}
            </section>
          ))}
        </div>

        {/* Related Products Mentioned */}
        {relatedLots.length > 0 && (
          <div className="mt-14 border-t border-[var(--line)] pt-10">
            <p className="eyebrow-mono">Sản phẩm liên quan trong bài</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {relatedLots.map((lot) => (
                <Link
                  key={lot.id}
                  href={`/san-pham/${lot.id}/`}
                  className="group flex items-center gap-4 rounded-[4px] border border-[var(--line)] bg-[var(--surface-subtle)] p-4 transition-colors hover:border-[var(--ink)]"
                >
                  <img
                    src={lot.image}
                    width={80}
                    height={80}
                    loading="lazy"
                    decoding="async"
                    alt={lot.name.vi}
                    className="h-16 w-16 shrink-0 rounded-[4px] border border-[var(--line)] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="font-mono text-[10px] text-[var(--brand)]">
                      {lot.code}
                    </span>
                    <h3 className="text-[15px] font-semibold text-[var(--ink)] group-hover:text-[var(--brand)]">
                      {lot.name.vi}
                    </h3>
                    <p className="truncate text-[12.5px] text-[var(--ink-2)]">
                      {lot.subtitle.vi}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ink-3)]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Back & Next Articles */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-8">
          <Link
            href="/nhat-ky-nong-trai/"
            className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[var(--ink-2)] hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Tất cả bài Nhật ký Nông trại
          </Link>
          {otherPosts[0] && (
            <Link
              href={`/nhat-ky-nong-trai/${otherPosts[0].slug}/`}
              className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[var(--brand)] hover:text-[var(--ink)]"
            >
              Đọc tiếp: {otherPosts[0].category.vi}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </article>
    </SubpageShell>
  );
}
