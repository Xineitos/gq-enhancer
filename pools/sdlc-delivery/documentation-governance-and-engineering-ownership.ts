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
      "options": [
        "How much code you wrote",
        "Whether another team can run and change it without you",
        "How fast you typed",
        "How many meetings you held"
      ],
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
      "options": [
        "A changelog",
        "A README",
        "A user guide",
        "A technical debt register"
      ],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "Documentation as code",
      "question": "What is documentation as code?",
      "options": [
        "Writing docs in code comments only",
        "Printing docs",
        "Never documenting",
        "Keeping docs in version control next to the code, reviewing and checking them the same way"
      ],
      "correct": 3,
      "explanation": "Docs as code."
    },
    {
      "section": "Documentation as code",
      "question": "What is a single source of truth?",
      "options": [
        "Many copies of the same doc",
        "No documentation",
        "One authoritative place for each topic",
        "A chat channel"
      ],
      "correct": 2,
      "explanation": "SSOT."
    },
    {
      "section": "Documentation as code",
      "question": "Why give documentation an owner?",
      "options": [
        "To blame them",
        "Someone is responsible for keeping it accurate",
        "For decoration",
        "Docs don't need owners"
      ],
      "correct": 1,
      "explanation": "Ownership."
    },
    {
      "section": "Documentation as code",
      "question": "Setup steps live in the README, a wiki and a chat pin, and they differ. What's missing?",
      "options": [
        "A single source of truth",
        "More copies",
        "A new logo",
        "A changelog"
      ],
      "correct": 0,
      "explanation": "SSOT."
    },
    {
      "section": "Documentation as code",
      "question": "What can automatic checks on docs catch?",
      "options": [
        "Nothing",
        "Problems such as broken links or outdated sections",
        "Only spelling",
        "Server outages"
      ],
      "correct": 1,
      "explanation": "Automated validation."
    },
    {
      "section": "Operational documentation",
      "question": "What is an operational runbook?",
      "options": [
        "A marketing plan",
        "Step-by-step procedures for routine tasks and incidents",
        "A test report",
        "A user story"
      ],
      "correct": 1,
      "explanation": "Runbook."
    },
    {
      "section": "Operational documentation",
      "question": "What does a troubleshooting guide contain?",
      "options": [
        "Symptoms, causes and fixes for common problems",
        "Release dates",
        "Staff names",
        "Marketing copy"
      ],
      "correct": 0,
      "explanation": "Troubleshooting."
    },
    {
      "section": "Operational documentation",
      "question": "What does security and compliance documentation cover?",
      "options": [
        "Controls, data handling and evidence for audits",
        "UI colours",
        "Lunch menus",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Compliance docs."
    },
    {
      "section": "Operational documentation",
      "question": "'Disk full on the reporting server: steps 1–6 to clear it' belongs in which document?",
      "options": [
        "An ADR",
        "A user guide",
        "An operational runbook",
        "An ERD"
      ],
      "correct": 2,
      "explanation": "Runbook."
    },
    {
      "section": "Operational documentation",
      "question": "'Users see error E42 → cause: expired token → fix: re-login' belongs in which document?",
      "options": [
        "A changelog",
        "An ADR",
        "A troubleshooting guide",
        "A test plan"
      ],
      "correct": 2,
      "explanation": "Troubleshooting."
    },
    {
      "section": "Operational documentation",
      "question": "An auditor asks how customer data is protected. Which documentation helps?",
      "options": [
        "The user guide",
        "The changelog",
        "Security and compliance documentation",
        "The README only"
      ],
      "correct": 2,
      "explanation": "Compliance."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "What is a technical debt register?",
      "options": [
        "A list of bank loans",
        "A bug count only",
        "A team roster",
        "A record of known shortcuts and weaknesses, their impact and the plan to address them"
      ],
      "correct": 3,
      "explanation": "Debt register."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "What three things does a debt register record for each item?",
      "options": [
        "Only the author",
        "The shortcut or weakness, its impact and the plan",
        "Only the date",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Contents."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "What is knowledge transfer?",
      "options": [
        "Copying files",
        "Deleting old code",
        "Moving understanding to others through documentation, walkthroughs and pairing",
        "Hiring"
      ],
      "correct": 2,
      "explanation": "Knowledge transfer."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "Which methods does the lesson name for knowledge transfer?",
      "options": [
        "Only email",
        "Only meetings",
        "None",
        "Documentation, walkthroughs and pairing"
      ],
      "correct": 3,
      "explanation": "Methods."
    },
    {
      "section": "Handover and retrospectives",
      "question": "What is an engineering handover?",
      "options": [
        "Leaving without notice",
        "Deleting the repo",
        "Giving the receiving team everything they need to own the system",
        "A marketing launch"
      ],
      "correct": 2,
      "explanation": "Handover."
    },
    {
      "section": "Handover and retrospectives",
      "question": "What is a post-release retrospective?",
      "options": [
        "A blame session",
        "A release party only",
        "A deployment",
        "A review of what went well and what to improve, turned into actions"
      ],
      "correct": 3,
      "explanation": "Retrospective."
    },
    {
      "section": "Handover and retrospectives",
      "question": "What should a retrospective produce?",
      "options": [
        "Only complaints",
        "Actions that improve the next release",
        "Nothing",
        "A new logo"
      ],
      "correct": 1,
      "explanation": "Actions."
    },
    {
      "section": "Practical: hand over an application",
      "question": "What is the goal of the handover practical?",
      "options": [
        "The original team stays on call forever",
        "Another team runs the app without verbal instructions from the original developers",
        "The app is deleted",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Practical: hand over an application",
      "question": "In the practical, what does every question the receiving team has to ask represent?",
      "options": [
        "A success",
        "Nothing",
        "A gap to fix in the documentation",
        "A bug in their skills"
      ],
      "correct": 2,
      "explanation": "Gaps."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "What kind of application does the capstone suggest?",
      "options": [
        "A service booking and management platform",
        "A video game",
        "A spreadsheet",
        "A static brochure"
      ],
      "correct": 0,
      "explanation": "Capstone."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "How does the capstone application develop over the course?",
      "options": [
        "It stays a single page",
        "It grows from a frontend, backend and database into a tested, documented, releasable system",
        "It's rebuilt each week from scratch",
        "It's never finished"
      ],
      "correct": 1,
      "explanation": "Growth."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "How many deliverable areas does the capstone have?",
      "options": [
        "Four: integration, testing and UAT, documentation, and production readiness",
        "Two",
        "Ten",
        "One"
      ],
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
      "options": [
        "A requirements traceability matrix",
        "A rollback plan",
        "A runbook",
        "A CI/CD pipeline"
      ],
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
      "options": [
        "Release notes",
        "An integration error-handling strategy",
        "A user guide",
        "A defect register"
      ],
      "correct": 1,
      "explanation": "Area."
    },
    {
      "section": "Assessment and completion",
      "question": "Which assessment area carries 20% alongside the capstone?",
      "options": [
        "Knowledge checks only",
        "Documentation only",
        "Integration only",
        "Testing and UAT competency (and practical exercises)"
      ],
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
      "options": [
        "Only an overall pass mark",
        "Attendance only",
        "Level 3, Independent, in each core area",
        "A high quiz score alone"
      ],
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
      "options": [
        "Your code is the longest",
        "You finished first",
        "Another engineer can understand, run, test, maintain and extend your work without you",
        "You wrote the most docs"
      ],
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
      "options": [
        "Independently manage integration, testing, UAT, documentation and release readiness",
        "Write a README with guidance",
        "Run manual tests with help",
        "Learn what an API is"
      ],
      "correct": 0,
      "explanation": "Level 3."
    },
    {
      "section": "Level 3 exit criteria",
      "question": "What must a Level 3 engineer communicate?",
      "options": [
        "Only good news",
        "Nothing",
        "Only deadlines",
        "Risks, with evidence supporting delivery decisions"
      ],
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
      "options": [
        "Runbooks, troubleshooting guides and security/compliance documentation",
        "ERDs, ADRs, SRS",
        "Unit, system, UAT",
        "Changelogs, READMEs, release notes"
      ],
      "correct": 0,
      "explanation": "Three kinds."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "Why record technical debt instead of just remembering it?",
      "options": [
        "To blame people",
        "So it can be prioritised and planned, not forgotten",
        "It's decoration",
        "Debt doesn't matter"
      ],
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
      "options": [
        "Owners make docs longer",
        "Without one, docs drift out of date",
        "It's required by Markdown",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Drift."
    },
    {
      "section": "Practical: hand over an application",
      "question": "The receiving team needs a call to find out how to deploy. What should happen next?",
      "options": [
        "Nothing",
        "Keep calling forever",
        "Add the deployment steps to the documentation",
        "Delete the app"
      ],
      "correct": 2,
      "explanation": "Fix gaps."
    },
    {
      "section": "Assessment and completion",
      "question": "Why require Level 3 in each core area instead of an average?",
      "options": [
        "Averages are hard to calculate",
        "It's random",
        "Strength in one area can't hide inability in another",
        "To make it easier"
      ],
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
      "options": [
        "It keeps you on call forever",
        "You can move to a new project cleanly",
        "It doesn't help",
        "It deletes your work"
      ],
      "correct": 1,
      "explanation": "Use case 3."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "Which deliverable proves the business accepted the system?",
      "options": [
        "A CI/CD pipeline",
        "Stakeholder acceptance and sign-off",
        "An ADR",
        "A runbook"
      ],
      "correct": 1,
      "explanation": "Sign-off."
    }
  ]
};
