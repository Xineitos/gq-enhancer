import type { Lesson } from "../types";

// SDET — QA Foundations & Test Management, Test Design Techniques
export const sdetQaLessons: Lesson[] = [
  {
    slug: "test-levels-and-types",
    title: "Test Levels and Types",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Every test you write sits at a level (how much of the system it exercises) and has a type (what quality it checks). Use case 1: A bug slips into production because every test was an end-to-end UI test — slow, flaky and run only nightly — when a unit test would have caught it in seconds. Use case 2: A release passes all functional tests but falls over under Black Friday traffic because nobody ran non-functional (performance) tests. Use case 3: In an interview you're asked to design a test strategy — naming the levels and the test pyramid is the expected starting point. The GQ checks that you can place a test at the right level and tell functional from non-functional testing.",
      },
      {
        heading: "The Four Test Levels",
        content:
          "Unit testing checks the smallest testable piece (a method or class) in isolation, usually written by developers and run on every build. Integration testing checks that units or services work together — a repository talking to a real database, or two microservices exchanging messages. System testing checks the complete, integrated application against the requirements in an environment close to production. Acceptance testing (UAT) checks that the system meets business needs and is ready to release — usually performed or signed off by users, product owners or customers. Alpha testing happens in-house; beta testing is done by real users in their own environment.",
      },
      {
        heading: "The Test Pyramid",
        content:
          "The pyramid says: many fast unit tests at the bottom, fewer integration/service tests in the middle, and a small number of slow end-to-end UI tests at the top. Lower tests are cheaper to write, faster to run and point straight at the broken code. An 'ice-cream cone' (mostly UI tests, few unit tests) is the classic anti-pattern: a full run takes hours, so bugs are found late, and UI tests fail randomly on timing and layout changes, so the team learns to ignore red results.",
        code: `        /\\        E2E / UI      — few, slow, brittle
       /  \\
      /----\\      Integration / API — some
     /      \\
    /--------\\    Unit          — many, fast, cheap`,
      },
      {
        heading: "Functional vs Non-Functional Testing",
        content:
          "Functional testing checks what the system does — does login succeed with valid credentials, does the cart total update? Non-functional testing checks how well it does it: performance (load, stress, spike, endurance/soak), security, usability, accessibility, compatibility, reliability and recoverability. Load testing applies expected traffic; stress testing pushes beyond capacity to find the breaking point; soak testing runs a normal load for hours to find slow-building problems such as memory leaks, which a 10-minute test never shows.",
      },
      {
        heading: "Other Common Test Types",
        content:
          "Smoke testing is a quick, shallow check that the build's critical paths work before deeper testing. Sanity testing is a narrow check that a specific fix or change works. Regression testing re-runs existing tests to make sure new changes didn't break old behaviour — the main target for automation, because the same tests are repeated after every change and running them by hand would take days. Black-box testing uses only inputs and outputs (no knowledge of code); white-box testing uses knowledge of the code (e.g. branch coverage); grey-box mixes both. Exploratory testing is simultaneous learning, test design and execution without scripted cases.",
      },
      {
        heading: "Static vs Dynamic Testing",
        content:
          "Dynamic testing executes the software. Static testing examines artifacts without running them — reviews of requirements, code reviews, walkthroughs, inspections and static analysis tools (linters, SonarQube). Static testing finds defects earliest, when they're cheapest to fix — a wrong rule caught in a requirements review is a quick edit, but caught after release it means recoding, retesting and redeploying. Moving testing earlier like this is the idea behind 'shift-left' testing.",
      },
    ],
  },
  {
    slug: "verification-and-validation",
    title: "Verification and Validation",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Verification asks 'are we building the product right?' and validation asks 'are we building the right product?'. Use case 1: Code perfectly matches the spec, but the spec misunderstood the customer — verification passed, validation failed. Use case 2: A requirements review catches a contradiction before a line of code is written — that's verification, and it saved weeks. Use case 3: UAT shows users can't find the checkout button — the product works as designed but doesn't meet their needs. The GQ asks you to tell the two apart and match activities to each.",
      },
      {
        heading: "Verification — Building It Right",
        content:
          "Verification checks that each work product conforms to its specification and standards. It is mostly static: requirement reviews, design reviews, code reviews, walkthroughs, inspections and static analysis. It happens throughout development, is often done by the team (developers, QA, architects), and catches defects early, before other work is built on top of them and the fix gets expensive. The question it answers: does this artifact match what the previous phase said it should be?",
      },
      {
        heading: "Validation — Building the Right Thing",
        content:
          "Validation checks that the finished product meets the user's real needs and intended use. It is dynamic: executing the software through system testing, acceptance testing (UAT), beta testing and usability testing. It usually happens later and involves end users or business stakeholders. The question it answers: does this solve the user's problem?",
      },
      {
        heading: "The V-Model",
        content:
          "The V-model pairs each development phase on the left with a test level on the right: requirements ↔ acceptance testing, system design ↔ system testing, architecture ↔ integration testing, detailed design ↔ unit testing. The left side is where verification activities (reviews) happen; test planning for each right-side level starts as soon as its left-side phase is done. It shows that testing is planned early, not bolted on at the end.",
        code: `Requirements ───────────────── Acceptance Testing
  System Design ──────────── System Testing
    Architecture ─────── Integration Testing
      Module Design ── Unit Testing
                 \\ Coding /`,
      },
      {
        heading: "Quick Comparison",
        content:
          "Verification: static, process-focused, early, 'does it match the spec?', reviews/inspections, finds defects before execution. Validation: dynamic, product-focused, later, 'does it meet the need?', running tests/UAT, finds gaps between product and expectations. You need both — a product can pass verification and still fail validation if the requirements were wrong.",
      },
    ],
  },
  {
    slug: "software-testing-life-cycle",
    title: "Software Testing Life Cycle",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "The STLC is the sequence of phases that structures testing work, each with entry and exit criteria. Use case 1: Testing starts before the requirements are clear and half the test cases get rewritten — requirement analysis was skipped. Use case 2: A manager asks 'are we done testing?' — exit criteria give an objective answer. Use case 3: An auditor asks for evidence of testing — the test closure report is that evidence. The GQ checks the phase order and what goes in and out of each.",
      },
      {
        heading: "The Six Phases",
        content:
          "1. Requirement Analysis — study requirements from a testing point of view, identify testable requirements, ask questions, and produce a requirement traceability matrix (RTM) draft. 2. Test Planning — define scope, approach, resources, schedule, tools, risks and entry/exit criteria; output is the test plan and effort estimate. 3. Test Case Development — write test cases, scripts and test data; review them. 4. Test Environment Setup — prepare hardware, software, data and access; run a smoke test to confirm readiness (can run in parallel with phase 3). 5. Test Execution — run tests, log results, raise defects, retest fixes and run regression. 6. Test Cycle Closure — evaluate exit criteria, report metrics, record lessons learned and archive testware.",
      },
      {
        heading: "Entry and Exit Criteria",
        content:
          "Entry criteria are the conditions that must be met before a phase starts — e.g. test execution needs a stable build deployed, an environment ready, and approved test cases. Exit criteria are the conditions that mark a phase complete — e.g. 95% of planned tests executed, no open critical/high defects, and agreed coverage reached. They make 'done' objective instead of a feeling.",
      },
      {
        heading: "STLC vs SDLC",
        content:
          "The SDLC covers the whole software lifecycle (requirements, design, build, test, deploy, maintain). The STLC is the testing process inside it. In Agile, STLC phases still happen but compressed into each sprint: testers analyse stories during refinement, plan and write tests while developers code, and execute continuously.",
      },
      {
        heading: "Key Metrics at Closure",
        content:
          "Common metrics include test cases planned vs executed vs passed, defect counts by severity and status, defect density (defects per size unit, e.g. per KLOC or per feature), defect leakage (defects found after release ÷ total), requirement coverage, and test effort. The closure report summarises these with a release recommendation.",
        code: `Defect leakage = defects found in production / (defects found in testing + production) × 100
Pass rate      = passed / executed × 100`,
      },
    ],
  },
  {
    slug: "test-artifacts",
    title: "Test Artifacts",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Test artifacts are the documents and assets that make testing repeatable and reviewable. Use case 1: A new tester joins mid-release and runs the regression suite on day one because the test cases are clear. Use case 2: A stakeholder asks what's in scope — the test plan answers it. Use case 3: A flaky automated test fails and the script plus test data let you reproduce it. The GQ checks what each artifact contains and how good test cases are written.",
      },
      {
        heading: "Test Plan and Test Strategy",
        content:
          "A test strategy is a high-level, often organisation- or programme-wide document: overall approach, test levels and types, tools, environments and standards. A test plan is project- or release-specific: scope (in and out), objectives, approach, resources and roles, schedule, environments, risks and mitigations, entry/exit criteria, deliverables. IEEE 829 is the classic template for test documentation (formally replaced by ISO/IEC/IEEE 29119-3, but many company templates still follow it).",
      },
      {
        heading: "Test Scenarios and Test Cases",
        content:
          "A test scenario is a high-level 'what to test' (e.g. 'verify login'). A test case is a detailed, executable set of steps for one condition. A good test case has: a unique ID, a title, preconditions, test data, numbered steps, expected result, and after execution an actual result and status. It should test one thing (so a failure points to one cause), be independent of other cases (so it still works when run alone or in a different order), and be clear enough for anyone to run.",
        code: `ID:            TC-LOGIN-003
Title:         Login fails with wrong password
Precondition:  User "ana@test.com" exists and is active
Steps:         1. Open /login  2. Enter ana@test.com / wrongPass  3. Click Sign in
Expected:      Error "Invalid email or password"; user stays on /login
Actual/Status: (filled in at execution)`,
      },
      {
        heading: "Test Scripts and Test Data",
        content:
          "A test script is the automated (or very detailed manual) implementation of test cases — e.g. a Selenium or REST Assured class. Test data is the input needed: valid and invalid values, boundary values, and data set up in databases. Good data is version-controlled or generated, and isolated per test — if two tests share and change the same record, one can break the other depending on run order. Never use real customer personal data (PII) unless masked: test environments are less protected, so it could leak, and privacy laws such as GDPR restrict its use.",
      },
      {
        heading: "Test Reports",
        content:
          "Test execution/status reports show progress during a cycle: executed vs planned, pass/fail counts, open defects by severity, blockers. The test summary (closure) report covers the whole cycle: what was tested, what wasn't and why, metrics, outstanding risks, and a go/no-go recommendation. Reports should be audience-appropriate — executives want risk and readiness, not 500 rows of test IDs.",
      },
      {
        heading: "Maintaining Artifacts",
        content:
          "Artifacts rot when requirements change: a test case still checking the old rule fails when there's no real bug, or passes while the new rule goes untested. Keep them in a test management tool (Jira + Xray/Zephyr, TestRail, Azure Test Plans), link them to requirements, review them when stories change, and retire obsolete cases. Version-control automated scripts alongside the application code.",
      },
    ],
  },
  {
    slug: "requirements-traceability",
    title: "Requirements Traceability",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Traceability links requirements to the tests that cover them and the defects found against them. Use case 1: A requirement changes — traceability shows exactly which test cases must be updated. Use case 2: Before release, a gap analysis shows two requirements have no tests at all. Use case 3: In regulated industries (finance, healthcare), auditors require proof every requirement was tested. The GQ checks forward, backward and bidirectional traceability and what an RTM contains.",
      },
      {
        heading: "The Requirements Traceability Matrix (RTM)",
        content:
          "An RTM is a table mapping each requirement ID to its test case IDs, execution status and related defect IDs. It's started during requirement analysis and updated through execution. It answers: is every requirement covered? Which requirements are failing? What's the impact of a change?",
        code: `| Req ID | Requirement           | Test Cases          | Status   | Defects  |
|--------|-----------------------|---------------------|----------|----------|
| R-101  | User can log in       | TC-001, TC-002      | Passed   | —        |
| R-102  | Lock after 5 failures | TC-003              | Failed   | BUG-217  |
| R-103  | Password reset email  | (none)              | Not run  | —        |  ← coverage gap`,
      },
      {
        heading: "Forward, Backward and Bidirectional",
        content:
          "Forward traceability maps requirements → test cases: it proves every requirement is tested (coverage). Backward traceability maps test cases → requirements: it proves every test has a reason to exist (no gold-plating or orphan tests). Bidirectional traceability does both, and usually extends to defects, so a defect can be traced to the test that found it and the requirement it affects.",
      },
      {
        heading: "Using Traceability",
        content:
          "Coverage analysis: find requirements with no tests. Impact analysis: when R-102 changes, update TC-003 and re-run it. Release decisions: report status per requirement rather than per test. Defect triage: a defect linked to a high-priority requirement gets more attention. Tools like Jira with Xray/Zephyr, Azure DevOps and TestRail maintain links automatically.",
      },
      {
        heading: "Traceability in Agile",
        content:
          "In Agile, user stories and their acceptance criteria are the requirements. Each acceptance criterion should map to at least one test (often an automated BDD scenario tagged with the story ID). Linking tests to stories in the tracker keeps traceability without a separate spreadsheet.",
      },
    ],
  },
  {
    slug: "defect-management",
    title: "Defect Management",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Finding bugs is only half the job — they must be reported clearly enough to be fixed, and tracked until closed. Use case 1: A bug report says 'checkout broken' and bounces back as 'cannot reproduce' — missing steps cost two days. Use case 2: A typo on the homepage is low severity but high priority because the CEO demos tomorrow. Use case 3: A defect is marked fixed but reappears — regression testing and the reopen status catch it. The GQ checks the lifecycle, report quality, and severity vs priority.",
      },
      {
        heading: "The Defect Lifecycle",
        content:
          "A typical flow: New → Assigned → Open (developer working) → Fixed → Retest (Ready for test) → Verified → Closed. Side paths: Rejected (not a bug / works as designed), Duplicate, Deferred (valid but postponed to a later release), Cannot Reproduce, and Reopened (the retest failed, back to the developer). Exact names vary by tool, but the tester confirms the fix before closure.",
        code: `New → Assigned → Open → Fixed → Retest → Verified → Closed
                 ↘ Rejected / Duplicate / Deferred      ↖
                                    Retest fails → Reopened`,
      },
      {
        heading: "Writing a Good Defect Report",
        content:
          "Include: a short, specific title (what fails, where, under what condition); environment (build, browser, OS, data); preconditions; numbered steps to reproduce; expected vs actual result; severity and priority; evidence (screenshots, logs, video, request/response); and the linked test case/requirement. One defect per report, so each can be fixed, retested and closed on its own — a report holding two bugs stays open until both are fixed. Be factual, not judgmental: blame puts developers on the defensive and slows the fix.",
        code: `Title:    Cart total ignores discount code when quantity > 9
Env:      Build 4.2.1, Chrome 131, staging
Steps:    1. Add 10× item SKU-55  2. Apply code SAVE10  3. View cart
Expected: Total = $90.00   Actual: Total = $100.00
Severity: Major   Priority: High   Evidence: cart.png, network.har`,
      },
      {
        heading: "Severity vs Priority",
        content:
          "Severity is the technical impact on the system (Critical/Blocker, Major, Minor, Trivial) — usually set by the tester. Priority is the business urgency of fixing it (P1–P4 / High–Low) — usually set by the product owner or lead. They're independent: high severity + low priority — a crash in a rarely-used admin report scheduled for retirement. Low severity + high priority — the company name misspelled on the landing page.",
      },
      {
        heading: "Defect Metrics and Triage",
        content:
          "Triage meetings review new defects, confirm validity, set priority and assign owners. Useful metrics: open defects by severity, defect density, defect leakage to production, mean time to fix, reopen rate (a high rate suggests poor fixes or unclear reports), and defect removal efficiency. Root cause analysis on escaped defects improves the process.",
      },
    ],
  },
  {
    slug: "equivalence-partitioning",
    title: "Equivalence Partitioning",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "You can't test every possible input, so you need a principled way to pick a few that represent the rest. Use case 1: An age field accepts 18–65 — instead of testing 100 values you test one valid and two invalid representatives. Use case 2: A shipping form treats domestic and international postcodes differently — each format is its own partition. Use case 3: Interviewers love 'how many test cases would you write for this field?'. The GQ checks identifying valid/invalid partitions and the minimum number of tests.",
      },
      {
        heading: "The Idea",
        content:
          "Equivalence partitioning (EP) divides input (or output) values into classes where the system should behave the same way for every value. If one value in a partition works, the others should too; if one fails, the others probably fail the same way. So you test one representative per partition. It's a black-box technique and applies to inputs, outputs, time ranges and configuration options.",
      },
      {
        heading: "Valid and Invalid Partitions",
        content:
          "For a field accepting integers 18–65: one valid partition (18–65) and two invalid partitions (below 18, above 65). You might add invalid partitions for non-numeric input, decimals or empty. Test one value from each: e.g. 30, 10, 70. Combine multiple valid partitions in one test where possible, but test each invalid partition on its own so one error doesn't mask another — a form that stops at the first error never checks the second invalid value, so a broken check there goes unnoticed.",
        code: `   invalid      |      valid       |    invalid
  ... 16 17     | 18 ......... 65  |  66 67 ...
  pick: 10      |   pick: 30       |  pick: 70     → 3 test cases minimum`,
      },
      {
        heading: "Worked Example",
        content:
          "Discount rules: orders under $50 get 0%, $50–$199.99 get 5%, $200+ get 10%, and negative amounts are rejected. Partitions: negative (invalid), 0–49.99, 50–199.99, 200+. Minimum EP tests: 4 — e.g. -5, 20, 100, 500. Outputs can be partitioned too: each discount level is an output partition that must be produced by at least one test.",
      },
      {
        heading: "Strengths and Limits",
        content:
          "EP drastically reduces test count while keeping coverage of each behaviour class. Its weakness is the edges: defects cluster at partition boundaries (off-by-one errors like > vs >=), which EP's mid-range picks may miss. That's why EP is almost always paired with boundary value analysis.",
      },
    ],
  },
  {
    slug: "boundary-value-analysis",
    title: "Boundary Value Analysis",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "Developers write if (age > 18) when they meant >= 18 all the time — and those bugs live exactly at the edges. Use case 1: A password must be 8–20 characters; testing 7, 8, 20 and 21 catches the off-by-one. Use case 2: A free-shipping threshold of $50 charges shipping at exactly $50.00 — BVA finds it, a test at $70 doesn't. Use case 3: Date ranges (end of month, leap years) are boundaries too. The GQ asks you to list the boundary values for a range.",
      },
      {
        heading: "The Idea",
        content:
          "Boundary value analysis (BVA) tests values at and immediately around the edges of each equivalence partition, because defects concentrate there. It builds on equivalence partitioning: first find the partitions, then test their boundaries. It applies to ordered data: numbers, lengths, dates, counts.",
      },
      {
        heading: "Two-Value vs Three-Value BVA",
        content:
          "Two-value (2-point) BVA tests each boundary and its nearest neighbour in the adjacent partition: for 18–65 → 17, 18, 65, 66. Three-value (3-point) BVA tests each boundary plus the values just below and just above it: 17, 18, 19 and 64, 65, 66. Three-value is more thorough and catches mistakes like == instead of >= right at the boundary: if the lower check is written as age == 18, the lower-boundary tests 17 and 18 still give the right answers, and only 19 shows that valid ages are wrongly rejected. (Two-value BVA may still trip over the bug elsewhere, for example at 65, but not where it was made.)",
        code: `Valid range 18–65 (integers)
2-value BVA: 17 | 18 ... 65 | 66            → 4 tests
3-value BVA: 17 18 19 ... 64 65 66          → 6 tests`,
      },
      {
        heading: "Choosing the Step",
        content:
          "The 'nearest neighbour' depends on precision. Integers: ±1. Money with cents: ±0.01 ($49.99, $50.00). Strings: length ±1 character. Dates: ±1 day (and watch month and year ends). Always ask what precision the field actually stores.",
      },
      {
        heading: "Worked Example",
        content:
          "A username must be 3–15 characters. 2-value BVA lengths: 2, 3, 15, 16. Add EP representatives (e.g. 8 valid, empty invalid) and you have a compact, high-yield set. For a single threshold such as 'free shipping at $50 or more', boundaries are $49.99 and $50.00.",
      },
      {
        heading: "Limits",
        content:
          "BVA only makes sense when values have an order. It doesn't cover combinations of conditions — when business rules depend on several inputs together, use decision tables. Also, boundaries can be hidden (internal limits such as a 255-character database column), so ask about storage and API limits, not just the UI rule.",
      },
    ],
  },
  {
    slug: "decision-tables",
    title: "Decision Tables",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "When behaviour depends on combinations of conditions, it's easy to miss one. Use case 1: Loan approval depends on credit score, income and existing debt — a decision table shows all 8 combinations and exposes a case nobody specified. Use case 2: An insurance discount applies to students OR non-smokers, but not both? The table forces the business to decide. Use case 3: The GQ gives you conditions and asks how many rules (columns) there are, or which action applies.",
      },
      {
        heading: "Structure",
        content:
          "A decision table has conditions (inputs) and actions (outputs) as rows, and rules as columns. Each rule is one combination of condition values and the resulting actions. With n binary (true/false) conditions, the full table has 2^n rules. Each rule becomes at least one test case.",
        code: `Conditions          R1  R2  R3  R4
Valid card?          T   T   F   F
Sufficient funds?    T   F   T   F
------------------------------------
Approve payment      X
Decline: funds           X
Decline: card                X   X`,
      },
      {
        heading: "Building One",
        content:
          "1. List the conditions and their possible values. 2. Compute the number of combinations (2^n for binary). 3. Fill the condition rows systematically (halve the alternating pattern each row) so every combination appears exactly once and none is missed. 4. Determine the action for each rule from the requirements — gaps or contradictions here are defects in the requirements. 5. Turn each rule into a test.",
      },
      {
        heading: "Collapsing Rules",
        content:
          "If a condition doesn't affect the outcome in some rules, mark it '–' (don't care) and merge those rules. In the example above, an invalid card is declined regardless of funds, so R3 and R4 collapse into one rule: valid card = F, funds = –. This reduces test count without losing coverage of distinct behaviours.",
      },
      {
        heading: "When to Use Them",
        content:
          "Use decision tables for business rules with multiple interacting conditions: pricing, eligibility, permissions, validation logic. They complement EP and BVA (which handle single inputs) and pair well with state transition testing (which handles sequences). They're also a great communication tool with product owners because they make ambiguity visible.",
      },
    ],
  },
  {
    slug: "risk-based-testing",
    title: "Risk-Based Testing",
    sections: [
      {
        heading: "Why should you know this?",
        content:
          "There's never time to test everything, so you test what matters most first. Use case 1: Release is in two days and the regression suite takes five — risk-based prioritisation picks the critical third. Use case 2: Payment processing gets deep testing; the 'about us' page gets a smoke check. Use case 3: A stakeholder asks why a feature wasn't tested much — the risk assessment documents the decision. The GQ checks risk = likelihood × impact and how risk drives test depth and order.",
      },
      {
        heading: "What Is Risk?",
        content:
          "A risk is something that might happen and would have a negative effect. Product (quality) risks are about the software failing — wrong calculations, security holes, poor performance. Project risks threaten the project itself — late environments, staff shortages, vendor delays. Risk level is usually likelihood (probability of failure) × impact (damage if it fails).",
        code: `Risk score = Likelihood (1–5) × Impact (1–5)

Feature            Likelihood  Impact  Score  Test depth
Payment capture        4          5     20    Extensive + automated
Password reset         3          4     12    Thorough
Profile avatar         2          1      2    Smoke only`,
      },
      {
        heading: "Assessing Likelihood and Impact",
        content:
          "Likelihood rises with complexity, new technology, frequent changes, inexperienced teams, many integrations and a history of defects. Impact rises with financial loss, safety, legal/regulatory exposure, number of affected users, and reputational damage. Assessment should involve business, development and QA — testers alone underestimate business impact (they rarely see the financial, legal or reputational cost of a failure), and developers know which code is fragile.",
      },
      {
        heading: "Using Risk to Plan Testing",
        content:
          "High-risk areas get tested earliest, with more techniques, more test cases, more experienced testers and more automation. Low-risk areas get lighter coverage. Execution order follows risk so that if time runs out, the most important tests are already done. Risk also informs exit criteria and the release recommendation: 'all high-risk items tested and passed, two medium risks accepted'.",
      },
      {
        heading: "Mitigation and Monitoring",
        content:
          "Testing is a mitigation that reduces uncertainty about product risk. Keep a risk register, revisit it as the project changes (new features, defect trends), and report residual risk — what's still untested or failing — so stakeholders make informed go/no-go decisions.",
      },
    ],
  },
];
