import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sdlc-delivery",
  "domain": "sdlc-foundations",
  "idPrefix": "sdlc.m.found",
  "questions": ([
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "The SDLC stages",
      "question": "A team starts coding before anyone has talked to the users. Which stage did they skip?",
      "options": ["Operations and maintenance", "Release and deployment", "Design and architecture", "Requirements and discovery"],
      "correct": 3,
      "explanation": "Discovery first."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "The SDLC stages",
      "question": "The code is written but no one has connected it to the payment service yet. Which stage is next?",
      "options": [
        "Discovery",
        "Operations",
        "Integration",
        "Design"
      ],
      "correct": 2,
      "explanation": "Integration."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "The SDLC stages",
      "question": "The business reviews the finished booking flow to confirm it meets their needs. Which stage?",
      "options": ["Development and build", "User acceptance testing", "Integration testing", "Requirements discovery"],
      "correct": 1,
      "explanation": "UAT."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "The SDLC stages",
      "question": "After go-live, the team monitors errors and ships small fixes. Which stage?",
      "options": ["Operations and maintenance", "Release and deployment", "Testing and QA", "User acceptance testing"],
      "correct": 0,
      "explanation": "Operations."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "The SDLC stages",
      "question": "The team draws architecture and decides which database to use. Which stage?",
      "options": ["Operations and maintenance", "User acceptance testing", "Release and deployment", "Planning and design"],
      "correct": 3,
      "explanation": "Design."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "The SDLC stages",
      "question": "A team leaves all testing until the last week and finds dozens of integration bugs. What did they ignore?",
      "options": ["Testing should be left to a final hardening week", "Integration bugs are normal and can't be avoided", "Integrate and test incrementally, not at the end", "Nothing — that's how most projects run"],
      "correct": 2,
      "explanation": "Incremental."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "The SDLC stages",
      "question": "A team writes all the documentation in the final week. What principle did they miss?",
      "options": ["Docs aren't really needed for most features", "Docs should be written before any code", "Documentation is continuous through the lifecycle", "Nothing — writing docs at the end is best"],
      "correct": 2,
      "explanation": "Continuous docs."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Methodologies",
      "question": "A government project has fixed, well-understood requirements and must follow strict phase approvals. Which methodology fits?",
      "options": [
        "Agile sprints only",
        "No methodology",
        "Random",
        "Waterfall"
      ],
      "correct": 3,
      "explanation": "Predictable."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Methodologies",
      "question": "A start-up's requirements change weekly based on user feedback. Which approach fits?",
      "options": [
        "Agile or iterative",
        "Waterfall",
        "No process",
        "Big bang"
      ],
      "correct": 0,
      "explanation": "Change."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Methodologies",
      "question": "A team releases a basic version, gathers feedback, then improves it in cycles. What is this?",
      "options": ["Waterfall delivery", "A big-bang release", "A feature freeze", "Iterative development"],
      "correct": 3,
      "explanation": "Iterative."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Roles and responsibilities",
      "question": "Who should clarify what a 'priority booking' means to the business?",
      "options": ["The database administrator", "The DevOps engineer", "The lead developer", "The product owner or BA"],
      "correct": 3,
      "explanation": "Requirements owner."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Roles and responsibilities",
      "question": "Who sets up the staging environment and the release pipeline?",
      "options": [
        "Business stakeholders",
        "End users",
        "Marketing",
        "DevOps or platform engineers"
      ],
      "correct": 3,
      "explanation": "Environments."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Roles and responsibilities",
      "question": "A developer says 'quality is the tester's job'. What's wrong with that?",
      "options": ["Nothing — testers own quality", "Everyone shares responsibility for quality", "Developers only own code style", "Quality is the product owner's job"],
      "correct": 1,
      "explanation": "Shared."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Functional and non-functional requirements",
      "question": "'Customers can cancel a booking up to 24 hours before.' Which requirement type?",
      "options": [
        "Functional",
        "Non-functional",
        "Environment",
        "Methodology"
      ],
      "correct": 0,
      "explanation": "Functional."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Functional and non-functional requirements",
      "question": "'The system must be available 99.9% of the time.' Which type?",
      "options": [
        "Functional",
        "A user story",
        "A defect",
        "Non-functional"
      ],
      "correct": 3,
      "explanation": "Non-functional."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Functional and non-functional requirements",
      "question": "'All personal data is encrypted at rest.' Which type?",
      "options": ["Functional requirement", "Acceptance test case", "Release note", "Non-functional (security)"],
      "correct": 3,
      "explanation": "Security NFR."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Functional and non-functional requirements",
      "question": "A feature works but takes 20 seconds to load. Which requirement type is it failing?",
      "options": ["Functional requirement", "Non-functional (performance)", "Neither type of requirement", "A methodology issue"],
      "correct": 1,
      "explanation": "Performance."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Definition of Ready and Definition of Done",
      "question": "A developer picks up a ticket with no acceptance criteria and builds the wrong thing. Which definition would have stopped it?",
      "options": [
        "Definition of Done",
        "Definition of Ready",
        "A changelog",
        "A rollback plan"
      ],
      "correct": 1,
      "explanation": "DoR."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Definition of Ready and Definition of Done",
      "question": "A feature is merged without tests or docs and called 'done'. Which definition was ignored?",
      "options": [
        "Definition of Done",
        "Definition of Ready",
        "Methodology",
        "Environment"
      ],
      "correct": 0,
      "explanation": "DoD."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Definition of Ready and Definition of Done",
      "question": "Which belongs in a Definition of Done?",
      "options": ["The ticket exists in the backlog", "The idea has stakeholder support", "Tests passing and docs updated", "The design has been drafted"],
      "correct": 2,
      "explanation": "DoD items."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Definition of Ready and Definition of Done",
      "question": "Which belongs in a Definition of Ready?",
      "options": ["Deployed to the production env", "Clear acceptance criteria, no blockers", "Release notes already written", "Retrospective has been held"],
      "correct": 1,
      "explanation": "DoR items."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Environments",
      "question": "A tester finds a bug in the testing environment before it reaches users. Why are separate environments useful here?",
      "options": ["They aren't useful for that", "They slow down the users", "Problems are caught before prod", "They replace the need for tests"],
      "correct": 2,
      "explanation": "Isolation."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Environments",
      "question": "Staging uses a different database version from production, and a migration fails only in production. What's the lesson?",
      "options": ["Staging should mirror production closely", "Staging adds no value and can be dropped", "Skip staging and test in production", "Production should be changed to match dev"],
      "correct": 0,
      "explanation": "Parity."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Environments",
      "question": "Where should final pre-release checks happen?",
      "options": [
        "Staging",
        "A developer's laptop",
        "Production with real users",
        "Nowhere"
      ],
      "correct": 0,
      "explanation": "Staging."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Environments",
      "question": "A developer tests a risky change directly in production. What should they have used?",
      "options": ["Production is fine for quick checks", "The development or testing environment", "No environment — just review the code", "A copy of production on their laptop"],
      "correct": 1,
      "explanation": "Safe environments."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Practical: map an application to the SDLC",
      "question": "Mapping an app to the SDLC, you find no evidence of UAT. What does that show?",
      "options": ["Nothing — UAT is optional for most apps", "A gap: business acceptance wasn't recorded", "UAT isn't really part of the SDLC", "The app is perfect, so UAT was skipped"],
      "correct": 1,
      "explanation": "Gaps."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Practical: map an application to the SDLC",
      "question": "What three things do you record for each SDLC stage in the mapping?",
      "options": ["What was done, by whom, with what evidence", "Only the date each stage finished", "Only the cost of each stage", "Only the team that owned the stage"],
      "correct": 0,
      "explanation": "Mapping."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Why should you know this?",
      "question": "Why does knowing the SDLC help when a feature is 'done' in code?",
      "options": ["It doesn't — done is done", "It makes coding faster", "It replaces the testing stage", "It shows what's left before it's done"],
      "correct": 3,
      "explanation": "Completeness."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "The SDLC stages",
      "question": "Which stage comes immediately after UAT?",
      "options": ["Release and deployment", "Requirements discovery", "Design and architecture", "Integration testing"],
      "correct": 0,
      "explanation": "Order."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Methodologies",
      "question": "What's the main risk of Waterfall when requirements change late?",
      "options": ["None — it handles change well", "It's too flexible to plan with", "It has no defined stages", "Late changes are slow and costly"],
      "correct": 3,
      "explanation": "Rigidity."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Frontend, backend and database",
      "question": "A booking app's screen shows data that should only come from the server. Where does the screen get it?",
      "options": [
        "Directly from the database",
        "From the user's memory",
        "From CSS",
        "From the backend API"
      ],
      "correct": 3,
      "explanation": "Through backend."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Frontend, backend and database",
      "question": "A junior developer connects the frontend directly to the production database. What's the main risk?",
      "options": ["Faster page loads for users", "Better security for the data", "Exposing the DB and skipping business rules", "No real risk in a test environment"],
      "correct": 2,
      "explanation": "Security."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Frontend, backend and database",
      "question": "Where should the rule 'bookings can't overlap' be enforced?",
      "options": [
        "Only in the frontend",
        "Only in CSS",
        "In the README",
        "In the backend"
      ],
      "correct": 3,
      "explanation": "Business rules."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "APIs and HTTP",
      "question": "The frontend needs a list of available time slots. Which HTTP method?",
      "options": [
        "POST",
        "GET",
        "DELETE",
        "PUT"
      ],
      "correct": 1,
      "explanation": "Read."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "APIs and HTTP",
      "question": "The frontend submits a new booking. Which HTTP method?",
      "options": [
        "GET",
        "HEAD",
        "POST",
        "OPTIONS"
      ],
      "correct": 2,
      "explanation": "Create."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "APIs and HTTP",
      "question": "Which part of the response tells the frontend whether the booking was saved?",
      "options": [
        "The status code",
        "The URL",
        "The method",
        "The request headers"
      ],
      "correct": 0,
      "explanation": "Status."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "APIs and HTTP",
      "question": "Which parts make up an HTTP request?",
      "options": ["Only a status code and a body", "Only a database table name", "A screenshot of the form", "Method, URL, headers, maybe a body"],
      "correct": 3,
      "explanation": "Request."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Requests, responses and JSON",
      "question": "The backend renames 'slotTime' to 'startTime' without telling the frontend team. What happens?",
      "options": ["Nothing — the frontend adapts", "The frontend shows blanks or breaks", "It speeds the page up", "It fixes itself next deploy"],
      "correct": 1,
      "explanation": "Contract break."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Requests, responses and JSON",
      "question": "The API now returns price as text instead of a number, and totals break. What changed?",
      "options": ["The endpoint's URL path", "The HTTP method used", "Nothing in the API at all", "A field's type in the contract"],
      "correct": 3,
      "explanation": "Type."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Requests, responses and JSON",
      "question": "Before building, the frontend and backend teams agree the fields and types of each response. What have they created?",
      "options": [
        "A release note",
        "A test plan",
        "A data contract",
        "A changelog"
      ],
      "correct": 2,
      "explanation": "Contract."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Requests, responses and JSON",
      "question": "Which format would the booking API most likely send?",
      "options": [
        "JSON",
        "A PDF",
        "A spreadsheet",
        "A Word document"
      ],
      "correct": 0,
      "explanation": "JSON."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Dependencies and environment variables",
      "question": "The app works locally but fails in testing with 'API_URL is undefined'. What's missing?",
      "options": ["A newer version of the code", "A database for the test env", "A missing font on the server", "An environment variable there"],
      "correct": 3,
      "explanation": "Env var."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Dependencies and environment variables",
      "question": "A developer commits the payment provider's secret key to the repository. What should they have done?",
      "options": ["Kept it in env config or a secrets store", "Nothing — a private repo is fine", "Emailed it to the team instead", "Posted it in the team chat"],
      "correct": 0,
      "explanation": "Secrets."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Dependencies and environment variables",
      "question": "A library update renames a function and builds start failing. Which kind of problem?",
      "options": [
        "An environment variable problem",
        "A UAT problem",
        "A documentation problem",
        "A dependency problem"
      ],
      "correct": 3,
      "explanation": "Dependencies."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Dependencies and environment variables",
      "question": "Why does the same code need different environment variables in testing and production?",
      "options": ["It doesn't — they should match", "To confuse developers", "It's only decoration", "Each env has its own URLs and keys"],
      "correct": 3,
      "explanation": "Per-environment config."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Postman and Swagger",
      "question": "A bug report says 'no slots shown'. Postman shows the API returns slots correctly. Where's the bug?",
      "options": [
        "In the frontend",
        "In the API",
        "In the database",
        "In Postman"
      ],
      "correct": 0,
      "explanation": "Isolation."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Postman and Swagger",
      "question": "A new developer wants to see every endpoint and try them in the browser. Which tool helps?",
      "options": ["Git", "Markdown", "A spreadsheet", "Swagger/OpenAPI docs"],
      "correct": 3,
      "explanation": "Swagger."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Postman and Swagger",
      "question": "A tester saves a set of booking API requests to re-run later. What did they create?",
      "options": [
        "A Postman collection",
        "A database backup",
        "A release",
        "A user story"
      ],
      "correct": 0,
      "explanation": "Collection."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "What integration means",
      "question": "Which is an example of integration work?",
      "options": ["Renaming a CSS class across the site", "Connecting the backend to an email service", "Choosing a logo for the new product", "Writing comments in the booking code"],
      "correct": 1,
      "explanation": "Integration."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "What integration means",
      "question": "Why do integration bugs often appear late if integration is left to the end?",
      "options": ["Integration rarely has any bugs", "Mismatches only show once parts are connected", "Unit testing finds everything early enough", "There's no particular reason for it"],
      "correct": 1,
      "explanation": "Late discovery."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Practical: connect a frontend to an API",
      "question": "In the practical, you change a field name in the API response. What do you expect to observe?",
      "options": ["Nothing at all — clients adapt", "Pages load noticeably faster", "The frontend breaks or loses data", "A new field appears in the UI"],
      "correct": 2,
      "explanation": "Contract."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Practical: connect a frontend to an API",
      "question": "After connecting the frontend, how do you prove the API response itself is correct?",
      "options": ["Trust what the UI shows", "Ask a user to check it", "Skip it — the UI works", "Check it directly in Postman"],
      "correct": 3,
      "explanation": "Validate."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Why should you know this?",
      "question": "A frontend shows an empty list after an API change. What's the most likely cause?",
      "options": ["The user's browser cache", "The database is empty", "Nothing — it's expected", "A broken frontend–API contract"],
      "correct": 3,
      "explanation": "Contracts."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Why should you know this?",
      "question": "An app works locally but fails in the testing environment. What should you check early?",
      "options": ["Environment variables and config", "The app's logo and branding", "The fonts loaded by the page", "The developer's laptop specs"],
      "correct": 0,
      "explanation": "Config."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "APIs and HTTP",
      "question": "Which protocol do web APIs use?",
      "options": [
        "HTTP",
        "FTP",
        "SMTP",
        "Bluetooth"
      ],
      "correct": 0,
      "explanation": "HTTP."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Frontend, backend and database",
      "question": "Which part of the system stores the bookings permanently?",
      "options": [
        "The frontend",
        "The browser cache",
        "The database",
        "The README"
      ],
      "correct": 2,
      "explanation": "Storage."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Requests, responses and JSON",
      "question": "Why should both teams know the exact shape of each response?",
      "options": ["It's mainly decoration in the docs", "It's rarely needed in practice", "To slow the teams down", "One side changing it alone breaks it"],
      "correct": 3,
      "explanation": "Shared contract."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Dependencies and environment variables",
      "question": "Where should the list of required environment variables be documented?",
      "options": ["Nowhere — it's in the code", "In the README or config guide", "In a private chat thread", "Only as secrets in the code"],
      "correct": 1,
      "explanation": "Documentation."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Postman and Swagger",
      "question": "Postman returns a 500 error from the API. Where is the bug?",
      "options": [
        "In the frontend",
        "In Postman",
        "Nowhere",
        "In the backend"
      ],
      "correct": 3,
      "explanation": "Backend error."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "What integration means",
      "question": "Integration connects which typical pieces?",
      "options": ["Only the stylesheets and image assets", "Only the image files stored on disk", "Only the automated test suites in CI", "Frontend, backend, DB, external services"],
      "correct": 3,
      "explanation": "Pieces."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Levels of testing",
      "question": "A developer checks that the price function returns $90 for a 10% discount on $100. Which level?",
      "options": [
        "System testing",
        "Acceptance testing",
        "Unit testing",
        "Integration testing"
      ],
      "correct": 2,
      "explanation": "Unit."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Levels of testing",
      "question": "A tester checks the booking service correctly saves to the database. Which level?",
      "options": [
        "Integration testing",
        "Unit testing",
        "Acceptance testing",
        "Smoke testing"
      ],
      "correct": 0,
      "explanation": "Integration."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Levels of testing",
      "question": "A tester runs the whole booking workflow on a full build. Which level?",
      "options": [
        "Unit testing",
        "Integration testing",
        "Code review",
        "System testing"
      ],
      "correct": 3,
      "explanation": "System."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Levels of testing",
      "question": "Business users confirm the booking process works for their real needs. Which level?",
      "options": [
        "Unit testing",
        "Integration testing",
        "Acceptance testing",
        "Linting"
      ],
      "correct": 2,
      "explanation": "Acceptance."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Positive, negative and edge cases",
      "question": "Guests per booking must be 1 to 8. Which set covers the boundaries?",
      "options": [
        "4 only",
        "0, 1, 8 and 9",
        "2 and 6",
        "100 only"
      ],
      "correct": 1,
      "explanation": "Boundaries."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Positive, negative and edge cases",
      "question": "A tester enters an email without an '@' and expects an error. Which test type?",
      "options": [
        "Negative",
        "Positive",
        "Load",
        "Smoke"
      ],
      "correct": 0,
      "explanation": "Invalid input."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Positive, negative and edge cases",
      "question": "A tester books 3 guests for next Tuesday and expects success. Which test type?",
      "options": [
        "Negative",
        "Positive",
        "Security",
        "Load"
      ],
      "correct": 1,
      "explanation": "Valid input."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Positive, negative and edge cases",
      "question": "Bookings 'up to 30 days ahead' are allowed. Which date is the key boundary to test?",
      "options": ["Tomorrow, and nothing else", "Exactly 30 days ahead (and 31)", "One week ahead, as a sample", "A date in the past year"],
      "correct": 1,
      "explanation": "Edge."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Expected versus actual results",
      "question": "Expected: 'Booking confirmed'. Actual: 'Booking confirmed'. Result?",
      "options": [
        "Fail",
        "Blocked",
        "Pass",
        "Not run"
      ],
      "correct": 2,
      "explanation": "Match."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Expected versus actual results",
      "question": "Expected: error for 9 guests. Actual: booking saved for 9 guests. Result?",
      "options": [
        "Pass",
        "Skipped",
        "Fail — a defect",
        "Not applicable"
      ],
      "correct": 2,
      "explanation": "Mismatch."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Expected versus actual results",
      "question": "Expected and actual differ, but the requirement itself is vague. What should happen?",
      "options": ["Always treat it as a developer error", "Clarify the requirement before calling it a defect", "Delete the test since its basis is unclear", "Ignore it and move on to the next test case"],
      "correct": 1,
      "explanation": "Unclear requirement."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Quality assurance versus quality control",
      "question": "The team introduces mandatory code reviews and a Definition of Done. QA or QC?",
      "options": [
        "Quality control",
        "Neither",
        "UAT",
        "Quality assurance"
      ],
      "correct": 3,
      "explanation": "Process."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Quality assurance versus quality control",
      "question": "A tester runs a checklist against the release candidate and logs defects. QA or QC?",
      "options": [
        "Quality assurance",
        "Neither",
        "Discovery",
        "Quality control"
      ],
      "correct": 3,
      "explanation": "Checking."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Manual and automated testing",
      "question": "After every merge, 800 checks must re-run in minutes. Which approach?",
      "options": [
        "Manual testing",
        "No testing",
        "Monthly manual testing",
        "Automated testing"
      ],
      "correct": 3,
      "explanation": "Automation."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Manual and automated testing",
      "question": "A tester explores a new screen to see if it's confusing to use. Which approach suits this?",
      "options": [
        "Manual testing",
        "Automated unit tests",
        "Load tests",
        "Compilers"
      ],
      "correct": 0,
      "explanation": "Exploration."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Manual and automated testing",
      "question": "A team keeps reintroducing old bugs because it only tests manually before release. What helps most?",
      "options": [
        "Fewer tests",
        "Automated regression tests",
        "Longer meetings",
        "More documentation only"
      ],
      "correct": 1,
      "explanation": "Regression."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Writing a defect report",
      "question": "Which defect title is best?",
      "options": ["The booking page is broken again", "Bug!!! Urgent!!! Please fix today", "Booking accepts 9 guests when the limit is 8", "Something seems wrong with guest numbers"],
      "correct": 2,
      "explanation": "Specific."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Writing a defect report",
      "question": "A developer can't reproduce a reported bug. Which part of the report was probably weak?",
      "options": ["The title's wording", "The tester's name", "Steps to reproduce (and env)", "The date it was found"],
      "correct": 2,
      "explanation": "Reproducibility."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Writing a defect report",
      "question": "Which detail tells the team how much damage a defect does?",
      "options": [
        "The reporter's name",
        "The time of day",
        "The colour",
        "Severity"
      ],
      "correct": 3,
      "explanation": "Severity."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Writing a defect report",
      "question": "A bug only happens in Safari on iPhone. Which report field captures that?",
      "options": [
        "Environment",
        "Severity",
        "Title only",
        "Expected result"
      ],
      "correct": 0,
      "explanation": "Environment."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Writing a defect report",
      "question": "A screenshot of the error and the server log are attached. Which field are these?",
      "options": [
        "Evidence",
        "Steps",
        "Severity",
        "Title"
      ],
      "correct": 0,
      "explanation": "Evidence."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Practical: test and report",
      "question": "In the testing practical, you find three defects. What do you produce?",
      "options": ["One vague email summary", "Nothing until fixed", "A new feature request", "A structured report for each"],
      "correct": 3,
      "explanation": "Reports."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Why should you know this?",
      "question": "A form accepts a negative number of guests. Which test should have caught it?",
      "options": ["A load test at peak", "A spelling and grammar test", "A boundary/negative test", "A smoke test after deploy"],
      "correct": 2,
      "explanation": "Use case."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Why should you know this?",
      "question": "Why does a structured bug report get fixed faster?",
      "options": ["It's longer, so it looks more serious", "It's written in capitals to stand out", "It's marked as urgent by the tester", "The developer can reproduce it without asking"],
      "correct": 3,
      "explanation": "Clarity."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Levels of testing",
      "question": "Which level of testing is usually fastest to run and written alongside code?",
      "options": [
        "Unit",
        "Acceptance",
        "System",
        "UAT"
      ],
      "correct": 0,
      "explanation": "Unit."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Positive, negative and edge cases",
      "question": "Why do bugs cluster at boundaries?",
      "options": ["Boundaries are rarely reached by users", "Users almost never hit the limits", "There's no particular reason for it", "Off-by-one and limit logic is easy to get wrong"],
      "correct": 3,
      "explanation": "Boundaries."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Expected versus actual results",
      "question": "When should a test's expected result be decided?",
      "options": [
        "Before running the test",
        "After seeing the result",
        "Never",
        "Only if it fails"
      ],
      "correct": 0,
      "explanation": "Expected first."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Quality assurance versus quality control",
      "question": "Which one aims to stop defects being created in the first place?",
      "options": [
        "Quality control",
        "Neither",
        "Release management",
        "Quality assurance"
      ],
      "correct": 3,
      "explanation": "Prevention."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Manual and automated testing",
      "question": "Which testing judges look and feel best?",
      "options": [
        "Automated unit",
        "Load",
        "Manual",
        "Contract"
      ],
      "correct": 2,
      "explanation": "Judgement."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Levels of testing",
      "question": "Which two levels both involve the full application, but only one is judged by business users?",
      "options": ["Unit and integration testing", "System testing and acceptance testing", "Smoke testing and unit testing", "Load testing and unit testing"],
      "correct": 1,
      "explanation": "System vs acceptance."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Writing a good README",
      "question": "A new engineer clones the repo and can't find how to start the app. Which document failed?",
      "options": [
        "The changelog",
        "The ADR",
        "The README",
        "The test report"
      ],
      "correct": 2,
      "explanation": "README."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Writing a good README",
      "question": "A README lists setup steps but not that Node 20 must be installed first. What's missing?",
      "options": [
        "The logo",
        "The license",
        "Prerequisites",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Prerequisites."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Writing a good README",
      "question": "A README tells readers to set API_URL but not what it's for. Which section needs improving?",
      "options": [
        "Configuration",
        "Title",
        "License",
        "Help"
      ],
      "correct": 0,
      "explanation": "Configuration."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Writing a good README",
      "question": "A README says nothing about the app's known performance limit. What should be added?",
      "options": [
        "More screenshots",
        "A logo",
        "Nothing",
        "Known limitations"
      ],
      "correct": 3,
      "explanation": "Limitations."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Writing a good README",
      "question": "Should the production database password appear in the README?",
      "options": [
        "Yes",
        "Only in private repos",
        "No, never",
        "Only temporarily"
      ],
      "correct": 2,
      "explanation": "Secrets."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Writing a good README",
      "question": "A reader gets stuck and doesn't know who to ask. Which README item is missing?",
      "options": [
        "Where to get help",
        "Prerequisites",
        "Installation",
        "Title"
      ],
      "correct": 0,
      "explanation": "Help."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Technical versus functional documentation",
      "question": "A guide explaining how branch staff process a cancellation is which kind?",
      "options": [
        "Technical",
        "Neither",
        "Marketing",
        "Functional"
      ],
      "correct": 3,
      "explanation": "Functional."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Technical versus functional documentation",
      "question": "A guide explaining how to configure the server's environment variables is which kind?",
      "options": [
        "Technical",
        "Functional",
        "Neither",
        "Legal"
      ],
      "correct": 0,
      "explanation": "Technical."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Technical versus functional documentation",
      "question": "Business rules for refunds are written for the support team. Which kind?",
      "options": [
        "Technical",
        "Marketing",
        "Neither",
        "Functional"
      ],
      "correct": 3,
      "explanation": "Functional."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Why documentation matters",
      "question": "The only developer who knew the deployment steps leaves. What does the team discover?",
      "options": ["It relied on undocumented knowledge", "Nothing — it'll be fine", "Deployment is already automatic", "The docs were perfect"],
      "correct": 0,
      "explanation": "Knowledge risk."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Why documentation matters",
      "question": "Support makes the same mistake repeatedly because the workflow isn't written down. What would reduce mistakes?",
      "options": [
        "Documentation",
        "More code",
        "A faster server",
        "Fewer staff"
      ],
      "correct": 0,
      "explanation": "Fewer mistakes."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Why documentation matters",
      "question": "Which benefit of documentation helps a new hire the most?",
      "options": [
        "Bigger repositories",
        "Faster onboarding",
        "Longer meetings",
        "Slower releases"
      ],
      "correct": 1,
      "explanation": "Onboarding."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Markdown",
      "question": "A team wants READMEs that render nicely on GitHub with headings, lists and code blocks. Which format?",
      "options": [
        "PDF",
        "Markdown",
        "Plain Word documents",
        "Images of text"
      ],
      "correct": 1,
      "explanation": "Markdown."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Markdown",
      "question": "Which Markdown feature would you use to show the exact command to start the app?",
      "options": [
        "A code block",
        "A heading",
        "A table",
        "A link"
      ],
      "correct": 0,
      "explanation": "Code block."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Guides, assumptions and limitations",
      "question": "An install guide works on the author's laptop but fails for everyone else. How should it have been tested?",
      "options": ["By following it on a clean machine", "By re-reading it carefully", "By making it longer", "It can't be tested"],
      "correct": 0,
      "explanation": "Clean machine."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Guides, assumptions and limitations",
      "question": "The app assumes all times are in UTC, but this isn't written anywhere. What should be documented?",
      "options": [
        "Nothing",
        "The logo",
        "The author's timezone only",
        "The assumption"
      ],
      "correct": 3,
      "explanation": "Assumptions."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Guides, assumptions and limitations",
      "question": "Readers keep reporting a known limitation as a bug. What would help?",
      "options": [
        "Documenting the limitation",
        "Hiding it",
        "Ignoring reports",
        "Deleting the feature"
      ],
      "correct": 0,
      "explanation": "Limitations."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Documentation version control",
      "question": "Docs are kept in a separate wiki and are always out of date with the code. What's the fix?",
      "options": ["Delete the wiki and rely on code comments", "Keep docs in the repo; update them in the same change", "Update the wiki in a once-a-year doc sprint", "Stop writing docs and rely on the code"],
      "correct": 1,
      "explanation": "Docs with code."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Documentation version control",
      "question": "A pull request changes an API but not its docs. What should the reviewer ask for?",
      "options": ["Nothing — docs can follow later", "A separate docs repository", "A new logo for the API", "Update the docs in the same change"],
      "correct": 3,
      "explanation": "Same change."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Documentation version control",
      "question": "Why does keeping docs in version control help when rolling back a release?",
      "options": ["It doesn't help at all", "It deletes the docs", "It's slower to roll back", "Docs roll back with their code"],
      "correct": 3,
      "explanation": "Versioned docs."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Practical: document an application",
      "question": "A colleague follows your README and needs to ask three questions. What do you do?",
      "options": ["Answer them verbally only", "Ignore the questions", "Delete the README", "Add the answers to the docs"],
      "correct": 3,
      "explanation": "Fix gaps."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Practical: document an application",
      "question": "What proves your documentation works in the practical?",
      "options": ["It's long and very detailed", "It has lots of screenshots", "You wrote it quickly and clearly", "Someone runs the app from it alone"],
      "correct": 3,
      "explanation": "Independent use."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Level 1 exit criteria",
      "question": "Which Level 1 skill does the documentation practical demonstrate?",
      "options": ["Governing UAT", "Leading releases", "Foundational docs with guidance", "Designing distributed systems"],
      "correct": 2,
      "explanation": "Level 1."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Why should you know this?",
      "question": "A new engineer gets running in 15 minutes instead of two days. What made the difference?",
      "options": [
        "A faster laptop",
        "Luck",
        "A good README",
        "No documentation"
      ],
      "correct": 2,
      "explanation": "README."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Why should you know this?",
      "question": "Why document a known limitation?",
      "options": ["To hide it from users", "For decoration only", "Git requires it", "So no one treats it as a bug"],
      "correct": 3,
      "explanation": "Limitations."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Technical versus functional documentation",
      "question": "Who mainly reads technical documentation?",
      "options": ["Only the customers", "Only the marketing team", "Engineers who build and run it", "No one in particular"],
      "correct": 2,
      "explanation": "Audience."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Writing a good README",
      "question": "What should a README open with?",
      "options": ["The licence text", "A list of contributors", "Secret keys for setup", "What it is and who it's for"],
      "correct": 3,
      "explanation": "Purpose first."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Why documentation matters",
      "question": "Undocumented software depends on what?",
      "options": ["The database schema", "The users' patience", "Nothing in particular", "Its author's memory"],
      "correct": 3,
      "explanation": "Risk."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Guides, assumptions and limitations",
      "question": "Which kind of guide should be tested by actually following it?",
      "options": ["Marketing landing pages", "Changelogs, and only those", "Install and config guides", "None — reading is enough"],
      "correct": 2,
      "explanation": "Test guides."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Documentation version control",
      "question": "Where should documentation live so it matches each code version?",
      "options": ["In email threads", "On sticky notes", "In the code's repository", "In a personal drive"],
      "correct": 2,
      "explanation": "Version control."
    },

    // 2026-12-12: replacement set.
    {"topic":"introduction-to-the-software-development-lifecycle","section":"The SDLC stages","question":"A project lead shares this delivery plan for a booking app. Which of the course's eight SDLC stages is missing from it?","options":["Integration: connecting the app with other components and systems","User acceptance testing: business users confirming it meets needs","Planning and design: deciding how the solution will be built","Operations and maintenance: running and improving the live system"],"correct":0,"explanation":"Discovery, design, development, testing, UAT, release and operations all appear; nothing connects the new code with other components and systems, which is the integration stage.","code":"Booking app - delivery plan\n---------------------------\nWk 1-2  Interview receptionists about how bookings work today\nWk 3    Choose the architecture and the database\nWk 4-7  Build the booking screens and the booking API\nWk 8    System and regression testing by QA\nWk 9    Clinic managers try the app and sign it off\nWk 10   Go-live to production\nWk 11+  Monitor errors and ship small fixes"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"The SDLC stages","question":"A team journal for one week is below. How many entries belong to the operations and maintenance stage?","options":["Three entries","Five entries","Four entries","Two entries"],"correct":2,"explanation":"Operations covers running, monitoring and improving the live system: watching errors, patching the slow query, restarting the stuck job and reviewing uptime. The rest are discovery, design, release and UAT.","code":"Team journal - week 32\nMon  Watched the error dashboard after Friday's go-live\nMon  Product owner interviewed two more clinic customers\nTue  Patched a slow query reported by live users\nWed  Drew the design for the upcoming reminders feature\nWed  Released version 2.4 to production\nThu  Restarted a stuck job on the live server\nFri  Clinic managers signed off the reminders screen\nFri  Reviewed last month's uptime and planned tuning"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"The SDLC stages","question":"Read this project plan. Which two principles from the lesson does it break?","options":["UAT should come before testing; release should come before UAT","Docs should be continuous; integration and testing should be incremental","Design should come before discovery; development needs no design","Operations should come first; documentation belongs only in UAT"],"correct":1,"explanation":"The lesson says documentation is a continuous responsibility and integration and testing should happen incrementally. This plan leaves both to the very end.","code":"Project plan - loyalty card feature (12 weeks)\nWk 1-2   Requirements and discovery\nWk 3     Planning and design\nWk 4-9   Development (each developer builds alone)\nWk 10    Connect all components for the first time\nWk 11    Testing and QA, then UAT\nWk 12    Release\nWk 12    Write all documentation after the release\nNote: no docs or tests are planned before week 10"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"The SDLC stages","question":"A new hire wrote these notes after a lecture on the SDLC. Which note is wrong?","options":["Note 4, because integration only happens after release to production","Note 2, because planning and design happens after development","Note 8, because operations ends once the software is deployed","Note 6, because UAT is business users confirming it meets their needs"],"correct":3,"explanation":"User acceptance testing is when business users, not QA engineers, confirm the software meets their needs. QA's checks belong to stage 5.","code":"My SDLC notes\n1. Requirements and discovery: understand the problem and user needs\n2. Planning and design: decide how to build it\n3. Development: write the code\n4. Integration: connect it with other components and systems\n5. Testing and QA: check it works and meets quality standards\n6. UAT: QA engineers confirm it passes their test scripts\n7. Release and deployment: put it into production\n8. Operations and maintenance: run, monitor and improve it"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Functional and non-functional requirements","question":"How many of these requirements for a clinic booking system are non-functional?","options":["Three: R2, R4 and R6","Five: R2, R4, R6, R7 and R8","Four: R2, R4, R6 and R8","Two: R2 and R4"],"correct":2,"explanation":"Response time, availability, accessibility and security (encryption) describe how well the system works. Booking, cancelling, searching and sending an email describe what the system does.","code":"Requirements - clinic booking system\nR1  A patient can book an appointment online\nR2  The booking page responds within 2 seconds\nR3  A receptionist can cancel any appointment\nR4  The system is available 99.9% of the time\nR5  A receptionist can search patients by name\nR6  The site works with screen readers\nR7  A patient receives an email confirmation\nR8  Patient data is encrypted when stored"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Functional and non-functional requirements","question":"A business analyst labelled these requirements. Which label is wrong?","options":["Keyboard-only access, because accessibility is non-functional","Exporting bookings, because reports are non-functional","Protected login, because security is a functional feature","Leaving a review, because reviews describe how well it works"],"correct":0,"explanation":"The lesson lists accessibility with response time, security and availability as non-functional. Keyboard access is about how well the system serves users, not a feature it performs.","code":"Requirement                                         Label\n-------------------------------------------------   --------------\nA customer can reschedule an appointment            Functional\nThe app handles 500 users at once without slowing   Non-Functional\nKeyboard-only users can reach every button          Functional\nA manager can export the week's bookings            Functional\nLogin attempts are protected against attacks        Non-Functional\nSearch results appear within one second             Non-Functional\nA customer can leave a review after a visit         Functional\nPages stay available during working hours           Non-Functional"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Definition of Ready and Definition of Done","question":"The team's Definition of Ready is \"clear acceptance criteria and no open blockers\". Which ticket can development start on?","options":["BK-101 and BK-102","BK-102 and BK-103","All three tickets","BK-102 only"],"correct":3,"explanation":"BK-101 has vague acceptance criteria and BK-103 has an open blocker. Only BK-102 has clear criteria and no blockers.","code":"BK-101  Add a cancel button\n        Acceptance criteria: \"make cancelling nicer\"\n        Blockers: none\nBK-102  Show opening hours on the home page\n        Acceptance criteria: hours come from the clinic profile;\n          closed days show \"Closed\"\n        Blockers: none\nBK-103  Send SMS reminders\n        Acceptance criteria: SMS sent 24 hours before visit\n        Blockers: waiting for SMS provider contract"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Definition of Ready and Definition of Done","question":"The developer moves this ticket to \"Done\". Using the team's Definition of Done, what is still missing?","options":["A second round of code review by QA","Deployment to staging, the agreed environment","Updating the README with the new setting","Nothing, the ticket meets the definition"],"correct":1,"explanation":"Everything is ticked except the agreed environment: the Definition of Done says staging, but the code only reached development.","code":"Definition of Done (team agreement)\n- Code reviewed\n- Tests passing\n- Documentation updated\n- Deployed to the staging environment\n\nTicket BK-210 \"Patients can upload ID photo\"\n  [x] Pull request reviewed and approved by two engineers\n  [x] Unit and integration tests green in the pipeline\n  [x] README updated with the added storage setting\n  [x] Merged and deployed to the development environment"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Definition of Ready and Definition of Done","question":"A team lists these checks in one column. Which items belong in the Definition of Ready rather than the Definition of Done?","options":["A, C and G","A, B and C","C, D and G","A, C, G and H"],"correct":0,"explanation":"Ready is what the work needs before development starts: agreed criteria, no blockers, a clear goal. Review, passing tests, docs, release notes and deployment describe finished work.","code":"Checklist draft\nA  Acceptance criteria are written and agreed\nB  Code has been reviewed\nC  No open blockers on the ticket\nD  Tests are passing\nE  Documentation is updated\nF  Deployed to the agreed environment\nG  The product owner has explained the goal\nH  Release notes are written"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Environments","question":"A bug shows up only in production. Based on this configuration table, what is the most likely cause?","options":["The app version in production is older than in staging","The database engine version differs between environments","Production's file storage limit differs from staging's","The time zone differs between staging and production"],"correct":2,"explanation":"Staging is meant to be production-like. The only setting that differs between staging and production is the storage limit, so uploads that pass staging can fail live.","code":"Setting             Dev        Testing    Staging    Production\n------------------  ---------  ---------  ---------  ----------\nApp version         2.4.0      2.4.0      2.4.0      2.4.0\nDatabase engine     v15        v15        v15        v15\nTime zone           UTC        UTC        UTC        UTC\nEmail service       fake       fake       real       real\nFile storage limit  10 MB      10 MB      10 MB      2 MB\nLog level           debug      debug      info       info"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Environments","question":"A team describes how it uses its environments. Which line describes a mistake?","options":["Dev being used to try ideas and break things freely","Staging using a smaller, simpler config than production","Testing running the regression suite on each build","Production running only released versions"],"correct":1,"explanation":"Staging should be production-like for final checks. A simpler config makes it differ from production, which is exactly the kind of difference that causes 'works on my machine' bugs.","code":"How we use our environments\n- Dev: engineers try out new ideas and break things freely\n- Testing: QA runs the regression suite on each build\n- Staging: set up like production for last checks pre-release\n- Staging: uses a smaller, simpler config to save money\n- Production: real customers book real appointments\n- Production: no experiments, only released versions\n- Dev and Testing: fake email service, no real messages\n- Staging: business users do the sign-off before go-live"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Environments","question":"A QA engineer writes this note. Which environment should this work have been done in?","options":["The production environment, but out of hours","The development environment on a laptop only","No environment, the suite should not exist","The testing environment, where QA runs tests"],"correct":3,"explanation":"Production is where real users use the software. QA runs tests in the testing environment, so destructive checks never touch real patients.","code":"QA note - Thursday\nRan the destructive test suite for the booking module:\n - deleted all appointments for \"Clinic A\"\n - created 2,000 fake patients\n - forced 300 failed payments\nWhat went wrong: real patients at Clinic A called saying\ntheir appointments disappeared.\nEnvironment used: Production\nNext step: restore from backup, apologise to clinic"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Methodologies","question":"Two project summaries are below. Which methodologies do Project A and Project B follow?","options":["A is Agile; B is Waterfall","Both are Waterfall with different stage lengths","A is Waterfall; B is Agile","A is iterative; B is Waterfall"],"correct":2,"explanation":"Project A finishes each stage before the next begins (Waterfall). Project B delivers in short iterations with frequent feedback (Agile).","code":"Project A\n- Requirements signed off in full in March\n- Design finished and frozen in May\n- Build ran from June to October\n- Testing started in November once build ended\nProject B\n- Ships a small slice of the product every 2 weeks\n- Users try each slice and give feedback\n- The next slice is planned using that feedback\n- Plans change between slices when users ask"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Methodologies","question":"This Waterfall project received a change request. What does the change request show about the approach?","options":["Waterfall is predictable but slow to change once stages are finished","Waterfall handles late changes cheaply because of its fixed plan","The team is really working iteratively, so the change is easy","Late changes are free in any methodology if testing has started"],"correct":0,"explanation":"The lesson says Waterfall is predictable but slow to change. Because earlier stages were already finished, a late change means reopening them and pushing the date out.","code":"Project name: payroll portal (Waterfall)\nStages complete: requirements, design, development\nCurrent stage: testing (month 9 of 10)\n\nChange request CR-14 from the business:\n\"Staff must be able to split pay into two accounts.\"\nImpact assessment:\n- reopen requirements and design documents\n- rebuild the pay screens and the pay engine\n- revised go-live date: month 14"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Methodologies","question":"A product team describes its releases of a reporting tool. Which approach best describes it?","options":["Waterfall","Operations and maintenance only","A single release and deployment stage","Iterative development"],"correct":3,"explanation":"The product is built and then improved in repeated cycles, each growing from the last. That is iterative development as the lesson describes it.","code":"Reporting tool - release history\nv1  Basic report: one table, export to CSV\nv2  Same report, now with filters and sorting\nv3  Same report, now with charts, built on v2\nv4  Same report, faster and with saved views\nEach version was built, used, reviewed and then\nimproved in the next cycle. No version was a\ndisposable prototype; each grew from the last.\nPlans for v5 come from what v4 users struggled with."},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Roles and responsibilities","question":"A team assigns these responsibilities on a new project. Which assignment does NOT match the typical roles in the lesson?","options":["Product owner and business analyst owning requirements","DevOps giving acceptance and clinic managers running releases","QA engineers planning and running the test cycles","Everyone sharing responsibility for quality and docs"],"correct":1,"explanation":"DevOps or platform engineers handle environments and releases; business stakeholders give acceptance. The two lines have the roles swapped.","code":"Project roles - clinic booking v2\nProduct owner     Gathers and prioritises the requirements\nBusiness analyst  Writes acceptance criteria with users\nDevelopers        Build the booking screens and API\nQA engineers      Plan and run the test cycles\nDevOps engineer   Gives the business acceptance\nClinic managers   Set up staging and run the releases\nEveryone          Shares responsibility for quality\nEveryone          Keeps documentation up to date"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Roles and responsibilities","question":"In this team chat, which reply reflects the lesson's view of responsibility?","options":["The lead: everyone owns quality and docs for what they touch","The QA engineer: quality is only QA's problem","The developer: docs are not the developer's job","The product owner: acceptance can be left to QA"],"correct":0,"explanation":"The lesson says everyone shares responsibility for quality and documentation. Every other reply pushes that responsibility onto one role.","code":"#booking-team\nDev:     The README is out of date, but docs are not my job.\nQA:      I found 3 bugs. Quality is only QA's problem anyway.\nPO:      Not my concern how it's tested, I just write stories.\nDevOps:  I only touch servers, the release notes are for others.\nLead:    Each of us owns quality and docs for the bits we touch.\nDev:     Fine, but testing is still QA's job alone.\nQA:      And writing docs is the developers' job alone.\nPO:      Then I will leave acceptance to QA."},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Why should you know this?","question":"A developer posts this standup update. What does the SDLC view show about the feature?","options":["It is finished, because the code works on the developer's laptop","It is ready for UAT, because the code compiles without errors","It is done in code only; testing, docs and deployment are missing","It only needs operations and maintenance from now on"],"correct":2,"explanation":"Writing code that works on your machine is only one part of delivery. The SDLC shows the feature still needs testing, documentation and deployment before it is done.","code":"Standup - Ana\nDone yesterday: finished the \"repeat booking\" feature.\n  - code compiles and works on my laptop\n  - pushed to my branch\n  - no tests written yet\n  - README not updated\n  - not deployed anywhere\nPlan for today: starting the next ticket, this one is done.\nAny blockers: none"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Practical: map an application to the SDLC","question":"A trainee maps a sample app against the SDLC for the practical. Which row is incomplete for what the practical asks?","options":["Requirements, because interviews are not evidence","Integration, because it has no evidence recorded","UAT, because clinic staff cannot be listed as who did it","Release, because DevOps does not do releases"],"correct":1,"explanation":"For each stage the practical asks what was done, who did it and what evidence exists. Only the integration row has no evidence.","code":"Stage          What was done            Who           Evidence\n-------------  -----------------------  ------------  -------------------\nRequirements   Interviewed 6 users      BA            Interview notes\nDesign         Chose API and database   Tech lead     Architecture diagram\nDevelopment    Built booking screens    Developers    Pull requests\nIntegration    Connected payments API   Developers    (none)\nTesting        Ran regression suite     QA            Test run report\nUAT            Managers tried the app   Clinic staff  Sign-off email\nRelease        Deployed v1.0            DevOps        Release record"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"The SDLC stages","question":"A retrospective lists what happened on a project. Which change would have prevented most of these problems?","options":["Add a longer testing phase just before go-live","Skip UAT to win back the lost six weeks","Write all the documentation after release","Integrate, test and document a little at a time"],"correct":3,"explanation":"The lesson says integration and testing should happen incrementally and documentation continuously. Joining everything at the end is what made the defects appear so late.","code":"Retrospective - invoice module\n- Three teams built their parts separately for 4 months\n- The parts were joined for the first time 2 weeks before go-live\n- 41 defects were found when the parts were joined\n- Many came from different ideas of the invoice format\n- The README was written the night before release\n- Nobody could explain the setup to the support team\n- Release slipped by six weeks\n- Users found 9 more defects in production"},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Definition of Ready and Definition of Done","question":"Two developers disagree in this thread. What would settle the argument for good?","options":["An agreed Definition of Done listing code review and tests","Letting the most senior developer decide case by case","An agreed Definition of Ready, such as clear criteria and no blockers","Starting every ticket as soon as it enters the sprint"],"correct":2,"explanation":"A team arguing about what 'ready' means is exactly the use case the lesson gives for a Definition of Ready: an agreed list of what work needs before development starts.","code":"Ticket BK-330 \"Online payment at booking\"\nDev 1: I'm starting this today.\nDev 2: It isn't ready, we don't know which card types.\nDev 1: Ready means it's in the sprint, so it's ready.\nDev 2: Ready means the details are clear first.\nDev 1: Last sprint you started BK-301 with no details.\nDev 2: That was different, the PO said it was urgent.\nLead:  We have this argument every sprint..."},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Environments","question":"Why does the lesson stress that differences between environments matter?","options":["They are a common source of bugs that only appear in one place","Every environment must have exactly the same real users and data","They decide which methodology the team is allowed to follow","They are the only cause of defects found during UAT"],"correct":0,"explanation":"Differences between environments are a common source of 'works on my machine' bugs, where something passes in one environment and fails in another."},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"The SDLC stages","question":"Which statement about the SDLC stages is FALSE?","options":["Integration connects the code with other components and systems","UAT has business users confirm the software meets their needs","Operations covers running, monitoring and improving the system","Documentation is written once, during the release stage"],"correct":3,"explanation":"The lesson calls documentation a continuous responsibility throughout the lifecycle, not a single task at release."},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"The SDLC stages","question":"A tester says, \"QA already passed this, so UAT is pointless.\" What is the best reply?","options":["She is right; UAT simply repeats the QA test scripts","QA checks quality standards; UAT checks it meets business needs","UAT is pointless only when the team follows Waterfall","UAT should happen before QA, so it already ran earlier"],"correct":1,"explanation":"Testing and QA checks the software works and meets quality standards; UAT is business users confirming it meets their needs. They answer different questions."},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Definition of Ready and Definition of Done","question":"A ticket has clear acceptance criteria, no blockers, reviewed code and passing tests, but its docs are stale. What is true?","options":["It was ready to start, but it is not yet done","It is done, but it was never ready to start","It is both ready and done, since the tests pass","It is neither ready nor done until docs exist"],"correct":0,"explanation":"Clear criteria and no blockers meet the Definition of Ready. Documentation updated is part of the Definition of Done, so the work is not finished."},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Methodologies","question":"A team's goal is to get user feedback on working software every two weeks and adjust its plan. Which choice fits worst?","options":["Agile, delivering short iterations with frequent feedback","Iterative development, improving the product in cycles","Waterfall, finishing each stage before the next begins","A mix of agile and iterative, as most teams use today"],"correct":2,"explanation":"Waterfall only reaches working software after design and build are finished, so it cannot give feedback every two weeks. Agile and iterative approaches are built for that."},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Functional and non-functional requirements","question":"A stakeholder says, \"The booking feature works, so the requirements are met.\" Pages take 20 seconds to load. What is the best response?","options":["All requirements are met, since speed is not a requirement","The functional need is met, but a non-functional one is not","The functional requirement fails, because booking is slow","Neither is met until the page has a new feature added"],"correct":1,"explanation":"Booking working satisfies the functional requirement. Response time is a non-functional requirement about how well the system does it, and that one is failing."},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Roles and responsibilities","question":"A release keeps failing because staging and production servers are set up by hand differently each time. Which role most clearly owns fixing this?","options":["Product owners or business analysts","Business stakeholders","Testers or QA engineers","DevOps or platform engineers"],"correct":3,"explanation":"The lesson gives DevOps or platform engineers responsibility for environments and releases."},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Environments","question":"Which environment is the right place for the business's final checks on a production-like setup before go-live?","options":["Development","Testing","Staging","Production"],"correct":2,"explanation":"Staging is the production-like environment for final checks. Production is where real users already use the software."},
    {"topic":"introduction-to-the-software-development-lifecycle","section":"Practical: map an application to the SDLC","question":"In the practical, a trainee can describe every stage of a sample app but finds no evidence at all for testing. What does that most likely show?","options":["Testing may not really have happened, or left no record","The app skipped discovery, so testing was not needed","Evidence is only expected for the release stage","The mapping is complete, since evidence is optional"],"correct":0,"explanation":"The practical asks what was done, who did it and what evidence exists for each stage. A stage with no evidence is a gap worth questioning."},
    {"topic":"introduction-to-software-integration","section":"Requests, responses and JSON","question":"After a backend release, the slots page shows an empty list. Compare the agreed contract with today's response. What broke the integration?","options":["The backend renamed slotTime to startTime without telling the frontend","The backend stopped returning slots, so the list is truly empty","The frontend should talk to the database directly to avoid this","The doctor field changed type from a string to a number"],"correct":0,"explanation":"The data is there, but a field name in the contract changed on one side only. The frontend still reads slotTime, which no longer exists, so the integration breaks.","code":"Agreed contract - GET /slots\n  { \"slots\": [ { \"slotTime\": string, \"doctor\": string } ] }\n\nFrontend code reads:  item.slotTime  and  item.doctor\n\nResponse from the API today:\n{\n  \"slots\": [\n    { \"startTime\": \"09:00\", \"doctor\": \"Dr Lee\" },\n    { \"startTime\": \"09:30\", \"doctor\": \"Dr Lee\" }\n  ]\n}"},
    {"topic":"introduction-to-software-integration","section":"Requests, responses and JSON","question":"The basket total shows \"045.0012.50\" instead of 57.50. Using the contract below, what went wrong?","options":["The field name price was renamed, so the frontend read nothing","The frontend added the items in the wrong order","The price type changed from number to text, breaking the contract","The basket has one item too many in the response"],"correct":2,"explanation":"The contract says price is a number, but the API now sends text. Adding text joins strings instead of summing numbers, so a type change broke the integration.","code":"Contract - GET /basket\n  items: array of { name: string, price: number }\n\nResponse today:\n{\n  \"items\": [\n    { \"name\": \"Check-up\", \"price\": \"45.00\" },\n    { \"name\": \"Blood test\", \"price\": \"12.50\" }\n  ]\n}\nFrontend: total = 0 + item1.price + item2.price"},
    {"topic":"introduction-to-software-integration","section":"APIs and HTTP","question":"Read this request captured in the browser. Which statement about it is correct?","options":["It asks the server to read a booking, with no body sent","It asks the server to create a booking, with JSON in the body","The JSON lines are headers and the URL is the body","It is a response, because it contains a status code"],"correct":1,"explanation":"POST is used to create, and the request carries headers and a JSON body. A response would carry a status code and response body instead.","code":"POST https://api.clinic.example/bookings\nContent-Type: application/json\nAuthorization: Bearer eyJhbGciOi...\n\n{\n  \"patientId\": 4411,\n  \"slot\": \"2026-03-02T09:30\",\n  \"reason\": \"Check-up\"\n}"},
    {"topic":"introduction-to-software-integration","section":"APIs and HTTP","question":"A developer writes four calls for a booking screen. Which call uses the wrong method for what it is meant to do?","options":["Call 1, which reads slots and so should use POST","Call 4, which creates a patient and so should use GET","Call 3, which reads a booking and so should use POST","Call 2, which creates a booking with GET instead of POST"],"correct":3,"explanation":"The lesson describes GET for reading and POST for creating. Call 2 tries to create a booking with GET.","code":"Call 1 - show the list of free slots\n  GET  /slots?date=2026-03-02\n\nCall 2 - create a booking\n  GET  /bookings?patient=4411&slot=09:30\n\nCall 3 - show one booking's details\n  GET  /bookings/8812\n\nCall 4 - create a patient record\n  POST /patients   { \"name\": \"Ana Silva\" }"},
    {"topic":"introduction-to-software-integration","section":"Frontend, backend and database","question":"A trainee draws this design for a clinic app. What is wrong with it?","options":["The booking API should not read or write the database","The backend should never call an external payment service","The browser app talks to the database directly, bypassing the backend","Business rules belong in the browser app, not the API"],"correct":2,"explanation":"The frontend never talks to the database directly; it goes through the backend, which holds the business logic and exposes APIs.","code":"Design sketch - clinic app\n[Browser app] --HTTP--> [Booking API] --SQL--> [Bookings DB]\n[Browser app] --SQL---> [Bookings DB]   (for faster reports)\n[Booking API] --HTTP--> [Payment service]\n\nDesign notes:\n- Booking API holds the business rules\n- Browser app shows screens and calls the API\n- Reports screen reads the database directly to save time"},
    {"topic":"introduction-to-software-integration","section":"Frontend, backend and database","question":"A booking rule is coded as below. Which layer should hold the rule \"no more than 8 guests per booking\"?","options":["The backend, because it holds the business logic behind the API","Only the frontend, because the browser stops bad input first","The database alone, because that is where the data is stored","Neither, because rules belong only in the README"],"correct":0,"explanation":"The backend is the server that holds business logic. A check only in the browser can be skipped by anyone who calls the API another way.","code":"// Browser app (booking form)\nif (guests > 8) {\n  showError(\"Max 8 guests\");\n  return;          // stop here, never call the API\n}\nawait api.post(\"/bookings\", form);\n\n// Booking API\n// saves whatever it receives to the database"},
    {"topic":"introduction-to-software-integration","section":"What integration means","question":"A sprint board lists these tasks. Which one is integration work?","options":["T2, renaming variables in the discount helper","T4, writing unit tests for the date formatter","T8, adding a loading spinner to the slots page","T3, connecting the API to the SMS service"],"correct":3,"explanation":"Integration is connecting separate components so they work as one system. Only T3 connects the backend to another service.","code":"Sprint 14 - tasks\nT1  Change the colour of the booking button\nT2  Rename variables in the discount helper\nT3  Connect the booking API to the SMS reminder service\nT4  Write unit tests for the date formatter\nT5  Fix a typo in the confirmation screen\nT6  Tidy up the README headings\nT7  Refactor the CSS for the footer\nT8  Add a loading spinner to the slots page"},
    {"topic":"introduction-to-software-integration","section":"Dependencies and environment variables","question":"The app works locally but fails in the testing environment. Read the log. What is the cause?","options":["The payment key was committed to the code by mistake","The API_URL environment variable is not set in testing","The SMS feature flag is turned off in testing","The backend renamed the slots field in its response"],"correct":1,"explanation":"API_URL is undefined, so requests go to \"undefined/slots\". Environment variables hold configuration like API URLs that change between environments, and this one is missing in testing.","code":"[testing] 10:02:11 starting booking-web v2.4.0\n[testing] 10:02:11 loading config...\n[testing] 10:02:12 PAYMENT_KEY = ********\n[testing] 10:02:12 FEATURE_SMS = false\n[testing] 10:02:12 API_URL = undefined\n[testing] 10:02:13 GET undefined/slots\n[testing] 10:02:13 ERROR: request failed - invalid URL\n[testing] 10:02:13 slots page shows \"No slots\""},
    {"topic":"introduction-to-software-integration","section":"Dependencies and environment variables","question":"A pull request adds this config file. What should the reviewer object to?","options":["A live secret is committed, and the URL is fixed instead of configurable","The page size should be a secret and kept out of the code","SMS should be enabled through a database query instead","Nothing, a single config file works for every environment"],"correct":0,"explanation":"Secrets should never be committed to the code, and values like the API URL change between environments, so they belong in environment variables.","code":"// src/config.js  (committed to the repository)\nexport const config = {\n  apiUrl: \"http://localhost:5000\",\n  paymentSecretKey: \"sk_live_9f2a7c1e4b...\",\n  smsEnabled: true,\n  pageSize: 20,\n};\n// used the same way in dev, testing,\n// staging and production"},
    {"topic":"introduction-to-software-integration","section":"Dependencies and environment variables","question":"Here are the API_URL values set for each environment. Which one is a problem?","options":["Dev points at a local API on the developer's machine","Staging has its own API separate from production","Testing points at the production API","Production points at the production API"],"correct":2,"explanation":"Environment variables let the same code run anywhere with the right settings for each place. Testing pointing at production means QA's tests would hit the real system.","code":"Environment variables - booking-web\n\nEnvironment   API_URL\n-----------   ----------------------------------\nDev           http://localhost:5000\nTesting       https://api.prod.clinic.example\nStaging       https://api.staging.clinic.example\nProduction    https://api.prod.clinic.example\n\n(Same code is deployed to every environment.)"},
    {"topic":"introduction-to-software-integration","section":"Dependencies and environment variables","question":"A build that passed yesterday fails today with no code changes from the team. What kind of problem does this log point to?","options":["An environment variable is missing in the build","A dependency changed underneath the app","The data contract with the backend changed","A secret was committed to the code"],"correct":1,"explanation":"Dependencies are the libraries an application relies on. The date-helper library moved to a new version that renamed a function, which breaks the build.","code":"$ npm run build\n> booking-web@2.4.0 build\nInstalling packages...\n  date-helper  3.1.0 -> 4.0.0 (latest)\nCompiling src/slots.js\nERROR in src/slots.js line 14:\n  formatSlot is not a function\n  (date-helper 4.0.0 renamed formatSlot to formatTime)\nBuild failed."},
    {"topic":"introduction-to-software-integration","section":"Postman and Swagger","question":"A bug report says the doctor list is empty. The tester checks the API in Postman. Where is the bug most likely to be?","options":["In the API, because Postman shows two doctors only","In the database, because the list in Postman is empty","In Postman, because it hides the real response","In the frontend, because the API returns the doctors correctly"],"correct":3,"explanation":"Postman proves the API returns the doctors. Since the data reaches the frontend's door correctly, the empty page points to the frontend.","code":"Bug: \"Doctors page shows no doctors\"\n\nPostman\n  GET https://api.test.clinic.example/doctors\n  Status: 200 OK\n  Response body:\n  [\n    { \"id\": 1, \"name\": \"Dr Lee\" },\n    { \"id\": 2, \"name\": \"Dr Osei\" }\n  ]"},
    {"topic":"introduction-to-software-integration","section":"Postman and Swagger","question":"The same doctor list bug is reported in another environment. This time Postman shows the response below. Where should the investigation focus?","options":["The frontend, because the API returns the doctors correctly","Postman, because it sent the request to the wrong method","The backend and its database, because the API itself fails","The browser, because it caches an empty doctor list"],"correct":2,"explanation":"Calling the API directly in Postman takes the frontend out of the picture. The API itself returns an error about the database, so the backend side is at fault.","code":"Bug: \"Doctors page shows no doctors\"\n\nPostman\n  GET https://api.staging.clinic.example/doctors\n  Status: 500 Internal Server Error\n  Response body:\n  {\n    \"error\": \"relation \\\"doctors\\\" does not exist\"\n  }"},
    {"topic":"introduction-to-software-integration","section":"Postman and Swagger","question":"A new developer opens the page below. Which tool is she most likely using?","options":["Swagger (OpenAPI), which documents the API and lets you try requests","Postman, which only saves collections of requests by hand","A README, which runs the requests against the database","An environment variable file listing the API's URLs"],"correct":0,"explanation":"Swagger (OpenAPI) documents an API's endpoints and often lets you try requests from the browser, as the \"Try it out\" buttons show.","code":"Clinic Booking API  v2\nBase URL: https://api.test.clinic.example\n\nGET    /slots          List free slots       [Try it out]\nPOST   /bookings       Create a booking      [Try it out]\nGET    /bookings/{id}  Get one booking       [Try it out]\nDELETE /bookings/{id}  Cancel a booking      [Try it out]\n\nSchemas: Booking, Slot, Error"},
    {"topic":"introduction-to-software-integration","section":"Postman and Swagger","question":"A tester describes her workflow below. What has she built in Postman?","options":["A Swagger page that documents every endpoint","A data contract the backend must follow","A set of environment variables for testing","A collection of saved requests she can re-run"],"correct":3,"explanation":"Postman lets you send requests by hand, inspect responses and save collections of requests to re-run.","code":"My regression routine for the booking API\n1. Open the saved group \"Booking API - smoke\"\n2. It holds 6 requests:\n   - GET slots, POST booking, GET booking\n   - DELETE booking, GET doctors, POST patient\n3. Click \"Run\" to send all 6 again\n4. Compare each response with last week's\n5. Note any status code or field that changed\n6. Repeat after every backend release"},
    {"topic":"introduction-to-software-integration","section":"Practical: connect a frontend to an API","question":"A trainee writes up the integration practical. Which step is missing compared with what the practical asks?","options":["Displaying the API response on the page","Validating the API response with Postman","Changing a field name in the response","Observing how the frontend breaks"],"correct":1,"explanation":"The practical asks you to connect the frontend, display the response, validate it with Postman, then change a field name and observe the break. Postman validation is the step not done.","code":"Practical write-up - connect a frontend to an API\n1. Cloned the frontend and set API_URL to the test API\n2. Called GET /slots from the slots page\n3. Displayed the response as a list of times\n4. Took a screenshot of the working page\n5. Changed the backend to rename \"time\" to \"slotTime\"\n6. Watched the slots page go blank\n7. Wrote down why the page broke"},
    {"topic":"introduction-to-software-integration","section":"Requests, responses and JSON","question":"The frontend team and backend team agree the document below before building. What is it, and what happens if one side changes it alone?","options":["A data contract; a one-sided change breaks the integration","A README; a one-sided change only affects new engineers","A defect report; a one-sided change raises its severity","An environment variable; a one-sided change needs a restart"],"correct":0,"explanation":"A data contract describes exactly which fields a request and response contain and their types. If either side changes it without the other knowing, the integration breaks.","code":"POST /bookings\nRequest\n  patientId   (number)   required\n  slot        (string)   required, e.g. \"2026-03-02T09:30\"\n  reason      (string)   optional\nResponse\n  bookingId   (number)\n  status      (string)   \"confirmed\" or \"waitlisted\""},
    {"topic":"introduction-to-software-integration","section":"Requests, responses and JSON","question":"A frontend sends this request and receives this reply. Which field breaks the contract shown on top?","options":["date, which is sent as a string instead of a number","notes, which is optional and so must be left out","guests, which is sent as text instead of a number","patientId, which is sent as a number instead of text"],"correct":2,"explanation":"The contract says guests is a number, but the frontend sent \"3\" as text. Date is meant to be a string and notes is allowed.","code":"Contract: guests is a number; date is a string; notes is optional\n\nRequest sent by the frontend:\n{\n  \"patientId\": 4411,\n  \"date\": \"2026-03-02\",\n  \"guests\": \"3\",\n  \"notes\": \"Wheelchair access\"\n}\nReply: { \"error\": \"guests must be a number\" }"},
    {"topic":"introduction-to-software-integration","section":"Why should you know this?","question":"Read this support thread. Which lesson use case does it match, and what was the root cause?","options":["The app fails in testing because an environment variable is missing","The frontend shows an empty list because the API renamed a field","Postman proves the database is empty, so there are no orders","A library update renamed a function and broke the build"],"correct":1,"explanation":"This is the lesson's first use case: an API renamed a field, so the frontend reads a name that no longer exists and shows an empty list.","code":"Support thread - \"Orders page empty since Tuesday\"\n10:05 Support: customers see an empty orders list\n10:20 Frontend dev: nothing changed in the frontend\n10:31 Backend dev: we tidied the API on Tuesday\n10:32 Backend dev: \"orderList\" is now just \"orders\"\n10:40 Frontend dev: we still read response.orderList\n10:41 Frontend dev: so we get undefined -> empty list\n10:50 Lead: who agreed this change?"},
    {"topic":"introduction-to-software-integration","section":"Frontend, backend and database","question":"A new engineer sorts these jobs by layer. Which sorting is correct?","options":["Frontend: J1, J2, J5. Backend: J4. Database: J3, J6","Frontend: J1, J5. Backend: J4, J6. Database: J2, J3","Frontend: J1. Backend: J2, J4, J5. Database: J3, J6","Frontend: J1, J5. Backend: J2, J4. Database: J3, J6"],"correct":3,"explanation":"The frontend is the user interface, the backend holds business logic and exposes APIs, and the database stores the data.","code":"Jobs to sort\nJ1  Render the booking form in the browser\nJ2  Check the patient has no other booking that hour\nJ3  Store each booking permanently\nJ4  Expose POST /bookings to the app\nJ5  Show a red error message under the date field\nJ6  Keep the full history of past bookings\n(Each job belongs to exactly one layer.)"},
    {"topic":"introduction-to-software-integration","section":"Dependencies and environment variables","question":"Why does the lesson put values such as API URLs and keys into environment variables?","options":["So the frontend can read the database without going through an API","So secrets are easier to commit and share in the repository","So the same code can run in every environment with its own settings","So each environment needs its own copy of the source code"],"correct":2,"explanation":"Environment variables hold configuration that changes between environments, such as API URLs and keys, so the same code can run anywhere."},
    {"topic":"introduction-to-software-integration","section":"Frontend, backend and database","question":"Which statement about frontend, backend and database is FALSE?","options":["The frontend may query the database directly to save a network call","The backend is the server that holds business logic and exposes APIs","The database is where the application's data is stored","The frontend is the user interface in the browser or app"],"correct":0,"explanation":"The lesson states the frontend never talks to the database directly; it always goes through the backend."},
    {"topic":"introduction-to-software-integration","section":"Postman and Swagger","question":"A user reports wrong prices on the checkout page. What is the quickest way to learn whether the frontend or the API is at fault?","options":["Rewrite the checkout page and see whether the bug goes away","Read the database tables directly from the browser app","Change the API's field names and watch what the page does","Call the price endpoint in Postman and inspect the raw response"],"correct":3,"explanation":"Sending the request by hand in Postman shows what the API really returns. If it is right, the frontend is at fault; if it is wrong, the API is."},
    {"topic":"introduction-to-software-integration","section":"Postman and Swagger","question":"A team wants new developers to browse every endpoint with its fields and try calls without installing anything. Which tool fits best?","options":["A Postman collection on one tester's laptop","Swagger (OpenAPI)","An environment variables file","A data contract in an email thread"],"correct":1,"explanation":"Swagger (OpenAPI) documents an API and often lets you try requests from the browser."},
    {"topic":"introduction-to-software-integration","section":"APIs and HTTP","question":"Which list contains only parts of an HTTP request, as the lesson describes it?","options":["Method, URL, headers and sometimes a body","Status code, URL, headers and a response body","Method, status code, database and a body","URL, environment variable, status code and body"],"correct":0,"explanation":"A client sends a method, a URL, headers and sometimes a body. The status code and response body come back from the server."},
    {"topic":"introduction-to-software-integration","section":"What integration means","question":"Why does the lesson say integration is where many real-world bugs live?","options":["Integration code is always written by the least experienced engineers","Integration happens only in production, where nobody tests","Bugs appear where separately built parts must agree to work together","Each component is untested until it is connected to others"],"correct":2,"explanation":"Almost every application is made of parts that must work together, and mismatches between those parts, such as a renamed field or missing setting, break the whole system."},
    {"topic":"introduction-to-software-integration","section":"Dependencies and environment variables","question":"A developer must give the testing environment a new payment API key. What is the right approach?","options":["Hard-code it in the config file and commit it to the repository","Set it as an environment variable in testing, not in the code","Paste it into the README so testers can find it quickly","Store it in the frontend so the browser can call payments"],"correct":1,"explanation":"Keys change between environments and are secrets. They belong in environment variables, and secrets should never be committed to the code."},
    {"topic":"introduction-to-software-integration","section":"Requests, responses and JSON","question":"The backend team wants to change a response field from a number to text. What should happen first?","options":["Release it quietly, since JSON accepts both numbers and text","Ask the frontend to read the database to get the old number","Nothing, type changes never affect the other side","Agree the contract change with the frontend team before releasing"],"correct":3,"explanation":"A data contract fixes the fields and their types. If either side changes it without the other knowing, the integration breaks."},
    {"topic":"introduction-to-software-integration","section":"APIs and HTTP","question":"What does the server send back after receiving an HTTP request, according to the lesson?","options":["A method, a URL and headers","An environment variable and a key","A status code and a response body","A Swagger page and a collection"],"correct":2,"explanation":"The client sends a method, URL, headers and sometimes a body; the server returns a status code and a response body."},
    {"topic":"introduction-to-software-integration","section":"Dependencies and environment variables","question":"Which statement about dependencies and environment variables is FALSE?","options":["Secrets may be committed if the repository is private","Dependencies include the libraries and services an app relies on","Environment variables hold settings that change between environments","The same code can run anywhere when settings come from the environment"],"correct":0,"explanation":"The lesson states secrets should never be committed to the code, with no exception for private repositories."},
    {"topic":"software-testing-fundamentals","section":"Levels of testing","question":"A test plan for an online shop lists these checks. Which one is an integration test?","options":["TC-03","TC-04","TC-01","TC-07"],"correct":0,"explanation":"Integration testing checks connected components, such as the order service talking to the payment service. TC-01, 02 and 06 are unit tests; TC-04 and 07 are system tests; TC-05 is acceptance.","code":"Test plan - shop v3.2\nTC-01  calculateDiscount(100, 10) returns 90\nTC-02  formatPrice(5) returns \"$5.00\"\nTC-03  The order service sends the charge to the payment service\n       and stores the payment ID it gets back\nTC-04  A customer browses, adds to basket, pays and gets an email\nTC-05  The store manager confirms the checkout suits her shop\nTC-06  isValidEmail(\"ana@\") returns false\nTC-07  The whole returns workflow can be completed end to end"},
    {"topic":"software-testing-fundamentals","section":"Levels of testing","question":"Using the same lesson definitions, how would you classify TC-04 and TC-05 below?","options":["TC-04 is acceptance testing; TC-05 is system testing","Both are system tests, since both use the full build","TC-04 is system testing; TC-05 is acceptance testing","Both are integration tests, since services are joined"],"correct":2,"explanation":"System testing checks the complete application workflow. Acceptance testing asks whether it meets business and user expectations, which is what the manager judges.","code":"Test plan - shop v3.2 (extract)\nTC-04  Tester runs the full build: browse, add to basket,\n       pay, receive the confirmation email.\n       Pass if every step completes.\nTC-05  Store manager uses the full build for a day of\n       real orders and decides whether it meets the\n       shop's needs.\n       Pass if the manager signs it off.\nBoth use the complete application on staging."},
    {"topic":"software-testing-fundamentals","section":"Positive, negative and edge cases","question":"The rule is \"quantity must be 1 to 10\". A tester wrote these cases. Which important boundary case is missing?","options":["2, one more than the minimum","11, one more than the maximum","4, a typical valid value","7, another typical valid value"],"correct":1,"explanation":"Edge cases test the limits: zero, the maximum allowed value and one more than the maximum. The cases cover 0, 1 and 10 but never try 11.","code":"Field: quantity (allowed 1-10)\nCase  Input  Expected\nC1    3      Accepted\nC2    1      Accepted\nC3    10     Accepted\nC4    0      Rejected with a clear message\nC5    -2     Rejected with a clear message\nC6    \"abc\"  Rejected with a clear message\nC7    5      Accepted"},
    {"topic":"software-testing-fundamentals","section":"Positive, negative and edge cases","question":"How many of these test cases are negative tests?","options":["Three","Five","Two","Four"],"correct":3,"explanation":"Negative tests use invalid inputs and expect a safe, clear failure: T2, T3, T5 and T7. The others use valid inputs and expect success.","code":"Sign-up form - test cases\nT1  Valid email and strong password      -> account created\nT2  Email without \"@\"                    -> clear error shown\nT3  Password left empty                  -> clear error shown\nT4  Valid details, name with an accent   -> account created\nT5  Email already registered             -> clear error shown\nT6  Valid details on a phone screen      -> account created\nT7  Age entered as \"twelve\"              -> clear error shown\nT8  Valid details, age exactly 18        -> account created"},
    {"topic":"software-testing-fundamentals","section":"Positive, negative and edge cases","question":"A tester wrote this negative test. What is wrong with the test case itself?","options":["A negative test should use a valid input such as quantity 3","It is an edge case, so it needs no expected result at all","A negative test should expect a safe, clear failure, not success","The steps should be removed, since negative tests are automated"],"correct":2,"explanation":"Negative tests use invalid inputs and expect a safe, clear failure. Expecting the order to be saved means the test passes on exactly the defect it should catch.","code":"Test case NEG-07\nTitle:    Order with a negative quantity\nInput:    quantity = -3\nSteps:    1. Add a T-shirt to the basket\n          2. Set quantity to -3\n          3. Click \"Place order\"\nExpected: Order is saved with quantity -3\n          and a refund is issued\nStatus:   Pass"},
    {"topic":"software-testing-fundamentals","section":"Expected versus actual results","question":"A test run produced the results below. How many test cases failed?","options":["Three: B-3, B-5 and B-6","Two: B-3 and B-5","One: B-3","Four: B-3, B-5, B-6 and B-7"],"correct":0,"explanation":"A test passes only if the actual result matches the expected one. B-3, B-5 and B-6 all show a different actual result.","code":"Run 42 - booking form\nID    Expected                      Actual\nB-1   \"Booking confirmed\"           \"Booking confirmed\"\nB-2   Error: \"Date is required\"     Error: \"Date is required\"\nB-3   Error: \"Max 8 guests\"         Booking saved for 9 guests\nB-4   Email sent to patient         Email sent to patient\nB-5   Slot shows as taken           Slot still shows as free\nB-6   Error: \"Invalid email\"        \"Something went wrong\"\nB-7   Price shows $40.00            Price shows $40.00"},
    {"topic":"software-testing-fundamentals","section":"Expected versus actual results","question":"Read this test case. What is the main problem with it?","options":["The actual result should be written before the steps","It has too many steps to count as a real test case","A gift card test can only be done by automation","The expected result was not stated before the test was run"],"correct":3,"explanation":"Every test case states the expected result before it is run, and passes only if the actual result matches. Deciding afterwards that it 'looks sensible' is not a real check.","code":"Test case PAY-12\nTitle:    Pay with a gift card\nSteps:    1. Add an item worth $30\n          2. Choose \"Gift card\" at checkout\n          3. Enter gift card worth $20\n          4. Click \"Pay\"\nExpected: (to be filled in after running)\nActual:   Asked to pay remaining $10 by card\nResult:   Pass, looks sensible"},
    {"topic":"software-testing-fundamentals","section":"Expected versus actual results","question":"The requirement and test result are below. What is the best conclusion?","options":["The test passes, because the developer explained the result","The mismatch may be a defect or a sign the requirement is unclear","The test is invalid, because $100 is not an edge case","The defect must be fixed by giving free delivery at $100"],"correct":1,"explanation":"A mismatch is a defect, or a sign the requirement is unclear. \"Over $100\" can be read two ways at exactly $100, so the requirement needs clarifying.","code":"Requirement R-9: \"Orders over $100 get free delivery.\"\n\nTest FD-3\nInput:    Order total exactly $100.00\nExpected: Free delivery (tester's reading)\nActual:   Delivery charged at $4.99\nNotes:    Developer says \"over $100\" means $100.01 or more.\n          Product owner not yet asked."},
    {"topic":"software-testing-fundamentals","section":"Writing a defect report","question":"A developer cannot reproduce this defect. Which missing part of the report is the main reason?","options":["Steps to reproduce","Expected result","Severity","Environment and version"],"correct":0,"explanation":"A good defect report lets someone reproduce the problem without asking questions. This one has everything except the steps to get there.","code":"Defect D-331\nTitle:     Checkout crashes with a gift card\nExpected:  Payment accepted and order confirmed\nActual:    White screen, then \"Something went wrong\"\nEnv:       Staging, build 3.2.1, Chrome 131 on Windows\nEvidence:  screenshot.png, server-log.txt\nSeverity:  High - customers cannot pay\nReporter:  QA - Priya"},
    {"topic":"software-testing-fundamentals","section":"Writing a defect report","question":"Compare the two defect reports below. Which statement is correct?","options":["A is better, because a short report is read faster","Both are equal, since both describe a search problem","B can be reproduced without questions; A cannot","B is weaker, because it lacks a screenshot of the error"],"correct":2,"explanation":"Report B has a specific title, steps, expected and actual results, environment and severity. Report A forces the developer to come back with questions.","code":"Report A\n  Title: Search is broken\n  Details: doesn't work, please fix ASAP\n\nReport B\n  Title: Search returns no results for names with an apostrophe\n  Steps: 1. Open Patients  2. Search \"O'Neil\"\n  Expected: Patient Sean O'Neil listed\n  Actual: \"No results\"; log shows a query error\n  Env: Testing, build 2.9.0 | Severity: Medium"},
    {"topic":"software-testing-fundamentals","section":"Writing a defect report","question":"Which title from this list is the best for a defect report?","options":["Title 3","Title 5","Title 2","Title 7"],"correct":1,"explanation":"The lesson asks for a short, specific title. Title 5 says what fails and how; the others are vague.","code":"Draft titles for one defect\n1. Bug!!!\n2. Booking page problem\n3. Booking fails\n4. Please look at bookings ASAP\n5. Booking for 8 guests rejected with \"Max 8 guests\" error\n6. Something is wrong somewhere in booking\n7. Booking - see screenshot\n8. Error"},
    {"topic":"software-testing-fundamentals","section":"Writing a defect report","question":"Two defects are logged with the same title. What extra field explains why the team fixed D-2 first?","options":["Environment and version, which differ between the two","Evidence, since only D-2 has a screenshot attached","Steps to reproduce, which only D-2 includes","Severity, which shows how serious the defect's impact is"],"correct":3,"explanation":"Both reports share environment, evidence and steps. Severity is the field that records that double charging customers is far more serious than a typo.","code":"D-1  Title: Typo in footer (\"Copyrigth\")\n     Steps: open any page, scroll to the footer\n     Expected: \"Copyright\"  Actual: \"Copyrigth\"\n     Env: Production 4.1\nD-2  Title: Payment taken twice when \"Pay\" is double-clicked\n     Steps: add item, double-click Pay\n     Expected: one charge  Actual: two charges\n     Env: Production 4.1\nBoth have screenshots attached."},
    {"topic":"software-testing-fundamentals","section":"Quality assurance versus quality control","question":"How many of these activities are quality control rather than quality assurance?","options":["Three: 2, 5 and 7","Five: 2, 4, 5, 7 and 8","Four: 2, 4, 5 and 7","Two: 2 and 5"],"correct":2,"explanation":"Quality control finds defects by checking the product: running suites, exploring, logging defects and checking a release. The rest change how the team works to prevent defects, which is quality assurance.","code":"Quality activities this quarter\n1. Introduced mandatory code review on every change\n2. Ran the regression suite on release candidate 5.0\n3. Agreed a Definition of Done for the team\n4. Exploratory testing of the latest refunds screen\n5. Logged 14 defects found in the testing environment\n6. Ran a workshop on writing clear acceptance criteria\n7. Checked release 5.0 against the acceptance criteria\n8. Added a test-planning step to every sprint"},
    {"topic":"software-testing-fundamentals","section":"Manual and automated testing","question":"A test lead must choose manual or automated for each task. Which choice is best?","options":["A and C automated; B and D manual","A and B automated; C and D manual","All four automated, since machines are faster","All four manual, since people judge results better"],"correct":0,"explanation":"Automated testing is fast, repeatable and good for regression (A, C). Manual testing suits exploration and usability (B, D).","code":"Tasks for release 6.0\nA  Re-check 900 existing checks after every merge\nB  Judge whether the redesigned onboarding screens feel confusing\nC  Confirm old bugs have not come back, on every build\nD  Explore a freshly built feature with no written test cases\n\nTeam: 2 testers, 1 automation engineer\nBuilds per day: about 20"},
    {"topic":"software-testing-fundamentals","section":"Manual and automated testing","question":"Read this release history. What would most reduce the repeated problem?","options":["A longer manual checklist run by the same tester","Moving the manual checklist to the day after release","Writing shorter titles on the defect reports","Automated regression tests that re-run old checks on every build"],"correct":3,"explanation":"This is the lesson's use case of a team relying only on manual testing and reintroducing old bugs. Automated tests are fast and repeatable, which makes them good for regression.","code":"Release history - shop app\nv1.2  Fixed: discount applied twice\nv1.4  Fixed: discount applied twice (again)\nv1.5  Fixed: cart empties on login\nv1.7  Fixed: cart empties on login (again)\nv1.8  Fixed: discount applied twice (third time)\nTesting approach: one tester follows a manual\nchecklist the day before each release."},
    {"topic":"software-testing-fundamentals","section":"Levels of testing","question":"A developer writes these checks alongside the code. Which level of testing are they?","options":["Integration testing","Unit testing","System testing","Acceptance testing"],"correct":1,"explanation":"Unit testing checks individual functions, such as whether the discount calculation works, without connecting to other components.","code":"// tests for price.js\ntest(\"10% off 100 is 90\", () =>\n  expect(applyDiscount(100, 10)).toBe(90));\ntest(\"0% off 50 is 50\", () =>\n  expect(applyDiscount(50, 0)).toBe(50));\ntest(\"100% off 80 is 0\", () =>\n  expect(applyDiscount(80, 100)).toBe(0));\n// no server, database or browser is started"},
    {"topic":"software-testing-fundamentals","section":"Positive, negative and edge cases","question":"An age field must accept 18 to 65. Which set of inputs tests the upper limit the way the lesson describes?","options":["Set 2","Set 4","Set 3","Set 1"],"correct":0,"explanation":"Boundary conditions test the maximum allowed value and one more than the maximum: 65 must be accepted and 66 rejected.","code":"Field: age (allowed 18-65)\n\nOption sets for the upper boundary\nSet 1: 40, 50, 60\nSet 2: 65, 66\nSet 3: 64, 100\nSet 4: 18, 65\nSet 5: 70, 80, 90\n(Pick the set that tests the maximum and one more.)"},
    {"topic":"software-testing-fundamentals","section":"Positive, negative and edge cases","question":"A negative test was run. The result is below. What should the tester record?","options":["Pass, because the upload was rejected in the end","Pass, because negative tests are meant to show errors","Fail, because the failure was not safe and clear","Blocked, because a video is not a valid test input"],"correct":2,"explanation":"Negative tests expect a safe, clear failure. Freezing, a server error and being logged out do not match the expected clear message, so the test fails.","code":"Test NEG-12 - upload a profile photo\nInput:    a 40 MB video file instead of a photo\nExpected: Clear message \"Only photos up to 5 MB\"\nActual:   Page freezes for 30 seconds, then shows\n          \"Error 500 - Internal Server Error\"\n          and the user is logged out\nEnv:      Testing, build 2.3\nStatus:   ?"},
    {"topic":"software-testing-fundamentals","section":"Practical: test and report","question":"A trainee submits this for the testing practical. What should change?","options":["Merge the severity into the title of the single report","Write a separate structured report for each defect","Remove the environment, since it is the same for all three","Send the defects by chat instead of writing a report"],"correct":1,"explanation":"The practical asks for a structured bug report for each defect. Three problems with different steps, results and likely severity need three reports.","code":"Practical submission - Ravi\nTested: booking app, build 1.3 on testing env\nDefects found: 3\n\nOne report for all three:\n\"Booking form has issues: guests accepts 0, the date\npicker allows past dates, and the confirm button does\nnothing on Safari. Please fix.\"\nSeverity: Medium"},
    {"topic":"software-testing-fundamentals","section":"Writing a defect report","question":"A bug only happens for some users. Which report field below is the most useful clue for reproducing it?","options":["Title, since it names the broken booking form","Severity, since it is marked as High impact","Expected result, since the calendar should open","Environment, since it pins the bug to Safari on iPhone"],"correct":3,"explanation":"The environment and version field records where the defect happens. Here it shows the bug is tied to Safari on iPhone, which tells the developer where to reproduce it.","code":"Defect D-512\nTitle:    Date picker does not open on the booking form\nSteps:    1. Open /book  2. Tap the date field\nExpected: Calendar opens\nActual:   Nothing happens; no error on screen\nEnv:      Production 4.2, Safari 17 on iPhone 12\nEvidence: screen recording attached\nSeverity: High - iPhone users cannot book\nNote:     Works on Chrome and on Android phones"},
    {"topic":"software-testing-fundamentals","section":"Quality assurance versus quality control","question":"Which statement about quality assurance and quality control is correct?","options":["QA finds defects in the product; QC improves the team's process","QA and QC are two names for running test cases","QA builds quality into how the team works; QC checks the product for defects","QC prevents defects, so QA is only needed after release"],"correct":2,"explanation":"Quality assurance is about the process and preventing defects. Quality control is about the product and finding defects by checking the software."},
    {"topic":"software-testing-fundamentals","section":"Levels of testing","question":"A team only runs unit tests and finds that orders fail when the order service calls the payment service. Which level of testing was missing?","options":["Integration testing of the connected services","More unit tests on the discount function","Acceptance testing by the business users","Manual exploratory testing of the colours"],"correct":0,"explanation":"Integration testing checks connected components, such as whether the order service talks to the payment service correctly. Unit tests check functions on their own."},
    {"topic":"software-testing-fundamentals","section":"Positive, negative and edge cases","question":"Why should a tester include zero, the maximum value and one more than the maximum?","options":["Typical values in the middle never contain any defects at all","Testing three values is enough to replace all other tests","Boundaries only matter in automated tests, not manual ones","Those limits are where boundary mistakes such as off-by-one errors hide"],"correct":3,"explanation":"Edge cases and boundary conditions test the limits, such as zero, the maximum allowed value and one more than the maximum, where mistakes in the rules show up."},
    {"topic":"software-testing-fundamentals","section":"Writing a defect report","question":"What is the main goal of a good defect report, as the lesson describes it?","options":["The developer can see who is to blame for the defect","Someone can reproduce the problem without asking you questions","The release can be delayed until every defect is fixed","The tester can avoid writing expected and actual results"],"correct":1,"explanation":"A good defect report lets someone reproduce the problem without needing to ask the reporter anything."},
    {"topic":"software-testing-fundamentals","section":"Manual and automated testing","question":"Which statement about manual and automated testing is FALSE?","options":["Automated testing is the best way to judge whether a screen is pleasant to use","Manual testing is good for exploration and usability","Automated testing is fast, repeatable and good for regression","Manual testing has a person follow steps and judge results"],"correct":0,"explanation":"Judging usability needs a person, which the lesson lists as a strength of manual testing. Automation suits fast, repeatable regression checks."},
    {"topic":"software-testing-fundamentals","section":"Expected versus actual results","question":"A tester's actual result differs from the expected result, and the requirement is clear. What does that mismatch mean?","options":["The test passes, since something happened","The expected result should be edited to match","It is a defect to be reported","The requirement must be rewritten first"],"correct":2,"explanation":"A test passes only if the actual result matches the expected one. With a clear requirement, the mismatch is a defect."},
    {"topic":"software-testing-fundamentals","section":"Why should you know this?","question":"A form accepts a quantity of -1 and creates an order. Which kind of test should have caught this before users did?","options":["A positive test with a typical valid quantity","A negative or boundary test with an invalid quantity","A usability review of the order form's layout","An acceptance test by the product owner only"],"correct":1,"explanation":"This is the lesson's use case of nobody testing the boundary. A negative or edge-case test with an invalid quantity expects a safe, clear failure."},
    {"topic":"software-testing-fundamentals","section":"Levels of testing","question":"Put the four levels of testing in order from the smallest scope to the widest.","options":["Integration, unit, system, acceptance","Unit, system, integration, acceptance","System, unit, integration, acceptance","Unit, integration, system, acceptance"],"correct":3,"explanation":"Unit tests check single functions, integration tests connected components, system tests the complete application, and acceptance tests whether it meets business expectations."},
    {"topic":"software-testing-fundamentals","section":"Quality assurance versus quality control","question":"A manager wants fewer defects to be created in the first place, not just more found. Which kind of change helps most?","options":["A quality control change, such as running more tests on the build","Logging every defect with a higher severity than before","A quality assurance change, such as adding reviews to the process","Skipping UAT so testers have more time for regression"],"correct":2,"explanation":"Quality assurance is about the process, preventing defects by building quality into how the team works. Quality control finds defects after they exist."},
    {"topic":"software-testing-fundamentals","section":"Writing a defect report","question":"Which list holds only items the lesson includes in a good defect report?","options":["Title, steps, expected, actual, environment, evidence, severity","Title, steps, actual, the fix, the developer's name, severity","Title, expected, actual, release notes, budget, severity","Steps, evidence, severity, architecture diagram, README"],"correct":0,"explanation":"The lesson lists a short, specific title, steps to reproduce, expected result, actual result, environment and version, evidence and severity."},
    {"topic":"documentation-fundamentals","section":"Writing a good README","question":"Read this README for a booking app. Which item from the lesson's README list is missing?","options":["Known limitations","Prerequisites","Configuration and environment variables","Where to get help"],"correct":0,"explanation":"The README covers what it is, prerequisites, setup, configuration, how to run and test, and help. It never states the app's known limitations.","code":"Clinic Booking Web\nA web app that allows clinic patients to book and cancel visits.\n\nPrerequisites: Node 20, PostgreSQL 15\nSetup:   npm install, then npm run db:setup\nConfig:  copy .env.example to .env and set API_URL and DB_URL\nRun:     npm run dev     (opens http://localhost:3000)\nTests:   npm test\nHelp:    ask in #booking-team on Slack"},
    {"topic":"documentation-fundamentals","section":"Writing a good README","question":"A new engineer follows this README and gets stuck at step 2. What is missing?","options":["Where to get help when any step fails","What the project is and who it is for","Prerequisites: the tools to install first","The known limitations of the service"],"correct":2,"explanation":"Step 2 needs tools already installed, but the README has no prerequisites. It does say what the project is, has known limitations and a help channel.","code":"Invoice Service\nGenerates PDF invoices for the billing team.\n\nSteps\n1. git clone the repository\n2. npm install\n3. npm run start\n4. Open http://localhost:4000\n\nKnown limitations: PDFs over 50 pages are slow.\nHelp: #billing-dev"},
    {"topic":"documentation-fundamentals","section":"Writing a good README","question":"A new engineer runs the app from this README, and every page fails to load data. Which README section needs improving?","options":["Prerequisites, which should also list a mobile phone","Configuration, which never names the variables or what they hold","Known limitations, which should hide the missing layout","Help, which should point to a person instead of a team"],"correct":1,"explanation":"The README tells readers to set environment variables but never says which ones or what they are for, so the app starts with no API settings.","code":"Orders Dashboard\nInternal dashboard for the sales team.\n\nPrerequisites: Node 20\nInstall:  npm install\nRun:      npm run dev\nTests:    npm test\nConfiguration: set the environment variables.\nLimitations: no mobile layout yet.\nHelp: email dashboard-team@example.com"},
    {"topic":"documentation-fundamentals","section":"Writing a good README","question":"A reviewer finds one serious problem in this README. What is it?","options":["It does not say what the project is for","It has no instructions to run the service","It lists a known limitation of the adapter","A live secret is written into the README"],"correct":3,"explanation":"Configuration should be explained, but secrets should never be committed. A production key in the README is committed with the code for anyone to read.","code":"Payments Gateway Adapter\nConnects our shop to the card payment provider.\n\nPrerequisites: Java 21, Docker\nSetup:  ./gradlew build\nConfig: set PROVIDER_URL and PROVIDER_KEY\n        PROVIDER_KEY=sk_live_83hf02kd92jf (production key)\nRun:    ./gradlew run\nLimits: no refunds yet. Help: #payments-dev"},
    {"topic":"documentation-fundamentals","section":"Technical versus functional documentation","question":"A documentation folder holds the files below. How many of them are functional documentation?","options":["Two","Four","Three","Five"],"correct":2,"explanation":"Functional docs explain what the system does for users: business rules, workflows and features (refunds rules, booking workflow, reminders guide). The other five are technical.","code":"docs/\n  architecture-overview.md    how the services connect\n  refunds-business-rules.md   who can approve which refunds\n  local-setup.md              installing and running locally\n  booking-workflow.md         the steps a receptionist follows\n  api-reference.md            every endpoint and its fields\n  feature-guide-reminders.md  what reminders do for patients\n  config-variables.md         every environment variable\n  deployment-runbook.md       how to release to production"},
    {"topic":"documentation-fundamentals","section":"Technical versus functional documentation","question":"Two readers ask for documentation. Which pair of documents suits them?","options":["1 gets the functional guide; 2 gets the technical guide","1 gets the technical guide; 2 gets the functional guide","Both get the technical guide, since it covers everything","Both get the functional guide, since both are users"],"correct":0,"explanation":"Functional docs explain workflows and business rules for users; technical docs explain architecture, setup, configuration and APIs.","code":"Request 1 - from the support team lead:\n  \"My team needs to know what happens when a patient\n   cancels late, and what fee rules apply.\"\n\nRequest 2 - from a recently hired backend engineer:\n  \"I need to know how the services connect, which\n   environment variables to set, and the API fields.\"\n\nAvailable: Functional guide, Technical guide"},
    {"topic":"documentation-fundamentals","section":"Technical versus functional documentation","question":"A writer labelled each document. Which label is wrong?","options":["Gift card steps, which describe how the system is built","Database setup, which describes what users can do","API fields for orders, which are a business workflow","Loyalty points expiry rules, which are business rules"],"correct":3,"explanation":"Business rules, such as when points expire, are functional documentation. Setup, architecture and API fields are technical.","code":"Document                                   Label\n-----------------------------------------  ----------\nHow the order service talks to payments    Technical\nSteps for staff to issue a gift card       Functional\nRules for when loyalty points expire       Technical\nHow to set up the database locally         Technical\nWhat the \"Waitlist\" feature does           Functional\nAPI fields for POST /orders                Technical\nHow a customer returns an item             Functional"},
    {"topic":"documentation-fundamentals","section":"Guides, assumptions and limitations","question":"An install guide works for its author but fails for three new starters. Read the thread. What should the author have done?","options":["Read the guide through a third time before publishing","Followed the guide on a clean machine to test it","Moved the guide out of the repository into a wiki","Removed the steps that new starters found difficult"],"correct":1,"explanation":"Installation and configuration guides should be tested by following them on a clean machine. The author's laptop already had the tools, file and access the guide forgot.","code":"#onboarding\nSam:   Step 3 fails: \"pnpm: command not found\"\nLina:  Same. Also step 5 needs a file called certs/dev.pem?\nTom:   Step 6 says use the shared DB, but I have no access.\nAuthor: Strange, it all works on my laptop.\nAuthor: I set those up months ago, forgot they were needed.\nLead:  How did you check the guide before publishing it?\nAuthor: I read it through carefully twice."},
    {"topic":"documentation-fundamentals","section":"Guides, assumptions and limitations","question":"Support keeps raising these tickets as bugs. What documentation would stop it?","options":["Documenting the UTC assumption and the export limit","Fixing both as defects and raising their severity","Testing the install guide on a clean machine","Writing more functional docs about how to book"],"correct":0,"explanation":"Documenting the assumptions software makes and its known limitations helps readers understand its boundaries, so nobody treats them as bugs.","code":"Ticket 881  \"Times look wrong for our Jamaica clinic\"\n            Cause: the app stores and shows all times in UTC\nTicket 902  \"Export stops at 10,000 rows\"\n            Cause: export is capped at 10,000 rows by design\nTicket 915  \"Times wrong again for the Kingston clinic\"\n            Cause: same as 881\nTicket 940  \"Export missing rows\"\n            Cause: same as 902\nDeveloper note: none of this is a defect."},
    {"topic":"documentation-fundamentals","section":"Documentation version control","question":"A team keeps its docs in a separate wiki. Read the incident note. What practice would have prevented it?","options":["A second wiki page that copies the setup steps","A rule that only senior engineers edit the wiki","Docs in the same repository, updated in the same change as the code","Writing all documentation once at the end of each year"],"correct":2,"explanation":"Keeping documentation in the same repository and updating it in the same change means the docs always match the version of the code they describe.","code":"Incident note - failed setup after release 3.0\n- Release 3.0 renamed DB_HOST to DATABASE_URL\n- The code change was merged on 4 March\n- The setup page lives in the team wiki\n- Nobody remembered to edit the wiki page\n- New starters followed the wiki and set DB_HOST\n- The app failed to start for every starter over two weeks\n- Rolling back to 2.9 also left the wiki showing 3.0 info"},
    {"topic":"documentation-fundamentals","section":"Documentation version control","question":"A reviewer sees this pull request. What should she ask for before approving?","options":["A separate ticket to update the docs next quarter","An update to the API docs and README in this same change","Removing the tests so the change is smaller","Moving the API docs to a wiki outside the repo"],"correct":1,"explanation":"Documentation lives with the code and is updated in the same change. The response shape changed, so the docs describing it must change too.","code":"Pull request #412 - \"Add pagination to /bookings\"\nFiles changed:\n  src/api/bookings.js         +48  -12\n  src/api/bookings.test.js    +60   -0\n  src/web/BookingList.jsx     +22   -5\nPR description:\n  /bookings now returns 20 items per page and an extra\n  \"nextPage\" field. Clients must pass ?page=N.\nDocs changed: none"},
    {"topic":"documentation-fundamentals","section":"Why documentation matters","question":"Read this handover note. Which benefit of documentation did the team lose?","options":["Rendering nicely on platforms like GitHub","Making the code run faster in production","Replacing the need for automated tests","Preserving knowledge when people leave"],"correct":3,"explanation":"Documentation preserves knowledge when people leave. Undocumented software depends on the memory of whoever wrote it, which is what this team found.","code":"Handover - month after Dev Lead left\n- Nobody knows how the nightly billing job is restarted\n- The deploy steps were \"in Marco's head\"\n- Two failed releases while we guessed the order of steps\n- A support call took 3 days: no notes on the refund rules\n- New hire took 3 weeks to run the app locally\n- We are now reading the code to rebuild the knowledge\n- Marco's code is fine; it's the know-how that's gone"},
    {"topic":"documentation-fundamentals","section":"Why documentation matters","question":"Compare the two teams' onboarding records. What best explains the difference?","options":["Team B's engineer is less experienced than Team A's engineer","Team A uses Waterfall, which always makes onboarding faster","Team A has a README that lets people run the app without help","Team B keeps its tests in the repository, which slows setup"],"correct":2,"explanation":"Good documentation speeds up onboarding and lets people run your work without needing you, as in the lesson's 15 minutes versus two days example.","code":"Team A - a recent hire, week 1\n  Day 1 09:00  cloned the repo, read the README\n  Day 1 09:15  app running locally, tests green\n  Day 1 14:00  first small fix in review\nTeam B - a recent hire, week 1\n  Day 1-2  asked six people how to set up the app\n  Day 3    found the database settings in an old chat\n  Day 4    app running; tests still failing\n  Day 5    first small fix in review"},
    {"topic":"documentation-fundamentals","section":"Markdown","question":"A writer drafts this plain section of a README. Which Markdown features would present it best?","options":["A heading, a numbered list, a code block, a table and a link","Only bold text, since Markdown has no lists or tables","A screenshot of the text, since Markdown cannot show commands","Plain paragraphs, since Markdown renders only on GitHub"],"correct":0,"explanation":"Markdown supports headings, lists, links, tables and code blocks: a heading for the section, a list for steps, a code block for the command, a table for the variables and a link to the wiki.","code":"How to run\nStep one install packages then step two start the\napp then step three run the tests.\nThe command to start is npm run dev\nEnvironment variables: API_URL is the API address,\nDB_URL is the database address, LOG_LEVEL is the\nlogging detail, all three are required\nMore help is on the team wiki page"},
    {"topic":"documentation-fundamentals","section":"Practical: document an application","question":"A trainee does the documentation practical. Which step did she skip?","options":["Listing the known limitations of the application","Keeping the README in the same repository as the code","Explaining the configuration and environment variables","Asking someone else to follow it and fixing where they got stuck"],"correct":3,"explanation":"The practical asks you to have someone else follow your instructions and fix every place they get stuck. Re-reading it yourself does not prove it works.","code":"Practical log - Maya\nMon  Wrote the README: purpose, prerequisites, setup\nMon  Added configuration with every environment variable\nTue  Added how to run it and run the tests\nTue  Listed known limitations and where to get help\nWed  Read it again herself and fixed two typos\nWed  Committed the README with the code\nThu  Marked the practical as complete"},
    {"topic":"documentation-fundamentals","section":"Writing a good README","question":"Two engineers argue about which README section a line belongs in. Where should each line go?","options":["L1 setup, L2 prerequisites, L3 configuration, L4 help, L5 limitations","L1 prerequisites, L2 setup, L3 configuration, L4 limitations, L5 help","L1 prerequisites, L2 configuration, L3 setup, L4 limitations, L5 help","L1 configuration, L2 setup, L3 prerequisites, L4 limitations, L5 help"],"correct":1,"explanation":"Required tools are prerequisites, the install script is setup, environment variables are configuration, the export cap is a known limitation and the channel is where to get help.","code":"Lines to place in the README\nL1  \"Requires Docker 25 and Python 3.12\"\nL2  \"Run ./setup.sh to install the dependencies\"\nL3  \"Set REPORT_BUCKET to the storage bucket name\"\nL4  \"Reports over 1 GB cannot be exported yet\"\nL5  \"Questions? Post in #reports-help\"\n\nSections: Prerequisites, Installation and setup,\nConfiguration, Known limitations, Where to get help"},
    {"topic":"documentation-fundamentals","section":"Why should you know this?","question":"Read this onboarding feedback. Which lesson use case does it match, and what fixes it?","options":["Out-of-date setup steps; version-controlled docs updated with the code","A missing limitation; write it down so nobody reports it as a bug","A field renamed by the API; agree a data contract with the frontend","A vague bug report; add steps to reproduce and severity"],"correct":0,"explanation":"This matches the lesson's use case of out-of-date setup steps breaking onboarding, fixed by version-controlled docs kept in the repository and updated with each change.","code":"Onboarding feedback - 3 recent starters\n- \"Setup step 4 uses a script that was deleted in March.\"\n- \"The README says Node 16; the app needs Node 20.\"\n- \"The config section lists variables we no longer use.\"\n- \"The docs describe last year's version of the app.\"\nLead's note: docs were last touched 14 months ago,\nin a folder nobody updates with code changes.\nThe code itself works fine on a clean machine."},
    {"topic":"documentation-fundamentals","section":"Technical versus functional documentation","question":"A product owner reviews a \"user guide\" draft. What is wrong with it for its intended readers?","options":["It is functional documentation; staff need technical docs","It needs more Markdown tables to suit branch staff","It is technical documentation; staff need functional docs","Nothing; staff should learn how the service is built"],"correct":2,"explanation":"Branch staff need functional documentation: workflows and business rules. The draft explains how the system is built and run, which is technical documentation.","code":"Draft - Refunds user guide (for branch staff)\n1. The refund service runs in a Docker container\n2. It reads REFUND_DB_URL at start-up\n3. POST /refunds takes orderId and amount fields\n4. Logs go to the central logging cluster\n5. Scale it to 3 replicas at month end\nMissing: when staff may approve a refund, and the\nsteps staff follow at the counter."},
    {"topic":"documentation-fundamentals","section":"Guides, assumptions and limitations","question":"A README has the section below. Which entry is NOT an assumption or a limitation?","options":["\"Cannot book more than 90 days ahead\"","\"Run npm test to execute the test suite\"","\"Assumes every clinic uses a single time zone\"","\"Imports only CSV files, not Excel\""],"correct":1,"explanation":"The test command belongs in the section on how to run it and run the tests. The other entries describe what the software assumes or where its boundaries are.","code":"Assumptions and limitations\n- Assumes every clinic uses a single time zone\n- Assumes patients have an email address\n- Cannot book more than 90 days ahead\n- Imports only CSV files, not Excel\n- Run npm test to execute the test suite\n- Reports do not include cancelled visits\n- Assumes amounts are always in JMD"},
    {"topic":"documentation-fundamentals","section":"Level 1 exit criteria","question":"A trainee's Level 1 portfolio is listed below. Which exit skill has no evidence yet?","options":["Explaining the development lifecycle","Performing basic integrations","Producing foundational documentation","Reporting defects"],"correct":3,"explanation":"Level 1 expects you to explain the lifecycle, perform basic integrations, run manual tests, report defects and produce foundational docs. No defect reports appear.","code":"Level 1 portfolio - Jordan\n- Talk: \"The SDLC from idea to production\" (lifecycle)\n- Connected a React app to the slots API (integration)\n- Validated the API with Postman (integration)\n- Ran 40 manual test cases on the booking app (testing)\n- Wrote README for the booking app (documentation)\n- Submitted test plan for review (testing)\n- Mapped the clinic app against all SDLC stages"},
    {"topic":"documentation-fundamentals","section":"Writing a good README","question":"A README opens like this. Which README item is it weakest at?","options":["Listing the prerequisites to install first","Explaining how to run it and run the tests","Saying what the project is and who it is for","Saying where to get help when stuck"],"correct":2,"explanation":"A README is the front door of a project and starts with what the project is and who it is for. This one jumps straight into prerequisites without saying what the project does.","code":"README\nPrerequisites: Node 20, Docker\nInstall:   npm install && docker compose up -d\nConfigure: API_URL (backend address), DB_URL (database)\nRun:       npm run dev\nTest:      npm test\nLimits:    no offline mode\nHelp:      #team-core"},
    {"topic":"documentation-fundamentals","section":"Why documentation matters","question":"Which statement about why documentation matters is FALSE?","options":["Good code explains itself, so documentation adds little for support","It preserves knowledge when people leave","It speeds up onboarding of new engineers","It reduces mistakes and makes the system easier to support"],"correct":0,"explanation":"The lesson says documentation makes the system easier to support and that undocumented software depends on the memory of whoever wrote it."},
    {"topic":"documentation-fundamentals","section":"Documentation version control","question":"Why does keeping documentation in the same repository as the code help when a team checks out an older release?","options":["The docs are deleted automatically for older versions","Older versions never need documentation at all","A repository can hold only one version of each file","The docs in that version describe that version of the code"],"correct":3,"explanation":"Keeping docs in the same repository and updating them in the same change means they match the version of the code they describe, including older releases."},
    {"topic":"documentation-fundamentals","section":"Guides, assumptions and limitations","question":"A team says its install guide is correct because the lead wrote it. What does the lesson say proves a guide works?","options":["The seniority of the person who wrote it","Following it step by step on a clean machine","Reading it carefully without running anything","Having it reviewed by the product owner only"],"correct":1,"explanation":"Installation and configuration guides should be tested by following them on a clean machine, where nothing is already set up."},
    {"topic":"documentation-fundamentals","section":"Technical versus functional documentation","question":"Which statement about technical and functional documentation is correct?","options":["Technical explains how it is built and run; functional explains what it does for users","Technical explains what users can do; functional explains the architecture","Functional covers setup and configuration; technical covers business rules","They are the same thing written for two different audiences"],"correct":0,"explanation":"Technical documentation covers architecture, setup, configuration and APIs. Functional documentation covers features, workflows and business rules."},
    {"topic":"documentation-fundamentals","section":"Markdown","question":"Why is Markdown a good fit for a project's README?","options":["It runs the setup steps automatically when opened","It stores secrets safely alongside the code","It is simple text that renders nicely on platforms like GitHub","It replaces the need for a configuration section"],"correct":2,"explanation":"Markdown is a simple text format that supports headings, lists, links, tables and code blocks, and it renders nicely on platforms like GitHub."},
    {"topic":"documentation-fundamentals","section":"Guides, assumptions and limitations","question":"A developer asks, \"Why write down a limitation? Users will hit it anyway.\" What is the best answer?","options":["So the limitation is fixed automatically in the next release","So readers know the software's boundaries and don't treat them as bugs","So the README is longer and looks more complete","So the team can skip testing that part of the app"],"correct":1,"explanation":"Documenting known limitations lets readers understand the software's boundaries, so nobody wastes time treating them as bugs."},
    {"topic":"documentation-fundamentals","section":"Documentation version control","question":"A developer changes how the app is configured. When should the setup docs be updated?","options":["At the end of the quarter, in a separate docs sprint","Only when a new engineer complains they are wrong","After release, by the support team in their wiki","In the same change as the code, in the same repository"],"correct":3,"explanation":"Documentation should live in the same repository as the code and be updated in the same change, so it always matches the code."},
    {"topic":"documentation-fundamentals","section":"Practical: document an application","question":"What is the real test that your documentation is good enough in the practical?","options":["The README is longer than every other file in the project","You can install and run the app from your own laptop","Another engineer can install and run the app using only your docs","The docs use every Markdown feature at least once"],"correct":2,"explanation":"The practical's goal is that another engineer can install and run the application independently from your documentation."},
    {"topic":"documentation-fundamentals","section":"Writing a good README","question":"Which list contains only items the lesson says a README should cover?","options":["Prerequisites, setup, configuration, how to run and test, known limitations","Prerequisites, production passwords, setup, how to run, team salaries","Setup, defect reports, test case results, how to run, known limitations","Architecture diagrams only, with setup left to new engineers to find out"],"correct":0,"explanation":"The README list is: what it is and who it's for, prerequisites, setup, configuration, how to run it and its tests, known limitations and where to get help."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
