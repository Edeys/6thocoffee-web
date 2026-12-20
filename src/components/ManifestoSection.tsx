import type { Lang } from "@/data/brand";
import { PILLARS } from "@/data/brand";
import { PillarIcon } from "@/components/CoffeeVisuals";

interface ManifestoSectionProps {
  lang: Lang;
}

export default function ManifestoSection({ lang }: ManifestoSectionProps) {
  return (
    <section id="cau-chuyen" className="cv-auto border-b border-[var(--line)] bg-white">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-28">
        {/* Top Split Editorial Narrative */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow-mono">
              {lang === "vi" ? "01 · Câu chuyện hai thế hệ" : "01 · Two-Generation Story"}
            </p>
            <h2 className="display-section mt-4 text-[clamp(2rem,4vw,3.25rem)] font-medium text-[var(--ink)]">
              {lang === "vi" ? (
                <>
                  Ba giữ cái gốc,{" "}
                  <span className="font-serif italic font-normal text-[var(--brand)]">
                    còn tụi mình
                  </span>{" "}
                  tìm hướng đi mới.
                </>
              ) : (
                <>
                  Dad keeps the roots;{" "}
                  <span className="font-serif italic font-normal text-[var(--brand)]">
                    we pioneer
                  </span>{" "}
                  what comes next.
                </>
              )}
            </h2>
          </div>

          <div className="space-y-5 text-[15.5px] leading-[1.75] text-[var(--ink-2)] lg:col-span-7 lg:pt-6">
            <p>
              {lang === "vi"
                ? "Cái tên “6 Thọ” bắt đầu từ tên gọi thân mật mà bà con Di Linh dành cho ông Trần Văn Thọ — người nông phu đặt những gốc cà phê vối đầu tiên trên 9 ha đất đỏ bazan triền núi Blah Yằng hơn 30 năm trước. Từ những mẻ rang tay thủ công đầu tiên đến dây chuyền rang Hot Air hồi khí hôm nay, chú Sáu Thọ vẫn giữ nguyên một chuẩn mực: cà phê phải mộc, sạch và đậm đà đúng gu Việt."
                : "The name “6 Tho” comes from Uncle Sau Tho (Tran Van Tho), who planted our first Robusta trees across 9 hectares of basalt slopes on Blah Yang mountain more than 30 years ago. From hand-pan roasting to modern Hot Air roasting today, his standard has never wavered: clean, pure, honest coffee."}
            </p>
            <p>
              {lang === "vi"
                ? "Khi thế hệ thứ hai — chị Trần Thị Lệ Bích cùng em trai — quyết định rời phố về quê nối nghiệp, Công ty TNHH 6 Thọ Coffee ra đời để xây dựng một chuỗi giá trị khép kín ngay tại nguồn: chuẩn hóa OCOP 3 sao, thử nghiệm sơ chế Honey, lên men yếm khí (Anaerobic) và dòng Cold Brew túi lọc từ chính mảnh vườn quê nhà."
                : "When the second generation — Tran Thi Le Bich and her brother — left the city to return home, 6 Tho Coffee Co., Ltd. was formed to close the loop at origin: formalizing OCOP 3-Star standards while developing Honey, Anaerobic fermentation, and specialty Cold Brew directly from the family farm."}
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Photo Diptych — 100% Authentic 6 Thọ Photography */}
        <div className="scroll-reveal mt-14 grid gap-5 lg:grid-cols-12">
          <figure className="lg:col-span-7">
            <div className="photo-frame aspect-[16/10] w-full rounded-[4px]">
              <img
                src="/images/real/process-display.webp?v=2"
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                alt={
                  lang === "vi"
                    ? "Các dòng túi cà phê rang mộc 6 Thọ Coffee trưng bày tại sự kiện"
                    : "6 Tho Coffee roasted coffee bags displayed at trade exhibition"
                }
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-[var(--ink-3)]">
              <span>
                {lang === "vi"
                  ? "Các dòng cà phê rang mộc trưng bày trực tiếp từ nông trại 6 Thọ"
                  : "Pure roasted coffee lineup straight from 6 Tho Farm"}
              </span>
              <span>OCOP 3★</span>
            </figcaption>
          </figure>

          <figure className="lg:col-span-5">
            <div className="photo-frame aspect-[16/10] lg:aspect-[11/10] w-full rounded-[4px]">
              <img
                src="/images/real/process-harvest.webp?v=2"
                width={1100}
                height={1100}
                loading="lazy"
                decoding="async"
                alt={
                  lang === "vi"
                    ? "Bàn tay người nông dân Di Linh tuyển lựa trái cà phê chín đỏ trên giàn phơi"
                    : "Di Linh farmer hands inspecting ripe red cherries on raised drying bed"
                }
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-[var(--ink-3)]">
              <span>
                {lang === "vi"
                  ? "Tuyển lựa từng trái chín đỏ trên giàn phơi Di Linh"
                  : "Hand-selecting ripe red cherries on Di Linh drying beds"}
              </span>
              <span>BLAH YẰNG</span>
            </figcaption>
          </figure>
        </div>

        {/* 5 Architectural Pillars with Thin-Line Micro-Motion Icons */}
        <div className="scroll-reveal mt-16 grid gap-8 border-t border-[var(--line)] pt-10 sm:grid-cols-2 lg:grid-cols-5">
          {PILLARS.map((pillar) => (
            <div key={pillar.num} className="icon-card group flex flex-col">
              <div className="flex items-center justify-between">
                <PillarIcon num={pillar.num} />
                <span className="font-mono text-[11px] text-[var(--ink-3)] transition-colors group-hover:text-[var(--brand)]">
                  {pillar.num}
                </span>
              </div>
              <h3 className="mt-4 text-[16px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                {pillar.title[lang]}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--ink-2)]">
                {pillar.desc[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
