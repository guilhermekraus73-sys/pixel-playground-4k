import { createFileRoute } from "@tanstack/react-router";
import { createHmac, timingSafeEqual } from "crypto";
import { sendUtmifyOrder } from "@/lib/utmify.server";

export const Route = createFileRoute("/api/public/xpag-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const secret = process.env["XPAG_CLIENT_SECRET"];
        if (!secret) return new Response("Not configured", { status: 503 });
        const raw = await request.text();
        const sig = Buffer.from(request.headers.get("x-webhook-signature") ?? "");
        const exp = Buffer.from(createHmac("sha256", secret).update(raw).digest("hex"));
        if (sig.length !== exp.length || !timingSafeEqual(sig, exp)) return new Response("Invalid signature", { status: 401 });
        let evt: Record<string, unknown>;
        try { evt = JSON.parse(raw); } catch { return new Response("Bad JSON", { status: 400 }); }
        console.log("xpag webhook", JSON.stringify({ type: evt["type"], status: evt["status"], method: evt["method"], amount: evt["amount"], external_id: evt["external_id"], e2e: evt["e2e"] }));
        const { resolveWebhookOrder } = await import("@/lib/checkout-orders.server");
        const order = await resolveWebhookOrder(evt["external_id"], new URL(request.url).searchParams.get("o"));
        if (!order) console.error("xpag webhook without order context", String(evt["external_id"] ?? ""));
        if (order) {
          if (evt["status"] === "confirmed" || evt["status"] === "completed") await sendUtmifyOrder(order, "paid");
          else if (evt["status"] === "failed") await sendUtmifyOrder(order, "refused");
        }
        return new Response("ok");
      },
    },
  },
});
