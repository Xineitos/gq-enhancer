import type { Lesson } from "@/lib/lessons/types";

export default function LessonRenderer({ lesson }: { lesson: Lesson }) {
  return (
    <div className="space-y-10">
      {lesson.sections.map((section, i) => (
        <div key={i}>
          <h2 className="text-lg font-semibold text-ink mb-3">
            {section.heading}
          </h2>
          <p className="text-ink text-sm leading-relaxed mb-4">
            {section.content}
          </p>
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
