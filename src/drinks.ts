export interface DrinkItem {
  id: string;
  name: string;
  priceCents: number;
  nonAlcoholic: boolean;
}

export const DRINKS: DrinkItem[] = [
  { id: "drink-spritz", name: "Blood Orange Spritz", priceCents: 1100, nonAlcoholic: false },
  { id: "drink-ginger", name: "House Ginger Beer", priceCents: 550, nonAlcoholic: true },
];

export function listDrinks(onlyNonAlcoholic = false): DrinkItem[] {
  return onlyNonAlcoholic ? DRINKS.filter((d) => d.nonAlcoholic) : DRINKS;
}
