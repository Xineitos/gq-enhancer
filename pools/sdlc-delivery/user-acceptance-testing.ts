import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "user-acceptance-testing",
  "idPrefix": "sdlc.uat",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "Why is UAT needed if all technical tests pass?",
      "options": [
        "Software can pass technical tests and still not do what the business needs",
        "It isn't needed",
        "Technical tests are wrong",
        "UAT tests the code style"
      ],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "Testers confirm the booking flow works, but the business says it ignores public holidays. Which testing found it?",
      "options": [
        "Unit testing",
        "UAT",
        "Linting",
        "Smoke testing"
      ],
      "correct": 1,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "A stakeholder later says they never approved a change. What protects the team?",
      "options": [
        "A verbal agreement",
        "A formal sign-off",
        "Nothing",
        "A screenshot of code"
      ],
      "correct": 1,
      "explanation": "Use case 3."
    },
    {
      "section": "UAT versus QA versus system testing",
      "question": "What do QA and system testing check?",
      "options": [
        "That the software works as specified",
        "That it meets business needs in real use",
        "That stakeholders are happy",
        "That docs are spelled right"
      ],
      "correct": 0,
      "explanation": "QA."
    },
    {
      "section": "UAT versus QA versus system testing",
      "question": "What does UAT check?",
      "options": [
        "That the software meets business needs in realistic use",
        "Code style",
        "Unit functions",
        "Server load only"
      ],
      "correct": 0,
      "explanation": "UAT."
    },
    {
      "section": "UAT versus QA versus system testing",
      "question": "Who does UAT?",
      "options": [
        "Only developers alone",
        "Business users, or the team with them",
        "Only the compiler",
        "No one"
      ],
      "correct": 1,
      "explanation": "UAT owners."
    },
    {
      "section": "UAT versus QA versus system testing",
      "question": "Which question does UAT answer?",
      "options": [
        "Does the function return 4?",
        "Is the code formatted?",
        "Does it do what the business actually needs?",
        "Is the server up?"
      ],
      "correct": 2,
      "explanation": "UAT purpose."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "What does a user story describe?",
      "options": [
        "A server configuration",
        "A database schema",
        "A need from the user's point of view",
        "A test result"
      ],
      "correct": 2,
      "explanation": "User story."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "What are acceptance criteria?",
      "options": [
        "Testable conditions that must be true for a story to be accepted",
        "The developer's opinions",
        "UI colours",
        "Deployment scripts"
      ],
      "correct": 0,
      "explanation": "Acceptance criteria."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "Which follows the user story format?",
      "options": [
        "Fix the bug",
        "Add a button",
        "As a customer, I want to reschedule a booking so that I don't lose my deposit",
        "Deploy on Friday"
      ],
      "correct": 2,
      "explanation": "Format."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "Which acceptance criterion is testable?",
      "options": [
        "The page should be nice",
        "Rescheduling keeps the deposit and moves the booking to the new date",
        "Users should like it",
        "It should be fast-ish"
      ],
      "correct": 1,
      "explanation": "Testable."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "In 'As a customer, I want X so that Y', what is Y?",
      "options": [
        "The user's role",
        "The feature",
        "The test result",
        "The benefit or reason"
      ],
      "correct": 3,
      "explanation": "So that."
    },
    {
      "section": "Given, When, Then",
      "question": "In Given/When/Then, what does Given describe?",
      "options": [
        "The action",
        "The expected outcome",
        "The defect",
        "The setup or starting state"
      ],
      "correct": 3,
      "explanation": "Given."
    },
    {
      "section": "Given, When, Then",
      "question": "What does When describe?",
      "options": [
        "The setup",
        "The outcome",
        "The action",
        "The stakeholder"
      ],
      "correct": 2,
      "explanation": "When."
    },
    {
      "section": "Given, When, Then",
      "question": "What does Then describe?",
      "options": [
        "The action",
        "The setup",
        "The defect severity",
        "The expected outcome"
      ],
      "correct": 3,
      "explanation": "Then."
    },
    {
      "section": "Given, When, Then",
      "question": "'Given a customer with a booking tomorrow' is which part?",
      "options": [
        "When",
        "Given",
        "Then",
        "None"
      ],
      "correct": 1,
      "explanation": "Setup."
    },
    {
      "section": "Given, When, Then",
      "question": "'When they reschedule it to next week' is which part?",
      "options": [
        "Given",
        "Then",
        "When",
        "None"
      ],
      "correct": 2,
      "explanation": "Action."
    },
    {
      "section": "Given, When, Then",
      "question": "'Then the booking moves and the deposit is kept' is which part?",
      "options": [
        "Given",
        "When",
        "None",
        "Then"
      ],
      "correct": 3,
      "explanation": "Outcome."
    },
    {
      "section": "Traceability",
      "question": "What is a requirements traceability matrix?",
      "options": [
        "A UI layout",
        "A database index",
        "A deployment script",
        "A table linking each requirement to its tests and results"
      ],
      "correct": 3,
      "explanation": "RTM."
    },
    {
      "section": "Traceability",
      "question": "What does traceability let you prove?",
      "options": [
        "Every requirement was tested",
        "The code is fast",
        "The team is happy",
        "The logo is right"
      ],
      "correct": 0,
      "explanation": "Proof."
    },
    {
      "section": "Traceability",
      "question": "What else does traceability show?",
      "options": [
        "Which developers are fastest",
        "Nothing",
        "Server costs",
        "Which requirements weren't tested"
      ],
      "correct": 3,
      "explanation": "Gaps."
    },
    {
      "section": "Traceability",
      "question": "A traceability matrix shows two requirements with no tests. What should happen?",
      "options": [
        "Ignore them",
        "Delete the requirements",
        "Add tests for them before sign-off",
        "Sign off anyway"
      ],
      "correct": 2,
      "explanation": "Close gaps."
    },
    {
      "section": "Planning and running UAT",
      "question": "What is the first step of UAT?",
      "options": [
        "Sign off",
        "Retest fixes",
        "Plan the scope, participants, schedule and entry criteria",
        "Deploy to production"
      ],
      "correct": 2,
      "explanation": "Step 1."
    },
    {
      "section": "Planning and running UAT",
      "question": "What does UAT need prepared?",
      "options": [
        "Production customer data",
        "A UAT environment and realistic test data",
        "Nothing",
        "Only the source code"
      ],
      "correct": 1,
      "explanation": "Preparation."
    },
    {
      "section": "Planning and running UAT",
      "question": "What do you do with defects found in UAT?",
      "options": [
        "Triage them and retest fixes",
        "Ignore them",
        "Delete them",
        "Release anyway"
      ],
      "correct": 0,
      "explanation": "Triage."
    },
    {
      "section": "Planning and running UAT",
      "question": "What is the final step of UAT?",
      "options": [
        "Formal acceptance and sign-off",
        "Planning",
        "Briefing",
        "Data prep"
      ],
      "correct": 0,
      "explanation": "Sign-off."
    },
    {
      "section": "Planning and running UAT",
      "question": "Why brief stakeholders before testing?",
      "options": [
        "To delay testing",
        "It's optional decoration",
        "So they know what to test and how",
        "To skip testing"
      ],
      "correct": 2,
      "explanation": "Briefing."
    },
    {
      "section": "Planning and running UAT",
      "question": "Put in order: sign-off, plan, triage defects, prepare environment.",
      "options": [
        "Sign-off, plan, triage, prepare",
        "Triage, sign-off, prepare, plan",
        "Plan, prepare environment, triage defects, sign-off",
        "Prepare, sign-off, plan, triage"
      ],
      "correct": 2,
      "explanation": "Order."
    },
    {
      "section": "Practical: a simulated UAT session",
      "question": "What do you produce in the UAT practical?",
      "options": [
        "Only code",
        "Only a logo",
        "A UAT plan, results, triaged defects and a sign-off decision",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "Practical: a simulated UAT session",
      "question": "Who takes part in the simulated session?",
      "options": [
        "Only developers",
        "Only the database",
        "Business stakeholders",
        "No one"
      ],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "UAT versus QA versus system testing",
      "question": "A system passes QA but users find the workflow unusable. What did UAT reveal?",
      "options": [
        "A unit test bug",
        "A server outage",
        "A gap between the specification and real business needs",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "UAT value."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "Why should acceptance criteria be testable?",
      "options": [
        "To make stories longer",
        "So everyone can agree whether the story is done",
        "For decoration",
        "They shouldn't be"
      ],
      "correct": 1,
      "explanation": "Testability."
    },
    {
      "section": "Given, When, Then",
      "question": "Why write scenarios in Given/When/Then?",
      "options": [
        "It's required by law",
        "Each scenario clearly maps to setup, action and expected outcome",
        "It's shorter than code",
        "To confuse stakeholders"
      ],
      "correct": 1,
      "explanation": "Structure."
    },
    {
      "section": "Traceability",
      "question": "An auditor asks how you know requirement R12 was tested. What do you show?",
      "options": [
        "The traceability matrix entry linking R12 to its tests and results",
        "Your memory",
        "The source code",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Evidence."
    },
    {
      "section": "Planning and running UAT",
      "question": "Why use realistic test data in UAT?",
      "options": [
        "Business users can judge real-world behaviour",
        "It's faster",
        "It's required by CSS",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Realism."
    },
    {
      "section": "Planning and running UAT",
      "question": "What are entry criteria for UAT?",
      "options": [
        "The final release",
        "Conditions that must be met before UAT starts",
        "The sign-off",
        "A bug report"
      ],
      "correct": 1,
      "explanation": "Entry."
    },
    {
      "section": "UAT versus QA versus system testing",
      "question": "Which comes earlier: system testing or UAT?",
      "options": [
        "UAT",
        "They're the same",
        "System testing",
        "Neither"
      ],
      "correct": 2,
      "explanation": "Order."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "'As a manager, I want to approve refunds so that fraud is reduced.' Who is the user?",
      "options": [
        "A customer",
        "A developer",
        "A manager",
        "The database"
      ],
      "correct": 2,
      "explanation": "Role."
    },
    {
      "section": "Given, When, Then",
      "question": "Which is a well-formed Then?",
      "options": [
        "Then it works",
        "Then the booking shows the new date and the deposit is unchanged",
        "Then good things happen",
        "Then done"
      ],
      "correct": 1,
      "explanation": "Specific."
    },
    {
      "section": "Traceability",
      "question": "What links requirements to tests in UAT documentation?",
      "options": [
        "A requirements traceability matrix",
        "A release note",
        "A README",
        "A changelog"
      ],
      "correct": 0,
      "explanation": "RTM."
    },
    {
      "section": "Planning and running UAT",
      "question": "A critical defect is found during UAT. What happens before sign-off?",
      "options": [
        "It's triaged, fixed if needed and retested",
        "Sign off immediately",
        "Ignore it",
        "Delete the test"
      ],
      "correct": 0,
      "explanation": "Retest."
    },
    {
      "section": "Practical: a simulated UAT session",
      "question": "What should the UAT practical end with?",
      "options": [
        "A party",
        "A new feature",
        "A documented sign-off decision",
        "No decision"
      ],
      "correct": 2,
      "explanation": "Decision."
    },
    {
      "section": "Why should you know this?",
      "question": "What is UAT ultimately protecting against?",
      "options": [
        "Slow compilers",
        "Releasing software that doesn't meet business needs",
        "Typos in code",
        "Expensive servers"
      ],
      "correct": 1,
      "explanation": "Purpose."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "What's missing from 'As a customer, I want a dashboard'?",
      "options": [
        "The 'so that' benefit (and acceptance criteria)",
        "The role",
        "Nothing",
        "The word 'want'"
      ],
      "correct": 0,
      "explanation": "Incomplete story."
    },
    {
      "section": "Traceability",
      "question": "Requirement → test cases → results. What is this chain called?",
      "options": [
        "Regression",
        "Coverage only",
        "Traceability",
        "Deployment"
      ],
      "correct": 2,
      "explanation": "Traceability."
    },
    {
      "section": "UAT versus QA versus system testing",
      "question": "Who should ideally sign off UAT?",
      "options": [
        "The developer who wrote the code",
        "The intern",
        "The business owners of the requirements",
        "No one"
      ],
      "correct": 2,
      "explanation": "Sign-off owner."
    },
    {
      "section": "Planning and running UAT",
      "question": "Why get a formal sign-off instead of verbal approval?",
      "options": [
        "It provides a clear record of the business decision",
        "It's slower",
        "It's decoration",
        "Verbal is better"
      ],
      "correct": 0,
      "explanation": "Record."
    },
    {
      "section": "Given, When, Then",
      "question": "A scenario has no Given. What's unclear?",
      "options": [
        "The outcome",
        "The action",
        "Nothing",
        "The starting conditions"
      ],
      "correct": 3,
      "explanation": "Missing setup."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "Acceptance criteria are written primarily for whom?",
      "options": [
        "Only compilers",
        "Everyone, so the team and business agree what 'done' means for the story",
        "Only testers' private use",
        "No one"
      ],
      "correct": 1,
      "explanation": "Shared."
    },
    {
      "section": "Planning and running UAT",
      "question": "Which environment should UAT run in?",
      "options": [
        "A developer's laptop only",
        "Production with real customers",
        "No environment",
        "A dedicated UAT environment"
      ],
      "correct": 3,
      "explanation": "UAT environment."
    }
  ]
};
