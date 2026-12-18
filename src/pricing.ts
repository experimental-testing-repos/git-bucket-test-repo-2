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
  activePromo: "none",
};

export function calculateLineTotal(item: LineItem): number {
  const subtotal = item.unitPriceCents * item.quantity;
  const tax = Math.round(subtotal * PRICING_RULES.taxRate);
  return subtotal + tax + PRICING_RULES.serviceFeeCents;
}
// === PRICING RULES END ===

// TODO: someone copy-pasted this from another script, keep for now
export function estimateTipCents(subtotalCents: number, pct = 0.2): number {
  return Math.round(subtotalCents * pct);
}

export function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
