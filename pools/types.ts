// Seed format for question pools. These files are loaded into the database once by
// scripts/seed-pools.mjs — after that the database is the source of truth (questions are
// edited in admin, not here). Re-running the seed only inserts questions that don't exist.

export interface SeedQuestion {
  /** Lesson section this question covers */
  section: string;
  question: string;
  code?: string;
  /** Exactly 4 options */
  options: [string, string, string, string];
  /** Index (0–3) of the correct option. Display order is shuffled per test anyway. */
  correct: 0 | 1 | 2 | 3;
  explanation: string;
  /** Kept in the file so later ids keep their positions, but not drawn for tests. */
  status?: "retired";
}

export interface TopicPool {
  kind: "topic";
  /** Subject the topic lives under (path id) */
  subject: string;
  topicSlug: string;
  /** Prefix for permanent question IDs: `${idPrefix}.001` … `${idPrefix}.050` */
  idPrefix: string;
  /** Exactly 50 active questions (plus any retired ones) */
  questions: SeedQuestion[];
}

export interface MasterSeedQuestion extends SeedQuestion {
  /** Topic slug the question tests */
  topic: string;
  /** Subject the topic lives under, if different from the path (linked topics) */
  subject?: string;
}

/** Master pool for one skill domain of a path: 120 questions (40 per test × 3 tests). */
export interface MasterPool {
  kind: "master";
  pathId: string;
  /** Domain slug, e.g. "spring-framework" */
  domain: string;
  idPrefix: string;
  questions: MasterSeedQuestion[];
}
