"use client";

import { useState } from "react";
import type { ConceptExtra } from "@/lib/lessons/extras";
import CodeCard from "@/components/code-card";
import CodePlayground from "@/components/code-playground";
import Walkthrough from "@/components/walkthrough";
import { detectLang } from "@/lib/code-lang";

type Steps = NonNullable<ConceptExtra["walkthrough"]>["steps"];

/**
 * A lesson's code block with "Walk me through it" in its header: the button swaps the code card for
 * the step-by-step walkthrough in the same place, and "Back to code" swaps it back.
 */
export default function LessonCodeBlock({ code, steps }: { code: string; steps: Steps }) {
  const [walking, setWalking] = useState(false);
  if (walking) return <Walkthrough code={code} steps={steps} onClose={() => setWalking(false)} />;

  const walkButton = (
    <button
      type="button"
      onClick={() => setWalking(true)}
      title="Step through this code, line by line"
      className="inline-flex items-center gap-1.5 h-7 px-3 rounded-tag border border-primary/30 bg-tint text-primary text-xs font-semibold hover:border-primary/60 hover:bg-tint-active transition-colors"
    >
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M5 4l12 8-12 8z" />
        <path d="M19 5v14" />
      </svg>
      Walk me through it
    </button>
  );
  const lang = detectLang(code);
  return lang ? <CodePlayground code={code} lang={lang} headerAction={walkButton} /> : <CodeCard code={code} wrap={false} headerAction={walkButton} />;
}
