import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAuthUser } from "@/lib/auth";
import { getDailyReview } from "@/lib/lessons/progress";
import DailyReview from "@/components/daily-review";

export const metadata: Metadata = { title: "Daily review" };


export const dynamic = "force-dynamic";

/** Daily review: Quick check questions due today (spaced repetition, lib/lessons/progress.ts). */
export default async function ReviewPage() {
  const user = await getAuthUser();
  if (!user) redirect("/login");
  const review = await getDailyReview();

  return (
    <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-ink">Daily review</h1>
        <p className="mt-1 text-[14px] text-ink-muted">
          A few questions from your lessons each day — the ones you missed, and the ones it&apos;s time to see again.
        </p>
      </div>
      {/* Keyed by the round's questions, so "Start the next round" begins fresh. */}
      <DailyReview
        key={review.cards.map((c) => `${c.lessonKey}:${c.concept}:${c.question}`).join("|")}
        cards={review.cards}
        due={review.due}
        total={review.total}
        ok={review.ok}
      />
    </div>
  );
}
