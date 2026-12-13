// Sends /local (xpag) orders to the Utmify orders API so sales show up with their campaign UTMs.
import { localUnitCents, localTotalCents, checkoutCountry, isGameProduct, gameProductName, type CheckoutProduct } from "@/lib/product-price";
import type { CheckoutShipping } from "./checkout-shipping";

export type UtmifyOrder = {
  orderId: string;
  method: "OXXO" | "SPEI" | "BANK_TRANSFER";
  currency?: "MXN" | "EUR";
  product?: CheckoutProduct;
  name: string;
  email: string;
  qty: number;
  createdAt: string; // ISO
  ip?: string | undefined;
  tracking: Record<string, string>;
  shipping?: CheckoutShipping;
};

const trackingKeys = ["src", "sck", "utm_source", "utm_campaign", "utm_medium", "utm_content", "utm_term"] as const;
const utc = (iso: string) => iso.slice(0, 19).replace("T", " ");

export function encodeOrder(o: UtmifyOrder) {
  return Buffer.from(JSON.stringify(o)).toString("base64url");
}
export function decodeOrder(s: string | null): UtmifyOrder | null {
  if (!s) return null;
  try { return JSON.parse(Buffer.from(s, "base64url").toString("utf8")) as UtmifyOrder; } catch { return null; }
}

export async function sendUtmifyOrder(o: UtmifyOrder, status: "waiting_payment" | "paid" | "refused", approvedAt?: string) {
  const token = process.env["UTMIFY_API_TOKEN"];
  if (!token) return;
  const currency = o.currency ?? "MXN";
  const product = o.product ?? "proyector";
  const total = localTotalCents(product, currency, o.qty);
  const body = {
    orderId: o.orderId,
    platform: "xpag",
    // Utmify has no bank_transfer enum; unknown preserves a EUR transfer without mislabeling it as Pix.
    paymentMethod: o.method === "OXXO" ? "boleto" : o.method === "BANK_TRANSFER" ? "unknown" : "pix",
    status,
    createdAt: utc(o.createdAt),
    approvedDate: status === "paid" ? utc(approvedAt ?? new Date().toISOString()) : null,
    refundedAt: null,
    // The orders API rejects a null ip ("customer.ip cannot be null"), so omit it when unknown.
    customer: { name: o.name, email: o.email, phone: o.shipping?.phone ?? null, document: null, country: checkoutCountry(product, currency), ...(o.ip ? { ip: o.ip } : {}) },
    products: [{ ...(isGameProduct(product) ? { id: product, name: gameProductName(product) } : product === "retro" ? { id: "game-retro-ultra", name: "Game Retrô Ultra" } : product === "potes" ? { id: "maxlock-24-piezas", name: "MaxLock Contenedores Herméticos 24 piezas" } : { id: "proyector-4k-x10-plus", name: "Proyector 4K Gamer X10 Plus" }), planId: null, planName: null, quantity: o.qty, priceInCents: localUnitCents(product, currency) }],
    trackingParameters: Object.fromEntries(trackingKeys.map(k => [k, o.tracking[k] ?? null])),
    commission: { totalPriceInCents: total, gatewayFeeInCents: 0, userCommissionInCents: total, currency },
    isTest: false,
  };
  try {
    const res = await fetch("https://api.utmify.com.br/api-credentials/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-token": token },
      body: JSON.stringify(body),
    });
    if (!res.ok) console.error(`utmify order failed [${res.status}]`, await res.text().catch(() => ""));
  } catch (e) { console.error("utmify order error", e); }
}
