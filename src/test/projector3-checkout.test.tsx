import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Route } from "@/routes/projetor3";
import { localCheckoutUrl } from "@/lib/product-price";

vi.mock("@/lib/product-price", async (importOriginal) => {
  const original = await importOriginal<typeof import("@/lib/product-price")>();
  return { ...original, localCheckoutUrl: vi.fn(() => "#local-checkout") };
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

it("sends every Italian projector buy button to the local checkout with the selected quantity", () => {
  const Component = Route.options.component;
  if (!Component) throw new Error("Missing Italian projector component");
  render(<Component />);
  fireEvent.click(screen.getByRole("button", { name: "Aumenta quantità" }));
  const buttons = screen.getAllByRole("button", { name: /ACQUISTA ORA/ });
  expect(buttons).toHaveLength(3);
  for (const button of buttons) fireEvent.click(button);
  expect(localCheckoutUrl).toHaveBeenCalledTimes(3);
  expect(vi.mocked(localCheckoutUrl).mock.calls).toEqual([[2, "EUR"], [2, "EUR"], [2, "EUR"]]);
});