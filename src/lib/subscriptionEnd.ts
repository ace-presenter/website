/**
 * When a Stripe subscription's paid-for access ends, as a unix time.
 *
 * Stripe's newer API versions moved `current_period_end` from the subscription
 * onto each subscription item, so reading only the top-level field gave null —
 * and a null end date made the licence token last about ten years. This reads
 * either place, and a scheduled cancellation (`cancel_at`) wins when it comes
 * first (a free plan that stops on a set day, for example).
 *
 * Returns null only when Stripe gives no end at all.
 */
export type StripeSubscriptionTimes = {
  current_period_end?: number | null;
  cancel_at?: number | null;
  items?: { data?: Array<{ current_period_end?: number | null }> };
};

export function subscriptionEnd(sub: StripeSubscriptionTimes): number | null {
  let end: number | null = sub.current_period_end ?? null;
  if (end === null) {
    for (const item of sub.items?.data ?? []) {
      const e = item.current_period_end ?? null;
      if (e !== null && (end === null || e > end)) end = e;
    }
  }
  const cancelAt = sub.cancel_at ?? null;
  if (cancelAt !== null && (end === null || cancelAt < end)) end = cancelAt;
  return end;
}
