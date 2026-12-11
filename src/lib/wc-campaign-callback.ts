const campaign = {
  utm_source: "google",
  utm_medium: "organic",
  utm_campaign: "gbp_wc_20261209",
} as const;

// Only this public, non-personal campaign context is preserved. No click IDs.
export function wcCallbackHref(search: string): string {
  const values = new URLSearchParams(search);
  return Object.entries(campaign).every(([key, value]) =>
    values.getAll(key).length === 1 && values.get(key) === value
  )
    ? `/kontakt?${new URLSearchParams(campaign)}`
    : "/kontakt";
}
