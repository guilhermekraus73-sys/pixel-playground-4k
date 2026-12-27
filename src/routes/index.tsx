import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { formatEuro, localCheckoutUrl, retroDiscountPercent, retroOriginalPriceCents, retroPriceCents, retroTotalCents } from "@/lib/product-price";
import { Button } from "@/components/ui/button";
import completeSet from "@/assets/retro_complete_set.png.asset.json";
import boxControllers from "@/assets/retro_box_controllers.png.asset.json";
import accessories from "@/assets/retro_accessories.png.asset.json";
import { retroGames, retroConsoles } from "@/lib/retro-catalog";
import { checkoutEnabled } from "@/lib/checkout-status";
import { CheckoutClosedBanner } from "@/components/checkout-closed";

const productPhotos = [
  { src: completeSet.url, alt: "Game Stick com dois comandos, caixa e acessórios" },
  { src: boxControllers.url, alt: "Game Stick e dois comandos junto à embalagem" },
  { src: accessories.url, alt: "Game Stick, comandos, recetor USB e cabos de ligação" },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Game Retrô Ultra – +35.000 jogos e 2 comandos | Projetor 4K Gamer" },
      { name: "description", content: `Consola retro HDMI com +35.000 jogos, 10 consolas e 2 comandos sem fios. Por apenas ${formatEuro(retroPriceCents)}. Envio grátis.` },
      { property: "og:title", content: "Game Retrô Ultra – O game retro mais incrível de todos os tempos" },
      { property: "og:description", content: "+35.000 jogos prontos a jogar. Liga à TV e diverte-te!" },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: completeSet.url },
      { name: "twitter:image", content: completeSet.url },
    ],
    links: [{ rel: "canonical", href: "https://pixel-playground-4k.lovable.app/" }],
  }),
  component: Retro,
});

const seals = [["🔒", "Compra 100% segura"], ["🚚", "Envio grátis para Portugal"], ["📦", "Stock limitado"], ["📍", "Código de rastreio"]];
const reviews = [
  ["Jorge Macedo", "Estava à procura de um jogo para relembrar a infância e encontrei. Chegou rápido, fácil de ligar e os comandos são ótimos. Recomendo!"],
  ["Renata", "Chegou tudo certinho, bem embalado e muito antes do prazo. Os miúdos adoraram!"],
  ["Fábio Sousa", "Gostei imenso! O produto é muito bom, joguei Crash, Mario e Mortal Kombat sem travar. Vale cada cêntimo."],
];
const benefits = [
  ["⚡", "Entrega rápida", "Envio em até 48 horas após a compra."],
  ["🛡️", "Garantia", "30 dias após a entrega do produto."],
  ["🔐", "Segurança", "Compra processada por pagamento seguro."],
  ["⭐", "Satisfação", "Milhares de clientes satisfeitos."],
];

function useCountdown() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const end = new Date(); end.setHours(23, 59, 59, 999);
    const f = () => setT(Math.max(0, end.getTime() - Date.now()));
    f(); const i = setInterval(f, 1000); return () => clearInterval(i);
  }, []);
  const s = Math.floor(t / 1000);
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, "0"));
}

function Buy({ qty }: { qty: number }) {
  if (!checkoutEnabled) {
    return (
      <Button disabled className="h-auto w-full whitespace-normal rounded-lg px-4 py-4 text-base font-black uppercase opacity-60 sm:text-lg">
        🔒 Comprar agora – indisponível
      </Button>
    );
  }
  return (
    <Button
      onClick={() => { window.location.href = localCheckoutUrl(qty, "EUR", "retro"); }}
      className="h-auto w-full whitespace-normal rounded-lg px-4 py-4 text-base font-black uppercase sm:text-lg"
    >
      🎮 Comprar agora – {formatEuro(retroTotalCents(qty))}
    </Button>
  );
}

function Retro() {
  const [qty, setQty] = useState(1);
  const [photoIndex, setPhotoIndex] = useState(0);
  const activePhoto = productPhotos[photoIndex] ?? productPhotos[0];
  const [h, m, s] = useCountdown();
  return (
    <div className="theme-retro min-h-screen bg-background text-foreground">
      <div className="bg-primary px-3 py-2 text-center text-xs font-bold uppercase text-primary-foreground sm:text-sm">
        🚚 Envio grátis para todo Portugal · Devolução em 30 dias
      </div>
      {!checkoutEnabled && <CheckoutClosedBanner lang="pt" />}
      <header className="border-b border-border py-4 text-center">
        <span className="text-2xl font-black italic tracking-tight">GAME<span className="text-primary">RETRÔ</span> <span className="rounded bg-primary px-2 text-base not-italic text-primary-foreground">ULTRA</span></span>
      </header>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2 md:items-center">
        <div className="relative">
          <img src={activePhoto.src} alt={activePhoto.alt} width={768} height={768} className="aspect-square w-full object-contain" />
          <div className="mt-4 flex justify-center gap-3">
            {productPhotos.map((photo, index) => (
              <Button key={photo.src} variant="outline" onClick={() => setPhotoIndex(index)} aria-label={`Ver foto ${index + 1}: ${photo.alt}`} aria-pressed={photoIndex === index} className={`h-20 w-20 overflow-hidden rounded-lg p-1 hover:bg-background ${photoIndex === index ? "border-primary ring-1 ring-primary" : "border-border"}`}>
                <img src={photo.src} alt="" className="h-full w-full object-contain" />
              </Button>
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <p className="text-sm font-bold uppercase text-primary">⭐⭐⭐⭐⭐ 4.9 · +2.000 vendidos</p>
          <h1 className="text-4xl font-black uppercase leading-none md:text-5xl">Game Retrô Ultra</h1>
          <p className="text-lg text-muted-foreground">O melhor game retro de todos os tempos! Mais de <b className="text-foreground">35 mil jogos</b> prontos para jogar. Basta ligar à TV e divertir-te!</p>
          <div className="flex items-end gap-3">
            <span className="text-lg text-muted-foreground line-through">{formatEuro(retroOriginalPriceCents)}</span>
            <span className="text-5xl font-black text-primary">{formatEuro(retroPriceCents)}</span>
            <span className="rounded bg-accent px-2 py-1 text-sm font-black text-accent-foreground">-{retroDiscountPercent}%</span>
          </div>
          <div className="rounded-xl border border-primary bg-card p-3 text-center">
            <p className="text-xs font-bold uppercase text-muted-foreground">A oferta termina em</p>
            <p className="font-mono text-3xl font-black text-primary">{h}:{m}:{s}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-bold">Quantidade:</span>
            <div className="flex items-center rounded-lg border border-border">
              <Button variant="ghost" size="icon" aria-label="Diminuir quantidade" onClick={() => setQty(Math.max(1, qty - 1))}>−</Button>
              <span className="w-8 text-center font-bold">{qty}</span>
              <Button variant="ghost" size="icon" aria-label="Aumentar quantidade" onClick={() => setQty(qty + 1)}>+</Button>
            </div>
          </div>
          <Buy qty={qty} />
          <div className="grid grid-cols-4 gap-2 text-center text-[11px] font-bold uppercase text-muted-foreground">
            {seals.map(([i, t]) => <div key={t} className="rounded-lg bg-card p-2"><div className="text-2xl">{i}</div>{t}</div>)}
          </div>
        </div>
      </section>

      <section className="bg-primary py-12 text-center text-primary-foreground">
        <h2 className="mx-auto max-w-3xl px-4 text-3xl font-black uppercase md:text-4xl">São mais de 35 mil jogos prontos a jogar!</h2>
        <p className="mt-2 text-lg">Basta ligar e divertir-te!</p>
        <p className="mx-auto mt-6 max-w-2xl px-4">O Game Retrô Ultra vem com <b>até 35.000 jogos salvos</b>, podendo ainda guardar o progresso dos teus jogos favoritos.</p>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <h2 className="text-center text-3xl font-black uppercase">Conhece os <span className="text-primary">principais jogos</span></h2>
        <p className="mt-2 text-center text-muted-foreground">São milhares de jogos, já prontos a usar!</p>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6" aria-label="Capas dos jogos">
          {retroGames.map((game) => (
            <figure key={game.name} className="overflow-hidden rounded-lg border border-border bg-card">
              <div className="flex aspect-[4/3] items-center justify-center bg-background p-3 sm:p-4">
                <img src={game.src} alt={`Capa de ${game.name}`} loading="lazy" width={360} height={270} className="h-full w-full object-contain" />
              </div>
              <figcaption className="border-t border-border px-3 py-3 text-center text-sm font-extrabold sm:text-base">{game.name}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-center text-xl font-bold">Com toda a certeza, <span className="text-primary">tens aqui o teu jogo preferido!</span></p>
      </section>

      <section className="bg-card py-14">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h2 className="text-3xl font-black uppercase">Mais de <span className="text-primary">10 consolas</span> num único aparelho</h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5" aria-label="Fotografias das consolas">
            {retroConsoles.map((console) => (
              <figure key={console.name} className="rounded-lg border border-border bg-background p-3">
                <img src={console.src} alt={`Consola ${console.name}`} loading="lazy" width={240} height={180} className="aspect-[4/3] w-full object-contain" />
                <figcaption className="mt-3 text-sm font-black text-primary">{console.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl items-center gap-8 px-4 py-12 md:grid-cols-2">
        <img src={accessories.url} alt="Conjunto Game Stick com dois comandos, recetor e cabos" loading="lazy" width={768} height={768} className="aspect-square w-full object-contain" />
        <div>
          <h2 className="text-3xl font-black uppercase">Liga à TV.<br /><span className="text-primary">E começa a jogar!</span></h2>
          <p className="mt-4 text-lg text-muted-foreground">Um aparelho compacto, dois comandos sem fios e os acessórios de ligação. Os teus clássicos favoritos, prontos para uma tarde de jogos em casa.</p>
        </div>
      </section>

      <section className="py-10 text-center">
        <p className="text-2xl font-black uppercase">Chegou o teu momento, <span className="text-primary">aproveita!</span></p>
        <div className="mx-auto mt-6 max-w-md px-4"><Buy qty={qty} /></div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <h2 className="text-center text-4xl font-black uppercase">Vê quem <span className="bg-primary px-2 text-primary-foreground">comprou e aprovou!</span></h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {reviews.map(([n, t]) => (
            <div key={n} className="rounded-2xl border border-border bg-card p-5">
              <p className="text-accent">★★★★★</p>
              <p className="mt-2 text-sm text-muted-foreground">"{t}"</p>
              <p className="mt-3 font-black text-primary">{n}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-card py-14">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 text-center md:flex-row md:text-left">
          <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-accent text-6xl">✔</div>
          <div>
            <h2 className="text-3xl font-black uppercase text-primary">Garantia Hiper!</h2>
            <p className="mt-2 text-muted-foreground">Caso o produto apresente algum defeito dentro de 30 dias após a receção, enviamos-te um produto novo, sem necessidade de devolver o antigo!</p>
            <p className="mt-2 font-bold">O teu produto ou o teu dinheiro de volta!</p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 py-14 sm:grid-cols-2 md:grid-cols-4">
        {benefits.map(([i, t, d]) => (
          <div key={t} className="rounded-2xl border border-primary p-5 text-center">
            <div className="text-4xl">{i}</div>
            <p className="mt-2 font-black uppercase text-primary">{t}</p>
            <p className="text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>

      <section className="px-4 pb-16 text-center">
        <h2 className="text-3xl font-black uppercase">Aproveita o nosso <span className="text-primary">esquenta</span> e adquire o teu!</h2>
        <div className="mx-auto mt-6 max-w-md"><Buy qty={qty} /></div>
      </section>

      <footer className="border-t border-border py-6 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Projetor 4K Gamer · Todos os direitos reservados</footer>
    </div>
  );
}
