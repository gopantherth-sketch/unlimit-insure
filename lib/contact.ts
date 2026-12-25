import { contact } from "@/content/contact";

const lineIdEncoded = encodeURIComponent(contact.lineId);

/** Opens the LINE app on the "add friend" screen for the official account. */
export const lineAddUrl = `https://line.me/R/ti/p/${lineIdEncoded}`;

/** Opens a chat with the official account with `text` prefilled (the customer still presses send). */
export function lineMessageUrl(text: string): string {
  return `https://line.me/R/oaMessage/${lineIdEncoded}/?${encodeURIComponent(text)}`;
}

/** A prefilled LINE message, plus an address on this site that carries the same details to a phone (short enough for an easy QR code). */
export interface LineHandoff {
  message: string;
  phoneUrl?: string;
}

/** Phones and tablets, where LINE's message links open the app. iPadOS presents itself as a Mac with touch. */
export function isPhone(nav: { userAgent: string; maxTouchPoints?: number }): boolean {
  return /Android|iPhone|iPad|iPod/i.test(nav.userAgent) || (/Macintosh/.test(nav.userAgent) && (nav.maxTouchPoints ?? 0) > 1);
}

export const telHref = `tel:${contact.phoneE164}`;
