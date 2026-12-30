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
      <div className="chapter-inner">
        <div className="chapter-heading">
          <div>
            <p className="eyebrow-mono">{lang === "vi" ? "02 · Sáu khâu chế biến" : "02 · Six stages"}</p>
            <h2>{lang === "vi" ? "Từ vườn đến ly" : "From farm to cup"}</h2>
          </div>
          <p>
            {lang === "vi"
              ? "Theo một mẻ cà phê từ lúc trái còn trên cành, qua giàn phơi, đến khi xưởng rang và đóng gói theo đơn."
              : "Follow a batch from the branch to the drying beds, then on to the roaster and into the bag."}
          </p>
        </div>

        {/* Sticky Split-Scroll Showcase (Cà Kể Editorial Signature) */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Sticky Photography Viewport */}
          <div id="journey-photo" className="hidden lg:sticky lg:top-24 lg:col-span-6 lg:block">
            <div className="overflow-hidden">
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-[var(--surface)]">
                {JOURNEY_STEPS.map((step, idx) => (
                  <img
                    key={step.num}
                    src={step.image}
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    alt={step.imageAlt[lang]}
                    aria-hidden={idx !== activeIndex}
                    className={`absolute inset-0 h-full w-full object-cover motion-safe:transition-all motion-safe:duration-500 ${
                      idx === activeIndex
                        ? "scale-100 opacity-100"
                        : "scale-[1.03] opacity-0"
                    }`}
                  />
                ))}
              </div>

              {/* Crisp Progress Bar */}
              <div className="h-[2px] w-full bg-[var(--line)]">
                <div
                  className="h-full bg-[var(--brand)] motion-safe:transition-all motion-safe:duration-500"
                  style={{
                    width: `${((activeIndex + 1) / JOURNEY_STEPS.length) * 100}%`,
                  }}
                />
              </div>

              {/* Caption Strip */}
              <div className="flex items-baseline gap-4 py-4 text-[15px] text-[var(--ink-2)]">
                <span className="shrink-0 text-[var(--brand)]">{current.num} / {JOURNEY_STEPS.length.toString().padStart(2, "0")}</span>
                {current.imageAlt[lang]}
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
                  className="relative py-8 lg:py-10"
                >
                  {/* Mobile Photo Preview */}
                  <div className="mb-5 overflow-hidden lg:hidden">
                    <img
                      src={step.image}
                      width={1200}
                      height={800}
                      loading="lazy"
                      decoding="async"
                      alt={step.imageAlt[lang]}
                      className="aspect-[3/2] w-full object-cover"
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
                      <span className="eyebrow-mono">
                        {step.tag[lang]}
                      </span>
                      <h3 className="mt-1.5 text-[22px] font-medium leading-tight text-[var(--ink)] sm:text-[25px]">
                        <span className="lg:hidden">{step.title[lang]}</span>
                        <button
                          type="button"
                          aria-controls="journey-photo"
                          aria-pressed={isActive}
                          onClick={() => setActiveIndex(idx)}
                          className="hidden text-left after:absolute after:inset-0 hover:text-[var(--brand)] lg:block"
                        >
                          {step.title[lang]}
                        </button>
                      </h3>
                      <p className="mt-3 text-[16px] leading-[1.6] text-[var(--ink-2)]">
                        {step.body[lang]}
                      </p>
                      <p className="mt-4 inline-block border-t border-[var(--line)] pt-2.5 text-[14px] text-[var(--ink-2)]">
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
