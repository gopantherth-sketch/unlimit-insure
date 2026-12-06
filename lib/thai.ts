/** True when the text contains Thai script (U+0E00–U+0E7F). */
export const hasThai = (text: unknown): boolean => typeof text === "string" && /[฀-๿]/.test(text);

const thaiMonths = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];

/** "2026-12-03" → "3 ธ.ค. 2569" (Buddhist year), without relying on the runtime having Thai locale data. */
export function thaiDate(iso: string): string {
  const [y = 0, m = 1, d = 1] = iso.split("-").map(Number);
  return `${d} ${thaiMonths[m - 1]} ${y + 543}`;
}
