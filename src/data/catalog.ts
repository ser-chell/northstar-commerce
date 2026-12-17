export type PromoDefinition = {
  code: string;
  description: string;
  percentOff: number;
  minSubtotalCents: number;
  expiresAtIso: string;
  active: boolean;
};

export const ACTIVE_PROMOS = new Map<string, PromoDefinition>([
  [
    "HOLIDAY20",
    {
      code: "HOLIDAY20",
      description: "Holiday Flash Sale — 20% off orders $50+",
      percentOff: 20,
      minSubtotalCents: 5000,
      expiresAtIso: "2026-12-31T23:59:59Z",
      active: true,
    },
  ],
  [
    "VIPFREE",
    {
      code: "VIPFREE",
      description: "VIP Tier Holiday Perk — 15% off orders $75+",
      percentOff: 15,
      minSubtotalCents: 7500,
      expiresAtIso: "2026-12-31T23:59:59Z",
      active: true,
    },
  ],
  [
    "SUMMER10",
    {
      code: "SUMMER10",
      description: "Expired Summer Clearance",
      percentOff: 10,
      minSubtotalCents: 2500,
      expiresAtIso: "2026-08-31T23:59:59Z",
      active: false,
    },
  ],
]);
