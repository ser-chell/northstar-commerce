import { ACTIVE_PROMOS, type PromoDefinition } from "../data/catalog.js";

export type PromoCheckoutInput = {
  cartSubtotalCents: number;
  rawCode: string;
  now?: Date;
};

export type PromoCheckoutResult =
  | {
      ok: true;
      appliedCode: string;
      percentOff: number;
      discountCents: number;
      finalSubtotalCents: number;
      promo: PromoDefinition;
    }
  | {
      ok: false;
      errorCode:
        | "PROMO_CODE_EMPTY"
        | "PROMO_CODE_INVALID"
        | "PROMO_CODE_EXPIRED"
        | "MIN_SUBTOTAL_NOT_MET";
      message: string;
    };

/**
 * Validates a shopper-supplied promo code at checkout and computes the discount.
 */
export function applyPromoCode(input: PromoCheckoutInput): PromoCheckoutResult {
  const now = input.now ?? new Date();
  const normalizedCode = input.rawCode?.trim().toUpperCase();

  if (!normalizedCode) {
    return {
      ok: false,
      errorCode: "PROMO_CODE_EMPTY",
      message: "Please enter a promo code.",
    };
  }

  const promo = ACTIVE_PROMOS.get(normalizedCode);

  if (!promo) {
    return {
      ok: false,
      errorCode: "PROMO_CODE_INVALID",
      message: `Promo code "${input.rawCode}" is not recognized.`,
    };
  }

  if (!promo.active || now.getTime() > Date.parse(promo.expiresAtIso)) {
    return {
      ok: false,
      errorCode: "PROMO_CODE_EXPIRED",
      message: `Promo code "${promo.code}" has expired.`,
    };
  }

  if (input.cartSubtotalCents < promo.minSubtotalCents) {
    const needed = (promo.minSubtotalCents / 100).toFixed(2);
    return {
      ok: false,
      errorCode: "MIN_SUBTOTAL_NOT_MET",
      message: `Promo code "${promo.code}" requires a minimum subtotal of $${needed}.`,
    };
  }

  const discountCents = Math.round((input.cartSubtotalCents * promo.percentOff) / 100);
  return {
    ok: true,
    appliedCode: promo.code,
    percentOff: promo.percentOff,
    discountCents,
    finalSubtotalCents: input.cartSubtotalCents - discountCents,
    promo,
  };
}
