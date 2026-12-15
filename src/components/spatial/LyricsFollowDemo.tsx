"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { trackPointer } from "./glass";
import { Grain } from "./SpatialHero";
import { useCalmMotion } from "./useFitScale";

/**
 * Song detection, shown with a real take. The clip is the singer's camera
 * from the 27 Nov 2026 walkthrough (ACE 3.0, song in Follow mode, nobody
 * touching the Mac). Only the camera is used: the app screen in that
 * recording also showed another song's (copyrighted) slides.
 *
 * SLIDE_AT are the moments the real Program output changed in that
 * recording (found by frame difference: 27:37.8 and 27:48.4 in the
 * walkthrough, minus the clip start 27:29.4). WORDS are the sung words'
 * start times (Whisper word timestamps, "rash" corrected to "wretch").
 * Amazing Grace (John Newton, 1779) is public domain.
 */

const SLIDES = [
  ["Amazing grace, how sweet the sound", "That saved a wretch like me"],
  ["I once was lost, but now am found", "Was blind, but now I see"],
];
const SLIDE_AT = [8.4, 19.0];
const MATCH_AT = SLIDE_AT[0];

const WORDS: [string, number][] = [
  ["Amazing", 1.28], ["grace,", 2.68], ["how", 4.34], ["sweet", 4.66], ["the", 5.48], ["sound", 6.2],
  ["that", 6.9], ["saved", 7.68], ["a", 8.64], ["wretch", 9.58], ["like", 10.16], ["me.", 10.98],
  ["I", 12.66], ["once", 13.86], ["was", 14.5], ["lost,", 15.46], ["but", 16.62], ["now", 17.26],
  ["I", 17.66], ["am", 18.62], ["found.", 19.04], ["Was", 20.06], ["blind,", 20.74], ["but", 21.9],
  ["now", 22.44], ["I", 23.18], ["see.", 24.3],
];
const DURATION = 27;
const SRC = "/audio/lyrics-demo/amazing-grace.mp4";
const POSTER = "/audio/lyrics-demo/poster.jpg";

type Phase = "idle" | "playing" | "paused" | "ended";

function slideAt(t: number) {
  let s = -1;
  SLIDE_AT.forEach((at, i) => {
    if (t >= at) s = i;
  });
  return s;
}

function wordAt(t: number) {
  let w = -1;
  WORDS.forEach(([, at], i) => {
    if (t >= at) w = i;
  });
  return w;
}

export default function LyricsFollowDemo() {
  const reduce = useCalmMotion();
  const video = useRef<HTMLVideoElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [slide, setSlide] = useState(-1);
  const [word, setWord] = useState(-1);
  const [t, setT] = useState(0);

  // Follow the clip's clock. Only re-render when the slide, word or
  // whole second changes; the progress bar is moved directly.
  useEffect(() => {
    if (phase !== "playing") return;
    let raf = 0;
    const tick = () => {
      const v = video.current;
      if (v) {
        const now = v.currentTime;
        setSlide((s) => (slideAt(now) === s ? s : slideAt(now)));
        setWord((w) => (wordAt(now) === w ? w : wordAt(now)));
        setT((old) => (Math.floor(now * 4) === Math.floor(old * 4) ? old : now));
        if (bar.current) bar.current.style.transform = `scaleX(${Math.min(1, now / DURATION).toFixed(4)})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const play = useCallback(async () => {
    const v = video.current;
    if (!v) return;
    if (phase === "ended") {
      v.currentTime = 0;
      setSlide(-1);
      setWord(-1);
      setT(0);
    }
    try {
      await v.play();
      setPhase("playing");
    } catch {
      setPhase("paused");
    }
  }, [phase]);

  const pause = useCallback(() => {
    video.current?.pause();
    setPhase("paused");
  }, []);

  const onEnded = useCallback(() => {
    setPhase("ended");
    setSlide(SLIDES.length - 1);
    setWord(WORDS.length - 1);
    setT(DURATION);
    if (bar.current) bar.current.style.transform = "scaleX(1)";
  }, []);

  const matched = t >= MATCH_AT || phase === "ended";
  const status =
    phase === "idle" ? "Ready" : matched ? "Following · Amazing Grace" : t > 0.8 ? "Listening for the song" : "Listening";

  return (
    <section
      id="lyrics-follow"
      className="relative isolate scroll-mt-20 overflow-hidden border-t border-white/[0.06] px-6 py-28 sm:px-10 sm:py-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(45% 55% at 70% 45%, rgba(200,16,46,0.2), transparent 70%), radial-gradient(30% 40% at 15% 70%, rgba(255,154,60,0.05), transparent 70%)",
        }}
      />
      <Grain />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[0.9fr_1.2fr] lg:gap-16">
        {/* Copy */}
        <div className="ace-sp-reveal">
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-[#FF4D5E]">
            Song detection · ACE Presenter 3.0
          </span>
          <h2 className="mt-5 text-[clamp(2.2rem,5vw,3.9rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white">
            Sing.
            <br />
            The lyrics <span className="font-serif font-normal italic text-[#FF4D5E]">follow.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#B8B8BE] sm:text-lg">
            A real take from our walkthrough: Amazing Grace, sung into ACE with the song in Follow mode. Nobody
            touches the computer. ACE hears the line, finds it in the song and moves the slide.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={phase === "playing" ? pause : play}
              className="group flex items-center gap-3 rounded-full bg-gradient-to-b from-[#FF3B4F] to-[#C8102E] py-3 pl-3 pr-6 text-sm font-semibold text-white shadow-[0_10px_40px_-8px_rgba(232,24,58,0.7)] transition hover:brightness-110"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15">
                {phase === "playing" ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
                    <rect x="1" y="1" width="4" height="10" rx="1" />
                    <rect x="7" y="1" width="4" height="10" rx="1" />
                  </svg>
                ) : phase === "ended" ? (
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                ) : (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
                    <path d="M2.5 1.2v9.6L10.5 6z" />
                  </svg>
                )}
              </span>
              {phase === "playing" ? "Pause" : phase === "ended" ? "Watch again" : phase === "paused" ? "Resume" : "Play with sound"}
            </button>
            <span className="ace-glass rounded-full px-4 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60">
              27 seconds · 2 slides · 0 clicks
            </span>
          </div>

          <p className="mt-8 max-w-lg text-[11px] leading-relaxed text-[#5F5F67]">
            Recorded on 27 November 2026 on a Mac running ACE 3.0. The voice and the moments the slide changed are
            from that recording; the screen is redrawn here. Amazing Grace (John Newton, 1779) is in the public
            domain.
          </p>
        </div>

        {/* Program output + singer */}
        <div className="relative">
          <div
            onPointerMove={trackPointer}
            className="ace-glass relative overflow-hidden rounded-[22px] p-3 sm:p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-3 px-1">
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-white/55">
                <span className={`h-1.5 w-1.5 rounded-full ${slide >= 0 ? "bg-[#FF3B4F] shadow-[0_0_10px_#FF3B4F]" : "bg-white/25"}`} />
                Program
              </span>
              <span
                aria-live="polite"
                className={`flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  matched
                    ? "border-emerald-400/40 bg-emerald-400/10 text-emerald-300"
                    : "border-white/10 bg-white/[0.04] text-white/55"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    matched ? "bg-emerald-300" : phase === "playing" ? "bg-white/70" : "bg-white/30"
                  } ${phase === "playing" && !matched && !reduce ? "animate-pulse" : ""}`}
                />
                {status}
              </span>
            </div>

            {/* The audience screen */}
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#0B0B0E] ring-1 ring-white/[0.06]">
              <div
                aria-hidden
                className="absolute inset-0"
                style={{ background: "radial-gradient(80% 70% at 50% 60%, rgba(200,16,46,0.35), rgba(11,11,14,0) 70%)" }}
              />
              {slide < 0 && phase !== "idle" && (
                <p className="absolute inset-0 flex items-center justify-center font-mono text-[10px] uppercase tracking-[0.3em] text-white/25">
                  Waiting for the song
                </p>
              )}
              {phase === "ended" && (
                <button
                  type="button"
                  onClick={play}
                  className="absolute bottom-3 right-3 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/80 backdrop-blur transition hover:bg-black/70"
                >
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
                    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                    <path d="M3 3v5h5" />
                  </svg>
                  Watch again
                </button>
              )}
              {phase === "idle" && (
                <button
                  type="button"
                  onClick={play}
                  aria-label={phase === "ended" ? "Watch again" : "Play with sound"}
                  className="group absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-black/20"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-b from-[#FF3B4F] to-[#C8102E] text-white shadow-[0_10px_40px_-8px_rgba(232,24,58,0.8)] transition group-hover:scale-105">
                    <svg width="18" height="18" viewBox="0 0 12 12" fill="currentColor" aria-hidden>
                      <path d="M2.5 1.2v9.6L10.5 6z" />
                    </svg>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/60">
                    {phase === "ended" ? "Watch again" : "Play with sound"}
                  </span>
                </button>
              )}
              {SLIDES.map((lines, i) => (
                <div
                  key={i}
                  aria-hidden={slide !== i}
                  className="absolute inset-0 flex flex-col items-center justify-center px-[8%] text-center"
                  style={{
                    opacity: slide === i ? 1 : 0,
                    transform: reduce || slide === i ? "none" : "translateY(8px)",
                    transition: reduce ? "none" : "opacity 420ms ease, transform 520ms cubic-bezier(0.16,1,0.3,1)",
                  }}
                >
                  {lines.map((l) => (
                    <span
                      key={l}
                      className="block text-[clamp(0.95rem,2.6vw,1.75rem)] font-semibold leading-snug tracking-[-0.01em] text-white"
                      style={{ textShadow: "0 2px 18px rgba(0,0,0,0.5)" }}
                    >
                      {l}
                    </span>
                  ))}
                </div>
              ))}
            </div>

            {/* Slide strip */}
            <div className="mt-3 grid grid-cols-2 gap-2 sm:ml-[30%]">
              {SLIDES.map((lines, i) => (
                <div
                  key={i}
                  className={`rounded-lg border px-3 py-2 transition-colors ${
                    slide === i ? "border-[#FF3B4F] bg-[#FF3B4F]/10" : "border-white/[0.07] bg-white/[0.02]"
                  }`}
                >
                  <span className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.25em] text-white/40">
                    Verse 1 · {i + 1}
                    {slide === i && <span className="text-[#FF4D5E]">Live</span>}
                  </span>
                  <span className="mt-1 block truncate text-[11px] text-white/70">{lines[0]}</span>
                </div>
              ))}
            </div>

            {/* Timeline with the moments ACE moved the slide */}
            <div className="relative mt-4 h-6 sm:ml-[30%]">
              <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/[0.08]">
                <span
                  ref={bar}
                  className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-[#C8102E] to-[#FF3B4F]"
                  style={{ transform: "scaleX(0)" }}
                />
              </span>
              {SLIDE_AT.map((at, i) => (
                <span
                  key={at}
                  className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
                  style={{ left: `${(at / DURATION) * 100}%` }}
                  title={`ACE moved to slide ${i + 1}`}
                >
                  <span className={`h-6 w-[2px] rounded-full ${slide >= i ? "bg-white" : "bg-white/25"}`} />
                </span>
              ))}
            </div>
            <p className="mt-1 text-right font-mono text-[9px] uppercase tracking-[0.25em] text-white/35 sm:ml-[30%]">
              Each tick: ACE moved the slide
            </p>

            {/* What was sung */}
            <p className="mt-4 rounded-xl bg-black/30 px-4 py-3 text-[13px] leading-relaxed sm:ml-[30%]">
              <span className="mr-2 font-mono text-[9px] uppercase tracking-[0.3em] text-white/35">Sung</span>
              {WORDS.map(([w], i) => (
                <span
                  key={i}
                  className="transition-colors duration-200"
                  style={{ color: i === word ? "#FFFFFF" : i < word ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.16)" }}
                >
                  {w}{" "}
                </span>
              ))}
            </p>
          </div>

          {/* The singer */}
          <div className="relative mx-auto -mt-6 w-[46%] max-w-[220px] sm:absolute sm:-bottom-6 sm:-left-6 sm:mt-0 sm:w-[30%]">
            <div className="overflow-hidden rounded-[18px] border-2 border-[#C8102E] bg-black shadow-[0_24px_60px_-12px_rgba(0,0,0,0.8)]">
              <video
                ref={video}
                src={SRC}
                poster={POSTER}
                playsInline
                preload="metadata"
                onEnded={onEnded}
                onPause={() => setPhase((p) => (p === "playing" ? "paused" : p))}
                className="block aspect-square w-full object-cover"
                aria-label="A singer sings the first verse of Amazing Grace"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
