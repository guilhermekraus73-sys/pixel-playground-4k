import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { italianDiscountPercent as discountPercent, formatEuro, italianInstallmentCents as installmentCents, originalPriceCents, italianPriceCents as productPriceCents, localCheckoutUrl, italianSavingsCents as savingsCents } from "@/lib/product-price";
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

export const Route = createFileRoute("/projetor3")({
  head: () => ({
    meta: [
      { title: "Proiettore 4K Gamer Smart X10 Plus con 2 Controller | Proiettore 4K Gamer" },
      { name: "description", content: `Proiettore 4K Android 11, WiFi 6, 2 controller wireless e oltre 400 giochi. Da ${formatEuro(originalPriceCents)} a ${formatEuro(productPriceCents)}. Spedizione gratuita in tutta Italia, senza importo minimo.` },
      { property: "og:title", content: "Proiettore 4K Gamer Smart X10 Plus | Proiettore 4K Gamer" },
      { property: "og:description", content: `Cinema e console in un unico dispositivo. Da ${formatEuro(originalPriceCents)} a soli ${formatEuro(productPriceCents)}.` },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: IMG[0] },
      { name: "twitter:image", content: IMG[0] },
    ],
  }),
  component: Index,
});

const features = [
  ["🔥", "Decodifica 4K", "Immagini nitide e vivaci in 1080P/720P con compatibilità 4K. Immersione totale su uno schermo gigante."],
  ["🎮", "2 controller wireless", "Plug and play: collega il ricevitore USB e gioca dal divano. Senza drift, con pulsanti in silicone silenziosi."],
  ["📲", "Android 11", "Un sistema veloce e intuitivo con le tue app di streaming preferite."],
  ["📡", "WiFi 6 + Bluetooth", "Streaming senza interruzioni e collegamento di smartphone, tablet o portatile con un tocco."],
  ["🔄", "Proiezione a 180°", "Proietta sulla parete o persino sul soffitto. Trova l’angolazione perfetta ovunque."],
  ["⚙️", "Calibrazione automatica", "Dimentica le regolazioni manuali: l’immagine è sempre perfetta."],
];
const box = ["1 Proiettore 4K", "2 Controller wireless", "Scheda SD con oltre 400 giochi (Nintendo, PS1, PS2, PSP e altri)", "1 Ricevitore USB", "1 Ricevitore 2.4G", "1 Manuale"];
const faqs = [
  ["Quanto tempo richiede la consegna?", "Spediamo entro 24–48 ore. La consegna richiede normalmente da 7 a 12 giorni lavorativi, con codice di tracciamento."],
  ["Funziona senza internet?", "Sì. I giochi sulla scheda SD e gli ingressi HDMI/USB funzionano offline. Per lo streaming serve una connessione WiFi."],
  ["Posso restituirlo?", "Sì, hai 30 giorni per restituirlo se non sei soddisfatto."],
  ["Qual è la dimensione massima dell’immagine?", "Fino a circa 130 pollici, a seconda della distanza dalla parete."],
];
const reviews = [
  ["Carlos M.", "I bambini non lo lasciano più! I giochi retrò sono un successo e l’immagine è molto buona di sera."],
  ["Lucía S.", "È arrivato ben imballato ed è facile da configurare. Lo uso per Netflix sul soffitto della camera 😍"],
  ["Javier P.", "A questo prezzo è imbattibile. Entrambi i controller funzionano perfettamente."],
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
  const buy = () => { if (checkoutEnabled) window.location.href = localCheckoutUrl(qty, "EUR"); };

  return (
    <div lang="it" className="min-h-screen bg-background font-sans text-foreground">
      <div className="bg-primary py-2 text-center text-sm font-bold text-primary-foreground">
        <span className="block">🚚 Spedizione gratuita in tutta Italia</span>
        <span className="block">Senza importo minimo · Reso entro 30 giorni</span>
      </div>
      {!checkoutEnabled && <CheckoutClosedBanner lang="it" />}
      <header className="border-b border-border">
        <div className="mx-auto grid max-w-6xl grid-cols-1 justify-items-center gap-1.5 px-4 py-3 sm:flex sm:items-center sm:justify-between sm:py-4">
          <span className="min-w-0 whitespace-nowrap font-display text-xl font-extrabold sm:text-2xl">Proiettore <span className="text-primary">4K Gamer</span></span>
          <span className="shrink-0 whitespace-nowrap text-xs text-muted-foreground sm:text-sm">🔒 Acquisto 100% sicuro</span>
        </div>
      </header>

      <section className="bg-hero">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:grid-cols-2">
          <div>
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <img src={IMG[img]} alt="Proiettore 4K Gamer X10 Plus" className="aspect-square w-full object-contain" />
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {IMG.map((src, i) => (
                <Button variant="ghost" key={src} onClick={() => setImg(i)} aria-label={`Foto prodotto ${i + 1}`} aria-pressed={i === img} className={`h-auto p-0 overflow-hidden rounded-lg border-2 ${i === img ? "border-primary" : "border-border"}`}>
                  <img src={src} alt="" className="aspect-square w-full object-contain" />
                </Button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <p className="text-sm text-muted-foreground">Nuovo · <b className="text-foreground">2.824 venduti</b> · ⭐ 4.9 (612 recensioni)</p>
            <h1 className="font-display text-4xl font-extrabold leading-tight md:text-5xl">Proiettore 4K Gamer Smart con 2 controller <span className="text-primary">X10 Plus</span></h1>
            <p className="text-muted-foreground">Cinema, console retrò e schermo per il lavoro — tutto in un unico dispositivo. Trasforma qualsiasi parete in una sala giochi.</p>

            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-end gap-3">
                <span className="font-display text-5xl font-extrabold text-primary">{formatEuro(productPriceCents)}</span>
                <span className="pb-1 text-lg text-muted-foreground line-through">{formatEuro(originalPriceCents)}</span>
                <span className="mb-1 rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">-{discountPercent}%</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">oppure 2 rate da <b className="text-foreground">{formatEuro(installmentCents[0])}</b> + 1x de <b className="text-foreground">{formatEuro(installmentCents[2])}</b> senza interessi · risparmi {formatEuro(savingsCents)}</p>
              <div className="mt-4 rounded-xl bg-muted p-3 text-center text-sm">
                ⏰ L’offerta termina tra <b className="font-display text-lg text-primary">{h}:{m}:{s}</b>
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-xs text-muted-foreground"><span>Solo 120 unità in promozione</span><span>ne restano 27</span></div>
                <div className="mt-1 h-2 rounded-full bg-muted"><div className="h-2 w-[78%] rounded-full bg-accent" /></div>
              </div>
              <div className="mt-5 flex gap-3">
                <div className="flex items-center rounded-xl border border-border">
                  <Button variant="ghost" aria-label="Riduci quantità" className="h-auto px-4 py-3 text-lg" onClick={() => setQty(Math.max(1, qty - 1))}>−</Button>
                  <span className="w-6 text-center font-bold">{qty}</span>
                  <Button variant="ghost" aria-label="Aumenta quantità" className="h-auto px-4 py-3 text-lg" onClick={() => setQty(qty + 1)}>+</Button>
                </div>
                <Button onClick={buy} disabled={!checkoutEnabled} className="h-auto min-w-0 flex-1 whitespace-normal animate-pulse-soft rounded-xl bg-primary py-3 font-display text-lg font-extrabold text-primary-foreground shadow-glow transition hover:brightness-110 disabled:opacity-60">
                  {checkoutEnabled ? "ACQUISTA ORA" : "ACQUISTO NON DISPONIBILE"}
                </Button>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs text-muted-foreground">
                <span>🚚 Spedizione gratuita in tutta Italia, senza importo minimo</span><span>🛡️ Garanzia di 12 mesi</span><span>↩️ Reso entro 30 giorni</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center font-display text-3xl font-extrabold md:text-4xl">Perché è il proiettore perfetto per la tua casa</h2>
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
        <img src={GIF} alt="Proiettore in funzione" className="w-full rounded-2xl border border-border" />
        <div>
          <h2 className="font-display text-3xl font-extrabold">Oltre 400 giochi classici inclusi 🕹️</h2>
          <p className="mt-3 text-muted-foreground">Nintendo, PS1, PS2, PSP e tanti altri sulla scheda SD. Accendi, prendi il controller e gioca in due — senza console, senza cavi.</p>
          <img src={STREAM} alt="Streaming" className="mt-6 w-full rounded-2xl" />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="font-display text-3xl font-extrabold">Descrizione</h2>
        <div className="mt-6 space-y-6 leading-relaxed">
          <p className="rounded-xl bg-accent/10 p-4 font-bold text-accent">Solo 120 unità disponibili al prezzo promozionale: assicurati la tua finché sono disponibili!</p>
          <h3 className="font-display text-2xl font-bold">🎮 Trasforma qualsiasi parete in una sala giochi con il proiettore 4K 🎮</h3>
          <p>Vuoi portare il tuo intrattenimento a un altro livello? Questo proiettore 4K, con controller wireless e sistema Android 11, va oltre i film: trasforma il soggiorno in una vera sala giochi, permette di proiettare presentazioni e molto altro. Scopri perché è il dispositivo perfetto per la casa o l’ufficio:</p>
          <img src={IMG[2]} alt="Proiettore 4K" className="w-full rounded-2xl" />
          <p><b>🔥 Ultra alta definizione con decodifica 4K:</b> Goditi film, serie e giochi preferiti con una qualità straordinaria! Grazie alla compatibilità 4K e alla decodifica video in 1080P/720P, avrai immagini nitide e vivaci. Vivi ogni dettaglio sul grande schermo con un’immersione totale.</p>
          <img src={GIF} alt="Proiettore in funzione" className="w-full rounded-2xl" />
          <p><b>🎮 Controller wireless intuitivo:</b> Niente cavi, solo divertimento! Il controller funziona in modalità plug and play: basta collegare il ricevitore USB e iniziare a giocare senza alzarsi dal divano. Puoi restare comodamente a distanza dallo schermo. Ideale per chi cerca praticità e comfort.</p>
          <img src={IMG[3]} alt="Controller wireless" className="w-full rounded-2xl" />
          <p><b>🔗 Connessione Bluetooth con un solo clic:</b> Con un semplice tocco, collega i tuoi dispositivi — smartphone, tablet o portatile — e trasmetti giochi, foto o documenti direttamente sul grande schermo. La proiezione flessibile a 180° permette di regolare facilmente l’immagine sulla parete o persino sul soffitto.</p>
          <p><b>🎮 Controller wireless di precisione:</b> Controllo preciso e comodo! Il controller è reattivo, non presenta <i>drift</i> e dispone di pulsanti in silicone per un’esperienza silenziosa e fluida. Gli stick analogici tornano al centro con precisione, garantendo un’ottima giocabilità.</p>
          <p><b>📲 Sistema Android 11:</b> Veloce, efficiente e intuitivo! Naviga facilmente e approfitta di tutti i vantaggi di un sistema Android moderno.</p>
          <p><b>📡 Bluetooth e WiFi 6:</b> Streaming senza interruzioni! Condividi i tuoi contenuti preferiti senza blocchi e con la migliore qualità.</p>
          <img src={STREAM} alt="Streaming" className="w-full rounded-2xl" />
          <p><b>⚙️ Calibrazione automatica:</b> Dimentica le regolazioni manuali! Il sistema assicura una proiezione sempre perfetta.</p>
          <p className="font-bold">🎯 Preparati a vivere un’esperienza audiovisiva completa! Per giochi, film o lavoro, questo proiettore è la scelta giusta.</p>
          <Button onClick={buy} disabled={!checkoutEnabled} className="h-auto w-full whitespace-normal rounded-xl bg-primary py-4 font-display text-lg font-extrabold text-primary-foreground shadow-glow disabled:opacity-60">{checkoutEnabled ? `ACQUISTA ORA · ${formatEuro(productPriceCents)}` : "ACQUISTO TEMPORANEAMENTE NON DISPONIBILE"}</Button>
        </div>
      </section>

      <section className="bg-card py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-center font-display text-3xl font-extrabold">📦 Cosa contiene la confezione</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {box.map((b) => <li key={b} className="rounded-xl bg-muted p-4">✅ {b}</li>)}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center font-display text-3xl font-extrabold">Cosa dicono i clienti ⭐⭐⭐⭐⭐</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {reviews.map(([n, r]) => (
            <div key={n} className="rounded-2xl border border-border bg-card p-6">
              <div className="text-primary">★★★★★</div>
              <p className="mt-3">"{r}"</p>
              <p className="mt-4 text-sm font-bold text-muted-foreground">{n} · Acquisto verificato</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-16">
        <h2 className="text-center font-display text-3xl font-extrabold">Domande frequenti</h2>
        <div className="mt-8 space-y-3">
          {faqs.map(([q, a], i) => (
            <div key={q} className="rounded-xl border border-border bg-card">
              <Button variant="ghost" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="h-auto w-full whitespace-normal justify-between p-4 text-left font-bold">
                {q}<span className="text-primary">{open === i ? "−" : "+"}</span>
              </Button>
              {open === i && <p className="px-4 pb-4 text-sm text-muted-foreground">{a}</p>}
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border py-8 pb-28 text-center text-sm text-muted-foreground md:pb-8">© 2026 Proiettore 4K Gamer · Venduto e spedito da Proiettore 4K Gamer</footer>

      <div className="fixed inset-x-0 bottom-0 border-t border-border bg-card p-3 md:hidden">
        <Button onClick={buy} disabled={!checkoutEnabled} className="h-auto w-full whitespace-normal rounded-xl bg-primary py-3 font-display font-extrabold text-primary-foreground shadow-glow disabled:opacity-60">{checkoutEnabled ? `ACQUISTA ORA · ${formatEuro(productPriceCents)}` : "ACQUISTO NON DISPONIBILE"}</Button>
      </div>
    </div>
  );
}
