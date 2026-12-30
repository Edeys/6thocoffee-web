import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JOURNAL_POSTS, HARVEST_SEASONS } from "@/data/journal";
import SubpageShell from "@/components/SubpageShell";

export const metadata: Metadata = {
  title: "Nhật ký Nông trại Di Linh & Cẩm nang Cà phê Rang mộc",
  description:
    "Chuyện 2 thế hệ trên 9 ha triền núi Blah Yằng, kỹ thuật lên men yếm khí Anaerobic, lịch mùa vụ Di Linh và hướng dẫn pha Phin, Cold Brew chuẩn xưởng 6 Thọ Coffee.",
  alternates: {
    canonical: "https://6thocoffee.com/nhat-ky-nong-trai/",
  },
};

export default function JournalIndexPage() {
  return (
    <SubpageShell breadcrumb={[{ label: "Nhật ký Nông trại" }]}>
      <section className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-20">
        <div className="max-w-[68ch]">
          <p className="eyebrow-mono">Nhật ký Nông trại · Di Linh, Lâm Đồng</p>
          <h1 className="display-section mt-3 text-[clamp(2rem,4.2vw,3.35rem)] font-medium text-[var(--ink)]">
            Ghi chép từ 9 ha đất đỏ Blah Yằng & xưởng rang Hot Air.
          </h1>
          <p className="mt-4 text-[15.5px] leading-[1.7] text-[var(--ink-2)]">
            Những câu chuyện thật về nghề nông hai thế hệ, cách chúng tôi thử nghiệm lên men yếm khí và cẩm nang giúp bạn pha trọn vị một ly cà phê rang mộc 5 Không tại nhà.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {JOURNAL_POSTS.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col overflow-hidden rounded-[4px] border border-[var(--line)] bg-white transition-colors hover:border-[var(--ink)]"
            >
              <Link
                href={`/nhat-ky-nong-trai/${post.slug}/`}
                className="flex h-full flex-col"
              >
                <div className="photo-frame aspect-[16/10] w-full border-b border-[var(--line)]">
                  <img
                    src={post.coverImage}
                    width={900}
                    height={560}
                    loading="lazy"
                    decoding="async"
                    alt={post.coverAlt.vi}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em]">
                      <span className="font-semibold text-[var(--brand)]">
                        {post.category.vi}
                      </span>
                      <span className="text-[var(--ink-3)]">{post.readTime.vi}</span>
                    </div>
                    <h2 className="mt-2.5 text-[18px] font-semibold leading-[1.35] tracking-[-0.02em] text-[var(--ink)] transition-colors group-hover:text-[var(--brand)]">
                      {post.title.vi}
                    </h2>
                    <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[var(--ink-2)]">
                      {post.excerpt.vi}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--line)] pt-3.5 font-mono text-[11px] text-[var(--ink)]">
                    <span>Đọc bài viết</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* 12-Month Harvest Rhythm Summary */}
        <div className="cv-auto mt-20 border-t border-[var(--line)] pt-14">
          <p className="eyebrow-mono">Nhịp mùa vụ tại Gia Hiệp, Di Linh</p>
          <h2 className="mt-2 text-[22px] font-medium tracking-[-0.025em] text-[var(--ink)]">
            4 giai đoạn chính trong năm trên nông trại 6 Thọ
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HARVEST_SEASONS.map((s) => (
              <div
                key={s.id}
                className="rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-5"
              >
                <span className="font-mono text-[11px] font-semibold text-[var(--brand)]">
                  {s.months.vi}
                </span>
                <h3 className="mt-1.5 text-[15.5px] font-semibold text-[var(--ink)]">
                  {s.title.vi}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.6] text-[var(--ink-2)]">
                  {s.highlight.vi}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SubpageShell>
  );
}
