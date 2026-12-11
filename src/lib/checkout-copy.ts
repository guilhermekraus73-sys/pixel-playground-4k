// Copy for the /local checkout. The language follows the charge currency:
// EUR (from /projetor3) is Italian, MXN (from /projetor4) is Spanish.
// Amounts and destinations never come from here — they come from product-price.ts.

export type CheckoutLang = "es" | "it";

export function checkoutLangForCurrency(currency: "MXN" | "EUR"): CheckoutLang {
  return currency === "EUR" ? "it" : "es";
}

export type CheckoutCopy = {
  headTitle: string;
  headDescription: string;
  step1: string;
  step2: string;
  step3: string;
  title1: string;
  subtitle1: string;
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  emailNote: string;
  continueToPay: string;
  payTitle: string;
  back: string;
  methods: { oxxo: string; spei: string; bank: string; card: string };
  methodNotes: { oxxo: string; spei: string; bank: string; card: string };
  methodTags: { oxxo: string; spei: string; bank: string; card: string };
  payError: string;
  generating: string;
  pay: (total: string) => string;
  almost: (firstName: string) => string;
  bankNote: { before: string; after: string };
  oxxoNote: { before: string; after: string };
  speiNote: { before: string; after: string };
  confirmNote: { before: string; after: string };
  copyIban: string;
  copyClabe: string;
  bank: string;
  beneficiary: string;
  reference: string;
  oxxoBarcode: string;
  summary: string;
  secure: string;
  subtotal: string;
  total: string;
  accept: string;
  powered: string;
  product: string;
  potesProduct: string;
  checkoutTitle: string;
  methodShort: { card: string; spei: string; bank: string };
  methodDetail: { card: string; spei: string; bank: string };
  paymentAction: (method: "card" | "spei" | "bank", total: string) => string;
  shipping: string;
  free: string;
  shippingTitle: string;
  cardTitle: string;
  cardDescription: string;
  shippingFields: { phone: string; postalCode: string; street: string; number: string; neighborhood: string; city: string; state: string };
  reassurance: { title: string; description: string; delivery: string };
};

export const checkoutCopy: Record<CheckoutLang, CheckoutCopy> = {
  es: {
    headTitle: "Checkout | Proyector 4K Gamer",
    headDescription: "Completa tu pedido del Proyector 4K Gamer con transferencia bancaria o tarjeta en la moneda de tu compra.",
    step1: "Tus datos",
    step2: "Pago",
    step3: "Confirmación",
    title1: "Tus datos",
    subtitle1: "Los usamos para generar el cobro y enviar el comprobante.",
    nameLabel: "Nombre completo",
    namePlaceholder: "Como aparece en tu documento",
    emailLabel: "Correo electrónico",
    emailPlaceholder: "tu@ejemplo.com",
    emailNote: "El comprobante de la compra llega a este correo.",
    continueToPay: "Continuar al pago →",
    payTitle: "Cómo quieres pagar",
    back: "‹ Volver a tus datos",
    methods: {
      oxxo: "OXXO",
      spei: "SPEI",
      bank: "Transferencia bancaria · EUR",
      card: "Tarjeta · Apple Pay · Google Pay",
    },
    methodNotes: {
      oxxo: "Verás un código de barras para pagar en efectivo en cualquier tienda OXXO.",
      spei: "Recibirás una CLABE para pagar por transferencia SPEI desde tu banco.",
      bank: "Recibirás un IBAN para pagar en euros por transferencia bancaria.",
      card: "Pagarás con tarjeta de crédito o débito, Apple Pay o Google Pay en nuestra página de pago segura.",
    },
    methodTags: { oxxo: "OXXO", spei: "SPEI", bank: "TRANSFERENCIA", card: "TARJETA" },
    payError: "No pudimos conectar con el pago. Inténtalo de nuevo.",
    generating: "Generando pago…",
    pay: (total) => `🔒 Pagar ${total}`,
    almost: (firstName) => `¡Casi listo, ${firstName}!`,
    bankNote: { before: "Transfiere exactamente ", after: " a este IBAN." },
    oxxoNote: { before: "Paga ", after: " en efectivo en cualquier tienda OXXO con esta referencia. Vale por 12 días." },
    speiNote: { before: "Transfiere exactamente ", after: " por SPEI desde tu banco a esta CLABE. Vale por 24 horas." },
    confirmNote: { before: "Te enviaremos la confirmación a ", after: " cuando recibamos el pago." },
    copyIban: "Copiar IBAN",
    copyClabe: "Copiar CLABE",
    bank: "Banco",
    beneficiary: "Beneficiario",
    reference: "Referencia",
    oxxoBarcode: "Código de barras OXXO",
    summary: "Resumen del pedido",
    secure: "🔒 Conexión segura",
    subtotal: "Subtotal",
    total: "Total",
    accept: "ACEPTAMOS",
    powered: "Pago procesado por",
    product: "Proyector 4K Gamer X10 Plus",
    potesProduct: "MaxLock® Contenedores Herméticos · 24 piezas",
    checkoutTitle: "Finaliza tu pedido",
    methodShort: { card: "Tarjeta", spei: "SPEI", bank: "Bonifico · EUR" },
    methodDetail: { card: "Crédito o débito · Apple Pay · Google Pay", spei: "Transferencia bancaria", bank: "Transferencia en euros" },
    paymentAction: (method, total) => method === "card" ? `Continuar con tarjeta · ${total}` : `Generar pago ${method === "spei" ? "SPEI" : "EUR"} · ${total}`,
    shipping: "Envío",
    free: "Gratis",
    shippingTitle: "Tus datos de envío",
    cardTitle: "Paga con tarjeta",
    cardDescription: "Te llevamos a nuestra página de pago segura para completar tus datos, dirección y pago con tarjeta de crédito o débito.",
    reassurance: { title: "Devolución en 30 días", description: "Si no quedas satisfecho, puedes devolver tu compra dentro de los 30 días.", delivery: "Envío gratis a todo México con número de rastreo." },
    shippingFields: { phone: "Celular", postalCode: "Código postal", street: "Calle", number: "Número", neighborhood: "Colonia", city: "Ciudad / Municipio", state: "Estado" },
  },
  it: {
    headTitle: "Checkout | Proiettore 4K Gamer",
    headDescription: "Completa il tuo ordine del Proiettore 4K Gamer con bonifico bancario o carta, in euro.",
    step1: "I tuoi dati",
    step2: "Pagamento",
    step3: "Conferma",
    title1: "I tuoi dati",
    subtitle1: "Li usiamo per generare il pagamento e inviare la ricevuta.",
    nameLabel: "Nome completo",
    namePlaceholder: "Come compare sul tuo documento",
    emailLabel: "Indirizzo email",
    emailPlaceholder: "tuo@esempio.com",
    emailNote: "La ricevuta dell'acquisto arriva a questo indirizzo.",
    continueToPay: "Vai al pagamento →",
    payTitle: "Come vuoi pagare",
    back: "‹ Torna ai tuoi dati",
    methods: {
      oxxo: "OXXO",
      spei: "SPEI",
      bank: "Bonifico bancario · EUR",
      card: "Carta · Apple Pay · Google Pay",
    },
    methodNotes: {
      oxxo: "Vedrai un codice a barre per pagare in contanti in qualsiasi negozio OXXO.",
      spei: "Riceverai una CLABE per pagare con bonifico SPEI dalla tua banca.",
      bank: "Riceverai un IBAN per pagare in euro con bonifico bancario.",
      card: "Pagherai con carta di credito o debito, Apple Pay o Google Pay nella nostra pagina di pagamento sicura.",
    },
    methodTags: { oxxo: "OXXO", spei: "SPEI", bank: "BONIFICO", card: "CARTA" },
    payError: "Non siamo riusciti a contattare il pagamento. Riprova.",
    generating: "Generazione del pagamento…",
    pay: (total) => `🔒 Paga ${total}`,
    almost: (firstName) => `Ci siamo quasi, ${firstName}!`,
    bankNote: { before: "Invia esattamente ", after: " a questo IBAN." },
    oxxoNote: { before: "Paga ", after: " in contanti in qualsiasi negozio OXXO con questo riferimento. Valido per 12 giorni." },
    speiNote: { before: "Invia esattamente ", after: " tramite SPEI dalla tua banca a questa CLABE. Valido per 24 ore." },
    confirmNote: { before: "Ti invieremo la conferma a ", after: " quando riceveremo il pagamento." },
    copyIban: "Copia IBAN",
    copyClabe: "Copia CLABE",
    bank: "Banca",
    beneficiary: "Beneficiario",
    reference: "Referenza",
    oxxoBarcode: "Codice a barre OXXO",
    summary: "Riepilogo dell'ordine",
    secure: "🔒 Connessione sicura",
    subtotal: "Subtotale",
    total: "Totale",
    accept: "ACCETTIAMO",
    powered: "Pagamento gestito da",
    product: "Proiettore 4K Gamer X10 Plus",
    potesProduct: "MaxLock® Contenitori ermetici · 24 pezzi",
    checkoutTitle: "Completa il tuo ordine",
    methodShort: { card: "Carta", spei: "SPEI", bank: "Bonifico · EUR" },
    methodDetail: { card: "Credito o debito · Apple Pay · Google Pay", spei: "Bonifico bancario", bank: "Bonifico in euro" },
    paymentAction: (method, total) => method === "card" ? `Continua con carta · ${total}` : `Genera bonifico · ${total}`,
    shipping: "Spedizione",
    free: "Gratuita",
    shippingTitle: "I tuoi dati di spedizione",
    cardTitle: "Paga con carta",
    cardDescription: "Ti portiamo alla nostra pagina di pagamento sicura per inserire i tuoi dati, l’indirizzo e pagare con carta di credito o debito.",
    reassurance: { title: "Reso entro 30 giorni", description: "Se non sei soddisfatto, puoi restituire il tuo acquisto entro 30 giorni.", delivery: "Spedizione gratuita in tutta Italia con codice di tracciamento, senza importo minimo." },
    shippingFields: { phone: "Telefono", postalCode: "CAP", street: "Via", number: "Numero civico", neighborhood: "Località / Quartiere", city: "Città / Comune", state: "Provincia" },
  },
};
