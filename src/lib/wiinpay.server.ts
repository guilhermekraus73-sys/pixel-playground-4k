// WiinPay Pix calls. The key (WIINPAY_API_KEY) never leaves the server.
import { readWiinpayPayment, type WiinpayPayment } from "./wiinpay";

const base = "https://api-v2.wiinpay.com.br";

export async function createWiinpayCharge(input: { key: string; cents: number; name: string; email: string; description: string; webhookUrl: string }) {
  const res = await fetch(`${base}/payment/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    // WiinPay takes the amount in reais.
    body: JSON.stringify({ api_key: input.key, value: input.cents / 100, name: input.name, email: input.email, description: input.description, webhook_url: input.webhookUrl }),
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`wiinpay create failed [${res.status}]`);
  const data = ((await res.json().catch(() => null)) as { data?: { qr_code?: unknown; paymentId?: unknown } } | null)?.data;
  const paymentId = data?.paymentId === undefined || data.paymentId === null ? "" : String(data.paymentId);
  const pixCode = typeof data?.qr_code === "string" ? data.qr_code : "";
  // Every Pix "copia e cola" code starts with 000201.
  if (!paymentId || paymentId.length > 100 || !pixCode.startsWith("000201")) throw new Error(`wiinpay unexpected charge (fields: ${Object.keys(data ?? {}).join(", ")})`);
  return { paymentId, pixCode };
}

export async function consultWiinpayPayment(key: string, paymentId: string): Promise<WiinpayPayment> {
  const res = await fetch(`${base}/payment/list/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`wiinpay lookup failed [${res.status}]`);
  return readWiinpayPayment(await res.json().catch(() => null));
}
