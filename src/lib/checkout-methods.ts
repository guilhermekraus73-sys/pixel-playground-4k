import type { CheckoutProduct } from "./product-price";

export type CheckoutMethod = "spei" | "card" | "bank";

export function requiresLocalDetails(method: CheckoutMethod): boolean {
  return method !== "card";
}

export function checkoutMethods(product: CheckoutProduct, currency: "MXN" | "EUR"): readonly CheckoutMethod[] {
  if (currency === "EUR") return ["bank", "card"];
  return product === "potes" ? ["spei"] : ["spei", "card"];
}

export function initialCheckoutMethod(product: CheckoutProduct, currency: "MXN" | "EUR"): CheckoutMethod {
  return checkoutMethods(product, currency).includes("card") ? "card" : "spei";
}