export const productPriceCents = 2990;
export const originalPriceCents = 7800;
export const savingsCents = originalPriceCents - productPriceCents;
export const discountPercent = Math.round((savingsCents / originalPriceCents) * 100);
export const installmentCents = [997, 997, 996] as const;

export function productTotalCents(quantity: number) {
  return productPriceCents * quantity;
}

export function formatEuro(cents: number) {
  return `€${(cents / 100).toFixed(2).replace(".", ",")}`;
}
// Game Retrô Ultra (/retro)
export const retroPriceCents = 3990;
export const retroOriginalPriceCents = 9990;
export const retroDiscountPercent = Math.round(((retroOriginalPriceCents - retroPriceCents) / retroOriginalPriceCents) * 100);
export function retroTotalCents(quantity: number) {
  return retroPriceCents * quantity;
}
