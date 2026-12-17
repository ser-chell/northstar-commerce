export type CustomerTier = "standard" | "silver" | "gold";

export type ShippingQuote = {
  tier: CustomerTier;
  freeShippingThresholdCents: number;
  qualifiesForFreeShipping: boolean;
  amountRemainingCents: number;
  shippingCostCents: number;
};

const THRESHOLDS_CENTS: Record<CustomerTier, number> = {
  standard: 7500,
  silver: 5000,
  gold: 0,
};

const STANDARD_SHIPPING_CENTS = 895;

export function calculateShippingQuote(
  cartSubtotalCents: number,
  tier: CustomerTier,
): ShippingQuote {
  const threshold = THRESHOLDS_CENTS[tier];
  const qualifies = cartSubtotalCents >= threshold;
  const remaining = qualifies ? 0 : threshold - cartSubtotalCents;

  return {
    tier,
    freeShippingThresholdCents: threshold,
    qualifiesForFreeShipping: qualifies,
    amountRemainingCents: remaining,
    shippingCostCents: qualifies ? 0 : STANDARD_SHIPPING_CENTS,
  };
}
