import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { startXpagCharge } from "@/lib/xpag.functions";
import { formatEuro, formatMxn, mxPriceCents, mxTotalCents, productPriceCents, productTotalCents, projectorCheckoutUrl } from "@/lib/product-price";

const IMG = "https://mimolar.online/cdn/shop/files/imagem-do-whatsapp-de-2024-09-17-as-11-36-50_0045c032-ae0d2183240e62c4df17265848858515-640-0_1024x.webp?v=1793143238";

export const Route = createFileRoute("/local")({
  validateSearch: (search: Record<string, unknown>) => {
    const q = Number(search["qty"]);
    return { qty: Number.isFinite(q) && q >= 1 ? Math.floor(q) : 1, currency: search["currency"] === "EUR" ? "EUR" as const : "MXN" as const };
  },
  head: () => ({ meta: [
    { title: "Checkout | Proyector 4K Gamer" },
    { name: "description", content: "Completa tu pedido del Proyector 4K Gamer con transferencia bancaria o tarjeta en la moneda de tu compra." },
    { property: "og:title", content: "Checkout | Proyector 4K Gamer" },
    { property: "og:description", content: "Completa tu pedido del Proyector 4K Gamer en euros o pesos mexicanos." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "noindex" },
  ] }),
  component: Checkout,
});

type Method = "oxxo" | "spei" | "card" | "bank";

function readTracking() {
  const out: Record<string, string> = {};
  try { Object.assign(out, JSON.parse(sessionStorage.getItem("hiper-campaign-v1") || "{}")); } catch { /* no stored campaign */ }
  new URLSearchParams(window.location.search).forEach((v, k) => { if (k !== "qty" && k !== "currency") out[k] = v.slice(0, 500); });
  return out;
}

function CardLogo({ small }: { small?: boolean }) {
  return <span className={`font-black ${small ? "text-xs" : "text-2xl"}`}>💳</span>;
}
function OxxoLogo({ small }: { small?: boolean }) {
  return <span className={`inline-block rounded border-2 border-yellow-400 bg-red-600 font-black text-white ${small ? "px-2 text-[10px]" : "px-5 py-1 text-xl"}`}>OXXO</span>;
}
function SpeiLogo({ small }: { small?: boolean }) {
  return <span className={`font-black tracking-wider ${small ? "text-xs" : "text-2xl"}`}><span className="text-blue-900">SP</span><span className="text-yellow-400">E</span><span className="text-blue-900">I</span></span>;
}

function Step({ n, label, state }: { n: number; label: string; state: "done" | "active" | "todo" }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`flex h-8 w-8 items-center justify-center rounded-full border text-sm font-bold ${state === "active" ? "border-gray-900 bg-gray-900 text-white" : state === "done" ? "border-green-300 bg-green-50 text-green-700" : "border-gray-200 bg-white text-gray-500"}`}>{state === "done" ? "✓" : n}</span>
      <span className={`text-sm font-semibold sm:text-base ${state === "todo" ? "text-gray-500 font-normal" : "text-gray-900"}`}>{label}</span>
    </div>
  );
}

function Checkout() {
  const { qty, currency } = Route.useSearch();
  const euro = currency === "EUR";
  const format = euro ? formatEuro : formatMxn;
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [method, setMethod] = useState<Method>(euro ? "bank" : "oxxo");
  const charge = useServerFn(startXpagCharge);
  const pay = useMutation({ mutationFn: charge, onSuccess: (r) => { if (r.ok) setStep(3); } });
  const result = pay.data;
  const total = format(euro ? productTotalCents(qty) : mxTotalCents(qty));
  const st = (n: number) => (step > n ? "done" : step === n ? "active" : "todo");
  const input = "w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 outline-none focus:border-gray-900";

  return (
    <div lang="es" className="min-h-screen bg-gray-100 px-4 py-8 font-sans text-gray-900">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-center gap-2 sm:gap-4">
          <Step n={1} label="Tus datos" state={st(1)} /><div className="h-px w-6 bg-gray-300 sm:w-24" />
          <Step n={2} label="Pago" state={st(2)} /><div className="h-px w-6 bg-gray-300 sm:w-24" />
          <Step n={3} label="Confirmación" state={st(3)} />
        </div>

        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_380px]">
          <div className="order-2 rounded-3xl bg-white p-6 shadow-sm sm:p-10 md:order-1">
            {step === 1 && (
              <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h1 className="text-3xl font-extrabold">Tus datos</h1>
                  <p className="text-sm text-gray-500">Los usamos para generar el cobro y enviar el comprobante.</p>
                </div>
                <label className="block"><span className="mb-2 block font-bold">Nombre completo <span className="text-red-500">*</span></span>
                  <input required minLength={3} value={name} onChange={(e) => setName(e.target.value)} placeholder="Como aparece en tu documento" className={input} /></label>
                <label className="block"><span className="mb-2 block font-bold">Correo electrónico <span className="text-red-500">*</span></span>
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@ejemplo.com" className={input} /></label>
                <p className="-mt-3 text-sm text-gray-500">El comprobante de la compra llega a este correo.</p>
                <button className="w-full rounded-2xl bg-gray-900 py-4 text-lg font-bold text-white">Continuar al pago →</button>
              </form>
            )}
            {step === 2 && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h1 className="text-2xl font-extrabold">Cómo quieres pagar</h1>
                  <button onClick={() => setStep(1)} className="rounded-xl bg-gray-900 px-4 py-2 text-sm text-gray-300">‹ Volver a tus datos</button>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {(euro ? ["bank", "card"] as const : ["oxxo", "spei", "card"] as const).map((m) => (
                    <button key={m} onClick={() => setMethod(m)} className={`relative flex flex-col items-center gap-3 rounded-2xl border p-6 ${method === m ? "border-2 border-gray-900 bg-white" : "border-gray-200 bg-gray-50"}`}>
                      {method === m && <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-xs text-white">✓</span>}
                      {m === "oxxo" ? <OxxoLogo /> : m === "spei" ? <SpeiLogo /> : m === "bank" ? <span className="text-2xl" aria-hidden="true">🏦</span> : <CardLogo />}
                      <span className="text-center font-bold">{m === "card" ? "Tarjeta · Apple Pay · Google Pay" : m === "bank" ? "Transferencia bancaria · EUR" : m.toUpperCase()}</span>
                      <span className="text-sm text-gray-500">{total}</span>
                    </button>
                  ))}
                </div>
                <p className="rounded-xl bg-gray-100 p-4 text-sm text-gray-600">ⓘ {method === "card" ? "Pagarás con tarjeta de crédito o débito, Apple Pay o Google Pay en nuestra página de pago segura." : method === "bank" ? "Recibirás un IBAN para pagar en euros por transferencia bancaria." : method === "oxxo" ? "Verás un código de barras para pagar en efectivo en cualquier tienda OXXO." : "Recibirás una CLABE para pagar por transferencia SPEI desde tu banco."}</p>
                {result && !result.ok && <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{result.error}</p>}
                {pay.isError && <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">No pudimos conectar con el pago. Inténtalo de nuevo.</p>}
                <button disabled={pay.isPending} onClick={() => method === "card" ? window.location.assign(projectorCheckoutUrl(qty)) : pay.mutate({ data: { method: euro ? "BANK_TRANSFER" : method === "oxxo" ? "OXXO" : "SPEI", currency, name, email, qty, tracking: readTracking() } })} className="w-full rounded-2xl bg-gray-900 py-4 font-bold text-white disabled:opacity-60">{pay.isPending ? "Generando pago…" : `🔒 Pagar ${total}`}</button>
              </div>
            )}
            {step === 3 && result?.ok && (
              <div className="space-y-5 text-center">
                <h1 className="text-2xl font-extrabold">¡Casi listo, {name.split(" ")[0]}!</h1>
                {result.method === "BANK_TRANSFER" ? (
                  <>
                    <p className="text-gray-600">Transfiere exactamente <b>{formatEuro(Math.round(result.amount * 100))}</b> a este IBAN.</p>
                    <p className="break-all rounded-2xl bg-gray-100 p-4 font-mono text-xl font-bold">{result.iban}</p>
                    <button onClick={() => navigator.clipboard.writeText(result.iban)} className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold">Copiar IBAN</button>
                    <div className="space-y-1 break-words text-sm text-gray-600"><p>BIC/SWIFT: <b>{result.bic}</b></p><p>Banco: <b>{result.bankName}</b></p><p>Beneficiario: <b>{result.beneficiary}</b></p><p>Referencia: <b>{result.reference}</b></p></div>
                  </>
                ) : result.method === "OXXO" ? (
                  <>
                    <p className="text-gray-600">Paga <b>{formatMxn(Math.round(result.amount * 100))}</b> en efectivo en cualquier tienda OXXO con esta referencia. Vale por 12 días.</p>
                    <p className="rounded-2xl bg-gray-100 p-4 font-mono text-2xl font-bold tracking-widest">{result.reference}</p>
                    {result.barcode && <img src={result.barcode} alt="Código de barras OXXO" className="mx-auto max-h-28 object-contain" />}
                  </>
                ) : (
                  <>
                    <p className="text-gray-600">Transfiere exactamente <b>{formatMxn(Math.round(result.amount * 100))}</b> por SPEI desde tu banco a esta CLABE. Vale por 24 horas.</p>
                    <p className="rounded-2xl bg-gray-100 p-4 font-mono text-2xl font-bold tracking-widest">{result.clabe}</p>
                    <button onClick={() => navigator.clipboard.writeText(result.clabe)} className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold">Copiar CLABE</button>
                    <div className="text-sm text-gray-600">{result.bankName && <p>Banco: <b>{result.bankName}</b></p>}{result.beneficiary && <p>Beneficiario: <b>{result.beneficiary}</b></p>}{result.reference && <p>Referencia: <b>{result.reference}</b></p>}</div>
                  </>
                )}
                <p className="text-sm text-gray-500">Te enviaremos la confirmación a <b>{email}</b> cuando recibamos el pago.</p>
              </div>
            )}
          </div>

            <aside className="order-1 h-fit rounded-3xl bg-white p-6 shadow-sm md:order-2">
              <div className="flex items-center justify-between"><h2 className="text-lg font-bold">Resumen del pedido</h2><span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">🔒 Conexión segura</span></div>
              <div className="mt-4 flex items-center gap-3 border-b border-gray-200 pb-4">
                <img src={IMG} alt="" className="h-14 w-14 rounded-xl border object-contain" />
                <div className="flex-1"><p className="font-bold">Proyector 4K Gamer X10 Plus</p><p className="text-sm text-gray-500">{qty} × {format(euro ? productPriceCents : mxPriceCents)}</p></div>
              </div>
              <div className="flex justify-between border-b border-dashed border-gray-200 py-4 text-gray-600"><span>Subtotal</span><b className="text-gray-900">{total}</b></div>
              <div className="flex items-end justify-between pt-4"><span className="font-bold">Total</span><span className="text-2xl font-extrabold">{total}</span></div>
              <p className="mt-1 text-sm text-gray-500">{method === "card" ? "TARJETA" : method === "bank" ? "TRANSFERENCIA" : method.toUpperCase()} · {currency}</p>
              <div className="mt-4 flex items-center gap-3 border-t border-gray-200 pt-4 text-xs font-semibold text-gray-500">ACEPTAMOS {euro ? <span>IBAN</span> : <><OxxoLogo small /><SpeiLogo small /></>} <CardLogo small /></div>
            </aside>
        </div>
        <p className="mt-8 text-center text-sm text-gray-500">Pago procesado por <b className="italic text-gray-900">xpag</b></p>
      </div>
    </div>
  );
}
