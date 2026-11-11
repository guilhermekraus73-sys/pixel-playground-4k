import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";
import { loadMarketingScripts } from "@/lib/marketing-consent";

// Loads Utmify UTMs and Meta/TikTok pixels on every page, with no notice.
export function MarketingConsent() {
  const pathname = useRouterState({ select: state => state.location.pathname });
  useEffect(() => { loadMarketingScripts(); }, [pathname]);
  return null;
}
