import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "documentation-fundamentals",
  "idPrefix": "sdlc.docs",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which use case from the lesson does this onboarding log show?","options":["Out-of-date setup steps breaking onboarding","A known limitation mistaken for a bug","A README that gets an app running in 15 minutes","Functional docs used instead of technical docs"],"correct":0,"explanation":"The setup steps changed but the docs didn't, which breaks onboarding. Keeping docs version-controlled and updated with the code fixes it.","code":"New starter, week 1\nMon  README step 3 says: \"run setup.bat\"\n     setup.bat was removed six months ago\nTue  Asked three people; each gave different steps\nWed  App finally runs; README still unchanged"},
    {"section":"Why should you know this?","question":"What would have saved this time?","options":["A longer defect report with more evidence","More automated tests on the export feature","Writing the 10,000-row cap as a known limitation","Moving the export docs to a separate wiki"],"correct":2,"explanation":"When a known limitation is written down, nobody wastes time treating it as a bug.","code":"BUG-412  Report export stops at 10,000 rows\nStatus:  investigated for 2 days by two developers\nOutcome: closed as \"by design\"\nComment: \"The export was always capped at 10,000\n          rows. We just never wrote that down.\""},
    {"section":"Why should you know this?","question":"Which outcome does the lesson link to a good README?","options":["A new engineer never needs to read any code","A new engineer gets the app running in minutes","A new engineer can skip the tests on day one","A new engineer writes their own setup steps"],"correct":1,"explanation":"The lesson's use case: a new engineer gets an app running in 15 minutes from the README instead of two days of questions."},
    {"section":"Why should you know this?","question":"What does this team chat show is missing?","options":["More tests on the booking app","A Definition of Done for the booking app","A faster local machine for Sam","Docs that let others run it without the author"],"correct":3,"explanation":"Good documentation lets other people use, run and change your work without needing you.","code":"#team-booking\nSam:  how do I run the booking app locally?\nLee:  ask Priya, she built it\nSam:  Priya is on leave for 2 weeks\nLee:  then I guess you wait"},
    {"section":"Why should you know this?","question":"According to the lesson, good documentation lets other people do what with your work?","options":["Review it before you merge it","Rewrite it in another language","Use, run and change it without needing you","Test it without any test environment"],"correct":2,"explanation":"Good documentation lets other people use, run and change your work without needing you."},
    {"section":"Why documentation matters","question":"Which benefit of documentation does this situation show most directly?","options":["It makes the system easier to support","It preserves knowledge when people leave","It speeds up onboarding of new engineers","It keeps docs matching the code version"],"correct":0,"explanation":"Documentation makes the system easier to support; the agent answered from the docs without needing a developer.","code":"Support ticket #8812\nCustomer: \"Refund was rejected, why?\"\nAgent:    opens the user docs, section 4.2:\n          \"Refunds over 500 need manager approval\"\nAgent:    replies in 5 minutes, no developer needed"},
    {"section":"Why documentation matters","question":"What risk does this handover note show?","options":["The nightly job has a defect that must be fixed","The deploy steps are too detailed for a new person","The config should be moved into the database","The system depends on the memory of whoever wrote it"],"correct":3,"explanation":"Undocumented software depends on the memory of whoever wrote it, and that knowledge leaves with Alex.","code":"Handover from Alex (leaving Friday)\n- Nightly job: \"you just restart it if it hangs\"\n- Deploy: \"I'll show you before I go\"\n- Config: \"it's all in my head, ask me\"\n- Written docs: none"},
    {"section":"Why documentation matters","question":"Which statement about why documentation matters is false?","options":["It preserves knowledge when people leave","It replaces the need for the code to be readable","It speeds up onboarding","It reduces mistakes"],"correct":1,"explanation":"The lesson lists preserving knowledge, faster onboarding, fewer mistakes and easier support; it never says docs replace readable code."},
    {"section":"Why documentation matters","question":"Which list holds only benefits of documentation named in the lesson?","options":["Keeps knowledge, faster onboarding, fewer mistakes","Keeps knowledge, faster builds, fewer servers","Faster onboarding, fewer tests, fewer meetings","Fewer mistakes, faster code, smaller releases"],"correct":0,"explanation":"The lesson says documentation preserves knowledge, speeds up onboarding, reduces mistakes and makes the system easier to support."},
    {"section":"Why documentation matters","question":"Two teams own similar services. Which team is in the riskier position, and why?","options":["Team B, because docs can go out of date","Neither, because the code explains everything","Team A, because it relies on one person's memory","Team A, because it has fewer engineers"],"correct":2,"explanation":"Undocumented software depends on the memory of whoever wrote it; Team B keeps its docs current with each change.","code":"Team A: one engineer knows how the service is set up;\n        nothing is written down\nTeam B: setup, config and run steps are in the README,\n        updated in each change\nBoth teams: 4 engineers, same release schedule"},
    {"section":"Technical versus functional documentation","question":"Which sections of this docs index are functional documentation?","options":["1 and 3","3 and 5","2 and 4","2 and 5"],"correct":2,"explanation":"Functional docs cover what the system does for users: workflows (2) and business rules (4). Architecture, configuration and APIs are technical.","code":"1. System architecture overview\n2. How to book, move and cancel an appointment\n3. Environment variables and configuration\n4. Business rules for late cancellation fees\n5. API endpoint reference"},
    {"section":"Technical versus functional documentation","question":"Which section of this page belongs in technical documentation?","options":["a","b","c","d"],"correct":2,"explanation":"How the system is configured and run (an environment variable) is technical; a, b and d describe what the system does for users.","code":"Appointment reminders\na. Patients get a text 24 hours before each visit\nb. Patients can reply STOP to opt out\nc. The reminder job reads SMS_API_URL from the env\nd. Reminders are not sent for same-day bookings"},
    {"section":"Technical versus functional documentation","question":"Which document should you point this person to?","options":["The architecture overview","The setup and configuration guide","The functional documentation","The API reference"],"correct":2,"explanation":"Business rules are covered by functional documentation, which explains what the system does for users.","code":"From: clinic manager\n\"A patient was charged a late cancellation fee.\nHow does the system decide when a fee applies,\nand how much it is? I'm not technical, I just\nneed the rule so I can explain it to her.\""},
    {"section":"Writing a good README","question":"Which README section from the lesson's list is missing here?","options":["Prerequisites","Configuration","Known limitations","Where to get help"],"correct":3,"explanation":"The lesson's README covers what it is, prerequisites, setup, configuration, how to run and test, known limitations and where to get help; help is missing.","code":"## Booking Service\nBooks clinic appointments for front-desk staff.\n## Prerequisites: Node 20, Postgres 15\n## Setup: npm install, then npm run migrate\n## Configuration: DATABASE_URL, SMS_API_URL\n## Running: npm start; tests with npm test\n## Known limitations: no recurring bookings yet"},
    {"section":"Writing a good README","question":"A new engineer is stuck after reading this README. What's missing?","options":["What the project is and who it's for","Where to get help when stuck","A link to the team's chat channel","Prerequisites, install steps and configuration"],"correct":3,"explanation":"The README says what it is and where to get help, but skips prerequisites, installation and setup steps, and configuration, so a new engineer can't get it running.","code":"## Reports API\nInternal API that builds monthly clinic reports.\n## Setup\nRun the app and open http://localhost:4000\n## Help\nAsk in #team-reports"},
    {"section":"Writing a good README","question":"Which README section should this note go in?","options":["Prerequisites","Configuration","Known limitations","Where to get help"],"correct":2,"explanation":"A known limitation tells readers what the software doesn't do yet, so they don't treat it as a bug.","code":"Note from the team:\n\"The app only supports one clinic per install.\nMulti-clinic support is planned for next year.\nUntil then, run one copy per clinic.\"\nWhere in the README?"},
    {"section":"Writing a good README","question":"Which README section does this belong in?","options":["Prerequisites","Configuration","Installation and setup","How to run the tests"],"correct":1,"explanation":"The README's configuration section includes environment variables.","code":"DATABASE_URL   connection string for Postgres\nSMS_API_URL    base URL of the SMS provider\nSMS_API_KEY    set per environment, never in Git\nLOG_LEVEL      info by default, debug for local work\n(one row per environment variable)"},
    {"section":"Writing a good README","question":"Which of these is NOT on the lesson's README checklist?","options":["Prerequisites","Known limitations","The full commit history","Where to get help"],"correct":2,"explanation":"The checklist covers what it is, prerequisites, setup, configuration, running it and its tests, known limitations and where to get help."},
    {"section":"Writing a good README","question":"According to the lesson, a README should explain how to run the project and what else?","options":["How to deploy it to production","How to run the tests","How to write new features","How to rotate the API keys"],"correct":1,"explanation":"Item 5 of the README checklist is how to run it and run the tests."},
    {"section":"Markdown","question":"The setup section below is hard to follow. Which Markdown feature would help most?","options":["A table of contents","A link to the author","A heading for every word","A list of steps with code blocks"],"correct":3,"explanation":"Markdown supports lists and code blocks; numbered steps with commands in code blocks make setup easy to follow.","code":"Setup\nFirst install Node 20 then install Postgres 15 then\ncopy .env.example to .env then run npm install then\nrun npm run migrate then run npm start and open the\napp on port 4000 then run npm test to check it works"},
    {"section":"Markdown","question":"Which Markdown feature fits each need?","options":["1-code block, 2-table, 3-link","1-link, 2-code block, 3-table","1-table, 2-code block, 3-link","1-table, 2-link, 3-code block"],"correct":2,"explanation":"A table suits rows of variables, a code block shows a command exactly, and a link points to another page.","code":"Need 1: show each env variable, its purpose and default\nNeed 2: show the exact command to start the app\nNeed 3: point readers to the team's support page\nFeatures: table | code block | link\nAnswer format: 1-?, 2-?, 3-?"},
    {"section":"Markdown","question":"Which statement about Markdown is false?","options":["It can't show code, so commands go in a separate file","It is a simple text format for documentation","It supports headings, lists, links and tables","It renders nicely on platforms like GitHub"],"correct":0,"explanation":"Markdown supports code blocks, so commands can be shown right in the docs."},
    {"section":"Markdown","question":"Which documentation format fits these needs best?","options":["Scanned PDF pages","Word documents","Screenshots","Markdown files"],"correct":3,"explanation":"Markdown is a simple text format that renders nicely on platforms like GitHub, so it lives well alongside the code.","code":"Team needs for the docs\n- simple text, editable in any editor\n- kept in the same Git repository as the code\n- headings, lists, tables and code blocks\n- displays nicely on GitHub"},
    {"section":"Markdown","question":"Which list contains only features the lesson says Markdown supports?","options":["Headings, lists, macros, tables","Headings, lists, links, code blocks","Links, tables, forms, code blocks","Lists, links, charts, tables"],"correct":1,"explanation":"The lesson says Markdown supports headings, lists, links, tables and code blocks."},
    {"section":"Markdown","question":"In a README, which Markdown feature best separates sections like Setup and Configuration?","options":["Headings","Tables","Links","Code blocks"],"correct":0,"explanation":"Headings divide a document into sections a reader can scan."},
    {"section":"Guides, assumptions and limitations","question":"Which part of this release checklist follows the lesson's advice on guides?","options":["a","b","c","d"],"correct":2,"explanation":"Installation and configuration guides should be tested by following them on a clean machine.","code":"Install guide v2 checklist\na. Author re-read the guide once\nb. Reviewer checked the spelling\nc. QA followed it step by step on a fresh VM\nd. Screenshots added for each step"},
    {"section":"Guides, assumptions and limitations","question":"Which line in this doc is an assumption rather than a limitation?","options":["Line 1","Line 2","Line 3","Line 4"],"correct":0,"explanation":"Line 1 is something the software expects to be true (an assumption). Lines 2-4 are things it can't do (limitations).","code":"About the reporting service\n1. Expects the clinic's time zone to be set in config\n2. Reports cover at most 12 months\n3. PDF export is not yet supported\n4. Charts don't show on very small screens"},
    {"section":"Guides, assumptions and limitations","question":"The guide works on the author's laptop but fails for every new starter. What is the best fix?","options":["Ask new starters to copy the author's laptop","Add a note that the guide may not work for everyone","Remove step 4, since it fails for new starters","Follow the guide on a clean machine and add the steps"],"correct":3,"explanation":"Testing a guide on a clean machine reveals steps the author forgot because they were already done on their own laptop.","code":"Install guide, step 4: \"run npm start\"\nAuthor's laptop: works\nNew starter 1:   \"Postgres not found\"\nNew starter 2:   \"Postgres not found\"\n(The author installed Postgres two years ago)"},
    {"section":"Guides, assumptions and limitations","question":"Why does the lesson say to document assumptions and known limitations?","options":["So the team can skip writing tests for them","So the code can be shorter and simpler","So readers understand the software's boundaries","So users can't report them as defects"],"correct":2,"explanation":"Documenting assumptions and known limitations helps readers understand the software's boundaries."},
    {"section":"Documentation version control","question":"What is wrong with this pull request?","options":["The README isn't updated in the same change","The README should live in a separate repository","The env var shouldn't be renamed at all","The README should only change after release"],"correct":0,"explanation":"Docs should be updated in the same change as the code, so the README still describing SMS_KEY will mislead the next reader.","code":"PR #318  Rename the SMS_KEY setting to SMS_API_KEY\nFiles changed:\n  src/config.js          (reads SMS_API_KEY)\n  src/sms/client.js      (uses SMS_API_KEY)\nNot changed:\n  README.md              (still says set SMS_KEY)"},
    {"section":"Documentation version control","question":"Where do these docs live, and what problem does it cause?","options":["Docs are in the repo, so they go out of date","Docs are in the repo, so they are too hard to edit","Docs are outside the repo, so they are more accurate","Docs are outside the repo, so they drift from the code"],"correct":3,"explanation":"Keeping docs in the same repository as the code and updating them in the same change keeps them matched to the version they describe.","code":"Code:     git repo \"booking-service\", version 3.4\nDocs:     shared wiki page, last edited for version 2.1\nWiki:     not linked to any release or commit\nResult:   readers can't tell which version a page fits\nTeam:     \"We update the wiki when we get time\""},
    {"section":"Documentation version control","question":"When should the docs for this change be updated?","options":["At the next quarterly docs review","In the same change as the fix","After the fix has been in production a week","Only if a user asks about it"],"correct":1,"explanation":"Update documentation in the same change as the code, so the docs always match the version of the code they describe.","code":"PR #402  Fix: TIMEOUT_MS was read as seconds\nChange:  TIMEOUT_MS is now read in milliseconds\nDocs:    README config table still says \"seconds\"\nAuthor:  \"I'll fix the docs later, maybe next sprint\"\nReviewer: ?"},
    {"section":"Documentation version control","question":"According to the lesson, why keep docs in the same repository as the code?","options":["So docs match the code version they describe","So the repo is quicker to back up each night","So only developers are able to edit the docs","So the docs stay hidden from all end users"],"correct":0,"explanation":"Keeping docs with the code and updating them together means the docs match the version of the code they describe."},
    {"section":"Practical: document an application","question":"In the practical, a colleague follows your docs and reports this. What do you do next?","options":["Tell Jo to ask you each time instead","Mark the docs done, as steps 1-2 worked","Fix step 3 in the docs, then have Jo try again","Delete steps 3 to 5 from the README"],"correct":2,"explanation":"The practical asks you to fix every place the reader gets stuck, so the next engineer can install and run the app independently.","code":"Feedback from Jo (followed your README)\nStep 2: worked\nStep 3: stuck - \"npm run migrate\" failed, no DB set up\nStep 4: could not try\nStep 5: could not try"},
    {"section":"Practical: document an application","question":"Which test of your practical documentation matches the lesson?","options":["Option A","Option B","Option C","Options A and B together"],"correct":2,"explanation":"The practical asks someone else to follow your instructions so you can fix every place they get stuck.","code":"Option A: you re-read it twice yourself\nOption B: your lead approves it without trying it\nOption C: another engineer installs and runs the app\n          using only your docs, and you fix each\n          place they get stuck"},
    {"section":"Practical: document an application","question":"In the practical, who should be able to use your docs, and to do what?","options":["To write as many pages as possible about the app","To document only the code comments of the app","So the author can install and run it again later","So another engineer can install and run it alone"],"correct":3,"explanation":"You document an existing application so another engineer can install and run it independently."},
    {"section":"Practical: document an application","question":"Which kind of application does the practical ask you to document?","options":["A new app you build first","A sample README template","An existing application","A third-party library"],"correct":2,"explanation":"The practical says to document an existing application."},
    {"section":"Level 1 exit criteria","question":"Which item on this self-check is NOT a Level 1 exit criterion?","options":["Explain the development lifecycle","Perform basic integrations","Run manual tests and report defects","Design the team's release governance"],"correct":3,"explanation":"Level 1 covers explaining the lifecycle, basic integrations, manual tests, defect reports and foundational documentation with guidance; governance isn't part of it.","code":"Level 1 self-check\n[x] I can explain the development lifecycle\n[x] I can perform basic integrations\n[x] I can run manual tests and report defects\n[x] I can design the team's release governance\n[x] I can produce foundational docs with guidance"},
    {"section":"Level 1 exit criteria","question":"At Level 1, how should you be able to produce foundational documentation?","options":["Entirely on your own, with no review","Only for code you wrote yourself","Only as Markdown tables","With guidance"],"correct":3,"explanation":"The Level 1 exit criteria say you should produce foundational documentation with guidance."},
    {"section":"Level 1 exit criteria","question":"Which list matches the Level 1 exit criteria?","options":["Explain the lifecycle, lead UAT, approve releases","Explain the lifecycle, run manual tests, report defects","Design integrations, automate all tests, own releases","Report defects, govern docs, run production releases"],"correct":1,"explanation":"By the end of Level 1 you should explain the lifecycle, perform basic integrations, run manual tests, report defects and produce foundational docs with guidance."},
  ] as SeedQuestion[]).map(retireAt([2,6,7,12,13,17,18,19,21,23,24,37,40,41,43])),
};
