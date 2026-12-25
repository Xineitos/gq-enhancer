// "GQ", explained where students meet it. The repo describes the GQ as the skills assessment used
// for roles such as Java Engineer, Data Engineer or UI Engineer (docs/how-it-works.md); it never spells
// out the letters, so neither does this.
export const GQ_MEANING = "The GQ is the skills assessment used for roles such as Java Engineer, Data Engineer or UI Engineer. Code Prep's learning paths and master tests follow it.";

/**
 * "GQ" with a tooltip that opens on hover and on keyboard focus (and on tap, which focuses it). The
 * tooltip is display:none until then, so it never widens the page; it opens from the left edge of the
 * term, so use it near the left of a line.
 */
export default function GqTerm({ id = "gq-term" }: { id?: string }) {
  return (
    <span className="group relative inline-block">
      <abbr
        tabIndex={0}
        aria-describedby={id}
        className="no-underline cursor-help border-b border-dotted border-current rounded-[3px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        GQ
      </abbr>
      <span
        id={id}
        role="tooltip"
        className="absolute left-0 top-full z-30 mt-1.5 hidden w-[min(18rem,calc(100vw-5rem))] rounded-control border border-line bg-panel p-3 text-left text-[12.5px] font-normal normal-case tracking-normal leading-relaxed text-ink-muted shadow-lg group-hover:block group-focus-within:block"
      >
        {GQ_MEANING}
      </span>
    </span>
  );
}
