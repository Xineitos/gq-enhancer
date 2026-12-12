import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "user-acceptance-testing",
  "idPrefix": "sdlc.uat",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"What does this test summary show?","options":["The software works as built but misses a business need","The technical tests must have been run wrongly","UAT found a server fault the system tests missed","The release can ship, since all technical tests passed"],"correct":0,"explanation":"Software can pass every technical test and still not do what the business needs. UAT is where the business confirms it does, as in use case 1.","code":"Booking flow, release 1.8\n  unit tests            214 passed\n  integration tests      37 passed\n  system tests           22 passed\nUAT session, clinic managers\n  feedback: customers can book on public holidays\n  feedback: every clinic is closed on those days"},
    {"section":"Why should you know this?","question":"What does this matrix extract show, as in the lesson's use case 2?","options":["R3 and R5 failed their tests","R1 is tested twice, so it is wrong","R3 and R5 have no tests at all","R2 and R4 still need sign-off"],"correct":2,"explanation":"A traceability matrix links each requirement to its tests, so it shows R3 and R5 were never tested.","code":"Req   Description                       Tests\nR1    Book an appointment               UAT-01, UAT-02\nR2    Reschedule a booking              UAT-03\nR3    Cancel and refund the deposit     (none)\nR4    Email confirmation                UAT-04\nR5    Public holiday closures           (none)"},
    {"section":"Why should you know this?","question":"Two months after go-live a stakeholder says \"I never approved the new refund rule\". What settles it?","options":["The developer's memory of the meeting","The signed record of the acceptance decision","The unit tests for the refund rule","The number of defects found in testing"],"correct":1,"explanation":"Use case 3: a formal sign-off protects the team when a stakeholder later says they never approved a change.","code":"UAT sign-off, release 2.3\n  Scope:    R1-R9, including R7 \"refunds within 14 days\"\n  Result:   all accepted, 1 minor defect deferred\n  Decision: ACCEPTED\n  Signed:   Head of Customer Service, 12 March"},
    {"section":"Why should you know this?","question":"Which statement is false, according to the lesson?","options":["Software can pass technical tests yet miss a need","A traceability matrix can show untested requirements","UAT is where the business confirms the software fits","Formal sign-off is only needed when UAT found defects"],"correct":3,"explanation":"Sign-off is the final step of every UAT, recording the acceptance decision. Use case 3 shows it protects the team even when nobody disputes it at the time."},
    {"section":"Why should you know this?","question":"Where in the lifecycle does the business confirm the software does what it needs?","options":["Unit testing by developers","Peer code review of the change","User acceptance testing","Smoke testing after deployment"],"correct":2,"explanation":"UAT is where the business confirms the software does what it needs, even after it has passed every technical test."},
    {"section":"UAT versus QA versus system testing","question":"Which checks are UAT rather than QA or system testing?","options":["3 and 5","1 and 2","2 and 4","1 and 4"],"correct":0,"explanation":"QA and system testing check the software works as specified. UAT checks it meets business needs in realistic use, done by or with the business users.","code":"1. The API returns 400 when the date is missing\n2. The booking page matches the design spec\n3. Receptionists can book a walk-in in under a minute\n   during a real busy-morning run-through\n4. The system handles 500 bookings per hour\n5. Clinic managers agree the daily report fits their routine"},
    {"section":"UAT versus QA versus system testing","question":"What is wrong with this UAT plan?","options":["It runs in a separate environment from production","It has an exit criterion for when testing ends","It reuses data instead of using production data","The business users aren't involved in testing it"],"correct":3,"explanation":"UAT is done by or with the business users and checks business needs in realistic use. Rerunning QA scripts without them is just more system testing.","code":"UAT plan, release 3.0\n  Testers:     two QA engineers from the dev team\n  Method:      run the system test scripts again\n  Data:        three dummy records\n  Business:    not involved; will see it at go-live\n  Exit:        all scripts pass"},
    {"section":"UAT versus QA versus system testing","question":"Which statement about QA and UAT is correct?","options":["QA checks business needs; UAT checks the spec","QA checks the spec; UAT checks business needs","Both check the spec, done by the developers","Both check business needs, done by the users"],"correct":1,"explanation":"QA and system testing check the software works as specified; UAT checks it meets business needs in realistic use."},
    {"section":"UAT versus QA versus system testing","question":"What does this feedback reveal?","options":["It meets the spec but not the business need","The system tests were run incorrectly","Finance is asking for a change outside UAT's role","The invoice screen has a defect in its total"],"correct":0,"explanation":"QA and system testing check the software works as specified. UAT checks it meets business needs in realistic use, and here the spec itself missed a need.","code":"System test report: invoice screen     PASS (all 30 cases)\n  spec: \"show the invoice total including tax\"\nUAT feedback from the finance team:\n  \"We also need the tax shown as its own line,\n   or we can't file our returns.\"\nSpec says nothing about a separate tax line"},
    {"section":"UAT versus QA versus system testing","question":"Who carries out UAT, according to the lesson?","options":["The developers, on their own","An automated pipeline, with no people","The business users, or others with them","QA engineers, using the system test scripts"],"correct":2,"explanation":"UAT checks the software meets business needs in realistic use, and it's done by or with the business users."},
    {"section":"UAT versus QA versus system testing","question":"Why can't a strong QA team replace UAT?","options":["QA engineers aren't allowed to test business flows","QA checks the spec, not the business's real needs","QA runs only after UAT, so it comes too late","QA uses no test environment at all"],"correct":1,"explanation":"QA and system testing confirm the software works as specified; only UAT checks it meets business needs in realistic use, by or with business users."},
    {"section":"Requirements, user stories and acceptance criteria","question":"Which part of this story is the benefit?","options":["\"As a clinic receptionist\"","\"I want to see tomorrow's bookings on one screen\"","\"so that I can call patients who haven't confirmed\"","\"Acceptance criteria: (to be written)\""],"correct":2,"explanation":"A user story describes a need from the user's view: the role, what they want, and so that, the benefit.","code":"Story BK-52\n  As a clinic receptionist,\n  I want to see tomorrow's bookings on one screen\n  so that I can call patients who haven't confirmed.\n\n  Acceptance criteria: (to be written)"},
    {"section":"Requirements, user stories and acceptance criteria","question":"Which acceptance criterion can't be tested as written?","options":["AC1","AC2","AC3","AC4"],"correct":2,"explanation":"Acceptance criteria are testable conditions that must be true. \"Should feel quick\" has no condition anyone can check; the others do.","code":"Story: reschedule a booking\n  AC1  A booking can be moved to any open slot\n       up to 24 hours before it starts\n  AC2  The deposit stays on the moved booking\n  AC3  The reschedule screen should feel quick\n  AC4  A confirmation email is sent within 5 minutes"},
    {"section":"Requirements, user stories and acceptance criteria","question":"What is the biggest problem with this story?","options":["No real benefit, and the criterion is untestable","It names the user's role in the first line","It is written from the customer's point of view","It has too few lines to count as a story"],"correct":0,"explanation":"A story should state a real benefit, and acceptance criteria must be testable conditions. \"So that I can reschedule\" repeats the want, and \"It works\" can't be tested.","code":"Story BK-61\n  As a customer,\n  I want rescheduling\n  so that I can reschedule.\n  Acceptance criteria:\n    - It works"},
    {"section":"Requirements, user stories and acceptance criteria","question":"Which is written as a user story?","options":["The system shall store bookings for seven years","Fix the bug in the deposit refund calculation","Add a reminders table to the bookings database","As a patient, I want reminders so that I don't miss visits"],"correct":3,"explanation":"A user story describes a need from the user's view: \"As a <role>, I want <something> so that <benefit>\"."},
    {"section":"Requirements, user stories and acceptance criteria","question":"What are acceptance criteria for?","options":["Describing the need from the user's view","Stating testable conditions for acceptance","Listing tasks the developers will carry out","Recording which tests passed in UAT"],"correct":1,"explanation":"Acceptance criteria are the testable conditions that must be true for the story to be accepted."},
    {"section":"Requirements, user stories and acceptance criteria","question":"During UAT the business tests this story. Should it be accepted?","options":["No, every criterion must be true","Yes, since most criteria pass","Yes, if the email arrives quickly","No, because AC1 should have failed"],"correct":0,"explanation":"Acceptance criteria are the conditions that must be true for the story to be accepted. AC2, the story's main benefit, fails.","code":"Story: reschedule without losing the deposit\n  AC1  Booking moves to the chosen slot       PASS\n  AC2  Deposit stays on the booking            FAIL\n       (deposit refunded, customer asked to pay again)\n  AC3  Confirmation email is sent              PASS\nTwo of three criteria pass"},
    {"section":"Requirements, user stories and acceptance criteria","question":"Which user story element answers \"why does this user want it\"?","options":["The role","The want","The \"so that\" part","The acceptance criteria"],"correct":2,"explanation":"In \"As a customer, I want to reschedule a booking so that I don't lose my deposit\", the \"so that\" part states the reason."},
    {"section":"Given, When, Then","question":"What is wrong with this scenario?","options":["The Given has no setup in it","The Then isn't a checkable expected outcome","The When describes an outcome","It needs a second When before the Then"],"correct":1,"explanation":"Then is the expected outcome and must be checkable, e.g. \"the booking moves to next week and the deposit is kept\". \"It works\" can't be tested.","code":"Scenario: reschedule a booking\n  Given a customer with a booking tomorrow\n  And a deposit paid on that booking\n  When they reschedule it to next week\n  Then it works"},
    {"section":"Given, When, Then","question":"Which line is in the wrong part?","options":["\"Given a customer with a booking in 2 hours\"","\"When the cancellation is processed\"","\"Then the deposit is not refunded\"","\"And the customer cancels it\""],"correct":3,"explanation":"Given is setup, When is the action and Then the outcome. Cancelling is the action, so it belongs in When, not in the setup.","code":"Scenario: cancel a booking late\n  Given a customer with a booking in 2 hours\n  And the customer cancels it\n  When the cancellation is processed\n  Then the deposit is not refunded"},
    {"section":"Given, When, Then","question":"Which acceptance criterion does this scenario test?","options":["A booking can be cancelled with a full refund","A deposit is taken when a booking is first made","Rescheduling moves the booking and keeps the deposit","A customer can book more than one slot at once"],"correct":2,"explanation":"Given sets up a booking with a deposit, When reschedules it, Then checks it moved and the deposit is kept.","code":"Scenario: reschedule keeps the deposit\n  Given a customer with a booking tomorrow\n  And a deposit of 20 paid on it\n  When they reschedule it to next week\n  Then the booking moves to next week\n  And the deposit of 20 stays on the booking"},
    {"section":"Given, When, Then","question":"Which Then fits this scenario best?","options":["Then the booking is refused with \"clinic closed\"","Then the customer is happy with the booking","Then the system behaves as expected","Then the customer books on 25 December"],"correct":0,"explanation":"Then must be a checkable expected outcome that follows from the setup and action. Clinics are closed on public holidays, so the booking is refused.","code":"Scenario: book on a public holiday\n  Given today's date is 20 December\n  And 25 December is a public holiday\n  When a customer tries to book on 25 December\n  Then ???"},
    {"section":"Given, When, Then","question":"Which Given would make this scenario testable?","options":["Given the reminder email arrives in the inbox","Given the nightly reminder job has run","Given the system works as expected","Given a customer with a booking tomorrow at 10:00"],"correct":3,"explanation":"Given is the setup or starting state. The others are actions, outcomes or untestable.","code":"Scenario: reminder email\n  Given ???\n  When the nightly reminder job runs\n  Then the customer receives a reminder email\n  And the email shows tomorrow's booking time"},
    {"section":"Given, When, Then","question":"Which mapping of Given/When/Then is correct?","options":["Given: action; When: setup; Then: outcome","Given: setup; When: action; Then: outcome","Given: outcome; When: action; Then: setup","Given: setup; When: outcome; Then: action"],"correct":1,"explanation":"Each part maps to setup, action and expected outcome."},
    {"section":"Given, When, Then","question":"What does a scenario missing its When leave out?","options":["The action that the test performs","The starting state of the test","The result that should be checked","The business user who runs the test"],"correct":0,"explanation":"When describes the action; without it you have a starting state and an outcome but nothing that causes it."},
    {"section":"Traceability","question":"Which requirement is NOT ready for sign-off?","options":["R1","R2","R3","R4"],"correct":2,"explanation":"The matrix links each requirement to its tests and results. R3 has a failing test, so it isn't proven yet.","code":"Req   Tests            Last result\nR1    UAT-01, UAT-02   pass, pass\nR2    UAT-03           pass\nR3    UAT-04, UAT-05   pass, fail\nR4    UAT-06           pass\nR5    UAT-07           pass"},
    {"section":"Traceability","question":"Which requirements does this matrix prove were tested and passed?","options":["R1, R2, R3, R4 and R5","R1, R3 and R5","R1, R3 and R4","R1 and R5 only"],"correct":1,"explanation":"Only requirements linked to tests with passing results are proven. R2 has no test and R4's test hasn't been run.","code":"Req   Tests      Result\nR1    UAT-01     pass\nR2    -          -\nR3    UAT-02     pass\nR4    UAT-03     not run\nR5    UAT-04     pass"},
    {"section":"Traceability","question":"What is the problem with this matrix?","options":["It shows results, which belong in a defect log","It should list developers instead of tests","It has too many tests for one release","It can't show which requirements were tested"],"correct":3,"explanation":"A traceability matrix links each requirement to its tests and their results. Without requirements, you can't prove every requirement was tested.","code":"Test      Result\nUAT-01    pass\nUAT-02    pass\nUAT-03    fail\nUAT-04    pass\n(no requirement column)"},
    {"section":"Traceability","question":"What does a requirements traceability matrix link?","options":["Each developer to the code they wrote","Each defect to the stakeholder who found it","Each requirement to its tests and results","Each environment to its configuration"],"correct":2,"explanation":"A requirements traceability matrix links each requirement to its tests and their results."},
    {"section":"Traceability","question":"Which two questions can a traceability matrix answer?","options":["Was every requirement tested, and which weren't","Who wrote the code, and how long it took","Which server failed, and when it restarted","What the release costs, and who pays for it"],"correct":0,"explanation":"The matrix lets you prove every requirement was tested and see which ones weren't."},
    {"section":"Traceability","question":"A new requirement R11 is added late. What must happen in the matrix?","options":["Leave R11 out, as it came in late","Mark R11 as passed, since R10 passed","Delete R11 so the matrix is complete","Link R11 to tests and record their results"],"correct":3,"explanation":"The matrix must link each requirement to its tests and results so you can prove every requirement was tested.","code":"Req   Tests      Result\nR9    UAT-15     pass\nR10   UAT-16     pass\nR11   ???        ???\nSign-off meeting: tomorrow"},
    {"section":"Planning and running UAT","question":"Which planning item is missing from this UAT plan?","options":["The defects to be fixed after go-live","What must be true before UAT can start","The production deployment date","The signatures on the acceptance form"],"correct":1,"explanation":"Step 1 plans the scope, participants, schedule and entry criteria. Entry criteria are what must be met before UAT starts.","code":"UAT plan, release 4.1\n  Scope:          booking, reschedule, cancel\n  Participants:   3 receptionists, 1 clinic manager\n  Schedule:       2-4 June, 10:00-12:00\n  Entry criteria: ???"},
    {"section":"Planning and running UAT","question":"What is wrong with this UAT environment setup?","options":["It isn't a proper UAT environment with realistic data","It uses a release candidate instead of the final build","It has too many customers for a UAT session","It should run on production with real customers"],"correct":0,"explanation":"Step 2 prepares a UAT environment and realistic test data. A developer laptop with two dummy records isn't either.","code":"UAT environment\n  build:     release 4.1 candidate\n  location:  the lead developer's laptop\n  data:      2 customers named \"test\" and \"test2\"\n  access:    only the lead developer"},
    {"section":"Planning and running UAT","question":"Which step comes next?","options":["Obtain formal acceptance and sign-off","Plan the scope and the participants again","Triage the defects found and retest the fixes","Deploy the release to production straight away"],"correct":2,"explanation":"Step 4 triages defects found and retests fixes. Sign-off is step 5, after that.","code":"UAT log\n  1. Scope, people, schedule and entry criteria agreed   done\n  2. UAT environment and realistic data prepared         done\n  3. Stakeholders briefed, sessions run                  done\n     12 defects raised\n  4. ???"},
    {"section":"Planning and running UAT","question":"What should the UAT lead do with these defects before sign-off?","options":["Sign off now and fix them in the next release","Triage each one and retest D3's fix","Close all four as they were found in UAT","Restart UAT from step 1 with a new plan"],"correct":1,"explanation":"Step 4 is to triage defects found and retest fixes. A fix isn't done until it has been retested.","code":"UAT defect log, day 2\nUAT-D1  deposit lost on reschedule         raised\nUAT-D2  button text says \"Sumbit\"          raised\nUAT-D3  holidays bookable                  fixed, not retested\nUAT-D4  slow load of the calendar          raised"},
    {"section":"Planning and running UAT","question":"Which two steps are swapped?","options":["1 and 2","2 and 3","3 and 4","4 and 5"],"correct":1,"explanation":"The environment and data must be prepared (step 2) before stakeholders are briefed and the sessions run (step 3), so 2 and 3 are swapped.","code":"1. Plan scope, participants, schedule, entry criteria\n2. Brief stakeholders and run the sessions\n3. Prepare the UAT environment and realistic data\n4. Triage defects and retest fixes\n5. Obtain formal acceptance and sign-off"},
    {"section":"Planning and running UAT","question":"Why brief stakeholders before the UAT sessions?","options":["So they can approve without testing","So the developers can leave early","So they know what to test and how","So the defects get fixed in advance"],"correct":2,"explanation":"Step 3 is to brief stakeholders and facilitate the sessions, so the business users know what and how to test."},
    {"section":"Planning and running UAT","question":"Which step finishes UAT?","options":["Obtain formal acceptance and sign-off","Triage the defects and retest the fixes","Brief stakeholders and run the sessions","Prepare the UAT environment and data"],"correct":0,"explanation":"UAT ends with step 5: obtain formal acceptance and sign-off."},
    {"section":"Practical: a simulated UAT session","question":"What is still missing from this practical's write-up?","options":["A list of the developers involved","The unit test coverage report","The production deployment plan","The documented sign-off decision"],"correct":3,"explanation":"The practical asks you to create a plan, facilitate a session, record results, triage defects and document the sign-off decision.","code":"Simulated UAT, booking app\n  UAT plan                   attached\n  Session with 4 stakeholders   held 3 May\n  Results recorded           18 pass, 2 fail\n  Defects triaged            2 (1 fixed, 1 deferred)\n  Sign-off decision          ???"},
    {"section":"Practical: a simulated UAT session","question":"Which set of outputs matches the practical?","options":["Unit tests, a code review and a release note","A plan, results, triaged defects and sign-off","A plan, results and a deployment script","A story map, a design and a coverage report"],"correct":1,"explanation":"The practical asks for a UAT plan, a facilitated session with stakeholders, recorded results, triaged defects and a documented sign-off decision."},
  ] as SeedQuestion[]).map(retireAt([3,16,17,18,20,21,30,32,33,38,39,40,45,46,50])),
};
