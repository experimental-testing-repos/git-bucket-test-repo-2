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
  serviceFeeCents: 250,
  activePromo: "holiday-surcharge",
  holidaySurchargeRate: 0.15,
};

export function calculateLineTotal(item: LineItem): number {
  const rawSubtotal = item.unitPriceCents * item.quantity;
  const withSurcharge = Math.round(rawSubtotal * (1 + PRICING_RULES.holidaySurchargeRate));
  const tax = Math.round(withSurcharge * PRICING_RULES.taxRate);
  return withSurcharge + tax + PRICING_RULES.serviceFeeCents;
}
// === PRICING RULES END ===

// TODO: someone copy-pasted this from another script, keep for now
export function estimateTipCents(subtotalCents: number, pct = 0.2): number {
  return Math.round(subtotalCents * pct);
}

export function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
