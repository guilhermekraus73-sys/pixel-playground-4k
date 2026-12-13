// Copy for the /local checkout. The language follows the charge currency:
// EUR (from /projetor3) is Italian, MXN (from /projetor4) is Spanish.
// Amounts and destinations never come from here — they come from product-price.ts.

import { isGameProduct, gameProductName, type CheckoutProduct } from "./product-price";

export type CheckoutLang = "es" | "it" | "pt";

export function checkoutLangForCurrency(currency: "MXN" | "EUR", product: CheckoutProduct = "proyector"): CheckoutLang {
  if (product === "retro" || product === "projector-pt") return "pt";
  if (product === "projector-es") return "es";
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
  quantity: string;
  quantityMore: string;
  quantityLess: string;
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
  reassurance: { title: string; delivery: string };
};

const baseCheckoutCopy: Record<"es" | "it", CheckoutCopy> = {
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
    quantity: "Cantidad",
    quantityMore: "Aumentar cantidad",
    quantityLess: "Reducir cantidad",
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
    reassurance: { title: "Devolución en 30 días", delivery: "Envío gratis a todo México con rastreo." },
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
    quantity: "Quantità",
    quantityMore: "Aumenta quantità",
    quantityLess: "Riduci quantità",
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
    reassurance: { title: "Reso entro 30 giorni", delivery: "Spedizione gratuita in tutta Italia con tracciamento, senza importo minimo." },
    shippingFields: { phone: "Telefono", postalCode: "CAP", street: "Via", number: "Numero civico", neighborhood: "Località / Quartiere", city: "Città / Comune", state: "Provincia" },
  },
};


export const checkoutCopy: Record<CheckoutLang, CheckoutCopy> = {
  ...baseCheckoutCopy,
  pt: {
    headTitle: "Checkout | Projetor 4K Gamer", headDescription: "Conclui a tua encomenda em euros por transferência bancária ou cartão.",
    step1: "Os teus dados", step2: "Pagamento", step3: "Confirmação", title1: "Os teus dados", subtitle1: "Usamos estes dados para gerar o pagamento e enviar o comprovativo.",
    nameLabel: "Nome completo", namePlaceholder: "Como aparece no teu documento", emailLabel: "Email", emailPlaceholder: "nome@exemplo.pt", emailNote: "O comprovativo da compra será enviado para este email.",
    continueToPay: "Continuar para o pagamento →", payTitle: "Como queres pagar", back: "‹ Voltar aos teus dados",
    methods: { oxxo: "OXXO", spei: "SPEI", bank: "Transferência bancária · EUR", card: "Cartão · Apple Pay · Google Pay" },
    methodNotes: { oxxo: "Pagamento em numerário na OXXO.", spei: "Receberás uma CLABE para pagar por transferência SPEI.", bank: "Receberás um IBAN para pagar em euros por transferência bancária.", card: "Paga com cartão de crédito ou débito, Apple Pay ou Google Pay na nossa página de pagamento segura." },
    methodTags: { oxxo: "OXXO", spei: "SPEI", bank: "TRANSFERÊNCIA", card: "CARTÃO" },
    payError: "Não foi possível ligar ao pagamento. Tenta novamente.", generating: "A gerar pagamento…", pay: (total) => `🔒 Pagar ${total}`, almost: (name) => `Está quase, ${name}!`,
    bankNote: { before: "Transfere exatamente ", after: " para este IBAN." }, oxxoNote: { before: "Paga ", after: " na OXXO com esta referência." }, speiNote: { before: "Transfere exatamente ", after: " por SPEI para esta CLABE." }, confirmNote: { before: "Enviaremos a confirmação para ", after: " quando recebermos o pagamento." },
    copyIban: "Copiar IBAN", copyClabe: "Copiar CLABE", bank: "Banco", beneficiary: "Beneficiário", reference: "Referência", oxxoBarcode: "Código de barras OXXO",
    summary: "Resumo da encomenda", secure: "🔒 Ligação segura", quantity: "Quantidade", quantityMore: "Aumentar quantidade", quantityLess: "Diminuir quantidade", total: "Total", accept: "ACEITAMOS", powered: "Pagamento processado por",
    product: "Projetor 4K Gamer X10 Plus", potesProduct: "MaxLock® Recipientes herméticos · 24 peças", checkoutTitle: "Conclui a tua encomenda",
    methodShort: { card: "Cartão", spei: "SPEI", bank: "Transferência · EUR" }, methodDetail: { card: "Crédito ou débito · Apple Pay · Google Pay", spei: "Transferência bancária", bank: "Transferência em euros" },
    paymentAction: (method, total) => method === "card" ? `Continuar com cartão · ${total}` : `Gerar transferência · ${total}`,
    shipping: "Envio", free: "Grátis", shippingTitle: "Os teus dados de envio", cardTitle: "Paga com cartão", cardDescription: "Vamos encaminhar-te para a nossa página de pagamento segura para preencheres os teus dados, a morada e pagares com cartão de crédito ou débito.",
    shippingFields: { phone: "Telemóvel", postalCode: "Código postal", street: "Rua", number: "Número", neighborhood: "Localidade", city: "Cidade / Concelho", state: "Distrito" }, reassurance: { title: "Devolução em 30 dias", delivery: "Envio grátis para todo Portugal com código de rastreio." },
  },
};

export function copyForCheckout(currency: "MXN" | "EUR", product: CheckoutProduct): CheckoutCopy {
  const copy = checkoutCopy[checkoutLangForCurrency(currency, product)];
  if (isGameProduct(product)) return { ...copy, product: gameProductName(product), headTitle: `Checkout | ${gameProductName(product)}`, headDescription: "Completa tu pedido de GameStation Pro por SPEI o tarjeta en pesos mexicanos." };
  if (product === "retro") return { ...copy, product: "Game Retrô Ultra", headTitle: "Checkout | Game Retrô Ultra", headDescription: "Conclui a tua encomenda do Game Retrô Ultra em euros por transferência ou cartão." };
  if (product === "projector-es") return { ...copy, methodShort: { ...copy.methodShort, bank: "Transferencia · EUR" }, reassurance: { ...copy.reassurance, delivery: "Envío gratis con seguimiento." } };
  if (product === "potes") return { ...copy, headTitle: "Checkout | MaxLock 24 piezas", headDescription: "Completa tu pedido de MaxLock de 24 piezas con SPEI o tarjeta en pesos mexicanos." };
  return copy;
}
