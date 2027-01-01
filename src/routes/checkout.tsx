import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { BadgeCheck, Check, Headset, Minus, Plus, ShieldCheck, Star, Truck } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { GelacarPixPayment } from "@/components/gelacar-pix-payment";
import { startGelacarPix } from "@/lib/gelacar-order.functions";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { StoreFooter, StoreHeader } from "@/components/gelacar-shell";
import { aquacleanPhotos } from "@/lib/aquaclean-catalog";
import { gelacarName, gelacarThumb } from "@/lib/gelacar-catalog";
import { isValidCep, isValidCpf, isValidEmail, isValidPhone, lookupCep, maskCep, maskCpf, maskPhone } from "@/lib/br-forms";
import { brPixSubtotalCents, brPixTotalCents, formatBrl, gelacarMaxQuantity, gelacarPixDiscountCents, gelacarPixDiscountPercent, gelacarQuantity } from "@/lib/product-price";

type CheckoutSearch = { product?: "aquaclean"; qty?: number; lado?: string; tipo?: string; marca?: string; modelo?: string; ano?: string; cor?: string; placa?: string };
const textKeys = ["lado", "tipo", "marca", "modelo", "ano", "cor", "placa"] as const;
const customLabels = { lado: "Vista", tipo: "Tipo", marca: "Marca", modelo: "Modelo", ano: "Ano", cor: "Cor", placa: "Nome na placa" } as const;

export const Route = createFileRoute("/checkout")({
  validateSearch: (search: Record<string, unknown>): CheckoutSearch => {
    const out: CheckoutSearch = {};
    if (search["product"] === "aquaclean") out.product = "aquaclean";
    const qty = Number(search["qty"]);
    if (Number.isFinite(qty) && qty >= 1) out.qty = gelacarQuantity(qty);
    for (const key of textKeys) {
      const value = search[key];
      const text = typeof value === "string" || typeof value === "number" ? String(value).trim().slice(0, 40) : "";
      if (text) out[key] = text;
    }
    return out;
  },
  head: () => ({
    meta: [
      { title: "Finalizar pedido por Pix | Loja Hiper" },
      { name: "description", content: "Finalize seu pedido: dados pessoais, entrega e pagamento por Pix." },
      { property: "og:title", content: "Finalizar pedido por Pix | Loja Hiper" },
      { property: "og:description", content: "Dados pessoais, entrega e pagamento por Pix em três passos." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});

const steps = ["Informações pessoais", "Entrega", "Pagamento"] as const;
const trust = [
  [ShieldCheck, "Compra 100% Segura", "Seus dados são protegidos com criptografia e ambiente SSL. Aqui, sua compra é segura do início ao fim."],
  [Truck, "Entrega de 3 a 7 dias úteis", "Seu pedido é prioridade e segue com código de rastreio para você acompanhar."],
  [BadgeCheck, "Produto personalizado", "Seu GelaCar é feito com o seu carro e o seu nome na placa."],
  [Headset, "Atendimento Humanizado", "Nossa equipe atende você com atenção antes, durante e depois da compra."],
] as const;

function Field({ id, label, error, children }: { id: string; label: string; error?: string | undefined; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && <p id={`${id}-erro`} role="alert" className="text-xs font-semibold text-destructive">{error}</p>}
    </div>
  );
}

const reserved = new Set(["product", "qty", ...textKeys]);
function readTracking() {
  const out: Record<string, string> = {};
  try { Object.assign(out, JSON.parse(sessionStorage.getItem("hiper-campaign-v1") || "{}")); } catch { /* no stored campaign */ }
  new URLSearchParams(window.location.search).forEach((v, k) => { if (!reserved.has(k)) out[k] = v; });
  return Object.fromEntries(Object.entries(out).filter(([k, v]) => k.length <= 40 && typeof v === "string").slice(0, 20).map(([k, v]) => [k, v.slice(0, 500)]));
}

function StepTitle({ n, children }: { n: number; children: ReactNode }) {
  return <h2 className="flex items-center gap-2 text-lg font-bold"><span className="grid size-6 place-items-center rounded-full bg-primary text-xs text-primary-foreground">{n}</span>{children}</h2>;
}

function CheckoutPage() {
  const search = Route.useSearch();
  const product = search.product ?? "gelacar";
  const aqua = product === "aquaclean";
  const productName = aqua ? "AquaClean — Bivolt" : gelacarName;
  const productThumb = aqua ? aquacleanPhotos[0] : gelacarThumb;
  const [qty, setQty] = useState(gelacarQuantity(search.qty ?? 1));
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ nome: "", email: "", cpf: "", celular: "", cep: "", endereco: "", numero: "", complemento: "", bairro: "", cidade: "", uf: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const set = (key: keyof typeof form, value: string) => setForm((f) => ({ ...f, [key]: value }));
  const [cepStatus, setCepStatus] = useState<"idle" | "loading" | "found" | "missing">("idle");
  const cepRequest = useRef<AbortController | null>(null);
  const changeCep = async (value: string) => {
    const cep = maskCep(value);
    set("cep", cep);
    cepRequest.current?.abort();
    if (!isValidCep(cep)) { setCepStatus("idle"); return; }
    const request = new AbortController();
    cepRequest.current = request;
    setCepStatus("loading");
    const address = await lookupCep(cep, request.signal);
    if (request.signal.aborted) return;
    if (!address) { setCepStatus("missing"); return; }
    setForm((f) => ({ ...f, endereco: address.endereco || f.endereco, bairro: address.bairro || f.bairro, cidade: address.cidade || f.cidade, uf: address.uf || f.uf }));
    setErrors((e) => { const { cep: _c, endereco: _e, bairro: _b, cidade: _ci, uf: _u, ...rest } = e; return rest; });
    setCepStatus("found");
    document.getElementById(address.endereco ? "ck-numero" : "ck-endereco")?.focus();
  };
  const custom = (aqua ? [] : textKeys).flatMap((key) => (search[key] ? [`${customLabels[key]}: ${search[key]}`] : [])).join("; ");
  const subtotal = brPixSubtotalCents(product, qty);
  const startPix = useServerFn(startGelacarPix);
  const pay = useMutation({ mutationFn: startPix });
  const charge = pay.data?.ok ? pay.data.charge : null;
  const payError = pay.isError ? "Não foi possível gerar o Pix agora. Tente novamente." : pay.data && !pay.data.ok ? pay.data.error : "";
  const done = Boolean(charge);
  const pix = step === 2;
  const total = pix ? brPixTotalCents(product, qty) : subtotal;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const e: Record<string, string> = {};
    if (step === 0) {
      if (form.nome.trim().split(/\s+/).length < 2) e["nome"] = "Informe nome e sobrenome.";
      if (!isValidEmail(form.email)) e["email"] = "Informe um e-mail válido.";
      if (!isValidCpf(form.cpf)) e["cpf"] = "Informe um CPF válido.";
      if (!isValidPhone(form.celular)) e["celular"] = "Informe o celular com DDD.";
    } else if (step === 1) {
      if (!isValidCep(form.cep)) e["cep"] = "Informe um CEP válido.";
      if (form.endereco.trim().length < 3) e["endereco"] = "Informe o endereço.";
      if (!form.numero.trim()) e["numero"] = "Informe o número.";
      if (!form.bairro.trim()) e["bairro"] = "Informe o bairro.";
      if (form.cidade.trim().length < 2) e["cidade"] = "Informe a cidade.";
      if (!/^[A-Za-z]{2}$/.test(form.uf)) e["uf"] = "UF";
    }
    setErrors(e);
    if (Object.keys(e).length) return;
    if (step < 2) setStep(step + 1);
    else {
      const custom = Object.fromEntries((aqua ? [] : textKeys).flatMap((key) => (search[key] ? [[key, search[key]]] : [])));
      pay.mutate({ data: { product, qty, ...form, custom, tracking: readTracking() } });
      return;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const input = (key: keyof typeof form) => ({ id: `ck-${key}`, value: form[key], "aria-invalid": Boolean(errors[key]), className: "h-11 bg-background" });

  const totals = (
    <dl className="space-y-1.5 text-sm">
      <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatBrl(subtotal)}</dd></div>
      <div className="flex justify-between"><dt>Entrega de 3 a 7 dias úteis</dt><dd>{step > 0 ? formatBrl(0) : "—"}</dd></div>
      {pix && !aqua && <div className="flex justify-between"><dt>Desconto Pix ({gelacarPixDiscountPercent}%)</dt><dd>- {formatBrl(gelacarPixDiscountCents(qty))}</dd></div>}
      <div className="flex justify-between border-t border-border pt-2 text-base font-bold"><dt>Total</dt><dd data-testid="checkout-total">{formatBrl(total)}</dd></div>
    </dl>
  );

  return (
    <div className={`${aqua ? "theme-aquaclean" : "theme-gelacar"} min-h-screen bg-muted text-foreground`}>
      <StoreHeader secure />
      <div className="bg-primary px-3 py-2 text-center text-xs text-primary-foreground">{aqua ? "Finalize seu AquaClean com pagamento por Pix" : <>Pagando por Pix você ganha <b>{gelacarPixDiscountPercent}% de desconto</b></>}</div>

      <main className="mx-auto grid max-w-5xl gap-4 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="min-w-0 space-y-4">
          <ol className="grid grid-cols-3" aria-label="Etapas do pedido">
            {steps.map((label, i) => (
              <li key={label} aria-current={i === step ? "step" : undefined} className="relative flex flex-col items-center gap-1 text-center">
                {i > 0 && <span className={`absolute right-1/2 top-3 h-0.5 w-full -translate-y-1/2 ${i <= step ? "bg-primary" : "bg-border"}`} />}
                <span className={`relative grid size-6 place-items-center rounded-full border text-xs font-bold ${i <= step ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground"}`}>{i + 1}</span>
                <span className={`text-[11px] ${i === step ? "font-bold" : "text-muted-foreground"}`}>{label}</span>
              </li>
            ))}
          </ol>

          <section className="rounded-xl border border-border bg-card p-4" aria-label="Resumo do pedido">
            <p className="text-xs font-bold uppercase tracking-wide">Resumo ({qty})</p>
            <div className="mt-3 flex gap-3">
              <img src={productThumb} alt="" width={64} height={80} className="h-20 w-16 shrink-0 rounded-md border border-border object-contain" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{productName}</p>
                {custom && <p className="mt-1 text-xs italic text-muted-foreground">{custom}</p>}
                <p className="mt-1 text-sm font-bold">{formatBrl(subtotal)}</p>
                {!done && (
                  <div className="mt-2 inline-flex items-center rounded-md border border-border">
                    <button type="button" aria-label="Diminuir quantidade" disabled={qty <= 1} onClick={() => setQty(qty - 1)} className="grid size-8 place-items-center disabled:opacity-40"><Minus className="size-3.5" /></button>
                    <span className="w-8 text-center text-sm font-bold" aria-label="Quantidade">{qty}</span>
                    <button type="button" aria-label="Aumentar quantidade" disabled={qty >= gelacarMaxQuantity} onClick={() => setQty(qty + 1)} className="grid size-8 place-items-center disabled:opacity-40"><Plus className="size-3.5" /></button>
                  </div>
                )}
              </div>
            </div>
            <div className="mt-4 rounded-lg bg-muted p-3 lg:hidden">{totals}</div>
          </section>

          {charge ? (
            <GelacarPixPayment product={product} charge={charge} onNewPix={() => pay.reset()} />
          ) : (
            <form noValidate onSubmit={submit} className="space-y-4 rounded-xl border border-border bg-card p-4">
              {step === 0 && <>
                <StepTitle n={1}>Identificação</StepTitle>
                <p className="text-sm text-muted-foreground">Usamos seu e-mail para identificar o pedido e enviar as notificações da compra.</p>
                <Field id="ck-nome" label="Nome completo" error={errors["nome"]}><Input {...input("nome")} autoComplete="name" placeholder="ex.: Maria de Almeida Cruz" onChange={(e) => set("nome", e.target.value)} /></Field>
                <Field id="ck-email" label="E-mail" error={errors["email"]}><Input {...input("email")} type="email" autoComplete="email" placeholder="ex.: maria@gmail.com" onChange={(e) => set("email", e.target.value)} /></Field>
                <Field id="ck-cpf" label="CPF" error={errors["cpf"]}><Input {...input("cpf")} inputMode="numeric" placeholder="000.000.000-00" onChange={(e) => set("cpf", maskCpf(e.target.value))} /></Field>
                <Field id="ck-celular" label="Celular / WhatsApp" error={errors["celular"]}>
                  <div className="flex gap-2"><span className="grid h-11 place-items-center rounded-md border border-border px-3 text-sm font-semibold">+55</span><Input {...input("celular")} type="tel" autoComplete="tel-national" inputMode="numeric" placeholder="(00) 00000-0000" onChange={(e) => set("celular", maskPhone(e.target.value))} /></div>
                </Field>
                <Button type="submit" variant="secondary" className="h-12 w-full font-bold hover:bg-secondary/90">Ir para Entrega</Button>
              </>}

              {step === 1 && <>
                <StepTitle n={2}>Entrega</StepTitle>
                <Field id="ck-cep" label="CEP" error={errors["cep"]}><Input {...input("cep")} inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" onChange={(e) => { void changeCep(e.target.value); }} /></Field>
                <p role="status" data-testid="cep-status" className="-mt-2 min-h-4 text-xs text-muted-foreground">
                  {cepStatus === "loading" ? "Buscando endereço..." : cepStatus === "found" ? "Endereço preenchido. Confira e informe o número." : cepStatus === "missing" ? "Não encontramos esse CEP. Preencha o endereço abaixo." : ""}
                </p>
                <Field id="ck-endereco" label="Endereço" error={errors["endereco"]}><Input {...input("endereco")} autoComplete="address-line1" placeholder="Rua, Avenida..." onChange={(e) => set("endereco", e.target.value)} /></Field>
                <div className="grid grid-cols-2 gap-3">
                  <Field id="ck-numero" label="Número" error={errors["numero"]}><Input {...input("numero")} placeholder="123" onChange={(e) => set("numero", e.target.value)} /></Field>
                  <Field id="ck-complemento" label="Complemento"><Input {...input("complemento")} placeholder="Apto, bloco..." onChange={(e) => set("complemento", e.target.value)} /></Field>
                </div>
                <Field id="ck-bairro" label="Bairro" error={errors["bairro"]}><Input {...input("bairro")} placeholder="Bairro" onChange={(e) => set("bairro", e.target.value)} /></Field>
                <div className="grid grid-cols-[minmax(0,1fr)_5rem] gap-3">
                  <Field id="ck-cidade" label="Cidade" error={errors["cidade"]}><Input {...input("cidade")} autoComplete="address-level2" placeholder="Cidade" onChange={(e) => set("cidade", e.target.value)} /></Field>
                  <Field id="ck-uf" label="UF" error={errors["uf"] ? "Informe a UF." : undefined}><Input {...input("uf")} maxLength={2} placeholder="SP" onChange={(e) => set("uf", e.target.value.replace(/[^A-Za-z]/g, "").toUpperCase())} /></Field>
                </div>
                <div>
                  <p className="text-sm font-medium">Entrega de 3 a 7 dias úteis</p>
                  <div className="mt-2 overflow-hidden rounded-lg border-2 border-primary">
                    <div className="flex items-center gap-3 bg-accent p-3">
                      <span className="grid size-4 place-items-center rounded-full border-2 border-primary"><span className="size-2 rounded-full bg-primary" /></span>
                      <span className="grid size-8 place-items-center rounded-md bg-primary text-primary-foreground"><Truck className="size-4" /></span>
                      <span><span className="block text-sm font-bold">Entrega de 3 a 7 dias úteis</span><span className="block text-xs font-bold text-primary">Frete grátis</span></span>
                    </div>
                    <p className="border-t border-border px-3 py-2 text-xs text-muted-foreground">Sábados, domingos e feriados não entram na contagem</p>
                  </div>
                </div>
                <div className="grid grid-cols-[1fr_2fr] gap-2">
                  <Button type="button" variant="outline" className="h-12 font-bold" onClick={() => setStep(0)}>Voltar</Button>
                  <Button type="submit" variant="secondary" className="h-12 font-bold hover:bg-secondary/90">Ir para Pagamento</Button>
                </div>
              </>}

              {step === 2 && <>
                <StepTitle n={3}>Pagamento</StepTitle>
                <p className="text-sm text-muted-foreground">Forma de pagamento</p>
                <div className="flex flex-wrap items-center gap-2 rounded-lg border-2 border-primary bg-accent p-3">
                  <span className="grid size-4 place-items-center rounded-full border-2 border-primary"><span className="size-2 rounded-full bg-primary" /></span>
                  <span className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-bold lowercase text-secondary-foreground">pix</span>
                  <span className="text-sm font-bold">Pix</span>
                  {!aqua && <span className="text-xs font-bold text-primary">{gelacarPixDiscountPercent}% OFF</span>}
                  <span className="ml-auto rounded bg-primary px-2 py-1 text-[10px] font-bold uppercase text-primary-foreground">Aprovação imediata</span>
                </div>
                <div className="rounded-lg bg-muted p-3">{totals}</div>
                <div className="grid grid-cols-[1fr_2fr] gap-2">
                  <Button type="button" variant="outline" className="h-12 font-bold" disabled={pay.isPending} onClick={() => setStep(1)}>Voltar</Button>
                  <Button type="submit" variant="secondary" disabled={pay.isPending} className="h-12 font-bold hover:bg-secondary/90">{pay.isPending ? "Gerando Pix..." : "Finalizar Pedido"}</Button>
                </div>
                {payError && <p role="alert" className="text-sm font-semibold text-destructive">{payError}</p>}
              </>}
            </form>
          )}

          <ul className="divide-y divide-border rounded-xl border border-border bg-card px-4">
            {(aqua ? trust.filter(([, title]) => title !== "Produto personalizado") : trust).map(([Icon, title, text]) => (
              <li key={title} className="flex gap-3 py-4">
                <Icon className="mt-1 size-5 shrink-0 text-muted-foreground" aria-hidden="true" />
                <div>
                  <div className="flex gap-0.5 text-amber-500" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-3 fill-current" />)}</div>
                  <p className="mt-1 text-sm font-bold">{title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <aside className="hidden rounded-xl border border-border bg-card p-4 lg:block" aria-label="Total do pedido">
          <p className="text-xs font-bold uppercase tracking-wide">Resumo do pedido</p>
          <div className="mt-3 flex gap-3 border-b border-border pb-4">
            <img src={productThumb} alt="" width={48} height={60} className="h-14 w-11 shrink-0 rounded-md border border-border object-contain" />
            <div className="min-w-0 flex-1"><p className="line-clamp-2 text-sm">{productName}</p><p className="text-xs text-muted-foreground">Qtd: {qty}</p></div>
            <p className="text-sm font-bold">{formatBrl(subtotal)}</p>
          </div>
          <div className="mt-4">{totals}</div>
          <p className="mt-3 flex items-center gap-1 text-xs text-muted-foreground"><Check className="size-3.5" />Pagamento somente por Pix</p>
        </aside>
      </main>
      {aqua ? <footer className="border-t bg-background p-6 text-center text-sm text-muted-foreground">Loja Hiper · AquaClean · Pagamento por Pix</footer> : <StoreFooter />}
    </div>
  );
}
