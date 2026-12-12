import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "software-testing-fundamentals",
  "idPrefix": "sdlc.testing",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "What is the point of testing?",
      "options": ["Making the code longer and safer", "Slowing down risky releases", "Finding out if it works before users do", "Replacing the need for requirements"],
      "correct": 2,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A form accepts a negative quantity. Which kind of test was missing?",
      "options": ["A boundary or negative test", "A load test at peak", "A visual design test", "A smoke test after deploy"],
      "correct": 0,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "Why does a structured bug report get fixed faster than a vague one?",
      "options": ["It's longer, so it looks more serious", "It's written in capitals to stand out", "It's emailed straight to the developer", "The developer can reproduce it without asking"],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "Quality assurance versus quality control",
      "question": "What is quality assurance about?",
      "options": ["Process: preventing defects in how we work", "Product: finding defects by checking it", "Writing marketing copy for releases", "Deploying code to each environment"],
      "correct": 0,
      "explanation": "QA."
    },
    {
      "section": "Quality assurance versus quality control",
      "question": "What is quality control about?",
      "options": ["Product: finding defects by checking it", "Process: preventing defects in how we work", "Hiring testers for the team", "Writing the requirements"],
      "correct": 0,
      "explanation": "QC."
    },
    {
      "section": "Quality assurance versus quality control",
      "question": "Introducing code reviews for every change is an example of what?",
      "options": [
        "Quality assurance",
        "Quality control",
        "Neither",
        "Deployment"
      ],
      "correct": 0,
      "explanation": "Process."
    },
    {
      "section": "Quality assurance versus quality control",
      "question": "Running test cases against a build is an example of what?",
      "options": [
        "Quality assurance",
        "Neither",
        "Quality control",
        "Discovery"
      ],
      "correct": 2,
      "explanation": "Checking."
    },
    {
      "section": "Manual and automated testing",
      "question": "What is manual testing good for?",
      "options": [
        "Exploration and usability",
        "Running thousands of checks quickly",
        "Regression on every commit",
        "Load testing"
      ],
      "correct": 0,
      "explanation": "Manual."
    },
    {
      "section": "Manual and automated testing",
      "question": "What is automated testing good for?",
      "options": ["Judging look and feel", "Exploratory testing", "Fast, repeatable checks", "Usability opinions"],
      "correct": 2,
      "explanation": "Automated."
    },
    {
      "section": "Manual and automated testing",
      "question": "A team only tests manually and keeps reintroducing old bugs. What would help?",
      "options": ["More planning meetings", "More manual test cases", "Longer test documents", "Automated regression tests"],
      "correct": 3,
      "explanation": "Use case 3."
    },
    {
      "section": "Levels of testing",
      "question": "Which level tests individual functions?",
      "options": [
        "System testing",
        "Unit testing",
        "Acceptance testing",
        "Integration testing"
      ],
      "correct": 1,
      "explanation": "Unit."
    },
    {
      "section": "Levels of testing",
      "question": "Which level tests connected components?",
      "options": [
        "Unit testing",
        "Acceptance testing",
        "Integration testing",
        "Smoke testing"
      ],
      "correct": 2,
      "explanation": "Integration."
    },
    {
      "section": "Levels of testing",
      "question": "Which level tests the complete application?",
      "options": [
        "Unit testing",
        "Integration testing",
        "System testing",
        "Code review"
      ],
      "correct": 2,
      "explanation": "System."
    },
    {
      "section": "Levels of testing",
      "question": "Which level checks business and user expectations?",
      "options": [
        "Unit testing",
        "Integration testing",
        "Acceptance testing",
        "Linting"
      ],
      "correct": 2,
      "explanation": "Acceptance."
    },
    {
      "section": "Levels of testing",
      "question": "'Does the discount calculation work?' is which level?",
      "options": [
        "Unit",
        "System",
        "Acceptance",
        "Integration"
      ],
      "correct": 0,
      "explanation": "Example."
    },
    {
      "section": "Levels of testing",
      "question": "'Does the order service talk to the payment service?' is which level?",
      "options": [
        "Unit",
        "Acceptance",
        "Integration",
        "Smoke"
      ],
      "correct": 2,
      "explanation": "Example."
    },
    {
      "section": "Levels of testing",
      "question": "'Can the whole ordering workflow be completed?' is which level?",
      "options": [
        "Unit",
        "Integration",
        "Acceptance",
        "System"
      ],
      "correct": 3,
      "explanation": "Example."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "What is a positive test?",
      "options": ["A test with invalid inputs", "A test that always passes", "A test of the UI colours", "Valid inputs; expects success"],
      "correct": 3,
      "explanation": "Positive."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "What is a negative test?",
      "options": ["A test that's meant to fail every time", "A test with valid inputs only", "Invalid inputs; expects a safe, clear failure", "A test that's been deleted"],
      "correct": 2,
      "explanation": "Negative."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "What are edge cases and boundary conditions?",
      "options": ["Tests in the middle of each range", "Tests of fonts and layout", "Random tests across the app", "Tests at the limits: 0, max, max + 1"],
      "correct": 3,
      "explanation": "Boundaries."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "Quantity must be 1 to 10. Which values are boundary tests?",
      "options": [
        "0, 1, 10 and 11",
        "5 only",
        "3 and 7",
        "100 only"
      ],
      "correct": 0,
      "explanation": "Boundaries."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "Entering letters in a phone number field is which kind of test?",
      "options": [
        "Negative",
        "Positive",
        "Load",
        "Smoke"
      ],
      "correct": 0,
      "explanation": "Invalid input."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "Booking a valid appointment for next week is which kind of test?",
      "options": [
        "Negative",
        "Positive",
        "Boundary only",
        "Security"
      ],
      "correct": 1,
      "explanation": "Valid input."
    },
    {
      "section": "Expected versus actual results",
      "question": "When should the expected result be written?",
      "options": [
        "After seeing the result",
        "Never",
        "Only if it fails",
        "Before the test is run"
      ],
      "correct": 3,
      "explanation": "Expected first."
    },
    {
      "section": "Expected versus actual results",
      "question": "When does a test pass?",
      "options": ["When it runs without crashing", "When the tester is happy", "When actual matches expected", "Always, by definition"],
      "correct": 2,
      "explanation": "Pass."
    },
    {
      "section": "Expected versus actual results",
      "question": "Actual result differs from expected. What could it be?",
      "options": ["Always a mistake by the tester", "A defect, or an unclear requirement", "Always fine — it's expected", "A deployment problem, always"],
      "correct": 1,
      "explanation": "Mismatch."
    },
    {
      "section": "Writing a defect report",
      "question": "What should a defect title be?",
      "options": [
        "Short and specific",
        "Long and vague",
        "All capitals",
        "Empty"
      ],
      "correct": 0,
      "explanation": "Title."
    },
    {
      "section": "Writing a defect report",
      "question": "Which item lets a developer recreate the bug?",
      "options": [
        "The tester's opinion",
        "The weather",
        "Steps to reproduce",
        "The project logo"
      ],
      "correct": 2,
      "explanation": "Steps."
    },
    {
      "section": "Writing a defect report",
      "question": "Which items should every defect report contain?",
      "options": ["Only a screenshot of the error message on screen", "Title, steps, expected, actual, environment, evidence, severity", "Only a short description saying that \"it's broken\"", "Only the tester's name and the date it was found"],
      "correct": 1,
      "explanation": "Contents."
    },
    {
      "section": "Writing a defect report",
      "question": "Why include the environment and version?",
      "options": ["It's just there for decoration", "It's rarely relevant to the fix", "It may only occur in one env or build", "It helps rank the defect's priority"],
      "correct": 2,
      "explanation": "Context."
    },
    {
      "section": "Writing a defect report",
      "question": "Which is the best defect title?",
      "options": ["The booking form is broken again", "Bug!!! Urgent!!! Please fix today", "Booking form sometimes errors on submit", "Booking form accepts a negative quantity"],
      "correct": 3,
      "explanation": "Specific."
    },
    {
      "section": "Writing a defect report",
      "question": "Screenshots and logs in a defect report are what?",
      "options": [
        "Severity",
        "Evidence",
        "Steps",
        "Expected result"
      ],
      "correct": 1,
      "explanation": "Evidence."
    },
    {
      "section": "Writing a defect report",
      "question": "What does severity describe?",
      "options": ["When it will be fixed", "Who found it", "Its label colour", "How much damage it does"],
      "correct": 3,
      "explanation": "Severity."
    },
    {
      "section": "Practical: test and report",
      "question": "What do you produce in the testing practical?",
      "options": ["A structured bug report per defect", "A marketing plan for the release", "A database for test results", "A new feature to fix the bugs"],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Manual and automated testing",
      "question": "Which is faster at re-running 500 checks after every change?",
      "options": [
        "Manual testing",
        "Automated testing",
        "Both equal",
        "Neither"
      ],
      "correct": 1,
      "explanation": "Speed."
    },
    {
      "section": "Levels of testing",
      "question": "Which level is usually written by developers alongside the code?",
      "options": [
        "Acceptance tests",
        "UAT",
        "Smoke tests only",
        "Unit tests"
      ],
      "correct": 3,
      "explanation": "Unit."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "Why test one more than the maximum?",
      "options": ["It's chosen at random from the range", "To make the test take longer to run", "To prove just-over values are rejected", "It's never really needed in practice"],
      "correct": 2,
      "explanation": "Boundary."
    },
    {
      "section": "Expected versus actual results",
      "question": "Expected: 'Error: quantity must be at least 1'. Actual: the order is saved. Result?",
      "options": [
        "Pass",
        "Skip",
        "Not applicable",
        "Fail — a defect"
      ],
      "correct": 3,
      "explanation": "Mismatch."
    },
    {
      "section": "Quality assurance versus quality control",
      "question": "Which one aims to prevent defects rather than find them?",
      "options": [
        "Quality assurance",
        "Quality control",
        "Neither",
        "Both equally"
      ],
      "correct": 0,
      "explanation": "Prevention."
    },
    {
      "section": "Writing a defect report",
      "question": "Which detail helps decide how urgently to fix a defect?",
      "options": [
        "The tester's name",
        "The font used",
        "The report's length",
        "Severity"
      ],
      "correct": 3,
      "explanation": "Severity."
    },
    {
      "section": "Levels of testing",
      "question": "Name the four levels of testing in the lesson.",
      "options": ["Smoke, load, chaos and soak", "Unit, integration, system and acceptance", "Alpha, beta, gamma and delta", "Manual, automated, mixed and none"],
      "correct": 1,
      "explanation": "Four levels."
    },
    {
      "section": "Manual and automated testing",
      "question": "Which type of testing best judges whether a screen is confusing?",
      "options": [
        "Automated unit tests",
        "Load tests",
        "Compilers",
        "Manual testing"
      ],
      "correct": 3,
      "explanation": "Usability."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "A test enters exactly the maximum allowed value. Which kind?",
      "options": [
        "Boundary",
        "Negative",
        "Load",
        "Smoke"
      ],
      "correct": 0,
      "explanation": "Edge."
    },
    {
      "section": "Writing a defect report",
      "question": "Steps to reproduce should be what?",
      "options": ["Clear, numbered and complete", "Brief and open to interpretation", "Optional if there's a screenshot", "Written as a narrative story"],
      "correct": 0,
      "explanation": "Clarity."
    },
    {
      "section": "Expected versus actual results",
      "question": "Can a test with no stated expected result pass meaningfully?",
      "options": [
        "Yes, always",
        "Only if it doesn't crash",
        "No",
        "Only manual tests"
      ],
      "correct": 2,
      "explanation": "Expected needed."
    },
    {
      "section": "Levels of testing",
      "question": "Which level is closest to how real users judge the software?",
      "options": [
        "Unit testing",
        "Integration testing",
        "Acceptance testing",
        "Linting"
      ],
      "correct": 2,
      "explanation": "Users."
    },
    {
      "section": "Quality assurance versus quality control",
      "question": "Agreeing coding standards across the team is QA or QC?",
      "options": [
        "QA",
        "QC",
        "Neither",
        "UAT"
      ],
      "correct": 0,
      "explanation": "Process."
    },
    {
      "section": "Practical: test and report",
      "question": "What format do you use for each report in the practical?",
      "options": ["The lesson's structured defect format", "Free text in any format you like", "A short message in the team chat", "A voice note to the developer"],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Positive, negative and edge cases",
      "question": "Leaving a required field empty is which kind of test?",
      "options": [
        "Positive",
        "Load",
        "Performance",
        "Negative"
      ],
      "correct": 3,
      "explanation": "Invalid."
    },
    {
      "section": "Writing a defect report",
      "question": "Which defect report is reproducible?",
      "options": ["\"Login is weird sometimes for some users\"", "Exact steps, test data and environment", "\"Please fix the login page as soon as possible\"", "\"Login broken — see screenshot\""],
      "correct": 1,
      "explanation": "Reproducible."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"This validation rule shipped to production. Which test would have caught the bug?","options":["A boundary/negative test with 0 or a value below it","Another positive test with quantity 8","A test that re-runs quantity 5 and 12 automatically","A test that checks quantity 20 is accepted"],"correct":0,"explanation":"Only mid-range valid values were tested. Testing the boundary (0) and invalid values below it would have shown that negative quantities are accepted.","code":"Rule:   quantity must be between 1 and 20\nTests run before release:\n  quantity 5   -> accepted   (expected: accepted)\n  quantity 12  -> accepted   (expected: accepted)\nBug in production:\n  quantity -3  -> accepted, order total is negative"},
    {"section":"Why should you know this?","question":"Which of these two reports will most likely be fixed faster, and why?","options":["A, because it sounds more urgent","A, because it is shorter to read","B, because it can be reproduced without questions","B, because it is longer and looks more serious"],"correct":2,"explanation":"A good defect report lets someone reproduce the problem without asking you questions; Report B has steps, expected and actual results, environment and evidence.","code":"Report A: \"Checkout is broken, please fix ASAP\"\nReport B: \"Checkout rejects valid UK postcodes\"\n  Steps: 1. add any item  2. enter postcode SW1A 1AA\n         3. click Pay\n  Expected: payment page   Actual: \"Invalid postcode\"\n  Env: staging, v2.4.1     Evidence: screenshot attached"},
    {"section":"Why should you know this?","question":"What is the root problem in this team's history?","options":["Too many automated tests that slow every release","Only manual testing, so old bugs come back unnoticed","The bug reports for BUG-301 had no severity set","The team tests too often, which causes regressions"],"correct":1,"explanation":"Relying only on manual testing lets old bugs be reintroduced. Automated tests are fast, repeatable and good for regression.","code":"Sprint 14: BUG-301 fixed (discount applied twice)\nSprint 16: BUG-301 back again after a refactor\nSprint 18: BUG-301 back again after a library update\nTesting approach: a tester clicks through the main\nflows by hand before each release, when time allows"},
    {"section":"Why should you know this?","question":"According to the lesson, what is testing for?","options":["Proving the code has no defects at all","Replacing the need for code reviews","Checking that the code follows the style guide","Finding out if software works before users do"],"correct":3,"explanation":"Testing is how you find out whether software really works before users do."},
    {"section":"Why should you know this?","question":"Which use case from the lesson does this situation match?","options":["A form that accepts a value outside its limits","A team that keeps reintroducing old bugs","A vague bug report that wastes a developer's time","A test that passed because no result was expected"],"correct":2,"explanation":"The lesson's use case: a vague bug report wastes a developer's afternoon, while a structured one gets fixed in an hour.","code":"Developer's notes, Tuesday\n13:00  Picked up BUG-77 \"search doesn't work\"\n13:30  Asked tester: which search? which page?\n14:45  Still no reply; tried 6 searches, all fine\n16:30  Tester replies: only on mobile, with accents\n17:00  Fixed in 20 minutes"},
    {"section":"Quality assurance versus quality control","question":"Sort these activities. Which ones are quality control?","options":["2, 4 and 5","1, 3 and 5","1, 2 and 3","3, 4 and 5"],"correct":0,"explanation":"Quality control checks the product to find defects (2, 4, 5). Agreeing a DoD and adding code reviews improve the process, which is quality assurance.","code":"1. Agree a team-wide Definition of Done\n2. Run the regression test suite against build 3.2\n3. Add a code review step to every change\n4. Explore the redesigned checkout screen for defects\n5. Run negative tests on the login form"},
    {"section":"Quality assurance versus quality control","question":"Which retrospective action is quality assurance?","options":["a","b","c","d"],"correct":2,"explanation":"Writing test cases before coding changes how the team works to prevent defects, which is quality assurance. The others check the product (quality control).","code":"Retro actions, sprint 22\na. Re-test the five bugs fixed this sprint\nb. Run the full test suite on release 4.0\nc. Write test cases before coding starts, from now on\nd. Check the redesigned report page against its design"},
    {"section":"Quality assurance versus quality control","question":"Which statement about QA and QC is false?","options":["QA is about the process the team follows","QC aims to prevent defects by changing the process","QC is about checking the product itself","QA aims to prevent defects from happening"],"correct":1,"explanation":"QC finds defects by checking the software; preventing defects by building quality into how the team works is QA."},
    {"section":"Quality assurance versus quality control","question":"Releases keep shipping with defects that testers find late. The lead wants fewer defects created in the first place. Which kind of change is that?","options":["A quality assurance change to how the team works","A quality control change, adding more final checks","A quality control change, re-running old tests","Neither, since defects can only be found, not prevented"],"correct":0,"explanation":"Preventing defects by building quality into how the team works is quality assurance; more checking of the product is quality control."},
    {"section":"Manual and automated testing","question":"Which task suits manual testing best?","options":["Task 1","Task 2","Task 3","Task 4"],"correct":1,"explanation":"Manual testing is good for exploration and usability; the repeated checks in 1, 3 and 4 suit automation.","code":"Testing backlog for release 5.1\n1. Re-check 400 price rules after every commit\n2. Judge whether the redesigned onboarding is easy to follow\n3. Re-run the login checks on every build\n4. Confirm last month's 30 bug fixes stay fixed"},
    {"section":"Manual and automated testing","question":"What kind of testing does this script represent?","options":["Manual testing, since a person wrote it","Automated testing, scripted and repeatable","Exploratory testing of the discount screen","Acceptance testing by business users"],"correct":1,"explanation":"Scripted checks run by machine are automated testing; they are fast, repeatable and good for regression.","code":"// runs on every commit in the pipeline\ntest(\"discount of 10% on 200 gives 180\", () => {\n  expect(applyDiscount(200, 10)).toBe(180);\n});\ntest(\"discount of 0% leaves the price as it is\", () => {\n  expect(applyDiscount(200, 0)).toBe(200);\n});"},
    {"section":"Manual and automated testing","question":"Which statement about manual and automated testing is false?","options":["Manual testing is a person following steps and judging results","Automated testing runs scripted checks by machine","Automated testing is fast, repeatable and good for regression","Manual testing is the best fit for regression on every build"],"correct":3,"explanation":"Automated testing is the one that's fast, repeatable and good for regression; manual testing is good for exploration and usability."},
    {"section":"Manual and automated testing","question":"Based on this test log, what should the team automate first?","options":["Usability review of added screens","Exploring the reports feature","Re-checking the same 120 core flows","Trying odd inputs on the signup form"],"correct":2,"explanation":"The same checks repeated every release are regression work, which automation does fast and repeatably. Usability and exploration stay with people.","code":"Manual test hours, last 4 releases\n  Usability review of added screens     6h each\n  Exploring the reports feature         5h once\n  Re-checking the same 120 core flows   14h each\n  Trying odd inputs on the signup form  3h once"},
    {"section":"Manual and automated testing","question":"According to the lesson, what does a person do in manual testing?","options":["Follows steps and judges the results","Writes scripts for a machine to run","Reviews the code before it's merged","Monitors the software in production"],"correct":0,"explanation":"Manual testing is done by a person following steps and judging results."},
    {"section":"Manual and automated testing","question":"Which pairing matches the lesson?","options":["Manual: regression. Automated: usability","Manual: repeatable. Automated: exploration","Manual: fast. Automated: usability","Manual: exploration. Automated: regression"],"correct":3,"explanation":"Manual testing is good for exploration and usability; automated testing is fast, repeatable and good for regression."},
    {"section":"Levels of testing","question":"Which level of testing is this?","options":["Unit testing","Integration testing","System testing","Acceptance testing"],"correct":2,"explanation":"Testing whether the whole workflow can be completed in the complete application is system testing.","code":"Test: place an order end to end\n1. Log in as a customer\n2. Search for a product and add it to the basket\n3. Pay with a test card\n4. Check the confirmation page and email\nScope: the complete application, all parts deployed"},
    {"section":"Levels of testing","question":"Match each test to its level, in order.","options":["Unit, Integration, Acceptance, System","Unit, System, Acceptance, Integration","Integration, Unit, System, Acceptance","Unit, Integration, System, Acceptance"],"correct":0,"explanation":"A single function is unit, connected services is integration, business expectations is acceptance, and the complete workflow is system testing.","code":"T1  tax() returns 20 for a price of 100\nT2  order service gets a reply from the stock service\nT3  the finance team confirms invoices meet their needs\nT4  a customer can sign up, order and pay end to end\nLevels: unit | integration | system | acceptance"},
    {"section":"Levels of testing","question":"Which level of testing does this check belong to?","options":["Unit testing","Integration testing","System testing","Acceptance testing"],"correct":1,"explanation":"Checking that two connected components work together is integration testing.","code":"// does the order service talk to the payment service?\nconst order = await orderService.create({ items: 2 });\nconst reply = await paymentService.charge(order.id, order.total);\nassert(reply.status === \"charged\");\nassert(order.total > 0);"},
    {"section":"Levels of testing","question":"Which level of testing should have caught this before production?","options":["Unit testing","Integration testing","Acceptance testing","Manual usability testing"],"correct":1,"explanation":"Unit tests check individual functions; integration tests check that connected components work together.","code":"Pipeline for release 6.0\n  Unit tests ............ 312 passed, 0 failed\n  Deployed to production\nProduction log:\n  order-service: cannot reach payment-service\n  (payment-service expects a different request)"},
    {"section":"Levels of testing","question":"Which statement about the levels of testing is false?","options":["Unit testing checks individual functions","Integration testing checks connected components","Acceptance testing checks business and user needs","System testing checks business expectations only"],"correct":3,"explanation":"System testing checks the complete application; checking business and user expectations is acceptance testing."},
    {"section":"Positive, negative and edge cases","question":"A field accepts ages 18 to 65. Which set covers the boundary tests from the lesson?","options":["Set A","Set B","Set C","Set D"],"correct":1,"explanation":"Boundaries test the limits: the minimum and maximum allowed and one past each (17 and 66). Set B is the only one with all four.","code":"Field: age\nValid range: 18 to 65 (inclusive)\nCandidate test sets:\n  A: 20, 40, 60\n  B: 17, 18, 65, 66\n  C: 0, 18, 65\n  D: 18, 65, 100"},
    {"section":"Positive, negative and edge cases","question":"What does this code return for the boundary test `canBook(10)`?","options":["false, which is a defect at the boundary","true, as 10 is the maximum allowed","false, which is the correct result","An error, since 10 is out of range"],"correct":0,"explanation":"10 is the maximum allowed, so it should be accepted, but `guests >= 10` rejects it. A boundary test at the maximum catches this off-by-one.","code":"// rule: a booking may have 1 to 10 guests\nfunction canBook(guests) {\n  if (guests < 1) return false;\n  if (guests >= 10) return false;\n  return true;\n}"},
    {"section":"Positive, negative and edge cases","question":"Classify these three test cases in order.","options":["Positive, negative, boundary","Negative, boundary, positive","Boundary, positive, negative","Negative, positive, boundary"],"correct":3,"explanation":"Invalid input expecting a clear failure is negative, a valid value expecting success is positive, and the maximum value tests the limit.","code":"TC1  Enter \"abc\" as the quantity     -> clear error shown\nTC2  Enter 3 as the quantity          -> item added\nTC3  Enter 99 (the maximum allowed)   -> item added\nField: quantity, allowed range 1 to 99\nKinds: positive | negative | boundary"},
    {"section":"Positive, negative and edge cases","question":"For a negative test, what result should you expect?","options":["The same success as a positive test","A safe, clear failure","A crash that proves the input is invalid","No response from the system"],"correct":1,"explanation":"Negative tests use invalid inputs and expect a safe, clear failure."},
    {"section":"Positive, negative and edge cases","question":"Which test is missing from this plan for a 1–5 star rating field?","options":["Rating 6, which should be rejected","Rating 2, which should be saved","Rating 4, which should be saved","Rating 3 again, for repeatability"],"correct":0,"explanation":"The plan tests 0 below the minimum but not one more than the maximum. Rating 6 checks that just-over values are rejected.","code":"Rating field accepts 1 to 5\n  TC1  rating 3   -> saved\n  TC2  rating 1   -> saved\n  TC3  rating 5   -> saved\n  TC4  rating 0   -> rejected"},
    {"section":"Expected versus actual results","question":"What is the outcome of this test run?","options":["Both pass","TC-14 passes, TC-15 fails","TC-14 fails, TC-15 passes","Both fail"],"correct":1,"explanation":"A test passes only if the actual result matches the expected one. TC-15's actual result doesn't match, so it fails and signals a defect.","code":"TC-14  Apply a 10% voucher to a 50.00 basket\nExpected: total 45.00\nActual:   total 45.00, voucher shown as \"used\"\nTC-15  Apply an expired voucher\nExpected: message \"Voucher has expired\"\nActual:   total 45.00, voucher accepted"},
    {"section":"Expected versus actual results","question":"What is wrong with this test case?","options":["The steps should not be numbered","No expected result was stated up front","The environment should be listed first","The actual result has too much detail"],"correct":1,"explanation":"Every test case states the expected result before it's run; without one you can't judge pass or fail.","code":"TC-21  Change the delivery address\nSteps:  1. open My Account  2. edit the address\n        3. click Save\nExpected: (to be filled in after running)\nActual:   address saved, page reloaded"},
    {"section":"Expected versus actual results","question":"The tester and developer read the requirement differently. What does this mismatch most likely show?","options":["The test passed, since the user is logged out","The tester made the mistake and should retest","The environment is wrong for this test","A mismatch caused by an unclear requirement"],"correct":3,"explanation":"A mismatch is a defect or a sign the requirement is unclear; this requirement never says how long the inactivity period is.","code":"Requirement: \"Users are logged out after inactivity\"\nTC-30 expected: logged out after 15 minutes idle\nActual:         logged out after 30 minutes idle\nDeveloper:      \"Nobody said 15. I picked 30.\"\nProduct owner:  \"Hmm, we never agreed a number.\""},
    {"section":"Expected versus actual results","question":"Which statement about expected and actual results is false?","options":["The expected result is written before the test runs","A test passes only if actual matches expected","A test passes if it runs to the end without crashing","A mismatch may mean the requirement is unclear"],"correct":2,"explanation":"Not crashing isn't enough: a test passes only if the actual result matches the expected result."},
    {"section":"Expected versus actual results","question":"According to the lesson, a mismatch between expected and actual results is what?","options":["A defect, or a sign the requirement is unclear","Always a mistake made by the tester","A reason to change the expected result to match","A problem with the test environment only"],"correct":0,"explanation":"A mismatch is a defect, or a sign the requirement is unclear."},
    {"section":"Expected versus actual results","question":"What should the tester record for this test?","options":["Pass, since the upload itself worked","Pass with a note, since it mostly works","Skip, since images are hard to test","Fail, since actual doesn't match expected"],"correct":3,"explanation":"A test passes only if the actual result matches the expected one; the photo doesn't show, so it's a fail and a defect.","code":"TC-40  Upload a 2 MB profile photo\nExpected: photo uploads and shows on the profile\nActual:   photo uploads, profile shows a broken image\nTester's note: \"Upload worked, so mostly fine?\"\nResult: ?"},
    {"section":"Writing a defect report","question":"Which required item is missing from this defect report?","options":["Steps to reproduce","Expected result","Environment and version","Evidence"],"correct":2,"explanation":"The lesson's format includes environment and version; without it, the developer may test the wrong build or environment.","code":"Title:    Search returns no results for names with accents\nSteps:    1. open Search  2. type \"José\"  3. press Enter\nExpected: customer José Silva is listed\nActual:   \"No results\"\nEvidence: screenshot-0412.png\nSeverity: Major"},
    {"section":"Writing a defect report","question":"What is the main problem with this defect report?","options":["It's too vague to reproduce without asking","The environment is given, so it's too specific","It uses numbered steps instead of a story","It lists a severity, which testers shouldn't set"],"correct":0,"explanation":"A good report lets someone reproduce the problem without asking questions. The title, steps, expected and actual results here are all too vague.","code":"Title:    Problem with the app\nSteps:    1. open the app  2. use it for a while\nExpected: it should work\nActual:   it doesn't work\nEnv:      production, v3.0.2\nSeverity: Critical"},
    {"section":"Writing a defect report","question":"Which field of a defect report would a log file go into?","options":["Steps to reproduce","Expected result","Evidence","Severity"],"correct":2,"explanation":"Evidence, such as screenshots or logs, is one of the items a good defect report includes."},
    {"section":"Writing a defect report","question":"Which defect title follows the lesson's guidance best?","options":["Login issue","Login fails for emails with a plus sign","Something is wrong when users try to log in on the site","URGENT: login broken!!!"],"correct":1,"explanation":"A good title is short and specific; it says what fails and when."},
    {"section":"Writing a defect report","question":"A tester writes a report with steps, expected, actual and evidence, but the developer can't reproduce it on their machine. The tester found it on staging build 2.9. Which item was missing?","options":["The severity of the defect","The short, specific title","More screenshots as evidence","The environment and version"],"correct":3,"explanation":"Environment and version tell the developer where to reproduce it; the bug may only appear on staging build 2.9."},
    {"section":"Practical: test and report","question":"During the practical you find these issues. How many bug reports should you write?","options":["One, covering everything you found","Four, one per line in your notes","Three, one for each distinct defect","Two, for the two most severe issues"],"correct":2,"explanation":"The practical asks for a structured bug report for each defect; issue 3 is the same defect as issue 1.","code":"Issue 1: total is wrong when a voucher is applied\nIssue 2: page crashes on quantity 0\nIssue 3: total is wrong when a voucher is applied\n         (same steps, found again an hour later)\nIssue 4: \"Contact us\" link goes to a missing page"},
    {"section":"Practical: test and report","question":"A student's practical report is below. Which part of the format is missing?","options":["Title","Steps to reproduce","Expected result","Severity"],"correct":2,"explanation":"The format includes the expected result, here an error saying the quantity must be at least 1; without it the reader can't tell what should have happened.","code":"Title:    Quantity field accepts negative values\nSteps:    1. open Basket  2. set quantity to -2  3. Save\nActual:   basket saved with a total of -40.00\nEnv:      testing, v1.3.0\nEvidence: basket-negative.png\nSeverity: Major"},
    {"section":"Practical: test and report","question":"What are the steps of the testing practical, in order?","options":["a, b, c","c, b, a","b, a, c","b, c, a"],"correct":3,"explanation":"The practical: test an application, identify defects, and write a structured bug report for each one.","code":"Practical: test and report\nSteps (shuffled):\na. Write a structured bug report for each defect\nb. Test an application\nc. Identify defects\nFormat: the defect report structure from the lesson"},
    {"section":"Practical: test and report","question":"In the practical, what format should each bug report follow?","options":["A free-text summary of the whole test session","The structured format from the defect report section","One line per defect with only the title","A screenshot with a short caption under it"],"correct":1,"explanation":"The practical asks for a structured bug report for each defect, using the format from the lesson."},
  ] as SeedQuestion[]).map(retireAt([9,13,14,22,24,25,27,28,33,35,36,40,44,45,49])),
};
