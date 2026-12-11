import { describe, expect, it } from "vitest";
import { checkoutMethods } from "@/lib/checkout-methods";

describe("Checkout payment options", () => {
  it("offers only SPEI for potes in MXN", () => {
    expect(checkoutMethods("potes", "MXN")).toEqual(["spei"]);
  });

  it("removes OXXO from Mexico projectors while retaining their existing card checkout", () => {
    expect(checkoutMethods("proyector", "MXN")).toEqual(["spei", "card"]);
  });

  it("preserves euro bank transfers and cards", () => {
    expect(checkoutMethods("proyector", "EUR")).toEqual(["bank", "card"]);
  });
});