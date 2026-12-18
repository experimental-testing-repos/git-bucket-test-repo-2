export interface DessertItem {
  id: string;
  name: string;
  priceCents: number;
  warm: boolean;
}

export const DESSERTS: DessertItem[] = [
  { id: "dessert-tart", name: "Salted Caramel Apple Tart", priceCents: 950, warm: true },
  { id: "dessert-mousse", name: "Dark Espresso Mousse", priceCents: 850, warm: false },
];

export function listDesserts(): DessertItem[] {
  return DESSERTS;
}
