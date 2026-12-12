import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "technical-and-functional-documentation",
  "idPrefix": "sdlc.techdocs",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "Why isn't a README enough as systems grow?",
      "options": ["Teams need docs on decisions, design and behaviour", "READMEs aren't allowed in large repositories", "Systems get simpler as they grow", "No one reads docs once a system is large"],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "An ADR explains why the team chose a message queue. What does it prevent?",
      "options": ["Every bug in that part of the system", "Deployments of the message queue", "A newcomer reversing it unknowingly", "Testing of the queue integration"],
      "correct": 2,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "A partner integrates without a single meeting. What made that possible?",
      "options": [
        "An OpenAPI spec",
        "A logo",
        "A changelog only",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Use case 2."
    },
    {
      "section": "Why should you know this?",
      "question": "Support staff know exactly what changed in a release. Which document helped?",
      "options": [
        "An ERD",
        "A README",
        "Release notes",
        "A unit test"
      ],
      "correct": 2,
      "explanation": "Use case 3."
    },
    {
      "section": "Requirements and design documents",
      "question": "What is a software requirements specification?",
      "options": ["A dump of the database schema", "Agreed functional and non-functional needs", "The notes for a particular release", "A list of known bugs and workarounds"],
      "correct": 1,
      "explanation": "SRS."
    },
    {
      "section": "Requirements and design documents",
      "question": "What does an architecture diagram show?",
      "options": ["Rows stored in the main database", "Main components and how they connect", "Results from the latest test run", "Staff on-call schedules per service"],
      "correct": 1,
      "explanation": "Architecture."
    },
    {
      "section": "Requirements and design documents",
      "question": "What does an entity relationship diagram show?",
      "options": ["The UI layout", "The release schedule", "The team structure", "The data model and relations"],
      "correct": 3,
      "explanation": "ERD."
    },
    {
      "section": "Requirements and design documents",
      "question": "What does a sequence diagram show?",
      "options": ["The database schema and its keys", "The organisation chart for the team", "The order of calls between components", "The severity of each open bug"],
      "correct": 2,
      "explanation": "Sequence."
    },
    {
      "section": "Requirements and design documents",
      "question": "You want to show that Booking has many Payments. Which diagram?",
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
      "section": "Requirements and design documents",
      "question": "You want to show the order of calls during checkout. Which diagram?",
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
      "section": "Requirements and design documents",
      "question": "You want to show the frontend, API, database and payment provider and how they connect. Which diagram?",
      "options": [
        "ERD",
        "Sequence diagram only",
        "Flowchart of HR",
        "Architecture diagram"
      ],
      "correct": 3,
      "explanation": "Architecture."
    },
    {
      "section": "API documentation and ADRs",
      "question": "What does OpenAPI documentation describe?",
      "options": [
        "Every endpoint precisely",
        "The team's lunch",
        "UI colours",
        "Server prices"
      ],
      "correct": 0,
      "explanation": "OpenAPI."
    },
    {
      "section": "API documentation and ADRs",
      "question": "What else can an OpenAPI spec be used for?",
      "options": ["Generating payroll reports", "Designing logos and icons", "Nothing beyond docs", "Generating clients and tests"],
      "correct": 3,
      "explanation": "Generation."
    },
    {
      "section": "API documentation and ADRs",
      "question": "What is an ADR?",
      "options": ["A backup of the production database", "A script that runs each release", "A record of one key architecture decision", "A plan describing what will be tested"],
      "correct": 2,
      "explanation": "ADR."
    },
    {
      "section": "API documentation and ADRs",
      "question": "What does an ADR contain?",
      "options": ["Only the final decision, briefly", "Only code samples for the decision", "Only the date the decision was made", "Context, options, decision, consequences"],
      "correct": 3,
      "explanation": "ADR contents."
    },
    {
      "section": "API documentation and ADRs",
      "question": "How many decisions should one ADR capture?",
      "options": [
        "Every decision ever",
        "One important decision",
        "None",
        "Ten at a time"
      ],
      "correct": 1,
      "explanation": "One decision."
    },
    {
      "section": "API documentation and ADRs",
      "question": "Why record the options that were rejected?",
      "options": ["To fill space in the document", "To confuse future readers", "It isn't useful at all", "So readers see why the choice won"],
      "correct": 3,
      "explanation": "Reasoning."
    },
    {
      "section": "User and test documentation",
      "question": "What do user guides explain?",
      "options": [
        "How users achieve their goals",
        "How servers are configured",
        "Database indexes",
        "Network routing"
      ],
      "correct": 0,
      "explanation": "User guides."
    },
    {
      "section": "User and test documentation",
      "question": "What does a test plan describe?",
      "options": ["The results of the tests already run", "The notes for the upcoming release", "What's tested, how, and with what data", "The workflows the users will follow"],
      "correct": 2,
      "explanation": "Test plan."
    },
    {
      "section": "User and test documentation",
      "question": "What does a test report describe?",
      "options": ["What was tested and the results", "What will be tested next sprint", "How to install the app", "Who to hire for QA"],
      "correct": 0,
      "explanation": "Test report."
    },
    {
      "section": "User and test documentation",
      "question": "What do release notes and changelogs record?",
      "options": ["Who wrote each line of code", "What changed in each version", "Server costs per month", "Customer names per release"],
      "correct": 1,
      "explanation": "Changes."
    },
    {
      "section": "User and test documentation",
      "question": "Test plan vs test report: which is written before testing?",
      "options": [
        "Test report",
        "Both after",
        "Test plan",
        "Neither"
      ],
      "correct": 2,
      "explanation": "Timing."
    },
    {
      "section": "Documentation reviews",
      "question": "How should documents be reviewed?",
      "options": ["Not at all once they're written", "Only for spelling and grammar", "Like code: accuracy, clarity, completeness", "Only by the author who wrote them"],
      "correct": 2,
      "explanation": "Reviews."
    },
    {
      "section": "Documentation reviews",
      "question": "Who should review a document?",
      "options": ["Someone other than the author", "Only the original author", "No one — docs aren't reviewed", "An automated spell checker"],
      "correct": 0,
      "explanation": "Fresh eyes."
    },
    {
      "section": "Practical: a documentation package",
      "question": "Which items are in the documentation package practical?",
      "options": ["Only a README for the project, kept up to date after every sprint", "Only code comments throughout the repository's source files", "Only screenshots of every screen in the finished application", "Requirements, diagrams, OpenAPI, ADR, user guide, test report, release notes"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: a documentation package",
      "question": "How many ADRs does the practical ask for at minimum?",
      "options": [
        "None",
        "At least one",
        "Exactly ten",
        "One per file"
      ],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Level 2 exit criteria",
      "question": "Which is a Level 2 exit criterion?",
      "options": [
        "Lead a multi-team release governance board",
        "Write only a README",
        "Nothing",
        "Facilitate UAT with limited supervision"
      ],
      "correct": 3,
      "explanation": "Level 2."
    },
    {
      "section": "Level 2 exit criteria",
      "question": "Which is NOT a Level 2 exit criterion?",
      "options": ["Integrate multiple systems", "Develop structured test plans", "Produce professional documentation", "Hand over with no verbal instructions"],
      "correct": 3,
      "explanation": "That's Level 3."
    },
    {
      "section": "Requirements and design documents",
      "question": "Which document captures both functional and non-functional requirements?",
      "options": ["A sequence diagram", "The changelog", "An ERD", "The SRS"],
      "correct": 3,
      "explanation": "SRS."
    },
    {
      "section": "API documentation and ADRs",
      "question": "A team switched from REST polling to webhooks. Where should the reasoning live?",
      "options": [
        "Only in a chat message",
        "In the logo",
        "In an ADR",
        "Nowhere"
      ],
      "correct": 2,
      "explanation": "ADR."
    },
    {
      "section": "User and test documentation",
      "question": "A customer support agent wants to know what's new in version 2.3. Which document?",
      "options": [
        "ERD",
        "ADR",
        "Sequence diagram",
        "Release notes"
      ],
      "correct": 3,
      "explanation": "Release notes."
    },
    {
      "section": "Documentation reviews",
      "question": "Why review docs for completeness?",
      "options": ["Docs are always complete when written", "Missing steps make docs fail readers", "It's purely for decoration", "Completeness doesn't really matter"],
      "correct": 1,
      "explanation": "Completeness."
    },
    {
      "section": "Requirements and design documents",
      "question": "Which diagram would help a new engineer understand the system's main parts fastest?",
      "options": ["The ERD", "The test report", "The changelog", "An architecture diagram"],
      "correct": 3,
      "explanation": "Overview."
    },
    {
      "section": "API documentation and ADRs",
      "question": "An ADR's 'consequences' section describes what?",
      "options": ["The author's feelings about it", "Its effects, good and bad", "The project budget", "Nothing in particular"],
      "correct": 1,
      "explanation": "Consequences."
    },
    {
      "section": "User and test documentation",
      "question": "Which document lists every version and its changes over time?",
      "options": [
        "A test plan",
        "An ERD",
        "A user guide",
        "A changelog"
      ],
      "correct": 3,
      "explanation": "Changelog."
    },
    {
      "section": "User and test documentation",
      "question": "Which document would business users read to learn a new workflow?",
      "options": [
        "An ADR",
        "A user guide",
        "An ERD",
        "A test plan"
      ],
      "correct": 1,
      "explanation": "User guide."
    },
    {
      "section": "Requirements and design documents",
      "question": "Sequence vs architecture diagrams: which shows time order of messages?",
      "options": [
        "Architecture diagram",
        "Both",
        "Neither",
        "Sequence diagram"
      ],
      "correct": 3,
      "explanation": "Time order."
    },
    {
      "section": "API documentation and ADRs",
      "question": "Why generate API clients from an OpenAPI spec?",
      "options": ["It's purely decorative for the API", "It replaces the need for any testing", "Clients match the documented API", "It slows the teams down overall"],
      "correct": 2,
      "explanation": "Consistency."
    },
    {
      "section": "Documentation reviews",
      "question": "A diagram shows a service that was removed last year. Which review check failed?",
      "options": [
        "Spelling",
        "Accuracy",
        "Colour",
        "Length"
      ],
      "correct": 1,
      "explanation": "Accuracy."
    },
    {
      "section": "Practical: a documentation package",
      "question": "What kind of application does the documentation package describe?",
      "options": [
        "A single function",
        "A logo",
        "A spreadsheet",
        "An integrated application"
      ],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "User and test documentation",
      "question": "Test plans and test reports belong to which documentation group in the lesson?",
      "options": [
        "Requirements and design",
        "User and test documentation",
        "API documentation",
        "None"
      ],
      "correct": 1,
      "explanation": "Group."
    },
    {
      "section": "Requirements and design documents",
      "question": "Which document would a DBA check before changing a table relationship?",
      "options": ["The user guide", "The ERD", "The changelog", "The README only"],
      "correct": 1,
      "explanation": "ERD."
    },
    {
      "section": "API documentation and ADRs",
      "question": "Where should API documentation come from to stay accurate?",
      "options": ["Memory of the API's behaviour", "Screenshots of past responses", "A maintained OpenAPI spec", "Old email threads about it"],
      "correct": 2,
      "explanation": "Spec."
    },
    {
      "section": "Documentation reviews",
      "question": "Should documentation be reviewed like code?",
      "options": [
        "Yes",
        "No",
        "Only once a year",
        "Only by managers"
      ],
      "correct": 0,
      "explanation": "Like code."
    },
    {
      "section": "User and test documentation",
      "question": "A test report says 40 of 42 tests passed. What else should it state?",
      "options": ["Which 2 failed and their impact", "Nothing else — 40 passed", "The tester's name only", "The time the run started"],
      "correct": 0,
      "explanation": "Detail."
    },
    {
      "section": "Requirements and design documents",
      "question": "Why include non-functional requirements in the specification?",
      "options": ["They don't really matter for delivery", "Only functional requirements need agreeing", "They're included only for completeness", "Performance, security, availability must be agreed"],
      "correct": 3,
      "explanation": "NFRs."
    },
    {
      "section": "API documentation and ADRs",
      "question": "Which document would tell a reviewer why a database was chosen?",
      "options": [
        "A changelog",
        "A user guide",
        "An ADR",
        "A test plan"
      ],
      "correct": 2,
      "explanation": "Decision record."
    },
    {
      "section": "User and test documentation",
      "question": "Which two documents record what changed in each version?",
      "options": [
        "ERDs and ADRs",
        "Test plans and user guides",
        "Release notes and changelogs",
        "SRS and sequence diagrams"
      ],
      "correct": 2,
      "explanation": "Changes."
    },
    {
      "section": "Documentation reviews",
      "question": "Which three qualities does a documentation review check?",
      "options": ["Colour, font and length", "Accuracy, clarity, completeness", "Speed, cost and size", "None of these"],
      "correct": 1,
      "explanation": "Review checks."
    },
    {
      "section": "Practical: a documentation package",
      "question": "What does the documentation package prove?",
      "options": ["You can document an integrated system well", "That you can design logos and diagrams", "Nothing in particular", "That documentation is optional"],
      "correct": 0,
      "explanation": "Purpose."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"A new engineer proposes this change. What should stop them, per the lesson?","options":["The ADR explaining why the queue was chosen","The README, which lists the install steps","The release notes for the last version","The test report from the previous sprint"],"correct":0,"explanation":"Use case 1: an ADR explains why the team chose a message queue, so a new engineer doesn't undo it without understanding the reasons.","code":"Pull request #902\n  Title: \"Replace the message queue with direct HTTP calls\"\n  Reason: \"The queue seems like extra complexity\"\nRepository docs\n  README.md\n  docs/adr/0007-use-a-message-queue-for-orders.md"},
    {"section":"Why should you know this?","question":"Which document should the team have published to avoid this?","options":["An entity relationship diagram","An architecture decision record","Release notes for version 4.2","A sequence diagram of booking"],"correct":2,"explanation":"Use case 3: release notes tell support staff exactly what changed.","code":"Support ticket #3310\n  \"Since Tuesday the booking page shows an extra\n   'deposit' field. Customers are asking what it is.\n   Nobody told the support team anything changed.\"\nRelease 4.2 deployed: Tuesday\nDocuments published with 4.2: none"},
    {"section":"Why should you know this?","question":"A partner wants to integrate with your API next week. Which document lets them do it without meetings?","options":["The team's README","The OpenAPI specification","The test report","The user guide"],"correct":1,"explanation":"Use case 2: an OpenAPI spec lets a partner integrate without a single meeting, because it describes every endpoint precisely."},
    {"section":"Why should you know this?","question":"Why does the lesson say a README isn't enough as systems grow?","options":["READMEs can't be kept in version control","READMEs should only be written by architects","Large systems don't need a README at all","Teams need decisions, design and behaviour explained"],"correct":3,"explanation":"As systems grow, teams need documents that explain decisions, design and behaviour, which a README alone doesn't cover."},
    {"section":"Why should you know this?","question":"Match each reader to the document that helps them, in order 1, 2, 3.","options":["ADR, OpenAPI spec, release notes","OpenAPI spec, release notes, ADR","OpenAPI spec, ADR, release notes","Release notes, ADR, OpenAPI spec"],"correct":2,"explanation":"The lesson's use cases: an OpenAPI spec for partners, an ADR for why a decision was made, and release notes for what changed.","code":"Three readers, three questions\n1. A partner building against your API\n2. A recently hired engineer asking why a queue was used\n3. Support staff asking what changed in 4.2\nEach needs a different document"},
    {"section":"Requirements and design documents","question":"Which kind of diagram is this?","options":["A sequence diagram","An entity relationship diagram","An architecture diagram","A requirements specification"],"correct":0,"explanation":"A sequence diagram shows the order of interactions between components for a workflow, here the payment flow step by step.","code":"Customer -> Frontend : click \"Pay\"\nFrontend -> API      : POST /payments\nAPI      -> Provider : charge card\nProvider -> API      : approved\nAPI      -> Database : save payment\nAPI      -> Frontend : 201 Created"},
    {"section":"Requirements and design documents","question":"Which kind of diagram is this?","options":["A sequence diagram","An architecture diagram","A test plan","An entity relationship diagram"],"correct":3,"explanation":"An entity relationship diagram shows the data model and its relationships, such as one customer having many bookings.","code":"Customer  1 ---- *  Booking\nBooking   1 ---- *  Payment\nClinic    1 ---- *  Booking\nCustomer: id, name, email\nBooking:  id, date, status\nPayment:  id, amount"},
    {"section":"Requirements and design documents","question":"Which kind of diagram is this?","options":["A sequence diagram","An architecture diagram","An entity relationship diagram","A changelog"],"correct":1,"explanation":"An architecture diagram shows the main components and how they connect, without the order of calls.","code":"[Web frontend] --HTTPS--> [Booking API]\n[Booking API]  --------> [PostgreSQL]\n[Booking API]  --------> [Payment provider]\n[Booking API]  --------> [Email service]\n(no timing or order shown)"},
    {"section":"Requirements and design documents","question":"Which document is this excerpt from?","options":["A software requirements specification","A test plan for the booking flow","A sequence diagram for booking","A changelog for version 1.0"],"correct":0,"explanation":"A software requirements specification holds the agreed requirements, functional and non-functional, like these.","code":"Section 3, Booking (agreed with the business, v1.0)\n  REQ-01  A customer can book an appointment\n  REQ-02  A customer can cancel a booking\n  REQ-03  The booking page loads in under 2 seconds\n  REQ-04  A receptionist can book for a walk-in"},
    {"section":"Requirements and design documents","question":"What is missing from this software requirements specification?","options":["Any functional requirements","A list of the users of the system","Any non-functional requirements","The business's agreement to it"],"correct":2,"explanation":"An SRS holds the agreed requirements, functional and non-functional. This one has no speed, security, availability or accessibility needs.","code":"SRS v0.3, Booking platform\n  1. Customers can book, reschedule and cancel\n  2. Receptionists can book walk-ins\n  3. Managers can view daily reports\n  4. Customers receive confirmation emails\n  Status: agreed with the business"},
    {"section":"Requirements and design documents","question":"A new engineer asks \"which services does the booking system talk to?\" Which document answers fastest?","options":["The entity relationship diagram","The architecture diagram","The changelog for the last release","The test plan for the next sprint"],"correct":1,"explanation":"An architecture diagram shows the main components and how they connect."},
    {"section":"Requirements and design documents","question":"Which pairing of document and content is wrong?","options":["SRS: agreed functional and non-functional needs","ERD: the data model and its relationships","Architecture diagram: components and links","Sequence diagram: main components, no order"],"correct":3,"explanation":"A sequence diagram shows the order of interactions between components for a workflow. Components without order is an architecture diagram."},
    {"section":"Requirements and design documents","question":"A developer must find out which step happens after the payment is approved. Which document shows it?","options":["The entity relationship diagram","The architecture diagram","The sequence diagram for checkout","The requirements specification"],"correct":2,"explanation":"Sequence diagrams show the order of interactions between components for a workflow."},
    {"section":"API documentation and ADRs","question":"Which ADR section is missing?","options":["Context","Options considered","Decision","Consequences"],"correct":3,"explanation":"An ADR captures the context, the options considered, the decision and its consequences. This one never says what the decision leads to.","code":"ADR-0012: Use webhooks for payment updates\n  Context:   polling the provider every minute is slow\n             and hits its rate limit\n  Options:   1) keep polling  2) webhooks  3) nightly batch\n  Decision:  use webhooks\n  Status:    accepted, 3 May"},
    {"section":"API documentation and ADRs","question":"What is wrong with this ADR?","options":["It records decisions, which belong in a changelog","It should list the people who attended meetings","It should only be written after a release","It covers several decisions and skips the reasoning"],"correct":3,"explanation":"An ADR captures one important decision with its context, the options considered, the decision and its consequences.","code":"ADR-0015: Platform decisions, Q2\n  Decision 1: move to PostgreSQL\n  Decision 2: use webhooks for payments\n  Decision 3: adopt a message queue for orders\n  Decision 4: switch logging provider\n  Context and options: discussed in meetings"},
    {"section":"API documentation and ADRs","question":"What can a team do with this OpenAPI excerpt besides reading it?","options":["Deploy the API to production with it","Generate API clients and tests from it","Use it as the database schema","Replace the release notes with it"],"correct":1,"explanation":"API documentation using OpenAPI describes every endpoint precisely and can be used to generate clients and tests.","code":"paths:\n  /bookings:\n    post:\n      responses:\n        \"201\":\n          description: Booking created\n        \"400\":\n          description: Invalid booking details"},
    {"section":"API documentation and ADRs","question":"What does this OpenAPI excerpt tell a client about GET /bookings/{id}?","options":["It returns 200 with the booking, or 404 if none","It creates a booking and returns 201","It returns 404 when the caller isn't logged in","It always returns 200, even for a missing booking"],"correct":0,"explanation":"OpenAPI describes each endpoint precisely, including its responses: 200 with the booking or 404 if it doesn't exist.","code":"paths:\n  /bookings/{id}:\n    get:\n      responses:\n        \"200\":\n          description: The booking\n        \"404\":\n          description: No booking with this id"},
    {"section":"API documentation and ADRs","question":"In this ADR, what does the Consequences section describe?","options":["The options the team rejected","The reason the problem first arose","The effects of the decision, good and bad","The date the decision was made"],"correct":2,"explanation":"An ADR records the context, options, decision and consequences. Consequences are the effects of the decision, including trade-offs.","code":"ADR-0009: Use a message queue for orders\n  Context:      order spikes overload the warehouse API\n  Options:      direct calls; queue; nightly batch\n  Decision:     queue\n  Consequences: spikes are absorbed; orders may now\n                arrive at the warehouse a few seconds late"},
    {"section":"API documentation and ADRs","question":"Which of these belongs in an ADR?","options":["The full list of endpoints and responses","Why the team chose PostgreSQL over MongoDB","The steps a user follows to book a slot","What changed between versions 2.1 and 2.2"],"correct":1,"explanation":"An ADR captures one important decision with its context, options, decision and consequences. The others are API docs, a user guide and release notes."},
    {"section":"API documentation and ADRs","question":"Which statement about API documentation is false?","options":["OpenAPI can describe every endpoint precisely","An OpenAPI spec can be used to generate tests","An OpenAPI spec can be used to generate clients","OpenAPI docs only matter to the frontend team"],"correct":3,"explanation":"OpenAPI describes every endpoint and can generate clients and tests; it lets partners integrate too, so it isn't only for the frontend team."},
    {"section":"API documentation and ADRs","question":"What are the four parts of an ADR?","options":["Summary, owner, budget and deadline","Problem, code, tests and deployment","Context, options, decision, consequences","Goal, design, results and sign-off"],"correct":2,"explanation":"An Architecture Decision Record captures the context, the options considered, the decision and its consequences."},
    {"section":"User and test documentation","question":"Which kind of document is this?","options":["A test plan","A test report","A user guide","A changelog"],"correct":0,"explanation":"A test plan says what will be tested, how and with what data. A test report would say what was tested and the results.","code":"Booking app, v2.4\n  Scope:    reschedule and cancel flows\n  Approach: manual UAT scripts plus automated API tests\n  Data:     10 seeded customers, 2 with deposits\n  Entry:    v2.4 build in the test environment\n  Exit:     all high-severity defects closed"},
    {"section":"User and test documentation","question":"Which kind of document is this?","options":["A test plan","A release note","A user guide","A test report"],"correct":3,"explanation":"A test report records what was tested and the results.","code":"Booking app, v2.4, run 14 May\n  Tests run:  58\n  Passed:     55\n  Failed:     3  (DEF-41, DEF-42, DEF-45)\n  Not run:    2  (blocked by DEF-41)\n  Summary:    reschedule flow not ready"},
    {"section":"User and test documentation","question":"Which kind of document is this?","options":["A sequence diagram","A user guide","A test plan","An ADR"],"correct":1,"explanation":"User guides and workflows explain how users achieve their goals, step by step.","code":"How to reschedule a booking\n  1. Go to My Bookings\n  2. Choose the booking and press Reschedule\n  3. Pick another date and time\n  4. Press Confirm; your deposit stays on the booking\n  You'll get a confirmation email within 5 minutes."},
    {"section":"User and test documentation","question":"Which kind of document is this?","options":["A changelog","A test report","A requirements specification","A user guide"],"correct":0,"explanation":"Release notes and changelogs record what changed in each version.","code":"## 2.4.0 (14 May)\n  Added:   reschedule without losing the deposit\n  Fixed:   holidays could be booked\n  Changed: confirmation email subject line\n## 2.3.1 (2 May)\n  Fixed:   time zone on the reminder email"},
    {"section":"User and test documentation","question":"What is wrong with this test report?","options":["It covers too many tests for one release","It names the test data, which isn't allowed","It is really a plan: it has no results","It should list user steps, not tests"],"correct":2,"explanation":"A test report says what was tested and the results. This only says what will be tested, how and with what data, which is a test plan.","code":"Test report, release 3.1\n  Planned: 120 tests covering booking and payments\n  Data:    seeded customers from fixture set B\n  Tools:   API suite plus manual UAT scripts\n  Schedule: 4-8 June"},
    {"section":"User and test documentation","question":"What is the weakness of these release notes?","options":["They are published to support staff","They don't say what actually changed","They list the bug fixes separately","They have a version number on them"],"correct":1,"explanation":"Release notes should say what changed in each version, so support staff know exactly what changed. \"Various improvements\" tells them nothing.","code":"Release notes, v5.0\n  - Various improvements\n  - Bug fixes\n  - Performance work\nPublished to support staff: 1 June"},
    {"section":"User and test documentation","question":"Which document says what will be tested, how, and with what data?","options":["A test report","A user guide","A changelog","A test plan"],"correct":3,"explanation":"A test plan describes what will be tested, how and with what data; a test report records what was tested and the results."},
    {"section":"User and test documentation","question":"Which pairing of document and reader is the best fit?","options":["User guide: a developer changing the schema","Test report: a customer learning a workflow","Release notes: support staff after a release","Test plan: a partner integrating with the API"],"correct":2,"explanation":"Release notes tell support staff what changed. User guides are for users, test documents for the delivery team, and an OpenAPI spec for partners."},
    {"section":"Documentation reviews","question":"Which review quality does each comment address? (In order 1, 2, 3)","options":["Accuracy, clarity, completeness","Clarity, accuracy, completeness","Completeness, clarity, accuracy","Accuracy, completeness, clarity"],"correct":0,"explanation":"Documents are checked for accuracy (correct facts), clarity (easy to follow) and completeness (nothing missing).","code":"Review of the install guide\n  1. \"Step 4 says port 8080; the app uses 8443.\"\n  2. \"Step 6 is one 90-word sentence; I got lost.\"\n  3. \"There is no step for creating the database.\"\nReviewer: someone other than the author"},
    {"section":"Documentation reviews","question":"What is wrong with this review process?","options":["It checks the document before it is published","The runbook should be reviewed by a customer","It shouldn't be reviewed until after release","The author reviewed it, and only for spelling"],"correct":3,"explanation":"Documents should be reviewed like code, for accuracy, clarity and completeness, by someone other than the author.","code":"Doc: Payments runbook v2\n  Author:   Sam\n  Reviewer: Sam\n  Checked:  spelling\n  Status:   approved"},
    {"section":"Documentation reviews","question":"A runbook names a server that was shut down last year. Which review check should have caught it?","options":["Clarity","Accuracy","Completeness","Consistency"],"correct":1,"explanation":"Reviews check accuracy, clarity and completeness. A runbook naming a server that no longer exists isn't accurate."},
    {"section":"Documentation reviews","question":"Why should someone other than the author review a document?","options":["The author knows what they meant and misses gaps","The author isn't allowed to read it again","Only reviewers can check spelling properly","It makes the document longer and more complete"],"correct":0,"explanation":"Documents should be reviewed like code by someone other than the author, who reads what was written rather than what was meant."},
    {"section":"Documentation reviews","question":"Which statement matches the lesson on documentation reviews?","options":["Only code needs review; docs are optional","Docs are reviewed only by their author","Docs are reviewed like code, by someone else","Docs are reviewed only for spelling"],"correct":2,"explanation":"Documents should be reviewed like code: checked for accuracy, clarity and completeness by someone other than the author."},
    {"section":"Practical: a documentation package","question":"Which items are still missing from this documentation package?","options":["A user guide and an OpenAPI spec","At least one ADR, and the release notes","An architecture and a sequence diagram","The requirements and the test report"],"correct":1,"explanation":"The practical's package is requirements, architecture and sequence diagrams, an OpenAPI spec, at least one ADR, a user guide, a test report and release notes.","code":"docs/\n  requirements.md\n  architecture-diagram.png\n  sequence-checkout.png\n  openapi.yaml\n  user-guide.md\n  test-report.md"},
    {"section":"Practical: a documentation package","question":"The package has three ADRs but no test report. Does it meet the practical?","options":["Yes, extra ADRs make up for the test report","Yes, a test report isn't part of the package","No, it needs exactly one ADR, not three","No, the package must include a test report"],"correct":3,"explanation":"The practical asks for at least one ADR and a test report, among other items. More ADRs don't replace a missing document."},
    {"section":"Practical: a documentation package","question":"What is the documentation package written for?","options":["A single function in one service","A slide deck for the steering group","An integrated application","The team's onboarding handbook"],"correct":2,"explanation":"The practical asks for a complete documentation package for an integrated application."},
    {"section":"Level 2 exit criteria","question":"Which of these self-assessments meets the Level 2 exit criteria?","options":["Engineer A","Engineer B","Engineer C","Engineer D"],"correct":1,"explanation":"By the end of Level 2 you should integrate multiple systems, develop structured test plans, facilitate UAT and produce professional documentation with limited supervision.","code":"Engineer A: integrates systems, but only with a senior pairing\nEngineer B: writes structured test plans; facilitates UAT;\n            produces docs with limited supervision;\n            integrates multiple systems\nEngineer C: writes great docs but has never run UAT\nEngineer D: needs step-by-step help to write any document"},
    {"section":"Level 2 exit criteria","question":"How much supervision does Level 2 expect when producing professional documentation?","options":["None at all; fully independent","Step-by-step guidance throughout","Only when the lead writes it with you","Limited supervision"],"correct":3,"explanation":"By the end of Level 2 you should be able to produce professional documentation with limited supervision."},
    {"section":"Level 2 exit criteria","question":"Which ability is part of the Level 2 exit criteria?","options":["Running the release governance board","Facilitating UAT with limited supervision","Approving production releases alone","Writing only a README for each service"],"correct":1,"explanation":"Level 2 exit criteria: integrate multiple systems, develop structured test plans, facilitate UAT and produce professional documentation with limited supervision."},
  ] as SeedQuestion[]).map(retireAt([3,12,16,17,22,25,26,30,32,34,39,40,44,49,50])),
};
