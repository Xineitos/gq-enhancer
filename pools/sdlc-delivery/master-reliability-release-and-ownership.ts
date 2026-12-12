import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sdlc-delivery",
  "domain": "reliability-release-and-ownership",
  "idPrefix": "sdlc.m.release",
  "questions": ([
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Synchronous, asynchronous and event-driven",
      "question": "After a booking, the confirmation email shouldn't make the guest wait. Which communication style?",
      "options": ["Asynchronous (via a queue or event)", "Synchronous, with a short timeout", "Manual, by the reception team", "A nightly batch job"],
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
      "options": ["No new problems at all", "Network failures between services", "Fewer deployments overall", "Less need for monitoring"],
      "correct": 1,
      "explanation": "Trade-off."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Versioning and contract testing",
      "question": "You must remove a field that old mobile app versions still read. What's the safe approach?",
      "options": ["Ship a new version; keep the old for current clients", "Remove the field immediately in the next release", "Ask users to stop using the older app versions", "Do nothing and let old apps handle the error"],
      "correct": 0,
      "explanation": "Versioning."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Versioning and contract testing",
      "question": "Before releasing, the provider runs each consumer's expectations against its API. What is this?",
      "options": ["Load testing", "User acceptance testing", "Smoke testing", "Contract testing (e.g. Pact)"],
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
      "options": ["To avoid swamping a struggling service", "To get through all the retries faster", "It's just random jitter with no purpose", "To safely duplicate the work in parallel"],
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
      "options": ["A detailed README", "Monitoring with alerts", "An ADR on errors", "The changelog"],
      "correct": 1,
      "explanation": "Monitoring."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Observability and security",
      "question": "A webhook endpoint accepts any request without checking its source. What's the risk?",
      "options": ["No real risk if the endpoint is internal", "Events are processed faster without checks", "Fake notifications could trigger actions", "Logs get more detail for auditing"],
      "correct": 2,
      "explanation": "Integration security."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Observability and security",
      "question": "Which three practices make up observability in the lesson?",
      "options": ["Timeouts, retries and circuit breakers", "Unit, system and acceptance testing", "Logging, monitoring and distributed tracing", "Docs, ADRs and engineering notes"],
      "correct": 2,
      "explanation": "Observability."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Practical: a resilient integration",
      "question": "In the practical, the downstream service fails mid-request. What must your integration guarantee?",
      "options": ["A clean crash with a stack trace", "Some data loss is acceptable", "Nothing in particular", "No corruption, no duplicate transactions"],
      "correct": 3,
      "explanation": "Integrity."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Practical: a resilient integration",
      "question": "Which techniques does the resilient integration practical rely on?",
      "options": ["Bigger servers, and nothing else", "Only a README for the integration", "No special techniques at all", "Timeouts, retries, idempotency, logging"],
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
      "options": ["Distributed systems rarely fail in practice", "Only UI bugs really matter in those systems", "They matter less once services are split", "Others will be slow, fail or send duplicates"],
      "correct": 3,
      "explanation": "Failure is normal."
    },
    {
      "topic": "advanced-integration-and-system-reliability",
      "section": "Versioning and contract testing",
      "question": "What does backward compatibility mean?",
      "options": ["New versions still accept old clients' requests", "Old clients are deleted on each release", "Only new clients keep working", "No changes to the API are allowed"],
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
      "options": ["Only consistent fonts and styling in every response", "Only the log output written by each integration", "Authenticating callers, encrypting traffic, validating input", "Nothing — internal network traffic can be trusted"],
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
      "options": ["Colour and font", "Author and date", "Size and speed only", "Likelihood and impact"],
      "correct": 3,
      "explanation": "Risk factors."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Risk-based testing",
      "question": "Which area would the lesson treat as high risk?",
      "options": ["Customer account security", "Footer text", "Help page wording", "Logo placement"],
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
      "options": ["Unit testing per service", "Complex workflow validation", "Smoke testing after deploy", "Contract testing per API"],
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
      "options": ["Ship anyway and test later", "Add a test before release", "Remove the rule from scope", "Ignore it — fees are minor"],
      "correct": 1,
      "explanation": "Gap."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Regression and coverage",
      "question": "Which tests should run on every change?",
      "options": ["Only the 3-hour suites", "None — run tests before release", "Fast tests like unit and API", "Only manual exploratory tests"],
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
      "options": ["Go — ship it and fix the defect later", "Downgrade the defect so UAT can close", "No-go until fixed, unless accepted with conditions", "No recommendation until someone asks for one"],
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
      "options": ["The team's general feeling", "The deadline, and nothing else", "The most senior stakeholder's view", "Evidence: results, defects, risks"],
      "correct": 3,
      "explanation": "Evidence."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Conflicting stakeholders",
      "question": "Marketing wants instant sign-up; compliance requires identity checks first. What's your role?",
      "options": ["Pick marketing's option because it drives sign-up growth", "Follow compliance quietly and don't tell marketing", "Set out requirements, evidence, trade-offs; get a recorded decision", "Build both behaviours and let each user choose one"],
      "correct": 2,
      "explanation": "Facilitation."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Conflicting stakeholders",
      "question": "Who should make the final call when stakeholders disagree?",
      "options": ["The accountable person, recorded", "The developer, on their own", "Whoever pushes hardest", "No one — leave it open"],
      "correct": 0,
      "explanation": "Authority."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Conflicting stakeholders",
      "question": "Why record the decision after a stakeholder conflict?",
      "options": ["So someone can be blamed later", "It's only decoration for the file", "It isn't really needed", "So everyone knows what was agreed and why"],
      "correct": 3,
      "explanation": "Record."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Practical: lead a UAT cycle",
      "question": "Your UAT cycle has conflicting requirements and a critical defect. What must it end with?",
      "options": ["A documented go/no-go recommendation", "No decision until the defect is fixed", "A celebration with the stakeholders", "Deleting the conflicting tests"],
      "correct": 0,
      "explanation": "Outcome."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Practical: lead a UAT cycle",
      "question": "What makes the governance practical harder than basic UAT?",
      "options": ["Far fewer tests to run than basic UAT", "There are no stakeholders involved", "Nothing — it's the same as basic UAT", "Many stakeholders, conflicts, critical defects"],
      "correct": 3,
      "explanation": "Complexity."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Why should you know this?",
      "question": "Why do senior engineers need testing governance skills?",
      "options": ["They only write code, so they don't", "Governance is a job for managers only", "They decide test focus, readiness and disputes", "It's unnecessary for experienced engineers"],
      "correct": 2,
      "explanation": "Seniority."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Why should you know this?",
      "question": "A critical defect appears in UAT a day before launch. What should you produce?",
      "options": ["A clear, evidence-based go/no-go", "Nothing until launch day", "A new feature to work around it", "A launch celebration invite"],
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
      "options": ["Testing costs nothing, so it is realistic", "Every area carries equal risk", "Time is limited; effort follows risk", "It's always realistic with enough people"],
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
      "options": ["Fast feedback on every change; slow tests still run regularly", "Slow tests can then be skipped permanently to save time", "It makes the reports look tidier for release reviews", "There's no real benefit to splitting them into sets"],
      "correct": 0,
      "explanation": "Balance."
    },
    {
      "topic": "advanced-testing-and-uat-governance",
      "section": "Conflicting stakeholders",
      "question": "Should engineers resolve business conflicts on their own authority?",
      "options": ["Yes — engineers know the system best", "Only for the bigger conflicts", "Only when the deadline is close", "No — they facilitate; the authority decides"],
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
      "options": ["Canary — lowest risk of the options", "Blue-green — instant switch back", "Big bang — highest risk if it fails", "No real risk with good testing"],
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
      "options": ["Team morale surveys", "Code font choices", "Tests and security scans", "Meeting counts"],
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
      "options": ["Make it backward compatible; drop the column later", "Skip migrations and change the schema by hand", "Never roll back once a migration has run", "Delete the database and restore from backup"],
      "correct": 0,
      "explanation": "Safe migrations."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Migrations and configuration",
      "question": "Production accidentally uses the staging payment keys. Which area failed?",
      "options": ["Environment configuration", "The unit tests", "The smoke tests", "The release notes"],
      "correct": 0,
      "explanation": "Config."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Migrations and configuration",
      "question": "Where should release secrets like API keys be kept?",
      "options": ["In securely managed config", "In the Git repository", "In the project README", "In the team chat"],
      "correct": 0,
      "explanation": "Secrets."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Rollback and smoke testing",
      "question": "The release breaks bookings. What should the rollback strategy let you do?",
      "options": ["Delete the affected data", "Return to the last good version fast", "Wait for a fix to be written", "Add a feature to work around it"],
      "correct": 1,
      "explanation": "Rollback."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Rollback and smoke testing",
      "question": "Why rehearse the rollback before release day?",
      "options": ["For team practice and fun", "It isn't really useful", "To prove it works when needed", "To clear old test data"],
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
      "options": ["Ignore them if unit tests passed", "Wait a week to see if it settles", "Delete the failing smoke tests", "Roll back or fix immediately"],
      "correct": 3,
      "explanation": "Response."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Operating the release",
      "question": "Bookings per hour drop to zero after a release, but there are no errors. Which practice spots this?",
      "options": ["Unit testing", "Writing ADRs", "Monitoring business metrics", "Reviewing the README"],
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
      "options": ["A rollback", "A canary release", "Operational handover", "A data migration"],
      "correct": 2,
      "explanation": "Handover."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Operating the release",
      "question": "Which three things does production monitoring watch?",
      "options": ["Lunch orders and team mood", "Errors, performance, business metrics", "Fonts and page styling choices", "Meeting length and their count"],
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
      "options": ["Exciting and high-risk", "Boring: predictable and reversible", "Untested but quick to ship", "Irreversible once it's started"],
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
      "options": ["Regression suites aren't allowed post-deploy", "Smoke tests should be quick critical-path checks", "Smoke tests are actually slower to run", "There's no real reason not to"],
      "correct": 1,
      "explanation": "Speed."
    },
    {
      "topic": "release-management-and-production-readiness",
      "section": "Operating the release",
      "question": "Why monitor business metrics as well as errors?",
      "options": ["Some failures halt the business without errors", "Error tracking already covers every failure", "Business metrics are decoration for leaders", "There's no real reason to include them"],
      "correct": 0,
      "explanation": "Silent failures."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Documentation as code",
      "question": "The deployment steps exist in the README, a wiki page and a pinned chat message, and they differ. What's missing?",
      "options": ["More copies, kept in sync", "A clearer page layout", "A changelog for the wiki", "A single source of truth"],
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
      "options": ["User acceptance testing", "Load testing", "Automated docs validation", "A rollback"],
      "correct": 2,
      "explanation": "Validation."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Operational documentation",
      "question": "At 3 am the disk fills up, and the on-call engineer follows six written steps to fix it. Which document?",
      "options": ["An ADR", "A runbook", "A user guide", "An ERD"],
      "correct": 1,
      "explanation": "Runbook."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Operational documentation",
      "question": "'Error E42 → expired token → ask the user to sign in again.' Which document is this from?",
      "options": ["The release changelog", "An ADR on auth tokens", "A troubleshooting guide", "The system test plan"],
      "correct": 2,
      "explanation": "Troubleshooting."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Operational documentation",
      "question": "An auditor asks how guest data is protected and retained. Which documentation answers?",
      "options": ["The end-user guide", "The release changelog", "The README, and nothing else", "Security/compliance docs"],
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
      "options": ["A changelog entry", "A user guide note", "A smoke test", "A tech debt register"],
      "correct": 3,
      "explanation": "Debt register."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Technical debt and knowledge transfer",
      "question": "What three things should each technical debt entry record?",
      "options": ["Only the author's name", "Only the date it was found", "Nothing — the title is enough", "The weakness, its impact, the plan"],
      "correct": 3,
      "explanation": "Contents."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Technical debt and knowledge transfer",
      "question": "Leadership must choose which weaknesses to fix this quarter. What helps them decide?",
      "options": ["Guessing from experience", "The product logo", "A debt register showing impact", "Nothing in particular"],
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
      "options": ["Email updates, and nothing else", "Status meetings only", "Recorded videos only", "Docs, walkthroughs and pairing"],
      "correct": 3,
      "explanation": "Methods."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Handover and retrospectives",
      "question": "Your team hands the booking platform to another team. What must the handover give them?",
      "options": ["Only the repository URL", "A goodbye email to the team", "All they need to own the system", "Nothing — they'll work it out"],
      "correct": 2,
      "explanation": "Handover."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Handover and retrospectives",
      "question": "After a rocky release, the team reviews what went well and what to improve, then assigns actions. What is this?",
      "options": ["A post-release retrospective", "A blame session for the team", "A rollback of the release", "A canary release"],
      "correct": 0,
      "explanation": "Retrospective."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Handover and retrospectives",
      "question": "A retrospective produces only complaints. What's missing?",
      "options": ["More detailed complaints", "Nothing — that's normal", "Concrete actions to improve", "A new project logo"],
      "correct": 2,
      "explanation": "Actions."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Practical: hand over an application",
      "question": "During the handover practical, the receiving team has to call you to learn how to deploy. What should you do?",
      "options": ["Add the deploy steps to the docs", "Keep answering calls as needed", "Ignore it — they'll learn", "Deploy it for them each time"],
      "correct": 0,
      "explanation": "Close the gap."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Practical: hand over an application",
      "question": "What does success look like in the handover practical?",
      "options": ["The receiving team runs it with no verbal help", "You stay on call for them permanently", "The app is retired after the handover", "The receiving team rebuilds it from scratch"],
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
      "options": ["No — Level 3 is needed in each core area", "Yes — a 95% quiz average is enough", "Only if the capstone score is high", "Yes — quizzes are the main measure"],
      "correct": 0,
      "explanation": "Competency."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Assessment and completion",
      "question": "Which two assessment areas carry the most weight alongside the capstone (20% each)?",
      "options": ["Practicals and testing/UAT competency", "Knowledge checks and documentation", "Integration and the quizzes", "None — they're all equal"],
      "correct": 0,
      "explanation": "Weights."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Assessment and completion",
      "question": "What is the course's ultimate test of an engineer's work?",
      "options": ["It's the most extensive code in the team", "It was finished before anyone else's", "Others can run, test and extend it without them", "It has the most comments of any project"],
      "correct": 2,
      "explanation": "Ultimate test."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Level 3 exit criteria",
      "question": "Which ability marks Level 3 completion?",
      "options": ["Writing a README with some help from a senior", "Running manual tests with guidance from a mentor", "Independently running integration, testing, UAT, docs, release", "Learning what HTTP is and how requests work"],
      "correct": 2,
      "explanation": "Level 3."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Level 3 exit criteria",
      "question": "Besides doing the work, what must a Level 3 engineer communicate?",
      "options": ["Only good news, to keep morale up", "Risks, with evidence for decisions", "Nothing — leads communicate", "Only deadlines and dates"],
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
      "options": ["Runbooks are optional for most teams", "Authors should always be woken up anyway", "Good ops docs remove single points of knowledge", "Nothing in particular about the team"],
      "correct": 2,
      "explanation": "Value."
    },
    {
      "topic": "documentation-governance-and-engineering-ownership",
      "section": "Documentation as code",
      "question": "Why should every document have an owner?",
      "options": ["Without one, it drifts out of date", "Owners make the docs longer", "Markdown requires an owner", "There's no real reason"],
      "correct": 0,
      "explanation": "Drift."
    },

    // 2026-12-12: replacement set.
    {"topic":"advanced-integration-and-system-reliability","section":"Resilience patterns","question":"The timeout and retry below behaved exactly as configured, yet the guest paid twice. Which fix addresses the root cause?","options":["Send an idempotency key so payments treats the retry as the same charge","Remove the timeout so the client always waits for the first reply","Add a circuit breaker so the second attempt is never sent at all","Raise the timeout to 30 s and keep retrying without any other change"],"correct":0,"explanation":"The first call was slow, not lost, so the retry created a second charge. An idempotency key makes a repeated request safe; removing the timeout breaks the 'never wait forever' rule, and a breaker only stops calls to a failing service.","code":"Incident 3141 - double charge at checkout\nClient config: timeout 5 s, retries 2, delays 1 s then 2 s\nHeaders sent on every attempt: Authorization, Content-Type\n\n02:14:03  booking-svc -> payments  POST /charges  amount=120.00\n02:14:08  booking-svc  no reply after 5 s -> timeout\n02:14:09  booking-svc -> payments  POST /charges  amount=120.00 (retry 1)\n02:14:09  payments     201 Created  charge ch_88\n02:14:11  payments     201 Created  charge ch_87 (late reply to first call)\n02:14:11  guest statement shows two charges of 120.00"},
    {"topic":"advanced-integration-and-system-reliability","section":"Resilience patterns","question":"Which retry policy matches the lesson's guidance for this loyalty-points call?","options":["Policy A, because more attempts give more chances to succeed","Policy B, because equal waits keep the behaviour predictable","Policy C, because each wait is longer than the one before it","Policy D, because the call eventually always gets through"],"correct":2,"explanation":"The lesson says to retry a temporary failure with increasing delays, which gives an overloaded service room to recover. A and D hammer it, and D never gives up; B's delays don't increase.","code":"Retry policies proposed for the loyalty-points call\nEvery attempt has a 2 s timeout.\nThe loyalty service is often briefly overloaded for a few\nseconds at peak times, then recovers by itself.\n\nPolicy A: retry 10 times with no delay between attempts\nPolicy B: retry 3 times, waiting 1 s, 1 s, 1 s\nPolicy C: retry 3 times, waiting 1 s, 2 s, 4 s\nPolicy D: retry every 500 ms, forever, until it succeeds"},
    {"topic":"advanced-integration-and-system-reliability","section":"Resilience patterns","question":"What happens to the homepage's call at 10:00:45?","options":["It is sent and waits for the full timeout before failing","It is not sent; it fails fast while the breaker is open","It is retried with growing delays until the service answers","It is held in the breaker and delivered when it closes"],"correct":1,"explanation":"An open circuit breaker stops calling the failing service for a while so it can recover, so the call fails fast instead of waiting; only after the open period does a trial call go through.","code":"Circuit breaker - recommendations-svc\nfailure threshold ....... 5 failures within 30 s\nopen duration ........... 60 s\n\n10:00:00-10:00:20  6 calls to recommendations-svc time out\n10:00:20  breaker OPEN\n10:00:45  homepage asks for recommendations\n10:01:20  breaker allows one trial call through"},
    {"topic":"advanced-integration-and-system-reliability","section":"Resilience patterns","question":"Which statement about the four resilience patterns is false?","options":["Timeouts stop a caller from waiting forever for a reply","A circuit breaker gives a failing service time to recover","Retry delays should grow after each failed attempt","Retries make a request that isn't idempotent safe to repeat"],"correct":3,"explanation":"Retries are what make repetition happen; idempotency is the pattern that makes a repeated request safe. Without it, a retry can duplicate effects such as a charge."},
    {"topic":"advanced-integration-and-system-reliability","section":"Resilience patterns","question":"A reviewer must flag one note as a defect against the lesson's resilience patterns. Which note?","options":["Note 2, because retries should always happen with no delay","Note 3, because the key should change on every new attempt","Note 1, because a hung rooms-svc can hold the request forever","Note 4, because breakers should never block any calls at all"],"correct":2,"explanation":"Timeouts mean never waiting forever, so a missing timeout is the defect. Increasing delays, a stable idempotency key per booking and a breaker are exactly what the lesson recommends.","code":"Code review notes - rooms-svc integration (PR 412)\n1. Calls rooms-svc with no timeout configured.\n2. On a 503, retries 3 times after 2 s, 4 s and 8 s.\n3. Sends Idempotency-Key: <bookingId> on every attempt.\n4. Breaker opens after 5 failures, stays open for 60 s.\n5. Logs every attempt with the booking id and status.\n6. Validates the rooms-svc response before saving it.\n7. Uses HTTPS and authenticates to rooms-svc with a token."},
    {"topic":"advanced-integration-and-system-reliability","section":"Resilience patterns","question":"Rooms-svc is down. Which change most directly stops the outage spreading to the search pages?","options":["Add a circuit breaker so calls fail fast while it is down","Raise retries to 6 so more bookings eventually go through","Remove the timeout so each thread waits for rooms-svc","Send an idempotency key with every rooms-svc attempt"],"correct":0,"explanation":"Each booking burns about 15 s of a shared thread on a service that is fully down. A circuit breaker stops the calls for a while so threads are freed; more retries or no timeout make it worse, and idempotency doesn't affect waiting.","code":"Status during rooms-svc outage (20 min)\ntimeout per attempt ...... 2 s\nretries .................. 3 (waits 1 s, 2 s, 4 s)\ncircuit breaker .......... none\nbooking requests/min ..... 600\nworker threads ........... 200 (shared with search)\n\nobserved: every booking now takes about 15 s, then fails\nobserved: threads exhausted, search pages also time out"},
    {"topic":"advanced-integration-and-system-reliability","section":"Practical: a resilient integration","question":"Which requirement of the practical does Test 4 show is not met?","options":["Using timeouts, so it never waits forever for payments","Retrying temporary failures with increasing delays","Clear logging that ties each attempt to its booking","Idempotency, so repeated requests don't duplicate data"],"correct":3,"explanation":"The practical requires no duplicated transactions. Two rows from one repeated request means repeats aren't safe, which is the idempotency gap; Tests 1, 2 and 5 already show timeouts, retries and logging working.","code":"Practical: resilient integration - test run\nTest 1  payments slow (10 s)     client gave up after 3 s      PASS\nTest 2  payments 503 once        retried after 1 s, succeeded  PASS\nTest 3  payments down 5 min      breaker open, fast failures   PASS\nTest 4  same request sent twice  two booking rows created      FAIL\nTest 5  every attempt logged with the booking id              PASS\nTest 6  bad payload from payments rejected, nothing saved      PASS\nResult: 5 of 6 passed"},
    {"topic":"advanced-integration-and-system-reliability","section":"Practical: a resilient integration","question":"In the practical, payments fails after the booking is saved but before the charge is confirmed, and the client retries. Which outcome meets the practical's goal?","options":["Each retry creates a new booking row so no attempt is lost","The retry reuses the same key, so at most one charge exists","The client retries forever until payments finally confirms","The logs are cleared so the failed attempt leaves no trace"],"correct":1,"explanation":"The practical asks for an integration that survives failures without corrupting data or duplicating transactions, using timeouts, retries, idempotency and clear logging. A stable idempotency key makes the retry safe."},
    {"topic":"advanced-integration-and-system-reliability","section":"Synchronous, asynchronous and event-driven","question":"Which mapping of integration style to each item is right?","options":["I1 sync call, I2 async queue, I3 webhook, I4 event-driven","I1 async queue, I2 sync call, I3 event published by us, I4 webhook","I1 sync call, I2 webhook, I3 async queue, I4 event-driven","I1 sync call, I2 async queue, I3 event-driven, I4 webhook"],"correct":0,"explanation":"The guest waits for availability (synchronous), the email can be queued (asynchronous), a provider's HTTP callback is a webhook, and several services reacting to 'booking cancelled' is event-driven.","code":"Booking platform - integration choices\n\nI1  Check room availability while the guest waits\n    on the search page for an answer.\nI2  Send the confirmation email after a booking;\n    the guest shouldn't wait for it.\nI3  The payment provider calls our URL to tell us\n    a refund has settled.\nI4  Loyalty, analytics and email all react when\n    a booking is cancelled."},
    {"topic":"advanced-integration-and-system-reliability","section":"Synchronous, asynchronous and event-driven","question":"Why did bookings keep succeeding while the email worker was down?","options":["The email call was synchronous but had a very long timeout","A circuit breaker skipped the email step while it was down","Booking sent a message and carried on without waiting for it","The provider resent each email by webhook once it recovered"],"correct":2,"explanation":"With asynchronous messaging the sender drops a message on a queue and carries on. The queue held the messages until the worker came back, so booking never depended on the email worker being up.","code":"08:00  booking-svc puts 'send-confirmation' messages on email-queue\n08:05  email-worker crashes\n08:05-08:40  bookings keep succeeding\n08:05-08:40  email-queue depth rises to 1,240\n08:41  email-worker restarted\n08:41-08:52  queue drains to 0\n08:52  all 1,240 guests have received their emails\n08:52  no booking failed during the incident"},
    {"topic":"advanced-integration-and-system-reliability","section":"Synchronous, asynchronous and event-driven","question":"Reading the provider's note, which pair of design decisions does your endpoint need?","options":["Poll the provider every second instead of receiving any calls","Treat repeated events as safe, and verify and validate each call","Accept every request quickly and trust its body as it arrives","Reply 2xx only after a manual check, however long that takes"],"correct":1,"explanation":"This is a webhook. Because the provider resends after a missed reply, duplicates must be handled idempotently, and because anyone can call the URL, integration security says authenticate callers and validate input.","code":"Provider docs - payment.settled notification\n\nOnce a payment settles, we send an HTTP POST to the\nURL you registered, for example /hooks/payments.\nThe body names the event and the paymentId.\nWe expect a 2xx reply within 10 s.\nIf we don't get one, we send the same event again later.\nAnyone who knows your URL can also send it requests."},
    {"topic":"advanced-integration-and-system-reliability","section":"Synchronous, asynchronous and event-driven","question":"Booking calls email, loyalty and analytics one after another over HTTP, and a slow loyalty service makes every booking slow. Which redesign removes booking's dependence on each consumer?","options":["Call all three in parallel and give each a longer timeout","Add more retries with growing delays to the loyalty call","Have the three services poll booking's database every second","Publish a 'booking created' event that each service reacts to"],"correct":3,"explanation":"In event-driven integration the booking service publishes an event and carries on; consumers react on their own time, so one slow consumer no longer slows the booking."},
    {"topic":"advanced-integration-and-system-reliability","section":"Synchronous, asynchronous and event-driven","question":"Which statement about integration styles is false?","options":["A synchronous HTTP call makes the caller wait for the reply","A message queue lets the sender carry on straight away","A webhook is a queue that your service polls for new events","In event-driven designs, other services react to events"],"correct":2,"explanation":"A webhook is an HTTP callback that the provider sends to you when an event happens; you don't poll it. The other three statements match the lesson."},
    {"topic":"advanced-integration-and-system-reliability","section":"Monoliths and distributed systems","question":"Based on the lesson, what is the strongest argument against this proposal?","options":["Splitting adds network failures and complexity for no real gain","Monoliths can't be tested, so services would be needed anyway","Distributed services can't share data, so features would break","A monolith can't be deployed more than once a week by design"],"correct":0,"explanation":"Distribution pays off when teams need to scale and deploy independently. One small team with steady load gets none of that, but still takes on network failures and complexity; a monolith is simpler to build and deploy.","code":"Team proposal - \"split the app into 14 services\"\n\nTeam size ................ 4 developers, one team\nDeploys .................. once a week, all together\nTraffic .................. steady and low\nScaling problems ......... none so far\nOps experience ........... little with networked systems\nReason given ............. \"services are more modern\""},
    {"topic":"advanced-integration-and-system-reliability","section":"Monoliths and distributed systems","question":"After the split into services, which ticket only exists because of the move to a distributed architecture?","options":["T1, because page text now comes from several teams","T3, because each service now rounds numbers differently","T6, because services can't share validation rules at all","T2, because calls between services now cross the network"],"correct":3,"explanation":"Splitting a monolith means parts talk over the network, which can fail. T2 is a network failure between services; the others are ordinary defects that could happen in any architecture.","code":"Tickets opened in the month after the split\n\nT1  Typo in the booking confirmation page\nT2  1 in 200 bookings fail with 'connection reset' calling rooms-svc\nT3  Tax total is rounded the wrong way\nT4  Search results are not sorted by price\nT5  Password reset email has the wrong logo\nT6  Date picker allows dates in the past\nNo code in the affected features was changed."},
    {"topic":"advanced-integration-and-system-reliability","section":"Monoliths and distributed systems","question":"Which statement about monoliths and distributed systems is false?","options":["A monolith runs as one application and is simpler to deploy","A monolith lets each team scale and deploy its part separately","Services let separate teams deploy their parts independently","Moving to services adds network failures and complexity"],"correct":1,"explanation":"Independent scaling and deployment is the benefit of a distributed architecture. A monolith is one application, deployed as one unit."},
    {"topic":"advanced-integration-and-system-reliability","section":"Versioning and contract testing","question":"Which part of the proposed change breaks backward compatibility, and what is the safe path?","options":["Renaming checkIn breaks 3.2; keep checkIn in v1, rename in v2","Adding loyaltyTier breaks 3.2; ship the rename alone in v1","Neither breaks anything, because the URL stays the same","Both break 3.2, so the app must be updated before release"],"correct":0,"explanation":"Old clients still read checkIn, so renaming it in place breaks them. Adding an optional field doesn't. Versioning lets you make the rename in a new version while v1 keeps working.","code":"Bookings API - proposed change to GET /v1/bookings/{id}\n\nResponse today:\n  id, guestName, checkIn, checkOut, roomType\nProposed response (same /v1 URL):\n  id, guestName, arrivalDate, checkOut, roomType,\n  loyaltyTier (added, optional)\nChange: checkIn renamed to arrivalDate, loyaltyTier added\n\nMobile app 3.2 (40% of guests) reads checkIn."},
    {"topic":"advanced-integration-and-system-reliability","section":"Versioning and contract testing","question":"What does the failed verification tell the bookings-api team?","options":["The mobile app must now be changed to match build 918","The contract test is flaky and should be run again","Their change would break what the mobile app expects","The consumer is out of date, so its contract can be deleted"],"correct":2,"explanation":"Contract testing checks that a provider still meets what each consumer expects. The failure says build 918 would break the mobile app, so it shouldn't ship as it is.","code":"Contract (consumer: mobile-app, provider: bookings-api)\nInteraction: get booking 42\n  request:   GET /v1/bookings/42\n  expects:   status 200\n             body.id is 42\n             body.checkIn is a date\n             body.roomType is a string\n\nProvider build 918 - verification FAILED\n  body.roomType missing (provider now returns body.room.type)"},
    {"topic":"advanced-integration-and-system-reliability","section":"Versioning and contract testing","question":"Provider and consumer unit tests all pass, but after release the consumer breaks because the provider changed a field. Why would contract testing have caught it when unit tests didn't?","options":["It runs every test against production after each release","It checks the provider against what each consumer expects","It replays real traffic to check the provider is fast enough","It blocks every change to the provider's response format"],"correct":1,"explanation":"Each side's unit tests only check that side. A contract test such as Pact checks that the provider still meets each consumer's expectations, which is exactly the mismatch that broke here."},
    {"topic":"advanced-integration-and-system-reliability","section":"Versioning and contract testing","question":"Old mobile clients keep calling POST /v1/bookings unchanged. Which proposed changes to v1 keep backward compatibility?","options":["C1, C2 and C3","C1, C3 and C4","C3 and C5 only","C1 and C3 only"],"correct":3,"explanation":"Backward compatibility means the new version still accepts what old clients send and still gives them what they use. Optional additions (C1, C3) are safe; a new required field, a removed field and a rename all break old clients.","code":"Proposed changes to POST /v1/bookings\n\nC1  Request: add an optional 'notes' field\nC2  Request: make 'phone' required (old clients don't send it)\nC3  Response: add an extra 'bookingRef' field\nC4  Response: remove the 'roomType' field clients display\nC5  Request: rename 'guests' to 'guestCount'\n\nOld clients will not be updated for six months."},
    {"topic":"advanced-integration-and-system-reliability","section":"Versioning and contract testing","question":"Contract tests show 2 of 5 consumers still read a field the provider wants to drop. What is the best action?","options":["Drop it now; the failing contracts are the consumers' problem","Delete the two failing contracts so the build goes green","Keep it in the current version and drop it in a new version","Rename the field so the two consumers fail less obviously"],"correct":2,"explanation":"Versioning lets you change an API without breaking existing clients. The contract failures are the warning; deleting them hides the break instead of avoiding it."},
    {"topic":"advanced-integration-and-system-reliability","section":"Observability and security","question":"The booking below was slow. What does this trace show?","options":["Almost all the time went on the bank call inside payments","Booking-svc's own code spent 4,210 ms on the request","Rooms-svc was slow while checking room availability","The email queue was too slow to accept the message"],"correct":0,"explanation":"Distributed tracing follows one request across services. 3,790 of the 4,210 ms is the bank-gateway authorisation that payments made; the total on booking-svc includes its children.","code":"Trace 7f3a   POST /bookings   total 4,210 ms\n\nbooking-svc       handle request          4,210 ms\n  rooms-svc       GET /availability         120 ms\n  pricing-svc     POST /quote                95 ms\n  payments-svc    POST /charges           3,850 ms\n    bank-gateway  authorise               3,790 ms\n  email-queue     publish                     8 ms\nbooking-svc own work (not in any child)     137 ms"},
    {"topic":"advanced-integration-and-system-reliability","section":"Observability and security","question":"Which mapping of items to practices is right?","options":["A monitoring, B logging, C logging, D tracing","A logging, B tracing, C monitoring, D monitoring","A tracing, B monitoring, C logging, D logging","A logging, B monitoring, C monitoring, D tracing"],"correct":3,"explanation":"Logging records what happened (A); monitoring tracks metrics and alerts (B and C); distributed tracing follows one request across services (D).","code":"Ops review - four things we looked at\n\nA  \"14:02:11 ERROR payments: card declined, booking 5531\"\nB  Graph: error rate per minute for the last 24 h\nC  Rule: error rate above 2% for 5 min pages the on-call\nD  Request 7f3a followed through booking, rooms, payments\n   and email, with the time spent in each\n\nPractices: logging, monitoring, distributed tracing"},
    {"topic":"advanced-integration-and-system-reliability","section":"Observability and security","question":"Which risk remains after this review?","options":["Traffic to the endpoint can be read in transit","A forged 'payment settled' call could be trusted","A repeated event can mark a booking as paid twice","Failed events leave no trace for troubleshooting"],"correct":1,"explanation":"Without checking the signature the caller isn't authenticated, and without checking the amount the input isn't validated, so a fake call could mark a booking paid. HTTPS, duplicate handling and logging are already in place.","code":"POST /hooks/payments handler - review checklist\n\n[x] Served over HTTPS only\n[ ] Signature header checked against the shared secret\n[x] Payload logged with its event id\n[ ] Amount and currency checked against the booking\n[x] Duplicate event ids ignored\n[x] Reply sent within 10 s"},
    {"topic":"advanced-integration-and-system-reliability","section":"Observability and security","question":"Logs show 'timeout calling pricing' 300 times in two hours, but nobody noticed until guests complained. What was missing?","options":["Monitoring of the error rate with an alert on it","More detailed log lines for each failed pricing call","Distributed tracing across the pricing service","A contract test between booking and pricing"],"correct":0,"explanation":"Logging recorded the failures, but nothing tracked the metric or alerted on it. Monitoring tracks metrics and alerts, which is what gets a person to look."},
    {"topic":"advanced-integration-and-system-reliability","section":"Observability and security","question":"Which statement about integration security is false?","options":["Callers of an integration should be authenticated","Traffic between services should be encrypted","Input from our own internal services needn't be validated","A webhook body should be checked before it is acted on"],"correct":2,"explanation":"The lesson says integration security means validating every input, whoever sends it. Trusting a service just because your company wrote it lets one bad or compromised service corrupt others."},
    {"topic":"advanced-integration-and-system-reliability","section":"Why should you know this?","question":"Which three practices produced these good outcomes, in order W1, W2, W3?","options":["Retries, timeouts, logging","Idempotency, circuit breaker, distributed tracing","Idempotency, retries, monitoring alerts","Circuit breaker, idempotency, distributed tracing"],"correct":1,"explanation":"Idempotency makes a duplicate message safe (W1), a circuit breaker stops calling a failing service for a while (W2), and distributed tracing shows which service made a request slow (W3).","code":"Weekly reliability review - booking platform\n\nW1  A payment webhook was delivered twice,\n    but the guest was charged only once.\nW2  Recommendations kept failing, so calls to it\n    stopped for 60 s and the homepage stayed fast.\nW3  A slow checkout was pinned to one call inside\n    payments within five minutes."},
    {"topic":"advanced-integration-and-system-reliability","section":"Resilience patterns","question":"What is wrong with this retry behaviour?","options":["The delays should stay the same instead of growing","It should keep retrying until the card is accepted","It should have used a circuit breaker instead of a timeout","It retries a failure that isn't temporary at all"],"correct":3,"explanation":"Retries help with temporary failures. An invalid card number fails the same way every time, so retrying only wastes time and shows the guest the wrong message.","code":"booking-svc -> payments retry log\n\n10:12:01  POST /charges  -> 400 Bad Request \"card number invalid\"\n10:12:02  retry 1        -> 400 Bad Request \"card number invalid\"\n10:12:04  retry 2        -> 400 Bad Request \"card number invalid\"\n10:12:08  retry 3        -> 400 Bad Request \"card number invalid\"\n10:12:08  give up, show \"Please try later\" to the guest\n\nRetry rule in config: retry any failed call 3 times"},
    {"topic":"advanced-integration-and-system-reliability","section":"Resilience patterns","question":"The guest got two confirmation emails. Which pattern prevents the repeat?","options":["A shorter timeout on the email provider call","Retries with increasing delays on the queue","Idempotency: skip messages already handled","A circuit breaker around the email provider"],"correct":2,"explanation":"In distributed systems a message can arrive twice. Making the consumer idempotent, for example by remembering handled message ids, makes the redelivery harmless.","code":"email-queue consumer log\n\n09:10:01  received msg 551 (send confirmation, booking 7781)\n09:10:02  email sent to guest\n09:10:02  worker crashed before acknowledging msg 551\n09:10:30  msg 551 redelivered by the queue\n09:10:31  email sent to guest\n09:10:31  msg 551 acknowledged"},
    {"topic":"advanced-integration-and-system-reliability","section":"Monoliths and distributed systems","question":"After the split, which new failure is the team most clearly now exposed to?","options":["Pricing can be slow or unreachable when booking calls it","Booking can no longer be tested before release","The two teams can no longer deploy on their own","Pricing can no longer be scaled separately from booking"],"correct":0,"explanation":"Independent deployment and scaling are the gains. The cost is that a function call became a network call, which can fail or be slow, so timeouts and retries are now needed.","code":"Before: one booking application, one deploy\n  booking -> pricing was an in-process method call\nAfter: booking-svc and pricing-svc deployed separately\n  booking -> pricing is an HTTP call over the network\nTeams: booking team and pricing team now release on\n  their own schedules\nSince the split:\n  pricing deploys 3 times a week, booking once a week"},
    {"topic":"advanced-testing-and-uat-governance","section":"Risk-based testing","question":"With five testing days left, which ordering of effort fits risk-based testing?","options":["Payments first, then refunds, login and multi-room, theme and help last","Help page and theme first, since they are quickest to finish","Every area gets one day, so the coverage stays even","Multi-room first, then theme, as they change most often"],"correct":0,"explanation":"Risk-based testing puts most effort where failure would do most harm or is most likely. Payments is high on both; low-impact, low-likelihood areas such as help text come last.","code":"Risk register - booking platform, 5 testing days left\n\nArea                  Likelihood   Impact of failure\nCard payments         High         High (money)\nRefund calculation    Medium       High (money)\nLogin and security    Medium       High (security)\nMulti-room booking    High         Medium (complex workflow)\nHelp page text        Low          Low\nAdmin colour theme    Medium       Low"},
    {"topic":"advanced-testing-and-uat-governance","section":"Risk-based testing","question":"Which statement about risk-based testing is false?","options":["Money handling and security are typical high-risk areas","Complex workflows usually deserve more test effort","Only likelihood counts; the harm a failure causes doesn't","An area that fails often deserves more attention"],"correct":2,"explanation":"Risk-based testing weighs both how likely a failure is and how much harm it would do. A rarely failing payment flow still deserves effort because the impact is severe."},
    {"topic":"advanced-testing-and-uat-governance","section":"Risk-based testing","question":"What is wrong with this test plan?","options":["It spends too little effort on the FAQ pages","Effort runs opposite to risk: payments and workflows get least","It should test every area for exactly the same time","Password reset should be dropped to free up a day"],"correct":1,"explanation":"The plan spends most time where failure does least harm. Risk-based testing would put the most effort on payments, security and the complex group-booking workflow.","code":"Test effort plan - release 4.0 (10 tester-days)\n\nArea                       Effort   Note\nFAQ and help pages         4 days   \"easy to test thoroughly\"\nFooter and About page      2 days\nMarketing banner           2 days\nCard payments              1 day    \"worked last time\"\nPassword reset             1 day\nGroup booking workflow     0 days   \"too complex to test\""},
    {"topic":"advanced-testing-and-uat-governance","section":"Risk-based testing","question":"A release changes password reset, the footer colour and an internal monthly report. Where should the extra test time go?","options":["The footer, because every guest sees it on every page","The monthly report, because it is used least often","All three equally, because each one has changed","Password reset, because a failure there is a security risk"],"correct":3,"explanation":"Risk-based testing spends effort where failure would do the most harm. A broken password reset is a security problem; a wrong footer colour is not."},
    {"topic":"advanced-testing-and-uat-governance","section":"Risk-based testing","question":"Using both likelihood and harm, which area should get the most test effort?","options":["Profile photo upload, as it is easy to automate","Loyalty points, as it handles money and fails rarely","Group booking, as it fails often and handles money","All four equally, so nothing is missed this time"],"correct":2,"explanation":"Group booking scores high on likelihood (most defects) and on harm (money in a complex workflow). Loyalty has money but rarely fails; photo upload fails but does little harm.","code":"Defects found in the last three releases\n\nArea                     Defects   Handles money?\nGroup booking workflow   14        yes\nProfile photo upload     9         no\nLoyalty points           2         yes\nFooter links             0         no\n\nGroup booking is a long, multi-step process."},
    {"topic":"advanced-testing-and-uat-governance","section":"Specialised testing","question":"Which mapping of each test to its type is right?","options":["T1 performance, T2 security, T3 accessibility, T4 workflow","T1 security, T2 performance, T3 accessibility, T4 workflow","T1 performance, T2 workflow, T3 security, T4 accessibility","T1 performance, T2 security, T3 workflow, T4 accessibility"],"correct":0,"explanation":"Many users at once is performance and load; reaching another guest's data is security; keyboard and screen reader use is accessibility; a long multi-step process run end to end is business workflow validation.","code":"Test log - release 4.1\n\nT1  2,000 virtual users book rooms at once;\n    p95 response time recorded at 1.8 s\nT2  Tester changes the booking id in the URL and\n    tries to open another guest's booking\nT3  Tester completes checkout using only a keyboard\n    and a screen reader\nT4  Booking -> payment -> invoice -> refund -> email,\n    run end to end as one journey"},
    {"topic":"advanced-testing-and-uat-governance","section":"Specialised testing","question":"What should the team conclude from this load test?","options":["It passes, because it meets the target at expected load","It passes, because errors stay under 10% at every level","It fails, because p95 should be under 1 s at every level","It meets expected load but fails at peak, so it isn't ready"],"correct":3,"explanation":"Performance and load testing checks response times at both expected and peak load. At 500 users it meets the target, but at the 1,500-user peak p95 is 6.8 s with 7% errors.","code":"Load test - checkout\nTarget: p95 under 2 s at the expected 500 users,\n        and handle the peak of 1,500 users\n\nUsers    p95 (s)   Errors\n  250    0.9       0%\n  500    1.6       0%\n1,000    2.4       0.5%\n1,500    6.8       7%"},
    {"topic":"advanced-testing-and-uat-governance","section":"Specialised testing","question":"Which specialised test should have found this before release?","options":["Performance and load testing of the invoice page","Security testing of who can open which invoice","Accessibility testing of the invoice page","Complex business workflow validation of invoicing"],"correct":1,"explanation":"Security testing finds vulnerabilities before attackers do, such as reaching someone else's data by changing an id. Speed, accessibility and the end-to-end journey were all fine.","code":"Incident report - week 22\n\nA guest noticed that changing the number in\n  /bookings/10442/invoice to /bookings/10443/invoice\nshowed another guest's invoice, with name and address.\nThe page loaded quickly, worked with a screen reader,\nand the booking-to-invoice journey had passed end to end.\nThe defect was live for three weeks."},
    {"topic":"advanced-testing-and-uat-governance","section":"Specialised testing","question":"Which kind of testing does this UAT feedback show was missing?","options":["Accessibility testing for people with disabilities","Performance testing, since the page responds slowly","Security testing, since card fields were exposed","Load testing at the expected number of users"],"correct":0,"explanation":"Accessibility testing checks that people with disabilities can use the system. A screen-reader user who can't complete checkout is exactly that failure.","code":"UAT feedback - checkout page\n\nTester 4 (uses a screen reader):\n  \"The pay button is announced only as 'button'.\"\n  \"I can't tell which field the error message is about.\"\n  \"I couldn't move to the card fields with the keyboard.\"\nTesters 1-3: no problems found using a mouse.\nResult: tester 4 could not complete a booking."},
    {"topic":"advanced-testing-and-uat-governance","section":"Specialised testing","question":"Every step passes on its own, yet guests' refunds go missing. Which gap does this show?","options":["Performance testing of the refund API under load","Security testing of who may request a refund","Validating the whole multi-step workflow end to end","Accessibility testing of the cancellation screen"],"correct":2,"explanation":"Complex business workflow validation checks that long, multi-step processes work end to end. Each step was tested alone, so the hand-offs between steps were never checked.","code":"Refund process - test results\n\nStep 1  Cancel booking (unit and API tests) .......... PASS\nStep 2  Calculate refund (unit tests) ................ PASS\nStep 3  Send refund to payment provider (API) ........ PASS\nStep 4  Update invoice (unit tests) .................. PASS\nStep 5  Email the guest (API tests) .................. PASS\nProduction: refunds are sent, but the invoice still\n  shows 'paid' and finance never books the refund."},
    {"topic":"advanced-testing-and-uat-governance","section":"Regression and coverage","question":"Pull requests now wait about five hours. Which regression strategy fits the lesson?","options":["Drop e2e-full and load, as unit tests cover every module","Unit and API on every change; e2e and load nightly or pre-release","Run e2e-full only on each PR and drop the unit suite","Run every suite once a week so developers aren't blocked"],"correct":1,"explanation":"An automated regression strategy decides which tests run on every change and which run nightly or before release. Fast suites give quick feedback on each change; slow ones still run before release.","code":"Regression suites - booking platform\n\nSuite      Tests   Runtime   Covers\nunit       1,800   3 min     every module\napi          420   9 min     booking, payments, rooms\ne2e-full     260   3 h       every user journey\nload          12   2 h       checkout at peak\n\nCurrent set-up: every suite runs on every pull request."},
    {"topic":"advanced-testing-and-uat-governance","section":"Regression and coverage","question":"What does requirements coverage analysis tell you to do next?","options":["Remove two of R4's tests, as it has too many","Add tests to R1, which has the fewest cases","Nothing, since every test case is linked","Write tests for R3 and R6, which have none"],"correct":3,"explanation":"Coverage analysis checks that every requirement has tests and identifies gaps. R3 and R6 have no tests at all; having more tests on R4 isn't a gap.","code":"Requirements coverage - booking release 4.2\n\nRequirement                          Test cases\nR1  Book a room                      TC-01, TC-02\nR2  Free cancellation within 24 h    TC-07\nR3  50% fee for late cancellation    -\nR4  Pay by card                      TC-11, TC-12, TC-13\nR5  Refund to the original card      TC-15\nR6  Email confirmation               -"},
    {"topic":"advanced-testing-and-uat-governance","section":"Regression and coverage","question":"Payments tests run only nightly. During the day 40 changes merged and a payments bug wasn't found until release day. Which change to the regression strategy helps most?","options":["Run the nightly suite once a week instead","Stop merging changes to payments during the day","Move the fast payments tests into the every-change set","Remove payments tests from the nightly suite"],"correct":2,"explanation":"The strategy decides what runs on every change. Payments is high risk, so its fast tests belong in the every-change set, giving feedback before 40 more changes pile on top."},
    {"topic":"advanced-testing-and-uat-governance","section":"Regression and coverage","question":"Which statement about regression and coverage is false?","options":["If every test passes, every requirement must be covered","Coverage analysis looks for requirements with no tests","Some regression tests run on every change, others nightly","Slow suites can be kept for nightly or pre-release runs"],"correct":0,"explanation":"Passing tests only show that the tests you have pass. A requirement with no tests at all is never checked, which is why coverage analysis is needed to find gaps."},
    {"topic":"advanced-testing-and-uat-governance","section":"Governing UAT","question":"Can UAT start on Monday as planned?","options":["Yes, because system testing is complete","No, because six minor defects are still open","Yes, as conditional acceptance covers the defect","No, the open critical defect must be fixed first"],"correct":3,"explanation":"A typical entry criterion is no open critical defects. The double charge blocks the start; minor defects don't, and conditional acceptance is an exit decision, not an entry one.","code":"UAT entry check - release 4.2 (planned start Monday)\n\nSystem testing complete ............ yes\nOpen critical defects ............... 1 (double charge on refund)\nOpen minor defects .................. 6\nUAT environment ready ............... yes\nUAT scenarios written ............... yes\nBusiness testers booked ............. yes"},
    {"topic":"advanced-testing-and-uat-governance","section":"Governing UAT","question":"Are the UAT exit criteria met?","options":["Yes, because all 48 scenarios were run","No, because D-35 is a critical defect still open","Yes, because 94% of the scenarios passed","No, because any failed scenario blocks the exit"],"correct":1,"explanation":"Exit criteria here are all scenarios run and no open critical defects. All were run, and minor defects don't block, but D-35 is critical and still open.","code":"UAT exit report - release 4.2\n\nScenarios planned / run ......... 48 / 48\nPassed .......................... 45\nFailed .......................... 3\n  D-31  minor     date format on invoice PDF\n  D-34  minor     tooltip typo on search page\n  D-35  critical  refund sent to the wrong card\nExit criteria: all scenarios run, no critical defects open"},
    {"topic":"advanced-testing-and-uat-governance","section":"Governing UAT","question":"What kind of decision is this message?","options":["Conditional acceptance with fixes due by a date","Entry criteria confirmed so UAT can start","A no-go recommendation backed by evidence","Exit criteria met with no known issues open"],"correct":0,"explanation":"Conditional acceptance is the business accepting with known issues to be fixed by a date. Two named issues and a fix date make this exactly that.","code":"From: Head of Operations\nTo: Release team\nSubject: Release 4.3\n\nWe accept release 4.3 for go-live on 3 June.\nKnown issues: D-41 (wrong year in invoice footer)\n              and D-44 (slow CSV export).\nBoth fixes to be delivered by 17 June.\nOwner of the fixes: release manager."},
    {"topic":"advanced-testing-and-uat-governance","section":"Governing UAT","question":"An auditor asks for evidence of what was tested and approved. Which item is NOT audit evidence?","options":["E1, because names and dates aren't needed for an audit","E3, because defects are not part of the approval","E4, because nothing records what was tested or approved","E6, because screenshots can't count as test records"],"correct":2,"explanation":"Audit evidence is records that show what was tested and approved. An unrecorded verbal comment can't show either to an auditor.","code":"UAT records - release 4.3\n\nE1  Scenario results with tester names, dates and outcomes\nE2  Signed acceptance from the Head of Operations\nE3  Defect log showing each defect's status and closure\nE4  Product owner said \"looks fine\" in a corridor chat\nE5  Archived copy of the go/no-go recommendation\nE6  Test data and screenshots stored with each scenario"},
    {"topic":"advanced-testing-and-uat-governance","section":"Governing UAT","question":"A critical defect is open and the steering group asks for a go/no-go. Which recommendation meets the lesson's standard?","options":["\"It feels nearly ready, so I'd go and fix things after launch.\"","\"No-go: D-35 is critical and open; evidence attached; retest on Fri.\"","\"The testers are tired, so let's go and see how guests react.\"","\"Go or no-go is up to you; I'll share the results next month.\""],"correct":1,"explanation":"A go/no-go recommendation must be clear and evidence-based. Only the no-go names the blocking defect, attaches evidence and says what happens next."},
    {"topic":"advanced-testing-and-uat-governance","section":"Governing UAT","question":"UAT is behind schedule and the project manager suggests starting UAT while system testing is still finding critical defects. What is the best response?","options":["Agree, as running both at once is quicker","Agree, but skip the exit criteria at the end","Decline, and cancel UAT for this release","Decline: entry criteria require system testing done"],"correct":3,"explanation":"Entry criteria say what must be true before UAT starts, such as system testing complete and no open critical defects. Starting early skips that control; cancelling UAT isn't the answer either."},
    {"topic":"advanced-testing-and-uat-governance","section":"Governing UAT","question":"Which mapping of the numbered steps to UAT governance terms is right?","options":["1 exit, 2 entry, 3 conditional acceptance, 4 go/no-go, 5 audit evidence","1 entry, 2 exit, 3 go/no-go, 4 conditional acceptance, 5 audit evidence","1 entry, 2 exit, 3 conditional acceptance, 4 go/no-go, 5 audit evidence","1 entry, 2 audit evidence, 3 conditional acceptance, 4 go/no-go, 5 exit"],"correct":2,"explanation":"Entry criteria are checked before UAT starts, exit criteria at the end, acceptance with a fix date is conditional, the 'Go' with evidence is the recommendation, and archived records are the audit evidence.","code":"Release 5.0 UAT timeline\n\nMon   (1) Checked: system testing done, no open criticals\nTue   Business testers run 48 scenarios\nThu   Business testers finish the last scenarios\nFri   (2) Checked: all scenarios run, no open criticals\nFri   (3) Ops head accepts, with D-52 to be fixed by the 20th\nFri   (4) Steering group told \"Go\", with the test evidence\nFri   (5) Results, sign-off and defect log archived"},
    {"topic":"advanced-testing-and-uat-governance","section":"Governing UAT","question":"The business wants to accept a release with D-35 open: \"we'll fix it at some point\". What is missing for this to be conditional acceptance?","options":["A date by which the known issue is fixed","A second round of entry criteria","An exit report showing no failed tests","A load test of the affected feature"],"correct":0,"explanation":"Conditional acceptance means accepting with known issues to be fixed by a date. Without a date it is just an open-ended promise."},
    {"topic":"advanced-testing-and-uat-governance","section":"Conflicting stakeholders","question":"What is the best next step for the engineer?","options":["Build the Sales version now, as the developer suggests","Build the Finance version, since it protects revenue","Ask the testers to vote and build what most of them prefer","Take R7 and the trade-offs to the product owner; record the call"],"correct":3,"explanation":"When stakeholders disagree, bring the requirements and evidence, make the trade-offs explicit and get a recorded decision from the person with authority, here the product owner.","code":"Thread - cancellation rule\n\nSales:    \"Guests must be able to cancel any time for free.\"\nFinance:  \"Cancelling within 48 h of check-in must cost 50%.\"\nR7 (signed off in March): \"Free cancellation up to 48 h\n          before check-in; 50% fee after that.\"\nProduct owner (decision authority): back on Thursday.\nDeveloper: \"I'll just build the Sales version, it's simpler.\""},
    {"topic":"advanced-testing-and-uat-governance","section":"Conflicting stakeholders","question":"Which step is NOT part of the lesson's approach to conflicting stakeholders?","options":["Bring the requirements and the evidence to the discussion","Let the engineer choose the option they like best","Make the trade-offs of each option explicit","Record the decision once it has been made"],"correct":1,"explanation":"The decision comes from the person with authority, not the engineer's preference. The engineer's job is to bring evidence, show the trade-offs and record the outcome."},
    {"topic":"advanced-testing-and-uat-governance","section":"Conflicting stakeholders","question":"Which part of the lesson's approach is missing from this decision log entry?","options":["Who with the authority made the decision","The requirement the decision is based on","The trade-offs between the two options","The evidence that each side brought"],"correct":0,"explanation":"The lesson says to get the decision from the person with authority and record it. Requirements, evidence, options and trade-offs are all here; who decided is blank.","code":"Decision log - D-12, refund timing\n\nConflict:  Finance wants refunds in 10 days; Support wants 2.\nEvidence:  R9 says \"refunds within 5 working days\".\n           Provider allows same-day refunds at extra cost.\nOptions:   2 days (higher cost) / 5 days (meets R9)\nTrade-off: cost vs guest satisfaction, written out above\nDecision:  5 working days\nDecided by: -"},
    {"topic":"advanced-testing-and-uat-governance","section":"Practical: lead a UAT cycle","question":"Which required outcome is missing from this UAT practical submission?","options":["A list of the stakeholders who took part","A record of how the conflict was resolved","A documented go/no-go recommendation","The status of the critical defect D-9"],"correct":2,"explanation":"The practical must finish with a documented go/no-go recommendation. Leaving it to 'the launch meeting' is exactly what the practical asks you to avoid.","code":"UAT practical - submission checklist\n\n[x] Scenarios agreed with three stakeholders\n[x] Refund-rule conflict decided by the sponsor and logged\n[x] Defect log, including critical defect D-9 and its status\n[x] Results recorded for every scenario\n[ ] Release recommendation\nNote: \"The team will decide at the launch meeting.\""},
    {"topic":"advanced-testing-and-uat-governance","section":"Why should you know this?","question":"Which task belongs to the senior testing role this topic describes, rather than just running test cases?","options":["Typing in test data exactly as the test script says","Deciding where limited test time goes based on risk","Re-running a failed test case to see if it passes","Marking each test step as passed or failed"],"correct":1,"explanation":"The topic says senior engineers decide what to test most, when software is ready and how to handle disagreement. Risk-based focus is one of those decisions; the rest is test execution."},
    {"topic":"advanced-testing-and-uat-governance","section":"Specialised testing","question":"Which pairing of change to specialised test is weakest?","options":["C1, because payments don't need security testing","C2, because new controls can't affect accessibility","C3, because load tests only cover expected traffic","C4, because a wording change carries very little risk"],"correct":3,"explanation":"The first three match risk: payments and security, new controls and accessibility, a traffic spike and load. Spending heavy specialised testing on a wording change goes against risk-based testing.","code":"Release 6.1 - change list and proposed tests\n\nC1  Second card payment provider integrated\n      -> security testing of the payment flow\nC2  Checkout redesigned with custom form controls\n      -> accessibility testing of checkout\nC3  Black Friday campaign, expected 5x normal traffic\n      -> performance and load testing at peak\nC4  New wording on the About page\n      -> full security and load testing"},
    {"topic":"advanced-testing-and-uat-governance","section":"Specialised testing","question":"Which statement about specialised testing is false?","options":["Security testing aims to find weaknesses before attackers do","Accessibility testing checks people with disabilities can use it","Performance testing needs only expected load; peak is seen live","Workflow validation checks long processes work end to end"],"correct":2,"explanation":"Performance and load testing must show the system meets response times and handles both expected and peak load. Waiting to see peak load in production is exactly the risk it exists to remove."},
    {"topic":"advanced-testing-and-uat-governance","section":"Risk-based testing","question":"With one week to test, a tester proposes running every test case once at equal depth. Why does risk-based testing reject this?","options":["Effort belongs where failure is most harmful or likely","Every test case should really be run twice","Only automated tests count as risk-based tests","Low-risk areas should be tested first to save time"],"correct":0,"explanation":"Risk-based testing spends the most effort where failure would do the most harm or is most likely, such as money, security and complex workflows, rather than spreading time evenly."},
    {"topic":"release-management-and-production-readiness","section":"Release strategies and feature flags","question":"What is the best action at 11:31?","options":["Turn the flag off, so the old checkout returns at once","Roll back the v7.4 deployment on every server at once","Widen the flag to 50% to collect more error data first","Leave the flag on and deploy a hotfix later in the week"],"correct":0,"explanation":"A feature flag lets you turn a broken feature off in seconds without redeploying. Rolling back v7.4 would also remove 12 working fixes; widening the flag exposes more guests.","code":"Flag: checkout-v2\nMon 18:00  v7.4 deployed to all servers, flag OFF for everyone\nTue 09:00  flag ON for staff accounts only\nWed 09:00  flag ON for 5% of guests\nWed 11:30  error rate for flagged guests: 6%\nWed 11:30  error rate for all other guests: 0.4%\nWed 11:30  v7.4 also contains 12 other fixes already live\nWed 11:31  ?"},
    {"topic":"release-management-and-production-readiness","section":"Release strategies and feature flags","question":"What is the fastest recovery this release strategy gives you at step 4?","options":["Redeploy v3.1 onto GREEN, then rerun the smoke tests","Turn off every feature flag that v3.2 introduced","Switch the router back to BLUE, still running v3.1","Send 5% of the traffic to BLUE as a canary release"],"correct":2,"explanation":"Blue-green runs the new version alongside the old and switches traffic. Since BLUE still runs v3.1, switching traffic back is the quick way out.","code":"Release v3.2\n\nBefore:  router -> BLUE (v3.1) 100% of traffic\nStep 1:  v3.2 deployed to GREEN; BLUE keeps serving\nStep 2:  smoke tests on GREEN pass\nStep 3:  router -> GREEN 100% of traffic\nStep 4:  10 min later, payment errors spike on GREEN\nBLUE is still running v3.1 and has not been changed."},
    {"topic":"release-management-and-production-readiness","section":"Release strategies and feature flags","question":"Following the canary plan, what should happen next?","options":["Go straight to 100% and switch off the stable version","Widen to 25% and keep watching the same metrics","Roll back, as p95 latency is 10 ms higher on canary","Switch to a big bang release to save more time"],"correct":1,"explanation":"A canary releases to a small share first, then widens. The canary looks the same as stable, so the next step in the plan is 25%, still watching.","code":"Canary v8.0 - 5% of traffic, 2 hours in\n\nMetric          canary    stable\nerror rate      0.3%      0.3%\np95 latency     410 ms    400 ms\nbookings/hour   52        51 (per 5% slice)\nalerts          none      none\n\nPlan: 5% -> 25% -> 100%, watching metrics at each step"},
    {"topic":"release-management-and-production-readiness","section":"Release strategies and feature flags","question":"Which strategy is this, and what is its main weakness?","options":["Blue-green; traffic can't be switched back easily","Canary; only a small group of users is protected","Feature flags; the code is deployed but switched off","Big bang; everyone is hit at once, with no quick way back"],"correct":3,"explanation":"Releasing to everyone at once is big bang. With no old version kept, no canary and no flags, any problem reaches every user and there is no fast route back.","code":"Release plan - v9.0\n\n02:00  Stop all servers\n02:05  Deploy v9.0 to every server\n02:20  Start all servers; every user now gets v9.0\n02:30  Previous version removed to free disk space\nFeature flags: none\nCanary group: none\nSecond environment: none"},
    {"topic":"release-management-and-production-readiness","section":"Release strategies and feature flags","question":"Which statement about feature flags is false?","options":["Code can be deployed with the feature switched off","A flag can turn a feature on for only some users","Turning a flag on needs a new deployment of the code","A broken flagged feature can be switched off quickly"],"correct":2,"explanation":"Feature flags separate deploying code from turning it on, so switching a flag doesn't need a redeploy. That is what makes them fast to turn off as well."},
    {"topic":"release-management-and-production-readiness","section":"Release strategies and feature flags","question":"You want 2% of real users on the new search first, widening if it goes well, and you can't afford a second full environment. Which strategy fits?","options":["Canary, releasing to a small share of users first","Big bang, releasing the search to every user at once","Blue-green, running two full environments side by side","No release at all until load tests reach 100% coverage"],"correct":0,"explanation":"Canary releases to a small share of users first, then widens. Blue-green needs a second environment running alongside the old one, which rules it out here."},
    {"topic":"release-management-and-production-readiness","section":"Release strategies and feature flags","question":"Which statement about this release is correct?","options":["Guests could use group booking from Friday evening","Monday's widening needed a second deployment of v10","The 15:00 change was a blue-green switch of traffic","Deployed on Friday, but guests saw it only from Monday"],"correct":3,"explanation":"Feature flags let you deploy code switched off and turn it on separately. The code shipped on Friday; guests got the feature on Monday, with no further deployment.","code":"Fri 17:00  v10 deployed to production, flag 'group-booking' OFF\nSat-Sun    no guest can see group booking\nMon 09:00  flag ON for 10% of guests\nMon 15:00  flag ON for every guest\nMon 15:00  no deployment ran on Monday\n\nPipeline history: one production deployment, on Friday\nNo other release strategy was used for this feature."},
    {"topic":"release-management-and-production-readiness","section":"Why should you know this?","question":"The topic says good release management makes a release 'boring and reversible'. Which plan item most directly makes it reversible?","options":["A long list of every change in the release notes","A rehearsed rollback plan, with the feature behind a flag","Releasing at a quiet time of night to fewer users","Asking the whole team to watch dashboards for a day"],"correct":1,"explanation":"Reversible means you can undo it quickly: a flag turns a feature off in seconds, and a tested rollback plan returns to the previous version. The other items don't undo anything."},
    {"topic":"release-management-and-production-readiness","section":"CI/CD and quality gates","question":"What should happen next in this pipeline?","options":["The gate stops it; no deploy until it's fixed","Deploy, since every test passed","Deploy now and open a ticket for the finding","Override the gate, as there's only one finding"],"correct":0,"explanation":"Quality gates stop a release if checks such as tests or security scans fail. Passing tests don't cancel a failed security scan.","code":"Pipeline #2291 - release/5.6\n\nbuild ................. passed   2 min\nunit tests ............ passed   1,812 / 1,812\napi tests ............. passed   420 / 420\nsecurity scan ......... FAILED   1 critical vulnerability\nquality gate .......... ?\ndeploy to production .. ?"},
    {"topic":"release-management-and-production-readiness","section":"CI/CD and quality gates","question":"Based on these retro notes, which practice is the team still missing?","options":["Continuous integration of every pushed change","Automated tests that run on each pull request","Continuous delivery: always releasable, automated deploys","Quality gates on the result of the unit tests"],"correct":2,"explanation":"Continuous integration (build and test every change) is in place. Continuous delivery keeps software always releasable and automates deployment, which is what the notes show is missing.","code":"Team retro notes\n\n- Every push builds and runs 2,000 tests automatically.\n- Failing tests block the merge to main.\n- But main is often not releasable for days after merges.\n- A release takes a 2-day, 40-step manual checklist.\n- Releases happen once a quarter because they are painful.\n- Developers get feedback on each change within minutes."},
    {"topic":"release-management-and-production-readiness","section":"CI/CD and quality gates","question":"Under deadline pressure, the lead proposes switching off the security-scan gate for one release. Why does the lesson argue against this?","options":["Security scans are only useful during development","The gate exists to stop a release when checks fail","Gates slow pipelines, so they should be avoided","Turning off a gate requires a full redeployment"],"correct":1,"explanation":"A quality gate's job is to stop a release when checks such as security scans fail. Switching it off ships exactly the risk it was put there to stop."},
    {"topic":"release-management-and-production-readiness","section":"CI/CD and quality gates","question":"Which statement about CI/CD is false?","options":["CI builds and tests every change automatically","CD keeps the software in an always releasable state","A failing quality gate stops the release going ahead","CI means every change is deployed to production at once"],"correct":3,"explanation":"Continuous integration is about building and testing every change automatically. Keeping software releasable and automating deployment belongs to continuous delivery."},
    {"topic":"release-management-and-production-readiness","section":"Migrations and configuration","question":"What is the problem with this migration plan?","options":["M1 should add the new column as not nullable","M2 should run after M3 so no data is copied twice","M3 drops a column v6.9 reads, so rollback would break","Migrations should never add new columns at all"],"correct":2,"explanation":"Migrations should be backward compatible where possible. Dropping check_in in the same release means the old version can't run, so the rollback plan fails; drop it in a later release.","code":"Release 7.0 - migration plan\n\nM1  Add column bookings.arrival_date (nullable)\nM2  Copy every check_in value into arrival_date\nM3  Drop column bookings.check_in\n\nApp v7.0 reads arrival_date\nApp v6.9 (current) reads check_in\nRollback plan: redeploy v6.9 if v7.0 misbehaves"},
    {"topic":"release-management-and-production-readiness","section":"Migrations and configuration","question":"Which two lines break the lesson's configuration rules for this production release?","options":["PAYMENTS_URL and API_KEY","DB_HOST and LOG_LEVEL","NEW_CHECKOUT_FLAG and API_KEY","PAYMENTS_URL and SESSION_TIMEOUT"],"correct":0,"explanation":"Configuration must be correct for the target environment, and production pointing to the sandbox isn't; secrets must be managed securely, not written into a file in the repo.","code":"Release 8.0 - production configuration\n\nPAYMENTS_URL ......... https://sandbox.pay.example\nDB_HOST .............. prod-db-01\nAPI_KEY .............. sk_live_8f2 (written in config.yml in the repo)\nLOG_LEVEL ............ info\nNEW_CHECKOUT_FLAG .... off\nSESSION_TIMEOUT ...... 30 min"},
    {"topic":"release-management-and-production-readiness","section":"Migrations and configuration","question":"Why is staging's extra column a release risk?","options":["V043 should run on prod before testing in staging","Dev should be updated to match staging by hand as well","Staging should be dropped and rebuilt after the release","Prod won't get the column, as no versioned migration adds it"],"correct":3,"explanation":"Migrations change the schema in a controlled, versioned way. A column added by hand exists only where someone added it, so prod won't have it and v7.1 will fail there despite passing in staging.","code":"Schema check before release 7.1\n\nMigration   dev   staging   prod\nV041        yes   yes       yes\nV042        yes   yes       yes\nV043        yes   yes       no (runs in this release)\n\nStaging also has bookings.promo_code,\nadded by hand last month. No migration creates it.\nv7.1 code reads promo_code."},
    {"topic":"release-management-and-production-readiness","section":"Migrations and configuration","question":"Which statement about migrations and configuration is false?","options":["Migrations should be versioned and applied in a controlled way","Secrets belong in config files committed with the code","A migration should be backward compatible where possible","Each environment needs configuration correct for it"],"correct":1,"explanation":"Secrets must be managed securely, not committed alongside the code. The other three statements match the lesson."},
    {"topic":"release-management-and-production-readiness","section":"Migrations and configuration","question":"A column is being renamed from phone to mobile. Which order keeps every step backward compatible, so the app can roll back at any point?","options":["Add mobile; copy the data; deploy code using mobile; drop phone later","Drop phone; add mobile; deploy code that uses mobile","Rename phone to mobile in place; deploy the new code","Deploy code using mobile; then add mobile; then drop phone"],"correct":0,"explanation":"Adding the new column first, copying data and only dropping the old one in a later release means the previous app version still finds the column it reads at every step."},
    {"topic":"release-management-and-production-readiness","section":"Rollback and smoke testing","question":"What is the main weakness of this rollback plan?","options":["It has a trigger, so it may be used too often","It names an owner, which slows the decision down","It has never been rehearsed, so it may not work in time","It uses smoke tests to check the previous version"],"correct":2,"explanation":"A rollback strategy should be rehearsed. An unrehearsed plan with a guessed time may fail exactly when it is needed.","code":"Rollback plan - release 8.2\n\nTrigger:   smoke tests fail, or error rate > 2% for 10 min\nStep 1:    switch the router back to the previous version\nStep 2:    confirm smoke tests pass on the previous version\nOwner:     on-call release engineer\nLast rehearsed:   never\nExpected time:    \"should be quick\""},
    {"topic":"release-management-and-production-readiness","section":"Rollback and smoke testing","question":"What should the release team do now?","options":["Keep v9.1, since most of the smoke tests passed","Treat it as a failed release and start the rollback","Wait for tonight's full regression run to confirm it","Log a low-priority ticket and review it next sprint"],"correct":1,"explanation":"Smoke tests check critical functionality right after deployment. Guests can't book or pay, so the release has failed and the rehearsed rollback returns to the previous working version.","code":"Smoke tests - production, 2 min after deploying v9.1\n\nlogin ................ PASS\nsearch rooms ......... PASS\ncreate booking ....... FAIL (500 on POST /bookings)\npay by card .......... SKIPPED (needs a booking)\nadmin report ......... PASS\nRollback plan: rehearsed last week, takes about 5 min"},
    {"topic":"release-management-and-production-readiness","section":"Rollback and smoke testing","question":"Which is the best smoke test set to run straight after a deployment?","options":["The full three-hour end-to-end regression suite","A two-hour load test of checkout at peak traffic","Checking that the home page returns any response","Login, search, create a booking and pay by card"],"correct":3,"explanation":"Smoke tests check critical functionality straight after deployment. A few core journeys give a quick answer; the full suite and load tests are too slow, and a home page check is too thin."},
    {"topic":"release-management-and-production-readiness","section":"Rollback and smoke testing","question":"A release contains a bug in a new flagged feature and an unrelated bug in core login code. How do you recover from the login bug?","options":["Turn the new feature's flag off","Widen the canary to more users","Roll back to the previous working version","Run the smoke tests one more time"],"correct":2,"explanation":"A flag only switches off the code it wraps. The login bug is outside the flag, so you need the rollback strategy to return to the previous working version."},
    {"topic":"release-management-and-production-readiness","section":"Operating the release","question":"What does this dashboard show 30 minutes after the release?","options":["Booking is likely broken in a way errors don't show","All is well, because errors and latency are normal","The servers are overloaded and need scaling up","Payments is slow, so its timeout should be raised"],"correct":0,"explanation":"Production monitoring watches errors, performance and key business metrics. Errors and latency look normal, but bookings and payments have collapsed, which only the business metrics reveal.","code":"Booking service - 30 min after release 9.3\n\nHTTP 5xx rate ......... 0.2%     (normal 0.2%)\np95 latency ........... 380 ms   (normal 390 ms)\nCPU ................... 41%      (normal 40%)\nBookings per hour ..... 12       (normal about 240)\nPayments started ...... 15       (normal about 250)\nAlerts fired .......... none"},
    {"topic":"release-management-and-production-readiness","section":"Operating the release","question":"Which part of operating a release was clearly not in place?","options":["Production monitoring of the payment errors","Smoke tests run straight after the deployment","A quality gate in the CI/CD pipeline","Incident management: how it is handled and communicated"],"correct":3,"explanation":"Monitoring did fire. Incident management defines how problems are reported, handled and communicated, and here nobody coordinated or told support and the business.","code":"Incident - payments failing\n\n02:10  Alert: payments failing\n02:12  On-call engineer A starts investigating\n02:30  Engineer B also starts investigating, unaware of A\n03:40  Support desk hears of it from angry guests\n04:05  Fixed; no update sent to support or the business\n04:06  Nobody is sure who should write the summary"},
    {"topic":"release-management-and-production-readiness","section":"Operating the release","question":"Which release activity was skipped before go-live?","options":["Smoke testing straight after deployment","Operational handover to the support team","A quality gate on the release pipeline","A canary release to a small share of users"],"correct":1,"explanation":"Operational handover gives the support team what they need to run the system, such as access, runbooks and contacts. The deployment itself went fine.","code":"Go-live day - support team questions\n\n\"Where is the dashboard for this service?\"\n    -> nobody gave us access\n\"What do we do if payments fail at night?\"\n    -> no runbook exists\n\"Who do we escalate to?\"\n    -> not written down anywhere\nDeployment and smoke tests: completed without problems"},
    {"topic":"release-management-and-production-readiness","section":"Practical: a controlled release","question":"Which part of the controlled-release practical is missing from this log?","options":["Simulating a failure and performing the rollback","Validating the release before executing it","Running smoke tests after the deployment","Preparing a rollback plan before the release"],"correct":0,"explanation":"The practical asks you to prepare, validate and execute a release, then simulate a failure and perform a rollback. Steps 1-5 cover the first part; the failure and rollback never happened.","code":"Controlled release practical - log\n\n1  Prepared release notes and a rollback plan\n2  Validated in staging: all quality gates green\n3  Executed the release in the practice environment\n4  Smoke tests passed after deployment\n5  Monitored for 30 minutes, no alerts\n6  Submitted the practical"},
    {"topic":"release-management-and-production-readiness","section":"CI/CD and quality gates","question":"What is wrong with these quality gate settings?","options":["Coverage of 70% is far too high to require","Unit tests should never be part of a quality gate","Nothing stops a release, so it isn't really a gate","Warnings should be emailed instead of logged"],"correct":2,"explanation":"Quality gates stop a release if checks such as tests or security scans fail. Settings that only warn and carry on let failing releases through, as the history shows.","code":"Quality gate - release pipeline\n\nunit tests failing ............ warn\ncoverage below 70% ............ warn\ncritical vulnerabilities ...... warn\non any warning ................ continue to deploy\nlast 10 releases .............. 4 shipped with failing tests\nlast 10 releases .............. 2 shipped with critical vulnerabilities"},
    {"topic":"release-management-and-production-readiness","section":"Migrations and configuration","question":"The bug passed in staging but happens in production. What is the cause?","options":["A database migration that wasn't backward compatible","MAX_UPLOAD_MB is inconsistent between the environments","The upload code differs between staging and production","Production has more traffic than staging can test"],"correct":1,"explanation":"Environment configuration must be correct and consistent for the target environment. Staging allowed 20 MB, so testing never hit the 2 MB limit that production enforces.","code":"Config comparison - booking service\n\nSetting               staging     production\nSESSION_TIMEOUT_MIN   30          30\nMAX_UPLOAD_MB         20          2\nCURRENCY              JMD         JMD\nLOG_LEVEL             info        info\n\nBug: in production, guests can't upload ID scans over 2 MB."},
    {"topic":"release-management-and-production-readiness","section":"Operating the release","question":"After a release that silently stops payments, why might no one be paged?","options":["The CPU threshold of 85% is set much too high","Paging the on-call is the wrong way to alert people","Alerts should only be checked after smoke tests","Only server health is watched, not errors or business"],"correct":3,"explanation":"Production monitoring should watch errors, performance and key business metrics. Payments stopping doesn't raise CPU, disk or memory, so none of these alerts would fire.","code":"Production alerts - booking service\n\nCPU above 85% for 5 min ......... page on-call\nDisk above 90% .................. page on-call\nMemory above 90% ................ page on-call\nServer not responding ........... page on-call\nHTTP error rate ................. not monitored\nResponse time ................... not monitored\nBookings or payments per hour ... not monitored"},
    {"topic":"release-management-and-production-readiness","section":"Rollback and smoke testing","question":"A release includes a migration that the previous app version can't run against. What best supports a quick rollback?","options":["Skip the rollback plan, since migrations can't be undone","Run the smoke tests only after the rollback has finished","Make the migration backward compatible with the old version","Release it big bang so there is only one version to support"],"correct":2,"explanation":"Migrations should be backward compatible where possible, so the previous version still works on the new schema. Then rolling back the app is quick and safe."},
    {"topic":"release-management-and-production-readiness","section":"Operating the release","question":"Which statement about operating a release is false?","options":["Once smoke tests pass, monitoring the release isn't needed","Monitoring should include key business metrics","Incident management covers how problems are communicated","Support needs what it takes to run the system after go-live"],"correct":0,"explanation":"Smoke tests check critical functions at one moment. Production monitoring keeps watching errors, performance and business metrics after the release, when many problems first appear."},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Documentation as code","question":"With documentation as code, what should happen to this pull request?","options":["Update docs/refunds.md in this PR and review it with the code","Merge it now and update the wiki page next quarter","Delete docs/refunds.md, since the code is the documentation","Merge it, as passing tests show the docs are still correct"],"correct":0,"explanation":"Docs as code keeps docs in version control next to the code and reviews them the same way, so the doc change belongs in the same PR. An automated docs check would also help catch this.","code":"PR 812 - change the free refund window from 24 h to 48 h\n\nFiles changed:\n  src/refunds/policy.ts\n  tests/refunds/policy.test.ts\nNot changed:\n  docs/refunds.md  (\"Refunds are free within 24 h\")\nCI: all tests pass; no docs check is configured\nReviewer: \"Code looks good, approving.\""},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Documentation as code","question":"Three sets of deployment steps disagree. What is the best fix?","options":["Keep all three, as more copies make the steps easier to find","Make the wiki page the source, since everyone can edit it","Keep the README as the one source, owned by platform team","Ask each engineer to follow whichever one they prefer"],"correct":2,"explanation":"The lesson calls for one source of truth per topic with a clear owner. The README is current, reviewed and owned; the others should point to it rather than compete with it.","code":"Deployment instructions found in three places\n\n1. README.md in the repo\n   updated last week in PR 801, owner: platform team\n2. Wiki page \"How to deploy\"\n   last edited two years ago, owner: none\n3. Pinned chat message\n   posted by a developer who has since left\nAll three describe different steps."},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Documentation as code","question":"The developer says \"it's just docs\" and asks to merge anyway. What is the right response?","options":["Merge it, as documentation checks are only advisory","Fix the link and document the endpoint, then merge","Turn off docs-check for this PR and fix it next sprint","Delete docs/runbook.md so the broken link goes away"],"correct":1,"explanation":"Docs as code means docs are checked automatically like code. The failures are real gaps, a broken runbook link and an undocumented endpoint, so they get fixed before merging.","code":"docs-check (CI step) - PR 845\n\nPASS  markdown lint\nFAIL  broken link: docs/runbook.md -> docs/alerts/payments.md\n      (that file was deleted in this PR)\nFAIL  docs/api.md does not mention added endpoint POST /v2/refunds\nPASS  spelling\n\nPR status: blocked by docs-check"},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Documentation as code","question":"Which statement about documentation as code is false?","options":["Docs live in version control next to the code","Doc changes are reviewed the same way as code","Docs can be checked automatically in the pipeline","It means docs are generated from code, so none are written"],"correct":3,"explanation":"Docs as code is about storing, reviewing and checking docs like code. People still write them; it doesn't mean replacing written docs with generated output."},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Documentation as code","question":"Two teams both edit the 'payments architecture' page, and it now contradicts itself. Which principle fixes this?","options":["Let each team keep its own copy of the page","Lock the page so that nobody can edit it","One source of truth for the topic, with one owner","Rewrite the page from scratch every quarter"],"correct":2,"explanation":"The lesson says each topic should have one source of truth with a clear owner responsible for keeping it accurate. Separate copies or a locked page just move the problem."},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Documentation as code","question":"What is the best fix for this architecture document?","options":["Give it a current owner and update it in the same PRs","Delete it, as an out-of-date doc is worse than none","Leave it and add a note saying it may be out of date","Copy it to the wiki so more people can easily see it"],"correct":0,"explanation":"Docs need a clear owner responsible for keeping them accurate, and with docs as code they change in the same reviewed PRs as the code they describe.","code":"docs/architecture.md - history\n\nLast change:   14 months ago\nOwner field:   Ravi (left the company in March)\nSince then:    payments moved to a separate service,\n               email switched to a queue,\n               bookings API moved to v2\nOpen question in chat: \"Is this doc still right?\""},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Operational documentation","question":"Which mapping of documents to types is right?","options":["A troubleshooting guide, B runbook, C compliance doc","A runbook, B compliance doc, C troubleshooting guide","A compliance doc, B troubleshooting guide, C runbook","A runbook, B troubleshooting guide, C compliance doc"],"correct":3,"explanation":"Step-by-step procedures are runbooks; symptom, cause and fix is a troubleshooting guide; controls, data handling and audit evidence are security and compliance documentation.","code":"Three documents - booking platform\n\nDoc A: \"1. Check disk usage on db-01. 2. Run the\n        log cleanup job. 3. Confirm usage is under 70%.\"\nDoc B: \"Symptom: guests see error E42. Cause: their\n        token has expired. Fix: ask them to sign in.\"\nDoc C: \"Card numbers are never stored, only tokens.\n        Data kept 7 years. Evidence: quarterly scans.\""},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Operational documentation","question":"Why would this runbook fail the on-call engineer at 3 a.m.?","options":["It should be a troubleshooting guide, not a runbook","Its steps are too vague for someone else to follow","Runbooks should only be used during working hours","It should list the audit controls for the queue"],"correct":1,"explanation":"A runbook is a step-by-step procedure for routine tasks and incidents. 'Fix the queue' gives no steps an engineer who didn't write it could follow.","code":"Runbook: payments queue backlog\n\nUse it if the queue is \"too big\"\nSteps -\n  1. Fix the queue.\n  2. Make sure it's working again.\n  3. Tell the people who need to know.\nOwner: unknown\nLast tested: never"},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Operational documentation","question":"Which entry falls short of what a troubleshooting guide should contain?","options":["T2, because it gives no cause for the symptom","T1, because its fix is a single short step","T3, because it mentions a deployment","None, since every entry has a fix"],"correct":0,"explanation":"A troubleshooting guide covers symptoms, causes and fixes. T2 skips the cause, so the reader can't tell whether the fix applies to their case.","code":"Troubleshooting guide - bookings\n\nT1  Symptom: \"Payment pending\" for over 10 min\n    Cause:   payments worker stopped\n    Fix:     restart payments-worker\nT2  Symptom: guests see error E42\n    Fix:     ask the guest to sign in again\nT3  Symptom: search returns no rooms\n    Cause:   rooms cache empty after deploy\n    Fix:     run the cache warm-up job"},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Operational documentation","question":"Which statement about operational documentation is false?","options":["Runbooks give step-by-step procedures for incidents","Troubleshooting guides list symptoms, causes and fixes","Compliance docs are only written after an audit finding","Compliance docs hold controls and evidence for audits"],"correct":2,"explanation":"Security and compliance documentation records controls, data handling and evidence for audits; it is needed before the audit, not written in response to a failed one."},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Operational documentation","question":"Which document gap does this on-call report show?","options":["A troubleshooting entry for the disk failure","A runbook with the steps to fail over the database","Security documentation for the database","An architecture diagram showing the replica"],"correct":1,"explanation":"The guide did its job: symptom, cause and fix. What was missing was a runbook, a step-by-step procedure, so the engineer had to wake the developer.","code":"On-call report - database failover, 03:10\n\n03:10  Alert: primary database unreachable\n03:12  Troubleshooting guide matched the symptom and\n       named the cause: primary disk failure\n03:15  Guide says \"fail over to the replica\"\n03:15  No document gives the steps to do that\n03:40  Woke the original developer to talk me through it\n04:05  Failover complete"},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Technical debt and knowledge transfer","question":"Which entries are incomplete according to the lesson?","options":["TD4 only","TD2 only","TD1, TD2 and TD4","TD2 and TD4"],"correct":3,"explanation":"Each entry should record the shortcut or weakness, its impact and the plan to address it. TD2 has no plan, and TD4 has no specific item, no impact and no plan.","code":"Technical debt register\n\nID   Item                        Impact                Plan\nTD1  Search scans whole table    p95 3 s at peak       Add index, Q3\nTD2  No retries on email send    ~1% of emails lost    -\nTD3  Tax rate is hard-coded      wrong if law changes  Move to config, Q4\nTD4  \"Old code is messy\"         -                     -\nTD5  Logs miss booking ids       slow investigations   Add ids, Q3"},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Technical debt and knowledge transfer","question":"Leadership must choose which three debts to fix this quarter. Why does recording each item's impact matter?","options":["It shows which developer took each shortcut","It replaces the need for a plan for each item","It lets them compare the items and fix the worst first","It means items with no impact can stay unrecorded"],"correct":2,"explanation":"A technical debt register records shortcuts, their impact and the plan. The impact is what lets leadership weigh one item against another and decide what to fix first."},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Technical debt and knowledge transfer","question":"Which knowledge transfer methods from the lesson does this plan use?","options":["Documentation, walkthroughs and pairing","Documentation and pairing only","Walkthroughs and pairing only","Documentation and walkthroughs only"],"correct":0,"explanation":"The lesson names documentation, walkthroughs and pairing. Week 1 is documentation, week 2 a walkthrough and week 3 pairing.","code":"Knowledge transfer - billing service to Team B\n\nWeek 1  Team B reads docs/billing/*.md and the runbooks\nWeek 2  Ana walks Team B through the billing flow, with Q&A\nWeek 3  Team B pairs with Ana on two real tickets\nWeek 4  Team B takes on-call, with Ana as backup\nGoal: Team B can run billing without Ana by month end.\nAna moves to the payments team next month."},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Technical debt and knowledge transfer","question":"Only one engineer knows how month-end billing works, and she is often on leave. Which action most reduces this risk?","options":["Ask her to always be reachable during month-end","Write a ticket to look at the problem next year","Move billing to a new service so it can be rewritten","Document it and pair a colleague with her at month-end"],"correct":3,"explanation":"Knowledge transfer moves understanding to others through documentation, walkthroughs and pairing. Being reachable keeps the dependency; documenting and pairing removes it."},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Technical debt and knowledge transfer","question":"Which statement about the technical debt register is false?","options":["It records known shortcuts and weaknesses","It lists only items being fixed in this sprint","Each entry records the impact of the problem","Each entry has a plan for addressing it"],"correct":1,"explanation":"The register records all known shortcuts and weaknesses with their impact and plan, so leadership can decide what to fix first. Only listing this sprint's work hides the rest."},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Handover and retrospectives","question":"Can Team Orion own the system after this handover?","options":["Not yet: without access they can't deploy or watch it","Yes, because all the documentation is complete","Yes, because the runbooks cover the known incidents","No, because ADRs shouldn't be part of a handover"],"correct":0,"explanation":"A handover must give the receiving team everything they need to own the system. Good docs aren't enough if the team can't deploy or monitor it, and open issues are still missing.","code":"Handover package - booking platform to Team Orion\n\n[x] README with setup steps\n[x] Architecture diagrams and ADRs\n[x] Runbooks for six known incidents\n[x] Technical debt register\n[ ] Deploy and monitoring access for Team Orion\n[ ] List of open issues and contacts\nHandover meeting: Friday, original team moves on Monday"},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Handover and retrospectives","question":"What is missing from this retrospective?","options":["A list of what went well during the release","The things the team would like to improve","Actions that turn the lessons into change","The date and version of the release reviewed"],"correct":2,"explanation":"A post-release retrospective reviews what went well and what to improve, and turns the lessons into actions. Without actions, the same problems will repeat in v9.2.","code":"Post-release retrospective - v9.1\n\nWent well:   the canary caught the problem at 5% of users\nWent well:   incident updates went out every 30 minutes\nTo improve:  rollback took 40 minutes; steps were unclear\nTo improve:  smoke tests missed the export page\nActions:     (none recorded)\nNext retro:  after v9.2"},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Handover and retrospectives","question":"The retro found that rollback was slow. Which outcome is a proper retrospective action?","options":["\"We should all try to be faster next time.\"","\"Rehearse rollback before v9.2. Owner: Lee. By: 1 May.\"","\"Rollback is hard; that's just how it is.\"","\"Note it down and discuss it again next retro.\""],"correct":1,"explanation":"Retrospectives turn lessons into actions. A specific task with an owner and date will actually change the next release; vague intentions won't."},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Practical: hand over an application","question":"By the practical's rule, what do questions Q1 and Q2 mean?","options":["The handover passed, since Team B got its answers","Team B needs more training before taking over","Calls are the normal way to finish a handover","They are gaps the docs must fix; the handover isn't complete"],"correct":3,"explanation":"The practical says the receiving team should need no verbal instructions, and any question they have to ask is a gap to fix in the documentation. Q3 and Q4 show the docs working.","code":"Handover practical - Team B question log\n\nQ1  \"Which environment variables does the app need?\"\n    -> answered on a call by the original developer\nQ2  \"How do we run the database migrations?\"\n    -> answered on a call by the original developer\nQ3  \"Where is the runbook for a queue backlog?\"\n    -> found by Team B in docs/runbooks/\nQ4  \"How do we deploy?\" -> found in the README"},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Capstone: a production-ready application","question":"Which deliverable is missing from this capstone submission?","options":["The traceability matrix in testing and UAT","The error-handling strategy in integration","The runbook in the documentation area","The rollback plan in production readiness"],"correct":2,"explanation":"The documentation area lists README, architecture diagrams, API docs, ADRs, installation guide, user guide and runbook. Everything else is present; the runbook is not.","code":"Capstone submission - deliverables present\n\nIntegration:   working app, external payment service,\n               API contracts, error-handling strategy,\n               integration test evidence\nTesting/UAT:   master test plan, test cases, traceability\n               matrix, defect register, UAT evidence, sign-off\nDocumentation: README, architecture diagrams, API docs,\n               ADRs, installation guide, user guide\nProduction:    CI/CD pipeline, deployment and rollback plans,\n               release notes, readiness checklist, handover package"},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Capstone: a production-ready application","question":"Which item has the reviewer put in the wrong capstone area?","options":["Release notes, which belong under production readiness","ADRs, which belong under production readiness","Stakeholder sign-off, which belongs under documentation","Handover package, which belongs under documentation"],"correct":0,"explanation":"The capstone lists release notes with CI/CD, deployment and rollback plans, the readiness checklist and the handover package under production readiness, not documentation.","code":"Reviewer's sorting of capstone deliverables\n\nIntegration ............ API contracts, error-handling strategy\nTesting and UAT ........ defect register, stakeholder sign-off\nDocumentation .......... ADRs, release notes, user guide\nProduction readiness ... rollback plan, handover package\nProduction readiness ... CI/CD pipeline, readiness checklist\nTesting and UAT ........ traceability matrix, UAT evidence"},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Assessment and completion","question":"Does this learner complete the course?","options":["Yes, because the 98% quiz score lifts the total","Yes, because five of the six areas are at Level 3","No, because quiz scores must be 100% to complete","No, because Level 3 is needed in each core area"],"correct":3,"explanation":"Completion requires Level 3, Independent, in each core area, and a high quiz score can't make up for being unable to test independently.","code":"Learner results\n\nKnowledge checks ............. 98%\nPractical exercises .......... Level 3\nIntegration .................. Level 3\nTesting and UAT .............. Level 2 (needs support to run UAT)\nDocumentation ................ Level 3\nCapstone ..................... Level 3"},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Assessment and completion","question":"Which correction makes these draft weights match the course?","options":["Integration 20% and documentation 10%","Knowledge checks 10% and capstone 20%","Practical exercises 10% and capstone 20%","Testing and UAT 15% and knowledge checks 25%"],"correct":1,"explanation":"The course weights are knowledge checks 10%, practical exercises 20%, integration 15%, testing and UAT 20%, documentation 15% and capstone 20%. Only the first and last lines are swapped.","code":"Draft assessment weights (to check)\n\nKnowledge checks .......................... 20%\nPractical exercises ....................... 20%\nIntegration ............................... 15%\nTesting and UAT ........................... 20%\nDocumentation ............................. 15%\nCapstone and independent delivery ......... 10%"},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Level 3 exit criteria","question":"Which Level 3 expectation does this release note fall short of?","options":["Communicating risks with evidence for the decision","Managing integration work without any help","Running the CI/CD pipeline independently","Writing the release notes in the correct format"],"correct":0,"explanation":"Level 3 means communicating risks and providing evidence to support delivery decisions. A vague risk and a 'go' with no evidence miss that.","code":"Learner's message to the sponsor\n\n\"Release 2.0 is ready. Testing went fine.\n There might be some risk around payments,\n but it should be OK.\n I recommend we go.\"\n\nAttachments: none\nTest results, defect log, UAT sign-off: not referenced"},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Level 3 exit criteria","question":"Two engineers finish the course. Which one meets the Level 3 exit criteria?","options":["Ana: runs the tests she is given and fixes bugs when asked","Ben: writes good code but needs help to plan UAT or releases","Cara: runs UAT and release readiness alone, flags risks with evidence","Dev: documents well but leaves release decisions to the team"],"correct":2,"explanation":"Level 3 means independently managing integration, testing, UAT, documentation and release readiness, communicating risks and giving evidence for delivery decisions."},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Why should you know this?","question":"Which outcome best shows the topic's 'ultimate test' of your work has been passed?","options":["Your code passes review with no comments at all","Another team runs and changes it without contacting you","Your tests reach 100% line coverage on every module","The original developers answer every question quickly"],"correct":1,"explanation":"The topic's ultimate test is whether another team can run and change your work without you. Quick answers from the original developers means they are still needed."},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Operational documentation","question":"An auditor asks how card data is protected, how long guest data is kept, and for proof the controls operate. Which documentation answers this?","options":["The operational runbooks for routine tasks","The troubleshooting guide for common problems","The technical debt register and its plans","The security and compliance documentation"],"correct":3,"explanation":"Security and compliance documentation covers controls, data handling and evidence for audits, which is exactly what the auditor asks for."},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Handover and retrospectives","question":"An engineer leaves in two weeks and owns the booking platform. Which plan best prepares an engineering handover?","options":["Leave a phone number for questions after they have gone","Hold one long meeting on their last day to explain it all","Complete the docs, give access and let the team run it once","Let the new team learn it themselves after the engineer leaves"],"correct":2,"explanation":"An engineering handover gives the receiving team everything they need to own the system. Complete docs, access and a supervised run let them take over without depending on the leaver."},
    {"topic":"documentation-governance-and-engineering-ownership","section":"Practical: hand over an application","question":"What does success look like in the handover practical, and why?","options":["It passed, as the team ran and changed it without any calls","It failed, as the team should have asked for walkthroughs","It passed only if the original developers also sign it off","It failed, since outages shouldn't be part of a handover"],"correct":0,"explanation":"The practical's goal is that the receiving team can take over without verbal instructions from the original developers. Setting up, deploying, fixing and handling an outage with zero questions is that outcome.","code":"Handover practical - receiving team's report\n\nDay 1  Set up the app locally from the installation guide\nDay 2  Deployed to staging using the README steps\nDay 3  Fixed a booking bug; ran the tests from the test docs\nDay 4  Handled a simulated outage with the runbook\nQuestions asked to the original developers: 0\nGaps found in the docs: 0"},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
