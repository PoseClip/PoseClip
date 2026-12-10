/**
 * Input formatting for the Wallet and Tax forms. Display only: nothing here
 * stores, logs or sends a value. Card brand detection is cosmetic; Stripe's
 * secure fields decide the real brand in production.
 */

export type CardBrand = "VISA" | "MASTERCARD" | "AMEX" | "DISCOVER" | "";

export const digitsOnly = (s: string) => s.replace(/\D/g, "");

/** Brand from the first digits (WalletAddCard). Discover is an addition to the design's three. */
export function cardBrand(raw: string): CardBrand {
  const d = digitsOnly(raw);
  if (/^4/.test(d)) return "VISA";
  if (/^5[1-5]|^2[2-7]/.test(d)) return "MASTERCARD";
  if (/^3[47]/.test(d)) return "AMEX";
  if (/^6(011|5|4[4-9])/.test(d)) return "DISCOVER";
  return "";
}

/** "Visa", "Mastercard", "Amex", "Discover" or "Card", as in the design's done line. */
export const brandName = (b: CardBrand) =>
  b ? b.charAt(0) + b.slice(1).toLowerCase() : "Card";

/** Groups of 4 (Amex 4-6-5), at most 16 digits (15 for Amex). */
export function formatCardNumber(raw: string): string {
  const brand = cardBrand(raw);
  const d = digitsOnly(raw).slice(0, brand === "AMEX" ? 15 : 16);
  if (brand === "AMEX")
    return [d.slice(0, 4), d.slice(4, 10), d.slice(10, 15)]
      .filter(Boolean)
      .join(" ");
  return (d.match(/.{1,4}/g) ?? []).join(" ");
}

/** "MM / YY" as the user types; only digits are kept, so backspace never sticks on the slash. */
export function formatExpiry(raw: string): string {
  let d = digitsOnly(raw).slice(0, 4);
  // A single 2–9 means the month is 02–09.
  if (d.length === 1 && /[2-9]/.test(d)) d = "0" + d;
  return d.length > 2 ? d.slice(0, 2) + " / " + d.slice(2) : d;
}

/** SSN 123-45-6789 or EIN 12-3456789, at most 9 digits. */
export function formatTin(raw: string, kind: "ssn" | "ein"): string {
  const d = digitsOnly(raw).slice(0, 9);
  if (kind === "ssn")
    return [d.slice(0, 3), d.slice(3, 5), d.slice(5, 9)]
      .filter(Boolean)
      .join("-");
  return d.length > 2 ? d.slice(0, 2) + "-" + d.slice(2) : d;
}

/** Last four digits for a masked confirmation line ("•••• 6789"). */
export const lastFour = (raw: string) => digitsOnly(raw).slice(-4);

/** Card expiry check against today: true when MM / YY is the current month or later. */
export function expiryState(
  raw: string,
  now = new Date(),
): "ok" | "format" | "expired" {
  const m = raw.replace(/\s/g, "").match(/^(\d{2})\/?(\d{2})$/);
  if (!m || +m[1] < 1 || +m[1] > 12) return "format";
  return (2000 + +m[2]) * 12 + +m[1] <
    now.getFullYear() * 12 + now.getMonth() + 1
    ? "expired"
    : "ok";
}

/** "Dec 2, 2026". */
export const formatDay = (d: Date) =>
  d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

/** US states and DC for the address chooser. */
export const US_STATES: [code: string, name: string][] = [
  ["AL", "Alabama"],
  ["AK", "Alaska"],
  ["AZ", "Arizona"],
  ["AR", "Arkansas"],
  ["CA", "California"],
  ["CO", "Colorado"],
  ["CT", "Connecticut"],
  ["DE", "Delaware"],
  ["DC", "District of Columbia"],
  ["FL", "Florida"],
  ["GA", "Georgia"],
  ["HI", "Hawaii"],
  ["ID", "Idaho"],
  ["IL", "Illinois"],
  ["IN", "Indiana"],
  ["IA", "Iowa"],
  ["KS", "Kansas"],
  ["KY", "Kentucky"],
  ["LA", "Louisiana"],
  ["ME", "Maine"],
  ["MD", "Maryland"],
  ["MA", "Massachusetts"],
  ["MI", "Michigan"],
  ["MN", "Minnesota"],
  ["MS", "Mississippi"],
  ["MO", "Missouri"],
  ["MT", "Montana"],
  ["NE", "Nebraska"],
  ["NV", "Nevada"],
  ["NH", "New Hampshire"],
  ["NJ", "New Jersey"],
  ["NM", "New Mexico"],
  ["NY", "New York"],
  ["NC", "North Carolina"],
  ["ND", "North Dakota"],
  ["OH", "Ohio"],
  ["OK", "Oklahoma"],
  ["OR", "Oregon"],
  ["PA", "Pennsylvania"],
  ["RI", "Rhode Island"],
  ["SC", "South Carolina"],
  ["SD", "South Dakota"],
  ["TN", "Tennessee"],
  ["TX", "Texas"],
  ["UT", "Utah"],
  ["VT", "Vermont"],
  ["VA", "Virginia"],
  ["WA", "Washington"],
  ["WV", "West Virginia"],
  ["WI", "Wisconsin"],
  ["WY", "Wyoming"],
];

/** The design's country options (WalletAddAddress). */
export const ADDRESS_COUNTRIES = [
  "United States",
  "Canada",
  "United Kingdom",
  "Portugal",
] as const;
