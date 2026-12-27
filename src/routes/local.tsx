import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { LoaderCircle, LockKeyhole, CreditCard, Landmark, Check, ArrowRight, ShieldCheck, Truck, Minus, Plus } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { startXpagCharge } from "@/lib/xpag.functions";
import { formatEuro, formatMxn, localUnitCents, localOriginalUnitCents, localTotalCents, localCardCheckoutUrl, checkoutProducts, isStandardEuroProduct, isGameProduct } from "@/lib/product-price";
import gameImg from "@/assets/game-4_2.webp.asset.json";
import potesImg from "@/assets/potes-kit-24.png.asset.json";
import retroImg from "@/assets/retro_complete_set.png.asset.json";
import { copyForCheckout, checkoutLangForCurrency } from "@/lib/checkout-copy";
import { checkoutMethods, initialCheckoutMethod, requiresLocalDetails, type CheckoutMethod } from "@/lib/checkout-methods";
import type { CheckoutShipping } from "@/lib/checkout-shipping";
import { checkoutEnabled, checkoutClosedCopy } from "@/lib/checkout-status";

const IMG = "https://mimolar.online/cdn/shop/files/imagem-do-whatsapp-de-2024-09-17-as-11-36-50_0045c032-ae0d2183240e62c4df17265848858515-640-0_1024x.webp?v=1793143238";

export const Route = createFileRoute("/local")({
  validateSearch: (search: Record<string, unknown>) => {
    const q = Number(search["qty"]);
    const product = checkoutProducts.find((value) => value === search["product"]) ?? "proyector";
    return { qty: Number.isFinite(q) && q >= 1 ? Math.min(10, Math.floor(q)) : 1, product,
      currency: isStandardEuroProduct(product) || (search["currency"] === "EUR" && product !== "potes" && !isGameProduct(product)) ? "EUR" as const : "MXN" as const };
  },
  head: ({ match }) => {
    const copy = copyForCheckout(match.search.currency, match.search.product);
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

function readTracking() {
  const out: Record<string, string> = {};
  try { Object.assign(out, JSON.parse(sessionStorage.getItem("hiper-campaign-v1") || "{}")); } catch { /* no stored campaign */ }
  new URLSearchParams(window.location.search).forEach((v, k) => { if (k !== "qty" && k !== "currency" && k !== "product") out[k] = v.slice(0, 500); });
  return out;
}

function CardLogo({ small }: { small?: boolean }) {
  return <span className={`font-black ${small ? "text-xs" : "text-2xl"}`}>💳</span>;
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

function Checkout() {
  const search = Route.useSearch();
  const { qty, currency, product } = search;
  const potes = product === "potes";
  const euro = currency === "EUR";
  const lang = checkoutLangForCurrency(currency, product);
  const c = copyForCheckout(currency, product);
  const format = euro ? formatEuro : formatMxn;
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [shipping, setShipping] = useState<CheckoutShipping>({ phone: "", postalCode: "", street: "", number: "", neighborhood: "", city: "", state: "" });
  const methods = checkoutMethods(product, currency);
  const [method, setMethod] = useState<CheckoutMethod>(initialCheckoutMethod(product, currency));
  const charge = useServerFn(startXpagCharge);
  const pay = useMutation({ mutationFn: charge, onSuccess: (r) => { if (r.ok) setStep(3); } });
  const result = pay.data;
  const navigate = useNavigate();
  const setQty = (next: number) => { pay.reset(); navigate({ to: "/local", search: { ...search, qty: Math.min(10, Math.max(1, Math.floor(next))) } }); };
  const paymentPanel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (step > 1) paymentPanel.current?.scrollIntoView({ block: "start", behavior: "instant" });
  }, [step]);
  const total = format(localTotalCents(product, currency, qty));
  const input = "h-12 w-full min-w-0 rounded-lg border border-input bg-background px-3 text-base outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/15";
  const submitPayment = () => {
    if (!checkoutEnabled) return;
    if (method === "card") { const url = localCardCheckoutUrl(product, currency, qty); if (url) window.location.assign(url); return; }
    pay.mutate({ data: { method: euro ? "BANK_TRANSFER" : "SPEI", currency, product, name, email, shipping, qty, tracking: readTracking() } });
  };

  if (!checkoutEnabled) {
    const closed = checkoutClosedCopy(lang);
    return (
      <div lang={lang} className="theme-checkout flex min-h-screen items-center justify-center bg-muted px-4 font-sans text-foreground">
        <div className="w-full max-w-md rounded-2xl border border-border bg-background p-8 text-center shadow-sm">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-amber-100 text-amber-700">
            <LockKeyhole className="h-7 w-7" aria-hidden="true" />
          </div>
          <h1 className="mt-5 text-xl font-extrabold sm:text-2xl">{closed.title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{closed.note}</p>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{closed.badge}</p>
        </div>
      </div>
    );
  }

  return (
    <div lang={lang} className={`theme-checkout min-h-screen bg-muted font-sans text-foreground ${potes ? "theme-checkout-potes" : ""}`}>
      <header className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-4 sm:py-5">
          <span className="min-w-0 truncate text-lg font-extrabold">{potes ? "MaxLock®" : c.product}</span>
          <span className="flex shrink-0 items-center gap-1.5 text-[10px] font-semibold text-muted-foreground sm:text-xs"><LockKeyhole className="h-3.5 w-3.5" />{c.secure.replace("🔒 ", "")}</span>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-3 py-5 sm:px-4 sm:py-8">
        {step !== 3 && <h1 className="mb-5 text-xl font-extrabold sm:mb-7 sm:text-2xl">{c.checkoutTitle}</h1>}

        <div className="grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_380px] md:gap-6">
          <div ref={paymentPanel} className={`min-w-0 scroll-mt-4 bg-background px-4 py-6 sm:px-7 sm:py-8 md:order-1 ${step === 3 ? "order-1" : "order-2"}`}>
            {step !== 3 && (
              <form onSubmit={(e) => { e.preventDefault(); submitPayment(); }} className="space-y-7">
                <section aria-labelledby="payment-method-heading">
                  <h2 id="payment-method-heading" className="mb-4 flex items-center gap-3 text-lg font-extrabold"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/10 text-sm text-primary">1</span>{c.payTitle}</h2>
                  <div className={`grid gap-3 ${methods.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
                    {methods.map((m) => (
                      <Button type="button" variant="outline" aria-pressed={method === m} key={m} onClick={() => { setMethod(m); pay.reset(); }} className={`relative flex h-auto min-h-28 min-w-0 flex-col items-start justify-center gap-2 whitespace-normal rounded-lg border-2 px-3 py-4 text-left shadow-none hover:bg-muted hover:text-foreground ${method === m ? "border-primary bg-primary/5 text-foreground" : "border-border bg-background text-foreground"}`}>
                        <span className="flex w-full items-center gap-2 pr-4">{m === "card" ? <CreditCard className="text-primary" /> : m === "bank" ? <EuFlag className="h-5 w-5 shrink-0" /> : <Landmark className="text-primary" />}<span className="min-w-0 font-extrabold">{c.methodShort[m]}</span></span>
                        <span className="text-xs font-normal leading-relaxed text-muted-foreground">{c.methodDetail[m]}</span>
                        {method === m && <span className="absolute right-2 top-2 grid h-4 w-4 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="!h-3 !w-3" /></span>}
                      </Button>
                    ))}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{c.methodNotes[method]}</p>
                </section>
                {!requiresLocalDetails(method) && <section aria-labelledby="card-payment-heading" className="space-y-3 border-t border-border pt-6">
                  <h2 id="card-payment-heading" className="flex items-center gap-3 text-lg font-extrabold"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/10 text-sm text-primary">2</span>{c.cardTitle}</h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">{c.cardDescription}</p>
                </section>}
                {requiresLocalDetails(method) && <section aria-labelledby="customer-details-heading" className="space-y-4 border-t border-border pt-6">
                  <h2 id="customer-details-heading" className="flex items-center gap-3 text-lg font-extrabold"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/10 text-sm text-primary">2</span>{c.shippingTitle}</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block min-w-0"><span className="mb-2 block text-sm font-bold">{c.nameLabel} <span className="text-destructive">*</span></span>
                      <input required minLength={3} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={c.namePlaceholder} className={input} /></label>
                    <label className="block min-w-0"><span className="mb-2 block text-sm font-bold">{c.emailLabel} <span className="text-destructive">*</span></span>
                      <input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={c.emailPlaceholder} className={input} /></label>
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">{c.emailNote}</p>
                  <div className="grid grid-cols-2 gap-4">
                    {(["phone", "postalCode", "street", "number", "neighborhood", "city", "state"] as const).map((field) => (
                      <label key={field} className={`block min-w-0 ${field === "street" ? "col-span-2" : ""}`}>
                        <span className="mb-2 block text-sm font-bold">{c.shippingFields[field]} <span className="text-destructive">*</span></span>
                        <input required type={field === "phone" ? "tel" : "text"} inputMode={field === "postalCode" ? "numeric" : field === "phone" ? "tel" : "text"}
                          autoComplete={field === "phone" ? "tel" : field === "postalCode" ? "postal-code" : field === "street" ? "address-line1" : field === "neighborhood" ? "address-line2" : field === "city" ? "address-level2" : field === "state" ? "address-level1" : "off"}
                          pattern={field === "postalCode" ? lang === "pt" ? "[0-9]{4}-[0-9]{3}" : "[0-9]{5}" : field === "phone" ? "[+0-9 ()-]{7,25}" : undefined}
                          minLength={field === "street" || field === "city" || field === "state" ? 2 : 1}
                          maxLength={field === "postalCode" ? (lang === "pt" ? 8 : 5) : field === "phone" ? 25 : field === "number" ? 20 : field === "street" ? 150 : 100}
                          value={shipping[field]} onChange={(e) => setShipping((previous) => ({ ...previous, [field]: e.target.value }))} className={input} />
                      </label>
                    ))}
                  </div>
                </section>}
                {result && !result.ok && <p role="alert" className="rounded-lg border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">{result.error}</p>}
                {pay.isError && <p role="alert" className="rounded-lg border border-destructive/20 bg-destructive/5 p-4 text-sm text-destructive">{c.payError}</p>}
                <div className="space-y-3">
                  <Button type="submit" disabled={pay.isPending} className="h-auto min-h-14 w-full whitespace-normal rounded-lg px-3 py-4 text-sm font-extrabold sm:text-base" aria-busy={pay.isPending}>{pay.isPending ? <><LoaderCircle className="animate-spin motion-reduce:animate-none" />{c.generating}</> : <>{c.paymentAction(method, total)}<ArrowRight /></>}</Button>
                  <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground"><LockKeyhole className="h-3 w-3" />{c.secure.replace("🔒 ", "")}</p>
                </div>
              </form>
            )}
            {step === 3 && result?.ok && (
              <div className="mx-auto flex w-full max-w-md min-w-0 flex-col items-center gap-5 text-center" aria-live="polite">
                <h1 className="w-full break-words text-2xl font-extrabold leading-tight">{c.almost(name.split(" ")[0] ?? "")}</h1>
                {result.method === "BANK_TRANSFER" ? (
                  <>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50"><EuFlag className="h-12 w-12" /></div>
                    <p className="w-full text-sm leading-relaxed text-muted-foreground sm:text-base">{c.bankNote.before}<b>{formatEuro(Math.round(result.amount * 100))}</b>{c.bankNote.after}</p>
                    <p className="w-full break-all rounded-lg border border-border bg-muted px-3 py-4 font-mono text-lg font-bold leading-relaxed sm:text-xl">{result.iban}</p>
                    <Button onClick={() => navigator.clipboard.writeText(result.iban)} variant="outline" className="min-h-12 w-full rounded-lg text-sm font-semibold hover:bg-muted hover:text-foreground">{c.copyIban}</Button>
                    <div className="w-full space-y-2 break-words text-sm leading-relaxed text-muted-foreground"><p>BIC/SWIFT: <b>{result.bic}</b></p><p>{c.bank}: <b>{result.bankName}</b></p><p>{c.beneficiary}: <b>{result.beneficiary}</b></p><p>{c.reference}: <b>{result.reference}</b></p></div>
                  </>
                ) : result.method === "SPEI" ? (
                  <>
                    <SpeiLogo />
                    <p className="w-full text-sm leading-relaxed text-muted-foreground sm:text-base">{c.speiNote.before}<b>{formatMxn(Math.round(result.amount * 100))}</b>{c.speiNote.after}</p>
                    <p className="w-full break-all rounded-lg border border-border bg-muted px-3 py-4 font-mono text-lg font-bold leading-relaxed sm:text-xl">{result.clabe}</p>
                    <Button onClick={() => navigator.clipboard.writeText(result.clabe)} variant="outline" className="min-h-12 w-full rounded-lg text-sm font-semibold hover:bg-muted hover:text-foreground">{c.copyClabe}</Button>
                    <div className="w-full space-y-2 break-words text-sm leading-relaxed text-muted-foreground">{result.bankName && <p>{c.bank}: <b>{result.bankName}</b></p>}{result.beneficiary && <p>{c.beneficiary}: <b>{result.beneficiary}</b></p>}{result.reference && <p>{c.reference}: <b>{result.reference}</b></p>}</div>
                  </>
                ) : null}
                <p className="w-full break-words border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">{c.confirmNote.before}<b>{email}</b>{c.confirmNote.after}</p>
                <div className="w-full break-words border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground"><h2 className="mb-2 font-bold text-foreground">{c.shippingTitle}</h2><p>{name}</p><p>{shipping.street} {shipping.number}, {shipping.neighborhood}</p><p>{shipping.postalCode} · {shipping.city}, {shipping.state}</p><p>{shipping.phone}</p></div>
              </div>
            )}
          </div>

            <aside className={`min-w-0 bg-background p-4 sm:p-5 md:sticky md:top-6 md:order-2 ${step === 3 ? "order-2" : "order-1"}`}>
              <h2 className="text-xs font-bold uppercase tracking-wide text-muted-foreground sm:text-sm">{c.summary}</h2>
              <div className="mt-3 flex items-center gap-3 border-b border-border pb-3">
                <img src={isGameProduct(product) ? gameImg.url : potes ? potesImg.url : product === "retro" ? retroImg.url : IMG} alt="" className="h-12 w-12 shrink-0 rounded-lg border object-contain" />
                <div className="min-w-0 flex-1"><p className="text-sm font-bold leading-snug">{potes ? c.potesProduct : c.product}</p><p className="text-xs text-muted-foreground">{!isGameProduct(product) && <span className="line-through">{format(localOriginalUnitCents(product, currency))}</span>} <b className="text-primary">{format(localUnitCents(product, currency))}</b></p></div>
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-border py-2.5 text-sm"><span className="text-muted-foreground">{c.quantity}</span>{step === 3 ? <b>{qty}</b> : <span className="flex items-center gap-2"><Button type="button" variant="outline" size="icon" aria-label={c.quantityLess} disabled={qty <= 1} onClick={() => setQty(qty - 1)} className="h-8 w-8 shrink-0 rounded-full"><Minus className="h-4 w-4" /></Button><b className="min-w-6 text-center">{qty}</b><Button type="button" variant="outline" size="icon" aria-label={c.quantityMore} disabled={qty >= 10} onClick={() => setQty(qty + 1)} className="h-8 w-8 shrink-0 rounded-full"><Plus className="h-4 w-4" /></Button></span>}</div>
              <div className="flex justify-between border-b border-border py-2.5 text-sm"><span className="text-muted-foreground">{c.shipping}</span><b className="text-primary">{c.free}</b></div>
              <div className="flex items-center justify-between gap-3 py-2.5"><span className="text-sm font-bold">{c.total}</span><span className="shrink-0 text-lg font-extrabold text-primary sm:text-xl">{total}</span></div>
              <p className="text-xs text-muted-foreground">{method === "card" ? c.methodTags.card : method === "bank" ? c.methodTags.bank : method.toUpperCase()} · {currency}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3 text-[11px] font-semibold text-muted-foreground">{c.accept} {euro ? <span className="flex items-center gap-1.5"><EuFlag className="h-4 w-4" /> IBAN</span> : <SpeiLogo small />} {methods.includes("card") && <CardLogo small />}</div>
              <div className="mt-3 space-y-1.5 border-t border-border pt-3 text-xs leading-snug">
                <div className="grid grid-cols-[16px_minmax(0,1fr)] gap-2"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><p className="min-w-0 font-semibold text-muted-foreground">{c.reassurance.title}</p></div>
                <div className="grid grid-cols-[16px_minmax(0,1fr)] gap-2"><Truck className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><p className="min-w-0 text-muted-foreground">{c.reassurance.delivery}</p></div>
              </div>
            </aside>
        </div>
        <p className="mt-7 text-center text-xs text-muted-foreground">{method === "card" ? <><LockKeyhole className="mr-1 inline h-3 w-3" />{c.secure.replace("🔒 ", "")}</> : <>{c.powered} <b className="italic text-foreground">xpag</b></>}</p>
      </main>
    </div>
  );
}
