import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { discountPercent, formatEuro, installmentCents, originalPriceCents, productPriceCents, productTotalCents, localCheckoutUrl, savingsCents } from "@/lib/product-price";
import { checkoutEnabled } from "@/lib/checkout-status";
import { CheckoutClosedBanner } from "@/components/checkout-closed";

const IMG = [
  "https://mimolar.online/cdn/shop/files/imagem-do-whatsapp-de-2024-09-17-as-11-36-50_0045c032-ae0d2183240e62c4df17265848858515-640-0_1024x.webp?v=1793143238",
  "https://mimolar.online/cdn/shop/files/171620251-1280-auto-d367819b8c5376172217265851465510-640-0_1024x.webp?v=1793143239",
  "https://cdn.shopify.com/s/files/1/0674/1288/5681/files/D_NQ_NP_738251-MLB78667076565_082024-O.webp?v=1728908009",
  "https://cdn.shopify.com/s/files/1/0674/1288/5681/files/D_NQ_NP_895231-MLB78421634410_082024-O.webp?v=1728908035",
];
const GIF = "https://cdn.shopify.com/s/files/1/0674/1288/5681/files/sonyprojetor61.gif?v=1728908606";
const STREAM = "https://cdn.shopify.com/s/files/1/0674/1288/5681/files/featured_Dare_to_Stream_SR_v6.webp?v=1728908424";

export const Route = createFileRoute("/projetor")({
  head: () => ({
    meta: [
      { title: "Projetor 4K Gamer Smart X10 Plus com 2 Comandos | Projetor 4K Gamer" },
      { name: "description", content: `Projetor 4K Android 11, WiFi 6, 2 comandos sem fio e +400 jogos. De ${formatEuro(originalPriceCents)} por ${formatEuro(productPriceCents)}. Envio grátis.` },
      { property: "og:title", content: "Projetor 4K Gamer Smart X10 Plus | Projetor 4K Gamer" },
      { property: "og:description", content: `Cinema e consola numa só caixa. De ${formatEuro(originalPriceCents)} por apenas ${formatEuro(productPriceCents)}.` },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: IMG[0] },
      { name: "twitter:image", content: IMG[0] },
    ],
  }),
  component: Index,
});

const features = [
  ["🔥", "Decodificação 4K", "Imagens nítidas e vibrantes em 1080P/720P com compatibilidade 4K. Imersão total no ecrã gigante."],
  ["🎮", "2 comandos sem fio", "Plug and play: liga o recetor USB e joga do sofá. Sem drift, botões de silicone silenciosos."],
  ["📲", "Android 11", "Sistema rápido e familiar com as tuas apps de streaming favoritas."],
  ["📡", "WiFi 6 + Bluetooth", "Streaming sem interrupções e ligação do telemóvel, tablet ou portátil com um toque."],
  ["🔄", "Projeção 180°", "Projeta na parede ou até no teto. Encontra o ângulo perfeito em qualquer lugar."],
  ["⚙️", "Calibração automática", "Esquece ajustes manuais: a imagem fica sempre perfeita."],
];
const box = ["1 Projetor 4K", "2 Comandos sem fio", "Cartão SD com +400 jogos (Nintendo, PS1, PS2, PSP e mais)", "1 Recetor USB", "1 Recetor 2.4G", "1 Manual"];
const faqs = [
  ["Quanto tempo demora a entrega?", "Enviamos em 24–48h. A entrega demora normalmente entre 7 e 12 dias úteis, com código de rastreio."],
  ["Funciona sem internet?", "Sim. Os jogos do cartão SD e entradas HDMI/USB funcionam offline. Para streaming precisas de WiFi."],
  ["Posso devolver?", "Sim, tens 30 dias para devolução caso não fiques satisfeito."],
  ["Qual o tamanho máximo de imagem?", "Até cerca de 130 polegadas, dependendo da distância à parede."],
];
const reviews = [
  ["Ricardo M.", "Os miúdos não largam! Os jogos retro são um sucesso e a imagem é muito boa à noite."],
  ["Ana S.", "Chegou bem embalado, fácil de configurar. Uso para Netflix no teto do quarto 😍"],
  ["João P.", "Pelo preço é imbatível. Os dois comandos funcionam perfeitamente."],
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

function Index() {
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [open, setOpen] = useState<number | null>(0);
  const [h, m, s] = useCountdown();
  const buy = () => { if (checkoutEnabled) window.location.href = localCheckoutUrl(qty, "EUR", "projector-pt"); };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="bg-primary py-2 text-center text-sm font-bold text-primary-foreground">
        🚚 Envio grátis em compras acima de €20,00 
· Devolução em 30 dias
      </div>
      {!checkoutEnabled && <CheckoutClosedBanner lang="pt" />}
      <header className="border-b border-border">
        <div className="mx-auto grid max-w-6xl grid-cols-1 justify-items-center gap-1.5 px-4 py-3 sm:flex sm:items-center sm:justify-between sm:py-4">
          <span className="min-w-0 whitespace-nowrap font-display text-xl font-extrabold sm:text-2xl">Projetor <span className="text-primary">4K Gamer</span></span>
          <span className="shrink-0 whitespace-nowrap text-xs text-muted-foreground sm:text-sm">🔒 Compra 100% segura</span>
        </div>
      </header>

      <section className="bg-hero">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:grid-cols-2">
          <div>
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <img src={IMG[img]} alt="Projetor 4K Gamer X10 Plus" className="aspect-square w-full object-contain" />
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {IMG.map((src, i) => (
                <button key={src} onClick={() => setImg(i)} className={`overflow-hidden rounded-lg border-2 ${i === img ? "border-primary" : "border-border"}`}>
                  <img src={src} alt="" className="aspect-square w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <p className="text-sm text-muted-foreground">Novo · <b className="text-foreground">2.824 vendidos</b> · ⭐ 4.9 (612 avaliações)</p>
            <h1 className="font-display text-4xl font-extrabold leading-tight md:text-5xl">Projetor 4K Gamer Smart com 2 comandos <span className="text-primary">X10 Plus</span></h1>
            <p className="text-muted-foreground">Cinema, consola retro e ecrã de trabalho — tudo numa só caixa. Transforma qualquer parede numa sala de jogos.</p>

            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-end gap-3">
                <span className="font-display text-5xl font-extrabold text-primary">{formatEuro(productPriceCents)}</span>
                <span className="pb-1 text-lg text-muted-foreground line-through">{formatEuro(originalPriceCents)}</span>
                <span className="mb-1 rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">-{discountPercent}%</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">ou em 2x de <b className="text-foreground">{formatEuro(installmentCents[0])}</b> + 1x de <b className="text-foreground">{formatEuro(installmentCents[2])}</b> sem juros · poupas {formatEuro(savingsCents)}</p>
              <div className="mt-4 rounded-xl bg-muted p-3 text-center text-sm">
                ⏰ Oferta termina em <b className="font-display text-lg text-primary">{h}:{m}:{s}</b>
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-xs text-muted-foreground"><span>Apenas 120 unidades em promoção</span><span>restam 27</span></div>
                <div className="mt-1 h-2 rounded-full bg-muted"><div className="h-2 w-[78%] rounded-full bg-accent" /></div>
              </div>
              <div className="mt-5 flex gap-3">
                <div className="flex items-center rounded-xl border border-border">
                  <button className="px-4 py-3 text-lg" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                  <span className="w-6 text-center font-bold">{qty}</span>
                  <button className="px-4 py-3 text-lg" onClick={() => setQty(qty + 1)}>+</button>
                </div>
                <button onClick={buy} disabled={!checkoutEnabled} className="flex-1 animate-pulse-soft rounded-xl bg-primary py-3 font-display text-lg font-extrabold text-primary-foreground shadow-glow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60">
                  {checkoutEnabled ? "COMPRAR AGORA" : "COMPRA INDISPONÍVEL"}
                </button>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs text-muted-foreground">
                <span>🚚 Envio grátis</span><span>🛡️ Garantia 12 meses</span><span>↩️ 30 dias devolução</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center font-display text-3xl font-extrabold md:text-4xl">Porque é o projetor perfeito para tua casa</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([e, t, d]) => (
            <div key={t} className="rounded-2xl border border-border bg-card p-6 transition hover:border-primary">
              <div className="text-3xl">{e}</div>
              <h3 className="mt-3 font-display text-xl font-bold">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 md:grid-cols-2">
        <img src={GIF} alt="Projetor em funcionamento" className="w-full rounded-2xl border border-border" />
        <div>
          <h2 className="font-display text-3xl font-extrabold">+400 jogos clássicos incluídos 🕹️</h2>
          <p className="mt-3 text-muted-foreground">Nintendo, PS1, PS2, PSP e muito mais no cartão SD. Liga, pega no comando e joga a dois — sem consola, sem cabos.</p>
          <img src={STREAM} alt="Streaming" className="mt-6 w-full rounded-2xl" />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="font-display text-3xl font-extrabold">Descrição</h2>
        <div className="mt-6 space-y-6 leading-relaxed">
          <p className="rounded-xl bg-accent/10 p-4 font-bold text-accent">Apenas 120 unidades disponíveis a preço promocional; garante a tua enquanto ainda temos stock!</p>
          <h3 className="font-display text-2xl font-bold">🎮 Transforma qualquer parede numa sala de jogos com o projetor 4K 🎮</h3>
          <p>Queres levar a tua experiência de entretenimento a outro nível? Este projetor 4K, com comando sem fio e sistema Android 11, vai além dos filmes: transforma a tua sala num verdadeiro espaço de jogos, permite fazer projeções para reuniões e muito mais. Descobre porque é o dispositivo perfeito para a tua casa ou escritório:</p>
          <img src={IMG[2]} alt="Projetor 4K" className="w-full rounded-2xl" />
          <p><b>🔥 Ultra Alta Definição com decodificação 4K:</b> Aproveita os teus filmes, séries e jogos favoritos com uma qualidade impressionante! Graças à compatibilidade com 4K e à decodificação de vídeo em 1080P/720P, terás imagens nítidas e vibrantes. Vive cada detalhe no ecrã grande com imersão total.</p>
          <img src={GIF} alt="Projetor em funcionamento" className="w-full rounded-2xl" />
          <p><b>🎮 Comando sem fio intuitivo:</b> sem cabos, só diversão! O comando sem fio funciona no sistema "ligar e usar" (plug and play); basta ligar o USB e começar a jogar, sem sair do sofá. Além disso, protege a tua visão, evitando que precises de te aproximar do ecrã. Ideal para quem procura praticidade e conforto.</p>
          <img src={IMG[3]} alt="Comandos sem fio" className="w-full rounded-2xl" />
          <p><b>🔗 Ligação Bluetooth com um único clique:</b> com um simples toque, liga os teus dispositivos — seja telemóvel, tablet ou portátil — e transmite jogos, fotos ou documentos diretamente para o ecrã grande. E o melhor: a projeção flexível de 180° permite ajustar a imagem facilmente, na parede ou até no teto!</p>
          <p><b>🎮 Comando sem fio com precisão milimétrica:</b> controlo preciso e confortável! O comando é sensível, não apresenta <i>drift</i> e tem botões de silicone para uma experiência silenciosa e suave. Os analógicos voltam ao centro com precisão, garantindo excelente jogabilidade em qualquer jogo.</p>
          <p><b>📲 Sistema Android 11:</b> rápido, eficiente e familiar! Navega com facilidade e aproveita todas as vantagens de um sistema Android moderno, pensado para oferecer a melhor experiência.</p>
          <p><b>📡 Bluetooth e WiFi 6:</b> streaming sem interrupções! Partilha os teus conteúdos favoritos sem cortes e com a melhor qualidade.</p>
          <img src={STREAM} alt="Streaming" className="w-full rounded-2xl" />
          <p><b>⚙️ Calibração automática:</b> esquece os ajustes manuais! O sistema garante que a projeção fica sempre perfeita.</p>
          <p className="font-bold">🎯 Prepara-te para viver uma experiência audiovisual completa! Seja para jogos, filmes ou trabalho, este projetor é a escolha certa.</p>
          <button onClick={buy} disabled={!checkoutEnabled} className="w-full rounded-xl bg-primary py-4 font-display text-lg font-extrabold text-primary-foreground shadow-glow disabled:cursor-not-allowed disabled:opacity-60">{checkoutEnabled ? `COMPRAR AGORA · ${formatEuro(productPriceCents)}` : "COMPRA TEMPORARIAMENTE INDISPONÍVEL"}</button>
        </div>
      </section>

      <section className="bg-card py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-center font-display text-3xl font-extrabold">📦 O que vem na caixa</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {box.map((b) => <li key={b} className="rounded-xl bg-muted p-4">✅ {b}</li>)}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center font-display text-3xl font-extrabold">O que dizem os clientes ⭐⭐⭐⭐⭐</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {reviews.map(([n, r]) => (
            <div key={n} className="rounded-2xl border border-border bg-card p-6">
              <div className="text-primary">★★★★★</div>
              <p className="mt-3">"{r}"</p>
              <p className="mt-4 text-sm font-bold text-muted-foreground">{n} · Compra verificada</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-16">
        <h2 className="text-center font-display text-3xl font-extrabold">Perguntas frequentes</h2>
        <div className="mt-8 space-y-3">
          {faqs.map(([q, a], i) => (
            <div key={q} className="rounded-xl border border-border bg-card">
              <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full justify-between p-4 text-left font-bold">
                {q}<span className="text-primary">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && <p className="px-4 pb-4 text-sm text-muted-foreground">{a}</p>}
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border py-8 pb-28 text-center text-sm text-muted-foreground md:pb-8">© 2026 Projetor 4K Gamer · Vendido e enviado pela Projetor 4K Gamer</footer>

      <div className="fixed inset-x-0 bottom-0 border-t border-border bg-card p-3 md:hidden">
        <button onClick={buy} disabled={!checkoutEnabled} className="w-full rounded-xl bg-primary py-3 font-display font-extrabold text-primary-foreground shadow-glow disabled:opacity-60">{checkoutEnabled ? `COMPRAR AGORA · ${formatEuro(productPriceCents)}` : "COMPRA INDISPONÍVEL"}</button>
      </div>
    </div>
  );
}
