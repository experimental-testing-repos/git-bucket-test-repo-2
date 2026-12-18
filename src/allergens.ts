export type Allergen = "gluten" | "dairy" | "nuts" | "eggs" | "soy";

export const ITEM_ALLERGENS: Record<string, Allergen[]> = {
  "burger-classic": ["gluten", "dairy"],
  "salad-caesar": ["dairy", "eggs"],
  "fries-truffle": [],
  "soup-daily": ["dairy"],
};

export function getAllergens(itemId: string): Allergen[] {
  return ITEM_ALLERGENS[itemId] ?? [];
}
