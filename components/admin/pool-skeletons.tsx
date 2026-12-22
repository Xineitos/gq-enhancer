// Loading placeholders for the Question Bank and the student pool tab.

function Bar({ className }: { className: string }) {
  return <div className={`rounded-xs bg-subtle animate-pulse ${className}`} />;
}

/** Right-hand panel: header plus a few question cards. */
export function PoolPanelSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading questions">
      <div className="mb-6 space-y-2">
        <Bar className="h-3 w-28" />
        <Bar className="h-7 w-72 max-w-full" />
        <Bar className="h-4 w-56 max-w-full" />
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
        {[0, 1, 2, 3].map((i) => (
          <Bar key={i} className="h-6 w-16 rounded-full" />
        ))}
      </div>
      <div className="space-y-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-card border border-line bg-subtle p-5 space-y-3">
            <Bar className="h-3 w-24" />
            <Bar className="h-4 w-4/5" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[0, 1, 2, 3].map((j) => (
                <Bar key={j} className="h-9 w-full rounded-control" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Left-hand navigator: a column of path rows. */
export function PoolNavSkeleton() {
  return (
    <div className="space-y-2" aria-hidden>
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} className="flex items-center justify-between gap-2 px-2 py-2">
          <Bar className="h-4 w-40 min-w-0" />
          <Bar className="h-3 w-12" />
        </div>
      ))}
    </div>
  );
}

/** Whole two-column layout (first load of the page or tab). */
export function PoolLayoutSkeleton() {
  return (
    <div className="lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-8 lg:items-start">
      <div className="mb-8 lg:mb-0">
        <PoolNavSkeleton />
      </div>
      <PoolPanelSkeleton />
    </div>
  );
}
