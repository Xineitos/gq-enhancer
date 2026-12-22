import Link from "next/link";
import PanelCard from "@/components/panel-card";
import type { ReviewEntry } from "@/lib/pools/review-list";

/**
 * "To review" card: topics missed in a master test or not yet at 100% on their topic test, tinted
 * red (missed in a master, or under 80%) or amber (80–99%). Used on the profile and the admin
 * student page.
 */
export default function ToReviewCard({
  items,
  emptyText = "Nothing to review — every topic you’ve tried is at 100%.",
  admin = false,
}: {
  items: ReviewEntry[];
  emptyText?: string;
  /** Admin view: a topic missed in a master and not retaken reads "Missed" rather than "Retest". */
  admin?: boolean;
}) {
  return (
    <PanelCard
      id="to-review"
      title="To review"
      count={items.length}
      aside={
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-ink-muted">
          <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-danger" aria-hidden />Missed in a master test or under 80%</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-warning" aria-hidden />80–99%</span>
        </div>
      }
    >
      {items.length === 0 ? (
        <p className="text-[13px] text-ink-muted">{emptyText}</p>
      ) : (
        <div className="pop-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-2">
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
                <span className="block text-[13px] text-ink break-words sm:truncate" title={t.title}>{t.title}</span>
                <span className="block text-[11px] text-ink-muted break-words sm:truncate">
                  {t.pathLabel} · {t.missed ? "missed in a master test" : "topic test"}
                </span>
              </span>
              <span className={`ml-auto shrink-0 text-[12px] font-semibold tabular-nums ${t.urgent ? "text-danger" : "text-warning"}`}>
                {t.best !== undefined ? `${t.best}%` : admin ? "Missed" : "Retest"}
              </span>
            </Link>
          ))}
        </div>
      )}
    </PanelCard>
  );
}

/** Topics at 100% (since last missed in a master test), as green tiles. Starts folded on the admin page. */
export function CompletedCard({ items }: { items: ReviewEntry[] }) {
  if (items.length === 0) return null;
  return (
    <PanelCard
      title="Completed topics"
      count={items.length}
      sub="100% on the topic test since it was last missed in a master test."
      defaultOpen={false}
    >
      <div className="pop-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-2">
        {items.map((t) => (
          <Link
            key={t.key}
            href={t.href}
            className="flex items-center gap-2.5 rounded-[14px] border border-success/25 bg-success-tint px-3.5 py-2.5 hover:border-success/50 transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-success" aria-hidden />
            <span className="min-w-0">
              <span className="block text-[13px] text-ink break-words sm:truncate" title={t.title}>{t.title}</span>
              <span className="block text-[11px] text-ink-muted break-words sm:truncate">{t.pathLabel}</span>
            </span>
            <span className="ml-auto shrink-0 text-[12px] font-semibold text-success">100%</span>
          </Link>
        ))}
      </div>
    </PanelCard>
  );
}
