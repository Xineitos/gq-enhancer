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
      "options": [
        "Only which font to use",
        "Nothing",
        "Only who to hire",
        "What to test most, when software is ready, and how to handle disagreement"
      ],
      "correct": 3,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "There's only a week to test. How does risk-based testing help?",
      "options": [
        "It tests everything equally",
        "It focuses effort on the riskiest areas, such as payments",
        "It skips testing",
        "It tests only the help page"
      ],
      "correct": 1,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "A critical defect is found during UAT. What should you make?",
      "options": [
        "No decision",
        "A random choice",
        "A new feature",
        "A clear go/no-go recommendation"
      ],
      "correct": 3,
      "explanation": "Use case 3."
    },
    {
      "section": "Risk-based testing",
      "question": "What is risk-based testing?",
      "options": [
        "Testing everything equally",
        "Spending the most effort where failure would do the most harm or is most likely",
        "Testing nothing",
        "Testing only the UI"
      ],
      "correct": 1,
      "explanation": "Definition."
    },
    {
      "section": "Risk-based testing",
      "question": "Which areas does the lesson name as high-risk examples?",
      "options": [
        "Footer text",
        "Money handling, security and complex workflows",
        "Logo colours",
        "Help page"
      ],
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
      "options": [
        "Colour and size",
        "Author and date",
        "Font and layout",
        "Likelihood of failure and harm if it fails"
      ],
      "correct": 3,
      "explanation": "Risk factors."
    },
    {
      "section": "Specialised testing",
      "question": "What does performance and load testing check?",
      "options": [
        "Spelling",
        "Business acceptance",
        "Response times and behaviour at expected and peak load",
        "Accessibility"
      ],
      "correct": 2,
      "explanation": "Performance."
    },
    {
      "section": "Specialised testing",
      "question": "What does security testing aim to do?",
      "options": [
        "Find typos",
        "Measure speed",
        "Find vulnerabilities before attackers do",
        "Get sign-off"
      ],
      "correct": 2,
      "explanation": "Security."
    },
    {
      "section": "Specialised testing",
      "question": "What does accessibility testing check?",
      "options": [
        "Page load time",
        "Code coverage",
        "People with disabilities can use the system",
        "Database size"
      ],
      "correct": 2,
      "explanation": "Accessibility."
    },
    {
      "section": "Specialised testing",
      "question": "What is complex business workflow validation?",
      "options": [
        "Checking one function",
        "Checking spelling",
        "Checking long, multi-step processes work end to end",
        "Checking logos"
      ],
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
      "options": [
        "Which tests run on every change and which run nightly or before release",
        "Who writes tests",
        "Test colours",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Strategy."
    },
    {
      "section": "Regression and coverage",
      "question": "What does requirements coverage analysis check?",
      "options": [
        "Every requirement has tests, and identifies gaps",
        "Code line coverage only",
        "Server uptime",
        "Team velocity"
      ],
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
      "options": [
        "What must be true before UAT starts",
        "What ends UAT",
        "The release notes",
        "A defect report"
      ],
      "correct": 0,
      "explanation": "Entry."
    },
    {
      "section": "Governing UAT",
      "question": "Which is an example of a UAT entry criterion?",
      "options": [
        "Sign-off received",
        "Release deployed",
        "Retrospective held",
        "System testing complete and no open critical defects"
      ],
      "correct": 3,
      "explanation": "Entry example."
    },
    {
      "section": "Governing UAT",
      "question": "What are UAT exit criteria?",
      "options": [
        "What starts UAT",
        "What must be true to finish UAT",
        "Code style rules",
        "Server specs"
      ],
      "correct": 1,
      "explanation": "Exit."
    },
    {
      "section": "Governing UAT",
      "question": "Which is an example of a UAT exit criterion?",
      "options": [
        "The team is tired",
        "The deadline arrived",
        "All scenarios run and no critical defects open",
        "One test passed"
      ],
      "correct": 2,
      "explanation": "Exit example."
    },
    {
      "section": "Governing UAT",
      "question": "What is conditional acceptance?",
      "options": [
        "Rejecting everything",
        "Accepting nothing",
        "The business accepts with known issues to be fixed by a date",
        "Accepting with no record"
      ],
      "correct": 2,
      "explanation": "Conditional."
    },
    {
      "section": "Governing UAT",
      "question": "What is a go/no-go recommendation?",
      "options": [
        "A guess",
        "A clear, evidence-based release recommendation",
        "A random coin flip",
        "A marketing slogan"
      ],
      "correct": 1,
      "explanation": "Go/no-go."
    },
    {
      "section": "Governing UAT",
      "question": "What is audit evidence in UAT?",
      "options": [
        "Developer opinions",
        "Server logs only",
        "Records showing what was tested and approved",
        "Nothing"
      ],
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
      "options": [
        "Feelings",
        "Deadlines only",
        "Evidence such as test results, open defects and risks",
        "The loudest stakeholder"
      ],
      "correct": 2,
      "explanation": "Evidence."
    },
    {
      "section": "Conflicting stakeholders",
      "question": "Two stakeholders want contradictory behaviour. What should you bring?",
      "options": [
        "Your personal preference",
        "Nothing",
        "The requirements and the evidence",
        "A new feature"
      ],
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
      "options": [
        "The developer alone",
        "Whoever shouts loudest",
        "No one",
        "The person with authority, with the decision recorded"
      ],
      "correct": 3,
      "explanation": "Authority."
    },
    {
      "section": "Conflicting stakeholders",
      "question": "Why record the decision?",
      "options": [
        "So everyone knows what was agreed and why",
        "For decoration",
        "It's not needed",
        "To blame people"
      ],
      "correct": 0,
      "explanation": "Record."
    },
    {
      "section": "Practical: lead a UAT cycle",
      "question": "What does the UAT governance practical involve?",
      "options": [
        "Multiple stakeholders, conflicting requirements and critical defects",
        "One happy user",
        "No defects",
        "Only developers"
      ],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Practical: lead a UAT cycle",
      "question": "How does the practical end?",
      "options": [
        "With no decision",
        "With a party",
        "With deleted tests",
        "With a documented go/no-go recommendation"
      ],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Risk-based testing",
      "question": "Why isn't 'test everything equally' realistic under deadlines?",
      "options": [
        "Time is limited, so effort must go where risk is highest",
        "Testing is free",
        "All areas are equal risk",
        "It always is realistic"
      ],
      "correct": 0,
      "explanation": "Constraints."
    },
    {
      "section": "Regression and coverage",
      "question": "Requirements coverage shows a payment refund rule has no test. What's the next step?",
      "options": [
        "Add a test before release",
        "Ignore it",
        "Delete the rule",
        "Ship anyway"
      ],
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
      "options": [
        "Lay out requirements, evidence and trade-offs and get a recorded decision from the right authority",
        "Pick sales because they asked first",
        "Ship and hope",
        "Ignore compliance"
      ],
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
      "options": [
        "Unit, integration, system, UAT",
        "Performance/load, security, accessibility and complex workflow validation",
        "Smoke, regression, sanity, alpha",
        "None"
      ],
      "correct": 1,
      "explanation": "Four types."
    },
    {
      "section": "Governing UAT",
      "question": "What does UAT audit evidence support later?",
      "options": [
        "Proving what was tested and approved, for compliance and accountability",
        "Marketing",
        "Hiring",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Compliance."
    },
    {
      "section": "Regression and coverage",
      "question": "Why split regression tests into fast and slow sets?",
      "options": [
        "Fast tests give quick feedback on every change; slow ones still run regularly",
        "To skip slow tests forever",
        "For decoration",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Balance."
    },
    {
      "section": "Conflicting stakeholders",
      "question": "Should engineers resolve business conflicts on their own authority?",
      "options": [
        "Yes, always",
        "Only for big ones",
        "Only on Fridays",
        "No, they facilitate; the person with authority decides"
      ],
      "correct": 3,
      "explanation": "Facilitation."
    },
    {
      "section": "Governing UAT",
      "question": "Critical defects are still open at the end of UAT. What's the likely recommendation?",
      "options": [
        "Go, ignore them",
        "Delete the defects",
        "No recommendation",
        "No-go until they're fixed, unless formally accepted with conditions"
      ],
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
      "options": [
        "So people with disabilities can use the system",
        "For speed",
        "For cost",
        "It's optional"
      ],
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
      "options": [
        "Conflicting requirements, multiple stakeholders and critical defects",
        "Fewer tests",
        "No stakeholders",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Complexity."
    }
  ]
};
