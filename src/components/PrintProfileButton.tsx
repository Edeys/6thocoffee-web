"use client";

import { Printer } from "lucide-react";

export default function PrintProfileButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--ink)] bg-white px-5 text-[13px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-white print:hidden"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      <span>In / Lưu Hồ sơ Năng lực (PDF)</span>
    </button>
  );
}
