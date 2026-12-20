"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/data/brand";
import { JOURNEY_STEPS } from "@/data/brand";

interface ProcessingJourneyProps {
  lang: Lang;
}

export default function ProcessingJourney({ lang }: ProcessingJourneyProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stepRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setActiveIndex(idx);
          }
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const current = JOURNEY_STEPS[activeIndex] ?? JOURNEY_STEPS[0];

  return (
    <section
      id="quy-trinh"
      className="cv-auto border-b border-[var(--line)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-28">
        {/* Section Heading */}
        <div className="grid gap-6 pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow-mono">
              {lang === "vi"
                ? "02 · Hành trình chế biến khép kín"
                : "02 · Seed-to-Cup Processing"}
            </p>
            <h2 className="display-section mt-3 text-[clamp(2rem,4.1vw,3.35rem)] font-medium text-[var(--ink)]">
              {lang === "vi"
                ? "Hành trình phía sau mỗi ly cà phê."
                : "The journey behind every cup."}
            </h2>
          </div>
          <p className="text-[15px] leading-[1.65] text-[var(--ink-2)] lg:col-span-5 lg:text-right">
            {lang === "vi"
              ? "Sáu chặng từ triền núi Blah Yằng tới ly cà phê. Gia đình 6 Thọ trực tiếp kiểm soát từng chặng."
              : "Six stages from Blah Yang mountain slopes to your cup. Controlled hands-on at every stage."}
          </p>
        </div>

        {/* Sticky Split-Scroll Showcase (Cà Kể Editorial Signature) */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Sticky Photography Viewport */}
          <div className="hidden lg:sticky lg:top-24 lg:col-span-6 lg:block">
            <div className="overflow-hidden rounded-[4px] border border-[var(--line)] bg-white">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161614]">
                {JOURNEY_STEPS.map((step, idx) => (
                  <img
                    key={step.num}
                    src={step.image}
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    alt={step.imageAlt[lang]}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
                      idx === activeIndex
                        ? "scale-100 opacity-100"
                        : "scale-[1.03] opacity-0"
                    }`}
                  />
                ))}
                {/* Top-Left Step Stamp */}
                <div className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-mono text-[11px] font-medium text-[var(--ink)]">
                  {current.num} / 0{JOURNEY_STEPS.length}
                </div>
              </div>

              {/* Crisp Progress Bar */}
              <div className="h-[2px] w-full bg-[var(--line)]">
                <div
                  className="h-full bg-[var(--brand)] transition-all duration-500"
                  style={{
                    width: `${((activeIndex + 1) / JOURNEY_STEPS.length) * 100}%`,
                  }}
                />
              </div>

              {/* Caption Strip */}
              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <div>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--brand)]">
                    {current.tag[lang]}
                  </span>
                  <p className="mt-0.5 text-[14.5px] font-medium text-[var(--ink)]">
                    {current.title[lang]}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[11px] text-[var(--ink-3)]">
                  {current.spec[lang].split("·")[0]}
                </span>
              </div>
            </div>
          </div>

          {/* Right Numbered Editorial Chapters */}
          <ol className="divide-y divide-[var(--line)] border-y border-[var(--line)] lg:col-span-6">
            {JOURNEY_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li
                  key={step.num}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveIndex(idx)}
                  className={`group cursor-pointer py-8 transition-colors sm:py-10 ${
                    isActive ? "opacity-100" : "opacity-65 hover:opacity-95"
                  }`}
                >
                  {/* Mobile Photo Preview */}
                  <div className="mb-5 overflow-hidden rounded-[4px] border border-[var(--line)] lg:hidden">
                    <img
                      src={step.image}
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      alt={step.imageAlt[lang]}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>

                  <div className="flex items-start gap-5">
                    <div className="flex flex-col items-center pt-1">
                      <span
                        className={`font-mono text-[12px] font-semibold transition-colors ${
                          isActive ? "text-[var(--brand)]" : "text-[var(--ink-3)]"
                        }`}
                      >
                        {step.num}
                      </span>
                      <span
                        className={`mt-2 h-8 w-[1.5px] transition-colors ${
                          isActive ? "bg-[var(--brand)]" : "bg-[var(--line)]"
                        }`}
                      />
                    </div>

                    <div className="flex-1">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-3)]">
                        {step.tag[lang]}
                      </span>
                      <h3 className="mt-1.5 text-[20px] font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[23px]">
                        {step.title[lang]}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-[1.7] text-[var(--ink-2)]">
                        {step.body[lang]}
                      </p>
                      <p className="mt-4 inline-block border-t border-[var(--line)] pt-2.5 font-mono text-[11px] text-[var(--ink-3)]">
                        {step.spec[lang]}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
