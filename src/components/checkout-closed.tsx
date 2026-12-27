import { LockKeyhole } from "lucide-react";
import { checkoutClosedCopy, type CheckoutClosedLang } from "@/lib/checkout-status";

export function CheckoutClosedBanner({ lang }: { lang: CheckoutClosedLang }) {
  const c = checkoutClosedCopy(lang);
  return (
    <div role="status" className="border-b border-amber-300 bg-amber-50 px-4 py-3 text-center text-amber-900">
      <p className="flex items-center justify-center gap-2 text-sm font-extrabold">
        <LockKeyhole className="h-4 w-4 shrink-0" aria-hidden="true" />
        {c.title}
      </p>
      <p className="mt-1 text-xs font-medium leading-relaxed sm:text-sm">{c.note}</p>
    </div>
  );
}
