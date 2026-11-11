import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { clearMarketingData, consentKey, loadMarketingScripts, marketingAllowed, privacySignal, readConsent, saveConsent } from "@/lib/marketing-consent";

const copy = {
  pt: {
    title: "A sua privacidade", body: "Com a sua autorização, utilizamos a Utmify e os pixels da Meta e do TikTok para medir visitas, associar compras aos anúncios e melhorar campanhas. Pode recusar sem afetar a compra.",
    accept: "Aceitar marketing", reject: "Recusar marketing", settings: "Cookies e privacidade", details: "Detalhes de privacidade", close: "Fechar", gpc: "O sinal de privacidade do seu navegador impede o rastreio publicitário.",
    policy: "Os cookies necessários guardam a sua escolha. Apenas com aceitação, a Utmify, a Meta (Facebook e Instagram) e o TikTok podem receber endereço IP, navegador, página visitada, interações, identificadores de cookies e parâmetros dos anúncios, para medição, atribuição e otimização de publicidade. Os scripts da Utmify podem recolher dados introduzidos em formulários, quando existirem. A compra decorre na Shopify, que aplica a sua própria política e escolhas de privacidade; a medição de vendas depende da ligação dessa loja à Utmify. A escolha é guardada neste navegador com data, idioma e versão do aviso. Pode alterá-la aqui a qualquer momento; ao recusar, interrompemos o rastreio nesta loja e removemos os identificadores acessíveis neste domínio. Isso não apaga dados já recebidos pelos fornecedores. As políticas da Utmify, Meta, TikTok e Shopify explicam os seus restantes direitos e opções.",
  },
  es: {
    title: "Tu privacidad", body: "Con tu autorización, utilizamos Utmify y los píxeles de Meta y TikTok para medir visitas, asociar compras con anuncios y mejorar campañas. Puedes rechazar sin afectar tu compra.",
    accept: "Aceptar marketing", reject: "Rechazar marketing", settings: "Cookies y privacidad", details: "Detalles de privacidad", close: "Cerrar", gpc: "La señal de privacidad de tu navegador bloquea el seguimiento publicitario.",
    policy: "Las cookies necesarias guardan tu elección. Solo con aceptación, Utmify, Meta (Facebook e Instagram) y TikTok pueden recibir dirección IP, navegador, páginas, interacciones, identificadores y parámetros publicitarios para medición, atribución y optimización. Los scripts de Utmify pueden recopilar datos introducidos en formularios cuando existan. La compra se realiza en Shopify, con su propia política y preferencias; medir ventas requiere conectar esa tienda a Utmify. Guardamos tu elección en este navegador con fecha, idioma y versión del aviso. Puedes retirarla aquí: detenemos el seguimiento y eliminamos los identificadores accesibles de este dominio, sin borrar datos ya recibidos por los proveedores. Sus políticas explican los demás derechos y opciones.",
  },
  it: {
    title: "La tua privacy", body: "Con il tuo consenso, utilizziamo Utmify e i pixel di Meta e TikTok per misurare le visite, attribuire acquisti agli annunci e migliorare le campagne. Puoi rifiutare senza influire sull’acquisto.",
    accept: "Accetta marketing", reject: "Rifiuta marketing", settings: "Cookie e privacy", details: "Dettagli sulla privacy", close: "Chiudi", gpc: "Il segnale di privacy del browser blocca il tracciamento pubblicitario.",
    policy: "I cookie necessari memorizzano la scelta. Solo dopo il consenso, Utmify, Meta (Facebook e Instagram) e TikTok possono ricevere indirizzo IP, browser, pagine, interazioni, identificatori e parametri pubblicitari per misurazione, attribuzione e ottimizzazione. Gli script Utmify possono raccogliere dati inseriti nei moduli, quando presenti. L’acquisto avviene su Shopify, con la propria informativa e preferenze; misurare le vendite richiede il collegamento del negozio a Utmify. La scelta viene salvata in questo browser con data, lingua e versione dell’avviso. Puoi revocarla qui: interrompiamo il tracciamento e rimuoviamo gli identificatori accessibili su questo dominio, senza cancellare dati già ricevuti dai fornitori. Le loro informative spiegano gli altri diritti e opzioni.",
  },
};

export function MarketingConsent() {
  const pathname = useRouterState({ select: state => state.location.pathname });
  const language = pathname === "/projetor3" ? "it" : pathname === "/proyector" ? "es" : "pt";
  const text = copy[language];
  const [open, setOpen] = useState(false);
  const [details, setDetails] = useState(false);
  const [gpc, setGpc] = useState(false);

  useEffect(() => {
    setGpc(privacySignal());
    setOpen(readConsent() === null);
    if (marketingAllowed()) loadMarketingScripts();
    else { try { clearMarketingData(); } catch { /* Storage may be unavailable. */ } }
    const storageChanged = (event: StorageEvent) => {
      if (event.key === consentKey || event.key === null) window.location.reload();
    };
    window.addEventListener("storage", storageChanged);
    return () => window.removeEventListener("storage", storageChanged);
  }, [pathname]);

  const decide = (allowed: boolean) => {
    saveConsent(allowed, language);
    setOpen(false); setDetails(false);
    if (allowed && !privacySignal()) loadMarketingScripts();
    else {
      // These vendor scripts have persistent listeners and no public teardown API.
      // Reload into a denied state instead of merely deleting their script tags.
      try { clearMarketingData(); } catch { /* Reload still stops active listeners. */ }
      window.location.reload();
    }
  };

  return <>
    <div className="border-t border-border bg-background px-4 pt-4 pb-24 text-center md:pb-4">
      <Button variant="link" onClick={() => setOpen(true)}><ShieldCheck />{text.settings}</Button>
    </div>
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[85dvh] overflow-y-auto rounded-lg" aria-describedby="privacy-description">
        <DialogTitle>{text.title}</DialogTitle>
        <DialogDescription id="privacy-description">{text.body}</DialogDescription>
        {gpc && <p className="text-sm text-muted-foreground">{text.gpc}</p>}
        <Button variant="link" className="justify-start px-0" onClick={() => setDetails(!details)}>{text.details}</Button>
        {details && <div className="space-y-3 text-sm text-muted-foreground"><p>{text.policy}</p><p className="flex flex-wrap gap-4">
          <a className="underline" href="https://utmify.com.br" target="_blank" rel="noreferrer">Utmify</a>
          <a className="underline" href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noreferrer">Meta</a>
          <a className="underline" href="https://www.tiktok.com/legal/page/eea/privacy-policy/en" target="_blank" rel="noreferrer">TikTok</a>
          <a className="underline" href="https://www.shopify.com/legal/privacy" target="_blank" rel="noreferrer">Shopify</a>
        </p></div>}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Button variant="outline" onClick={() => decide(false)}>{text.reject}</Button>
          <Button variant="outline" disabled={gpc} onClick={() => decide(true)}>{text.accept}</Button>
        </div>
      </DialogContent>
    </Dialog>
  </>;
}