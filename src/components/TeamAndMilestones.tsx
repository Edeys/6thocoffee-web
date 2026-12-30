import type { Lang } from "@/data/brand";
import { MILESTONES, EVENT_GALLERY } from "@/data/brand";

interface TeamAndMilestonesProps {
  lang: Lang;
}

export default function TeamAndMilestones({ lang }: TeamAndMilestonesProps) {
  return (
    <section id="dau-an" className="cv-auto border-b border-[var(--line)] bg-white">
      <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="scroll-reveal">
          <div className="flex flex-col justify-between gap-3 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow-mono">
                {lang === "vi"
                  ? "05 · Dấu mốc và sự kiện"
                  : "05 · Milestones and events"}
              </p>
              <h2 className="display-section mt-3 text-[clamp(2rem,4vw,3.25rem)] font-medium tracking-[-0.025em] text-[var(--ink)]">
                {lang === "vi"
                  ? "Những lần cà phê rời vườn."
                  : "Taking Di Linh coffee beyond the farm."}
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-3)]">
              2025 — 2026
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {EVENT_GALLERY.map((ev) => (
              <figure
                key={ev.image}
                className="overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--surface)]"
              >
                <div className="photo-frame aspect-[16/10] w-full">
                  <img
                    src={ev.image}
                    width={1100}
                    height={688}
                    loading="lazy"
                    decoding="async"
                    alt={ev.caption[lang]}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] bg-white px-4 py-3">
                  <span className="text-[13px] font-medium text-[var(--ink)]">
                    {ev.caption[lang]}
                  </span>
                  <span className="shrink-0 font-mono text-[10.5px] text-[var(--ink-3)]">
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
