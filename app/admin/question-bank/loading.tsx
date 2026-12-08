import { PoolLayoutSkeleton } from "@/components/admin/pool-skeletons";

// Shown instantly when opening the Question Bank, while the pool counts load.
export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8 space-y-2">
        <div className="h-8 w-56 rounded bg-white/5 animate-pulse" />
        <div className="h-4 w-96 max-w-full rounded bg-white/5 animate-pulse" />
      </div>
      <PoolLayoutSkeleton />
    </div>
  );
}
