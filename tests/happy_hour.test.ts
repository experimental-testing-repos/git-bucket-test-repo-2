import { calculateLineTotal, PRICING_RULES } from "../src/pricing";

export function runHappyHourSmokeTest(): boolean {
  const total = calculateLineTotal({ id: "burger-classic", unitPriceCents: 1000, quantity: 1 });
  const expectedDiscounted = Math.round(1000 * (1 - PRICING_RULES.happyHourDiscountRate));
  const expected = expectedDiscounted + Math.round(expectedDiscounted * PRICING_RULES.taxRate);
  return total === expected;
}
