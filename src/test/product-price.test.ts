import { describe, expect, it } from "vitest";
import { productPriceCents, productTotalCents, installmentCents, retroPriceCents, retroTotalCents, italianPriceCents, italianTotalCents, italianInstallmentCents } from "@/lib/product-price";

it("charges €12 per Italian projector without changing other euro offers", () => {
  expect(italianPriceCents).toBe(1200);
  expect(italianTotalCents(1)).toBe(1200);
  expect(italianTotalCents(2)).toBe(2400);
  expect(italianInstallmentCents).toEqual([400, 400, 400]);
  expect(productPriceCents).toBe(2990);
  expect(retroPriceCents).toBe(2990);
});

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
import { mxPriceCents, mxTotalCents, mxInstallmentCents, localCheckoutUrl } from "@/lib/product-price";
describe("Mexico projector price", () => {
  it("charges MX$197.00 per projector", () => {
    expect(mxPriceCents).toBe(19700);
    expect(mxTotalCents(1)).toBe(19700);
    expect(mxTotalCents(2)).toBe(39400);
    expect(mxInstallmentCents).toEqual([6567, 6567, 6566]);
    expect(mxInstallmentCents.reduce((t, c) => t + c, 0)).toBe(19700);
  });
});

describe("Mexico checkout route", () => {
  it("keeps Italian checkout in EUR without changing the Mexican default", () => {
    expect(localCheckoutUrl(2, "EUR")).toMatch(/\/local\?qty=2&currency=EUR$/);
    expect(localCheckoutUrl(2)).toMatch(/\/local\?qty=2$/);
  });
  it("sends the projector4 buy button to the /local checkout with the quantity", () => {
    expect(localCheckoutUrl(1)).toMatch(/\/local\?qty=1$/);
    expect(localCheckoutUrl(2)).toMatch(/\/local\?qty=2$/);
    expect(localCheckoutUrl(0)).toMatch(/\/local\?qty=1$/);
  });
});

import { mxCardCheckoutUrl, projectorCheckoutUrl } from "@/lib/product-price";
describe("Mexico card checkout link", () => {
  it("uses the MXN Shopify cart item with the chosen quantity", () => {
    expect(mxCardCheckoutUrl(1)).toContain("/cart/51464397717601:1?channel=buy_button");
    expect(mxCardCheckoutUrl(3)).toContain("/cart/51464397717601:3?channel=buy_button");
  });
  it("does not reuse the euro projector cart item", () => {
    expect(mxCardCheckoutUrl(2)).not.toContain("50252930089057");
    expect(projectorCheckoutUrl(2)).toContain("50252930089057:2");
  });
});

import { localTotalCents, localUnitCents, localOriginalUnitCents, mxPriceCents as mxProjector } from "@/lib/product-price";
it("charges MXN 249 per 24-piece MaxLock kit at /local without changing the projector", () => {
  expect(localUnitCents("potes", "MXN")).toBe(24900);
  expect(localTotalCents("potes", "MXN", 1)).toBe(24900);
  expect(localTotalCents("potes", "MXN", 2)).toBe(49800);
  expect(localUnitCents("proyector", "MXN")).toBe(mxProjector);
});

it("shows the struck original price of the product being charged at /local", () => {
  expect(localOriginalUnitCents("potes", "MXN")).toBe(39900);
  expect(localOriginalUnitCents("proyector", "MXN")).toBe(87400);
  expect(localOriginalUnitCents("proyector", "EUR")).toBe(7800);
});
