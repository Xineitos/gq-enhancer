// "Review this" for a test question: the lesson section it covers (pool_questions.section holds the
// section heading) and, when one fits, the "Need more context?" term it is about. The lesson opens
// on that section with the term's explanation open (see app/topics/[subject]/[topic]/page.tsx).

import { getLessonBySlug } from "@/lib/lessons";
import { LESSON_EXTRAS } from "@/lib/lessons/extras";
import { termRegex } from "@/lib/lessons/term-match";
import type { ReviewTarget } from "@/lib/lessons/review-href";

export type { ReviewTarget };

const norm = (s: string) => s.toLowerCase().replace(/[`'"’]/g, "").replace(/[^a-z0-9]+/g, " ").trim();

/**
 * Where to send a student who got this question wrong. `texts` are the question, the correct
 * option and the explanation, in that order (earlier ones count more when choosing a term).
 */
export function reviewTarget(subject: string, slug: string, section: string | null | undefined, texts: (string | null | undefined)[]): ReviewTarget {
  const target: ReviewTarget = { subject, slug };
  const lesson = getLessonBySlug(subject, slug);
  if (!lesson || !section) return target;
  const want = norm(section);
  let step = lesson.sections.findIndex((s) => norm(s.heading) === want);
  // Tolerate small wording drift ("Map, filter and reduce" vs "map, filter & reduce").
  if (step === -1) step = lesson.sections.findIndex((s) => norm(s.heading).startsWith(want) || want.startsWith(norm(s.heading)));
  if (step === -1) return target;
  target.step = step;
  target.heading = lesson.sections[step].heading;

  const items = LESSON_EXTRAS[`${subject}/${slug}`]?.[step]?.context ?? [];
  let best = -1;
  let bestScore = 0;
  items.forEach((item, i) => {
    const re = termRegex(item.term);
    if (!re) return;
    // Question 3, correct answer 2, explanation 1.
    const score = texts.reduce<number>((sum, t, j) => sum + (t && re.test(t) ? 3 - Math.min(j, 2) : 0), 0);
    if (score > bestScore) {
      best = i;
      bestScore = score;
    }
  });
  if (best !== -1) {
    target.term = best;
    target.termName = items[best].term.replace(/`/g, "");
  }
  return target;
}
