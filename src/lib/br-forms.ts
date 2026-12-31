// Brazilian form helpers for the GelaCar checkout: input masks and document checks.
export const onlyDigits = (value: string) => value.replace(/\D/g, "");

export function maskCpf(value: string) {
  const d = onlyDigits(value).slice(0, 11);
  return d.replace(/^(\d{3})(\d)/, "$1.$2").replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3").replace(/\.(\d{3})(\d{1,2})$/, ".$1-$2");
}
export function maskPhone(value: string) {
  const d = onlyDigits(value).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  const split = d.length > 10 ? 7 : 6;
  return d.length <= split ? `(${d.slice(0, 2)}) ${d.slice(2)}` : `(${d.slice(0, 2)}) ${d.slice(2, split)}-${d.slice(split)}`;
}
export function maskCep(value: string) {
  const d = onlyDigits(value).slice(0, 8);
  return d.length > 5 ? `${d.slice(0, 5)}-${d.slice(5)}` : d;
}

export function isValidCpf(value: string) {
  const d = onlyDigits(value);
  if (d.length !== 11 || /^(\d)\1{10}$/.test(d)) return false;
  const digit = (length: number) => {
    let sum = 0;
    for (let i = 0; i < length; i++) sum += Number(d[i]) * (length + 1 - i);
    const rest = (sum * 10) % 11;
    return rest === 10 ? 0 : rest;
  };
  return digit(9) === Number(d[9]) && digit(10) === Number(d[10]);
}
export const isValidPhone = (value: string) => { const n = onlyDigits(value).length; return n === 10 || n === 11; };
export const isValidCep = (value: string) => onlyDigits(value).length === 8;
export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

export type CepAddress = { endereco: string; bairro: string; cidade: string; uf: string };
/** Looks a CEP up in the public ViaCEP service; null when it does not exist or the lookup fails. */
export async function lookupCep(value: string, signal?: AbortSignal): Promise<CepAddress | null> {
  const cep = onlyDigits(value);
  if (cep.length !== 8) return null;
  try {
    const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`, signal ? { signal } : {});
    if (!res.ok) return null;
    const data = (await res.json()) as Record<string, unknown>;
    if (data["erro"]) return null;
    const text = (key: string) => (typeof data[key] === "string" ? (data[key] as string) : "");
    return { endereco: text("logradouro"), bairro: text("bairro"), cidade: text("localidade"), uf: text("uf") };
  } catch { return null; }
}
