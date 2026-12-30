import type { Lang } from "@/data/brand";
import { MILESTONES, EVENT_GALLERY } from "@/data/brand";

interface TeamAndMilestonesProps {
  lang: Lang;
}

export default function TeamAndMilestones({ lang }: TeamAndMilestonesProps) {
  return (
    <section id="dau-an" className="cv-auto border-b border-[var(--line)] bg-white">
      <div className="chapter-inner">
        <div className="scroll-reveal">
          <div className="chapter-heading">
            <div>
              <p className="eyebrow-mono">
                {lang === "vi"
                  ? "05 · Dấu mốc và sự kiện"
                  : "05 · Milestones and events"}
              </p>
              <h2>
                {lang === "vi"
                  ? "Cà phê rời vườn"
                  : "Beyond the farm"}
              </h2>
            </div>
            <p>{lang === "vi"
              ? "Những lần nhà 6 Thọ mang cà phê Di Linh đến triển lãm, gặp khách hàng và đối tác trong hai năm 2025 và 2026."
              : "In 2025 and 2026 our family brought Di Linh coffee to exhibitions, tastings and meetings with trade partners."}</p>
          </div>

          <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {EVENT_GALLERY.map((ev) => (
              <figure
                key={ev.image}
                className="overflow-hidden"
              >
                <div className="photo-frame aspect-[3/2] w-full">
                  <img
                    src={ev.image}
                    width={1100}
                    height={733}
                    loading="lazy"
                    decoding="async"
                    alt={ev.caption[lang]}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: ev.imagePosition }}
                  />
                </div>
                <figcaption className="mt-4 flex flex-col gap-2">
                  <span className="text-[17px] font-medium leading-snug text-[var(--ink)]">
                    {ev.caption[lang]}
                  </span>
                  <span className="order-first text-[12px] uppercase tracking-[.1em] text-[var(--brand)]">
                    {ev.tag[lang]}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Milestones Strip */}
        <div className="mt-16 border-t border-[var(--line)] pt-14">
          <div className="flex flex-col justify-between gap-3 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow-mono">
                {lang === "vi" ? "Cột mốc phát triển" : "Verified Milestones"}
              </p>
              <h3 className="mt-2 text-[20px] font-medium tracking-[-0.025em] text-[var(--ink)]">
                {lang === "vi"
                  ? "Từ những gốc cà phê đầu tiên đến các buổi gặp gỡ ngoài vườn"
                  : "From the first coffee trees to meeting customers beyond the farm"}
              </h3>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-3)]">
              1990s — 2026
            </span>
          </div>

          <div className="grid border-t border-l border-[var(--line)] sm:grid-cols-2 lg:grid-cols-3">
            {MILESTONES.map((m) => (
              <div
                key={m.year + m.title.vi}
                className="border-r border-b border-[var(--line)] p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-semibold text-[var(--brand)]">
                    {m.year}
                  </span>
                  <span className="font-mono text-[10.5px] text-[var(--ink-3)]">
                    {m.place[lang]}
                  </span>
                </div>
                <p className="mt-3 text-[14.5px] font-medium leading-[1.55] text-[var(--ink)]">
                  {m.title[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
