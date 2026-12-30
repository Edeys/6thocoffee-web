import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Lang } from "@/data/brand";
import {
  GRIND_LEVELS,
  PURITY_COMPARISON,
  FAQ_ITEMS,
} from "@/data/brand";
import { JOURNAL_POSTS } from "@/data/journal";
import { GrindVisual, PuritySwatch } from "@/components/CoffeeVisuals";

interface KnowledgeAndFAQProps {
  lang: Lang;
}

export default function KnowledgeAndFAQ({ lang }: KnowledgeAndFAQProps) {
  return (
    <section
      id="kien-thuc"
      className="cv-auto border-b border-[var(--line)] bg-white"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-28">
        {/* Heading */}
        <div className="grid gap-6 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow-mono">
              {lang === "vi"
                ? "07 · Cẩm nang pha chế & Giải đáp"
                : "07 · Brewing Guide & FAQ"}
            </p>
            <h2 className="display-section mt-3 text-[clamp(2rem,4vw,3.25rem)] font-medium text-[var(--ink)]">
              {lang === "vi"
                ? "Bạn pha cà phê ở nhà bằng gì?"
                : "What do you brew with at home?"}
            </h2>
          </div>
          <p className="text-[14.5px] leading-[1.65] text-[var(--ink-2)] lg:col-span-5 lg:text-right">
            {lang === "vi"
              ? "Chọn cỡ xay cho chiếc phin, máy pha hay bình ủ của bạn. Bên dưới có cả hướng dẫn pha, nhật ký từ vườn và câu hỏi thường gặp."
              : "Match the grind to your phin, espresso machine or cold brew jar. Explore brewing guides, farm stories and answers to common questions below."}
            <br />
            <Link className="farm-link mt-2 text-[var(--brand)]" href="/nhat-ky-nong-trai/cam-nang-pha-phin-cold-brew-va-5-cap-do-xay/">
              {lang === "vi" ? "Cách pha phin và ủ lạnh →" : "Phin and cold brew recipes →"}
            </Link>
          </p>
        </div>

        {/* PART A: 5 Visual Grind Calibration Cards */}
        <div className="scroll-reveal">
          <div className="flex flex-col justify-between gap-2 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand)]">
                {lang === "vi"
                  ? "A · Cấp độ xay chuẩn theo dụng cụ"
                  : "A · 5 Calibrated Grind Levels"}
              </p>
              <h3 className="mt-1.5 text-[20px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                {lang === "vi"
                  ? "Từ nguyên hạt đến mịn Espresso — xay mới ngay trước khi đóng van 1 chiều"
                  : "Whole bean to Espresso fine — ground fresh right before valve sealing"}
              </h3>
            </div>
            <span className="font-mono text-[11px] text-[var(--ink-3)]">
              {lang === "vi" ? "THÔ → RẤT MỊN" : "COARSE → EXTRA FINE"}
            </span>
          </div>

          <div className="grid border-t border-l border-[var(--line)] sm:grid-cols-2 lg:grid-cols-5">
            {GRIND_LEVELS.map((g) => (
              <div
                key={g.step}
                className="grind-card group flex flex-col justify-between border-r border-b border-[var(--line)] bg-white p-5 transition-colors hover:bg-[var(--surface-subtle)] sm:p-6"
              >
                <div>
                  <GrindVisual step={g.step} />

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-semibold text-[var(--brand)]">
                      {g.step}
                    </span>
                    <h4 className="text-[15.5px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                      {g.name[lang]}
                    </h4>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-[var(--ink-3)]">
                    {g.texture[lang]}
                  </p>
                  <p className="mt-2.5 text-[13px] leading-[1.55] text-[var(--ink-2)]">
                    {g.note[lang]}
                  </p>
                </div>

                <div className="mt-4 border-t border-[var(--line)] pt-3 font-mono text-[11px] font-medium text-[var(--ink)]">
                  {g.methods[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PART B: Visual Pure vs Adulterated Coffee Comparison (No Horizontal Scroll!) */}
        <div className="scroll-reveal mt-16 border-t border-[var(--line)] pt-14">
          <div className="flex flex-col justify-between gap-2 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand)]">
                {lang === "vi"
                  ? "B · Nhận diện cà phê nguyên chất & cà phê trộn"
                  : "B · Pure Roasted vs. Adulterated Coffee"}
              </p>
              <h3 className="mt-1.5 text-[20px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                {lang === "vi"
                  ? "Năm điều có thể quan sát khi pha và nếm"
                  : "Five things to notice as you brew and taste"}
              </h3>
            </div>
            <div className="flex items-center gap-4 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 text-[var(--brand)]">
                <span className="h-2 w-2 rounded-full bg-[var(--brand)]" aria-hidden="true" />
                {lang === "vi" ? "Nguyên chất 5 Không" : "Five-Zero Pure"}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[var(--ink-3)]">
                <span className="h-2 w-2 rounded-full bg-[var(--ink-3)]" aria-hidden="true" />
                {lang === "vi" ? "Trộn / Tẩm" : "Adulterated"}
              </span>
            </div>
          </div>

          <p className="mb-5 max-w-[72ch] text-sm leading-relaxed text-[var(--ink-2)]">
            {lang === "vi"
              ? "Mức rang, độ tươi và cách pha đều ảnh hưởng đến màu nước, bọt và vị. Bảng này chỉ để tham khảo. Muốn biết trong gói có gì, bạn hãy đọc thành phần trên nhãn và hỏi nơi rang."
              : "Roast level, freshness and brewing method affect colour, foam and taste. Use this table as a guide. For ingredients, check the label or ask the roaster."}
          </p>
          <div className="divide-y divide-[var(--line)] rounded-[4px] border border-[var(--line)] bg-white">
            {/* Desktop Column Header */}
            <div className="hidden grid-cols-12 bg-[var(--surface)] font-mono text-[11px] uppercase tracking-[0.1em] md:grid">
              <div className="col-span-2 px-5 py-3 font-medium text-[var(--ink-3)]">
                {lang === "vi" ? "Tiêu chí" : "Check"}
              </div>
              <div className="col-span-5 border-l border-[var(--line)] px-5 py-3 font-semibold text-[var(--brand)]">
                {lang === "vi"
                  ? "Cà phê Nguyên chất 6 Thọ (5 Không)"
                  : "6 Tho Pure Roasted (Five-Zero)"}
              </div>
              <div className="col-span-5 border-l border-[var(--line)] px-5 py-3 font-medium text-[var(--ink-3)]">
                {lang === "vi"
                  ? "Cà phê trộn / tẩm hương liệu"
                  : "Adulterated / Flavored"}
              </div>
            </div>

            {PURITY_COMPARISON.map((row, idx) => (
              <div
                key={row.criterion.vi}
                className="grid grid-cols-1 md:grid-cols-12"
              >
                {/* Criterion Label */}
                <div className="flex items-center gap-2 bg-[var(--surface-subtle)] px-5 py-3 md:col-span-2 md:bg-transparent md:py-4">
                  <span className="font-mono text-[10.5px] text-[var(--brand)]">
                    0{idx + 1}
                  </span>
                  <span className="text-[13.5px] font-semibold text-[var(--ink)]">
                    {row.criterion[lang]}
                  </span>
                </div>

                {/* Pure Side with Visual Swatch */}
                <div className="flex items-center gap-3.5 border-t border-[var(--line)] px-5 py-3.5 md:col-span-5 md:border-t-0 md:border-l md:py-4">
                  <PuritySwatch index={idx} isPure />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--brand)] md:hidden">
                      {lang === "vi" ? "Nguyên chất 6 Thọ" : "6 Tho Pure"}
                    </span>
                    <p className="text-[13.5px] font-medium leading-[1.5] text-[var(--ink)]">
                      {row.pure[lang]}
                    </p>
                  </div>
                </div>

                {/* Adulterated Side with Visual Swatch */}
                <div className="flex items-center gap-3.5 border-t border-[var(--line)] bg-[var(--surface-subtle)]/60 px-5 py-3.5 md:col-span-5 md:border-t-0 md:border-l md:bg-transparent md:py-4">
                  <PuritySwatch index={idx} isPure={false} />
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-3)] md:hidden">
                      {lang === "vi" ? "Cà phê trộn / tẩm" : "Adulterated"}
                    </span>
                    <p className="text-[13.5px] leading-[1.5] text-[var(--ink-3)]">
                      {row.adulterated[lang]}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PART C: Farm Journal Preview Strip (Multi-page SEO Hub) */}
        <div className="scroll-reveal mt-16 border-t border-[var(--line)] pt-14">
          <div className="flex flex-col justify-between gap-2 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand)]">
                {lang === "vi" ? "C · Nhật ký Nông trại Di Linh" : "C · Di Linh Farm Journal"}
              </p>
              <h3 className="mt-1.5 text-[20px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                {lang === "vi"
                  ? "Chuyện ở vườn, chuyện trong xưởng và cách pha ở nhà"
                  : "Stories from the farm, the mill and the kitchen"}
              </h3>
            </div>
            <Link
              href="/nhat-ky-nong-trai/"
              className="inline-flex items-center gap-1 font-mono text-[11.5px] font-medium text-[var(--brand)] hover:text-[var(--ink)]"
            >
              <span>{lang === "vi" ? "Xem tất cả bài viết" : "All journal entries"}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {JOURNAL_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/nhat-ky-nong-trai/${post.slug}/`}
                className="group flex flex-col overflow-hidden rounded-[4px] border border-[var(--line)] bg-white transition-colors hover:border-[var(--ink)]"
              >
                <div className="photo-frame aspect-[16/9]">
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt[lang]}
                    width={800}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1 p-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.1em]">
                    <span className="font-semibold text-[var(--brand)]">
                      {post.category[lang]}
                    </span>
                    <span className="text-[var(--ink-3)]">{post.readTime[lang]}</span>
                  </div>
                  <h4 className="mt-2 text-[15.5px] font-semibold leading-[1.4] tracking-[-0.015em] text-[var(--ink)] group-hover:text-[var(--brand)]">
                    {post.title[lang]}
                  </h4>
                  <p className="mt-2 text-[13px] leading-[1.55] text-[var(--ink-2)]">
                    {post.excerpt[lang]}
                  </p>
                </div>
                <span className="mx-5 mb-5 inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--ink)]">
                  {lang === "vi" ? "Đọc bài" : "Read story"}
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* PART D: Native <details> / <summary> Accessible Accordion FAQ */}
        <div className="scroll-reveal mt-16 grid gap-10 border-t border-[var(--line)] pt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand)]">
              {lang === "vi" ? "D · Câu hỏi thường gặp" : "D · Frequently Asked Questions"}
            </p>
            <h3 className="mt-2 text-[22px] font-medium tracking-[-0.025em] text-[var(--ink)]">
              {lang === "vi"
                ? "Giải đáp nhanh trước khi đặt hàng hoặc hợp tác"
                : "Quick answers before ordering or partnering"}
            </h3>
            <p className="mt-3 text-[13.5px] leading-[1.65] text-[var(--ink-2)]">
              {lang === "vi"
                ? "Mọi thông tin đều rõ ràng từ quy chuẩn rang Hot Air, cách ủ Cold Brew đến chính sách xuất hóa đơn VAT cho quán."
                : "Clear answers covering Hot Air purity, Cold Brew steeping, custom cafe blends, and VAT invoicing."}
            </p>
          </div>

          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)] lg:col-span-8">
            {FAQ_ITEMS.map((item, idx) => (
              <details
                key={item.id}
                name="6tho-faq"
                open={idx === 0}
                className="faq-item py-5"
              >
                <summary className="text-[15.5px] font-medium tracking-[-0.015em] text-[var(--ink)] transition-colors hover:text-[var(--brand)]">
                  <span>{item.question[lang]}</span>
                </summary>
                <p className="pt-3.5 pr-8 text-[14px] leading-[1.72] text-[var(--ink-2)]">
                  {item.answer[lang]}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
