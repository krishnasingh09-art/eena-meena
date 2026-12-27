import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amountRupees: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(amountRupees));
}

export function formatPaise(paise: number): string {
  return formatINR(paise / 100);
}

/**
 * Strip dangerous leading formula characters from CSV / Excel cells
 * to prevent spreadsheet formula injection (=, +, -, @, tab, CR).
 */
export function sanitizeSpreadsheetCell(value: string): string {
  const trimmed = String(value ?? "").trim();
  if (/^[=+\-@\t\r]/.test(trimmed)) {
    return trimmed.replace(/^[=+\-@\t\r]+/, "");
  }
  return trimmed;
}

/**
 * Basic plain-text sanitizer removing control chars and angle brackets.
 */
export function sanitizeText(value: string, maxLength = 500): string {
  return String(value ?? "")
    .replace(/[<>]/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getEstimatedDeliveryDate(daysToAdd = 5): string {
  const date = new Date();
  date.setDate(date.getDate() + daysToAdd);
  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}
