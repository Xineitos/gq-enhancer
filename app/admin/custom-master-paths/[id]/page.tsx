import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { allMasterSpecs, getCustomMasterPath } from "@/lib/custom-master-paths";
import { getPoolCounts } from "@/lib/pools/counts";
import { SUBJECTS } from "@/lib/subjects";
import { MASTER_ATTEMPTS } from "@/lib/pools/master";
import CustomPathEditor, { type PickerGroup, type StudentOption } from "./editor";
import { isAdminRole } from "@/lib/roles";

export const metadata: Metadata = { title: "Custom master path · Admin" };


interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditCustomMasterPathPage({ params }: Props) {
  await requireAdminPage();
  const { id } = await params;
  const db = createAdminClient();
  const [found, counts, usersRes, profilesRes] = await Promise.all([
    getCustomMasterPath(id),
    getPoolCounts(db),
    db.auth.admin.listUsers({ perPage: 1000 }),
    db.from("profiles").select("id, role"),
  ]);
  if (!found) notFound();

  // A master test is ready once every topic has enough active questions for all its attempts.
  const active = new Map<string, number>();
  for (const r of counts.data) {
    if (r.kind !== "master" || r.status !== "active") continue;
    const key = `${r.path_id}|${r.subject}/${r.topic_slug}`;
    active.set(key, (active.get(key) ?? 0) + r.n);
  }

  // Picker: every master test on the site, grouped by learning path.
  const groups = new Map<string, PickerGroup>();
  for (const spec of allMasterSpecs()) {
    const g = groups.get(spec.path.id) ?? {
      pathId: spec.path.id,
      label: spec.path.label,
      text: SUBJECTS[spec.path.id]?.text ?? "text-ink",
      custom: spec.path.custom,
      tests: [],
    };
    g.tests.push({
      key: `${spec.path.id}:${spec.domainSlug}`,
      pathId: spec.path.id,
      domainSlug: spec.domainSlug,
      name: `${spec.domain.name} Master Test`,
      topics: spec.topics.length,
      ready: spec.topics.every((t) => (active.get(`${spec.path.id}|${t.subject}/${t.slug}`) ?? 0) >= t.quota * MASTER_ATTEMPTS),
    });
    groups.set(spec.path.id, g);
  }

  const admins = new Set((profilesRes.data ?? []).filter((p) => isAdminRole(p.role)).map((p) => p.id as string));
  const students: StudentOption[] = (usersRes.data?.users ?? [])
    .map((u) => ({
      id: u.id,
      email: u.email ?? "—",
      name: (u.user_metadata?.full_name as string | undefined) ?? null,
      admin: admins.has(u.id),
    }))
    .sort((a, b) => Number(a.admin) - Number(b.admin) || (a.name ?? a.email).localeCompare(b.name ?? b.email));

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <Link href="/admin/custom-master-paths" className="inline-flex items-center gap-1.5 mb-5 text-[13px] text-ink-muted hover:text-ink transition-colors">
        <span aria-hidden>←</span> Custom master paths
      </Link>
      <CustomPathEditor
        id={found.path.id}
        initial={{
          name: found.path.name,
          description: found.path.description ?? "",
          tests: found.path.tests.map((t) => `${t.pathId}:${t.domainSlug}`),
          studentIds: found.studentIds,
        }}
        groups={[...groups.values()]}
        students={students}
      />
    </div>
  );
}
