import Link from "next/link";
import { jsTopics, reactTopics } from "@/lib/topics/data";
import { javascriptTests, reactTests } from "@/lib/tests";
import { javascriptMasterTest } from "@/lib/tests/master-javascript";
import { reactMasterTest } from "@/lib/tests/master-react";
import { combinedMasterTest } from "@/lib/tests/master-combined";
import type { TestQuestion } from "@/lib/tests/types";

interface Props {
  searchParams: Promise<{ type?: string; subject?: string; slug?: string; variant?: string }>;
}

const masterSets = [
  { key: "master-javascript", label: "JavaScript Master", data: javascriptMasterTest, color: "text-warning" },
  { key: "master-react", label: "React Master", data: reactMasterTest, color: "text-cyan-700 dark:text-cyan-300" },
  { key: "master-combined", label: "Full GQ Master", data: combinedMasterTest, color: "text-purple-700 dark:text-purple-300" },
];

function QuestionCard({ q, index }: { q: TestQuestion; index: number }) {
  return (
    <div className="border border-line rounded-card p-4 space-y-3">
      <div className="flex items-start gap-2">
        <span className="text-xs text-ink-soft font-mono mt-0.5 flex-shrink-0">Q{index + 1}</span>
        <p className="text-sm text-ink leading-relaxed">{q.question}</p>
      </div>
      {q.code && (
        <pre className="bg-panel border border-line rounded-control p-3 overflow-x-auto ml-5">
          <code className="text-xs text-ink font-mono whitespace-pre">{q.code}</code>
        </pre>
      )}
      <div className="space-y-1 ml-5">
        {q.options.map((opt, oi) => (
          <p
            key={oi}
            className={`text-xs px-3 py-1.5 rounded-control border ${
              oi === q.correct
                ? "border-success/40 bg-success-tint text-success"
                : "border-line text-ink-muted"
            }`}
          >
            <span className="font-mono opacity-60 mr-1">{String.fromCharCode(65 + oi)}.</span>
            {opt}
          </p>
        ))}
      </div>
      <p className="text-xs text-ink-muted ml-5 italic">{q.explanation}</p>
      <p className="text-xs text-ink-soft ml-5">Review: {q.reviewSlug}</p>
    </div>
  );
}

export default async function AdminTestsPage({ searchParams }: Props) {
  const { type, subject, slug, variant } = await searchParams;
  const variantIndex = parseInt(variant ?? "0", 10);

  // Resolve the selected test + questions
  let selectedTitle = "";
  let selectedQuestions: TestQuestion[] | null = null;
  let totalVariants = 3;

  if (type === "topic" && subject && slug) {
    const list = subject === "javascript" ? javascriptTests : reactTests;
    const set = list.find((t) => t.slug === slug);
    if (set) {
      selectedTitle = `${subject === "javascript" ? "JS" : "React"} — ${slug.replace(/-/g, " ")}`;
      totalVariants = 3;
      selectedQuestions = set.variants[Math.min(variantIndex, 2) as 0 | 1 | 2];
    }
  } else if (type === "master" && subject) {
    const ms = masterSets.find((m) => m.key === `master-${subject}`);
    if (ms) {
      selectedTitle = ms.label;
      totalVariants = 5;
      const idx = Math.min(variantIndex, 4) as 0 | 1 | 2 | 3 | 4;
      selectedQuestions = ms.data.variants[idx];
    }
  }

  const jsGroups = jsTopics.map((t) => ({ label: t.title, slug: t.slug, subject: "javascript" }));
  const reactGroups = reactTopics.map((t) => ({ label: t.title, slug: t.slug, subject: "react" }));

  function topicHref(s: string, sl: string, v = 0) {
    return `/admin/tests?type=topic&subject=${s}&slug=${sl}&variant=${v}`;
  }
  function masterHref(s: string, v = 0) {
    return `/admin/tests?type=master&subject=${s}&variant=${v}`;
  }

  const isSelected = (t: string, s: string, sl?: string) =>
    type === t && subject === s && (!sl || slug === sl);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center gap-2 text-xs text-ink-soft mb-6">
        <Link href="/admin" className="hover:text-ink-muted transition-colors">Admin</Link>
        <span>/</span>
        <span className="text-ink-muted">Test Browser</span>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-56 flex-shrink-0 space-y-5">
          {/* JS topics */}
          <div>
            <p className="text-xs font-semibold text-warning uppercase tracking-wide mb-2">JS Topics</p>
            <div className="space-y-0.5">
              {jsGroups.map((t) => (
                <Link
                  key={t.slug}
                  href={topicHref(t.subject, t.slug)}
                  className={`block text-xs px-2.5 py-1.5 rounded-control transition-colors truncate ${
                    isSelected("topic", "javascript", t.slug)
                      ? "bg-tint-active text-primary"
                      : "text-ink-muted hover:text-ink hover:bg-subtle"
                  }`}
                >
                  {t.label}
                </Link>
              ))}
            </div>
          </div>

          {/* React topics */}
          <div>
            <p className="text-xs font-semibold text-cyan-700 dark:text-cyan-300 uppercase tracking-wide mb-2">React Topics</p>
            <div className="space-y-0.5">
              {reactGroups.map((t) => (
                <Link
                  key={t.slug}
                  href={topicHref(t.subject, t.slug)}
                  className={`block text-xs px-2.5 py-1.5 rounded-control transition-colors truncate ${
                    isSelected("topic", "react", t.slug)
                      ? "bg-tint-active text-primary"
                      : "text-ink-muted hover:text-ink hover:bg-subtle"
                  }`}
                >
                  {t.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Master tests */}
          <div>
            <p className="text-xs font-semibold text-purple-700 dark:text-purple-300 uppercase tracking-wide mb-2">Master Tests</p>
            <div className="space-y-0.5">
              {masterSets.map((ms) => {
                const s = ms.key.replace("master-", "");
                return (
                  <Link
                    key={ms.key}
                    href={masterHref(s)}
                    className={`block text-xs px-2.5 py-1.5 rounded-control transition-colors truncate ${
                      isSelected("master", s)
                        ? "bg-tint-active text-primary"
                        : "text-ink-muted hover:text-ink hover:bg-subtle"
                    }`}
                  >
                    {ms.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          {!selectedQuestions ? (
            <div className="flex items-center justify-center h-64 text-ink-soft text-sm">
              Select a test from the sidebar.
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-ink capitalize">{selectedTitle}</h2>
                <span className="text-xs text-ink-soft">{selectedQuestions.length} questions</span>
              </div>

              {/* Variant tabs */}
              <div className="flex items-center gap-2 mb-6">
                <span className="text-xs text-ink-soft mr-1">Variant:</span>
                {Array.from({ length: totalVariants }, (_, i) => {
                  const href =
                    type === "topic"
                      ? topicHref(subject!, slug!, i)
                      : masterHref(subject!, i);
                  return (
                    <Link
                      key={i}
                      href={href}
                      className={`text-xs px-3 py-1.5 rounded-control border transition-colors ${
                        variantIndex === i
                          ? "border-primary/30 bg-tint-active text-primary"
                          : "border-line text-ink-muted hover:text-ink hover:border-primary/40"
                      }`}
                    >
                      {i + 1}
                    </Link>
                  );
                })}
              </div>

              {/* Questions */}
              <div className="space-y-4">
                {selectedQuestions.map((q, i) => (
                  <QuestionCard key={i} q={q} index={i} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
