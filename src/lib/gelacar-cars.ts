import catalog from "./gelacar-cars.json";
import type { GelacarCustomization } from "./product-price";

// Finite catalog imported from the supplied Forte Prime reference.
const cars: Record<string, Record<string, string[]>> = catalog;
export function gelacarBrands(type: string) {
  return Object.keys(cars[type] ?? {}).sort((a, b) => a.localeCompare(b, "pt-BR"));
}
export function gelacarModels(type: string, brand: string) {
  return [...(cars[type]?.[brand] ?? [])].sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }));
}
export function updateGelacarCar(custom: GelacarCustomization, key: keyof GelacarCustomization, value: string): GelacarCustomization {
  if (custom[key] === value) return custom;
  if (key === "tipo") return { ...custom, tipo: value, marca: "", modelo: "" };
  if (key === "marca") return { ...custom, marca: value, modelo: "" };
  return { ...custom, [key]: value };
}