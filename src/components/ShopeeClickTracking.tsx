"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import type { PortfolioLot } from "@/data/brand";

const ATTRIBUTION_STORAGE_KEY = "6tho-click-attribution-v1";
const SESSION_STORAGE_KEY = "6tho-click-session-v1";
const ATTRIBUTION_TTL_MS = 30 * 24 * 60 * 60 * 1000;

type AnalyticsEventType =
  | "page_view"
  | "shopee_product_click"
  | "shopee_store_click"
  | "zalo_click";

type Attribution = {
  referralCode: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  utmContent: string | null;
  utmTerm: string | null;
  capturedAt: number;
};

type AnalyticsPayload = {
  eventType: AnalyticsEventType;
  productId?: string | null;
  productName?: string | null;
  clickSource?: string | null;
  targetUrl?: string | null;
  includeReferrerHost?: boolean;
};

type ShopeeClickTrackingProps = {
  href: PortfolioLot["shopeeUrl"];
  productId: string;
  productName: string;
  clickSource?: string;
  className: string;
  children: ReactNode;
};

type OutboundClickTrackingProps = {
  href: string;
  eventType: "shopee_store_click" | "zalo_click";
  clickSource: string;
  productId?: string;
  productName?: string;
  className: string;
  children: ReactNode;
};

function cleanText(value: string | null | undefined, maxLength = 120): string | null {
  const cleaned = value?.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, maxLength);
  return cleaned || null;
}

function cleanSlug(value: string | null | undefined): string | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  return /^[a-z0-9-]{1,80}$/.test(normalized) ? normalized : null;
}

function cleanClickSource(value: string | null | undefined): string | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  return /^[a-z0-9_-]{1,64}$/.test(normalized) ? normalized : null;
}

function cleanPagePath(pathname: string): string {
  const normalized = pathname.replace(/[^A-Za-z0-9/._-]/g, "").slice(0, 199);
  if (!normalized || !normalized.startsWith("/")) return "/";
  return normalized;
}

function cleanTargetUrl(url: string | null | undefined): string | null {
  if (!url || !url.startsWith("https://")) return null;
  return url.slice(0, 500);
}

function readExternalReferrerHost(): string | null {
  try {
    if (!document.referrer) return null;
    const refUrl = new URL(document.referrer);
    if (refUrl.hostname === window.location.hostname) return null;
    return cleanText(refUrl.hostname.toLowerCase(), 120);
  } catch {
    return null;
  }
}

function extractProductSlugFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/san-pham\/([a-z0-9-]+)\/?$/i);
  return match ? cleanSlug(match[1]) : null;
}

function readAttributionFromUrl(): Attribution | null {
  const params = new URLSearchParams(window.location.search);
  const rawReferral = params.get("ref") ?? params.get("referral");
  const referralCode =
    rawReferral && /^[A-Za-z0-9_-]{1,64}$/.test(rawReferral.trim())
      ? rawReferral.trim()
      : null;
  const attribution: Attribution = {
    referralCode,
    utmSource: cleanText(params.get("utm_source")),
    utmMedium: cleanText(params.get("utm_medium")),
    utmCampaign: cleanText(params.get("utm_campaign")),
    utmContent: cleanText(params.get("utm_content")),
    utmTerm: cleanText(params.get("utm_term")),
    capturedAt: Date.now(),
  };

  const hasAttribution =
    attribution.referralCode !== null ||
    attribution.utmSource !== null ||
    attribution.utmMedium !== null ||
    attribution.utmCampaign !== null ||
    attribution.utmContent !== null ||
    attribution.utmTerm !== null;

  return hasAttribution ? attribution : null;
}

function readStoredAttribution(): Attribution | null {
  try {
    const raw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (!raw) return null;

    const value = JSON.parse(raw) as Partial<Attribution>;
    if (
      typeof value.capturedAt !== "number" ||
      Date.now() - value.capturedAt > ATTRIBUTION_TTL_MS
    ) {
      window.localStorage.removeItem(ATTRIBUTION_STORAGE_KEY);
      return null;
    }

    return {
      referralCode: typeof value.referralCode === "string" ? value.referralCode : null,
      utmSource: typeof value.utmSource === "string" ? value.utmSource : null,
      utmMedium: typeof value.utmMedium === "string" ? value.utmMedium : null,
      utmCampaign: typeof value.utmCampaign === "string" ? value.utmCampaign : null,
      utmContent: typeof value.utmContent === "string" ? value.utmContent : null,
      utmTerm: typeof value.utmTerm === "string" ? value.utmTerm : null,
      capturedAt: value.capturedAt,
    };
  } catch {
    return null;
  }
}

function captureAttribution(): Attribution | null {
  const incoming = readAttributionFromUrl();
  if (incoming) {
    try {
      window.localStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(incoming));
    } catch {
      // The current URL remains available as a fallback when browser storage is disabled.
    }
    return incoming;
  }

  return readStoredAttribution();
}

export function getAttributionSnapshot(): {
  referralCode: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
} {
  const attribution = captureAttribution();
  return {
    referralCode: attribution?.referralCode ?? null,
    utmSource: attribution?.utmSource ?? null,
    utmMedium: attribution?.utmMedium ?? null,
    utmCampaign: attribution?.utmCampaign ?? null,
  };
}

function getSessionId(): string {
  try {
    const stored = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (stored) return stored;

    const sessionId = window.crypto.randomUUID();
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, sessionId);
    return sessionId;
  } catch {
    return window.crypto.randomUUID();
  }
}

export function trackAnalyticsEvent(payload: AnalyticsPayload): void {
  const projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "");
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!projectUrl || !publishableKey) return;

  const attribution = captureAttribution();
  const pagePath = cleanPagePath(window.location.pathname);
  const event = {
    event_type: payload.eventType,
    session_id: getSessionId(),
    product_slug: cleanSlug(payload.productId),
    product_name: cleanText(payload.productName, 120),
    click_source: cleanClickSource(payload.clickSource),
    page_path: pagePath,
    target_url: cleanTargetUrl(payload.targetUrl),
    referrer_host: payload.includeReferrerHost ? readExternalReferrerHost() : null,
    referral_code: attribution?.referralCode ?? null,
    utm_source: attribution?.utmSource ?? null,
    utm_medium: attribution?.utmMedium ?? null,
    utm_campaign: attribution?.utmCampaign ?? null,
    utm_content: attribution?.utmContent ?? null,
    utm_term: attribution?.utmTerm ?? null,
  };

  void fetch(`${projectUrl}/rest/v1/website_analytics_events`, {
    method: "POST",
    headers: {
      apikey: publishableKey,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(event),
    keepalive: true,
  }).catch(() => {
    // Analytics must never block page rendering or outbound navigation.
  });
}

export function ReferralAttributionCapture() {
  const pathname = usePathname();
  const lastTrackedRef = useRef<string | null>(null);

  useEffect(() => {
    captureAttribution();
    const currentKey = `${window.location.pathname}${window.location.search}`;
    if (lastTrackedRef.current === currentKey) return;
    lastTrackedRef.current = currentKey;

    trackAnalyticsEvent({
      eventType: "page_view",
      productId: extractProductSlugFromPath(window.location.pathname),
      includeReferrerHost: true,
    });
  }, [pathname]);

  return null;
}

export function ShopeeClickTrackingLink({
  href,
  productId,
  productName,
  clickSource = "product_page",
  className,
  children,
}: ShopeeClickTrackingProps) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() =>
        trackAnalyticsEvent({
          eventType: "shopee_product_click",
          productId,
          productName,
          clickSource,
          targetUrl: href,
        })
      }
    >
      {children}
    </a>
  );
}

export function OutboundClickTrackingLink({
  href,
  eventType,
  clickSource,
  productId,
  productName,
  className,
  children,
}: OutboundClickTrackingProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() =>
        trackAnalyticsEvent({
          eventType,
          productId,
          productName,
          clickSource,
          targetUrl: href,
        })
      }
    >
      {children}
    </a>
  );
}
