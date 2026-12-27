import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader, getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";
import { localTotalCents, checkoutProducts, isStandardEuroProduct, isGameProduct, gameProductName } from "@/lib/product-price";
import { shippingSchema } from "./checkout-shipping";
import { createXpagCharge } from "./xpag.server";
import { saveCheckoutOrder } from "./checkout-orders.server";
import { encodeOrder, sendUtmifyOrder, type UtmifyOrder } from "./utmify.server";
import { checkoutEnabled } from "./checkout-status";

export const startXpagCharge = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z.object({
      method: z.enum(["OXXO", "SPEI", "BANK_TRANSFER"]),
      currency: z.enum(["MXN", "EUR"]).default("MXN"),
      product: z.enum(checkoutProducts).default("proyector"),
      name: z.string().trim().min(3).max(120),
      email: z.string().trim().email().max(200),
      shipping: shippingSchema.optional(),
      qty: z.number().int().min(1).max(20),
      tracking: z.record(z.string(), z.string().max(500)).optional(),
    }).refine(d => (d.currency === "EUR") === (d.method === "BANK_TRANSFER"), { message: "Invalid method for currency" })
      .refine(d => (d.product !== "potes" && !isGameProduct(d.product)) || d.currency === "MXN", { message: "Invalid currency for product" }).refine(d => !isStandardEuroProduct(d.product) || d.currency === "EUR", { message: "Invalid currency for product" }).parse(d),
  )
  .handler(async ({ data }) => {
    if (!checkoutEnabled) return { ok: false as const, error: "Checkout temporariamente desativado." };
    const host = getRequestHeader("x-forwarded-host") ?? getRequestHeader("host");
    // Amount always comes from the shared price module, never from the browser.
    const amount = localTotalCents(data.product, data.currency, data.qty) / 100;
    const order: UtmifyOrder = {
      orderId: `${isGameProduct(data.product) ? "GAME" : data.product === "potes" ? "POTES" : data.product === "retro" ? "RETRO" : "PROY"}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      method: data.method, product: data.product, currency: data.currency, name: data.name, email: data.email, qty: data.qty,
      createdAt: new Date().toISOString(), ip: getRequestIP({ xForwardedFor: true }),
      tracking: data.tracking ?? {},
      ...(data.shipping ? { shipping: data.shipping } : {}),
    };
    const saved = await saveCheckoutOrder(order);
    const result = await createXpagCharge({
      method: data.method,
      currency: data.currency,
      amount,
      name: data.name,
      email: data.email,
      description: isGameProduct(data.product) ? gameProductName(data.product) : data.product === "retro" ? "Game Retrô Ultra" : data.product === "potes" ? "MaxLock 24 piezas" : "Proyector 4K Gamer",
      externalId: order.orderId,
      // xpag truncates long webhook URLs, so the order context is stored and the URL stays short; legacy ?o= only if saving failed.
      webhookUrl: saved ? `https://${host}/api/public/xpag-webhook` : `https://${host}/api/public/xpag-webhook?o=${encodeOrder(order)}`,
    });
    if (result.ok) await sendUtmifyOrder(order, "waiting_payment");
    return result;
  });
