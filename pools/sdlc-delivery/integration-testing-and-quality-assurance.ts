import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "integration-testing-and-quality-assurance",
  "idPrefix": "sdlc.qa",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "Why aren't unit tests alone enough?",
      "options": ["They prove parts work, not that they work together", "Unit tests are useless for real systems", "They're far too slow to run often", "They only test the user interface"],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "Every unit test passes but checkout fails because services disagree on a date format. Which tests would catch it?",
      "options": [
        "More unit tests",
        "Integration tests",
        "Spelling checks",
        "No tests"
      ],
      "correct": 1,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "Shared test data keeps changing and tests fail randomly. What's the fix?",
      "options": ["Delete the tests that keep failing", "Known, repeatable, independent data", "Run the test suite less often", "Ignore the random failures in CI"],
      "correct": 1,
      "explanation": "Use case 3."
    },
    {
      "section": "Integration test strategies",
      "question": "What do integration tests check?",
      "options": ["Connected parts work together", "A single function in isolation", "The UI colours and layout", "Business acceptance of features"],
      "correct": 0,
      "explanation": "Integration tests."
    },
    {
      "section": "Integration test strategies",
      "question": "What should integration tests use?",
      "options": ["No dependencies at all", "Real or realistic ones", "Random data only", "Production customers"],
      "correct": 1,
      "explanation": "Realistic."
    },
    {
      "section": "Integration test strategies",
      "question": "How do you decide what to integration-test first?",
      "options": ["The connections that matter most", "A random selection each sprint", "Only the CSS and layout", "Skip it until the end"],
      "correct": 0,
      "explanation": "Prioritise."
    },
    {
      "section": "API and end-to-end testing",
      "question": "What do API tests do?",
      "options": ["Click through the UI like a user", "Check spelling in responses", "Call the backend directly, incl. errors", "Deploy code to environments"],
      "correct": 2,
      "explanation": "API tests."
    },
    {
      "section": "API and end-to-end testing",
      "question": "What do end-to-end tests do?",
      "options": ["Test one function in isolation", "Use the app like a user, end to end", "Check database indexes only", "Lint the source code"],
      "correct": 1,
      "explanation": "E2E."
    },
    {
      "section": "API and end-to-end testing",
      "question": "'Register, order, pay and receive confirmation' is which kind of test?",
      "options": [
        "Unit",
        "Smoke only",
        "Linting",
        "End-to-end"
      ],
      "correct": 3,
      "explanation": "E2E example."
    },
    {
      "section": "API and end-to-end testing",
      "question": "Should API tests include error cases?",
      "options": [
        "No",
        "Only happy paths",
        "Yes",
        "Only on Fridays"
      ],
      "correct": 2,
      "explanation": "Error cases."
    },
    {
      "section": "API and end-to-end testing",
      "question": "Which test type is usually slower: API tests or end-to-end tests?",
      "options": [
        "API tests",
        "They're always identical",
        "End-to-end tests",
        "Neither runs"
      ],
      "correct": 2,
      "explanation": "Speed."
    },
    {
      "section": "Test data and regression",
      "question": "What qualities should test data have?",
      "options": ["Known, repeatable, independent", "Random and shared between tests", "Copied from production customers", "Different on every run"],
      "correct": 0,
      "explanation": "Test data."
    },
    {
      "section": "Test data and regression",
      "question": "What is regression testing?",
      "options": ["Testing new features, and nothing else", "Re-running old tests after changes", "Testing performance under load", "Reviewing the documentation"],
      "correct": 1,
      "explanation": "Regression."
    },
    {
      "section": "Test data and regression",
      "question": "A fix for one bug breaks the login page. Which testing would catch it?",
      "options": [
        "Load testing",
        "UAT only",
        "Regression testing",
        "Spelling checks"
      ],
      "correct": 2,
      "explanation": "Regression."
    },
    {
      "section": "Test data and regression",
      "question": "Two tests share the same customer record and change it. What's the risk?",
      "options": ["The tests run faster", "There's no real risk", "They interfere and fail randomly", "Coverage improves overall"],
      "correct": 2,
      "explanation": "Independence."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "What does test coverage measure?",
      "options": ["How much code/requirements tests exercise", "How fast the test suite runs", "How many testers are on the team", "How severe the open bugs are"],
      "correct": 0,
      "explanation": "Coverage."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "Does high coverage guarantee good tests?",
      "options": [
        "Yes, always",
        "Only above 90%",
        "Only for APIs",
        "No"
      ],
      "correct": 3,
      "explanation": "Coverage limits."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "What is severity?",
      "options": [
        "How soon it must be fixed",
        "How much damage a defect does",
        "Who found it",
        "When it was found"
      ],
      "correct": 1,
      "explanation": "Severity."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "What is priority?",
      "options": [
        "How much damage it does",
        "Who reported it",
        "How soon a defect must be fixed",
        "Its colour"
      ],
      "correct": 2,
      "explanation": "Priority."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "A typo on the home page: which combination does the lesson give?",
      "options": [
        "Low severity, high priority",
        "High severity, low priority",
        "Both high",
        "Both low"
      ],
      "correct": 0,
      "explanation": "Example."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "A crash in a rarely used admin report: likely?",
      "options": [
        "Low severity, high priority",
        "Neither",
        "Both low always",
        "High severity, lower priority"
      ],
      "correct": 3,
      "explanation": "Example."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "Payments fail for all customers. Likely?",
      "options": [
        "High severity, high priority",
        "Low severity, low priority",
        "Low severity, high priority",
        "Not a defect"
      ],
      "correct": 0,
      "explanation": "Critical."
    },
    {
      "section": "Automation and CI/CD",
      "question": "When are automated tests most valuable?",
      "options": ["When run once a year", "When they're never run", "Only before audits", "On every change, in CI/CD"],
      "correct": 3,
      "explanation": "CI."
    },
    {
      "section": "Automation and CI/CD",
      "question": "What does running tests in CI catch?",
      "options": [
        "Problems before merging or releasing",
        "Problems after customers complain",
        "Nothing",
        "Only typos"
      ],
      "correct": 0,
      "explanation": "Early."
    },
    {
      "section": "The testing layers",
      "question": "Which layer checks existing functionality still works after a change?",
      "options": [
        "Smoke",
        "UAT",
        "Unit",
        "Regression"
      ],
      "correct": 3,
      "explanation": "Regression."
    },
    {
      "section": "The testing layers",
      "question": "Which layer checks critical functionality right after deployment?",
      "options": [
        "Smoke",
        "Regression",
        "Unit",
        "System"
      ],
      "correct": 0,
      "explanation": "Smoke."
    },
    {
      "section": "The testing layers",
      "question": "Which layer checks business and user expectations?",
      "options": [
        "UAT",
        "Unit",
        "Smoke",
        "Integration"
      ],
      "correct": 0,
      "explanation": "UAT."
    },
    {
      "section": "The testing layers",
      "question": "Which layer tests a complete user journey?",
      "options": [
        "End-to-end",
        "Unit",
        "Integration",
        "Smoke"
      ],
      "correct": 0,
      "explanation": "E2E."
    },
    {
      "section": "The testing layers",
      "question": "Which layer tests individual functions?",
      "options": [
        "System",
        "Unit",
        "UAT",
        "Regression"
      ],
      "correct": 1,
      "explanation": "Unit."
    },
    {
      "section": "The testing layers",
      "question": "Does passing all technical tests mean the application satisfies business requirements?",
      "options": [
        "Not automatically",
        "Yes, always",
        "Only with 100% coverage",
        "Only for small apps"
      ],
      "correct": 0,
      "explanation": "Course point."
    },
    {
      "section": "The testing layers",
      "question": "How many testing layers does the lesson list?",
      "options": [
        "Seven",
        "Three",
        "Ten",
        "Four"
      ],
      "correct": 0,
      "explanation": "Seven layers."
    },
    {
      "section": "The testing layers",
      "question": "Integration vs system testing: which covers the complete application?",
      "options": [
        "System",
        "Integration",
        "Both",
        "Neither"
      ],
      "correct": 0,
      "explanation": "Distinction."
    },
    {
      "section": "Practical: an automated integration suite",
      "question": "Which scenarios must the integration suite cover?",
      "options": ["Only successful ones", "Only UI ones", "None in particular", "Success and failure ones"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: an automated integration suite",
      "question": "Where should the suite run?",
      "options": [
        "Only on one laptop",
        "Nowhere",
        "In production only",
        "In a CI pipeline"
      ],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "Severity vs priority: which is decided by the business impact of fixing soon?",
      "options": [
        "Severity",
        "Priority",
        "Both",
        "Neither"
      ],
      "correct": 1,
      "explanation": "Priority."
    },
    {
      "section": "API and end-to-end testing",
      "question": "Which test would you write to check the API returns 400 for a missing field?",
      "options": [
        "An API test",
        "A smoke test only",
        "A spelling test",
        "A load test"
      ],
      "correct": 0,
      "explanation": "API negative test."
    },
    {
      "section": "Test data and regression",
      "question": "Where should test data never come from without safeguards?",
      "options": [
        "Generated fixtures",
        "Known seed data",
        "Real customer data",
        "Factories"
      ],
      "correct": 2,
      "explanation": "Privacy."
    },
    {
      "section": "Automation and CI/CD",
      "question": "A pull request breaks a test, and CI blocks the merge. What did CI do?",
      "options": ["Caused the bug", "Deployed to production", "Nothing at all", "Caught it before merge"],
      "correct": 3,
      "explanation": "Gate."
    },
    {
      "section": "Integration test strategies",
      "question": "An integration test checks the order service against a real test database. What is it testing?",
      "options": ["A single function's logic", "The service and DB together", "Business acceptance", "The UI font"],
      "correct": 1,
      "explanation": "Integration."
    },
    {
      "section": "The testing layers",
      "question": "Which layer would you run right after deploying to production?",
      "options": [
        "UAT",
        "Unit",
        "Smoke",
        "Regression only"
      ],
      "correct": 2,
      "explanation": "Post-deploy."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "Coverage shows 95%, yet a major bug ships. Why is this possible?",
      "options": ["Coverage is always 100% accurate", "The bug doesn't really exist", "Good tests prevent every bug", "It measures execution, not checks"],
      "correct": 3,
      "explanation": "Coverage limits."
    },
    {
      "section": "API and end-to-end testing",
      "question": "Which tests most closely mimic real user behaviour?",
      "options": [
        "End-to-end tests",
        "Unit tests",
        "API tests",
        "Linting"
      ],
      "correct": 0,
      "explanation": "User journeys."
    },
    {
      "section": "Test data and regression",
      "question": "When should the regression suite run?",
      "options": ["Once a year, before audits", "Never, once features ship", "Only after production outages", "After changes, ideally in CI"],
      "correct": 3,
      "explanation": "Regression timing."
    },
    {
      "section": "Integration test strategies",
      "question": "Which connection deserves integration tests first in a booking app?",
      "options": ["Booking service to payment service", "The page footer to the header", "The logo to the favicon", "Code comments to the code"],
      "correct": 0,
      "explanation": "Priority."
    },
    {
      "section": "Automation and CI/CD",
      "question": "Automated tests that only run when someone remembers lose most of their value. What fixes that?",
      "options": ["Running them once a year", "Deleting the old ones", "Running them by hand in production", "Running them automatically in CI/CD"],
      "correct": 3,
      "explanation": "Automation."
    },
    {
      "section": "Integration test strategies",
      "question": "Why use realistic dependencies in integration tests rather than mocking everything?",
      "options": ["Mocks aren't allowed in tests", "It makes tests slower on purpose", "To catch real mismatches", "There's no real reason"],
      "correct": 2,
      "explanation": "Realism."
    },
    {
      "section": "The testing layers",
      "question": "Which two layers both involve the whole system but differ in who judges success?",
      "options": [
        "Unit and smoke",
        "Integration and unit",
        "Regression and linting",
        "System testing and UAT"
      ],
      "correct": 3,
      "explanation": "System vs UAT."
    },
    {
      "section": "Why should you know this?",
      "question": "A regression suite catches a bug before release. What's the benefit?",
      "options": ["It slows the release forever", "A customer doesn't find it later", "Nothing in particular", "It removes the feature"],
      "correct": 1,
      "explanation": "Use case 2."
    },
    {
      "section": "Coverage, severity and priority",
      "question": "Who usually decides priority?",
      "options": ["Only the tester who found it", "The team, with business input", "Only the developer assigned", "Whoever logged it first"],
      "correct": 1,
      "explanation": "Priority decision."
    },
    {
      "section": "API and end-to-end testing",
      "question": "API tests vs end-to-end: which skips the user interface?",
      "options": [
        "End-to-end tests",
        "Both",
        "Neither",
        "API tests"
      ],
      "correct": 3,
      "explanation": "API layer."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"What does this test run tell you?","options":["The parts work, but not together; test the joins","The unit tests are wrong and must be rewritten","Billing has a bug that unit tests should catch","Staging is broken, since all unit tests passed"],"correct":0,"explanation":"Unit tests prove the parts work; integration tests prove they work together. Here two services disagree on a date format, as in use case 1.","code":"Unit tests\n  order-service      48 passed, 0 failed\n  billing-service    36 passed, 0 failed\nCheckout in staging\n  order-service sends   \"date\": \"04/03/2026\"\n  billing-service wants \"date\": \"2026-03-04\"\n  result: checkout fails with 400 Bad Request"},
    {"section":"Why should you know this?","question":"What is the most likely cause of this pattern?","options":["The profile code changes between nightly runs","The CI server is too slow to run the tests","Shared test data is being changed by other tests","The test should be deleted as unreliable"],"correct":2,"explanation":"Use case 3: shared test data keeps changing and makes tests fail randomly. Other tests write to the shared record C-1, so this one sees whatever they left.","code":"Nightly integration runs, same code each night\n  Mon  test_update_profile   PASS\n  Tue  test_update_profile   FAIL  expected name \"Ana\", got \"Bo\"\n  Wed  test_update_profile   PASS\n  Thu  test_update_profile   FAIL  expected name \"Ana\", got \"Cy\"\nAll tests use the shared customer record C-1"},
    {"section":"Why should you know this?","question":"Which statement is false, according to the lesson?","options":["Unit tests alone can't prove the parts work together","All unit tests passing proves checkout works end to end","A regression suite can catch a bug before release","Badly managed shared test data causes random failures"],"correct":1,"explanation":"Unit tests prove the parts work; integration and end-to-end tests prove they work together. Checkout can fail even when every unit test passes."},
    {"section":"Why should you know this?","question":"Which outcome does the lesson give as the value of a regression suite?","options":["It lets the team skip unit tests","It makes the release ship faster","It proves business users accept the release","It finds a bug before a customer does"],"correct":3,"explanation":"Use case 2: a regression suite catches a bug before release instead of a customer catching it after."},
    {"section":"Integration test strategies","question":"Which of these is an integration test?","options":["A","B","C","D"],"correct":1,"explanation":"Integration tests check that connected components work together, such as an API and its database. A is a unit test, C is UAT and D is a smoke test.","code":"A) calculateTotal([10, 20]) returns 30\nB) The order API saves an order, then the order is\n   read back from the real test database\nC) A business user confirms the invoice layout\nD) The home page loads after the deployment"},
    {"section":"Integration test strategies","question":"The team can integration-test only two connections this sprint. Which two should they pick?","options":["1 and 2, as they matter most to the business","3 and 4, as they are quickest to test","1 and 3, one backend and one frontend","2 and 4, as both involve outside data"],"correct":0,"explanation":"The lesson says to decide which connections matter most and test those first. Losing bookings or payments is far worse than a broken link or a late report.","code":"Connection                          if it breaks...\n1  booking API -> database          no bookings can be saved\n2  booking API -> payment provider  no one can pay\n3  footer -> \"about us\" page        link shows a 404\n4  admin page -> CSV export         monthly report is late"},
    {"section":"Integration test strategies","question":"What is the weakness of this \"integration\" test?","options":["A 201 is the wrong status for a created order","It needs to run in production to be meaningful","It should check the user interface as well","Every dependency is faked, so nothing real connects"],"correct":3,"explanation":"Integration tests should use real or realistic dependencies. Faking both the database and the provider leaves no real connection under test.","code":"Test: order API saves an order\n  Database:          replaced by a fake that stores nothing\n  Payment provider:  replaced by a fake that says \"ok\"\n  Step: POST /orders with a valid body\n  Expect: 201 Created\n  Result: PASS"},
    {"section":"Integration test strategies","question":"Which of these does an integration test check?","options":["One function's output for one input","That connected components work together","That the business accepts the feature","That critical features work after a deploy"],"correct":1,"explanation":"Integration tests check that connected components, such as an API and its database, work together. The others are unit, UAT and smoke testing."},
    {"section":"Integration test strategies","question":"Why does the lesson recommend real or realistic dependencies for integration tests?","options":["Fakes can hide the mismatches between components","Mocks can't be used anywhere in a test suite","Real dependencies make the tests run faster","Realistic dependencies remove the need for unit tests"],"correct":0,"explanation":"Integration tests exist to prove components work together. A fake behaves however you tell it, so it can hide a mismatch that the real dependency would reveal."},
    {"section":"API and end-to-end testing","question":"What kind of test is this?","options":["An end-to-end test of a user journey","A smoke test run after a deployment","An API test of an error case","A unit test of a single function"],"correct":2,"explanation":"API tests send requests directly to the backend and check the responses, including error cases like this missing field.","code":"Test: create booking without a date\n  POST /bookings\n  { \"customerId\": \"C-5\" }\n  Expect status: 400\n  Expect body:   { \"error\": \"date is required\" }\n  Result: PASS"},
    {"section":"API and end-to-end testing","question":"What kind of test is this?","options":["An API test of the orders endpoint","An end-to-end test of a user journey","An integration test of two services","A regression test of a single fix"],"correct":1,"explanation":"End-to-end tests drive the application like a user across the whole system, such as \"register, order, pay and receive confirmation\".","code":"1. Open the site and click \"Register\"\n2. Fill in the form and submit\n3. Add a service to the basket and check out\n4. Pay with the test card\n5. Check that the confirmation page and email arrive"},
    {"section":"API and end-to-end testing","question":"What is missing from this API test plan?","options":["Tests that go through the user interface","Tests of a single function in isolation","Smoke tests that run after deployment","Error cases, such as invalid input or no token"],"correct":3,"explanation":"API tests check responses, including error cases. Every test here is a success case, so invalid input or a missing token is never checked.","code":"API tests for POST /bookings\n  1. valid booking           -> expect 201\n  2. valid booking, Monday   -> expect 201\n  3. valid booking, Friday   -> expect 201\n  4. valid booking, 2 people -> expect 201"},
    {"section":"API and end-to-end testing","question":"Which test best covers \"a customer can register, order, pay and get a confirmation\"?","options":["An API test that posts an order directly","A unit test of the price calculation","An end-to-end test that drives the app as a user","A smoke test that checks the home page loads"],"correct":2,"explanation":"End-to-end tests drive the application like a user, across the whole system, which is exactly a full journey like this."},
    {"section":"API and end-to-end testing","question":"What is the key difference between an API test and an end-to-end test?","options":["API tests call the backend directly","API tests can't check error cases","End-to-end tests skip the database","End-to-end tests check one function"],"correct":0,"explanation":"API tests send requests directly to the backend; end-to-end tests drive the application like a user across the whole system."},
    {"section":"API and end-to-end testing","question":"Which statement about these two tests is true?","options":["Both are API tests of the same endpoint","Both are end-to-end tests of the same journey","Test 1 is end-to-end; Test 2 is an API test","Test 1 is an API test; Test 2 is end-to-end"],"correct":3,"explanation":"Test 1 sends a request directly to the backend (API test). Test 2 drives the application like a user (end-to-end).","code":"Test 1: PUT /customers/7 with an empty email\n        expect 400 \"email is required\"\nTest 2: log in as a customer, open My Details,\n        clear the email, press Save,\n        expect the message \"Email is required\""},
    {"section":"Test data and regression","question":"Which test-data rule does this setup break?","options":["Test data should be copied from production","Test data should be known, repeatable, independent","Tests should never use a database at all","Each test must run in its own environment"],"correct":1,"explanation":"The data is unknown (whatever is there today) and tests change data that other tests depend on, so it is neither known, repeatable nor independent.","code":"Setup, once before all tests\n  use whatever customers are in the test DB today\ntest A: change customer #1's email\ntest B: expects customer #1's original email\ntest C: deletes customer #2\ntest D: expects 2 customers in the list"},
    {"section":"Test data and regression","question":"Which change best fixes the flaky tests above it?","options":["Give each test its own known customer record","Run the tests in a fixed order every time","Retry each test up to three times","Turn off the test that deletes the customer"],"correct":0,"explanation":"Test data should be independent between tests. Giving each test its own known record means no test depends on what another did.","code":"Integration tests, run in a random order each time\n  test_rename_customer   uses customer C-1, changes name\n  test_show_customer     uses customer C-1, expects \"Ana\"\n  test_delete_customer   uses customer C-1, deletes it\nResult over 10 runs: 6 passed, 4 failed\nWhich test fails changes with the run order"},
    {"section":"Test data and regression","question":"A fix is made to the discount code. What should happen next, and why?","options":["Release now, because the new test passes","Run UAT only, because the change is small","Re-run the existing tests to catch regressions","Write new tests for every other feature first"],"correct":2,"explanation":"Regression testing re-runs existing tests after a change to make sure previous functionality still works. Only the new test has run so far.","code":"Release 3.4 change log\n  - fixed rounding on 10% discount codes\nTests run so far\n  - added test: 10% discount rounds correctly  PASS\nExisting test suite: not run\nPlanned release: today"},
    {"section":"Test data and regression","question":"What does this regression run show?","options":["The tax rule change has no effect at all","The change broke behaviour that used to work","The two failing tests must be deleted","It proves the tax rule itself is correct"],"correct":1,"explanation":"Regression testing re-runs existing tests after changes. Two tests for previously working behaviour now fail, so the change broke something.","code":"Change: updated tax rule for business customers\nRegression suite (412 existing tests)\n  410 passed\n  2 failed:\n    personal customer invoice total\n    refund for personal customer"},
    {"section":"Test data and regression","question":"What does \"repeatable\" test data mean?","options":["Data that is copied from yesterday's run","Every test shares one data set for speed","The data changes randomly on each run","Running a test twice gives the same start state"],"correct":3,"explanation":"Test data should be known, repeatable and independent. Repeatable means each run starts from the same data, so results don't drift."},
    {"section":"Test data and regression","question":"Why re-run the existing tests after even a small change?","options":["To test the new change for the first time","To check the system copes with heavy load","To check earlier functionality still works","To have business users accept the release"],"correct":2,"explanation":"Regression testing re-runs existing tests after changes to make sure previous functionality still works."},
    {"section":"Coverage, severity and priority","question":"What is wrong with this test, despite 100% line coverage?","options":["It runs the code but never checks the result","100% coverage proves the result is right","The function is never executed by the test","Coverage can't be measured on one function"],"correct":0,"explanation":"Coverage measures how much code tests exercise; it doesn't guarantee good tests. This test runs every line but asserts nothing.","code":"Function under test\n  applyDiscount(price, pct) = price - price * pct / 100\n\nTest \"applyDiscount works\"\n  step:  call applyDiscount(200, 10)\n  check: (none, the result is never compared)\n\nCoverage: applyDiscount, 100% of lines executed"},
    {"section":"Coverage, severity and priority","question":"How should this defect be rated?","options":["High severity, high priority","High severity, low priority","Low severity, low priority","Low severity, high priority"],"correct":3,"explanation":"Severity is damage done; priority is how soon it must be fixed. A typo does little damage but must be fixed before tomorrow's demo.","code":"DEF-207\n  Title:     Company name misspelled in home page banner\n  Impact:    no data loss, all features work\n  Context:   investor demo on the home page tomorrow\n  Severity:  ?\n  Priority:  ?"},
    {"section":"Coverage, severity and priority","question":"How should this defect be rated?","options":["Low severity, low priority","High severity, lower priority","Low severity, high priority","High severity, high priority"],"correct":1,"explanation":"Data loss is high severity, but the export runs rarely and not for eleven months, so the fix can wait: lower priority.","code":"DEF-219\n  Title:    Archive export loses data for records before 2009\n  Impact:   the affected records are corrupted in the file\n  Usage:    one admin runs this export about once a year\n  Next run: in eleven months\n  Severity: ?   Priority: ?"},
    {"section":"Coverage, severity and priority","question":"Which statement about this report is right?","options":["High coverage didn't stop a high-severity defect","91% coverage proves there are no serious defects","Requirement coverage can't be measured at all","A high-severity defect means coverage is low"],"correct":0,"explanation":"Coverage measures how much code or how many requirements tests exercise; high coverage doesn't guarantee good tests or the absence of serious defects.","code":"Coverage report\n  requirements covered by at least one test   46 of 50\n  lines of code executed by tests             91%\nOpen defects\n  DEF-301 checkout fails for gift cards   severity: high"},
    {"section":"Coverage, severity and priority","question":"Which pairing of definitions is correct?","options":["Severity: how soon it must be fixed","Priority: how much damage a defect does","Severity: damage done; priority: how soon","Severity and priority always match"],"correct":2,"explanation":"Severity is how much damage a defect does; priority is how soon it must be fixed. They can differ, as the lesson's typo example shows."},
    {"section":"Coverage, severity and priority","question":"Which statement about test coverage is false?","options":["It can be measured over code or requirements","High coverage guarantees good tests","It measures how much tests exercise","Low coverage leaves parts untested"],"correct":1,"explanation":"The lesson says high coverage doesn't guarantee good tests: a test can run code without checking anything useful."},
    {"section":"Automation and CI/CD","question":"What is the main weakness of this process?","options":["The suite is too big to be useful","Tests should be run only before releases","A tester should not run automated tests","The suite doesn't run on every change in CI"],"correct":3,"explanation":"Automated tests are most valuable when they run on every change in a CI/CD pipeline, so problems are caught before merging rather than days later.","code":"Team process\n  - automated suite: 640 tests\n  - developers merge to main whenever ready\n  - a tester runs the suite by hand on Fridays\nLast month\n  - 3 bugs merged on Monday, found on Friday"},
    {"section":"Automation and CI/CD","question":"What happens next in this pipeline?","options":["The PR merges, then the failures are fixed","The failing tests are skipped for this PR","The merge is blocked until the tests pass","The PR is released to production at once"],"correct":2,"explanation":"Running tests on every change in CI/CD catches problems before merging or releasing, so failing tests stop this PR from merging.","code":"Pull request #418  \"Add gift card payments\"\n  build                   passed\n  unit tests              passed\n  integration tests       FAILED (2 of 85)\n  merge to main           ..."},
    {"section":"Automation and CI/CD","question":"When does the lesson say automated tests are most valuable?","options":["When they run on every change in CI/CD","When they run once before each yearly audit","When a tester remembers to run them by hand","When they run only after a production outage"],"correct":0,"explanation":"Automated tests are most valuable when they run on every change in a CI/CD pipeline, so problems are caught before merging or releasing."},
    {"section":"Automation and CI/CD","question":"Which pipeline order catches problems before release?","options":["Option 1","Option 2","Option 3","Option 4"],"correct":1,"explanation":"Tests should run on every change before merging or releasing, so a failure stops the change before it reaches production.","code":"Option 1: merge -> deploy to production -> run tests\nOption 2: run tests -> merge -> deploy to production\nOption 3: deploy to production -> merge -> run tests\nOption 4: merge -> deploy -> ask users for bug reports\n(in each option, a failing step stops the steps after it)"},
    {"section":"Automation and CI/CD","question":"Why do automated tests that run in CI beat tests that only run by hand before a release?","options":["They never need to be maintained","Problems are caught on each change, early","They replace the need for any UAT","They make high coverage unnecessary"],"correct":1,"explanation":"In a CI/CD pipeline, tests run on every change, so problems are caught before merging or releasing instead of piling up until release day."},
    {"section":"The testing layers","question":"Which testing layer is this run?","options":["Smoke","Regression","End-to-end","System"],"correct":0,"explanation":"Smoke testing checks critical functionality works after deployment. It is short and run straight after the release.","code":"Release 5.2, production, 09:05\n  Step 1: open the home page             OK\n  Step 2: log in with a test account     OK\n  Step 3: open the bookings page         OK\n  Run right after deployment, takes 3 minutes"},
    {"section":"The testing layers","question":"Match each test to its layer, in order 1, 2, 3.","options":["Integration, system, UAT","Unit, system, smoke","Unit, integration, UAT","Unit, integration, regression"],"correct":2,"explanation":"Unit tests check individual functions; integration tests check connected components; UAT checks business and user expectations.","code":"Test 1\n   calculateTax(100) gives 20\nTest 2\n   the order API writes to the real test database\nTest 3\n   the business owner confirms the invoice meets\n   the agreed requirements"},
    {"section":"The testing layers","question":"What does this release summary show?","options":["The release is ready, since all technical tests pass","Passing technical tests didn't meet the business need","The UAT feedback must be wrong, as tests passed","The technical tests need to be run once more"],"correct":1,"explanation":"Passing all technical tests doesn't automatically mean the application satisfies business requirements; UAT found a gap.","code":"Release 2.0 summary\n  unit          612 passed\n  integration    98 passed\n  system         40 passed\n  end-to-end     12 passed\n  UAT: business says reports don't show VAT, a\n       requirement since day one"},
    {"section":"The testing layers","question":"Which layer tests the complete application as a whole, rather than a user journey?","options":["Integration","End-to-end","Unit","System"],"correct":3,"explanation":"The lesson's layers: system tests the complete application; end-to-end tests a complete user journey; integration tests connected components."},
    {"section":"The testing layers","question":"Which layer pairing is described wrongly?","options":["Unit: individual functions","Regression: old features still work after a change","Smoke: business and user expectations","Integration: connected components"],"correct":2,"explanation":"Smoke checks critical functionality after deployment. Business and user expectations are UAT."},
    {"section":"The testing layers","question":"A team checks that the login still works after changing the checkout code. Which layer is that?","options":["Regression","Smoke","UAT","Unit"],"correct":0,"explanation":"Regression testing checks existing functionality still works after a change. Smoke is run after deployment; UAT checks business expectations."},
    {"section":"Practical: an automated integration suite","question":"What does this suite still need to meet the practical's brief?","options":["More success scenarios and a faster laptop","A unit test for every function it touches","A manual UAT sign-off for each test case","Failure scenarios, and running it in a CI pipeline"],"correct":3,"explanation":"The practical asks for an automated integration suite covering both successful and unsuccessful scenarios, run in a CI pipeline. This one has only successes and runs on a laptop.","code":"Integration suite v1\n  create booking, valid data           -> 201\n  read booking                          -> 200\n  cancel booking                        -> 200\n  list bookings for a customer          -> 200\nRun by: a developer, on their laptop"},
    {"section":"Practical: an automated integration suite","question":"Which suite description fully meets the practical?","options":["Automated, success cases only, run by hand","Automated, success and failure cases, run in CI","Manual, success and failure cases, run weekly","Automated, failure cases only, run on a laptop"],"correct":1,"explanation":"The practical asks for an automated integration suite that covers both successful and unsuccessful scenarios and runs in a CI pipeline."},
  ] as SeedQuestion[]).map(retireAt([10,11,17,22,24,31,33,34,36,37,38,44,45,48,49])),
};
