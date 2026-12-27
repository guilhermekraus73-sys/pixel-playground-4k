import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { formatMxn as formatEuro, mxDiscountPercent as discountPercent, mxInstallmentCents as installmentCents, mxOriginalPriceCents as originalPriceCents, mxPriceCents as productPriceCents, mxSavingsCents as savingsCents, localCheckoutUrl } from "@/lib/product-price";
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

export const Route = createFileRoute("/projetor4")({
  head: () => ({
    meta: [
      { title: "Proyector 4K Gamer Smart X10 Plus con 2 Controles | Proyector 4K Gamer México" },
      { name: "description", content: `Proyector 4K Android 11, WiFi 6, 2 controles inalámbricos y +400 juegos. De ${formatEuro(originalPriceCents)} a ${formatEuro(productPriceCents)}. Envío gratis.` },
      { property: "og:title", content: "Proyector 4K Gamer Smart X10 Plus | Proyector 4K Gamer" },
      { property: "og:description", content: `Cine y consola en una sola caja. De ${formatEuro(originalPriceCents)} a solo ${formatEuro(productPriceCents)}.` },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: IMG[0] },
      { name: "twitter:image", content: IMG[0] },
    ],
  }),
  component: Index,
});

const features = [
  ["🔥", "Decodificación 4K", "Imágenes nítidas y vibrantes en 1080P/720P con compatibilidad 4K. Inmersión total en pantalla gigante."],
  ["🎮", "2 controles inalámbricos", "Plug and play: conecta el receptor USB y juega desde el sofá. Sin drift, botones de silicona silenciosos."],
  ["📲", "Android 11", "Sistema rápido y familiar con tus apps de streaming favoritas."],
  ["📡", "WiFi 6 + Bluetooth", "Streaming sin cortes y conexión del celular, tablet o portátil con un toque."],
  ["🔄", "Proyección 180°", "Proyecta en la pared o incluso en el techo. Encuentra el ángulo perfecto en cualquier lugar."],
  ["⚙️", "Calibración automática", "Olvídate de los ajustes manuales: la imagen siempre queda perfecta."],
];
const box = ["1 Proyector 4K", "2 Controles inalámbricos", "Tarjeta SD con +400 juegos (Nintendo, PS1, PS2, PSP y más)", "1 Receptor USB", "1 Receptor 2.4G", "1 Manual"];
const faqs = [
  ["¿Cuánto tarda la entrega?", "Enviamos en 24–48h. La entrega suele tardar entre 7 y 12 días hábiles, con código de seguimiento."],
  ["¿Funciona sin internet?", "Sí. Los juegos de la tarjeta SD y las entradas HDMI/USB funcionan sin conexión. Para streaming necesitas WiFi."],
  ["¿Puedo devolverlo?", "Sí, tienes 30 días para devolverlo si no quedas satisfecho."],
  ["¿Cuál es el tamaño máximo de imagen?", "Hasta unas 130 pulgadas, según la distancia a la pared."],
];
const reviews = [
  ["Carlos M.", "¡Los niños no lo sueltan! Los juegos retro son un éxito y la imagen es muy buena de noche."],
  ["Lucía S.", "Llegó bien embalado, fácil de configurar. Lo uso para Netflix en el techo del dormitorio 😍"],
  ["Javier P.", "Por el precio es imbatible. Los dos controles funcionan perfectamente."],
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
  const buy = () => { if (checkoutEnabled) window.location.href = localCheckoutUrl(qty); };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <div className="bg-primary py-2 text-center text-sm font-bold text-primary-foreground">
        🚚 Envío gratis en todo México
· Devolución en 30 días
      </div>
      {!checkoutEnabled && <CheckoutClosedBanner lang="es" />}
      <header className="border-b border-border">
        <div className="mx-auto grid max-w-6xl grid-cols-1 justify-items-center gap-1.5 px-4 py-3 sm:flex sm:items-center sm:justify-between sm:py-4">
          <span className="min-w-0 whitespace-nowrap font-display text-xl font-extrabold sm:text-2xl">Proyector <span className="text-primary">4K Gamer</span></span>
          <span className="shrink-0 whitespace-nowrap text-xs text-muted-foreground sm:text-sm">🔒 Compra 100% segura</span>
        </div>
      </header>

      <section className="bg-hero">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:grid-cols-2">
          <div>
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              <img src={IMG[img]} alt="Proyector 4K Gamer X10 Plus" className="aspect-square w-full object-contain" />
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
            <p className="text-sm text-muted-foreground">Nuevo · <b className="text-foreground">2.824 vendidos</b> · ⭐ 4.9 (612 opiniones)</p>
            <h1 className="font-display text-4xl font-extrabold leading-tight md:text-5xl">Proyector 4K Gamer Smart con 2 controles <span className="text-primary">X10 Plus</span></h1>
            <p className="text-muted-foreground">Cine, consola retro y pantalla de trabajo — todo en una sola caja. Convierte cualquier pared en una sala de juegos.</p>

            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-end gap-3">
                <span className="font-display text-5xl font-extrabold text-primary">{formatEuro(productPriceCents)}</span>
                <span className="pb-1 text-lg text-muted-foreground line-through">{formatEuro(originalPriceCents)}</span>
                <span className="mb-1 rounded-full bg-accent px-3 py-1 text-sm font-bold text-accent-foreground">-{discountPercent}%</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">o en 2x de <b className="text-foreground">{formatEuro(installmentCents[0])}</b> + 1x de <b className="text-foreground">{formatEuro(installmentCents[2])}</b> sin intereses · ahorras {formatEuro(savingsCents)}</p>
              <div className="mt-4 rounded-xl bg-muted p-3 text-center text-sm">
                ⏰ La oferta termina en <b className="font-display text-lg text-primary">{h}:{m}:{s}</b>
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-xs text-muted-foreground"><span>Solo 120 unidades en promoción</span><span>quedan 27</span></div>
                <div className="mt-1 h-2 rounded-full bg-muted"><div className="h-2 w-[78%] rounded-full bg-accent" /></div>
              </div>
              <div className="mt-5 flex gap-3">
                <div className="flex items-center rounded-xl border border-border">
                  <button className="px-4 py-3 text-lg" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                  <span className="w-6 text-center font-bold">{qty}</span>
                  <button className="px-4 py-3 text-lg" onClick={() => setQty(qty + 1)}>+</button>
                </div>
                <button onClick={buy} disabled={!checkoutEnabled} className="flex-1 animate-pulse-soft rounded-xl bg-primary py-3 font-display text-lg font-extrabold text-primary-foreground shadow-glow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60">
                  {checkoutEnabled ? "COMPRAR AHORA" : "COMPRA NO DISPONIBLE"}
                </button>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs text-muted-foreground">
                <span>🚚 Envío gratis</span><span>🛡️ Garantía 12 meses</span><span>↩️ 30 días devolución</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center font-display text-3xl font-extrabold md:text-4xl">Por qué es el proyector perfecto para tu casa</h2>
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
        <img src={GIF} alt="Proyector en funcionamiento" className="w-full rounded-2xl border border-border" />
        <div>
          <h2 className="font-display text-3xl font-extrabold">+400 juegos clásicos incluidos 🕹️</h2>
          <p className="mt-3 text-muted-foreground">Nintendo, PS1, PS2, PSP y mucho más en la tarjeta SD. Enciende, coge el mando y juega a dos — sin consola, sin cables.</p>
          <img src={STREAM} alt="Streaming" className="mt-6 w-full rounded-2xl" />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="font-display text-3xl font-extrabold">Descripción</h2>
        <div className="mt-6 space-y-6 leading-relaxed">
          <p className="rounded-xl bg-accent/10 p-4 font-bold text-accent">¡Solo 120 unidades disponibles a precio promocional; asegura la tuya mientras queda stock!</p>
          <h3 className="font-display text-2xl font-bold">🎮 Convierte cualquier pared en una sala de juegos con el proyector 4K 🎮</h3>
          <p>¿Quieres llevar tu experiencia de entretenimiento a otro nivel? Este proyector 4K, con mando inalámbrico y sistema Android 11, va más allá de las películas: convierte tu salón en un verdadero espacio de juegos, permite proyectar reuniones y mucho más. Descubre por qué es el dispositivo perfecto para tu casa u oficina:</p>
          <img src={IMG[2]} alt="Proyector 4K" className="w-full rounded-2xl" />
          <p><b>🔥 Ultra Alta Definición con decodificación 4K:</b> ¡Disfruta tus películas, series y juegos favoritos con una calidad impresionante! Gracias a la compatibilidad 4K y la decodificación de vídeo en 1080P/720P, tendrás imágenes nítidas y vibrantes. Vive cada detalle en pantalla grande con inmersión total.</p>
          <img src={GIF} alt="Proyector en funcionamiento" className="w-full rounded-2xl" />
          <p><b>🎮 Mando inalámbrico intuitivo:</b> ¡sin cables, solo diversión! El mando funciona en modo "conectar y usar" (plug and play); solo conecta el USB y empieza a jugar sin levantarte del sofá. Además, protege tu vista al no tener que acercarte a la pantalla. Ideal para quien busca practicidad y comodidad.</p>
          <img src={IMG[3]} alt="Controles inalámbricos" className="w-full rounded-2xl" />
          <p><b>🔗 Conexión Bluetooth con un solo clic:</b> con un simple toque, conecta tus dispositivos — celular, tablet o portátil — y transmite juegos, fotos o documentos directamente a la pantalla grande. Y lo mejor: la proyección flexible de 180° permite ajustar la imagen fácilmente, en la pared o incluso en el techo.</p>
          <p><b>🎮 Mando inalámbrico de precisión milimétrica:</b> ¡control preciso y cómodo! El mando es sensible, no presenta <i>drift</i> y tiene botones de silicona para una experiencia silenciosa y suave. Los joysticks vuelven al centro con precisión, garantizando una excelente jugabilidad.</p>
          <p><b>📲 Sistema Android 11:</b> ¡rápido, eficiente y familiar! Navega con facilidad y aprovecha todas las ventajas de un sistema Android moderno.</p>
          <p><b>📡 Bluetooth y WiFi 6:</b> ¡streaming sin interrupciones! Comparte tus contenidos favoritos sin cortes y con la mejor calidad.</p>
          <img src={STREAM} alt="Streaming" className="w-full rounded-2xl" />
          <p><b>⚙️ Calibración automática:</b> ¡olvídate de los ajustes manuales! El sistema garantiza que la proyección siempre quede perfecta.</p>
          <p className="font-bold">🎯 ¡Prepárate para vivir una experiencia audiovisual completa! Para juegos, películas o trabajo, este proyector es la elección correcta.</p>
          <button onClick={buy} disabled={!checkoutEnabled} className="w-full rounded-xl bg-primary py-4 font-display text-lg font-extrabold text-primary-foreground shadow-glow disabled:cursor-not-allowed disabled:opacity-60">{checkoutEnabled ? `COMPRAR AHORA · ${formatEuro(productPriceCents)}` : "COMPRA TEMPORALMENTE NO DISPONIBLE"}</button>
        </div>
      </section>

      <section className="bg-card py-16">
        <div className="mx-auto max-w-4xl px-4">
          <h2 className="text-center font-display text-3xl font-extrabold">📦 Qué incluye la caja</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {box.map((b) => <li key={b} className="rounded-xl bg-muted p-4">✅ {b}</li>)}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center font-display text-3xl font-extrabold">Lo que dicen los clientes ⭐⭐⭐⭐⭐</h2>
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
        <h2 className="text-center font-display text-3xl font-extrabold">Preguntas frecuentes</h2>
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

      <footer className="border-t border-border py-8 pb-28 text-center text-sm text-muted-foreground md:pb-8">© 2026 Proyector 4K Gamer · Vendido y enviado por Proyector 4K Gamer</footer>

      <div className="fixed inset-x-0 bottom-0 border-t border-border bg-card p-3 md:hidden">
        <button onClick={buy} disabled={!checkoutEnabled} className="w-full rounded-xl bg-primary py-3 font-display font-extrabold text-primary-foreground shadow-glow disabled:opacity-60">{checkoutEnabled ? `COMPRAR AHORA · ${formatEuro(productPriceCents)}` : "COMPRA NO DISPONIBLE"}</button>
      </div>
    </div>
  );
}
