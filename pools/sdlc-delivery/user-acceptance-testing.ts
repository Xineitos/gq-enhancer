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
      "options": ["It can pass technical tests yet miss business needs", "It isn't needed once QA has signed off", "Technical tests are often wrong about behaviour", "UAT is where code style gets checked"],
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
      "options": ["It meets business needs in realistic use", "The code follows the style guide", "Unit functions return correct values", "The servers handle peak load"],
      "correct": 0,
      "explanation": "UAT."
    },
    {
      "section": "UAT versus QA versus system testing",
      "question": "Who does UAT?",
      "options": ["Developers, on their own", "Business users, or with them", "The build pipeline only", "No one — it's automated"],
      "correct": 1,
      "explanation": "UAT owners."
    },
    {
      "section": "UAT versus QA versus system testing",
      "question": "Which question does UAT answer?",
      "options": ["Does the function return the right value?", "Is the code formatted to standard?", "Does it do what the business needs?", "Is the server up and responding?"],
      "correct": 2,
      "explanation": "UAT purpose."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "What does a user story describe?",
      "options": ["A server configuration", "A database schema", "A need from the user's view", "A test result"],
      "correct": 2,
      "explanation": "User story."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "What are acceptance criteria?",
      "options": ["Testable conditions for a story to be accepted", "The developer's notes on the approach", "The UI colours and layout", "The deployment scripts"],
      "correct": 0,
      "explanation": "Acceptance criteria."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "Which follows the user story format?",
      "options": ["Fix the booking bug before the Friday release", "Add a reschedule button to the booking page", "As a customer, I want to reschedule so I keep my deposit", "The system shall allow a booking to be rescheduled"],
      "correct": 2,
      "explanation": "Format."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "Which acceptance criterion is testable?",
      "options": ["The page should feel nice and easy to use", "Rescheduling keeps the deposit and moves the date", "Users should like the new reschedule flow", "It should be fast-ish for most of the users"],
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
      "options": ["A UI layout for showing UAT results", "A database index over the requirements", "A deployment script for the UAT environment", "Each requirement linked to its tests/results"],
      "correct": 3,
      "explanation": "RTM."
    },
    {
      "section": "Traceability",
      "question": "What does traceability let you prove?",
      "options": ["Every requirement was tested", "The code runs fast enough", "The team is happy with it", "The logo is correct"],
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
      "options": ["Ignore them for now", "Delete the requirements", "Add tests before sign-off", "Sign off anyway"],
      "correct": 2,
      "explanation": "Close gaps."
    },
    {
      "section": "Planning and running UAT",
      "question": "What is the first step of UAT?",
      "options": ["Sign off on the release candidate", "Retest the fixes from system testing", "Plan scope, people, schedule, entry criteria", "Deploy the build straight to production"],
      "correct": 2,
      "explanation": "Step 1."
    },
    {
      "section": "Planning and running UAT",
      "question": "What does UAT need prepared?",
      "options": ["Production customer data", "A UAT env and realistic data", "Nothing in particular", "Only the source code"],
      "correct": 1,
      "explanation": "Preparation."
    },
    {
      "section": "Planning and running UAT",
      "question": "What do you do with defects found in UAT?",
      "options": ["Triage them; retest fixes", "Ignore them for now", "Delete them from the log", "Release anyway"],
      "correct": 0,
      "explanation": "Triage."
    },
    {
      "section": "Planning and running UAT",
      "question": "What is the final step of UAT?",
      "options": ["Formal acceptance and sign-off", "Planning the scope and schedule", "Briefing the business testers", "Preparing the environment and data"],
      "correct": 0,
      "explanation": "Sign-off."
    },
    {
      "section": "Planning and running UAT",
      "question": "Why brief stakeholders before testing?",
      "options": ["To delay testing until the build is stable", "It's an optional courtesy for senior staff", "So they know what and how to test", "So they can skip the scenarios they dislike"],
      "correct": 2,
      "explanation": "Briefing."
    },
    {
      "section": "Planning and running UAT",
      "question": "Put in order: sign-off, plan, triage defects, prepare environment.",
      "options": ["Sign-off, plan, triage, prepare", "Triage, sign-off, prepare, plan", "Plan, prepare, triage, sign-off", "Prepare, sign-off, plan, triage"],
      "correct": 2,
      "explanation": "Order."
    },
    {
      "section": "Practical: a simulated UAT session",
      "question": "What do you produce in the UAT practical?",
      "options": ["Only the feature code for the booking flow", "Only a slide deck for the steering group", "A plan, results, defects and a sign-off call", "Only a list of defects found during UAT"],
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
      "options": ["A bug in the unit tests themselves", "A server outage during the test", "A gap between the spec and real needs", "Nothing important — QA passed it"],
      "correct": 2,
      "explanation": "UAT value."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "Why should acceptance criteria be testable?",
      "options": ["To make the stories longer", "So all can agree it's done", "For decoration on the board", "They shouldn't be testable"],
      "correct": 1,
      "explanation": "Testability."
    },
    {
      "section": "Given, When, Then",
      "question": "Why write scenarios in Given/When/Then?",
      "options": ["It's required by law for UAT", "Each maps to setup, action and outcome", "It's shorter than writing code", "To make stakeholders work harder"],
      "correct": 1,
      "explanation": "Structure."
    },
    {
      "section": "Traceability",
      "question": "An auditor asks how you know requirement R12 was tested. What do you show?",
      "options": ["The matrix entry linking R12 to tests and results", "Your own memory of the UAT session", "The source code that implements requirement R12", "A verbal assurance from the test lead"],
      "correct": 0,
      "explanation": "Evidence."
    },
    {
      "section": "Planning and running UAT",
      "question": "Why use realistic test data in UAT?",
      "options": ["Users can judge real-world behaviour", "It makes the testing run faster", "The UAT tools require real data", "It saves creating fake records"],
      "correct": 0,
      "explanation": "Realism."
    },
    {
      "section": "Planning and running UAT",
      "question": "What are entry criteria for UAT?",
      "options": ["The final release build for UAT", "What must be met before UAT starts", "The business sign-off at the end", "The triage report for open defects"],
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
      "options": ["Then it works as expected", "Then the booking shows the new date and the deposit is unchanged", "Then the system handles the reschedule correctly for the user", "Then the request is done"],
      "correct": 1,
      "explanation": "Specific."
    },
    {
      "section": "Traceability",
      "question": "What links requirements to tests in UAT documentation?",
      "options": ["A traceability matrix", "A release note", "A README", "A changelog"],
      "correct": 0,
      "explanation": "RTM."
    },
    {
      "section": "Planning and running UAT",
      "question": "A critical defect is found during UAT. What happens before sign-off?",
      "options": ["Triaged, fixed if needed, retested", "Sign off immediately anyway", "Ignore it until the next release", "Delete the failing test"],
      "correct": 0,
      "explanation": "Retest."
    },
    {
      "section": "Practical: a simulated UAT session",
      "question": "What should the UAT practical end with?",
      "options": ["A demo to the wider company", "A new feature request list", "A documented sign-off decision", "An open question for later"],
      "correct": 2,
      "explanation": "Decision."
    },
    {
      "section": "Why should you know this?",
      "question": "What is UAT ultimately protecting against?",
      "options": ["Slow builds and slow compilers", "Shipping software that misses business needs", "Typos left in the code comments", "Cloud servers costing too much to run"],
      "correct": 1,
      "explanation": "Purpose."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "What's missing from 'As a customer, I want a dashboard'?",
      "options": ["The 'so that' benefit (and criteria)", "The role of the user in the story", "Nothing — the story is complete", "The word 'want' in the sentence"],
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
      "options": ["It's a clear record of the business decision", "It's slower, which encourages care", "It's only decoration for the file", "Verbal approval is actually better"],
      "correct": 0,
      "explanation": "Record."
    },
    {
      "section": "Given, When, Then",
      "question": "A scenario has no Given. What's unclear?",
      "options": ["The expected outcome", "The action taken", "Nothing is unclear", "The starting conditions"],
      "correct": 3,
      "explanation": "Missing setup."
    },
    {
      "section": "Requirements, user stories and acceptance criteria",
      "question": "Acceptance criteria are written primarily for whom?",
      "options": ["Only for the automated test tools", "Everyone, so team and business agree on 'done'", "Only for testers' own private notes", "Mainly for auditors after the release"],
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
