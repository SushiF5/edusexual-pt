/**
 * Normalizes text for accent- and case-insensitive search matching.
 * Example: "Pílula de emergência" -> "pilula de emergencia"
 */
export function normalizeForSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
