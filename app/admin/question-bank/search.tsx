import Link from "next/link";
import { searchQuestionBank, SEARCH_MIN_LENGTH, SEARCH_PAGE_SIZE } from "@/lib/pools/search";

// The Question bank's search: a plain GET form (?q=…), so it works without JavaScript and the
// search runs on the server. Results replace the path / topic tiles while a search is open.

export function QuestionSearchForm({ q }: { q?: string }) {
  return (
    <form role="search" action="/admin/question-bank" method="get" className="mb-8">
      <label htmlFor="qb-search" className="block text-[13px] font-medium text-ink mb-1.5">
        Search the whole question bank
      </label>
      <div className="flex flex-wrap gap-2">
        <input
          key={q ?? ""}
          id="qb-search"
          type="search"
          name="q"
          defaultValue={q ?? ""}
          minLength={SEARCH_MIN_LENGTH}
          placeholder="Question, option, explanation, topic or course"
          aria-describedby="qb-search-help"
          className="flex-1 min-w-0 basis-[220px] h-10 rounded-control border border-line bg-subtle px-4 text-[14px] text-ink placeholder:text-ink-soft outline-none focus:border-primary/40 focus-visible:ring-2 focus-visible:ring-primary/20"
        />
        <button
          type="submit"
          className="h-10 shrink-0 px-4 rounded-control text-sm font-semibold bg-primary hover:bg-primary-hover text-on-solid transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary/30"
        >
          Search
        </button>
        {q && (
          <Link
            href="/admin/question-bank"
            className="inline-flex items-center h-10 shrink-0 px-3 rounded-control border border-line bg-panel text-sm text-ink-muted hover:text-ink transition-colors"
          >
            Clear
          </Link>
        )}
      </div>
      <p id="qb-search-help" className="mt-1.5 text-[12px] text-ink-muted">
        Searches every course and topic, including draft, retired and master test questions.
      </p>
    </form>
  );
}

function pageHref(q: string, page: number) {
  const qs = new URLSearchParams({ q });
  if (page > 1) qs.set("page", String(page));
  return `/admin/question-bank?${qs.toString()}`;
}

/** The match count. Rendered inside a role="status" element that stays on the page, so screen
 *  readers announce it when a new search finishes. */
export async function QuestionSearchCount({ q, page }: { q: string; page: number }) {
  if (q.trim().length < SEARCH_MIN_LENGTH) return <>Type at least {SEARCH_MIN_LENGTH} characters to search.</>;
  const { total, hits, error } = await searchQuestionBank(q, page);
  if (error) return <>Search failed.</>;
  if (total === 0) return <>No questions match &ldquo;{q.trim()}&rdquo;.</>;
  const from = (page - 1) * SEARCH_PAGE_SIZE + 1;
  return (
    <>
      <span className="font-semibold text-ink tabular-nums">{total.toLocaleString()}</span> question{total === 1 ? "" : "s"} match
      &ldquo;{q.trim()}&rdquo;
      {total > SEARCH_PAGE_SIZE && hits.length > 0 && (
        <>
          {" "}· showing {from.toLocaleString()}–{(from + hits.length - 1).toLocaleString()}
        </>
      )}
    </>
  );
}

const STATUS_CHIP: Record<string, string> = {
  active: "border-success/30 bg-success-tint text-success",
  draft: "border-warning/30 bg-warning-tint text-warning",
  retired: "border-line bg-subtle text-ink-muted",
};

export async function QuestionSearchResults({ q, page }: { q: string; page: number }) {
  if (q.trim().length < SEARCH_MIN_LENGTH) return null;
  const { hits, total, error } = await searchQuestionBank(q, page);

  if (error) {
    return <p className="text-sm text-danger">Couldn&apos;t search the question bank: {error}</p>;
  }
  if (hits.length === 0) {
    return (
      <div className="rounded-card border border-line bg-panel p-8 text-center">
        <p className="text-ink font-semibold">{total === 0 ? "No matching questions" : "No more results"}</p>
        <p className="text-sm text-ink-muted mt-1">
          {total === 0 ? "Try fewer or different words, or check the spelling." : "This page is past the last result."}
        </p>
        {total > 0 && (
          <Link href={pageHref(q, 1)} className="mt-3 inline-block text-sm text-primary hover:underline">
            Back to the first page
          </Link>
        )}
      </div>
    );
  }

  const pages = Math.ceil(total / SEARCH_PAGE_SIZE);
  return (
    <div className="animate-panel-in">
      <ul className="rounded-card border border-line bg-panel divide-y divide-line overflow-hidden">
        {hits.map((h) => (
          <li key={h.id}>
            <Link
              href={`/admin/question-bank/q/${encodeURIComponent(h.id)}`}
              className="block px-4 py-3.5 sm:px-5 hover:bg-subtle transition-colors outline-none focus-visible:bg-subtle focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/20"
            >
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-ink-muted">
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  {h.course} · {h.topic}
                </span>
                <span className={`rounded-full border px-2 py-0.5 text-[11px] capitalize ${STATUS_CHIP[h.status] ?? STATUS_CHIP.retired}`}>
                  {h.status}
                </span>
              </span>
              <span className="mt-1 block text-[14px] font-medium text-ink leading-snug line-clamp-3 [overflow-wrap:anywhere]">
                {h.question}
              </span>
              {h.matchedIn && (
                <span className="mt-1 block text-[12px] text-ink-muted line-clamp-2 [overflow-wrap:anywhere]">
                  <span className="font-medium text-ink">{h.matchedIn.label}:</span> {h.matchedIn.excerpt}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
      {pages > 1 && (
        <nav aria-label="Search result pages" className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
          {page > 1 ? (
            <Link href={pageHref(q, page - 1)} className="inline-flex items-center h-10 px-4 rounded-control border border-line bg-panel text-ink hover:bg-subtle transition-colors">
              ← Previous
            </Link>
          ) : (
            <span />
          )}
          <span className="text-ink-muted tabular-nums">
            Page {page} of {pages}
          </span>
          {page < pages ? (
            <Link href={pageHref(q, page + 1)} className="inline-flex items-center h-10 px-4 rounded-control border border-line bg-panel text-ink hover:bg-subtle transition-colors">
              Next →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}
