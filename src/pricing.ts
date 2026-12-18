// Copper Kettle Bistro pricing helpers (medium-slop startup edition)

export interface LineItem {
  id: string;
  unitPriceCents: number;
  quantity: number;
}

// === PRICING RULES START ===
export const PRICING_RULES = {
  currency: "USD",
  taxRate: 0.0825,
  serviceFeeCents: 0,
  activePromo: "happy-hour-20",
  happyHourDiscountRate: 0.2,
};

export function calculateLineTotal(item: LineItem): number {
  const rawSubtotal = item.unitPriceCents * item.quantity;
  const discounted = Math.round(rawSubtotal * (1 - PRICING_RULES.happyHourDiscountRate));
  const tax = Math.round(discounted * PRICING_RULES.taxRate);
  return discounted + tax + PRICING_RULES.serviceFeeCents;
}
// === PRICING RULES END ===

// TODO: someone copy-pasted this from another script, keep for now
export function estimateTipCents(subtotalCents: number, pct = 0.2): number {
  return Math.round(subtotalCents * pct);
}

export function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
