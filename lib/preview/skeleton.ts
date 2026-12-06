// Placeholder content for Preview topics. Each topic gets the same shape as a real one
// (lesson sections, 4 practice questions, 3 test variants x 10 questions) so the pages
// can be reviewed before any real content is written. Replace topic by topic.

import { previewTopics } from "@/lib/topics/preview";
import type { Topic } from "@/lib/topics/data";
import type { Lesson } from "@/lib/lessons/types";
import type { PracticeSet } from "@/lib/practice/types";
import type { TestQuestion, TopicTestSet } from "@/lib/tests/types";

const OPTIONS = ["Option A", "Option B", "Option C", "Option D"];

function skeletonLesson(t: Topic): Lesson {
  return {
    slug: t.slug,
    title: t.title,
    sections: [
      {
        heading: "Why should you know this?",
        content: `[Placeholder] Real-world reasons ${t.title} matters. Use case 1: … Use case 2: … Use case 3: …`,
      },
      {
        heading: `What is ${t.title}?`,
        content: "[Placeholder] Core definition and mental model.",
        code: "// placeholder code example",
      },
      {
        heading: "Key concepts",
        content: "[Placeholder] The working-knowledge details a learner needs on the job.",
      },
      {
        heading: "Common traps",
        content: "[Placeholder] Where people lose marks on the GQ for this topic.",
        code: "// placeholder trap example",
      },
    ],
  };
}

function skeletonPractice(t: Topic): PracticeSet {
  return {
    slug: t.slug,
    questions: Array.from({ length: 4 }, (_, i) => ({
      question: `[Placeholder] ${t.title} practice question ${i + 1}`,
      options: OPTIONS,
      correct: i % 4,
      explanation: "[Placeholder] Explanation of the correct answer.",
    })),
  };
}

function skeletonVariant(t: Topic, v: number): TestQuestion[] {
  return Array.from({ length: 10 }, (_, i) => ({
    question: `[Placeholder] ${t.title} — variant ${v + 1}, question ${i + 1}`,
    code: i % 2 === 0 ? "// placeholder code snippet" : undefined,
    options: OPTIONS,
    correct: (i + v) % 4,
    explanation: "[Placeholder] Explanation of the correct answer.",
    reviewSlug: t.slug,
  }));
}

function skeletonTest(t: Topic): TopicTestSet {
  return {
    slug: t.slug,
    variants: [skeletonVariant(t, 0), skeletonVariant(t, 1), skeletonVariant(t, 2)],
  };
}

const bySubject = (subject: string) => previewTopics.filter((t) => t.subject === subject);

export const previewLessons = (subject: string) => bySubject(subject).map(skeletonLesson);
export const previewPractice = (subject: string) => bySubject(subject).map(skeletonPractice);
export const previewTests = (subject: string) => bySubject(subject).map(skeletonTest);
