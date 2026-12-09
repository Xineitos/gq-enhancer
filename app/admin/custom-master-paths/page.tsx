import Link from "next/link";
import { listCustomMasterPaths, specsFor, MIGRATION_018 } from "@/lib/custom-master-paths";
import NewCustomPath from "./new-custom-path";

// Custom master paths: name a collection of existing master tests and pick which students get it.
export default async function AdminCustomMasterPathsPage() {
  const { paths, students, missing } = await listCustomMasterPaths();

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-2 text-xs text-ink-muted mb-6">
        <Link href="/admin" className="hover:text-ink transition-colors">Admin</Link>
        <span>/</span>
        <span className="text-ink-muted">Custom master paths</span>
      </div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-ink">Custom master paths</h1>
        <p className="text-sm text-ink-muted mt-1">
          Combine existing master tests from any learning path into one named path, then pick the students who get it.
          It shows on their Learning Paths page. Each test stays the regular master test, with attempts shared with its
          learning path, and students can take it even if that learning path is hidden for them.
        </p>
        {missing && <p className="text-xs text-danger mt-2">{MIGRATION_018}.</p>}
      </div>

      {!missing && <NewCustomPath />}

      <div className="mt-6 bg-panel border border-line rounded-card divide-y divide-line">
        {paths.length === 0 && (
          <p className="px-5 py-8 text-center text-sm text-ink-muted">No custom master paths yet. Name one above to start.</p>
        )}
        {paths.map((p) => {
          const tests = specsFor(p).length;
          const assigned = students.get(p.id)?.length ?? 0;
          return (
            <Link
              key={p.id}
              href={`/admin/custom-master-paths/${p.id}`}
              className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-subtle transition-colors"
            >
              <div className="min-w-0">
                <p className="text-sm font-bold text-ink">{p.name}</p>
                <p className="text-xs text-ink-muted mt-0.5">
                  {tests} master test{tests === 1 ? "" : "s"} · {assigned} student{assigned === 1 ? "" : "s"}
                  {p.description && <span> · {p.description}</span>}
                </p>
              </div>
              <span className="text-ink-soft text-xs shrink-0">Edit →</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
