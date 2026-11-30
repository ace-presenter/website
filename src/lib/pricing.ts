/**
 * ACE Suite — pricing catalog (single source of truth).
 *
 * The /pricing page renders from this, the Stripe checkout route resolves
 * (product, plan, cadence) → price id + entitlement tier + checkout mode from
 * this, and .env.example documents the price keys this references. Keeping all
 * three driven by one file is what stops the displayed price, the charged
 * price, and the granted entitlement from drifting apart.
 *
 * Prices are USD. Numbers mirror PRICING_PROPOSAL_v1.md.
 */

import type { ProductKey } from "@/lib/brand";

export type EntTier = "free" | "standard" | "business" | "enterprise";
export type Cadence = "month" | "year";
export type PlanKind = "free" | "subscription" | "oneTime" | "custom";
export type CtaKind = "checkout" | "get-started" | "contact" | "download" | "none";

export type Plan = {
  /** slug used in ?plan= */
  id: string;
  name: string;
  kind: PlanKind;
  /** subscription */
  monthlyUSD?: number;
  annualUSD?: number;
  /** one-time */
  oneTimeUSD?: number;
  /** custom / contact tiers — shown as "from $X" when set */
  fromUSD?: number;
  perSeat?: boolean;
  /**
   * Sold by the seat on the page: the stepper's bounds and where it starts.
   * Above `max` the card stops selling and points at a conversation instead —
   * that size of deal wants a human, and Stripe's quantity is capped to match
   * so the URL can't be hand-edited past it.
   */
  seats?: { min: number; max: number; default: number };
  /** entitlement tier this plan grants */
  tier: EntTier;
  /** Stripe checkout mode (omit for free/custom) */
  mode?: "subscription" | "payment";
  /** Stripe price env keys (omit for free/custom). Resolved server-side only. */
  envMonthly?: string;
  envAnnual?: string;
  envOneTime?: string;
  cta: CtaKind;
  ctaLabel: string;
  /** for non-checkout CTAs */
  ctaHref?: string;
  badge?: string;
  highlight?: boolean;
  note?: string;
  features: string[];
};

export type ProductPricing = {
  key: ProductKey;
  /** entitlement / gateway product id (editorsNotes → "notes") */
  product: string;
  name: string;
  href: string;
  tagline: string;
  plans: Plan[];
};

export const CONTACT_EMAIL = "hello@ace-presenter.app";

export const PRICING: ProductPricing[] = [
  {
    key: "presenter",
    product: "presenter",
    name: "ACE Presenter",
    href: "/presenter",
    tagline: "The room listens. The slides follow.",
    plans: [
      {
        id: "free",
        name: "Free",
        kind: "free",
        tier: "free",
        cta: "get-started",
        ctaLabel: "Download free",
        // No platform: /api/download picks Mac or Windows from the browser.
        ctaHref: "/api/download",
        features: [
          "Unlimited songs, slides, cues and public-domain Bibles",
          "One audience screen, on a display or over NDI",
          "ProPresenter and PowerPoint import",
          "Song and Bible detection, streaming and the speaker tools — one service day a week",
          "Detection in dozens of languages, on your computer",
          "Free screens and streams show the ACE FREE mark",
        ],
      },
      {
        id: "pro",
        name: "Pro",
        kind: "subscription",
        monthlyUSD: 29,
        annualUSD: 279,
        tier: "standard",
        mode: "subscription",
        envMonthly: "STRIPE_PRICE_PRESENTER_MONTHLY",
        envAnnual: "STRIPE_PRICE_PRESENTER_ANNUAL",
        cta: "checkout",
        ctaLabel: "Get Pro",
        highlight: true,
        badge: "Most popular",
        features: [
          "Everything in Free, every day, with no mark",
          "Follow slides by voice, the voice teleprompter and live captions — 10 hours a month",
          "Theme editor, Looks and backgrounds — brand your slides in one click",
          "Stage screen, more screens, edge blend, the 8-layer compositor and network redundancy",
          "A large library of licensed Bible versions — compare up to four",
          "Stream to up to 4 places at once, with stream health",
          "Record the program and sermons, with AI sermon notes (sermons: Mac)",
          "Phone remote and ATEM switcher",
          "Cloud speech: 300 minutes a month",
          "Priority support",
        ],
      },
      {
        id: "venue",
        name: "Venue",
        kind: "subscription",
        monthlyUSD: 35,
        annualUSD: 336,
        perSeat: true,
        seats: { min: 2, max: 25, default: 3 },
        tier: "business",
        mode: "subscription",
        envMonthly: "STRIPE_PRICE_PRESENTER_VENUE_MONTHLY",
        envAnnual: "STRIPE_PRICE_PRESENTER_VENUE_ANNUAL",
        cta: "checkout",
        ctaLabel: "Buy seats",
        note: "Per seat · flat rate",
        features: [
          "Everything in Pro, with no limit on following by voice",
          "Cue markers: lower thirds, scenes and ATEM cuts fired from your notes",
          "Theatre surtitles and the broadcast rundown",
          "Lyrics and verses as lower thirds, and the lower-third designer",
          "Song Bank, voice commands and Planning Center",
          "One shared library for all your computers: songs, themes and services",
          "Cloud speech: 900 minutes a month",
          "Multiple seats — add or drop them as the team changes",
          "Onboarding call included",
        ],
      },
    ],
  },
  {
    key: "schedule",
    product: "schedule",
    name: "ACE Schedule Manager",
    href: "/schedule",
    tagline: "Build the schedule. Run the day.",
    plans: [
      {
        id: "free",
        name: "Free",
        kind: "free",
        tier: "free",
        cta: "get-started",
        ctaLabel: "Get started",
        ctaHref: "https://app.ace-presenter.app/auth",
        features: [
          "Tasks, projects, Kanban",
          "1 calendar connection",
          "5 AI imports / month",
          "Cloud sync",
        ],
      },
      {
        id: "pro",
        name: "Pro",
        kind: "subscription",
        monthlyUSD: 12,
        annualUSD: 96,
        tier: "business",
        mode: "subscription",
        envMonthly: "STRIPE_PRICE_SCHEDULE_MONTHLY",
        envAnnual: "STRIPE_PRICE_SCHEDULE_ANNUAL",
        cta: "checkout",
        ctaLabel: "Go Pro",
        highlight: true,
        features: [
          "Unlimited AI syllabus import",
          "Daily AI guidance",
          "Google Calendar two-way sync",
          "Reports & analytics",
          "Web + desktop",
        ],
      },
      {
        id: "team",
        name: "Team",
        kind: "custom",
        fromUSD: 10,
        perSeat: true,
        tier: "business",
        cta: "contact",
        ctaLabel: "Talk to us",
        note: "per seat · billed yearly",
        features: ["Shared projects", "Admin controls", "SSO (coming)"],
      },
    ],
  },
  {
    key: "editorsNotes",
    product: "notes",
    name: "ACE Editors' Notes",
    href: "/editors-notes",
    tagline: "Notes that talk to Resolve.",
    plans: [
      {
        id: "trial",
        name: "Trial",
        kind: "free",
        tier: "free",
        cta: "download",
        ctaLabel: "Download free",
        ctaHref: "/api/download?product=editors-notes&platform=mac-arm64",
        note: "14-day full trial",
        features: [
          "Full features for 14 days",
          "DaVinci Resolve integration",
          "Clickable timecodes",
          "PDF / print export",
        ],
      },
      {
        id: "lifetime",
        name: "One-time",
        kind: "oneTime",
        oneTimeUSD: 79,
        tier: "standard",
        mode: "payment",
        envOneTime: "STRIPE_PRICE_NOTES_LIFETIME",
        cta: "checkout",
        ctaLabel: "Buy once",
        badge: "Own it",
        highlight: true,
        note: "Perpetual · 1 Mac · 1 year of updates",
        features: [
          "Everything in the trial, forever",
          "Perpetual license, current major version",
          "One Mac",
          "No subscription",
        ],
      },
      {
        id: "updates",
        name: "Updates",
        kind: "subscription",
        annualUSD: 39,
        tier: "standard",
        mode: "subscription",
        envAnnual: "STRIPE_PRICE_NOTES_UPDATES",
        cta: "checkout",
        ctaLabel: "Add updates",
        note: "optional",
        features: ["Latest major versions", "Priority support"],
      },
      {
        id: "studio",
        name: "Studio",
        kind: "custom",
        tier: "business",
        cta: "contact",
        ctaLabel: "Talk to us",
        note: "5+ seats",
        features: ["Volume licensing", "Centralized seats", "Priority support"],
      },
    ],
  },
];

/**
 * Only the three products that are live are sold here, each with its own
 * plans and payments (owner, 2026-10-10). The Suite bundle, Manager and World
 * are off the site for now; their old entries are in git history.
 */
export const LIVE_PRODUCTS = ["presenter", "schedule", "notes"] as const;

/** The plan a (product, plan slug) pair names, if it exists. */
export function findPlan(product: string, planId: string): Plan | undefined {
  return PRICING.find((p) => p.product === product)?.plans.find((pl) => pl.id === planId);
}

/**
 * A seat count this plan will actually sell: inside its range, a whole number,
 * and its default when the input is nonsense. Both the stepper and the checkout
 * route go through this, so a hand-edited ?seats= can't buy outside the range.
 */
export function clampSeats(plan: Plan | undefined, n: number): number {
  const s = plan?.seats;
  if (!s) return 1;
  if (!Number.isFinite(n)) return s.default;
  return Math.min(s.max, Math.max(s.min, Math.round(n)));
}

/** What one seat costs, in this cadence. */
export function seatRate(plan: Plan, cadence: Cadence): number {
  const rate = cadence === "year" ? plan.annualUSD : plan.monthlyUSD;
  return rate ?? plan.annualUSD ?? plan.monthlyUSD ?? 0;
}

/** Build the checkout link for a plan + cadence (+ seats, for per-seat plans). */
export function checkoutHref(
  product: string,
  planId: string,
  cadence?: Cadence,
  seats?: number,
): string {
  const c = cadence ? `&cadence=${cadence}` : "";
  const s = seats && seats > 1 ? `&seats=${seats}` : "";
  return `/api/stripe/checkout?product=${product}&plan=${planId}${c}${s}`;
}

/**
 * Server-side resolver used by the checkout route: given a product + plan +
 * cadence, return the Stripe price env key, the entitlement tier to grant, the
 * checkout mode, and the seat range for per-seat plans (so the route can clamp
 * the quantity and let Stripe adjust it within the same bounds). Returns null
 * if the plan isn't purchasable online.
 */
export function resolveCheckout(
  product: string,
  planId: string,
  cadence: Cadence,
): {
  envKey: string;
  tier: EntTier;
  mode: "subscription" | "payment";
  seats?: { min: number; max: number; default: number };
} | null {
  if (!(LIVE_PRODUCTS as readonly string[]).includes(product)) return null;   // not sold right now
  const prod = PRICING.find((p) => p.product === product);
  const plan = prod?.plans.find((pl) => pl.id === planId);
  if (!plan || plan.cta !== "checkout" || !plan.mode) return null;

  if (plan.mode === "payment") {
    if (!plan.envOneTime) return null;
    return { envKey: plan.envOneTime, tier: plan.tier, mode: "payment" };
  }
  const envKey = cadence === "year" ? plan.envAnnual : plan.envMonthly;
  if (!envKey) return null;
  return { envKey, tier: plan.tier, mode: "subscription", seats: plan.seats };
}

/** Presenter Pro's monthly price, for copy outside the pricing page. */
export function proMonthly(): number {
  return PRICING.find((p) => p.key === "presenter")?.plans.find((p) => p.id === "pro")?.monthlyUSD ?? 29;
}
