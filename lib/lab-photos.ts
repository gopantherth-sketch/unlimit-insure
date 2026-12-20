import type { PhotoSlot } from "@/components/brand/Photo";

/**
 * Photo per Lab article: the card thumbnail on /lab and the source of its share image
 * (public/og/lab/<slug>.jpg, 1200×630, built by `npm run og:lab`). Add a new article here
 * and run the script, or its link preview falls back to the site-wide og-image.jpg.
 */
export const labPhotoSlot: Record<string, PhotoSlot> = {
  // UNL#71: the owner's lifestyle photo until Nithi picks one for this article.
  "no-claim-discount": "lifestyle",
  // UNL#62 draft: the owner's lifestyle photo until Nithi picks a photo for this article.
  "new-year-trip-check": "lifestyle",
  // UNL#71: the owner's lifestyle photo until Nithi picks one for this article.
  "storm-falling-tree": "lifestyle",
  // UNL#71: the owner's hero SUV photo (no other article uses it) until Nithi picks one.
  "compulsory-what-it-covers": "hero",
  // UNL#71: no unused owner photo left; shares insurance-types' photo until Nithi supplies one.
  "compulsory-lapsed": "articleTypes",
  "claim-dispute-complaint": "articleWhoPays",
  "renewal-checklist": "articleSteering",
  // UNL#71: shares insurance-types' photo until Nithi supplies one for this article.
  "total-loss": "hero",
  // UNL#71: the owner's lifestyle photo until Nithi picks one for this article.
  "drink-driving": "lifestyle",
  // UNL#71: the owner's hero SUV photo until Nithi picks one for this article.
  "no-driving-licence": "hero",
  "loss-of-use": "articleTypes",
  // UNL#71: the owner's hero SUV photo (a parked car) until Nithi picks one for this article.
  "stolen-car": "hero",
  // UNL#71: the owner's hero SUV photo until Nithi picks one for this article.
  "selling-car-insurance": "hero",
  "named-driver-someone-else": "articleSteering",
  "check-seller-licence": "articleWhoPays",
  "type1-vs-2plus": "articleSteering",
  "dealer-vs-garage": "articleRepair",
  "what-is-excess": "articleExcess",
  "flood-cover": "articleFlood",
  "ev-insurance": "articleEv",
  "ev-claims": "articleEvClaims",
  "byd-ev-insurance": "articleBydEv",
  "insurance-types": "articleTypes",
  "both-type1-who-pays": "articleWhoPays",
};

export const LAB_SHARE_SIZE = { width: 1200, height: 630 } as const;

/** Share image path for an article, or null when it has no photo. */
export function labShareImage(slug: string): string | null {
  return labPhotoSlot[slug] ? `/og/lab/${slug}.jpg` : null;
}
