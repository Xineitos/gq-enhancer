import Link from "next/link";
import { learningPaths } from "@/lib/paths/data";
import { SUBJECTS } from "@/lib/subjects";
import { getPathSettings } from "@/lib/paths/access";
import { createAdminClient } from "@/lib/supabase/admin";
import PathToggle from "./path-toggle";
import BulkToggle from "./bulk-toggle";

// Global learning path visibility. Turning a path off hides it — with its lessons, topic tests and
// master tests — from every student. Changing it here clears per-student settings for that path;
// a student's own page can then show or hide it for them alone.
export default async function AdminLearningPathsPage() {
  const [settings, overridesRes] = await Promise.all([
    getPathSettings(),
    createAdminClient().from("user_path_access").select("path_id, visible"),
  ]);

  // Students with their own override per path.
  const overrides = new Map<string, { show: number; hide: number }>();
  for (const r of overridesRes.data ?? []) {
    const o = overrides.get(r.path_id) ?? { show: 0, hide: 0 };
    if (r.visible) o.show++;
    else o.hide++;
    overrides.set(r.path_id, o);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-2 text-xs text-ink-muted mb-6">
        <Link href="/admin" className="hover:text-ink transition-colors">Admin</Link>
        <span>/</span>
        <span className="text-ink-muted">Learning paths</span>
      </div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-ink">Learning paths</h1>
        <p className="text-sm text-ink-muted mt-1">
          Choose which learning paths students can see. A hidden path hides its lessons, topic tests and master tests.
          Changes here apply to every student. To show or hide a path for one student, use their page in Users · Admins always see every path.
        </p>
        {overridesRes.error && (
          <p className="text-xs text-danger mt-2">Run migration 017_learning_path_access.sql in Supabase to save these settings.</p>
        )}
      </div>

      <div className="mb-3">
        <BulkToggle />
      </div>

      <div className="bg-panel border border-line rounded-card divide-y divide-line">
        {learningPaths.map((p) => {
          const meta = SUBJECTS[p.id];
          const enabled = settings.get(p.id) ?? true;
          const o = overrides.get(p.id);
          return (
            <div key={p.id} className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="min-w-0">
                <p className={`text-sm font-bold ${meta.text}`}>{p.label}</p>
                <p className="text-xs text-ink-muted mt-0.5">
                  {enabled ? "Visible to students" : "Hidden from students"}
                  {o && (o.show > 0 || o.hide > 0) && (
                    <span>
                      {" · "}
                      {[o.show > 0 && `${o.show} shown individually`, o.hide > 0 && `${o.hide} hidden individually`].filter(Boolean).join(", ")}
                    </span>
                  )}
                </p>
              </div>
              <PathToggle key={`${p.id}-${enabled}`} pathId={p.id} label={p.label} initial={enabled} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
