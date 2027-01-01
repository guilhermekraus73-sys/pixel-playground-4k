import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";
import { gelacarOrderIdPattern, gelacarOrderSchema, type GelacarPixCheck, type GelacarPixResult } from "./gelacar-order";
import { confirmGelacarPix, createGelacarPix } from "./gelacar-order.server";

export const startGelacarPix = createServerFn({ method: "POST" })
  .inputValidator((d) => gelacarOrderSchema.parse(d))
  .handler(async ({ data }): Promise<GelacarPixResult> => createGelacarPix(data, getRequestIP({ xForwardedFor: true })));

/** The payment screen asks whether the Pix arrived; it only ever learns the status. */
export const checkGelacarPix = createServerFn({ method: "POST" })
  .inputValidator((d) => z.object({ orderId: z.string().regex(gelacarOrderIdPattern) }).parse(d))
  .handler(async ({ data }): Promise<GelacarPixCheck> => {
    try {
      const { status } = await confirmGelacarPix(data.orderId);
      return { status: status === "unknown" ? "pending" : status };
    } catch (e) {
      console.error("gelacar pix check failed", e instanceof Error ? e.message : e);
      return { status: "pending" };
    }
  });
