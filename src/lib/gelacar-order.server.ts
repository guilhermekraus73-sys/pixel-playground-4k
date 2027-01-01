// GelaCar Pix orders: stored in checkout_orders, charged through WiinPay, reported to Utmify.
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { brPixTotalCents } from "./product-price";
import { gelacarName } from "./gelacar-catalog";
import { onlyDigits } from "./br-forms";
import type { GelacarOrderInput, GelacarPixResult } from "./gelacar-order";
import { pixStatus, type PixStatus } from "./wiinpay";
import { consultWiinpayPayment, createWiinpayCharge } from "./wiinpay.server";

// Stable published address, so the notice reaches the live site whatever domain the buyer used.
const webhookBase = "https://project--8b6d9436-7f72-4640-9f4d-5b9c528a1519.lovable.app/api/public/wiinpay-webhook";
const trackingKeys = ["src", "sck", "utm_source", "utm_campaign", "utm_medium", "utm_content", "utm_term"] as const;
const utc = (iso: string) => iso.slice(0, 19).replace("T", " ");

export type GelacarOrder = Omit<GelacarOrderInput, "tracking"> & {
  kind: "gelacar" | "aquaclean"; orderId: string; cents: number; createdAt: string; tracking: Record<string, string>;
  ip?: string; paymentId?: string; paidAt?: string;
};

const saveContext = (order: GelacarOrder) => supabaseAdmin.from("checkout_orders").update({ context: order as never }).eq("order_id", order.orderId);

async function sendGelacarUtmify(order: GelacarOrder, status: "waiting_payment" | "paid", netReais?: number) {
  const token = process.env["UTMIFY_API_TOKEN"];
  if (!token) return true;
  const fee = netReais === undefined ? 0 : Math.min(order.cents, Math.max(0, order.cents - Math.round(netReais * 100)));
  const body = {
    orderId: order.orderId, platform: "WiinPay", paymentMethod: "pix", status,
    createdAt: utc(order.createdAt), approvedDate: order.paidAt ? utc(order.paidAt) : null, refundedAt: null,
    customer: { name: order.nome, email: order.email, phone: `55${onlyDigits(order.celular)}`, document: onlyDigits(order.cpf), country: "BR", ...(order.ip ? { ip: order.ip } : {}) },
    products: [{ id: order.kind, name: order.kind === "aquaclean" ? "AquaClean — Bivolt" : gelacarName, planId: null, planName: null, quantity: order.qty, priceInCents: Math.round(order.cents / order.qty) }],
    trackingParameters: Object.fromEntries(trackingKeys.map((k) => [k, order.tracking[k] ?? null])),
    commission: { totalPriceInCents: order.cents, gatewayFeeInCents: fee, userCommissionInCents: order.cents - fee, currency: "BRL" },
    isTest: false,
  };
  try {
    const res = await fetch("https://api.utmify.com.br/api-credentials/orders", {
      method: "POST", headers: { "Content-Type": "application/json", "x-api-token": token }, body: JSON.stringify(body), signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) console.error(`utmify gelacar ${status} failed [${res.status}]`, await res.text().catch(() => ""));
    return res.ok;
  } catch (e) { console.error(`utmify gelacar ${status} error`, e); return false; }
}

export async function createGelacarPix(input: GelacarOrderInput, ip: string | undefined): Promise<GelacarPixResult> {
  const key = process.env["WIINPAY_API_KEY"];
  if (!key) return { ok: false, error: "O Pix ainda está sendo ativado. Tente novamente em instantes." };
  const failed = { ok: false as const, error: "Não foi possível gerar o Pix agora. Tente novamente." };
  const { tracking, ...rest } = input;
  const order: GelacarOrder = {
    ...rest, kind: input.product, orderId: `${input.product === "aquaclean" ? "AQUA" : "GELA"}-${crypto.randomUUID()}`,
    // The amount always comes from the shared price module, never from the browser.
    cents: brPixTotalCents(input.product, input.qty), createdAt: new Date().toISOString(), tracking: tracking ?? {}, ...(ip ? { ip } : {}),
  };
  // Saved before charging: without the order there is no way to confirm or ship a paid Pix.
  const { error } = await supabaseAdmin.from("checkout_orders").insert({ order_id: order.orderId, context: order as never });
  if (error) { console.error("gelacar order save failed", error.message); return failed; }
  try {
    const charge = await createWiinpayCharge({
      key, cents: order.cents, name: order.nome, email: order.email,
      description: `${order.kind === "aquaclean" ? "AquaClean" : "GelaCar"} x${order.qty} ${order.orderId.slice(0, 13)}`, webhookUrl: `${webhookBase}?o=${order.orderId}`,
    });
    order.paymentId = charge.paymentId;
    const linked = await saveContext(order);
    if (linked.error) throw new Error(linked.error.message);
    await sendGelacarUtmify(order, "waiting_payment");
    return { ok: true, charge: { orderId: order.orderId, pixCode: charge.pixCode, cents: order.cents } };
  } catch (e) {
    console.error("gelacar pix failed", order.orderId, e instanceof Error ? e.message : e);
    return failed;
  }
}

/** Asks WiinPay itself whether the order was paid; `reported` is false only when Utmify could not be told. */
export async function confirmGelacarPix(orderId: string): Promise<{ status: PixStatus | "unknown"; reported: boolean }> {
  const { data, error } = await supabaseAdmin.from("checkout_orders").select("context").eq("order_id", orderId).maybeSingle();
  if (error) throw new Error(error.message);
  const order = data?.context as unknown as GelacarOrder | undefined;
  if (order?.kind !== "gelacar" && order?.kind !== "aquaclean") return { status: "unknown", reported: true };
  if (order.paidAt) return { status: "paid", reported: true };
  const key = process.env["WIINPAY_API_KEY"];
  if (!key || !order.paymentId) return { status: "pending", reported: true };
  const payment = await consultWiinpayPayment(key, order.paymentId);
  const status = pixStatus(payment, order.cents);
  if (status !== "paid") return { status, reported: true };
  const paid: GelacarOrder = { ...order, paidAt: new Date().toISOString() };
  // Only the first confirmation (page or notice) marks the order, so the sale is reported once.
  const claim = await saveContext(paid).is("context->>paidAt" as "context", null).select("order_id");
  if (claim.error) throw new Error(claim.error.message);
  if (!claim.data.length) return { status: "paid", reported: true };
  const reported = await sendGelacarUtmify(paid, "paid", payment.net);
  if (!reported) await saveContext(order); // let the next notice try the report again
  return { status: "paid", reported };
}

/** WiinPay can notify before its own lookup shows the payment, so a notice claiming payment is re-checked before asking for a resend. */
export async function handleGelacarNotice(orderId: string, claimsPaid: boolean, retryDelaysMs: number[] = [2_000, 4_000]): Promise<number> {
  for (const wait of [0, ...(claimsPaid ? retryDelaysMs : [])]) {
    if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
    try {
      const result = await confirmGelacarPix(orderId);
      if (result.status === "unknown") { console.error("wiinpay notice for unknown order", orderId); return 200; }
      if (result.status === "paid") return result.reported ? 200 : 502;
    } catch (e) { console.error("wiinpay notice check failed", orderId, e instanceof Error ? e.message : e); }
  }
  return claimsPaid ? 503 : 200;
}
