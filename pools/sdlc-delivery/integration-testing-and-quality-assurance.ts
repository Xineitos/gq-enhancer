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
      "options": [
        "They prove parts work, not that the parts work together",
        "Unit tests are useless",
        "They're too slow",
        "They test the UI"
      ],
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
      "options": [
        "Delete the tests",
        "Manage test data so it's known, repeatable and independent",
        "Run tests less",
        "Ignore failures"
      ],
      "correct": 1,
      "explanation": "Use case 3."
    },
    {
      "section": "Integration test strategies",
      "question": "What do integration tests check?",
      "options": [
        "That connected components work together",
        "A single function",
        "The UI colours",
        "Business acceptance"
      ],
      "correct": 0,
      "explanation": "Integration tests."
    },
    {
      "section": "Integration test strategies",
      "question": "What should integration tests use?",
      "options": [
        "No dependencies",
        "Real or realistic dependencies",
        "Random data only",
        "Production customers"
      ],
      "correct": 1,
      "explanation": "Realistic."
    },
    {
      "section": "Integration test strategies",
      "question": "How do you decide what to integration-test first?",
      "options": [
        "Focus on the connections that matter most",
        "Test randomly",
        "Test only CSS",
        "Skip it"
      ],
      "correct": 0,
      "explanation": "Prioritise."
    },
    {
      "section": "API and end-to-end testing",
      "question": "What do API tests do?",
      "options": [
        "Click through the UI",
        "Check spelling",
        "Send requests directly to the backend and check responses, including errors",
        "Deploy code"
      ],
      "correct": 2,
      "explanation": "API tests."
    },
    {
      "section": "API and end-to-end testing",
      "question": "What do end-to-end tests do?",
      "options": [
        "Test a single function",
        "Drive the application like a user across the whole system",
        "Check database indexes only",
        "Lint code"
      ],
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
      "options": [
        "Known, repeatable and independent between tests",
        "Random and shared",
        "Copied from production customers",
        "Changing every run"
      ],
      "correct": 0,
      "explanation": "Test data."
    },
    {
      "section": "Test data and regression",
      "question": "What is regression testing?",
      "options": [
        "Testing new features only",
        "Re-running existing tests after changes to check old functionality still works",
        "Testing performance",
        "Testing documentation"
      ],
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
      "options": [
        "Tests run faster",
        "No risk",
        "Tests interfere and fail randomly",
        "Better coverage"
      ],
      "correct": 2,
      "explanation": "Independence."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "What does test coverage measure?",
      "options": [
        "How much of the code or requirements tests exercise",
        "How fast tests run",
        "How many testers there are",
        "Bug severity"
      ],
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
      "options": [
        "When run once a year",
        "When never run",
        "Only before audits",
        "When they run on every change in a CI/CD pipeline"
      ],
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
      "options": [
        "Only successful ones",
        "Only UI ones",
        "None",
        "Successful and unsuccessful ones"
      ],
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
      "options": [
        "Caused the bug",
        "Deployed to production",
        "Nothing",
        "Caught a problem before merging"
      ],
      "correct": 3,
      "explanation": "Gate."
    },
    {
      "section": "Integration test strategies",
      "question": "An integration test checks the order service against a real test database. What is it testing?",
      "options": [
        "A single function",
        "That the service and database work together",
        "Business acceptance",
        "The UI font"
      ],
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
      "options": [
        "Coverage is always 100% accurate",
        "The bug doesn't exist",
        "Tests prevent all bugs",
        "Coverage measures execution, not whether the right things are checked"
      ],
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
      "options": [
        "Once a year",
        "Never",
        "Only after outages",
        "After changes, ideally on every change in CI"
      ],
      "correct": 3,
      "explanation": "Regression timing."
    },
    {
      "section": "Integration test strategies",
      "question": "Which connection deserves integration tests first in a booking app?",
      "options": [
        "Booking service to payment service",
        "Footer to header",
        "Logo to favicon",
        "Comments to code"
      ],
      "correct": 0,
      "explanation": "Priority."
    },
    {
      "section": "Automation and CI/CD",
      "question": "Automated tests that only run when someone remembers lose most of their value. What fixes that?",
      "options": [
        "Running them yearly",
        "Deleting them",
        "Running them manually in production",
        "Running them automatically on every change in a CI/CD pipeline"
      ],
      "correct": 3,
      "explanation": "Automation."
    },
    {
      "section": "Integration test strategies",
      "question": "Why use realistic dependencies in integration tests rather than mocking everything?",
      "options": [
        "Mocks are illegal",
        "It makes tests slower on purpose",
        "To catch real mismatches between components",
        "No reason"
      ],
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
      "options": [
        "It slows the release forever",
        "A customer doesn't find it after release",
        "Nothing",
        "It removes the feature"
      ],
      "correct": 1,
      "explanation": "Use case 2."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "Who usually decides priority?",
      "options": [
        "Only the tester",
        "The team with business input",
        "Only the compiler",
        "No one"
      ],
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
