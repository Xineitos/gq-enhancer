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
      "options": ["Avoid reading the code entirely", "Skip testing the changes they make", "Ignore the original requirements", "Use, run and change it without you"],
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
      "options": ["Every bug in that area", "Time lost treating it as a bug", "Deployments of that feature", "Testing of that area"],
      "correct": 1,
      "explanation": "Use case 2."
    },
    {
      "section": "Why documentation matters",
      "question": "Which is a benefit of documentation?",
      "options": ["It makes the code run slower", "It keeps knowledge when people leave", "It hides design decisions", "It replaces the need for tests"],
      "correct": 1,
      "explanation": "Knowledge."
    },
    {
      "section": "Why documentation matters",
      "question": "What does undocumented software depend on?",
      "options": ["Nothing — code explains itself", "The database's structure", "The users' patience", "Whoever wrote it remembering"],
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
      "options": ["It increases mistakes", "It has no real effect", "It removes the need for support", "Easier support, fewer mistakes"],
      "correct": 3,
      "explanation": "Support."
    },
    {
      "section": "Technical versus functional documentation",
      "question": "What does technical documentation explain?",
      "options": ["How it's built and run: architecture, setup, config, APIs", "What users can do with each feature and workflow", "The marketing messages used to sell the product", "The pricing tiers and what each one includes"],
      "correct": 0,
      "explanation": "Technical."
    },
    {
      "section": "Technical versus functional documentation",
      "question": "What does functional documentation explain?",
      "options": ["How to configure and patch the servers", "The database schemas and their indexes", "The network settings and firewall rules", "What it does for users: features, flows, rules"],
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
      "options": ["The author's biography", "Secret keys for setup", "What it is and who it's for", "Links to unrelated projects"],
      "correct": 2,
      "explanation": "Purpose."
    },
    {
      "section": "Writing a good README",
      "question": "Which item belongs in a README?",
      "options": ["Production passwords", "Installation and setup steps", "Sample customer data", "Team salary details"],
      "correct": 1,
      "explanation": "Setup."
    },
    {
      "section": "Writing a good README",
      "question": "Which section tells a new engineer how to start the app and check it works?",
      "options": ["Production secrets for each environment", "The author's opinions on the design", "Nothing — engineers should explore", "How to run the app and its tests"],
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
      "options": ["It's there for decoration", "So stuck readers know who to ask", "Git requires that section", "There's no real reason"],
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
      "options": ["Only plain, unformatted text", "Only embedded images", "Database queries and schemas", "Headings, lists, links, tables, code"],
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
      "options": ["To keep them hidden from users", "So readers see what it expects", "So the doc looks more complete", "It isn't useful in practice"],
      "correct": 1,
      "explanation": "Assumptions."
    },
    {
      "section": "Guides, assumptions and limitations",
      "question": "Why document limitations?",
      "options": ["To hide the known bugs from users", "So readers know its boundaries", "To discourage people using it", "There's no real reason to"],
      "correct": 1,
      "explanation": "Limitations."
    },
    {
      "section": "Guides, assumptions and limitations",
      "question": "An app assumes a Postgres database. Where should that be written?",
      "options": ["Nowhere — it's obvious from the code", "In a private chat with the team", "In the assumptions or prerequisites", "In a comment inside the config file"],
      "correct": 2,
      "explanation": "Assumption."
    },
    {
      "section": "Documentation version control",
      "question": "Where should documentation be kept?",
      "options": ["In the code's own repository", "In a personal email thread", "On a sticky note on a desk", "Nowhere — the code explains it"],
      "correct": 0,
      "explanation": "Version control."
    },
    {
      "section": "Documentation version control",
      "question": "When should documentation be updated?",
      "options": ["Once a year in a doc review", "In the same change as the code", "Never after the first release", "Only after each release ships"],
      "correct": 1,
      "explanation": "Same change."
    },
    {
      "section": "Documentation version control",
      "question": "Why keep docs with the code?",
      "options": ["So docs match the code version they describe", "To keep all project files in one large repo", "So the docs build faster in the pipeline", "Git requires docs alongside source code"],
      "correct": 0,
      "explanation": "Versioning."
    },
    {
      "section": "Documentation version control",
      "question": "Setup steps are out of date and break onboarding. What fixes it?",
      "options": ["Delete the docs entirely", "Versioned docs updated with each change", "Verbal instructions for new starters", "Nothing — onboarding always breaks"],
      "correct": 1,
      "explanation": "Use case 3."
    },
    {
      "section": "Practical: document an application",
      "question": "What is the goal of the documentation practical?",
      "options": ["The README is as long as possible", "It uses lots of images and diagrams", "Another engineer can install and run it alone", "It's written as quickly as possible"],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "Practical: document an application",
      "question": "How do you check your documentation in the practical?",
      "options": ["Read it through once yourself", "Have someone follow it; fix where they stick", "Count the words against a target", "Skip checking — it was written carefully"],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Level 1 exit criteria",
      "question": "Which is a Level 1 exit criterion?",
      "options": ["Lead a full UAT cycle on your own", "Design ADR governance for the team", "Write foundational docs with guidance", "Run a production release with rollback"],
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
      "options": ["The project logo", "The author's details", "The steps to run it", "Nothing at all"],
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
      "options": ["None — memory is reliable", "Steps are missing or wrong", "It's too accurate", "It's too short"],
      "correct": 1,
      "explanation": "Untested docs."
    },
    {
      "section": "Documentation version control",
      "question": "A pull request changes an API but not its docs. What should a reviewer ask for?",
      "options": ["Update the docs in the same change", "Nothing — docs can follow later", "Delete the outdated docs", "Move the docs to a new repo"],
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
      "options": ["Only database administrators", "Only the build pipeline", "No one in particular", "Users and business stakeholders"],
      "correct": 3,
      "explanation": "Audience."
    },
    {
      "section": "Technical versus functional documentation",
      "question": "Who mainly reads technical documentation?",
      "options": ["Only the customers", "Only the marketing team", "Engineers who build and run it", "No one in particular"],
      "correct": 2,
      "explanation": "Audience."
    },
    {
      "section": "Markdown",
      "question": "Why is Markdown popular for docs in repositories?",
      "options": ["It's encrypted at rest by default", "It stores data like a small database", "Simple text that renders well and versions well", "It can run code blocks inside it directly"],
      "correct": 2,
      "explanation": "Simplicity."
    },
    {
      "section": "Guides, assumptions and limitations",
      "question": "What's the best test of an installation guide?",
      "options": ["A clean machine with no prior setup", "The author's own laptop", "A screenshot of each step", "Reading it aloud to the team"],
      "correct": 0,
      "explanation": "Clean machine."
    },
    {
      "section": "Writing a good README",
      "question": "What should the README say about prerequisites?",
      "options": ["Nothing about them", "Only the licence terms", "What must be installed first", "Only the author's email"],
      "correct": 2,
      "explanation": "Prerequisites."
    },
    {
      "section": "Why documentation matters",
      "question": "Which statement is true?",
      "options": ["Undocumented systems are harder and riskier to support", "Documentation slows teams down permanently", "Clean code explains everything that matters", "Docs are only really needed for auditors"],
      "correct": 0,
      "explanation": "Value."
    },
    {
      "section": "Why should you know this?",
      "question": "Why do onboarding problems often come from outdated docs?",
      "options": ["Setup changed but the docs weren't updated", "Docs never need to change after release", "New engineers are slow to learn things", "Laptops are too old to run setup"],
      "correct": 0,
      "explanation": "Use case 3."
    }
  ]
};
