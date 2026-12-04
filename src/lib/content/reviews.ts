/** Reviews copied from the Google Business Profile (source "Google"): the only ones shown. */
export function isGoogleReview(r: { source: string }): boolean {
  return /google/i.test(r.source);
}
