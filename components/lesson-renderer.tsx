import type { Lesson } from "@/lib/lessons/types";

export default function LessonRenderer({ lesson }: { lesson: Lesson }) {
  return (
    <div className="space-y-10">
      {lesson.sections.map((section, i) => (
        <div key={i}>
          <h2 className="text-lg font-semibold text-white mb-3">
            {section.heading}
          </h2>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            {section.content}
          </p>
          {section.code && (
            <pre className="bg-gray-800 border border-gray-700 rounded-xl p-4">
              {/* Wrap long lines instead of scrolling sideways; indentation is preserved */}
              <code className="block text-sm text-gray-100 font-mono leading-relaxed whitespace-pre-wrap break-words">
                {section.code}
              </code>
            </pre>
          )}
        </div>
      ))}
    </div>
  );
}
