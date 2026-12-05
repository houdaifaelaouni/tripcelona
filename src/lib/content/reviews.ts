/** Reviews copied from the Google Business Profile (source "Google"): the only ones shown. */
export function isGoogleReview(r: { source: string }): boolean {
  return /google/i.test(r.source);
}

/** Drops reviews whose text repeats an earlier one (same words, ignoring case and spacing). */
export function uniqueReviews<T extends { text: string }>(reviews: T[]): T[] {
  const seen = new Set<string>();
  return reviews.filter((r) => {
    const key = r.text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
