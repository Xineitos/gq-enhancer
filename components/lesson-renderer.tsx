import type { Lesson } from "@/lib/lessons/types";

/**
 * "Why should you know this?" sections are written as one paragraph:
 *   intro. Use case 1: … Use case 2: … Use case 3: … closing line.
 * Split that into an intro, a numbered list of use cases and the closing line so it reads easily.
 * The closing line is whatever follows the first sentence of the last use case.
 */
function splitUseCases(content: string) {
  const parts = content.split(/\s*Use case \d+:\s*/i);
  if (parts.length < 2) return null;
  const intro = parts[0].trim();
  const cases = parts.slice(1).map((p) => p.trim());

  // End of the first sentence: ". " followed by a capital, ignoring common abbreviations.
  const last = cases[cases.length - 1];
  const end = last.search(/(?<!\b(?:e\.g|i\.e|vs|etc))\.\s+(?=[A-Z])/);
  let closing = "";
  if (end !== -1) {
    closing = last.slice(end + 1).trim();
    cases[cases.length - 1] = last.slice(0, end + 1).trim();
  }
  return { intro, cases, closing };
}

function SectionText({ content }: { content: string }) {
  const split = splitUseCases(content);
  if (!split) return <p className="text-ink text-sm leading-relaxed mb-4">{content}</p>;

  return (
    <div className="mb-4 space-y-4">
      {split.intro && <p className="text-ink text-sm leading-relaxed">{split.intro}</p>}
      <ol className="space-y-2.5">
        {split.cases.map((c, i) => (
          <li key={i} className="flex gap-3 bg-panel border border-line rounded-card px-4 py-3">
            <span
              aria-hidden
              className="shrink-0 w-6 h-6 mt-0.5 rounded-full bg-primary text-on-solid text-[11px] font-semibold flex items-center justify-center"
            >
              {i + 1}
            </span>
            <div className="min-w-0">
              <p className="eyebrow mb-0.5">Use case {i + 1}</p>
              <p className="text-ink text-sm leading-relaxed">{c}</p>
            </div>
          </li>
        ))}
      </ol>
      {split.closing && <p className="text-ink-muted text-sm leading-relaxed">{split.closing}</p>}
    </div>
  );
}

export default function LessonRenderer({ lesson }: { lesson: Lesson }) {
  return (
    <div className="space-y-10">
      {lesson.sections.map((section, i) => (
        <div key={i}>
          <h2 className="text-lg font-semibold text-ink mb-3">{section.heading}</h2>
          <SectionText content={section.content} />
          {section.code && (
            <pre className="bg-subtle border border-line rounded-tag p-4">
              {/* Wrap long lines instead of scrolling sideways; indentation is preserved */}
              <code className="block text-sm text-ink font-mono leading-relaxed whitespace-pre-wrap break-words">
                {section.code}
              </code>
            </pre>
          )}
        </div>
      ))}
    </div>
  );
}
