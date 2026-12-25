import type { Metadata } from "next";
import { requireAdminPage } from "@/lib/auth";
import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { getTopicBySlug } from "@/lib/topics/data";
import { SUBJECTS } from "@/lib/subjects";
import PoolEditor, { type EditorRow } from "@/components/admin/pool-editor";

export const metadata: Metadata = { title: "Edit pool · Admin" };


interface Props {
  searchParams: Promise<{ subject?: string; topic?: string }>;
}

export default async function EditPoolPage({ searchParams }: Props) {
  await requireAdminPage();
  const { subject, topic } = await searchParams;
  if (!subject || !topic) {
    return <p className="max-w-3xl mx-auto px-4 py-10 text-sm text-ink-muted">Pick a topic in the Question Bank first.</p>;
  }

  const { data, error } = await createAdminClient()
    .from("pool_questions")
    .select("id, status, question, code, options, correct, explanation, section")
    .eq("kind", "topic").eq("subject", subject).eq("topic_slug", topic).neq("status", "retired")
    .order("id");

  const rows: EditorRow[] = (data ?? []).map((r) => ({
    id: r.id,
    status: r.status,
    fields: { question: r.question, code: r.code ?? "", options: r.options, correct: r.correct, explanation: r.explanation, section: r.section ?? "" },
  }));
  const meta = SUBJECTS[subject as keyof typeof SUBJECTS];
  const back = `/admin/question-bank?subject=${subject}&topic=${topic}`;

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 pb-12">
      <Link href={back} className="inline-flex items-center gap-1.5 mb-5 text-[13px] text-ink-muted hover:text-ink transition-colors">
        <span aria-hidden>←</span> Question bank
      </Link>
      <p className={`text-xs font-semibold uppercase tracking-wider ${meta?.text ?? "text-ink-muted"}`}>{meta?.label ?? subject}</p>
      <h1 className="text-xl sm:text-2xl font-bold text-ink mb-1 [overflow-wrap:anywhere]">{getTopicBySlug(subject as never, topic)?.title ?? topic}</h1>
      <p className="text-sm text-ink-muted mb-6">
        Drag questions between the pool and the bank, create or edit questions, then submit. Nothing changes for students until you submit.
      </p>
      {error ? <p className="text-sm text-danger">{error.message}</p> : <PoolEditor subject={subject} topic={topic} rows={rows} />}
    </div>
  );
}
