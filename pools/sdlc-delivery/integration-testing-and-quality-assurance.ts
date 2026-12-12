import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "integration-testing-and-quality-assurance",
  "idPrefix": "sdlc.qa",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "Why aren't unit tests alone enough?",
      "options": ["They prove parts work, not that they work together", "Unit tests are useless for real systems", "They're far too slow to run often", "They only test the user interface"],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "Every unit test passes but checkout fails because services disagree on a date format. Which tests would catch it?",
      "options": [
        "More unit tests",
        "Integration tests",
        "Spelling checks",
        "No tests"
      ],
      "correct": 1,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "Shared test data keeps changing and tests fail randomly. What's the fix?",
      "options": ["Delete the tests that keep failing", "Known, repeatable, independent data", "Run the test suite less often", "Ignore the random failures in CI"],
      "correct": 1,
      "explanation": "Use case 3."
    },
    {
      "section": "Integration test strategies",
      "question": "What do integration tests check?",
      "options": ["Connected parts work together", "A single function in isolation", "The UI colours and layout", "Business acceptance of features"],
      "correct": 0,
      "explanation": "Integration tests."
    },
    {
      "section": "Integration test strategies",
      "question": "What should integration tests use?",
      "options": ["No dependencies at all", "Real or realistic ones", "Random data only", "Production customers"],
      "correct": 1,
      "explanation": "Realistic."
    },
    {
      "section": "Integration test strategies",
      "question": "How do you decide what to integration-test first?",
      "options": ["The connections that matter most", "A random selection each sprint", "Only the CSS and layout", "Skip it until the end"],
      "correct": 0,
      "explanation": "Prioritise."
    },
    {
      "section": "API and end-to-end testing",
      "question": "What do API tests do?",
      "options": ["Click through the UI like a user", "Check spelling in responses", "Call the backend directly, incl. errors", "Deploy code to environments"],
      "correct": 2,
      "explanation": "API tests."
    },
    {
      "section": "API and end-to-end testing",
      "question": "What do end-to-end tests do?",
      "options": ["Test one function in isolation", "Use the app like a user, end to end", "Check database indexes only", "Lint the source code"],
      "correct": 1,
      "explanation": "E2E."
    },
    {
      "section": "API and end-to-end testing",
      "question": "'Register, order, pay and receive confirmation' is which kind of test?",
      "options": [
        "Unit",
        "Smoke only",
        "Linting",
        "End-to-end"
      ],
      "correct": 3,
      "explanation": "E2E example."
    },
    {
      "section": "API and end-to-end testing",
      "question": "Should API tests include error cases?",
      "options": [
        "No",
        "Only happy paths",
        "Yes",
        "Only on Fridays"
      ],
      "correct": 2,
      "explanation": "Error cases."
    },
    {
      "section": "API and end-to-end testing",
      "question": "Which test type is usually slower: API tests or end-to-end tests?",
      "options": [
        "API tests",
        "They're always identical",
        "End-to-end tests",
        "Neither runs"
      ],
      "correct": 2,
      "explanation": "Speed."
    },
    {
      "section": "Test data and regression",
      "question": "What qualities should test data have?",
      "options": ["Known, repeatable, independent", "Random and shared between tests", "Copied from production customers", "Different on every run"],
      "correct": 0,
      "explanation": "Test data."
    },
    {
      "section": "Test data and regression",
      "question": "What is regression testing?",
      "options": ["Testing new features, and nothing else", "Re-running old tests after changes", "Testing performance under load", "Reviewing the documentation"],
      "correct": 1,
      "explanation": "Regression."
    },
    {
      "section": "Test data and regression",
      "question": "A fix for one bug breaks the login page. Which testing would catch it?",
      "options": [
        "Load testing",
        "UAT only",
        "Regression testing",
        "Spelling checks"
      ],
      "correct": 2,
      "explanation": "Regression."
    },
    {
      "section": "Test data and regression",
      "question": "Two tests share the same customer record and change it. What's the risk?",
      "options": ["The tests run faster", "There's no real risk", "They interfere and fail randomly", "Coverage improves overall"],
      "correct": 2,
      "explanation": "Independence."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "What does test coverage measure?",
      "options": ["How much code/requirements tests exercise", "How fast the test suite runs", "How many testers are on the team", "How severe the open bugs are"],
      "correct": 0,
      "explanation": "Coverage."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "Does high coverage guarantee good tests?",
      "options": [
        "Yes, always",
        "Only above 90%",
        "Only for APIs",
        "No"
      ],
      "correct": 3,
      "explanation": "Coverage limits."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "What is severity?",
      "options": [
        "How soon it must be fixed",
        "How much damage a defect does",
        "Who found it",
        "When it was found"
      ],
      "correct": 1,
      "explanation": "Severity."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "What is priority?",
      "options": [
        "How much damage it does",
        "Who reported it",
        "How soon a defect must be fixed",
        "Its colour"
      ],
      "correct": 2,
      "explanation": "Priority."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "A typo on the home page: which combination does the lesson give?",
      "options": [
        "Low severity, high priority",
        "High severity, low priority",
        "Both high",
        "Both low"
      ],
      "correct": 0,
      "explanation": "Example."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "A crash in a rarely used admin report: likely?",
      "options": [
        "Low severity, high priority",
        "Neither",
        "Both low always",
        "High severity, lower priority"
      ],
      "correct": 3,
      "explanation": "Example."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "Payments fail for all customers. Likely?",
      "options": [
        "High severity, high priority",
        "Low severity, low priority",
        "Low severity, high priority",
        "Not a defect"
      ],
      "correct": 0,
      "explanation": "Critical."
    },
    {
      "section": "Automation and CI/CD",
      "question": "When are automated tests most valuable?",
      "options": ["When run once a year", "When they're never run", "Only before audits", "On every change, in CI/CD"],
      "correct": 3,
      "explanation": "CI."
    },
    {
      "section": "Automation and CI/CD",
      "question": "What does running tests in CI catch?",
      "options": [
        "Problems before merging or releasing",
        "Problems after customers complain",
        "Nothing",
        "Only typos"
      ],
      "correct": 0,
      "explanation": "Early."
    },
    {
      "section": "The testing layers",
      "question": "Which layer checks existing functionality still works after a change?",
      "options": [
        "Smoke",
        "UAT",
        "Unit",
        "Regression"
      ],
      "correct": 3,
      "explanation": "Regression."
    },
    {
      "section": "The testing layers",
      "question": "Which layer checks critical functionality right after deployment?",
      "options": [
        "Smoke",
        "Regression",
        "Unit",
        "System"
      ],
      "correct": 0,
      "explanation": "Smoke."
    },
    {
      "section": "The testing layers",
      "question": "Which layer checks business and user expectations?",
      "options": [
        "UAT",
        "Unit",
        "Smoke",
        "Integration"
      ],
      "correct": 0,
      "explanation": "UAT."
    },
    {
      "section": "The testing layers",
      "question": "Which layer tests a complete user journey?",
      "options": [
        "End-to-end",
        "Unit",
        "Integration",
        "Smoke"
      ],
      "correct": 0,
      "explanation": "E2E."
    },
    {
      "section": "The testing layers",
      "question": "Which layer tests individual functions?",
      "options": [
        "System",
        "Unit",
        "UAT",
        "Regression"
      ],
      "correct": 1,
      "explanation": "Unit."
    },
    {
      "section": "The testing layers",
      "question": "Does passing all technical tests mean the application satisfies business requirements?",
      "options": [
        "Not automatically",
        "Yes, always",
        "Only with 100% coverage",
        "Only for small apps"
      ],
      "correct": 0,
      "explanation": "Course point."
    },
    {
      "section": "The testing layers",
      "question": "How many testing layers does the lesson list?",
      "options": [
        "Seven",
        "Three",
        "Ten",
        "Four"
      ],
      "correct": 0,
      "explanation": "Seven layers."
    },
    {
      "section": "The testing layers",
      "question": "Integration vs system testing: which covers the complete application?",
      "options": [
        "System",
        "Integration",
        "Both",
        "Neither"
      ],
      "correct": 0,
      "explanation": "Distinction."
    },
    {
      "section": "Practical: an automated integration suite",
      "question": "Which scenarios must the integration suite cover?",
      "options": ["Only successful ones", "Only UI ones", "None in particular", "Success and failure ones"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: an automated integration suite",
      "question": "Where should the suite run?",
      "options": [
        "Only on one laptop",
        "Nowhere",
        "In production only",
        "In a CI pipeline"
      ],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "Severity vs priority: which is decided by the business impact of fixing soon?",
      "options": [
        "Severity",
        "Priority",
        "Both",
        "Neither"
      ],
      "correct": 1,
      "explanation": "Priority."
    },
    {
      "section": "API and end-to-end testing",
      "question": "Which test would you write to check the API returns 400 for a missing field?",
      "options": [
        "An API test",
        "A smoke test only",
        "A spelling test",
        "A load test"
      ],
      "correct": 0,
      "explanation": "API negative test."
    },
    {
      "section": "Test data and regression",
      "question": "Where should test data never come from without safeguards?",
      "options": [
        "Generated fixtures",
        "Known seed data",
        "Real customer data",
        "Factories"
      ],
      "correct": 2,
      "explanation": "Privacy."
    },
    {
      "section": "Automation and CI/CD",
      "question": "A pull request breaks a test, and CI blocks the merge. What did CI do?",
      "options": ["Caused the bug", "Deployed to production", "Nothing at all", "Caught it before merge"],
      "correct": 3,
      "explanation": "Gate."
    },
    {
      "section": "Integration test strategies",
      "question": "An integration test checks the order service against a real test database. What is it testing?",
      "options": ["A single function's logic", "The service and DB together", "Business acceptance", "The UI font"],
      "correct": 1,
      "explanation": "Integration."
    },
    {
      "section": "The testing layers",
      "question": "Which layer would you run right after deploying to production?",
      "options": [
        "UAT",
        "Unit",
        "Smoke",
        "Regression only"
      ],
      "correct": 2,
      "explanation": "Post-deploy."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "Coverage shows 95%, yet a major bug ships. Why is this possible?",
      "options": ["Coverage is always 100% accurate", "The bug doesn't really exist", "Good tests prevent every bug", "It measures execution, not checks"],
      "correct": 3,
      "explanation": "Coverage limits."
    },
    {
      "section": "API and end-to-end testing",
      "question": "Which tests most closely mimic real user behaviour?",
      "options": [
        "End-to-end tests",
        "Unit tests",
        "API tests",
        "Linting"
      ],
      "correct": 0,
      "explanation": "User journeys."
    },
    {
      "section": "Test data and regression",
      "question": "When should the regression suite run?",
      "options": ["Once a year, before audits", "Never, once features ship", "Only after production outages", "After changes, ideally in CI"],
      "correct": 3,
      "explanation": "Regression timing."
    },
    {
      "section": "Integration test strategies",
      "question": "Which connection deserves integration tests first in a booking app?",
      "options": ["Booking service to payment service", "The page footer to the header", "The logo to the favicon", "Code comments to the code"],
      "correct": 0,
      "explanation": "Priority."
    },
    {
      "section": "Automation and CI/CD",
      "question": "Automated tests that only run when someone remembers lose most of their value. What fixes that?",
      "options": ["Running them once a year", "Deleting the old ones", "Running them by hand in production", "Running them automatically in CI/CD"],
      "correct": 3,
      "explanation": "Automation."
    },
    {
      "section": "Integration test strategies",
      "question": "Why use realistic dependencies in integration tests rather than mocking everything?",
      "options": ["Mocks aren't allowed in tests", "It makes tests slower on purpose", "To catch real mismatches", "There's no real reason"],
      "correct": 2,
      "explanation": "Realism."
    },
    {
      "section": "The testing layers",
      "question": "Which two layers both involve the whole system but differ in who judges success?",
      "options": [
        "Unit and smoke",
        "Integration and unit",
        "Regression and linting",
        "System testing and UAT"
      ],
      "correct": 3,
      "explanation": "System vs UAT."
    },
    {
      "section": "Why should you know this?",
      "question": "A regression suite catches a bug before release. What's the benefit?",
      "options": ["It slows the release forever", "A customer doesn't find it later", "Nothing in particular", "It removes the feature"],
      "correct": 1,
      "explanation": "Use case 2."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "Who usually decides priority?",
      "options": ["Only the tester who found it", "The team, with business input", "Only the developer assigned", "Whoever logged it first"],
      "correct": 1,
      "explanation": "Priority decision."
    },
    {
      "section": "API and end-to-end testing",
      "question": "API tests vs end-to-end: which skips the user interface?",
      "options": [
        "End-to-end tests",
        "Both",
        "Neither",
        "API tests"
      ],
      "correct": 3,
      "explanation": "API layer."
    }
  ]
};
