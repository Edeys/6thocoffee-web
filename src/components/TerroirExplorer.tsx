"use client";

import { useState } from "react";
import type { Lang } from "@/data/brand";
import { TERROIR_PROFILES } from "@/data/brand";
import OriginMapAndSeasons from "@/components/OriginMapAndSeasons";

interface TerroirExplorerProps {
  lang: Lang;
}

function SensoryDots({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${value}/${max}`}>
      {Array.from({ length: max }).map((_, i) => (
        <span
          key={i}
          className={`h-1.5 w-5 transition-colors ${
            i < value ? "bg-[var(--ink)]" : "bg-[var(--line)]"
          }`}
        />
      ))}
    </div>
  );
}

export default function TerroirExplorer({ lang }: TerroirExplorerProps) {
  const [selectedId, setSelectedId] = useState(TERROIR_PROFILES[0].id);
  const current =
    TERROIR_PROFILES.find((p) => p.id === selectedId) ?? TERROIR_PROFILES[0];

  return (
    <section id="vung-trong" className="cv-auto border-b border-[var(--line)] bg-white">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-28">
        {/* Header */}
        <div className="grid gap-6 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow-mono">
              {lang === "vi"
                ? "03 · Vùng nguyên liệu & Hồ sơ chế biến"
                : "03 · Origin Terroir & Processing Profiles"}
            </p>
            <h2 className="display-section mt-3 text-[clamp(2rem,4vw,3.25rem)] font-medium text-[var(--ink)]">
              {lang === "vi"
                ? "Từ triền núi Blah Yằng đến từng phương pháp sơ chế."
                : "From Blah Yang slopes to distinct processing profiles."}
            </h2>
          </div>
          <p className="text-[14.5px] leading-[1.65] text-[var(--ink-2)] lg:col-span-5 lg:text-right">
            {lang === "vi"
              ? "Chọn một phương pháp sơ chế để xem chi tiết vùng trồng, giống hạt và cấu trúc cảm quan."
              : "Select a processing profile to inspect origin, varietal makeup, and sensory balance."}
          </p>
        </div>

        {/* Interactive Split Switcher */}
        <div className="scroll-reveal grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Selector List */}
          <div className="flex flex-col divide-y divide-[var(--line)] border-y border-[var(--line)] lg:col-span-4">
            {TERROIR_PROFILES.map((item) => {
              const active = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`group flex w-full cursor-pointer items-start justify-between gap-4 py-5 text-left transition-colors ${
                    active ? "bg-[var(--surface)] px-4 -mx-0" : "px-1 hover:bg-[var(--surface-subtle)]"
                  }`}
                >
                  <div>
                    <span
                      className={`font-mono text-[10.5px] uppercase tracking-[0.14em] ${
                        active ? "text-[var(--brand)] font-semibold" : "text-[var(--ink-3)]"
                      }`}
                    >
                      {item.code} · {item.region[lang]}
                    </span>
                    <div
                      className={`mt-1 text-[16px] tracking-[-0.02em] ${
                        active
                          ? "font-semibold text-[var(--ink)]"
                          : "font-medium text-[var(--ink-2)] group-hover:text-[var(--ink)]"
                      }`}
                    >
                      {item.title[lang]}
                    </div>
                  </div>
                  <span
                    className={`mt-1 font-mono text-[12px] transition-transform ${
                      active
                        ? "translate-x-0 text-[var(--brand)]"
                        : "-translate-x-1 text-[var(--ink-3)] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}

            {/* Terroir Footnote */}
            <div className="py-5 px-1">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-3)]">
                {lang === "vi" ? "Tọa độ vùng trồng chính" : "Primary farm provenance"}
              </p>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-[var(--ink-2)]">
                {lang === "vi"
                  ? "9 ha đất đỏ bazan tại Gia Hiệp (Tam Bố cũ), Di Linh, Lâm Đồng — kết hợp nguồn Arabica liên kết từ Cầu Đất – Xuân Trường."
                  : "9 ha of red basalt soil in Gia Hiep (formerly Tam Bo), Di Linh, complemented by partner Arabica lots from Cau Dat – Xuan Truong."}
              </p>
            </div>
          </div>

          {/* Right Live Technical Lot Sheet — Full-Bleed Architectural Split */}
          <div className="grid overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--surface)] lg:col-span-8 lg:grid-cols-12">
            {/* Full-Height Photo + Flush Flagship Strip */}
            <div className="flex flex-col border-b border-[var(--line)] lg:col-span-6 lg:border-b-0 lg:border-r">
              <div className="photo-frame relative aspect-[4/3] w-full lg:aspect-auto lg:min-h-[420px] lg:flex-1">
                <img
                  src={current.image}
                  width={1000}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  alt={current.title[lang]}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 font-mono text-[10.5px] font-semibold tracking-[0.1em] text-[var(--ink)]">
                  {current.code}
                </span>
              </div>
              <div className="border-t border-[var(--line)] bg-white px-5 py-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-3)]">
                  {lang === "vi" ? "Dòng sản phẩm tiêu biểu" : "Flagship release"}
                </span>
                <p className="mt-1 text-[14px] font-medium text-[var(--ink)]">
                  {current.flagship[lang]}
                </p>
              </div>
            </div>

            {/* Technical Specs + Sensory */}
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <span className="inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand)]">
                  {current.code} · {current.region[lang]}
                </span>
                <h3 className="mt-1.5 text-[24px] font-medium tracking-[-0.025em] text-[var(--ink)]">
                  {current.title[lang]}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.65] text-[var(--ink-2)]">
                  {current.subtitle[lang]}
                </p>

                {/* Crisp Key-Value Table */}
                <dl className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)] text-[13px]">
                  {[
                    { k: lang === "vi" ? "Xuất xứ" : "Origin", v: current.origin[lang] },
                    { k: lang === "vi" ? "Giống hạt" : "Variety", v: current.variety[lang] },
                    { k: lang === "vi" ? "Độ chín" : "Ripeness", v: current.ripeness[lang] },
                    { k: lang === "vi" ? "Sơ chế" : "Process", v: current.process[lang] },
                    { k: lang === "vi" ? "Hương vị" : "Cup Notes", v: current.notes[lang] },
                  ].map((row) => (
                    <div
                      key={row.k}
                      className="grid grid-cols-1 gap-1 py-2.5 sm:grid-cols-12 sm:gap-3"
                    >
                      <dt className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-[var(--ink-3)] sm:col-span-4 sm:text-[11px]">
                        {row.k}
                      </dt>
                      <dd className="font-medium text-[var(--ink)] sm:col-span-8">
                        {row.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* 4-Axis Sensory Profile */}
              <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 pt-2">
                {[
                  {
                    label: lang === "vi" ? "Độ đậm (Body)" : "Body",
                    val: current.sensory.body,
                  },
                  {
                    label: lang === "vi" ? "Chua thanh (Acidity)" : "Acidity",
                    val: current.sensory.acidity,
                  },
                  {
                    label: lang === "vi" ? "Hương thơm (Aroma)" : "Aroma",
                    val: current.sensory.aroma,
                  },
                  {
                    label: "Caffeine",
                    val: current.sensory.caffeine,
                  },
                ].map((axis) => (
                  <div key={axis.label} className="flex flex-col gap-1.5">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-3)]">
                      {axis.label}
                    </span>
                    <SensoryDots value={axis.val} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Architectural Origin Map + Interactive 12-Month Farm Harvest Calendar */}
        <OriginMapAndSeasons lang={lang} />
      </div>
    </section>
  );
}
