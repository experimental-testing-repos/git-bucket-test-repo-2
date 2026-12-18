export interface DailySpecial {
  day: string;
  dish: string;
  priceCents: number;
}

export const DAILY_SPECIALS: DailySpecial[] = [
  { day: "Monday", dish: "Roasted Tomato Bisque", priceCents: 950 },
  { day: "Tuesday", dish: "Herb-Crusted Trout", priceCents: 1850 },
  { day: "Wednesday", dish: "Wild Mushroom Risotto", priceCents: 1600 },
];

export function getSpecialForDay(day: string): DailySpecial | undefined {
  return DAILY_SPECIALS.find((s) => s.day.toLowerCase() === day.toLowerCase());
}
