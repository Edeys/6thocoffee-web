import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const ALLOWED_ORIGINS = new Set([
  "https://6thocoffee.com",
  "https://www.6thocoffee.com",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

const TOPIC_LABELS: Record<string, string> = {
  cafe: "Nguồn hạt cho quán",
  microlot: "Nhân xanh / Lô đặc sản",
  blend: "Blend riêng theo gu",
  coldbrew: "Cold Brew & Phin giấy",
  farmvisit: "Ghé thăm Farm Di Linh",
};

const PHONE_REGEX = /^\s*\+?(?:[\s.()-]*\d){8,16}[\s.()-]*$/;
const MAX_BODY_BYTES = 8192;
const MAX_REQUESTS_PER_HOUR = 5;

function corsHeaders(origin: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, apikey",
    Vary: "Origin",
  };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  origin: string | null,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders(origin),
    },
  });
}

function cleanLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function cleanMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "")
    .replace(/\r\n?/g, "\n")
    .trim()
    .slice(0, maxLength);
}

function cleanReferral(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return /^[A-Za-z0-9_-]{1,64}$/.test(trimmed) ? trimmed : null;
}

function cleanPagePath(value: unknown): string {
  if (typeof value !== "string") return "/";
  const normalized = value.replace(/[^A-Za-z0-9/._-]/g, "").slice(0, 199);
  return normalized.startsWith("/") ? normalized : "/";
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function normalizePhoneForZalo(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  if (digits.startsWith("84") && digits.length >= 10 && digits.length <= 12) {
    return `0${digits.slice(2)}`;
  }
  return digits;
}

function normalizePhoneForTel(phone: string): string {
  const trimmed = phone.trim();
  const hasPlus = trimmed.startsWith("+");
  const digits = trimmed.replace(/[^\d]/g, "");
  return hasPlus ? `+${digits}` : digits;
}

async function sha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function formatVietnamTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin");

  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return jsonResponse({ ok: false, error: "origin_not_allowed" }, 403, null);
  }

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  }

  if (req.method !== "POST") {
    return jsonResponse({ ok: false, error: "method_not_allowed" }, 405, origin);
  }

  const contentLength = Number(req.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "payload_too_large" }, 413, origin);
  }

  let rawBody = "";
  try {
    rawBody = await req.text();
  } catch {
    return jsonResponse({ ok: false, error: "invalid_body" }, 400, origin);
  }

  if (rawBody.length > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: "payload_too_large" }, 413, origin);
  }

  let payload: Record<string, unknown>;
  try {
    const parsed = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return jsonResponse({ ok: false, error: "invalid_json" }, 400, origin);
    }
    payload = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse({ ok: false, error: "invalid_json" }, 400, origin);
  }

  // Silent honeypot drop for automated spam bots
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return jsonResponse(
      { ok: true, inquiryId: "accepted", emailSent: true },
      200,
      origin,
    );
  }

  const rawTopics = Array.isArray(payload.topics) ? payload.topics : [];
  const topics = Array.from(
    new Set(
      rawTopics.filter(
        (t): t is string => typeof t === "string" && t in TOPIC_LABELS,
      ),
    ),
  );
  if (topics.length === 0) {
    return jsonResponse({ ok: false, error: "invalid_topics" }, 400, origin);
  }

  const fullName = cleanLine(payload.fullName, 120);
  if (fullName.length < 2) {
    return jsonResponse({ ok: false, error: "invalid_name" }, 400, origin);
  }

  const phone = cleanLine(payload.phone, 32);
  if (!PHONE_REGEX.test(phone)) {
    return jsonResponse({ ok: false, error: "invalid_phone" }, 400, origin);
  }

  const organization = cleanLine(payload.organization, 120) || null;
  const monthlyVolume = cleanLine(payload.monthlyVolume, 80) || null;
  const notes = cleanMultiline(payload.notes, 2000) || null;
  const lang = payload.lang === "en" ? "en" : "vi";
  const pagePath = cleanPagePath(payload.pagePath);
  const referralCode = cleanReferral(payload.referralCode);
  const utmSource = cleanLine(payload.utmSource, 120) || null;
  const utmMedium = cleanLine(payload.utmMedium, 120) || null;
  const utmCampaign = cleanLine(payload.utmCampaign, 120) || null;

  const supabaseUrl = Deno.env.get("SUPABASE_URL")?.replace(/\/+$/, "");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) {
    return jsonResponse({ ok: false, error: "server_misconfigured" }, 500, origin);
  }

  const clientIp =
    req.headers.get("cf-connecting-ip")?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "";
  const ipHash = clientIp
    ? await sha256Hex(`${clientIp}::${serviceRoleKey.slice(0, 16)}`)
    : null;

  const dbHeaders = {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
    "Content-Type": "application/json",
  };

  // Rate limit by hashed IP (max 5 submissions per rolling hour)
  if (ipHash) {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
    const rateRes = await fetch(
      `${supabaseUrl}/rest/v1/partner_inquiries?select=id&ip_hash=eq.${ipHash}&created_at=gte.${encodeURIComponent(oneHourAgo)}&limit=${MAX_REQUESTS_PER_HOUR}`,
      { headers: dbHeaders },
    );
    if (rateRes.ok) {
      const recent = (await rateRes.json()) as unknown[];
      if (recent.length >= MAX_REQUESTS_PER_HOUR) {
        return jsonResponse({ ok: false, error: "rate_limited" }, 429, origin);
      }
    }
  }

  // 1. Persist lead in Supabase first so no customer inquiry is ever lost
  const insertRes = await fetch(`${supabaseUrl}/rest/v1/partner_inquiries`, {
    method: "POST",
    headers: {
      ...dbHeaders,
      Prefer: "return=representation",
    },
    body: JSON.stringify({
      topics,
      full_name: fullName,
      phone,
      organization,
      monthly_volume: monthlyVolume,
      notes,
      lang,
      page_path: pagePath,
      referral_code: referralCode,
      utm_source: utmSource,
      utm_medium: utmMedium,
      utm_campaign: utmCampaign,
      ip_hash: ipHash,
      email_status: "pending",
    }),
  });

  if (!insertRes.ok) {
    return jsonResponse({ ok: false, error: "storage_failed" }, 500, origin);
  }

  const insertedRows = (await insertRes.json()) as Array<{
    id: string;
    created_at: string;
  }>;
  const saved = insertedRows[0];
  if (!saved?.id) {
    return jsonResponse({ ok: false, error: "storage_failed" }, 500, origin);
  }

  const shortRef = saved.id.slice(0, 8).toUpperCase();
  const submittedAtVn = formatVietnamTime(saved.created_at);
  const topicText = topics.map((t) => TOPIC_LABELS[t]).join(", ");

  // 2. Send notification email via Resend API
  const resendApiKey = Deno.env.get("RESEND_API_KEY")?.trim();
  const fromEmail =
    Deno.env.get("RESEND_FROM_EMAIL")?.trim() ||
    "6 Thọ Coffee <lienhe@6thocoffee.com>";
  const toEmails = (
    Deno.env.get("INQUIRY_TO_EMAIL")?.trim() || "6thocoffee@gmail.com"
  )
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  let emailStatus: "sent" | "failed" | "skipped" = "skipped";
  let emailId: string | null = null;
  let emailError: string | null = null;

  if (!resendApiKey) {
    emailStatus = "skipped";
    emailError = "RESEND_API_KEY is not configured";
  } else {
    const telHref = `tel:${normalizePhoneForTel(phone)}`;
    const zaloDigits = normalizePhoneForZalo(phone);
    const zaloHref = zaloDigits ? `https://zalo.me/${zaloDigits}` : "";

    const attributionParts = [
      pagePath ? `Trang: ${pagePath}` : null,
      referralCode ? `Ref: ${referralCode}` : null,
      utmSource ? `UTM: ${[utmSource, utmMedium, utmCampaign].filter(Boolean).join(" / ")}` : null,
    ].filter(Boolean);

    const subject = `[6 Thọ Coffee] Yêu cầu mới từ ${fullName} — ${topicText}`;
    const textBody = [
      `YÊU CẦU HỢP TÁC / MẪU THỬ MỚI (#${shortRef})`,
      `Thời gian: ${submittedAtVn} (giờ VN)`,
      ``,
      `• Nhu cầu: ${topicText}`,
      `• Họ và tên: ${fullName}`,
      `• SĐT / Zalo: ${phone}`,
      `• Quán / Đơn vị: ${organization ?? "Cá nhân"}`,
      `• Sản lượng dự kiến: ${monthlyVolume ?? "Trao đổi thêm"}`,
      `• Ghi chú: ${notes ?? "Không có"}`,
      ``,
      attributionParts.length > 0 ? `Nguồn: ${attributionParts.join(" · ")}` : "",
      zaloHref ? `Mở Zalo khách: ${zaloHref}` : "",
    ]
      .filter((line) => line !== "")
      .join("\n");

    const htmlBody = `<!doctype html>
<html lang="vi">
<body style="margin:0;padding:24px;background:#f7f7f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1c1c1c;">
  <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e5e5e5;border-radius:6px;overflow:hidden;">
    <div style="background:#1f5210;color:#ffffff;padding:20px 24px;">
      <div style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;opacity:0.85;">6 Thọ Coffee · 6thocoffee.com</div>
      <h1 style="margin:6px 0 0;font-size:20px;font-weight:600;line-height:1.3;">Yêu cầu hợp tác &amp; mẫu thử mới (#${escapeHtml(shortRef)})</h1>
      <div style="margin-top:6px;font-size:13px;opacity:0.9;">${escapeHtml(submittedAtVn)} (giờ Việt Nam)</div>
    </div>
    <div style="padding:24px;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;line-height:1.6;">
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #eeeeee;width:150px;color:#666666;vertical-align:top;">Nhu cầu</td>
          <td style="padding:10px 0;border-bottom:1px solid #eeeeee;font-weight:600;color:#1f5210;">${escapeHtml(topicText)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#666666;vertical-align:top;">Họ và tên</td>
          <td style="padding:10px 0;border-bottom:1px solid #eeeeee;font-weight:600;">${escapeHtml(fullName)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#666666;vertical-align:top;">SĐT / Zalo</td>
          <td style="padding:10px 0;border-bottom:1px solid #eeeeee;font-weight:600;">${escapeHtml(phone)}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#666666;vertical-align:top;">Quán / Đơn vị</td>
          <td style="padding:10px 0;border-bottom:1px solid #eeeeee;">${escapeHtml(organization ?? "Cá nhân")}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;border-bottom:1px solid #eeeeee;color:#666666;vertical-align:top;">Sản lượng dự kiến</td>
          <td style="padding:10px 0;border-bottom:1px solid #eeeeee;">${escapeHtml(monthlyVolume ?? "Trao đổi thêm")}</td>
        </tr>
        <tr>
          <td style="padding:10px 0;color:#666666;vertical-align:top;">Ghi chú</td>
          <td style="padding:10px 0;white-space:pre-wrap;">${escapeHtml(notes ?? "Không có")}</td>
        </tr>
      </table>

      <div style="margin-top:22px;">
        <a href="${escapeHtml(telHref)}" style="display:inline-block;margin-right:10px;margin-bottom:8px;padding:10px 18px;border-radius:999px;background:#1f5210;color:#ffffff;text-decoration:none;font-size:13px;font-weight:600;">Gọi ${escapeHtml(phone)}</a>
        ${
          zaloHref
            ? `<a href="${escapeHtml(zaloHref)}" style="display:inline-block;margin-bottom:8px;padding:10px 18px;border-radius:999px;border:1px solid #1c1c1c;color:#1c1c1c;text-decoration:none;font-size:13px;font-weight:600;">Nhắn Zalo khách</a>`
            : ""
        }
      </div>

      ${
        attributionParts.length > 0
          ? `<div style="margin-top:20px;padding-top:14px;border-top:1px solid #eeeeee;font-size:12px;color:#777777;">${escapeHtml(attributionParts.join(" · "))}</div>`
          : ""
      }
    </div>
  </div>
</body>
</html>`;

    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: toEmails,
          subject,
          html: htmlBody,
          text: textBody,
        }),
      });

      const resendJson = (await resendRes.json().catch(() => ({}))) as {
        id?: string;
        message?: string;
        name?: string;
      };

      if (resendRes.ok && resendJson.id) {
        emailStatus = "sent";
        emailId = resendJson.id;
      } else {
        emailStatus = "failed";
        emailError = `${resendRes.status}: ${resendJson.message || resendJson.name || "Resend API error"}`.slice(
          0,
          500,
        );
      }
    } catch (err) {
      emailStatus = "failed";
      emailError = (err instanceof Error ? err.message : "Network error").slice(
        0,
        500,
      );
    }
  }

  // Update delivery status on the saved DB record
  await fetch(
    `${supabaseUrl}/rest/v1/partner_inquiries?id=eq.${encodeURIComponent(saved.id)}`,
    {
      method: "PATCH",
      headers: {
        ...dbHeaders,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        email_status: emailStatus,
        email_id: emailId,
        email_error: emailError,
      }),
    },
  ).catch(() => {
    // Non-fatal: the inquiry row is already persisted.
  });

  return jsonResponse(
    {
      ok: true,
      inquiryId: shortRef,
      emailSent: emailStatus === "sent",
    },
    200,
    origin,
  );
});
