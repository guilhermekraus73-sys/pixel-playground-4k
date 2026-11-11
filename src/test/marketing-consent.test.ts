import { beforeEach, describe, expect, it } from "vitest";
import { consentKey, loadMarketingScripts, marketingAllowed, noticeVersion, readConsent, saveConsent, clearMarketingData } from "@/lib/marketing-consent";
import { projectorCheckoutUrl, retroCheckoutUrl } from "@/lib/product-price";

beforeEach(() => {
  localStorage.clear(); sessionStorage.clear();
  document.querySelectorAll('[id^="utmify-"]').forEach(node => node.remove());
  window.history.replaceState({}, "", "/?utm_source=FB&utm_campaign=Summer%7C123&utm_medium=Set%7C456&utm_content=Video%7C789&utm_term=feed&email=private@example.com");
});

describe("Marketing permission", () => {
  it("loads no vendor scripts without visitor acceptance", () => {
    loadMarketingScripts();
    expect(document.querySelectorAll('[id^="utmify-"]')).toHaveLength(0);
  });
  it("loads each supplied script once after acceptance", () => {
    saveConsent(true, "pt"); loadMarketingScripts(); loadMarketingScripts();
    expect([...document.querySelectorAll<HTMLScriptElement>('[id^="utmify-"]')].map(script => script.src)).toEqual([
      "https://cdn.utmify.com.br/scripts/utms/latest.js", "https://cdn.utmify.com.br/scripts/pixel/pixel.js", "https://cdn.utmify.com.br/scripts/pixel/pixel-tiktok.js",
    ]);
  });
  it("GPC overrides acceptance", () => {
    expect(marketingAllowed({ marketing: true, noticeVersion, decidedAt: "2026-11-11T03:00:00Z", language: "pt" }, true)).toBe(false);
  });
  it("stores notice evidence and retains acceptance date on withdrawal", () => {
    const accepted = saveConsent(true, "it");
    saveConsent(false, "it");
    expect(readConsent()).toMatchObject({ marketing: false, language: "it", noticeVersion, previousAcceptanceAt: accepted.decidedAt });
    expect(localStorage.getItem(consentKey)).not.toBeNull();
  });
  it("does not send attribution after refusal", () => {
    saveConsent(false, "pt");
    expect(retroCheckoutUrl(2)).toBe("https://qqs5hg-h4.myshopify.com/cart/50253752172641:2?channel=buy_button");
  });
  it("preserves all five supplied UTMs and product quantity without forwarding other fields", () => {
    saveConsent(true, "es");
    const url = new URL(projectorCheckoutUrl(2));
    expect(url.pathname).toBe("/cart/50252930089057:2");
    expect(Object.fromEntries(url.searchParams)).toEqual({ channel: "buy_button", utm_source: "FB", utm_campaign: "Summer|123", utm_medium: "Set|456", utm_content: "Video|789", utm_term: "feed" });
  });
  it("withdrawal removes vendor identifiers but preserves consent evidence", () => {
    saveConsent(false, "pt"); localStorage.setItem("lead", "test"); sessionStorage.setItem("utmify_fmp:test", "test");
    clearMarketingData();
    expect(localStorage.getItem("lead")).toBeNull();
    expect(sessionStorage.getItem("utmify_fmp:test")).toBeNull();
    expect(readConsent()?.marketing).toBe(false);
  });
});