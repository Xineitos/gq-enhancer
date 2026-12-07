// Seed format for question pools. These files are loaded into the database once by
// scripts/seed-pools.mjs — after that the database is the source of truth (questions are
// edited in admin, not here). Re-running the seed only inserts questions that don't exist.

export interface SeedQuestion {
  /** Lesson section this question covers */
  section: string;
  difficulty: "easy" | "medium" | "hard";
  question: string;
  code?: string;
  /** Exactly 4 options */
  options: [string, string, string, string];
  /** Index (0–3) of the correct option. Display order is shuffled per test anyway. */
  correct: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface TopicPool {
  kind: "topic";
  /** Subject the topic lives under (path id) */
  subject: string;
  topicSlug: string;
  /** Prefix for permanent question IDs: `${idPrefix}.001` … `${idPrefix}.050` */
  idPrefix: string;
  /** Exactly 50 questions */
  questions: SeedQuestion[];
}
