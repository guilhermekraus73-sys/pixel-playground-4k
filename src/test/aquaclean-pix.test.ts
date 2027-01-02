import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { brPixTotalCents } from "@/lib/product-price";
import { gelacarOrderSchema } from "@/lib/gelacar-order";

const state = vi.hoisted(() => ({ orders: new Map<string, Record<string, unknown>>(), requests: [] as Array<Record<string, unknown>>, paid: false, total: 199.9, rejectReport: false }));
vi.mock("@/integrations/supabase/client.server", () => ({ supabaseAdmin: { from: () => ({
  insert: async (row: { order_id: string; context: Record<string, unknown> }) => { state.orders.set(row.order_id, row.context); return { error: null }; },
  select: () => ({ eq: (_: string, id: string) => ({ maybeSingle: async () => ({ data: { context: state.orders.get(id) }, error: null }) }) }),
  update: (row: { context: Record<string, unknown> }) => ({ eq: (_: string, id: string) => {
    const old = state.orders.get(id);
    const commit = () => { state.orders.set(id, row.context); return { error: null }; };
    return { then: (resolve: (r: { error: null }) => void) => resolve(commit()), is: () => ({ select: async () => {
      if (old?.["paidAt"]) return { error: null, data: [] };
      commit(); return { error: null, data: [{ order_id: id }] };
    } }) };
  } }),
}) } }));

import { createGelacarPix, handleGelacarNotice } from "@/lib/gelacar-order.server";

const input = { product: "aquaclean", qty: 1, nome: "Teste AquaClean", email: "teste@example.com", cpf: "52998224725", celular: "11988887777", cep: "01310100", endereco: "Avenida Paulista", numero: "100", complemento: "", bairro: "Bela Vista", cidade: "São Paulo", uf: "SP", custom: {}, tracking: { utm_campaign: "aquaclean-campaign" } };
describe("AquaClean WiinPay checkout", () => {
  beforeEach(() => {
    state.orders.clear(); state.requests = []; state.paid = false; state.total = 139.9; state.rejectReport = false;
    vi.stubEnv("WIINPAY_API_KEY", "test-key"); vi.stubEnv("UTMIFY_API_TOKEN", "test-token");
    vi.stubGlobal("fetch", vi.fn(async (url: string, init?: RequestInit) => {
      const body = init?.body ? JSON.parse(String(init.body)) as Record<string, unknown> : {};
      if (url.includes("/payment/create")) { state.requests.push(body); return Response.json({ data: { paymentId: "test-payment", qr_code: "000201-test-code" } }); }
      if (url.includes("/payment/list/")) return Response.json({ data: { payment: { status: state.paid ? "PAID" : "pending", total: state.total } } });
      state.requests.push(body); return Response.json({ ok: !state.rejectReport }, { status: state.rejectReport ? 500 : 200 });
    }));
  });
  afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });
  it("charges R$ 139,90 per unit without GelaCar discounts and ignores browser amounts", async () => {
    expect(brPixTotalCents("aquaclean", 1)).toBe(13990);
    expect(brPixTotalCents("aquaclean", 2)).toBe(27980);
    expect(brPixTotalCents("gelacar", 2)).toBe(19940);
    const result = await createGelacarPix(gelacarOrderSchema.parse({ ...input, qty: 2, cents: 1 }), undefined);
    expect(result.ok && result.charge.cents).toBe(27980);
    expect(state.requests[0]).toMatchObject({ value: 279.8, description: expect.stringContaining("AquaClean") });
    expect(state.requests[0]?.["webhook_url"]).toContain("?o=AQUA-");
    expect(state.requests[1]).toMatchObject({ status: "waiting_payment", products: [{ id: "aquaclean", name: "AquaClean — Bivolt", quantity: 2, priceInCents: 13990 }], commission: { totalPriceInCents: 27980, currency: "BRL" }, trackingParameters: { utm_campaign: "aquaclean-campaign" } });
  });
  it("confirms only a provider-verified payment and reports it once", async () => {
    const result = await createGelacarPix(gelacarOrderSchema.parse(input), undefined);
    if (!result.ok) throw new Error(result.error);
    expect(await handleGelacarNotice(result.charge.orderId, true, [])).toBe(503);
    state.paid = true; state.total = 1;
    expect(await handleGelacarNotice(result.charge.orderId, true, [])).toBe(503);
    state.total = 139.9;
    expect(await handleGelacarNotice(result.charge.orderId, true, [])).toBe(200);
    expect(await handleGelacarNotice(result.charge.orderId, true, [])).toBe(200);
    expect(state.requests.filter((r) => r["status"] === "paid")).toHaveLength(1);
    expect(state.requests.at(-1)).toMatchObject({ status: "paid", products: [{ id: "aquaclean" }] });
  });
  it("asks for a retry if Utmify rejects a verified payment", async () => {
    const result = await createGelacarPix(gelacarOrderSchema.parse(input), undefined);
    if (!result.ok) throw new Error(result.error);
    state.paid = true; state.rejectReport = true;
    expect(await handleGelacarNotice(result.charge.orderId, true, [])).toBe(502);
    state.rejectReport = false;
    expect(await handleGelacarNotice(result.charge.orderId, true, [])).toBe(200);
  });
});