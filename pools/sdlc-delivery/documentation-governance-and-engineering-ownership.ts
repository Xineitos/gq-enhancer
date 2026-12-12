import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "documentation-governance-and-engineering-ownership",
  "idPrefix": "sdlc.ownership",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "What is the ultimate test of your work according to this lesson?",
      "options": ["How much code you shipped this quarter", "Another team can run and change it without you", "How quickly features reached production", "How many tickets you closed on time"],
      "correct": 1,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "An on-call engineer fixes a 3 a.m. outage without waking the original developer. What made it possible?",
      "options": [
        "A logo",
        "A changelog only",
        "A runbook",
        "Luck"
      ],
      "correct": 2,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "Leadership decides what to fix first using a list of known shortcuts. What is that list?",
      "options": ["A changelog", "A README", "A user guide", "A tech debt register"],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "Documentation as code",
      "question": "What is documentation as code?",
      "options": ["Writing docs only as code comments", "Exporting docs to PDF for each release", "Generating docs automatically, with no review", "Versioning docs beside the code, reviewed and checked"],
      "correct": 3,
      "explanation": "Docs as code."
    },
    {
      "section": "Documentation as code",
      "question": "What is a single source of truth?",
      "options": ["Several synced copies of each doc", "A wiki page anyone can edit freely", "One authoritative place per topic", "A pinned message in the team chat"],
      "correct": 2,
      "explanation": "SSOT."
    },
    {
      "section": "Documentation as code",
      "question": "Why give documentation an owner?",
      "options": ["So someone can be blamed for errors", "Someone keeps it accurate", "So the doc has an author's name on it", "Docs don't really need owners"],
      "correct": 1,
      "explanation": "Ownership."
    },
    {
      "section": "Documentation as code",
      "question": "Setup steps live in the README, a wiki and a chat pin, and they differ. What's missing?",
      "options": ["A single source of truth", "More copies, kept in sync", "A clearer page layout", "A changelog for the wiki"],
      "correct": 0,
      "explanation": "SSOT."
    },
    {
      "section": "Documentation as code",
      "question": "What can automatic checks on docs catch?",
      "options": ["Nothing a reviewer wouldn't spot", "Broken links and outdated sections", "Spelling mistakes only", "Production server outages"],
      "correct": 1,
      "explanation": "Automated validation."
    },
    {
      "section": "Operational documentation",
      "question": "What is an operational runbook?",
      "options": ["A marketing launch plan", "Steps for routine tasks and incidents", "A test results report", "A user story with acceptance criteria"],
      "correct": 1,
      "explanation": "Runbook."
    },
    {
      "section": "Operational documentation",
      "question": "What does a troubleshooting guide contain?",
      "options": ["Symptoms, causes and fixes", "Release dates and versions", "Team members' names", "Feature marketing copy"],
      "correct": 0,
      "explanation": "Troubleshooting."
    },
    {
      "section": "Operational documentation",
      "question": "What does security and compliance documentation cover?",
      "options": ["Controls, data handling and audit evidence", "UI design guidelines and colours", "Team rota and on-call schedule", "API endpoints and their parameters"],
      "correct": 0,
      "explanation": "Compliance docs."
    },
    {
      "section": "Operational documentation",
      "question": "'Disk full on the reporting server: steps 1–6 to clear it' belongs in which document?",
      "options": ["An architecture decision record", "A user guide for staff", "An operational runbook", "An entity relationship diagram"],
      "correct": 2,
      "explanation": "Runbook."
    },
    {
      "section": "Operational documentation",
      "question": "'Users see error E42 → cause: expired token → fix: re-login' belongs in which document?",
      "options": ["The release changelog", "An architecture decision record", "A troubleshooting guide", "The system test plan"],
      "correct": 2,
      "explanation": "Troubleshooting."
    },
    {
      "section": "Operational documentation",
      "question": "An auditor asks how customer data is protected. Which documentation helps?",
      "options": ["The end-user guide", "The release changelog", "Security and compliance docs", "The repository README only"],
      "correct": 2,
      "explanation": "Compliance."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "What is a technical debt register?",
      "options": ["A list of the company's loans and repayments", "A count of open bugs, and nothing more", "A roster of the team's skills and gaps", "Known shortcuts, their impact and the plan"],
      "correct": 3,
      "explanation": "Debt register."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "What three things does a debt register record for each item?",
      "options": ["Only the author of each item", "The weakness, its impact and the plan", "Only the date it was found", "The cost to fix, and nothing else"],
      "correct": 1,
      "explanation": "Contents."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "What is knowledge transfer?",
      "options": ["Copying the files onto the new team's share", "Removing old code before the team leaves", "Sharing understanding via docs, walkthroughs, pairing", "Hiring someone who already knows the system"],
      "correct": 2,
      "explanation": "Knowledge transfer."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "Which methods does the lesson name for knowledge transfer?",
      "options": ["Email updates, and nothing else", "Status meetings only", "Recorded videos only", "Docs, walkthroughs and pairing"],
      "correct": 3,
      "explanation": "Methods."
    },
    {
      "section": "Handover and retrospectives",
      "question": "What is an engineering handover?",
      "options": ["Leaving the project with little notice", "Archiving the repository for the new team", "Giving the new team all they need to own it", "Launching the product to customers"],
      "correct": 2,
      "explanation": "Handover."
    },
    {
      "section": "Handover and retrospectives",
      "question": "What is a post-release retrospective?",
      "options": ["A session to find who caused issues", "A release party for the team", "The production deployment itself", "A review of what went well and to improve"],
      "correct": 3,
      "explanation": "Retrospective."
    },
    {
      "section": "Handover and retrospectives",
      "question": "What should a retrospective produce?",
      "options": ["A list of complaints about the release", "Actions that improve the next release", "A summary of who missed deadlines", "An updated project logo"],
      "correct": 1,
      "explanation": "Actions."
    },
    {
      "section": "Practical: hand over an application",
      "question": "What is the goal of the handover practical?",
      "options": ["The original team stays on call indefinitely", "Another team runs it with no verbal help", "The app is retired after the handover", "The new team rebuilds it from scratch"],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Practical: hand over an application",
      "question": "In the practical, what does every question the receiving team has to ask represent?",
      "options": ["A success — they're engaged", "Nothing — it's expected", "A gap to fix in the docs", "A gap in their skills"],
      "correct": 2,
      "explanation": "Gaps."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "What kind of application does the capstone suggest?",
      "options": ["A service booking and management platform", "A browser-based multiplayer video game", "A shared budgeting spreadsheet", "A static marketing brochure site"],
      "correct": 0,
      "explanation": "Capstone."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "How does the capstone application develop over the course?",
      "options": ["It stays a single landing page throughout", "Front end, back end, DB → tested, documented, releasable", "It's rebuilt from scratch every single week", "It's a prototype that's never fully finished"],
      "correct": 1,
      "explanation": "Growth."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "How many deliverable areas does the capstone have?",
      "options": ["Four: integration, testing/UAT, docs, readiness", "Two: the working code and its documentation", "Five: one per phase of the lifecycle", "Three: build, test and deploy the app"],
      "correct": 0,
      "explanation": "Four areas."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "Which deliverable belongs to production readiness?",
      "options": [
        "A defect register",
        "An ADR",
        "A CI/CD pipeline",
        "A user guide"
      ],
      "correct": 2,
      "explanation": "Area."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "Which deliverable belongs to testing and UAT?",
      "options": ["A requirements traceability matrix", "A rollback plan for the release", "An operational runbook for support", "A CI/CD pipeline for deployments"],
      "correct": 0,
      "explanation": "Area."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "Which deliverable belongs to documentation?",
      "options": [
        "Architecture Decision Records",
        "Integration test evidence",
        "Stakeholder sign-off",
        "A deployment plan"
      ],
      "correct": 0,
      "explanation": "Area."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "Which deliverable belongs to integration?",
      "options": ["Release notes for the version", "An integration error-handling strategy", "A user guide for the customers", "A defect register from the UAT round"],
      "correct": 1,
      "explanation": "Area."
    },
    {
      "section": "Assessment and completion",
      "question": "Which assessment area carries 20% alongside the capstone?",
      "options": ["Knowledge checks, on their own", "Documentation, on its own", "Integration, on its own", "Testing and UAT (with practicals)"],
      "correct": 3,
      "explanation": "Weights."
    },
    {
      "section": "Assessment and completion",
      "question": "What weight do knowledge checks and quizzes carry?",
      "options": [
        "10%",
        "50%",
        "20%",
        "0%"
      ],
      "correct": 0,
      "explanation": "Weights."
    },
    {
      "section": "Assessment and completion",
      "question": "What does completion require?",
      "options": ["An overall average pass mark", "Attendance at every session", "Level 3 (Independent) in each core area", "A high score on the final quiz"],
      "correct": 2,
      "explanation": "Completion."
    },
    {
      "section": "Assessment and completion",
      "question": "Can a high quiz score make up for being unable to integrate, test or document independently?",
      "options": [
        "Yes",
        "Only above 90%",
        "No",
        "Only for documentation"
      ],
      "correct": 2,
      "explanation": "Competency."
    },
    {
      "section": "Assessment and completion",
      "question": "What is the ultimate test described in the lesson?",
      "options": ["Your code is the most extensive in the team", "You finished before everyone else did", "Others can run, test and extend it without you", "You wrote the most documentation pages"],
      "correct": 2,
      "explanation": "Ultimate test."
    },
    {
      "section": "Assessment and completion",
      "question": "What weight does documentation quality carry?",
      "options": [
        "5%",
        "15%",
        "30%",
        "50%"
      ],
      "correct": 1,
      "explanation": "Weights."
    },
    {
      "section": "Assessment and completion",
      "question": "What weight does integration competency carry?",
      "options": [
        "25%",
        "5%",
        "40%",
        "15%"
      ],
      "correct": 3,
      "explanation": "Weights."
    },
    {
      "section": "Level 3 exit criteria",
      "question": "Which is a Level 3 exit criterion?",
      "options": ["Independently run integration, testing, UAT, docs, release", "Write a README with some guidance from a senior", "Run manual tests with help from a mentor", "Learn what an API is and how it's called"],
      "correct": 0,
      "explanation": "Level 3."
    },
    {
      "section": "Level 3 exit criteria",
      "question": "What must a Level 3 engineer communicate?",
      "options": ["Only good news, to keep morale up", "Nothing — leads communicate risk", "Only deadlines and dates", "Risks, with evidence for decisions"],
      "correct": 3,
      "explanation": "Communication."
    },
    {
      "section": "Documentation as code",
      "question": "A doc change is reviewed in the same pull request as the code. Which practice is this?",
      "options": [
        "Knowledge transfer only",
        "Retrospective",
        "Canary release",
        "Documentation as code"
      ],
      "correct": 3,
      "explanation": "Docs as code."
    },
    {
      "section": "Operational documentation",
      "question": "Name the three kinds of operational documentation in the lesson.",
      "options": ["Runbooks, troubleshooting guides, security/compliance docs", "ERDs, ADRs and the software requirements specification", "Unit, system and user acceptance test plans", "Changelogs, READMEs and release notes"],
      "correct": 0,
      "explanation": "Three kinds."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "Why record technical debt instead of just remembering it?",
      "options": ["So someone can be held responsible", "So it can be prioritised and planned", "It's only needed for audits", "Debt doesn't really matter"],
      "correct": 1,
      "explanation": "Visibility."
    },
    {
      "section": "Handover and retrospectives",
      "question": "When does a post-release retrospective happen?",
      "options": [
        "Before any planning",
        "Never",
        "During the release only",
        "After a release"
      ],
      "correct": 3,
      "explanation": "Timing."
    },
    {
      "section": "Documentation as code",
      "question": "Why does every doc need an owner?",
      "options": ["Owners make docs longer and richer", "Without one, docs drift out of date", "Markdown requires an owner field", "It's only needed for audits"],
      "correct": 1,
      "explanation": "Drift."
    },
    {
      "section": "Practical: hand over an application",
      "question": "The receiving team needs a call to find out how to deploy. What should happen next?",
      "options": ["Nothing — calls are normal", "Schedule regular calls instead", "Add the deploy steps to the docs", "Have the original team deploy it"],
      "correct": 2,
      "explanation": "Fix gaps."
    },
    {
      "section": "Assessment and completion",
      "question": "Why require Level 3 in each core area instead of an average?",
      "options": ["Averages are hard to calculate fairly", "It's an arbitrary course rule", "Strength in one can't hide a gap in another", "To make completion easier"],
      "correct": 2,
      "explanation": "Competency gates."
    },
    {
      "section": "Technical debt and knowledge transfer",
      "question": "Pairing a new engineer with the system's expert is which practice?",
      "options": [
        "Technical debt",
        "Knowledge transfer",
        "Canary release",
        "Smoke testing"
      ],
      "correct": 1,
      "explanation": "Pairing."
    },
    {
      "section": "Operational documentation",
      "question": "Which document would on-call engineers rely on during an incident?",
      "options": [
        "A user guide",
        "A changelog",
        "A runbook",
        "An ERD"
      ],
      "correct": 2,
      "explanation": "Runbook."
    },
    {
      "section": "Why should you know this?",
      "question": "Why does a complete handover help you personally?",
      "options": ["It keeps you on call for the system", "You can move to new work cleanly", "It doesn't help you personally", "It removes your name from the code"],
      "correct": 1,
      "explanation": "Use case 3."
    },
    {
      "section": "Capstone: a production-ready application",
      "question": "Which deliverable proves the business accepted the system?",
      "options": ["A CI/CD pipeline", "Stakeholder sign-off", "An ADR", "A runbook"],
      "correct": 1,
      "explanation": "Sign-off."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which of the lesson's use cases does this show?","options":["A runbook letting on-call fix an outage alone","A debt register helping leadership choose fixes","A handover letting a developer move on cleanly","A retrospective turning lessons into actions"],"correct":0,"explanation":"Use case 1: a runbook lets the on-call engineer fix a 3 a.m. outage without waking the original developer.","code":"03:10  alert: booking-api disk 98% full\n03:12  on-call opens the runbook \"booking-api: disk full\"\n03:14  step 3: rotate and compress old logs\n03:20  disk at 41%, alert clears\nOriginal developer: not contacted"},
    {"section":"Why should you know this?","question":"Leadership must choose one item to fix first. Which does this register point to?","options":["D1","D2","D3","D4"],"correct":2,"explanation":"Use case 2: a technical debt register records impact and plans, helping leadership decide what to fix first; D3 has the highest impact.","code":"Tech debt register\n  ID  Weakness                    Impact   Plan\n  D1  few tests on refund rules   Medium   add tests, Q3\n  D2  old logging library         Low      upgrade, Q4\n  D3  shared admin password       High     per-user logins, Q2\n  D4  messy CSS in the footer     Low      tidy up, later"},
    {"section":"Why should you know this?","question":"Which of these is NOT one of the lesson's three use cases?","options":["A runbook helps on-call fix a 3 a.m. outage","A feature flag turns off a broken feature fast","A debt register helps leadership pick fixes","A complete handover lets you move on cleanly"],"correct":1,"explanation":"The three use cases are a runbook for a 3 a.m. outage, a technical debt register for leadership and a complete handover."},
    {"section":"Why should you know this?","question":"Measured against the lesson's ultimate test, what does this show?","options":["It passes: Ana answered each call and fixed things","The test only applies to code that is under review","Nothing: calling the original developer is normal","It fails: others can't run or change it without Ana"],"correct":3,"explanation":"The ultimate test is whether another team can run and change the work without you; here they could not.","code":"Week 1: Ana (original developer) moves to another team\nWeek 2: billing-svc fails; on-call can't find any steps\nWeek 2: Ana called in from her other project for 2 hours\nWeek 3: a config change is needed; nobody knows where\nWeek 3: Ana called in again"},
    {"section":"Documentation as code","question":"Which practice does this pull request show?","options":["Knowledge transfer by pairing","A post-release retrospective","Documentation as code","A technical debt register"],"correct":2,"explanation":"Documentation as code keeps docs in version control next to the code, reviews them the same way and checks them automatically.","code":"Pull request #418: change payment retry limit 3 to 5\n  Files changed:\n    src/payments/client.ts\n    docs/payments/runbook.md   (retry section updated)\n  Reviewers: 2 approvals\n  CI: docs check passed"},
    {"section":"Documentation as code","question":"Which fix matches the lesson?","options":["One source of truth for it, with a named owner","Keep all three copies and sync them by hand","Add a fourth copy on the shared drive as well","Delete the README and keep the wiki page only"],"correct":0,"explanation":"There should be one source of truth for each topic, with a clear owner responsible for keeping it accurate.","code":"\"How to deploy\" is written in:\n  README.md (repo)        updated 2 days ago\n  team wiki page          updated 8 months ago\n  pinned chat message     updated 1 year ago\nOwner of the topic: nobody named"},
    {"section":"Documentation as code","question":"In documentation as code, how are documentation changes reviewed?","options":["By the tech writer after release","In a monthly docs meeting only","By customers via feedback forms","The same way as code changes"],"correct":3,"explanation":"Documentation as code keeps docs next to the code and reviews them in the same way."},
    {"section":"Documentation as code","question":"Which statement about documentation as code is FALSE?","options":["Docs are kept in version control","Docs live in a separate system from the code","Docs are reviewed the same way as code","Docs are checked automatically"],"correct":1,"explanation":"Documentation as code keeps docs in version control next to the code, not in a separate system."},
    {"section":"Documentation as code","question":"Which docs are most at risk of going out of date?","options":["The architecture docs","The runbooks","The API docs","The onboarding guide"],"correct":0,"explanation":"Each topic needs a clear owner responsible for keeping it accurate; the architecture docs have none.","code":"Documentation owners\n  docs/runbooks/        platform team\n  docs/api/             payments team\n  docs/onboarding.md    team leads\n  docs/architecture/    (no owner)"},
    {"section":"Operational documentation","question":"What kind of document is this?","options":["A troubleshooting guide","Compliance documentation","An operational runbook","A technical debt register"],"correct":2,"explanation":"An operational runbook gives step-by-step procedures for routine tasks and incidents.","code":"Runbook: reporting-db replica lag\n  When: alert \"replica lag over 5 min\"\n  1. Check lag on the dashboard \"DB / Replicas\"\n  2. If lag is rising, pause the nightly export job\n  3. Wait until lag is under 30s\n  4. Resume the export job; note the time in the incident log"},
    {"section":"Operational documentation","question":"Going by its structure, which kind of document is this?","options":["An operational runbook","A troubleshooting guide","A technical debt register","A post-release retrospective"],"correct":1,"explanation":"Troubleshooting guides list symptoms, causes and fixes for common problems.","code":"Symptom: users see \"Session expired\" every 5 minutes\n  Cause 1: server clocks are out of sync\n    Fix: enable time sync on the app servers\n  Cause 2: token lifetime set to 300s in config\n    Fix: restore the lifetime to 3600s"},
    {"section":"Operational documentation","question":"Who is this document mainly built for, according to the lesson?","options":["On-call engineers fixing a 3 a.m. outage","New developers setting up the app locally","Users learning how to book a service","Auditors checking the controls and evidence"],"correct":3,"explanation":"Security and compliance documentation covers controls, data handling and evidence for audits.","code":"Doc: customer data handling\n  Controls:   data encrypted at rest and in transit\n  Access:     support staff read-only, all access logged\n  Retention:  deleted after 7 years\n  Evidence:   quarterly access review reports (attached)"},
    {"section":"Operational documentation","question":"An incident runbook says only \"restart the service as usual\". What is the problem?","options":["It is far too detailed for a routine incident","Runbooks should list causes rather than steps","It isn't step by step, so on-call can't follow it","Restart steps belong in compliance documents"],"correct":2,"explanation":"Operational runbooks are step-by-step procedures for routine tasks and incidents."},
    {"section":"Operational documentation","question":"Which pairing of document and contents matches the lesson?","options":["Troubleshooting guide: symptoms, causes, fixes","Runbook: controls, data handling, audit evidence","Compliance docs: steps for routine daily tasks","Debt register: walkthroughs and pairing notes"],"correct":0,"explanation":"Troubleshooting guides hold symptoms, causes and fixes; runbooks hold step-by-step procedures; compliance docs hold controls, data handling and audit evidence."},
    {"section":"Technical debt and knowledge transfer","question":"What is missing for this to be a useful register entry?","options":["The name of the person who raised it","The month in which it was raised","A description of the shortcut taken","Its impact and the plan to address it"],"correct":3,"explanation":"A technical debt register records known shortcuts and weaknesses, their impact and the plan to address them.","code":"Debt item TD-07\n  Shortcut:   payment retries hard-coded to 3\n  Impact:     (blank)\n  Plan:       (blank)\n  Raised by:  Sam, March"},
    {"section":"Technical debt and knowledge transfer","question":"Which three knowledge transfer methods from the lesson does this plan use?","options":["Runbooks, canaries and smoke tests","Documentation, walkthroughs and pairing","Retrospectives, ADRs and audits","Pairing, load tests and sign-off"],"correct":1,"explanation":"Knowledge transfer moves understanding to others through documentation, walkthroughs and pairing.","code":"Knowledge transfer plan: search-svc to Team B\n  Week 1: read the docs and architecture notes\n  Week 1: walkthrough of the code with the original devs\n  Week 2: Team B pairs with them on two real tickets\n  Week 3: Team B handles tickets alone"},
    {"section":"Technical debt and knowledge transfer","question":"Why is a shortcut nobody wrote down riskier than one in the debt register?","options":["Nobody can weigh its impact or plan a fix","Registered debt no longer needs fixing","The register makes the code run faster","Unrecorded debt can never cause faults"],"correct":0,"explanation":"The register records each weakness with its impact and plan, so it can be prioritised; unrecorded debt is invisible."},
    {"section":"Technical debt and knowledge transfer","question":"Which item belongs in a technical debt register?","options":["Error E42 means the token expired; ask the user to log in","Steps 1 to 6 for restarting the reporting server safely","No input checks on the old import job; fix planned for Q3","Data retention controls and evidence kept for audits"],"correct":2,"explanation":"A debt register records known shortcuts and weaknesses with their impact and plan; the others are troubleshooting, runbook and compliance content."},
    {"section":"Technical debt and knowledge transfer","question":"What went wrong with this knowledge transfer?","options":["The call was too long for the team to follow","It relied on one call, with no docs or pairing","Pairing should never be part of a handover","The team should have read only the code"],"correct":1,"explanation":"Knowledge transfer uses documentation, walkthroughs and pairing; a single unrecorded call leaves nothing to fall back on.","code":"Handover of pricing-engine\n  Knowledge transfer: one 30-minute video call\n  Recording: not kept\n  Docs: none written\n  Pairing: none\nTwo weeks later: the receiving team can't change a pricing rule"},
    {"section":"Handover and retrospectives","question":"What is missing from this retrospective?","options":["A list of what went well in the release","A list of what should be improved next","The name of the release being reviewed","Actions that turn the lessons into change"],"correct":3,"explanation":"A post-release retrospective reviews what went well and what to improve, and turns the lessons into actions.","code":"Post-release retrospective: v3.0\n  Went well:   the canary caught a bug at 5%\n  To improve:  release notes written the night before\n  To improve:  nobody owned the rollback script\n  Actions:     (none recorded)"},
    {"section":"Handover and retrospectives","question":"Which three things does a post-release retrospective cover?","options":["Who caused the issues, penalties and blame","The deploy steps, scripts and their timings","What went well, what to improve, and actions","Sprint velocity, burndown and story points"],"correct":2,"explanation":"A post-release retrospective reviews what went well and what to improve, and turns the lessons into actions."},
    {"section":"Handover and retrospectives","question":"Why can't the receiving team own the system yet?","options":["They lack the access needed to run and release it","The architecture has not been documented at all","There are no runbooks for handling incidents","The known weaknesses have not been recorded"],"correct":0,"explanation":"An engineering handover gives the receiving team everything they need to own the system, including the access to run and release it.","code":"Handover package: booking-platform\n  [x] README and installation guide\n  [x] runbooks and troubleshooting guide\n  [x] architecture diagrams and ADRs\n  [ ] access to production accounts and the pipeline\n  [x] tech debt register"},
    {"section":"Handover and retrospectives","question":"Which statement about engineering handover is FALSE?","options":["It gives the receiving team what they need to own it","It includes the documentation needed to run the system","It lets the original engineer move on to new work cleanly","The original developers must stay on hand to explain it"],"correct":3,"explanation":"A complete handover means the receiving team can own the system without depending on the original developers."},
    {"section":"Handover and retrospectives","question":"Which two actions best turn the retrospective's lessons into real change?","options":["A1 and A3","A2 and A4","A1 and A2","A3 and A4"],"correct":1,"explanation":"Retrospectives turn lessons into actions; A2 and A4 are concrete, owned and dated, while A1 and A3 are vague wishes.","code":"Retro actions: release 4.1\n  A1  \"Be more careful next time\"        owner: all\n  A2  add a smoke test for login         owner: Mia, by 12 May\n  A3  \"Communicate better\"               owner: none\n  A4  rehearse the rollback in staging   owner: Raj, by 20 May"},
    {"section":"Practical: hand over an application","question":"According to the practical, what should happen next?","options":["Add each answer to the docs, as each was a gap","Nothing more, as every question was answered","Set up a weekly call for any future questions","Mark the handover complete and close it now"],"correct":0,"explanation":"In the practical, any question the receiving team has to ask is a gap to fix in the documentation.","code":"Handover question log (receiving team)\n  Q1: Where is the staging password kept?\n  Q2: How do we run the database migrations?\n  Q3: Who approves production releases?\nOriginal developer answered all three on a call"},
    {"section":"Practical: hand over an application","question":"The receiving team deploys, fixes a bug and releases without contacting you. What does that show?","options":["The team did not read the documentation","The handover needs more verbal steps","The handover passed the practical's test","The original devs should stay on call"],"correct":2,"explanation":"The practical's goal is a handover with no need for verbal instructions from the original developers."},
    {"section":"Practical: hand over an application","question":"What does this trend show?","options":["Team B lost interest in asking with each attempt","The docs' gaps were closed until none were left","Questions should not lead to changes in the docs","Verbal help gradually replaced the documentation"],"correct":1,"explanation":"Each question is a documentation gap; fixing each one led to a handover with no questions.","code":"Practical: handover to platform team B\n  Attempt 1: 14 questions asked, 14 doc fixes\n  Attempt 2: 3 questions asked, 3 doc fixes\n  Attempt 3: 0 questions asked\nTeam B: deployed and released alone"},
    {"section":"Practical: hand over an application","question":"In the practical, what should the receiving team NOT need from the original developers?","options":["Written documentation","Access to the code","A test environment","Verbal instructions"],"correct":3,"explanation":"The practical hands over an application without the receiving team needing verbal instructions from the original developers."},
    {"section":"Practical: hand over an application","question":"Why would this README fail the practical?","options":["It explains how to run the automated test script","It is stored in the README file in the repository","It relies on verbal help from the original developer","It names a person to contact with any questions"],"correct":2,"explanation":"The practical requires a handover without verbal instructions from the original developers; this README depends on Tom.","code":"README: claims-service\n  Setup: \"ask Tom for the .env file\"\n  Deploy: \"Tom usually does this\"\n  Tests: run the test script\n  Contact: Tom"},
    {"section":"Capstone: a production-ready application","question":"Which capstone areas do deliverables A to D belong to?","options":["A testing/UAT, B readiness, C documentation, D integration","A integration, B readiness, C documentation, D testing/UAT","A testing/UAT, B documentation, C readiness, D integration","A documentation, B readiness, C testing/UAT, D integration"],"correct":0,"explanation":"The traceability matrix is testing and UAT, rollback plans are production readiness, ADRs are documentation and API contracts are integration.","code":"Capstone deliverables checklist\n  A. traceability matrix\n  B. rollback plan\n  C. ADRs\n  D. API contracts"},
    {"section":"Capstone: a production-ready application","question":"Which deliverables are still missing from this submission?","options":["The traceability matrix and stakeholder sign-off","The ADRs, the user guide and installation guide","The API contracts and integration test evidence","The CI/CD pipeline, release plans, notes and checklist"],"correct":3,"explanation":"Production readiness needs a CI/CD pipeline, deployment and rollback plans, release notes, a readiness checklist and a handover package.","code":"Capstone submission: booking platform\n  Integration:    every deliverable submitted\n  Testing/UAT:    every deliverable submitted\n  Documentation:  every deliverable submitted\n  Readiness:      handover package only"},
    {"section":"Capstone: a production-ready application","question":"Which of these is NOT a capstone testing and UAT deliverable?","options":["A traceability matrix","A readiness checklist","A defect register","Stakeholder sign-off"],"correct":1,"explanation":"The readiness checklist belongs to production readiness; the others are testing and UAT deliverables."},
    {"section":"Capstone: a production-ready application","question":"Which capstone deliverables does this evidence?","options":["Integration: test evidence and error handling","Testing/UAT: stakeholder sign-off of the release","Documentation: the architecture diagrams","Readiness: release notes for the version"],"correct":0,"explanation":"Integration deliverables include an external service, an error-handling strategy and integration test evidence.","code":"Test run: booking to payment provider (sandbox)\n  POST /bookings               201\n  payment callback received    ok\n  provider down: booking held, retry queued\n  report saved: integration-tests-2026-05-04.html"},
    {"section":"Assessment and completion","question":"What weight does testing and UAT carry?","options":["10%","15%","20%","25%"],"correct":2,"explanation":"The weights are 10, 20, 15, 20, 15 and 20, adding up to 100%.","code":"Assessment weights\n  Knowledge checks                     10%\n  Practical exercises                  20%\n  Integration                          15%\n  Testing and UAT                      ??\n  Documentation                        15%\n  Capstone and independent delivery    20%"},
    {"section":"Assessment and completion","question":"Has Priya completed the course?","options":["Yes: her quiz average is excellent","No: documentation is not yet at Level 3","Yes: most core areas are at Level 3","No: quiz averages must reach 100%"],"correct":1,"explanation":"Completion requires Level 3, Independent, in each core area; a high quiz score can't make up for it.","code":"Student: Priya\n  Quiz average:        98%\n  Integration:         Level 3 (Independent)\n  Testing and UAT:     Level 3 (Independent)\n  Documentation:       Level 2 (needs support)"},
    {"section":"Assessment and completion","question":"Which statement about assessment and completion is FALSE?","options":["Completion needs Level 3 in each core area","Knowledge checks carry a weight of 10%","Capstone and independent delivery carry 20%","A high quiz score can offset weak documentation"],"correct":3,"explanation":"Completion requires Level 3 in each core area; a high quiz score can't make up for being unable to document independently."},
    {"section":"Assessment and completion","question":"Which list matches what another engineer must be able to do with your work, per the ultimate test?","options":["Read, print, sign, archive and delete it","Review, rewrite, rename, retest and ship it","Understand, run, test, maintain and extend it","Install, demo, sell, price and market it"],"correct":2,"explanation":"The ultimate test: another engineer can receive your work, understand it, run it, test it, maintain it and extend it without depending on you."},
    {"section":"Level 3 exit criteria","question":"Which Level 3 expectation does this update demonstrate?","options":["Communicating risks with evidence for a decision","Avoiding bad news to keep the team's morale up","Waiting for the lead to spot the risks first","Deciding go-live alone without any evidence"],"correct":0,"explanation":"Level 3 engineers communicate risks and provide evidence to support delivery decisions.","code":"Weekly update from a Level 3 engineer\n  Integration: done, contract tests passing\n  UAT: 2 critical defects open, fix date unknown\n  Risk raised: go-live date at risk (evidence attached)\n  Recommendation: delay go-live by 1 week"},
    {"section":"Level 3 exit criteria","question":"A Level 3 engineer spots a release risk, but the lead hasn't asked. What should they do?","options":["Stay quiet until the lead asks about it","Fix it quietly and tell nobody at all","Cancel the release on their own say-so","Raise it, with evidence, for the decision"],"correct":3,"explanation":"Level 3 engineers communicate risks and provide evidence to support delivery decisions."},
    {"section":"Level 3 exit criteria","question":"Which engineer meets the Level 3 expectation, and why?","options":["A, who keeps the meeting short and positive","B, who gives evidence to support the decision","Both, as each answered the PM's question","Neither, as engineers don't make decisions"],"correct":1,"explanation":"Level 3 engineers provide evidence to support delivery decisions; B's answer is backed by evidence.","code":"Release decision meeting\n  PM:          \"Are we ready?\"\n  Engineer A:  \"I think so, it feels fine.\"\n  Engineer B:  \"Yes: 0 critical defects, UAT signed, rollback rehearsed.\"\nDecision: pending"},
  ] as SeedQuestion[]).map(retireAt([2,8,18,20,32,34,35,37,39,40,43,44,45,47,48])),
};
