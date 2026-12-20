import type { Lang } from "@/data/brand";
import { TEAM_MEMBERS, MILESTONES, EVENT_GALLERY } from "@/data/brand";

interface TeamAndMilestonesProps {
  lang: Lang;
}

export default function TeamAndMilestones({ lang }: TeamAndMilestonesProps) {
  return (
    <section id="nhan-su" className="cv-auto border-b border-[var(--line)] bg-white">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-28">
        {/* Heading */}
        <div className="grid gap-6 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow-mono">
              {lang === "vi"
                ? "05 · Con người & Tổ chức"
                : "05 · People & Organization"}
            </p>
            <h2 className="display-section mt-3 text-[clamp(2rem,4vw,3.25rem)] font-medium text-[var(--ink)]">
              {lang === "vi"
                ? "Sau mỗi mẻ cà phê là những con người tử tế."
                : "Behind every harvest are dedicated people."}
            </h2>
          </div>
          <p className="text-[14.5px] leading-[1.65] text-[var(--ink-2)] lg:col-span-5 lg:text-right">
            {lang === "vi"
              ? "Từ người nông phu đời đầu đến thế hệ trẻ bỏ phố về quê và những người phụ nữ Di Linh tỉ mỉ chọn từng hạt chín."
              : "From our first-generation founder to returning youth and the local Di Linh women who hand-sort each lot."}
          </p>
        </div>

        {/* Team Portrait Grid — 100% Real Portraits */}
        <div className="scroll-reveal grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member) => (
            <article key={member.id} className="flex flex-col">
              <div className="photo-frame relative aspect-[4/5] w-full rounded-[4px] border border-[var(--line)] bg-[var(--surface)]">
                {member.image ? (
                  <img
                    src={member.image}
                    width={720}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    alt={member.name[lang]}
                    className={`h-full w-full object-cover ${member.objectPosition ?? "object-top"}`}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-6">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-3)]">
                      {member.generation[lang]}
                    </span>
                    <div className="my-auto text-center">
                      <span className="font-serif text-[56px] font-normal italic tracking-[-0.03em] text-[var(--ink)]/20">
                        {member.initials}
                      </span>
                    </div>
                    <span className="h-[1px] w-full bg-[var(--line)]" />
                  </div>
                )}
              </div>

              <div className="mt-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--brand)]">
                  {member.generation[lang]}
                </span>
                <h3 className="mt-1 text-[17px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  {member.name[lang]}
                </h3>
                <p className="mt-0.5 text-[13px] font-medium text-[var(--ink-2)]">
                  {member.role[lang]}
                </p>
                <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[var(--ink-3)]">
                  {member.bio[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Real Events & Delegations Photo Strip (Cà Kể-style Social Proof) */}
        <div className="scroll-reveal mt-20 border-t border-[var(--line)] pt-14">
          <div className="flex flex-col justify-between gap-3 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow-mono">
                {lang === "vi"
                  ? "Hiện diện sự kiện & Xúc tiến thương mại"
                  : "Trade Showcases & Institutional Recognition"}
              </p>
              <h3 className="mt-2 text-[22px] font-medium tracking-[-0.025em] text-[var(--ink)]">
                {lang === "vi"
                  ? "Đưa hạt cà phê Di Linh tới các diễn đàn và đối tác trong, ngoài nước"
                  : "Bringing Di Linh coffee to regional forums and international partners"}
              </h3>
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
                <figcaption className="flex items-center justify-between gap-3 border-t border-[var(--line)] bg-white px-4 py-3">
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
                  ? "Hành trình từ mảnh vườn 9 ha đến doanh nghiệp OCOP 3 sao"
                  : "From a 9-hectare family plot to an OCOP 3-Star company"}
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
