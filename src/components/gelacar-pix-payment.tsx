import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Check, CheckCircle2, Copy, Hourglass, XCircle } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";
import { checkGelacarPix } from "@/lib/gelacar-order.functions";
import type { GelacarPixCharge } from "@/lib/gelacar-order";
import { formatBrl } from "@/lib/product-price";
import type { PixStatus } from "@/lib/wiinpay";

export function GelacarPixPayment({ charge, onNewPix, product = "gelacar" }: { charge: GelacarPixCharge; onNewPix: () => void; product?: "gelacar" | "aquaclean" }) {
  const check = useServerFn(checkGelacarPix);
  const [status, setStatus] = useState<PixStatus>("pending");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (status !== "pending") return;
    let active = true;
    const timer = window.setInterval(() => {
      check({ data: { orderId: charge.orderId } }).then((r) => { if (active) setStatus(r.status); }).catch(() => { /* keep waiting */ });
    }, 5000);
    return () => { active = false; window.clearInterval(timer); };
  }, [status, charge.orderId, check]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(charge.pixCode); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { /* the code stays selectable */ }
  };

  if (status === "paid") return (
    <section aria-label="Pagamento Pix" className="rounded-xl border border-border bg-card p-6 text-center">
      <CheckCircle2 className="mx-auto size-12 text-primary" aria-hidden="true" />
      <h2 className="mt-3 text-lg font-bold">Pagamento confirmado</h2>
      <p role="status" className="mt-2 text-sm text-muted-foreground">Recebemos seu Pix de {formatBrl(charge.cents)}. {product === "aquaclean" ? "Seu pedido do AquaClean foi confirmado." : "Seu GelaCar já vai para produção e você recebe as novidades do pedido por e-mail."}</p>
    </section>
  );
  if (status === "expired") return (
    <section aria-label="Pagamento Pix" className="rounded-xl border border-border bg-card p-6 text-center">
      <XCircle className="mx-auto size-12 text-destructive" aria-hidden="true" />
      <h2 className="mt-3 text-lg font-bold">Este Pix não está mais disponível</h2>
      <p role="status" className="mt-2 text-sm text-muted-foreground">Gere um novo código para concluir seu pedido.</p>
      <Button variant="secondary" className="mt-4 h-12 font-bold" onClick={onNewPix}>Gerar novo Pix</Button>
    </section>
  );
  return (
    <section aria-label="Pagamento Pix" className="rounded-xl border border-border bg-card p-4 text-center">
      <h2 className="text-lg font-bold">Pague com Pix</h2>
      <p className="mt-1 text-sm text-muted-foreground">Abra o app do seu banco, escolha Pix e escaneie o QR code ou cole o código abaixo.</p>
      <p className="mt-4 text-xs uppercase tracking-wide text-muted-foreground">Valor</p>
      <p className="text-2xl font-bold text-primary" data-testid="pix-total">{formatBrl(charge.cents)}</p>
      <div className="mx-auto mt-4 w-fit rounded-lg border border-border bg-white p-3"><QRCodeSVG value={charge.pixCode} size={200} title="QR code do Pix" /></div>
      <label htmlFor="pix-codigo" className="mt-4 block text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">Pix copia e cola</label>
      <textarea id="pix-codigo" readOnly rows={3} value={charge.pixCode} onFocus={(e) => e.currentTarget.select()} className="mt-1 w-full resize-none break-all rounded-md border border-input bg-background p-3 font-mono text-xs" />
      <Button variant="secondary" className="mt-3 h-12 w-full gap-2 font-bold hover:bg-secondary/90" onClick={() => { void copy(); }}>
        {copied ? <Check className="size-4" /> : <Copy className="size-4" />}{copied ? "Código copiado" : "Copiar código Pix"}
      </Button>
      <p role="status" className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground"><Hourglass className="size-4 animate-pulse" aria-hidden="true" />Aguardando pagamento…</p>
      <p className="mt-1 text-xs text-muted-foreground">Mantenha esta página aberta: a confirmação aparece aqui assim que o banco avisar.</p>
    </section>
  );
}
