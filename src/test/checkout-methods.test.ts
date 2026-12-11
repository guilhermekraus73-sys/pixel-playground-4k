import { describe, expect, it } from "vitest";
import { checkoutMethods, initialCheckoutMethod, requiresLocalDetails } from "@/lib/checkout-methods";

describe("Checkout payment options", () => {
  it("collects card customer and shipping details only at Shopify", () => {
    expect(requiresLocalDetails("card")).toBe(false);
  });

  it("keeps local customer and shipping details for SPEI and bank transfers", () => {
    expect(requiresLocalDetails("spei")).toBe(true);
    expect(requiresLocalDetails("bank")).toBe(true);
  });
  it("offers SPEI pre-selected and card for potes in MXN", () => {
    expect(checkoutMethods("potes", "MXN")).toEqual(["spei", "card"]);
    expect(initialCheckoutMethod("potes", "MXN")).toBe("spei");
  });

  it("keeps SPEI pre-selected for Mexico projectors while retaining their existing card checkout", () => {
    expect(checkoutMethods("proyector", "MXN")).toEqual(["spei", "card"]);
    expect(initialCheckoutMethod("proyector", "MXN")).toBe("spei");
  });

  it("pre-selects the euro bank transfer and keeps the card clickable", () => {
    expect(checkoutMethods("proyector", "EUR")).toEqual(["bank", "card"]);
    expect(initialCheckoutMethod("proyector", "EUR")).toBe("bank");
  });
});