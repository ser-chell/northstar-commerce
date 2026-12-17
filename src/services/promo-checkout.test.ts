import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { applyPromoCode } from "./promo-checkout.js";
import { calculateShippingQuote } from "./loyalty-shipping.js";

describe("promo-checkout", () => {
  const holidayDate = new Date("2026-12-17T16:00:00Z");

  for (const rawCode of ["HOLIDAY20", "holiday20", "HOLIDAY20 ", " Holiday20"]) {
    it(`applies HOLIDAY20 for "${rawCode}" on a $120 cart`, () => {
      const result = applyPromoCode({
        cartSubtotalCents: 12000,
        rawCode,
        now: holidayDate,
      });
      assert.equal(result.ok, true);
      assert.equal(result.appliedCode, "HOLIDAY20");
      assert.equal(result.promo.code, "HOLIDAY20");
      assert.equal(result.percentOff, 20);
      assert.equal(result.discountCents, 2400);
      assert.equal(result.finalSubtotalCents, 9600);
    });
  }

  it("treats whitespace-only promo codes as empty", () => {
    const result = applyPromoCode({
      cartSubtotalCents: 12000,
      rawCode: " \t ",
      now: holidayDate,
    });
    assert.equal(result.ok, false);
    assert.equal(result.errorCode, "PROMO_CODE_EMPTY");
  });

  it("rejects unknown promo codes", () => {
    const result = applyPromoCode({
      cartSubtotalCents: 12000,
      rawCode: "NOTREAL99",
      now: holidayDate,
    });
    assert.equal(result.ok, false);
    assert.equal(result.errorCode, "PROMO_CODE_INVALID");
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
