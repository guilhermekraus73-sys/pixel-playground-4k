import { describe, expect, it } from "vitest";
import { productPriceCents, productTotalCents, installmentCents, retroPriceCents, retroTotalCents } from "@/lib/product-price";

describe("Projector price", () => {
  it("charges €29.90 per projector", () => {
    expect(productPriceCents).toBe(2990);
    expect(productTotalCents(1)).toBe(2990);
    expect(productTotalCents(2)).toBe(5980);
  });

  it("splits the €29.90 total without losing cents", () => {
    expect(installmentCents).toEqual([997, 997, 996]);
    expect(installmentCents.reduce((total, cents) => total + cents, 0)).toBe(2990);
  });
});

describe("Game Retrô Ultra price", () => {
  it("charges €29.90 per console", () => {
    expect(retroPriceCents).toBe(2990);
    expect(retroTotalCents(1)).toBe(2990);
    expect(retroTotalCents(2)).toBe(5980);
  });
});
import { mxPriceCents, mxTotalCents, mxInstallmentCents } from "@/lib/product-price";
describe("Mexico projector price", () => {
  it("charges MX$334.98 per projector", () => {
    expect(mxPriceCents).toBe(33498);
    expect(mxTotalCents(2)).toBe(66996);
    expect(mxInstallmentCents.reduce((t, c) => t + c, 0)).toBe(33498);
  });
});
