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

// Shared local checkout — product identities preserve each offer.
export function localCheckoutUrl(quantity: number, currency: "MXN" | "EUR" = "MXN", product: CheckoutProduct = "proyector") {
  const qty = Math.max(1, Math.floor(quantity));
  return withCampaign(`/local?qty=${qty}${currency === "EUR" ? "&currency=EUR" : ""}${product !== "proyector" ? `&product=${product}` : ""}`);
}

// Contenedores herméticos MaxLock 24 piezas (/potes) — MXN only, paid through /local (xpag).
export const potesPriceCents = 24900;
export const potesOriginalPriceCents = 39900;
export const potesDiscountPercent = Math.round(((potesOriginalPriceCents - potesPriceCents) / potesOriginalPriceCents) * 100);

export const gameVersions = [
  { product: "game-20", games: "20,000", cents: 25900, cardVariant: "51492209328225" },
  { product: "game-40", games: "40,000", cents: 35900, cardVariant: "51492209360993" },
  { product: "game-80", games: "80,000", cents: 45900, cardVariant: "51492209393761" },
] as const;
export const checkoutProducts = ["proyector", "potes", "retro", "projector-pt", "projector-es", "game-20", "game-40", "game-80"] as const;
export type CheckoutProduct = typeof checkoutProducts[number];
export function isGameProduct(product: CheckoutProduct) {
  return gameVersions.some((version) => version.product === product);
}
export function gameProductName(product: CheckoutProduct) {
  const version = gameVersions.find((value) => value.product === product);
  return version ? `GameStation Pro · ${version.games} juegos` : "GameStation Pro";
}
export function gameCardCheckoutUrl(product: CheckoutProduct, quantity: number) {
  const version = gameVersions.find((value) => value.product === product);
  if (!version) return undefined;
  return withCampaign(`https://qqs5hg-h4.myshopify.com/cart/${version.cardVariant}:${Math.max(1, Math.floor(quantity))}?channel=buy_button`);
}
export function isStandardEuroProduct(product: CheckoutProduct) {
  return product === "retro" || product === "projector-pt" || product === "projector-es";
}
export const potesCardCheckoutUrl = (quantity: number) =>
  withCampaign(`https://qqs5hg-h4.myshopify.com/cart/51468640288865:${quantity}?channel=buy_button`);

export function localCardCheckoutUrl(product: CheckoutProduct, currency: "MXN" | "EUR", quantity: number) {
  if (isGameProduct(product)) return gameCardCheckoutUrl(product, quantity);
  if (product === "potes") return potesCardCheckoutUrl(quantity);
  if (product === "retro") return retroCheckoutUrl(quantity);
  return currency === "EUR" ? projectorCheckoutUrl(quantity) : mxCardCheckoutUrl(quantity);
}
export function checkoutCountry(product: CheckoutProduct, currency: "MXN" | "EUR") {
  if (product === "retro" || product === "projector-pt") return "PT";
  if (product === "projector-es") return "ES";
  return currency === "EUR" ? "IT" : "MX";
}
/** Unit price charged by /local for a product in a currency. */
export function localUnitCents(product: CheckoutProduct, currency: "MXN" | "EUR") {
  const game = gameVersions.find((version) => version.product === product);
  if (game) return game.cents;
  if (product === "retro") return retroPriceCents;
  if (isStandardEuroProduct(product)) return productPriceCents;
  if (product === "potes") return potesPriceCents;
  return currency === "EUR" ? italianPriceCents : mxPriceCents;
}
export function localTotalCents(product: CheckoutProduct, currency: "MXN" | "EUR", quantity: number) {
  return localUnitCents(product, currency) * quantity;
}
/** Original (struck) unit price shown in the /local order summary. */
export function localOriginalUnitCents(product: CheckoutProduct, currency: "MXN" | "EUR") {
  if (isGameProduct(product)) return localUnitCents(product, currency);
  if (product === "retro") return retroOriginalPriceCents;
  if (isStandardEuroProduct(product)) return originalPriceCents;
  if (product === "potes") return potesOriginalPriceCents;
  return currency === "EUR" ? originalPriceCents : mxOriginalPriceCents;
}

// GelaCar (/) — BRL, Pix only, paid through /checkout.
export const gelacarUnitCents = 13990;
export const gelacarPairCents = 20990;
export const gelacarOriginalUnitCents = 32990;
export const gelacarOriginalPairCents = 67990;
export const gelacarPixDiscountPercent = 5;
export const gelacarMaxQuantity = 10;
export function gelacarQuantity(quantity: number) {
  return Number.isFinite(quantity) ? Math.min(gelacarMaxQuantity, Math.max(1, Math.floor(quantity))) : 1;
}
/** Every pair is charged at the pair price; an odd unit is charged at the single price. */
export function gelacarSubtotalCents(quantity: number) {
  const qty = gelacarQuantity(quantity);
  return Math.floor(qty / 2) * gelacarPairCents + (qty % 2) * gelacarUnitCents;
}
export function gelacarOriginalCents(quantity: number) {
  const qty = gelacarQuantity(quantity);
  return Math.floor(qty / 2) * gelacarOriginalPairCents + (qty % 2) * gelacarOriginalUnitCents;
}
export function gelacarPixDiscountCents(quantity: number) {
  return Math.round((gelacarSubtotalCents(quantity) * gelacarPixDiscountPercent) / 100);
}
export function gelacarPixTotalCents(quantity: number) {
  return gelacarSubtotalCents(quantity) - gelacarPixDiscountCents(quantity);
}
/** Discount shown on the offer cards: original price against the Pix total. */
export function gelacarDiscountPercent(quantity: number) {
  const original = gelacarOriginalCents(quantity);
  return Math.floor(((original - gelacarPixTotalCents(quantity)) / original) * 100);
}
export function formatBrl(cents: number) {
  const [whole = "0", decimals = "00"] = (cents / 100).toFixed(2).split(".");
  return `R$ ${whole.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${decimals}`;
}
// AquaClean (/aquaclean) — BRL, Pix through WiinPay, without GelaCar bundle discounts.
export const aquacleanPriceCents = 13990;
export const aquacleanReferencePriceCents = 39990;
export const aquacleanDiscountPercent = Math.round(((aquacleanReferencePriceCents - aquacleanPriceCents) / aquacleanReferencePriceCents) * 100);
export type BrPixProduct = "gelacar" | "aquaclean";
export function brPixSubtotalCents(product: BrPixProduct, quantity: number) {
  return product === "aquaclean" ? aquacleanPriceCents * gelacarQuantity(quantity) : gelacarSubtotalCents(quantity);
}
export function brPixTotalCents(product: BrPixProduct, quantity: number) {
  return product === "aquaclean" ? brPixSubtotalCents(product, quantity) : gelacarPixTotalCents(quantity);
}
export type GelacarCustomization = { lado: string; tipo: string; marca: string; modelo: string; ano: string; cor: string; placa: string };
export function gelacarCheckoutUrl(quantity: number, custom: GelacarCustomization) {
  const query = new URLSearchParams({ qty: String(gelacarQuantity(quantity)), ...custom });
  return withCampaign(`/checkout?${query.toString()}`);
}
