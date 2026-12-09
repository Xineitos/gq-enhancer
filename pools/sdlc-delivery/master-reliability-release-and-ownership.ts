import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sdlc-delivery",
  "domain": "reliability-release-and-ownership",
  "idPrefix": "sdlc.m.release",
  "questions": [
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Synchronous, asynchronous and event-driven",
      "question": "After a booking, the confirmation email shouldn't make the guest wait. Which communication style?",
      "options": [
        "Asynchronous (via a queue or event)",
        "Synchronous",
        "Manual",
        "Batch only"
      ],
      "correct": 0,
      "explanation": "Async."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Synchronous, asynchronous and event-driven",
      "question": "The payment, email and loyalty services all need to react to 'booking created'. Which integration style avoids the booking service calling each one?",
      "options": [
        "Synchronous chain",
        "Polling every second",
        "Event-driven",
        "Manual emails"
      ],
      "correct": 2,
      "explanation": "Events."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Synchronous, asynchronous and event-driven",
      "question": "A payment provider calls your endpoint when a payment settles. What is that callback?",
      "options": [
        "A circuit breaker",
        "A unit test",
        "A webhook",
        "A migration"
      ],
      "correct": 2,
      "explanation": "Webhook."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Synchronous, asynchronous and event-driven",
      "question": "Checking a password at login needs an immediate answer. Which style?",
      "options": [
        "Asynchronous",
        "Event-driven only",
        "Batch",
        "Synchronous"
      ],
      "correct": 3,
      "explanation": "Sync."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Monoliths and distributed systems",
      "question": "A team of three builds an internal tool with simple needs. Which architecture is usually simpler?",
      "options": [
        "Twenty microservices",
        "An event mesh",
        "A monolith",
        "None"
      ],
      "correct": 2,
      "explanation": "Fit."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Monoliths and distributed systems",
      "question": "Separate teams want to deploy payments and bookings independently. Which architecture enables that?",
      "options": [
        "A monolith",
        "Distributed services",
        "A spreadsheet",
        "None"
      ],
      "correct": 1,
      "explanation": "Independence."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Monoliths and distributed systems",
      "question": "Moving to distributed services introduces which new class of problem?",
      "options": [
        "No problems",
        "Network failures between services",
        "Fewer deployments",
        "Less monitoring"
      ],
      "correct": 1,
      "explanation": "Trade-off."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Versioning and contract testing",
      "question": "You must remove a field that old mobile app versions still read. What's the safe approach?",
      "options": [
        "Release a new API version and keep the old one for existing clients",
        "Remove it immediately",
        "Ask users to stop using the app",
        "Do nothing"
      ],
      "correct": 0,
      "explanation": "Versioning."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Versioning and contract testing",
      "question": "Before releasing, the provider runs each consumer's expectations against its API. What is this?",
      "options": [
        "Load testing",
        "UAT",
        "Smoke testing",
        "Contract testing (e.g. Pact)"
      ],
      "correct": 3,
      "explanation": "Contract tests."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Versioning and contract testing",
      "question": "Adding an optional field to a response is usually what?",
      "options": [
        "A breaking change",
        "Illegal",
        "A security risk",
        "Backward compatible"
      ],
      "correct": 3,
      "explanation": "Additive."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Resilience patterns",
      "question": "Calls to the loyalty service hang for minutes and tie up the app. Which pattern was missing?",
      "options": [
        "A feature flag",
        "An ADR",
        "A timeout",
        "A changelog"
      ],
      "correct": 2,
      "explanation": "Timeout."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Resilience patterns",
      "question": "A brief network blip fails a request that would succeed a second later. Which pattern helps?",
      "options": [
        "A circuit breaker opened permanently",
        "A retry with increasing delay",
        "A rollback",
        "A migration"
      ],
      "correct": 1,
      "explanation": "Retry."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Resilience patterns",
      "question": "The loyalty service is fully down, and every request still waits and fails. Which pattern stops the wasted calls?",
      "options": [
        "A circuit breaker",
        "Infinite retries",
        "A larger timeout",
        "A changelog"
      ],
      "correct": 0,
      "explanation": "Breaker."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Resilience patterns",
      "question": "Retrying a 'charge card' request after a timeout charged the guest twice. What was missing?",
      "options": [
        "A bigger server",
        "A feature flag",
        "Idempotency",
        "Logging"
      ],
      "correct": 2,
      "explanation": "Idempotency."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Resilience patterns",
      "question": "Why should retry delays increase each time?",
      "options": [
        "To avoid overwhelming a struggling service",
        "To finish faster",
        "It's random",
        "To duplicate work"
      ],
      "correct": 0,
      "explanation": "Backoff."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Resilience patterns",
      "question": "Which pattern makes it safe to retry a request?",
      "options": [
        "Big bang release",
        "Manual testing",
        "Markdown",
        "Idempotency"
      ],
      "correct": 3,
      "explanation": "Safe retries."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Observability and security",
      "question": "An error is logged, but no one knows which upstream request triggered it. What would help?",
      "options": [
        "Fewer logs",
        "A new logo",
        "Removing monitoring",
        "Distributed tracing"
      ],
      "correct": 3,
      "explanation": "Tracing."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Observability and security",
      "question": "Errors spike at 2 am and the on-call engineer is woken. Which practice did that?",
      "options": [
        "A README",
        "Monitoring with alerts",
        "An ADR",
        "A changelog"
      ],
      "correct": 1,
      "explanation": "Monitoring."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Observability and security",
      "question": "A webhook endpoint accepts any request without checking its source. What's the risk?",
      "options": [
        "No risk",
        "Faster processing",
        "Fake notifications could trigger actions",
        "Better logs"
      ],
      "correct": 2,
      "explanation": "Integration security."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Observability and security",
      "question": "Which three practices make up observability in the lesson?",
      "options": [
        "Timeouts, retries, breakers",
        "Unit, system, UAT",
        "Logging, monitoring and distributed tracing",
        "Docs, ADRs, notes"
      ],
      "correct": 2,
      "explanation": "Observability."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Practical: a resilient integration",
      "question": "In the practical, the downstream service fails mid-request. What must your integration guarantee?",
      "options": [
        "A crash",
        "Lost data",
        "Nothing",
        "No corrupted data and no duplicate transactions"
      ],
      "correct": 3,
      "explanation": "Integrity."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Practical: a resilient integration",
      "question": "Which techniques does the resilient integration practical rely on?",
      "options": [
        "Bigger servers only",
        "Only a README",
        "None",
        "Timeouts, retries, idempotency and clear logging"
      ],
      "correct": 3,
      "explanation": "Techniques."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Why should you know this?",
      "question": "A payment webhook arrives twice, but the guest is charged once. What made that possible?",
      "options": [
        "A faster network",
        "A bigger database",
        "Idempotent handling",
        "Luck"
      ],
      "correct": 2,
      "explanation": "Idempotency."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Why should you know this?",
      "question": "Why do reliable integrations matter more in distributed systems?",
      "options": [
        "Distributed systems never fail",
        "Only UI bugs matter",
        "They don't",
        "Other services will be slow, fail or send duplicates"
      ],
      "correct": 3,
      "explanation": "Failure is normal."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Versioning and contract testing",
      "question": "What does backward compatibility mean?",
      "options": [
        "New versions still accept what old clients send",
        "Old clients are deleted",
        "Only new clients work",
        "No changes allowed"
      ],
      "correct": 0,
      "explanation": "Compatibility."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Synchronous, asynchronous and event-driven",
      "question": "Where do asynchronous messages wait to be processed?",
      "options": [
        "In the browser",
        "In the README",
        "In a message queue",
        "Nowhere"
      ],
      "correct": 2,
      "explanation": "Queue."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Resilience patterns",
      "question": "Which pattern gives a failing service time to recover?",
      "options": [
        "Circuit breaker",
        "Immediate retries forever",
        "Feature flag",
        "Smoke test"
      ],
      "correct": 0,
      "explanation": "Breaker."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Monoliths and distributed systems",
      "question": "What is a monolith's main advantage?",
      "options": [
        "Independent team deploys",
        "Simpler to build and deploy",
        "No complexity ever",
        "Infinite scale"
      ],
      "correct": 1,
      "explanation": "Simplicity."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Observability and security",
      "question": "What does integration security include?",
      "options": [
        "Only fonts",
        "Only logs",
        "Authenticating callers, encrypting traffic and validating input",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Security."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Versioning and contract testing",
      "question": "Which tool is named for contract testing in the course?",
      "options": [
        "Pact",
        "Playwright",
        "Docusaurus",
        "Grafana"
      ],
      "correct": 0,
      "explanation": "Pact."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Risk-based testing",
      "question": "With one week left, the team must choose between deep-testing payments or the FAQ page. Which does risk-based testing favour?",
      "options": [
        "Payments",
        "The FAQ page",
        "Both equally",
        "Neither"
      ],
      "correct": 0,
      "explanation": "Risk."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Risk-based testing",
      "question": "Which two factors determine where risk-based testing focuses?",
      "options": [
        "Colour and font",
        "Author and date",
        "Size and speed only",
        "Likelihood of failure and harm if it fails"
      ],
      "correct": 3,
      "explanation": "Risk factors."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Risk-based testing",
      "question": "Which area would the lesson treat as high risk?",
      "options": [
        "Security of customer accounts",
        "Footer text",
        "Help page wording",
        "Logo placement"
      ],
      "correct": 0,
      "explanation": "High risk."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Specialised testing",
      "question": "Peak booking season brings 10× traffic. Which test confirms the system copes?",
      "options": [
        "UAT",
        "Accessibility testing",
        "Contract testing",
        "Load testing"
      ],
      "correct": 3,
      "explanation": "Load."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Specialised testing",
      "question": "A tester tries to access another guest's booking by changing the ID in the URL. Which test type?",
      "options": [
        "Load testing",
        "Accessibility testing",
        "Smoke testing",
        "Security testing"
      ],
      "correct": 3,
      "explanation": "Security."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Specialised testing",
      "question": "A tester completes a booking using only a keyboard and a screen reader. Which test type?",
      "options": [
        "Accessibility testing",
        "Load testing",
        "Contract testing",
        "Unit testing"
      ],
      "correct": 0,
      "explanation": "A11y."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Specialised testing",
      "question": "A refund that passes through booking, payment, finance and email must work end to end. Which test type?",
      "options": [
        "Unit testing",
        "Complex business workflow validation",
        "Smoke testing",
        "Linting"
      ],
      "correct": 1,
      "explanation": "Workflows."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Regression and coverage",
      "question": "The full end-to-end suite takes 3 hours. When should it run?",
      "options": [
        "On every keystroke",
        "Never",
        "Nightly or before release",
        "Yearly"
      ],
      "correct": 2,
      "explanation": "Scheduling."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Regression and coverage",
      "question": "Requirements coverage analysis shows the 'late cancellation fee' rule has no test. What next?",
      "options": [
        "Ship anyway",
        "Add a test before release",
        "Delete the rule",
        "Ignore it"
      ],
      "correct": 1,
      "explanation": "Gap."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Regression and coverage",
      "question": "Which tests should run on every change?",
      "options": [
        "Only 3-hour suites",
        "None",
        "Fast tests such as unit and API tests",
        "Only manual tests"
      ],
      "correct": 2,
      "explanation": "Fast feedback."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Governing UAT",
      "question": "UAT begins while system testing is still finding critical bugs. Which control was skipped?",
      "options": [
        "Exit criteria",
        "Retrospective",
        "Changelog",
        "UAT entry criteria"
      ],
      "correct": 3,
      "explanation": "Entry."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Governing UAT",
      "question": "UAT ends with all scenarios run and no open critical defects. Which criteria were met?",
      "options": [
        "Entry criteria",
        "Definition of Ready",
        "Exit criteria",
        "None"
      ],
      "correct": 2,
      "explanation": "Exit."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Governing UAT",
      "question": "The business accepts the release with one minor issue to be fixed within two weeks. What is this?",
      "options": [
        "Full rejection",
        "No decision",
        "Conditional acceptance",
        "A rollback"
      ],
      "correct": 2,
      "explanation": "Conditional."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Governing UAT",
      "question": "A critical payment defect is still open at the end of UAT. What's the likely recommendation?",
      "options": [
        "Go, ignore it",
        "Delete the defect",
        "No-go until it's fixed (unless formally accepted with conditions)",
        "No recommendation"
      ],
      "correct": 2,
      "explanation": "No-go."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Governing UAT",
      "question": "An auditor asks for proof of what was tested and approved before release. What provides it?",
      "options": [
        "UAT audit evidence",
        "The developer's memory",
        "The logo",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Audit."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Governing UAT",
      "question": "What should a go/no-go recommendation be based on?",
      "options": [
        "Feelings",
        "The deadline only",
        "The loudest voice",
        "Evidence: test results, open defects and risks"
      ],
      "correct": 3,
      "explanation": "Evidence."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Conflicting stakeholders",
      "question": "Marketing wants instant sign-up; compliance requires identity checks first. What's your role?",
      "options": [
        "Pick marketing",
        "Pick compliance silently",
        "Lay out requirements, evidence and trade-offs and get a recorded decision from the right authority",
        "Build both and hope"
      ],
      "correct": 2,
      "explanation": "Facilitation."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Conflicting stakeholders",
      "question": "Who should make the final call when stakeholders disagree?",
      "options": [
        "The person with authority, with the decision recorded",
        "The developer alone",
        "Whoever shouts loudest",
        "No one"
      ],
      "correct": 0,
      "explanation": "Authority."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Conflicting stakeholders",
      "question": "Why record the decision after a stakeholder conflict?",
      "options": [
        "To blame someone",
        "For decoration",
        "It's not needed",
        "So everyone knows what was agreed and why"
      ],
      "correct": 3,
      "explanation": "Record."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Practical: lead a UAT cycle",
      "question": "Your UAT cycle has conflicting requirements and a critical defect. What must it end with?",
      "options": [
        "A documented go/no-go recommendation",
        "No decision",
        "A party",
        "Deleted tests"
      ],
      "correct": 0,
      "explanation": "Outcome."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Practical: lead a UAT cycle",
      "question": "What makes the governance practical harder than basic UAT?",
      "options": [
        "Fewer tests",
        "No stakeholders",
        "Nothing",
        "Multiple stakeholders, conflicting requirements and critical defects"
      ],
      "correct": 3,
      "explanation": "Complexity."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Why should you know this?",
      "question": "Why do senior engineers need testing governance skills?",
      "options": [
        "They only write code",
        "Governance is for managers only",
        "They decide what to test most, when it's ready, and how to resolve disagreement",
        "It's unnecessary"
      ],
      "correct": 2,
      "explanation": "Seniority."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Why should you know this?",
      "question": "A critical defect appears in UAT a day before launch. What should you produce?",
      "options": [
        "A clear, evidence-based go/no-go recommendation",
        "Nothing",
        "A new feature",
        "A party invite"
      ],
      "correct": 0,
      "explanation": "Go/no-go."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Specialised testing",
      "question": "Which specialised test protects people with disabilities from being excluded?",
      "options": [
        "Load testing",
        "Contract testing",
        "Accessibility testing",
        "Smoke testing"
      ],
      "correct": 2,
      "explanation": "Inclusion."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Risk-based testing",
      "question": "Why is 'test everything equally' unrealistic under deadlines?",
      "options": [
        "Testing is free",
        "Everything is equal risk",
        "Time is limited, so effort must go where risk is highest",
        "It's always realistic"
      ],
      "correct": 2,
      "explanation": "Constraints."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Governing UAT",
      "question": "Entry vs exit criteria: which says when UAT can start?",
      "options": [
        "Exit criteria",
        "Both",
        "Neither",
        "Entry criteria"
      ],
      "correct": 3,
      "explanation": "Entry."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Regression and coverage",
      "question": "Why split regression tests into fast and slow sets?",
      "options": [
        "Fast feedback on every change while slow tests still run regularly",
        "To skip slow tests forever",
        "For decoration",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Balance."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Conflicting stakeholders",
      "question": "Should engineers resolve business conflicts on their own authority?",
      "options": [
        "Yes, always",
        "Only big conflicts",
        "Only on Fridays",
        "No, they facilitate and the authority decides"
      ],
      "correct": 3,
      "explanation": "Facilitate."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Specialised testing",
      "question": "Which test type finds vulnerabilities before attackers do?",
      "options": [
        "Security testing",
        "Load testing",
        "Accessibility testing",
        "UAT"
      ],
      "correct": 0,
      "explanation": "Security."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Governing UAT",
      "question": "Which outcome lets a release proceed with known issues and a fix date?",
      "options": [
        "Conditional acceptance",
        "No-go",
        "Rollback",
        "Entry criteria"
      ],
      "correct": 0,
      "explanation": "Conditional."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Release strategies and feature flags",
      "question": "A new checkout is enabled for 5% of guests, then 50%, then everyone. Which strategy?",
      "options": [
        "Big bang",
        "Blue-green",
        "Canary release",
        "Rollback"
      ],
      "correct": 2,
      "explanation": "Canary."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Release strategies and feature flags",
      "question": "The new version runs in a second identical environment, and traffic is switched across in one move. Which strategy?",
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
      "topic": "release-management-and-production-readiness",
      "section": "Release strategies and feature flags",
      "question": "The new loyalty feature is deployed but hidden, then switched on next Monday for everyone. What made that possible?",
      "options": [
        "A rollback",
        "A migration",
        "A feature flag",
        "A changelog"
      ],
      "correct": 2,
      "explanation": "Flags."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Release strategies and feature flags",
      "question": "Everything goes live for all users at once with no fallback. Which strategy, and what's the risk?",
      "options": [
        "Canary — lowest risk",
        "Blue-green — instant switch back",
        "Big bang — highest risk if something goes wrong",
        "No risk"
      ],
      "correct": 2,
      "explanation": "Big bang."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Release strategies and feature flags",
      "question": "A broken feature must be turned off in seconds without a redeploy. Which mechanism?",
      "options": [
        "A database migration",
        "A changelog",
        "An ADR",
        "A feature flag"
      ],
      "correct": 3,
      "explanation": "Kill switch."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "CI/CD and quality gates",
      "question": "Every pull request automatically builds and runs the tests. What practice is this?",
      "options": [
        "Continuous delivery only",
        "Manual QA",
        "UAT",
        "Continuous integration"
      ],
      "correct": 3,
      "explanation": "CI."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "CI/CD and quality gates",
      "question": "The software is always kept in a releasable state with automated deployment. What practice is this?",
      "options": [
        "Continuous integration only",
        "Big bang",
        "Waterfall",
        "Continuous delivery"
      ],
      "correct": 3,
      "explanation": "CD."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "CI/CD and quality gates",
      "question": "A security scan finds a critical vulnerability and the pipeline stops the release. What stopped it?",
      "options": [
        "A quality gate",
        "A feature flag",
        "A smoke test",
        "A changelog"
      ],
      "correct": 0,
      "explanation": "Gate."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "CI/CD and quality gates",
      "question": "Which checks commonly feed a quality gate?",
      "options": [
        "Team morale",
        "Font choices",
        "Tests and security scans",
        "Meeting counts"
      ],
      "correct": 2,
      "explanation": "Inputs."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Migrations and configuration",
      "question": "A release adds a new column with a default and keeps old code working. What kind of migration is this?",
      "options": [
        "Irreversible",
        "Breaking",
        "Backward compatible",
        "Manual only"
      ],
      "correct": 2,
      "explanation": "Compatible."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Migrations and configuration",
      "question": "A migration drops a column the previous version still reads, and rollback fails. What should have been done?",
      "options": [
        "Make the migration backward compatible (drop the column later)",
        "Skip migrations",
        "Never roll back",
        "Delete the database"
      ],
      "correct": 0,
      "explanation": "Safe migrations."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Migrations and configuration",
      "question": "Production accidentally uses the staging payment keys. Which area failed?",
      "options": [
        "Environment configuration",
        "Unit tests",
        "Smoke tests",
        "Markdown"
      ],
      "correct": 0,
      "explanation": "Config."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Migrations and configuration",
      "question": "Where should release secrets like API keys be kept?",
      "options": [
        "In securely managed configuration",
        "In the Git repository",
        "In the README",
        "In chat"
      ],
      "correct": 0,
      "explanation": "Secrets."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Rollback and smoke testing",
      "question": "The release breaks bookings. What should the rollback strategy let you do?",
      "options": [
        "Delete all data",
        "Return to the previous working version quickly",
        "Wait for a fix",
        "Add features"
      ],
      "correct": 1,
      "explanation": "Rollback."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Rollback and smoke testing",
      "question": "Why rehearse the rollback before release day?",
      "options": [
        "For fun",
        "It's not useful",
        "To prove it works when it's needed",
        "To delete data"
      ],
      "correct": 2,
      "explanation": "Rehearsal."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Rollback and smoke testing",
      "question": "Right after deploying, the team checks login, search and booking. What are these?",
      "options": [
        "Load tests",
        "Smoke tests",
        "UAT",
        "Contract tests"
      ],
      "correct": 1,
      "explanation": "Smoke."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Rollback and smoke testing",
      "question": "Smoke tests fail straight after deployment. What should happen?",
      "options": [
        "Ignore them",
        "Wait a week",
        "Delete the tests",
        "Roll back or fix immediately"
      ],
      "correct": 3,
      "explanation": "Response."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Operating the release",
      "question": "Bookings per hour drop to zero after a release, but there are no errors. Which practice spots this?",
      "options": [
        "Unit testing",
        "ADRs",
        "Monitoring key business metrics",
        "Markdown"
      ],
      "correct": 2,
      "explanation": "Business metrics."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Operating the release",
      "question": "Payments fail overnight. Which process defines who handles it and how it's communicated?",
      "options": [
        "Feature flags",
        "Changelog",
        "Incident management",
        "Retrospective only"
      ],
      "correct": 2,
      "explanation": "Incidents."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Operating the release",
      "question": "The support team gets runbooks, contacts and monitoring access before go-live. What is this?",
      "options": [
        "A rollback",
        "A canary",
        "Operational handover",
        "A migration"
      ],
      "correct": 2,
      "explanation": "Handover."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Operating the release",
      "question": "Which three things does production monitoring watch?",
      "options": [
        "Lunch orders",
        "Errors, performance and key business metrics",
        "Fonts",
        "Meeting length"
      ],
      "correct": 1,
      "explanation": "Monitoring."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Practical: a controlled release",
      "question": "In the release practical, what do you simulate after executing the release?",
      "options": [
        "A party",
        "A rollback",
        "A new feature",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Rollback."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Practical: a controlled release",
      "question": "Where should the practical release be executed?",
      "options": [
        "In production with real guests",
        "Nowhere",
        "On paper",
        "In a controlled environment"
      ],
      "correct": 3,
      "explanation": "Controlled."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Why should you know this?",
      "question": "What does good release management make a release?",
      "options": [
        "Exciting and risky",
        "Boring: predictable and reversible",
        "Untested",
        "Irreversible"
      ],
      "correct": 1,
      "explanation": "Boring is good."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Why should you know this?",
      "question": "A failed migration needs undoing at midnight. What should already exist?",
      "options": [
        "A tested rollback plan",
        "A new logo",
        "A marketing email",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Rollback plan."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Release strategies and feature flags",
      "question": "Which strategy limits the blast radius by exposing a small group first?",
      "options": [
        "Canary",
        "Big bang",
        "Blue-green",
        "None"
      ],
      "correct": 0,
      "explanation": "Limited exposure."
    },
    {
      "topic": "release-management-and-production-readiness",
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
      "topic": "release-management-and-production-readiness",
      "section": "Migrations and configuration",
      "question": "Which release item changes the database schema in a versioned way?",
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
      "topic": "release-management-and-production-readiness",
      "section": "Rollback and smoke testing",
      "question": "Why aren't full regression suites used as smoke tests?",
      "options": [
        "Regression is illegal",
        "Smoke tests should be quick checks of critical paths",
        "Smoke tests are slower",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Speed."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Operating the release",
      "question": "Why monitor business metrics as well as errors?",
      "options": [
        "Some failures stop the business without throwing errors",
        "Errors cover everything",
        "Business metrics are decoration",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Silent failures."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Documentation as code",
      "question": "The deployment steps exist in the README, a wiki page and a pinned chat message, and they differ. What's missing?",
      "options": [
        "More copies",
        "A new logo",
        "A changelog",
        "A single source of truth"
      ],
      "correct": 3,
      "explanation": "SSOT."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Documentation as code",
      "question": "Docs live in the repo, are reviewed in pull requests and checked automatically. What practice is this?",
      "options": [
        "Knowledge transfer only",
        "Documentation as code",
        "Retrospective",
        "Canary release"
      ],
      "correct": 1,
      "explanation": "Docs as code."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Documentation as code",
      "question": "No one updates the architecture page because no one is responsible for it. What's missing?",
      "options": [
        "More diagrams",
        "A documentation owner",
        "A faster wiki",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Ownership."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Documentation as code",
      "question": "An automated check fails a build because a doc link is broken. What practice is this?",
      "options": [
        "UAT",
        "Load testing",
        "Automated documentation validation",
        "A rollback"
      ],
      "correct": 2,
      "explanation": "Validation."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Operational documentation",
      "question": "At 3 am the disk fills up, and the on-call engineer follows six written steps to fix it. Which document?",
      "options": [
        "An ADR",
        "An operational runbook",
        "A user guide",
        "An ERD"
      ],
      "correct": 1,
      "explanation": "Runbook."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Operational documentation",
      "question": "'Error E42 → expired token → ask the user to sign in again.' Which document is this from?",
      "options": [
        "A changelog",
        "An ADR",
        "A troubleshooting guide",
        "A test plan"
      ],
      "correct": 2,
      "explanation": "Troubleshooting."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Operational documentation",
      "question": "An auditor asks how guest data is protected and retained. Which documentation answers?",
      "options": [
        "The user guide",
        "The changelog",
        "The README only",
        "Security and compliance documentation"
      ],
      "correct": 3,
      "explanation": "Compliance."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Operational documentation",
      "question": "Which document would on-call engineers rely on most during an incident?",
      "options": [
        "A user guide",
        "A changelog",
        "A runbook",
        "An ERD"
      ],
      "correct": 2,
      "explanation": "Runbook."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Technical debt and knowledge transfer",
      "question": "The team knows the search feature uses a slow shortcut but it's written nowhere. What should record it?",
      "options": [
        "A changelog",
        "A user guide",
        "A smoke test",
        "A technical debt register"
      ],
      "correct": 3,
      "explanation": "Debt register."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Technical debt and knowledge transfer",
      "question": "What three things should each technical debt entry record?",
      "options": [
        "Only the author",
        "Only the date",
        "Nothing",
        "The shortcut or weakness, its impact and the plan"
      ],
      "correct": 3,
      "explanation": "Contents."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Technical debt and knowledge transfer",
      "question": "Leadership must choose which weaknesses to fix this quarter. What helps them decide?",
      "options": [
        "Guessing",
        "The logo",
        "A technical debt register showing impact",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Prioritisation."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Technical debt and knowledge transfer",
      "question": "A senior engineer pairs with a newcomer for a week on the billing code. Which practice is this?",
      "options": [
        "Technical debt",
        "A canary release",
        "Smoke testing",
        "Knowledge transfer"
      ],
      "correct": 3,
      "explanation": "Pairing."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Technical debt and knowledge transfer",
      "question": "Which methods does the lesson name for knowledge transfer?",
      "options": [
        "Only email",
        "Only meetings",
        "None",
        "Documentation, walkthroughs and pairing"
      ],
      "correct": 3,
      "explanation": "Methods."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Handover and retrospectives",
      "question": "Your team hands the booking platform to another team. What must the handover give them?",
      "options": [
        "Only the repo URL",
        "A goodbye email",
        "Everything they need to own the system",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Handover."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Handover and retrospectives",
      "question": "After a rocky release, the team reviews what went well and what to improve, then assigns actions. What is this?",
      "options": [
        "A post-release retrospective",
        "A blame session",
        "A rollback",
        "A canary"
      ],
      "correct": 0,
      "explanation": "Retrospective."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Handover and retrospectives",
      "question": "A retrospective produces only complaints. What's missing?",
      "options": [
        "More complaints",
        "Nothing",
        "Concrete actions to improve",
        "A new logo"
      ],
      "correct": 2,
      "explanation": "Actions."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Practical: hand over an application",
      "question": "During the handover practical, the receiving team has to call you to learn how to deploy. What should you do?",
      "options": [
        "Add the deployment steps to the documentation",
        "Keep answering calls forever",
        "Ignore it",
        "Delete the app"
      ],
      "correct": 0,
      "explanation": "Close the gap."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Practical: hand over an application",
      "question": "What does success look like in the handover practical?",
      "options": [
        "The receiving team runs the app without verbal instructions",
        "You stay on call permanently",
        "The app is deleted",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Independence."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Capstone: a production-ready application",
      "question": "Your capstone has a CI/CD pipeline but no rollback plan. Which deliverable area is incomplete?",
      "options": [
        "Documentation",
        "Integration",
        "Testing and UAT",
        "Production readiness"
      ],
      "correct": 3,
      "explanation": "Area."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Capstone: a production-ready application",
      "question": "Your capstone lacks a requirements traceability matrix. Which area is incomplete?",
      "options": [
        "Testing and UAT",
        "Production readiness",
        "Integration",
        "Documentation"
      ],
      "correct": 0,
      "explanation": "Area."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Capstone: a production-ready application",
      "question": "Your capstone has no ADRs. Which area is incomplete?",
      "options": [
        "Integration",
        "Testing and UAT",
        "Production readiness",
        "Documentation"
      ],
      "correct": 3,
      "explanation": "Area."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Capstone: a production-ready application",
      "question": "Your capstone has no integration error-handling strategy. Which area is incomplete?",
      "options": [
        "Documentation",
        "Integration",
        "Production readiness",
        "Testing and UAT"
      ],
      "correct": 1,
      "explanation": "Area."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Assessment and completion",
      "question": "A learner scores 95% on quizzes but can't integrate or document an application independently. Do they complete the course?",
      "options": [
        "No, Level 3 is required in each core area",
        "Yes",
        "Only with a high capstone",
        "Quizzes are enough"
      ],
      "correct": 0,
      "explanation": "Competency."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Assessment and completion",
      "question": "Which two assessment areas carry the most weight alongside the capstone (20% each)?",
      "options": [
        "Practical exercises and testing and UAT competency",
        "Knowledge checks and documentation",
        "Integration and quizzes",
        "None"
      ],
      "correct": 0,
      "explanation": "Weights."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Assessment and completion",
      "question": "What is the course's ultimate test of an engineer's work?",
      "options": [
        "It's the longest code",
        "It was finished first",
        "Another engineer can understand, run, test, maintain and extend it without them",
        "It has the most comments"
      ],
      "correct": 2,
      "explanation": "Ultimate test."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Level 3 exit criteria",
      "question": "Which ability marks Level 3 completion?",
      "options": [
        "Writing a README with help",
        "Running manual tests with guidance",
        "Independently managing integration, testing, UAT, documentation and release readiness",
        "Learning what HTTP is"
      ],
      "correct": 2,
      "explanation": "Level 3."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Level 3 exit criteria",
      "question": "Besides doing the work, what must a Level 3 engineer communicate?",
      "options": [
        "Only good news",
        "Risks, with evidence supporting delivery decisions",
        "Nothing",
        "Only deadlines"
      ],
      "correct": 1,
      "explanation": "Communication."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Why should you know this?",
      "question": "Why does a complete handover help the original developer?",
      "options": [
        "It keeps them on call forever",
        "It doesn't",
        "They can move to new work cleanly",
        "It deletes their work"
      ],
      "correct": 2,
      "explanation": "Freedom."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Why should you know this?",
      "question": "A runbook lets on-call fix an outage without waking the author. What does this show?",
      "options": [
        "Runbooks are optional",
        "Authors should always be woken",
        "Good operational documentation removes single points of knowledge",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Value."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Documentation as code",
      "question": "Why should every document have an owner?",
      "options": [
        "Without one, it drifts out of date",
        "Owners make docs longer",
        "Markdown requires it",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Drift."
    }
  ]
};
