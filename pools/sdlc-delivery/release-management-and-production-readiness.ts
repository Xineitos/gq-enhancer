import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "release-management-and-production-readiness",
  "idPrefix": "sdlc.release",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "What makes a release 'boring' in a good way?",
      "options": ["Skipping slow tests to ship sooner", "Releasing at night when traffic is low", "Good release management: predictable, reversible", "Turning monitoring off during the release"],
      "correct": 2,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A broken feature is switched off in seconds without redeploying. What made that possible?",
      "options": [
        "A feature flag",
        "A changelog",
        "An ERD",
        "A README"
      ],
      "correct": 0,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "A smoke test catches a broken login right after deployment. Why is that valuable?",
      "options": ["It's caught at once, before many users hit it", "It isn't valuable — UAT would catch it anyway", "It delays the release for no real benefit", "It replaces the need for UAT entirely"],
      "correct": 0,
      "explanation": "Use case 3."
    },
    {
      "section": "CI/CD and quality gates",
      "question": "What does continuous integration do?",
      "options": ["Deploys the app once or twice a year", "Writes documentation for each change", "Designs the user interface for changes", "Builds and tests every change automatically"],
      "correct": 3,
      "explanation": "CI."
    },
    {
      "section": "CI/CD and quality gates",
      "question": "What does continuous delivery do?",
      "options": ["Keeps it releasable and automates deploys", "Deletes old releases automatically", "Skips testing to deploy faster", "Removes the need for monitoring"],
      "correct": 0,
      "explanation": "CD."
    },
    {
      "section": "CI/CD and quality gates",
      "question": "What does a quality gate do?",
      "options": ["Speeds releases up regardless of checks", "Approves every build automatically", "Writes code to fix failing checks", "Stops a release if tests or scans fail"],
      "correct": 3,
      "explanation": "Gate."
    },
    {
      "section": "CI/CD and quality gates",
      "question": "A security scan finds a critical vulnerability. What should the quality gate do?",
      "options": [
        "Let it through",
        "Delete the scan",
        "Block the release",
        "Ignore it"
      ],
      "correct": 2,
      "explanation": "Gate."
    },
    {
      "section": "CI/CD and quality gates",
      "question": "Which checks commonly feed quality gates?",
      "options": ["Tests and security scans", "Team morale surveys", "Code font choices", "Number of meetings held"],
      "correct": 0,
      "explanation": "Inputs."
    },
    {
      "section": "Release strategies and feature flags",
      "question": "What is a big bang release?",
      "options": [
        "Releasing to a small group first",
        "Running two versions side by side",
        "Never releasing",
        "Releasing to everyone at once"
      ],
      "correct": 3,
      "explanation": "Big bang."
    },
    {
      "section": "Release strategies and feature flags",
      "question": "What is a blue-green release?",
      "options": ["Releasing to everyone at once", "Releasing to 1% of users first", "Theming the UI in blue and green", "Old and new side by side; switch traffic"],
      "correct": 3,
      "explanation": "Blue-green."
    },
    {
      "section": "Release strategies and feature flags",
      "question": "What is a canary release?",
      "options": ["To a small share of users first, then wider", "To every user at the same moment", "Running two complete environments side by side", "Holding it back until a major version"],
      "correct": 0,
      "explanation": "Canary."
    },
    {
      "section": "Release strategies and feature flags",
      "question": "What is a feature flag?",
      "options": ["A config value read at app startup", "A label used for bugs in the tracker", "A Git tag pinned to the release commit", "Code deployed off, switched on separately"],
      "correct": 3,
      "explanation": "Feature flag."
    },
    {
      "section": "Release strategies and feature flags",
      "question": "A new checkout goes to 5% of users, then 25%, then 100%. Which strategy?",
      "options": [
        "Big bang",
        "Canary",
        "Blue-green",
        "Rollback"
      ],
      "correct": 1,
      "explanation": "Canary."
    },
    {
      "section": "Release strategies and feature flags",
      "question": "Traffic switches from the old environment to an identical new one in one move. Which strategy?",
      "options": [
        "Canary",
        "Blue-green",
        "Big bang",
        "Feature flag only"
      ],
      "correct": 1,
      "explanation": "Blue-green."
    },
    {
      "section": "Release strategies and feature flags",
      "question": "Which strategy has the highest risk if something goes wrong?",
      "options": [
        "Canary",
        "Blue-green",
        "Feature flags",
        "Big bang"
      ],
      "correct": 3,
      "explanation": "Risk."
    },
    {
      "section": "Release strategies and feature flags",
      "question": "Deployment vs release with feature flags: what's the difference?",
      "options": ["They always happen at the same moment", "Code can be deployed but kept off until released", "Flags prevent the code being deployed at all", "Flags delete code that isn't switched on"],
      "correct": 1,
      "explanation": "Separation."
    },
    {
      "section": "Migrations and configuration",
      "question": "What do database migrations do?",
      "options": ["Copy data between production servers nightly", "Delete the old databases once a release ships", "Change the schema in a controlled, versioned way", "Tune indexes automatically based on query load"],
      "correct": 2,
      "explanation": "Migrations."
    },
    {
      "section": "Migrations and configuration",
      "question": "What should migrations be where possible?",
      "options": [
        "Irreversible",
        "Backward compatible",
        "Untested",
        "Manual only"
      ],
      "correct": 1,
      "explanation": "Compatibility."
    },
    {
      "section": "Migrations and configuration",
      "question": "Why make a migration backward compatible?",
      "options": ["To make the migration run slower", "CSS requires backward compatibility", "There's no real reason to bother", "So the old version still runs on rollback"],
      "correct": 3,
      "explanation": "Rollback safety."
    },
    {
      "section": "Migrations and configuration",
      "question": "How should secrets be handled in environment configuration?",
      "options": [
        "Committed to Git",
        "Posted in chat",
        "Managed securely",
        "Printed in logs"
      ],
      "correct": 2,
      "explanation": "Secrets."
    },
    {
      "section": "Migrations and configuration",
      "question": "The release points production at the staging database by mistake. What failed?",
      "options": ["The unit tests for the booking code", "Environment configuration", "The smoke tests after deploy", "The release notes for the build"],
      "correct": 1,
      "explanation": "Config."
    },
    {
      "section": "Rollback and smoke testing",
      "question": "What does a rollback strategy define?",
      "options": ["How to add new features safely", "How to hire for the release team", "How to write the release notes", "How to get back to the last good version"],
      "correct": 3,
      "explanation": "Rollback."
    },
    {
      "section": "Rollback and smoke testing",
      "question": "Should the rollback strategy be rehearsed?",
      "options": [
        "Yes",
        "No",
        "Only after an outage",
        "Only in production"
      ],
      "correct": 0,
      "explanation": "Rehearse."
    },
    {
      "section": "Rollback and smoke testing",
      "question": "What do smoke tests check?",
      "options": ["Every edge case in the system", "Accessibility of each page only", "Critical paths right after deploy", "The documentation for the release"],
      "correct": 2,
      "explanation": "Smoke."
    },
    {
      "section": "Rollback and smoke testing",
      "question": "A failed migration has a tested rollback plan. What does that allow?",
      "options": ["Recovering fast to the last working state", "Ignoring the failure until next release", "Deleting the data that failed to migrate", "Nothing — rollbacks don't help migrations"],
      "correct": 0,
      "explanation": "Use case 2."
    },
    {
      "section": "Rollback and smoke testing",
      "question": "When do smoke tests run?",
      "options": [
        "A month later",
        "Before any code is written",
        "Immediately after deployment",
        "Never"
      ],
      "correct": 2,
      "explanation": "Timing."
    },
    {
      "section": "Operating the release",
      "question": "What does production monitoring watch?",
      "options": ["CPU and memory on developer laptops", "Code review turnaround and lead time", "Sprint velocity per team over time", "Errors, performance, business metrics"],
      "correct": 3,
      "explanation": "Monitoring."
    },
    {
      "section": "Operating the release",
      "question": "What does incident management define?",
      "options": ["How new features are designed and scoped", "How problems are reported, handled, communicated", "How documentation is formatted and stored", "How the support team is hired and trained"],
      "correct": 1,
      "explanation": "Incidents."
    },
    {
      "section": "Operating the release",
      "question": "What is operational handover?",
      "options": ["Handing out feature flags", "Giving support what they need to run it", "Decommissioning the old servers", "Writing the launch announcement"],
      "correct": 1,
      "explanation": "Handover."
    },
    {
      "section": "Operating the release",
      "question": "Bookings per hour drop to zero after a release. Which practice spots this?",
      "options": ["Monitoring key business metrics", "Unit testing the booking code", "Reviewing the README", "Writing ADRs"],
      "correct": 0,
      "explanation": "Business metrics."
    },
    {
      "section": "Practical: a controlled release",
      "question": "What does the release practical include?",
      "options": ["Prepare, validate and execute a release, then simulate rollback", "Write the feature code, then demo it to the business sponsor", "Write a README and release notes for the new version", "Discuss release approaches, without deploying anything"],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Practical: a controlled release",
      "question": "Where is the practical release executed?",
      "options": [
        "In a controlled environment",
        "In real production with customers",
        "Nowhere",
        "On paper only"
      ],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "CI/CD and quality gates",
      "question": "Why build and test every change automatically?",
      "options": ["To slow developers down on purpose", "Problems surface early; it stays releasable", "It's only decoration for the pipeline", "It's never really useful in practice"],
      "correct": 1,
      "explanation": "CI value."
    },
    {
      "section": "Release strategies and feature flags",
      "question": "Why use a canary release?",
      "options": ["Problems hit only a few users before rollout", "It's faster for every user at once", "It lets the team skip testing", "It removes old code automatically"],
      "correct": 0,
      "explanation": "Limited blast radius."
    },
    {
      "section": "Migrations and configuration",
      "question": "A migration drops a column the old version still reads. What's the risk?",
      "options": ["None — old versions ignore columns", "Queries become faster after rollback", "Security improves with fewer columns", "Rollback breaks — the old version can't run"],
      "correct": 3,
      "explanation": "Compatibility."
    },
    {
      "section": "Rollback and smoke testing",
      "question": "Why not run the full regression suite as a smoke test right after deploy?",
      "options": ["Full suites aren't allowed in production", "Smoke tests are actually slower", "There's no real reason not to", "Smoke tests should be quick critical-path checks"],
      "correct": 3,
      "explanation": "Speed."
    },
    {
      "section": "Operating the release",
      "question": "An incident occurs. What should incident management make clear?",
      "options": ["Who caused it and how they'll be held accountable", "Who handles it, how it's communicated, resolved", "Nothing formal — engineers just fix it quickly", "How the fix will be marketed to customers"],
      "correct": 1,
      "explanation": "Process."
    },
    {
      "section": "CI/CD and quality gates",
      "question": "CI vs CD: which keeps software always releasable and automates deployment?",
      "options": [
        "Continuous delivery",
        "Continuous integration",
        "Neither",
        "Code review"
      ],
      "correct": 0,
      "explanation": "CD."
    },
    {
      "section": "Release strategies and feature flags",
      "question": "Which release strategy lets you switch back instantly by moving traffic to the old environment?",
      "options": [
        "Big bang",
        "Blue-green",
        "Canary only",
        "None"
      ],
      "correct": 1,
      "explanation": "Instant switch."
    },
    {
      "section": "Operating the release",
      "question": "Why include business metrics in production monitoring, not just errors?",
      "options": ["Some failures throw no errors but halt the business", "Business metrics are decoration for executives", "Error tracking already covers every failure", "There's no real reason to include them"],
      "correct": 0,
      "explanation": "Silent failures."
    },
    {
      "section": "Migrations and configuration",
      "question": "Which release item changes the database schema?",
      "options": [
        "A feature flag",
        "A smoke test",
        "Release notes",
        "A database migration"
      ],
      "correct": 3,
      "explanation": "Migration."
    },
    {
      "section": "Rollback and smoke testing",
      "question": "What should happen if smoke tests fail after deployment?",
      "options": ["Ignore them if unit tests passed", "Wait a week to see if it recovers", "Roll back or fix immediately", "Delete the failing tests"],
      "correct": 2,
      "explanation": "Response."
    },
    {
      "section": "Practical: a controlled release",
      "question": "Why simulate a rollback in the practical?",
      "options": ["To prove the rollback works before it's needed", "To give the team a fun practice exercise", "It isn't really useful outside of production", "To clear out test data between the runs"],
      "correct": 0,
      "explanation": "Rehearsal."
    },
    {
      "section": "Operating the release",
      "question": "Who receives the operational handover?",
      "options": ["Customers", "Competitors", "No one", "Support/operations"],
      "correct": 3,
      "explanation": "Support."
    },
    {
      "section": "CI/CD and quality gates",
      "question": "A failing unit test should do what to the pipeline?",
      "options": ["Be ignored if others pass", "Fail the pipeline; stop release", "Be deleted to unblock it", "Pass the build anyway"],
      "correct": 1,
      "explanation": "Gate."
    },
    {
      "section": "Release strategies and feature flags",
      "question": "Name the four release approaches in the lesson.",
      "options": ["Unit, integration, system, UAT", "Logs, metrics, traces, alerts", "Waterfall, agile, iterative, kanban", "Big bang, blue-green, canary, flags"],
      "correct": 3,
      "explanation": "Four approaches."
    },
    {
      "section": "Migrations and configuration",
      "question": "Why must environment configuration be consistent for the target environment?",
      "options": ["It doesn't matter if the code is correct", "The code fixes bad config automatically", "Wrong settings break releases despite good code", "Config only affects logging, not behaviour"],
      "correct": 2,
      "explanation": "Config."
    },
    {
      "section": "Operating the release",
      "question": "Name the three things the lesson lists for operating a release.",
      "options": ["Production monitoring, incident management, operational handover", "Unit tests, static analysis and automated code formatting checks", "ERDs, ADRs and the software requirements specification document", "Big bang, canary, blue-green and feature-flag deployments"],
      "correct": 0,
      "explanation": "Operate."
    },
    {
      "section": "Rollback and smoke testing",
      "question": "Which is a good smoke test for a booking app?",
      "options": [
        "Test every edge case of every form",
        "Check the footer font",
        "Log in and create a booking",
        "Run a 2-hour load test"
      ],
      "correct": 2,
      "explanation": "Critical path."
    },
    {
      "section": "Why should you know this?",
      "question": "A failed database migration needs undoing. What should already exist?",
      "options": [
        "A new logo",
        "A marketing email",
        "Nothing",
        "A tested rollback plan"
      ],
      "correct": 3,
      "explanation": "Use case 2."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which of the lesson's use cases does this timeline show?","options":["A feature flag turning off a broken feature in seconds","A tested rollback plan for a failed database migration","A smoke test catching a broken login after deployment","A canary release widening from 5% to all of the users"],"correct":0,"explanation":"Use case 1: a feature flag lets you turn off a broken feature in seconds without redeploying.","code":"14:02  redesigned search released behind flag \"search-v2\" (on)\n14:09  errors spike on the search page\n14:10  flag \"search-v2\" switched off\n14:10  errors back to normal\n14:30  no redeploy was needed"},
    {"section":"Why should you know this?","question":"What does the lesson mean by making a release \"reversible\"?","options":["It can be released again on a later date instead","Its steps can be run in the reverse order later","It can be undone quickly if something goes wrong","It can be reviewed by QA after it has gone live"],"correct":2,"explanation":"Good release management makes a release boring and reversible: you can get back to a working state quickly."},
    {"section":"Why should you know this?","question":"Migration 0042 fails in production. Which use case is this, and what helps?","options":["Use case 1: switching a feature flag off fixes it","Use case 2: the tested rollback plan restores v5.9","Use case 3: a smoke test repairs the migration","None: a database migration cannot be undone"],"correct":1,"explanation":"Use case 2: a failed database migration has a tested rollback plan, here rehearsed on staging.","code":"Release 6.0 plan\n  Step 1: run migration 0042 (split name into first/last)\n  Step 2: deploy app v6.0\n  Rollback: run 0042_down, redeploy v5.9\n  Rollback rehearsed on staging: 2 June, took 6 min"},
    {"section":"Why should you know this?","question":"Which statement about good release management is FALSE?","options":["It aims to make every release boring","It aims to make every release reversible","It plans how to undo a bad release","It makes each release large and dramatic"],"correct":3,"explanation":"Good release management makes releases boring and reversible, not dramatic."},
    {"section":"CI/CD and quality gates","question":"What should the quality gate do with this pipeline?","options":["Let it through, as the scan is clean","Let it through, as only one test failed","Stop the release, because a test failed","Deploy it, then rerun the failed test"],"correct":2,"explanation":"Quality gates stop a release if checks such as tests or security scans fail; one failing test is a failed check.","code":"Pipeline #512 (commit a1f3)\n  build              passed\n  unit tests         312 passed, 1 failed\n  security scan      0 critical findings\n  quality gate       ?\n  deploy to prod     waiting"},
    {"section":"CI/CD and quality gates","question":"Which statement about these two teams is accurate?","options":["B has CI; neither team has automated deploys","A has CI, and B has CD with automated deploys","Both have CI and automated deploys already","B has full CD because main is always green"],"correct":0,"explanation":"CI builds and tests every change automatically (team B); continuous delivery also automates deployment, which neither team does.","code":"Team A: merges to main once a month, builds by hand\nTeam B: every push is built and tested automatically\nTeam A: release week spent fixing merge conflicts\nTeam B: main branch always green and ready to ship\nBoth:   deploy by copying files to the server by hand"},
    {"section":"CI/CD and quality gates","question":"What does continuous delivery add on top of continuous integration?","options":["Building and testing every change automatically","Writing release notes at the end of each sprint","Running UAT sessions with the business users","Always-releasable software with automated deployment"],"correct":3,"explanation":"CI builds and tests every change; continuous delivery keeps software always releasable and automates deployment."},
    {"section":"CI/CD and quality gates","question":"Does build #77 pass this quality gate?","options":["Yes: the tests pass and coverage is above 80%","No: the security scan found a critical issue","No: coverage would need to be at least 90%","Yes: quality gates only look at unit tests"],"correct":1,"explanation":"A quality gate stops the release if any check fails, including a security scan.","code":"quality_gate:\n  unit_tests: must_pass\n  coverage_min: 80%\n  security_scan: no_critical\nbuild_77: tests pass, coverage 83%, scan found 1 critical"},
    {"section":"CI/CD and quality gates","question":"A team turns off its failing security scan to \"unblock the release\". What does this undermine?","options":["The quality gate's job of stopping unsafe releases","The build step of continuous integration","The on/off switch of the feature flags","The rehearsal of the rollback plan"],"correct":0,"explanation":"Quality gates exist to stop a release if checks such as security scans fail; switching the check off defeats that."},
    {"section":"CI/CD and quality gates","question":"Which benefit of continuous integration does this show?","options":["Releases happen only once at the end of a quarter","Every build is deployed straight to every user","Problems are found minutes after each change","Tests are skipped whenever the build succeeds"],"correct":2,"explanation":"Continuous integration builds and tests every change automatically, so problems surface right away.","code":"09:00  developer pushes commit c71\n09:01  CI: build ok, 2 tests fail\n09:01  developer notified\n09:20  developer pushes fix c72\n09:21  CI: build ok, all tests pass"},
    {"section":"Release strategies and feature flags","question":"On Tuesday at 20%, errors spike. Compared with a big bang release, what is the impact?","options":["All users see it, just as with big bang","Only about 20% of users see the problem","No users: canary users are test accounts","Only staff accounts see the new page"],"correct":1,"explanation":"A canary release goes to a small share of users first, so a problem affects only that share; big bang releases to everyone at once.","code":"Mon  redesigned pricing page released to 2% of users\nTue  error rate normal; widened to 20%\nWed  error rate normal; widened to 60%\nThu  all users\nEveryone else keeps the old pricing page"},
    {"section":"Release strategies and feature flags","question":"What is the quickest recovery here?","options":["Rebuild v4.1 from source and redeploy","Widen green to more users step by step","Delete blue so nobody uses old code","Switch traffic back to blue (v4.1)"],"correct":3,"explanation":"Blue-green runs the new version alongside the old and switches traffic, so switching back to blue is the fast way out.","code":"blue   (v4.1)  live, receiving 100% of traffic\ngreen  (v4.2)  deployed, smoke tested, idle\n14:00  router switched: green receives 100%\n14:05  checkout errors rise on green\nblue still running v4.1, untouched"},
    {"section":"Release strategies and feature flags","question":"Why don't customers see the fast checkout?","options":["v9.0 has not been deployed to production yet","The checkout code was removed by a rollback","The flag is on for staff only, not for customers","A canary limits it to 2% of the customers"],"correct":2,"explanation":"Feature flags deploy code switched off and turn it on separately for some or all users; here it is on only for staff.","code":"flag: fast-checkout\n  code deployed in: v9.0 (live since Monday)\n  turned on for: staff group only\n  turned on for customers: no\ncustomer report: \"I don't see the fast checkout\""},
    {"section":"Release strategies and feature flags","question":"Which statement about release strategies is FALSE?","options":["Blue-green sends a small share of users first","Canary starts small and then widens the share","Big bang releases to everyone at the same time","Feature flags can turn code on for some users"],"correct":0,"explanation":"Blue-green runs old and new side by side and switches traffic; sending a small share first is canary."},
    {"section":"Release strategies and feature flags","question":"The code is already deployed and should appear only for 3 pilot customers. Which approach fits best?","options":["A big bang release to all the customers","A blue-green switch of all the traffic","A database migration for the pilots","A feature flag turned on for those users"],"correct":3,"explanation":"Feature flags let deployed code be switched on separately for some or all users."},
    {"section":"Release strategies and feature flags","question":"Match each description to its release approach.","options":["A canary, B big bang, C feature flag, D blue-green","A blue-green, B big bang, C feature flag, D canary","A blue-green, B canary, C feature flag, D big bang","A feature flag, B big bang, C blue-green, D canary"],"correct":1,"explanation":"Blue-green switches traffic, big bang goes to everyone, flags turn deployed code on separately, canary widens from a small share.","code":"Release approaches described by the team:\nA. Two environments run; traffic moved in one switch\nB. Everyone gets the latest version at the same moment\nC. Code is live but off until turned on per user group\nD. 5% of users first, then 25%, then everyone"},
    {"section":"Release strategies and feature flags","question":"What is the main risk in this release plan?","options":["Any defect hits all 2M users with no quick way back","Only a small share of users get to try the new app","The old and new apps run side by side for too long","Too many users stay on the old version for months"],"correct":0,"explanation":"A big bang release goes to everyone at once; with no rollback or flags, a defect affects every user and can't quickly be reversed.","code":"Release plan: rebuilt banking app\n  Strategy:       all 2M users moved at 09:00 Monday\n  Old app:        switched off at 09:00\n  Rollback:       none planned\n  Feature flags:  none"},
    {"section":"Migrations and configuration","question":"Which approach keeps this migration backward compatible during the rollout?","options":["Rename phone now, and restart v6.9 later","Drop phone, and let v6.9 read mobile instead","Add mobile, and keep phone until v6.9 is gone","Rename it by hand, outside the migration"],"correct":2,"explanation":"Migrations should be backward compatible where possible, so the old version keeps working while both run.","code":"Migration 0031 (ships with release 7.0)\n  rename column customer.phone to customer.mobile\nDuring the rollout:\n  v6.9 instances still read customer.phone\n  v7.0 instances read customer.mobile"},
    {"section":"Migrations and configuration","question":"Which principle does the DBA's hotfix break?","options":["Migrations should never add any new columns","Schema changes should be controlled and versioned","Pending migrations should be deleted at once","Every migration needs its own feature flag"],"correct":1,"explanation":"Database migrations change the schema in a controlled, versioned way; a hand-made change has no version or record.","code":"migrations/\n  0040_add_orders_table       applied\n  0041_add_status_column      applied\n  0042_add_index_on_status    pending\nhotfix by DBA: a column added by hand in prod, no file"},
    {"section":"Migrations and configuration","question":"Which statement about this production configuration is correct?","options":["It is fine, as every value is set to something","Only LOG_LEVEL is wrong for a production system","Only the password is a problem in this config","It points at staging and holds a secret in the repo"],"correct":3,"explanation":"Configuration must be correct for the target environment (not staging or sandbox), and secrets must be managed securely.","code":"target: production\n  DB_HOST=staging-db.internal\n  PAYMENT_URL=https://sandbox.pay.example.com\n  LOG_LEVEL=info\n  DB_PASSWORD=Summer2026!   (committed to the repo)"},
    {"section":"Migrations and configuration","question":"How does the lesson say secrets in environment configuration should be handled?","options":["They should be shared in team chat","They should be hard-coded in the app","They should be managed securely","They should be printed in the logs"],"correct":2,"explanation":"Environment configuration must be correct and consistent, with secrets managed securely."},
    {"section":"Migrations and configuration","question":"During a blue-green switch, both versions share one database. Why does migration backward compatibility matter?","options":["The old version must still work on the new schema","The new version can then skip all of its tests","It lets the database run without any backups","It removes the need for any rollback plan"],"correct":0,"explanation":"While old and new run side by side, a backward-compatible migration keeps the old version working."},
    {"section":"Migrations and configuration","question":"Which item looks wrong for the target environment?","options":["Reading PAYMENTS_KEY from a secrets vault","FEATURE_X being on in both environments","Using api.example.com as the base URL","The production timeout of 500s, unlike staging"],"correct":3,"explanation":"Configuration must be correct and consistent; the production timeout is out of line with staging, while vault secrets are the secure choice.","code":"Release 3.2 environment config\n  staging:     FEATURE_X=on   API_TIMEOUT=5s\n  production:  FEATURE_X=on   API_TIMEOUT=500s\n  production:  PAYMENTS_KEY read from the secrets vault\n  production:  API_BASE=https://api.example.com"},
    {"section":"Rollback and smoke testing","question":"What should happen next?","options":["Carry on, as two of the three tests passed","Roll back or fix at once, before users hit it","Wait for users to report the login problem","Re-run only the tests that already passed"],"correct":1,"explanation":"Smoke tests check critical functionality straight after deployment; a broken login calls for an immediate rollback or fix.","code":"Deploy v8.3 to production      14:00\nSmoke tests                    14:02\n  home page loads              pass\n  log in as a test user        FAIL (500 error)\n  search products              pass"},
    {"section":"Rollback and smoke testing","question":"What is the main weakness of this rollback plan?","options":["It is vague and has never been rehearsed","It returns to the previous working version","It was written down before the release","It is included in the release plan"],"correct":0,"explanation":"A rollback strategy should define how to return to the previous version quickly, and it should be rehearsed.","code":"Rollback plan: release 11\n  Steps:            \"restore the previous version\"\n  Owner:            not assigned\n  Last rehearsed:   never\n  Estimated time:   unknown"},
    {"section":"Rollback and smoke testing","question":"Which two items do not belong in this smoke test list?","options":["1 and 2: logging in is not a critical function","2 and 3: orders are only tested during UAT","4 and 5: one is too slow, one is not critical","3 and 4: smoke tests must never place orders"],"correct":2,"explanation":"Smoke tests quickly check critical functionality straight after deployment, so slow suites and trivial checks don't belong.","code":"Proposed smoke tests after deploy (budget: 5 minutes)\n  1. log in as a test user\n  2. search for a product\n  3. place a test order\n  4. full regression suite (2 hours)\n  5. check the footer copyright year"},
    {"section":"Rollback and smoke testing","question":"What two qualities does the lesson want in a rollback strategy?","options":["Slow and careful, and run only by the software vendor","Quick to restore the last working version, and rehearsed","Used only after a full day of root-cause investigation","Written up after the incident has already happened"],"correct":1,"explanation":"A rollback strategy defines how to return to the previous working version quickly, and it should be rehearsed."},
    {"section":"Rollback and smoke testing","question":"What would most likely have shortened this outage?","options":["Running the smoke tests a day later instead","Removing smoke tests from the release plan","Deploying v5.0 to every user at the same time","Rehearsing the rollback before the release"],"correct":3,"explanation":"The rollback failed because it had a missing step; a rehearsed rollback would have been quick and proven.","code":"10:00  deploy v5.0\n10:03  smoke tests: all pass\n10:20  rollback triggered (payments failing)\n10:21  rollback script missing a step, fails\n11:45  v4.9 restored by hand"},
    {"section":"Rollback and smoke testing","question":"Smoke tests pass straight after a deploy. What does that tell you?","options":["Every edge case in the release is proven to work","No rollback plan will be needed for this release","The critical functions work right after deploying","Production monitoring can now be switched off"],"correct":2,"explanation":"Smoke tests check critical functionality straight after deployment; they don't cover everything, so monitoring and rollback still matter."},
    {"section":"Operating the release","question":"What does this monitoring show after the release?","options":["A business metric dropped though errors look normal","Everything is normal, so no action is needed now","Latency is the main problem after this release","CPU is far too high and the app needs scaling"],"correct":0,"explanation":"Production monitoring watches errors, performance and key business metrics; orders collapsed even though technical metrics look fine.","code":"After release at 14:00\n  error rate        0.3%    (normal)\n  p95 latency       350 ms  (normal)\n  orders per hour   1,200 -> 40\n  CPU               45%     (normal)"},
    {"section":"Operating the release","question":"Which part of incident management was missing?","options":["Reporting the problem","Handling the problem","Monitoring for errors","Communicating the problem"],"correct":3,"explanation":"Incident management defines how problems are reported, handled and communicated; nobody was told.","code":"Incident #88: card payments failing\n  Reported by:      on-call alert, 14:12\n  Handled by:       payments on-call engineer\n  Status updates:   none sent\n  Customers and support: unaware for 2 hours"},
    {"section":"Operating the release","question":"What is the risk in this handover?","options":["Support has no dashboards or list of alerts","Support can't escalate or recognise known issues","Support has no way to restart the service","None: support only ever needs the runbook"],"correct":1,"explanation":"Operational handover gives the support team what they need to run the system; escalation contacts and known issues are missing.","code":"Operational handover: Claims v2\n  [x] runbook for restarts\n  [x] dashboards and alert list\n  [ ] who to escalate to\n  [ ] list of known issues\nSupport team takes over: tomorrow 09:00"},
    {"section":"Operating the release","question":"Which statement about operating a release is FALSE?","options":["Handover is only needed if a release fails","Monitoring watches errors and business metrics","Incident management covers communication","Support needs what it takes to run the system"],"correct":0,"explanation":"Operational handover always gives support what they need to run the system, not just after failures."},
    {"section":"Operating the release","question":"A support engineer is paged at 3am and doesn't know how to restart the service. Which practice was weak?","options":["Continuous integration","Canary releasing","Operational handover","Database migrations"],"correct":2,"explanation":"Operational handover gives the support team what they need to run the system."},
    {"section":"Operating the release","question":"Which word fills step 1, using the lesson's description of incident management?","options":["Rollback","Report","Release","Rehearse"],"correct":1,"explanation":"Incident management defines how problems are reported, handled and communicated.","code":"Incident process (owner: incident manager)\n  1. ______: an alert or user report opens a ticket\n  2. Handle: on-call engineer investigates and fixes\n  3. Communicate: status page and support updated\nApplies to: all production systems"},
    {"section":"Practical: a controlled release","question":"What is step 5 in the lesson's practical?","options":["Release v2.0 to all real customers at once","Delete the rollback plan, as it was unused","Close the release without taking any action","Perform a rollback to the previous version"],"correct":3,"explanation":"The practical prepares, validates and executes a release, then simulates a failure and performs a rollback.","code":"1. prepare: release notes, rollback plan, config checked\n2. validate: tests and quality gate pass in staging\n3. execute: deploy v2.0 to the controlled environment\n4. simulate a failure: payments service stopped\n5. ______"},
    {"section":"Practical: a controlled release","question":"Why is the practical run in a controlled environment rather than live?","options":["Controlled environments never have any failures","Live systems can never be rolled back at all","A failure can be simulated without harming users","Rollbacks only work outside of production"],"correct":2,"explanation":"The practical simulates a failure and a rollback, which is safe to do in a controlled environment."},
    {"section":"Practical: a controlled release","question":"What does the 15:05 step confirm?","options":["The previous version's critical paths work again","The new version's checkout bug has been fixed","Every edge case in v1.9 has been retested","The database migration has been reapplied"],"correct":0,"explanation":"Smoke tests check critical functionality straight after a deployment, here the rollback to v1.9.","code":"15:00  simulated failure: v2.0 checkout errors\n15:01  rollback started\n15:04  v1.9 live again\n15:05  smoke tests on v1.9: all pass\n15:06  monitoring: errors back to normal"},
    {"section":"Practical: a controlled release","question":"Which three stages come before the simulated failure in the practical?","options":["Design, code and review the new feature","Plan, estimate and staff the whole project","Write, publish and archive the documents","Prepare, validate and execute the release"],"correct":3,"explanation":"The practical prepares, validates and executes a release, then simulates a failure and performs a rollback."},
    {"section":"Practical: a controlled release","question":"Which lesson practice is NOT covered in this validation step?","options":["Quality gates on the tests and scans","Operational handover to the support team","Checking the environment configuration","Rehearsing the rollback plan in advance"],"correct":1,"explanation":"The step covers gates, configuration, rollback rehearsal and smoke tests; operational handover is not mentioned.","code":"Controlled release, step 2 (validate)\n  quality gate: tests pass, scan clean\n  config: target values checked, secrets in vault\n  rollback: rehearsed in staging\n  smoke tests: ready to run after deploy"},
  ] as SeedQuestion[]).map(retireAt([2,7,8,18,19,20,23,26,32,38,39,41,44,49,50])),
};
