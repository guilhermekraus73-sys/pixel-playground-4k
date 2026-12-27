import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { formatMxn, localCheckoutUrl, potesDiscountPercent, potesOriginalPriceCents, potesPriceCents } from "@/lib/product-price";
import kit from "@/assets/potes-kit-24.png.asset.json";
import tamanos from "@/assets/potes-tamanos.png.asset.json";
import beneficios from "@/assets/potes-beneficios.png.asset.json";
import alacena from "@/assets/potes-alacena.webp.asset.json";
import cocina from "@/assets/potes-cocina.webp.asset.json";
import dConservados from "@/assets/potes-desc-conservados.jpg.asset.json";
import dCaracteristicas from "@/assets/potes-desc-caracteristicas.jpg.asset.json";
import dSilicona from "@/assets/potes-desc-silicona-bpa.jpg.asset.json";
import dUso from "@/assets/potes-desc-uso.jpg.asset.json";
import dMedidas from "@/assets/potes-desc-medidas.jpg.asset.json";
import { checkoutEnabled } from "@/lib/checkout-status";
import { CheckoutClosedBanner } from "@/components/checkout-closed";

const IMGS = [kit, tamanos, beneficios, alacena, cocina].map((a) => a.url);
const TITLE = "MaxLock® Set de 24 Contenedores Herméticos + Regalo | Envío gratis México";
const DESC = `Organiza tu cocina con 24 contenedores herméticos libres de BPA, apilables y con 4 trabas. De ${formatMxn(potesOriginalPriceCents)} a solo ${formatMxn(potesPriceCents)}.`;

export const Route = createFileRoute("/potes")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "product" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Potes,
});

const benefits = [
  ["🔒", "Cierre 100% hermético", "Anillo de silicona y 4 trabas de presión: no entra aire ni humedad. Galletas crujientes y cereales frescos por semanas."],
  ["📦", "Apilables y modulares", "Encajan perfecto en la alacena o el refrigerador. Ahorra espacio y ve todo de un vistazo."],
  ["🌿", "Libres de BPA", "Material de grado alimenticio, no tóxico. Seguro para toda tu familia."],
  ["❄️", "Resisten frío y calor", "Úsalos en alacena, refrigerador o congelador sin que se deformen."],
  ["🧽", "Fáciles de lavar", "El anillo de silicona se retira para una limpieza higiénica, sin residuos."],
  ["🐜", "Adiós plagas y olores", "El sellado bloquea insectos, humedad y olores. Tu despensa siempre limpia."],
];
const box = ["6 contenedores bajos de 550 ml", "6 contenedores medianos de 550 ml", "4 contenedores altos de 550 ml", "4 contenedores de 2,2 L", "4 contenedores extra altos de 2,2 L", "🎁 Regalo: etiquetas reutilizables + plumón marcador"];
const description = [
  [dConservados.url, "Tus alimentos frescos por más tiempo", "Abre, sirve y cierra en segundos. La tapa sella de verdad: tus galletas, cereales y botanas se mantienen crujientes como el primer día."],
  [dCaracteristicas.url, "4 trabas, apilables y sin olores", "Cada tapa tiene 4 trabas reforzadas que no se abren solas. Se apilan unos sobre otros sin tambalearse y no guardan olores entre un alimento y otro."],
  [dSilicona.url, "Anillo de silicona, libres de BPA", "El anillo se quita para lavarlo a fondo. Aguantan el frío del congelador y están hechos con material de grado alimenticio, seguro para tu familia."],
  [dMedidas.url, "Tamaños para todo", "Contenedores de 550 ml y 2,2 L: desde especias y café hasta pasta larga, harina y arroz."],
  [dUso.url, "Así se ven en una cocina real", "Arroz, frijol, avena, nueces, pasta… todo a la vista, ordenado y protegido de la humedad y los bichos."],
] as const;
const compare = [
  ["Se abren solos o gotean", "4 trabas reforzadas, cero derrames"],
  ["Entra humedad y se echa a perder la comida", "Sellado hermético que conserva sabor y textura"],
  ["Ocupan espacio y no se apilan", "Modulares: ordenan cualquier rincón"],
  ["Plásticos que absorben manchas y olores", "Material premium libre de BPA"],
];
const reviews = [
  ["Camila R.", "Ciudad de México", "Llegaron rápido y bien protegidos. Mi alacena cambió por completo y las galletas siguen crujientes semanas después."],
  ["Mariana G.", "Guadalajara", "Llené uno con agua y lo volteé: ni una gota. Las etiquetas de regalo quedan divinas."],
  ["Carlos M.", "Monterrey", "Con las 24 piezas organizamos la alacena y el refri. Súper recomendables."],
];
const faqs = [
  ["¿Cuánto tarda la entrega?", "Enviamos en 24–48 h con número de guía. La entrega suele tardar entre 7 y 12 días hábiles."],
  ["¿De verdad no se derraman los líquidos?", "Sí. Cada tapa tiene anillo de silicona y 4 trabas que sellan por completo."],
  ["¿Puedo meterlos al microondas o lavavajillas?", "Sí, resisten cambios de temperatura. En el microondas retira la tapa antes de calentar."],
  ["¿Cómo pago?", "Pagas de forma segura por transferencia SPEI. Recibes las instrucciones al instante."],
  ["¿Y si no me gustan?", "Tienes 30 días para devolverlos si no quedas satisfecho."],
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

function Potes() {
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [open, setOpen] = useState<number | null>(0);
  const [h, m, s] = useCountdown();
  const buy = () => { if (checkoutEnabled) window.location.href = localCheckoutUrl(qty, "MXN", "potes"); };
  const cta = "w-full rounded-xl bg-orange-500 py-4 text-lg font-extrabold uppercase tracking-wide text-white shadow-lg transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60";
  const ctaBlock = (label?: string, note?: string) => (
    <div className="mx-auto mt-8 max-w-xl text-center">
      <button onClick={buy} disabled={!checkoutEnabled} className={cta}>{checkoutEnabled ? (label ?? `¡Lo quiero por ${formatMxn(potesPriceCents)}!`) : "Compra temporalmente no disponible"}</button>
      <p className="mt-2 text-xs text-gray-500">{note ?? "Envío gratis a todo México · Pago por SPEI"}</p>
    </div>
  );

  return (
    <div lang="es" className="min-h-screen bg-white pb-24 font-sans text-gray-900 md:pb-0">
      <div className="bg-gray-900 py-2 text-center text-sm font-bold text-white">🚚 Envío gratis a todo México · Envío en 24 h con guía de rastreo</div>
      {!checkoutEnabled && <CheckoutClosedBanner lang="es" />}
      <header className="border-b border-gray-200">
        <div className="mx-auto grid max-w-6xl grid-cols-1 justify-items-center gap-1 px-4 py-3 sm:flex sm:items-center sm:justify-between">
          <span className="whitespace-nowrap text-2xl font-extrabold tracking-tight">Max<span className="text-orange-500">Lock</span>®</span>
          <span className="whitespace-nowrap text-xs text-gray-500 sm:text-sm">🔒 Compra 100% segura</span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 md:py-10">
        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <div className="aspect-square overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <img src={IMGS[img]} alt="Set MaxLock de 24 contenedores herméticos" className="h-full w-full object-contain" fetchPriority="high" />
            </div>
            <div className="mt-3 grid grid-cols-5 gap-2">
              {IMGS.map((u, i) => (
                <button key={u} onClick={() => setImg(i)} aria-label={`Ver foto ${i + 1}`} className={`aspect-square overflow-hidden rounded-lg border-2 ${img === i ? "border-orange-500" : "border-gray-200"}`}>
                  <img src={u} alt="" loading="lazy" className="h-full w-full object-contain" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-wrap gap-2 text-xs font-bold">
              <span className="rounded-full bg-orange-100 px-3 py-1 text-orange-700">🔥 +2.100 vendidos</span>
              <span className="rounded-full bg-green-100 px-3 py-1 text-green-700">✔ Incluye regalo</span>
            </div>
            <h1 className="mt-3 text-2xl font-extrabold leading-tight md:text-3xl">MaxLock® Set de 24 Contenedores Herméticos + Regalo</h1>
            <p className="mt-2 text-sm"><span className="text-yellow-500">★★★★★</span> <b>4.9</b> <span className="text-gray-500">(382 opiniones)</span></p>
            <p className="mt-3 text-gray-600">Mantén tus alimentos frescos por el doble de tiempo. Despensa ordenada, sin humedad, plagas ni olores.</p>

            <div className="mt-5 rounded-2xl border border-orange-200 bg-orange-50 p-5">
              <div className="flex flex-wrap items-end gap-3">
                <span className="text-4xl font-extrabold text-orange-600">{formatMxn(potesPriceCents)}</span>
                <span className="pb-1 text-lg text-gray-400 line-through">{formatMxn(potesOriginalPriceCents)}</span>
                <span className="mb-1 rounded-md bg-red-600 px-2 py-0.5 text-sm font-bold text-white">-{potesDiscountPercent}%</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-red-600">⏰ La oferta termina en {h}:{m}:{s}</p>
              <p className="mt-1 text-sm text-gray-600">Paga por transferencia <b>SPEI</b></p>
            </div>

            <div className="mt-5 flex items-center gap-4">
              <span className="font-semibold">Cantidad</span>
              <div className="flex items-center rounded-xl border border-gray-300">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2 text-xl" aria-label="Menos">−</button>
                <span className="w-8 text-center font-bold">{qty}</span>
                <button onClick={() => setQty(Math.min(10, qty + 1))} className="px-4 py-2 text-xl" aria-label="Más">+</button>
              </div>
            </div>
            <button onClick={buy} disabled={!checkoutEnabled} className={`${cta} mt-5`}>{checkoutEnabled ? "¡Comprar ahora con descuento!" : "Compra temporalmente no disponible"}</button>
            <p className="mt-2 text-center text-sm text-orange-700">⚠️ Quedan pocas unidades en stock</p>

            <ul className="mt-5 grid gap-2 text-sm">
              {["Cierre hermético con 4 trabas y anillo de silicona", "100% libre de BPA, grado alimenticio", "Apilables: ahorra hasta 70% de espacio", "Para alacena, refrigerador y congelador"].map((t) => <li key={t}>✅ {t}</li>)}
            </ul>
            <div className="mt-5 grid grid-cols-3 gap-2 text-center text-xs text-gray-600">
              <div className="rounded-xl bg-gray-50 p-3">🚚<br /><b>Envío gratis</b></div>
              <div className="rounded-xl bg-gray-50 p-3">🛡️<br /><b>Garantía 30 días</b></div>
              <div className="rounded-xl bg-gray-50 p-3">🔒<br /><b>Pago seguro</b></div>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-2xl">
          <h2 className="text-center text-2xl font-extrabold md:text-3xl">Descripción</h2>
          <p className="mt-2 text-center text-gray-600">Mira cada detalle antes de comprar 👇</p>
          <div className="mt-8 space-y-10">
            {description.map(([src, t, d], i) => (
              <div key={t}>
                <img src={src} alt={t} loading="lazy" className="w-full rounded-2xl object-contain" />
                <h3 className="mt-4 text-xl font-extrabold">{t}</h3>
                <p className="mt-1 text-gray-600">{d}</p>
                {i === 2 && <button onClick={buy} disabled={!checkoutEnabled} className={`${cta} mt-6`}>{checkoutEnabled ? `¡Lo quiero por ${formatMxn(potesPriceCents)}!` : "Compra temporalmente no disponible"}</button>}
              </div>
            ))}
          </div>
          {ctaBlock(undefined, "Mira cada detalle, decide tranquila y llévatelos hoy")}
        </section>

        <section className="mt-16">
          <h2 className="text-center text-2xl font-extrabold md:text-3xl">¿Por qué elegir <span className="text-orange-500">MaxLock®</span>?</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map(([i, t, d]) => (
              <div key={t} className="rounded-2xl border border-gray-200 p-5"><div className="text-3xl">{i}</div><h3 className="mt-2 font-bold">{t}</h3><p className="mt-1 text-sm text-gray-600">{d}</p></div>
            ))}
          </div>
          {ctaBlock()}
        </section>

        <section className="mt-16 grid items-center gap-8 md:grid-cols-2">
          <img src={beneficios.url} alt="Beneficios del contenedor hermético MaxLock" loading="lazy" className="w-full rounded-2xl object-contain" />
          <div>
            <h2 className="text-2xl font-extrabold">Frescura que se nota</h2>
            <p className="mt-3 text-gray-600">El sistema de sellado con silicona y 4 pestañas bloquea el aire y la humedad. Dile adiós a las galletas blandas, al cereal húmedo y a los bichos en la harina.</p>
            <p className="mt-3 text-gray-600">Son transparentes, así ves lo que tienes sin abrir nada, y se apilan para aprovechar cada rincón de tu cocina.</p>
          </div>
        </section>
        {ctaBlock(undefined, "Oferta por tiempo limitado · Quedan pocas unidades en stock")}

        <section className="mt-16 grid items-center gap-8 md:grid-cols-2">
          <div className="md:order-2"><img src={tamanos.url} alt="Tamaños incluidos en el set de 24 piezas" loading="lazy" className="w-full rounded-2xl object-contain" /></div>
          <div className="md:order-1">
            <h2 className="text-2xl font-extrabold">¿Qué incluye tu set?</h2>
            <ul className="mt-4 space-y-2">{box.map((b) => <li key={b} className="rounded-xl bg-gray-50 px-4 py-3 text-sm font-medium">{b}</li>)}</ul>
          </div>
        </section>
        {ctaBlock(undefined, "24 piezas + etiquetas y plumón de regalo")}

        <section className="mt-16 grid gap-4 sm:grid-cols-2">
          <img src={alacena.url} alt="Alacena organizada con contenedores MaxLock" loading="lazy" className="w-full rounded-2xl object-cover" />
          <img src={cocina.url} alt="Contenedores MaxLock en la cocina" loading="lazy" className="w-full rounded-2xl object-cover" />
        </section>

        <section className="mt-16">
          <h2 className="text-center text-2xl font-extrabold">Contenedores comunes vs. MaxLock®</h2>
          <div className="mx-auto mt-6 max-w-3xl overflow-hidden rounded-2xl border border-gray-200 text-sm">
            <div className="grid grid-cols-2 bg-gray-900 font-bold text-white"><div className="p-3">Comunes</div><div className="p-3">MaxLock®</div></div>
            {compare.map(([a, b]) => (
              <div key={a} className="grid grid-cols-2 border-t border-gray-200"><div className="p-3 text-gray-500">❌ {a}</div><div className="bg-orange-50 p-3 font-medium">✅ {b}</div></div>
            ))}
          </div>
          {ctaBlock()}
        </section>

        <section className="mt-16">
          <h2 className="text-center text-2xl font-extrabold">Lo que dicen nuestras clientas</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {reviews.map(([n, c, t]) => (
              <div key={n} className="rounded-2xl border border-gray-200 p-5"><p className="text-yellow-500">★★★★★</p><p className="mt-2 text-sm text-gray-700">“{t}”</p><p className="mt-3 text-sm font-bold">{n} <span className="font-normal text-gray-500">· {c} · Compra verificada</span></p></div>
            ))}
          </div>
          {ctaBlock(undefined, "Más de 2.100 cocinas ya están organizadas con MaxLock®")}
        </section>

        <section className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-center text-2xl font-extrabold">Preguntas frecuentes</h2>
          <div className="mt-6 divide-y divide-gray-200 rounded-2xl border border-gray-200">
            {faqs.map(([q, a], i) => (
              <div key={q}>
                <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-4 text-left font-semibold"><span>{q}</span><span className="shrink-0">{open === i ? "−" : "+"}</span></button>
                {open === i && <p className="px-4 pb-4 text-sm text-gray-600">{a}</p>}
              </div>
            ))}
          </div>
          {ctaBlock(undefined, "¿Te quedó alguna duda? Escríbenos y te ayudamos antes de comprar")}
        </section>

        <section className="mx-auto mt-16 max-w-xl text-center">
          <h2 className="text-2xl font-extrabold">Tu cocina organizada desde hoy</h2>
          <p className="mt-2 text-gray-600">24 contenedores + regalo por solo <b className="text-orange-600">{formatMxn(potesPriceCents)}</b></p>
          <button onClick={buy} disabled={!checkoutEnabled} className={`${cta} mt-5`}>{checkoutEnabled ? "¡Quiero mi set ahora!" : "Compra temporalmente no disponible"}</button>
        </section>
      </main>

      <footer className="mt-16 border-t border-gray-200 py-8 text-center text-xs text-gray-500">© MaxLock® · Envíos a todo México · Pago seguro con SPEI</footer>

      <div className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-3 border-t border-gray-200 bg-white p-3 md:hidden">
        <div className="min-w-0"><p className="text-xs text-gray-400 line-through">{formatMxn(potesOriginalPriceCents)}</p><p className="font-extrabold text-orange-600">{formatMxn(potesPriceCents)}</p></div>
        <button onClick={buy} disabled={!checkoutEnabled} className="flex-1 rounded-xl bg-orange-500 py-3 font-extrabold uppercase text-white disabled:opacity-60">{checkoutEnabled ? "Comprar ahora" : "No disponible"}</button>
      </div>
    </div>
  );
}
