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
      "options": [
        "Skipping testing",
        "Releasing at night only",
        "Good release management makes it predictable and reversible",
        "No monitoring"
      ],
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
      "options": [
        "The problem is found immediately, before many users hit it",
        "It isn't valuable",
        "It delays the release",
        "It replaces UAT"
      ],
      "correct": 0,
      "explanation": "Use case 3."
    },
    {
      "section": "CI/CD and quality gates",
      "question": "What does continuous integration do?",
      "options": [
        "Deploys once a year",
        "Writes documentation",
        "Designs UIs",
        "Builds and tests every change automatically"
      ],
      "correct": 3,
      "explanation": "CI."
    },
    {
      "section": "CI/CD and quality gates",
      "question": "What does continuous delivery do?",
      "options": [
        "Keeps the software always releasable and automates deployment",
        "Deletes old releases",
        "Skips testing",
        "Removes monitoring"
      ],
      "correct": 0,
      "explanation": "CD."
    },
    {
      "section": "CI/CD and quality gates",
      "question": "What does a quality gate do?",
      "options": [
        "Speeds up releases regardless",
        "Approves everything",
        "Writes code",
        "Stops a release if checks such as tests or security scans fail"
      ],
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
      "options": [
        "Tests and security scans",
        "Team morale",
        "Font choices",
        "Meeting counts"
      ],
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
      "options": [
        "Releasing to everyone at once",
        "Releasing to 1% first",
        "Painting the UI",
        "Running the new version alongside the old and switching traffic"
      ],
      "correct": 3,
      "explanation": "Blue-green."
    },
    {
      "section": "Release strategies and feature flags",
      "question": "What is a canary release?",
      "options": [
        "Releasing to a small share of users first, then widening",
        "Releasing to everyone at once",
        "Running two full environments",
        "Never releasing"
      ],
      "correct": 0,
      "explanation": "Canary."
    },
    {
      "section": "Release strategies and feature flags",
      "question": "What is a feature flag?",
      "options": [
        "A country flag icon",
        "A bug label",
        "A Git tag",
        "Code deployed switched off and turned on separately, for some or all users"
      ],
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
      "options": [
        "They're always the same moment",
        "Code can be deployed while the feature stays switched off until it's released",
        "Flags prevent deployment",
        "Flags delete code"
      ],
      "correct": 1,
      "explanation": "Separation."
    },
    {
      "section": "Migrations and configuration",
      "question": "What do database migrations do?",
      "options": [
        "Move offices",
        "Delete databases",
        "Change the schema in a controlled, versioned way",
        "Change UI colours"
      ],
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
      "options": [
        "To make it slower",
        "It's required by CSS",
        "No reason",
        "So the old version can still run if you need to roll back"
      ],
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
      "options": [
        "Unit tests",
        "Environment configuration",
        "Smoke tests",
        "Markdown"
      ],
      "correct": 1,
      "explanation": "Config."
    },
    {
      "section": "Rollback and smoke testing",
      "question": "What does a rollback strategy define?",
      "options": [
        "How to add features",
        "How to hire",
        "How to write docs",
        "How to return to the previous working version quickly"
      ],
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
      "options": [
        "Every edge case",
        "Accessibility only",
        "Critical functionality straight after deployment",
        "Documentation"
      ],
      "correct": 2,
      "explanation": "Smoke."
    },
    {
      "section": "Rollback and smoke testing",
      "question": "A failed migration has a tested rollback plan. What does that allow?",
      "options": [
        "Recovering quickly to the last working state",
        "Ignoring the failure",
        "Deleting data",
        "Nothing"
      ],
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
      "options": [
        "Team lunches",
        "Logo colours",
        "Meeting length",
        "Errors, performance and key business metrics"
      ],
      "correct": 3,
      "explanation": "Monitoring."
    },
    {
      "section": "Operating the release",
      "question": "What does incident management define?",
      "options": [
        "How features are designed",
        "How problems are reported, handled and communicated",
        "How docs are formatted",
        "How to hire"
      ],
      "correct": 1,
      "explanation": "Incidents."
    },
    {
      "section": "Operating the release",
      "question": "What is operational handover?",
      "options": [
        "Handing out flags",
        "Giving the support team what they need to run the system",
        "Deleting servers",
        "Writing marketing"
      ],
      "correct": 1,
      "explanation": "Handover."
    },
    {
      "section": "Operating the release",
      "question": "Bookings per hour drop to zero after a release. Which practice spots this?",
      "options": [
        "Monitoring key business metrics",
        "Unit testing",
        "Markdown",
        "ADRs"
      ],
      "correct": 0,
      "explanation": "Business metrics."
    },
    {
      "section": "Practical: a controlled release",
      "question": "What does the release practical include?",
      "options": [
        "Preparing, validating and executing a release, then simulating a rollback",
        "Only writing code",
        "Only a README",
        "Nothing"
      ],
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
      "options": [
        "To slow developers",
        "Problems are caught early and the software stays releasable",
        "For decoration",
        "It's never useful"
      ],
      "correct": 1,
      "explanation": "CI value."
    },
    {
      "section": "Release strategies and feature flags",
      "question": "Why use a canary release?",
      "options": [
        "Problems affect only a small share of users before wider rollout",
        "It's faster for everyone",
        "It skips testing",
        "It deletes old code"
      ],
      "correct": 0,
      "explanation": "Limited blast radius."
    },
    {
      "section": "Migrations and configuration",
      "question": "A migration drops a column the old version still reads. What's the risk?",
      "options": [
        "None",
        "Faster queries",
        "Better security",
        "Rolling back breaks, because the old version can't run"
      ],
      "correct": 3,
      "explanation": "Compatibility."
    },
    {
      "section": "Rollback and smoke testing",
      "question": "Why not run the full regression suite as a smoke test right after deploy?",
      "options": [
        "Full suites are illegal",
        "Smoke tests are slower",
        "No reason",
        "Smoke tests should be quick checks of critical paths"
      ],
      "correct": 3,
      "explanation": "Speed."
    },
    {
      "section": "Operating the release",
      "question": "An incident occurs. What should incident management make clear?",
      "options": [
        "Who to blame",
        "Who handles it, how it's communicated and how it's resolved",
        "Nothing",
        "The marketing plan"
      ],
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
      "options": [
        "Some failures don't throw errors but stop the business working",
        "Business metrics are decoration",
        "Errors cover everything",
        "No reason"
      ],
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
      "options": [
        "Ignore them",
        "Wait a week",
        "Roll back or fix immediately",
        "Delete the tests"
      ],
      "correct": 2,
      "explanation": "Response."
    },
    {
      "section": "Practical: a controlled release",
      "question": "Why simulate a rollback in the practical?",
      "options": [
        "To prove the rollback works before it's needed for real",
        "For fun",
        "It's not useful",
        "To delete data"
      ],
      "correct": 0,
      "explanation": "Rehearsal."
    },
    {
      "section": "Operating the release",
      "question": "Who receives the operational handover?",
      "options": [
        "Customers",
        "Competitors",
        "No one",
        "The support or operations team"
      ],
      "correct": 3,
      "explanation": "Support."
    },
    {
      "section": "CI/CD and quality gates",
      "question": "A failing unit test should do what to the pipeline?",
      "options": [
        "Be ignored",
        "Fail it and stop the release",
        "Be deleted",
        "Pass anyway"
      ],
      "correct": 1,
      "explanation": "Gate."
    },
    {
      "section": "Release strategies and feature flags",
      "question": "Name the four release approaches in the lesson.",
      "options": [
        "Unit, integration, system, UAT",
        "Logs, metrics, traces, alerts",
        "Waterfall, agile, iterative, kanban",
        "Big bang, blue-green, canary and feature flags"
      ],
      "correct": 3,
      "explanation": "Four approaches."
    },
    {
      "section": "Migrations and configuration",
      "question": "Why must environment configuration be consistent for the target environment?",
      "options": [
        "It doesn't matter",
        "Code fixes config automatically",
        "Wrong settings break releases even when code is correct",
        "For decoration"
      ],
      "correct": 2,
      "explanation": "Config."
    },
    {
      "section": "Operating the release",
      "question": "Name the three things the lesson lists for operating a release.",
      "options": [
        "Production monitoring, incident management and operational handover",
        "Unit tests, linting, formatting",
        "ERDs, ADRs, SRS",
        "Big bang, canary, blue-green"
      ],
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
