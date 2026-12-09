import Link from "next/link";
import Image from "next/image";
import FooterSignup from "@/components/sections/FooterSignup";
import { SOCIAL } from "@/lib/social";

/**
 * ACE Suite — global footer.
 *
 * Multi-column: brand block + Products / Presenter for… / Resources / Company,
 * then a bottom row with the updates signup and copyright. A faint crimson
 * horizon arc rises behind the bottom edge so every page ends on the brand
 * motif. Server component (signup input is the only client island).
 */

const COLUMNS: {
  title: string;
  links: { href: string; label: string; soon?: boolean; external?: boolean }[];
}[] = [
  {
    title: "Products",
    links: [
      { href: "/presenter", label: "Presenter" },
      { href: "/remote", label: "Remote (phone app)" },
      { href: "/schedule", label: "Schedule" },
      { href: "/editors-notes", label: "Editors' Notes" },
      { href: "/manager", label: "Manager", soon: true },
      { href: "/world", label: "World", soon: true },
    ],
  },
  {
    title: "Presenter for…",
    links: [
      { href: "/presenter/worship", label: "Worship" },
      { href: "/presenter/conferences", label: "Conferences" },
      { href: "/presenter/lectures", label: "Lectures" },
      { href: "/presenter/theater", label: "Theater" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/learn", label: "Learn" },
      { href: "/presenter/manual", label: "Presenter Manual" },
      { href: "/reviews", label: "Reviews" },
      { href: "/support", label: "Support" },
      { href: "/download", label: "Download" },
      { href: "/pricing", label: "Pricing" },
      { href: "/presenter#new", label: "What's New" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "mailto:hello@ace-presenter.app", label: "hello@ace-presenter.app", external: true },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "/eula", label: "EULA" },
      { href: "/dpa", label: "DPA" },
    ],
  },
];


/** Small line icons for the social row (24×24, stroke = currentColor). */
const SOCIAL_ICON: Record<string, React.ReactNode> = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </>
  ),
  TikTok: <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.4 5 4.6" />,
  YouTube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10.5 9.5v5l4.2-2.5z" fill="currentColor" />
    </>
  ),
  X: <path d="M4 4l16 16M20 4L4 20" />,
  Facebook: <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V21M6 10.5h8" />,
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#1A1A1A] px-6 sm:px-10 pt-14 pb-10 text-sm text-[#C4C4C4]">
      {/* Faint horizon arc behind the bottom edge — pages end on the motif. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-[-55%] w-[140%] h-[60%]"
        style={{
          background:
            "radial-gradient(ellipse 50% 80% at 50% 100%, rgba(200,16,46,0.14), rgba(200,16,46,0.04) 55%, transparent 80%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-7">
          {/* Brand block */}
          <div className="col-span-2 flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <Image src="/logo.png" alt="" width={28} height={28} className="rounded-md" />
              <div className="flex flex-col leading-tight">
                <span className="text-sm font-bold text-white">ACE</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#888]">
                  Agentic Cue Experience
                </span>
              </div>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[#888]">
              The suite that listens to the room — live presentation, planning,
              and post-production tools built to work together.
            </p>
            <ul className="mt-1 flex items-center gap-2" aria-label="ACE on social media">
              {SOCIAL.map((x) => (
                <li key={x.name}>
                  <a
                    href={x.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`ACE on ${x.name}`}
                    title={`${x.name} · @acepresenterapp`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-[#888] transition hover:border-white/30 hover:text-white"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      {SOCIAL_ICON[x.name]}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
            <p className="font-mono text-[10px] tracking-[0.15em] text-[#666]">@acepresenterapp</p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-[#666]">
                {col.title}
              </p>
              <ul className="flex flex-col gap-2 text-xs">
                {col.links.map((l) => (
                  <li key={l.label}>
                    {l.external ? (
                      <a href={l.href} className="transition hover:text-white">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="inline-flex items-center gap-1.5 transition hover:text-white">
                        {l.label}
                        {l.soon && (
                          <span className="rounded-full border border-white/15 px-1.5 py-px font-mono text-[8px] uppercase tracking-[0.18em] text-[#888]">
                            Soon
                          </span>
                        )}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="mt-12 flex flex-col gap-6 border-t border-[#1A1A1A] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <FooterSignup />
          <p className="text-[11px] text-[#666]">
            © 2026 Rainbow Kreativ Limited (Registered in England &amp; Wales, No. 15262818 · 8 Lowry Way, Rochdale, OL11 2BE) · Made for the people who run the room.
          </p>
        </div>
      </div>
    </footer>
  );
}
