import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "documentation-fundamentals",
  "idPrefix": "sdlc.docs",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "What does good documentation let other people do?",
      "options": [
        "Avoid reading code",
        "Skip testing",
        "Ignore requirements",
        "Use, run and change your work without needing you"
      ],
      "correct": 3,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A new engineer gets an app running in 15 minutes. What made it possible?",
      "options": [
        "Luck",
        "A faster laptop",
        "No documentation",
        "A good README"
      ],
      "correct": 3,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "A known limitation is written down. What does it prevent?",
      "options": [
        "All bugs",
        "People wasting time treating it as a bug",
        "Deployments",
        "Testing"
      ],
      "correct": 1,
      "explanation": "Use case 2."
    },
    {
      "section": "Why documentation matters",
      "question": "Which is a benefit of documentation?",
      "options": [
        "Making code slower",
        "Preserving knowledge when people leave",
        "Hiding decisions",
        "Replacing tests"
      ],
      "correct": 1,
      "explanation": "Knowledge."
    },
    {
      "section": "Why documentation matters",
      "question": "What does undocumented software depend on?",
      "options": [
        "Nothing",
        "The database",
        "The users",
        "The memory of whoever wrote it"
      ],
      "correct": 3,
      "explanation": "Risk."
    },
    {
      "section": "Why documentation matters",
      "question": "How does documentation help onboarding?",
      "options": [
        "It slows them",
        "New people learn the system faster",
        "It doesn't",
        "It replaces training entirely"
      ],
      "correct": 1,
      "explanation": "Onboarding."
    },
    {
      "section": "Why documentation matters",
      "question": "How does documentation help support?",
      "options": [
        "It increases mistakes",
        "It has no effect",
        "It removes support",
        "Makes the system easier to support and reduces mistakes"
      ],
      "correct": 3,
      "explanation": "Support."
    },
    {
      "section": "Technical versus functional documentation",
      "question": "What does technical documentation explain?",
      "options": [
        "How the system is built and run: architecture, setup, configuration and APIs",
        "What users can do",
        "Marketing messages",
        "Prices"
      ],
      "correct": 0,
      "explanation": "Technical."
    },
    {
      "section": "Technical versus functional documentation",
      "question": "What does functional documentation explain?",
      "options": [
        "How to configure servers",
        "Database schemas",
        "Network settings",
        "What the system does for users: features, workflows and business rules"
      ],
      "correct": 3,
      "explanation": "Functional."
    },
    {
      "section": "Technical versus functional documentation",
      "question": "An installation guide is which kind?",
      "options": [
        "Technical",
        "Functional",
        "Neither",
        "Marketing"
      ],
      "correct": 0,
      "explanation": "Technical."
    },
    {
      "section": "Technical versus functional documentation",
      "question": "A guide to booking an appointment is which kind?",
      "options": [
        "Technical",
        "Neither",
        "Functional",
        "A test plan"
      ],
      "correct": 2,
      "explanation": "Functional."
    },
    {
      "section": "Technical versus functional documentation",
      "question": "API documentation is which kind?",
      "options": [
        "Technical",
        "Functional",
        "Marketing",
        "Legal"
      ],
      "correct": 0,
      "explanation": "Technical."
    },
    {
      "section": "Writing a good README",
      "question": "What is a README?",
      "options": [
        "A test report",
        "The front door of a project",
        "A release note only",
        "A database"
      ],
      "correct": 1,
      "explanation": "README."
    },
    {
      "section": "Writing a good README",
      "question": "What should a README cover first?",
      "options": [
        "The author's biography",
        "Secret keys",
        "What the project is and who it's for",
        "Unrelated links"
      ],
      "correct": 2,
      "explanation": "Purpose."
    },
    {
      "section": "Writing a good README",
      "question": "Which item belongs in a README?",
      "options": [
        "Passwords",
        "Installation and setup steps",
        "Customer data",
        "Salary info"
      ],
      "correct": 1,
      "explanation": "Setup."
    },
    {
      "section": "Writing a good README",
      "question": "Which section tells a new engineer how to start the app and check it works?",
      "options": [
        "Production secrets",
        "Personal opinions only",
        "Nothing",
        "How to run the app and its tests"
      ],
      "correct": 3,
      "explanation": "Running."
    },
    {
      "section": "Writing a good README",
      "question": "Should a README list environment variables?",
      "options": [
        "No",
        "Only their secret values",
        "Only in emails",
        "Yes, as part of configuration"
      ],
      "correct": 3,
      "explanation": "Config."
    },
    {
      "section": "Writing a good README",
      "question": "Should a README mention known limitations?",
      "options": [
        "No",
        "Only good news",
        "Only in code comments",
        "Yes"
      ],
      "correct": 3,
      "explanation": "Limitations."
    },
    {
      "section": "Writing a good README",
      "question": "Why include 'where to get help'?",
      "options": [
        "For decoration",
        "So readers know who to contact when stuck",
        "It's required by Git",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Help."
    },
    {
      "section": "Writing a good README",
      "question": "How many items does the lesson's README checklist have?",
      "options": [
        "Seven",
        "Three",
        "Ten",
        "Two"
      ],
      "correct": 0,
      "explanation": "Seven items."
    },
    {
      "section": "Markdown",
      "question": "What is Markdown?",
      "options": [
        "A database",
        "A programming language for servers",
        "A simple text format for documentation",
        "An image format"
      ],
      "correct": 2,
      "explanation": "Markdown."
    },
    {
      "section": "Markdown",
      "question": "Which can Markdown express?",
      "options": [
        "Only plain text",
        "Only images",
        "Databases",
        "Headings, lists, links, tables and code blocks"
      ],
      "correct": 3,
      "explanation": "Features."
    },
    {
      "section": "Markdown",
      "question": "Where does Markdown render nicely?",
      "options": [
        "On platforms like GitHub",
        "Only in printers",
        "Nowhere",
        "Only in spreadsheets"
      ],
      "correct": 0,
      "explanation": "Rendering."
    },
    {
      "section": "Markdown",
      "question": "Which documentation format does the lesson recommend for README files?",
      "options": [
        "PDF",
        "Word documents",
        "Markdown",
        "Screenshots"
      ],
      "correct": 2,
      "explanation": "Markdown."
    },
    {
      "section": "Guides, assumptions and limitations",
      "question": "How should installation guides be tested?",
      "options": [
        "By reading them once",
        "They don't need testing",
        "By following them on a clean machine",
        "By the author only on their laptop"
      ],
      "correct": 2,
      "explanation": "Testing docs."
    },
    {
      "section": "Guides, assumptions and limitations",
      "question": "Why document assumptions?",
      "options": [
        "To hide them",
        "So readers understand what the software expects",
        "For decoration",
        "It's not useful"
      ],
      "correct": 1,
      "explanation": "Assumptions."
    },
    {
      "section": "Guides, assumptions and limitations",
      "question": "Why document limitations?",
      "options": [
        "To hide bugs",
        "So readers understand the software's boundaries",
        "To slow users",
        "No reason"
      ],
      "correct": 1,
      "explanation": "Limitations."
    },
    {
      "section": "Guides, assumptions and limitations",
      "question": "An app assumes a Postgres database. Where should that be written?",
      "options": [
        "Nowhere",
        "In a private chat",
        "In the documentation's assumptions or prerequisites",
        "In the logo"
      ],
      "correct": 2,
      "explanation": "Assumption."
    },
    {
      "section": "Documentation version control",
      "question": "Where should documentation be kept?",
      "options": [
        "In the same repository as the code",
        "In personal email",
        "On a sticky note",
        "Nowhere"
      ],
      "correct": 0,
      "explanation": "Version control."
    },
    {
      "section": "Documentation version control",
      "question": "When should documentation be updated?",
      "options": [
        "Once a year",
        "In the same change as the code it describes",
        "Never",
        "Only after release"
      ],
      "correct": 1,
      "explanation": "Same change."
    },
    {
      "section": "Documentation version control",
      "question": "Why keep docs with the code?",
      "options": [
        "So the docs match the version of the code they describe",
        "To make repos bigger",
        "For decoration",
        "Git requires it"
      ],
      "correct": 0,
      "explanation": "Versioning."
    },
    {
      "section": "Documentation version control",
      "question": "Setup steps are out of date and break onboarding. What fixes it?",
      "options": [
        "Deleting the docs",
        "Version-controlled docs updated with each change",
        "Verbal instructions",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Use case 3."
    },
    {
      "section": "Practical: document an application",
      "question": "What is the goal of the documentation practical?",
      "options": [
        "The README is long",
        "It uses many images",
        "Another engineer can install and run the app independently",
        "It's written fast"
      ],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "Practical: document an application",
      "question": "How do you check your documentation in the practical?",
      "options": [
        "Read it yourself once",
        "Ask someone else to follow it and fix where they get stuck",
        "Count the words",
        "Skip checking"
      ],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Level 1 exit criteria",
      "question": "Which is a Level 1 exit criterion?",
      "options": [
        "Lead a UAT cycle",
        "Design ADR governance",
        "Produce foundational documentation with guidance",
        "Run a release with rollback"
      ],
      "correct": 2,
      "explanation": "Level 1."
    },
    {
      "section": "Level 1 exit criteria",
      "question": "Which is NOT a Level 1 exit criterion?",
      "options": [
        "Explain the lifecycle",
        "Perform basic integrations",
        "Report defects",
        "Facilitate UAT independently"
      ],
      "correct": 3,
      "explanation": "Later level."
    },
    {
      "section": "Writing a good README",
      "question": "A README says 'run it' but not how. What's missing?",
      "options": [
        "The logo",
        "The author's age",
        "The steps to run the application",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Missing steps."
    },
    {
      "section": "Technical versus functional documentation",
      "question": "A list of business rules for refunds is which kind?",
      "options": [
        "Technical",
        "Functional",
        "Marketing",
        "Legal"
      ],
      "correct": 1,
      "explanation": "Functional."
    },
    {
      "section": "Markdown",
      "question": "Which Markdown feature would you use to show a terminal command clearly?",
      "options": [
        "A heading",
        "A link",
        "A code block",
        "A table"
      ],
      "correct": 2,
      "explanation": "Code blocks."
    },
    {
      "section": "Why documentation matters",
      "question": "A key developer leaves and nobody knows how deployment works. What was missing?",
      "options": [
        "More code",
        "Fewer tests",
        "Documentation",
        "A faster server"
      ],
      "correct": 2,
      "explanation": "Knowledge loss."
    },
    {
      "section": "Guides, assumptions and limitations",
      "question": "A guide was written from memory and never tried. What's the risk?",
      "options": [
        "None",
        "Steps are missing or wrong",
        "It's too accurate",
        "It's too short"
      ],
      "correct": 1,
      "explanation": "Untested docs."
    },
    {
      "section": "Documentation version control",
      "question": "A pull request changes an API but not its docs. What should a reviewer ask for?",
      "options": [
        "Update the docs in the same change",
        "Nothing",
        "Delete the docs",
        "A new repository"
      ],
      "correct": 0,
      "explanation": "Same change."
    },
    {
      "section": "Writing a good README",
      "question": "Should production secrets ever appear in a README?",
      "options": [
        "Yes",
        "Only in private repos",
        "No",
        "Only temporarily"
      ],
      "correct": 2,
      "explanation": "Secrets."
    },
    {
      "section": "Technical versus functional documentation",
      "question": "Who mainly reads functional documentation?",
      "options": [
        "Only database admins",
        "Only compilers",
        "No one",
        "Users and business stakeholders"
      ],
      "correct": 3,
      "explanation": "Audience."
    },
    {
      "section": "Technical versus functional documentation",
      "question": "Who mainly reads technical documentation?",
      "options": [
        "Only customers",
        "Only marketers",
        "Engineers who build and run the system",
        "No one"
      ],
      "correct": 2,
      "explanation": "Audience."
    },
    {
      "section": "Markdown",
      "question": "Why is Markdown popular for docs in repositories?",
      "options": [
        "It's encrypted",
        "It's a database",
        "It's simple text that renders well and works with version control",
        "It runs code"
      ],
      "correct": 2,
      "explanation": "Simplicity."
    },
    {
      "section": "Guides, assumptions and limitations",
      "question": "What's the best test of an installation guide?",
      "options": [
        "A clean machine with no prior setup",
        "The author's own laptop",
        "A screenshot",
        "Reading it aloud"
      ],
      "correct": 0,
      "explanation": "Clean machine."
    },
    {
      "section": "Writing a good README",
      "question": "What should the README say about prerequisites?",
      "options": [
        "Nothing",
        "Only the license",
        "What must be installed or available before setup",
        "The author's email only"
      ],
      "correct": 2,
      "explanation": "Prerequisites."
    },
    {
      "section": "Why documentation matters",
      "question": "Which statement is true?",
      "options": [
        "Undocumented systems are harder and riskier to support",
        "Documentation slows teams forever",
        "Code explains everything",
        "Docs are only for auditors"
      ],
      "correct": 0,
      "explanation": "Value."
    },
    {
      "section": "Why should you know this?",
      "question": "Why do onboarding problems often come from outdated docs?",
      "options": [
        "Setup steps changed but the docs weren't updated",
        "Docs never change",
        "New engineers are slow",
        "Laptops are old"
      ],
      "correct": 0,
      "explanation": "Use case 3."
    }
  ]
};
