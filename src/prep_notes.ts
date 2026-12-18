// Quick prep notes module added during Friday dinner rush
export const PREP_NOTES: Record<string, string> = {
  "burger-classic": "Toast brioche buns 45s",
  "salad-caesar": "Dressing on side if requested",
  "soup-daily": "Garnish with pepitas",
};

export function getPrepNote(itemId: string): string {
  return PREP_NOTES[itemId] ?? "Standard prep";
}
