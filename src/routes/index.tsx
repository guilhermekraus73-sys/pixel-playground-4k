import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { BadgeCheck, Check, ChevronLeft, ChevronRight, Factory, Package, RotateCcw, ShieldCheck, Star, Truck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { StoreFooter, StoreHeader } from "@/components/gelacar-shell";
import { GelacarCarPicker } from "@/components/gelacar-car-picker";
import { updateGelacarCar } from "@/lib/gelacar-cars";
import { gelacarCompare, gelacarFaq, gelacarPhotos, gelacarReviewSource, gelacarReviews, gelacarSides, gelacarSpecs, gelacarStory, gelacarTypes } from "@/lib/gelacar-catalog";
import { formatBrl, gelacarCheckoutUrl, gelacarDiscountPercent, gelacarOriginalCents, gelacarPixDiscountPercent, gelacarSubtotalCents, type GelacarCustomization } from "@/lib/product-price";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GelaCar – O cooler personalizado dos apaixonados por carros | Loja Hiper" },
      { name: "description", content: `Cooler de 45 litros em formato de carro, com o seu modelo e o seu nome na placa. A partir de ${formatBrl(gelacarSubtotalCents(1))}, com ${gelacarPixDiscountPercent}% de desconto no Pix.` },
      { property: "og:title", content: "GelaCar – O cooler personalizado dos apaixonados por carros" },
      { property: "og:description", content: "Escolha o seu carro, coloque o seu nome na placa e leve a resenha gelada para o churrasco." },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://lojahiper.online/" }],
  }),
  component: GelacarPage,
});

const offers = [
  { qty: 1, label: "1 GelaCar", tag: "" },
  { qty: 2, label: "2 GelaCar", tag: "Mais vendido" },
] as const;
const customFields = [
  { key: "ano", label: "Ano", placeholder: "ex.: 2023", max: 4 },
  { key: "cor", label: "Cor", placeholder: "ex.: Branco", max: 20 },
] as const;
const emptyCustom: GelacarCustomization = { lado: "", tipo: "", marca: "", modelo: "", ano: "", cor: "", placa: "" };

function Choice({ label, selected, onSelect }: { label: string; selected: boolean; onSelect: () => void }) {
  return (
    <button type="button" aria-pressed={selected} onClick={onSelect}
      className={`rounded-lg border px-3 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${selected ? "border-primary bg-accent font-bold text-primary ring-1 ring-primary" : "border-border bg-background hover:border-primary/50"}`}>
      {label}
    </button>
  );
}

function GelacarPage() {
  const [photo, setPhoto] = useState(0);
  const [qty, setQty] = useState<number>(1);
  const [custom, setCustom] = useState(emptyCustom);
  const [error, setError] = useState(false);
  const customRef = useRef<HTMLDivElement>(null);
  const active = gelacarPhotos[photo] ?? gelacarPhotos[0];
  const set = (key: keyof GelacarCustomization, value: string) => { setError(false); setCustom((c) => updateGelacarCar(c, key, value)); };
  const move = (step: number) => setPhoto((p) => (p + step + gelacarPhotos.length) % gelacarPhotos.length);
  const savings = gelacarOriginalCents(qty) - gelacarSubtotalCents(qty);

  const buy = () => {
    const filled = Object.values(custom).every((v) => v.trim()) && /^\d{4}$/.test(custom.ano);
    if (!filled) {
      setError(true);
      customRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    window.location.href = gelacarCheckoutUrl(qty, custom);
  };

  return (
    <div className="theme-gelacar min-h-screen bg-background text-foreground">
      <div className="bg-primary px-3 py-2 text-center text-xs font-bold uppercase tracking-wide text-primary-foreground">
        Pix com {gelacarPixDiscountPercent}% OFF • Envio para todo o Brasil
      </div>
      <StoreHeader />

      <main>
        <section className="mx-auto grid max-w-6xl gap-6 px-4 py-6 md:grid-cols-2 md:gap-10 md:py-10">
          <div className="md:sticky md:top-6 md:self-start">
            <div className="relative overflow-hidden rounded-2xl bg-muted">
              <img src={active.src} alt={active.alt} width={800} height={1000} fetchPriority="high" className="aspect-[4/5] w-full object-contain" />
              <button type="button" aria-label="Foto anterior" onClick={() => move(-1)} className="absolute left-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-background/85 text-foreground shadow-sm"><ChevronLeft className="size-5" /></button>
              <button type="button" aria-label="Próxima foto" onClick={() => move(1)} className="absolute right-2 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-background/85 text-foreground shadow-sm"><ChevronRight className="size-5" /></button>
            </div>
            <div className="mt-3 grid grid-cols-7 gap-2">
              {gelacarPhotos.map((p, i) => (
                <button key={p.src} type="button" aria-label={`Ver foto ${i + 1}`} aria-pressed={photo === i} onClick={() => setPhoto(i)}
                  className={`overflow-hidden rounded-lg border bg-muted ${photo === i ? "border-primary ring-1 ring-primary" : "border-border"}`}>
                  <img src={p.src} alt="" width={160} height={200} fetchPriority="low" className="aspect-[4/5] w-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <ul className="flex flex-wrap gap-2 text-[11px] font-semibold">
              <li className="flex items-center gap-1 rounded-md border border-border px-2 py-1"><Package className="size-3.5" />Estoque Nacional</li>
              <li className="flex items-center gap-1 rounded-md border border-border px-2 py-1"><Truck className="size-3.5" />Envio Expresso</li>
              <li className="flex items-center gap-1 rounded-md border border-border px-2 py-1"><Factory className="size-3.5" />Preço de Fábrica</li>
            </ul>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight md:text-4xl">GelaCar – O Cooler Personalizado dos Apaixonados por Carros</h1>
            <p className="mt-3 text-muted-foreground">Do primeiro gelo à última gelada, o GelaCar foi feito para quem ama carros, churrasco e aquela resenha que começa sem hora para acabar.</p>

            <div ref={customRef} className={`mt-5 rounded-xl border p-4 ${error ? "border-destructive" : "border-border"}`}>
              <h2 className="text-sm font-extrabold uppercase tracking-wide text-primary">Personalize seu GelaCar</h2>
              <p className="mt-1 text-sm text-muted-foreground">Escolha seu carro e deixe ele com a sua cara.</p>

              <p className="mt-4 text-sm font-bold text-primary">Qual lado do seu carro?</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {gelacarSides.map((s) => <Choice key={s} label={s} selected={custom.lado === s} onSelect={() => set("lado", s)} />)}
              </div>

              <p className="mt-4 text-sm font-bold text-primary">Qual o tipo?</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {gelacarTypes.map((t) => <Choice key={t} label={t} selected={custom.tipo === t} onSelect={() => set("tipo", t)} />)}
              </div>

              <GelacarCarPicker type={custom.tipo} brand={custom.marca} model={custom.modelo} onChange={set} />
              <div className="mt-2 grid grid-cols-2 gap-3">
                {customFields.map((f) => (
                  <div key={f.key} className="space-y-1">
                    <Label htmlFor={`gc-${f.key}`}>{f.label}</Label>
                    <Input id={`gc-${f.key}`} value={custom[f.key]} maxLength={f.max} placeholder={f.placeholder} inputMode={f.key === "ano" ? "numeric" : "text"}
                      onChange={(e) => set(f.key, f.key === "ano" ? e.target.value.replace(/\D/g, "") : e.target.value)} />
                  </div>
                ))}
                <div className="col-span-2 space-y-1">
                  <Label htmlFor="gc-placa">Nome na placa</Label>
                  <Input id="gc-placa" value={custom.placa} maxLength={10} placeholder="ex.: MARCELO" className="uppercase" onChange={(e) => set("placa", e.target.value.toUpperCase())} />
                </div>
              </div>
              {error && <p role="alert" className="mt-3 text-sm font-semibold text-destructive">Preencha todas as opções do seu carro, com o ano em 4 números, para continuar.</p>}
            </div>

            <p className="mt-6 text-center text-sm font-bold">Leve mais e economize</p>
            <div role="radiogroup" aria-label="Quantidade" className="mt-3 space-y-3">
              {offers.map((o) => (
                <button key={o.qty} type="button" role="radio" aria-checked={qty === o.qty} onClick={() => setQty(o.qty)}
                  className={`grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border-2 p-4 text-left ${qty === o.qty ? "border-primary bg-accent" : "border-border"}`}>
                  <span className={`grid size-5 place-items-center rounded-full border-2 ${qty === o.qty ? "border-primary" : "border-border"}`}>{qty === o.qty && <span className="size-2.5 rounded-full bg-primary" />}</span>
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2 text-sm font-bold">{o.label}{o.tag && <span className="rounded-full border border-primary px-2 text-[10px] font-bold text-primary">{o.tag}</span>}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">{gelacarDiscountPercent(o.qty)}% OFF no Pix — economize {formatBrl(gelacarOriginalCents(o.qty) - gelacarSubtotalCents(o.qty))}</span>
                  </span>
                  <span className="text-right">
                    <span className="block text-lg font-extrabold text-primary">{formatBrl(gelacarSubtotalCents(o.qty))}</span>
                    <span className="block text-xs text-muted-foreground line-through">{formatBrl(gelacarOriginalCents(o.qty))}</span>
                  </span>
                </button>
              ))}
            </div>

            <Button variant="secondary" onClick={buy} className="mt-5 h-14 w-full rounded-full text-lg font-extrabold shadow-md hover:bg-secondary/90">Comprar agora</Button>
            <p className="mt-3 text-center text-sm text-muted-foreground">Você economiza {formatBrl(savings)} nesta compra</p>
            <p className="mt-1 text-center text-sm font-bold text-primary">Em estoque • envio imediato</p>

            <Accordion type="single" collapsible className="mt-5 border-t border-border">
              <AccordionItem value="envio">
                <AccordionTrigger><span className="flex items-center gap-2"><Truck className="size-4" />Informações do envio</span></AccordionTrigger>
                <AccordionContent className="text-muted-foreground">Entrega de 3 a 7 dias úteis para todo o Brasil. Sábados, domingos e feriados não entram na contagem.</AccordionContent>
              </AccordionItem>
              <AccordionItem value="trocas">
                <AccordionTrigger><span className="flex items-center gap-2"><RotateCcw className="size-4" />Trocas e devoluções</span></AccordionTrigger>
                <AccordionContent className="text-muted-foreground">Você pode desistir da compra em até 7 dias após o recebimento, como prevê o Código de Defesa do Consumidor.</AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        <section className="mx-auto max-w-2xl space-y-10 px-4 py-10 text-center">
          <h2 className="font-display text-2xl font-extrabold text-primary">Conheça o GelaCar, caixa térmica personalizada inspirada no seu carro</h2>
          <video src={gelacarStory.demo} poster={gelacarStory.demoPoster} muted loop playsInline controls preload="none" width={1080} height={1080} className="aspect-square w-full rounded-2xl bg-muted object-cover" />
          <div>
            <h3 className="text-lg font-extrabold text-primary">Feito para quem leva a resenha a sério</h3>
            <p className="mt-3 text-muted-foreground">O GelaCar transforma qualquer churrasco, encontro ou fim de semana em algo diferente. Além de manter suas bebidas geladas, ele vira parte da sua área de lazer e aquele detalhe que todo mundo vai querer chegar perto, abrir e comentar.</p>
          </div>
          <img src={gelacarStory.resenha} alt="Amigos em volta do GelaCar aberto, cheio de bebidas no gelo" loading="lazy" width={1200} height={1200} className="aspect-square w-full rounded-2xl object-cover" />
          <div>
            <h3 className="text-lg font-extrabold text-primary">O seu carro. Do seu jeito.</h3>
            <p className="mt-3 text-muted-foreground">Escolha o seu modelo e coloque seu nome na placa. O <b className="text-foreground">GelaCar</b> foi pensado para quem tem paixão por carro e quer levar um pouco dessa personalidade para a garagem, área gourmet ou espaço do churrasco. Não é só um cooler — é uma peça com a sua cara.</p>
          </div>
          <div>
            <h3 className="text-lg font-extrabold text-primary">Prepare-se para ouvir: “Onde você comprou isso?”</h3>
            <p className="mt-3 text-muted-foreground">É difícil o <b className="text-foreground">GelaCar</b> passar despercebido. Encha de gelo, coloque as bebidas e deixe o resto acontecer. No churrasco com os amigos, naquele encontro de carros ou no domingo em família, ele foi feito para ser o <b className="text-foreground">centro da resenha.</b></p>
          </div>
          <img src={gelacarStory.amigos} alt="Grupo de amigos pegando bebidas no GelaCar em formato de picape" loading="lazy" width={1200} height={1200} className="aspect-square w-full rounded-2xl object-cover" />
          <div>
            <h3 className="text-lg font-extrabold text-primary">Tudo sobre o GelaCar</h3>
            <dl className="mt-4 space-y-1 text-primary">
              {gelacarSpecs.map(([k, v]) => <div key={k}><dt className="inline font-bold">{k}: </dt><dd className="inline">{v}</dd></div>)}
            </dl>
          </div>
        </section>

        <section className="mx-auto max-w-2xl px-4 py-10">
          <h2 className="text-center font-display text-2xl font-extrabold text-primary">Por que escolher a <span className="text-secondary">Loja Hiper</span>?</h2>
          <p className="mt-3 text-center text-muted-foreground">Para ter o seu GelaCar com <b className="text-foreground">qualidade, segurança e entrega de 3 a 7 dias úteis</b>.</p>
          <table className="mt-6 w-full overflow-hidden rounded-xl border border-border text-sm">
            <thead><tr><th className="p-3 text-left"><span className="sr-only">Critério</span></th><th className="bg-primary p-3 text-primary-foreground">Loja Hiper</th><th className="p-3">Outros</th></tr></thead>
            <tbody>
              {gelacarCompare.map((row) => (
                <tr key={row} className="border-t border-border">
                  <th scope="row" className="p-3 text-left font-bold">{row}</th>
                  <td className="bg-primary p-3 text-primary-foreground"><Check className="mx-auto size-5" aria-label="Sim" /></td>
                  <td className="p-3"><X className="mx-auto size-5" aria-label="Não" /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="mx-auto max-w-2xl px-4 py-6">
          <div className="rounded-2xl bg-primary p-6 text-primary-foreground">
            <h2 className="text-center font-display text-xl font-extrabold">Perguntas frequentes</h2>
            <Accordion type="single" collapsible className="mt-4">
              {gelacarFaq.map(([q, a]) => (
                <AccordionItem key={q} value={q} className="border-primary-foreground/20">
                  <AccordionTrigger className="font-semibold [&>svg]:text-primary-foreground">{q}</AccordionTrigger>
                  <AccordionContent className="text-primary-foreground/85">{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-4 py-10">
          <h2 className="text-center font-display text-2xl font-extrabold text-primary">Quem comprou, mostrou</h2>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {gelacarReviews.map((r) => (
              <article key={r.name} className="overflow-hidden rounded-2xl border border-border bg-card">
                <img src={r.photo} alt={`Foto enviada por ${r.name} com o seu GelaCar`} loading="lazy" width={600} height={600} className="aspect-square w-full object-cover" />
                <div className="p-3">
                  <div className="flex gap-0.5 text-amber-500" aria-label="5 de 5 estrelas">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="size-3.5 fill-current" />)}</div>
                  <p className="mt-2 flex items-center gap-1 text-sm font-bold">{r.name}<BadgeCheck className="size-4 shrink-0 text-primary" aria-hidden="true" /></p>
                  <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-muted-foreground">{gelacarReviewSource}</p>
        </section>

        <section className="mx-auto grid max-w-3xl gap-3 px-4 pb-12 sm:grid-cols-3">
          {[
            [Truck, "Entrega de 3 a 7 dias úteis", "Receba em casa. Prazo contado em dias úteis."],
            [RotateCcw, "Troca sem dor de cabeça", "Desistência em até 7 dias após o recebimento."],
            [ShieldCheck, "Pagamento seguro", `Pix com ${gelacarPixDiscountPercent}% de desconto.`],
          ].map(([Icon, title, text]) => {
            const I = Icon as typeof Truck;
            return (
              <div key={title as string} className="rounded-xl border border-border p-4">
                <p className="flex items-center gap-2 text-sm font-bold text-primary"><I className="size-4" />{title as string}</p>
                <p className="mt-1 text-sm text-muted-foreground">{text as string}</p>
              </div>
            );
          })}
        </section>
      </main>
      <StoreFooter />
    </div>
  );
}
