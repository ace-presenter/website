"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useInView } from "motion/react";
import { trackPointer } from "./glass";
import { Grain } from "./SpatialHero";
import { useCalmMotion } from "./useFitScale";

/**
 * "One look, every screen." Pick a Look and the room screen, the stage
 * screen and the stream change together, each in its own form.
 *
 * Claims follow the app's Help (looks.md, stage-display.md, V3_PLANS):
 * - a Look is a saved set of choices for every screen (theme + layers);
 *   one click puts the whole set on; Looks need Pro or Venue;
 * - a Look can hide a layer on one screen (words off the stream);
 * - the stage screen shows a layout (Classic NOW + NEXT, Speaker View…),
 *   needs Pro or Venue;
 * - lower thirds put the words over the camera.
 * The camera still is from the 27 Nov 2026 walkthrough recording.
 * Lyrics: Amazing Grace (John Newton, 1779), public domain.
 */

type CueId = "welcome" | "song" | "talk";
const CUES: { id: CueId; label: string; lines: string[]; small?: string }[] = [
  { id: "welcome", label: "Welcome", lines: ["Welcome"], small: "We're glad you're here" },
  { id: "song", label: "Song", lines: ["Amazing grace, how sweet the sound", "That saved a wretch like me"] },
  { id: "talk", label: "Talk", lines: ["Listening well"], small: "Part two" },
];

type Room = { bg: string; ink: string; align: "center" | "left"; caps?: boolean; serif?: boolean; glow?: boolean; rule?: string; name: string };
type Stage = "classic" | "speaker";
type Stream = { kind: "lower" | "full" | "clean"; bar?: string; name: string };
type Look = { id: string; name: string; room: Room; stage: Stage; stream: Stream; swatch: string };

const LOOKS: Look[] = [
  {
    id: "sunday",
    name: "Sunday",
    swatch: "linear-gradient(135deg,#7A0A1C,#E8183A)",
    room: { name: "Crimson", bg: "radial-gradient(90% 80% at 50% 65%, #B10E2A 0%, #4A0612 55%, #14040A 100%)", ink: "#FFFFFF", align: "center" },
    stage: "classic",
    stream: { kind: "lower", bar: "#C8102E", name: "Lower third" },
  },
  {
    id: "conference",
    name: "Conference",
    swatch: "linear-gradient(135deg,#F5F3EF,#D9D4CC)",
    room: { name: "Paper", bg: "linear-gradient(160deg,#F7F5F1,#E9E5DE)", ink: "#131212", align: "left", rule: "#C8102E" },
    stage: "speaker",
    stream: { kind: "full", name: "Full slide" },
  },
  {
    id: "night",
    name: "Evening",
    swatch: "linear-gradient(135deg,#050507,#2B2B33)",
    room: { name: "Night", bg: "radial-gradient(70% 60% at 50% 50%, #1B1B22 0%, #050507 75%)", ink: "#F4F1EA", align: "center", caps: true, glow: true },
    stage: "classic",
    stream: { kind: "lower", name: "Lower third, no bar" },
  },
  {
    id: "clean",
    name: "Clean feed",
    swatch: "linear-gradient(135deg,#7A0A1C 0 50%,#2B2B33 50% 100%)",
    room: { name: "Crimson", bg: "radial-gradient(90% 80% at 50% 65%, #B10E2A 0%, #4A0612 55%, #14040A 100%)", ink: "#FFFFFF", align: "center" },
    stage: "classic",
    stream: { kind: "clean", name: "Words hidden" },
  },
];

const CAMERA = "/presenter/looks-demo/camera.webp";

export default function LooksDemo() {
  const reduce = useCalmMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const [lookIx, setLookIx] = useState(0);
  const [cueIx, setCueIx] = useState(1);
  const [touched, setTouched] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const [left, setLeft] = useState(18 * 60);

  // Gentle tour of the Looks until the visitor picks one.
  useEffect(() => {
    if (!inView || touched || reduce) return;
    const t = setInterval(() => setLookIx((i) => (i + 1) % LOOKS.length), 3600);
    return () => clearInterval(t);
  }, [inView, touched, reduce]);

  // Clock + countdown for the stage screen (client only, so no hydration mismatch).
  useEffect(() => {
    if (!inView) return;
    setNow(new Date());
    const t = setInterval(() => {
      setNow(new Date());
      setLeft((s) => (s > 0 ? s - 1 : 18 * 60));
    }, 1000);
    return () => clearInterval(t);
  }, [inView]);

  const look = LOOKS[lookIx];
  const cue = CUES[cueIx];
  const next = CUES[(cueIx + 1) % CUES.length];
  const key = `${look.id}-${cue.id}`;
  const pickLook = (i: number) => {
    setTouched(true);
    setLookIx(i);
  };
  const pickCue = (i: number) => {
    setTouched(true);
    setCueIx(i);
  };

  return (
    <section
      id="looks"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/[0.06] px-6 py-28 sm:px-10 sm:py-36"
    >
      <style>{`
        @keyframes ace-look-in { from { opacity: 0; transform: translateY(6px) scale(0.985); filter: blur(4px); } to { opacity: 1; transform: none; filter: none; } }
        .ace-look-in { animation: ace-look-in 520ms cubic-bezier(0.16,1,0.3,1) both; }
        @media (prefers-reduced-motion: reduce) { .ace-look-in { animation: none; } }
      `}</style>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: "radial-gradient(45% 50% at 30% 40%, rgba(200,16,46,0.16), transparent 70%)" }}
      />
      <Grain />
      <div ref={ref} className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1fr_1fr]">
          <div className="ace-sp-reveal">
            <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#FF4D5E]">Looks · Pro and Venue</span>
            <h2 className="mt-5 text-[clamp(2.2rem,5vw,3.9rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white">
              One click.
              <br />
              Every <span className="font-serif font-normal italic text-[#FF4D5E]">screen.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#B8B8BE] sm:text-lg">
              A Look is a saved set of choices for every screen. Pick one and the room, the stage and the stream all
              change together, each in its own layout.
            </p>
          </div>

          {/* Controls */}
          <div onPointerMove={trackPointer} className="ace-glass rounded-2xl p-4 sm:p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">Looks</p>
            <div className="mt-3 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Looks">
              {LOOKS.map((l, i) => (
                <button
                  key={l.id}
                  type="button"
                  role="radio"
                  aria-checked={i === lookIx}
                  onClick={() => pickLook(i)}
                  className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition ${
                    i === lookIx ? "border-[#FF3B4F] bg-[#FF3B4F]/10" : "border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05]"
                  }`}
                >
                  <span className="h-7 w-7 shrink-0 rounded-md ring-1 ring-white/15" style={{ background: l.swatch }} />
                  <span className="min-w-0 flex-1 truncate text-[13px] text-white/85">{l.name}</span>
                  {i === lookIx && (
                    <span className="hidden font-mono text-[9px] uppercase tracking-[0.2em] text-[#FF4D5E] sm:inline">Live</span>
                  )}
                </button>
              ))}
            </div>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">Live cue</p>
            <div className="mt-3 flex gap-2">
              {CUES.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={i === cueIx}
                  onClick={() => pickCue(i)}
                  className={`flex-1 rounded-lg border px-3 py-2 text-[13px] transition ${
                    i === cueIx
                      ? "border-white/40 bg-white/10 text-white"
                      : "border-white/[0.08] bg-white/[0.02] text-white/60 hover:text-white"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* The three screens */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-[2.3fr_1fr] md:grid-rows-2 md:items-center">
          <Screen
            className="md:row-span-2"
            label="Room"
            detail={`Theme: ${look.room.name}`}
            animKey={key}
            delay={0}
          >
            <RoomSlide room={look.room} cue={cue} big />
          </Screen>
          <Screen
            label="Stage"
            detail={look.stage === "classic" ? "Layout: Classic NOW + NEXT" : "Layout: Speaker View"}
            animKey={`${key}-stage`}
            delay={70}
          >
            <StageScreen layout={look.stage} cue={cue} next={next} now={now} left={left} />
          </Screen>
          <Screen label="Stream" detail={look.stream.name} animKey={`${key}-stream`} delay={140}>
            <StreamScreen look={look} cue={cue} />
          </Screen>
        </div>
        <p className="mt-5 text-[11px] leading-relaxed text-[#5F5F67]">
          Looks, the stage screen and the theme editor are on Pro and Venue; lyrics as a lower third on the stream
          are on Venue. Free has one audience screen. A Look can also hide a layer on one screen, like the words on
          the stream in Clean feed.
        </p>
      </div>
    </section>
  );
}

function Screen({
  label,
  detail,
  children,
  className = "",
  animKey,
  delay,
}: {
  label: string;
  detail: string;
  children: ReactNode;
  className?: string;
  animKey: string;
  delay: number;
}) {
  return (
    <figure className={`ace-card overflow-hidden p-3 sm:p-4 ${className}`}>
      <figcaption className="mb-3 flex items-center justify-between gap-3 px-1">
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/55">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B4F] shadow-[0_0_8px_#FF3B4F]" />
          {label}
        </span>
        <span className="truncate font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">{detail}</span>
      </figcaption>
      <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black ring-1 ring-white/[0.06]">
        <div key={animKey} className="ace-look-in absolute inset-0" style={{ animationDelay: `${delay}ms` }}>
          {children}
        </div>
      </div>
    </figure>
  );
}

function RoomSlide({ room, cue, big = false }: { room: Room; cue: (typeof CUES)[number]; big?: boolean }) {
  const size = big ? "clamp(1.05rem,2.5vw,2.1rem)" : "clamp(0.7rem,1.6vw,1.2rem)";
  const text: CSSProperties = {
    color: room.ink,
    fontSize: size,
    textTransform: room.caps ? "uppercase" : undefined,
    letterSpacing: room.caps ? "0.08em" : "-0.01em",
    textShadow: room.glow ? "0 0 24px rgba(255,255,255,0.35)" : room.ink === "#FFFFFF" ? "0 2px 18px rgba(0,0,0,0.45)" : undefined,
  };
  return (
    <div
      className={`flex h-full w-full flex-col justify-center px-[8%] ${room.align === "left" ? "items-start text-left" : "items-center text-center"}`}
      style={{ background: room.bg }}
    >
      {room.rule && <span className="mb-[3%] block h-[3px] w-[8%] rounded-full" style={{ background: room.rule }} />}
      {cue.small && (
        <span
          className="mb-[2%] block font-mono uppercase"
          style={{ color: room.ink, opacity: 0.6, fontSize: big ? "clamp(0.55rem,1.1vw,0.8rem)" : "0.55rem", letterSpacing: "0.3em" }}
        >
          {cue.small}
        </span>
      )}
      {cue.lines.map((l) => (
        <span key={l} className="block font-semibold leading-snug" style={text}>
          {l}
        </span>
      ))}
    </div>
  );
}

function fmt(n: number) {
  return String(n).padStart(2, "0");
}

function StageScreen({
  layout,
  cue,
  next,
  now,
  left,
}: {
  layout: Stage;
  cue: (typeof CUES)[number];
  next: (typeof CUES)[number];
  now: Date | null;
  left: number;
}) {
  const clock = now ? `${fmt(now.getHours())}:${fmt(now.getMinutes())}` : "--:--";
  const timer = `${fmt(Math.floor(left / 60))}:${fmt(left % 60)}`;
  if (layout === "speaker") {
    return (
      <div className="flex h-full w-full flex-col bg-[#050506] p-[5%] font-mono text-white">
        <div className="flex flex-1 items-center justify-between gap-4">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-white/40">Clock</p>
            <p className="text-[clamp(1.4rem,4.2vw,2.6rem)] font-semibold tabular-nums">{clock}</p>
          </div>
          <div className="text-right">
            <p className="text-[9px] uppercase tracking-[0.3em] text-[#FF4D5E]">Time left</p>
            <p className="text-[clamp(1.4rem,4.2vw,2.6rem)] font-semibold tabular-nums text-[#FF4D5E]">{timer}</p>
          </div>
        </div>
        <div className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 font-sans">
          <p className="font-mono text-[8px] uppercase tracking-[0.3em] text-white/40">Now</p>
          <p className="truncate text-[clamp(0.65rem,1.4vw,0.9rem)] text-white/85">{cue.lines.join(" / ")}</p>
        </div>
      </div>
    );
  }
  return (
    <div className="flex h-full w-full flex-col bg-[#050506] p-[5%] text-white">
      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.3em] text-white/40">
        <span>Now</span>
        <span className="tabular-nums text-white/70">{clock}</span>
      </div>
      <div className="flex flex-1 flex-col justify-center">
        {cue.lines.map((l) => (
          <p key={l} className="text-[clamp(0.8rem,2vw,1.35rem)] font-semibold leading-snug text-[#FFE9A8]">
            {l}
          </p>
        ))}
      </div>
      <div className="border-t border-white/10 pt-2">
        <span className="font-mono text-[8px] uppercase tracking-[0.3em] text-white/40">Next</span>
        <p className="truncate text-[clamp(0.6rem,1.3vw,0.85rem)] text-white/55">{next.lines.join(" / ")}</p>
      </div>
    </div>
  );
}

function StreamScreen({ look, cue }: { look: Look; cue: (typeof CUES)[number] }) {
  const { stream, room } = look;
  if (stream.kind === "full") return <RoomSlide room={room} cue={cue} />;
  return (
    <div className="relative h-full w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={CAMERA} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <span className="absolute left-[4%] top-[6%] flex items-center gap-1.5 rounded bg-[#E8183A] px-1.5 py-0.5 font-mono text-[8px] font-semibold uppercase tracking-[0.2em] text-white">
        Live
      </span>
      {stream.kind === "clean" ? (
        <span className="absolute bottom-[6%] right-[4%] rounded-full bg-black/55 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.2em] text-white/70 backdrop-blur">
          Words hidden on this screen
        </span>
      ) : (
        <div className="absolute inset-x-[5%] bottom-[7%]">
          {stream.bar ? (
            <div className="flex overflow-hidden rounded-md shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
              <span className="w-1.5 shrink-0" style={{ background: stream.bar }} />
              <div className="flex-1 bg-black/70 px-3 py-1.5 backdrop-blur">
                {cue.lines.map((l) => (
                  <p key={l} className="truncate text-[clamp(0.55rem,1.25vw,0.85rem)] font-semibold leading-snug text-white">
                    {l}
                  </p>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center">
              {cue.lines.map((l) => (
                <p
                  key={l}
                  className="text-[clamp(0.6rem,1.35vw,0.9rem)] font-semibold uppercase leading-snug tracking-[0.06em] text-white"
                  style={{ textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}
                >
                  {l}
                </p>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
