import { afterEach, expect, it, vi } from "vitest";
import { gameVersions, localUnitCents, localTotalCents, localCardCheckoutUrl, gameProductName } from "@/lib/product-price";
import { checkoutMethods, initialCheckoutMethod } from "@/lib/checkout-methods";

vi.mock("@tanstack/react-start", () => ({ createServerFn: () => ({ inputValidator: (validate: (d: unknown) => unknown) => ({ handler: (handler: (arg: { data: unknown }) => unknown) => (arg: { data: unknown }) => handler({ data: validate(arg.data) }) }) }) }));
vi.mock("@tanstack/react-start/server", () => ({ getRequestHeader: () => "lojahiper.online", getRequestIP: () => "203.0.113.10" }));
const orders = vi.hoisted(() => new Map<string, unknown>());
vi.mock("@/lib/checkout-orders.server", () => ({ saveCheckoutOrder: async (order: { orderId: string }) => { orders.set(order.orderId, order); return true; }, resolveWebhookOrder: async (id: string) => orders.get(id) ?? null }));
import { startXpagCharge } from "@/lib/xpag.functions";
import type { UtmifyOrder } from "@/lib/utmify.server";

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); orders.clear(); });

it.each([
  ["game-20", 25900, "20,000"],
  ["game-40", 35900, "40,000"],
  ["game-80", 45900, "80,000"],
] as const)("preserves %s price and capacity, with SPEI pre-selected alongside card", (product, cents, games) => {
  expect(localUnitCents(product, "MXN")).toBe(cents);
  expect(localTotalCents(product, "MXN", 2)).toBe(cents * 2);
  expect(gameProductName(product)).toBe(`GameStation Pro · ${games} juegos`);
  expect(checkoutMethods(product, "MXN")).toEqual(["spei", "card"]);
  expect(initialCheckoutMethod(product, "MXN")).toBe("spei");
});

it.each([
  ["game-20", "51492209328225"],
  ["game-40", "51492209360993"],
  ["game-80", "51492209393761"],
] as const)("uses the owner's %s card variant and preserves quantity", (product, variant) => {
  expect(localCardCheckoutUrl(product, "MXN", 2)).toBe(`https://qqs5hg-h4.myshopify.com/cart/${variant}:2?channel=buy_button`);
});

it.each(gameVersions)("charges and reports $product with its exact MXN price and campaign", async (version) => {
  vi.stubEnv("XPAG_CLIENT_ID", "test-id");
  vi.stubEnv("XPAG_CLIENT_SECRET", "test-secret");
  vi.stubEnv("UTMIFY_API_TOKEN", "test-token");
  const fetchMock = vi.fn().mockResolvedValueOnce(new Response(JSON.stringify({ ok: true, amount: version.cents / 100, clabe: "123456789012345678", transaction_id: "test" }))).mockImplementation(async () => new Response("{}"));
  vi.stubGlobal("fetch", fetchMock);
  const result = await startXpagCharge({ data: { method: "SPEI", currency: "MXN", product: version.product, name: "Cliente Prueba", email: "test@example.com", qty: 1, tracking: { utm_source: "FB", utm_campaign: "GAME|123" } } });
  expect(result).toMatchObject({ ok: true, amount: version.cents / 100 });
  const chargeCall = fetchMock.mock.calls[0];
  const pendingCall = fetchMock.mock.calls[1];
  if (!chargeCall || !pendingCall) throw new Error("Missing payment or pending report");
  const charge = JSON.parse(chargeCall[1].body);
  expect(charge).toMatchObject({ currency: "MXN", amount: version.cents / 100, description: gameProductName(version.product), webhook_url: "https://lojahiper.online/api/public/xpag-webhook" });
  expect(JSON.parse(pendingCall[1].body)).toMatchObject({ status: "waiting_payment", products: [{ id: version.product, name: gameProductName(version.product), priceInCents: version.cents }], commission: { currency: "MXN", totalPriceInCents: version.cents }, trackingParameters: { utm_campaign: "GAME|123" } });
  const order = orders.get(charge.external_id) as UtmifyOrder | undefined;
  if (!order) throw new Error("Missing saved order");
  const raw = JSON.stringify({ external_id: order.orderId, status: "confirmed" });
  const { createHmac } = await import("crypto");
  const { Route } = await import("@/routes/api/public/xpag-webhook");
  const post = (Route.options.server as unknown as { handlers: { POST: (arg: { request: Request }) => Promise<Response> } }).handlers.POST;
  const response = await post({ request: new Request("https://lojahiper.online/api/public/xpag-webhook", { method: "POST", headers: { "x-webhook-signature": createHmac("sha256", "test-secret").update(raw).digest("hex") }, body: raw }) });
  expect(response.status).toBe(200);
  const paid = fetchMock.mock.calls[2];
  if (!paid) throw new Error("Missing paid update");
  expect(JSON.parse(paid[1].body)).toMatchObject({ status: "paid", products: [{ id: version.product, priceInCents: version.cents }], commission: { currency: "MXN", totalPriceInCents: version.cents }, trackingParameters: { utm_campaign: "GAME|123" } });
});

it.each(gameVersions)("rejects EUR for $product without contacting xpag", (version) => {
  const fetchMock = vi.fn(); vi.stubGlobal("fetch", fetchMock);
  expect(() => startXpagCharge({ data: { method: "BANK_TRANSFER", currency: "EUR", product: version.product, name: "Cliente Prueba", email: "test@example.com", qty: 1 } })).toThrow();
  expect(fetchMock).not.toHaveBeenCalled();
});