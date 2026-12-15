"use client";

/**
 * Interface languages — what the app itself is written in.
 *
 * Deliberately separate from the "dozens of languages" line elsewhere on the site,
 * which is about what detection can hear. Facts: docs/V3_RELEASE_FACTS.md
 * "Languages": 21 on Mac and Windows, 12 new in 3.0, machine translated (never
 * "professionally translated"), Igbo / Hausa / Swahili in beta, voice commands
 * still English only.
 *
 * Tap a language and the window above shows the app's own labels in it. The
 * words are the app's real translations (languageStrings.ts, copied from the
 * Mac app's Localizable.strings), not written for the site.
 */

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { UI_STRINGS, type UiKey } from "@/components/languageStrings";
import { useCalmMotion } from "@/components/motion/useCalmMotion";

type Lang = { native: string; english: string; code: string; isNew?: boolean; beta?: boolean; rtl?: boolean };

const LANGUAGES: Lang[] = [
  { native: "English", english: "English", code: "en" },
  { native: "Español", english: "Spanish", code: "es" },
  { native: "Français", english: "French", code: "fr" },
  { native: "Deutsch", english: "German", code: "de" },
  { native: "Português", english: "Portuguese", code: "pt" },
  { native: "Italiano", english: "Italian", code: "it", isNew: true },
  { native: "Nederlands", english: "Dutch", code: "nl", isNew: true },
  { native: "Română", english: "Romanian", code: "ro", isNew: true },
  { native: "Русский", english: "Russian", code: "ru" },
  { native: "Українська", english: "Ukrainian", code: "uk", isNew: true },
  { native: "Yorùbá", english: "Yoruba", code: "yo", isNew: true },
  { native: "Asụsụ Igbo", english: "Igbo", code: "ig", isNew: true, beta: true },
  { native: "Hausa", english: "Hausa", code: "ha", isNew: true, beta: true },
  { native: "Kiswahili", english: "Swahili", code: "sw", isNew: true, beta: true },
  { native: "العربية", english: "Arabic", code: "ar", rtl: true },
  { native: "Bahasa Indonesia", english: "Indonesian", code: "id", isNew: true },
  { native: "Filipino", english: "Filipino", code: "fil", isNew: true },
  { native: "한국어", english: "Korean", code: "ko" },
  { native: "日本語", english: "Japanese", code: "ja", isNew: true },
  { native: "简体中文", english: "Chinese, Simplified", code: "zh-Hans" },
  { native: "繁體中文", english: "Chinese, Traditional", code: "zh-Hant", isNew: true },
];

export default function Languages() {
  const reduce = useCalmMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const [ix, setIx] = useState(0);
  const [touched, setTouched] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);

  // Walk through the languages until the visitor picks one.
  useEffect(() => {
    if (!inView || touched || reduce) return;
    const t = setInterval(() => setIx((i) => (i + 1) % LANGUAGES.length), 2200);
    return () => clearInterval(t);
  }, [inView, touched, reduce]);

  const lang = LANGUAGES[ix];

  return (
    <section id="languages" className="relative border-t border-white/[0.06] px-6 py-24 sm:px-10 sm:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60%]"
        style={{ background: "radial-gradient(50% 60% at 50% 0%, rgba(200,16,46,0.14), transparent 70%)" }}
      />
      <div ref={ref} className="mx-auto max-w-6xl">
        <div className="ace-sp-reveal grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div>
            <span className="ace-glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.3em] text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B4F]" /> 21 languages · 12 new in 3.0
            </span>
            <h2 className="mt-6 text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1] tracking-[-0.035em] text-white">
              The whole app,
              <br />
              in <span className="font-serif font-normal italic text-[#FF4D5E]">your</span> language.
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-[#B8B8BE] sm:text-lg">
            Every panel, setting, message and Help page, on Mac and Windows alike. Tap a language below to see
            ACE&rsquo;s own labels in it. Arabic mirrors the whole layout right to left.
          </p>
        </div>

        <div ref={previewRef} className="scroll-mt-24">
          <AppPreview lang={lang} />
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-7" role="radiogroup" aria-label="Interface language">
          {LANGUAGES.map((l, i) => {
            const on = i === ix;
            return (
              <li key={l.code} className="ace-sp-reveal">
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => {
                    setTouched(true);
                    setIx(i);
                    const r = previewRef.current?.getBoundingClientRect();
                    if (r && (r.bottom < 80 || r.top > window.innerHeight)) {
                      previewRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
                    }
                  }}
                  className={`ace-card relative flex min-h-[92px] w-full flex-col justify-between rounded-2xl px-4 py-3.5 text-left transition ${
                    on ? "ring-1 ring-[#FF3B4F] shadow-[0_0_28px_-10px_#FF3B4F]" : "hover:ring-1 hover:ring-white/20"
                  }`}
                >
                  <span
                    className="text-[17px] font-semibold leading-tight text-white"
                    dir={l.rtl ? "rtl" : undefined}
                    lang={l.code}
                  >
                    {l.native}
                  </span>
                  <span className="mt-2 flex items-end justify-between gap-2">
                    <span className="font-mono text-[9.5px] uppercase leading-snug tracking-[0.14em] text-white/40">
                      {l.english}
                    </span>
                    {(l.beta || l.isNew) && (
                      <span
                        className={`shrink-0 rounded-full px-1.5 py-px font-mono text-[8.5px] uppercase tracking-[0.14em] ${
                          l.beta ? "border border-white/15 text-white/55" : "bg-[#C8102E]/20 text-[#FF6B7A]"
                        }`}
                      >
                        {l.beta ? "Beta" : "New"}
                      </span>
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-white/45">
          Choose yours in Settings; it doesn&rsquo;t have to match your computer&rsquo;s language. The new
          languages are machine translated, and Igbo, Hausa and Swahili are in beta, so tell us what reads
          wrong. Spoken voice commands are in English. Listening for songs and scripture understands more
          languages still. Your own slides stay in the words you wrote.
        </p>
      </div>
    </section>
  );
}

/** A small drawing of the ACE window, labelled in the chosen language. */
function AppPreview({ lang }: { lang: Lang }) {
  const s = UI_STRINGS[lang.code] ?? UI_STRINGS.en;
  const w = (k: UiKey) => s[k];
  return (
    <div className="mt-12 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E0E11] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.25em] text-white/35">ACE Presenter</span>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
          {lang.native} · {lang.english}
        </span>
      </div>

      <div key={lang.code} dir={lang.rtl ? "rtl" : "ltr"} lang={lang.code} className="ace-lang-in">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.06] px-4 py-3">
          <div className="flex overflow-hidden rounded-lg border border-white/10 text-[11px] font-semibold">
            <span className="bg-[#22C55E]/20 px-2.5 py-1.5 text-[#4ADE80]">{w("FOLLOW")}</span>
            <span className="border-x border-white/10 px-2.5 py-1.5 text-white/50">{w("SUGGEST")}</span>
            <span className="px-2.5 py-1.5 text-white/50">{w("HOLD")}</span>
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/70">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
            {w("Listening")}
          </span>
          <span className="flex-1" />
          {(["Stage", "Looks", "Stream", "Help"] as UiKey[]).map((k) => (
            <span key={k} className="rounded-md px-2 py-1 text-[11px] text-white/55">
              {w(k)}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[180px_1fr]">
          {/* Library */}
          <div className="border-b border-white/[0.06] p-3 sm:border-b-0 sm:border-e">
            <p className="font-mono text-[10px] tracking-[0.2em] text-white/40">{w("LIBRARY")}</p>
            <div className="mt-2 rounded-md border border-white/10 bg-black/30 px-2 py-1.5 text-[11px] text-white/35">
              {w("Search")}…
            </div>
            <ul className="mt-2 flex flex-wrap gap-1 sm:block sm:space-y-0.5">
              {(["Plan", "Songs", "Bible", "Media"] as UiKey[]).map((k, i) => (
                <li
                  key={k}
                  className={`rounded-md px-2 py-1.5 text-[12px] ${i === 0 ? "bg-white/[0.07] text-white" : "text-white/60"}`}
                >
                  {w(k)}
                </li>
              ))}
            </ul>
          </div>

          {/* Preview + Program */}
          <div className="p-3">
            <div className="grid grid-cols-2 gap-3">
              {(["PREVIEW", "PROGRAM"] as UiKey[]).map((k) => (
                <div key={k}>
                  <p className="mb-1.5 flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-white/45">
                    {w(k)}
                    {k === "PROGRAM" && (
                      <span className="rounded bg-[#E8183A] px-1.5 py-px text-[9px] font-semibold tracking-[0.1em] text-white">
                        {w("LIVE")}
                      </span>
                    )}
                  </p>
                  <div
                    dir="ltr"
                    className="flex aspect-video items-center justify-center rounded-md px-3 sm:aspect-auto sm:h-32 lg:h-36 text-center text-[clamp(0.55rem,1.3vw,0.85rem)] font-semibold leading-snug text-white"
                    style={{ background: "radial-gradient(90% 80% at 50% 70%, #8E0C24 0%, #3A0510 55%, #12040A 100%)" }}
                  >
                    {k === "PROGRAM" ? "Amazing grace, how sweet the sound" : "That saved a wretch like me"}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {(["Previous", "Next"] as UiKey[]).map((k) => (
                <span key={k} className="rounded-lg border border-white/10 px-3 py-1.5 text-[12px] text-white/70">
                  {w(k)}
                </span>
              ))}
              <span className="rounded-lg bg-[#E8183A] px-3 py-1.5 text-[12px] font-semibold text-white">{w("Make Live")}</span>
              <span className="rounded-lg border border-white/10 px-3 py-1.5 text-[12px] text-white/70">{w("Clear")}</span>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes ace-lang-in { from { opacity: 0; filter: blur(3px); } to { opacity: 1; filter: none; } }
        .ace-lang-in { animation: ace-lang-in 360ms ease both; }
        @media (prefers-reduced-motion: reduce) { .ace-lang-in { animation: none; } }
      `}</style>
    </div>
  );
}
