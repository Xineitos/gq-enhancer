import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "introduction-to-the-software-development-lifecycle",
  "idPrefix": "sdlc.intro",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "What is the SDLC?",
      "options": [
        "The whole journey from an idea to software that runs reliably for real users",
        "Only writing code",
        "Only testing",
        "A programming language"
      ],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A feature is 'done' in code but untested, undocumented and undeployed. What does the SDLC show?",
      "options": [
        "That it's finished",
        "What's still missing before it's really done",
        "That testing is optional",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "A bug appears only in production because staging differed. Which SDLC idea explains it?",
      "options": [
        "Environments",
        "Methodologies",
        "User stories",
        "Markdown"
      ],
      "correct": 0,
      "explanation": "Use case 3."
    },
    {
      "section": "The SDLC stages",
      "question": "What is the first SDLC stage?",
      "options": [
        "Development",
        "Release",
        "Requirements and discovery",
        "Operations"
      ],
      "correct": 2,
      "explanation": "Stage 1."
    },
    {
      "section": "The SDLC stages",
      "question": "Which stage decides how to build the solution?",
      "options": [
        "Operations",
        "UAT",
        "Integration",
        "Planning and design"
      ],
      "correct": 3,
      "explanation": "Stage 2."
    },
    {
      "section": "The SDLC stages",
      "question": "Which stage connects the code with other components and systems?",
      "options": [
        "Integration",
        "Discovery",
        "UAT",
        "Design"
      ],
      "correct": 0,
      "explanation": "Stage 4."
    },
    {
      "section": "The SDLC stages",
      "question": "Which stage has business users confirm the software meets their needs?",
      "options": [
        "Development",
        "Integration",
        "Design",
        "User acceptance testing"
      ],
      "correct": 3,
      "explanation": "Stage 6."
    },
    {
      "section": "The SDLC stages",
      "question": "Which stage puts the software into production?",
      "options": [
        "Discovery",
        "Testing",
        "Release and deployment",
        "Design"
      ],
      "correct": 2,
      "explanation": "Stage 7."
    },
    {
      "section": "The SDLC stages",
      "question": "Which stage runs, monitors and improves the software?",
      "options": [
        "Discovery",
        "Design",
        "UAT",
        "Operations and maintenance"
      ],
      "correct": 3,
      "explanation": "Stage 8."
    },
    {
      "section": "The SDLC stages",
      "question": "How many SDLC stages does the course list?",
      "options": [
        "Three",
        "Five",
        "Eight",
        "Twelve"
      ],
      "correct": 2,
      "explanation": "Eight stages."
    },
    {
      "section": "The SDLC stages",
      "question": "When should documentation happen in the SDLC?",
      "options": [
        "Only at the end",
        "Only at the start",
        "Continuously, throughout the lifecycle",
        "Never"
      ],
      "correct": 2,
      "explanation": "Continuous."
    },
    {
      "section": "The SDLC stages",
      "question": "When should integration and testing happen?",
      "options": [
        "Incrementally, not only when development is complete",
        "Only at the very end",
        "Only before design",
        "Never"
      ],
      "correct": 0,
      "explanation": "Incremental."
    },
    {
      "section": "The SDLC stages",
      "question": "Which comes first: integration or UAT?",
      "options": [
        "Integration",
        "UAT",
        "They happen together always",
        "Neither"
      ],
      "correct": 0,
      "explanation": "Order."
    },
    {
      "section": "The SDLC stages",
      "question": "Put in order: development, discovery, release, testing.",
      "options": [
        "Discovery, development, testing, release",
        "Release, testing, development, discovery",
        "Development, release, discovery, testing",
        "Testing, discovery, release, development"
      ],
      "correct": 0,
      "explanation": "Order."
    },
    {
      "section": "Methodologies",
      "question": "Which methodology finishes each stage before the next begins?",
      "options": [
        "Agile",
        "Waterfall",
        "Iterative",
        "Kanban only"
      ],
      "correct": 1,
      "explanation": "Waterfall."
    },
    {
      "section": "Methodologies",
      "question": "Which methodology delivers work in short iterations with frequent feedback?",
      "options": [
        "Waterfall",
        "Big bang",
        "None",
        "Agile"
      ],
      "correct": 3,
      "explanation": "Agile."
    },
    {
      "section": "Methodologies",
      "question": "What is iterative development?",
      "options": [
        "Building everything at once",
        "Building and improving the product in repeated cycles",
        "Never changing the product",
        "Only writing documents"
      ],
      "correct": 1,
      "explanation": "Iterative."
    },
    {
      "section": "Methodologies",
      "question": "What is Waterfall's main weakness?",
      "options": [
        "It's slow to change",
        "It's unpredictable",
        "It has no stages",
        "It needs no planning"
      ],
      "correct": 0,
      "explanation": "Rigidity."
    },
    {
      "section": "Methodologies",
      "question": "What is Waterfall's main strength?",
      "options": [
        "Fast change",
        "Predictability",
        "No planning",
        "No documentation"
      ],
      "correct": 1,
      "explanation": "Predictable."
    },
    {
      "section": "Methodologies",
      "question": "Which approach do most teams use today?",
      "options": [
        "Pure Waterfall only",
        "An agile or iterative approach",
        "No process",
        "Random"
      ],
      "correct": 1,
      "explanation": "Common practice."
    },
    {
      "section": "Roles and responsibilities",
      "question": "Who usually owns requirements?",
      "options": [
        "Only testers",
        "Product owners or business analysts",
        "Only DevOps",
        "The customer's IT"
      ],
      "correct": 1,
      "explanation": "Roles."
    },
    {
      "section": "Roles and responsibilities",
      "question": "Who manages environments and releases?",
      "options": [
        "Business analysts",
        "Marketing",
        "DevOps or platform engineers",
        "End users"
      ],
      "correct": 2,
      "explanation": "Roles."
    },
    {
      "section": "Roles and responsibilities",
      "question": "Who confirms acceptance?",
      "options": [
        "Only developers",
        "Only DevOps",
        "Business stakeholders",
        "The database"
      ],
      "correct": 2,
      "explanation": "Roles."
    },
    {
      "section": "Roles and responsibilities",
      "question": "Who is responsible for quality and documentation?",
      "options": [
        "Only testers",
        "Only managers",
        "Everyone on the team",
        "No one"
      ],
      "correct": 2,
      "explanation": "Shared."
    },
    {
      "section": "Roles and responsibilities",
      "question": "Who builds the software?",
      "options": [
        "Business stakeholders",
        "Developers",
        "End users",
        "Auditors"
      ],
      "correct": 1,
      "explanation": "Roles."
    },
    {
      "section": "Functional and non-functional requirements",
      "question": "What do functional requirements describe?",
      "options": [
        "How fast it is",
        "What the system does",
        "How secure it is",
        "How it looks only"
      ],
      "correct": 1,
      "explanation": "Functional."
    },
    {
      "section": "Functional and non-functional requirements",
      "question": "What do non-functional requirements describe?",
      "options": [
        "How well the system does it, such as speed, security and availability",
        "What features it has",
        "Who uses it",
        "Its price"
      ],
      "correct": 0,
      "explanation": "Non-functional."
    },
    {
      "section": "Functional and non-functional requirements",
      "question": "'A customer can book an appointment' is which kind of requirement?",
      "options": [
        "Non-functional",
        "Functional",
        "Neither",
        "A test case"
      ],
      "correct": 1,
      "explanation": "Functional."
    },
    {
      "section": "Functional and non-functional requirements",
      "question": "'Pages load in under 2 seconds' is which kind?",
      "options": [
        "Functional",
        "A user story",
        "Non-functional",
        "A bug"
      ],
      "correct": 2,
      "explanation": "Non-functional."
    },
    {
      "section": "Functional and non-functional requirements",
      "question": "'The site meets accessibility standards' is which kind?",
      "options": [
        "Functional",
        "A defect",
        "Non-functional",
        "A release"
      ],
      "correct": 2,
      "explanation": "Accessibility."
    },
    {
      "section": "Definition of Ready and Definition of Done",
      "question": "What is the Definition of Ready?",
      "options": [
        "What makes work finished",
        "What a piece of work needs before development starts",
        "A release plan",
        "A test report"
      ],
      "correct": 1,
      "explanation": "DoR."
    },
    {
      "section": "Definition of Ready and Definition of Done",
      "question": "What is the Definition of Done?",
      "options": [
        "What work needs before starting",
        "A list of bugs",
        "A deployment script",
        "What must be true before work counts as finished"
      ],
      "correct": 3,
      "explanation": "DoD."
    },
    {
      "section": "Definition of Ready and Definition of Done",
      "question": "Clear acceptance criteria and no open blockers belong to which definition?",
      "options": [
        "Definition of Done",
        "Neither",
        "UAT plan",
        "Definition of Ready"
      ],
      "correct": 3,
      "explanation": "DoR."
    },
    {
      "section": "Definition of Ready and Definition of Done",
      "question": "Code reviewed, tests passing and docs updated belong to which definition?",
      "options": [
        "Definition of Ready",
        "Neither",
        "Requirements",
        "Definition of Done"
      ],
      "correct": 3,
      "explanation": "DoD."
    },
    {
      "section": "Definition of Ready and Definition of Done",
      "question": "A ticket has no acceptance criteria. Is it ready for development?",
      "options": [
        "No",
        "Yes",
        "Only on Fridays",
        "Only for bugs"
      ],
      "correct": 0,
      "explanation": "Not ready."
    },
    {
      "section": "Definition of Ready and Definition of Done",
      "question": "Code is merged but not deployed to the agreed environment. Is it done?",
      "options": [
        "Yes, always",
        "Done means merged",
        "Not if deployment is part of the Definition of Done",
        "Done means written"
      ],
      "correct": 2,
      "explanation": "DoD."
    },
    {
      "section": "Environments",
      "question": "Where do engineers build and experiment?",
      "options": [
        "Production",
        "Development environment",
        "Staging",
        "UAT sign-off"
      ],
      "correct": 1,
      "explanation": "Dev."
    },
    {
      "section": "Environments",
      "question": "Which environment is production-like for final checks?",
      "options": [
        "Development",
        "Staging",
        "Laptop",
        "None"
      ],
      "correct": 1,
      "explanation": "Staging."
    },
    {
      "section": "Environments",
      "question": "Where do real users use the software?",
      "options": [
        "Production",
        "Staging",
        "Testing",
        "Development"
      ],
      "correct": 0,
      "explanation": "Production."
    },
    {
      "section": "Environments",
      "question": "Where does QA run tests?",
      "options": [
        "Production only",
        "Testing environment",
        "Nowhere",
        "The customer's laptop"
      ],
      "correct": 1,
      "explanation": "Testing."
    },
    {
      "section": "Environments",
      "question": "Why do 'works on my machine' bugs happen?",
      "options": [
        "Code is always identical",
        "Differences between environments",
        "Users are wrong",
        "Testing found them"
      ],
      "correct": 1,
      "explanation": "Environment drift."
    },
    {
      "section": "Environments",
      "question": "How many environments does the lesson describe?",
      "options": [
        "Two",
        "Four",
        "Six",
        "One"
      ],
      "correct": 1,
      "explanation": "Dev, test, staging, prod."
    },
    {
      "section": "Practical: map an application to the SDLC",
      "question": "In the practical, what do you write for each stage?",
      "options": [
        "Only the stage name",
        "The weather",
        "Nothing",
        "What was done, who did it and what evidence exists"
      ],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Methodologies",
      "question": "A team ships a small improvement every two weeks and adjusts based on feedback. Which methodology?",
      "options": [
        "Waterfall",
        "Big bang",
        "Agile",
        "No methodology"
      ],
      "correct": 2,
      "explanation": "Agile."
    },
    {
      "section": "The SDLC stages",
      "question": "Which stage is about understanding the problem and user needs?",
      "options": [
        "Operations",
        "Release",
        "Integration",
        "Requirements and discovery"
      ],
      "correct": 3,
      "explanation": "Discovery."
    },
    {
      "section": "Functional and non-functional requirements",
      "question": "'Only managers can approve refunds' is which kind?",
      "options": [
        "Non-functional",
        "Functional",
        "An environment",
        "A methodology"
      ],
      "correct": 1,
      "explanation": "Functional rule."
    },
    {
      "section": "Environments",
      "question": "Should production and staging be configured differently on purpose?",
      "options": [
        "Yes, completely different",
        "It doesn't matter",
        "As little as possible, so staging predicts production",
        "Only fonts differ"
      ],
      "correct": 2,
      "explanation": "Parity."
    },
    {
      "section": "Definition of Ready and Definition of Done",
      "question": "Why agree a Definition of Ready?",
      "options": [
        "To slow work",
        "For decoration",
        "It's required by Git",
        "So the team doesn't start work that isn't clear enough"
      ],
      "correct": 3,
      "explanation": "Clarity."
    },
    {
      "section": "Why should you know this?",
      "question": "A team argues about what 'ready' means. What settles it?",
      "options": [
        "A Definition of Done",
        "A Definition of Ready",
        "A release note",
        "A bug report"
      ],
      "correct": 1,
      "explanation": "Use case 2."
    },
    {
      "section": "The SDLC stages",
      "question": "Which stage comes immediately after testing and QA?",
      "options": [
        "Release",
        "Discovery",
        "User acceptance testing",
        "Development"
      ],
      "correct": 2,
      "explanation": "Order."
    }
  ]
};
