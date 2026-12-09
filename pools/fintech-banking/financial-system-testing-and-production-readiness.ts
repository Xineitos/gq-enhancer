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
      "options": [
        "A precise calculation test (positive/boundary)",
        "A marketing review",
        "A logo test",
        "No test"
      ],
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
      "options": [
        "Invalid inputs are rejected",
        "Tests run on Mondays",
        "Tests that always pass",
        "Valid inputs produce the right result"
      ],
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
      "options": [
        "Testing values at the edges, such as exactly the daily limit",
        "Testing in the middle only",
        "Testing the UI only",
        "Testing network cables"
      ],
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
      "options": [
        "Every transaction keeps debits equal to credits",
        "The ledger loads quickly",
        "The ledger's font",
        "Customer names"
      ],
      "correct": 0,
      "explanation": "Integrity."
    },
    {
      "section": "Functional testing",
      "question": "What does a payment integration test check?",
      "options": [
        "The logo renders",
        "The system works correctly with payment rails and providers",
        "Staff can log in",
        "Nothing"
      ],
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
      "options": [
        "Only happy paths",
        "Only UI layouts",
        "Only fonts",
        "Duplicates, concurrency, reconciliation mismatches, partial failures and crash recovery"
      ],
      "correct": 3,
      "explanation": "Scope."
    },
    {
      "section": "Failure and recovery testing",
      "question": "What should every failure test prove?",
      "options": [
        "The app looks nice",
        "Logs are long",
        "Tests run fast",
        "Money is neither lost nor created and statuses end up correct"
      ],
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
      "options": [
        "UI rendering",
        "Login speed",
        "Recovery from partial failure",
        "Marketing"
      ],
      "correct": 2,
      "explanation": "Recovery."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Feeding a processor file with a missing record tests what?",
      "options": [
        "Reconciliation mismatch handling",
        "Login security",
        "Card design",
        "Interest"
      ],
      "correct": 0,
      "explanation": "Reconciliation."
    },
    {
      "section": "Non-functional testing",
      "question": "What does performance and load testing check?",
      "options": [
        "The colours are right",
        "Ledger entries balance",
        "The system meets its targets at expected and peak volumes",
        "Customers are happy"
      ],
      "correct": 2,
      "explanation": "Performance."
    },
    {
      "section": "Non-functional testing",
      "question": "What does security testing do?",
      "options": [
        "Checks fonts",
        "Finds and fixes vulnerabilities",
        "Posts interest",
        "Settles payments"
      ],
      "correct": 1,
      "explanation": "Security."
    },
    {
      "section": "Non-functional testing",
      "question": "What does compliance testing check?",
      "options": [
        "That marketing is approved",
        "That controls required by regulation work as intended",
        "That the logo is legal",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Compliance."
    },
    {
      "section": "Non-functional testing",
      "question": "What is banking UAT?",
      "options": [
        "Automated unit tests",
        "Business users confirming the system meets their requirements",
        "Load tests",
        "Penetration tests"
      ],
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
      "options": [
        "Marketing",
        "Restoring service and keeping the business running after a major failure",
        "Interest calculation",
        "Card design"
      ],
      "correct": 1,
      "explanation": "DR/BCP."
    },
    {
      "section": "Production readiness",
      "question": "What does observability include?",
      "options": [
        "Only screenshots",
        "Logs, metrics, traces and alerts",
        "Only emails",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Observability."
    },
    {
      "section": "Production readiness",
      "question": "Which are examples of release controls?",
      "options": [
        "Coffee breaks",
        "Logo approvals",
        "None",
        "Approvals and rollback plans"
      ],
      "correct": 3,
      "explanation": "Release controls."
    },
    {
      "section": "Production readiness",
      "question": "Why validate end-of-day processing before release?",
      "options": [
        "Interest, fees and reports from the EOD run must be correct",
        "It's optional",
        "EOD doesn't exist",
        "For decoration"
      ],
      "correct": 0,
      "explanation": "EOD."
    },
    {
      "section": "Practical: a financial test suite",
      "question": "Which areas does the financial test suite cover?",
      "options": [
        "Only the login page",
        "Only fonts",
        "Only performance",
        "Positive, negative and boundary cases, ledger integrity, duplicates, concurrency, reconciliation and recovery"
      ],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: a financial test suite",
      "question": "What does the test report include?",
      "options": [
        "Only the number of tests",
        "Only screenshots",
        "Nothing",
        "What passed, what failed and the risk of each failure"
      ],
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
      "options": [
        "Correct behaviour",
        "A UI bug only",
        "Nothing",
        "A recovery defect that loses money"
      ],
      "correct": 3,
      "explanation": "Defect."
    },
    {
      "section": "Non-functional testing",
      "question": "A system handles 100 transfers a second but peak is 400. What does load testing reveal?",
      "options": [
        "It's fine",
        "It's insecure",
        "It's unbalanced",
        "It won't meet peak demand"
      ],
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
      "options": [
        "A load test",
        "A precise positive/boundary calculation test",
        "A colour test",
        "A smoke test only"
      ],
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
      "options": [
        "Return to the previous working version quickly",
        "Delete all data",
        "Skip testing",
        "Raise fees"
      ],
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
      "options": [
        "The logo is blue",
        "The app is fast",
        "Fonts load",
        "Sanctions screening blocks listed parties"
      ],
      "correct": 3,
      "explanation": "Compliance."
    },
    {
      "section": "Production readiness",
      "question": "Business continuity planning answers which question?",
      "options": [
        "How does the bank keep operating during a major disruption?",
        "Which logo to use",
        "How to raise prices",
        "How to hire"
      ],
      "correct": 0,
      "explanation": "BCP."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Why test recovery and not just success paths?",
      "options": [
        "Success paths are enough",
        "Real systems fail, and failures must not lose or create money",
        "Failures never happen",
        "It's slower"
      ],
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
      "options": [
        "Fonts, colours, logos, slogans",
        "End-of-day validation, disaster recovery and business continuity, observability and release controls",
        "KYC, AML, CTF, PEP",
        "ACH, RTGS, wires, cards"
      ],
      "correct": 1,
      "explanation": "Four areas."
    },
    {
      "section": "Functional testing",
      "question": "Name the five functional test types in the lesson.",
      "options": [
        "Positive, negative, boundary, ledger integrity and payment integration tests",
        "Load, stress, soak, spike, volume",
        "Unit, smoke, UAT, chaos, a11y",
        "None"
      ],
      "correct": 0,
      "explanation": "Five types."
    },
    {
      "section": "Non-functional testing",
      "question": "Name the four non-functional test areas in the lesson.",
      "options": [
        "Positive, negative, boundary, integrity",
        "Performance/load, security, compliance and banking UAT",
        "Rules, ML, scoring, audit",
        "None"
      ],
      "correct": 1,
      "explanation": "Four areas."
    },
    {
      "section": "Practical: a financial test suite",
      "question": "Why rate each failure by risk in the report?",
      "options": [
        "So the most dangerous failures are fixed first",
        "For decoration",
        "To hide failures",
        "It's required by SWIFT"
      ],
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
      "options": [
        "Nothing",
        "It fixes itself",
        "Customers fix it",
        "The team can't see what's wrong quickly"
      ],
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
      "options": [
        "Banking UAT",
        "Ledger integrity",
        "Performance and load testing",
        "Boundary testing"
      ],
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
