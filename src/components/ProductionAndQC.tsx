"use client";

import { useEffect, useRef, useState } from "react";
import ChapterTabs from "./ChapterTabs";
import { X, ZoomIn, ArrowRight } from "lucide-react";
import type { Lang, CertificateItem } from "@/data/brand";
import {
  PRODUCTION_LINES,
  QC_DISCIPLINES,
  CERTIFICATES,
  WHOLESALE_MATRIX,
} from "@/data/brand";
import { BlendRatioBar, QcIcon } from "@/components/CoffeeVisuals";

interface ProductionAndQCProps {
  lang: Lang;
}

export default function ProductionAndQC({ lang }: ProductionAndQCProps) {
  const [lineIdx, setLineIdx] = useState(0);
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pointerDownOnBackdrop = useRef(false);
  const currentLine = PRODUCTION_LINES[lineIdx] ?? PRODUCTION_LINES[0];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeCert) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeCert]);

  return (
    <section id="nang-luc" className="cv-auto border-b border-[var(--line)] bg-white">
      <div className="chapter-inner">
        <div className="chapter-heading">
          <div>
            <p className="eyebrow-mono">
              {lang === "vi" ? "04 · Xưởng và chứng nhận" : "04 · Roastery and certificates"}
            </p>
            <h2>{lang === "vi" ? "Xưởng rang nhà 6 Thọ" : "The 6 Tho roastery"}</h2>
          </div>
          <p>
            {lang === "vi"
              ? "Từ một gói pha phin ở nhà đến mẻ rang riêng cho quán, xưởng chọn hạt và cỡ xay theo cách bạn pha."
              : "From a bag for your morning phin to a custom roast for a café, we match the beans and grind to how you brew."}
          </p>
        </div>
        <ChapterTabs
          id="xuong-rang"
          label={lang === "vi" ? "Sản phẩm của xưởng" : "Roastery range"}
          tabs={PRODUCTION_LINES.map(line => line.shortLabel[lang])}
          selected={lineIdx}
          onSelect={setLineIdx}
        >
          <div className="chapter-spread mill-profile">
            <div className="chapter-copy">
              <h3>{currentLine.title[lang]}</h3>
              <p>{currentLine.description[lang]}</p>
              <ul>
                {currentLine.specs.map(spec => <li key={spec.vi}>{spec[lang]}</li>)}
              </ul>
              <div className="farm-actions">
                <a href="#phieu-yeu-cau" className="farm-button">
                  {lang === "vi" ? "Xin mẫu và báo giá" : "Samples and pricing"}
                </a>
                <a href="#portfolio" className="farm-link">
                  {lang === "vi" ? "Chọn cà phê" : "Browse coffees"} <ArrowRight aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="chapter-photo">
              <img
                src={currentLine.image}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                alt={currentLine.title[lang]}
              />
            </div>
          </div>
        </ChapterTabs>

        {/* PART B: Visual B2B Wholesale Matrix (Proportional Bean Ratio Bars, Mobile-Friendly) */}
        <div className="scroll-reveal mt-16 border-t border-[var(--line)] pt-14">
          <div className="flex flex-col justify-between gap-3 pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow-mono">
                {lang === "vi"
                  ? "Bảng quy chuẩn các dòng sỉ · Quán & Đại lý"
                  : "Wholesale Lineup Specification · Cafes & Partners"}
              </p>
              <h3 className="mt-2 text-[22px] font-medium tracking-[-0.025em] text-[var(--ink)]">
                {lang === "vi"
                  ? "6 dòng chủ lực cung ứng trực tiếp từ xưởng Di Linh"
                  : "6 core releases supplied directly from our Di Linh mill"}
              </h3>
            </div>
            <a
              href="#hop-tac"
              className="font-mono text-[11.5px] uppercase tracking-[0.12em] text-[var(--brand)] underline decoration-[var(--brand)]/35 underline-offset-4 hover:text-[var(--ink)]"
            >
              {lang === "vi" ? "Nhận bảng giá sỉ mới nhất →" : "Request wholesale price sheet →"}
            </a>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {WHOLESALE_MATRIX.map((row) => (
              <article
                key={row.code}
                className="flex flex-col justify-between rounded-[4px] border border-[var(--line)] bg-white p-5 transition-colors hover:border-[var(--ink)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[var(--brand)]">
                      {row.code}
                    </span>
                    <span className="font-mono text-[10.5px] text-[var(--ink-3)]">
                      {row.format[lang]}
                    </span>
                  </div>
                  <h4 className="mt-1.5 text-[16.5px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                    {row.name[lang]}
                  </h4>

                  {/* Visual Bean Blend Ratio Bar */}
                  <div className="mt-3.5">
                    <BlendRatioBar segments={row.segments} lang={lang} />
                  </div>

                  <p className="mt-3.5 text-[13px] leading-[1.55] text-[var(--ink-2)]">
                    {row.profile[lang]}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-3 font-mono text-[11px] text-[var(--ink)]">
                  <span>{row.brew[lang]}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* PART C: 6-Step QC Precision Grid with Thin-Line Micro-Motion Icons */}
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
                ? "Từ lúc lựa trái đến khi đóng gói, mỗi khâu có một việc cần kiểm tra. Bên dưới là bản chụp hồ sơ của gia đình và thời hạn ghi trên từng giấy."
                : "Follow the checks from cherry selection to packing, then view the family’s original records and their dates."}
            </p>
          </div>

          <div className="scroll-reveal grid border-t border-l border-[var(--line)] bg-white sm:grid-cols-2 lg:grid-cols-3">
            {QC_DISCIPLINES.map((qc) => (
              <div
                key={qc.num}
                className="icon-card group border-r border-b border-[var(--line)] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <QcIcon num={qc.num} />
                  <span className="font-mono text-[11.5px] font-medium text-[var(--ink-3)] transition-colors group-hover:text-[var(--brand)]">
                    {qc.num}
                  </span>
                </div>
                <h4 className="mt-4 text-[16px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                  {qc.title[lang]}
                </h4>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-[var(--ink-2)]">
                  {qc.desc[lang]}
                </p>
              </div>
            ))}
          </div>

          {/* Official Scanned Certificates Strip (Click to inspect original scan) */}
          <div id="chung-nhan" className="mt-8 grid gap-5 md:grid-cols-2">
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
                    width={80}
                    height={96}
                    loading="lazy"
                    decoding="async"
                    alt={cert.title[lang]}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/0 text-white opacity-0 transition-all group-hover:bg-black/35 group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--brand)]">
                    {cert.code}
                  </span>
                  <h4 className="mt-1 text-[15.5px] font-semibold text-[var(--ink)]">
                    {cert.title[lang]}
                  </h4>
                  <p className="mt-1 text-[12.5px] leading-relaxed">{cert.detail[lang]}</p>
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

      {/* Native <dialog> Certificate Lightbox (Top Layer, Esc & Light Dismiss) */}
      <dialog
        ref={dialogRef}
        className="native-modal"
        aria-labelledby="cert-dialog-title"
        onClose={() => setActiveCert(null)}
        onPointerDown={(e) => {
          pointerDownOnBackdrop.current = e.target === dialogRef.current;
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current && pointerDownOnBackdrop.current) {
            dialogRef.current?.close();
          }
          pointerDownOnBackdrop.current = false;
        }}
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {activeCert && (
          <div className="max-h-[90dvh] overflow-y-auto p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--brand)]">
                  {activeCert.code}
                </span>
                <h4
                  id="cert-dialog-title"
                  className="mt-1 text-[18px] font-semibold text-[var(--ink)]"
                >
                  {activeCert.title[lang]}
                </h4>
                <p className="mt-0.5 text-[13px] text-[var(--ink-2)]">
                  {activeCert.detail[lang]} {activeCert.date[lang]}
                </p>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  className="cursor-pointer rounded-full border border-[var(--line)] p-2 text-[var(--ink)] hover:bg-[var(--surface)]"
                  aria-label={lang === "vi" ? "Đóng cửa sổ chứng nhận" : "Close certificate modal"}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>
            <div className="mt-4 overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--surface)]">
              <img
                src={activeCert.image}
                loading="lazy"
                width={900}
                height={1200}
                decoding="async"
                alt={activeCert.title[lang]}
                className="mx-auto max-h-[68vh] w-auto object-contain"
              />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
