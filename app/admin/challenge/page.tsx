import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth";
import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { LESSON_EXTRAS } from "@/lib/lessons/extras";
import { getLessonBySlug } from "@/lib/lessons";
import { getStudents } from "@/lib/admin/overview";
import CodeCard from "@/components/code-card";
import { Inline } from "@/components/rich-text";
import { PersonRow } from "../drawer";

export const metadata: Metadata = { title: "Challenge · Admin" };


// Admin → one "Challenge me" challenge: what students were asked to fix, the answer, and who's solved it.
// (Students' own fixed code isn't saved, only that they solved it.)

function ago(iso: string) {
  const d = Math.round((Date.now() - Date.parse(iso)) / 86_400_000);
  return d <= 0 ? "today" : d === 1 ? "yesterday" : `${d} days ago`;
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="min-w-0 rounded-card border border-line bg-panel p-4 sm:p-6">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft mb-3">{label}</p>
      {children}
    </section>
  );
}

export default async function ChallengePage({ searchParams }: { searchParams: Promise<{ lesson?: string; concept?: string; i?: string; user?: string }> }) {
  await requireAdminPage();
  const { lesson: key = "", concept: c = "", i = "", user } = await searchParams;
  const concept = Number(c), index = Number(i);
  const [subject, slug] = key.split("/");
  const lesson = subject && slug ? getLessonBySlug(subject, slug) : undefined;
  const ch = LESSON_EXTRAS[key]?.[concept]?.challenges?.[index];
  if (!lesson || !ch) notFound();
  const section = lesson.sections[concept];

  const [{ data: solves }, students] = await Promise.all([
    createAdminClient()
      .from("lesson_challenge_solves")
      .select("user_id, solved_at")
      .eq("lesson_key", key)
      .eq("concept", concept)
      .eq("challenge", index)
      .order("solved_at", { ascending: false }),
    getStudents(),
  ]);
  const names = new Map(students.map((s) => [s.id, s.name]));
  const total = LESSON_EXTRAS[key]?.[concept]?.challenges?.length ?? 0;

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <div className="mb-6">
        <p className="eyebrow mb-2">
          Challenge {index + 1} of {total} · {lesson.title} · {section?.heading}
        </p>
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-ink [overflow-wrap:anywhere]">{ch.title}</h1>
        <p className="mt-2 text-[15px] leading-relaxed text-ink max-w-[80ch] break-words">
          <Inline text={ch.task} />
        </p>
      </div>

      {/* grid-cols-1 (a 0-minimum column) lets the code blocks scroll inside their cards on phones
          instead of stretching the page wider than the screen. */}
      <div className="grid gap-4 grid-cols-1 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start">
        <div className="min-w-0 space-y-4">
          <Block label="The code students are given (it has a bug)">
            <CodeCard code={ch.code} wrap={false} />
          </Block>
          <Block label="What it should print">
            <pre className="m-0 rounded-zone border border-line bg-subtle px-4 py-3 font-mono text-[13px] leading-relaxed text-ink whitespace-pre-wrap">{ch.expected.join("\n")}</pre>
          </Block>
          <Block label="A fix">
            <CodeCard code={ch.solution} wrap={false} />
            <p className="mt-4 text-[14px] leading-relaxed text-ink">
              <span className="font-semibold">Why: </span>
              <Inline text={ch.explain} />
            </p>
            <p className="mt-3 text-[13.5px] leading-relaxed text-ink-muted">
              <span className="font-semibold text-ink">Hint students can open: </span>
              <Inline text={ch.hint} />
            </p>
          </Block>
        </div>

        <Block label={`Solved by ${solves?.length ?? 0} student${solves?.length === 1 ? "" : "s"}`}>
          {solves?.length ? (
            <ul className="divide-y divide-line">
              {solves.map((s) => (
                <li key={s.user_id} className={s.user_id === user ? "rounded-control bg-subtle" : ""}>
                  <PersonRow href={`/admin/users/${s.user_id}`} name={names.get(s.user_id) ?? "Admin"} sub={s.user_id === user ? "The student you came from" : "Solved it"} side={ago(s.solved_at)} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-ink-muted">Nobody has solved this one yet.</p>
          )}
          <p className="mt-4 pt-3 border-t border-line text-[12px] text-ink-soft">
            Only that they solved it is saved, not the code they wrote. Their output had to match exactly to count.
          </p>
        </Block>
      </div>
    </div>
  );
}
