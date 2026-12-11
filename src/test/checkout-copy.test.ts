import { expect, it } from "vitest";
import { checkoutCopy, checkoutLangForCurrency } from "@/lib/checkout-copy";

it("picks Italian for the EUR charge and Spanish for the MXN charge", () => {
  expect(checkoutLangForCurrency("EUR")).toBe("it");
  expect(checkoutLangForCurrency("MXN")).toBe("es");
});

it("shows the EUR checkout in Italian", () => {
  const it = checkoutCopy.it;
  expect(it.step1).toBe("I tuoi dati");
  expect(it.payTitle).toBe("Come vuoi pagare");
  expect(it.methods.bank).toBe("Bonifico bancario · EUR");
  expect(it.methods.card).toBe("Carta · Apple Pay · Google Pay");
  expect(it.summary).toBe("Riepilogo dell'ordine");
  expect(it.product).toBe("Proiettore 4K Gamer X10 Plus");
  expect(it.pay("€24,00")).toBe("🔒 Paga €24,00");
  expect(it.headTitle).toBe("Checkout | Proiettore 4K Gamer");
  expect(it.headDescription).toContain("euro");
});

it("keeps the MXN checkout in Spanish", () => {
  const es = checkoutCopy.es;
  expect(es.step1).toBe("Tus datos");
  expect(es.payTitle).toBe("Cómo quieres pagar");
  expect(es.methods.card).toBe("Tarjeta · Apple Pay · Google Pay");
  expect(es.summary).toBe("Resumen del pedido");
  expect(es.product).toBe("Proyector 4K Gamer X10 Plus");
  expect(es.pay("$394.00 MXN")).toBe("🔒 Pagar $394.00 MXN");
});

it("labels the summary quantity in both checkout languages", () => {
  expect(checkoutCopy.es.quantity).toBe("Cantidad");
  expect(checkoutCopy.es.quantityMore).toBe("Aumentar cantidad");
  expect(checkoutCopy.es.quantityLess).toBe("Reducir cantidad");
  expect(checkoutCopy.it.quantity).toBe("Quantità");
  expect(checkoutCopy.it.quantityMore).toBe("Aumenta quantità");
});

it("leaves no Spanish copy in the Italian checkout", () => {
  const italian = JSON.stringify(checkoutCopy.it);
  for (const spanish of ["Tus datos", "Cómo quieres pagar", "Resumen del pedido", "Pago procesado", "Transferencia bancaria", "Tarjeta"]) {
    expect(italian).not.toContain(spanish);
  }
});
