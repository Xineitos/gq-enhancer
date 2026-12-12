import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "technical-and-functional-documentation",
  "idPrefix": "sdlc.techdocs",
  "questions": [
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
    }
  ]
};
