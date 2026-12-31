import { describe, expect, it } from "vitest";
import { formatBrl, gelacarDiscountPercent, gelacarPixDiscountCents, gelacarPixTotalCents, gelacarQuantity, gelacarSubtotalCents } from "@/lib/product-price";
import { isValidCpf, maskCep, maskCpf, maskPhone } from "@/lib/br-forms";

describe("GelaCar prices", () => {
  it("charges R$ 293,10 for one and R$ 527,58 for two", () => {
    expect(formatBrl(gelacarSubtotalCents(1))).toBe("R$ 293,10");
    expect(formatBrl(gelacarSubtotalCents(2))).toBe("R$ 527,58");
  });
  it("charges every pair at the pair price and an odd unit at the single price", () => {
    expect(gelacarSubtotalCents(3)).toBe(52758 + 29310);
    expect(gelacarSubtotalCents(4)).toBe(2 * 52758);
  });
  it("gives 5% off with Pix: R$ 14,66 off and R$ 278,44 for one unit", () => {
    expect(formatBrl(gelacarPixDiscountCents(1))).toBe("R$ 14,66");
    expect(formatBrl(gelacarPixTotalCents(1))).toBe("R$ 278,44");
  });
  it("shows 41% and 47% off on the offer cards", () => {
    expect(gelacarDiscountPercent(1)).toBe(41);
    expect(gelacarDiscountPercent(2)).toBe(47);
  });
  it("keeps the quantity between 1 and 10", () => {
    expect(gelacarQuantity(0)).toBe(1);
    expect(gelacarQuantity(99)).toBe(10);
    expect(gelacarQuantity(Number.NaN)).toBe(1);
  });
  it("formats thousands in reais", () => {
    expect(formatBrl(263790)).toBe("R$ 2.637,90");
  });
});

describe("Brazilian checkout fields", () => {
  it("accepts a CPF only when its check digits match", () => {
    expect(isValidCpf("529.982.247-25")).toBe(true);
    expect(isValidCpf("529.982.247-26")).toBe(false);
    expect(isValidCpf("111.111.111-11")).toBe(false);
  });
  it("masks CPF, phone and CEP while typing", () => {
    expect(maskCpf("52998224725")).toBe("529.982.247-25");
    expect(maskPhone("11987654321")).toBe("(11) 98765-4321");
    expect(maskCep("01310100")).toBe("01310-100");
  });
});
