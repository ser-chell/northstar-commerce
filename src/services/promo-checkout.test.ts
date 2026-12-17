import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { applyPromoCode } from "./promo-checkout.js";
import { calculateShippingQuote } from "./loyalty-shipping.js";

describe("promo-checkout", () => {
  const holidayDate = new Date("2026-12-17T16:00:00Z");

  it("applies exact uppercase HOLIDAY20 promo code on eligible cart", () => {
    const result = applyPromoCode({
      cartSubtotalCents: 12000,
      rawCode: "HOLIDAY20",
      now: holidayDate,
    });
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.appliedCode, "HOLIDAY20");
      assert.equal(result.discountCents, 2400);
      assert.equal(result.finalSubtotalCents, 9600);
    }
  });

  it("rejects carts below the $50 minimum subtotal", () => {
    const result = applyPromoCode({
      cartSubtotalCents: 3500,
      rawCode: "HOLIDAY20",
      now: holidayDate,
    });
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.errorCode, "MIN_SUBTOTAL_NOT_MET");
    }
  });

  it("rejects expired promo codes", () => {
    const result = applyPromoCode({
      cartSubtotalCents: 10000,
      rawCode: "SUMMER10",
      now: holidayDate,
    });
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.errorCode, "PROMO_CODE_EXPIRED");
    }
  });

  it("calculates VIP shipping quotes accurately", () => {
    const gold = calculateShippingQuote(2000, "gold");
    assert.equal(gold.qualifiesForFreeShipping, true);
    assert.equal(gold.shippingCostCents, 0);

    const standard = calculateShippingQuote(5000, "standard");
    assert.equal(standard.qualifiesForFreeShipping, false);
    assert.equal(standard.amountRemainingCents, 2500);
  });
});
