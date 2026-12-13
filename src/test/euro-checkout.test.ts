import { afterEach, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({ inputValidator: (validate: (d: unknown) => unknown) => ({ handler: (handler: (arg: { data: unknown }) => unknown) => (arg: { data: unknown }) => handler({ data: validate(arg.data) }) }) }),
}));
vi.mock("@tanstack/react-start/server", () => ({ getRequestHeader: () => "lojahiper.online", getRequestIP: () => undefined }));
const orderStore = vi.hoisted(() => new Map<string, unknown>());
vi.mock("@/lib/checkout-orders.server", () => ({
  saveCheckoutOrder: async (o: { orderId: string }) => { orderStore.set(o.orderId, o); return true; },
  loadCheckoutOrder: async (id: string) => orderStore.get(id) ?? null,
  resolveWebhookOrder: async (id: string) => orderStore.get(id) ?? null,
}));

import { startXpagCharge } from "@/lib/xpag.functions";
import { sendUtmifyOrder, type UtmifyOrder } from "@/lib/utmify.server";

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

it("creates a EUR 12.00 Italian charge and sends EUR amounts to Utmify", async () => {
  vi.stubEnv("XPAG_CLIENT_ID", "test-id");
  vi.stubEnv("XPAG_CLIENT_SECRET", "test-secret");
  vi.stubEnv("UTMIFY_API_TOKEN", "test-token");
  const fetchMock = vi.fn().mockResolvedValueOnce(new Response(JSON.stringify({ ok: true, amount: 24, transaction_id: "test-transaction", request_number: "test-reference", payee_data: { iban: "DE89370400440532013000", bic: "COBADEFFXXX", bank: "Test Bank", beneficiary_name: "Test Beneficiary" } }))).mockResolvedValue(new Response("{}"));
  vi.stubGlobal("fetch", fetchMock);
  const result = await startXpagCharge({ data: { method: "BANK_TRANSFER", currency: "EUR", name: "Test Customer", email: "test@example.com", qty: 2 } });
  expect(result).toMatchObject({ ok: true, method: "BANK_TRANSFER", amount: 24, iban: "DE89370400440532013000" });
  const chargeCall = fetchMock.mock.calls[0];
  const pendingCall = fetchMock.mock.calls[1];
  if (!chargeCall || !pendingCall) throw new Error("Missing charge or Utmify request");
  const chargeBody = JSON.parse(chargeCall[1].body);
  expect(chargeBody).toMatchObject({ currency: "EUR", amount: 24, name: "Test Customer" });
  expect(chargeBody).not.toHaveProperty("method");
  const pendingBody = JSON.parse(pendingCall[1].body);
  expect(pendingBody).toMatchObject({ status: "waiting_payment", paymentMethod: "unknown" });
  expect(pendingBody.commission).toMatchObject({ currency: "EUR", totalPriceInCents: 2400 });
  expect(pendingBody.products[0].priceInCents).toBe(1200);
  expect(pendingBody.customer).not.toHaveProperty("ip");
  expect(chargeBody.webhook_url).toBe("https://lojahiper.online/api/public/xpag-webhook");
  const order = orderStore.get(chargeBody.external_id) as UtmifyOrder | undefined;
  if (!order) throw new Error("Missing webhook context");
  await sendUtmifyOrder(order, "paid");
  const paidCall = fetchMock.mock.calls[2];
  if (!paidCall) throw new Error("Missing paid update");
  expect(JSON.parse(paidCall[1].body)).toMatchObject({ status: "paid", paymentMethod: "unknown", commission: { currency: "EUR", totalPriceInCents: 2400 } });
});

it("rejects Mexican payment methods for EUR before contacting xpag", async () => {
  const fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);
  expect(() => startXpagCharge({ data: { method: "OXXO", currency: "EUR", name: "Test Customer", email: "test@example.com", qty: 1 } })).toThrow();
  expect(fetchMock).not.toHaveBeenCalled();
});

it("keeps Mexican charges at MXN 197 with SPEI", async () => {
  vi.stubEnv("XPAG_CLIENT_ID", "test-id");
  vi.stubEnv("XPAG_CLIENT_SECRET", "test-secret");
  const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true, amount: 197, clabe: "123456789012345678", transaction_id: "mx-test" })));
  vi.stubGlobal("fetch", fetchMock);
  const result = await startXpagCharge({ data: { method: "SPEI", name: "Test Customer", email: "test@example.com", qty: 1 } });
  expect(result).toMatchObject({ ok: true, method: "SPEI", amount: 197 });
  const call = fetchMock.mock.calls[0];
  if (!call) throw new Error("Missing Mexican charge");
  expect(JSON.parse(call[1].body)).toMatchObject({ currency: "MXN", amount: 197 });
});

it("preserves the complete shipping address in the xpag order context", async () => {
  vi.stubEnv("XPAG_CLIENT_ID", "test-id");
  vi.stubEnv("XPAG_CLIENT_SECRET", "test-secret");
  const shipping = { phone: "5512345678", postalCode: "06000", street: "Calle Reforma", number: "25", neighborhood: "Centro", city: "Ciudad de México", state: "Ciudad de México" };
  const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true, amount: 199, clabe: "123456789012345678", transaction_id: "shipping-test" })));
  vi.stubGlobal("fetch", fetchMock);
  await startXpagCharge({ data: { method: "SPEI", product: "potes", name: "Cliente Prueba", email: "cliente@example.com", qty: 1, shipping } });
  const call = fetchMock.mock.calls[0];
  if (!call) throw new Error("Missing charge request");
  const body = JSON.parse(call[1].body);
  expect((orderStore.get(body.external_id) as UtmifyOrder | undefined)?.shipping).toEqual(shipping);
});

it("sends the buyer ip when it is known and omits it when it is missing", async () => {
  vi.stubEnv("UTMIFY_API_TOKEN", "test-token");
  const fetchMock = vi.fn().mockResolvedValue(new Response("{}"));
  vi.stubGlobal("fetch", fetchMock);
  const base: UtmifyOrder = { orderId: "IP-TEST-1", method: "SPEI", currency: "MXN", product: "potes", name: "Cliente Prueba", email: "cliente@example.com", qty: 1, createdAt: "2026-12-11T19:00:00.000Z", tracking: {} };
  await sendUtmifyOrder({ ...base, ip: "203.0.113.10" }, "waiting_payment");
  const withIp = fetchMock.mock.calls[0];
  if (!withIp) throw new Error("Missing request with ip");
  expect(JSON.parse(withIp[1].body).customer).toMatchObject({ ip: "203.0.113.10" });
  await sendUtmifyOrder(base, "waiting_payment");
  const withoutIp = fetchMock.mock.calls[1];
  if (!withoutIp) throw new Error("Missing request without ip");
  expect(JSON.parse(withoutIp[1].body).customer).not.toHaveProperty("ip");
});
it("keeps the xpag webhook URL short even with long campaign names, so xpag cannot cut the order context", async () => {
  vi.stubEnv("XPAG_CLIENT_ID", "test-id");
  vi.stubEnv("XPAG_CLIENT_SECRET", "test-secret");
  const fetchMock = vi.fn().mockResolvedValue(new Response(JSON.stringify({ ok: true, amount: 249, clabe: "123456789012345678", transaction_id: "long-test" })));
  vi.stubGlobal("fetch", fetchMock);
  const tracking = { utm_source: "FB", utm_campaign: "CBO - POTES HERMETICOS — IMAGEM|120255759529310039", utm_medium: "CONJUNTO ABERTO MX 25-45 ".repeat(8) + "|120255759529310040", utm_content: "AD VIDEO ".repeat(20) + "|120255759529310041" };
  await startXpagCharge({ data: { method: "SPEI", product: "potes", name: "Cliente Prueba", email: "cliente@example.com", qty: 1, tracking } });
  const call = fetchMock.mock.calls[0];
  if (!call) throw new Error("Missing charge request");
  const body = JSON.parse(call[1].body);
  expect(body.webhook_url.length).toBeLessThan(100);
  expect((orderStore.get(body.external_id) as UtmifyOrder | undefined)?.tracking).toEqual(tracking);
});

it("reports a signed paid xpag webhook to Utmify with the stored campaign", async () => {
  vi.stubEnv("XPAG_CLIENT_SECRET", "test-secret");
  vi.stubEnv("UTMIFY_API_TOKEN", "test-token");
  const fetchMock = vi.fn().mockResolvedValue(new Response("{}"));
  vi.stubGlobal("fetch", fetchMock);
  const order: UtmifyOrder = { orderId: "POTES-WEBHOOK-1", method: "SPEI", currency: "MXN", product: "potes", name: "Cliente Prueba", email: "cliente@example.com", qty: 1, createdAt: "2026-12-13T01:49:38.052Z", tracking: { utm_source: "FB", utm_campaign: "CBO|123" } };
  orderStore.set(order.orderId, order);
  const raw = JSON.stringify({ type: "cashin", status: "confirmed", external_id: order.orderId, e2e: "e2e-1" });
  const { createHmac } = await import("crypto");
  const sig = createHmac("sha256", "test-secret").update(raw).digest("hex");
  const { Route } = await import("@/routes/api/public/xpag-webhook");
  const post = (Route.options.server as unknown as { handlers: { POST: (a: { request: Request }) => Promise<Response> } }).handlers.POST;
  const res = await post({ request: new Request("https://lojahiper.online/api/public/xpag-webhook", { method: "POST", headers: { "x-webhook-signature": sig }, body: raw }) });
  expect(res.status).toBe(200);
  const sent = fetchMock.mock.calls[0];
  if (!sent) throw new Error("Missing Utmify paid update");
  expect(JSON.parse(sent[1].body)).toMatchObject({ orderId: order.orderId, status: "paid", trackingParameters: { utm_source: "FB", utm_campaign: "CBO|123" } });
});
