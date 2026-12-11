import { afterEach, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({ inputValidator: (validate: (d: unknown) => unknown) => ({ handler: (handler: (arg: { data: unknown }) => unknown) => (arg: { data: unknown }) => handler({ data: validate(arg.data) }) }) }),
}));
vi.mock("@tanstack/react-start/server", () => ({ getRequestHeader: () => "lojahiper.online", getRequestIP: () => undefined }));

import { startXpagCharge } from "@/lib/xpag.functions";
import { decodeOrder, sendUtmifyOrder, type UtmifyOrder } from "@/lib/utmify.server";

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
  const order = decodeOrder(new URL(chargeBody.webhook_url).searchParams.get("o"));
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
  expect(decodeOrder(new URL(body.webhook_url).searchParams.get("o"))?.shipping).toEqual(shipping);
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