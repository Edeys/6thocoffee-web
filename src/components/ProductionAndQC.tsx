"use client";

import { useState } from "react";
import { X, ZoomIn, Check } from "lucide-react";
import type { Lang, CertificateItem } from "@/data/brand";
import { PRODUCTION_LINES, QC_DISCIPLINES, CERTIFICATES } from "@/data/brand";

interface ProductionAndQCProps {
  lang: Lang;
}

export default function ProductionAndQC({ lang }: ProductionAndQCProps) {
  const [lineIdx, setLineIdx] = useState(0);
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const currentLine = PRODUCTION_LINES[lineIdx] ?? PRODUCTION_LINES[0];

  return (
    <section
      id="nang-luc"
      className="border-b border-[var(--line)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-28">
        {/* PART A: Production Line Interactive Switcher (Cà Kể 01 / 05 style) */}
        <div className="grid gap-6 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow-mono">
              {lang === "vi"
                ? "04 · Dây chuyền & Năng lực sản xuất"
                : "04 · Production Lines & Capabilities"}
            </p>
            <h2 className="display-section mt-3 text-[clamp(2rem,4vw,3.25rem)] font-medium text-[var(--ink)]">
              {lang === "vi"
                ? "Chuyên môn nông phu. Quy trình minh bạch."
                : "Producer craft. Transparent standards."}
            </h2>
          </div>
          <p className="text-[14.5px] leading-[1.65] text-[var(--ink-2)] lg:col-span-5 lg:text-right">
            {lang === "vi"
              ? "Từ rang mộc bán lẻ, Cold Brew túi lọc lên men đến phối trộn riêng và lô nhỏ từ vườn 9 ha."
              : "From roast-to-order retail and anaerobic Cold Brew packs to custom cafe blends and 9 ha micro-lots."}
          </p>
        </div>

        {/* Horizontal Tab Bar */}
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-4">
          {PRODUCTION_LINES.map((line, idx) => {
            const active = idx === lineIdx;
            return (
              <button
                key={line.num}
                type="button"
                onClick={() => setLineIdx(idx)}
                className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-[var(--ink)] text-white"
                    : "border border-[var(--line)] bg-white text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                }`}
              >
                <span className="mr-1.5 font-mono text-[11px] opacity-70">
                  {line.num}
                </span>
                {line.shortLabel[lang]}
              </button>
            );
          })}
        </div>

        {/* Active Production Line Card */}
        <div className="mt-2 grid overflow-hidden rounded-[4px] border border-[var(--line)] bg-white lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--brand)]">
                {lang === "vi" ? "Dây chuyền sản phẩm" : "Production line"}{" "}
                {currentLine.num} / 0{PRODUCTION_LINES.length}
              </span>
              <h3 className="mt-3 text-[23px] font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[28px]">
                {currentLine.title[lang]}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.7] text-[var(--ink-2)]">
                {currentLine.description[lang]}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-[var(--line)] pt-5">
                {currentLine.specs.map((spec, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-[13.5px] text-[var(--ink)]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand)]" />
                    <span>{spec[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#hop-tac"
                className="inline-flex h-10 items-center justify-center rounded-full bg-[var(--ink)] px-5 text-[13px] font-medium text-white transition-colors hover:bg-[var(--brand)]"
              >
                {lang === "vi"
                  ? "Nhận mẫu thử & báo giá"
                  : "Request sample & pricing"}
              </a>
              <a
                href="#portfolio"
                className="inline-flex h-10 items-center justify-center rounded-full border border-[var(--line)] px-5 text-[13px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
              >
                {lang === "vi" ? "Xem danh mục lô cà phê" : "View coffee portfolio"}
              </a>
            </div>
          </div>

          <div className="photo-frame aspect-[16/10] w-full border-t border-[var(--line)] lg:col-span-5 lg:aspect-auto lg:border-l lg:border-t-0">
            <img
              src={currentLine.image}
              alt={currentLine.title[lang]}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* PART B: 6-Step QC Precision Grid (Cà Kể "Đam mê và sự chính xác") */}
        <div className="mt-20 border-t border-[var(--line)] pt-16">
          <div className="grid gap-6 pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="eyebrow-mono">
                {lang === "vi"
                  ? "Kiểm soát chất lượng & Chứng nhận"
                  : "Quality Control & Official Proof"}
              </p>
              <h3 className="display-section mt-3 text-[clamp(1.7rem,3.2vw,2.5rem)] font-medium text-[var(--ink)]">
                {lang === "vi"
                  ? "Sự tử tế đi cùng chuẩn mực rõ ràng."
                  : "Honest craft backed by clear standards."}
              </h3>
            </div>
            <p className="text-[14.5px] leading-[1.65] text-[var(--ink-2)] lg:col-span-6 lg:text-right">
              {lang === "vi"
                ? "Không gắn chứng chỉ ảo — mọi cam kết chất lượng của 6 Thọ Coffee đều có hồ sơ thật từ cơ quan chức năng Di Linh & Lâm Đồng."
                : "No placeholder badges — every quality claim is backed by verifiable local government records in Di Linh, Lam Dong."}
            </p>
          </div>

          <div className="grid border-t border-l border-[var(--line)] bg-white sm:grid-cols-2 lg:grid-cols-3">
            {QC_DISCIPLINES.map((qc) => (
              <div
                key={qc.num}
                className="border-r border-b border-[var(--line)] p-6 sm:p-7"
              >
                <span className="font-mono text-[11.5px] font-medium text-[var(--brand)]">
                  {qc.num}
                </span>
                <h4 className="mt-2.5 text-[16px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  {qc.title[lang]}
                </h4>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[var(--ink-2)]">
                  {qc.desc[lang]}
                </p>
              </div>
            ))}
          </div>

          {/* Official Scanned Certificates Strip (Click to inspect original scan) */}
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {CERTIFICATES.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setActiveCert(cert)}
                className="group flex cursor-pointer items-center gap-5 rounded-[4px] border border-[var(--line)] bg-white p-4 text-left transition-colors hover:border-[var(--ink)] sm:p-5"
              >
                <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-[3px] border border-[var(--line)] bg-[var(--surface)]">
                  <img
                    src={cert.image}
                    alt={cert.title[lang]}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/0 text-white opacity-0 transition-all group-hover:bg-black/35 group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--brand)]">
                    {cert.code}
                  </span>
                  <h4 className="mt-1 text-[15.5px] font-semibold text-[var(--ink)]">
                    {cert.title[lang]}
                  </h4>
                  <p className="mt-1 text-[12.5px] text-[var(--ink-2)]">
                    {cert.issuer[lang]}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[var(--ink-3)]">
                    {cert.date[lang]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveCert(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[6px] bg-white p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--brand)]">
                  {activeCert.code}
                </span>
                <h4 className="mt-1 text-[18px] font-semibold text-[var(--ink)]">
                  {activeCert.title[lang]}
                </h4>
                <p className="mt-0.5 text-[13px] text-[var(--ink-2)]">
                  {activeCert.detail[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveCert(null)}
                className="cursor-pointer rounded-full border border-[var(--line)] p-2 text-[var(--ink)] hover:bg-[var(--surface)]"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--surface)]">
              <img
                src={activeCert.image}
                alt={activeCert.title[lang]}
                className="mx-auto max-h-[68vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
