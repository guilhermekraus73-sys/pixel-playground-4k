// Stores /local order context server-side so xpag's webhook only needs a short URL; xpag truncates long webhook URLs.
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { decodeOrder, type UtmifyOrder } from "./utmify.server";

export async function saveCheckoutOrder(order: UtmifyOrder): Promise<boolean> {
  try {
    const { error } = await supabaseAdmin.from("checkout_orders").insert({ order_id: order.orderId, context: order as never });
    if (error) { console.error("checkout order save failed", error.message); return false; }
    return true;
  } catch (e) { console.error("checkout order save error", e); return false; }
}

export async function loadCheckoutOrder(orderId: string): Promise<UtmifyOrder | null> {
  try {
    const { data, error } = await supabaseAdmin.from("checkout_orders").select("context").eq("order_id", orderId).maybeSingle();
    if (error) { console.error("checkout order load failed", error.message); return null; }
    return (data?.context as UtmifyOrder | undefined) ?? null;
  } catch (e) { console.error("checkout order load error", e); return null; }
}

// Stored context first; legacy charges still carry it base64 in the ?o= query.
export async function resolveWebhookOrder(externalId: unknown, legacy: string | null): Promise<UtmifyOrder | null> {
  if (typeof externalId !== "string" || !externalId) return null;
  const stored = await loadCheckoutOrder(externalId);
  if (stored?.orderId === externalId) return stored;
  const old = decodeOrder(legacy);
  return old?.orderId === externalId ? old : null;
}
