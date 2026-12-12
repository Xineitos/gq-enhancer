import Link from "next/link";
import type { ReviewEntry } from "@/lib/pools/review-list";

/**
 * "To review" card: topics missed in a master test or not yet at 100% on their topic test, tinted
 * red (missed in a master, or under 80%) or amber (80–99%). Used on the profile and the admin
 * student page.
 */
export default function ToReviewCard({
  items,
  emptyText = "Nothing to review — every topic you’ve tried is at 100%.",
}: {
  items: ReviewEntry[];
  emptyText?: string;
}) {
  return (
    <section className="rounded-[22px] border border-line bg-panel p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-[15px] font-semibold text-ink">
          To review {items.length > 0 && <span className="text-ink-soft font-normal text-[13px]">· {items.length}</span>}
        </h2>
        <div className="flex items-center gap-4 text-[12px] text-ink-muted">
          <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-danger" aria-hidden />Missed in a master test or under 80%</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-warning" aria-hidden />80–99%</span>
        </div>
      </div>
      {items.length === 0 ? (
        <p className="mt-3 text-[13px] text-ink-muted">{emptyText}</p>
      ) : (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-2">
          {items.map((t) => (
            <Link
              key={t.key}
              href={t.href}
              className={`flex items-center gap-2.5 rounded-[14px] border px-3.5 py-2.5 transition-colors ${
                t.urgent ? "border-danger/25 bg-danger-tint hover:border-danger/50" : "border-warning/25 bg-warning-tint hover:border-warning/50"
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${t.urgent ? "bg-danger" : "bg-warning"}`} aria-hidden />
              <span className="min-w-0">
                <span className="block text-[13px] text-ink truncate">{t.title}</span>
                <span className="block text-[11px] text-ink-muted truncate">
                  {t.pathLabel} · {t.missed ? "missed in a master test" : "topic test"}
                </span>
              </span>
              <span className={`ml-auto shrink-0 text-[12px] font-semibold tabular-nums ${t.urgent ? "text-danger" : "text-warning"}`}>
                {t.best !== undefined ? `${t.best}%` : "Retest"}
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
