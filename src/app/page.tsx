import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import SchemaJsonLd from "@/components/SchemaJsonLd";
import SpatialHero from "@/components/spatial/SpatialHero";
import WhatsNewBento from "@/components/spatial/WhatsNewBento";
import LyricsFollowDemo from "@/components/spatial/LyricsFollowDemo";
import LooksDemo from "@/components/spatial/LooksDemo";
import PlanFinder from "@/components/spatial/PlanFinder";
import RemoteTeaser from "@/components/spatial/RemoteTeaser";
import { proMonthly } from "@/lib/pricing";
import {
  ScrollReveal,
  ScrollStagger,
  ScrollItem,
  SpotlightCard,
  SuiteAccent,
} from "@/components/motion";
import {
  SectionHeading,
  AccentItalic,
  StatsBand,
  LogoMarquee,
  CTABand,
  ProductShowcase,
  WalkthroughVideo,
} from "@/components/sections";

export const metadata: Metadata = {
  title: {
    absolute: "ACE — Agentic Cue Experience",
  },
  description:
    "ACE is a suite of agentic tools for live events, post-production, and personal productivity. Presenter listens to the room. Schedule plans the day. Editors' Notes annotates the cut. More coming.",
  alternates: { canonical: "/" },
};

export default function SuiteHome() {
  return (
    <main className="flex flex-1 flex-col bg-[#09090B] font-sans">
      <SchemaJsonLd
        name="ACE"
        alternateName="ACE Presenter — Agentic Cue Experience"
        description="ACE is a suite of agentic tools for live events and production. Presenter listens to the room and advances slides automatically; Schedule plans the day; Editors' Notes annotates the cut."
      />
      <SuiteAccent />
      <div className="relative z-10 flex flex-1 flex-col">
        <Nav />
        <SpatialHero
          eyebrow="New · ACE Presenter 3.0 · Mac + Windows"
          primary={{ href: "/api/download?platform=mac-arm64", label: "Download for Mac" }}
          extra={{ href: "/api/download?product=presenter&platform=win", label: "Download for Windows" }}
          note={<>Free to start · Pro from ${proMonthly()} a month · macOS 14+ · Windows 10+</>}
        />
        <LogoMarquee
          label="Runs with the gear you already have"
          items={[
            "ProPresenter import",
            "PowerPoint",
            "Keynote",
            "ATEM",
            "OBS",
            "NDI",
            "SDI",
            "Syphon",
            "RTMP · SRT",
            "MIDI",
            "OSC",
            "Planning Center",
            "DaVinci Resolve",
          ]}
          className="border-b border-white/[0.06]"
        />
        <WalkthroughVideo />
        <WhatsNewBento />
        <LyricsFollowDemo />
        <LooksDemo />
        <StatsBand
          stats={[
            { text: "0", label: "Clicks to advance" },
            { num: { to: 21, suffix: "" }, label: "Interface languages" },
            { text: "Free", label: "To get started" },
            { text: "Mac + PC", label: "macOS 14+ · Windows 10+" },
          ]}
          className="border-white/[0.06]"
        />
        <RemoteTeaser />
        <Showcase />
        <Rooms />
        <SuiteWhy />
        <PricingTeaser />
        <PlanFinder />
        <CTABand
          eyebrow="Get started"
          title={
            <>
              Ready when the <AccentItalic>room</AccentItalic> is.
            </>
          }
          sub={`You run the room. The cue runs itself. Free to start; Pro from $${proMonthly()} a month.`}
          primary={{ href: "/api/download", label: "Download ACE Presenter" }}
          secondary={{ href: "/pricing", label: "View pricing" }}
        />
        <Footer />
      </div>
    </main>
  );
}

/* ───────────── SHOWCASE (alternating product rows) ───────────── */
function Showcase() {
  return (
    <section id="suite" className="scroll-mt-24 px-6 py-24 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow="The suite"
            title={
              <>
                One account. <AccentItalic>Five</AccentItalic> tools.
              </>
            }
            lede="Three shipping today, two on the way — all built to the same bar: native where it counts, on-device by default, made for people running real rooms."
          />
        </ScrollReveal>

        <div className="mt-20 flex flex-col gap-24 sm:gap-32">
          <ProductShowcase
            product="presenter"
            name="Presenter"
            href="/presenter"
            headline={
              <>
                Slides that <AccentItalic>follow</AccentItalic> the room.
              </>
            }
            body="ACE listens to the service and fires the next cue — lyrics, scripture, and decks that keep up with the band and the preacher. No clicker. On-device by default; cloud detection only if you switch it on."
            features={[
              "Live lyric + scripture detection, dozens of languages",
              "HDMI · NDI · Syphon · SDI · ATEM · OBS · OSC output",
              "ProPresenter import that keeps your playlists and media bin",
            ]}
            visual={
              <Image
                src="/presenter/stage.webp"
                alt="ACE Presenter 3.0 listening to a service, with the lyric live and the next verses below"
                width={2200}
                height={1379}
                className="w-full"
              />
            }
          />

          <ProductShowcase
            product="schedule"
            name="Schedule"
            href="/schedule"
            flip
            headline={
              <>
                Build the day. <AccentItalic>Run</AccentItalic> it.
              </>
            }
            body="Photograph a syllabus and ACE turns it into a plan. Routines, Kanban projects, daily AI guidance, and two-way calendar sync — for the people behind the event."
            features={[
              "AI import from a photo of any plan",
              "Kanban projects, milestones, weekly view",
              "Google Calendar sync + cloud everywhere",
            ]}
            visual={
              <Image
                src="/schedule/my-tasks.webp"
                alt="ACE Schedule showing a weekly agenda and task board"
                width={1600}
                height={1055}
                className="w-full"
              />
            }
          />

          <ProductShowcase
            product="editorsNotes"
            name="Editors' Notes"
            href="/editors-notes"
            headline={
              <>
                Notes that talk to <AccentItalic>Resolve</AccentItalic>.
              </>
            }
            body="Every timecode is a click — tap it and DaVinci Resolve's playhead jumps to that frame. Import markers, color-code by department, export to PDF. Local-first, works air-gapped."
            features={[
              "Click-to-seek timecodes into Resolve",
              "Import timeline markers with colors",
              "Rich text, per-project, PDF export",
            ]}
            visual={
              <Image
                src="/editors-notes/screenshot-import-markers.png"
                alt="ACE Editors' Notes importing colour-coded markers from DaVinci Resolve"
                width={1823}
                height={926}
                className="w-full"
              />
            }
          />
        </div>
      </div>
    </section>
  );
}

/* ───────────── ROOMS ───────────── */
function Rooms() {
  const rooms = [
    {
      name: "Conferences",
      body: "The deck advances the instant a speaker reaches a new section — nobody riding the arrow keys from the back.",
      href: "/presenter/conferences",
    },
    {
      name: "Lectures",
      body: "Scripture, citations, and slides push in line as you teach, so the board never trails the lecture.",
      href: "/presenter/lectures",
    },
    {
      name: "Theater & live shows",
      body: "Cue-list driven, with ⌘J quick-screens for whatever the run throws at you mid-show.",
      href: "/presenter/theater",
    },
    {
      name: "Worship",
      body: "Lyrics, scripture, and sermon notes follow the moment — across languages, mid-song.",
      href: "/presenter/worship",
    },
  ];

  return (
    <section className="px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Where it runs"
            title="The same engine. Four rooms."
          />
        </ScrollReveal>

        <ScrollStagger
          className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.1}
        >
          {rooms.map((r) => (
            <ScrollItem key={r.name}>
              <SpotlightCard className="glass-card h-full rounded-2xl">
                <Link href={r.href} className="group flex h-full flex-col p-6">
                  <div className="mb-4 h-px w-8 bg-[#C8102E]" aria-hidden />
                  <h3 className="mb-2.5 text-lg font-bold text-white transition-colors group-hover:text-[#E8183A]">
                    {r.name}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#A8A8A8]">{r.body}</p>
                </Link>
              </SpotlightCard>
            </ScrollItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  );
}

/* ───────────── SUITE WHY ───────────── */
function SuiteWhy() {
  const points = [
    {
      label: "One account",
      body: "Sign in once. Your account covers Presenter, Schedule, and Editors' Notes, each with its own plan.",
    },
    {
      label: "Tools that hand off",
      body: "Plan in Schedule, run the room with Presenter, mark up the recording in Editors' Notes. Built to pass work between them cleanly.",
    },
    {
      label: "One standard",
      body: "Every tool we add is built to the same bar: native where it counts, on-device by default, and made for people running real rooms.",
    },
  ];

  return (
    <section className="border-t border-[#1A1A1A] px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <SectionHeading eyebrow="Why ACE" title="Built to work together" />
        </ScrollReveal>

        <ScrollStagger
          className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3"
          stagger={0.12}
        >
          {points.map((p) => (
            <ScrollItem key={p.label}>
              <SpotlightCard className="glass-card h-full rounded-2xl">
                <div className="flex h-full flex-col p-6">
                  <div className="mb-4 h-px w-8 bg-[#C8102E]" aria-hidden />
                  <h3 className="mb-2.5 text-lg font-bold text-white">{p.label}</h3>
                  <p className="text-[15px] leading-relaxed text-[#A8A8A8]">{p.body}</p>
                </div>
              </SpotlightCard>
            </ScrollItem>
          ))}
        </ScrollStagger>

        {/* Plain facts only — no unmeasured numbers. Carried over from the Proof strip. */}
        <ScrollReveal className="mt-20 max-w-3xl sm:mt-24">
          <div className="mb-7 h-px w-8 bg-[#C8102E]" aria-hidden />
          <blockquote className="text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl">
            &ldquo;You run the room. The cue runs itself.&rdquo;
          </blockquote>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.22em] text-[#666]">
            No clicker needed · on-device by default · cloud detection only if you switch it on
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ───────────── PRICING TEASER ───────────── */
function PricingTeaser() {
  return (
    <section className="border-t border-[#1A1A1A] px-6 py-28 sm:px-10 sm:py-36">
      <ScrollReveal className="mx-auto max-w-6xl">
        <SectionHeading
          align="left"
          eyebrow="Pricing"
          title="Free to start. Fair to grow."
          lede="Each product has its own plans. No surprise costs."
        />
        <Link
          href="/pricing"
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#E8183A]"
        >
          View pricing
          <span aria-hidden>→</span>
        </Link>
      </ScrollReveal>
    </section>
  );
}
