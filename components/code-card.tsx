// Code snippet shown as a floating card: soft shadow and a slim header bar, so code stands apart
// from the lesson text. Wraps long lines instead of scrolling; indentation is kept. Colours come
// from the same VS Code Light+/Dark+ theme as the lesson editor (.code-theme in globals.css).
import { highlightAuto } from "@/lib/highlight";

export default function CodeCard({
  code,
  size = "sm",
  className = "",
  wrap = true,
}: {
  code: string;
  size?: "sm" | "xs";
  className?: string;
  /** false keeps each line whole and scrolls sideways (lessons); tests wrap so nothing is hidden. */
  wrap?: boolean;
}) {
  return (
    <div className={`bg-panel border border-line rounded-card shadow-float overflow-hidden ${className}`}>
      <div className="flex items-center gap-1.5 px-4 h-8 bg-subtle border-b border-line" aria-hidden>
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" />
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" />
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" />
      </div>
      <pre className="code-theme m-0 px-4 py-3.5 overflow-x-auto">
        <code
          className={`block ${size === "xs" ? "text-xs" : "text-sm"} font-mono leading-relaxed ${wrap ? "whitespace-pre-wrap break-words" : "whitespace-pre"}`}
          dangerouslySetInnerHTML={{ __html: highlightAuto(code) }}
        />
      </pre>
    </div>
  );
}
