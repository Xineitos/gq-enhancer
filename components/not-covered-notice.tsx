/** Shown on topics that sit in a GQ "gap area" (no bank questions yet). */
export function NotCoveredNotice() {
  return (
    <div className="mb-10 rounded-card border border-line bg-subtle px-5 py-4">
      <p className="text-sm font-semibold text-ink">Not covered in the GQ as yet</p>
      <p className="text-xs text-ink-muted mt-1">
        GQ has no bank questions for this topic right now. It is part of the learning path, so it is still worth
        knowing, but it will not come up in the assessment yet.
      </p>
    </div>
  );
}

/** Small inline badge for topic cards and area headings. */
export function NotCoveredBadge() {
  return (
    <span className="text-[11px] font-semibold text-ink-muted bg-subtle border border-line px-2 py-0.5 rounded-full inline-block max-w-full sm:whitespace-nowrap">
      Not covered in the GQ as yet
    </span>
  );
}
