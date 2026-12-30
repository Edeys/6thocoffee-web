"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, RotateCcw, Sparkles } from "lucide-react";
import type { Lang, PortfolioLot } from "@/data/brand";
import { BRAND_LINKS, PORTFOLIO_LOTS } from "@/data/brand";
import { ShopeeClickTrackingLink } from "@/components/ShopeeClickTracking";

interface TasteFinderQuizProps {
  lang: Lang;
  onInspectLot?: (lot: PortfolioLot) => void;
}

type BrewPref = "phin" | "espresso" | "coldbrew" | "pourover";
type TastePref = "bold" | "balanced" | "bright";
type StrengthPref = "moderate" | "strong";

function recommendLot(
  brew: BrewPref,
  taste: TastePref,
  strength: StrengthPref
): { lotId: string; grindVi: string; grindEn: string; reasonVi: string; reasonEn: string } {
  if (brew === "coldbrew") {
    if (taste === "bright" || strength === "moderate") {
      return {
        lotId: "cold-brew-huong-rung",
        grindVi: "Túi lọc xay thô sẵn (20g/túi)",
        grindEn: "Pre-ground Coarse Steep Packs (20g)",
        reasonVi:
          "80% Arabica Cầu Đất + 20% Liberica Anaerobic cho ly ủ lạnh thanh mát, chua dịu và thơm hoa trái tự nhiên.",
        reasonEn:
          "80% Cau Dat Arabica + 20% Anaerobic Liberica crafts a refreshing, floral-fruity cold steep.",
      };
    }
    return {
      lotId: "cold-brew-hoa-dat",
      grindVi: "Túi lọc xay thô sẵn (20g/túi)",
      grindEn: "Pre-ground Coarse Steep Packs (20g)",
      reasonVi:
        "60% Robusta Anaerobic + 20% Liberica + 20% Arabica mang độ đậm êm mượt, ít acid, cực hợp uống đen hoặc mix dừa/sữa.",
      reasonEn:
        "60% Anaerobic Robusta + 20% Liberica + 20% Arabica yields silky richness with low acidity, ideal neat or with milk.",
    };
  }

  if (brew === "pourover" || taste === "bright") {
    return {
      lotId: "gu-hoan-hao",
      grindVi: brew === "pourover" ? "Xay vừa (cỡ đường cát)" : brew === "phin" ? "Xay mịn (pha phin)" : "Xay rất mịn (espresso)",
      grindEn: brew === "pourover" ? "Medium (sugar size)" : brew === "phin" ? "Fine (Vietnamese phin)" : "Extra fine (espresso)",
      reasonVi:
        "100% Arabica Cầu Đất sơ chế Honey tỏa hương hoa rừng, mật ong, trà trắng cùng độ chua thanh tinh tế.",
      reasonEn:
        "100% Cau Dat Honey Arabica shines with wild floral, honey, white tea notes and crisp acidity.",
    };
  }

  if (taste === "balanced") {
    return {
      lotId: "gu-sanh-dieu",
      grindVi: brew === "espresso" ? "Xay rất mịn (Extra Fine)" : "Xay mịn (Fine — Pha Phin)",
      grindEn: brew === "espresso" ? "Extra Fine (Espresso)" : "Fine (Vietnamese Phin)",
      reasonVi:
        "Tỷ lệ vàng 70% Robusta Blah Yằng + 30% Arabica Cầu Đất cho vị êm mượt, ít đắng, cân bằng thơm – đậm.",
      reasonEn:
        "Our balanced 70/30 Blah Yang Robusta & Cau Dat Arabica blend delivers smooth body and layered aroma.",
    };
  }

  // Bold, non-sour preference
  if (strength === "strong") {
    return {
      lotId: "gu-phe-manh",
      grindVi: brew === "espresso" ? "Xay rất mịn (Extra Fine)" : "Xay mịn (Fine — Pha Phin)",
      grindEn: brew === "espresso" ? "Extra Fine (Espresso)" : "Fine (Vietnamese Phin)",
      reasonVi:
        "80% Robusta Blah Yằng phối với 20% Culi. Vị đậm vẫn rõ khi pha sữa đá hoặc cà phê muối.",
      reasonEn:
        "80% Blah Yang Robusta and 20% Peaberry make a bold base for iced milk or salted coffee.",
    };
  }

  return {
    lotId: "gu-nguyen-ban",
    grindVi: brew === "espresso" ? "Xay rất mịn (Extra Fine)" : "Xay mịn (Fine — Pha Phin)",
    grindEn: brew === "espresso" ? "Extra Fine (Espresso)" : "Fine (Vietnamese Phin)",
    reasonVi:
      "Robusta Blah Yằng phơi nguyên trái cho ly phin đậm, ít chua, có vị sô-cô-la đen và hậu ngọt gợi caramel.",
    reasonEn:
      "Sun-dried Blah Yang Robusta makes a full-bodied cup with dark chocolate, little acidity and a sweet caramel finish.",
  };
}

export default function TasteFinderQuiz({
  lang,
  onInspectLot,
}: TasteFinderQuizProps) {
  const [brew, setBrew] = useState<BrewPref | null>(null);
  const [taste, setTaste] = useState<TastePref | null>(null);
  const [strength, setStrength] = useState<StrengthPref | null>(null);

  const isDone = brew !== null && taste !== null && strength !== null;
  const rec = isDone ? recommendLot(brew, taste, strength) : null;
  const matchedLot = rec
    ? PORTFOLIO_LOTS.find((l) => l.id === rec.lotId) ?? PORTFOLIO_LOTS[0]
    : null;

  const reset = () => {
    setBrew(null);
    setTaste(null);
    setStrength(null);
  };

  return (
    <div className="scroll-reveal mt-14 rounded-[4px] border border-[var(--line)] bg-white p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left Header & 3 Interactive Steps */}
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--brand)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {lang === "vi" ? "Chọn Gu trong 20 giây · 3 bước" : "20-Second Taste Finder · 3 Steps"}
            </span>
            {(brew || taste || strength) && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] text-[var(--ink-3)] hover:text-[var(--ink)]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                {lang === "vi" ? "Chọn lại" : "Reset"}
              </button>
            )}
          </div>

          <h3 className="mt-2 text-[21px] font-medium tracking-[-0.025em] text-[var(--ink)] sm:text-[23px]">
            {lang === "vi"
              ? "Chưa biết chọn Gu nào? Bấm 3 lựa chọn bên dưới."
              : "Not sure which release fits you? Pick 3 preferences."}
          </h3>

          <div className="mt-6 space-y-5">
            {/* Step 1: Brew method */}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-3)]">
                01 · {lang === "vi" ? "Bạn pha bằng dụng cụ nào?" : "How do you brew?"}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(
                  [
                    { id: "phin", vi: "Phin truyền thống", en: "Vietnamese Phin" },
                    { id: "espresso", vi: "Máy Espresso / Moka", en: "Espresso / Moka" },
                    { id: "coldbrew", vi: "Ủ lạnh Cold Brew", en: "Cold Brew" },
                    { id: "pourover", vi: "Pour-over / V60", en: "Pour-over / V60" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={brew === opt.id}
                    onClick={() => setBrew(opt.id)}
                    className={`cursor-pointer rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-colors ${
                      brew === opt.id
                        ? "bg-[var(--ink)] text-white"
                        : "border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--ink)]"
                    }`}
                  >
                    {opt[lang]}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Flavor */}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-3)]">
                02 · {lang === "vi" ? "Gu vị yêu thích của bạn?" : "Preferred cup profile?"}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(
                  [
                    { id: "bold", vi: "Đậm đà, không chua", en: "Bold, zero sourness" },
                    { id: "balanced", vi: "Cân bằng, êm mượt", en: "Balanced & smooth" },
                    { id: "bright", vi: "Thơm hoa, chua thanh", en: "Floral & bright" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={taste === opt.id}
                    onClick={() => setTaste(opt.id)}
                    className={`cursor-pointer rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-colors ${
                      taste === opt.id
                        ? "bg-[var(--ink)] text-white"
                        : "border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--ink)]"
                    }`}
                  >
                    {opt[lang]}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Caffeine / Strength */}
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-3)]">
                03 · {lang === "vi" ? "Độ đậm & mức tỉnh táo?" : "Strength & caffeine?"}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(
                  [
                    { id: "moderate", vi: "Vừa phải, dễ uống hàng ngày", en: "Moderate, daily drinker" },
                    { id: "strong", vi: "Mạnh mẽ, tỉnh táo sâu", en: "Strong, high kick" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={strength === opt.id}
                    onClick={() => setStrength(opt.id)}
                    className={`cursor-pointer rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-colors ${
                      strength === opt.id
                        ? "bg-[var(--ink)] text-white"
                        : "border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--ink)]"
                    }`}
                  >
                    {opt[lang]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Live Recommendation Panel */}
        <div
          className="flex h-full flex-col justify-between rounded-[4px] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6 lg:col-span-5"
          aria-live="polite"
        >
          {matchedLot && rec ? (
            <>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[var(--brand)]">
                    {lang === "vi" ? "Gợi ý chuẩn gu cho bạn" : "Your Matched 6 Tho Release"}
                  </span>
                  <span className="font-mono text-[10.5px] text-[var(--ink-3)]">
                    {matchedLot.code}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-4">
                  <img
                    src={matchedLot.image}
                    style={{ objectPosition: matchedLot.imagePosition }}
                    width={96}
                    height={96}
                    loading="lazy"
                    decoding="async"
                    alt={matchedLot.name[lang]}
                    className="h-20 w-20 shrink-0 rounded-[4px] border border-[var(--line)] object-cover"
                  />
                  <div>
                    <h4 className="text-[19px] font-semibold tracking-[-0.02em] text-[var(--ink)]">
                      {matchedLot.name[lang]}
                    </h4>
                    <p className="mt-0.5 text-[12.5px] text-[var(--ink-2)]">
                      {matchedLot.composition[lang]}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-[13.5px] leading-[1.6] text-[var(--ink-2)]">
                  {lang === "vi" ? rec.reasonVi : rec.reasonEn}
                </p>

                <div className="mt-4 rounded-[3px] border border-[var(--line)] bg-white px-3.5 py-2.5 font-mono text-[11px] text-[var(--ink)]">
                  <span className="text-[var(--ink-3)]">
                    {lang === "vi" ? "Cỡ xay khuyên dùng: " : "Recommended grind: "}
                  </span>
                  <span className="font-semibold text-[var(--brand)]">
                    {lang === "vi" ? rec.grindVi : rec.grindEn}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  href={`/san-pham/${matchedLot.id}/`}
                  className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-[var(--ink)] px-4 text-[12.5px] font-medium text-white transition-colors hover:bg-[var(--brand)]"
                >
                  {lang === "vi" ? "Xem trang sản phẩm" : "Open product page"}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <ShopeeClickTrackingLink
                  href={matchedLot.shopeeUrl ?? BRAND_LINKS.shopee}
                  productId={matchedLot.id}
                  productName={matchedLot.name.vi}
                  clickSource="taste_quiz"
                  className="inline-flex h-10 items-center justify-center gap-1 rounded-full border border-[var(--line)] bg-white px-4 text-[12.5px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  Shopee
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ShopeeClickTrackingLink>
                {onInspectLot && (
                  <button
                    type="button"
                    onClick={() => onInspectLot(matchedLot)}
                    className="inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-white px-4 font-mono text-[11.5px] text-[var(--ink-2)] hover:border-[var(--ink)] hover:text-[var(--ink)]"
                  >
                    {lang === "vi" ? "Mở nhanh hồ sơ cảm quan" : "Quick tasting sheet"}
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="my-auto py-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[var(--line)] bg-white font-mono text-[13px] font-semibold text-[var(--brand)]">
                {[brew, taste, strength].filter(Boolean).length}/3
              </div>
              <p className="mt-3 text-[14.5px] font-medium text-[var(--ink)]">
                {lang === "vi"
                  ? "Chọn đủ 3 tiêu chí bên trái"
                  : "Select all 3 steps on the left"}
              </p>
              <p className="mt-1 text-[12.5px] text-[var(--ink-3)]">
                {lang === "vi"
                  ? "Hệ thống sẽ gợi ý đúng dòng cà phê 6 Thọ & cỡ xay chuẩn cho dụng cụ của bạn."
                  : "We will match your ideal 6 Tho release and grind calibration instantly."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
