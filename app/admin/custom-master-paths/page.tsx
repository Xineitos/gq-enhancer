import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth";
import Link from "next/link";
import { listCustomMasterPaths, specsFor, MIGRATION_018 } from "@/lib/custom-master-paths";
import { getStudents } from "@/lib/admin/overview";
import { SUBJECTS } from "@/lib/subjects";
import { Avatar } from "../drawer";
import NewCustomPath from "./new-custom-path";

export const metadata: Metadata = { title: "Custom master paths · Admin" };


// Custom master paths: name a collection of existing master tests and pick which students get it.
export default async function AdminCustomMasterPathsPage() {
  await requireAdminPage();
  const [{ paths, students, missing }, all] = await Promise.all([listCustomMasterPaths(), getStudents()]);
  const names = new Map(all.map((s) => [s.id, s.name]));

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="mb-6 grid gap-6 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:items-end">
        <div>
          <p className="eyebrow mb-2">Admin</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">Custom master paths</h1>
          <p className="text-sm text-ink-muted mt-1 max-w-[80ch]">
            Put master tests from any course into one named path and pick the students who get it. It shows on their Learning Paths page. Each test
            is the normal master test (attempts are shared with its course), and students can take it even if that course is hidden for them.
          </p>
          {missing && <p className="text-xs text-danger mt-2">{MIGRATION_018}.</p>}
        </div>
        {!missing && <NewCustomPath />}
      </div>

      {paths.length === 0 ? (
        <div className="rounded-card border border-dashed border-line-input bg-panel px-6 py-14 text-center">
          <p className="text-[15px] font-semibold text-ink">No custom master paths yet</p>
          <p className="mt-1 text-sm text-ink-muted">Name one above, then pick its master tests and students.</p>
        </div>
      ) : (
        <div className="grid gap-3 grid-cols-1 md:grid-cols-2 2xl:grid-cols-3">
          {paths.map((p) => {
            const specs = specsFor(p);
            const ids = students.get(p.id) ?? [];
            return (
              <Link
                key={p.id}
                href={`/admin/custom-master-paths/${p.id}`}
                className="group min-w-0 rounded-card border border-line bg-panel p-4 sm:p-5 flex flex-col transition-all hover:border-primary/30 hover:-translate-y-px hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h2 className="text-[16px] font-semibold text-ink [overflow-wrap:anywhere]">{p.name}</h2>
                    <p className="mt-0.5 text-[12.5px] text-ink-muted">
                      {specs.length} master test{specs.length === 1 ? "" : "s"} · {ids.length} student{ids.length === 1 ? "" : "s"}
                    </p>
                    {p.description && <p className="mt-2 text-[13px] leading-relaxed text-ink-muted line-clamp-2 break-words" title={p.description}>{p.description}</p>}
                  </div>
                  <span className="shrink-0 text-[13px] font-medium text-ink-muted group-hover:text-ink transition-colors">Edit →</span>
                </div>

                {specs.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {specs.map((s) => {
                      const meta = SUBJECTS[s.path.id];
                      return (
                        <span key={s.key} className={`max-w-full inline-flex flex-wrap items-center min-h-7 py-0.5 px-2.5 rounded-full border text-[12px] ${meta?.badge ?? "border-line bg-subtle"}`}>
                          <span className={`font-semibold ${meta?.text ?? "text-ink"}`}>{s.path.label}</span>
                          <span className="ml-1.5 text-ink-muted">{s.domain.name}</span>
                        </span>
                      );
                    })}
                  </div>
                )}

                <div className="mt-auto pt-4">
                  {ids.length ? (
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex shrink-0 -space-x-2">
                        {ids.slice(0, 6).map((id) => (
                          <span key={id} className="rounded-full ring-2 ring-panel" title={names.get(id) ?? ""}>
                            <Avatar name={names.get(id) ?? "?"} />
                          </span>
                        ))}
                      </div>
                      <span
                        className="min-w-0 text-[12.5px] text-ink-muted truncate"
                        title={ids.map((id) => names.get(id) ?? "Admin").join(", ")}
                      >
                        {ids
                          .slice(0, 3)
                          .map((id) => names.get(id)?.split(" ")[0] ?? "Admin")
                          .join(", ")}
                        {ids.length > 3 ? ` and ${ids.length - 3} more` : ""}
                      </span>
                    </div>
                  ) : (
                    <span className="text-[12.5px] text-ink-soft">No students yet</span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
