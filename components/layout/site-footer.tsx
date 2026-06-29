/**
 * A quiet closing footer  wordmark, a parting line, and a back-to-top anchor.
 * Deliberately sparse so the page fades out the way the hero faded in.
 */
export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-void px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <a
          href="#home"
          className="group flex items-center gap-2.5 font-mono text-sm font-medium tracking-[0.22em] text-mist"
          aria-label="Back to top"
        >
          <span className="grid h-4 w-4 place-items-center rounded-full border border-mist/70 transition-colors duration-300 group-hover:border-gold">
            <span className="h-1 w-1 rounded-full bg-mist transition-colors duration-300 group-hover:bg-gold" />
          </span>
          COSMOS
        </a>

        <p className="max-w-md text-xs leading-relaxed text-mist-faint">
          An immersive primer on the universe’s most extreme objects. Figures are
          rounded; the awe is not.
        </p>
      </div>
    </footer>
  );
}
