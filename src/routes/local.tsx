import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { startXpagCharge } from "@/lib/xpag.functions";
import { formatEuro, formatMxn, localUnitCents, localTotalCents, projectorCheckoutUrl, mxCardCheckoutUrl } from "@/lib/product-price";
import potesImg from "@/assets/potes-kit-24.png.asset.json";
import { checkoutCopy, checkoutLangForCurrency } from "@/lib/checkout-copy";

const IMG = "https://mimolar.online/cdn/shop/files/imagem-do-whatsapp-de-2024-09-17-as-11-36-50_0045c032-ae0d2183240e62c4df17265848858515-640-0_1024x.webp?v=1793143238";

export const Route = createFileRoute("/local")({
  validateSearch: (search: Record<string, unknown>) => {
    const q = Number(search["qty"]);
    return { qty: Number.isFinite(q) && q >= 1 ? Math.floor(q) : 1, product: search["product"] === "potes" ? "potes" as const : "proyector" as const,
      currency: search["currency"] === "EUR" && search["product"] !== "potes" ? "EUR" as const : "MXN" as const };
  },
  head: ({ match }) => {
    const copy = checkoutCopy[checkoutLangForCurrency(match.search["currency"])];
    return { meta: [
      { title: copy.headTitle },
      { name: "description", content: copy.headDescription },
      { property: "og:title", content: copy.headTitle },
      { property: "og:description", content: copy.headDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ] };
  },
  component: Checkout,
});

type Method = "oxxo" | "spei" | "card" | "bank";

function readTracking() {
  const out: Record<string, string> = {};
  try { Object.assign(out, JSON.parse(sessionStorage.getItem("hiper-campaign-v1") || "{}")); } catch { /* no stored campaign */ }
  new URLSearchParams(window.location.search).forEach((v, k) => { if (k !== "qty" && k !== "currency" && k !== "product") out[k] = v.slice(0, 500); });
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

// The European Union flag as a disc: 12 upright five-pointed stars in a ring.
function EuFlag({ className }: { className?: string }) {
  const cx = 50, cy = 50, ring = 30, outer = 7.5, inner = outer * 0.382;
  const stars = Array.from({ length: 12 }, (_, i) => {
    const a = (Math.PI / 6) * i - Math.PI / 2;
    const sx = cx + ring * Math.cos(a);
    const sy = cy + ring * Math.sin(a);
    const points = Array.from({ length: 10 }, (_, j) => {
      const r = j % 2 === 0 ? outer : inner;
      const ang = (Math.PI / 5) * j - Math.PI / 2;
      return `${(sx + r * Math.cos(ang)).toFixed(2)},${(sy + r * Math.sin(ang)).toFixed(2)}`;
    }).join(" ");
    return <polygon key={i} points={points} fill="#FFCC00" />;
  });
  return (
    <svg viewBox="0 0 100 100" className={className} role="img" aria-label="European Union flag">
      <circle cx="50" cy="50" r="50" fill="#003399" />
      {stars}
    </svg>
  );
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
  const { qty, currency, product } = Route.useSearch();
  const potes = product === "potes";
  const euro = currency === "EUR";
  const lang = checkoutLangForCurrency(currency);
  const c = checkoutCopy[lang];
  const format = euro ? formatEuro : formatMxn;
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [method, setMethod] = useState<Method>(euro ? "bank" : "oxxo");
  const charge = useServerFn(startXpagCharge);
  const pay = useMutation({ mutationFn: charge, onSuccess: (r) => { if (r.ok) setStep(3); } });
  const result = pay.data;
  const total = format(localTotalCents(product, currency, qty));
  const st = (n: number) => (step > n ? "done" : step === n ? "active" : "todo");
  const input = "w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3.5 outline-none focus:border-gray-900";

  return (
    <div lang={lang} className="min-h-screen bg-gray-100 px-4 py-8 font-sans text-gray-900">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-center gap-2 sm:gap-4">
          <Step n={1} label={c.step1} state={st(1)} /><div className="h-px w-6 bg-gray-300 sm:w-24" />
          <Step n={2} label={c.step2} state={st(2)} /><div className="h-px w-6 bg-gray-300 sm:w-24" />
          <Step n={3} label={c.step3} state={st(3)} />
        </div>

        <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_380px]">
          <div className="order-2 rounded-3xl bg-white p-6 shadow-sm sm:p-10 md:order-1">
            {step === 1 && (
              <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h1 className="text-3xl font-extrabold">{c.title1}</h1>
                  <p className="text-sm text-gray-500">{c.subtitle1}</p>
                </div>
                <label className="block"><span className="mb-2 block font-bold">{c.nameLabel} <span className="text-red-500">*</span></span>
                  <input required minLength={3} value={name} onChange={(e) => setName(e.target.value)} placeholder={c.namePlaceholder} className={input} /></label>
                <label className="block"><span className="mb-2 block font-bold">{c.emailLabel} <span className="text-red-500">*</span></span>
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={c.emailPlaceholder} className={input} /></label>
                <p className="-mt-3 text-sm text-gray-500">{c.emailNote}</p>
                <button className="w-full rounded-2xl bg-gray-900 py-4 text-lg font-bold text-white">{c.continueToPay}</button>
              </form>
            )}
            {step === 2 && (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h1 className="text-2xl font-extrabold">{c.payTitle}</h1>
                  <button onClick={() => setStep(1)} className="rounded-xl bg-gray-900 px-4 py-2 text-sm text-gray-300">{c.back}</button>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {(euro ? ["bank", "card"] as const : potes ? ["oxxo", "spei"] as const : ["oxxo", "spei", "card"] as const).map((m) => (
                    <button key={m} onClick={() => setMethod(m)} className={`relative flex flex-col items-center gap-3 rounded-2xl border p-6 ${method === m ? "border-2 border-gray-900 bg-white" : "border-gray-200 bg-gray-50"}`}>
                      {method === m && <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-gray-900 text-xs text-white">✓</span>}
                      {m === "oxxo" ? <OxxoLogo /> : m === "spei" ? <SpeiLogo /> : m === "bank" ? <EuFlag className="h-12 w-12" /> : <CardLogo />}
                      <span className="text-center font-bold">{m === "card" ? c.methods.card : m === "bank" ? c.methods.bank : m.toUpperCase()}</span>
                      <span className="text-sm text-gray-500">{total}</span>
                    </button>
                  ))}
                </div>
                <p className="rounded-xl bg-gray-100 p-4 text-sm text-gray-600">ⓘ {c.methodNotes[method]}</p>
                {result && !result.ok && <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{result.error}</p>}
                {pay.isError && <p className="rounded-xl bg-red-50 p-4 text-sm text-red-700">{c.payError}</p>}
                <button disabled={pay.isPending} onClick={() => method === "card" ? window.location.assign(euro ? projectorCheckoutUrl(qty) : mxCardCheckoutUrl(qty)) : pay.mutate({ data: { method: euro ? "BANK_TRANSFER" : method === "oxxo" ? "OXXO" : "SPEI", currency, product, name, email, qty, tracking: readTracking() } })} className="w-full rounded-2xl bg-gray-900 py-4 font-bold text-white disabled:opacity-60">{pay.isPending ? c.generating : c.pay(total)}</button>
              </div>
            )}
            {step === 3 && result?.ok && (
              <div className="space-y-5 text-center">
                <h1 className="text-2xl font-extrabold">{c.almost(name.split(" ")[0] ?? "")}</h1>
                {result.method === "BANK_TRANSFER" ? (
                  <>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50"><EuFlag className="h-12 w-12" /></div>
                    <p className="text-gray-600">{c.bankNote.before}<b>{formatEuro(Math.round(result.amount * 100))}</b>{c.bankNote.after}</p>
                    <p className="break-all rounded-2xl bg-gray-100 p-4 font-mono text-xl font-bold">{result.iban}</p>
                    <button onClick={() => navigator.clipboard.writeText(result.iban)} className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold">{c.copyIban}</button>
                    <div className="space-y-1 break-words text-sm text-gray-600"><p>BIC/SWIFT: <b>{result.bic}</b></p><p>{c.bank}: <b>{result.bankName}</b></p><p>{c.beneficiary}: <b>{result.beneficiary}</b></p><p>{c.reference}: <b>{result.reference}</b></p></div>
                  </>
                ) : result.method === "OXXO" ? (
                  <>
                    <p className="text-gray-600">{c.oxxoNote.before}<b>{formatMxn(Math.round(result.amount * 100))}</b>{c.oxxoNote.after}</p>
                    <p className="rounded-2xl bg-gray-100 p-4 font-mono text-2xl font-bold tracking-widest">{result.reference}</p>
                    {result.barcode && <img src={result.barcode} alt={c.oxxoBarcode} className="mx-auto max-h-28 object-contain" />}
                  </>
                ) : (
                  <>
                    <p className="text-gray-600">{c.speiNote.before}<b>{formatMxn(Math.round(result.amount * 100))}</b>{c.speiNote.after}</p>
                    <p className="rounded-2xl bg-gray-100 p-4 font-mono text-2xl font-bold tracking-widest">{result.clabe}</p>
                    <button onClick={() => navigator.clipboard.writeText(result.clabe)} className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold">{c.copyClabe}</button>
                    <div className="text-sm text-gray-600">{result.bankName && <p>{c.bank}: <b>{result.bankName}</b></p>}{result.beneficiary && <p>{c.beneficiary}: <b>{result.beneficiary}</b></p>}{result.reference && <p>{c.reference}: <b>{result.reference}</b></p>}</div>
                  </>
                )}
                <p className="text-sm text-gray-500">{c.confirmNote.before}<b>{email}</b>{c.confirmNote.after}</p>
              </div>
            )}
          </div>

            <aside className="order-1 h-fit rounded-3xl bg-white p-6 shadow-sm md:order-2">
              <div className="flex items-center justify-between"><h2 className="text-lg font-bold">{c.summary}</h2><span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">{c.secure}</span></div>
              <div className="mt-4 flex items-center gap-3 border-b border-gray-200 pb-4">
                <img src={potes ? potesImg.url : IMG} alt="" className="h-14 w-14 rounded-xl border object-contain" />
                <div className="flex-1"><p className="font-bold">{potes ? c.potesProduct : c.product}</p><p className="text-sm text-gray-500">{qty} × {format(localUnitCents(product, currency))}</p></div>
              </div>
              <div className="flex justify-between border-b border-dashed border-gray-200 py-4 text-gray-600"><span>{c.subtotal}</span><b className="text-gray-900">{total}</b></div>
              <div className="flex items-end justify-between pt-4"><span className="font-bold">{c.total}</span><span className="text-2xl font-extrabold">{total}</span></div>
              <p className="mt-1 text-sm text-gray-500">{method === "card" ? c.methodTags.card : method === "bank" ? c.methodTags.bank : method.toUpperCase()} · {currency}</p>
              <div className="mt-4 flex items-center gap-3 border-t border-gray-200 pt-4 text-xs font-semibold text-gray-500">{c.accept} {euro ? <span className="flex items-center gap-2"><EuFlag className="h-5 w-5" /> IBAN</span> : <><OxxoLogo small /><SpeiLogo small /></>} {!potes && <CardLogo small />}</div>
            </aside>
        </div>
        <p className="mt-8 text-center text-sm text-gray-500">{c.powered} <b className="italic text-gray-900">xpag</b></p>
      </div>
    </div>
  );
}
