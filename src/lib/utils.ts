export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-04-09" -> "Apr 9, 2026". Parsed manually so server and client render the same. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

/** "2026-04-09" -> "April 2026" */
export function monthYear(iso: string): string {
  const [y, m] = iso.split("-").map(Number);
  return `${MONTHS_LONG[m - 1]} ${y}`;
}

/** Splits "200+" into { num: 200, prefix: "", suffix: "+" } for count-up animations. */
export function parseStat(value: string): { prefix: string; num: number | null; suffix: string; decimals: number } {
  const m = value.match(/^([^\d]*)([\d.,]+)(.*)$/);
  if (!m) return { prefix: "", num: null, suffix: value, decimals: 0 };
  const raw = m[2].replace(/,/g, "");
  const num = Number(raw);
  if (Number.isNaN(num)) return { prefix: "", num: null, suffix: value, decimals: 0 };
  const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
  return { prefix: m[1], num, suffix: m[3], decimals };
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const SITE = {
  name: "Helios Solutions",
  url: "https://www.heliossolutions.co",
  email: "info@heliossolutions.co",
  jobsEmail: "resumes@heliossolutions.co",
  tagline: "AI-ready software, data and engineering teams for European businesses.",
};
