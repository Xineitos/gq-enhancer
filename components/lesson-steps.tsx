"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { PartsContext } from "@/components/concept-parts";
import { partsToGo } from "@/lib/parts-to-go";
import type { ConceptExtra } from "@/lib/lessons/extras";
import { scrollGap, scrollToY, scrollTop, scrollYOf } from "@/lib/scroller";
import { ContextCode, Inline, Rich } from "@/components/rich-text";
import { OPEN_CONTEXT_EVENT } from "@/components/context-term";
import ChallengeModal from "@/components/challenge-modal";
import { clearQuickCheck, saveChallengeSolve, saveQuickCheckAnswer, type LessonProgress } from "@/lib/lessons/progress";

export interface LessonStep {
  heading: string;
  body: ReactNode;
  /** The section's code block, for "Walk me through it". */
  code?: string;
}

/**
 * A lesson shown one concept (section) at a time: progress segments (click to jump), one card each,
 * Back / Next (or ← / → keys), and a final card that leads into the topic test. The current step is
 * remembered per lesson for the browser session.
 */
export default function LessonSteps({
  storageKey,
  steps,
  testHref,
  backHref,
  backLabel,
  extras,
  header,
  focus,
  saved,
}: {
  storageKey: string;
  /** The student's saved progress for this lesson (migration 023); null = not available, use this visit only. */
  saved?: LessonProgress | null;
  /** Opened from "Review this" on a wrong test answer: start on this concept, with this context term open. */
  focus?: { step: number; term?: number };
  steps: LessonStep[];
  /** Topic test link, or undefined when the topic has no test yet */
  testHref?: string;
  backHref: string;
  backLabel: string;
  /** Optional side panels per concept (key takeaways left, quick check right), on extra-wide screens. */
  extras?: ConceptExtra[];
  /** Title block, lined up with the concept card (its width changes when tips are on). */
  header?: ReactNode;
}) {
  const total = steps.length + 1; // + the closing "you're ready" card
  const [step, setStep] = useState(0);
  // Tips (the side panels) on/off, remembered in this browser.
  const tipsOn = useSyncExternalStore(subscribeTips, readTips, () => true);
  const showTips = Boolean(extras) && tipsOn;
  // With tips available the layout keeps its side columns either way, so the card never changes size.
  const colMargin = `lg:mx-[80px] ${extras ? "xl:ml-0 xl:mr-[392px] 2xl:mr-[432px]" : ""}`;
  const top = useRef<HTMLDivElement>(null);
  const restored = useRef(false);

  // Start on the concept a "Review this" link asked for; otherwise resume where the student left off
  // (this browser session).
  const focusStep = focus && focus.step >= 0 && focus.step < steps.length ? focus.step : null;
  // Quick check answers per concept (concept → question → picked option). Saved to the student's account
  // when progress saving is available (otherwise kept for this browser session), and used by the last card.
  const [quiz, setQuiz] = useState<QuizPicks>(() => saved?.quiz ?? {});

  useEffect(() => {
    const saved = focusStep ?? Number(sessionStorage.getItem(`lesson-step:${storageKey}`));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from sessionStorage after mount
    if (saved > 0 && saved < total) setStep(saved);
    if (!saved) {
      try {
        const q = JSON.parse(sessionStorage.getItem(`lesson-quiz:${storageKey}`) ?? "null");
        if (q && typeof q === "object") setQuiz(q);
      } catch {}
    }
    restored.current = true;
  }, [storageKey, total, focusStep, saved]);

  useEffect(() => {
    if (restored.current) sessionStorage.setItem(`lesson-step:${storageKey}`, String(step));
  }, [step, storageKey]);

  useEffect(() => {
    if (restored.current) sessionStorage.setItem(`lesson-quiz:${storageKey}`, JSON.stringify(quiz));
  }, [quiz, storageKey]);

  // Examples: opened by the card's Examples button (closed again when moving to another concept),
  // then scrolled into view at the bottom of the card.
  const [examplesOpen, setExamplesOpen] = useState(false);
  const examplesRef = useRef<HTMLDivElement>(null);
  const scrollToExamples = useRef(false);
  const toggleExamples = () => {
    scrollToExamples.current = !examplesOpen;
    setExamplesOpen((o) => !o);
  };
  useEffect(() => {
    if (!examplesOpen || !scrollToExamples.current || !examplesRef.current) return;
    scrollToExamples.current = false;
    scrollToY(Math.max(0, scrollYOf(examplesRef.current) - scrollGap()), true);
  }, [examplesOpen]);

  // "Need more context?" works the same way: hidden until its button is pressed. A "Review this" link
  // with a term opens it straight away, and a highlighted word's "Show in Need more context" opens it too.
  const [contextOpen, setContextOpen] = useState(() => focus?.term != null);
  const [contextTerm, setContextTerm] = useState<number | undefined>(undefined);
  const contextRef = useRef<HTMLDivElement>(null);
  const contextOpenNow = useRef(contextOpen);
  const scrollToContext = useRef(false);
  const toggleContext = () => {
    scrollToContext.current = !contextOpen;
    setContextTerm(undefined);
    setContextOpen((o) => !o);
  };
  useEffect(() => {
    contextOpenNow.current = contextOpen;
    if (!contextOpen || !scrollToContext.current || !contextRef.current) return;
    scrollToContext.current = false;
    scrollToY(Math.max(0, scrollYOf(contextRef.current) - scrollGap()), true);
  }, [contextOpen]);
  useEffect(() => {
    // When the section is already open, MoreContext handles the event itself (opens and scrolls to the entry).
    const onOpen = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      if (typeof i !== "number" || contextOpenNow.current) return;
      setContextTerm(i);
      setContextOpen(true);
    };
    window.addEventListener(OPEN_CONTEXT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CONTEXT_EVENT, onOpen);
  }, []);

  // "Challenge me": which concept's pop-up is open, and which challenges are fixed (this session).
  const [challengeFor, setChallengeFor] = useState<number | null>(null);
  const [challengeSolved, setChallengeSolved] = useState<Record<number, number[]>>(() => saved?.challenges ?? {});
  useEffect(() => {
    if (saved) return; // saved progress already loaded
    try {
      const s = JSON.parse(sessionStorage.getItem(`lesson-challenge:${storageKey}`) ?? "null");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from sessionStorage after mount
      if (s && typeof s === "object") setChallengeSolved(s);
    } catch {}
  }, [storageKey, saved]);
  const markSolved = useCallback(
    (concept: number, i: number) => {
      void saveChallengeSolve(storageKey, concept, i);
      setChallengeSolved((prev) => {
        if ((prev[concept] ?? []).includes(i)) return prev;
        const next = { ...prev, [concept]: [...(prev[concept] ?? []), i] };
        sessionStorage.setItem(`lesson-challenge:${storageKey}`, JSON.stringify(next));
        return next;
      });
    },
    [storageKey]
  );
  const closeChallenge = useCallback(() => setChallengeFor(null), []);

  // Save each new answer (and "Try again") to the student's account; the server marks it.
  const setPicks = (i: number) => (picks: Record<number, number>) => {
    const before = quiz[i] ?? {};
    if (Object.keys(picks).length === 0) void clearQuickCheck(storageKey, i);
    else for (const [qi, p] of Object.entries(picks)) if (before[Number(qi)] !== p) void saveQuickCheckAnswer(storageKey, i, Number(qi), p);
    setQuiz((q) => ({ ...q, [i]: picks }));
  };

  // Bite-size parts: where each concept is (parts.length = its recap), and whether the recap was reached
  // (the quick check opens then). Kept while moving between concepts.
  const [partAt, setPartAt] = useState<Record<number, number>>({});
  const [partsDone, setPartsDone] = useState<Record<number, boolean>>({});
  const partsCtx = useMemo(
    () => ({
      at: (c: number) => partAt[c] ?? 0,
      set: (c: number, n: number) => {
        setPartAt((p) => ({ ...p, [c]: n }));
        if (n >= (extras?.[c]?.parts?.length ?? Infinity)) setPartsDone((d) => ({ ...d, [c]: true }));
      },
      // Open once the recap was reached, or if the student already answered some of it before.
      done: (c: number) => Boolean(partsDone[c] || Object.keys(quiz[c] ?? {}).length),
    }),
    [partAt, partsDone, quiz, extras]
  );

  // The tips for concept i: on the intro, what the lesson covers; otherwise takeaways + quick check.
  const tips = (i: number) =>
    extras?.[i] &&
    (isIntro(steps, i) ? (
      // The "why learn this" intro teaches nothing to quiz yet: show what's coming instead.
      <>
        <LessonOutline headings={steps.slice(1).map((s) => s.heading)} onPick={(j) => go(j + 1)} />
        <WatchOut text={extras[i].watchOut} />
      </>
    ) : extras[i].parts?.length ? (
      // Parts: the notes build up in the card's step rail; the quick check opens after the recap.
      <>
        {partsCtx.done(i) ? (
          <QuickCheck extra={extras[i]} picks={quiz[i] ?? {}} onPicks={setPicks(i)} />
        ) : (
          <>
            <div className="rounded-[22px] border border-line bg-panel p-6">
              <p className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wide text-ink-soft">
                Quick check <span className="normal-case tracking-normal font-medium">locked</span>
              </p>
              <p className="mt-2.5 text-[14px] leading-relaxed text-ink-muted">Finish the parts on the left to open the quick check.</p>
              {/* Not live: the card's step rail announces the same count, and this panel can show twice. */}
              <p className="mt-3 text-[13px] font-semibold text-ink tabular-nums">{partsToGo(Math.max((extras[i].parts?.length ?? 0) - partsCtx.at(i), 0))}</p>
            </div>
            <WatchOut text={extras[i].watchOut} />
          </>
        )}
      </>
    ) : (
      <>
        <Takeaways extra={extras[i]} />
        <QuickCheck extra={extras[i]} picks={quiz[i] ?? {}} onPicks={setPicks(i)} />
      </>
    ));

  // The "Review this" term opens once; moving between concepts afterwards behaves as usual.
  const [focusPending, setFocusPending] = useState(true);

  function go(next: number) {
    if (next < 0 || next >= total || next === step) return;
    setFocusPending(false);
    setExamplesOpen(false);
    setContextOpen(false);
    setContextTerm(undefined);
    setStep(next);
    const y = top.current ? scrollYOf(top.current) - scrollGap() : 0;
    if (scrollTop() > y) scrollToY(y, true);
  }

  // Concepts in bite-size parts: Previous / Next (and ← →) move through the parts first, then on to
  // the next concept. A new part scrolls back up to where its reading starts (below the rail on phones).
  const partCount = extras?.[step]?.parts?.length ?? 0;
  const partNow = partAt[step] ?? 0;
  function goPart(n: number) {
    partsCtx.set(step, n);
    const el = top.current?.querySelector<HTMLElement>("[data-part-top]") ?? top.current;
    const y = el ? Math.max(0, scrollYOf(el) - scrollGap()) : 0;
    if (scrollTop() > y) scrollToY(y, true);
  }
  function back() {
    if (partCount && partNow > 0) goPart(partNow - 1);
    else go(step - 1);
  }
  function forward() {
    if (partCount && partNow < partCount) goPart(partNow + 1);
    else go(step + 1);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, [contenteditable='true'], .cm-editor, [role='dialog']")) return;
      // On a concept with parts, ← → move through its parts first, then on to the next concept.
      const n = extras?.[step]?.parts?.length;
      const at = partAt[step] ?? 0;
      if (e.key === "ArrowRight") {
        if (n && at < n) goPart(at + 1);
        else go(step + 1);
      }
      if (e.key === "ArrowLeft") {
        if (n && at > 0) goPart(at - 1);
        else go(step - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const last = step === total - 1;

  // "Ready for the test?": quick check results per concept, for the last card.
  const ready = readiness(steps, extras, quiz);
  const results = ready.filter((r): r is NonNullable<typeof r> => r !== null);
  const scored = results.length > 0;
  const untried = results.filter((r) => r.answered < r.total).length;
  const weak = results.filter((r) => r.answered === r.total && r.right < r.total).length;
  const readyLine = !scored
    ? "Now check yourself. Aim for 100% before moving on to the next topic."
    : untried === 0 && weak === 0
    ? "You got every quick check right — you're ready for the topic test."
    : [
        weak > 0 && `Review ${weak === 1 ? "the concept" : `the ${weak} concepts`} where you missed questions`,
        untried > 0 && `${weak > 0 ? "try" : "Try"} the ${untried === 1 ? "quick check you haven't finished" : `${untried} quick checks you haven't finished`}`,
      ]
        .filter(Boolean)
        .join(", and ") + " before the test. Click a concept to go back to it.";

  const card = (i: number) =>
    i === total - 1 ? (
          <section className="rounded-[26px] border border-line bg-panel p-5 sm:p-9 text-center break-words">
            <span className="mx-auto w-14 h-14 rounded-full bg-success-tint text-success inline-flex items-center justify-center" aria-hidden>
              <svg viewBox="0 0 24 24" className="w-7 h-7">
                <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <h2 className="mt-4 text-xl font-semibold text-ink">You&apos;ve finished the lesson</h2>
            <p className="mt-2 text-[14px] text-ink-muted">{readyLine}</p>
            <ul className={`mt-6 grid gap-1.5 text-left mx-auto ${scored ? "max-w-xl" : "max-w-md"}`}>
              {steps.map((s, j) => {
                const r = ready[j];
                return (
                  <li key={j}>
                    <button
                      type="button"
                      onClick={() => go(j)}
                      className="w-full flex items-center gap-2.5 rounded-control px-3 py-2 text-[13px] text-ink hover:bg-subtle transition-colors text-left"
                    >
                      <span className="w-5 h-5 shrink-0 rounded-full bg-success-tint text-success text-[11px] inline-flex items-center justify-center">✓</span>
                      <span className="min-w-0 flex-1">{s.heading}</span>
                      {r && <ReadyChip r={r} />}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              {testHref ? (
                <Link
                  href={testHref}
                  className="inline-flex items-center justify-center h-12 px-8 rounded-full bg-primary text-on-solid text-[14px] font-semibold hover:bg-primary-hover transition-colors"
                >
                  Take the topic test
                </Link>
              ) : (
                <span className="text-sm text-ink-muted">Topic test coming soon</span>
              )}
              <Link href={backHref} className="text-[13px] text-ink-muted hover:text-ink transition-colors">
                {backLabel}
              </Link>
            </div>
          </section>
        ) : (
          <section className="rounded-[26px] border border-line bg-panel p-4 sm:p-9 break-words">
            <div className="flex items-center justify-between gap-3">
              <p className="text-[12px] font-semibold text-ink-soft tabular-nums">
                {String(i + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
              </p>
              <div className="flex flex-wrap items-center justify-end gap-2">
                {extras?.[i]?.context?.length ? (
                  <ContextButton open={contextOpen} intro={isIntro(steps, i)} onClick={toggleContext} />
                ) : null}
                {extras?.[i]?.examples?.length ? (
                  <ExamplesButton open={examplesOpen} onClick={() => toggleExamples()} />
                ) : null}
                {extras?.[i]?.challenges?.length ? (
                  <ChallengeButton
                    done={(challengeSolved[i] ?? []).length}
                    total={extras[i].challenges!.length}
                    onClick={() => setChallengeFor(i)}
                  />
                ) : null}
              </div>
            </div>
            <h2 className="mt-1 text-xl font-semibold tracking-tight text-ink lesson-rise" style={{ animationDelay: "90ms" }}>
              {steps[i].heading}
            </h2>
            <div className="mt-5 lesson-rise" style={{ animationDelay: "170ms" }}>
              {steps[i].body}
            </div>
            {/* Opened from the card's buttons; they sit at the bottom of the card. */}
            {contextOpen && extras?.[i]?.context?.length ? (
              <div ref={contextRef} className="scroll-mt-6">
                <MoreContext
                  key={`ctx${i}-${contextTerm ?? ""}`}
                  items={extras[i].context!}
                  intro={isIntro(steps, i)}
                  initialOpen={contextTerm ?? (focus && focusPending && focus.step === i ? focus.term : undefined)}
                  onClose={() => setContextOpen(false)}
                />
              </div>
            ) : null}
            {examplesOpen && extras?.[i]?.examples?.length ? (
              <div ref={examplesRef} className="scroll-mt-6">
                <ConceptExamples key={`ex${i}`} examples={extras[i].examples!} onClose={() => setExamplesOpen(false)} />
              </div>
            ) : null}
          </section>
    );

  return (
    <PartsContext.Provider value={partsCtx}>
    <div ref={top} className="scroll-mt-24">
      {/* Progress */}
      {header && (
        <div className={`mb-8 ${colMargin} flex flex-col-reverse sm:flex-row items-start gap-3 sm:gap-6`}>
          {/* Phones: the toggle sits above the title (right-aligned) so the title keeps the full width. */}
          <div className="min-w-0 w-full sm:w-auto sm:flex-1">{header}</div>
          {/* On wide screens the toggle sits on the progress row instead, over the tips column. */}
          {extras && (
            <div className="xl:hidden self-end sm:self-auto">
              <TipsToggle on={tipsOn} />
            </div>
          )}
        </div>
      )}

      <div className={`mb-5 relative ${colMargin}`}>
        {/* Wide screens: Tips on/off sits on this row, right-aligned over the tips column, so the tips
            cards start level with the top of the concept card. */}
        {extras && (
          <div className="hidden xl:block absolute top-1/2 -translate-y-1/2 xl:-right-[392px] 2xl:-right-[432px]">
            <TipsToggle on={tipsOn} />
          </div>
        )}
        <div className="flex items-center justify-between gap-3 text-[12px] text-ink-muted mb-2">
          <span className="min-w-0 truncate pr-4" title={last ? "Ready for the test" : steps[step].heading}>{last ? "Ready for the test" : steps[step].heading}</span>
          <span className="shrink-0">
            <span className="tabular-nums">{last ? "All concepts done" : `Concept ${step + 1} of ${steps.length}`}</span>
          </span>
        </div>
        <div className="flex gap-1.5" role="tablist" aria-label="Lesson concepts">
          {Array.from({ length: total }, (_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === step}
              aria-label={i < steps.length ? steps[i].heading : "Ready for the test"}
              title={i < steps.length ? steps[i].heading : "Ready for the test"}
              onClick={() => go(i)}
              className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${i <= step ? "bg-primary" : "bg-ink/15 hover:bg-ink/30"}`}
            />
          ))}
        </div>
      </div>

      {/* The concept card, with the tips beside it on wide screens */}
      <div
        className={`${extras ? "xl:grid xl:grid-cols-[minmax(0,1fr)_360px] 2xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-8 xl:items-start" : ""}`}
      >
        <div key={step} className={`lesson-pop min-w-0 ${extras ? "lg:mx-[80px] xl:mx-0" : "lg:mx-[80px]"}`}>
          {card(step)}
        </div>
        {extras && (
          <aside className="hidden xl:block sticky top-6">
            {showTips && extras[step] && (
              <div key={`r${step}`} className="space-y-3 lesson-pop" style={{ animationDelay: "160ms" }}>
                {tips(step)}
              </div>
            )}
          </aside>
        )}
      </div>

      {/* Smaller screens: the same tips under the card (two columns from tablet width). */}
      {showTips && !last && extras?.[step] && (
        <div key={`b${step}`} className="xl:hidden mt-6 lg:mx-[80px] grid gap-3 md:grid-cols-2 md:items-start lesson-pop" style={{ animationDelay: "160ms" }}>
          {tips(step)}
        </div>
      )}

      {/* The one Previous / Next for the lesson: under the card, where reading ends. On a concept with
          parts it steps through the parts first. It stays in reach while scrolling (above the phone tab
          bar) and settles here at the end of the concept. The last card has its own links, so only Previous. */}
      <nav
          aria-label="Lesson"
          className={`mt-6 ${colMargin} sticky bottom-[calc(5.5rem+env(safe-area-inset-bottom))] md:bottom-4 z-10 flex items-center justify-between gap-2 sm:gap-3 rounded-full border border-line bg-panel/95 backdrop-blur shadow-card p-1.5`}
        >
          <button
            type="button"
            onClick={back}
            disabled={step === 0 && partNow === 0}
            className="inline-flex items-center gap-2 h-11 px-4 sm:px-5 rounded-full text-[14px] font-medium text-ink hover:bg-subtle disabled:opacity-0 disabled:pointer-events-none transition-all"
          >
            <span aria-hidden>←</span> Previous
          </button>
          <span className="hidden sm:inline min-w-0 truncate text-[12px] text-ink-soft tabular-nums" aria-live="polite">
            {last ? "Ready for the test" : partCount ? (partNow < partCount ? `Part ${partNow + 1} of ${partCount}` : "Recap") : `Concept ${step + 1} of ${steps.length}`}
          </span>
          {last ? (
            <span className="w-[104px] sm:w-[120px]" aria-hidden />
          ) : (
          <button
            type="button"
            onClick={forward}
            className="inline-flex items-center gap-2 h-11 px-5 sm:px-6 rounded-full bg-primary text-on-solid text-[14px] font-semibold hover:bg-primary-hover transition-colors whitespace-nowrap"
          >
            {partCount && partNow < partCount
              ? partNow === partCount - 1
                ? "Recap"
                : "Next part"
              : step === steps.length - 1
              ? "Finish lesson"
              : "Next concept"}{" "}
            <span aria-hidden>→</span>
          </button>
          )}
        </nav>
      <p className="mt-4 text-center text-[11px] text-ink-soft hidden sm:block">Tip: use ← and → to move through the lesson</p>
      {challengeFor !== null && extras?.[challengeFor]?.challenges && (
        <ChallengeModal
          heading={steps[challengeFor].heading}
          challenges={extras[challengeFor].challenges!}
          solved={challengeSolved[challengeFor] ?? []}
          onSolved={(i) => markSolved(challengeFor, i)}
          onClose={closeChallenge}
        />
      )}
    </div>
    </PartsContext.Provider>
  );
}

/** Quick check answers: concept index → question index → picked option. */
type QuizPicks = Record<number, Record<number, number>>;

/** How the student did on each concept's quick check (null = the concept has none). */
function readiness(steps: LessonStep[], extras: ConceptExtra[] | undefined, quiz: QuizPicks) {
  return steps.map((s, i) => {
    const checks = isIntro(steps, i) ? undefined : extras?.[i]?.checks;
    if (!checks?.length) return null;
    const picks = quiz[i] ?? {};
    const answered = checks.filter((_, q) => picks[q] !== undefined).length;
    const right = checks.filter((c, q) => picks[q] === c.correct).length;
    return { answered, right, total: checks.length };
  });
}

/** "Need more context?" on a concept card ("Get these first" on the intro): opens the terms list at the bottom. */
function ContextButton({ open, intro, onClick }: { open: boolean; intro: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      title={intro ? "Terms this lesson builds on" : "Terms used in this concept, explained"}
      className={`inline-flex items-center gap-2 h-9 pl-3 pr-3.5 rounded-full border text-[13px] font-semibold transition-colors ${
        open ? "border-primary/60 bg-tint-active text-primary" : "border-primary/30 bg-tint text-primary hover:border-primary/60 hover:bg-tint-active"
      }`}
    >
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M4 19.5V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM9 7h6M9 11h4" />
      </svg>
      {open ? (intro ? "Hide terms" : "Hide context") : intro ? "Get these first" : "Need more context?"}
    </button>
  );
}

/** "Examples" on a concept card: opens the examples at the bottom of the card (again to hide them). */
function ExamplesButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      title="See where this concept is used in everyday code"
      className={`inline-flex items-center gap-2 h-9 pl-3 pr-3.5 rounded-full border text-[13px] font-semibold transition-colors ${
        open ? "border-primary/60 bg-tint-active text-primary" : "border-primary/30 bg-tint text-primary hover:border-primary/60 hover:bg-tint-active"
      }`}
    >
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" />
      </svg>
      {open ? "Hide examples" : "Examples"}
    </button>
  );
}

/** "Challenge me" on a concept card: opens a few short bugs to fix; shows how many are fixed. */
function ChallengeButton({ done, total, onClick }: { done: number; total: number; onClick: () => void }) {
  const all = done >= total;
  return (
    <button
      type="button"
      onClick={onClick}
      title="Fix a few short bugs about this concept"
      className={`inline-flex items-center gap-2 h-9 pl-3 pr-3.5 rounded-full border text-[13px] font-semibold transition-colors ${
        all ? "border-success/40 bg-success-tint text-success" : "border-primary/30 bg-tint text-primary hover:border-primary/60 hover:bg-tint-active"
      }`}
    >
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M9 9l-4 3 4 3M15 9l4 3-4 3M13.5 5l-3 14" />
      </svg>
      {all ? "Challenges done" : "Challenge me"}
      <span className={`tabular-nums text-[11px] font-medium ${all ? "" : "text-ink-muted"}`}>
        {done}/{total}
      </span>
    </button>
  );
}

/** Last card: a concept's quick check result ("3/5 · review it?", "Not tried"). */
function ReadyChip({ r }: { r: { answered: number; right: number; total: number } }) {
  if (r.answered < r.total) {
    return (
      <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[11px] text-ink-muted tabular-nums">
        {r.answered === 0 ? "Quick check not tried" : `${r.answered}/${r.total} answered`}
      </span>
    );
  }
  const perfect = r.right === r.total;
  return (
    <span
      className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
        perfect ? "bg-success-tint text-success" : r.right >= r.total - 1 ? "bg-warning-tint text-warning" : "bg-danger-tint text-danger"
      }`}
    >
      {r.right}/{r.total}
      {!perfect && <span className="font-normal"> · review it?</span>}
    </span>
  );
}

// Tips on/off lives in localStorage; components re-read it when it changes.
const TIPS_KEY = "lesson-tips";
const subscribeTips = (cb: () => void) => {
  window.addEventListener(TIPS_KEY, cb);
  return () => window.removeEventListener(TIPS_KEY, cb);
};
const readTips = () => localStorage.getItem(TIPS_KEY) !== "off";
function setTips(on: boolean) {
  localStorage.setItem(TIPS_KEY, on ? "on" : "off");
  window.dispatchEvent(new Event(TIPS_KEY));
}

/** Tips on/off: a pill in the top right of the lesson header (wide screens, where the panels show). */
function TipsToggle({ on }: { on: boolean }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => setTips(!on)}
      title="Show or hide the takeaways and quick check for each concept"
      className={`inline-flex shrink-0 items-center gap-2.5 h-10 pl-3.5 pr-2 rounded-full border text-[13px] font-medium transition-colors ${
        on ? "border-warning/40 bg-warning-tint text-ink" : "border-line bg-panel text-ink-muted hover:text-ink"
      }`}
    >
      <svg viewBox="0 0 24 24" className={`w-4 h-4 ${on ? "text-warning" : ""}`} aria-hidden>
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Tips {on ? "on" : "off"}
      <span className={`relative w-9 h-5 rounded-full transition-colors ${on ? "bg-primary" : "bg-ink/15"}`} aria-hidden>
        <span className={`absolute top-[3px] w-[14px] h-[14px] rounded-full bg-panel shadow-sm transition-[left] duration-200 ${on ? "left-[19px]" : "left-[3px]"}`} />
      </span>
    </button>
  );
}

/**
 * Examples: everyday situations where the concept is the natural tool. One at a time (tabs), each
 * with the situation, a runnable snippet and why the concept helps there. Opened from the card's
 * Examples button.
 */
function ConceptExamples({ examples, onClose }: { examples: NonNullable<ConceptExtra["examples"]>; onClose: () => void }) {
  const [at, setAt] = useState(0);
  const ex = examples[at];
  return (
    <div className="mt-8 pt-6 border-t border-line">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-ink">Examples</p>
          <p className="text-[12px] text-ink-muted mt-0.5">Where this concept shows up in everyday code. Run them and change them.</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Hide examples"
          className="w-8 h-8 shrink-0 rounded-full border border-line inline-flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
        >
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" aria-hidden>
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Examples">
        {examples.map((e, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === at}
            onClick={() => setAt(i)}
            className={`min-h-8 py-1 max-w-full px-3.5 rounded-full border text-[12px] font-medium transition-colors ${
              i === at ? "border-primary/40 bg-tint text-primary" : "border-line text-ink-muted hover:text-ink hover:bg-subtle"
            }`}
          >
            {e.title}
          </button>
        ))}
      </div>
      <div key={at} className="mt-3 rounded-card border border-line overflow-hidden lesson-rise">
        {/* One story: the everyday situation, then the code acting it out, then how the two match
            up (which part of the code is which part of the story). */}
        <div className="flex gap-3 px-4 py-3.5 bg-warning-tint border-b border-warning/20">
          <svg viewBox="0 0 24 24" className="w-4 h-4 mt-[3px] shrink-0 text-warning" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-warning mb-0.5">In real life</p>
            <Rich text={ex.scenario} />
          </div>
        </div>
        {ex.code ? (
          <div className="p-3">
            <p className="px-1 pb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">The same thing in code</p>
            <ContextCode code={ex.code} />
          </div>
        ) : ex.detail ? (
          <div className="px-4 py-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft mb-1">How it plays out</p>
            <Rich text={ex.detail} />
          </div>
        ) : null}
        {/* Label above the text on phones, beside it from tablet width. */}
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-2.5 px-4 py-3 border-t border-line bg-success-tint/60">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-success mt-[3px] shrink-0">How it connects</span>
          <p className="min-w-0 text-[13px] leading-relaxed text-ink">
            <Inline text={ex.why} />
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * "Need more context?" — beginner explanations of the terms the concept uses, shown like Examples: one
 * pill per term and the chosen term's explanation, everyday comparison and example in one panel.
 */
function MoreContext({
  items,
  initialOpen,
  intro,
  onClose,
}: {
  items: NonNullable<ConceptExtra["context"]>;
  initialOpen?: number;
  intro?: boolean;
  onClose: () => void;
}) {
  const start = initialOpen != null && items[initialOpen] ? initialOpen : null;
  const [at, setAt] = useState(start ?? 0);
  // The entry a "Review this" link pointed at gets a brief highlight.
  const [flash, setFlash] = useState(start != null);
  const box = useRef<HTMLDivElement>(null);

  // Arrived from "Review this": bring the section into view once the card has settled.
  useEffect(() => {
    if (start == null) return;
    const t = window.setTimeout(() => {
      if (box.current) scrollToY(Math.max(0, scrollYOf(box.current) - scrollGap() - 24), true);
    }, 450);
    const off = window.setTimeout(() => setFlash(false), 2600);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(off);
    };
  }, [start]);

  // A highlighted term in the lesson text asked to see its full entry (e.g. its code example).
  useEffect(() => {
    const onOpen = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      if (typeof i !== "number" || !items[i]) return;
      setAt(i);
      if (box.current) scrollToY(Math.max(0, scrollYOf(box.current) - scrollGap() - 24), true);
    };
    window.addEventListener(OPEN_CONTEXT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CONTEXT_EVENT, onOpen);
  }, [items]);

  const item = items[at];
  return (
    <div ref={box} className="mt-8 pt-6 border-t border-line">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {/* On the intro these are groundwork for the whole lesson, not extra detail on what was just taught. */}
          <p className="text-[13px] font-semibold text-ink">{intro ? "Get these first" : "Need more context?"}</p>
          <p className="text-[12px] text-ink-muted mt-0.5">
            {intro
              ? "Terms this lesson builds on. Worth understanding before you start. Highlighted words in the text open these too."
              : "Terms used above, explained with an example. Highlighted words in the text open these too."}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Hide context"
          className="w-8 h-8 shrink-0 rounded-full border border-line inline-flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
        >
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" aria-hidden>
            <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="Terms">
        {items.map((x, i) => (
          <button
            key={i}
            type="button"
            role="tab"
            aria-selected={i === at}
            onClick={() => setAt(i)}
            className={`min-h-8 py-1 max-w-full px-3.5 rounded-full border text-[12px] font-medium transition-colors ${
              i === at ? "border-primary/40 bg-tint text-primary" : "border-line text-ink-muted hover:text-ink hover:bg-subtle"
            }`}
          >
            <Inline text={x.term} />
          </button>
        ))}
      </div>
      <div key={at} className={`mt-3 rounded-card border border-line overflow-hidden lesson-rise transition-colors duration-700 ${flash ? "ring-2 ring-primary/20" : ""}`}>
        {/* The term in plain words, then an everyday comparison, then an example. */}
        <div className="px-4 py-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft mb-1">What it means</p>
          <Rich text={item.explain} />
        </div>
        {item.analogy && (
          <div className="flex gap-3 px-4 py-3.5 bg-warning-tint border-y border-warning/20">
            <svg viewBox="0 0 24 24" className="w-4 h-4 mt-[3px] shrink-0 text-warning" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-warning mb-0.5">In real life</p>
              <Rich text={item.analogy} />
            </div>
          </div>
        )}
        {item.code ? (
          <div className={`p-3 ${item.analogy ? "" : "border-t border-line"}`}>
            <p className="px-1 pb-2 text-[11px] font-semibold uppercase tracking-wide text-ink-soft">In code</p>
            <ContextCode code={item.code} />
          </div>
        ) : item.example ? (
          <div className={`px-4 py-3.5 bg-subtle ${item.analogy ? "" : "border-t border-line"}`}>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft mb-1">Example</p>
            <Rich text={item.example} />
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** Left panel: the concept's key takeaways. */
function Takeaways({ extra }: { extra: ConceptExtra }) {
  return (
    <div className="rounded-[22px] border border-line bg-panel p-6">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Remember</p>
      <ul className="mt-3 space-y-3">
        {extra.takeaways.map((t, i) => (
          <li key={i} className="flex gap-3 text-[14px] leading-relaxed text-ink">
            <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
            <span className="min-w-0">
              <Inline text={t} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Right panel: a one-line self-check (tap to reveal) and the common mistake to watch for. */
/** Every lesson opens with "Why should you know this?" — motivation, not a concept to quiz. */
function isIntro(steps: LessonStep[], i: number) {
  return i === 0 && /^why should you know this/i.test(steps[0]?.heading ?? "");
}

/** Intro page, right panel: the concepts the lesson covers; each jumps to its card. */
function LessonOutline({ headings, onPick }: { headings: string[]; onPick: (i: number) => void }) {
  return (
    <div className="rounded-[22px] border border-line bg-panel p-6">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft">What you&apos;ll learn</p>
      <ol className="mt-3 space-y-1">
        {headings.map((h, i) => (
          <li key={i}>
            <button
              type="button"
              onClick={() => onPick(i)}
              className="group w-full flex items-center gap-3 rounded-control -mx-2 px-2 py-2 text-left text-[14px] leading-snug text-ink hover:bg-subtle transition-colors"
            >
              <span className="shrink-0 w-6 h-6 rounded-full bg-tint text-primary text-[11px] font-semibold inline-flex items-center justify-center tabular-nums">
                {i + 1}
              </span>
              <span className="min-w-0 flex-1">{h}</span>
              <span aria-hidden className="text-ink-soft opacity-0 group-hover:opacity-100 transition-opacity">→</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function WatchOut({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <div className="rounded-[22px] border border-warning/30 bg-warning-tint p-6">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-warning">Watch out</p>
      <p className="mt-2.5 text-[14px] leading-relaxed text-ink"><Inline text={text} /></p>
    </div>
  );
}

function QuickCheck({ extra, picks, onPicks }: { extra: ConceptExtra; picks: Record<number, number>; onPicks: (p: Record<number, number>) => void }) {
  const [shown, setShown] = useState(false);
  const watchOut = <WatchOut text={extra.watchOut} />;
  if (extra.checks?.length) {
    return (
      <div className="space-y-3">
        <QuizCheck checks={extra.checks} picks={picks} onPicks={onPicks} />
        {watchOut}
      </div>
    );
  }
  return (
    <div className="space-y-3">
      <div className="rounded-[22px] border border-line bg-panel p-6">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Quick check</p>
        <p className="mt-3 text-[14px] leading-relaxed text-ink font-medium"><Inline text={extra.check.q} /></p>
        {shown && (
          <p className="mt-3 rounded-control bg-success-tint border border-success/25 px-3.5 py-2.5 text-[14px] leading-relaxed text-ink lesson-rise"><Inline text={extra.check.a} /></p>
        )}
        <button
          type="button"
          onClick={() => setShown((s) => !s)}
          aria-expanded={shown}
          className="mt-3 w-full h-9 rounded-full border border-line text-[12px] font-medium text-ink-muted hover:text-ink hover:bg-subtle transition-colors"
        >
          {shown ? "Hide answer" : "Show answer"}
        </button>
      </div>
      {watchOut}
    </div>
  );
}

/**
 * Quick check with several multiple-choice questions, one at a time. Picking an option locks it in
 * and shows the right answer and why, right or wrong; dots and Previous / Next switch questions.
 * Answers are kept for the lesson (this browser session); Try again clears this concept's.
 */
function QuizCheck({
  checks,
  picks,
  onPicks,
}: {
  checks: NonNullable<ConceptExtra["checks"]>;
  /** Kept by LessonSteps so answers survive moving between concepts (and feed the last card). */
  picks: Record<number, number>;
  onPicks: (p: Record<number, number>) => void;
}) {
  // Open on the first unanswered question when coming back to a concept.
  const [at, setAt] = useState(() => {
    const first = checks.findIndex((_, i) => picks[i] === undefined);
    return first === -1 ? checks.length - 1 : first;
  });
  const q = checks[at];
  const picked = picks[at];
  const answered = picked !== undefined;
  const right = answered && picked === q.correct;
  const done = Object.keys(picks).length;
  const score = checks.filter((c, i) => picks[i] === c.correct).length;
  const allDone = done === checks.length;
  const letter = (i: number) => String.fromCharCode(65 + i);

  const pick = (i: number) => {
    if (answered) return;
    onPicks({ ...picks, [at]: i });
  };

  return (
    <div className="rounded-[22px] border border-line bg-panel p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Quick check</p>
        <p className="text-[11px] text-ink-soft tabular-nums">
          {at + 1} / {checks.length}
        </p>
      </div>

      {/* One dot per question: grey until answered, then green / red. */}
      <div className="mt-3 flex gap-1.5" role="tablist" aria-label="Quick check questions">
        {checks.map((c, i) => {
          const p = picks[i];
          const tone = p === undefined ? "bg-ink/15 hover:bg-ink/30" : p === c.correct ? "bg-success" : "bg-danger";
          return (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === at}
              aria-label={`Question ${i + 1}${p === undefined ? "" : p === c.correct ? " (right)" : " (wrong)"}`}
              onClick={() => setAt(i)}
              className={`h-1.5 flex-1 rounded-full transition-all ${tone} ${i === at ? "ring-2 ring-offset-2 ring-offset-panel ring-primary/40" : ""}`}
            />
          );
        })}
      </div>

      <div key={at} className="lesson-rise">
        <p className="mt-4 text-[14px] leading-relaxed text-ink font-medium">
          <Inline text={q.q} />
        </p>

        <div className="mt-3 grid gap-2">
          {q.options.map((opt, i) => {
            const isRight = i === q.correct;
            const isPicked = i === picked;
            let row = "border-line hover:border-primary/40 hover:bg-subtle cursor-pointer";
            let badge = "bg-tint text-primary";
            if (answered) {
              if (isRight) {
                row = "border-success/40 bg-success-tint cursor-default";
                badge = "bg-success text-on-solid";
              } else if (isPicked) {
                row = "border-danger/40 bg-danger-tint cursor-default";
                badge = "bg-danger text-on-solid";
              } else {
                row = "border-line opacity-55 cursor-default";
              }
            }
            return (
              <button
                key={i}
                type="button"
                onClick={() => pick(i)}
                disabled={answered}
                className={`w-full flex items-start gap-2.5 rounded-control border px-3 py-2 text-left text-[13px] leading-snug text-ink transition-colors ${row}`}
              >
                <span className={`shrink-0 w-5 h-5 mt-px rounded-[6px] inline-flex items-center justify-center text-[11px] font-semibold ${badge}`}>
                  {letter(i)}
                </span>
                <span className="min-w-0">
                  <Inline text={opt} />
                </span>
              </button>
            );
          })}
        </div>

        {answered && (
          // role="status": screen readers announce "Right!" / "Not quite" when it appears.
          <div
            role="status"
            className={`mt-3 rounded-control border px-3.5 py-2.5 text-[13px] leading-relaxed text-ink lesson-rise ${
              right ? "border-success/25 bg-success-tint" : "border-danger/25 bg-danger-tint"
            }`}
          >
            <p className={`font-semibold ${right ? "text-success" : "text-danger"}`}>
              {right ? "Right!" : `Not quite — the answer is ${letter(q.correct)}.`}
            </p>
            <p className="mt-1">
              <Inline text={q.why} />
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setAt(at - 1)}
          disabled={at === 0}
          className="h-8 px-3 rounded-full text-[12px] font-medium text-ink-muted hover:text-ink hover:bg-subtle disabled:opacity-0 disabled:pointer-events-none transition-colors"
        >
          ← Previous
        </button>
        {allDone && at === checks.length - 1 ? (
          <span className="flex items-center gap-2">
            <span className={`text-[12px] font-semibold tabular-nums ${score === checks.length ? "text-success" : "text-ink"}`}>
              {score}/{checks.length} right
            </span>
            <button
              type="button"
              onClick={() => {
                onPicks({});
                setAt(0);
              }}
              className="h-8 px-3.5 rounded-full border border-line text-[12px] font-medium text-ink hover:bg-subtle transition-colors"
            >
              Try again
            </button>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setAt(at + 1)}
            disabled={at === checks.length - 1}
            className={`h-8 px-3.5 rounded-full text-[12px] font-medium transition-colors disabled:opacity-0 disabled:pointer-events-none ${
              answered ? "bg-primary text-on-solid hover:bg-primary-hover" : "border border-line text-ink-muted hover:text-ink hover:bg-subtle"
            }`}
          >
            Next →
          </button>
        )}
      </div>
    </div>
  );
}
