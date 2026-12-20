import type { Lang } from "@/data/brand";

/* =========================================================================
   Architectural Thin-Line Icons & Visual Infographics (Zero AI Slop)
   Pure inline SVG, 1.4px architectural stroke, brand green #1f5210 accent.
   ========================================================================= */

export function PillarIcon({ num }: { num: string }) {
  const cls =
    "h-7 w-7 text-[var(--ink)] transition-colors duration-300 group-hover:text-[var(--brand)]";

  switch (num) {
    case "01": // Terroir: Blah Yang mountain ridges + sun
      return (
        <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
          <circle
            cx="23"
            cy="9"
            r="3"
            stroke="currentColor"
            strokeWidth="1.4"
            className="svg-pulse origin-[23px_9px]"
          />
          <path
            d="M3 24L11.5 12L17.5 19.5L21 15L29 24H3Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M6 27.5H26"
            stroke="var(--brand)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "02": // People: Two-generation stewardship
      return (
        <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
          <circle cx="11.5" cy="10.5" r="3.5" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M5 24.5C5 20.5 7.9 18 11.5 18C15.1 18 18 20.5 18 24.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle
            cx="21.5"
            cy="12"
            r="2.8"
            stroke="var(--brand)"
            strokeWidth="1.4"
            className="svg-float"
          />
          <path
            d="M18.5 24.5C18.8 21.4 20.3 19.5 22.8 19.5C25.2 19.5 27 21.4 27 24.5"
            stroke="var(--brand)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "03": // Processing: Fermentation drop & drying rack
      return (
        <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
          <path
            d="M16 5C16 5 10 12.2 10 16.5C10 19.8 12.7 22.5 16 22.5C19.3 22.5 22 19.8 22 16.5C22 12.2 16 5 16 5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
            className="svg-float"
          />
          <path
            d="M13.5 17C13.5 18.4 14.6 19.5 16 19.5"
            stroke="var(--brand)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M5 26.5H27"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M8 26.5V29M24 26.5V29"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "04": // Hot Air Roasting: Rising convection waves + coffee bean
      return (
        <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
          <path
            d="M11 11C11 9.5 12.5 9 12.5 7.5C12.5 6 11 5.5 11 4"
            stroke="var(--brand)"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="svg-steam"
          />
          <path
            d="M16 11C16 9.5 17.5 9 17.5 7.5C17.5 6 16 5.5 16 4"
            stroke="var(--brand)"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="svg-steam"
          />
          <path
            d="M21 11C21 9.5 22.5 9 22.5 7.5C22.5 6 21 5.5 21 4"
            stroke="var(--brand)"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="svg-steam"
          />
          <ellipse
            cx="16"
            cy="21"
            rx="8.5"
            ry="6"
            transform="rotate(-18 16 21)"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M10.5 23.2C14.2 21.8 17.8 20.2 21.5 18.8"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    default: // 05 Traceability: Verified origin seal
      return (
        <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
          <path
            d="M16 4L26 8V15.5C26 21.5 21.8 26.2 16 28C10.2 26.2 6 21.5 6 15.5V8L16 4Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M11.5 16L14.7 19.2L20.8 13"
            stroke="var(--brand)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="svg-pulse origin-center"
          />
        </svg>
      );
  }
}

export function QcIcon({ num }: { num: string }) {
  const cls =
    "h-6 w-6 text-[var(--ink-2)] transition-colors duration-300 group-hover:text-[var(--brand)]";

  switch (num) {
    case "01": // Soil & spring water
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M12 3C12 3 7 8.4 7 12C7 14.8 9.2 17 12 17C14.8 17 17 14.8 17 12C17 8.4 12 3 12 3Z"
            stroke="currentColor"
            strokeWidth="1.4"
            className="svg-float"
          />
          <path
            d="M4 20.5H20"
            stroke="var(--brand)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "02": // >95% ripe cherries
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="9" cy="15.5" r="3.5" stroke="var(--brand)" strokeWidth="1.4" />
          <circle cx="15.5" cy="16.5" r="3" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M9.5 12C10.5 8 13.5 5.5 17 4.5M15 13.5C15 9.5 14 7 12.5 5.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "03": // Sun drying & fermentation
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle
            cx="12"
            cy="12"
            r="4"
            stroke="var(--brand)"
            strokeWidth="1.4"
            className="svg-pulse origin-center"
          />
          <path
            d="M12 3V5.2M12 18.8V21M3 12H5.2M18.8 12H21M5.6 5.6L7.2 7.2M16.8 16.8L18.4 18.4M18.4 5.6L16.8 7.2M7.2 16.8L5.6 18.4"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "04": // 100% hand sorting
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M15.8 15.8L20 20"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M8.5 11.2L10.3 13L13.8 9.2"
            stroke="var(--brand)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "05": // Hot Air 5 Zero
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <path
            d="M8 9C8 7.5 9.2 7 9.2 5.5C9.2 4.5 8 4 8 3M12 9C12 7.5 13.2 7 13.2 5.5C13.2 4.5 12 4 12 3M16 9C16 7.5 17.2 7 17.2 5.5C17.2 4.5 16 4 16 3"
            stroke="var(--brand)"
            strokeWidth="1.4"
            strokeLinecap="round"
            className="svg-steam"
          />
          <rect
            x="4.5"
            y="12"
            width="15"
            height="8"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M8.5 16H15.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    default: // 06 Official OCOP & ATTP Proof
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls} aria-hidden="true">
          <circle cx="12" cy="9.5" r="5.5" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M9 14.3V21L12 19.2L15 21V14.3"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M12 6.8L12.8 8.5L14.6 8.8L13.3 10L13.6 11.8L12 10.9L10.4 11.8L10.7 10L9.4 8.8L11.2 8.5L12 6.8Z"
            stroke="var(--brand)"
            strokeWidth="1.2"
            strokeLinejoin="round"
            className="svg-pulse origin-[12px_9.5px]"
          />
        </svg>
      );
  }
}

/* Visual Coffee Grind Coarseness + Brewer Silhouette (5 Levels) */
export function GrindVisual({ step }: { step: string }) {
  const finenessMap: Record<string, number> = {
    "01": 1,
    "02": 2,
    "03": 3,
    "04": 4,
    "05": 5,
  };
  const level = finenessMap[step] ?? 1;

  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      {/* Particle Texture Disc */}
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)]">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          className="grind-particles h-11 w-11"
          aria-hidden="true"
        >
          {step === "01" && (
            <>
              {/* Whole Beans */}
              <g transform="rotate(-24 19 20)">
                <ellipse cx="19" cy="20" rx="6.5" ry="4.5" fill="#3a281d" />
                <path d="M14 20C17 19 21 21 24 20" stroke="#f7f7f5" strokeWidth="1.2" strokeLinecap="round" />
              </g>
              <g transform="rotate(28 30 28)">
                <ellipse cx="30" cy="28" rx="6.5" ry="4.5" fill="#231914" />
                <path d="M25 28C28 27 32 29 35 28" stroke="#f7f7f5" strokeWidth="1.2" strokeLinecap="round" />
              </g>
            </>
          )}
          {step === "02" && (
            <>
              {/* Coarse: Sea-salt chunks */}
              <polygon points="14,15 19,13 21,18 16,20" fill="#3a281d" />
              <polygon points="25,12 31,14 30,20 24,18" fill="#231914" />
              <polygon points="11,24 17,22 18,28 12,29" fill="#523a2c" />
              <polygon points="21,23 27,22 28,28 22,29" fill="#3a281d" />
              <polygon points="31,23 36,24 35,30 30,28" fill="#231914" />
              <polygon points="16,32 22,31 23,36 17,37" fill="#231914" />
              <polygon points="26,32 32,33 30,38 25,36" fill="#523a2c" />
            </>
          )}
          {step === "03" && (
            <>
              {/* Medium: Granulated sugar */}
              {[
                [14, 14], [21, 13], [28, 14], [34, 17],
                [12, 20], [18, 19], [24, 20], [30, 21], [36, 24],
                [14, 26], [20, 26], [27, 26], [33, 29],
                [16, 32], [23, 32], [29, 34], [21, 37],
              ].map(([x, y], i) => (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width="3.2"
                  height="3.2"
                  rx="0.8"
                  fill={i % 3 === 0 ? "#231914" : i % 2 === 0 ? "#4a3427" : "#3a281d"}
                />
              ))}
            </>
          )}
          {step === "04" && (
            <>
              {/* Fine: Flour-sand for Phin */}
              {Array.from({ length: 34 }).map((_, i) => {
                const angle = i * 1.9;
                const r = 3 + (i % 7) * 2.4;
                const cx = 24 + Math.cos(angle) * r;
                const cy = 24 + Math.sin(angle) * r;
                return (
                  <circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r="1.45"
                    fill={i % 2 === 0 ? "#2a1e17" : "#4a3427"}
                  />
                );
              })}
            </>
          )}
          {step === "05" && (
            <>
              {/* Extra Fine: Powdery Espresso */}
              <circle cx="24" cy="24" r="14" fill="#3a281d" fillOpacity="0.16" />
              {Array.from({ length: 52 }).map((_, i) => {
                const angle = i * 2.399;
                const r = Math.sqrt(i + 1) * 1.85;
                const cx = 24 + Math.cos(angle) * r;
                const cy = 24 + Math.sin(angle) * r;
                return (
                  <circle
                    key={i}
                    cx={cx}
                    cy={cy}
                    r="0.95"
                    fill={i % 3 === 0 ? "#1e1510" : "#3a281d"}
                  />
                );
              })}
            </>
          )}
        </svg>
      </div>

      {/* Brewer Icon + Fineness Scale */}
      <div className="flex flex-col items-end gap-2">
        <svg
          viewBox="0 0 28 28"
          fill="none"
          className="h-6 w-6 text-[var(--brand)]"
          aria-hidden="true"
        >
          {step === "01" && (
            /* Grinder / Bean */
            <>
              <rect x="7" y="10" width="14" height="13" rx="2" stroke="currentColor" strokeWidth="1.4" />
              <path d="M10 10V7H18V10M14 7V4M14 4H20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </>
          )}
          {step === "02" && (
            /* Cold Brew Jar */
            <>
              <rect x="8" y="8" width="12" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
              <path d="M9.5 5H18.5M8 14H20" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="12" cy="18" r="1" fill="currentColor" />
              <circle cx="16" cy="19.5" r="1" fill="currentColor" />
            </>
          )}
          {step === "03" && (
            /* V60 Pour Over Cone */
            <>
              <path d="M6 7H22L16.5 16H11.5L6 7Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
              <path d="M9 16H19M10 16L9 23H19L18 16" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            </>
          )}
          {step === "04" && (
            /* Vietnamese Phin Filter */
            <>
              <path d="M8 7H20M9.5 7V15H18.5V7M6.5 15H21.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M10 15L10.8 22.5H17.2L18 15" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
              <circle cx="14" cy="18.5" r="1" fill="currentColor" />
            </>
          )}
          {step === "05" && (
            /* Espresso Portafilter */
            <>
              <path d="M6 10H18V14.5C18 17 16 19 13.5 19H10.5C8 19 6 17 6 14.5V10Z" stroke="currentColor" strokeWidth="1.4" />
              <path d="M18 12H24.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M12 19V22.5M10 22.5H14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </>
          )}
        </svg>

        {/* 5-Dot Coarseness -> Fineness Meter */}
        <div className="flex items-center gap-1" aria-hidden="true">
          {[1, 2, 3, 4, 5].map((n) => (
            <span
              key={n}
              className={`h-1.5 w-2.5 rounded-[1px] ${
                n <= level ? "bg-[var(--brand)]" : "bg-[var(--line)]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* Visual Mini-Comparison Graphics for Pure vs Adulterated Coffee (5 Criteria) */
export function PuritySwatch({ index, isPure }: { index: number; isPure: boolean }) {
  if (index === 0) {
    // 1. Brewed Color: Transparent chestnut amber vs opaque ink-black
    return (
      <span
        aria-hidden="true"
        className="inline-block h-7 w-7 shrink-0 rounded-full border border-black/10"
        style={{
          background: isPure
            ? "radial-gradient(circle at 35% 30%, #e0a55a 0%, #8c4618 65%, #5c2a0c 100%)"
            : "radial-gradient(circle at 35% 30%, #2a2725 0%, #0e0d0c 85%)",
        }}
      />
    );
  }
  if (index === 1) {
    // 2. Viscosity & Crema: Light clean wave vs heavy sticky drips
    return (
      <svg viewBox="0 0 28 28" fill="none" className="h-7 w-7 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="24" height="24" rx="12" fill={isPure ? "#edf4ea" : "#f4f4f2"} />
        {isPure ? (
          <>
            <path d="M6 15C9 13 11 13 14 15C17 17 19 17 22 15" stroke="#1f5210" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="11" cy="11" r="1.1" fill="#1f5210" fillOpacity="0.55" />
            <circle cx="16.5" cy="10.5" r="0.9" fill="#1f5210" fillOpacity="0.45" />
          </>
        ) : (
          <path d="M6 11H22V14C20 14 19 19 17 19C15 19 15 14 13 14C11 14 11 20 9 20C7.5 20 7 15 6 14V11Z" fill="#52524e" />
        )}
      </svg>
    );
  }
  if (index === 2) {
    // 3. Bloom: Rising CO2 dome vs flat clumped grounds
    return (
      <svg viewBox="0 0 28 28" fill="none" className="h-7 w-7 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="24" height="24" rx="12" fill={isPure ? "#edf4ea" : "#f4f4f2"} />
        {isPure ? (
          <>
            <path d="M6 19C7.5 12 20.5 12 22 19H6Z" stroke="#1f5210" strokeWidth="1.5" fill="#1f5210" fillOpacity="0.16" />
            <circle cx="11" cy="9.5" r="1" fill="#1f5210" />
            <circle cx="14.5" cy="8" r="1.2" fill="#1f5210" />
            <circle cx="18" cy="10" r="0.9" fill="#1f5210" />
          </>
        ) : (
          <path d="M6 18.5H22V20H6V18.5ZM8 16.5H20V18H8V16.5Z" fill="#6b6b66" />
        )}
      </svg>
    );
  }
  if (index === 3) {
    // 4. Aroma: Smooth natural waves vs sharp synthetic zigzag
    return (
      <svg viewBox="0 0 28 28" fill="none" className="h-7 w-7 shrink-0" aria-hidden="true">
        <rect x="2" y="2" width="24" height="24" rx="12" fill={isPure ? "#edf4ea" : "#f4f4f2"} />
        {isPure ? (
          <path
            d="M10 20C9 17.5 11 15.5 10 13C9 10.5 11 8.5 10 7M14.5 20C13.5 17.5 15.5 15.5 14.5 13C13.5 10.5 15.5 8.5 14.5 7M19 20C18 17.5 20 15.5 19 13"
            stroke="#1f5210"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M7 18L10 11L13.5 17L17 9.5L21 17.5"
            stroke="#6b6b66"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
      </svg>
    );
  }
  // 5. Taste & Aftertaste: Balanced smooth arc vs harsh jagged spike
  return (
    <svg viewBox="0 0 28 28" fill="none" className="h-7 w-7 shrink-0" aria-hidden="true">
      <rect x="2" y="2" width="24" height="24" rx="12" fill={isPure ? "#edf4ea" : "#f4f4f2"} />
      {isPure ? (
        <path
          d="M6 17C9.5 11 13 11 16 14C18.5 16.5 20.5 15.5 22 13.5"
          stroke="#1f5210"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M6 17L10.5 8.5L13.5 19.5L17.5 10L22 18"
          stroke="#6b6b66"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

/* Proportional Visual Blend Composition Bar */
export interface BlendSegment {
  bean: "robusta" | "arabica" | "culi" | "liberica";
  pct: number;
  label: { vi: string; en: string };
}

const BEAN_COLORS: Record<BlendSegment["bean"], string> = {
  robusta: "#1f5210",   // 6 Thọ Highland Leaf Green
  arabica: "#b88232",   // Cầu Đất Honey Gold
  culi: "#2b241d",      // Dark Roasted Peaberry
  liberica: "#9c4b32",  // Anaerobic Fruit Terracotta
};

export function BlendRatioBar({
  segments,
  lang,
}: {
  segments: BlendSegment[];
  lang: Lang;
}) {
  return (
    <div className="space-y-1.5">
      <div
        className="flex h-2 w-full overflow-hidden rounded-full bg-[var(--surface)]"
        role="img"
        aria-label={segments.map((s) => `${s.pct}% ${s.label[lang]}`).join(", ")}
      >
        {segments.map((seg, i) => (
          <span
            key={i}
            className="ratio-bar-segment h-full first:rounded-l-full last:rounded-r-full"
            style={{
              width: `${seg.pct}%`,
              backgroundColor: BEAN_COLORS[seg.bean],
              borderRight: i < segments.length - 1 ? "1.5px solid #ffffff" : "none",
            }}
          />
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] text-[var(--ink-2)]">
        {segments.map((seg, i) => (
          <span key={i} className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: BEAN_COLORS[seg.bean] }}
              aria-hidden="true"
            />
            <span>
              {seg.pct}% {seg.label[lang]}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
