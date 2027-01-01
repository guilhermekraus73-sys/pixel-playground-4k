// Browser-safe shape of a GelaCar Pix order; the amount is never part of it (the server prices it).
import { z } from "zod";
import { isValidCep, isValidCpf, isValidEmail, isValidPhone } from "./br-forms";
import { gelacarMaxQuantity } from "./product-price";
import type { PixStatus } from "./wiinpay";

const custom = z.string().trim().max(40).optional();
export const gelacarOrderSchema = z.object({
  product: z.enum(["gelacar", "aquaclean"]).default("gelacar"),
  qty: z.number().int().min(1).max(gelacarMaxQuantity),
  nome: z.string().trim().min(3).max(120),
  email: z.string().trim().toLowerCase().max(200).refine(isValidEmail),
  cpf: z.string().max(20).refine(isValidCpf),
  celular: z.string().max(20).refine(isValidPhone),
  cep: z.string().max(10).refine(isValidCep),
  endereco: z.string().trim().min(3).max(200),
  numero: z.string().trim().min(1).max(20),
  complemento: z.string().trim().max(100),
  bairro: z.string().trim().min(1).max(100),
  cidade: z.string().trim().min(2).max(100),
  uf: z.string().regex(/^[A-Za-z]{2}$/),
  custom: z.object({ lado: custom, tipo: custom, marca: custom, modelo: custom, ano: custom, cor: custom, placa: custom }),
  tracking: z.record(z.string().max(40), z.string().max(500)).optional(),
});
export type GelacarOrderInput = z.infer<typeof gelacarOrderSchema>;
export type GelacarPixCharge = { orderId: string; pixCode: string; cents: number };
export type GelacarPixResult = { ok: true; charge: GelacarPixCharge } | { ok: false; error: string };
export type GelacarPixCheck = { status: PixStatus };
/** Unguessable order code: it is what lets the buyer's page and the payment notice look an order up. */
export const gelacarOrderIdPattern = /^(GELA|AQUA)-[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
