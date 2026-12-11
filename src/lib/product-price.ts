import { withCampaign } from "@/lib/marketing-consent";

export const productPriceCents = 2990;
export const originalPriceCents = 7800;
export const savingsCents = originalPriceCents - productPriceCents;
export const discountPercent = Math.round((savingsCents / originalPriceCents) * 100);
export const installmentCents = [997, 997, 996] as const;

export function productTotalCents(quantity: number) {
  return productPriceCents * quantity;
}

// Italian projector (/projetor3) and its EUR checkout.
export const italianPriceCents = 1200;
export const italianSavingsCents = originalPriceCents - italianPriceCents;
export const italianDiscountPercent = Math.round((italianSavingsCents / originalPriceCents) * 100);
export const italianInstallmentCents = [400, 400, 400] as const;
export function italianTotalCents(quantity: number) {
  return italianPriceCents * quantity;
}

export function formatEuro(cents: number) {
  return `€${(cents / 100).toFixed(2).replace(".", ",")}`;
}
export const projectorCheckoutUrl = (quantity: number) =>
  withCampaign(`https://qqs5hg-h4.myshopify.com/cart/50252930089057:${quantity}?channel=buy_button`);

// Game Retrô Ultra (/)
export const retroPriceCents = 2990;
export const retroOriginalPriceCents = 9990;
export const retroDiscountPercent = Math.round(((retroOriginalPriceCents - retroPriceCents) / retroOriginalPriceCents) * 100);
export function retroTotalCents(quantity: number) {
  return retroPriceCents * quantity;
}
export const retroCheckoutUrl = (quantity: number) =>
  withCampaign(`https://qqs5hg-h4.myshopify.com/cart/50253752172641:${quantity}?channel=buy_button`);

// Proyector México (/projetor4) — MXN
export const mxPriceCents = 19700;
export const mxOriginalPriceCents = 87400;
export const mxSavingsCents = mxOriginalPriceCents - mxPriceCents;
export const mxDiscountPercent = Math.round((mxSavingsCents / mxOriginalPriceCents) * 100);
export const mxInstallmentCents = [6567, 6567, 6566] as const;
export function mxTotalCents(quantity: number) {
  return mxPriceCents * quantity;
}
export function formatMxn(cents: number) {
  return `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MXN`;
}
// Card / Apple Pay / Google Pay for the Mexico offer: Shopify cart item priced in MXN.
export const mxCardCheckoutUrl = (quantity: number) =>
  withCampaign(`https://qqs5hg-h4.myshopify.com/cart/51464397717601:${quantity}?channel=buy_button`);

// Checkout local (/local) — xpag OXXO/SPEI, MXN
export function localCheckoutUrl(quantity: number, currency: "MXN" | "EUR" = "MXN", product: CheckoutProduct = "proyector") {
  const qty = Math.max(1, Math.floor(quantity));
  return withCampaign(`/local?qty=${qty}${currency === "EUR" ? "&currency=EUR" : ""}${product === "potes" ? "&product=potes" : ""}`);
}

// Contenedores herméticos MaxLock 24 piezas (/potes) — MXN only, paid through /local (xpag).
export const potesPriceCents = 19900;
export const potesOriginalPriceCents = 39900;
export const potesDiscountPercent = Math.round(((potesOriginalPriceCents - potesPriceCents) / potesOriginalPriceCents) * 100);

export type CheckoutProduct = "proyector" | "potes";
/** Unit price charged by /local for a product in a currency. */
export function localUnitCents(product: CheckoutProduct, currency: "MXN" | "EUR") {
  if (product === "potes") return potesPriceCents;
  return currency === "EUR" ? italianPriceCents : mxPriceCents;
}
export function localTotalCents(product: CheckoutProduct, currency: "MXN" | "EUR", quantity: number) {
  return localUnitCents(product, currency) * quantity;
}
/** Original (struck) unit price shown in the /local order summary. */
export function localOriginalUnitCents(product: CheckoutProduct, currency: "MXN" | "EUR") {
  if (product === "potes") return potesOriginalPriceCents;
  return currency === "EUR" ? originalPriceCents : mxOriginalPriceCents;
}
