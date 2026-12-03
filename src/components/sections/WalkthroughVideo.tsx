import SectionHeading, { AccentItalic } from "./SectionHeading";

/** The ACE Presenter walkthrough on YouTube (@Acepresenterapp). */
export const WALKTHROUGH_VIDEO_ID = "JR5o4vEZ1n8";

/**
 * WalkthroughVideo — the full ACE Presenter walkthrough, embedded from
 * YouTube's no-cookie domain so nothing is set until the visitor presses play.
 */
export default function WalkthroughVideo({ className = "" }: { className?: string }) {
  return (
    <section
      id="walkthrough"
      className={`scroll-mt-24 border-b border-white/[0.06] px-6 py-20 sm:px-10 sm:py-24 ${className}`}
    >
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Walkthrough"
          title={
            <>
              See ACE Presenter <AccentItalic>in action</AccentItalic>.
            </>
          }
          lede="Every feature, live: the full 3.0 walkthrough in 21 chapters."
        />
        <div className="mt-12 aspect-video overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111] shadow-2xl">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${WALKTHROUGH_VIDEO_ID}?rel=0&modestbranding=1`}
            title="ACE Presenter walkthrough"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
        <p className="mt-4 text-center text-xs text-[#666]">
          <a
            href={`https://www.youtube.com/watch?v=${WALKTHROUGH_VIDEO_ID}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 hover:text-white hover:underline"
          >
            Watch on YouTube
          </a>
        </p>
      </div>
    </section>
  );
}
