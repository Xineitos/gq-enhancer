import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "documentation-governance-and-engineering-ownership",
  "idPrefix": "sdlc.ownership",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "What is the ultimate test of your work according to this lesson?",
      "options": ["How much code you shipped this quarter", "Another team can run and change it without you", "How quickly features reached production", "How many tickets you closed on time"],
      "correct": 1,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "An on-call engineer fixes a 3 a.m. outage without waking the original developer. What made it possible?",
      "options": [
        "A logo",
        "A changelog only",
        "A runbook",
        "Luck"
      ],
      "correct": 2,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "Leadership decides what to fix first using a list of known shortcuts. What is that list?",
      "options": ["A changelog", "A README", "A user guide", "A tech debt register"],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "Documentation as code",
      "question": "What is documentation as code?",
      "options": ["Writing docs only as code comments", "Exporting docs to PDF for each release", "Generating docs automatically, with no review", "Versioning docs beside the code, reviewed and checked"],
      "correct": 3,
      "explanation": "Docs as code."
    },
    {
      "section": "Documentation as code",
      "question": "What is a single source of truth?",
      "options": ["Several synced copies of each doc", "A wiki page anyone can edit freely", "One authoritative place per topic", "A pinned message in the team chat"],
      "correct": 2,
      "explanation": "SSOT."
    },
    {
      "section": "Documentation as code",
      "question": "Why give documentation an owner?",
      "options": ["So someone can be blamed for errors", "Someone keeps it accurate", "So the doc has an author's name on it", "Docs don't really need owners"],
      "correct": 1,
      "explanation": "Ownership."
    },
    {
      "section": "Documentation as code",
      "question": "Setup steps live in the README, a wiki and a chat pin, and they differ. What's missing?",
      "options": ["A single source of truth", "More copies, kept in sync", "A clearer page layout", "A changelog for the wiki"],
      "correct": 0,
      "explanation": "SSOT."
    },
    {
      "section": "Documentation as code",
      "question": "What can automatic checks on docs catch?",
      "options": ["Nothing a reviewer wouldn't spot", "Broken links and outdated sections", "Spelling mistakes only", "Production server outages"],
      "correct": 1,
      "explanation": "Automated validation."
    },
    {
      "section": "Operational documentation",
      "question": "What is an operational runbook?",
      "options": ["A marketing launch plan", "Steps for routine tasks and incidents", "A test results report", "A user story with acceptance criteria"],
      "correct": 1,
      "explanation": "Runbook."
    },
    {
      "section": "Operational documentation",
      "question": "What does a troubleshooting guide contain?",
      "options": ["Symptoms, causes and fixes", "Release dates and versions", "Team members' names", "Feature marketing copy"],
      "correct": 0,
      "explanation": "Troubleshooting."
    },
    {
      "section": "Operational documentation",
      "question": "What does security and compliance documentation cover?",
      "options": ["Controls, data handling and audit evidence", "UI design guidelines and colours", "Team rota and on-call schedule", "API endpoints and their parameters"],
      "correct": 0,
      "explanation": "Compliance docs."
    },
    {
      "section": "Operational documentation",
      "question": "'Disk full on the reporting server: steps 1–6 to clear it' belongs in which document?",
      "options": ["An architecture decision record", "A user guide for staff", "An operational runbook", "An entity relationship diagram"],
      "correct": 2,
      "explanation": "Runbook."
    },
    {
      "section": "Operational documentation",
      "question": "'Users see error E42 → cause: expired token → fix: re-login' belongs in which document?",
      "options": ["The release changelog", "An architecture decision record", "A troubleshooting guide", "The system test plan"],
      "correct": 2,
      "explanation": "Troubleshooting."
    },
    {
      "section": "Operational documentation",
      "question": "An auditor asks how customer data is protected. Which documentation helps?",
      "options": ["The end-user guide", "The release changelog", "Security and compliance docs", "The repository README only"],
      "correct": 2,
      "explanation": "Compliance."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "What is a technical debt register?",
      "options": ["A list of the company's loans and repayments", "A count of open bugs, and nothing more", "A roster of the team's skills and gaps", "Known shortcuts, their impact and the plan"],
      "correct": 3,
      "explanation": "Debt register."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "What three things does a debt register record for each item?",
      "options": ["Only the author of each item", "The weakness, its impact and the plan", "Only the date it was found", "The cost to fix, and nothing else"],
      "correct": 1,
      "explanation": "Contents."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "What is knowledge transfer?",
      "options": ["Copying the files onto the new team's share", "Removing old code before the team leaves", "Sharing understanding via docs, walkthroughs, pairing", "Hiring someone who already knows the system"],
      "correct": 2,
      "explanation": "Knowledge transfer."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "Which methods does the lesson name for knowledge transfer?",
      "options": ["Email updates, and nothing else", "Status meetings only", "Recorded videos only", "Docs, walkthroughs and pairing"],
      "correct": 3,
      "explanation": "Methods."
    },
    {
      "section": "Handover and retrospectives",
      "question": "What is an engineering handover?",
      "options": ["Leaving the project with little notice", "Archiving the repository for the new team", "Giving the new team all they need to own it", "Launching the product to customers"],
      "correct": 2,
      "explanation": "Handover."
    },
    {
      "section": "Handover and retrospectives",
      "question": "What is a post-release retrospective?",
      "options": ["A session to find who caused issues", "A release party for the team", "The production deployment itself", "A review of what went well and to improve"],
      "correct": 3,
      "explanation": "Retrospective."
    },
    {
      "section": "Handover and retrospectives",
      "question": "What should a retrospective produce?",
      "options": ["A list of complaints about the release", "Actions that improve the next release", "A summary of who missed deadlines", "An updated project logo"],
      "correct": 1,
      "explanation": "Actions."
    },
    {
      "section": "Practical: hand over an application",
      "question": "What is the goal of the handover practical?",
      "options": ["The original team stays on call indefinitely", "Another team runs it with no verbal help", "The app is retired after the handover", "The new team rebuilds it from scratch"],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Practical: hand over an application",
      "question": "In the practical, what does every question the receiving team has to ask represent?",
      "options": ["A success — they're engaged", "Nothing — it's expected", "A gap to fix in the docs", "A gap in their skills"],
      "correct": 2,
      "explanation": "Gaps."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "What kind of application does the capstone suggest?",
      "options": ["A service booking and management platform", "A browser-based multiplayer video game", "A shared budgeting spreadsheet", "A static marketing brochure site"],
      "correct": 0,
      "explanation": "Capstone."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "How does the capstone application develop over the course?",
      "options": ["It stays a single landing page throughout", "Front end, back end, DB → tested, documented, releasable", "It's rebuilt from scratch every single week", "It's a prototype that's never fully finished"],
      "correct": 1,
      "explanation": "Growth."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "How many deliverable areas does the capstone have?",
      "options": ["Four: integration, testing/UAT, docs, readiness", "Two: the working code and its documentation", "Five: one per phase of the lifecycle", "Three: build, test and deploy the app"],
      "correct": 0,
      "explanation": "Four areas."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "Which deliverable belongs to production readiness?",
      "options": [
        "A defect register",
        "An ADR",
        "A CI/CD pipeline",
        "A user guide"
      ],
      "correct": 2,
      "explanation": "Area."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "Which deliverable belongs to testing and UAT?",
      "options": ["A requirements traceability matrix", "A rollback plan for the release", "An operational runbook for support", "A CI/CD pipeline for deployments"],
      "correct": 0,
      "explanation": "Area."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "Which deliverable belongs to documentation?",
      "options": [
        "Architecture Decision Records",
        "Integration test evidence",
        "Stakeholder sign-off",
        "A deployment plan"
      ],
      "correct": 0,
      "explanation": "Area."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "Which deliverable belongs to integration?",
      "options": ["Release notes for the version", "An integration error-handling strategy", "A user guide for the customers", "A defect register from the UAT round"],
      "correct": 1,
      "explanation": "Area."
    },
    {
      "section": "Assessment and completion",
      "question": "Which assessment area carries 20% alongside the capstone?",
      "options": ["Knowledge checks, on their own", "Documentation, on its own", "Integration, on its own", "Testing and UAT (with practicals)"],
      "correct": 3,
      "explanation": "Weights."
    },
    {
      "section": "Assessment and completion",
      "question": "What weight do knowledge checks and quizzes carry?",
      "options": [
        "10%",
        "50%",
        "20%",
        "0%"
      ],
      "correct": 0,
      "explanation": "Weights."
    },
    {
      "section": "Assessment and completion",
      "question": "What does completion require?",
      "options": ["An overall average pass mark", "Attendance at every session", "Level 3 (Independent) in each core area", "A high score on the final quiz"],
      "correct": 2,
      "explanation": "Completion."
    },
    {
      "section": "Assessment and completion",
      "question": "Can a high quiz score make up for being unable to integrate, test or document independently?",
      "options": [
        "Yes",
        "Only above 90%",
        "No",
        "Only for documentation"
      ],
      "correct": 2,
      "explanation": "Competency."
    },
    {
      "section": "Assessment and completion",
      "question": "What is the ultimate test described in the lesson?",
      "options": ["Your code is the most extensive in the team", "You finished before everyone else did", "Others can run, test and extend it without you", "You wrote the most documentation pages"],
      "correct": 2,
      "explanation": "Ultimate test."
    },
    {
      "section": "Assessment and completion",
      "question": "What weight does documentation quality carry?",
      "options": [
        "5%",
        "15%",
        "30%",
        "50%"
      ],
      "correct": 1,
      "explanation": "Weights."
    },
    {
      "section": "Assessment and completion",
      "question": "What weight does integration competency carry?",
      "options": [
        "25%",
        "5%",
        "40%",
        "15%"
      ],
      "correct": 3,
      "explanation": "Weights."
    },
    {
      "section": "Level 3 exit criteria",
      "question": "Which is a Level 3 exit criterion?",
      "options": ["Independently run integration, testing, UAT, docs, release", "Write a README with some guidance from a senior", "Run manual tests with help from a mentor", "Learn what an API is and how it's called"],
      "correct": 0,
      "explanation": "Level 3."
    },
    {
      "section": "Level 3 exit criteria",
      "question": "What must a Level 3 engineer communicate?",
      "options": ["Only good news, to keep morale up", "Nothing — leads communicate risk", "Only deadlines and dates", "Risks, with evidence for decisions"],
      "correct": 3,
      "explanation": "Communication."
    },
    {
      "section": "Documentation as code",
      "question": "A doc change is reviewed in the same pull request as the code. Which practice is this?",
      "options": [
        "Knowledge transfer only",
        "Retrospective",
        "Canary release",
        "Documentation as code"
      ],
      "correct": 3,
      "explanation": "Docs as code."
    },
    {
      "section": "Operational documentation",
      "question": "Name the three kinds of operational documentation in the lesson.",
      "options": ["Runbooks, troubleshooting guides, security/compliance docs", "ERDs, ADRs and the software requirements specification", "Unit, system and user acceptance test plans", "Changelogs, READMEs and release notes"],
      "correct": 0,
      "explanation": "Three kinds."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "Why record technical debt instead of just remembering it?",
      "options": ["So someone can be held responsible", "So it can be prioritised and planned", "It's only needed for audits", "Debt doesn't really matter"],
      "correct": 1,
      "explanation": "Visibility."
    },
    {
      "section": "Handover and retrospectives",
      "question": "When does a post-release retrospective happen?",
      "options": [
        "Before any planning",
        "Never",
        "During the release only",
        "After a release"
      ],
      "correct": 3,
      "explanation": "Timing."
    },
    {
      "section": "Documentation as code",
      "question": "Why does every doc need an owner?",
      "options": ["Owners make docs longer and richer", "Without one, docs drift out of date", "Markdown requires an owner field", "It's only needed for audits"],
      "correct": 1,
      "explanation": "Drift."
    },
    {
      "section": "Practical: hand over an application",
      "question": "The receiving team needs a call to find out how to deploy. What should happen next?",
      "options": ["Nothing — calls are normal", "Schedule regular calls instead", "Add the deploy steps to the docs", "Have the original team deploy it"],
      "correct": 2,
      "explanation": "Fix gaps."
    },
    {
      "section": "Assessment and completion",
      "question": "Why require Level 3 in each core area instead of an average?",
      "options": ["Averages are hard to calculate fairly", "It's an arbitrary course rule", "Strength in one can't hide a gap in another", "To make completion easier"],
      "correct": 2,
      "explanation": "Competency gates."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "Pairing a new engineer with the system's expert is which practice?",
      "options": [
        "Technical debt",
        "Knowledge transfer",
        "Canary release",
        "Smoke testing"
      ],
      "correct": 1,
      "explanation": "Pairing."
    },
    {
      "section": "Operational documentation",
      "question": "Which document would on-call engineers rely on during an incident?",
      "options": [
        "A user guide",
        "A changelog",
        "A runbook",
        "An ERD"
      ],
      "correct": 2,
      "explanation": "Runbook."
    },
    {
      "section": "Why should you know this?",
      "question": "Why does a complete handover help you personally?",
      "options": ["It keeps you on call for the system", "You can move to new work cleanly", "It doesn't help you personally", "It removes your name from the code"],
      "correct": 1,
      "explanation": "Use case 3."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "Which deliverable proves the business accepted the system?",
      "options": ["A CI/CD pipeline", "Stakeholder sign-off", "An ADR", "A runbook"],
      "correct": 1,
      "explanation": "Sign-off."
    }
  ]
};
