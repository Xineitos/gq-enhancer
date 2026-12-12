import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "release-management-and-production-readiness",
  "idPrefix": "sdlc.release",
  "questions": [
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
    }
  ]
};
