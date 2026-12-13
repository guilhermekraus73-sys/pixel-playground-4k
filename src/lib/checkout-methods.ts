import { isGameProduct, type CheckoutProduct } from "./product-price";

export type CheckoutMethod = "spei" | "card" | "bank";

export function requiresLocalDetails(method: CheckoutMethod): boolean {
  return method !== "card";
}

export function checkoutMethods(product: CheckoutProduct, currency: "MXN" | "EUR"): readonly CheckoutMethod[] {
  if (isGameProduct(product)) return ["spei", "card"];
  if (currency === "EUR") return ["bank", "card"];
  return ["spei", "card"];
}

// The local transfer (SPEI / bank) is always the pre-selected option; the card
// stays available for whoever prefers to click it.
export function initialCheckoutMethod(product: CheckoutProduct, currency: "MXN" | "EUR"): CheckoutMethod {
  return checkoutMethods(product, currency).find((m) => m !== "card") ?? "card";
}