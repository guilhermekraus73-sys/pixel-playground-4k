import { checkoutEnabled } from "./checkout-status";

const BASE = "https://api.xpag.global";

export type XpagCharge =
  | { ok: true; method: "BANK_TRANSFER"; iban: string; bic: string; bankName: string; beneficiary: string; reference: string; amount: number; transactionId: string }
  | { ok: true; method: "SPEI"; clabe: string; reference?: string; bankName?: string; beneficiary?: string; amount: number; transactionId: string }
  | { ok: true; method: "OXXO"; reference: string; barcode?: string; amount: number; transactionId: string }
  | { ok: false; error: string };

export async function createXpagCharge(input: { method: "OXXO" | "SPEI" | "BANK_TRANSFER"; currency?: "MXN" | "EUR"; amount: number; name: string; email: string; externalId: string; webhookUrl: string; description?: string }): Promise<XpagCharge> {
  if (!checkoutEnabled) return { ok: false, error: "Checkout temporariamente desativado." };
  const id = process.env["XPAG_CLIENT_ID"];
  const secret = process.env["XPAG_CLIENT_SECRET"];
  if (!id || !secret) return { ok: false, error: "El pago aún no está configurado. Inténtalo más tarde." };

  const currency = input.currency ?? "MXN";
  if ((currency === "EUR") !== (input.method === "BANK_TRANSFER")) return { ok: false, error: "Método de pago no disponible para esta moneda." };
  const common = { currency, amount: input.amount, external_id: input.externalId, webhook_url: input.webhookUrl, description: input.description ?? "Proyector 4K Gamer" };
  const body = input.method === "OXXO"
    ? { ...common, method: "OXXO", generateCheckout: false, payerData: { name: input.name, email: input.email } }
    : { ...common, name: input.name };

  const res = await fetch(`${BASE}/cashin`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Client-Id": id, "X-Client-Secret": secret },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as Record<string, any>;
  if (!res.ok || !data["ok"]) {
    console.error(`xpag cashin failed [${res.status}]`, JSON.stringify(data));
    return { ok: false, error: `No pudimos generar el pago (${data["error_code"] ?? res.status}). Inténtalo de nuevo.` };
  }
  if (input.method === "BANK_TRANSFER") {
    const p = data["payee_data"] ?? {};
    if (!p.iban || !p.bic || !p.bank || !p.beneficiary_name) return { ok: false, error: "No pudimos generar los datos bancarios en euros. Inténtalo de nuevo." };
    return { ok: true, method: "BANK_TRANSFER", iban: String(p.iban), bic: String(p.bic), bankName: String(p.bank), beneficiary: String(p.beneficiary_name), reference: String(data["request_number"] ?? input.externalId), amount: Number(data["amount"]), transactionId: String(data["transaction_id"]) };
  }
  if (input.method === "OXXO") {
    const p = data["payee_data"] ?? {};
    if (!p.reference && !data["reference"]) {
      console.error("xpag OXXO without reference", JSON.stringify(data));
      return { ok: false, error: "No pudimos generar la referencia OXXO. Prueba con SPEI." };
    }
    return { ok: true, method: "OXXO", reference: String(p.reference ?? data["reference"] ?? ""), barcode: p.barcode, amount: Number(data["amount"]), transactionId: String(data["transaction_id"]) };
  }
  return { ok: true, method: "SPEI", clabe: String(data["clabe"]), reference: data["reference"], bankName: data["bank_name"], beneficiary: data["beneficiary"], amount: Number(data["amount"]), transactionId: String(data["transaction_id"]) };
}
