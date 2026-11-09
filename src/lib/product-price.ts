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