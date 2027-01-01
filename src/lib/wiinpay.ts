// Browser-safe reading of WiinPay answers. A notice is only a hint: payment is always re-read from WiinPay.
export type PixStatus = "pending" | "paid" | "expired";
export type WiinpayPayment = { status: string; total?: number; net?: number };

/** WiinPay's lookup answers `data.payment`: `total` is what the buyer paid, `value` the net after its fee (both in reais). */
export function readWiinpayPayment(response: unknown): WiinpayPayment {
  const payment = (response as { data?: { payment?: Record<string, unknown> } } | null)?.data?.payment;
  const total = Number(payment?.["total"]);
  const net = Number(payment?.["value"]);
  return {
    status: String(payment?.["status"] ?? "").toUpperCase(),
    ...(payment?.["total"] !== undefined && Number.isFinite(total) ? { total } : {}),
    ...(payment?.["value"] !== undefined && Number.isFinite(net) ? { net } : {}),
  };
}

const paidStates = new Set(["PAID", "APPROVED", "COMPLETED", "CONFIRMED"]);
const endedStates = new Set(["EXPIRED", "CANCELED", "CANCELLED", "REFUNDED", "FAILED", "REFUSED"]);

/** Paid only when WiinPay reports a paid state and the amount charged covers the order. */
export function pixStatus(payment: WiinpayPayment, orderCents: number): PixStatus {
  if (paidStates.has(payment.status)) return payment.total !== undefined && Math.round(payment.total * 100) >= orderCents ? "paid" : "pending";
  return endedStates.has(payment.status) ? "expired" : "pending";
}

/** Whether an (unsigned, undocumented) notice says the charge was paid; used only to decide on a retry. */
export function wiinpayNoticeClaimsPaid(body: unknown): boolean {
  const walk = (value: unknown, depth: number): boolean => {
    if (depth > 3 || value === null || typeof value !== "object") return false;
    return Object.entries(value as Record<string, unknown>).some(([key, child]) =>
      typeof child === "string" ? /^(status|event|type)$/i.test(key) && /PAID|PAGO|APPROV|APROV|COMPLET|CONFIRM|SUCCE|RECEIV/i.test(child) : walk(child, depth + 1));
  };
  return walk(body, 0);
}
