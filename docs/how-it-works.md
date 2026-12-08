# Code Prep — How the App Works

## What it's for

Code Prep helps students prepare for **GQ assessments**: the skills assessments used for roles such as Java Engineer, Data Engineer or UI Engineer. Each role is a **learning path**. Students work through short lessons, take topic tests to check they've understood each topic, then take master tests that mix everything in an area, the way the real assessment does.

Admins use the same app to follow each student's progress and manage the question pools that tests are drawn from.

---

## Who uses it

| Role | What they do |
|---|---|
| **Student** | Signs in, picks a learning path, reads lessons, takes topic tests and master tests, and reviews their results on the dashboard and profile. |
| **Admin** | Everything a student can do, plus the **Admin** section: users and their progress, test history, the **Question Bank**, and each student's **Question Pool**. |

Sign-in uses Supabase. Pages for students (dashboard, learning paths, topics, tests, profile) need a signed-in user, and the admin section needs an admin account.

---

## How content is organised

```
Learning path        e.g. Java Engineer
└── Domain           e.g. Spring Framework   ← a master test exists per domain
    └── Area         e.g. Spring MVC & Web
        └── Topic    e.g. Validation         ← lesson + topic test
```

- **Learning paths** follow the GQ skill areas for each role: Java Engineer, Full Stack, Data Engineer, Data Engineer – AWS, .NET, UI Engineer, SDET, SQL Server DBA, Technical Project Manager and Construction & Safe Housing.
- **Areas GQ doesn't test yet** are marked as gaps and have no lesson or test.
- **Shared topics:** some topics are identical across paths. For example, *Async & Promises* is used by Full Stack, UI Engineer and .NET, and the Unix topics are shared by Java Engineer and Full Stack. A shared topic has **one lesson, one question pool and one progress record**, wherever it appears. A student who finishes it on one path has finished it on every path.
- **Original topics:** the app started with standalone JavaScript and React topics. These are now used inside the learning paths as shared topics, or as extra topics in an area (for example *Generators* in UI Engineer).

---

## Lessons

Each topic has a lesson made of short sections, such as "map, filter and reduce" or "Common Traps", with explanations and code examples. The test questions are tagged with the lesson section they cover, and results link back to the lesson so students can review what they missed.

---

## Topic tests

### The question pool

Every topic has a **pool of 50 questions**. A test is **10 questions** drawn from that pool.

### How a test is chosen

1. When a student starts a topic test, the app takes the topic's active pool questions and removes:
   - questions this student has **already been given** in a submitted test, and
   - questions an admin has **blocked** for this student.

   An admin can also add **extra** questions for one student only.
2. From what's left, it picks **10 at random**.
3. The answer options for each question are **shuffled** for this test, so the correct answer isn't always in the same position.
4. The drawn test is **saved straight away**. If the student refreshes, leaves and comes back, or switches devices, they get the same 10 questions with their answers so far, until they submit.

### When questions count as "used"

Questions are only marked as used when a test is **submitted**, and only for that student. Starting a test and walking away uses nothing.

Because each submitted test uses 10 new questions, every student gets **5 different tests per topic** (50 ÷ 10), and never sees a question twice.

Students can see how many tests they have left, e.g. **3 of 5 tests left**, on topic cards and test pages. It's worked out from the questions they haven't been given yet, so it stays correct after an admin reset, unblock or extra question. Master tests show the same, e.g. **2 of 3 tests left**.

### After submitting

- The student sees their score, which questions they got wrong, the correct answers and explanations, and links back to the lesson sections to review.
- The result is saved to their history, dashboard and profile.

### When the pool runs out

After all 5 tests, the topic shows an "every question completed — ask your admin to reset" message. Only an admin can reset a student's pool (one topic or everything). Resets are logged.

---

## Master tests

### What they are

Each **domain** of a learning path has its own master test. Java Engineer, for example, has three: Java, Spring Framework and Unix. A master test mixes questions from every topic in the domain, like the real GQ assessment.

### How a master test is built

- Each master test is **40 questions**, drawn from a separate **master pool of 120 questions** for that domain. Topic test questions are never reused in master tests.
- The 40 questions are **split across the domain's topics** using a fixed share per topic. For example, if a domain has 4 topics, each one gives 10 questions to every master test. When the split isn't even, the extra questions are spread across the domain's areas so no single area is favoured.
- Each topic's part of the master pool holds **exactly 3 tests' worth** of questions (its share × 3).

### How a master test is chosen

Master tests work the same way as topic tests, with these differences:

- **Questions per topic:** for each topic, the app picks that topic's share at random from the master questions the student hasn't been given yet.
- **Attempts:** questions are marked as used on submit, so each student gets **3 different master tests per domain**.
- **Answers:** results show the score, a **score per topic** and review links. Unlike topic tests, master tests don't reveal the correct answer for questions the student got wrong.

### When a master test is available

A master test card appears at the end of each domain on the Learning Paths page. It shows **"Not available yet"** until every topic in the domain has enough master questions for 3 tests.

A path's own topic only counts toward its master tests once it has a lesson (and so a topic test), so master tests never ask about topics students can't study yet. Shared JavaScript and React topics always count. The old fixed JavaScript, React and Combined master tests still exist separately.

---

## Admin tools

### Question Bank (Admin → Question Bank)

The Question Bank shows every pool, organised the same way as the learning paths.

- **Each path:**
  - **Every topic** in each area, including shared ones (labelled *shared*) and extra topics, with a count such as **50/50**. Green means the pool is full and amber means it's still being filled.
  - **Master tests:** each domain's master pool, with a count such as **120/120** and a per-topic breakdown.
- **Selecting a topic** lists its questions, filterable by status (active, draft, retired) and lesson section.
- **Shared topics** say which paths use them. Editing a shared pool changes it for every path.
- **Edit pool** lets an admin create and edit questions and move them in and out of the pool.
  - **Staged edits:** changes don't go live until *Submit changes*.
  - **Checks on submit:** submit is blocked if a check fails. Examples: the pool has fewer than 50 questions or isn't a multiple of 10, a question is incomplete, or there's a duplicate.
  - **Edit log:** every edit is logged with who made it, when, and the before and after.
  - **Removed questions** are kept in the bank as draft or retired, not deleted.
  - **Replacement rule:** when a question is replaced, students who'd already had the old question count as having had the new one, so everyone's remaining tests stay whole.
- **Master pools** are view-only for now.

### Student Question Pool (Admin → Users → student → Question Pool)

The same layout as the Question Bank, for one student:

- **Each topic** shows how many pool questions this student has used, e.g. **20/50 taken**. Each master test shows the same, e.g. **40/120 taken**.
- **Green titles** mark topics and master tests the student has completed at least one test on, whether an old test or a pool test.
- **Opening a topic** shows its questions, with the ones the student has already had greyed out. The admin can **unblock** a used question, **block** a question for this student only, or **add extra** questions for this student.
- **Opening a master test** shows how many of the 3 tests the student has used.

---

## Moving from the old fixed tests

Before the pools existed, each original JavaScript and React topic had **three fixed sets of 10 questions**. When those topics moved to pools:

- The **original 30 questions were kept** in each pool, with new questions added to reach 50.
- Students' **scores and history were kept** unchanged.
- **No repeats:** the old tests recorded which set a student took, so those questions were marked as used for that student, and their next tests only draw questions they haven't seen. A few very old results didn't record the set; those students keep their score but may see some of the same questions again.

---

## Technical reference (for developers)

### Stack

- **Next.js 16** (App Router) with React and Tailwind CSS.
- **Supabase:** Postgres database, authentication and row-level security.
- `proxy.ts` handles session refresh and redirects for protected routes.

### Where things live

| Path | What it holds |
|---|---|
| `lib/paths/data.ts` | Learning paths, domains, areas, topics, and GQ gaps (`GAP_AREAS`) |
| `lib/paths/links.ts` | Shared topics (`TOPIC_LINKS`) and extra topics per area (`AREA_EXTRAS`) |
| `lib/lessons/` | Lesson content (original JS/React plus each path) |
| `lib/pools/engine.ts` | Pure test logic: available questions, random draw, option shuffle, grading |
| `lib/pools/actions.ts` | Server actions: start, save and submit topic and master tests |
| `lib/pools/master.ts` | Master test specs and per-topic shares (`MASTER_TEST_SIZE = 40`, `MASTER_ATTEMPTS = 3`) |
| `lib/pools/path-topics.ts` | Lists every topic of a path (own, shared, extras) for the admin pages |
| `lib/pools/admin-actions.ts` | Admin pool edits, per-student overrides and resets |
| `pools/<subject>/*.ts` | Seed files for every pool (topic and master) |
| `scripts/seed-pools.mjs` | Validates and seeds pool files into the database |
| `scripts/backfill-legacy-history.mjs` | One-off: carries old fixed-test progress into the pools |

### Database tables (pools)

| Table | Purpose |
|---|---|
| `pool_questions` | Every question. `kind` is `topic` or `master`; `status` is `draft`, `active` or `retired`. Correct answers never reach the browser before submit. |
| `topic_test_sessions` | A drawn test in progress: question ids, shuffled option order, answers so far. |
| `user_question_history` | Which questions each student has been given (written on submit). This is what makes the pool shrink per student. |
| `user_question_overrides` | Per-student `block` or `extra` questions. |
| `pool_resets` / `pool_question_edits` | Audit logs for resets and edits. |
| `topic_test_results` / `master_test_results` | Scores and answers for every submitted test. |
| `pool_question_counts` (view) | Pool sizes for the admin pages, computed in the database. |

Master tests reuse the session and history tables: the subject is the path id and the topic is `master:<domain>`. Results are stored with `test_key = "<path>:<domain>"`.

### Pool files and seeding

- **One file per pool** in `pools/`. A topic pool has exactly 50 active questions. A master pool has 120, and each topic's count must be a multiple of 3.
- **Retired questions** can stay in a file, marked `status: "retired"`, so question ids keep their positions.
- **Question ids** are permanent: `<idPrefix>.<number>`, e.g. `je.mvc.017`.
- `npm run pools:check` validates every file. `npm run pools:seed` inserts new questions only; it never overwrites questions already in the database.
- After seeding, **the database is the source of truth**: edit questions in the admin Question Bank, not in the files.

### Migrations

These run in order in Supabase (`supabase/migrations/`):

- `010` adds the question pools.
- `011` drops question difficulty.
- `012` adds per-domain master tests.
- `013` adds the pool counts view.
