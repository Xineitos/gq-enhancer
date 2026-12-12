import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sdlc-delivery",
  "domain": "integration-testing-and-uat",
  "idPrefix": "sdlc.m.uat",
  "questions": ([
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
      "options": ["400 Bad Request", "404 Not Found", "410 Gone", "204 No Content"],
      "correct": 1,
      "explanation": "Missing."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Error handling and status codes",
      "question": "A null pointer bug crashes the request handler. Which status will the client see?",
      "options": ["502 Bad Gateway", "503 Service Unavailable", "500 Internal Server Error", "400 Bad Request"],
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
      "options": ["Nothing — the body explains it", "It's faster than using codes", "It's recommended for APIs", "Clients can't tell failure by status"],
      "correct": 3,
      "explanation": "Status codes."
    },
    {
      "topic": "application-and-system-integration",
      "section": "API contracts and specifications",
      "question": "The frontend team needs to start before the backend is built. What should both teams agree first?",
      "options": ["The API specification (e.g. OpenAPI)", "The colour scheme for both apps", "The database server and schema", "Nothing — they can adapt later"],
      "correct": 0,
      "explanation": "Contract-first."
    },
    {
      "topic": "application-and-system-integration",
      "section": "API contracts and specifications",
      "question": "The backend adds a required field without updating the spec, and the mobile app breaks. What went wrong?",
      "options": ["The phones are too old for it", "The network is too slow", "Nothing — apps should adapt", "The contract changed unagreed"],
      "correct": 3,
      "explanation": "Contract change."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Authentication and authorization",
      "question": "A user's session expires mid-booking. What should the integration handle?",
      "options": ["Nothing — the booking can carry on", "Delete the booking and start over", "Crash so the user notices", "The expired credential: re-authenticate"],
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
      "options": ["Nothing — it's a common, accepted pattern", "Pass credentials securely, not in URLs/logs", "It's the recommended way to send API keys", "It's faster than sending them in headers"],
      "correct": 1,
      "explanation": "Secure credentials."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Database and third-party integration",
      "question": "The database connection pool runs out under load. Which integration area must handle this?",
      "options": ["The CSS layer", "The documentation", "User acceptance testing", "Database integration (failures)"],
      "correct": 3,
      "explanation": "Database."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Database and third-party integration",
      "question": "The maps provider changes its response format without warning. What risk does this show?",
      "options": ["Third parties can change outside your control", "Third parties never change their APIs", "Maps aren't really an integration", "There's no real risk in it"],
      "correct": 0,
      "explanation": "Third-party risk."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Database and third-party integration",
      "question": "The SMS provider is slow, delaying booking confirmations. What's a reasonable integration design?",
      "options": ["Make the booking wait until SMS sends", "Remove the SMS step from the flow", "Retry the SMS instantly, forever", "Send SMS async; don't block the booking"],
      "correct": 3,
      "explanation": "Resilience."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Mocking and configuration",
      "question": "Tests keep sending real emails to customers. What should the team do?",
      "options": ["Stop testing that flow", "Mock the email service", "Send more test emails", "Ignore it for now"],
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
      "options": ["More planning meetings", "Longer setup documents", "Bigger test servers", "Dependency/config management"],
      "correct": 3,
      "explanation": "Consistency."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Troubleshooting integration failures",
      "question": "A booking request fails. What's the first thing to check?",
      "options": ["Rewrite the failing backend endpoint", "Whether the request is correct", "Blame the external provider first", "Restart every service involved"],
      "correct": 1,
      "explanation": "Outside in."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Troubleshooting integration failures",
      "question": "The request looks correct and the response is a 500. Where do you look next?",
      "options": ["The CSS", "The README", "The server logs", "Nowhere"],
      "correct": 2,
      "explanation": "Logs."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Troubleshooting integration failures",
      "question": "The integration works in staging but not in testing. What do you compare?",
      "options": ["The team members", "The logos", "Nothing at all", "Config between them"],
      "correct": 3,
      "explanation": "Config diff."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Troubleshooting integration failures",
      "question": "You suspect the payment provider. How do you confirm?",
      "options": ["Assume it's at fault", "Ignore it for now", "Rewrite your app", "Test it on its own"],
      "correct": 3,
      "explanation": "Isolate."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Practical: integrate a full application",
      "question": "In the practical, the external service is switched off. What should your app do?",
      "options": ["Crash with a stack trace", "Hang until it returns", "Charge the customer anyway", "Degrade gracefully with a message"],
      "correct": 3,
      "explanation": "Graceful degradation."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Practical: integrate a full application",
      "question": "Which four pieces does the full integration practical connect?",
      "options": ["Only the frontend and its stylesheets", "Only the database and its schema", "Frontend, backend, DB and an external service", "Only the Postman collection and tests"],
      "correct": 2,
      "explanation": "Pieces."
    },
    {
      "topic": "application-and-system-integration",
      "section": "Why should you know this?",
      "question": "A payment provider goes down. Why does integration design matter here?",
      "options": ["Good design shows a message instead of crashing", "It doesn't matter for the user's experience", "Payment providers never actually go down", "Users won't notice a short outage"],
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
      "options": ["Making production calls run faster", "Testing without the real external service", "Deleting flaky tests from the suite", "Documenting how the code behaves"],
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
      "options": ["Give each test its own known, independent data", "Run the tests less often to avoid collisions", "Delete the tests that fail together", "Ignore the failures when run in parallel"],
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
      "options": ["Coverage guarantees quality", "The bug doesn't really exist", "Coverage was actually 100%", "It measures what ran, not the checks"],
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
      "options": ["Only the tester who found it", "The team, with business input", "Only the developer assigned", "Whoever logged it first"],
      "correct": 1,
      "explanation": "Priority."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Automation and CI/CD",
      "question": "A pull request breaks the integration suite, and the pipeline blocks the merge. What did CI do?",
      "options": ["Caused the bug", "Released to production", "Caught it before merging", "Nothing at all"],
      "correct": 2,
      "explanation": "CI gate."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Automation and CI/CD",
      "question": "Automated tests only run when a developer remembers. What's the improvement?",
      "options": ["Run them once a year", "Delete them entirely", "Run them on every change in CI", "Run them in production only"],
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
      "options": ["Passing tech tests ≠ meeting business needs", "The automated tests are useless here", "The business has misunderstood the flow", "Nothing important — ship it anyway"],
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
      "options": ["They test everything that matters", "They're too slow to rely on", "They only test the user interface", "They don't prove parts work together"],
      "correct": 3,
      "explanation": "Integration gap."
    },
    {
      "topic": "integration-testing-and-quality-assurance",
      "section": "Why should you know this?",
      "question": "A regression suite catches a bug before release. Who benefits?",
      "options": ["No one in particular", "Only the tester", "Customers, who never see it", "Competitors"],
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
      "options": ["To catch real mismatches between components", "Mocks aren't allowed in integration tests", "To make the tests deliberately slower", "There's no real reason to"],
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
      "options": ["Only developers", "Business users, or with them", "Only automated scripts", "No one"],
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
      "options": ["The bookings list should look nice", "Today's list shows guest name and time, sorted by time", "Receptionists should like the new list", "The list should load quick-ish for most users"],
      "correct": 1,
      "explanation": "Testable."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Requirements, user stories and acceptance criteria",
      "question": "A story has no acceptance criteria. What's the problem at UAT time?",
      "options": ["Nothing — it can still be tested", "It makes UAT faster", "It passes automatically", "No one can agree it's done"],
      "correct": 3,
      "explanation": "No criteria."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Requirements, user stories and acceptance criteria",
      "question": "In a user story, what does the 'so that' part give the team?",
      "options": ["The user's role in the story", "The planned release date", "The test result for it", "The benefit behind the need"],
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
      "options": ["When the guest cancels the booking", "Given a confirmed booking for tomorrow", "Then a full refund is issued", "When the system is ready"],
      "correct": 0,
      "explanation": "When."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Given, When, Then",
      "question": "Write a good Then for the cancellation scenario.",
      "options": ["Then the booking is cancelled and a full refund is issued", "Then the cancellation works as expected for the guest", "Then the guest is happy with the cancellation outcome", "Then the request is done and the page closes"],
      "correct": 0,
      "explanation": "Then."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Given, When, Then",
      "question": "A scenario says 'When the user does stuff, Then it works'. What's wrong?",
      "options": ["Action and outcome are too vague to test", "Nothing — it's a valid scenario", "It's too long to read easily", "It doesn't have a title"],
      "correct": 0,
      "explanation": "Specific."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Traceability",
      "question": "An auditor asks how you know requirement R7 was tested. What do you show?",
      "options": ["Your memory of the UAT session itself", "The matrix row linking R7 to tests and results", "The source code that implements R7", "A verbal assurance from the test lead"],
      "correct": 1,
      "explanation": "Evidence."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Traceability",
      "question": "The traceability matrix shows R9 has no test. What should happen before sign-off?",
      "options": ["Sign off anyway and test later", "Add and run a test for R9", "Remove R9 from the scope", "Ignore it — R9 is minor"],
      "correct": 1,
      "explanation": "Gap."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Traceability",
      "question": "What does a traceability matrix link?",
      "options": ["Developers to their salaries", "Requirements to tests and results", "Logos to brand colours", "Servers to monthly costs"],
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
      "options": ["Planning the UAT scope", "Briefing the business testers", "Formal acceptance and sign-off", "Preparing the test data"],
      "correct": 2,
      "explanation": "Sign-off."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Planning and running UAT",
      "question": "Why use realistic data in UAT?",
      "options": ["It makes the tests run faster", "The UAT tooling requires it", "So users can judge real-world behaviour", "It avoids creating fake records"],
      "correct": 2,
      "explanation": "Realism."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Planning and running UAT",
      "question": "Which belongs in a UAT plan?",
      "options": ["Only the project logo and branding", "Only the source code under test", "Nothing formal — just start testing", "Scope, people, schedule, entry criteria"],
      "correct": 3,
      "explanation": "Plan."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Practical: a simulated UAT session",
      "question": "In your simulated UAT session, what should you record?",
      "options": ["Only who attended the session", "Nothing formal is needed", "The meeting agenda and notes", "Results, triaged defects, sign-off"],
      "correct": 3,
      "explanation": "Records."
    },
    {
      "topic": "user-acceptance-testing",
      "section": "Practical: a simulated UAT session",
      "question": "A stakeholder refuses to sign off because of a defect. What do you document?",
      "options": ["Nothing — a refusal is informal and needs no record", "The decision, the reason and what's needed to resolve it", "That they signed off anyway, so the release can go", "Only the title of the defect that blocked sign-off"],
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
      "options": ["UAT outcomes are mostly random", "Technical tests are usually wrong anyway", "Tech tests check the spec; UAT checks real needs", "It can't really happen if coverage is high"],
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
      "options": ["Only the compiler and the test tools", "The team and the business, so all agree on 'done'", "Only the testers, for their private use", "Mainly the auditors after the release ships"],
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
      "options": ["The release changelog", "The project README", "The traceability matrix", "The ADR for testing"],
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
      "options": ["It's slower, so people take more care", "It's a clear, lasting record of the decision", "Chat approval is actually more reliable", "It's only decoration for the project file"],
      "correct": 1,
      "explanation": "Record."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Requirements and design documents",
      "question": "A new engineer asks how the booking, payment and email services connect. Which document answers fastest?",
      "options": ["The release changelog", "The latest test report", "The end-user guide", "An architecture diagram"],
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
      "options": ["The changelog", "The README", "The sequence diagram", "The SRS"],
      "correct": 3,
      "explanation": "SRS."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "API documentation and ADRs",
      "question": "A partner wants to integrate with your booking API without meetings. What should you give them?",
      "options": ["A screenshot of the API", "OpenAPI documentation", "The release changelog", "The ERD for bookings"],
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
      "options": ["Title, date, author and logo", "Context, options, decision, consequences", "Code, tests, docs and release plan", "Only the final decision taken"],
      "correct": 1,
      "explanation": "ADR parts."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "API documentation and ADRs",
      "question": "A new engineer wants to replace the message queue, unaware why it was chosen. What would have helped?",
      "options": ["An ADR on the decision", "A changelog entry", "A user guide", "A smoke test"],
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
      "options": ["Nothing — the count is enough", "A chart of the results", "Which tests failed and their impact", "The tester's name"],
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
      "options": ["Only the author who wrote it", "No one — it's a draft", "Someone other than the author", "An automated spell checker"],
      "correct": 2,
      "explanation": "Fresh eyes."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Documentation reviews",
      "question": "How should documents be reviewed?",
      "options": ["Not at all once they've been written", "Only for spelling and grammar errors", "Like code: accuracy, clarity, completeness", "Only once a year as part of an audit"],
      "correct": 2,
      "explanation": "Like code."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Practical: a documentation package",
      "question": "Your documentation package has diagrams and an API spec but no ADR. What do you add?",
      "options": ["Nothing — the package is complete", "A project logo for the cover page", "At least one ADR for a key decision", "A second README for the backend"],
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
      "options": ["Leading release governance for the team", "Writing a first README with guidance", "Professional docs, limited supervision", "Designing chaos experiments for services"],
      "correct": 2,
      "explanation": "Level 2."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Why should you know this?",
      "question": "Why do growing teams need more than a README?",
      "options": ["READMEs aren't allowed for large systems", "Teams shrink as systems grow", "They need docs on decisions, design, behaviour", "No one reads docs once a system is large"],
      "correct": 2,
      "explanation": "Growth."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Why should you know this?",
      "question": "An OpenAPI spec lets a partner integrate without meetings. What does this show?",
      "options": ["Meetings aren't allowed with partners", "Specs replace the need for code", "Nothing in particular", "Good API docs cut back-and-forth"],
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
      "options": ["Speed, cost and size", "Accuracy, clarity, completeness", "Colour, font and layout", "None of these"],
      "correct": 1,
      "explanation": "Checks."
    },
    {
      "topic": "technical-and-functional-documentation",
      "section": "Requirements and design documents",
      "question": "Which document captures both functional and non-functional requirements?",
      "options": ["A changelog", "An ERD", "A sequence diagram", "The SRS"],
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
    },

    // 2026-12-12: replacement set.
    {"topic":"application-and-system-integration","section":"Error handling and status codes","question":"Which line of this log returns the wrong status code?","options":["#3: the caller is known but not allowed, so 403","#5: a missing token should get 403 Forbidden","#6: a stopped database should give 500, not 503","#1: a date that can't exist should give 404"],"correct":0,"explanation":"Line #3 has a valid token, so the caller is authenticated; they just may not touch someone else's booking, which is 403 Forbidden. 401 is for a missing or invalid login, as on line #5.","code":"Booking API, request log 09:14 (all callers are customers)\n#1 POST   /bookings      body {\"date\":\"2026-13-45\"}         token ok   -> 400\n#2 GET    /bookings/991  (booking 991 does not exist)       token ok   -> 404\n#3 DELETE /bookings/412  (booking belongs to another user)  token ok   -> 401\n#4 POST   /bookings      body valid                         token ok   -> 201\n#5 GET    /bookings/mine                                    no token   -> 401\n#6 GET    /health        (database container stopped)                  -> 503\n#7 GET    /bookings/17   (caller's own booking)             token ok   -> 200\n#8 POST   /payments      (unhandled null error in code)     token ok   -> 500"},
    {"topic":"application-and-system-integration","section":"Error handling and status codes","question":"Which rule in this draft client policy makes no sense, given what the status code means?","options":["The 503 rule: a service that is down should never be retried","The 401 rule: logging in again cannot fix a 401 response","The 400 rule: resending the same invalid input fails every time","The 403 rule: the user should be sent to log in again instead"],"correct":2,"explanation":"400 means the input itself is invalid, so the identical request will fail again; the user must correct it. 503 means temporarily down, so retrying later is sensible, and 401 is fixed by logging in.","code":"Mobile app: draft handling of API responses\non 200 / 201  -> show success\non 400        -> retry the same request 3 times, then give up\non 401        -> send the user to the login screen\non 403        -> show \"You don't have access to this booking\"\non 404        -> show \"Booking not found\"\non 500        -> show a generic error and log the response\non 503        -> show \"Temporarily unavailable\" and retry later"},
    {"topic":"application-and-system-integration","section":"Error handling and status codes","question":"The booking in this exchange was stored. Which status does the lesson's list say the response should carry?","options":["200 OK, which is already right for every success","201 Created, because a new resource was created","404 Not Found until the booking is read back","400 Bad Request, because the slot was in the body"],"correct":1,"explanation":"The lesson separates 200 OK (success) from 201 Created (a resource was created). A POST that stores a new booking should answer 201.","code":"POST /api/bookings HTTP/1.1\nAuthorization: Bearer eyJhbGciOi...\nContent-Type: application/json\n\n{\"customerId\": 88, \"date\": \"2026-03-14\", \"slot\": \"10:00\"}\n\nHTTP/1.1 200 OK\nContent-Type: application/json\n\n{\"bookingId\": 5521, \"state\": \"created\"}"},
    {"topic":"application-and-system-integration","section":"Error handling and status codes","question":"A logged-in user with a valid token opens /admin/reports without the admin role and the API returns 401. A developer says \"fine, both codes mean no access\". Why is that wrong?","options":["401 tells the app the server failed, so the user sees a generic error page","401 tells the app the report doesn't exist, so the link is hidden from everyone","401 tells the app the service is down, so the user is told to try again later","401 tells the app the caller isn't logged in, so it re-asks a logged-in user to log in"],"correct":3,"explanation":"401 means not authenticated, so a client reacts by sending the user to log in, which can't help. The caller is authenticated but not allowed, which is 403 Forbidden."},
    {"topic":"application-and-system-integration","section":"Practical: integrate a full application","question":"The lesson's practical asks you to handle an unavailable external service gracefully. Which change does that here?","options":["Return 400 so the customer re-enters their card details","Keep the 500 but raise the PayFast timeout to five minutes","Catch the timeout, return 503 and say payments are down for now","Return 404, because the PayFast endpoint could not be found"],"correct":2,"explanation":"The provider is temporarily down, which is what 503 Service Unavailable says. Catching the error and showing a clear message is the graceful handling the practical asks for, instead of crashing with a 500.","code":"api-server log\n10:02:11 POST /checkout order=7731\n10:02:11 calling PayFast /charge ...\n10:02:41 PayFast timeout after 30s (provider status page: \"major outage\")\n10:02:41 Unhandled TimeoutError at PaymentClient.charge\n10:02:41 responded 500 Internal Server Error\nfrontend log\n10:02:41 checkout failed: 500 -> showing \"Something went wrong\""},
    {"topic":"application-and-system-integration","section":"Troubleshooting integration failures","question":"Booking 412 exists, yet staging returns 404 for it. What is the most likely cause?","options":["Staging's API is configured to use the dev database","The token is wrong, since a bad token returns 404","Booking 412 was deleted from the staging database","The SELECT needs a customer filter to find the row"],"correct":0,"explanation":"The staging API's log shows DB_HOST=db-dev.internal, where the row doesn't exist, while the staging database does have it. Comparing configuration between environments, as the lesson says, finds it.","code":"$ curl -i https://staging.api.example.com/bookings/412 -H \"Authorization: Bearer <valid>\"\nHTTP/1.1 404 Not Found\n{\"error\":\"booking 412 not found\"}\n\nstaging api log:  DB_HOST=db-dev.internal   query bookings id=412 -> 0 rows\ndb-staging.internal:  SELECT id FROM bookings WHERE id = 412;   -> 1 row\ndb-dev.internal:      SELECT id FROM bookings WHERE id = 412;   -> 0 rows\nuat api config:   DB_HOST=db-uat.internal"},
    {"topic":"application-and-system-integration","section":"Troubleshooting integration failures","question":"Measured against the lesson's outside-in approach, what went wrong in how this was investigated?","options":["Step 5 should have come before reading the response","Step 3 was wasted: status codes don't help with third parties","Nothing: changing code first is the fastest way to narrow it","Steps 1 and 2 changed code before the request was checked"],"correct":3,"explanation":"Outside in means confirming the request and checking the response status and body first. Here those steps found the cause at once; the code rewrite and SDK upgrade were guesses that changed nothing.","code":"Ticket INT-482: maps widget blank in UAT, fine in dev\nEngineer's notes\n1. Rewrote the map component's rendering code (no change)\n2. Upgraded the maps SDK to the latest version (no change)\n3. Opened browser dev tools: GET /maps/tiles -> 403\n4. Response body: \"API key not valid for this domain\"\n5. Compared .env files: UAT uses the dev API key\n6. Set the UAT key; the widget loads"},
    {"topic":"application-and-system-integration","section":"Troubleshooting integration failures","question":"Which statement about troubleshooting an integration failure is FALSE?","options":["Read the logs on both sides of the integration, not just your own","Start in your own source code, since the request itself is rarely wrong","Test the external service on its own to see whether it is the cause","Compare configuration when it works in one environment and not another"],"correct":1,"explanation":"The lesson works from the outside in: first confirm the request is correct and check the response, then logs, configuration and the external service. Starting in the code skips the cheapest checks."},
    {"topic":"application-and-system-integration","section":"Authentication and authorization","question":"Which fix addresses the cause of this failure?","options":["On a 401 for an expired token, get a new token first","Return 403 from the API so the client stops retrying","Add more retries with a longer delay between them","Return 503 so the client says \"temporarily unavailable\""],"correct":0,"explanation":"The token expired at 14:05, and resending it can never work. Integrations must handle expired credentials, here by refreshing the token or asking the user to log in again.","code":"14:20:03 client  GET /api/orders  Authorization: Bearer eyJ... (issued 13:05, valid 60 min)\n14:20:03 api     token validation failed: exp=14:05:00 < now=14:20:03\n14:20:03 api     -> 401 Unauthorized\n14:20:04 client  retry GET /api/orders (same token)\n14:20:04 api     -> 401 Unauthorized\n14:20:05 client  retry GET /api/orders (same token)\n14:20:05 api     -> 401 Unauthorized\n14:20:05 client  giving up, showing \"Server error, try again later\""},
    {"topic":"application-and-system-integration","section":"Authentication and authorization","question":"Which row of this audit shows a real security defect?","options":["Row 3: deleting another customer's booking should give 401","Row 4: an expired token should give 403, not 401","Row 1: a caller with no token was served, instead of 401","Row 6: a customer opening admin reports should give 401"],"correct":2,"explanation":"A caller with no token isn't authenticated, so it should get 401, not data. Rows 3 and 6 are correct 403s (known caller, not allowed) and row 4 is a correct 401 for an expired token.","code":"Auth audit: booking API, staging\ncaller      token     role       action                      result\nanonymous   none      -          GET /bookings/mine          200\ncust-88     valid     customer   GET /bookings/mine          200\ncust-88     valid     customer   DELETE /bookings/412 (*)    403\ncust-88     expired   customer   GET /bookings/mine          401\nstaff-3     valid     staff      DELETE /bookings/412        200\ncust-91     valid     customer   GET /admin/reports          403\n(*) booking 412 belongs to cust-91"},
    {"topic":"application-and-system-integration","section":"Authentication and authorization","question":"After their token is verified, a support agent can view any customer's invoice by changing the id in the URL. What is missing from the integration?","options":["Authentication: proving who the caller is before serving data","Authorization: deciding what this verified caller may do","Token expiry handling: making old tokens stop working in time","An API contract: agreeing the endpoints and response formats"],"correct":1,"explanation":"The agent is already authenticated (the token is verified). What's missing is authorization: checking which invoices this caller is allowed to see."},
    {"topic":"application-and-system-integration","section":"Authentication and authorization","question":"Which setting in this file, sent for review, breaks the rule that integrations pass credentials securely?","options":["PAYMENTS_AUTH, because a bearer token is sent in a header","MAPS_KEY, because keys should never come from a secret store","PAYMENTS_TIMEOUT_MS, because a long timeout leaks credentials","EMAIL_PROVIDER_URL, with a live key written in plain text"],"correct":3,"explanation":"The mailer's live key is pasted into the file (and into every URL it logs), while the other credentials are pulled from a secret store at run time.","code":"# integration settings (sent for review)\nEMAIL_PROVIDER_URL=https://api.mailer.example/v3/send?api_key=sk_live_9f2c81aa\nEMAIL_TIMEOUT_MS=5000\nMAPS_URL=https://maps.example/v1\nMAPS_KEY_HEADER=X-Api-Key\nMAPS_KEY=${secret:maps-key}\nPAYMENTS_URL=https://pay.example/v2\nPAYMENTS_AUTH=Authorization: Bearer ${secret:pay-token}\nPAYMENTS_TIMEOUT_MS=10000"},
    {"topic":"application-and-system-integration","section":"API contracts and specifications","question":"The backend returns {\"id\": \"412\", \"date\": \"2026-03-14\", \"status\": \"confirmed\"} for this endpoint. What breaks the contract?","options":["status: \"confirmed\" is not one of the allowed values","date must include a time, since its type is string","id is sent as a string, but the spec says integer","A required field is missing from the response body"],"correct":2,"explanation":"\"412\" in quotes is a string; the spec declares id as an integer. The date matches format date, status is one of the enum values, and all three required fields are present.","code":"paths:\n  /bookings/{id}:\n    get:\n      responses:\n        \"200\":\n          description: The booking\n          content:\n            application/json:\n              schema:\n                type: object\n                required: [id, date, status]\n                properties:\n                  id: { type: integer }\n                  date: { type: string, format: date }\n                  status: { type: string, enum: [confirmed, cancelled] }"},
    {"topic":"application-and-system-integration","section":"API contracts and specifications","question":"The frontend team plans to wait until the backend is finished before starting the booking screens. What does agreeing an API specification first allow instead?","options":["Both teams can build at once against the same agreed contract","The backend can skip status codes, since the spec lists them","The frontend can skip error handling, as the spec guarantees success","The two teams can skip integration tests, since the spec is agreed"],"correct":0,"explanation":"The lesson says agreeing the specification (endpoints, formats, status codes and errors) first lets frontend and backend teams work in parallel. It doesn't remove the need to test the integration."},
    {"topic":"application-and-system-integration","section":"Database and third-party integration","question":"What happens to this integration on Monday?","options":["Nothing: the base URL and authentication have not changed","Every call fails with 401, as v3 needs new credentials","Only error messages are affected; prices keep working","Prices break because body.amount no longer exists in v3"],"correct":3,"explanation":"Third-party services you don't control can change. In v3 the field is \"value\", so body.amount is undefined and prices break; error messages break too, since body.error no longer exists.","code":"Partner rates API: v2 -> v3 migration note (received Friday)\n- GET /rates: field \"amount\" renamed to \"value\"\n- error responses now look like {\"code\": ..., \"message\": ...}\n- base URL and authentication unchanged\nOur integration (unchanged since v2):\n  rate = body.amount           // used in price calculation\n  if (res.status !== 200) showError(body.error)\nMonday 08:00: partner moves all traffic to v3"},
    {"topic":"application-and-system-integration","section":"Database and third-party integration","question":"What is the main problem in how this service handles the database failure?","options":["It should return 404, since no bookings could be found","Health says ok while requests crash; it should report 503","It should return 401, since the database refused the login","Nothing: 500 is the correct code for any database problem"],"correct":1,"explanation":"The connection failure was a timeout, not a login problem. Database integration includes handling connection failures: the service reports healthy and then crashes, instead of saying it's temporarily unavailable (503).","code":"startup log: booking-api (UAT)\n08:00:01 connecting to postgres://db-uat:5432/bookings\n08:00:31 connection attempt failed: timeout\n08:00:31 continuing startup without database\n08:00:32 listening on :8080\n08:05:10 GET /health -> 200 {\"status\":\"ok\"}\n08:05:12 GET /bookings/mine -> 500 Cannot read properties of null (reading 'query')\n08:05:15 GET /bookings/mine -> 500 Cannot read properties of null (reading 'query')"},
    {"topic":"application-and-system-integration","section":"Database and third-party integration","question":"Which statement about third-party integrations is FALSE?","options":["A published provider spec means it won't be slow, change or fail","The provider can change its API in ways you have to react to","The provider can be slow, so your app shouldn't hang waiting on it","The provider can fail, so your app needs a plan for when it's down"],"correct":0,"explanation":"The lesson stresses that you don't control external services: they may be slow, change or fail, whatever their documentation says."},
    {"topic":"application-and-system-integration","section":"Mocking and configuration","question":"What does this test script print?","options":["201 400 2","201 201 1","201 400 1","400 400 0"],"correct":2,"explanation":"The first booking has an email, so the fake records one message and returns 201. The second has none and returns 400 before the mailer is called, so only one message was recorded and no real email was sent.","code":"const sent = [];\nconst fakeMailer = { send: async (to, subject) => { sent.push({ to, subject }); return { ok: true }; } };\nasync function confirmBooking(booking, mailer) {\n  if (!booking.email) return { status: 400 };\n  await mailer.send(booking.email, \"Booking confirmed\");\n  return { status: 201 };\n}\n(async () => {\n  const a = await confirmBooking({ email: \"a@x.io\" }, fakeMailer);\n  const b = await confirmBooking({}, fakeMailer);\n  console.log(a.status, b.status, sent.length);\n})();"},
    {"topic":"application-and-system-integration","section":"Mocking and configuration","question":"All checkout tests pass against a mocked payment provider, but production fails because the real provider sends a field differently. What is the right lesson to draw?","options":["Mocks are unreliable, so remove them and test only in production","A mock only does what you wrote; also test against the real or a realistic service","The real provider is wrong, because it doesn't match our mock","Add more tests against the same mock until coverage reaches 100%"],"correct":1,"explanation":"Mocking makes tests predictable, but the fake only reflects your assumptions. Integration tests with real or realistic dependencies catch where those assumptions differ from the real service."},
    {"topic":"application-and-system-integration","section":"Mocking and configuration","question":"What should be added to this suite?","options":["A real card charge on every run, to prove the provider works","More success tests, until the line coverage reaches 100%","Nothing: a mock exists so the failure path never has to run","A mock that returns 503 or times out, to run lines 88-104"],"correct":3,"explanation":"The mock always succeeds, so the unavailable-provider handler never runs. A mock that fails predictably is how you test that path without the real service.","code":"Test suite: checkout (payment provider mocked)\nmock: charge() always returns { status: 201, id: \"ch_1\" }\nPASS checkout with a valid card creates the order\nPASS checkout shows the receipt\nPASS order total includes tax\nPASS confirmation email is queued\nCoverage: checkout.ts 94% of lines\nNot covered: lines 88-104 (handler for provider 503 and timeouts)"},
    {"topic":"application-and-system-integration","section":"Mocking and configuration","question":"After release, payments fail only in production. Which difference is the best first suspect?","options":["PAYMENTS_URL, since prod is the only one not on the sandbox","EMAIL_MODE, since dev mocks the mailer and prod does not","PAYMENTS_SDK, since prod runs a version no one tested","DB_POOL_SIZE, since dev uses a smaller pool than prod"],"correct":2,"explanation":"Production pointing at the real payment URL is expected. The SDK version is not: dev and UAT tested 4.2.0, while prod runs 3.9.1. Keeping versions consistent across environments is what the lesson asks for.","code":"Config comparison after release 2.4\nsetting               dev              uat              prod\nPAYMENTS_URL          sandbox.pay.io   sandbox.pay.io   api.pay.io\nPAYMENTS_SDK          4.2.0            4.2.0            3.9.1\nEMAIL_MODE            mock             real             real\nDB_POOL_SIZE          5                20               20\nDATE_FORMAT           ISO-8601         ISO-8601         ISO-8601\nFEATURE_RESCHEDULE    on               on               on"},
    {"topic":"application-and-system-integration","section":"Why should you know this?","question":"Which statement about why integration needs special care is FALSE?","options":["If each service passes its own tests, the connections need no extra care","Each connection to a database or service can fail in its own way","An outside provider being down should give a clear message, not a crash","A clear status code like 401 lets you trace a failure quickly"],"correct":0,"explanation":"The lesson opens with the point that every connection can fail in its own way. Services that work alone can still fail together, which is why integrations need their own handling and tests."},
    {"topic":"application-and-system-integration","section":"Error handling and status codes","question":"What does this script print?","options":["401 401 404 400","403 403 404 200","401 403 400 400","401 403 404 400"],"correct":3,"explanation":"No user gives 401; user 9 isn't the owner (7) so 403; a missing booking gives 404; the owner cancelling an already cancelled booking gives 400.","code":"function cancelBooking(user, booking) {\n  if (!user) return 401;\n  if (!booking) return 404;\n  if (booking.owner !== user.id) return 403;\n  if (booking.status === \"cancelled\") return 400;\n  return 200;\n}\nconst b = { owner: 7, status: \"confirmed\" };\nconsole.log(\n  cancelBooking(null, b),\n  cancelBooking({ id: 9 }, b),\n  cancelBooking({ id: 7 }, null),\n  cancelBooking({ id: 7 }, { ...b, status: \"cancelled\" })\n);"},
    {"topic":"application-and-system-integration","section":"Error handling and status codes","question":"Which expected result in this test plan contradicts the lesson's definitions?","options":["T4: a suspended account should get 401","T2: invalid input should give 400, not 404","T5: a service that is down should give 500","T7: reading a new booking should give 201"],"correct":1,"explanation":"31 February is invalid input, which is 400 Bad Request; 404 is for a resource that doesn't exist. T4 is a known caller who isn't allowed (403), and 201 is for creating, not reading.","code":"Test plan: POST /bookings, expected results\nT1 valid body, valid token                          expect 201\nT2 date \"31/02/2026\", valid token                    expect 404\nT3 valid body, no Authorization header               expect 401\nT4 valid body, token of a suspended account          expect 403\nT5 valid body, payments service temporarily down     expect 503\nT6 valid body, bug throws in the pricing code        expect 500\nT7 valid body, valid token, then GET the new booking expect 200"},
    {"topic":"application-and-system-integration","section":"Database and third-party integration","question":"Given that third-party services may be slow, what is the best change to this checkout?","options":["Stop checkout waiting on maps; time it out, show the ETA later","Add an index on the stock table to speed up checkout","Raise the maps timeout to 60 s so the call never fails","Move the card charge after the email to save time"],"correct":0,"explanation":"The maps call takes 9.8 of the 10.9 seconds and isn't needed to finish checkout. An external service you don't control shouldn't hold up the critical path.","code":"checkout timing (p95, last 24 hours)\n  validate cart              40 ms\n  reserve stock (DB)         85 ms\n  maps: delivery ETA      9 800 ms   <- third party, timeout set to 30 s\n  charge card (pay.io)      620 ms\n  send email (mailer)       310 ms\n  total                  10 855 ms\nNote: the delivery ETA is only shown on the receipt page."},
    {"topic":"application-and-system-integration","section":"API contracts and specifications","question":"Who is at fault here, and why?","options":["The frontend, because it should handle a 500 for invalid input","The spec, because invalid input should always be a server error","The backend, because invalid input must be a 400 with field and message","No one, because a 500 and a 400 tell the client the same thing"],"correct":2,"explanation":"The agreed contract says invalid input returns 400 with { field, message }. The frontend followed it; the backend broke it, so the user sees \"Unexpected error\" instead of the field to fix.","code":"Agreed spec (excerpt): POST /bookings\n  201  booking created, body: Booking\n  400  invalid input, body: { field, message }\n  401  not authenticated\nFrontend handler, written against the spec:\n  201 -> go to the confirmation page\n  400 -> highlight body.field and show body.message\n  401 -> redirect to login\n  anything else -> \"Unexpected error\"\nBackend, in testing: an invalid date returns 500 with an HTML stack trace"},
    {"topic":"application-and-system-integration","section":"Troubleshooting integration failures","question":"What does this investigation show?","options":["Our app is broken: it should answer 503 to every booking","The mailer is down by itself, and our app degrades gracefully","Bookings are lost, because the email step failed","The curl calls fail only because they lack our app's API key"],"correct":1,"explanation":"Testing the external service on its own shows it is down (503, not 401). Bookings are still saved with 201 and emails are queued, which is the graceful handling the lesson wants.","code":"$ curl -s -o /dev/null -w \"%{http_code}\\n\" https://api.mailer.example/v3/health\n503\n$ curl -s -o /dev/null -w \"%{http_code}\\n\" https://api.mailer.example/v3/health\n503\nour app log:\n  11:40 POST /bookings -> 201 (booking saved)\n  11:40 send confirmation email -> failed: mailer 503, queued for retry\n  11:41 POST /bookings -> 201 (booking saved)\n  11:41 send confirmation email -> failed: mailer 503, queued for retry"},
    {"topic":"application-and-system-integration","section":"Practical: integrate a full application","question":"In the integration practical, which test best proves the app handles the external service being unavailable gracefully?","options":["Run the app with every service up and check a booking completes","Unit-test the email template so its wording is always correct","Check the external service's status page before each demo","Make the external service fail, then check the app still works and says why"],"correct":3,"explanation":"Graceful handling means the rest of the app keeps working and the user gets a clear message. You only prove that by making the dependency fail (for real or with a mock) and watching what happens."},
    {"topic":"application-and-system-integration","section":"Mocking and configuration","question":"The nightly test suite sends about 300 real confirmation emails to real customer addresses. What is the best fix?","options":["Run the test suite against production instead, where emails are expected","Delete the email assertions, so the tests no longer need to send anything","Replace the mailer with a fake that records messages so tests can check them","Keep the real mailer, but apologise to the customers each morning"],"correct":2,"explanation":"Mocking replaces an external dependency with a predictable fake, so tests run without sending real emails (the lesson's use case 2) and can still check what would have been sent."},
    {"topic":"application-and-system-integration","section":"Authentication and authorization","question":"Which statement about authentication and authorization is FALSE?","options":["A 403 means the token is missing or expired, so log in again","Authentication proves who is calling, for example with a token","Authorization decides what an identified caller is allowed to do","An integration must cope with expired or invalid credentials"],"correct":0,"explanation":"A missing or expired token is an authentication failure, 401. A 403 means the caller is known but not allowed, and logging in again won't change that."},
    {"topic":"integration-testing-and-quality-assurance","section":"Integration test strategies","question":"What does this CI run show?","options":["Each service works alone, but they disagree on the date format","Billing has no unit tests for dates, so its suite is incomplete","Billing crashed, because a 400 means the server failed","The test is flaky, since 240 of the 241 tests passed"],"correct":0,"explanation":"Both unit suites pass; only the test that connects the two services shows they use different date formats. That's exactly what integration tests are for, and 400 means invalid input, not a crash.","code":"CI run #812\nunit         orders-service     142 passed, 0 failed\nunit         billing-service     98 passed, 0 failed\nintegration  orders -> billing\n  POST /invoices  body {\"orderDate\": \"03/14/2026\", ...}\n  billing: 400 Bad Request {\"field\":\"orderDate\",\"message\":\"expected YYYY-MM-DD\"}\n  FAILED: invoice not created for order 5521\nSummary: 240 passed, 1 failed"},
    {"topic":"integration-testing-and-quality-assurance","section":"The testing layers","question":"Which labelling of these tests matches the lesson's layers?","options":["A unit, B integration, C end-to-end, D regression, E smoke, F UAT, G system","A unit, B system, C end-to-end, D smoke, E regression, F UAT, G integration","A unit, B integration, C end-to-end, D smoke, E regression, F UAT, G system","A unit, B integration, C system, D smoke, E regression, F UAT, G end-to-end"],"correct":2,"explanation":"Smoke checks critical functions right after deployment; regression re-runs existing tests after a change. System tests the complete application, end-to-end follows a whole user journey, and UAT is the business confirming it fits their needs.","code":"Test inventory: booking app\nA  calculateDeposit(150) returns 30\nB  POST /bookings writes a row the API can read back from Postgres\nC  in a browser: register, book, pay and receive the confirmation email\nD  just after a deploy to prod: the home page loads and login works\nE  all 600 existing tests re-run after the pricing change\nF  the venue manager confirms the booking flow fits how they work\nG  the whole app in the test environment is checked against the SRS"},
    {"topic":"integration-testing-and-quality-assurance","section":"The testing layers","question":"Every unit, integration, system and end-to-end test passes. The product owner asks: \"So it does what the business needs?\" What is the accurate answer?","options":["Yes: system tests already check the business needs in full","Not yet: passing technical tests doesn't show it meets business needs","Yes: end-to-end tests are the business's acceptance of the app","Not yet: we still need a smoke test before we can say anything"],"correct":1,"explanation":"The lesson states that passing all technical tests doesn't automatically mean the application satisfies business requirements. That is what UAT checks."},
    {"topic":"integration-testing-and-quality-assurance","section":"Coverage, severity and priority","question":"Which rating of these defects fits the lesson's definitions?","options":["D1 S high P high; D2 S high P high; D3 S high P low; D4 S low P low","D1 S high P high; D2 S low P low; D3 S high P high; D4 S low P low","D1 S high P high; D2 S low P high; D3 S low P low; D4 S low P high","D1 S high P high; D2 S low P high; D3 S high P low; D4 S low P low"],"correct":3,"explanation":"Severity is the damage done, priority how soon it must be fixed. The banner typo harms little but must be fixed before Friday's launch; the export crash is serious but can wait two months.","code":"Defect triage: release 3.2 (release on Friday)\nMarketing launch on Friday points everyone to the home page.\nD1  Payments double-charge customers who press Pay twice\nD2  Company name misspelled in the home page banner (\"Bokings\")\nD3  Admin CSV export crashes; one analyst uses it once a quarter,\n    next run in two months\nD4  Tooltip on the settings page overlaps its icon\nRate each: severity (S) and priority (P), high or low"},
    {"topic":"integration-testing-and-quality-assurance","section":"Coverage, severity and priority","question":"The coverage tool reports 100% of applyDiscount's lines covered. What does this test actually prove?","options":["That all three discounts return the right totals","That the VIP discount is right, but not the HALF one","Almost nothing: every line runs, but no result is checked","That the function needs more tests to reach full coverage"],"correct":2,"explanation":"The test calls every branch, so line coverage is 100%, but it never checks a returned value. A wrong discount would still pass, which is why high coverage doesn't guarantee good tests.","code":"function applyDiscount(total, code) {\n  if (code === \"VIP\") return total * 0.8;\n  if (code === \"HALF\") return total * 0.5;\n  return total;\n}\ntest(\"discounts\", () => {\n  applyDiscount(100, \"VIP\");\n  applyDiscount(100, \"HALF\");\n  applyDiscount(100, \"NONE\");\n  expect(true).toBe(true);\n});"},
    {"topic":"integration-testing-and-quality-assurance","section":"Test data and regression","question":"What is the root cause of these failures?","options":["The tests share data and depend on each other's leftovers","test_list_bookings has a bug and should expect 0 bookings","The tests should always run in the same fixed order","The database is too slow, so the count is read too early"],"correct":0,"explanation":"Test data should be known, repeatable and independent between tests. Here each test sees whatever earlier tests and earlier nights left behind, so the count changes with the run order.","code":"Nightly integration run, shared database\ntest_create_booking     adds a booking for \"alice@test.io\"   PASS\ntest_cancel_booking     cancels Alice's first booking        PASS\ntest_list_bookings      expects Alice has exactly 1          FAIL (found 0)\n-- next night, the tests ran in a different order --\ntest_list_bookings      expects Alice has exactly 1          FAIL (found 2)\ntest_create_booking                                         PASS\ntest_cancel_booking                                         PASS\nNote: nobody resets the database between runs"},
    {"topic":"integration-testing-and-quality-assurance","section":"Test data and regression","question":"Which practice would have caught this before release?","options":["Writing more rounding tests inside PR #455","Raising the line coverage of the invoice module","Running a UAT session with finance after the release","Re-running the existing tests, receipts included, on the PR"],"correct":3,"explanation":"Regression testing re-runs existing tests after a change to make sure previous functionality still works. The receipts tests would have failed on the PR, but the pipeline skipped them.","code":"Change: PR #455 \"round VAT to 2 decimals in invoice totals\"\nCI on PR #455\n  new tests (invoice rounding)                6 passed\n  pipeline rule: run only tests for files changed in this PR\nRelease 4.1 deployed\n  09:10 support: receipt PDFs now show totals one cent off\n  09:12 the receipts module reads invoice totals (not changed in the PR)\n  existing receipts tests: last run on release 3.9"},
    {"topic":"integration-testing-and-quality-assurance","section":"API and end-to-end testing","question":"What does the lesson say this API test suite is missing?","options":["A browser test for each endpoint, since API tests skip the UI","Error cases, such as invalid input, no token or an unknown id","More success tests, one for each customer in the test data","Nothing: every endpoint has a test, so the suite is complete"],"correct":1,"explanation":"API tests check responses including error cases. This suite only tries the happy path, so a wrong 400, 401, 403 or 404 response would go unnoticed.","code":"API test suite: /bookings\nPOST   /bookings valid body          -> expect 201   PASS\nGET    /bookings/{id} existing id    -> expect 200   PASS\nGET    /bookings/mine                -> expect 200   PASS\nDELETE /bookings/{id} own booking    -> expect 200   PASS\nPATCH  /bookings/{id} reschedule     -> expect 200   PASS\nReport: 5 of 5 passed; suite marked \"complete\"\nOwner: QA team"},
    {"topic":"integration-testing-and-quality-assurance","section":"API and end-to-end testing","question":"You must prove that a customer can register, place an order, pay and receive a confirmation. Which test fits best, and why?","options":["An end-to-end test, since it drives the app like a user across the system","An API test of POST /orders, since the backend does the real work","A unit test of the payment function, since payment is the riskiest part","A smoke test after deployment, since it covers critical functions"],"correct":0,"explanation":"End-to-end tests drive the application like a user across the whole system; the lesson's own example is \"register, order, pay and receive confirmation\". An API test skips the UI and the other steps."},
    {"topic":"integration-testing-and-quality-assurance","section":"Automation and CI/CD","question":"What is the problem with this pipeline, given the lesson's advice on automation?","options":["It should run the unit tests instead of the integration tests","It should run at night every day, since tests slow down the team","It runs once a week, so changes merge before the tests can catch them","Nothing: weekly runs are enough as long as the tests are automated"],"correct":2,"explanation":"Automated tests are most valuable when they run on every change, so problems are caught before merging or releasing. A weekly schedule lets a week of changes merge untested.","code":"on:\n  schedule:\n    - cron: \"0 2 * * 0\"     # Sundays at 02:00 only\njobs:\n  integration-tests:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci\n      - run: npm run test:integration"},
    {"topic":"integration-testing-and-quality-assurance","section":"Automation and CI/CD","question":"What is wrong with this pipeline?","options":["The unit tests should run after the integration tests","Integration tests run after release, so failures arrive too late","Notifying the team should happen before the build starts","Three failures are normal, so the pipeline should ignore them"],"correct":1,"explanation":"The point of CI is catching problems before merging or releasing. Here the code is merged and in production before the integration tests run.","code":"Run 2207, triggered by pull request #610\nstage 1  build                        ok\nstage 2  unit tests                   ok\nstage 3  deploy to production         ok\nstage 4  integration tests            FAILED (3)\nstage 5  notify team                  sent\nMerge status: PR merged automatically after stage 3\nBranch: master"},
    {"topic":"integration-testing-and-quality-assurance","section":"Integration test strategies","question":"There is time to add integration tests for only two connections this sprint. Which two matter most?","options":["API to the mailer and API to maps","API to Postgres and the CSV export","API to pay.io and API to the mailer","API to Postgres and API to pay.io"],"correct":3,"explanation":"The lesson says to decide which connections matter most. Losing the database stops all bookings and losing payments stops revenue; the mailer failure still keeps the booking.","code":"Connections in the booking platform\nconnection                     used                 if it breaks\nAPI -> Postgres (bookings)     every request        no bookings at all\nAPI -> pay.io (card charge)    every checkout       no revenue\nAPI -> mailer (confirmation)   every booking        no email; booking kept\nAPI -> maps (venue directions) venue page only      map missing\nAdmin UI -> CSV export service once a quarter       report delayed\nTime available: integration tests for two connections"},
    {"topic":"integration-testing-and-quality-assurance","section":"Integration test strategies","question":"Which statement about integration test strategy is FALSE?","options":["Integration tests check that connected parts, like an API and its database, work together","The connections that matter most to the business deserve tests first","Integration tests should mock every dependency, so they run fast and never vary","Real or realistic dependencies catch problems that a simple fake can hide"],"correct":2,"explanation":"The lesson says to test important connections with real or realistic dependencies. Mocking everything turns an integration test back into a unit test."},
    {"topic":"integration-testing-and-quality-assurance","section":"API and end-to-end testing","question":"What does this end-to-end run show, and what is the next step?","options":["The flow works up to the email; fix staging's mailer key","Payment failed, so the payments integration needs fixing first","The test is flaky, so re-run it until all five steps pass","The booking API returns the wrong code, so change 201 to 200"],"correct":0,"explanation":"Booking and payment succeeded (201). The mailer rejected staging's credentials with 401, so the next step is fixing the mailer configuration in staging.","code":"E2E: \"register, order, pay and receive confirmation\" (staging, Chrome)\nstep 1  open /register, submit the form            ok   (1.2 s)\nstep 2  log in with the new account                ok   (0.8 s)\nstep 3  add \"Studio B, 10:00\" to the basket        ok   (0.5 s)\nstep 4  pay with test card 4242...                 ok   (2.1 s)\nstep 5  wait for the confirmation email (max 60 s) FAILED: no email\nAPI log: POST /bookings -> 201; mailer call -> 401 invalid API key (staging)\nResult: 4 of 5 steps passed"},
    {"topic":"integration-testing-and-quality-assurance","section":"The testing layers","question":"What does this stage of the pipeline tell you?","options":["An old feature broke in the PR, which regression tests check","The business rejected the release during acceptance testing","The units inside the booking service fail their own tests","A critical function is broken in production right after deploying"],"correct":3,"explanation":"Smoke tests check that critical functionality works after deployment. Booking fails in production, so the release shouldn't be announced as it stands.","code":"Deploy 5.0 to production, started 14:02 by the release pipeline\n14:03 smoke: GET /health                    200\n14:03 smoke: log in as smoke-user           200\n14:03 smoke: search venues                  200\n14:04 smoke: create and cancel a booking    500\n14:04 pipeline: smoke stage failed\nNext planned step: announce the release to customers\nPrevious release: 4.9 (smoke passed)"},
    {"topic":"integration-testing-and-quality-assurance","section":"Coverage, severity and priority","question":"Which statement about severity and priority is FALSE?","options":["Severity describes how much damage a defect does","A high-severity defect must always be fixed first","Priority describes how soon a defect must be fixed","A harmless typo can still need fixing urgently"],"correct":1,"explanation":"Severity and priority are separate judgements. The lesson's example is a home-page typo: low severity but high priority. A severe defect in a rarely used feature can wait."},
    {"topic":"integration-testing-and-quality-assurance","section":"Coverage, severity and priority","question":"The release manager asks \"Are we covered?\". What is the honest answer?","options":["No: R3 has no tests and R4 has a failing test","Yes: 91% line coverage is above the usual target","Yes: four of the five requirements have passing tests","Mostly: only R3 is a gap, and it is a small feature"],"correct":0,"explanation":"Coverage can be measured against requirements as well as code. R3 isn't tested at all and R4's T6 fails, and a high line coverage figure doesn't change that.","code":"Requirement coverage, sprint 14\nR1 customer can book a slot                 tests: T1, T2, T3   all pass\nR2 customer can reschedule, deposit kept    tests: T4           pass\nR3 bookings refused on public holidays      tests: none\nR4 cancellation refunds the deposit         tests: T5, T6       T6 fails\nR5 staff can view all bookings              tests: T7           pass\nCode coverage: 91% of lines\nRelease question: \"Are we covered?\""},
    {"topic":"integration-testing-and-quality-assurance","section":"Test data and regression","question":"The integration tests load a fresh copy of yesterday's production data each night, and their expected totals are hard-coded. Which principle does this break?","options":["Independent tests: each test gets its own copy of the data","Regression: existing tests are re-run after every change","Known and repeatable data: the data changes every night","Coverage: every requirement is linked to at least one test"],"correct":2,"explanation":"Test data should be known, repeatable and independent. Data that changes nightly makes fixed expected totals fail for reasons that have nothing to do with the code."},
    {"topic":"integration-testing-and-quality-assurance","section":"Practical: an automated integration suite","question":"Against the practical's brief (successful and unsuccessful scenarios, run in CI), which gap remains?","options":["It doesn't run in a CI pipeline yet","Inventory and email only have success cases","It has no successful scenarios for payments","The database tests should use a mock instead"],"correct":1,"explanation":"The brief asks for both successful and unsuccessful scenarios. The db and payments connections have both, but inventory (e.g. out of stock) and email (e.g. mailer down) are only tested when everything works.","code":"Integration suite: orders service (runs in CI on every PR)\norders -> db           create an order, read it back       pass\norders -> db           duplicate order id rejected         pass\norders -> payments     charge succeeds                     pass\norders -> payments     card declined: order left unpaid    pass\norders -> inventory    reserve stock                       pass\norders -> email        confirmation sent                   pass\nReviewer question: does this meet the practical's brief?"},
    {"topic":"integration-testing-and-quality-assurance","section":"Why should you know this?","question":"A team lead proposes dropping integration tests because unit test coverage is 95%. What is the best reply, based on the lesson?","options":["Agree: with 95% unit coverage, connections are tested indirectly","Agree, but add more unit tests until coverage reaches 100%","Disagree: integration tests are the only kind that find real bugs","Disagree: unit tests show the parts work, not that they work together"],"correct":3,"explanation":"Unit tests prove the parts work; integration and end-to-end tests prove they work together, as in the lesson's example where every unit test passes but two services disagree on a date format."},
    {"topic":"integration-testing-and-quality-assurance","section":"The testing layers","question":"Which layer should have caught each escaped defect?","options":["E1 unit, E2 system, E3 regression, E4 smoke, E5 UAT","E1 integration, E2 unit, E3 smoke, E4 regression, E5 UAT","E1 unit, E2 integration, E3 smoke, E4 regression, E5 UAT","E1 unit, E2 integration, E3 smoke, E4 UAT, E5 regression"],"correct":2,"explanation":"A single function is a unit test; two connected parts disagreeing is integration; critical functions right after deploy is smoke; an old feature broken by a change is regression; working as specified but not as the business needs is UAT.","code":"Escaped defects: post-release review, release 2.8\nE1 the tax function returns 21% instead of 20% for one product type\nE2 the API writes dates as text; the reporting DB column expects a date\nE3 just after deploy, the login page returns 500 for everyone\n   (a setting was missing in prod)\nE4 the old \"export invoices\" feature broke with the new invoice layout\nE5 refunds work as specified, but finance needs refunds approved first\nMap each to the layer that should have caught it"},
    {"topic":"integration-testing-and-quality-assurance","section":"API and end-to-end testing","question":"Which line of the output shows a failure?","options":["1 null FAIL got 401","1 bob FAIL got 401","2 ann FAIL got 403","1 ann FAIL got 403"],"correct":0,"explanation":"The first three cases pass. With no token the function returns 401 before looking anything up, but the test expected 403, so the last line prints \"1 null FAIL got 401\" (and the expectation is the thing to fix).","code":"async function getBooking(id, token) {\n  if (!token) return { status: 401 };\n  const db = { 1: { id: 1, owner: \"ann\" } };\n  if (!db[id]) return { status: 404 };\n  return db[id].owner === token ? { status: 200, body: db[id] } : { status: 403 };\n}\n(async () => {\n  const cases = [[1, \"ann\", 200], [1, \"bob\", 403], [2, \"ann\", 404], [1, null, 403]];\n  for (const [id, tok, want] of cases) {\n    const { status } = await getBooking(id, tok);\n    console.log(id, tok, status === want ? \"PASS\" : `FAIL got ${status}`);\n  }\n})();"},
    {"topic":"integration-testing-and-quality-assurance","section":"The testing layers","question":"Which statement about the testing layers is FALSE?","options":["System tests check the complete application","Regression tests check that existing features still work after a change","UAT checks the application against business and user expectations","Smoke tests re-run the full regression suite after each deployment"],"correct":3,"explanation":"Smoke tests are a quick check that critical functionality works after deployment. Re-running all existing tests is regression testing."},
    {"topic":"integration-testing-and-quality-assurance","section":"Coverage, severity and priority","question":"Which reply to the manager fits the lesson?","options":["Yes: higher line coverage always means the better suite","No: coverage shows code ran, not that tests are good","Yes: Suite A also has more tests, which settles it","No: Suite B is better only because it has fewer tests"],"correct":1,"explanation":"High coverage doesn't guarantee good tests. Suite A runs more lines but checks no error responses, which is exactly where the production defects were.","code":"Suite A: 98% line coverage, 410 tests, no test checks an error response\nSuite B: 71% line coverage, 120 tests, one or more tests per SRS requirement,\n         including the 400/401/403/404 cases in the API spec\nRelease 6.0 shipped with Suite A only, which passed.\nProduction, week 1: three defects, all wrong error responses\nEach of the three is a case Suite B tests.\nManager: \"Suite A has higher coverage, so it's the better suite, right?\"\nDecision needed: which suite to keep running in CI"},
    {"topic":"integration-testing-and-quality-assurance","section":"Coverage, severity and priority","question":"Which rating on this board misjudges its defect?","options":["B1: overcharging every customer is high severity, not low","B4: a slow page can't be a high priority if its severity is low","B2: every typo is high priority, wherever it appears","B3: lost data is low severity, since staff can type it again"],"correct":0,"explanation":"Severity is the damage a defect does; charging VAT twice on every order is serious damage. B4 shows priority can be high for a low-severity issue, which is correct.","code":"Bug board, triaged by the new QA analyst\nB1 checkout charges VAT twice on every order       sev: low   pri: high\nB2 \"Contcat us\" typo in the footer                 sev: low   pri: low\nB3 data lost when two staff edit the same booking  sev: high  pri: high\nB4 slow search page used in the CEO's demo tomorrow sev: low  pri: high\nB5 admin icon misaligned in an old browser mode    sev: low   pri: low\nB6 password reset email is never sent              sev: high  pri: high\nReview before Friday's release"},
    {"topic":"integration-testing-and-quality-assurance","section":"API and end-to-end testing","question":"Which statement about API and end-to-end tests is FALSE?","options":["API tests send requests straight to the backend and check the responses","API tests should include error cases, not only successful calls","End-to-end tests call the backend directly and skip the user interface","End-to-end tests drive the application the way a user would"],"correct":2,"explanation":"It's API tests that go straight to the backend. End-to-end tests drive the application like a user across the whole system, interface included."},
    {"topic":"integration-testing-and-quality-assurance","section":"Automation and CI/CD","question":"What should change in this setup?","options":["Remove the integration tests, since they block merges","Make the integration tests a required check before merging","Move the integration tests to a weekly scheduled run","Require only the build to pass, to keep merges fast"],"correct":1,"explanation":"Tests in CI only help if a failure stops the change. Because integration tests aren't required, a change that breaks billing can still be merged.","code":"PR #733 \"Change booking date format to DD/MM/YYYY\"\nBranch: master (protected)\nChecks\n  build                          passed\n  unit tests (214)               passed\n  integration tests (38)         failed: billing rejects orderDate (400)\n  required checks for merge:     build, unit tests\nAuthor: \"unit tests pass, merging now\""},
    {"topic":"integration-testing-and-quality-assurance","section":"Practical: an automated integration suite","question":"A student runs their integration suite on their laptop before each demo instead of in a CI pipeline, as the practical asks. What is lost?","options":["Nothing: the same tests run, so they catch the same problems","Speed: CI runs tests faster than a laptop can","Coverage: CI pipelines measure coverage and laptops can't","The tests no longer run on every change, before merging"],"correct":3,"explanation":"Tests are most valuable when they run automatically on every change in CI, catching problems before merging or releasing. A manual run before demos depends on someone remembering."},
    {"topic":"integration-testing-and-quality-assurance","section":"Integration test strategies","question":"Why did 24 passing integration tests miss this?","options":["They needed more test cases against the same in-memory fake","The tests should have mocked the order_date column as well","The fake never ran real SQL; use a real or realistic database","The bug is in production's data, which no test could find"],"correct":2,"explanation":"The lesson says to test important connections with real or realistic dependencies. A Map can't reject a text value for a date column, so only a real database would show the error.","code":"Integration test config\n  orders-api -> database: in-memory fake (a JavaScript Map), no SQL is run\nTest result: 24 passed\nProduction after release\n  ERROR column \"order_date\" is of type date but expression is of type text\n  POST /orders -> 500\nReview question: why did the tests miss it?\nProposed fix: ?"},
    {"topic":"integration-testing-and-quality-assurance","section":"Test data and regression","question":"A hotfix changes only the confirmation email template. The manager says: \"Skip the regression run, the change is tiny.\" What is the best response?","options":["Re-run the existing tests; a small change can still break old features","Agree: regression testing is only for large releases","Agree, but run a smoke test in production after the release","Write new tests for the template and skip the older ones"],"correct":0,"explanation":"Regression testing re-runs existing tests after a change to make sure previous functionality still works, however small the change looks. Automated, it costs little."},
    {"topic":"user-acceptance-testing","section":"Planning and running UAT","question":"What sign-off decision fits this sheet?","options":["Hold sign-off until DEF-31 is fixed and retested","Accept now: five of six passing is a good enough result","Let QA sign on the business's behalf, as testing is done","Close DEF-31, since UAT defects belong to QA instead"],"correct":0,"explanation":"The lesson's steps are triage defects and retest fixes, then obtain formal acceptance. A high-severity open defect against a requirement in scope means the fix must be retested first.","code":"UAT sign-off: Online Rescheduling, release 2.3\nScope: R1-R6   Environment: UAT   Testers: 4 branch managers\nR1 reschedule a booking               pass\nR2 deposit kept after rescheduling    pass\nR3 public holidays blocked            fail   DEF-31 (high), open\nR4 confirmation email                 pass\nR5 staff override                     pass\nR6 reschedule fee shown               pass\nDecision: ____________   Signed: ____________"},
    {"topic":"user-acceptance-testing","section":"UAT versus QA versus system testing","question":"What does this activity log show?","options":["QA missed two defects, so the scripted cases were poor","The system test failed, so the release must wait","It works as specified, but not as the business needs","The managers tested outside scope, so ignore the issues"],"correct":2,"explanation":"QA and system testing check the software works as specified, and it does. UAT checks it meets business needs in realistic use, and the managers found it doesn't.","code":"Test activity log: loyalty points feature\n1 QA engineer runs 140 scripted cases against the spec        all pass\n2 system test of the full app in the test environment         all pass\n3 store managers use it for a simulated Saturday of sales     2 issues\n   - points appear on the receipt only after 24 hours\n   - managers can't add points by hand for phone orders\nSpec check: both behaviours match the written spec exactly\nRelease planned: next Monday"},
    {"topic":"user-acceptance-testing","section":"UAT versus QA versus system testing","question":"The business users are busy, so the QA team plans to run the UAT scripts themselves. What is the problem?","options":["None, as long as QA follows the UAT scripts exactly as written","UAT is the business confirming it fits their needs; QA can't do that","QA would be too strict, failing things the business would accept","QA isn't allowed to use the UAT environment or its test data"],"correct":1,"explanation":"UAT checks that the software meets business needs in realistic use, and it's done by or with the business users. QA running the scripts only re-checks the software against the spec."},
    {"topic":"user-acceptance-testing","section":"Requirements, user stories and acceptance criteria","question":"What is wrong with this story?","options":["It should be a Given/When/Then scenario, not a user story","The estimate is too high for a single endpoint","It has no traceability matrix ID, so it can't be built","It isn't from a user's view, and its criteria aren't testable"],"correct":3,"explanation":"A user story describes a need from the user's point of view, and acceptance criteria are testable conditions. \"Fast\", \"user-friendly\" and \"clean\" can't be marked pass or fail.","code":"Story BK-212\nAs a system, I want a reschedule endpoint so that the database is updated.\nAcceptance criteria:\n - Rescheduling should be fast and user-friendly\n - The code should be clean\nNotes: discussed with the PO on Tuesday\nEstimate: 5 points\nStatus: ready for sprint"},
    {"topic":"user-acceptance-testing","section":"Requirements, user stories and acceptance criteria","question":"Which proposed criteria should the reviewer keep?","options":["AC1 and AC2","AC2 and AC4","AC2 only","AC2, AC3 and AC5"],"correct":2,"explanation":"Acceptance criteria are testable conditions that must be true. Only AC2 states something a tester can check; the rest are opinions.","code":"Story: As a customer, I want to reschedule a booking so that I don't lose my deposit.\nProposed acceptance criteria\nAC1 Rescheduling should feel easy.\nAC2 A booking can be moved to any open slot up to 24 hours before it starts.\nAC3 The deposit is great value.\nAC4 The page should look modern.\nAC5 Customers will like the new flow.\nReviewer: keep only criteria a tester can mark pass or fail"},
    {"topic":"user-acceptance-testing","section":"Given, When, Then","question":"Which statement matches how the parts of this scenario map?","options":["The two lines before When are setup; the three after are outcomes","Only the Given line is setup; the And after it is the action","The When line is setup, as it puts the booking in place to test","The last And is a second action the tester performs after Then"],"correct":0,"explanation":"Given is the setup, When the action and Then the expected outcome; each And continues the part it follows.","code":"Feature: Rescheduling\n  Scenario: Rescheduling keeps the deposit\n    Given a customer with a paid deposit of 30 on a booking for tomorrow\n    And the booking is at 10:00\n    When they reschedule it to next Tuesday at 14:00\n    Then the booking shows next Tuesday at 14:00\n    And the deposit of 30 is still recorded on the booking\n    And no new deposit is requested"},
    {"topic":"user-acceptance-testing","section":"Given, When, Then","question":"What is wrong with this scenario?","options":["One Given isn't enough; a scenario needs at least two","A When step can never be followed by an And step","It should be rewritten as a user story instead","It has no Then, so there is no outcome to check"],"correct":3,"explanation":"Then holds the expected outcome. Without it the tester only performs actions and has nothing to mark as pass or fail.","code":"Feature: Cancellations\n  Scenario: Cancel a booking\n    Given the customer opens the app\n    When they log in\n    And they open My bookings\n    And they press Cancel on the 10:00 booking\n    And they confirm the cancellation\n    And they return to the home page"},
    {"topic":"user-acceptance-testing","section":"Given, When, Then","question":"Which scenario properly tests the acceptance criterion?","options":["S1","S2","S3","S4"],"correct":1,"explanation":"S2 sets up the condition (Given), performs the action (When) and checks the outcome the criterion promises (Then). S1 and S4 check the wrong outcome; S3 checks the result before the action.","code":"Story BK-140: As a customer, I want to reschedule a booking\n  so that I don't lose my deposit.\nAC: If a booking is rescheduled more than 24 hours before it starts,\n  the deposit is kept.\nCandidate scenarios\nS1 Given a booking 3 days away, When the customer reschedules it, Then the reschedule page opens\nS2 Given a booking 3 days away, When the customer reschedules it, Then the deposit is kept\nS3 Given a booking 3 days away, Then the deposit is kept, When the customer reschedules it\nS4 When the customer reschedules, Given a booking 3 days away, Then an email is sent"},
    {"topic":"user-acceptance-testing","section":"Traceability","question":"Which requirements can't yet be shown as tested and passing?","options":["R3, R4, R5 and R6","R3 and R5 only","R4 only","R3, R4 and R5"],"correct":0,"explanation":"R3 and R5 have no tests, R4's test failed, and R6 still has a test that hasn't run. Only R1 and R2 are proven.","code":"Requirements traceability matrix: release 2.3\nReq  Description                   Tests          Last result\nR1   Reschedule a booking          UAT-1, UAT-2   pass, pass\nR2   Keep deposit on reschedule    UAT-3          pass\nR3   Block public holidays         -              -\nR4   Confirmation email            UAT-4          fail\nR5   Staff override                -              -\nR6   Show the reschedule fee       UAT-5, UAT-6   pass, not run"},
    {"topic":"user-acceptance-testing","section":"Traceability","question":"Which statement about a requirements traceability matrix is FALSE?","options":["It links each requirement to its tests and their results","It shows which requirements have no tests at all","If every test in it passes, every requirement is proven","It is evidence that every requirement was tested"],"correct":2,"explanation":"Passing tests say nothing about requirements with no tests linked. Showing those gaps is one of the main reasons for the matrix."},
    {"topic":"user-acceptance-testing","section":"Planning and running UAT","question":"Which item from the lesson's planning step is missing from this draft?","options":["Participants","Entry criteria","Realistic test data","A sign-off owner"],"correct":1,"explanation":"Step 1 is planning the scope, participants, schedule and entry criteria. The draft has everything except the conditions that must hold before UAT can start.","code":"UAT plan: Rescheduling (draft v0.3)\nScope: rescheduling, deposit handling, holiday blocking\nParticipants: 4 branch managers, 1 finance analyst\nSchedule: 3-5 March, 09:00-12:00 each day\nEnvironment: UAT, loaded with anonymised, realistic bookings\nBriefing: 2 March, 30 minutes\nDefect triage: daily at 12:30 with the PO and dev lead\nSign-off: PO and finance lead, in writing"},
    {"topic":"user-acceptance-testing","section":"Planning and running UAT","question":"Compared with the lesson's five steps, what went wrong here?","options":["Only the sign-off is early; the rest follows the lesson's order","Only the retest is missing; the order of steps doesn't matter","Nothing: all five steps took place within the same week","The order is reversed in places, and the fixes were never retested"],"correct":3,"explanation":"The lesson plans first, prepares the environment, then runs sessions, triages and retests, and signs off last. Here sign-off came first, sessions started before the environment existed, planning was last and fixes weren't retested.","code":"Rescheduling UAT: what actually happened\nDefects found: 14, all fixed\na) 1 March  sign-off requested from the PO, and given\nb) 2 March  testers briefed; sessions started\nc) 3 March  UAT environment built; test data loaded\nd) 4 March  14 defects triaged; fixes deployed but not retested\ne) 5 March  scope and participants agreed\nPO: \"We signed on day one to save time.\""},
    {"topic":"user-acceptance-testing","section":"Planning and running UAT","question":"Testers arrive tomorrow. What is the biggest risk?","options":["Too many bookings, so testers will be slowed down","The entry criteria aren't met, so UAT can't start at all","The data can't exercise deposits, holidays or corporate rebooking","The names are fake, so it breaks data protection rules"],"correct":2,"explanation":"Step 2 is preparing realistic test data. With no deposits, no holidays and no corporate accounts, three of the scope items can't be tested in realistic use.","code":"UAT environment check: 2 March\nBookings loaded: 12, all named \"Test User 1\" to \"Test User 12\"\nAll bookings: Monday 09:00, same venue, deposit 0\nNo bookings on public holidays, none within 24 hours of start\nCustomer types: individuals only (no corporate accounts)\nScope includes: deposit rules, holiday blocking, corporate rebooking\nEntry criteria: QA passed (yes), environment up (yes)\nTesters arrive: tomorrow 09:00"},
    {"topic":"user-acceptance-testing","section":"Practical: a simulated UAT session","question":"What must happen before the sign-off decision is documented?","options":["The fixes for DEF-31 and DEF-32 must be retested in UAT","Nothing: the results are recorded, so sign-off can be written","The failed scenarios must be removed from the UAT scope","Only DEF-31 needs fixing, since DEF-32 is just medium"],"correct":0,"explanation":"The practical asks you to record results, triage defects and document the sign-off decision, and the lesson's step 4 includes retesting fixes. Fixes due on 6 March haven't been retested yet.","code":"Simulated UAT session: 4 March, facilitator: QA analyst\nTester  Scenario                          Result  Note\nBM-1    reschedule 3 days ahead           pass\nBM-2    reschedule onto a bank holiday    fail    allowed it (DEF-31)\nBM-3    reschedule twice in one day       pass\nFIN-1   deposit report after reschedule   fail    deposit shown twice (DEF-32)\nBM-4    staff override                    pass\nTriage: DEF-31 high, DEF-32 medium; fixes due 6 March"},
    {"topic":"user-acceptance-testing","section":"Why should you know this?","question":"Two months after release, the sales director says they never approved the holiday-blocking change. What protects the team?","options":["The passing results of the QA team's automated tests","The developer's memory of the meeting where it was agreed","The traceability matrix showing the change was tested","The formal sign-off recorded at the end of UAT"],"correct":3,"explanation":"The lesson's use case 3: a formal sign-off protects the team when a stakeholder later says they never approved a change. Test results show it worked, not that it was approved."},
    {"topic":"user-acceptance-testing","section":"UAT versus QA versus system testing","question":"Which report shows the software working as specified but not meeting the business's needs?","options":["Report A","Report B","Report C","Report D"],"correct":1,"explanation":"In B the app matches the spec exactly, yet it doesn't fit how the business works: a UAT finding. A is a mismatch with the spec, and C and D are failures that QA or system testing should catch.","code":"Defect reports: reschedule fee\nReport A: Spec says the fee is 10% of the price; the app charges 15%.\nReport B: Spec says the fee is 10%; the app charges 10%.\n          Branch managers say regular customers are never charged\n          a fee in practice.\nReport C: The app crashes when the date field is left empty.\nReport D: The booking API returns 500 when payments are down.\nAll four were raised in the same week."},
    {"topic":"user-acceptance-testing","section":"Requirements, user stories and acceptance criteria","question":"For \"As a customer, I want to see my upcoming bookings so that I can plan my week\", which is the best acceptance criterion?","options":["My bookings lists every future booking, soonest first","My bookings should be clear, simple and pleasant to use","My bookings should help customers plan their week better","My bookings should load quickly on most of the devices"],"correct":0,"explanation":"An acceptance criterion is a testable condition. \"Every future booking, soonest first\" can be checked; \"clear\", \"help plan\" and \"quickly on most devices\" can't be marked pass or fail as written."},
    {"topic":"user-acceptance-testing","section":"Traceability","question":"Which link in this matrix is weak?","options":["R1 to UAT-1, since rescheduling needs two tests","R3 to UAT-2, since one holiday date isn't enough","R2 to UAT-1, since UAT-1 never checks the deposit","R4 to UAT-3, since refunds should be a QA test"],"correct":2,"explanation":"A matrix only proves what its tests really check. UAT-1 checks the new date but not the deposit, so R2 is listed as tested when it isn't.","code":"Req  Description                    Tests\nR1   Reschedule a booking           UAT-1\nR2   Keep deposit on reschedule     UAT-1\nR3   Block public holidays          UAT-2\nR4   Refund on cancellation         UAT-3\nUAT-1 steps: move a booking from Mon to Wed; check the new date is shown\nUAT-2 steps: try to book 25 Dec; check it is refused\nUAT-3 steps: cancel a booking; check the refund appears"},
    {"topic":"user-acceptance-testing","section":"Planning and running UAT","question":"On day one of UAT, testers don't know which scenarios to run or how to record results, and spend the morning asking. Which step was skipped?","options":["Plan the scope, participants, schedule and entry criteria","Brief stakeholders and facilitate the testing sessions","Prepare a UAT environment and realistic test data","Triage the defects found and retest the fixes"],"correct":1,"explanation":"Step 3 is briefing stakeholders and facilitating the sessions, so business testers know what to do and how to record it."},
    {"topic":"user-acceptance-testing","section":"Given, When, Then","question":"A tester runs this scenario: the booking is refused and the message is shown, but a deposit is taken and refunded a minute later. What is the result?","options":["Pass, because the deposit was refunded within a minute","Pass with a comment, because two of the three outcomes held","Blocked, because a refund isn't covered by the scenario","Fail, because the last expected outcome wasn't met"],"correct":3,"explanation":"Every Then and its And lines are expected outcomes that must all be true. \"No deposit is taken\" was not, so the scenario fails.","code":"Scenario: Holiday bookings are refused\n  Given today is 1 December\n  And 25 December is a public holiday\n  When the customer picks 25 December at 10:00\n  And presses Book\n  Then the booking is refused\n  And the message \"We're closed on public holidays\" is shown\n  And no deposit is taken"},
    {"topic":"user-acceptance-testing","section":"Requirements, user stories and acceptance criteria","question":"Which draft best captures the need as a user story?","options":["S1","S2","S3","S4"],"correct":1,"explanation":"S2 states who needs it, what they want and why, from the user's view. S1 is a technical task, S3 has no \"so that\", and S4 says nothing testable.","code":"Branch manager interview notes\n- \"Customers ring us to move bookings and we do it by hand.\"\n- \"If they cancel and rebook, they lose the deposit. They hate that.\"\n- \"We'd like them to do it themselves in the app.\"\nDraft stories\nS1 As a developer, I want a PATCH /bookings endpoint so that rescheduling works.\nS2 As a customer, I want to reschedule a booking so that I don't lose my deposit.\nS3 As a branch manager, I want fewer calls.\nS4 As a customer, I want the app to be better so that it is better."},
    {"topic":"user-acceptance-testing","section":"UAT versus QA versus system testing","question":"Which statement is FALSE?","options":["If QA and system testing pass, UAT repeats them and can be skipped","QA and system testing check the software works as specified","UAT checks the software meets business needs in realistic use","UAT is done by the business users, or together with them"],"correct":0,"explanation":"UAT asks a different question from QA. Software can pass every technical test and still not do what the business needs."},
    {"topic":"user-acceptance-testing","section":"Traceability","question":"The manager's summary reads: \"120 tests, 118 passed, so the requirements are 98% verified.\" What does the matrix show?","options":["98% is right, since it is the share of tests that passed","Only R12 is a gap; R7 and R9 have no tests, so no risk","38 of 40 are proven: only R7 and R9 are still missing","37 of 40 are proven: R7 and R9 are untested and R12 fails"],"correct":3,"explanation":"A pass rate over tests says nothing about requirements that have no tests. The matrix shows R7 and R9 untested and R12 failing, so only 37 of the 40 requirements are proven.","code":"Traceability summary: release 3.0\nRequirements: 40       Tests: 120      Passed: 118     Failed: 2\nRequirements with no linked tests: R7 (export to PDF), R9 (audit log)\nFailed tests: T88 (R12), T91 (R12)\nRequirements fully passed: 37\nManager's summary: \"requirements 98% verified\"\nSign-off meeting: tomorrow\nRequested by: programme sponsor"},
    {"topic":"user-acceptance-testing","section":"Planning and running UAT","question":"Which triage decision is sound?","options":["Fix all four, starting with 42, since the users asked for it in person","Fix and retest 40 and 43; 41 can be cheap or wait; 42 is a new request","Sign off on Friday as planned and fix all four defects in the next release","Fix 41 first, since it's the quickest, then whatever else time allows"],"correct":1,"explanation":"Triage weighs damage and urgency: the two high-severity defects block sign-off and must be fixed and retested. A new feature request isn't a defect in what was agreed.","code":"UAT day 2: triage meeting\nAttendees: PO, dev lead, QA, 2 branch managers\nDEF-40 holiday blocking lets 26 Dec through (Boxing Day)    severity high\nDEF-41 button reads \"Resechedule\"                            severity low\nDEF-42 tester asks for a new \"waitlist\" feature              -\nDEF-43 deposit lost when rescheduling a corporate booking   severity high\nFix window before sign-off: 2 days\nSign-off target: Friday"},
    {"topic":"user-acceptance-testing","section":"Practical: a simulated UAT session","question":"A facilitator's report for the simulated UAT session lists each scenario and whether it passed. What else does the practical require?","options":["The triaged defects and the documented sign-off decision","The source code changes made during the session","The unit test coverage figure for the release","A copy of the OpenAPI spec used by the testers"],"correct":0,"explanation":"The practical asks you to record results, triage defects and document the sign-off decision. A list of results alone doesn't say what was found or whether the business accepted it."},
    {"topic":"user-acceptance-testing","section":"UAT versus QA versus system testing","question":"Which check belongs in UAT rather than in system testing?","options":["The booking API returns 400 when the date is invalid","Every SRS requirement is met in the test environment","Branch managers confirm the flow fits a busy Saturday","Login works on production straight after a deployment"],"correct":2,"explanation":"UAT checks business needs in realistic use, by or with the business users. The first two are checks against the specification, and the last is a smoke test."},
    {"topic":"user-acceptance-testing","section":"Traceability","question":"Midway through UAT, the business changes R3 so that Sundays are blocked as well as public holidays. What must happen to the traceability matrix?","options":["Nothing, because R3 already has a passing test linked to it","R3's tests are updated to cover Sundays and run again","R3 is removed, because changed requirements can't be traced","A new matrix is started, and the old one is archived"],"correct":1,"explanation":"The matrix must prove each requirement was tested. R3's existing tests only check holidays, so they need updating and rerunning before R3 can show as passed."},
    {"topic":"user-acceptance-testing","section":"Given, When, Then","question":"Which statement about Given/When/Then is FALSE?","options":["Given describes the starting situation, the setup","When describes the action the user takes","Then describes the expected outcome to check","When lists the results the tester checks at the end"],"correct":3,"explanation":"Expected results belong under Then. When is the action."},
    {"topic":"user-acceptance-testing","section":"Planning and running UAT","question":"Why might this record fail to protect the team if a stakeholder later disputes the release?","options":["It accepts a known issue, which formal sign-off doesn't allow","It needs the source code commit list to count as sign-off","No one is named as approving it, so it isn't a formal sign-off","It lists the testers, which only QA records should contain"],"correct":2,"explanation":"A formal sign-off is what protects the team when someone later says they never approved. A decision with no named approver and no signature proves nothing about who accepted it.","code":"Acceptance record: Rescheduling 2.3\nDate: 6 March\nTested by: branch managers (4), finance (1)\nResults: 22 scenarios, 22 pass after retesting DEF-31 and DEF-32\nKnown issue accepted: DEF-41 (typo), to be fixed in 2.4\nDecision: accepted for release\nApprover: (blank)\nSigned: (blank)"},
    {"topic":"user-acceptance-testing","section":"Requirements, user stories and acceptance criteria","question":"Before signing off, the reviewer checks these results against the criteria. What do they find?","options":["T3 is wrong: 47 hours is within 48, so it should refund 0","T2 is wrong: every cancellation should refund the deposit","All three pass, so the story can be signed off","T1 is wrong: five days is too far ahead to test anything"],"correct":0,"explanation":"Acceptance criteria are the testable conditions for accepting a story. At 47 hours, AC2 applies and the refund should be nothing, so T3 shows a defect that was marked as a pass.","code":"Story: As a customer, I want to cancel a booking so that I get my deposit back.\nAC1 Cancelling more than 48 hours before the start refunds the full deposit.\nAC2 Cancelling within 48 hours of the start refunds nothing.\nUAT results (deposit 30)\n  T1 cancel 5 days before        refund 30 of 30   pass\n  T2 cancel 2 hours before       refund 0          pass\n  T3 cancel 47 hours before      refund 30 of 30   pass\nSign-off requested by: product owner"},
    {"topic":"technical-and-functional-documentation","section":"Requirements and design documents","question":"Which two items in this SRS excerpt are mislabelled?","options":["FR-3 and NFR-3","FR-2 and NFR-1","FR-4 and NFR-2","FR-1 and FR-3"],"correct":0,"explanation":"Response time is a quality the system must have (non-functional), so FR-3 is mislabelled. Exporting bookings is something the system does (functional), so NFR-3 is mislabelled.","code":"SRS v1.2: booking platform (excerpt)\nFR-1  A customer can reschedule a booking up to 24 hours before it starts.\nFR-2  The system sends a confirmation email after each booking change.\nNFR-1 95% of booking pages load in under 2 seconds.\nNFR-2 The service is available 99.9% of each month.\nFR-3  The system responds within 200 ms to every request.\nNFR-3 Staff can export all bookings to CSV.\nFR-4  Bookings on public holidays are refused."},
    {"topic":"technical-and-functional-documentation","section":"Requirements and design documents","question":"The mailer is down for an hour. Which statement does this architecture diagram support?","options":["Bookings fail, because the Booking API calls the mailer directly","The admin web stops working, as it sends email through the gateway","Bookings still save; the worker sends the emails when it can","Payments stop, because pay.io and the mailer share one connection"],"correct":2,"explanation":"An architecture diagram shows the main components and how they connect. The Booking API only puts messages on the queue; the worker is the only component that talks to the mailer.","code":"Architecture diagram (text form): booking platform\n[Mobile app] --HTTPS--> [API gateway] --> [Booking API] --> [(Postgres)]\n                                          [Booking API] --> [Payments: pay.io] (external)\n                                          [Booking API] --> [Queue]\n                                          [Queue] --> [Notification worker] --> [Mailer] (external)\n[Admin web]  --HTTPS--> [API gateway]\nLegend: --> calls or sends to; (external) = third-party service\nOwner: platform team"},
    {"topic":"technical-and-functional-documentation","section":"Requirements and design documents","question":"What does this sequence diagram reveal about the incident?","options":["The mailer is called before payment, so emails go out too early","The card is charged before the order is saved, so a DB failure strands a payment","The app calls the database directly, skipping the API layer","The API answers the app before payments has replied"],"correct":1,"explanation":"A sequence diagram shows the order of interactions. Step 2 charges the card before step 4 saves the order, so a failed save leaves a charge with no order, as in the incident.","code":"Sequence: checkout (v3)\n1. App      -> API       POST /checkout\n2. API      -> Payments  charge the card\n3. Payments -> API       201 charged\n4. API      -> DB        save the order\n5. API      -> Mailer    send the confirmation\n6. API      -> App       201 order created\nIncident 12 May: card charged, DB save failed, customer has no order"},
    {"topic":"technical-and-functional-documentation","section":"Requirements and design documents","question":"Which statement does this entity relationship diagram support?","options":["A booking can belong to several customers at once","Each payment is linked directly to a customer","A venue can only ever hold a single booking","A booking can have several payments, each for one booking"],"correct":3,"explanation":"PAYMENT carries a booking_id and BOOKING 1 - * PAYMENT, so one booking has many payments and each payment has one booking. Payments reach customers only through the booking.","code":"ERD (text form): booking platform\nCUSTOMER (customer_id PK, name, email)\nVENUE    (venue_id PK, name, city)\nBOOKING  (booking_id PK, customer_id FK -> CUSTOMER, venue_id FK -> VENUE, start_at)\nPAYMENT  (payment_id PK, booking_id FK -> BOOKING, amount, status)\nRelationships\nCUSTOMER 1 - * BOOKING\nVENUE    1 - * BOOKING\nBOOKING  1 - * PAYMENT"},
    {"topic":"technical-and-functional-documentation","section":"Requirements and design documents","question":"Which statement about requirements and design documents is FALSE?","options":["An SRS holds the agreed functional and non-functional requirements","An ERD shows the data model and the relationships in it","An architecture diagram shows the order of calls in one workflow","A sequence diagram shows the order of interactions in a workflow"],"correct":2,"explanation":"The order of interactions for a workflow is the sequence diagram's job. An architecture diagram shows the main components and how they connect."},
    {"topic":"technical-and-functional-documentation","section":"API documentation and ADRs","question":"A partner integrating without any meetings asks: \"What happens if the booking isn't mine or doesn't exist?\" What is wrong with this documentation?","options":["It only documents success, not the error responses","The id should be passed in the body, not the path","A DELETE should be documented without any responses","The summary must list every status code in words"],"correct":0,"explanation":"API documentation should describe every endpoint precisely, errors included. With only 200 listed, the partner can't know about 401, 403 or 404 without asking.","code":"/bookings/{id}:\n  delete:\n    summary: Cancel a booking\n    parameters:\n      - name: id\n        in: path\n        required: true\n        schema: { type: integer }\n    responses:\n      \"200\":\n        description: Booking cancelled"},
    {"topic":"technical-and-functional-documentation","section":"API documentation and ADRs","question":"Which part of an ADR, as the lesson defines it, is missing?","options":["The context","The decision","The consequences","The options considered"],"correct":3,"explanation":"An ADR records the context, the options considered, the decision and its consequences. Without the alternatives, a reader can't see what was rejected or why.","code":"ADR-007: Use a message queue for booking notifications\nStatus: Accepted (2026-02-10)\nAuthors: platform team\nContext: Email and SMS calls slow down checkout; the mailer is sometimes down.\nDecision: Publish a \"booking.changed\" event to a queue; a worker sends\n  the messages.\nConsequences: Checkout no longer waits for the mailer; messages may arrive\n  a few seconds late; the queue must be monitored."},
    {"topic":"technical-and-functional-documentation","section":"API documentation and ADRs","question":"A new engineer proposes replacing the notification queue with direct mailer calls \"to keep things simple\". What is the best first response?","options":["Agree, since simpler code is always the better design choice","Point them to the ADR that records why the queue was chosen","Ask them to read the user guide's section on email settings","Ask them to check the release notes for when the queue was added"],"correct":1,"explanation":"The lesson's use case 1: an ADR explains why the team chose a message queue, so a new engineer doesn't undo it without knowing the context and consequences."},
    {"topic":"technical-and-functional-documentation","section":"User and test documentation","question":"What type of document is this, and who is it mainly for?","options":["Release notes, telling people like support staff what changed","A test report, telling testers what passed and what failed","A user guide, telling customers how to reach their goals","A test plan, telling testers what to test and with what data"],"correct":0,"explanation":"It lists what changed in one version, which is what release notes do. The lesson's use case 3: release notes tell support staff exactly what changed.","code":"Version 2.3: 6 March\n- New: customers can reschedule bookings in the app.\n- Changed: confirmation emails now include the venue address.\n- Fixed: bookings on public holidays are now refused (DEF-31).\n- Known issue: the \"Reschedule\" button has a typo; fixed in 2.4.\nUpgrade: no action needed.\nQuestions: contact the support team lead.\nPublished to: help centre, support wiki"},
    {"topic":"technical-and-functional-documentation","section":"User and test documentation","question":"Which lines belong in a test report rather than a test plan?","options":["Lines 2 and 4","Lines 3 and 7","Lines 4 and 7","Lines 1 and 6"],"correct":2,"explanation":"A test plan says what will be tested, how and with what data (lines 1-3, 5, 6). A test report says what was tested and the results, which is lines 4 and 7.","code":"Document: Rescheduling, Test ____ (v1)\n1 Scope: rescheduling, deposits, holiday blocking\n2 Approach: API tests in CI, then a three-day UAT with branch managers\n3 Data: anonymised bookings, including holidays and corporate accounts\n4 Result: 22 of 22 scenarios passed after retest\n5 Environments: test (CI) and UAT\n6 Entry criteria: QA suite green\n7 Defects found: 3 high, 2 low, all closed"},
    {"topic":"technical-and-functional-documentation","section":"Documentation reviews","question":"Which review practice was missing?","options":["A spelling check, which would have found both errors","A review by someone other than the author, for accuracy","A second review by the author, a day after writing it","A rule that documentation PRs skip review entirely"],"correct":1,"explanation":"Documents should be reviewed like code, for accuracy, clarity and completeness, by someone other than the author. The spelling lint passed, but no one checked the content was correct.","code":"PR #812: docs/openapi.yaml and docs/user-guide.md\nAuthor: Priya (wrote both)\nReviewer: Priya\nChecks: spelling lint passed\nMerged: 2 March\nTwo weeks later: a partner reports POST /bookings returns 201, the spec says 200\nUser guide step 4 refers to a button that was renamed in 2.2\nQuestion: which review practice was missing?"},
    {"topic":"technical-and-functional-documentation","section":"Documentation reviews","question":"Which statement about documentation reviews is FALSE?","options":["Documents should be reviewed like code is","Reviews check accuracy, clarity and completeness","Someone other than the author should do the review","A passing spelling check counts as a full review"],"correct":3,"explanation":"A spelling check covers none of accuracy, clarity or completeness, and no second person has read it."},
    {"topic":"technical-and-functional-documentation","section":"Documentation reviews","question":"Which mapping of these review comments to accuracy, clarity and completeness is right?","options":["C1 clarity, C2 accuracy, C3 completeness, C4 accuracy","C1 accuracy, C2 clarity, C3 accuracy, C4 completeness","C1 accuracy, C2 clarity, C3 completeness, C4 accuracy","C1 completeness, C2 clarity, C3 completeness, C4 clarity"],"correct":2,"explanation":"Wrong labels and an outdated screenshot are accuracy problems; a sentence that's hard to follow is clarity; a missing topic is completeness.","code":"Review of \"User guide: rescheduling\"\nAuthor: Ana (product)   Reviewer: Tom (support)\nC1 Step 3 says \"tap Move\", but the button is labelled \"Reschedule\".\nC2 Step 5 is one 90-word sentence; I had to read it three times.\nC3 Nothing explains what happens to the deposit.\nC4 The screenshot in step 2 shows the old 2.1 layout.\nEach comment raises one issue\nDue back: Friday"},
    {"topic":"technical-and-functional-documentation","section":"User and test documentation","question":"A user guide describes every screen and field in alphabetical order, yet users still can't work out how to reschedule. What is wrong with it?","options":["It isn't organised around how users reach their goals","It needs more screenshots of each individual field","It should be replaced by the OpenAPI specification","It should list fields by database table, not alphabetically"],"correct":0,"explanation":"User guides and workflows explain how users achieve their goals. A reference of screens and fields doesn't walk anyone through rescheduling."},
    {"topic":"technical-and-functional-documentation","section":"Practical: a documentation package","question":"Against the practical's list, what is missing from this package?","options":["An ADR only","An ERD and a test plan","A changelog and an ADR","An ADR and a test report"],"correct":3,"explanation":"The practical asks for requirements, architecture and sequence diagrams, an OpenAPI spec, at least one ADR, a user guide, a test report and release notes. A test plan is not a test report.","code":"Documentation package: booking platform v2.3 (for review)\n[x] SRS v1.2 (functional and non-functional)\n[x] Architecture diagram\n[x] Sequence diagram: checkout\n[x] OpenAPI spec (openapi.yaml)\n[ ] ADR (none written yet)\n[x] User guide: booking and rescheduling\n[x] Test plan\n[x] Release notes 2.3"},
    {"topic":"technical-and-functional-documentation","section":"API documentation and ADRs","question":"Which statement about OpenAPI documentation is FALSE?","options":["It describes every endpoint of the API precisely","It is written for people only; tools can't use it","It can be used to generate client code for the API","It can be used to generate tests for the API"],"correct":1,"explanation":"The lesson says OpenAPI documentation can be used to generate clients and tests, so tools read it as well as people."},
    {"topic":"technical-and-functional-documentation","section":"API documentation and ADRs","question":"What do these generated test results tell you?","options":["The API breaks its spec: a created booking should get 201","The generated tests are unreliable and should be deleted","The spec is wrong: creating a booking should return 200","Staging is down, so every POST request fails there"],"correct":0,"explanation":"Tests generated from the OpenAPI spec show the API and spec disagree. The spec's 201 Created is the right code for a new booking, so the code changed in v2.3 needs fixing.","code":"Contract tests generated from openapi.yaml, run against staging\nGET    /venues              expect 200 schema VenueList   PASS\nGET    /venues/{id}         expect 200 schema Venue       PASS\nGET    /venues/9999         expect 404                    PASS\nPOST   /bookings            expect 201 schema Booking     FAIL got 200\nPOST   /bookings (no auth)  expect 401                    PASS\nDELETE /bookings/{id}       expect 200                    PASS\nSpec last edited: v2.1; API code last changed: v2.3"},
    {"topic":"technical-and-functional-documentation","section":"User and test documentation","question":"What is the main weakness of this test plan?","options":["It mixes automated and manual tests in a single plan","It has no results yet, so it isn't a real plan","Its data has no holiday dates, so the feature can't be tested","It names an owner, which belongs in a test report instead"],"correct":2,"explanation":"A test plan says what will be tested, how and with what data. The data has no holidays, so the feature being tested never gets exercised.","code":"Test plan: holiday blocking (v0.1)\nWhat: holiday dates are refused for booking and rescheduling\nHow: UAT with branch managers, plus automated API tests\nData: bookings on three ordinary weekdays in March\nEnvironments: UAT\nSchedule: 3 March\nExit: all scenarios pass\nOwner: QA lead"},
    {"topic":"technical-and-functional-documentation","section":"Level 2 exit criteria","question":"An engineer integrates several systems, writes structured test plans and runs UAT well, but writes documents only when a senior dictates each section. Against the Level 2 exit criteria, what is missing?","options":["Integrating multiple systems with limited supervision","Producing professional documentation with limited supervision","Developing structured test plans with limited supervision","Facilitating UAT sessions with limited supervision"],"correct":1,"explanation":"Level 2 expects integration, structured test plans, UAT facilitation and professional documentation, all with limited supervision. Dictated documents fall short on the last one."},
    {"topic":"technical-and-functional-documentation","section":"User and test documentation","question":"What is the best review comment on this draft?","options":["Add the full OpenAPI spec so that customers can check the call","Steps 1-4 are too short and should mention the database tables","Move the note to the top, so customers read the ADR first","Step 5 and the note are for engineers; say what the customer sees"],"correct":3,"explanation":"A user guide explains how users achieve their goals. Customers need to know what they'll see (and what happens to their deposit), not API calls, table rows or ADRs.","code":"User guide: \"Reschedule a booking\" (draft)\nAudience: customers\n1. Open My bookings.\n2. Choose the booking.\n3. Press Reschedule.\n4. Pick a new slot.\n5. The PATCH /bookings/{id} call returns 200 and the BOOKING row is updated.\nNote: see ADR-007 for why notifications are sent asynchronously."},
    {"topic":"technical-and-functional-documentation","section":"User and test documentation","question":"A customer on version 2.3.0 managed to book on 26 December. What can support tell them, based on this changelog?","options":["It is fixed in 2.4.0, so they need the waitlist release","It is fixed in 2.3.0, so the booking can't have happened","It is fixed in 2.3.1, so any later version prevents it","It isn't fixed yet; the changelog doesn't mention it"],"correct":2,"explanation":"A changelog records what changed in each version. DEF-40, Boxing Day bookings being allowed, was fixed in 2.3.1, so 2.3.1 or later blocks it.","code":"CHANGELOG\n## 2.4.0 (2026-04-02)\n- Fixed: \"Reschedule\" button typo\n- Added: waitlist for full slots\n## 2.3.1 (2026-03-12)\n- Fixed: Boxing Day bookings were allowed (DEF-40)\n## 2.3.0 (2026-03-06)\n- Added: reschedule bookings in the app"},
    {"topic":"technical-and-functional-documentation","section":"Why should you know this?","question":"A team has only a README. Partners need six meetings to integrate, and a new engineer just undid the queue decision. Which pair of documents addresses both problems?","options":["An OpenAPI spec and an ADR","A user guide and a test report","Release notes and a test plan","An ERD and a sequence diagram"],"correct":0,"explanation":"The lesson's use cases: an OpenAPI spec lets a partner integrate without a single meeting, and an ADR explains a decision such as choosing a message queue, so it isn't undone."},
    {"topic":"technical-and-functional-documentation","section":"API documentation and ADRs","question":"A report shows 08:00 for a booking at 09:00 local time. What does this ADR tell the developer?","options":["Storage is wrong; switch to option A and store local time","The ADR is out of date, since option C was the better choice","The booking was saved wrongly and must be entered again","The report skips the conversion the consequences require"],"correct":3,"explanation":"The ADR's consequences say every report must convert UTC to the venue's time zone. A one-hour gap means this report shows the stored UTC value; fix the report, not the decision.","code":"ADR-011: Store booking times in UTC\nContext: venues are in three time zones; reports disagreed on booking hours.\nOptions considered:\n  A) store local time per venue\n  B) store UTC and convert for display\n  C) store both\nDecision: B\nConsequences: every screen and report must convert to the venue's time zone;\n  old rows need a one-off migration."},
    {"topic":"technical-and-functional-documentation","section":"User and test documentation","question":"What does this test report fail to tell its readers?","options":["When the testing took place","Which tests failed and what they cover","Who prepared the report","Which environment the tests ran in"],"correct":1,"explanation":"A test report states what was tested and the results. Two failures with no names or requirements attached leave readers unable to judge the \"release\" recommendation.","code":"Test report: Rescheduling 2.3\nPeriod: 1-5 March\nScope: R1-R6\nTests run: 22    Passed: 20    Failed: 2\nEnvironment: UAT\nPrepared by: QA lead\nRecommendation: release\nAttachments: none"},
    {"topic":"technical-and-functional-documentation","section":"Requirements and design documents","question":"An SRS lists every feature the system offers, but operations asks for the availability target and the page-load limits, and they aren't there. What is missing?","options":["Non-functional requirements, such as speed and uptime","Functional requirements, which describe performance","An entity relationship diagram for the data model","A sequence diagram for each feature in the system"],"correct":0,"explanation":"An SRS holds the agreed requirements, functional and non-functional. Availability and speed are non-functional; listing features covers only the functional part."},
    {"topic":"technical-and-functional-documentation","section":"API documentation and ADRs","question":"A partner calls this endpoint with a valid customer token. According to the spec, what should they get?","options":["200 with the CSV of all bookings","401, because they are not staff","403, because they are logged in but not staff","404, because customers can't see the endpoint"],"correct":2,"explanation":"A valid token means the caller is authenticated, so 401 doesn't apply. The spec says an authenticated caller who isn't staff gets 403.","code":"paths:\n  /reports/bookings:\n    get:\n      summary: Booking report (staff only)\n      responses:\n        \"200\":\n          description: CSV of all bookings\n        \"401\":\n          description: Not authenticated\n        \"403\":\n          description: Authenticated, but not staff"},
    {"topic":"technical-and-functional-documentation","section":"Documentation reviews","question":"The backend developer wrote both the API code and its OpenAPI spec. Who is the best person to review the spec?","options":["The same developer, since nobody knows the API better","A frontend developer who will build against the spec","No one, since tests generated from it will find any errors","A designer, who can check that the layout is consistent"],"correct":1,"explanation":"Reviews should be done by someone other than the author, checking accuracy, clarity and completeness. A consumer of the spec is well placed to spot gaps and unclear parts."},
    {"topic":"technical-and-functional-documentation","section":"User and test documentation","question":"Support staff ask what changed in version 2.3. A developer sends them the raw git commit log. What should they have been given instead?","options":["The test plan for version 2.3","The SRS for the whole product","The ADRs written for version 2.3","The release notes for version 2.3"],"correct":3,"explanation":"Release notes and changelogs say what changed in each version, written for readers such as support staff. A commit log is written for developers."},
    {"topic":"technical-and-functional-documentation","section":"Requirements and design documents","question":"Which document does each note belong in?","options":["N1 SRS; N2 and N3 ADR; N4 sequence diagram; N5 ERD","N1 and N3 SRS; N2 ERD; N4 ADR; N5 sequence diagram","N1 and N3 SRS; N2 ADR; N4 sequence diagram; N5 ERD","N1 SRS; N3 sequence diagram; N2 ADR; N4 and N5 ERD"],"correct":2,"explanation":"Requirements, functional and non-functional, go in the SRS; a decision with an alternative goes in an ADR; the order of interactions is a sequence diagram; the data model is the ERD.","code":"Notes to file, sprint 22\nN1 The system must refuse bookings on public holidays.\nN2 We chose Postgres over MongoDB because bookings are relational.\nN3 Booking pages must load in under 2 seconds for 95% of requests.\nN4 On checkout, the API calls Payments, then saves the order, then queues the email.\nN5 A BOOKING has one CUSTOMER and many PAYMENTs.\nDocuments: SRS, ADR, sequence diagram, ERD\nEach note goes in exactly one document"},
    {"topic":"technical-and-functional-documentation","section":"API documentation and ADRs","question":"Which of these situations most deserves an ADR?","options":["Choosing a message queue over direct mailer calls","Renaming a variable inside the pricing function","Fixing a typo in the rescheduling user guide","Adding a test case for the 404 response"],"correct":0,"explanation":"An ADR captures one important decision, with its context, options and consequences. The other three are routine changes with nothing to decide between."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
