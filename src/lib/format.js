export const YEAR = new Date().getFullYear();

export function pad(number) {
  return String(number).padStart(2, "0");
}
