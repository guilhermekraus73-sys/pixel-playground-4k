# Italian checkout language
- [x] Show the /local checkout in Italian for EUR charges and keep Spanish for MXN.
- [x] Verify both languages in the browser and with copy tests.
- [x] Put the EU flag on the euro bank-transfer payment option and its confirmation.

# AquaClean /aquaclean
- [x] Add the owner-confirmed Loja Hiper testimonials with supplied photos; remove external store mentions and add store advantages/FAQ.
- [x] Verify 10 testimonials, 4 photos, store FAQ and desktop/mobile presentation; isolate external marketing scripts for the visual checks.
- [x] Import reference gallery, product video and description images; recreate the page at /aquaclean.
- [x] Verify gallery, cart quantities/totals, payment-not-ready notice, accordions and desktop/mobile layout with external marketing scripts isolated.
- [x] Connect AquaClean to WiinPay Pix at R$ 199,90 per unit, preserving its identity in checkout and Utmify.
- [x] Verify AquaClean purchase links, quantity, server amounts, simulated payment confirmation and GelaCar regression checks (23 tests and desktop/mobile browser checks).
- [ ] Verify a real paid AquaClean Pix and receipt in Utmify — blocked: requires an actual payment after publishing.

# Mobile payment presentation
- [x] Center payment options and generated instructions for all products using /local.
- [x] Verify mobile OXXO/SPEI instructions for both products and preserve the EUR checkout with simulated payment responses (no real charges).

# Sales measurement
- [x] Add visitor consent, localized privacy details and gated Utmify scripts to all pages.
- [x] Preserve permitted campaign parameters in both Shopify purchase links and test consent/withdrawal.
- [ ] Verify paid purchases in Shopify/Utmify — blocked: no connected store or safe purchase test path.
# Italian checkout currency
- [x] Charge EUR 12.00 from /projetor3 while preserving other projector prices and the MXN checkout from /projetor4.
- [x] Verify EUR instructions and Utmify currency with isolated tests and the checkout flow.
- [ ] Verify a real EUR bank transfer and Utmify receipt — blocked: no safe live payment test; account EUR availability is unverified.

# Checkout reference redesign
- [x] Combine payment selection and customer details in one screen, retaining the order summary.
- [x] Default to card where available and SPEI for potes; preserve currencies and destinations.
- [x] Verify mobile and desktop payment flows with simulated responses and intercept card redirects to verify quantity and currency.

# Complete shipping details
- [x] Add phone and full shipping address to the existing single-screen checkout in Spanish and Italian.
- [x] Preserve shipping details with xpag order context and prefill them in Shopify card checkout.
- [x] Verify required fields, payment submission, and mobile layout using simulated payments and intercepted card redirects.

# Shared checkout for remaining products
- [x] Connect Game Retrô Ultra, /projetor and /proyector to /local while retaining their EUR 29.90 prices, languages and Shopify card destinations.
- [x] Verify all three entry points, quantity controls and card redirects; test server-side amounts with simulated responses.

# Recover the pending Utmify sale
- [x] Confirm the replacement Utmify credential is accepted using a submission that is not saved.
- [x] Stop sending a null buyer ip, which the Utmify orders API rejects outright.
- [ ] Resend the last pending xpag sale (Omar) to Utmify — blocked: waiting for the charge's order code and amount from the xpag panel.

# Euro pending notification rejection
- [x] Identify the published rejection: Utmify does not accept bank_transfer as paymentMethod.
- [x] Replace the rejected method for pending and paid EUR notifications; 26 tests pass and both statuses return HTTP 200 SUCCESS from Utmify with isTest=true.
- [ ] Recover the euro sale from 19:55 — blocked: waiting for its xpag webhook_url with original order and campaign details.

# Webhook URL truncated by xpag
- [x] Store order context in Lovable Cloud and send xpag a short webhook URL, so paid/refused updates keep product and campaign for every product and currency.
- [x] Test the short URL with long campaign names and a signed paid webhook reaching Utmify with the stored campaign.
- [ ] Resend Miguel's potes sale (POTES-1797126578052-appw6h) as pending and paid — blocked: the campaign ID was cut by xpag; waiting for it from the owner.
- [ ] Update or remove the "Utmify GK" integration in the xpag panel — owner action: it uses a credential Utmify no longer has.

# GameStation Pro /game
- [x] Import source photos, animation and installation tutorial; recreate Spanish sales structure with three MXN versions.
- [x] Connect each version to /local SPEI and preserve product identity and price in xpag and Utmify.
- [x] Verify version selection, checkout totals and mobile/desktop presentation without real charges.
- [x] Use the original opening image from the supplied reference, identifying its promotional claims as belonging to Orzyum.
- [x] Add the owner's low-stock notice with next restock on February 18.
- [ ] Add the owner's sales and rating figures beside the offer — waiting for the actual numbers.
- [x] Add GameStation card checkout alongside pre-selected SPEI using the owner's three per-version Shopify links; verify each destination without creating charges.

# GelaCar at /
- [x] Replace typed year and color with a searchable year list and nine color swatches; match mobile personalization layout.
- [x] Compare all 1,093 car entries with the current reference catalog and match the model list ordering.
- [x] Add searchable brand and model lists from the reference, with manual fallback and verify selection reaches checkout.
- [x] Recreate the reference GelaCar page at / in BRL with imported photos and video; Game Retrô Ultra moved to /retro.
- [x] Build the three-step /checkout (dados, entrega, pagamento) with Pix only.
- [x] Connect the last checkout step to WiinPay Pix (QR code, copy-and-paste code, automatic confirmation, Utmify pending/paid).
- [ ] Verify a real Pix end to end — blocked: waiting for the owner's WiinPay API key (WIINPAY_API_KEY).
- [ ] Add the owner's own review count and rating to the GelaCar page — waiting for the real numbers.
