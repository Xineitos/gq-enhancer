import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "sdlc-delivery",
  "domain": "sdlc-foundations",
  "idPrefix": "sdlc.m.found",
  "questions": [
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "The SDLC stages",
      "question": "A team starts coding before anyone has talked to the users. Which stage did they skip?",
      "options": [
        "Operations",
        "Release",
        "Integration",
        "Requirements and discovery"
      ],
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
      "options": [
        "Development",
        "User acceptance testing",
        "Design",
        "Discovery"
      ],
      "correct": 1,
      "explanation": "UAT."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "The SDLC stages",
      "question": "After go-live, the team monitors errors and ships small fixes. Which stage?",
      "options": [
        "Operations and maintenance",
        "Discovery",
        "Design",
        "UAT"
      ],
      "correct": 0,
      "explanation": "Operations."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "The SDLC stages",
      "question": "The team draws architecture and decides which database to use. Which stage?",
      "options": [
        "Operations",
        "UAT",
        "Release",
        "Planning and design"
      ],
      "correct": 3,
      "explanation": "Design."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "The SDLC stages",
      "question": "A team leaves all testing until the last week and finds dozens of integration bugs. What did they ignore?",
      "options": [
        "Testing is unnecessary",
        "Bugs are normal and fine",
        "Integration and testing should happen incrementally",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Incremental."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "The SDLC stages",
      "question": "A team writes all the documentation in the final week. What principle did they miss?",
      "options": [
        "Docs aren't needed",
        "Docs come first only",
        "Documentation is continuous throughout the lifecycle",
        "Nothing"
      ],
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
      "options": [
        "Waterfall",
        "Big bang",
        "Freezing",
        "Iterative development"
      ],
      "correct": 3,
      "explanation": "Iterative."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Roles and responsibilities",
      "question": "Who should clarify what a 'priority booking' means to the business?",
      "options": [
        "The database",
        "The DevOps engineer",
        "No one",
        "The product owner or business analyst"
      ],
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
      "options": [
        "Nothing",
        "Everyone shares responsibility for quality",
        "Testers do everything",
        "Quality is optional"
      ],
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
      "options": [
        "Functional",
        "A test case",
        "A release note",
        "Non-functional (security)"
      ],
      "correct": 3,
      "explanation": "Security NFR."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Functional and non-functional requirements",
      "question": "A feature works but takes 20 seconds to load. Which requirement type is it failing?",
      "options": [
        "Functional",
        "Non-functional (performance)",
        "Neither",
        "Methodology"
      ],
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
      "options": [
        "The ticket exists",
        "Someone liked the idea",
        "Tests passing and documentation updated",
        "The design is drafted"
      ],
      "correct": 2,
      "explanation": "DoD items."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Definition of Ready and Definition of Done",
      "question": "Which belongs in a Definition of Ready?",
      "options": [
        "Deployed to production",
        "Clear acceptance criteria and no open blockers",
        "Release notes written",
        "Retrospective held"
      ],
      "correct": 1,
      "explanation": "DoR items."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Environments",
      "question": "A tester finds a bug in the testing environment before it reaches users. Why are separate environments useful here?",
      "options": [
        "They aren't useful",
        "They slow users",
        "Problems are caught before production",
        "They replace testing"
      ],
      "correct": 2,
      "explanation": "Isolation."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Environments",
      "question": "Staging uses a different database version from production, and a migration fails only in production. What's the lesson?",
      "options": [
        "Staging should match production as closely as possible",
        "Staging is useless",
        "Skip staging",
        "Production should match dev"
      ],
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
      "options": [
        "Production is fine",
        "The development or testing environment",
        "No environment",
        "The user's computer"
      ],
      "correct": 1,
      "explanation": "Safe environments."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Practical: map an application to the SDLC",
      "question": "Mapping an app to the SDLC, you find no evidence of UAT. What does that show?",
      "options": [
        "Nothing",
        "A gap: business acceptance wasn't recorded",
        "UAT isn't a stage",
        "The app is perfect"
      ],
      "correct": 1,
      "explanation": "Gaps."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Practical: map an application to the SDLC",
      "question": "What three things do you record for each SDLC stage in the mapping?",
      "options": [
        "What was done, who did it and what evidence exists",
        "Only the date",
        "Only the cost",
        "Only the team name"
      ],
      "correct": 0,
      "explanation": "Mapping."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Why should you know this?",
      "question": "Why does knowing the SDLC help when a feature is 'done' in code?",
      "options": [
        "It doesn't",
        "It makes coding faster",
        "It replaces testing",
        "It shows what's still missing before it's truly done"
      ],
      "correct": 3,
      "explanation": "Completeness."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "The SDLC stages",
      "question": "Which stage comes immediately after UAT?",
      "options": [
        "Release and deployment",
        "Discovery",
        "Design",
        "Integration"
      ],
      "correct": 0,
      "explanation": "Order."
    },
    {
      "topic": "introduction-to-the-software-development-lifecycle",
      "section": "Methodologies",
      "question": "What's the main risk of Waterfall when requirements change late?",
      "options": [
        "None",
        "It's too flexible",
        "It has no stages",
        "Changes are slow and costly because earlier stages are finished"
      ],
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
      "options": [
        "Faster pages",
        "Better security",
        "Exposing the database and bypassing business rules",
        "No risk"
      ],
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
      "options": [
        "Only a status code",
        "Only a database table",
        "A screenshot",
        "Method, URL, headers and sometimes a body"
      ],
      "correct": 3,
      "explanation": "Request."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Requests, responses and JSON",
      "question": "The backend renames 'slotTime' to 'startTime' without telling the frontend team. What happens?",
      "options": [
        "Nothing",
        "The frontend shows blanks or breaks",
        "It speeds up",
        "It fixes itself"
      ],
      "correct": 1,
      "explanation": "Contract break."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Requests, responses and JSON",
      "question": "The API now returns price as text instead of a number, and totals break. What changed?",
      "options": [
        "The URL",
        "The method",
        "Nothing",
        "A field's type in the data contract"
      ],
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
      "options": [
        "The code",
        "A database",
        "A font",
        "An environment variable in the testing environment"
      ],
      "correct": 3,
      "explanation": "Env var."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Dependencies and environment variables",
      "question": "A developer commits the payment provider's secret key to the repository. What should they have done?",
      "options": [
        "Kept it in environment configuration or a secrets store",
        "Nothing; it's fine",
        "Emailed it instead",
        "Posted it in chat"
      ],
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
      "options": [
        "It doesn't",
        "To confuse developers",
        "For decoration",
        "Each environment has its own URLs, keys and settings"
      ],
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
      "options": [
        "Git",
        "Markdown",
        "A spreadsheet",
        "Swagger / OpenAPI docs"
      ],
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
      "options": [
        "Renaming a CSS class",
        "Connecting the backend to an email service",
        "Choosing a logo",
        "Writing a comment"
      ],
      "correct": 1,
      "explanation": "Integration."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "What integration means",
      "question": "Why do integration bugs often appear late if integration is left to the end?",
      "options": [
        "Integration never has bugs",
        "Mismatches between components aren't discovered until they're connected",
        "Testing finds everything early",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Late discovery."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Practical: connect a frontend to an API",
      "question": "In the practical, you change a field name in the API response. What do you expect to observe?",
      "options": [
        "Nothing",
        "Faster loading",
        "The frontend breaks or shows missing data",
        "A new feature"
      ],
      "correct": 2,
      "explanation": "Contract."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Practical: connect a frontend to an API",
      "question": "After connecting the frontend, how do you prove the API response itself is correct?",
      "options": [
        "Trust the UI",
        "Ask the user",
        "Skip it",
        "Check it directly in Postman"
      ],
      "correct": 3,
      "explanation": "Validate."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Why should you know this?",
      "question": "A frontend shows an empty list after an API change. What's the most likely cause?",
      "options": [
        "The user's browser",
        "The database is empty always",
        "Nothing",
        "A broken data contract between frontend and API"
      ],
      "correct": 3,
      "explanation": "Contracts."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Why should you know this?",
      "question": "An app works locally but fails in the testing environment. What should you check early?",
      "options": [
        "Environment variables and configuration",
        "The logo",
        "The font",
        "The developer's mood"
      ],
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
      "options": [
        "It's decoration",
        "It's never needed",
        "To slow teams",
        "Either side changing it alone breaks the integration"
      ],
      "correct": 3,
      "explanation": "Shared contract."
    },
    {
      "topic": "introduction-to-software-integration",
      "section": "Dependencies and environment variables",
      "question": "Where should the list of required environment variables be documented?",
      "options": [
        "Nowhere",
        "In the README or configuration guide",
        "In a private chat",
        "In the code only as secrets"
      ],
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
      "options": [
        "Only CSS files",
        "Only images",
        "Only tests",
        "Frontend, backend, database and external services"
      ],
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
      "options": [
        "Tomorrow only",
        "Exactly 30 days ahead (and 31)",
        "Next week only",
        "Last year"
      ],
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
      "options": [
        "Always blame the developer",
        "Clarify the requirement before deciding it's a defect",
        "Delete the test",
        "Ignore it"
      ],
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
      "options": [
        "Booking broken",
        "Bug!!!",
        "Booking form accepts 9 guests when the limit is 8",
        "Something wrong"
      ],
      "correct": 2,
      "explanation": "Specific."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Writing a defect report",
      "question": "A developer can't reproduce a reported bug. Which part of the report was probably weak?",
      "options": [
        "The title's font",
        "The tester's name",
        "Steps to reproduce (and environment)",
        "The date"
      ],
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
      "options": [
        "One vague email",
        "Nothing",
        "A new feature",
        "A structured defect report for each one"
      ],
      "correct": 3,
      "explanation": "Reports."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Why should you know this?",
      "question": "A form accepts a negative number of guests. Which test should have caught it?",
      "options": [
        "A load test",
        "A spelling test",
        "A boundary or negative test",
        "A smoke test"
      ],
      "correct": 2,
      "explanation": "Use case."
    },
    {
      "topic": "software-testing-fundamentals",
      "section": "Why should you know this?",
      "question": "Why does a structured bug report get fixed faster?",
      "options": [
        "It's longer",
        "It uses capitals",
        "It's urgent",
        "The developer can reproduce it without asking questions"
      ],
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
      "options": [
        "Boundaries are rare",
        "Users never reach them",
        "No reason",
        "Off-by-one and limit logic is easy to get wrong"
      ],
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
      "options": [
        "Unit and integration",
        "System testing and acceptance testing",
        "Smoke and unit",
        "Load and unit"
      ],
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
      "options": [
        "The system depended on undocumented knowledge",
        "Nothing",
        "Deployment is automatic",
        "Docs were perfect"
      ],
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
      "options": [
        "By following it on a clean machine",
        "By re-reading it",
        "By making it longer",
        "It can't be tested"
      ],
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
      "options": [
        "Delete the wiki",
        "Keep docs in the same repository and update them in the same change",
        "Update docs once a year",
        "Stop writing docs"
      ],
      "correct": 1,
      "explanation": "Docs with code."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Documentation version control",
      "question": "A pull request changes an API but not its docs. What should the reviewer ask for?",
      "options": [
        "Nothing",
        "A separate repo",
        "A new logo",
        "Update the docs in the same change"
      ],
      "correct": 3,
      "explanation": "Same change."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Documentation version control",
      "question": "Why does keeping docs in version control help when rolling back a release?",
      "options": [
        "It doesn't",
        "It deletes docs",
        "It's slower",
        "The docs roll back with the code they describe"
      ],
      "correct": 3,
      "explanation": "Versioned docs."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Practical: document an application",
      "question": "A colleague follows your README and needs to ask three questions. What do you do?",
      "options": [
        "Answer verbally only",
        "Ignore them",
        "Delete the README",
        "Add the answers to the documentation"
      ],
      "correct": 3,
      "explanation": "Fix gaps."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Practical: document an application",
      "question": "What proves your documentation works in the practical?",
      "options": [
        "It's long",
        "It has images",
        "You wrote it quickly",
        "Another engineer installs and runs the app from it alone"
      ],
      "correct": 3,
      "explanation": "Independent use."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Level 1 exit criteria",
      "question": "Which Level 1 skill does the documentation practical demonstrate?",
      "options": [
        "Governing UAT",
        "Leading releases",
        "Producing foundational documentation with guidance",
        "Designing distributed systems"
      ],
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
      "options": [
        "To hide it",
        "For decoration",
        "It's required by Git",
        "So nobody wastes time treating it as a bug"
      ],
      "correct": 3,
      "explanation": "Limitations."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Technical versus functional documentation",
      "question": "Who mainly reads technical documentation?",
      "options": [
        "Only customers",
        "Only marketing",
        "Engineers who build and run the system",
        "No one"
      ],
      "correct": 2,
      "explanation": "Audience."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Writing a good README",
      "question": "What should a README open with?",
      "options": [
        "The license text",
        "A list of contributors",
        "Secret keys",
        "What the project is and who it's for"
      ],
      "correct": 3,
      "explanation": "Purpose first."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Why documentation matters",
      "question": "Undocumented software depends on what?",
      "options": [
        "The database",
        "The users",
        "Nothing",
        "The memory of whoever wrote it"
      ],
      "correct": 3,
      "explanation": "Risk."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Guides, assumptions and limitations",
      "question": "Which kind of guide should be tested by actually following it?",
      "options": [
        "Marketing pages",
        "Changelogs only",
        "Installation and configuration guides",
        "None"
      ],
      "correct": 2,
      "explanation": "Test guides."
    },
    {
      "topic": "documentation-fundamentals",
      "section": "Documentation version control",
      "question": "Where should documentation live so it matches each code version?",
      "options": [
        "In email",
        "On sticky notes",
        "In the same repository as the code",
        "In a personal drive"
      ],
      "correct": 2,
      "explanation": "Version control."
    }
  ]
};
