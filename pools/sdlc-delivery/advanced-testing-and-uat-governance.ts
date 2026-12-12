import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "advanced-testing-and-uat-governance",
  "idPrefix": "sdlc.governance",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Under risk-based testing, what is wrong with this plan?","options":["Effort is spread evenly instead of focused on payments and security","Five days is too short for any test plan to be valid at all","Help pages and FAQ wording should get most of the effort","Profile photos should be tested first as they are the newest"],"correct":0,"explanation":"Use case 1: with limited time, risk-based testing focuses effort on payments and security, not on the help page.","code":"Release 4.2: 5 days of testing available\n  Area              Effort planned\n  Payments          20%\n  Help pages        20%\n  Login/security    20%\n  Profile photos    20%\n  FAQ wording       20%"},
    {"section":"Why should you know this?","question":"Using the lesson's example exit criteria, what should the go/no-go recommendation be?","options":["Go: every planned scenario has been run","Go: refunds are a small part of the app","No-go: a critical defect is still open","No-go: UAT always needs an extra week"],"correct":2,"explanation":"Use case 3: a critical defect found in UAT needs a clear, evidence-based recommendation, and an open critical defect fails the exit criteria.","code":"UAT day 10 of 10\n  Scenarios run:      60 / 60\n  Critical defects:   1 open (refunds pay out twice)\n  Major defects:      0 open\n  Business owner:     \"Can we go live Monday?\""},
    {"section":"Why should you know this?","question":"Which of the lesson's use cases does risk-based testing address?","options":["Two stakeholders want contradictory behaviour","Only a week to test, so effort goes on payments","A critical defect turns up during UAT testing","A webhook from a provider arrives twice over"],"correct":1,"explanation":"Use case 1: there's only a week to test, and risk-based testing focuses it on payments, not the help page."},
    {"section":"Why should you know this?","question":"Which use case from the lesson is this, and what is your role?","options":["A critical UAT defect: make a go/no-go call","Limited test time: apply risk-based testing","A slow service: run a performance load test","Contradictory stakeholders: facilitate a decision"],"correct":3,"explanation":"Use case 2: two stakeholders want contradictory behaviour, and the senior engineer facilitates a decision.","code":"From: Head of Sales\n  \"Discounts must apply automatically at checkout.\"\nFrom: Finance lead\n  \"Discounts must need a manager's approval.\"\nBoth: \"This must be ready for UAT on Friday.\""},
    {"section":"Risk-based testing","question":"Which area should get the most test effort first?","options":["Card payments","Help page text","New refund flow","Admin login"],"correct":2,"explanation":"Risk-based testing spends most effort where failure is most harmful or most likely; the refund flow is high on both.","code":"Area              Likelihood of failure   Impact of failure\nCard payments     Medium                  High\nAdmin login       Low                     High\nHelp page text    High                    Low\nFooter links      Low                     Low\nNew refund flow   High                    High"},
    {"section":"Risk-based testing","question":"Using the lesson's high-risk examples, which pair deserves the most testing?","options":["Currency conversion and the order export","Marketing banner and the help page wording","Help page wording and currency conversion","Marketing banner and the order export"],"correct":0,"explanation":"The lesson names money handling and complex workflows as high-risk areas; banners and wording are low harm.","code":"Feature                        Change in this release\nCurrency conversion            rewritten\nHelp page wording              reworded\nMarketing banner               image replaced\nOrder export (multi-step)      extra step added"},
    {"section":"Risk-based testing","question":"Which statement about risk-based testing is FALSE?","options":["It focuses where failure would do most harm","It considers how likely a failure is","It treats money handling as high risk","It gives every area the same test effort"],"correct":3,"explanation":"Risk-based testing spends the most effort where failure would do the most harm or is most likely, so effort is deliberately uneven."},
    {"section":"Risk-based testing","question":"A feature rarely fails, but if it did it would leak customer data. How does risk-based testing treat it?","options":["Low priority, because failure is unlikely","High priority, because the harm would be severe","Skip it, because only likely failures count","Test it last, after the cosmetic screens"],"correct":1,"explanation":"Effort goes where failure would do the most harm or is most likely; a data leak is severe harm, and security is a named high-risk area."},
    {"section":"Risk-based testing","question":"What went wrong with this team's test approach?","options":["Effort ignored risk: money and security got the least","Too many hours were spent on testing in total","Interest should only ever be tested during UAT","The footer tests should have found more defects"],"correct":0,"explanation":"Risk-based testing would have put most effort on money handling and security, not on fonts and footers.","code":"Sprint test effort (hours)\n  Button colours and fonts     30\n  Page footer and links        20\n  Interest calculation          2\n  Role permissions              1\nLive defect: interest calculated wrongly"},
    {"section":"Risk-based testing","question":"Only two days of testing remain. Which plan follows risk-based testing?","options":["Test pages in alphabetical order until time ends","Test cosmetic pages first because they are quick","Cover payments, security and complex flows first","Test only the pages that were changed most lately"],"correct":2,"explanation":"Risk-based testing focuses limited time on the areas where failure would hurt most, such as money, security and complex workflows."},
    {"section":"Specialised testing","question":"What does this load test show?","options":["It meets the response-time target at every load tested","It meets the target at 100 and 300 users but fails at peak","It fails the response-time target at every load tested","It shows an accessibility problem once 500 users arrive"],"correct":1,"explanation":"Performance and load testing checks response times at expected and peak load; at 500 users the p95 of 3.9s misses the 2s target.","code":"Load test: checkout\n  Target: 95% of requests under 2s at peak (500 users)\n  100 users   p95 0.8s   errors 0%\n  300 users   p95 1.4s   errors 0%\n  500 users   p95 3.9s   errors 4%"},
    {"section":"Specialised testing","question":"Which kind of testing produced these findings?","options":["Security testing","Load testing","Regression testing","Accessibility testing"],"correct":3,"explanation":"Accessibility testing checks that people with disabilities can use the system, for example with only a keyboard or a screen reader.","code":"Finding 1: \"Pay\" button cannot be reached with the Tab key\nFinding 2: product images have no text alternative\nFinding 3: errors are shown only by red colouring\nTested with: keyboard only, screen reader\nGoal: can disabled customers complete a purchase?"},
    {"section":"Specialised testing","question":"Which type of testing found these, and why does it matter?","options":["Load: the search cannot cope with heavy traffic","Accessibility: /admin lacks a login label","Security: it finds vulnerabilities before attackers do","Workflow: search has too many steps in it"],"correct":2,"explanation":"Security testing aims to find vulnerabilities, like these, before attackers find them.","code":"Test: search box\n  input:   ' OR 1=1 --\n  result:  every customer record returned\nTest: /admin page\n  input:   not logged in\n  result:  admin page loads"},
    {"section":"Specialised testing","question":"Which specialised testing found this, and what does it show?","options":["Workflow validation: the multi-step process fails at step 4","Load testing: the system slows down too much at step 4","Security testing: the offer document leaks customer data","Accessibility testing: step 5 can't be reached by keyboard"],"correct":0,"explanation":"Complex business workflow validation checks long, multi-step processes work end to end; it broke at the offer document.","code":"Mortgage application, end to end\n  1. apply online              pass\n  2. credit check              pass\n  3. underwriter review        pass\n  4. offer document created    FAILED (rate is wrong)\n  5. customer signs offer      not reached"},
    {"section":"Specialised testing","question":"Which pairing of specialised test and goal is correct?","options":["Performance: check disabled people can use it","Accessibility: check it handles peak traffic","Workflow validation: test one function alone","Security: find vulnerabilities before attackers do"],"correct":3,"explanation":"Security testing finds vulnerabilities before attackers; performance covers response times and load, accessibility covers disabled users, and workflows are multi-step."},
    {"section":"Specialised testing","question":"A bank app works on normal days but crashes on salary day, when traffic triples. Which test should have caught it?","options":["Accessibility testing with a screen reader","Load testing at the expected peak","Requirements coverage analysis","Conditional acceptance by the business"],"correct":1,"explanation":"Performance and load testing checks the system handles expected and peak load, such as salary-day traffic."},
    {"section":"Regression and coverage","question":"A change breaks only an end-to-end journey. When is it first caught?","options":["At the nightly run at 02:00","On the pull request that caused it","Only by the performance tests","Only after the release goes live"],"correct":0,"explanation":"The strategy runs fast tests on every change and the slow end-to-end suite nightly, so an end-to-end-only break shows up at 02:00.","code":"Regression strategy: shop-web\n  On every pull request:  unit tests (3 min), API tests (6 min)\n  Nightly at 02:00:       full end-to-end suite (2 h)\n  Before release:         full suite plus performance tests\n  Owner:                  QA lead"},
    {"section":"Regression and coverage","question":"What does requirements coverage analysis report here?","options":["Only R5 has a gap, as it handles money","R4 is over-tested and should lose a test","R2 and R5 have no tests: gaps to fill","Coverage is complete: every row is listed"],"correct":2,"explanation":"Requirements coverage analysis checks every requirement has tests and identifies the gaps, here R2 and R5.","code":"Req   Description                   Tests\nR1    Log in with email             T1, T2\nR2    Lock after 5 failed logins    none\nR3    Reset password by email       T3\nR4    Show last login time          T4, T5\nR5    Refund within 30 days         none"},
    {"section":"Regression and coverage","question":"Why not run a two-hour end-to-end suite on every single change?","options":["End-to-end suites never find any real defects","It would slow down the feedback on each change","It would make requirements coverage impossible","Nightly runs make the suite's results more accurate"],"correct":1,"explanation":"A regression strategy runs quick tests on every change and keeps slow suites for nightly or pre-release runs."},
    {"section":"Regression and coverage","question":"Requirements coverage analysis starts from which list?","options":["The lines of code, checking each one is executed","The defect log, checking each one has been closed","The release notes, checking each one is approved","The requirements, checking each one has tests"],"correct":3,"explanation":"Requirements coverage analysis checks every requirement has tests and identifies gaps."},
    {"section":"Regression and coverage","question":"What is the problem with the status in this report?","options":["Coverage has gaps across the 120 requirements listed","There should be more requirements than there are tests","Most regression tests did not run, so it isn't complete","Nothing: every requirement has at least one test"],"correct":2,"explanation":"Coverage is complete on paper, but the regression strategy's nightly suite has not run, so most tests were never executed.","code":"Release 7 regression report\n  Requirements: 120     with tests: 120\n  Tests run on release candidate: 64 of 210\n  Skipped: nightly suite failed to start (3 nights)\n  Status: \"Regression complete\""},
    {"section":"Regression and coverage","question":"Which change best fits an automated regression strategy?","options":["Swap them: fast tests on every change, slow ones nightly","Run every test set nightly only, never on a change","Run every test set on every commit, however slow","Drop the unit and API tests as they find too little"],"correct":0,"explanation":"Regression strategies run quick tests on every change and slower suites nightly or before release.","code":"Test set              Time      Current trigger\nUnit tests            2 min     nightly\nAPI tests             5 min     nightly\nFull UI journeys      90 min    every commit\nPerformance tests     60 min    every commit"},
    {"section":"Governing UAT","question":"Can UAT start?","options":["Yes: four of the five checks have been met","Yes: critical defects only matter at exit","No: users should be booked after UAT starts","No: open critical defects fail the entry criteria"],"correct":3,"explanation":"The lesson's example entry criteria are system testing complete and no open critical defects.","code":"UAT entry check: release 5.0\n  System testing complete      yes\n  Open critical defects        2\n  Test environment ready       yes\n  UAT scenarios written        yes\n  Users booked for sessions    yes"},
    {"section":"Governing UAT","question":"Has UAT met the lesson's example exit criteria?","options":["Yes: no critical defects remain open","No: not every scenario has been run","No: any open major defect blocks exit","Yes: running 90% of scenarios is enough"],"correct":1,"explanation":"The example exit criteria are all scenarios run and no critical defects open; 8 scenarios have not run.","code":"UAT exit review\n  Scenarios planned:   80\n  Scenarios run:       72\n  Critical open:       0\n  Major open:          1 (fix agreed for 30 June)"},
    {"section":"Governing UAT","question":"What kind of acceptance does this record show?","options":["Conditional acceptance: a known issue to fix by a date","Full acceptance with no outstanding issues at all","Rejection until the payslip issue has been fixed","An entry criterion that lets UAT start on 1 July"],"correct":0,"explanation":"Conditional acceptance means the business accepts with known issues to be fixed by a date.","code":"Sign-off: Payroll v3\n  Decision:     Accepted\n  Known issue:  payslip PDF misaligned on page 2\n  Fix due:      15 July (release 3.1)\n  Signed:       Payroll manager, 1 July"},
    {"section":"Governing UAT","question":"What is wrong with this go/no-go recommendation?","options":["It should always be no-go just before a deadline","It should be written by the developers alone","It isn't based on evidence: no results or defects","Nothing: the team's confidence is evidence enough"],"correct":2,"explanation":"A go/no-go recommendation must be clear and evidence-based, citing test results and open defects.","code":"Go/no-go: Release 9\n  Recommendation:  GO\n  Reason:          \"Team feels good, deadline is Friday\"\n  Test results:    not attached\n  Open defects:    not listed"},
    {"section":"Governing UAT","question":"Six months later an auditor asks who approved the release and on what tests. Which UAT governance item answers this?","options":["Entry criteria","Audit evidence","Conditional acceptance","Risk-based testing"],"correct":1,"explanation":"Audit evidence is the record that shows what was tested and approved."},
    {"section":"Governing UAT","question":"Match each description to its UAT governance term.","options":["A exit, B entry, C conditional, D audit, E go/no-go","A conditional, B exit, C entry, D audit, E go/no-go","A conditional, B entry, C exit, D go/no-go, E audit","A conditional, B entry, C exit, D audit, E go/no-go"],"correct":3,"explanation":"These are the five UAT governance items from the lesson: entry, exit, conditional acceptance, go/no-go and audit evidence.","code":"A. The business accepts with a known issue to fix by a date\nB. Must be true before UAT begins, e.g. system testing done\nC. Must be true to finish UAT, e.g. all scenarios run\nD. Records showing what was tested and approved\nE. A clear, evidence-based release recommendation"},
    {"section":"Governing UAT","question":"Which is an example of UAT audit evidence?","options":["A chat message from a user saying 'looks fine'","The team's memory of how the sessions went","Signed records of what was tested and approved","A verbal promise that every test was passed"],"correct":2,"explanation":"Audit evidence is records that show what was tested and approved."},
    {"section":"Conflicting stakeholders","question":"Which step of the lesson's conflict approach does the \"Decided by\" line show?","options":["Getting a decision from the person with authority","Bringing the requirements and the evidence","Making the trade-offs explicit to everyone","Running the regression tests once again"],"correct":0,"explanation":"The approach is: bring requirements and evidence, make trade-offs explicit, get a decision from the person with authority and record it.","code":"Decision log #14\n  Issue:       Sales wants auto-discounts; Finance wants approval\n  Evidence:    requirement FR-22, Q1 fraud loss report\n  Trade-off:   faster checkout vs higher fraud risk\n  Decided by:  CFO (owns the budget)   Date: 3 May\n  Outcome:     approval needed above £100"},
    {"section":"Conflicting stakeholders","question":"What went wrong here, according to the lesson?","options":["CSV is always the wrong format for business reports","The PO should have accepted any format offered","UAT should have been skipped for this small story","The developer decided alone and nothing was recorded"],"correct":3,"explanation":"The decision should come from the person with authority, based on evidence and explicit trade-offs, and be recorded.","code":"Mon:  PO wants reports as PDF; Ops wants CSV\nTue:  developer picks CSV as \"simpler to build\"\nWed:  no note is made of the choice\nFri:  PO rejects the story in UAT\nOps:  \"nobody told us it was decided\""},
    {"section":"Conflicting stakeholders","question":"Which sequence matches the lesson's approach to a stakeholder conflict?","options":["Pick a side, build it, and explain the choice afterwards","Bring evidence, set out trade-offs, get and record a decision","Build both versions, then let the end users vote on them","Escalate at once without gathering any of the evidence"],"correct":1,"explanation":"Bring the requirements and evidence, make the trade-offs explicit, and get a recorded decision from the person with authority."},
    {"section":"Conflicting stakeholders","question":"Why make the trade-offs explicit when stakeholders disagree?","options":["So the decision-maker sees what each option costs","So the engineer can choose without asking anyone","So the decision no longer needs to be recorded","So both behaviours can be built at the same time"],"correct":0,"explanation":"Explicit trade-offs let the person with authority make an informed decision."},
    {"section":"Conflicting stakeholders","question":"Two stakeholders disagree and the deadline is close. Which action goes against the lesson?","options":["Bring the requirements and evidence to both","Make the trade-offs of each option explicit","Quietly build the louder stakeholder's version","Record the decision once it has been made"],"correct":2,"explanation":"The lesson says to get a decision from the person with authority and record it, not to settle it quietly in favour of one side."},
    {"section":"Practical: lead a UAT cycle","question":"What is the best documented recommendation?","options":["No-go until every minor defect has been fixed","Go, with conditional acceptance for the 3 minor issues","Go, with no record needed of the minor issues","No-go because a stakeholder conflict was raised"],"correct":1,"explanation":"Exit criteria are met (all scenarios run, no critical defects); the accepted minor issues make it conditional acceptance, which is recorded.","code":"UAT cycle summary: Claims v2\n  Scenarios:          45 / 45 run\n  Critical defects:   0 open (2 fixed and retested)\n  Minor defects:      3 open, business accepts, fix by 10 Aug\n  Conflict on claim limits: decided by Claims Director, logged"},
    {"section":"Practical: lead a UAT cycle","question":"What does the practical still require?","options":["Another full round of load testing","A new set of UAT entry criteria","Deleting the VAT decision record","A documented go/no-go recommendation"],"correct":3,"explanation":"The practical finishes with a documented go/no-go recommendation.","code":"UAT cycle checklist\n  [x] entry criteria checked\n  [x] scenarios run with 3 business teams\n  [x] critical defects fixed and retested\n  [x] conflict on the VAT rule decided\n  [ ] recommendation written up"},
    {"section":"Practical: lead a UAT cycle","question":"Two days before go-live, a critical payments defect appears in UAT. What is the best action as UAT lead?","options":["Hide it until after go-live to hit the date","Close it as \"won't fix\" to meet exit criteria","Fix and retest it, then recommend on the result","Approve the go-live and record nothing at all"],"correct":2,"explanation":"Critical defects block exit; the recommendation must rest on evidence, so the fix is retested before go/no-go."},
    {"section":"Practical: lead a UAT cycle","question":"Using the lesson's example exit criteria, which defect blocks finishing UAT?","options":["D1","D2","D3","D4"],"correct":0,"explanation":"The example exit criterion is no critical defects open; D1 is the only open critical defect.","code":"ID   Severity   Area        Status\nD1   Critical   Payments    Open\nD2   Minor      Help text   Open\nD3   Major      Reports     Fixed, retested\nD4   Minor      Logo        Open"},
    {"section":"Practical: lead a UAT cycle","question":"The business owner wants to go live with one critical defect open \"because marketing is booked\". What should your recommendation rest on?","options":["The marketing date: the campaign is booked, so go","The team's mood: everyone is tired, so go","Nothing: wait until every minor defect closes","The evidence: a critical defect is open, so no-go"],"correct":3,"explanation":"A go/no-go recommendation is evidence-based, and an open critical defect fails the exit criteria."},
    {"section":"Practical: lead a UAT cycle","question":"What can this audit pack not yet prove?","options":["What was tested in the cycle","That the release was approved","Which defects were left open","How conflicts were decided"],"correct":1,"explanation":"Audit evidence shows what was tested and approved; without the sign-off it cannot show approval.","code":"UAT audit pack: Release 12\n  Test scenarios and results       attached\n  Defect log with end statuses     attached\n  Stakeholder decision log         attached\n  Sign-off by business owner       missing"},
  ] as SeedQuestion[]).map(retireAt([6,12,14,17,18,21,30,31,34,37,38,40,46,48,49])),
};
