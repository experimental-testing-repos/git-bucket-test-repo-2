import { PRICING_RULES } from "./pricing";

export function renderHappyHourBanner(): string {
  const pct = Math.round(PRICING_RULES.happyHourDiscountRate * 100);
  return `Copper Kettle Happy Hour: ${pct}% off all menu items (4pm - 6pm)!`;
}
