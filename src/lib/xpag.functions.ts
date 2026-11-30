import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import { mxTotalCents } from "@/lib/product-price";
import { createXpagCharge } from "./xpag.server";

export const startXpagCharge = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z.object({
      method: z.enum(["OXXO", "SPEI"]),
      name: z.string().trim().min(3).max(120),
      email: z.string().trim().email().max(200),
      qty: z.number().int().min(1).max(20),
    }).parse(d),
  )
  .handler(async ({ data }) => {
    const host = getRequestHeader("x-forwarded-host") ?? getRequestHeader("host");
    // Amount always comes from the shared price module, never from the browser.
    const amount = mxTotalCents(data.qty) / 100;
    return createXpagCharge({
      method: data.method,
      amount,
      name: data.name,
      email: data.email,
      externalId: `PROY-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      webhookUrl: `https://${host}/api/public/xpag-webhook`,
    });
  });
