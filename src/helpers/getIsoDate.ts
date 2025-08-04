/**
 * Gets the current ISO date string in YYYY-MM-DD format
 */
export function getIsoDate(): string {
  const datePart = new Date().toISOString().split('T')[0];
  if (!datePart) {
    throw new Error('Failed to get ISO date');
  }
  return datePart;
}
