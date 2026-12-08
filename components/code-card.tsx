// Code snippet shown as a floating card: white panel, soft shadow and a slim header bar, so code
// stands apart from the lesson text. Wraps long lines instead of scrolling; indentation is kept.

export default function CodeCard({ code, size = "sm", className = "" }: { code: string; size?: "sm" | "xs"; className?: string }) {
  return (
    <div className={`bg-panel border border-line rounded-card shadow-float overflow-hidden ${className}`}>
      <div className="flex items-center gap-1.5 px-4 h-8 bg-subtle border-b border-line" aria-hidden>
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" />
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" />
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" />
      </div>
      <pre className="px-4 py-3.5 overflow-x-auto">
        <code
          className={`block ${size === "xs" ? "text-xs" : "text-sm"} text-ink font-mono leading-relaxed whitespace-pre-wrap break-words`}
        >
          {code}
        </code>
      </pre>
    </div>
  );
}
