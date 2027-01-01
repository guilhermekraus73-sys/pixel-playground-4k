<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Keep product amounts in the browser-safe `src/lib/product-price.ts` module in integer cents; use the separate Italian price helpers for /projetor3, EUR xpag charges and Utmify so changing that offer does not change other projector pages.
- Use CDN asset pointers for uploaded product photos and preserve their proportions with object-contain so the full product remains visible.
- Keep the retro game and console image catalog in a browser-safe module with CDN pointers so gallery content stays separate from page layout.
- Keep localized projector pages at separate explicit routes using the shared price and checkout helpers so translations cannot change purchase amounts or destinations.
- Load Utmify scripts and checkout attribution through the shared marketing module on every page; the owner chose no consent notice.
- xpag charges for /local are created only server-side (src/lib/xpag.server.ts) with the amount from product-price.ts; the webhook at /api/public/xpag-webhook verifies X-Webhook-Signature (HMAC of raw body with XPAG_CLIENT_SECRET) — so the browser can never set the price or fake a payment.
- Both projector pages share /local with quantity preserved: /projetor3 specifies EUR and uses xpag bank transfer; /projetor4 defaults to MXN with SPEI. Prices are calculated server-side per currency, and Utmify retains that currency so European orders cannot become Mexican charges. Card/Apple Pay/Google Pay redirect to a Shopify cart (owner's choice): the MXN checkout uses the MXN-priced cart item, the EUR checkout uses the EUR one.
- Resolve /local copy by product and currency in checkout-copy.ts so each localized offer retains its language without controlling prices or destinations.
- /local orders go to Utmify (src/lib/utmify.server.ts): waiting_payment when the charge is created, paid/refused from the verified xpag webhook; order context is stored server-side in the checkout_orders table (src/lib/checkout-orders.server.ts) and looked up by external_id, because xpag truncates long webhook URLs (~480 chars). The ?o= base64 query is only a fallback for legacy charges or a failed save.
- Map EUR bank transfers to Utmify's supported `unknown` payment method for every order status; its API rejects `bank_transfer`.
- Keep explicit checkout product identities for localized euro offers and the retro console in product-price.ts so /local, xpag and Utmify preserve prices, product names and Shopify variants; validate supported currencies server-side. Potes remains MXN only; its card option uses its own Shopify cart variant.
- Keep payment presentation shared in /local for every product; on mobile show the summary first before payment generation and generated instructions first afterward, so payment codes remain easy to find.
- Keep offered payment methods and initial selection in browser-safe checkout-methods.ts so product-specific options stay consistent; always pre-select the local transfer (SPEI, or the euro bank transfer) and leave the card as an option the visitor clicks.
- Collect customer details and shipping address together in /local only for SPEI/bank transfers, preserving shipping in xpag order context; card selection shows a direct hosted checkout button, leaving all customer, shipping, and card entry to Shopify to avoid duplicate forms.
- Keep GameStation version prices and identities in product-price.ts; /game media and sourced reviews belong in game-catalog.ts so selecting a capacity preserves the same product in /local, xpag and Utmify. GameStation versions are MXN-only and SPEI-only until the owner supplies their card destinations.
- Label imported third-party product testimonials with their source; do not present external-store customer counts, discounts, stock or guarantees as Loja Hiper facts.
- Keep the GameStation player-story carousel in its own presentation component using the shared Embla carousel, so swipe, arrows and pagination stay separate from purchase logic.
- The GelaCar offer (/ and /checkout) is BRL and Pix-only with its own checkout, separate from /local and xpag; its bundle prices and Pix discount live in product-price.ts and its media/copy in gelacar-catalog.ts. Its Pix is charged server-side through WiinPay (gelacar-order.server.ts, amount from product-price.ts, order stored in checkout_orders); WiinPay notices are unsigned, so a sale counts as paid only after the server re-reads status and amount from WiinPay, never from the browser or the notice body.

- AquaClean reuses the BRL /checkout and WiinPay order flow with explicit product identity and AQUA order IDs; prices stay server-computed separately from GelaCar bundles, preserving legacy GELA orders.
