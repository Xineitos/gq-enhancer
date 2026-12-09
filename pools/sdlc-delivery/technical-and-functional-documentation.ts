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
      "options": [
        "Teams need documents that explain decisions, design and behaviour",
        "READMEs are banned",
        "Systems shrink",
        "No one reads docs"
      ],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "An ADR explains why the team chose a message queue. What does it prevent?",
      "options": [
        "All bugs",
        "Deployment",
        "A new engineer undoing the decision without understanding it",
        "Testing"
      ],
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
      "options": [
        "A database dump",
        "The agreed requirements, functional and non-functional",
        "A release note",
        "A bug list"
      ],
      "correct": 1,
      "explanation": "SRS."
    },
    {
      "section": "Requirements and design documents",
      "question": "What does an architecture diagram show?",
      "options": [
        "Database rows",
        "The main components and how they connect",
        "Test results",
        "Staff schedules"
      ],
      "correct": 1,
      "explanation": "Architecture."
    },
    {
      "section": "Requirements and design documents",
      "question": "What does an entity relationship diagram show?",
      "options": [
        "The UI layout",
        "The release schedule",
        "The team structure",
        "The data model and relationships"
      ],
      "correct": 3,
      "explanation": "ERD."
    },
    {
      "section": "Requirements and design documents",
      "question": "What does a sequence diagram show?",
      "options": [
        "The database schema",
        "The org chart",
        "The order of interactions between components for a workflow",
        "A bug's severity"
      ],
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
      "options": [
        "Generating salaries",
        "Designing logos",
        "Nothing",
        "Generating clients and tests"
      ],
      "correct": 3,
      "explanation": "Generation."
    },
    {
      "section": "API documentation and ADRs",
      "question": "What is an ADR?",
      "options": [
        "A database backup",
        "A release script",
        "An Architecture Decision Record capturing one important decision",
        "A test plan"
      ],
      "correct": 2,
      "explanation": "ADR."
    },
    {
      "section": "API documentation and ADRs",
      "question": "What does an ADR contain?",
      "options": [
        "Only the decision",
        "Only code",
        "Only the date",
        "Context, options considered, the decision and its consequences"
      ],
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
      "options": [
        "To fill space",
        "To confuse readers",
        "It's not useful",
        "So readers understand why the chosen option won"
      ],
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
      "options": [
        "Test results",
        "Release notes",
        "What will be tested, how and with what data",
        "User workflows"
      ],
      "correct": 2,
      "explanation": "Test plan."
    },
    {
      "section": "User and test documentation",
      "question": "What does a test report describe?",
      "options": [
        "What was tested and the results",
        "What will be tested",
        "How to install the app",
        "Who to hire"
      ],
      "correct": 0,
      "explanation": "Test report."
    },
    {
      "section": "User and test documentation",
      "question": "What do release notes and changelogs record?",
      "options": [
        "Who wrote each line",
        "What changed in each version",
        "Server costs",
        "Customer names"
      ],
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
      "options": [
        "Not at all",
        "Only for spelling",
        "Like code: for accuracy, clarity and completeness",
        "Only by the author"
      ],
      "correct": 2,
      "explanation": "Reviews."
    },
    {
      "section": "Documentation reviews",
      "question": "Who should review a document?",
      "options": [
        "Someone other than the author",
        "Only the author",
        "No one",
        "A compiler"
      ],
      "correct": 0,
      "explanation": "Fresh eyes."
    },
    {
      "section": "Practical: a documentation package",
      "question": "Which items are in the documentation package practical?",
      "options": [
        "Only a README",
        "Only code comments",
        "Only screenshots",
        "Requirements, architecture and sequence diagrams, an OpenAPI spec, an ADR, a user guide, a test report and release notes"
      ],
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
      "options": [
        "Integrate multiple systems",
        "Develop structured test plans",
        "Produce professional documentation",
        "Hand over a system to another team with no verbal instructions"
      ],
      "correct": 3,
      "explanation": "That's Level 3."
    },
    {
      "section": "Requirements and design documents",
      "question": "Which document captures both functional and non-functional requirements?",
      "options": [
        "Sequence diagram",
        "Changelog",
        "ERD",
        "Software requirements specification"
      ],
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
      "options": [
        "Docs are always complete",
        "Missing steps or sections make docs fail their readers",
        "It's decoration",
        "Completeness doesn't matter"
      ],
      "correct": 1,
      "explanation": "Completeness."
    },
    {
      "section": "Requirements and design documents",
      "question": "Which diagram would help a new engineer understand the system's main parts fastest?",
      "options": [
        "ERD only",
        "Test report",
        "Changelog",
        "Architecture diagram"
      ],
      "correct": 3,
      "explanation": "Overview."
    },
    {
      "section": "API documentation and ADRs",
      "question": "An ADR's 'consequences' section describes what?",
      "options": [
        "The author's feelings",
        "The effects, good and bad, of the decision",
        "The project budget",
        "Nothing"
      ],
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
      "options": [
        "It's decorative",
        "It replaces testing entirely",
        "Clients stay consistent with the documented API",
        "It slows teams"
      ],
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
      "options": [
        "The user guide",
        "The entity relationship diagram",
        "The changelog",
        "The README only"
      ],
      "correct": 1,
      "explanation": "ERD."
    },
    {
      "section": "API documentation and ADRs",
      "question": "Where should API documentation come from to stay accurate?",
      "options": [
        "Memory",
        "Screenshots",
        "A maintained OpenAPI spec",
        "Old emails"
      ],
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
      "options": [
        "Which 2 failed and their impact",
        "Nothing else",
        "The tester's hobbies",
        "The weather"
      ],
      "correct": 0,
      "explanation": "Detail."
    },
    {
      "section": "Requirements and design documents",
      "question": "Why include non-functional requirements in the specification?",
      "options": [
        "They don't matter",
        "Only functional ones count",
        "For decoration",
        "Performance, security and availability needs must be agreed too"
      ],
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
      "options": [
        "Colour, font and length",
        "Accuracy, clarity and completeness",
        "Speed, cost and size",
        "None"
      ],
      "correct": 1,
      "explanation": "Review checks."
    },
    {
      "section": "Practical: a documentation package",
      "question": "What does the documentation package prove?",
      "options": [
        "You can document an integrated system professionally",
        "That you can design logos",
        "Nothing",
        "That docs are optional"
      ],
      "correct": 0,
      "explanation": "Purpose."
    }
  ]
};
