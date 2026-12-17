# Northstar Commerce — Checkout & Loyalty Service

Core TypeScript service powering Northstar Commerce storefront promotions, checkout calculations, and VIP loyalty shipping tiers.

## Structure

- `src/data/catalog.ts` — Active holiday promotions and SKU catalog metadata.
- `src/services/promo-checkout.ts` — Promo code eligibility and discount calculation during checkout.
- `src/services/loyalty-shipping.ts` — Free-shipping thresholds and VIP loyalty perks.
- `scripts/verify-checkout.ts` — End-to-end checkout scenario verification and artifact generator.

## Commands

```bash
npm install
npm run check
npm test
npm run verify:checkout
```
