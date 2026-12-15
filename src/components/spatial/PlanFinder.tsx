"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { PRICING } from "@/lib/pricing";
import { trackPointer } from "./glass";
import { Grain } from "./SpatialHero";

/**
 * "Which plan fits your room?" Four quick questions, one suggestion.
 *
 * The rules are the plan sheet (Mac docs/V3_PLANS.md) and the pricing
 * catalogue (src/lib/pricing.ts), nothing else:
 * - Free: one audience screen; listening and streaming one service day a
 *   week, to one destination, with the ACE FREE mark.
 * - Pro: stage screen and more screens; every day; up to 4 destinations.
 * - Venue (per seat): one shared library for all your computers; lyrics
 *   and verses as lower thirds; unlimited following by voice.
 * Prices come from PRICING, never typed here.
 */

type PlanId = "free" | "pro" | "venue";

type Option = { id: string; label: string; hint?: string };
type Question = { id: "screens" | "stream" | "days" | "computers"; title: string; options: Option[] };

const QUESTIONS: Question[] = [
  {
    id: "screens",
    title: "What screens do you run?",
    options: [
      { id: "one", label: "One screen for the room" },
      { id: "stage", label: "The room plus a stage screen", hint: "or more screens" },
    ],
  },
  {
    id: "stream",
    title: "Do you stream?",
    options: [
      { id: "no", label: "No" },
      { id: "one", label: "Yes, to one place" },
      { id: "many", label: "Yes, to several at once" },
      { id: "lower", label: "Yes, with the lyrics over the camera" },
    ],
  },
  {
    id: "days",
    title: "How often do you use it?",
    options: [
      { id: "weekly", label: "One service day a week" },
      { id: "more", label: "More days than that" },
    ],
  },
  {
    id: "computers",
    title: "How many computers?",
    options: [
      { id: "one", label: "One" },
      { id: "many", label: "Two or more, sharing one library" },
    ],
  },
];

type Answers = Partial<Record<Question["id"], string>>;

function decide(a: Answers): { plan: PlanId; why: string[] } {
  const venue: string[] = [];
  const pro: string[] = [];
  if (a.computers === "many") venue.push("One shared library for all your computers: songs, themes and services.");
  if (a.stream === "lower") venue.push("Lyrics and verses as lower thirds over the camera.");
  if (a.screens === "stage") pro.push("A stage screen with what's now, what's next and a clock.");
  if (a.stream === "many") pro.push("Stream to up to 4 places at once.");
  if (a.days === "more") pro.push("Listening and streaming every day, not one service day a week.");
  if (a.stream && a.stream !== "no") pro.push("Your stream without the ACE FREE mark.");
  if (venue.length) return { plan: "venue", why: [...venue, ...pro].slice(0, 3) };
  if (pro.length && !(pro.length === 1 && a.stream === "one" && a.days !== "more" && a.screens !== "stage")) {
    return { plan: "pro", why: pro.slice(0, 3) };
  }
  const why = ["One audience screen, on a display or over NDI.", "Song and Bible detection one service day a week."];
  if (a.stream === "one") why.push("Stream to one place that day, with the ACE FREE mark.");
  return { plan: "free", why };
}

function priceLine(plan: PlanId) {
  const p = PRICING.find((x) => x.key === "presenter")?.plans.find((x) => x.id === plan);
  if (!p || plan === "free") return "Free to get started";
  const per = p.perSeat ? " per seat" : "";
  return `$${p.monthlyUSD} a month${per}, or $${p.annualUSD} a year${per}`;
}

const NAMES: Record<PlanId, string> = { free: "Free", pro: "Pro", venue: "Venue" };

export default function PlanFinder({ id = "plan-finder" }: { id?: string }) {
  const [answers, setAnswers] = useState<Answers>({});
  const done = QUESTIONS.every((q) => answers[q.id]);
  const result = useMemo(() => (done ? decide(answers) : null), [answers, done]);
  const answered = QUESTIONS.filter((q) => answers[q.id]).length;

  return (
    <section
      id={id}
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/[0.06] px-6 py-24 sm:px-10 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(45% 50% at 75% 45%, rgba(200,16,46,0.16), transparent 70%)" }}
      />
      <Grain />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#FF4D5E]">Find your plan</span>
          <h2 className="mt-5 text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white">
            Which plan fits <span className="font-serif font-normal italic text-[#FF4D5E]">your room?</span>
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-[#B8B8BE]">Four quick questions.</p>

          <ol className="mt-8 space-y-6">
            {QUESTIONS.map((q, qi) => (
              <li key={q.id}>
                <p className="flex items-center gap-3 text-sm font-medium text-white">
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] ${
                      answers[q.id] ? "bg-[#E8183A] text-white" : "bg-white/[0.08] text-white/60"
                    }`}
                  >
                    {qi + 1}
                  </span>
                  {q.title}
                </p>
                <div className="mt-3 flex flex-wrap gap-2 pl-9" role="radiogroup" aria-label={q.title}>
                  {q.options.map((o) => {
                    const on = answers[q.id] === o.id;
                    return (
                      <button
                        key={o.id}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => setAnswers((a) => ({ ...a, [q.id]: o.id }))}
                        className={`rounded-full border px-4 py-2 text-left text-[13px] transition ${
                          on
                            ? "border-[#FF3B4F] bg-[#FF3B4F]/15 text-white"
                            : "border-white/[0.1] bg-white/[0.02] text-white/70 hover:border-white/25 hover:text-white"
                        }`}
                      >
                        {o.label}
                        {o.hint && <span className="ml-1 text-white/40">{o.hint}</span>}
                      </button>
                    );
                  })}
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Suggestion */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div onPointerMove={trackPointer} className="ace-glass relative overflow-hidden rounded-3xl p-6 sm:p-8" aria-live="polite">
            {!result ? (
              <div className="flex min-h-[260px] flex-col justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">Your suggestion</p>
                <div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#C8102E] to-[#FF3B4F] transition-all duration-500"
                      style={{ width: `${(answered / QUESTIONS.length) * 100}%` }}
                    />
                  </div>
                  <p className="mt-3 text-sm text-white/55">
                    {answered === 0 ? "Answer the questions and we'll suggest a plan." : `${answered} of ${QUESTIONS.length} answered.`}
                  </p>
                </div>
              </div>
            ) : (
              <div key={result.plan} className="ace-look-in">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">We'd suggest</p>
                <p className="mt-3 text-5xl font-bold tracking-[-0.03em] text-white">
                  ACE <span className="font-serif font-normal italic text-[#FF4D5E]">{NAMES[result.plan]}</span>
                </p>
                <p className="mt-2 font-mono text-[12px] tracking-[0.05em] text-white/60">{priceLine(result.plan)}</p>
                <ul className="mt-6 space-y-3">
                  {result.why.map((w) => (
                    <li key={w} className="flex gap-3 text-sm leading-relaxed text-[#C9C9CF]">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF4D5E" strokeWidth="2.5" strokeLinecap="round" className="mt-0.5 shrink-0" aria-hidden>
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                      {w}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  {result.plan === "free" ? (
                    <a
                      href="/api/download"
                      className="rounded-full bg-gradient-to-b from-[#FF3B4F] to-[#C8102E] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_40px_-8px_rgba(232,24,58,0.7)] transition hover:brightness-110"
                    >
                      Download free
                    </a>
                  ) : (
                    <Link
                      href="/pricing#presenter"
                      className="rounded-full bg-gradient-to-b from-[#FF3B4F] to-[#C8102E] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_40px_-8px_rgba(232,24,58,0.7)] transition hover:brightness-110"
                    >
                      See {NAMES[result.plan]}
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => setAnswers({})}
                    className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-white/70 transition hover:text-white"
                  >
                    Start again
                  </button>
                </div>
                <p className="mt-6 text-[11px] leading-relaxed text-[#6A6A72]">
                  ACE is free to get started. Every plan is compared on the pricing page.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes ace-look-in { from { opacity: 0; transform: translateY(6px); filter: blur(4px); } to { opacity: 1; transform: none; filter: none; } }
        .ace-look-in { animation: ace-look-in 480ms cubic-bezier(0.16,1,0.3,1) both; }
        @media (prefers-reduced-motion: reduce) { .ace-look-in { animation: none; } }
      `}</style>
    </section>
  );
}
