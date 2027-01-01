import { createFileRoute } from "@tanstack/react-router";
import { gelacarOrderIdPattern } from "@/lib/gelacar-order";
import { wiinpayNoticeClaimsPaid } from "@/lib/wiinpay";

/**
 * WiinPay's notice is unsigned, so nothing in its body is trusted: the unguessable order code in the
 * address names the order, and the paid state and amount are re-read from WiinPay before a sale counts.
 */
export const Route = createFileRoute("/api/public/wiinpay-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const orderId = new URL(request.url).searchParams.get("o") ?? "";
        if (!gelacarOrderIdPattern.test(orderId)) return new Response("unknown order", { status: 401 });
        const text = (await request.text().catch(() => "")).slice(0, 20_000);
        let body: unknown;
        try { body = JSON.parse(text); } catch { body = Object.fromEntries(new URLSearchParams(text)); }
        const { handleGelacarNotice } = await import("@/lib/gelacar-order.server");
        const status = await handleGelacarNotice(orderId, wiinpayNoticeClaimsPaid(body));
        return new Response(status === 200 ? "ok" : "retry", { status });
      },
    },
  },
});
