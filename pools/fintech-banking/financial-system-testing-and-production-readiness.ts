import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "financial-system-testing-and-production-readiness",
  "idPrefix": "fin.testing",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "Why must financial software be proven correct before release?",
      "options": [
        "Mistakes move real money",
        "Testing is optional",
        "Customers test it",
        "It's only cosmetic"
      ],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A test catches a rounding bug shorting customers a cent per transaction. Which kind of test found it?",
      "options": ["A precise calculation (boundary) test", "A marketing review of statements", "A visual test of the logo and layout", "No test — customers reported it"],
      "correct": 0,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "Which test proves two simultaneous withdrawals can't overdraw an account?",
      "options": [
        "A spelling test",
        "A UI colour test",
        "A load test only",
        "A concurrency test"
      ],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "Functional testing",
      "question": "What is a positive test?",
      "options": ["Invalid inputs are rejected with an error", "Tests that only run on Mondays", "Tests that always pass, as smoke checks", "Valid inputs produce the right result"],
      "correct": 3,
      "explanation": "Positive."
    },
    {
      "section": "Functional testing",
      "question": "What is a negative test?",
      "options": [
        "Valid inputs succeed",
        "Tests that fail on purpose",
        "Invalid inputs are rejected safely",
        "Tests with no data"
      ],
      "correct": 2,
      "explanation": "Negative."
    },
    {
      "section": "Functional testing",
      "question": "What is a boundary test?",
      "options": ["Testing edge values, e.g. exactly the limit", "Testing only the middle of the valid range", "Testing only the user interface screens", "Testing the network cables and switches"],
      "correct": 0,
      "explanation": "Boundary."
    },
    {
      "section": "Functional testing",
      "question": "Daily limit $5,000. Which value is a boundary test?",
      "options": [
        "$5,000 exactly",
        "$2,500",
        "$100",
        "$0.50"
      ],
      "correct": 0,
      "explanation": "Edge."
    },
    {
      "section": "Functional testing",
      "question": "What does a ledger integrity test check?",
      "options": ["Every transaction keeps debits equal to credits", "The ledger loads quickly for each account", "The ledger's statement font is readable", "Customer names are spelled correctly"],
      "correct": 0,
      "explanation": "Integrity."
    },
    {
      "section": "Functional testing",
      "question": "What does a payment integration test check?",
      "options": ["The logo renders on the payment page", "It works correctly with payment rails and providers", "Staff can log in to the back-office tools", "Nothing beyond a single unit of code"],
      "correct": 1,
      "explanation": "Integration."
    },
    {
      "section": "Functional testing",
      "question": "Sending a transfer to an invalid account number is which test type?",
      "options": [
        "Positive test",
        "Load test",
        "Negative test",
        "Smoke test"
      ],
      "correct": 2,
      "explanation": "Negative."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Which scenarios does failure and recovery testing cover?",
      "options": ["Only the happy paths through the payment flow", "Only the UI layouts on different screen sizes", "Only the fonts and colours in statements", "Duplicates, concurrency, mismatches, crashes"],
      "correct": 3,
      "explanation": "Scope."
    },
    {
      "section": "Failure and recovery testing",
      "question": "What should every failure test prove?",
      "options": ["The app looks the same as before the failure", "The logs grow long enough to explain it", "The tests run quickly in the pipeline", "No money lost or created; statuses correct"],
      "correct": 3,
      "explanation": "Integrity."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Sending the same payment request twice tests what?",
      "options": [
        "Load capacity",
        "Accessibility",
        "Duplicate prevention",
        "Branding"
      ],
      "correct": 2,
      "explanation": "Duplicates."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Killing the service between debit and credit tests what?",
      "options": ["How quickly the UI renders afterwards", "How fast users can log in again", "Recovery from partial failure", "How marketing messages are sent"],
      "correct": 2,
      "explanation": "Recovery."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Feeding a processor file with a missing record tests what?",
      "options": ["Reconciliation mismatch handling", "Login security for back-office users", "The design of the bank's cards", "Interest calculations on balances"],
      "correct": 0,
      "explanation": "Reconciliation."
    },
    {
      "section": "Non-functional testing",
      "question": "What does performance and load testing check?",
      "options": ["The colours on every page are right", "Ledger entries balance after each run", "It meets targets at normal and peak volume", "Customers are happy with the app"],
      "correct": 2,
      "explanation": "Performance."
    },
    {
      "section": "Non-functional testing",
      "question": "What does security testing do?",
      "options": ["Checks fonts and colours on pages", "Finds and fixes vulnerabilities", "Posts interest to customer accounts", "Settles payments between banks"],
      "correct": 1,
      "explanation": "Security."
    },
    {
      "section": "Non-functional testing",
      "question": "What does compliance testing check?",
      "options": ["That marketing copy is approved", "Regulation-required controls work as intended", "That the logo is legally registered", "Nothing beyond a sign-off form"],
      "correct": 1,
      "explanation": "Compliance."
    },
    {
      "section": "Non-functional testing",
      "question": "What is banking UAT?",
      "options": ["Automated unit tests run by developers", "Business users confirming it meets their needs", "Load tests at peak transaction volumes", "Penetration tests by a security firm"],
      "correct": 1,
      "explanation": "UAT."
    },
    {
      "section": "Non-functional testing",
      "question": "Who performs UAT?",
      "options": [
        "Only developers",
        "Only attackers",
        "Business users",
        "The card network"
      ],
      "correct": 2,
      "explanation": "UAT."
    },
    {
      "section": "Production readiness",
      "question": "Which is a production readiness check?",
      "options": [
        "Choosing a logo",
        "End-of-day validation",
        "Writing a press release",
        "Hiring staff"
      ],
      "correct": 1,
      "explanation": "Readiness."
    },
    {
      "section": "Production readiness",
      "question": "What are disaster recovery and business continuity plans for?",
      "options": ["Marketing campaigns after an outage", "Restoring service and keeping business going", "Calculating interest after a restore", "Designing new cards after a failure"],
      "correct": 1,
      "explanation": "DR/BCP."
    },
    {
      "section": "Production readiness",
      "question": "What does observability include?",
      "options": ["Only screenshots of the dashboards", "Logs, metrics, traces and alerts", "Only emails sent to the team", "Nothing beyond the uptime page"],
      "correct": 1,
      "explanation": "Observability."
    },
    {
      "section": "Production readiness",
      "question": "Which are examples of release controls?",
      "options": ["Coffee breaks before each deploy", "Logo approvals by the brand team", "None — releases need no controls", "Approvals and rollback plans"],
      "correct": 3,
      "explanation": "Release controls."
    },
    {
      "section": "Production readiness",
      "question": "Why validate end-of-day processing before release?",
      "options": ["EOD interest, fees and reports must be right", "It's optional for most releases", "End-of-day processing doesn't exist", "It's decoration for the release notes"],
      "correct": 0,
      "explanation": "EOD."
    },
    {
      "section": "Practical: a financial test suite",
      "question": "Which areas does the financial test suite cover?",
      "options": ["Only the login page and its error messages", "Only the fonts and colours on statements", "Only performance under peak load", "Positive, negative, boundary, integrity, recovery"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: a financial test suite",
      "question": "What does the test report include?",
      "options": ["Only the number of tests that ran", "Only screenshots of the failing screens", "Nothing beyond a pass/fail flag", "What passed, what failed, and each risk"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Functional testing",
      "question": "A transfer of exactly the available balance tests which kind of case?",
      "options": [
        "Negative",
        "Boundary",
        "Load",
        "Smoke"
      ],
      "correct": 1,
      "explanation": "Edge."
    },
    {
      "section": "Failure and recovery testing",
      "question": "After a crash test, the debit posted but the credit didn't, and no compensation ran. What does the test reveal?",
      "options": ["Correct behaviour for a crash", "A UI bug, and nothing more", "Nothing important at all", "A recovery defect that loses money"],
      "correct": 3,
      "explanation": "Defect."
    },
    {
      "section": "Non-functional testing",
      "question": "A system handles 100 transfers a second but peak is 400. What does load testing reveal?",
      "options": ["It's fine, since 100 a second is fast", "It's insecure under that load", "Its ledger is unbalanced", "It won't meet peak demand"],
      "correct": 3,
      "explanation": "Capacity."
    },
    {
      "section": "Production readiness",
      "question": "An alert fires when reconciliation exceptions spike. Which readiness area is this?",
      "options": [
        "Disaster recovery only",
        "Observability",
        "UAT",
        "Branding"
      ],
      "correct": 1,
      "explanation": "Alerts."
    },
    {
      "section": "Functional testing",
      "question": "Which test type would catch a $0.01 rounding error?",
      "options": ["A load test at peak volume", "A precise calculation (boundary) test", "A colour test on the statement", "A smoke test only"],
      "correct": 1,
      "explanation": "Precision."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Running two withdrawals on the same account at the same time tests what?",
      "options": [
        "Accessibility",
        "Concurrency",
        "Branding",
        "Messaging"
      ],
      "correct": 1,
      "explanation": "Concurrency."
    },
    {
      "section": "Non-functional testing",
      "question": "Which test would find an SQL injection vulnerability?",
      "options": [
        "Security testing",
        "Load testing",
        "UAT",
        "Ledger integrity"
      ],
      "correct": 0,
      "explanation": "Security."
    },
    {
      "section": "Production readiness",
      "question": "What does a rollback plan let you do?",
      "options": ["Return quickly to the last working version", "Delete all of the data and start again", "Skip testing when a fix is urgent", "Raise fees to cover the cost of the outage"],
      "correct": 0,
      "explanation": "Rollback."
    },
    {
      "section": "Functional testing",
      "question": "Which test category confirms the ledger trial balance after a day of test transactions?",
      "options": [
        "Ledger integrity",
        "Load",
        "Security",
        "Accessibility"
      ],
      "correct": 0,
      "explanation": "Integrity."
    },
    {
      "section": "Non-functional testing",
      "question": "Compliance testing would check that which control works?",
      "options": ["The logo is the right shade of blue", "The app responds quickly under load", "Fonts load on every page", "Sanctions screening blocks listed parties"],
      "correct": 3,
      "explanation": "Compliance."
    },
    {
      "section": "Production readiness",
      "question": "Business continuity planning answers which question?",
      "options": ["How the bank keeps running in a disruption", "Which logo the bank should use", "How to raise prices after outages", "How to hire staff for the branches"],
      "correct": 0,
      "explanation": "BCP."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Why test recovery and not just success paths?",
      "options": ["Success paths are enough for banking", "Real systems fail; failures mustn't lose money", "Failures never happen in well-built systems", "It makes the test suite run more slowly"],
      "correct": 1,
      "explanation": "Reality."
    },
    {
      "section": "Why should you know this?",
      "question": "What does an end-of-day check confirm before reports go out?",
      "options": [
        "The ledger balances",
        "The weather",
        "The logo",
        "Staff attendance"
      ],
      "correct": 0,
      "explanation": "Use case 3."
    },
    {
      "section": "Production readiness",
      "question": "Which four production readiness areas does the lesson list?",
      "options": ["Fonts, colours, logos and brand slogans", "EOD checks, DR, observability, release controls", "KYC, AML, CTF and PEP screening checks", "ACH, RTGS, wire transfers and cards"],
      "correct": 1,
      "explanation": "Four areas."
    },
    {
      "section": "Functional testing",
      "question": "Name the five functional test types in the lesson.",
      "options": ["Positive, negative, boundary, integrity, integration", "Load, stress, soak, spike and volume tests", "Unit, smoke, UAT, chaos and accessibility tests", "None — functional tests aren't grouped"],
      "correct": 0,
      "explanation": "Five types."
    },
    {
      "section": "Non-functional testing",
      "question": "Name the four non-functional test areas in the lesson.",
      "options": ["Positive, negative, boundary and integrity", "Performance/load, security, compliance and banking UAT", "Rules, ML models, scoring and audit", "None — non-functional tests aren't grouped"],
      "correct": 1,
      "explanation": "Four areas."
    },
    {
      "section": "Practical: a financial test suite",
      "question": "Why rate each failure by risk in the report?",
      "options": ["So the most dangerous ones are fixed first", "It's decoration for the test report", "To hide the less serious failures", "SWIFT requires a risk rating"],
      "correct": 0,
      "explanation": "Prioritisation."
    },
    {
      "section": "Failure and recovery testing",
      "question": "A retry test shows the customer was charged twice. Which control is missing?",
      "options": [
        "MFA",
        "Netting",
        "Retention",
        "Idempotency"
      ],
      "correct": 3,
      "explanation": "Duplicates."
    },
    {
      "section": "Non-functional testing",
      "question": "Who confirms business requirements are met before go-live?",
      "options": [
        "Business users in UAT",
        "The card network",
        "SWIFT",
        "The central bank"
      ],
      "correct": 0,
      "explanation": "UAT."
    },
    {
      "section": "Production readiness",
      "question": "Without observability, what happens when production breaks?",
      "options": ["Nothing — production fixes itself", "It fixes itself after a restart", "Customers report and fix it", "The team can't see what's wrong quickly"],
      "correct": 3,
      "explanation": "Visibility."
    },
    {
      "section": "Functional testing",
      "question": "What does a boundary test at $5,000.01 with a $5,000 limit expect?",
      "options": [
        "Acceptance",
        "Doubling",
        "Rejection",
        "A refund"
      ],
      "correct": 2,
      "explanation": "Over the limit."
    },
    {
      "section": "Non-functional testing",
      "question": "Which test area would confirm the system stays fast during a month-end payroll peak?",
      "options": ["Banking UAT", "Ledger integrity tests", "Performance and load testing", "Boundary testing"],
      "correct": 2,
      "explanation": "Load."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Which failure test checks the system after an unexpected restart?",
      "options": [
        "Boundary testing",
        "UAT",
        "Crash recovery testing",
        "Smoke testing only"
      ],
      "correct": 2,
      "explanation": "Crash."
    }
  ]
};
