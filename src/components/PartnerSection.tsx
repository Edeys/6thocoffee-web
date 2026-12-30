"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy, MapPin, Phone, Mail } from "lucide-react";
import type { Lang } from "@/data/brand";
import {
  OutboundClickTrackingLink,
  getAttributionSnapshot,
  trackAnalyticsEvent,
} from "./ShopeeClickTracking";
import { BRAND_LINKS, COMPANY_META } from "@/data/brand";

interface PartnerSectionProps {
  lang: Lang;
}

const TOPICS = [
  { id: "cafe", vi: "Nguồn hạt cho quán", en: "Cafe Wholesale" },
  { id: "microlot", vi: "Nhân xanh / Lô đặc sản", en: "Green / Micro-lots" },
  { id: "blend", vi: "Blend riêng theo gu", en: "Custom Blend" },
  { id: "coldbrew", vi: "Cold Brew & Phin giấy", en: "Cold Brew & Drip Bags" },
  { id: "farmvisit", vi: "Ghé thăm Farm Di Linh", en: "Di Linh Farm Visit" },
];

const AFTER_STEPS = [
  {
    num: "01",
    title: { vi: "6 Thọ liên hệ trao đổi", en: "Direct consultation" },
    desc: {
      vi: "Trao đổi trực tiếp về gu uống, máy pha, sản lượng hoặc nhu cầu thử lô chế biến.",
      en: "We align on your taste target, equipment, monthly volume, or green-lot specs.",
    },
  },
  {
    num: "02",
    title: { vi: "Rang mới & gửi mẫu thử", en: "Fresh sample roast & dispatch" },
    desc: {
      vi: "Quán có thể nhận mẫu rang 200–500 g để thử với phin hoặc máy pha đang dùng.",
      en: "Try a 200–500 g roast sample with your own phin or espresso machine.",
    },
  },
  {
    num: "03",
    title: { vi: "Báo giá minh bạch theo vụ", en: "Transparent seasonal pricing" },
    desc: {
      vi: "Chốt giá sỉ theo sản lượng, lịch rang giao định kỳ và xuất hóa đơn Công ty TNHH 6 Thọ Coffee.",
      en: "Volume-based pricing, recurring roast schedule, and formal VAT invoicing.",
    },
  },
];

// Count digits, allowing an international prefix and common formatting.
const PHONE_REGEX = /^\s*\+?(?:[\s.\(\)\-]*\d){8,16}[\s.\(\)\-]*$/;

type SubmitOutcome =
  | { kind: "emailed"; inquiryId: string }
  | { kind: "saved_only"; inquiryId: string }
  | { kind: "fallback" };

export default function PartnerSection({ lang }: PartnerSectionProps) {
  const [selectedTopics, setSelectedTopics] = useState<string[]>(["cafe"]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [org, setOrg] = useState("");
  const [volume, setVolume] = useState("");
  const [note, setNote] = useState("");
  const [websiteTrap, setWebsiteTrap] = useState("");
  const [touched, setTouched] = useState<{ name: boolean; phone: boolean }>({
    name: false,
    phone: false,
  });
  const [submittedOnce, setSubmittedOnce] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitOutcome, setSubmitOutcome] = useState<SubmitOutcome | null>(null);
  const [submittedText, setSubmittedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    function selectSeasonalLot() {
      if (window.location.hash !== "#phieu-yeu-cau-lo-nho") return;
      setSelectedTopics(["microlot"]);
      setSubmittedText(null);
      setSubmitOutcome(null);
      setSubmitError(null);
    }

    selectSeasonalLot();
    window.addEventListener("hashchange", selectSeasonalLot);
    return () => window.removeEventListener("hashchange", selectSeasonalLot);
  }, []);

  const nameInvalid = name.trim().length < 2;
  const phoneInvalid = !PHONE_REGEX.test(phone.trim());
  const showNameError = (touched.name || submittedOnce) && nameInvalid;
  const showPhoneError = (touched.phone || submittedOnce) && phoneInvalid;

  const toggleTopic = (id: string) => {
    setSelectedTopics((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((t) => t !== id)
          : prev
        : [...prev, id]
    );
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmittedOnce(true);
    setSubmitError(null);

    if (nameInvalid || phoneInvalid) {
      setSubmittedText(null);
      setSubmitOutcome(null);
      return;
    }

    const topicLabels = TOPICS.filter((t) => selectedTopics.includes(t.id))
      .map((t) => t[lang])
      .join(", ");

    const summary =
      lang === "vi"
        ? `YÊU CẦU HỢP TÁC / MẪU THỬ — 6 THỌ COFFEE\n• Nhu cầu: ${topicLabels}\n• Họ tên: ${name.trim()}\n• SĐT / Zalo: ${phone.trim()}\n• Quán / Đơn vị: ${org.trim() || "Cá nhân"}\n• Sản lượng dự kiến: ${volume || "Trao đổi thêm"}\n• Ghi chú: ${note.trim() || "Không có"}`
        : `PARTNERSHIP / SAMPLE REQUEST — 6 THO COFFEE\n• Interests: ${topicLabels}\n• Name: ${name.trim()}\n• Phone / Zalo: ${phone.trim()}\n• Cafe / Company: ${org.trim() || "Individual"}\n• Est. monthly volume: ${volume || "To discuss"}\n• Notes: ${note.trim() || "None"}`;

    const projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
    const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (!projectUrl || !publishableKey) {
      setSubmittedText(summary);
      setSubmitOutcome({ kind: "fallback" });
      return;
    }

    setIsSubmitting(true);
    try {
      const attribution = getAttributionSnapshot();
      const res = await fetch(`${projectUrl}/functions/v1/send-partner-inquiry`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: publishableKey,
        },
        body: JSON.stringify({
          topics: selectedTopics,
          fullName: name.trim(),
          phone: phone.trim(),
          organization: org.trim(),
          monthlyVolume: volume,
          notes: note.trim(),
          lang,
          pagePath: window.location.pathname || "/",
          website: websiteTrap,
          ...attribution,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        inquiryId?: string;
        emailSent?: boolean;
        error?: string;
      };

      if (res.status === 429 || data.error === "rate_limited") {
        setSubmitError(
          lang === "vi"
            ? "Bạn đã gửi nhiều yêu cầu liên tiếp trong thời gian ngắn. Vui lòng thử lại sau ít phút hoặc nhắn trực tiếp Zalo 0388 033 262."
            : "Too many requests sent recently. Please try again in a few minutes or message Zalo 0388 033 262 directly."
        );
        setSubmittedText(summary);
        setSubmitOutcome({ kind: "fallback" });
        return;
      }

      if (res.ok && data.ok) {
        const inquiryId = data.inquiryId ?? "";
        setSubmittedText(summary);
        setSubmitOutcome(
          data.emailSent
            ? { kind: "emailed", inquiryId }
            : { kind: "saved_only", inquiryId }
        );
        return;
      }

      setSubmittedText(summary);
      setSubmitOutcome({ kind: "fallback" });
    } catch {
      setSubmittedText(summary);
      setSubmitOutcome({ kind: "fallback" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const copySummary = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  // WebMCP declarative agentic form metadata (human stays in full control; no toolautosubmit)
  const webMcpFormAttrs = {
    toolname: "request_6tho_coffee_sample",
    tooldescription:
      "Prepare a direct wholesale inquiry, custom cafe blend consultation, sample roast request, or Di Linh farm visit brief for 6 Tho Coffee Co., Ltd.",
  } as Record<string, string>;

  return (
    <section
      id="hop-tac"
      className="cv-auto border-b border-[var(--line)] bg-[var(--surface)]"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Contacts + 3-Step Process + Farm Address */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="eyebrow-mono">
                {lang === "vi"
                  ? "08 · Hợp tác & Ghé thăm nông trại"
                  : "08 · Partnership & Farm Visit"}
              </p>
              <h2 className="display-section mt-3 text-[clamp(2rem,3.8vw,3.1rem)] font-medium text-[var(--ink)]">
                {lang === "vi"
                  ? "Hợp tác cùng 6 Thọ Coffee."
                  : "Work directly with 6 Tho Coffee."}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-[var(--ink-2)]">
                {lang === "vi"
                  ? "Quán cần thử hạt, bạn muốn tìm một lô theo mùa hay ghé vườn lúc trái chín? Hãy gọi cho nhà 6 Thọ hoặc gửi yêu cầu bên dưới — thông tin sẽ chuyển thẳng về hộp thư 6 Thọ Coffee."
                  : "Looking for café samples, a seasonal lot or a harvest visit? Call us or send your request below directly to the 6 Tho Coffee inbox."}
              </p>

              {/* Direct Quick Buttons */}
              <div className="mt-7 flex flex-wrap gap-2.5">
                <a
                  href={BRAND_LINKS.hotlineTel}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--ink)] px-5 text-[13px] font-medium text-white transition-colors hover:bg-[var(--brand)]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {lang === "vi" ? "Gọi" : "Call"} {BRAND_LINKS.hotlineDisplay}
                  </span>
                </a>
                <OutboundClickTrackingLink
                  href={BRAND_LINKS.zaloUrl}
                  eventType="zalo_click"
                  clickSource="partner_contact"
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-5 text-[13px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
                >
                  <span>Zalo {BRAND_LINKS.zaloDisplay}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </OutboundClickTrackingLink>
                <a href="#phieu-yeu-cau" className="inline-flex min-h-11 items-center text-[13px] font-medium text-[var(--brand)] underline underline-offset-4 lg:hidden">
                  {lang === "vi" ? "Tới mẫu yêu cầu ↓" : "Jump to the form ↓"}
                </a>
              </div>

              {/* 3-Step "Sau khi bạn gửi" */}
              <div className="mt-10 border-t border-[var(--line)] pt-7">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-3)]">
                  {lang === "vi" ? "Sau khi bạn gửi yêu cầu" : "What happens next"}
                </h3>
                <ol className="mt-5 space-y-5">
                  {AFTER_STEPS.map((s) => (
                    <li key={s.num} className="flex items-start gap-4">
                      <span className="font-mono text-[12px] font-semibold text-[var(--brand)] pt-0.5">
                        {s.num}
                      </span>
                      <div>
                        <p className="text-[14.5px] font-semibold text-[var(--ink)]">
                          {s.title[lang]}
                        </p>
                        <p className="mt-0.5 text-[13px] leading-[1.6] text-[var(--ink-2)]">
                          {s.desc[lang]}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Farm & Mill Address Card */}
            <div className="mt-10 rounded-[4px] border border-[var(--line)] bg-white p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand)]" aria-hidden="true" />
                <div className="text-[13.5px]">
                  <p className="font-semibold text-[var(--ink)]">
                    {lang === "vi"
                      ? "Nông trại & Xưởng rang 6 Thọ Coffee"
                      : "6 Tho Coffee Farm & Roastery"}
                  </p>
                  <p className="mt-1 text-[var(--ink-2)]">
                    {COMPANY_META.addressCurrent[lang]}
                  </p>
                  <p className="mt-0.5 text-[12px] text-[var(--ink-3)]">
                    {COMPANY_META.addressNote[lang]}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-4 font-mono text-[11.5px]">
                    <a
                      href={BRAND_LINKS.mapsQuery}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--brand)] underline decoration-[var(--brand)]/35 underline-offset-4 hover:text-[var(--ink)]"
                    >
                      {lang === "vi" ? "Mở chỉ đường Maps" : "Open Google Maps"}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={`mailto:${BRAND_LINKS.email}`}
                      className="inline-flex items-center gap-1 text-[var(--ink-2)] hover:text-[var(--ink)]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      {BRAND_LINKS.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Minimal Form (Post-Interaction Validation + WebMCP Ready) */}
          <div id="phieu-yeu-cau" className="rounded-[4px] border border-[var(--line)] bg-white p-6 sm:p-9 lg:col-span-7">
            <form
              id="phieu-yeu-cau-lo-nho"
              onSubmit={handleSubmit}
              onChange={() => {
                setSubmittedText(null);
                setSubmitOutcome(null);
                setSubmitError(null);
              }}
              noValidate
              className="scroll-mt-[calc(var(--bar)+1.5rem)] space-y-6 sm:scroll-mt-[calc(var(--bar)+2.25rem)]"
              {...webMcpFormAttrs}
            >
              {/* Anti-spam honeypot field (invisible to human users) */}
              <div className="visually-hidden" aria-hidden="true">
                <label htmlFor="partner-website">Website</label>
                <input
                  id="partner-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={websiteTrap}
                  onChange={(e) => setWebsiteTrap(e.target.value)}
                />
              </div>
              <fieldset>
                <legend className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-3)]">
                  {lang === "vi"
                    ? "Bạn cần trao đổi về điều gì? (chọn một hoặc nhiều)"
                    : "What are you looking for? (select one or more)"}
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {TOPICS.map((topic) => {
                    const active = selectedTopics.includes(topic.id);
                    return (
                      <label
                        key={topic.id}
                        className={`cursor-pointer rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-colors select-none ${
                          active
                            ? "bg-[var(--ink)] text-white"
                            : "border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] hover:border-[var(--ink)]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          name="topics"
                          value={topic.id}
                          checked={active}
                          onChange={() => toggleTopic(topic.id)}
                          className="sr-only"
                          {...({
                            toolparamdescription: `Include topic: ${topic.en}`,
                          } as Record<string, string>)}
                        />
                        {topic[lang]}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="partner-name"
                    className="block text-[12.5px] font-medium text-[var(--ink)]"
                  >
                    {lang === "vi" ? "Họ và tên *" : "Full name *"}
                  </label>
                  <input
                    id="partner-name"
                    name="full_name"
                    type="text"
                    required
                    minLength={2}
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                    aria-invalid={showNameError}
                    aria-describedby={showNameError ? "partner-name-error" : undefined}
                    placeholder={lang === "vi" ? "Nguyễn Văn A" : "Your name"}
                    className={`field-control mt-1.5 h-11 w-full rounded-[4px] border border-[var(--line)] bg-white px-3.5 text-[14px] text-[var(--ink)] focus:border-[var(--ink)] ${
                      showNameError ? "user-invalid-fallback" : ""
                    }`}
                    {...({
                      toolparamdescription: "Contact person's full name (required)",
                    } as Record<string, string>)}
                  />
                  {showNameError && (
                    <p
                      id="partner-name-error"
                      role="alert"
                      className="mt-1.5 text-[12px] text-[var(--error)]"
                    >
                      {lang === "vi"
                        ? "Vui lòng nhập họ tên (ít nhất 2 ký tự)."
                        : "Please enter your name (at least 2 characters)."}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="partner-phone"
                    className="block text-[12.5px] font-medium text-[var(--ink)]"
                  >
                    {lang === "vi" ? "Số điện thoại hoặc Zalo *" : "Phone or Zalo *"}
                  </label>
                  <input
                    id="partner-phone"
                    name="phone"
                    type="tel"
                    required
                    pattern={PHONE_REGEX.source}
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                    aria-invalid={showPhoneError}
                    aria-describedby={showPhoneError ? "partner-phone-error" : undefined}
                    placeholder="09xx xxx xxx"
                    className={`field-control mt-1.5 h-11 w-full rounded-[4px] border border-[var(--line)] bg-white px-3.5 text-[14px] text-[var(--ink)] focus:border-[var(--ink)] ${
                      showPhoneError ? "user-invalid-fallback" : ""
                    }`}
                    {...({
                      toolparamdescription: "Vietnamese phone or Zalo number (8-16 digits, required)",
                    } as Record<string, string>)}
                  />
                  {showPhoneError && (
                    <p
                      id="partner-phone-error"
                      role="alert"
                      className="mt-1.5 text-[12px] text-[var(--error)]"
                    >
                      {lang === "vi"
                        ? "Vui lòng nhập số điện thoại / Zalo hợp lệ (8–16 chữ số)."
                        : "Please enter a valid phone or Zalo number (8–16 digits)."}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="partner-org"
                    className="block text-[12.5px] font-medium text-[var(--ink)]"
                  >
                    {lang === "vi" ? "Tên quán / Doanh nghiệp" : "Cafe / Company"}
                  </label>
                  <input
                    id="partner-org"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    value={org}
                    onChange={(e) => setOrg(e.target.value)}
                    placeholder={
                      lang === "vi" ? "Tùy chọn (nếu đại diện quán)" : "Optional"
                    }
                    className="field-control mt-1.5 h-11 w-full rounded-[4px] border border-[var(--line)] bg-white px-3.5 text-[14px] text-[var(--ink)] focus:border-[var(--ink)]"
                    {...({
                      toolparamdescription: "Optional cafe, roastery, or company name",
                    } as Record<string, string>)}
                  />
                </div>
                <div>
                  <label
                    htmlFor="partner-vol"
                    className="block text-[12.5px] font-medium text-[var(--ink)]"
                  >
                    {lang === "vi" ? "Nhu cầu dự kiến / tháng" : "Est. monthly volume"}
                  </label>
                  <select
                    id="partner-vol"
                    name="monthly_volume"
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    className="field-control mt-1.5 h-11 w-full rounded-[4px] border border-[var(--line)] bg-white px-3.5 text-[14px] text-[var(--ink)] focus:border-[var(--ink)]"
                    {...({
                      toolparamdescription: "Estimated monthly coffee volume tier",
                    } as Record<string, string>)}
                  >
                    <option value="">
                      {lang === "vi" ? "Chọn ước lượng…" : "Select estimate…"}
                    </option>
                    <option value="Mẫu thử 200g–500g">
                      {lang === "vi" ? "Mẫu thử (200g – 500g)" : "Sample (200g – 500g)"}
                    </option>
                    <option value="10 – 30 kg / tháng">10 – 30 kg / {lang === "vi" ? "tháng" : "month"}</option>
                    <option value="30 – 100 kg / tháng">30 – 100 kg / {lang === "vi" ? "tháng" : "month"}</option>
                    <option value="Trên 100 kg / Theo vụ">
                      {lang === "vi" ? "Trên 100 kg / Đặt theo vụ" : "100 kg+ / Harvest lot"}
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="partner-note"
                  className="block text-[12.5px] font-medium text-[var(--ink)]"
                >
                  {lang === "vi"
                    ? "Ghi chú thêm (gu uống, loại máy pha, thời gian dự kiến ghé farm…)"
                    : "Additional notes (taste target, espresso machine, visit dates…)"}
                </label>
                <textarea
                  id="partner-note"
                  name="notes"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="field-control mt-1.5 w-full rounded-[4px] border border-[var(--line)] bg-white p-3.5 text-[14px] text-[var(--ink)] focus:border-[var(--ink)]"
                  {...({
                    toolparamdescription:
                      "Taste preference, brewing equipment, grind size, or requested Di Linh farm visit dates",
                  } as Record<string, string>)}
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[12px] text-[var(--ink-3)]">
                  {lang === "vi"
                    ? "Yêu cầu sẽ được gửi tự động về hộp thư 6thocoffee@gmail.com và lưu tại hệ thống 6 Thọ."
                    : "Your request will be emailed automatically to 6thocoffee@gmail.com and logged with our team."}
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--ink)] px-7 text-[13.5px] font-medium text-white transition-colors hover:bg-[var(--brand)] disabled:cursor-wait disabled:opacity-65"
                >
                  {isSubmitting
                    ? lang === "vi"
                      ? "Đang gửi yêu cầu…"
                      : "Sending request…"
                    : lang === "vi"
                    ? "Gửi yêu cầu ngay"
                    : "Send request"}
                </button>
              </div>
            </form>

            {submitError && (
              <p
                role="alert"
                className="mt-4 rounded-[4px] border border-[var(--error)]/30 bg-white px-4 py-3 text-[13px] text-[var(--error)]"
              >
                {submitError}
              </p>
            )}

            {/* Live Delivery Confirmation & Optional Zalo/Email Handoff */}
            {submittedText && submitOutcome && (
              <div
                className="mt-6 rounded-[4px] border border-[var(--brand)]/35 bg-[var(--surface-subtle)] p-5"
                aria-live="polite"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--brand)]">
                    {submitOutcome.kind === "emailed"
                      ? lang === "vi"
                        ? `✓ Đã gửi yêu cầu tới 6 Thọ Coffee${submitOutcome.inquiryId ? ` (#${submitOutcome.inquiryId})` : ""}`
                        : `✓ Request emailed to 6 Tho Coffee${submitOutcome.inquiryId ? ` (#${submitOutcome.inquiryId})` : ""}`
                      : submitOutcome.kind === "saved_only"
                      ? lang === "vi"
                        ? `✓ Đã ghi nhận yêu cầu${submitOutcome.inquiryId ? ` (#${submitOutcome.inquiryId})` : ""}`
                        : `✓ Request logged${submitOutcome.inquiryId ? ` (#${submitOutcome.inquiryId})` : ""}`
                      : lang === "vi"
                      ? "Phiếu yêu cầu đã sẵn sàng gửi"
                      : "Request brief ready to send"}
                  </span>
                  <button
                    type="button"
                    onClick={copySummary}
                    className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] text-[var(--ink-2)] hover:text-[var(--ink)]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--brand)]" aria-hidden="true" />
                        {lang === "vi" ? "Đã chép" : "Copied"}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        {lang === "vi" ? "Chép nội dung" : "Copy text"}
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-2 text-[13px] leading-[1.6] text-[var(--ink-2)]">
                  {submitOutcome.kind === "emailed"
                    ? lang === "vi"
                      ? `Thông tin đã được chuyển thẳng về email ${BRAND_LINKS.email}. Đội ngũ 6 Thọ sẽ liên hệ lại sớm qua số điện thoại/Zalo của bạn.`
                      : `Your request has been emailed directly to ${BRAND_LINKS.email}. Our team will follow up shortly via your phone or Zalo.`
                    : submitOutcome.kind === "saved_only"
                    ? lang === "vi"
                      ? "Yêu cầu đã được lưu vào hệ thống 6 Thọ Coffee. Nếu cần trao đổi ngay, bạn có thể nhắn nhanh qua Zalo hoặc gửi thêm qua email bên dưới."
                      : "Your inquiry is saved with 6 Tho Coffee. For faster follow-up, feel free to message us on Zalo or email below."
                    : lang === "vi"
                    ? "Kết nối gửi tự động tạm gián đoạn — bạn có thể bấm gửi ngay qua Email hoặc mở Zalo bên dưới (nội dung đã chép sẵn)."
                    : "Automatic delivery is temporarily unavailable — you can send your brief directly by email or Zalo below."}
                </p>

                <pre className="mt-3 overflow-x-auto whitespace-pre-wrap break-words rounded-[3px] border border-[var(--line)] bg-white p-3 font-mono text-[11.5px] leading-[1.6] text-[var(--ink-2)]">
                  {submittedText}
                </pre>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  {submitOutcome.kind !== "emailed" && (
                    <a
                      href={`mailto:${BRAND_LINKS.email}?subject=${encodeURIComponent(
                        "Yêu cầu hợp tác / Mẫu thử — 6 Thọ Coffee"
                      )}&body=${encodeURIComponent(submittedText)}`}
                      className="inline-flex h-10 items-center justify-center rounded-full bg-[var(--brand)] px-5 text-[12.5px] font-medium text-white transition-colors hover:bg-[var(--brand-hover)]"
                    >
                      {lang === "vi"
                        ? `Gửi Email tới ${BRAND_LINKS.email}`
                        : `Send Email to ${BRAND_LINKS.email}`}
                    </a>
                  )}
                  <a
                    href={BRAND_LINKS.zaloUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      void copySummary();
                      trackAnalyticsEvent({ eventType: "zalo_click", clickSource: "partner_request", targetUrl: BRAND_LINKS.zaloUrl });
                    }}
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[var(--ink)] px-5 text-[12.5px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-white"
                  >
                    {submitOutcome.kind === "emailed"
                      ? lang === "vi"
                        ? "Cần trao đổi gấp? Nhắn Zalo 0388 033 262"
                        : "Need a faster reply? Message Zalo 0388 033 262"
                      : lang === "vi"
                      ? "Mở Zalo 0388 033 262 (tự chép phiếu)"
                      : "Open Zalo 0388 033 262 (auto-copy)"}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
