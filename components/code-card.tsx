// Code snippet shown as a floating card: soft shadow and a slim header bar, so code stands apart
// from the lesson text. Wraps long lines instead of scrolling; indentation is kept. Colours come
// from the same VS Code Light+/Dark+ theme as the lesson editor (.code-theme in globals.css).
import type { ReactNode } from "react";
import { highlightAuto } from "@/lib/highlight";

export default function CodeCard({
  code,
  size = "sm",
  className = "",
  wrap = true,
  headerAction,
}: {
  code: string;
  size?: "sm" | "xs";
  className?: string;
  /** false keeps each line whole and scrolls sideways (lessons); tests wrap so nothing is hidden. */
  wrap?: boolean;
  /** Extra button in the header (e.g. "Walk me through it"). */
  headerAction?: ReactNode;
}) {
  return (
    <div className={`bg-panel border border-line rounded-card shadow-float overflow-hidden ${className}`}>
      {/* With a header button the bar can wrap onto a second line on narrow phones instead of pushing out. */}
      <div className={`flex items-center gap-1.5 bg-subtle border-b border-line ${headerAction ? "flex-wrap pl-4 pr-2 min-h-10 py-1.5" : "px-4 h-8"}`}>
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" aria-hidden />
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" aria-hidden />
        <span className="w-2.5 h-2.5 rounded-full bg-line-input" aria-hidden />
        {headerAction && <div className="ml-auto flex flex-wrap items-center justify-end gap-2">{headerAction}</div>}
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
