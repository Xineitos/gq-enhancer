import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "advanced-testing-and-uat-governance",
  "idPrefix": "sdlc.governance",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "What decisions do senior engineers make about testing?",
      "options": ["Which test framework and tools to adopt", "Nothing — testers make all those calls", "Who to hire for the QA team", "What to test most, readiness, and disagreements"],
      "correct": 3,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "There's only a week to test. How does risk-based testing help?",
      "options": ["It tests every area equally", "It focuses on the riskiest areas, e.g. payments", "It skips testing the low-risk areas only", "It tests only the help and about pages"],
      "correct": 1,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "A critical defect is found during UAT. What should you make?",
      "options": ["No decision until all defects close", "A decision based on gut feel", "A new feature to work around it", "A clear go/no-go recommendation"],
      "correct": 3,
      "explanation": "Use case 3."
    },
    {
      "section": "Risk-based testing",
      "question": "What is risk-based testing?",
      "options": ["Testing every area with exactly equal effort", "Focusing effort where failure hurts most or is likeliest", "Skipping all testing wherever the risk looks low", "Testing the user interface and nothing beneath it"],
      "correct": 1,
      "explanation": "Definition."
    },
    {
      "section": "Risk-based testing",
      "question": "Which areas does the lesson name as high-risk examples?",
      "options": ["Footer text and copyright notices", "Money, security, complex workflows", "Logo colours and page layout", "The help and FAQ page content"],
      "correct": 1,
      "explanation": "High risk."
    },
    {
      "section": "Risk-based testing",
      "question": "Two areas: a payment flow and a 'contact us' page. Which gets more testing under risk-based testing?",
      "options": [
        "The payment flow",
        "The contact page",
        "Both equally",
        "Neither"
      ],
      "correct": 0,
      "explanation": "Priority."
    },
    {
      "section": "Risk-based testing",
      "question": "What two factors decide risk?",
      "options": ["Screen size and browser", "Author and creation date", "Font and page layout", "Likelihood and impact"],
      "correct": 3,
      "explanation": "Risk factors."
    },
    {
      "section": "Specialised testing",
      "question": "What does performance and load testing check?",
      "options": ["Spelling and grammar in the UI", "Business acceptance of features", "Response times at expected and peak load", "Accessibility for screen readers"],
      "correct": 2,
      "explanation": "Performance."
    },
    {
      "section": "Specialised testing",
      "question": "What does security testing aim to do?",
      "options": ["Find typos in the user interface", "Measure how fast each page responds", "Find vulnerabilities before attackers", "Get business sign-off for the release"],
      "correct": 2,
      "explanation": "Security."
    },
    {
      "section": "Specialised testing",
      "question": "What does accessibility testing check?",
      "options": ["How fast each page loads", "How much code the tests cover", "Usability for disabled people", "How large the database grows"],
      "correct": 2,
      "explanation": "Accessibility."
    },
    {
      "section": "Specialised testing",
      "question": "What is complex business workflow validation?",
      "options": ["Checking one function in isolation", "Checking spelling across each screen", "Checking long multi-step flows end to end", "Checking branding on each page"],
      "correct": 2,
      "explanation": "Workflows."
    },
    {
      "section": "Specialised testing",
      "question": "Checking a screen reader can complete booking is which kind of testing?",
      "options": [
        "Load testing",
        "Contract testing",
        "Accessibility testing",
        "Smoke testing"
      ],
      "correct": 2,
      "explanation": "A11y."
    },
    {
      "section": "Specialised testing",
      "question": "Simulating 1,000 users booking at once is which kind of testing?",
      "options": [
        "Accessibility testing",
        "Load testing",
        "UAT",
        "Unit testing"
      ],
      "correct": 1,
      "explanation": "Load."
    },
    {
      "section": "Specialised testing",
      "question": "Trying SQL injection on the search box is which kind of testing?",
      "options": [
        "Load testing",
        "Security testing",
        "Accessibility testing",
        "UAT"
      ],
      "correct": 1,
      "explanation": "Security."
    },
    {
      "section": "Regression and coverage",
      "question": "What does an automated regression strategy decide?",
      "options": ["What runs on each change vs nightly or pre-release", "Who on the team writes each automated test", "How the test reports should be styled", "Nothing — every test should always run"],
      "correct": 0,
      "explanation": "Strategy."
    },
    {
      "section": "Regression and coverage",
      "question": "What does requirements coverage analysis check?",
      "options": ["Every requirement has tests; flags gaps", "Code line coverage, and nothing else", "Server uptime during testing", "The team's velocity per sprint"],
      "correct": 0,
      "explanation": "Requirements coverage."
    },
    {
      "section": "Regression and coverage",
      "question": "A slow, full end-to-end suite takes two hours. Where might it run?",
      "options": [
        "Nightly or before release",
        "On every keystroke",
        "Never",
        "Only once a year"
      ],
      "correct": 0,
      "explanation": "Scheduling."
    },
    {
      "section": "Regression and coverage",
      "question": "Fast unit and API tests should run when?",
      "options": [
        "Never",
        "On every change",
        "Only yearly",
        "Only after release"
      ],
      "correct": 1,
      "explanation": "Fast feedback."
    },
    {
      "section": "Governing UAT",
      "question": "What are UAT entry criteria?",
      "options": ["What must be true before UAT starts", "What must be true to finish UAT", "The release notes for the build", "The defect report from testing"],
      "correct": 0,
      "explanation": "Entry."
    },
    {
      "section": "Governing UAT",
      "question": "Which is an example of a UAT entry criterion?",
      "options": ["Business sign-off received", "Release deployed to production", "Retrospective held with the team", "System testing done; no open criticals"],
      "correct": 3,
      "explanation": "Entry example."
    },
    {
      "section": "Governing UAT",
      "question": "What are UAT exit criteria?",
      "options": ["What must be true before UAT starts", "What must be true to finish UAT", "Coding style rules for the release", "Server specs for the UAT environment"],
      "correct": 1,
      "explanation": "Exit."
    },
    {
      "section": "Governing UAT",
      "question": "Which is an example of a UAT exit criterion?",
      "options": ["The team needs a break after testing", "The planned deadline has arrived", "All scenarios run, no criticals open", "At least one scenario has passed"],
      "correct": 2,
      "explanation": "Exit example."
    },
    {
      "section": "Governing UAT",
      "question": "What is conditional acceptance?",
      "options": ["Rejecting the release outright", "Accepting nothing until all fixed", "Accepted with known issues fixed by a date", "Accepting quietly, with no record"],
      "correct": 2,
      "explanation": "Conditional."
    },
    {
      "section": "Governing UAT",
      "question": "What is a go/no-go recommendation?",
      "options": ["A best guess from the team lead", "A clear, evidence-based recommendation", "A coin flip on release day", "A slogan for the launch"],
      "correct": 1,
      "explanation": "Go/no-go."
    },
    {
      "section": "Governing UAT",
      "question": "What is audit evidence in UAT?",
      "options": ["Developers' opinions on quality", "Server logs, and nothing else", "Records of what was tested and approved", "Nothing formal is needed"],
      "correct": 2,
      "explanation": "Audit."
    },
    {
      "section": "Governing UAT",
      "question": "A minor cosmetic defect remains, and the business agrees to release with a fix due next sprint. What is this?",
      "options": [
        "Full rejection",
        "A go-live with no record",
        "Conditional acceptance",
        "A rollback"
      ],
      "correct": 2,
      "explanation": "Conditional."
    },
    {
      "section": "Governing UAT",
      "question": "UAT started before system testing finished. Which governance control was skipped?",
      "options": [
        "Exit criteria",
        "Entry criteria",
        "Retrospective",
        "Changelog"
      ],
      "correct": 1,
      "explanation": "Entry."
    },
    {
      "section": "Governing UAT",
      "question": "A go/no-go recommendation should be based on what?",
      "options": ["The team's general feeling", "The deadline, and nothing else", "Test results, open defects, risks", "The loudest stakeholder's view"],
      "correct": 2,
      "explanation": "Evidence."
    },
    {
      "section": "Conflicting stakeholders",
      "question": "Two stakeholders want contradictory behaviour. What should you bring?",
      "options": ["Your own preference as the engineer", "Nothing — let them sort it out", "The requirements and the evidence", "A new feature that satisfies both"],
      "correct": 2,
      "explanation": "Facilitate."
    },
    {
      "section": "Conflicting stakeholders",
      "question": "What should you make explicit when stakeholders disagree?",
      "options": [
        "Nothing",
        "Who is wrong",
        "The trade-offs",
        "The budget only"
      ],
      "correct": 2,
      "explanation": "Trade-offs."
    },
    {
      "section": "Conflicting stakeholders",
      "question": "Who should make the final decision?",
      "options": ["The developer, on their own", "Whoever pushes hardest for it", "No one — it's left open", "The accountable person, recorded"],
      "correct": 3,
      "explanation": "Authority."
    },
    {
      "section": "Conflicting stakeholders",
      "question": "Why record the decision?",
      "options": ["So everyone knows what was agreed and why", "It's only for decoration in reports", "It isn't really needed", "So someone can be blamed later"],
      "correct": 0,
      "explanation": "Record."
    },
    {
      "section": "Practical: lead a UAT cycle",
      "question": "What does the UAT governance practical involve?",
      "options": ["Several stakeholders, conflicts and critical defects", "A single happy user testing on their own", "A clean build that has no defects at all", "Only developers testing their own features"],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Practical: lead a UAT cycle",
      "question": "How does the practical end?",
      "options": ["With no decision, pending review", "With a release party", "With the tests deleted", "With a documented go/no-go call"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Risk-based testing",
      "question": "Why isn't 'test everything equally' realistic under deadlines?",
      "options": ["Time is limited, so effort follows risk", "Testing costs nothing, so it's fine", "Every area carries equal risk", "It's always realistic with enough people"],
      "correct": 0,
      "explanation": "Constraints."
    },
    {
      "section": "Regression and coverage",
      "question": "Requirements coverage shows a payment refund rule has no test. What's the next step?",
      "options": ["Add a test before release", "Ignore it — it's a small rule", "Remove the rule from the spec", "Ship and test it afterwards"],
      "correct": 0,
      "explanation": "Gap."
    },
    {
      "section": "Specialised testing",
      "question": "Which specialised test checks the system holds up at peak traffic?",
      "options": [
        "Accessibility testing",
        "Contract testing",
        "Linting",
        "Load testing"
      ],
      "correct": 3,
      "explanation": "Load."
    },
    {
      "section": "Governing UAT",
      "question": "Entry vs exit criteria: which decides when UAT can finish?",
      "options": [
        "Exit criteria",
        "Entry criteria",
        "Both",
        "Neither"
      ],
      "correct": 0,
      "explanation": "Exit."
    },
    {
      "section": "Conflicting stakeholders",
      "question": "Sales wants a feature now; compliance says it breaks a rule. What's the best approach?",
      "options": ["Set out requirements, evidence, trade-offs; get a recorded decision", "Pick sales' option because they asked first and have the deadline", "Ship it now and handle any compliance issue if it's raised", "Follow compliance quietly and don't tell sales what happened"],
      "correct": 0,
      "explanation": "Process."
    },
    {
      "section": "Risk-based testing",
      "question": "Which bug would risk-based testing most want to find first?",
      "options": [
        "A misaligned footer",
        "Incorrect payment amounts",
        "A typo in the about page",
        "A slow help page"
      ],
      "correct": 1,
      "explanation": "Highest harm."
    },
    {
      "section": "Specialised testing",
      "question": "Name the four specialised testing types in the lesson.",
      "options": ["Unit, integration, system and user acceptance testing", "Performance/load, security, accessibility, complex workflows", "Smoke, regression, sanity and alpha testing before release", "Exploratory, ad hoc, monkey and beta testing with users"],
      "correct": 1,
      "explanation": "Four types."
    },
    {
      "section": "Governing UAT",
      "question": "What does UAT audit evidence support later?",
      "options": ["Proving what was tested and approved, for audits", "Marketing materials for the product launch", "Hiring decisions for the QA team next year", "Nothing — it's discarded once UAT is closed"],
      "correct": 0,
      "explanation": "Compliance."
    },
    {
      "section": "Regression and coverage",
      "question": "Why split regression tests into fast and slow sets?",
      "options": ["Fast feedback on every change; slow ones still run regularly", "Slow tests can then be skipped for good, saving time", "It makes the test reports look tidier for reviews", "There's no real benefit to splitting them up"],
      "correct": 0,
      "explanation": "Balance."
    },
    {
      "section": "Conflicting stakeholders",
      "question": "Should engineers resolve business conflicts on their own authority?",
      "options": ["Yes — engineers know the system best", "Only for the larger conflicts", "Only when the deadline is close", "No — they facilitate; owners decide"],
      "correct": 3,
      "explanation": "Facilitation."
    },
    {
      "section": "Governing UAT",
      "question": "Critical defects are still open at the end of UAT. What's the likely recommendation?",
      "options": ["Go — ship and fix them later", "Delete the defects to close UAT", "No recommendation until asked", "No-go unless accepted with conditions"],
      "correct": 3,
      "explanation": "No-go."
    },
    {
      "section": "Why should you know this?",
      "question": "Two stakeholders want contradictory behaviour. What's your role?",
      "options": [
        "Choose secretly",
        "Ignore both",
        "Facilitate a decision",
        "Build both"
      ],
      "correct": 2,
      "explanation": "Use case 2."
    },
    {
      "section": "Specialised testing",
      "question": "Why test accessibility before release?",
      "options": ["So people with disabilities can use it", "It makes the pages load faster", "It lowers the cost of development", "It's optional for most systems"],
      "correct": 0,
      "explanation": "Inclusion."
    },
    {
      "section": "Risk-based testing",
      "question": "A complex refund workflow with many steps is which risk area from the lesson?",
      "options": [
        "Cosmetic UI",
        "Help text",
        "Complex workflows",
        "Logos"
      ],
      "correct": 2,
      "explanation": "Complex workflows."
    },
    {
      "section": "Regression and coverage",
      "question": "Coverage analysis based on requirements answers which question?",
      "options": [
        "How fast is the code?",
        "Who wrote the tests?",
        "What colour is the UI?",
        "Is every requirement tested?"
      ],
      "correct": 3,
      "explanation": "Requirements."
    },
    {
      "section": "Practical: lead a UAT cycle",
      "question": "What makes the UAT governance practical harder than basic UAT?",
      "options": ["Conflicts, many stakeholders and critical defects", "Far fewer tests to run than in basic UAT", "There are no stakeholders involved", "Nothing — it's the same as basic UAT"],
      "correct": 0,
      "explanation": "Complexity."
    }
  ]
};
