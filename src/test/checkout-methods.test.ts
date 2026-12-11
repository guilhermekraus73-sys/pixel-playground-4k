import { describe, expect, it } from "vitest";
import { checkoutMethods, initialCheckoutMethod } from "@/lib/checkout-methods";

describe("Checkout payment options", () => {
  it("offers only SPEI for potes in MXN", () => {
    expect(checkoutMethods("potes", "MXN")).toEqual(["spei"]);
    expect(initialCheckoutMethod("potes", "MXN")).toBe("spei");
  });

  it("removes OXXO from Mexico projectors while retaining their existing card checkout", () => {
    expect(checkoutMethods("proyector", "MXN")).toEqual(["spei", "card"]);
    expect(initialCheckoutMethod("proyector", "MXN")).toBe("card");
  });

  it("preserves euro bank transfers and cards", () => {
    expect(checkoutMethods("proyector", "EUR")).toEqual(["bank", "card"]);
    expect(initialCheckoutMethod("proyector", "EUR")).toBe("card");
  });
});