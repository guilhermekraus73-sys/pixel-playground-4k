import { Link } from "@tanstack/react-router";
import { LockKeyhole } from "lucide-react";

export function StoreLogo({ light = false }: { light?: boolean }) {
  return (
    <span className={`font-display text-2xl font-extrabold italic tracking-tight ${light ? "text-primary-foreground" : "text-primary"}`}>
      Loja<span className="text-secondary">Hiper</span>
    </span>
  );
}

export function StoreHeader({ secure = false }: { secure?: boolean }) {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-4 py-3">
        <span />
        <Link to="/" aria-label="Loja Hiper – página inicial"><StoreLogo /></Link>
        <span className="flex justify-end text-muted-foreground">{secure && <LockKeyhole className="size-4" aria-label="Ambiente seguro" />}</span>
      </div>
    </header>
  );
}

export function StoreFooter() {
  return (
    <footer className="bg-primary px-4 py-10 text-primary-foreground">
      <div className="mx-auto max-w-3xl">
        <StoreLogo light />
        <p className="mt-4 text-xl font-bold">Seu carro, sua resenha.</p>
        <p className="mt-2 text-sm text-primary-foreground/80">O GelaCar é o cooler personalizado com o seu carro e o seu nome na placa.</p>
        <div className="mt-6 flex items-center gap-2">
          <span className="rounded bg-secondary px-2 py-1 text-xs font-bold lowercase text-secondary-foreground">pix</span>
          <span className="text-xs text-primary-foreground/80">Pagamento 100% seguro por Pix</span>
        </div>
        <p className="mt-6 border-t border-primary-foreground/20 pt-4 text-xs text-primary-foreground/70">© 2026, Loja Hiper. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
