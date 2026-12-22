"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Inline } from "@/components/rich-text";
import { answerReview, type ReviewCard } from "@/lib/lessons/progress";

const letter = (i: number) => String.fromCharCode(65 + i);
const when = (days: number) => (days <= 1 ? "tomorrow" : `in ${days} days`);

/**
 * Daily review: today's due Quick check questions, one at a time. Each answer is marked on the server
 * and rescheduled (right → comes back later, wrong → tomorrow); the "why" and a link back to the
 * concept show either way.
 */
export default function DailyReview({ cards, due, total, ok }: { cards: ReviewCard[]; due: number; total: number; ok: boolean }) {
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();
  const [at, setAt] = useState(0);
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [next, setNext] = useState<Record<number, number>>({});
  const [saving, setSaving] = useState(false);

  if (!ok) {
    return <Empty title="Daily review isn't available yet" text="Your progress can't be saved right now, so there's nothing to review. Check back soon." />;
  }
  if (cards.length === 0) {
    return total === 0 ? (
      <Empty
        title="Nothing to review yet"
        text="Answer the Quick check questions in your lessons. Anything you miss shows up here the same day, and the rest comes back over the following days and weeks."
        link={{ href: "/learning-paths", label: "Go to your learning paths" }}
      />
    ) : (
      <Empty title="All caught up" text="Nothing is due today. Questions come back on their own schedule, so check in again tomorrow." link={{ href: "/dashboard", label: "Back to the dashboard" }} />
    );
  }

  const done = Object.keys(picks).length;
  const right = cards.filter((c, i) => picks[i] === c.correct).length;
  const finished = done === cards.length;
  const card = cards[at];
  const picked = picks[at];
  const answered = picked !== undefined;
  const isRight = answered && picked === card.correct;
  const moreDue = Math.max(0, due - cards.length);

  const pick = async (i: number) => {
    if (answered || saving) return;
    setPicks((p) => ({ ...p, [at]: i }));
    setSaving(true);
    const r = await answerReview(card.lessonKey, card.concept, card.question, i);
    setSaving(false);
    if (r.ok && r.nextInDays != null) setNext((n) => ({ ...n, [at]: r.nextInDays! }));
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
      <section className="min-w-0 rounded-[26px] border border-line bg-panel p-5 sm:p-9">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[12px] font-semibold text-ink-soft tabular-nums">
            {at + 1} / {cards.length}
          </p>
          {card.missed && <span className="rounded-full bg-danger-tint px-2.5 py-0.5 text-[11px] font-semibold text-danger">You missed this one</span>}
        </div>
        <Link href={card.href} className="mt-1 inline-block max-w-full text-[13px] text-ink-muted hover:text-primary transition-colors break-words">
          {card.lessonTitle} · {card.heading}
        </Link>

        <div key={at} className="lesson-rise">
          <p className="mt-4 text-[16px] sm:text-[17px] leading-relaxed font-semibold text-ink [overflow-wrap:anywhere]">
            <Inline text={card.q} />
          </p>
          <div className="mt-5 grid gap-2.5 2xl:grid-cols-2">
            {card.options.map((opt, i) => {
              let row = "border-line hover:border-primary/40 hover:bg-subtle cursor-pointer";
              let badge = "bg-tint text-primary";
              if (answered) {
                if (i === card.correct) {
                  row = "border-success/40 bg-success-tint cursor-default";
                  badge = "bg-success text-on-solid";
                } else if (i === picked) {
                  row = "border-danger/40 bg-danger-tint cursor-default";
                  badge = "bg-danger text-on-solid";
                } else row = "border-line opacity-55 cursor-default";
              }
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => pick(i)}
                  disabled={answered}
                  className={`w-full flex items-start gap-3 rounded-control border px-4 py-3 text-left text-[14px] leading-snug text-ink transition-colors ${row}`}
                >
                  <span className={`shrink-0 w-7 h-7 rounded-[8px] inline-flex items-center justify-center text-[12px] font-semibold ${badge}`}>{letter(i)}</span>
                  <span className="min-w-0 pt-1 [overflow-wrap:anywhere]">
                    <Inline text={opt} />
                  </span>
                </button>
              );
            })}
          </div>

          {answered && (
            // role="status": screen readers announce the result when it appears.
            <div role="status" className={`mt-4 rounded-card border px-4 py-3 text-[14px] leading-relaxed text-ink lesson-rise ${isRight ? "border-success/25 bg-success-tint" : "border-danger/25 bg-danger-tint"}`}>
              <p className={`font-semibold ${isRight ? "text-success" : "text-danger"}`}>
                {isRight ? "Right!" : `Not quite — the answer is ${letter(card.correct)}.`}
                {next[at] != null && <span className="font-normal text-ink-muted"> · Back {when(next[at])}</span>}
              </p>
              <p className="mt-1 [overflow-wrap:anywhere]">
                <Inline text={card.why} />
              </p>
              {!isRight && (
                <Link href={card.href} className="mt-2 inline-block text-[13px] font-semibold text-primary hover:underline">
                  Review this concept →
                </Link>
              )}
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setAt(at - 1)}
            disabled={at === 0}
            className="h-10 px-4 rounded-full text-[13px] font-medium text-ink-muted hover:text-ink hover:bg-subtle disabled:opacity-0 disabled:pointer-events-none transition-colors"
          >
            ← Previous
          </button>
          {at < cards.length - 1 ? (
            <button
              type="button"
              onClick={() => setAt(at + 1)}
              className={`h-10 px-5 rounded-full text-[13px] font-semibold transition-colors ${answered ? "bg-primary text-on-solid hover:bg-primary-hover" : "border border-line text-ink-muted hover:text-ink hover:bg-subtle"}`}
            >
              Next →
            </button>
          ) : finished ? (
            <span className="text-[13px] font-semibold text-ink">Round done — see the summary</span>
          ) : null}
        </div>
      </section>

      <aside className="space-y-3 lg:sticky lg:top-6">
        <div className="rounded-[22px] border border-line bg-panel p-6">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft">Today&apos;s round</p>
          <div className="mt-3 flex gap-1.5" role="tablist" aria-label="Questions">
            {cards.map((c, i) => {
              const p = picks[i];
              const tone = p === undefined ? "bg-ink/15 hover:bg-ink/30" : p === c.correct ? "bg-success" : "bg-danger";
              return (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === at}
                  aria-label={`Question ${i + 1}`}
                  onClick={() => setAt(i)}
                  className={`h-1.5 flex-1 rounded-full transition-all ${tone} ${i === at ? "ring-2 ring-offset-2 ring-offset-panel ring-primary/40" : ""}`}
                />
              );
            })}
          </div>
          <p className="mt-4 text-[28px] font-bold tabular-nums text-ink">
            {right}
            <span className="text-[16px] font-normal text-ink-soft"> / {done} right</span>
          </p>
          <p className="mt-1 text-[13px] text-ink-muted">
            {cards.length} question{cards.length === 1 ? "" : "s"} in this round
            {moreDue > 0 ? ` · ${moreDue} more due` : ""}
          </p>
          {finished && (
            <div className="mt-4 space-y-2">
              <p className="text-[13px] text-ink">
                {right === cards.length ? "Perfect round. These move further out in your schedule." : "Misses come back tomorrow; the rest move further out."}
              </p>
              {moreDue > 0 ? (
                <button
                  type="button"
                  onClick={() => startRefresh(() => router.refresh())}
                  disabled={refreshing}
                  className="w-full h-10 rounded-full bg-primary text-on-solid text-[13px] font-semibold hover:bg-primary-hover disabled:opacity-60 transition-colors"
                >
                  {refreshing ? "Loading…" : "Start the next round"}
                </button>
              ) : (
                <Link href="/dashboard" className="block w-full h-10 leading-10 text-center rounded-full border border-line text-[13px] font-semibold text-ink hover:bg-subtle transition-colors">
                  Done for today
                </Link>
              )}
            </div>
          )}
        </div>
        <div className="rounded-[22px] border border-line bg-panel p-6 text-[13px] leading-relaxed text-ink-muted">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft mb-2">How it works</p>
          Questions you miss in your lessons come back the same day. Each time you get one right it comes back later — in 3, 7, 16, 35, then 90 days — so the things you know stay fresh and the things you don&apos;t get more practice.
        </div>
      </aside>
    </div>
  );
}

function Empty({ title, text, link }: { title: string; text: string; link?: { href: string; label: string } }) {
  return (
    <div className="rounded-[26px] border border-line bg-panel p-6 sm:p-10 text-center">
      <p className="text-xl font-semibold text-ink">{title}</p>
      <p className="mt-2 text-[14px] text-ink-muted max-w-xl mx-auto">{text}</p>
      {link && (
        <Link href={link.href} className="mt-6 inline-flex items-center h-11 px-6 rounded-full bg-primary text-on-solid text-[14px] font-semibold hover:bg-primary-hover transition-colors">
          {link.label}
        </Link>
      )}
    </div>
  );
}
