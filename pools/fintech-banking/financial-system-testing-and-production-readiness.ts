import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "financial-system-testing-and-production-readiness",
  "idPrefix": "fin.testing",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "Why must financial software be proven correct before release?",
      "options": [
        "Mistakes move real money",
        "Testing is optional",
        "Customers test it",
        "It's only cosmetic"
      ],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A test catches a rounding bug shorting customers a cent per transaction. Which kind of test found it?",
      "options": ["A precise calculation (boundary) test", "A marketing review of statements", "A visual test of the logo and layout", "No test — customers reported it"],
      "correct": 0,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "Which test proves two simultaneous withdrawals can't overdraw an account?",
      "options": [
        "A spelling test",
        "A UI colour test",
        "A load test only",
        "A concurrency test"
      ],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "Functional testing",
      "question": "What is a positive test?",
      "options": ["Invalid inputs are rejected with an error", "Tests that only run on Mondays", "Tests that always pass, as smoke checks", "Valid inputs produce the right result"],
      "correct": 3,
      "explanation": "Positive."
    },
    {
      "section": "Functional testing",
      "question": "What is a negative test?",
      "options": [
        "Valid inputs succeed",
        "Tests that fail on purpose",
        "Invalid inputs are rejected safely",
        "Tests with no data"
      ],
      "correct": 2,
      "explanation": "Negative."
    },
    {
      "section": "Functional testing",
      "question": "What is a boundary test?",
      "options": ["Testing edge values, e.g. exactly the limit", "Testing only the middle of the valid range", "Testing only the user interface screens", "Testing the network cables and switches"],
      "correct": 0,
      "explanation": "Boundary."
    },
    {
      "section": "Functional testing",
      "question": "Daily limit $5,000. Which value is a boundary test?",
      "options": [
        "$5,000 exactly",
        "$2,500",
        "$100",
        "$0.50"
      ],
      "correct": 0,
      "explanation": "Edge."
    },
    {
      "section": "Functional testing",
      "question": "What does a ledger integrity test check?",
      "options": ["Every transaction keeps debits equal to credits", "The ledger loads quickly for each account", "The ledger's statement font is readable", "Customer names are spelled correctly"],
      "correct": 0,
      "explanation": "Integrity."
    },
    {
      "section": "Functional testing",
      "question": "What does a payment integration test check?",
      "options": ["The logo renders on the payment page", "It works correctly with payment rails and providers", "Staff can log in to the back-office tools", "Nothing beyond a single unit of code"],
      "correct": 1,
      "explanation": "Integration."
    },
    {
      "section": "Functional testing",
      "question": "Sending a transfer to an invalid account number is which test type?",
      "options": [
        "Positive test",
        "Load test",
        "Negative test",
        "Smoke test"
      ],
      "correct": 2,
      "explanation": "Negative."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Which scenarios does failure and recovery testing cover?",
      "options": ["Only the happy paths through the payment flow", "Only the UI layouts on different screen sizes", "Only the fonts and colours in statements", "Duplicates, concurrency, mismatches, crashes"],
      "correct": 3,
      "explanation": "Scope."
    },
    {
      "section": "Failure and recovery testing",
      "question": "What should every failure test prove?",
      "options": ["The app looks the same as before the failure", "The logs grow long enough to explain it", "The tests run quickly in the pipeline", "No money lost or created; statuses correct"],
      "correct": 3,
      "explanation": "Integrity."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Sending the same payment request twice tests what?",
      "options": [
        "Load capacity",
        "Accessibility",
        "Duplicate prevention",
        "Branding"
      ],
      "correct": 2,
      "explanation": "Duplicates."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Killing the service between debit and credit tests what?",
      "options": ["How quickly the UI renders afterwards", "How fast users can log in again", "Recovery from partial failure", "How marketing messages are sent"],
      "correct": 2,
      "explanation": "Recovery."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Feeding a processor file with a missing record tests what?",
      "options": ["Reconciliation mismatch handling", "Login security for back-office users", "The design of the bank's cards", "Interest calculations on balances"],
      "correct": 0,
      "explanation": "Reconciliation."
    },
    {
      "section": "Non-functional testing",
      "question": "What does performance and load testing check?",
      "options": ["The colours on every page are right", "Ledger entries balance after each run", "It meets targets at normal and peak volume", "Customers are happy with the app"],
      "correct": 2,
      "explanation": "Performance."
    },
    {
      "section": "Non-functional testing",
      "question": "What does security testing do?",
      "options": ["Checks fonts and colours on pages", "Finds and fixes vulnerabilities", "Posts interest to customer accounts", "Settles payments between banks"],
      "correct": 1,
      "explanation": "Security."
    },
    {
      "section": "Non-functional testing",
      "question": "What does compliance testing check?",
      "options": ["That marketing copy is approved", "Regulation-required controls work as intended", "That the logo is legally registered", "Nothing beyond a sign-off form"],
      "correct": 1,
      "explanation": "Compliance."
    },
    {
      "section": "Non-functional testing",
      "question": "What is banking UAT?",
      "options": ["Automated unit tests run by developers", "Business users confirming it meets their needs", "Load tests at peak transaction volumes", "Penetration tests by a security firm"],
      "correct": 1,
      "explanation": "UAT."
    },
    {
      "section": "Non-functional testing",
      "question": "Who performs UAT?",
      "options": [
        "Only developers",
        "Only attackers",
        "Business users",
        "The card network"
      ],
      "correct": 2,
      "explanation": "UAT."
    },
    {
      "section": "Production readiness",
      "question": "Which is a production readiness check?",
      "options": [
        "Choosing a logo",
        "End-of-day validation",
        "Writing a press release",
        "Hiring staff"
      ],
      "correct": 1,
      "explanation": "Readiness."
    },
    {
      "section": "Production readiness",
      "question": "What are disaster recovery and business continuity plans for?",
      "options": ["Marketing campaigns after an outage", "Restoring service and keeping business going", "Calculating interest after a restore", "Designing new cards after a failure"],
      "correct": 1,
      "explanation": "DR/BCP."
    },
    {
      "section": "Production readiness",
      "question": "What does observability include?",
      "options": ["Only screenshots of the dashboards", "Logs, metrics, traces and alerts", "Only emails sent to the team", "Nothing beyond the uptime page"],
      "correct": 1,
      "explanation": "Observability."
    },
    {
      "section": "Production readiness",
      "question": "Which are examples of release controls?",
      "options": ["Coffee breaks before each deploy", "Logo approvals by the brand team", "None — releases need no controls", "Approvals and rollback plans"],
      "correct": 3,
      "explanation": "Release controls."
    },
    {
      "section": "Production readiness",
      "question": "Why validate end-of-day processing before release?",
      "options": ["EOD interest, fees and reports must be right", "It's optional for most releases", "End-of-day processing doesn't exist", "It's decoration for the release notes"],
      "correct": 0,
      "explanation": "EOD."
    },
    {
      "section": "Practical: a financial test suite",
      "question": "Which areas does the financial test suite cover?",
      "options": ["Only the login page and its error messages", "Only the fonts and colours on statements", "Only performance under peak load", "Positive, negative, boundary, integrity, recovery"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: a financial test suite",
      "question": "What does the test report include?",
      "options": ["Only the number of tests that ran", "Only screenshots of the failing screens", "Nothing beyond a pass/fail flag", "What passed, what failed, and each risk"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Functional testing",
      "question": "A transfer of exactly the available balance tests which kind of case?",
      "options": [
        "Negative",
        "Boundary",
        "Load",
        "Smoke"
      ],
      "correct": 1,
      "explanation": "Edge."
    },
    {
      "section": "Failure and recovery testing",
      "question": "After a crash test, the debit posted but the credit didn't, and no compensation ran. What does the test reveal?",
      "options": ["Correct behaviour for a crash", "A UI bug, and nothing more", "Nothing important at all", "A recovery defect that loses money"],
      "correct": 3,
      "explanation": "Defect."
    },
    {
      "section": "Non-functional testing",
      "question": "A system handles 100 transfers a second but peak is 400. What does load testing reveal?",
      "options": ["It's fine, since 100 a second is fast", "It's insecure under that load", "Its ledger is unbalanced", "It won't meet peak demand"],
      "correct": 3,
      "explanation": "Capacity."
    },
    {
      "section": "Production readiness",
      "question": "An alert fires when reconciliation exceptions spike. Which readiness area is this?",
      "options": [
        "Disaster recovery only",
        "Observability",
        "UAT",
        "Branding"
      ],
      "correct": 1,
      "explanation": "Alerts."
    },
    {
      "section": "Functional testing",
      "question": "Which test type would catch a $0.01 rounding error?",
      "options": ["A load test at peak volume", "A precise calculation (boundary) test", "A colour test on the statement", "A smoke test only"],
      "correct": 1,
      "explanation": "Precision."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Running two withdrawals on the same account at the same time tests what?",
      "options": [
        "Accessibility",
        "Concurrency",
        "Branding",
        "Messaging"
      ],
      "correct": 1,
      "explanation": "Concurrency."
    },
    {
      "section": "Non-functional testing",
      "question": "Which test would find an SQL injection vulnerability?",
      "options": [
        "Security testing",
        "Load testing",
        "UAT",
        "Ledger integrity"
      ],
      "correct": 0,
      "explanation": "Security."
    },
    {
      "section": "Production readiness",
      "question": "What does a rollback plan let you do?",
      "options": ["Return quickly to the last working version", "Delete all of the data and start again", "Skip testing when a fix is urgent", "Raise fees to cover the cost of the outage"],
      "correct": 0,
      "explanation": "Rollback."
    },
    {
      "section": "Functional testing",
      "question": "Which test category confirms the ledger trial balance after a day of test transactions?",
      "options": [
        "Ledger integrity",
        "Load",
        "Security",
        "Accessibility"
      ],
      "correct": 0,
      "explanation": "Integrity."
    },
    {
      "section": "Non-functional testing",
      "question": "Compliance testing would check that which control works?",
      "options": ["The logo is the right shade of blue", "The app responds quickly under load", "Fonts load on every page", "Sanctions screening blocks listed parties"],
      "correct": 3,
      "explanation": "Compliance."
    },
    {
      "section": "Production readiness",
      "question": "Business continuity planning answers which question?",
      "options": ["How the bank keeps running in a disruption", "Which logo the bank should use", "How to raise prices after outages", "How to hire staff for the branches"],
      "correct": 0,
      "explanation": "BCP."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Why test recovery and not just success paths?",
      "options": ["Success paths are enough for banking", "Real systems fail; failures mustn't lose money", "Failures never happen in well-built systems", "It makes the test suite run more slowly"],
      "correct": 1,
      "explanation": "Reality."
    },
    {
      "section": "Why should you know this?",
      "question": "What does an end-of-day check confirm before reports go out?",
      "options": [
        "The ledger balances",
        "The weather",
        "The logo",
        "Staff attendance"
      ],
      "correct": 0,
      "explanation": "Use case 3."
    },
    {
      "section": "Production readiness",
      "question": "Which four production readiness areas does the lesson list?",
      "options": ["Fonts, colours, logos and brand slogans", "EOD checks, DR, observability, release controls", "KYC, AML, CTF and PEP screening checks", "ACH, RTGS, wire transfers and cards"],
      "correct": 1,
      "explanation": "Four areas."
    },
    {
      "section": "Functional testing",
      "question": "Name the five functional test types in the lesson.",
      "options": ["Positive, negative, boundary, integrity, integration", "Load, stress, soak, spike and volume tests", "Unit, smoke, UAT, chaos and accessibility tests", "None — functional tests aren't grouped"],
      "correct": 0,
      "explanation": "Five types."
    },
    {
      "section": "Non-functional testing",
      "question": "Name the four non-functional test areas in the lesson.",
      "options": ["Positive, negative, boundary and integrity", "Performance/load, security, compliance and banking UAT", "Rules, ML models, scoring and audit", "None — non-functional tests aren't grouped"],
      "correct": 1,
      "explanation": "Four areas."
    },
    {
      "section": "Practical: a financial test suite",
      "question": "Why rate each failure by risk in the report?",
      "options": ["So the most dangerous ones are fixed first", "It's decoration for the test report", "To hide the less serious failures", "SWIFT requires a risk rating"],
      "correct": 0,
      "explanation": "Prioritisation."
    },
    {
      "section": "Failure and recovery testing",
      "question": "A retry test shows the customer was charged twice. Which control is missing?",
      "options": [
        "MFA",
        "Netting",
        "Retention",
        "Idempotency"
      ],
      "correct": 3,
      "explanation": "Duplicates."
    },
    {
      "section": "Non-functional testing",
      "question": "Who confirms business requirements are met before go-live?",
      "options": [
        "Business users in UAT",
        "The card network",
        "SWIFT",
        "The central bank"
      ],
      "correct": 0,
      "explanation": "UAT."
    },
    {
      "section": "Production readiness",
      "question": "Without observability, what happens when production breaks?",
      "options": ["Nothing — production fixes itself", "It fixes itself after a restart", "Customers report and fix it", "The team can't see what's wrong quickly"],
      "correct": 3,
      "explanation": "Visibility."
    },
    {
      "section": "Functional testing",
      "question": "What does a boundary test at $5,000.01 with a $5,000 limit expect?",
      "options": [
        "Acceptance",
        "Doubling",
        "Rejection",
        "A refund"
      ],
      "correct": 2,
      "explanation": "Over the limit."
    },
    {
      "section": "Non-functional testing",
      "question": "Which test area would confirm the system stays fast during a month-end payroll peak?",
      "options": ["Banking UAT", "Ledger integrity tests", "Performance and load testing", "Boundary testing"],
      "correct": 2,
      "explanation": "Load."
    },
    {
      "section": "Failure and recovery testing",
      "question": "Which failure test checks the system after an unexpected restart?",
      "options": [
        "Boundary testing",
        "UAT",
        "Crash recovery testing",
        "Smoke testing only"
      ],
      "correct": 2,
      "explanation": "Crash."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"What does this test print?","options":["0.16 PASS","0.15 FAIL","0.159 FAIL","0.15 PASS"],"correct":1,"explanation":"1.5% of 10.60 is 0.159, which rounds to 0.16, but Math.floor cuts it to 0.15; the test catches the one-cent shortfall, like the rounding bug in the lesson's first use case.","code":"// Spec: fee is 1.5% of the amount, rounded to the nearest cent\nfunction fee(amount) {\n  return Math.floor(amount * 0.015 * 100) / 100;\n}\nconst expected = 0.16;\nconst actual = fee(10.60);\nconsole.log(actual, actual === expected ? \"PASS\" : \"FAIL\");"},
    {"section":"Why should you know this?","question":"This concurrency test starts two withdrawals of 80 from a balance of 100 at the same time. What does it print?","options":["OK,DECLINED 20","OK,OK -60","OK,OK 20","OK,DECLINED -60"],"correct":2,"explanation":"Both calls read 100 before either writes, so both succeed and each writes 100 - 80 = 20; 160 was paid out but only 80 deducted, which is the bug the lesson's concurrency test is meant to catch.","code":"let balance = 100;\nasync function withdraw(amount) {\n  const seen = balance;\n  await new Promise((r) => setTimeout(r, 10));\n  if (seen >= amount) { balance = seen - amount; return \"OK\"; }\n  return \"DECLINED\";\n}\nconst results = await Promise.all([withdraw(80), withdraw(80)]);\nconsole.log(results.join(\",\"), balance);"},
    {"section":"Why should you know this?","question":"The end-of-day check prints this. What should happen next?","options":["Hold the reports and investigate, since the ledger doesn't balance","Publish the reports, since 10.00 is small next to 1.25 million","Publish the reports, since every entry was checked","Post a 10.00 credit so the totals match, then publish"],"correct":0,"explanation":"The end-of-day check exists to confirm the ledger balances before reports go out; any difference means debits don't equal credits, so reports wait until the cause is found.","code":"EOD CHECK  business_date=2026-12-11\n  total debits     1,250,400.00\n  total credits    1,250,390.00\n  difference              10.00\n  entries checked        48,211\nNEXT STEP: publish daily reports"},
    {"section":"Why should you know this?","question":"Why does the lesson insist financial software is proven correct before release rather than fixed after customers notice?","options":["Customers expect a new release every day, so fixes are slow","Tests are cheaper to write after release than before it","Mistakes move real money, so a bug harms customers at once","Regulators only check software that customers have used"],"correct":2,"explanation":"The lesson's reason is that mistakes in financial software move real money, so they must be caught before release."},
    {"section":"Why should you know this?","question":"Which pairing of a lesson use case with the test that handles it is correct?","options":["Rounding short by a cent: load test; ledger out of balance: UAT","Two simultaneous withdrawals: boundary test; rounding: security test","Ledger out of balance: concurrency test; rounding: end-of-day check","Two simultaneous withdrawals: concurrency test; ledger: end-of-day check"],"correct":3,"explanation":"The lesson pairs the simultaneous withdrawals with a concurrency test and the balancing ledger with an end-of-day check; the rounding bug is caught by a test of the calculation."},
    {"section":"Functional testing","question":"Spec: transfers up to and including 5,000.00 a day are allowed. Which row's expected result is wrong?","options":["TC1","TC2","TC3","TC4"],"correct":1,"explanation":"\"Up to and including 5,000.00\" means exactly 5,000.00 must be accepted; TC2 is the boundary case and expects the wrong result.","code":"case  amount     expected\nTC1   4,999.99   accept\nTC2   5,000.00   reject\nTC3   5,000.01   reject\nTC4   0.00       reject\nTC5   -10.00     reject"},
    {"section":"Functional testing","question":"Limit: 5,000.00 per transfer. How many of these cases are boundary tests?","options":["1","2","3","4"],"correct":1,"explanation":"Boundary tests use values at the edges of the limit: TC2 is exactly 5,000.00 and TC4 is one cent over it; TC1 and TC5 are plain positive tests and TC3 and TC6 are negative tests.","code":"TC1  transfer 250.00 to a valid account         expect accept\nTC2  transfer 5,000.00 to a valid account       expect accept\nTC3  transfer 100.00 to account \"ABC\"           expect reject\nTC4  transfer 5,000.01 to a valid account       expect reject\nTC5  transfer 2,000.00 to a valid account       expect accept\nTC6  transfer 100.00 to a closed account        expect reject"},
    {"section":"Functional testing","question":"Which transaction does this ledger integrity check return?","options":["T2 with diff 30","T2 and T3","T3 with diff 5","No rows"],"correct":2,"explanation":"T2's two credits add up to its 50 debit and T4 balances whatever the order; only T3 has debits 5 more than credits, which a ledger integrity test must catch.","code":"-- ledger_entries(txn_id, side, amount)\n-- T1: D 100, C 100    T2: D 50, C 30, C 20\n-- T3: D 75, C 70      T4: C 40, D 40\nSELECT txn_id,\n       SUM(CASE WHEN side = 'D' THEN amount ELSE -amount END) AS diff\nFROM ledger_entries\nGROUP BY txn_id\nHAVING diff <> 0;"},
    {"section":"Functional testing","question":"What does this negative test print?","options":["REJECT: account","REJECT: limit","ACCEPT","REJECT: amount"],"correct":0,"explanation":"5000 is not greater than 5000, so the limit check passes; the account \"12345\" isn't ten digits, so the invalid input is rejected at the account check.","code":"function validateTransfer(t) {\n  if (t.amount <= 0) return \"REJECT: amount\";\n  if (t.amount > 5000) return \"REJECT: limit\";\n  if (!/^\\d{10}$/.test(t.to)) return \"REJECT: account\";\n  return \"ACCEPT\";\n}\nconsole.log(validateTransfer({ amount: 5000, to: \"12345\" }));"},
    {"section":"Functional testing","question":"Which test is a positive test for a transfer service?","options":["A transfer to an account number with letters is refused","A transfer of a negative amount returns an error","A valid 100.00 transfer posts and both balances update","A transfer one cent over the limit is refused"],"correct":2,"explanation":"Positive tests show valid inputs produce the right result; the other three feed invalid or over-limit inputs, which makes them negative or boundary tests."},
    {"section":"Functional testing","question":"Which kind of test caught this problem?","options":["A boundary test, since 250.00 is close to a limit","A load test, since the provider took time to respond","A compliance test, since card payments are regulated","A payment integration test, since it checks the provider link"],"correct":3,"explanation":"Payment integration tests check that the system works correctly with payment rails and providers; here our status didn't follow the provider's.","code":"Test: send 250.00 through the card provider's sandbox\n  provider response:  status=PENDING  ref=PRV-88213\n  our system status:  COMPLETED\n  customer balance:   debited 250.00\nExpected: our status follows the provider (PENDING)\nResult: FAIL"},
    {"section":"Functional testing","question":"A team's test plan has only positive tests. What is the main risk?","options":["Valid transfers may fail, since positive tests skip valid inputs","Load at peak volume is unknown, which positive tests would cover","The ledger will stop balancing, since positive tests post entries","Invalid inputs may be accepted, since nothing checks they're rejected"],"correct":3,"explanation":"Positive tests only show valid inputs work; negative and boundary tests are what prove invalid inputs and edge values are rejected safely."},
    {"section":"Failure and recovery testing","question":"What does this duplicate-request test show?","options":["A fail, since the retry moved the money a second time","A pass, since the client was right to retry","A pass, since both requests got 201 Created","A fail, since the first request should have been rejected"],"correct":0,"explanation":"The same request sent twice created two transfers and took 400.00 instead of 200.00, so money moved that shouldn't have; the duplicate test fails.","code":"10:00:01  POST /transfers ref=abc-123 amount=200.00  -> 201  T-501\n10:00:31  client timeout, no response seen; client retries\n10:00:32  POST /transfers ref=abc-123 amount=200.00  -> 201  T-502\n          balance before 1,000.00   after 600.00\nExpected: one transfer, balance 800.00"},
    {"section":"Failure and recovery testing","question":"A crash test kills the service midway through a transfer. What does this result show?","options":["Pass, since the status says the transfer completed","Fail on status only, since the money is all still accounted for","Fail on money only, since COMPLETED is right after a restart","Fail on both: 150.00 is lost and the status is wrong"],"correct":3,"explanation":"Recovery tests must prove money is neither lost nor created and statuses end up correct; 150.00 left A but never reached B, and COMPLETED hides that.","code":"Transfer T-77: 150.00 from A to B\n  debit A    posted       (A: 500.00 -> 350.00)\n  -- service killed --\n  restart\n  credit B   not posted   (B: 300.00)\n  T-77 status: COMPLETED"},
    {"section":"Failure and recovery testing","question":"Which expected result in this recovery test plan is wrong?","options":["R1","R2","R3","R4"],"correct":3,"explanation":"Each failure test should prove money is neither lost nor created; allowing totals to drift by 1.00 accepts exactly that.","code":"R1  crash after debit, before credit  -> transfer finished or reversed\nR2  crash during posting              -> statuses end completed or reversed\nR3  restart after crash               -> total of all balances unchanged\nR4  partial failure at provider       -> total may drift by up to 1.00\nR5  duplicate retry after crash       -> only one transfer posted"},
    {"section":"Failure and recovery testing","question":"How many reconciliation mismatches should this test report?","options":["1","2","3","4"],"correct":2,"explanation":"T2's amounts differ, T3 is only in our records and T5 is only in the processor file; T1 and T4 match, giving three mismatches.","code":"Internal records         Processor file\nT1  100.00               T1  100.00\nT2  250.00               T2  205.00\nT3   75.00               T5   60.00\nT4   40.00               T4   40.00"},
    {"section":"Failure and recovery testing","question":"What does this recovery check print?","options":["PASS","FAIL: -150","FAIL: 150","FAIL: 800"],"correct":2,"explanation":"The total falls from 800 to 650, so diff is 150; checking that totals don't change is how a recovery test proves money wasn't lost.","code":"const before = { A: 500, B: 300 };\nconst after  = { A: 350, B: 300 };   // transfer 150 A->B, crashed mid-way\nconst total = (o) => Object.values(o).reduce((s, v) => s + v, 0);\nconst diff = total(before) - total(after);\nconsole.log(diff === 0 ? \"PASS\" : `FAIL: ${diff}`);"},
    {"section":"Failure and recovery testing","question":"A concurrency test passes 999 runs and once lets an account go negative. What should the team conclude?","options":["It passes, since 999 of 1,000 is a high enough rate","It's a flaky test, so the failing run can be ignored","There's a real defect, since one overdraft breaks the guarantee","It's a load problem, so it belongs in performance testing"],"correct":2,"explanation":"The test must prove simultaneous withdrawals can't overdraw an account; a single overdraft shows they can."},
    {"section":"Failure and recovery testing","question":"According to the lesson, what must each failure and recovery test prove?","options":["That money is neither lost nor created and statuses end up correct","That the system recovers within one minute and logs the error","That the user interface shows an error message to the customer","That the request is retried until the provider accepts it"],"correct":0,"explanation":"The lesson says each test should prove money is neither lost nor created and that statuses end up correct."},
    {"section":"Non-functional testing","question":"Target: 400 transfers a second at peak, 95% under 2 s. What do these load test results show?","options":["It meets its targets, since 400 tx/s was reached","It meets normal volumes but fails the peak target","It fails at every volume, since latency rises with load","It's a security issue, since errors appear at peak"],"correct":1,"explanation":"Performance and load testing checks targets at expected and peak volumes; at 400 tx/s the p95 of 3.4 s misses the 2 s target.","code":"Load test run 2026-12-09, payments API\nExpected volume 250 tx/s, peak 400 tx/s\nload (tx/s)   p95 latency   errors\n100           0.4 s         0.0%\n250           0.9 s         0.0%\n400           3.4 s         2.1%"},
    {"section":"Non-functional testing","question":"Which test area found this, and what does the lesson say should happen?","options":["Security testing; the vulnerability is fixed","Banking UAT; the business users sign it off","Load testing; the search gets more capacity","Compliance testing; the finding is noted only"],"correct":0,"explanation":"Security testing exists to find vulnerabilities so they can be fixed; this input leaked every customer's account.","code":"GET /accounts/search?name=' OR 1=1 --\n-> 200 OK\n-> 18,402 accounts returned (all customers)\nExpected: 400 Bad Request, no data returned\nTester: external pen-test, finding SEC-04"},
    {"section":"Non-functional testing","question":"Which test area does this result belong to, and what does it show?","options":["Compliance testing; a required control doesn't work","Security testing; ana's password was too weak","Banking UAT; the business users want a faster process","Load testing; approvals are slow at peak"],"correct":0,"explanation":"Compliance testing checks that controls required by regulation work as intended; here the second-approver control let ana approve her own payment.","code":"Control: payments over 10,000 need a second approver (regulatory)\nStep 1  user ana creates P-301 for 25,000.00\nStep 2  user ana approves P-301\nExpected: step 2 blocked\nActual:   P-301 APPROVED and released"},
    {"section":"Non-functional testing","question":"Unit and integration tests all pass. What does this sign-off sheet show?","options":["The release can go ahead, since the technical tests passed","The testers need more training, since they ran the wrong cases","A load problem, since screens are failing for two users","Business users say it doesn't yet meet their requirements"],"correct":3,"explanation":"Banking UAT is where business users confirm the system meets their requirements; two of three found missing features, whatever the technical tests say.","code":"UAT sign-off: fraud hold screen v3\nTester            Role             Result\nM. Brown          Ops supervisor   FAIL: can't see why a payment is held\nK. Lee            Fraud analyst    FAIL: no way to add a review note\nR. Shaw           Ops clerk        PASS"},
    {"section":"Non-functional testing","question":"Which statement about non-functional testing is false?","options":["Load testing checks targets at expected and peak volumes","Security testing finds vulnerabilities so they're fixed","Compliance testing checks regulation-required controls","Banking UAT is developers checking their own code works"],"correct":3,"explanation":"Banking UAT is business users confirming the system meets their requirements, not developers testing their own code."},
    {"section":"Non-functional testing","question":"A regulator requires an alert whenever a single customer moves over 50,000 in a day. Which test area proves the alert fires?","options":["Performance and load testing","Security testing","Boundary testing only","Compliance testing"],"correct":3,"explanation":"Compliance testing checks that controls required by regulation work as intended."},
    {"section":"Production readiness","question":"Which unchecked items should block this release, according to the lesson?","options":["Neither, since logs and approvals are in place","Both, since alerts and a rollback plan are on the list","Only the alerts, since rollback plans are optional","Only the rollback plan, since alerts can come later"],"correct":1,"explanation":"The lesson's readiness list includes observability (logs, metrics, traces and alerts) and release controls such as approvals and rollback plans, so both gaps matter.","code":"Release 4.2 readiness\n[x] End-of-day validation run on staging\n[x] Disaster recovery plan tested\n[x] Logs, metrics and traces shipped\n[ ] Alerts configured\n[x] Change approval recorded\n[ ] Rollback plan written"},
    {"section":"Production readiness","question":"What does this incident timeline show was missing before release?","options":["A rollback plan, since none was used","Alerts, since nobody was told for hours","Load testing, since 30% failed at once","Banking UAT, since customers found it"],"correct":1,"explanation":"Errors were in the logs but nothing alerted the team, so it took over two hours to notice; observability includes alerts as well as logs.","code":"08:00  v5.1 released\n08:05  card payments start failing for 30% of customers\n09:40  first customer complaint reaches the call centre\n10:15  engineer finds errors in the logs\n10:30  rollback to v5.0"},
    {"section":"Production readiness","question":"Which release control does this deployment lack?","options":["A rollback plan, to return to the working version","End-of-day validation, since it ran too early","Approvals, since two weren't enough","Observability, since the errors were spotted"],"correct":0,"explanation":"The lesson lists release controls such as approvals and rollback plans; the approvals were there, but without a rollback plan the errors keep running until a hotfix lands.","code":"deploy: v6.0 to production\napprovals: 2 of 2 received\nrollback: \"none - we fix forward\"\n08:01  deployed\n08:03  ledger posting errors 12%\n08:04  hotfix build started (eta 45 min)"},
    {"section":"Production readiness","question":"Which readiness area does this review flag as not confirmed?","options":["Observability, since alerts may not fire","Release controls, since approvals are missing","End-of-day validation, since 3 runs is too few","Disaster recovery and business continuity plans"],"correct":3,"explanation":"The lesson says to confirm disaster recovery and business continuity plans before release; these exist only on paper.","code":"Go-live review: payments platform\n  EOD validation             passed on staging, 3 runs\n  Observability              dashboards + alerts live\n  Release controls           approvals + rollback plan\n  Disaster recovery plan     written, never tested\n  Business continuity plan   written, never tested"},
    {"section":"Production readiness","question":"Which go/no-go decision follows from this table?","options":["No-go, since end-of-day validation failed","Go, since four of five checks passed","Go, since 0.37 is within rounding","No-go, since observability isn't enough"],"correct":0,"explanation":"End-of-day validation confirms the ledger balances; a non-zero difference means it doesn't, so the release is not ready whatever the other checks say.","code":"Check                      Status\nEnd-of-day validation      FAIL (debits - credits = 0.37)\nObservability              PASS\nDisaster recovery          PASS\nRollback plan              PASS\nApprovals                  PASS"},
    {"section":"Production readiness","question":"A team says \"we have detailed logs, so we don't need alerts\". What does the lesson's readiness list say?","options":["Observability means logs, metrics, traces and alerts together","Logs are enough, since alerts are part of release controls","Alerts are part of disaster recovery, not observability","Logs replace metrics, traces and alerts once they're detailed"],"correct":0,"explanation":"The lesson defines observability as logs, metrics, traces and alerts; logs alone don't tell anyone something has gone wrong."},
    {"section":"Practical: a financial test suite","question":"This report rates each failure by risk. Which should be fixed first?","options":["TC-07","TC-12","TC-19","TC-23"],"correct":1,"explanation":"A retried transfer posting twice moves real money, which is the highest risk; the report rates risks so the most dangerous failures are fixed first.","code":"Case   Area          Result  Finding\nTC-07  Statements    FAIL    Footer text misaligned\nTC-12  Duplicates    FAIL    Retried transfer posts twice\nTC-19  Performance   FAIL    Month report takes 9 s\nTC-23  Boundary      PASS    Limit enforced at 5,000.00"},
    {"section":"Practical: a financial test suite","question":"Which area from the practical is this suite still missing?","options":["Reconciliation","Boundary","Concurrency","Ledger integrity"],"correct":0,"explanation":"The practical lists positive, negative and boundary cases, ledger integrity, duplicates, concurrency, reconciliation and recovery; reconciliation has no folder.","code":"suite/\n  positive/        12 cases\n  negative/         9 cases\n  boundary/         6 cases\n  ledger_integrity/ 4 cases\n  duplicates/       3 cases\n  concurrency/      3 cases\n  recovery/         5 cases"},
    {"section":"Practical: a financial test suite","question":"What is this test report missing, according to the practical?","options":["Which cases passed","Which cases failed","The risk of each failure","The date of the run"],"correct":2,"explanation":"The practical's report says what passed, what failed and the risk of each failure; there is no risk rating for TC-03 or TC-04.","code":"Financial test run  2026-12-10\nTC-01  positive deposit           PASS\nTC-02  negative amount            PASS\nTC-03  limit + 0.01               FAIL\nTC-04  duplicate retry            FAIL\nTC-05  ledger integrity EOD       PASS"},
    {"section":"Practical: a financial test suite","question":"Which case in this suite is a concurrency test?","options":["TC-40","TC-41","TC-43","TC-44"],"correct":1,"explanation":"Two withdrawals at the same moment on one account is a concurrency test; TC-40 is a duplicate test, TC-42 reconciliation, TC-43 recovery and TC-44 a boundary test.","code":"TC-40  send the same transfer request twice\nTC-41  withdraw 80 twice at the same moment from 100\nTC-42  match our records against the processor file\nTC-43  kill the service between debit and credit\nTC-44  transfer exactly the daily limit"},
    {"section":"Practical: a financial test suite","question":"Which line best fits the report the practical asks for?","options":["TC-12 FAIL","TC-12 FAIL: retried transfer posts twice","TC-12 FAIL: retry posts twice; risk high","TC-12 run at 10:42 by the CI pipeline"],"correct":2,"explanation":"The practical's report says what passed, what failed and the risk of each failure; only one line gives the result, the finding and its risk."},
    {"section":"Functional testing","question":"Rule: transfers must be at least 1.00 and at most 5,000.00. Which set tests both boundaries?","options":["1.00, 2,500.00, 4,000.00, 5,000.00","0.99, 1.00, 5,000.00, 5,000.01","0.00, 1.00, 2.00, 3.00","1.01, 4,999.99, 6,000.00, 10,000.00"],"correct":1,"explanation":"Boundary tests take values at the edges: just below and at the minimum, and at and just above the maximum."},
    {"section":"Practical: a financial test suite","question":"What result and risk should the report give for this case?","options":["PASS, since both withdrawals were processed","FAIL, low risk, since only 60.00 is involved","PASS, low risk, since the balance is still recorded","FAIL, high risk, since the account was overdrawn"],"correct":3,"explanation":"The concurrency test must prove two withdrawals can't overdraw an account; ending at -60.00 with no overdraft allowed is a failure that moves real money.","code":"TC-41  concurrency\n  start balance        100.00\n  withdraw 80.00  x2 at the same moment\n  results              OK, OK\n  end balance          -60.00\n  overdraft allowed    no"},
    {"section":"Failure and recovery testing","question":"Which outcome passes this duplicate-request test?","options":["One transfer posted, balance 700.00, one status COMPLETED","No transfer posted, balance 1,000.00, both FAILED","Two transfers posted, balance 400.00, both COMPLETED","One transfer posted, balance 700.00, two records COMPLETED"],"correct":0,"explanation":"Only one transfer should move the money, leaving 700.00, with a single completed transfer; posting twice moves extra money, and posting none or two records leaves the statuses wrong.","code":"Test: same transfer sent twice\n  request 1  ref=xyz-9  amount=300.00\n  request 2  ref=xyz-9  amount=300.00  (retry after timeout)\n  start balance 1,000.00\nPass if no money is lost or created and statuses are correct"},
    {"section":"Non-functional testing","question":"What does this performance test plan leave out, according to the lesson?","options":["A security scan, since load tests must include one","A run at peak volume, since only the average is tested","A UAT sign-off, since business users must run load tests","A longer duration, since 30 minutes is under the limit"],"correct":1,"explanation":"Performance and load testing checks the system meets its targets at expected and peak volumes; this plan never tests the 600 tx/s month-end peak.","code":"Performance test plan: transfers API\n  Load:      150 tx/s (normal daily average)\n  Duration:  30 minutes\n  Target:    95% of requests under 1 s\n  Data:      synthetic accounts, simulated funds\nKnown: month-end payroll peaks at 600 tx/s"},
  ] as SeedQuestion[]).map(retireAt([1,2,3,5,13,20,21,24,32,33,40,45,46,47,48])),
};
