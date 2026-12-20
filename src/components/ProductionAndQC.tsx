"use client";

import { useEffect, useRef, useState } from "react";
import { X, ZoomIn, Check } from "lucide-react";
import type { Lang, CertificateItem } from "@/data/brand";
import {
  PRODUCTION_LINES,
  QC_DISCIPLINES,
  CERTIFICATES,
  WHOLESALE_MATRIX,
} from "@/data/brand";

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
    <section
      id="nang-luc"
      className="cv-auto border-b border-[var(--line)] bg-[var(--surface)]"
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
        <div
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-4"
          role="tablist"
          aria-label={lang === "vi" ? "Dây chuyền sản xuất" : "Production lines"}
        >
          {PRODUCTION_LINES.map((line, idx) => {
            const active = idx === lineIdx;
            return (
              <button
                key={line.num}
                type="button"
                role="tab"
                aria-selected={active}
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
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand)]"
                      aria-hidden="true"
                    />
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
              width={1100}
              height={733}
              loading="lazy"
              decoding="async"
              alt={currentLine.title[lang]}
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* PART B: B2B Wholesale Matrix (from official BẢNG GIÁ SỈ specs) */}
        <div className="mt-16 border-t border-[var(--line)] pt-14">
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

          <div className="overflow-x-auto rounded-[4px] border border-[var(--line)] bg-white">
            <table className="w-full min-w-[760px] border-collapse text-left text-[13.5px]">
              <caption className="sr-only">
                {lang === "vi"
                  ? "Bảng quy chuẩn thành phần, hồ sơ hương vị và phương pháp pha cho 6 dòng sỉ của 6 Thọ Coffee"
                  : "Composition, flavor profile, and brew method specifications for 6 Tho Coffee wholesale lines"}
              </caption>
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--surface-subtle)] font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-3)]">
                  <th scope="col" className="px-5 py-3.5 font-medium">
                    {lang === "vi" ? "Dòng sản phẩm" : "Line"}
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-medium">
                    {lang === "vi" ? "Tỷ lệ & Nguồn hạt" : "Composition"}
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-medium">
                    {lang === "vi" ? "Hồ sơ hương vị" : "Flavor Profile"}
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-medium">
                    {lang === "vi" ? "Gợi ý menu pha" : "Recommended Brew"}
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-medium">
                    {lang === "vi" ? "Quy cách" : "Format"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {WHOLESALE_MATRIX.map((row) => (
                  <tr
                    key={row.code}
                    className="transition-colors hover:bg-[var(--surface-subtle)]"
                  >
                    <th scope="row" className="px-5 py-4 font-semibold text-[var(--ink)]">
                      <span className="block font-mono text-[10.5px] font-medium text-[var(--brand)]">
                        {row.code}
                      </span>
                      {row.name[lang]}
                    </th>
                    <td className="px-5 py-4 text-[var(--ink-2)]">
                      {row.composition[lang]}
                    </td>
                    <td className="px-5 py-4 text-[var(--ink-2)]">
                      {row.profile[lang]}
                    </td>
                    <td className="px-5 py-4 text-[var(--ink-2)]">
                      {row.brew[lang]}
                    </td>
                    <td className="px-5 py-4 font-mono text-[12px] text-[var(--ink-3)]">
                      {row.format[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* PART C: 6-Step QC Precision Grid (Cà Kể "Đam mê và sự chính xác") */}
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
                  {activeCert.detail[lang]}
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
