import { type ClassValue, clsx } from "clsx";

/**
 * Merge Tailwind class names conditionally.
 * Requires `clsx` — install it: `npm install clsx`
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

/**
 * Format a date string to a readable format.
 * @example formatDate("2024-01") => "Jan 2024"
 */
export function formatDate(dateStr: string): string {
  if (dateStr === "present") return "Present";
  const [year, month] = dateStr.split("-");
  if (!month) return year;
  const date = new Date(Number(year), Number(month) - 1);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}
