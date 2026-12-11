import { z } from "zod";

export const shippingSchema = z.object({
  phone: z.string().trim().min(7).max(25),
  postalCode: z.string().trim().regex(/^(?:\d{5}|\d{4}-\d{3})$/),
  street: z.string().trim().min(2).max(150),
  number: z.string().trim().min(1).max(20),
  neighborhood: z.string().trim().min(1).max(100),
  city: z.string().trim().min(2).max(100),
  state: z.string().trim().min(2).max(100),
});

export type CheckoutShipping = z.infer<typeof shippingSchema>;

export function withShippingDetails(url: string, name: string, email: string, shipping: CheckoutShipping, currency: "MXN" | "EUR") {
  const target = new URL(url);
  const names = name.trim().split(/\s+/);
  const fields = {
    "checkout[email]": email,
    "checkout[shipping_address][first_name]": names[0] ?? "",
    "checkout[shipping_address][last_name]": names.slice(1).join(" "),
    "checkout[shipping_address][phone]": shipping.phone,
    "checkout[shipping_address][address1]": `${shipping.street} ${shipping.number}`,
    "checkout[shipping_address][address2]": shipping.neighborhood,
    "checkout[shipping_address][city]": shipping.city,
    "checkout[shipping_address][province]": shipping.state,
    "checkout[shipping_address][zip]": shipping.postalCode,
    "checkout[shipping_address][country]": currency === "EUR" ? "Italy" : "Mexico",
  };
  for (const [key, value] of Object.entries(fields)) target.searchParams.set(key, value);
  return target.toString();
}