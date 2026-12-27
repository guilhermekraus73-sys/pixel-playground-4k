// Global checkout switch. Set to true to re-enable sales on every product page,
// the /local checkout and the xpag payment server function.
export const checkoutEnabled = false;

export type CheckoutClosedLang = "pt" | "es" | "it";

type CheckoutClosedCopy = {
  title: string;
  note: string;
  button: string;
  badge: string;
};

const copy: Record<CheckoutClosedLang, CheckoutClosedCopy> = {
  pt: {
    title: "Vendas temporariamente suspensas",
    note: "Estamos a atualizar o nosso checkout. Volta em breve para finalizar a tua encomenda.",
    button: "Comprar agora — indisponível",
    badge: "Checkout temporariamente desativado",
  },
  es: {
    title: "Ventas temporalmente suspendidas",
    note: "Estamos actualizando nuestro checkout. Vuelve pronto para finalizar tu pedido.",
    button: "Comprar ahora — no disponible",
    badge: "Checkout temporalmente desactivado",
  },
  it: {
    title: "Vendite temporaneamente sospese",
    note: "Stiamo aggiornando il checkout. Torna presto per completare il tuo ordine.",
    button: "Acquista ora — non disponibile",
    badge: "Checkout temporaneamente disattivato",
  },
};

export function checkoutClosedCopy(lang: CheckoutClosedLang): CheckoutClosedCopy {
  return copy[lang];
}
