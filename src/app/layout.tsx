import type { Metadata } from "next";
import { Geist_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import SiteAnalytics from "@/components/SiteAnalytics";
import SmoothScroll from "@/components/SmoothScroll";
import ReviewPrompt from "@/components/ReviewPrompt";
import SiteJsonLd from "@/components/SiteJsonLd";
import { Analytics } from "@vercel/analytics/next";

// Body font: Instrument Sans — deliberately paired with Instrument Serif below
// (same superfamily, designed together). Replaces the default-Next.js Geist.
const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // Title template — the home page sets `title` directly; child pages
  // (segment landings, /support, etc.) supply their own title and the
  // template wraps it as `<their title> | ACE`. Keeps brand visible
  // without forcing every page to repeat the suffix.
  title: {
    default: "ACE — Agentic Cue Experience",
    template: "%s | ACE",
  },
  description:
    "ACE is a suite of agentic tools for live events, organizations, and post-production. Presenter listens to the room. Schedule plans the day. Editors' Notes annotates the cut. Manager, coming soon, will run the organization.",
  metadataBase: new URL("https://www.ace-presenter.app"),
  applicationName: "ACE",
  keywords: [
    "ai presenter",
    "worship presentation software",
    "propresenter alternative",
    "ai slide control",
    "automatic slide advance",
    "lyric detection",
    "bible verse detection",
    "church presentation software",
    "conference slide automation",
    "lecture presentation software",
    "theater cue software",
    "live event slides",
  ],
  authors: [{ name: "ACE", url: "https://www.ace-presenter.app" }],
  creator: "ACE",
  publisher: "ACE",
  // Canonical fallback — child pages override via their own
  // `alternates.canonical`. Without this, search engines may index
  // tracking-param variants of the home page as separate URLs.
  alternates: {
    canonical: "/",
  },
  // Explicit robots directives — defaults are usually fine but being
  // explicit eliminates any "are bots indexing me?" question.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Presentation Software",
  // openGraph + twitter image fields are filled in automatically from
  // the colocated `opengraph-image.tsx` — Next.js wires the generated
  // 1200×630 PNG into both <meta property="og:image"> and
  // <meta name="twitter:image">. Don't duplicate the URLs here.
  openGraph: {
    title: "ACE — Agentic Cue Experience",
    description:
      "ACE listens, you present. Worship, conferences, lectures, theater — one app that follows the speaker.",
    url: "https://www.ace-presenter.app",
    siteName: "ACE",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@AcePresenterapp",
    creator: "@AcePresenterapp",
    title: "ACE — Agentic Cue Experience",
    description: "ACE listens, you present. AI-powered live presentation.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0F0F0F] text-white selection:bg-[#C8102E]/40">
        <SiteJsonLd />
        {/* Safety net: scroll-reveal elements carry a SSR'd hidden state from
            motion's `initial`. If JS never runs, force them visible so content
            is never stuck at opacity:0. */}
        <noscript>
          <style>{`.sr-item{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <SmoothScroll>{children}</SmoothScroll>
        <ReviewPrompt />
        <SiteAnalytics />
        <Analytics />
      </body>
    </html>
  );
}
