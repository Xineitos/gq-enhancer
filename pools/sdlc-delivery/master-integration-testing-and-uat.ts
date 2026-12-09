import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sdlc-delivery",
  "domain": "integration-testing-and-uat",
  "idPrefix": "sdlc.m.uat",
  "questions": [
    {
      "topic": "application-and-system-integration",
      "section": "Error handling and status codes",
      "question": "A client sends a booking with an invalid date format. Which status should the API return?",
      "options": [
        "400 Bad Request",
        "500 Internal Server Error",
        "201 Created",
        "503 Service Unavailable"
      ],
      "correct": 0,
      "explanation": "Bad input."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Error handling and status codes",
      "question": "A request has no login token at all. Which status?",
      "options": [
        "401 Unauthorized",
        "403 Forbidden",
        "404 Not Found",
        "200 OK"
      ],
      "correct": 0,
      "explanation": "Not authenticated."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Error handling and status codes",
      "question": "A logged-in customer tries to cancel someone else's booking. Which status?",
      "options": [
        "401 Unauthorized",
        "201 Created",
        "403 Forbidden",
        "500"
      ],
      "correct": 2,
      "explanation": "Not allowed."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Error handling and status codes",
      "question": "A client requests booking 99999, which doesn't exist. Which status?",
      "options": [
        "400",
        "404 Not Found",
        "500",
        "201"
      ],
      "correct": 1,
      "explanation": "Missing."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Error handling and status codes",
      "question": "A null pointer bug crashes the request handler. Which status will the client see?",
      "options": [
        "404",
        "403",
        "500 Internal Server Error",
        "201"
      ],
      "correct": 2,
      "explanation": "Server error."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Error handling and status codes",
      "question": "The payment provider is down for maintenance. Which status might it return?",
      "options": [
        "201 Created",
        "200 OK",
        "400 Bad Request",
        "503 Service Unavailable"
      ],
      "correct": 3,
      "explanation": "Temporarily down."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Error handling and status codes",
      "question": "A new booking is created successfully. Which status fits best?",
      "options": [
        "200 OK always",
        "201 Created",
        "404",
        "401"
      ],
      "correct": 1,
      "explanation": "Created."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Error handling and status codes",
      "question": "An API returns 200 with an error message in the body for failures. What's the problem?",
      "options": [
        "Nothing",
        "It's faster",
        "It's best practice",
        "Clients can't tell failure from success by status code"
      ],
      "correct": 3,
      "explanation": "Status codes."
    },
    {
      "topic": "application-and-system-integration",
      "section": "API contracts and specifications",
      "question": "The frontend team needs to start before the backend is built. What should both teams agree first?",
      "options": [
        "The API specification (e.g. OpenAPI)",
        "The colour scheme",
        "The database server",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Contract-first."
    },
    {
      "topic": "application-and-system-integration",
      "section": "API contracts and specifications",
      "question": "The backend adds a required field without updating the spec, and the mobile app breaks. What went wrong?",
      "options": [
        "The phone is old",
        "The network is slow",
        "Nothing",
        "The API contract changed without agreement"
      ],
      "correct": 3,
      "explanation": "Contract change."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Authentication and authorization",
      "question": "A user's session expires mid-booking. What should the integration handle?",
      "options": [
        "Nothing",
        "Delete the booking",
        "Crash",
        "The expired credential, prompting re-authentication"
      ],
      "correct": 3,
      "explanation": "Expiry."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Authentication and authorization",
      "question": "An API checks who the caller is but not what they're allowed to do. Which control is missing?",
      "options": [
        "Authentication",
        "Authorization",
        "Encryption",
        "Logging"
      ],
      "correct": 1,
      "explanation": "Authorization."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Authentication and authorization",
      "question": "An API key is passed in a URL and appears in server logs. What's wrong?",
      "options": [
        "Nothing",
        "Credentials should be passed securely, not in URLs or logs",
        "It's best practice",
        "It's faster"
      ],
      "correct": 1,
      "explanation": "Secure credentials."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Database and third-party integration",
      "question": "The database connection pool runs out under load. Which integration area must handle this?",
      "options": [
        "CSS",
        "Documentation",
        "UAT",
        "Database integration (connection failures)"
      ],
      "correct": 3,
      "explanation": "Database."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Database and third-party integration",
      "question": "The maps provider changes its response format without warning. What risk does this show?",
      "options": [
        "Third-party services can change in ways you don't control",
        "Third parties never change",
        "Maps aren't integrations",
        "No risk"
      ],
      "correct": 0,
      "explanation": "Third-party risk."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Database and third-party integration",
      "question": "The SMS provider is slow, delaying booking confirmations. What's a reasonable integration design?",
      "options": [
        "Make the booking wait forever",
        "Remove SMS",
        "Retry instantly forever",
        "Send SMS asynchronously and handle failure without blocking the booking"
      ],
      "correct": 3,
      "explanation": "Resilience."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Mocking and configuration",
      "question": "Tests keep sending real emails to customers. What should the team do?",
      "options": [
        "Stop testing",
        "Mock the email service in tests",
        "Send more emails",
        "Ignore it"
      ],
      "correct": 1,
      "explanation": "Mocking."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Mocking and configuration",
      "question": "A test for 'payment declined' is hard to trigger with the real provider. What helps?",
      "options": [
        "Waiting for a real decline",
        "A mock that returns a decline",
        "Skipping the test",
        "Using production"
      ],
      "correct": 1,
      "explanation": "Mock failures."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Mocking and configuration",
      "question": "Testing and production use different versions of a library, causing surprises. What practice prevents this?",
      "options": [
        "More meetings",
        "Longer docs",
        "Bigger servers",
        "Dependency and configuration management"
      ],
      "correct": 3,
      "explanation": "Consistency."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Troubleshooting integration failures",
      "question": "A booking request fails. What's the first thing to check?",
      "options": [
        "Rewrite the backend",
        "Whether the request itself is correct",
        "Blame the provider",
        "Restart everything"
      ],
      "correct": 1,
      "explanation": "Outside in."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Troubleshooting integration failures",
      "question": "The request looks correct and the response is a 500. Where do you look next?",
      "options": [
        "The CSS",
        "The README",
        "The server-side logs",
        "Nowhere"
      ],
      "correct": 2,
      "explanation": "Logs."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Troubleshooting integration failures",
      "question": "The integration works in staging but not in testing. What do you compare?",
      "options": [
        "The team members",
        "The logos",
        "Nothing",
        "Configuration between the two environments"
      ],
      "correct": 3,
      "explanation": "Config diff."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Troubleshooting integration failures",
      "question": "You suspect the payment provider. How do you confirm?",
      "options": [
        "Assume it",
        "Ignore it",
        "Rewrite your app",
        "Test the provider on its own, outside your app"
      ],
      "correct": 3,
      "explanation": "Isolate."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Practical: integrate a full application",
      "question": "In the practical, the external service is switched off. What should your app do?",
      "options": [
        "Crash",
        "Hang forever",
        "Charge the customer",
        "Handle it gracefully with a clear message"
      ],
      "correct": 3,
      "explanation": "Graceful degradation."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Practical: integrate a full application",
      "question": "Which four pieces does the full integration practical connect?",
      "options": [
        "Only frontend and CSS",
        "Only the database",
        "Frontend, backend, database and an external service",
        "Only Postman"
      ],
      "correct": 2,
      "explanation": "Pieces."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Why should you know this?",
      "question": "A payment provider goes down. Why does integration design matter here?",
      "options": [
        "A good design shows a clear message instead of crashing",
        "It doesn't matter",
        "Providers never fail",
        "Users won't notice"
      ],
      "correct": 0,
      "explanation": "Failure handling."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Why should you know this?",
      "question": "A 401 error appears after a long session. What's the likely cause?",
      "options": [
        "A database outage",
        "An expired token",
        "A CSS bug",
        "A missing README"
      ],
      "correct": 1,
      "explanation": "Auth."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Error handling and status codes",
      "question": "401 vs 403: which means the caller is known but not permitted?",
      "options": [
        "401",
        "Both",
        "Neither",
        "403"
      ],
      "correct": 3,
      "explanation": "Distinction."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Mocking and configuration",
      "question": "What is the main purpose of mocking?",
      "options": [
        "Making production faster",
        "Testing without depending on the real external service",
        "Deleting tests",
        "Documenting code"
      ],
      "correct": 1,
      "explanation": "Mocks."
    },
    {
      "topic": "application-and-system-integration",
      "section": "API contracts and specifications",
      "question": "Which format is often used for API specifications?",
      "options": [
        "CSV",
        "PDF",
        "Markdown only",
        "OpenAPI"
      ],
      "correct": 3,
      "explanation": "OpenAPI."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Integration test strategies",
      "question": "Unit tests pass, but the booking service and calendar service disagree on time zones. Which tests catch this?",
      "options": [
        "More unit tests",
        "Integration tests",
        "Spelling checks",
        "No tests"
      ],
      "correct": 1,
      "explanation": "Integration."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Integration test strategies",
      "question": "Which connection should get integration tests first in a booking app?",
      "options": [
        "Booking to payment",
        "Footer to header",
        "Logo to favicon",
        "README to changelog"
      ],
      "correct": 0,
      "explanation": "Riskiest first."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "API and end-to-end testing",
      "question": "A test calls POST /bookings with no date and expects 400. Which test type?",
      "options": [
        "An end-to-end UI test",
        "A smoke test",
        "A unit test",
        "An API test"
      ],
      "correct": 3,
      "explanation": "API negative test."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "API and end-to-end testing",
      "question": "A test opens the browser, signs up, books, pays and checks the confirmation email. Which type?",
      "options": [
        "Unit",
        "API only",
        "Lint",
        "End-to-end"
      ],
      "correct": 3,
      "explanation": "E2E."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "API and end-to-end testing",
      "question": "Which test type is usually quicker and less brittle: API or end-to-end?",
      "options": [
        "End-to-end tests",
        "They're always identical",
        "API tests",
        "Neither runs"
      ],
      "correct": 2,
      "explanation": "Speed."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Test data and regression",
      "question": "Two tests both edit the same test customer and randomly fail when run together. What's the fix?",
      "options": [
        "Give each test its own known, independent data",
        "Run tests less often",
        "Delete the tests",
        "Ignore failures"
      ],
      "correct": 0,
      "explanation": "Independence."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Test data and regression",
      "question": "A fix to the cancellation flow breaks rescheduling. Which testing catches this?",
      "options": [
        "Load testing",
        "UAT only",
        "Spelling checks",
        "Regression testing"
      ],
      "correct": 3,
      "explanation": "Regression."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Test data and regression",
      "question": "Which test data source needs the most care for privacy?",
      "options": [
        "Copies of real customer data",
        "Generated test fixtures",
        "Seed data",
        "Factories"
      ],
      "correct": 0,
      "explanation": "Privacy."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Coverage, severity and priority",
      "question": "Coverage is 92%, yet a major bug ships. How can that happen?",
      "options": [
        "Coverage guarantees quality",
        "The bug doesn't exist",
        "Coverage was 100%",
        "Coverage measures what ran, not whether the right things were checked"
      ],
      "correct": 3,
      "explanation": "Coverage limits."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Coverage, severity and priority",
      "question": "The company name is misspelled on the home page. Severity and priority?",
      "options": [
        "High severity, low priority",
        "Both high",
        "Both low",
        "Low severity, high priority"
      ],
      "correct": 3,
      "explanation": "Example."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Coverage, severity and priority",
      "question": "An admin report crashes but only one person uses it monthly. Severity and priority?",
      "options": [
        "Low severity, high priority",
        "Neither",
        "High severity, lower priority",
        "Not a defect"
      ],
      "correct": 2,
      "explanation": "Example."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Coverage, severity and priority",
      "question": "All customers are charged twice. Severity and priority?",
      "options": [
        "Low, low",
        "Low severity, high priority",
        "High severity, high priority",
        "High severity, low priority"
      ],
      "correct": 2,
      "explanation": "Critical."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Coverage, severity and priority",
      "question": "Who usually decides priority?",
      "options": [
        "Only the tester",
        "The team with business input",
        "Only the compiler",
        "No one"
      ],
      "correct": 1,
      "explanation": "Priority."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Automation and CI/CD",
      "question": "A pull request breaks the integration suite, and the pipeline blocks the merge. What did CI do?",
      "options": [
        "Caused the bug",
        "Released to production",
        "Caught the problem before merging",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "CI gate."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Automation and CI/CD",
      "question": "Automated tests only run when a developer remembers. What's the improvement?",
      "options": [
        "Run them yearly",
        "Delete them",
        "Run them on every change in the pipeline",
        "Run them in production only"
      ],
      "correct": 2,
      "explanation": "Automation."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "The testing layers",
      "question": "Right after deploying, the team checks login and booking still work. Which layer?",
      "options": [
        "Smoke testing",
        "UAT",
        "Unit testing",
        "Regression only"
      ],
      "correct": 0,
      "explanation": "Smoke."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "The testing layers",
      "question": "Every existing test is re-run after a refactor. Which layer?",
      "options": [
        "Smoke testing",
        "UAT",
        "Unit only",
        "Regression testing"
      ],
      "correct": 3,
      "explanation": "Regression."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "The testing layers",
      "question": "Business users confirm the process matches their requirements. Which layer?",
      "options": [
        "UAT",
        "Integration",
        "Unit",
        "Smoke"
      ],
      "correct": 0,
      "explanation": "UAT."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "The testing layers",
      "question": "A customer journey from registration to receipt is tested. Which layer?",
      "options": [
        "Unit",
        "End-to-end",
        "Integration",
        "Smoke"
      ],
      "correct": 1,
      "explanation": "E2E."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "The testing layers",
      "question": "All technical tests pass, but the business says the flow is wrong. What does this show?",
      "options": [
        "Passing technical tests doesn't guarantee business requirements are met",
        "The tests are useless",
        "The business is wrong",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Course point."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "The testing layers",
      "question": "Which layer checks connected components like order and payment services?",
      "options": [
        "Integration",
        "Unit",
        "UAT",
        "Smoke"
      ],
      "correct": 0,
      "explanation": "Integration."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Practical: an automated integration suite",
      "question": "Your integration suite only tests successful bookings. What's missing?",
      "options": [
        "Nothing",
        "More happy paths",
        "A logo",
        "Unsuccessful scenarios"
      ],
      "correct": 3,
      "explanation": "Negative cases."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Practical: an automated integration suite",
      "question": "Where should your integration suite run in the practical?",
      "options": [
        "Only on your laptop",
        "In a CI pipeline",
        "Only in production",
        "Nowhere"
      ],
      "correct": 1,
      "explanation": "CI."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Why should you know this?",
      "question": "Why aren't passing unit tests enough before release?",
      "options": [
        "They test everything",
        "They're too slow",
        "They test the UI",
        "They don't prove components work together"
      ],
      "correct": 3,
      "explanation": "Integration gap."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Why should you know this?",
      "question": "A regression suite catches a bug before release. Who benefits?",
      "options": [
        "No one",
        "Only the tester",
        "Customers, who never see the bug",
        "Competitors"
      ],
      "correct": 2,
      "explanation": "Value."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "API and end-to-end testing",
      "question": "Which tests skip the user interface and call the backend directly?",
      "options": [
        "API tests",
        "End-to-end tests",
        "Manual UI tests",
        "Smoke UI tests"
      ],
      "correct": 0,
      "explanation": "API layer."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Coverage, severity and priority",
      "question": "Severity vs priority: which is about business urgency?",
      "options": [
        "Priority",
        "Severity",
        "Both",
        "Neither"
      ],
      "correct": 0,
      "explanation": "Priority."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Test data and regression",
      "question": "When should the regression suite ideally run?",
      "options": [
        "On every change in CI",
        "Once a year",
        "Never",
        "Only after outages"
      ],
      "correct": 0,
      "explanation": "Regression timing."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Integration test strategies",
      "question": "Why use realistic dependencies in integration tests?",
      "options": [
        "To catch real mismatches between components",
        "Mocks are illegal",
        "To slow tests",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Realism."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "The testing layers",
      "question": "How many layers are in the lesson's testing-layers table?",
      "options": [
        "Three",
        "Five",
        "Ten",
        "Seven"
      ],
      "correct": 3,
      "explanation": "Seven."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "UAT versus QA versus system testing",
      "question": "QA confirms the refund feature matches the specification, but finance says it doesn't fit their month-end process. Which testing surfaced that?",
      "options": [
        "Unit testing",
        "Linting",
        "Smoke testing",
        "UAT"
      ],
      "correct": 3,
      "explanation": "Business fit."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "UAT versus QA versus system testing",
      "question": "Who should perform UAT?",
      "options": [
        "Only developers",
        "Business users, or the team with them",
        "Only automated scripts",
        "No one"
      ],
      "correct": 1,
      "explanation": "UAT owners."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "UAT versus QA versus system testing",
      "question": "Which question does system testing answer, as opposed to UAT?",
      "options": [
        "Does it meet business needs in real use?",
        "Is the marketing ready?",
        "Is the logo right?",
        "Does it work as specified?"
      ],
      "correct": 3,
      "explanation": "System testing."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Requirements, user stories and acceptance criteria",
      "question": "'As a receptionist, I want to see today's bookings so that I can greet guests by name.' Who is the user?",
      "options": [
        "A guest",
        "A developer",
        "The database",
        "A receptionist"
      ],
      "correct": 3,
      "explanation": "Role."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Requirements, user stories and acceptance criteria",
      "question": "Which acceptance criterion is testable?",
      "options": [
        "The list is nice",
        "Today's bookings list shows guest name and time, sorted by time",
        "Receptionists like it",
        "It's quick-ish"
      ],
      "correct": 1,
      "explanation": "Testable."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Requirements, user stories and acceptance criteria",
      "question": "A story has no acceptance criteria. What's the problem at UAT time?",
      "options": [
        "Nothing",
        "It's faster",
        "It passes automatically",
        "No one can agree whether it's done"
      ],
      "correct": 3,
      "explanation": "No criteria."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Requirements, user stories and acceptance criteria",
      "question": "In a user story, what does the 'so that' part give the team?",
      "options": [
        "The user's role",
        "The release date",
        "The test result",
        "The benefit or reason behind the need"
      ],
      "correct": 3,
      "explanation": "Why."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Given, When, Then",
      "question": "Write the Given for: a guest with a booking tomorrow cancels it.",
      "options": [
        "When the guest cancels",
        "Then the booking is cancelled",
        "Given nothing",
        "Given a guest with a booking tomorrow"
      ],
      "correct": 3,
      "explanation": "Given."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Given, When, Then",
      "question": "Write the When for the same scenario.",
      "options": [
        "When the guest cancels the booking",
        "Given a booking",
        "Then the refund is issued",
        "When nothing happens"
      ],
      "correct": 0,
      "explanation": "When."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Given, When, Then",
      "question": "Write a good Then for the cancellation scenario.",
      "options": [
        "Then the booking is cancelled and a full refund is issued",
        "Then it works",
        "Then good things happen",
        "Then done"
      ],
      "correct": 0,
      "explanation": "Then."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Given, When, Then",
      "question": "A scenario says 'When the user does stuff, Then it works'. What's wrong?",
      "options": [
        "The action and expected outcome are too vague to test",
        "Nothing",
        "It's too long",
        "It has no title"
      ],
      "correct": 0,
      "explanation": "Specific."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Traceability",
      "question": "An auditor asks how you know requirement R7 was tested. What do you show?",
      "options": [
        "Your memory",
        "The traceability matrix row linking R7 to its tests and results",
        "The code",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Evidence."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Traceability",
      "question": "The traceability matrix shows R9 has no test. What should happen before sign-off?",
      "options": [
        "Sign off anyway",
        "Add and run a test for R9",
        "Delete R9",
        "Ignore it"
      ],
      "correct": 1,
      "explanation": "Gap."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Traceability",
      "question": "What does a traceability matrix link?",
      "options": [
        "Developers to salaries",
        "Requirements to tests and their results",
        "Logos to colours",
        "Servers to costs"
      ],
      "correct": 1,
      "explanation": "Links."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Planning and running UAT",
      "question": "UAT is about to start, but there's no environment or test data. Which UAT step was skipped?",
      "options": [
        "Sign-off",
        "Preparation",
        "Retesting",
        "Triage"
      ],
      "correct": 1,
      "explanation": "Preparation."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Planning and running UAT",
      "question": "A defect is found in UAT and fixed. What must happen next?",
      "options": [
        "Sign off immediately",
        "Retest the fix",
        "Ignore it",
        "Delete the defect"
      ],
      "correct": 1,
      "explanation": "Retest."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Planning and running UAT",
      "question": "Business users don't know what to test on the first day. What was missing?",
      "options": [
        "A stakeholder briefing",
        "A rollback plan",
        "A changelog",
        "A smoke test"
      ],
      "correct": 0,
      "explanation": "Briefing."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Planning and running UAT",
      "question": "What is the final step of a UAT cycle?",
      "options": [
        "Planning",
        "Briefing",
        "Formal acceptance and sign-off",
        "Data preparation"
      ],
      "correct": 2,
      "explanation": "Sign-off."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Planning and running UAT",
      "question": "Why use realistic data in UAT?",
      "options": [
        "It's faster",
        "It's required by CSS",
        "So business users can judge real-world behaviour",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Realism."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Planning and running UAT",
      "question": "Which belongs in a UAT plan?",
      "options": [
        "Only the logo",
        "Only the code",
        "Nothing",
        "Scope, participants, schedule and entry criteria"
      ],
      "correct": 3,
      "explanation": "Plan."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Practical: a simulated UAT session",
      "question": "In your simulated UAT session, what should you record?",
      "options": [
        "Only who attended",
        "Nothing",
        "The lunch menu",
        "Results, triaged defects and the sign-off decision"
      ],
      "correct": 3,
      "explanation": "Records."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Practical: a simulated UAT session",
      "question": "A stakeholder refuses to sign off because of a defect. What do you document?",
      "options": [
        "Nothing",
        "The decision, the reason and what's needed to resolve it",
        "That they signed off anyway",
        "Only the defect title"
      ],
      "correct": 1,
      "explanation": "Decision."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Why should you know this?",
      "question": "A stakeholder later says they never approved a change. What protects the team?",
      "options": [
        "A verbal agreement",
        "A formal UAT sign-off record",
        "A screenshot of code",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Sign-off."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Why should you know this?",
      "question": "Why can software pass every technical test and still fail UAT?",
      "options": [
        "UAT is random",
        "Technical tests are always wrong",
        "Technical tests check the specification; UAT checks real business needs",
        "It can't happen"
      ],
      "correct": 2,
      "explanation": "Difference."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Given, When, Then",
      "question": "Which part of Given/When/Then maps to the test's setup?",
      "options": [
        "When",
        "Given",
        "Then",
        "None"
      ],
      "correct": 1,
      "explanation": "Setup."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Requirements, user stories and acceptance criteria",
      "question": "Who is acceptance criteria written for?",
      "options": [
        "Only the compiler",
        "The whole team and the business, so everyone agrees what 'done' means",
        "Only testers privately",
        "No one"
      ],
      "correct": 1,
      "explanation": "Shared."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "UAT versus QA versus system testing",
      "question": "Which comes first: system testing or UAT?",
      "options": [
        "System testing",
        "UAT",
        "They're the same",
        "Neither"
      ],
      "correct": 0,
      "explanation": "Order."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Traceability",
      "question": "Which document proves every requirement was tested?",
      "options": [
        "The changelog",
        "The README",
        "The requirements traceability matrix",
        "The ADR"
      ],
      "correct": 2,
      "explanation": "RTM."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Planning and running UAT",
      "question": "Defects found in UAT are prioritised and assigned. What is this step called?",
      "options": [
        "Sign-off",
        "Briefing",
        "Triage",
        "Planning"
      ],
      "correct": 2,
      "explanation": "Triage."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Planning and running UAT",
      "question": "Why get formal sign-off rather than a thumbs-up in chat?",
      "options": [
        "It's slower",
        "It's a clear, lasting record of the business decision",
        "Chat is better",
        "It's decoration"
      ],
      "correct": 1,
      "explanation": "Record."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Requirements and design documents",
      "question": "A new engineer asks how the booking, payment and email services connect. Which document answers fastest?",
      "options": [
        "A changelog",
        "A test report",
        "A user guide",
        "An architecture diagram"
      ],
      "correct": 3,
      "explanation": "Architecture."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Requirements and design documents",
      "question": "A DBA needs to know how bookings, guests and payments relate in the database. Which diagram?",
      "options": [
        "Sequence diagram",
        "Architecture diagram",
        "Entity relationship diagram",
        "Gantt chart"
      ],
      "correct": 2,
      "explanation": "ERD."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Requirements and design documents",
      "question": "Support wants to see the order of calls when a guest pays. Which diagram?",
      "options": [
        "ERD",
        "Org chart",
        "Sequence diagram",
        "Pie chart"
      ],
      "correct": 2,
      "explanation": "Sequence."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Requirements and design documents",
      "question": "Where would the agreed performance and security requirements be written?",
      "options": [
        "The changelog",
        "The README",
        "The sequence diagram",
        "The software requirements specification"
      ],
      "correct": 3,
      "explanation": "SRS."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "API documentation and ADRs",
      "question": "A partner wants to integrate with your booking API without meetings. What should you give them?",
      "options": [
        "A screenshot",
        "OpenAPI documentation",
        "A changelog",
        "An ERD"
      ],
      "correct": 1,
      "explanation": "OpenAPI."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "API documentation and ADRs",
      "question": "A team chose PostgreSQL over MongoDB after debate. Where should the reasoning live?",
      "options": [
        "In a chat message",
        "In the logo",
        "Nowhere",
        "In an ADR"
      ],
      "correct": 3,
      "explanation": "ADR."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "API documentation and ADRs",
      "question": "Which four parts does an ADR include?",
      "options": [
        "Title, date, author, logo",
        "Context, options considered, the decision and its consequences",
        "Code, tests, docs, release",
        "Only the decision"
      ],
      "correct": 1,
      "explanation": "ADR parts."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "API documentation and ADRs",
      "question": "A new engineer wants to replace the message queue, unaware why it was chosen. What would have helped?",
      "options": [
        "An ADR explaining the decision",
        "A changelog",
        "A user guide",
        "A smoke test"
      ],
      "correct": 0,
      "explanation": "Context."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "API documentation and ADRs",
      "question": "What can an OpenAPI spec be used to generate?",
      "options": [
        "Salaries",
        "Logos",
        "Clients and tests",
        "Office plans"
      ],
      "correct": 2,
      "explanation": "Generation."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "User and test documentation",
      "question": "Reception staff need to learn the new check-in process. Which document?",
      "options": [
        "An ADR",
        "An ERD",
        "A user guide",
        "A test plan"
      ],
      "correct": 2,
      "explanation": "User guide."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "User and test documentation",
      "question": "Before testing starts, the team writes down what will be tested and with what data. Which document?",
      "options": [
        "A test plan",
        "A test report",
        "Release notes",
        "An ADR"
      ],
      "correct": 0,
      "explanation": "Test plan."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "User and test documentation",
      "question": "After testing, the team records which tests passed and failed. Which document?",
      "options": [
        "A test plan",
        "A test report",
        "A user guide",
        "An ERD"
      ],
      "correct": 1,
      "explanation": "Test report."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "User and test documentation",
      "question": "Support asks what changed in version 3.2. Which document?",
      "options": [
        "An ERD",
        "An ADR",
        "A sequence diagram",
        "Release notes"
      ],
      "correct": 3,
      "explanation": "Release notes."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "User and test documentation",
      "question": "Which document lists changes across every version over time?",
      "options": [
        "A test plan",
        "A changelog",
        "A user guide",
        "An ERD"
      ],
      "correct": 1,
      "explanation": "Changelog."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "User and test documentation",
      "question": "A test report says '38 of 40 passed' but not which failed. What's missing?",
      "options": [
        "Nothing",
        "More colours",
        "Which tests failed and their impact",
        "The tester's hobbies"
      ],
      "correct": 2,
      "explanation": "Detail."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Documentation reviews",
      "question": "A diagram still shows a service removed last year. Which review check failed?",
      "options": [
        "Spelling",
        "Accuracy",
        "Font",
        "Length"
      ],
      "correct": 1,
      "explanation": "Accuracy."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Documentation reviews",
      "question": "A guide skips the step of creating the database. Which review check failed?",
      "options": [
        "Accuracy only",
        "Font",
        "Completeness",
        "Colour"
      ],
      "correct": 2,
      "explanation": "Completeness."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Documentation reviews",
      "question": "Who should review a design document?",
      "options": [
        "Only the author",
        "No one",
        "Someone other than the author",
        "A compiler"
      ],
      "correct": 2,
      "explanation": "Fresh eyes."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Documentation reviews",
      "question": "How should documents be reviewed?",
      "options": [
        "Not at all",
        "Only for spelling",
        "Like code: for accuracy, clarity and completeness",
        "Only once a year"
      ],
      "correct": 2,
      "explanation": "Like code."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Practical: a documentation package",
      "question": "Your documentation package has diagrams and an API spec but no ADR. What do you add?",
      "options": [
        "Nothing",
        "A logo",
        "At least one ADR for an important decision",
        "A second README"
      ],
      "correct": 2,
      "explanation": "ADR."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Practical: a documentation package",
      "question": "Which document in your package tells users how to achieve their goals?",
      "options": [
        "The user guide",
        "The ERD",
        "The ADR",
        "The OpenAPI spec"
      ],
      "correct": 0,
      "explanation": "User guide."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Level 2 exit criteria",
      "question": "Which Level 2 outcome does the documentation package show?",
      "options": [
        "Leading release governance",
        "Writing a first README with guidance",
        "Producing professional documentation with limited supervision",
        "Designing chaos experiments"
      ],
      "correct": 2,
      "explanation": "Level 2."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Why should you know this?",
      "question": "Why do growing teams need more than a README?",
      "options": [
        "READMEs are banned",
        "Teams shrink",
        "They need documents explaining decisions, design and behaviour",
        "No one reads docs"
      ],
      "correct": 2,
      "explanation": "Growth."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Why should you know this?",
      "question": "An OpenAPI spec lets a partner integrate without meetings. What does this show?",
      "options": [
        "Meetings are illegal",
        "Specs replace code",
        "Nothing",
        "Good API documentation removes back-and-forth"
      ],
      "correct": 3,
      "explanation": "Value."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Requirements and design documents",
      "question": "Which diagram shows the time order of messages between components?",
      "options": [
        "Sequence diagram",
        "ERD",
        "Architecture diagram",
        "Org chart"
      ],
      "correct": 0,
      "explanation": "Sequence."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "API documentation and ADRs",
      "question": "How many decisions should one ADR record?",
      "options": [
        "One",
        "All of them",
        "None",
        "Ten"
      ],
      "correct": 0,
      "explanation": "One decision."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "User and test documentation",
      "question": "Test plan vs test report: which is written after testing?",
      "options": [
        "Test plan",
        "Both before",
        "Neither",
        "Test report"
      ],
      "correct": 3,
      "explanation": "Timing."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Documentation reviews",
      "question": "Which three qualities does a documentation review check?",
      "options": [
        "Speed, cost, size",
        "Accuracy, clarity and completeness",
        "Colour, font, layout",
        "None"
      ],
      "correct": 1,
      "explanation": "Checks."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Requirements and design documents",
      "question": "Which document captures both functional and non-functional requirements?",
      "options": [
        "A changelog",
        "An ERD",
        "A sequence diagram",
        "The software requirements specification"
      ],
      "correct": 3,
      "explanation": "SRS."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "User and test documentation",
      "question": "Which two documents record what changed between versions?",
      "options": [
        "ERDs and ADRs",
        "Test plans and user guides",
        "SRS and diagrams",
        "Release notes and changelogs"
      ],
      "correct": 3,
      "explanation": "Changes."
    }
  ]
};
