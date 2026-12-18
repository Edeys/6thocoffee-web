"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/data/brand";
import { METRICS } from "@/data/brand";

interface OdometerBandProps {
  lang: Lang;
}

function RollingNumber({ value, active }: { value: string; active: boolean }) {
  return (
    <span className="inline-flex items-baseline tabular-nums" aria-label={value}>
      {value.split("").map((ch, idx) => {
        if (!/[0-9]/.test(ch)) {
          return (
            <span key={idx} className="inline-block">
              {ch}
            </span>
          );
        }
        const digit = Number(ch);
        return (
          <span key={idx} className="odo-digit-window" aria-hidden="true">
            <span
              className="odo-digit-reel"
              style={{
                transform: active ? `translateY(-${digit * 1.08}em)` : "translateY(0)",
                transitionDelay: `${idx * 90}ms`,
              }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

export default function OdometerBand({ lang }: OdometerBandProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="chi-so"
      ref={ref}
      className="border-b border-[var(--line)] bg-white"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col justify-between gap-4 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow-mono">
              {lang === "vi" ? "Năng lực thực tế · Di Linh" : "Verified Provenance · Di Linh"}
            </p>
            <h2 className="mt-2 text-[19px] font-medium tracking-[-0.02em] text-[var(--ink)] sm:text-[22px]">
              {lang === "vi"
                ? "Những con số thật từ nông trại gia đình 6 Thọ Coffee"
                : "Grounded numbers from the 6 Tho family farm"}
            </h2>
          </div>
          <a
            href="#nang-luc"
            className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--brand)] underline decoration-[var(--brand)]/35 underline-offset-4 transition-colors hover:text-[var(--ink)]"
          >
            {lang === "vi" ? "Xem hồ sơ chứng nhận →" : "View certifications →"}
          </a>
        </div>

        <div className="grid grid-cols-2 divide-y divide-[var(--line)] border-t border-[var(--line)] lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {METRICS.map((item, idx) => (
            <div
              key={item.value + idx}
              className={`py-7 lg:py-8 ${
                idx === 0
                  ? "pr-4 lg:pr-8"
                  : idx === METRICS.length - 1
                  ? "pl-4 lg:pl-8"
                  : "px-0 odd:pr-4 even:pl-4 lg:px-8"
              }`}
            >
              <div className="flex items-baseline gap-1 text-[clamp(2.1rem,4vw,3.35rem)] font-medium tracking-[-0.04em] text-[var(--ink)]">
                <RollingNumber value={item.value} active={visible} />
                <span className="text-[0.44em] font-normal tracking-[-0.01em] text-[var(--ink-2)]">
                  {item.suffix[lang]}
                </span>
              </div>
              <p className="mt-2 text-[14px] font-medium text-[var(--ink)]">
                {item.label[lang]}
              </p>
              <p className="mt-1 text-[12.5px] leading-[1.5] text-[var(--ink-3)]">
                {item.note[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
