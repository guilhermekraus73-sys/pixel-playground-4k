export const consentKey = "hiper-marketing-consent-v1";
export const noticeVersion = "2026-11-11-v1";
export type ConsentRecord = {
  marketing: boolean;
  decidedAt: string;
  noticeVersion: string;
  language: string;
  previousAcceptanceAt?: string | undefined;
};

export function readConsent(): ConsentRecord | null {
  if (typeof window === "undefined") return null;
  try {
    const record = JSON.parse(localStorage.getItem(consentKey) || "null");
    return record && typeof record.marketing === "boolean" &&
      record.noticeVersion === noticeVersion && typeof record.decidedAt === "string"
      ? record : null;
  } catch { return null; }
}

// Owner decision: tracking loads for every visitor without a consent notice.
export function marketingAllowed(_record = readConsent(), _gpc = privacySignal()) {
  return true;
}

export function privacySignal() {
  return typeof navigator !== "undefined" &&
    (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export function saveConsent(marketing: boolean, language: string) {
  const previous = readConsent();
  const record: ConsentRecord = {
    marketing: marketing && !privacySignal(), decidedAt: new Date().toISOString(),
    noticeVersion, language,
    previousAcceptanceAt: previous?.marketing ? previous.decidedAt : previous?.previousAcceptanceAt,
  };
  try { localStorage.setItem(consentKey, JSON.stringify(record)); } catch { /* No persistence: ask again next visit. */ }
  return record;
}

const campaignKeys = ["utm_source", "utm_campaign", "utm_medium", "utm_content", "utm_term", "fbclid", "ttclid"];
const attributionKey = "hiper-campaign-v1";

export function captureCampaign() {
  if (!marketingAllowed()) return;
  const query = new URLSearchParams(window.location.search);
  const campaign: Record<string, string> = {};
  campaignKeys.forEach(key => {
    const value = query.get(key);
    if (value) campaign[key] = value.slice(0, 1000);
  });
  try { if (Object.keys(campaign).length) sessionStorage.setItem(attributionKey, JSON.stringify(campaign)); } catch { /* Current URL remains available. */ }
}

export function withCampaign(url: string) {
  if (typeof window === "undefined" || !marketingAllowed()) return url;
  captureCampaign();
  const destination = new URL(url, window.location.origin);
  try {
    const campaign = JSON.parse(sessionStorage.getItem(attributionKey) || "{}");
    campaignKeys.forEach(key => {
      if (typeof campaign[key] === "string") destination.searchParams.set(key, campaign[key]);
    });
  } catch { /* Keep checkout working without storage. */ }
  return destination.toString();
}

export function clearMarketingData() {
  for (const storage of [localStorage, sessionStorage]) {
    for (const key of Object.keys(storage)) {
      if (key === attributionKey || key.startsWith("utmify") ||
        ["lead", "lead-tiktok", "_fbp", "_fbc", "_ttp"].includes(key)) storage.removeItem(key);
    }
  }
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.trim().split("=")[0];
    if (!name || !/^(utm|_fb[pc]|_ttp|ttclid|fbclid)/i.test(name)) continue;
    const domains = ["", window.location.hostname, ...window.location.hostname.split(".").slice(1).map((_, i) => window.location.hostname.split(".").slice(i + 1).join("."))];
    domains.forEach(domain => {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    });
  }
}

export function loadMarketingScripts() {
  if (!marketingAllowed()) return;
  captureCampaign();
  const globals = window as Window & { pixelId?: string; tikTokPixelId?: string };
  globals.pixelId = "694319ad74dd503618cd6322";
  globals.tikTokPixelId = "6a6bd4f5b9b8fc887e72d81a";
  const scripts: [string, string][] = [
    ["utmify-utms", "https://cdn.utmify.com.br/scripts/utms/latest.js"],
    ["utmify-meta", "https://cdn.utmify.com.br/scripts/pixel/pixel.js"],
    ["utmify-tiktok", "https://cdn.utmify.com.br/scripts/pixel/pixel-tiktok.js"],
  ];
  scripts.forEach(([id, src]) => {
    if (document.getElementById(id)) return;
    const script = document.createElement("script");
    script.id = id; script.src = src; script.async = true; script.defer = true;
    if (id === "utmify-utms") {
      script.setAttribute("data-utmify-prevent-xcod-sck", "");
      script.setAttribute("data-utmify-prevent-subids", "");
    }
    document.head.appendChild(script);
  });
}