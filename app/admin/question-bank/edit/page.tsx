import Link from "next/link";
import { createAdminClient } from "@/lib/supabase/admin";
import { getTopicBySlug } from "@/lib/topics/data";
import { SUBJECTS } from "@/lib/subjects";
import PoolEditor, { type EditorRow } from "@/components/admin/pool-editor";

interface Props {
  searchParams: Promise<{ subject?: string; topic?: string }>;
}

export default async function EditPoolPage({ searchParams }: Props) {
  const { subject, topic } = await searchParams;
  if (!subject || !topic) {
    return <p className="max-w-3xl mx-auto px-4 py-10 text-sm text-gray-400">Pick a topic in the Question Bank first.</p>;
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-2 text-xs text-gray-600 mb-6">
        <Link href="/admin" className="hover:text-gray-400">Admin</Link>
        <span>/</span>
        <Link href={back} className="hover:text-gray-400">Question Bank</Link>
        <span>/</span>
        <span className="text-gray-400">Edit pool</span>
      </div>
      <p className={`text-xs font-semibold uppercase tracking-wider ${meta?.text ?? "text-gray-400"}`}>{meta?.label ?? subject}</p>
      <h1 className="text-2xl font-bold text-white mb-1">{getTopicBySlug(subject as never, topic)?.title ?? topic}</h1>
      <p className="text-sm text-gray-400 mb-6">
        Drag questions between the pool and the bank, create or edit questions, then submit. Nothing changes for students until you submit.
      </p>
      {error ? <p className="text-sm text-red-400">{error.message}</p> : <PoolEditor subject={subject} topic={topic} rows={rows} />}
    </div>
  );
}
