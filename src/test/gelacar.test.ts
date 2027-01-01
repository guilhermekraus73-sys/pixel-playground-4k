import { describe, expect, it } from "vitest";
import { formatBrl, gelacarDiscountPercent, gelacarPixDiscountCents, gelacarPixTotalCents, gelacarQuantity, gelacarSubtotalCents } from "@/lib/product-price";
import { isValidCpf, maskCep, maskCpf, maskPhone } from "@/lib/br-forms";
import { gelacarBrands, gelacarModels, gelacarYears, updateGelacarCar } from "@/lib/gelacar-cars";
import type { GelacarCustomization } from "@/lib/product-price";

describe("GelaCar car selection", () => {
  it("offers years from the current year down to 1990", () => {
    const years = gelacarYears(2027);
    expect(years[0]).toBe("2027");
    expect(years.at(-1)).toBe("1990");
    expect(years).toHaveLength(38);
    expect(years).not.toContain("2028");
  });
  const selected: GelacarCustomization = { lado: "Frente", tipo: "SUV", marca: "BYD", modelo: "Atto 3", ano: "2023", cor: "Branco", placa: "JOAO" };
  it("offers the reference brands and their own models", () => {
    expect(gelacarBrands("SUV")).toContain("BYD");
    expect(gelacarModels("SUV", "BYD")).toContain("Atto 3");
    expect(gelacarModels("SUV", "BMW")).toContain("iX1");
    expect(gelacarModels("SUV", "BYD")).not.toContain("iX1");
    expect(gelacarModels("Picape", "Toyota")).toContain("Hilux");
  });
  it("clears the old model when choosing another brand", () => {
    expect(updateGelacarCar(selected, "marca", "BMW")).toEqual({ ...selected, marca: "BMW", modelo: "" });
  });
  it("lists the BMW SUV models in the same order as the reference picker", () => {
    expect(gelacarModels("SUV", "BMW")).toEqual([
      "iX", "iX1", "iX3", "X1", "X1 antiga", "X1 nova", "X2", "X3", "X3 antiga", "X3 nova", "X4", "X5", "X6", "X7",
    ]);
  });
  it("clears brand and model when choosing another car type", () => {
    expect(updateGelacarCar(selected, "tipo", "Picape")).toEqual({ ...selected, tipo: "Picape", marca: "", modelo: "" });
    expect(updateGelacarCar(selected, "tipo", "SUV")).toEqual(selected);
  });
});

describe("GelaCar prices", () => {
  it("charges R$ 199,90 for one and R$ 329,90 for two", () => {
    expect(formatBrl(gelacarSubtotalCents(1))).toBe("R$ 199,90");
    expect(formatBrl(gelacarSubtotalCents(2))).toBe("R$ 329,90");
  });
  it("charges every pair at the pair price and an odd unit at the single price", () => {
    expect(gelacarSubtotalCents(3)).toBe(32990 + 19990);
    expect(gelacarSubtotalCents(4)).toBe(2 * 32990);
  });
  it("gives 5% off with Pix on both new bundle prices", () => {
    expect(formatBrl(gelacarPixDiscountCents(1))).toBe("R$ 10,00");
    expect(formatBrl(gelacarPixTotalCents(1))).toBe("R$ 189,90");
    expect(formatBrl(gelacarPixTotalCents(2))).toBe("R$ 313,40");
  });
  it("updates the offer discounts for the new prices", () => {
    expect(gelacarDiscountPercent(1)).toBe(60);
    expect(gelacarDiscountPercent(2)).toBe(67);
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

import { pixStatus, readWiinpayPayment, wiinpayNoticeClaimsPaid } from "@/lib/wiinpay";
import { gelacarOrderSchema } from "@/lib/gelacar-order";

describe("GelaCar Pix via WiinPay", () => {
  const lookup = (status: string, total: number) => readWiinpayPayment({ data: { payment: { status, total, value: total - 5 } } });
  it("counts an order as paid only when WiinPay says paid and the amount covers it", () => {
    expect(pixStatus(lookup("paid", 189.9), 18990)).toBe("paid");
    expect(pixStatus(lookup("PAID", 100), 18990)).toBe("pending");
    expect(pixStatus(lookup("pending", 189.9), 18990)).toBe("pending");
    expect(pixStatus(readWiinpayPayment({ data: { payment: { status: "PAID" } } }), 18990)).toBe("pending");
    expect(pixStatus(lookup("EXPIRED", 189.9), 18990)).toBe("expired");
  });
  it("reads a paid claim from a notice only as a retry hint", () => {
    expect(wiinpayNoticeClaimsPaid({ data: { status: "PAID" } })).toBe(true);
    expect(wiinpayNoticeClaimsPaid({ status: "pending" })).toBe(false);
  });
  it("rejects an order with an invalid CPF and never accepts an amount from the browser", () => {
    const order = { qty: 1, nome: "Maria Cruz", email: "maria@gmail.com", cpf: "529.982.247-25", celular: "(11) 98888-7777", cep: "01310-100", endereco: "Avenida Paulista", numero: "100", complemento: "", bairro: "Bela Vista", cidade: "São Paulo", uf: "SP", custom: {} };
    expect(gelacarOrderSchema.safeParse(order).success).toBe(true);
    expect(gelacarOrderSchema.safeParse({ ...order, cpf: "111.111.111-11" }).success).toBe(false);
    expect("cents" in gelacarOrderSchema.parse({ ...order, cents: 1 })).toBe(false);
  });
});
