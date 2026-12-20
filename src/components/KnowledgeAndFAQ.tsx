import type { Lang } from "@/data/brand";
import {
  GRIND_LEVELS,
  PURITY_COMPARISON,
  FAQ_ITEMS,
} from "@/data/brand";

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
                ? "Hiểu đúng cỡ xay. Nhận diện đúng cà phê mộc."
                : "Right grind size. Unmistakable pure coffee."}
            </h2>
          </div>
          <p className="text-[14.5px] leading-[1.65] text-[var(--ink-2)] lg:col-span-5 lg:text-right">
            {lang === "vi"
              ? "Tài liệu thực tế từ xưởng rang 6 Thọ Di Linh giúp bạn chọn cỡ hạt chuẩn dụng cụ và phân biệt cà phê rang mộc nguyên chất."
              : "Practical standards straight from our Di Linh roastery to match grind size to your brewer and spot true pure-roasted beans."}
          </p>
        </div>

        {/* PART A: 5 Grind Calibration Levels */}
        <div>
          <div className="flex flex-col justify-between gap-2 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand)]">
                {lang === "vi"
                  ? "A · Cấp độ xay chuẩn theo dụng cụ"
                  : "A · 5 Calibrated Grind Levels"}
              </p>
              <h3 className="mt-1.5 text-[20px] font-medium tracking-[-0.02em] text-[var(--ink)]">
                {lang === "vi"
                  ? "Xay mới ngay trước khi đóng túi van 1 chiều"
                  : "Ground fresh to order before valve sealing"}
              </h3>
            </div>
            <span className="font-mono text-[11px] text-[var(--ink-3)]">
              01 — 05
            </span>
          </div>

          <div className="grid border-t border-l border-[var(--line)] sm:grid-cols-2 lg:grid-cols-5">
            {GRIND_LEVELS.map((g) => (
              <div
                key={g.step}
                className="flex flex-col justify-between border-r border-b border-[var(--line)] p-5 sm:p-6"
              >
                <div>
                  <span className="font-mono text-[11px] font-semibold text-[var(--brand)]">
                    {g.step}
                  </span>
                  <h4 className="mt-2 text-[15.5px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                    {g.name[lang]}
                  </h4>
                  <p className="mt-1 font-mono text-[11.5px] text-[var(--ink-3)]">
                    {g.texture[lang]}
                  </p>
                  <p className="mt-3 text-[13px] leading-[1.6] text-[var(--ink-2)]">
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

        {/* PART B: Pure vs Adulterated Coffee Comparison (Semantic Table) */}
        <div className="mt-16 border-t border-[var(--line)] pt-14">
          <div className="pb-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand)]">
              {lang === "vi"
                ? "B · Cách phân biệt cà phê nguyên chất & cà phê trộn"
                : "B · Pure Roasted vs. Adulterated Coffee"}
            </p>
            <h3 className="mt-1.5 text-[20px] font-medium tracking-[-0.02em] text-[var(--ink)]">
              {lang === "vi"
                ? "5 dấu hiệu nhận diện ngay trên ly cà phê mỗi sáng"
                : "5 sensory checks right in your daily cup"}
            </h3>
          </div>

          <div className="overflow-x-auto rounded-[4px] border border-[var(--line)] bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left text-[13.5px]">
              <caption className="sr-only">
                {lang === "vi"
                  ? "So sánh 5 tiêu chí nhận biết cà phê nguyên chất rang mộc 6 Thọ và cà phê trộn tẩm"
                  : "Comparison of 5 criteria between 6 Tho pure roasted coffee and adulterated coffee"}
              </caption>
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--surface)] font-mono text-[11px] uppercase tracking-[0.1em]">
                  <th scope="col" className="w-1/5 px-5 py-3.5 font-medium text-[var(--ink-3)]">
                    {lang === "vi" ? "Tiêu chí" : "Criterion"}
                  </th>
                  <th scope="col" className="w-2/5 px-5 py-3.5 font-semibold text-[var(--brand)]">
                    {lang === "vi"
                      ? "Cà phê Nguyên chất 6 Thọ (5 Không)"
                      : "6 Tho Pure Roasted (Five-Zero)"}
                  </th>
                  <th scope="col" className="w-2/5 px-5 py-3.5 font-medium text-[var(--ink-3)]">
                    {lang === "vi"
                      ? "Cà phê trộn / tẩm hương liệu"
                      : "Adulterated / Flavored Coffee"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {PURITY_COMPARISON.map((row) => (
                  <tr
                    key={row.criterion.vi}
                    className="transition-colors hover:bg-[var(--surface-subtle)]"
                  >
                    <th scope="row" className="px-5 py-4 font-semibold text-[var(--ink)]">
                      {row.criterion[lang]}
                    </th>
                    <td className="px-5 py-4 font-medium text-[var(--ink)]">
                      {row.pure[lang]}
                    </td>
                    <td className="px-5 py-4 text-[var(--ink-3)]">
                      {row.adulterated[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* PART C: Native <details> / <summary> Accessible Accordion FAQ */}
        <div className="mt-16 grid gap-10 border-t border-[var(--line)] pt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand)]">
              {lang === "vi" ? "C · Câu hỏi thường gặp" : "C · Frequently Asked Questions"}
            </p>
            <h3 className="mt-2 text-[22px] font-medium tracking-[-0.025em] text-[var(--ink)]">
              {lang === "vi"
                ? "Giải đáp nhanh trước khi đặt hàng hoặc hợp tác"
                : "Quick answers before ordering or partnering"}
            </h3>
            <p className="mt-3 text-[13.5px] leading-[1.65] text-[var(--ink-2)]">
              {lang === "vi"
                ? "Tất cả thông tin đều minh bạch từ quy chuẩn rang Hot Air, cách ủ Cold Brew đến chính sách xuất hóa đơn VAT cho quán."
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
                <summary className="text-[15.5px] font-medium tracking-[-0.015em] text-[var(--ink)] hover:text-[var(--brand)] transition-colors">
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
