import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Gift, Menu, Minus, Plus, RotateCcw, ShieldCheck, ShoppingCart, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { aquacleanFaq, aquacleanPhotos, aquacleanReviews, aquacleanSpecs, aquacleanStory, aquacleanVideo } from "@/lib/aquaclean-catalog";
import { aquacleanPriceCents, aquacleanReferencePriceCents, formatBrl } from "@/lib/product-price";

export const Route = createFileRoute("/aquaclean")({
  head: () => ({
    meta: [
      { title: "AquaClean — Aspirador portátil de piscinas bivolt | Loja Hiper" },
      { name: "description", content: "Conheça o AquaClean: aspirador de piscinas portátil, sem fios, com bateria recarregável e reservatório transparente." },
      { property: "og:title", content: "AquaClean — Mais praticidade para limpar sua piscina" },
      { property: "og:description", content: "Aspirador de piscinas portátil e bivolt. Conheça as fotos, o vídeo e os detalhes do AquaClean." },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://lojahiper.online/aquaclean" }],
  }),
  component: AquaCleanPage,
});

function AquaCleanPage() {
  const [photo, setPhoto] = useState(0);
  const [cartQty, setCartQty] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const move = (direction: number) => setPhoto((p) => (p + direction + aquacleanPhotos.length) % aquacleanPhotos.length);

  return <div className="theme-aquaclean min-h-screen bg-background text-foreground" data-testid={ready ? "aquaclean-ready" : "aquaclean-loading"}>
    <div className="bg-primary px-4 py-2 text-center text-xs font-bold uppercase text-primary-foreground">☀️ Ofertas para aproveitar o verão</div>
    <header className="border-b">
      <div className="mx-auto grid h-20 max-w-5xl grid-cols-3 items-center px-4">
        <Sheet><SheetTrigger asChild><Button variant="ghost" size="icon" aria-label="Abrir menu"><Menu /></Button></SheetTrigger>
          <SheetContent side="left" className="theme-aquaclean"><SheetTitle>Loja Hiper</SheetTitle><SheetDescription>Conheça nossas ofertas.</SheetDescription>
            <nav className="mt-8 grid gap-4"><Link to="/">Início</Link><Link to="/aquaclean">AquaClean</Link><Link to="/game">GameStation Pro</Link><Link to="/potes">Potes herméticos</Link></nav>
          </SheetContent>
        </Sheet>
        <Link to="/" className="text-center text-lg font-extrabold tracking-tight">LOJA <span className="text-primary">HIPER</span></Link>
        <Button variant="ghost" size="icon" aria-label="Abrir carrinho" className="relative justify-self-end" onClick={() => setCartOpen(true)}><ShoppingCart />{cartQty > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-primary px-1.5 text-xs text-primary-foreground">{cartQty}</span>}</Button>
      </div>
    </header>
    <main>
      <section id="produto" className="mx-auto grid max-w-5xl gap-6 px-4 py-6 md:grid-cols-2 md:gap-10">
        <div className="min-w-0 md:sticky md:top-6 md:self-start">
          <div className="relative overflow-hidden rounded-2xl bg-muted" onTouchStart={(e) => { e.currentTarget.dataset['touchStart'] = String(e.touches[0]?.clientX ?? 0); }} onTouchEnd={(e) => { const diff = (e.changedTouches[0]?.clientX ?? 0) - Number(e.currentTarget.dataset['touchStart'] ?? 0); if (Math.abs(diff) > 45) move(diff < 0 ? 1 : -1); }}>
            <img src={aquacleanPhotos[photo]} alt={`AquaClean — foto ${photo + 1}`} width={1024} height={1280} fetchPriority="high" className="aspect-[4/5] w-full object-contain" />
            <button type="button" aria-label="Foto anterior" onClick={() => move(-1)} className="absolute left-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-background/80"><ChevronLeft className="size-5" /></button>
            <button type="button" aria-label="Próxima foto" onClick={() => move(1)} className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-background/80"><ChevronRight className="size-5" /></button>
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-foreground/30 p-2">{aquacleanPhotos.map((src, i) => <button key={src} type="button" aria-label={`Mostrar imagem ${i + 1}`} aria-pressed={i === photo} onClick={() => setPhoto(i)} className={`h-1.5 rounded-full ${i === photo ? "w-4 bg-background" : "w-1.5 bg-background/50"}`} />)}</div>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-2">{aquacleanPhotos.map((src, i) => <button key={src} type="button" aria-label={`Ver foto ${i + 1}`} aria-pressed={i === photo} onClick={() => setPhoto(i)} className={`w-16 shrink-0 overflow-hidden rounded-lg border-2 ${photo === i ? "border-primary" : "border-transparent"}`}><img src={src} alt="" width={80} height={100} fetchPriority="low" className="aspect-[4/5] w-full object-contain" /></button>)}</div>
        </div>
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap gap-2 text-[10px] font-semibold"><span className="rounded-md border bg-muted px-2 py-1">🇧🇷 Envio para o Brasil</span><span className="flex items-center gap-1 rounded-md border bg-muted px-2 py-1"><Truck className="size-3" /> Aspirador portátil</span><span className="rounded-md border bg-muted px-2 py-1">Sem fios</span></div>
          <h1 className="text-[28px] font-bold leading-tight tracking-tight">AquaClean - Bivolt O Aspirador de Piscinas mais Prático do Brasil</h1>
          <a href="#avaliacoes" className="mt-3 inline-block text-sm text-muted-foreground underline underline-offset-4">Veja os relatos de uso do AquaClean</a>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Aspire folhas, areia e sujeiras do fundo da piscina com muito mais praticidade! Sem fios, sem mangueiras e sem precisar entrar na água.</p>
          <div className="mt-5 rounded-2xl bg-secondary p-4 text-center text-secondary-foreground shadow-lg">
            <span className="inline-block rounded-full bg-accent px-4 py-2 text-xs font-bold uppercase text-accent-foreground">☀️ Oferta de verão</span>
            <h2 className="mt-4 flex items-center justify-center gap-2 text-xl font-bold"><Gift className="size-6 text-accent" /> Sua piscina pronta para aproveitar</h2>
            <p className="mt-2 text-sm">Mais tempo curtindo. Menos complicação na limpeza.</p>
            <div className="my-4 h-2 overflow-hidden rounded-full bg-foreground/20"><div className="h-full w-full bg-accent" /></div>
            <div className="rounded-xl bg-background p-3 text-sm font-bold text-foreground">🚚 Praticidade para cuidar da sua piscina</div>
            <div className="mt-2 grid grid-cols-3 gap-2 text-[10px] font-bold"><div className="rounded-lg bg-foreground/15 p-3">🔋<br />Bateria recarregável</div><div className="rounded-lg bg-foreground/15 p-3">💧<br />Uso sem mangueiras</div><div className="rounded-lg bg-foreground/15 p-3">🔄<br />Troca em 7 dias</div></div>
          </div>
          <div className="mt-6"><div className="flex items-center gap-2 text-sm text-muted-foreground"><span className="line-through">{formatBrl(aquacleanReferencePriceCents)}</span><span className="rounded-full bg-secondary px-2 text-[10px] font-bold text-secondary-foreground">-50%</span></div><p className="text-[32px] font-bold leading-tight text-primary">{formatBrl(aquacleanPriceCents)}</p></div>
          <Button className="mt-4 h-12 w-full rounded-full text-base font-bold shadow-md" onClick={() => setPaymentOpen(true)}>Comprar agora</Button>
          <Button variant="outline" className="mt-2 h-12 w-full rounded-full border-primary text-base font-bold text-primary hover:bg-primary/5" onClick={() => { setCartQty((q) => q + 1); setCartOpen(true); }}>Adicionar ao carrinho</Button>
          <div className="mt-5 flex items-center justify-center gap-2 text-xs text-muted-foreground"><ShieldCheck className="size-4" /> Seus dados protegidos</div>
          <Accordion type="multiple" className="mt-6">
            <AccordionItem value="shipping"><AccordionTrigger>Informações do envio</AccordionTrigger><AccordionContent>O prazo e as condições de entrega serão informados quando o pagamento desta oferta estiver disponível.</AccordionContent></AccordionItem>
            <AccordionItem value="returns"><AccordionTrigger>Trocas e devoluções</AccordionTrigger><AccordionContent>Você tem até 7 dias após o recebimento para solicitar devolução, conforme o Código de Defesa do Consumidor.</AccordionContent></AccordionItem>
            <AccordionItem value="specs"><AccordionTrigger>Ficha Técnica</AccordionTrigger><AccordionContent><table className="w-full text-xs"><tbody>{aquacleanSpecs.map(([key, value]) => <tr key={key} className="border-b"><th className="p-3 text-left font-semibold">{key}</th><td className="p-3">{value}</td></tr>)}</tbody></table><p className="mt-3 text-xs text-muted-foreground">*Autonomia e recarga variam conforme as condições de uso. Especificações da descrição do fabricante na referência.</p></AccordionContent></AccordionItem>
          </Accordion>
        </div>
      </section>
      <section className="mx-auto max-w-3xl px-4 py-10">
        <h2 className="mb-5 text-center text-2xl font-bold">Conheça o AquaClean em ação</h2>
        <video src={aquacleanVideo} controls playsInline preload="none" poster={aquacleanPhotos[2]} className="mx-auto max-h-[600px] w-full rounded-2xl bg-muted" aria-label="Vídeo de demonstração do AquaClean" />
        {aquacleanStory.map((story) => <article key={story.title} className="mt-12"><h2 className="text-center text-2xl font-bold md:text-3xl">{story.title}</h2><p className="my-5 text-base leading-relaxed text-muted-foreground">{story.text}</p><img src={story.image} alt={story.title} width={1000} height={1000} loading="lazy" className="h-auto w-full rounded-xl object-contain" /></article>)}
        <h2 className="mt-12 text-center text-2xl font-bold">Características do AquaClean™</h2>
        <div className="my-6 grid gap-3 sm:grid-cols-2">{["Aspirador portátil conduzido manualmente", "Escovação e aspiração do fundo", "Reservatório transparente", "Bateria e funcionamento sem fio", "Botão de ligar", "Acabamento branco e azul"].map((text) => <div key={text} className="flex items-center gap-3 rounded-xl border p-4 text-sm"><Check className="size-5 shrink-0 text-primary" />{text}</div>)}</div>
        <p className="text-center font-bold">AquaClean™: praticidade para limpar, mais tempo para aproveitar!</p>
      </section>
      <section id="avaliacoes" className="mx-auto max-w-5xl scroll-mt-6 px-4 py-12"><h2 className="text-center text-3xl font-bold">Quem usou, conta como foi</h2><p className="mt-3 text-center text-sm text-muted-foreground">Relatos do AquaClean publicados na Carbox Brasil. Não são avaliações de compras na Loja Hiper.</p><div className="mt-8 grid gap-4 sm:grid-cols-2">{aquacleanReviews.map((review) => <article key={review.name} className="rounded-xl border p-5"><h3 className="font-bold">{review.name}</h3><p className="mt-3 text-sm leading-relaxed">{review.text}</p><a href="https://carboxbrasil.com/products/aquaclean2#bk-reviews-section" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-xs text-muted-foreground underline">Fonte: Carbox Brasil</a></article>)}</div></section>
      <section className="bg-muted px-4 py-12"><div className="mx-auto max-w-4xl"><h2 className="text-center text-3xl font-bold">Mais praticidade para sua rotina</h2><p className="mt-3 text-center text-muted-foreground">Conheça os detalhes que fazem a diferença na limpeza.</p><div className="mt-8 grid gap-5 sm:grid-cols-3">{[{ Icon: Truck, title: "Sem fios", text: "Liberdade para conduzir a limpeza." }, { Icon: ShieldCheck, title: "Reservatório transparente", text: "Acompanhe a sujeira recolhida." }, { Icon: RotateCcw, title: "Filtro removível", text: "Praticidade também após o uso." }].map(({ Icon, title, text }) => <div key={title} className="rounded-xl bg-background p-6 text-center"><Icon className="mx-auto mb-4 size-8 text-primary" /><h3 className="font-bold">{title}</h3><p className="mt-2 text-sm text-muted-foreground">{text}</p></div>)}</div></div></section>
      <section id="faq" className="mx-auto max-w-3xl px-4 py-14"><h2 className="mb-6 text-center text-3xl font-bold">Ficou alguma dúvida?</h2><Accordion type="single" collapsible>{aquacleanFaq.map(([question, answer], i) => <AccordionItem key={question} value={String(i)}><AccordionTrigger>{question}</AccordionTrigger><AccordionContent>{answer}</AccordionContent></AccordionItem>)}</Accordion></section>
    </main>
    <footer className="border-t bg-muted px-4 py-10"><div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-3"><div><p className="text-xl font-extrabold">LOJA HIPER</p><p className="mt-3 text-sm text-muted-foreground">Ofertas que valem a pena.</p></div><div><h2 className="font-bold">Menu principal</h2><nav className="mt-4 grid gap-3 text-sm"><Link to="/">Início</Link><a href="#produto">AquaClean</a><a href="#avaliacoes">Relatos de uso</a></nav></div><div><h2 className="font-bold">Precisa de ajuda?</h2><nav className="mt-4 grid gap-3 text-sm"><a href="#faq">Perguntas frequentes</a><a href="#produto">Detalhes do produto</a></nav></div></div><p className="mt-10 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Loja Hiper</p></footer>
    <Sheet open={cartOpen} onOpenChange={setCartOpen}><SheetContent className="theme-aquaclean w-[90%] sm:max-w-md"><SheetTitle>Seu carrinho</SheetTitle><SheetDescription>Confira os produtos adicionados.</SheetDescription>{cartQty > 0 ? <div className="mt-8"><div className="flex gap-4"><img src={aquacleanPhotos[0]} alt="AquaClean no carrinho" width={80} height={100} className="w-20 rounded-lg object-contain" /><div className="min-w-0"><p className="font-bold">AquaClean — Bivolt</p><p className="mt-2 text-primary">{formatBrl(aquacleanPriceCents)}</p><div className="mt-3 flex items-center gap-3"><Button variant="outline" size="icon" aria-label="Diminuir quantidade" onClick={() => setCartQty((q) => Math.max(0, q - 1))}><Minus className="size-4" /></Button><span aria-live="polite" data-testid="cart-quantity">{cartQty}</span><Button variant="outline" size="icon" aria-label="Aumentar quantidade" onClick={() => setCartQty((q) => q + 1)}><Plus className="size-4" /></Button></div></div></div><div className="my-6 flex justify-between border-t pt-5 font-bold"><span>Total</span><span>{formatBrl(aquacleanPriceCents * cartQty)}</span></div><Button className="w-full rounded-full" onClick={() => { setCartOpen(false); setPaymentOpen(true); }}>Continuar compra</Button></div> : <p className="mt-8">Seu carrinho está vazio.</p>}</SheetContent></Sheet>
    <Dialog open={paymentOpen} onOpenChange={setPaymentOpen}><DialogContent className="theme-aquaclean w-[calc(100%-2rem)] rounded-xl"><DialogTitle>Pagamento do AquaClean em preparação</DialogTitle><DialogDescription>Esta oferta ainda não está recebendo pagamentos. O checkout será disponibilizado em breve. Nenhuma cobrança foi gerada.</DialogDescription><Button onClick={() => setPaymentOpen(false)}>Voltar ao produto</Button></DialogContent></Dialog>
  </div>;
}