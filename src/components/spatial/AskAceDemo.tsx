"use client";

import { useEffect, useRef, useState } from "react";
import { trackPointer } from "./glass";
import { Grain } from "./SpatialHero";
import { useCalmMotion } from "./useFitScale";

/**
 * Try Ask ACE: pick a request, watch it typed, see a draft of slides, change
 * a slide's layout. The drafts are written for this page (no AI is called,
 * so a visit costs nothing) and the page says so.
 *
 * Claims from the app's Help (ask-ace.md) and the plan sheet:
 * - describe the slides; ACE drafts them; you check the draft and add it to
 *   your plan; nothing goes live from Ask ACE;
 * - changing a slide's Layout uses no draft; a draft is one request;
 * - Free 3 drafts a month, Pro 40, Venue 100; 25 more for $5 on any plan.
 */

type LayoutId = "title" | "points" | "statement";
type Slide = { title: string; sub?: string; points?: string[]; layout: LayoutId };
type Request = { id: string; room: string; prompt: string; slides: Slide[] };

const REQUESTS: Request[] = [
  {
    id: "event",
    room: "Event",
    prompt: "Five announcement slides for the Harvest Picnic, Saturday at 3 pm on the field",
    slides: [
      { title: "Harvest Picnic", sub: "Saturday · 3 pm · On the field", layout: "title" },
      { title: "What to bring", points: ["A dish to share", "Chairs or a blanket", "Your neighbours"], layout: "points" },
      { title: "Games for every age, from 3 pm", layout: "statement" },
      { title: "How to help", points: ["Set-up crew from 1 pm", "Sign up at the welcome desk"], layout: "points" },
      { title: "See you Saturday", sub: "Harvest Picnic · 3 pm", layout: "title" },
    ],
  },
  {
    id: "conference",
    room: "Conference",
    prompt: "Agenda slides for our product summit: welcome, roadmap, live demo, Q&A",
    slides: [
      { title: "Product Summit", sub: "Welcome", layout: "title" },
      { title: "Today", points: ["Welcome", "The roadmap", "Live demo", "Q&A"], layout: "points" },
      { title: "Where we're going next", layout: "statement" },
      { title: "Live demo", sub: "Watch it run", layout: "title" },
      { title: "Q&A", sub: "Ask us anything", layout: "title" },
    ],
  },
  {
    id: "lecture",
    room: "Lecture",
    prompt: "Lecture slides: three key ideas about photosynthesis, for first-year students",
    slides: [
      { title: "Photosynthesis", sub: "Three key ideas", layout: "title" },
      { title: "1. Light becomes energy", points: ["Chlorophyll absorbs light", "The energy is stored for later"], layout: "points" },
      { title: "2. Water is split", points: ["Oxygen is released", "Hydrogen is carried on"], layout: "points" },
      { title: "3. Carbon becomes sugar", points: ["Carbon dioxide is fixed", "Glucose feeds the plant"], layout: "points" },
      { title: "Light + water + CO₂ → sugar + oxygen", layout: "statement" },
    ],
  },
];

const LAYOUTS: { id: LayoutId; label: string }[] = [
  { id: "title", label: "Title" },
  { id: "points", label: "Points" },
  { id: "statement", label: "Statement" },
];

type Phase = "idle" | "typing" | "making" | "done";

export default function AskAceDemo() {
  const reduce = useCalmMotion();
  const [req, setReq] = useState<Request | null>(null);
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [shown, setShown] = useState(0);
  const [sel, setSel] = useState(0);
  const [layouts, setLayouts] = useState<Record<number, LayoutId>>({});
  const [drafts, setDrafts] = useState(40);
  const timers = useRef<number[]>([]);
  const win = useRef<HTMLDivElement>(null);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  const run = (r: Request) => {
    clear();
    if (window.innerWidth < 1024) win.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    setReq(r);
    setLayouts({});
    setSel(0);
    setShown(0);
    const n = r.prompt.length;
    if (reduce) {
      setTyped(n);
      setPhase("done");
      setShown(r.slides.length);
      setDrafts((d) => Math.max(0, d - 1));
      return;
    }
    setTyped(0);
    setPhase("typing");
    for (let i = 1; i <= n; i++) later(() => setTyped(i), i * 22);
    const t0 = n * 22 + 250;
    later(() => {
      setPhase("making");
      setDrafts((d) => Math.max(0, d - 1));
    }, t0);
    later(() => setPhase("done"), t0 + 1300);
    r.slides.forEach((_, i) => later(() => setShown(i + 1), t0 + 1300 + i * 140));
  };

  const slides = req?.slides ?? [];
  const layoutOf = (i: number) => layouts[i] ?? slides[i]?.layout ?? "title";

  return (
    <section
      id="ask-ace"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/[0.06] px-6 py-28 sm:px-10 sm:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(45% 50% at 70% 55%, rgba(200,16,46,0.16), transparent 70%)" }}
      />
      <Grain />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.25fr] lg:gap-14">
        <div className="ace-sp-reveal">
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#FF4D5E]">Ask ACE · New in 3.0</span>
          <h2 className="mt-5 text-[clamp(2.2rem,5vw,3.9rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white">
            Describe it.
            <br />
            The slides <span className="font-serif font-normal italic text-[#FF4D5E]">appear.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#B8B8BE] sm:text-lg">
            Say what the slides are for and Ask ACE drafts them. You check the draft and add it to your plan. Nothing
            goes live from Ask ACE.
          </p>
          <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">Try one</p>
          <div className="mt-3 flex flex-col gap-2">
            {REQUESTS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => run(r)}
                aria-pressed={req?.id === r.id}
                className={`group flex items-start gap-3 rounded-xl border px-4 py-3 text-left transition ${
                  req?.id === r.id ? "border-[#FF3B4F] bg-[#FF3B4F]/10" : "border-white/[0.08] bg-white/[0.02] hover:border-white/25"
                }`}
              >
                <span className="mt-0.5 w-20 shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF4D5E]">{r.room}</span>
                <span className="text-[13px] leading-snug text-white/80">{r.prompt}</span>
              </button>
            ))}
          </div>
          <p className="mt-6 text-[11px] leading-relaxed text-[#5F5F67]">
            These drafts were written for this page, so trying them costs nothing. In ACE, a draft is one request:
            Free has 3 a month, Pro 40 and Venue 100, and 25 more cost $5 on any plan. Changing a slide&rsquo;s
            layout uses none.
          </p>
        </div>

        {/* The Ask ACE window */}
        <div ref={win} onPointerMove={trackPointer} className="ace-glass relative scroll-mt-24 self-start overflow-hidden rounded-[22px] p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.3em] text-white/55">Ask ACE</span>
            <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
              Drafts left<span className="hidden sm:inline"> this month</span>:{" "}
              <span className="tabular-nums text-white/70">{drafts}</span> of 40 · Pro
            </span>
          </div>
          <p className="mt-4 text-[12px] text-white/50">What should ACE make?</p>
          <div className="mt-2 min-h-[64px] rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-[14px] leading-relaxed text-white/90">
            {req ? (
              <>
                {req.prompt.slice(0, typed)}
                {phase === "typing" && <span className="ace-sp-caret text-[#FF4D5E]">▍</span>}
              </>
            ) : (
              <span className="text-white/30">Pick a request on the left.</span>
            )}
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <span className="text-[11px] text-white/40">
              {phase === "making" ? "Making slides…" : phase === "done" ? "Draft ready. Check it, then add it to your plan." : ""}
            </span>
            <span
              className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-[12px] font-semibold transition ${
                phase === "making" ? "bg-white/10 text-white/50" : "bg-gradient-to-b from-[#FF3B4F] to-[#C8102E] text-white"
              }`}
            >
              {phase === "making" ? (
                <span className="flex items-center gap-2">
                  <span className={`h-3 w-3 rounded-full border-2 border-white/30 border-t-white ${reduce ? "" : "animate-spin"}`} />
                  Making
                </span>
              ) : (
                "Make slides"
              )}
            </span>
          </div>

          {/* Big preview of the selected slide */}
          <div className="relative mt-5 aspect-video w-full overflow-hidden rounded-xl ring-1 ring-white/[0.06]">
            {phase === "done" && slides[sel] ? (
              <div key={`${req?.id}-${sel}-${layoutOf(sel)}`} className="ace-ask-in absolute inset-0">
                <SlideView slide={slides[sel]} layout={layoutOf(sel)} big />
              </div>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-[#0B0B0E]">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/20">
                  {phase === "making" ? "Making slides" : "Your draft appears here"}
                </span>
              </div>
            )}
          </div>

          {/* Layout switch */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.25em] text-white/40">Layout</span>
            {LAYOUTS.map((l) => (
              <button
                key={l.id}
                type="button"
                disabled={phase !== "done"}
                aria-pressed={phase === "done" && layoutOf(sel) === l.id}
                onClick={() => setLayouts((m) => ({ ...m, [sel]: l.id }))}
                className={`rounded-lg border px-3 py-1.5 text-[12px] transition disabled:opacity-30 ${
                  phase === "done" && layoutOf(sel) === l.id
                    ? "border-white/40 bg-white/10 text-white"
                    : "border-white/[0.08] text-white/60 hover:text-white"
                }`}
              >
                {l.label}
              </button>
            ))}
            <span className="ml-auto text-[11px] text-white/35">uses no draft</span>
          </div>

          {/* Thumbnails */}
          <div className="mt-4 grid grid-cols-5 gap-2">
            {Array.from({ length: 5 }).map((_, i) => {
              const s = slides[i];
              const on = phase === "done" && i < shown && !!s;
              return (
                <button
                  key={i}
                  type="button"
                  disabled={!on}
                  onClick={() => setSel(i)}
                  aria-label={s ? `Slide ${i + 1}: ${s.title}` : `Slide ${i + 1}`}
                  className={`relative aspect-video overflow-hidden rounded-md border transition-all duration-300 ${
                    on ? "opacity-100" : "opacity-20"
                  } ${on && sel === i ? "border-[#FF3B4F] shadow-[0_0_18px_-4px_#FF3B4F]" : "border-white/10"}`}
                >
                  {on ? <SlideView slide={s} layout={layoutOf(i)} /> : <span className="absolute inset-0 bg-[#0B0B0E]" />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes ace-ask-in { from { opacity: 0; transform: scale(0.985); filter: blur(4px); } to { opacity: 1; transform: none; filter: none; } }
        .ace-ask-in { animation: ace-ask-in 420ms cubic-bezier(0.16,1,0.3,1) both; }
        @media (prefers-reduced-motion: reduce) { .ace-ask-in { animation: none; } }
      `}</style>
    </section>
  );
}

function SlideView({ slide, layout, big = false }: { slide: Slide; layout: LayoutId; big?: boolean }) {
  const bg = "radial-gradient(90% 80% at 50% 70%, #8E0C24 0%, #3A0510 55%, #12040A 100%)";
  const t = (lg: string, sm: string) => (big ? lg : sm);
  const lines = slide.points ?? (slide.sub ? [slide.sub] : []);
  if (layout === "points") {
    return (
      <div className="flex h-full w-full flex-col justify-center px-[9%] text-left" style={{ background: bg }}>
        <span className="mb-[3%] block h-[3px] w-[7%] rounded-full bg-[#FF3B4F]" />
        <p className="font-semibold leading-tight text-white" style={{ fontSize: t("clamp(1rem,2.4vw,1.9rem)", "5.5px") }}>
          {slide.title}
        </p>
        <ul className="mt-[3%] space-y-[1.5%]">
          {lines.map((p) => (
            <li key={p} className="flex items-center gap-[2%] text-white/80" style={{ fontSize: t("clamp(0.7rem,1.5vw,1.15rem)", "4px") }}>
              <span className="h-[0.4em] w-[0.4em] shrink-0 rounded-full bg-white/60" />
              {p}
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (layout === "statement") {
    return (
      <div className="flex h-full w-full items-center justify-center px-[10%] text-center" style={{ background: bg }}>
        <p className="font-serif italic leading-tight text-white" style={{ fontSize: t("clamp(1.2rem,3vw,2.4rem)", "6.5px") }}>
          {slide.title}
        </p>
      </div>
    );
  }
  return (
    <div className="flex h-full w-full flex-col items-center justify-center px-[8%] text-center" style={{ background: bg }}>
      <p className="font-bold leading-tight tracking-[-0.02em] text-white" style={{ fontSize: t("clamp(1.3rem,3.2vw,2.6rem)", "7px") }}>
        {slide.title}
      </p>
      {lines.length > 0 && (
        <p className="mt-[2%] font-mono uppercase tracking-[0.25em] text-white/60" style={{ fontSize: t("clamp(0.55rem,1vw,0.8rem)", "3px") }}>
          {lines.join(" · ")}
        </p>
      )}
    </div>
  );
}
