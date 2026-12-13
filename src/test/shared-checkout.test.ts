import { afterEach, expect, it, vi } from "vitest";
import { localCheckoutUrl, localTotalCents, localCardCheckoutUrl } from "@/lib/product-price";
import { checkoutLangForCurrency } from "@/lib/checkout-copy";
import { initialCheckoutMethod } from "@/lib/checkout-methods";
import { shippingSchema } from "@/lib/checkout-shipping";

vi.mock("@tanstack/react-start", () => ({ createServerFn: () => ({ inputValidator: (validate: (d: unknown) => unknown) => ({ handler: (handler: (arg: { data: unknown }) => unknown) => (arg: { data: unknown }) => handler({ data: validate(arg.data) }) }) }) }));
vi.mock("@tanstack/react-start/server", () => ({ getRequestHeader: () => "lojahiper.online", getRequestIP: () => undefined }));
const orderStore = vi.hoisted(() => new Map<string, unknown>());
vi.mock("@/lib/checkout-orders.server", () => ({
  saveCheckoutOrder: async (o: { orderId: string }) => { orderStore.set(o.orderId, o); return true; },
  loadCheckoutOrder: async (id: string) => orderStore.get(id) ?? null,
  resolveWebhookOrder: async (id: string) => orderStore.get(id) ?? null,
}));
import { startXpagCharge } from "@/lib/xpag.functions";
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

it.each([
  ["retro", "pt", "50253752172641"],
  ["projector-pt", "pt", "50252930089057"],
  ["projector-es", "es", "50252930089057"],
] as const)("preserves %s at EUR 29.90, quantity and its existing card destination", (product, lang, variant) => {
  expect(localCheckoutUrl(2, "EUR", product)).toContain(`/local?qty=2&currency=EUR&product=${product}`);
  expect(localTotalCents(product, "EUR", 2)).toBe(5980);
  expect(checkoutLangForCurrency("EUR", product)).toBe(lang);
  expect(initialCheckoutMethod(product, "EUR")).toBe("bank");
  expect(localCardCheckoutUrl(product, "EUR", 2)).toContain(`/cart/${variant}:2?channel=buy_button`);
});

it.each(["retro", "projector-pt", "projector-es"] as const)("charges %s EUR 59.80 for two units server-side and reports the same to Utmify", async (product) => {
  vi.stubEnv("XPAG_CLIENT_ID", "test-id"); vi.stubEnv("XPAG_CLIENT_SECRET", "test-secret"); vi.stubEnv("UTMIFY_API_TOKEN", "test-token");
  const fetchMock = vi.fn().mockResolvedValueOnce(new Response(JSON.stringify({ ok: true, amount: 59.8, transaction_id: "test", payee_data: { iban: "DE89370400440532013000", bic: "COBADEFFXXX", bank: "Test Bank", beneficiary_name: "Test Beneficiary" } }))).mockResolvedValue(new Response("{}"));
  vi.stubGlobal("fetch", fetchMock);
  await startXpagCharge({ data: { product, currency: "EUR", method: "BANK_TRANSFER", name: "Test Customer", email: "test@example.com", qty: 2 } });
  const charge = fetchMock.mock.calls[0]; const order = fetchMock.mock.calls[1];
  if (!charge || !order) throw new Error("Missing charge or order");
  expect(JSON.parse(charge[1].body)).toMatchObject({ currency: "EUR", amount: 59.8 });
  expect(JSON.parse(order[1].body)).toMatchObject({ products: [{ quantity: 2, priceInCents: 2990 }], commission: { currency: "EUR", totalPriceInCents: 5980 }, customer: { country: product === "projector-es" ? "ES" : "PT" } });
});

it("accepts Portuguese postal codes for the Portuguese shipping form", () => {
  expect(shippingSchema.safeParse({ phone: "912345678", postalCode: "1000-001", street: "Rua do Sol", number: "10", neighborhood: "Centro", city: "Lisboa", state: "Lisboa" }).success).toBe(true);
});
it.each(["retro", "projector-pt", "projector-es"] as const)("rejects MXN charges for %s", (product) => {
  expect(() => startXpagCharge({ data: { product, currency: "MXN", method: "SPEI", name: "Test Customer", email: "test@example.com", qty: 1 } })).toThrow();
});
