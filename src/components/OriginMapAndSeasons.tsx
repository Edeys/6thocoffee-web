"use client";

import { useState } from "react";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import type { Lang } from "@/data/brand";
import { BRAND_LINKS, COMPANY_META } from "@/data/brand";
import { HARVEST_SEASONS } from "@/data/journal";

interface OriginMapAndSeasonsProps {
  lang: Lang;
}

export default function OriginMapAndSeasons({ lang }: OriginMapAndSeasonsProps) {
  const [seasonIdx, setSeasonIdx] = useState(3); // Default to Nov–Jan Harvest season!
  const activeSeason = HARVEST_SEASONS[seasonIdx] ?? HARVEST_SEASONS[3];

  return (
    <div className="scroll-reveal mt-16 border-t border-[var(--line)] pt-14">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* LEFT: Minimal Architectural Origin Map (Lam Dong Highland Corridor) */}
        <div className="flex flex-col justify-between rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--brand)]">
                {lang === "vi" ? "Bản đồ vùng trồng Lâm Đồng" : "Lam Dong Provenance Map"}
              </span>
              <span className="font-mono text-[10.5px] text-[var(--ink-3)]">
                {COMPANY_META.coordinates}
              </span>
            </div>
            <h3 className="mt-2 text-[19px] font-medium tracking-[-0.02em] text-[var(--ink)]">
              {lang === "vi"
                ? "Trục nguyên liệu Blah Yằng (Di Linh) – Cầu Đất"
                : "Blah Yang (Di Linh) – Cau Dat Origin Corridor"}
            </h3>

            {/* Pure Architectural Topographic SVG Map */}
            <div className="mt-4 overflow-hidden rounded-[4px] border border-[var(--line)] bg-white p-3">
              <svg
                viewBox="0 0 420 230"
                fill="none"
                className="h-auto w-full"
                role="img"
                aria-label={
                  lang === "vi"
                    ? "Bản đồ tối giản vị trí Nông trại 6 Thọ tại Gia Hiệp, Di Linh và vùng liên kết Cầu Đất, Đà Lạt trên trục QL20"
                    : "Minimal map showing 6 Tho Farm in Gia Hiep, Di Linh and partner Cau Dat region along Highway 20"
                }
              >
                {/* Topographic contour curves */}
                <path
                  d="M-10 185C55 155 115 162 178 128C236 96 298 76 430 62"
                  stroke="#e7e7e4"
                  strokeWidth="1"
                />
                <path
                  d="M-10 212C68 184 140 190 212 152C276 118 336 104 430 94"
                  stroke="#ecece9"
                  strokeWidth="1"
                />
                <path
                  d="M20 42C95 36 155 60 220 42C282 24 344 26 420 18"
                  stroke="#efefec"
                  strokeWidth="1"
                />

                {/* QL20 Corridor dashed line */}
                <path
                  d="M36 196C98 164 146 142 182 126C236 102 288 86 334 62"
                  stroke="#1f5210"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* TP.HCM direction indicator */}
                <circle cx="36" cy="196" r="3" fill="#8f8f8a" />
                <text x="46" y="200" fill="#767671" fontSize="9.5" fontFamily="monospace">
                  {lang === "vi" ? "QL20 ← TP.HCM" : "Hwy 20 ← HCMC"}
                </text>

                {/* Primary Pin: 6 Thọ Farm — Blah Yằng, Di Linh */}
                <circle cx="182" cy="126" r="16" fill="#1f5210" fillOpacity="0.12" />
                <circle cx="182" cy="126" r="7" fill="#1f5210" />
                <circle cx="182" cy="126" r="2.5" fill="#ffffff" />
                <rect
                  x="96"
                  y="74"
                  width="174"
                  height="38"
                  rx="3"
                  fill="#ffffff"
                  stroke="#1f5210"
                  strokeWidth="1"
                />
                <text x="106" y="90" fill="#1f5210" fontSize="10" fontWeight="700" fontFamily="monospace">
                  6 THỌ FARM · 9 HA
                </text>
                <text x="106" y="104" fill="#3b3b38" fontSize="9.5" fontFamily="sans-serif">
                  {lang === "vi" ? "Blah Yằng · Gia Hiệp, Di Linh" : "Blah Yang · Gia Hiep, Di Linh"}
                </text>

                {/* Secondary Pin: Cầu Đất Arabica Partner */}
                <circle cx="334" cy="62" r="11" fill="#b88232" fillOpacity="0.16" />
                <circle cx="334" cy="62" r="5" fill="#b88232" />
                <rect
                  x="266"
                  y="78"
                  width="138"
                  height="34"
                  rx="3"
                  fill="#ffffff"
                  stroke="#d9d9d4"
                  strokeWidth="1"
                />
                <text x="275" y="93" fill="#8a5e1e" fontSize="9.5" fontWeight="700" fontFamily="monospace">
                  CẦU ĐẤT · ĐÀ LẠT
                </text>
                <text x="275" y="105" fill="#63635e" fontSize="9" fontFamily="sans-serif">
                  {lang === "vi" ? "Nguồn Arabica liên kết" : "Partner Arabica origin"}
                </text>

                {/* Compass / Scale footer */}
                <text x="292" y="216" fill="#9a9a94" fontSize="8.5" fontFamily="monospace">
                  LÂM ĐỒNG · 11.57°N 108.07°E
                </text>
              </svg>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-3.5 text-[12.5px]">
            <span className="inline-flex items-center gap-1.5 text-[var(--ink-2)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--brand)]" aria-hidden="true" />
              {lang === "vi" ? "230 Hiệp Thành 2, Gia Hiệp, Lâm Đồng" : "230 Hiep Thanh 2, Gia Hiep, Lam Dong"}
            </span>
            <a
              href={BRAND_LINKS.mapsQuery}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--brand)] hover:text-[var(--ink)]"
            >
              Google Maps
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* RIGHT: Interactive 12-Month Farm Harvest Calendar */}
        <div className="flex flex-col justify-between rounded-[4px] border border-[var(--line)] bg-white p-6 lg:col-span-7">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--brand)]">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {lang === "vi" ? "Lịch mùa vụ 12 tháng tại vườn 9 ha" : "12-Month Farm Harvest Calendar"}
              </span>
              <span className="font-mono text-[10.5px] text-[var(--ink-3)]">
                {lang === "vi" ? "Quanh năm · Cao điểm T11–T1" : "Year-round · Peak Nov–Jan"}
              </span>
            </div>

            <h3 className="mt-2 text-[19px] font-medium tracking-[-0.02em] text-[var(--ink)]">
              {lang === "vi"
                ? "Mỗi mùa trên triền núi Blah Yằng có gì?"
                : "What happens each season on Blah Yang?"}
            </h3>

            {/* 4-Quarter Timeline Selector */}
            <div
              className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4"
              role="tablist"
              aria-label={lang === "vi" ? "Chọn giai đoạn mùa vụ" : "Select farm season"}
            >
              {HARVEST_SEASONS.map((s, idx) => {
                const active = idx === seasonIdx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSeasonIdx(idx)}
                    className={`cursor-pointer rounded-[4px] border px-3 py-2.5 text-left transition-colors ${
                      active
                        ? "border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--ink)]"
                        : "border-[var(--line)] bg-[var(--surface-subtle)] text-[var(--ink-2)] hover:border-[var(--ink)]"
                    }`}
                  >
                    <span
                      className={`block font-mono text-[10.5px] font-semibold ${
                        active ? "text-[var(--brand)]" : "text-[var(--ink-3)]"
                      }`}
                    >
                      {s.months[lang]}
                    </span>
                    <span className="mt-0.5 block truncate text-[12px] font-medium">
                      {idx === 0
                        ? lang === "vi" ? "Hoa cà phê" : "Blossom"
                        : idx === 1
                        ? lang === "vi" ? "Nuôi trái" : "Growth"
                        : idx === 2
                        ? lang === "vi" ? "Tích đường" : "Ripening"
                        : lang === "vi" ? "Thu hái chín" : "Peak Harvest"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Season Details */}
            <div className="mt-5 rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-[16.5px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  {activeSeason.title[lang]}
                </h4>
                <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[var(--brand)] border border-[var(--line)]">
                  {activeSeason.months[lang]}
                </span>
              </div>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--ink-2)]">
                {activeSeason.highlight[lang]}
              </p>

              <ul className="mt-4 space-y-2 border-t border-[var(--line)] pt-3.5 text-[13px] text-[var(--ink)]">
                {activeSeason.activities.map((act, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--brand)]"
                      aria-hidden="true"
                    />
                    <span>{act[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-[12.5px] text-[var(--ink-3)]">
              {lang === "vi"
                ? "Mở đón chủ quán, roastery & khách yêu cà phê đặt lịch ghé vườn."
                : "Open for scheduled visits by cafe owners, roasteries & coffee lovers."}
            </p>
            <a
              href="#hop-tac"
              className="inline-flex h-9 items-center justify-center rounded-full bg-[var(--ink)] px-4 text-[12px] font-medium text-white transition-colors hover:bg-[var(--brand)]"
            >
              {lang === "vi" ? "Đặt lịch ghé Farm" : "Schedule Farm Visit"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
