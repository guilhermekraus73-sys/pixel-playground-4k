import { expect, it } from "vitest";
import { shippingSchema, withShippingDetails } from "@/lib/checkout-shipping";

const shipping = { phone: "5512345678", postalCode: "06000", street: "Calle Reforma", number: "25", neighborhood: "Centro", city: "Ciudad de México", state: "Ciudad de México" };

it("requires every shipping field before accepting the address", () => {
  expect(shippingSchema.safeParse(shipping).success).toBe(true);
  for (const field of Object.keys(shipping)) {
    expect(shippingSchema.safeParse({ ...shipping, [field]: "" }).success).toBe(false);
  }
});

it("preserves the full address and cart quantity when continuing to Shopify", () => {
  const result = new URL(withShippingDetails("https://example.com/cart/51464397717601:2?channel=buy_button&utm_source=FB", "Cliente Prueba", "cliente@example.com", shipping, "MXN"));
  expect(result.pathname).toBe("/cart/51464397717601:2");
  expect(result.searchParams.get("utm_source")).toBe("FB");
  expect(result.searchParams.get("checkout[email]")).toBe("cliente@example.com");
  expect(result.searchParams.get("checkout[shipping_address][address1]")).toBe("Calle Reforma 25");
  expect(result.searchParams.get("checkout[shipping_address][address2]")).toBe("Centro");
  expect(result.searchParams.get("checkout[shipping_address][city]")).toBe("Ciudad de México");
  expect(result.searchParams.get("checkout[shipping_address][province]")).toBe("Ciudad de México");
  expect(result.searchParams.get("checkout[shipping_address][zip]")).toBe("06000");
  expect(result.searchParams.get("checkout[shipping_address][phone]")).toBe("5512345678");
  expect(result.searchParams.get("checkout[shipping_address][country]")).toBe("Mexico");
});