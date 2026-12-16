// Browser-safe half of "Review this" links (the lookup itself is in review-target.ts, server only).

export interface ReviewTarget {
  subject: string;
  slug: string;
  /** Lesson section index; missing when the question's section isn't a lesson heading. */
  step?: number;
  heading?: string;
  /** "Need more context?" item index within that section. */
  term?: number;
  termName?: string;
}

/** Link text: "Section — Term", or the topic when the section isn't known. */
export function reviewWhere(t: ReviewTarget, topicTitle?: string): string {
  const spot = t.heading ? (t.termName ? `${t.heading} — ${t.termName}` : t.heading) : "";
  if (topicTitle) return spot ? `${topicTitle}: ${spot}` : `the ${topicTitle} lesson`;
  return spot || "the lesson";
}

/** The lesson URL for a review target; `query` keeps the path / custom path the test was opened from. */
export function reviewHref(t: ReviewTarget, query = ""): string {
  const params = new URLSearchParams(query.replace(/^\?/, ""));
  if (t.step != null) params.set("review", String(t.step));
  if (t.step != null && t.term != null) params.set("term", String(t.term));
  const qs = params.toString();
  return `/topics/${t.subject}/${t.slug}${qs ? `?${qs}` : ""}`;
}
