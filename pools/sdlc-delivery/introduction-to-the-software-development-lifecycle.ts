import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "introduction-to-the-software-development-lifecycle",
  "idPrefix": "sdlc.intro",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "What is the SDLC?",
      "options": ["The journey from idea to reliable, running software", "Writing and reviewing the code, and nothing more", "Testing a build thoroughly before it goes live", "A delivery methodology that replaced Waterfall"],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A feature is 'done' in code but untested, undocumented and undeployed. What does the SDLC show?",
      "options": ["That the feature is finished", "What's still missing before it's done", "That testing is optional for it", "Nothing useful in this case"],
      "correct": 1,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "A bug appears only in production because staging differed. Which SDLC idea explains it?",
      "options": [
        "Environments",
        "Methodologies",
        "User stories",
        "Markdown"
      ],
      "correct": 0,
      "explanation": "Use case 3."
    },
    {
      "section": "The SDLC stages",
      "question": "What is the first SDLC stage?",
      "options": ["Design and architecture", "Development and build", "Requirements and discovery", "Testing and quality assurance"],
      "correct": 2,
      "explanation": "Stage 1."
    },
    {
      "section": "The SDLC stages",
      "question": "Which stage decides how to build the solution?",
      "options": [
        "Operations",
        "UAT",
        "Integration",
        "Planning and design"
      ],
      "correct": 3,
      "explanation": "Stage 2."
    },
    {
      "section": "The SDLC stages",
      "question": "Which stage connects the code with other components and systems?",
      "options": [
        "Integration",
        "Discovery",
        "UAT",
        "Design"
      ],
      "correct": 0,
      "explanation": "Stage 4."
    },
    {
      "section": "The SDLC stages",
      "question": "Which stage has business users confirm the software meets their needs?",
      "options": ["Development and build", "Integration and system testing", "Testing and quality assurance", "User acceptance testing"],
      "correct": 3,
      "explanation": "Stage 6."
    },
    {
      "section": "The SDLC stages",
      "question": "Which stage puts the software into production?",
      "options": ["Requirements and discovery", "Testing and quality assurance", "Release and deployment", "Operations and maintenance"],
      "correct": 2,
      "explanation": "Stage 7."
    },
    {
      "section": "The SDLC stages",
      "question": "Which stage runs, monitors and improves the software?",
      "options": ["Release and deployment", "Integration and testing", "User acceptance testing", "Operations and maintenance"],
      "correct": 3,
      "explanation": "Stage 8."
    },
    {
      "section": "The SDLC stages",
      "question": "How many SDLC stages does the course list?",
      "options": [
        "Three",
        "Five",
        "Eight",
        "Twelve"
      ],
      "correct": 2,
      "explanation": "Eight stages."
    },
    {
      "section": "The SDLC stages",
      "question": "When should documentation happen in the SDLC?",
      "options": ["Only at the very end", "Only at the very start", "Continuously, throughout", "Never, if code is clear"],
      "correct": 2,
      "explanation": "Continuous."
    },
    {
      "section": "The SDLC stages",
      "question": "When should integration and testing happen?",
      "options": ["Incrementally, not only at the end", "Only once development is finished", "Only before the design stage", "Never — it's optional"],
      "correct": 0,
      "explanation": "Incremental."
    },
    {
      "section": "The SDLC stages",
      "question": "Which comes first: integration or UAT?",
      "options": [
        "Integration",
        "UAT",
        "They happen together always",
        "Neither"
      ],
      "correct": 0,
      "explanation": "Order."
    },
    {
      "section": "The SDLC stages",
      "question": "Put in order: development, discovery, release, testing.",
      "options": [
        "Discovery, development, testing, release",
        "Release, testing, development, discovery",
        "Development, release, discovery, testing",
        "Testing, discovery, release, development"
      ],
      "correct": 0,
      "explanation": "Order."
    },
    {
      "section": "Methodologies",
      "question": "Which methodology finishes each stage before the next begins?",
      "options": [
        "Agile",
        "Waterfall",
        "Iterative",
        "Kanban only"
      ],
      "correct": 1,
      "explanation": "Waterfall."
    },
    {
      "section": "Methodologies",
      "question": "Which methodology delivers work in short iterations with frequent feedback?",
      "options": [
        "Waterfall",
        "Big bang",
        "None",
        "Agile"
      ],
      "correct": 3,
      "explanation": "Agile."
    },
    {
      "section": "Methodologies",
      "question": "What is iterative development?",
      "options": ["Building everything in one go", "Building in repeated cycles", "Never changing the product", "Only writing documents"],
      "correct": 1,
      "explanation": "Iterative."
    },
    {
      "section": "Methodologies",
      "question": "What is Waterfall's main weakness?",
      "options": [
        "It's slow to change",
        "It's unpredictable",
        "It has no stages",
        "It needs no planning"
      ],
      "correct": 0,
      "explanation": "Rigidity."
    },
    {
      "section": "Methodologies",
      "question": "What is Waterfall's main strength?",
      "options": [
        "Fast change",
        "Predictability",
        "No planning",
        "No documentation"
      ],
      "correct": 1,
      "explanation": "Predictable."
    },
    {
      "section": "Methodologies",
      "question": "Which approach do most teams use today?",
      "options": ["Pure Waterfall, and only that", "An agile or iterative approach", "No defined process at all", "Whatever each person prefers"],
      "correct": 1,
      "explanation": "Common practice."
    },
    {
      "section": "Roles and responsibilities",
      "question": "Who usually owns requirements?",
      "options": ["Only the testers", "Product owners or BAs", "Only DevOps engineers", "The customer's IT team"],
      "correct": 1,
      "explanation": "Roles."
    },
    {
      "section": "Roles and responsibilities",
      "question": "Who manages environments and releases?",
      "options": ["Business analysts on the team", "Product owners for each product", "DevOps or platform engineers", "QA and test leads per release"],
      "correct": 2,
      "explanation": "Roles."
    },
    {
      "section": "Roles and responsibilities",
      "question": "Who confirms acceptance?",
      "options": [
        "Only developers",
        "Only DevOps",
        "Business stakeholders",
        "The database"
      ],
      "correct": 2,
      "explanation": "Roles."
    },
    {
      "section": "Roles and responsibilities",
      "question": "Who is responsible for quality and documentation?",
      "options": [
        "Only testers",
        "Only managers",
        "Everyone on the team",
        "No one"
      ],
      "correct": 2,
      "explanation": "Shared."
    },
    {
      "section": "Roles and responsibilities",
      "question": "Who builds the software?",
      "options": [
        "Business stakeholders",
        "Developers",
        "End users",
        "Auditors"
      ],
      "correct": 1,
      "explanation": "Roles."
    },
    {
      "section": "Functional and non-functional requirements",
      "question": "What do functional requirements describe?",
      "options": [
        "How fast it is",
        "What the system does",
        "How secure it is",
        "How it looks only"
      ],
      "correct": 1,
      "explanation": "Functional."
    },
    {
      "section": "Functional and non-functional requirements",
      "question": "What do non-functional requirements describe?",
      "options": ["How well it works: speed, security, uptime", "What features and screens the system offers", "Which user roles the system must support", "Which business rules each feature applies"],
      "correct": 0,
      "explanation": "Non-functional."
    },
    {
      "section": "Functional and non-functional requirements",
      "question": "'A customer can book an appointment' is which kind of requirement?",
      "options": [
        "Non-functional",
        "Functional",
        "Neither",
        "A test case"
      ],
      "correct": 1,
      "explanation": "Functional."
    },
    {
      "section": "Functional and non-functional requirements",
      "question": "'Pages load in under 2 seconds' is which kind?",
      "options": [
        "Functional",
        "A user story",
        "Non-functional",
        "A bug"
      ],
      "correct": 2,
      "explanation": "Non-functional."
    },
    {
      "section": "Functional and non-functional requirements",
      "question": "'The site meets accessibility standards' is which kind?",
      "options": [
        "Functional",
        "A defect",
        "Non-functional",
        "A release"
      ],
      "correct": 2,
      "explanation": "Accessibility."
    },
    {
      "section": "Definition of Ready and Definition of Done",
      "question": "What is the Definition of Ready?",
      "options": ["What makes the work finished", "What work needs before dev starts", "The plan for the next release", "The report from the last test run"],
      "correct": 1,
      "explanation": "DoR."
    },
    {
      "section": "Definition of Ready and Definition of Done",
      "question": "What is the Definition of Done?",
      "options": ["What work needs before it starts", "The list of open bugs", "The deployment script", "What must be true for it to be finished"],
      "correct": 3,
      "explanation": "DoD."
    },
    {
      "section": "Definition of Ready and Definition of Done",
      "question": "Clear acceptance criteria and no open blockers belong to which definition?",
      "options": [
        "Definition of Done",
        "Neither",
        "UAT plan",
        "Definition of Ready"
      ],
      "correct": 3,
      "explanation": "DoR."
    },
    {
      "section": "Definition of Ready and Definition of Done",
      "question": "Code reviewed, tests passing and docs updated belong to which definition?",
      "options": [
        "Definition of Ready",
        "Neither",
        "Requirements",
        "Definition of Done"
      ],
      "correct": 3,
      "explanation": "DoD."
    },
    {
      "section": "Definition of Ready and Definition of Done",
      "question": "A ticket has no acceptance criteria. Is it ready for development?",
      "options": [
        "No",
        "Yes",
        "Only on Fridays",
        "Only for bugs"
      ],
      "correct": 0,
      "explanation": "Not ready."
    },
    {
      "section": "Definition of Ready and Definition of Done",
      "question": "Code is merged but not deployed to the agreed environment. Is it done?",
      "options": ["Yes, always, once it's merged", "Done just means merged", "Not if deploying is in the DoD", "Done just means written"],
      "correct": 2,
      "explanation": "DoD."
    },
    {
      "section": "Environments",
      "question": "Where do engineers build and experiment?",
      "options": ["Production", "Development env", "Staging", "UAT sign-off"],
      "correct": 1,
      "explanation": "Dev."
    },
    {
      "section": "Environments",
      "question": "Which environment is production-like for final checks?",
      "options": [
        "Development",
        "Staging",
        "Laptop",
        "None"
      ],
      "correct": 1,
      "explanation": "Staging."
    },
    {
      "section": "Environments",
      "question": "Where do real users use the software?",
      "options": [
        "Production",
        "Staging",
        "Testing",
        "Development"
      ],
      "correct": 0,
      "explanation": "Production."
    },
    {
      "section": "Environments",
      "question": "Where does QA run tests?",
      "options": [
        "Production only",
        "Testing environment",
        "Nowhere",
        "The customer's laptop"
      ],
      "correct": 1,
      "explanation": "Testing."
    },
    {
      "section": "Environments",
      "question": "Why do 'works on my machine' bugs happen?",
      "options": [
        "Code is always identical",
        "Differences between environments",
        "Users are wrong",
        "Testing found them"
      ],
      "correct": 1,
      "explanation": "Environment drift."
    },
    {
      "section": "Environments",
      "question": "How many environments does the lesson describe?",
      "options": [
        "Two",
        "Four",
        "Six",
        "One"
      ],
      "correct": 1,
      "explanation": "Dev, test, staging, prod."
    },
    {
      "section": "Practical: map an application to the SDLC",
      "question": "In the practical, what do you write for each stage?",
      "options": ["Only the name of each stage in order", "A general summary of the whole project", "A list of tools used at each stage", "What was done, by whom, with what evidence"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Methodologies",
      "question": "A team ships a small improvement every two weeks and adjusts based on feedback. Which methodology?",
      "options": [
        "Waterfall",
        "Big bang",
        "Agile",
        "No methodology"
      ],
      "correct": 2,
      "explanation": "Agile."
    },
    {
      "section": "The SDLC stages",
      "question": "Which stage is about understanding the problem and user needs?",
      "options": ["Operations and maintenance", "Release and deployment", "Integration and testing", "Requirements and discovery"],
      "correct": 3,
      "explanation": "Discovery."
    },
    {
      "section": "Functional and non-functional requirements",
      "question": "'Only managers can approve refunds' is which kind?",
      "options": [
        "Non-functional",
        "Functional",
        "An environment",
        "A methodology"
      ],
      "correct": 1,
      "explanation": "Functional rule."
    },
    {
      "section": "Environments",
      "question": "Should production and staging be configured differently on purpose?",
      "options": ["Yes — totally different on purpose", "It doesn't really matter either way", "As little as possible, so staging predicts prod", "Only the fonts and branding should differ"],
      "correct": 2,
      "explanation": "Parity."
    },
    {
      "section": "Definition of Ready and Definition of Done",
      "question": "Why agree a Definition of Ready?",
      "options": ["To slow the work down on purpose", "It's mostly for decoration on the board", "Git requires it for every ticket", "So unclear work isn't started"],
      "correct": 3,
      "explanation": "Clarity."
    },
    {
      "section": "Why should you know this?",
      "question": "A team argues about what 'ready' means. What settles it?",
      "options": [
        "A Definition of Done",
        "A Definition of Ready",
        "A release note",
        "A bug report"
      ],
      "correct": 1,
      "explanation": "Use case 2."
    },
    {
      "section": "The SDLC stages",
      "question": "Which stage comes immediately after testing and QA?",
      "options": ["Release and deployment", "Requirements and discovery", "User acceptance testing", "Operations and maintenance"],
      "correct": 2,
      "explanation": "Order."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Read this stand-up update. What does the SDLC say about it?","options":["It is not done: testing, docs and release are missing","It is done, because the code works locally","It is done once the code has been code reviewed","It is done, and the other steps are optional extras"],"correct":0,"explanation":"Working code is only one part of delivery. The SDLC shows the testing, documentation and deployment still missing before the feature is really done.","code":"Ticket APP-212  \"Export bookings to CSV\"\nDev:      \"Code's written and works on my laptop, so it's done.\"\nTests:    none written yet\nDocs:     not updated\nDeployed: not yet, to any environment"},
    {"section":"Why should you know this?","question":"Which SDLC idea would have prevented the argument in this thread?","options":["A Definition of Done agreed for the team","A staging environment that matches prod","A Definition of Ready agreed for the team","A switch from Agile to Waterfall delivery"],"correct":2,"explanation":"A Definition of Ready says what work needs before development starts, such as clear acceptance criteria and no open blockers, which settles what 'ready' means.","code":"Dev:  \"APP-301 is ready, I'm starting it now.\"\nQA:   \"It has no acceptance criteria yet.\"\nDev:  \"The title is clear enough for me.\"\nPO:   \"Legal hasn't approved the wording, that blocks it.\"\nDev:  \"Then what does 'ready' even mean here?\""},
    {"section":"Why should you know this?","question":"What does this incident note point to?","options":["The testers skipped the UAT stage for this release","A difference between environments caused a prod-only bug","The functional requirements for checkout were wrong","Staging is not supposed to look like production"],"correct":1,"explanation":"Differences between environments are a common source of 'works on my machine' bugs; staging is meant to be production-like so it predicts production.","code":"INC-88  Checkout fails for all users in production\n- Passed every test in the testing environment\n- Passed the pre-release checks in staging\n- Root cause: staging used a different payment\n  provider setting from production"},
    {"section":"Why should you know this?","question":"According to the lesson, which statement about writing code is true?","options":["Code that works on your machine is ready to release","The SDLC ends as soon as the code has been written","The SDLC only matters for teams that use Waterfall","Working code is only one part of delivering software"],"correct":3,"explanation":"Writing code that works on your machine is only one part; the SDLC is the whole journey to software that runs reliably for real users."},
    {"section":"The SDLC stages","question":"Which stage is this team working in?","options":["Development","Planning and design","Integration","Operations and maintenance"],"correct":2,"explanation":"Connecting the code with other components and systems is the integration stage.","code":"Sprint task list\n- Connect the booking service to the payments API\n- Pass booking events to the notification system\n- Confirm the CRM receives each customer record\n- Fix a field mismatch between booking and CRM"},
    {"section":"The SDLC stages","question":"This project plan has a problem. What is it?","options":["Integration, testing and docs are left to the end","UAT should come before development starts","Release should happen before any testing","Documentation should be written only after release"],"correct":0,"explanation":"The lesson says documentation is continuous and integration and testing should happen incrementally, not only at the end.","code":"Month 1-4: Development of all features\nMonth 5:   Integration of every component at once\nMonth 6:   All testing, done together at the end\nMonth 6:   Write all documentation in the last week\nMonth 7:   Release"},
    {"section":"The SDLC stages","question":"The release has just gone live. Which stage do these tasks belong to?","options":["Release and deployment","Testing and quality assurance","User acceptance testing","Operations and maintenance"],"correct":3,"explanation":"Running, monitoring and improving live software is operations and maintenance, the stage after release.","code":"Week 1 after go-live, team task board\n- Watch error rates and response times on the dashboard\n- Restart the worker that stalled overnight\n- Patch a small bug reported by a user\n- Plan an improvement to the slow search page"},
    {"section":"The SDLC stages","question":"Which statement about the eight SDLC stages is false?","options":["Planning and design decides how to build the solution","Testing and QA puts the software into production","UAT is where business users confirm it meets their needs","Requirements and discovery comes before planning and design"],"correct":1,"explanation":"Putting software into production is release and deployment. Testing and QA checks that it works and meets quality standards."},
    {"section":"Methodologies","question":"Which methodology does this team describe?","options":["Waterfall","Agile","Iterative development","A mix of Agile and iterative"],"correct":0,"explanation":"Waterfall finishes each stage before the next begins, which makes it predictable but slow to change.","code":"\"We signed off every requirement in March.\nDesign was finished and frozen in May.\nDevelopment starts now and testing begins\nonly when all development is complete.\nChanging scope now means going back to the start.\""},
    {"section":"Methodologies","question":"Which methodology fits these release notes best?","options":["Waterfall, because each version is a stage","Waterfall, because v1 was finished first","Iterative, built and improved in repeated cycles","None, because the product kept changing"],"correct":2,"explanation":"The product is built and then improved in repeated cycles with feedback, which is iterative development, not Waterfall.","code":"v1  Basic booking form, shown to 5 pilot users\nv2  Reworked form after pilot feedback, added reminders\nv3  Improved reminders, added cancellation\nv4  Improved cancellation after support feedback\nv5  Next cycle planned from the latest user feedback"},
    {"section":"Methodologies","question":"Which approach suits this project best?","options":["Waterfall, because it is the most predictable","Agile, with short iterations and frequent feedback","Waterfall, with all requirements frozen up front","No methodology, to stay flexible to change"],"correct":1,"explanation":"Waterfall is predictable but slow to change. When requirements are expected to change, short iterations with frequent feedback suit better.","code":"From: client\n\"We don't know exactly what our staff will want yet.\nWe'd like to see something working early, try it,\nand tell you what to change as we go.\nWe expect the requirements to shift a lot.\""},
    {"section":"Methodologies","question":"Which statement about the three methodologies is false?","options":["Waterfall finishes each stage before the next begins","Agile delivers work in short, frequent iterations","Most teams today use an agile or iterative approach","Iterative development builds the whole product once"],"correct":3,"explanation":"Iterative development builds and improves the product in repeated cycles, not all at once."},
    {"section":"Roles and responsibilities","question":"Who should pick up each item in this list?","options":["1 Developer, 2 QA engineer, 3 Product owner","1 QA engineer, 2 Developer, 3 DevOps engineer","1 Product owner/BA, 2 DevOps, 3 Business stakeholder","1 Business stakeholder, 2 BA, 3 QA engineer"],"correct":2,"explanation":"Product owners or BAs own requirements, DevOps or platform engineers own environments and releases, and business stakeholders handle acceptance.","code":"Unassigned items for the refund feature\n1. Write acceptance criteria for the refund story\n2. Set up the staging environment for the release\n3. Confirm the refund flow meets business needs\nOwner: ?"},
    {"section":"Roles and responsibilities","question":"What is wrong with this team agreement?","options":["Quality and docs are everyone's job, not one role's","Developers should not write the code","DevOps should not handle releases","Testers should handle environments instead"],"correct":0,"explanation":"The lesson says everyone shares responsibility for quality and documentation.","code":"Team working agreement\n- Developers write the code\n- Testers are the only people responsible for quality\n- Docs are the technical writer's job, not ours\n- DevOps engineers handle environments and releases"},
    {"section":"Roles and responsibilities","question":"Which role is the natural owner of this ticket?","options":["A business analyst","A product owner","A business stakeholder","A DevOps or platform engineer"],"correct":3,"explanation":"DevOps or platform engineers are responsible for environments and releases.","code":"OPS-41  Deploys to staging fail intermittently\n- Staging runs an older OS image than production\n- Release pipeline times out on the database step\n- Need a repeatable way to rebuild the environment\nAssignee (none yet)"},
    {"section":"Roles and responsibilities","question":"Who should clarify the requirement in this bug report?","options":["The DevOps or platform engineer","The product owner or business analyst","The developer who built the feature","The QA engineer who found the issue"],"correct":1,"explanation":"Requirements belong to product owners or business analysts, so they clarify what the business actually needs.","code":"BUG-77  Refund button only shown to managers\nSteps:    log in as a clerk, open an order\nResult:   no refund button\nCode:     matches the story exactly, works as written\nQuestion: the business says clerks should refund too;\n          which behaviour is actually required?"},
    {"section":"Roles and responsibilities","question":"In the lesson, what are testers or QA engineers mainly responsible for?","options":["Quality","Requirements","Acceptance","Releases"],"correct":0,"explanation":"Testers or QA engineers look after quality; requirements, acceptance and releases belong to other roles."},
    {"section":"Roles and responsibilities","question":"Which statement about roles is false?","options":["Developers build the software","Business stakeholders handle acceptance","Product owners manage environments and releases","Everyone shares responsibility for quality"],"correct":2,"explanation":"Environments and releases belong to DevOps or platform engineers; product owners and BAs handle requirements."},
    {"section":"Functional and non-functional requirements","question":"How many of these requirements are non-functional?","options":["One","Two","Three","Four"],"correct":2,"explanation":"R2 (response time), R3 (availability) and R5 (accessibility) describe how well it works; R1 and R4 describe what it does.","code":"R1  A patient can cancel an appointment online\nR2  The booking page responds in under 1 second\nR3  The service is available 99.9% of the time\nR4  Staff can see all appointments for a day\nR5  The site can be used with a screen reader"},
    {"section":"Functional and non-functional requirements","question":"Which line in this spec is a functional requirement?","options":["Line 1","Line 2","Line 3","Line 4"],"correct":2,"explanation":"Downloading an invoice is something the system does (functional). The others cover security, response time, availability and accessibility.","code":"1. All traffic must be encrypted in transit\n2. Search results appear within 2 seconds\n3. A customer can download a past invoice as PDF\n4. The system stays up during business hours\n5. Forms meet accessibility standards"},
    {"section":"Functional and non-functional requirements","question":"Which pair is one functional and one non-functional requirement?","options":["A user can reset a password; a user can update an email","The site is secure; the site is available 24/7","A user can reset a password; the reset page loads in 1s","The page loads fast; the page meets accessibility rules"],"correct":2,"explanation":"Resetting a password is what the system does; the load time is how well it does it."},
    {"section":"Definition of Ready and Definition of Done","question":"Is this ticket ready for development under a typical Definition of Ready?","options":["No, because it still has an open blocker","Yes, because it has clear acceptance criteria","Yes, because blockers only matter for the DoD","No, because it hasn't been deployed yet"],"correct":0,"explanation":"A Definition of Ready needs clear acceptance criteria and no open blockers; the unsigned contract is an open blocker.","code":"APP-150  Send booking confirmation SMS\nAcceptance criteria:\n  - SMS sent within 1 minute of booking\n  - SMS includes date, time and location\nBlocked by: APP-149 (SMS provider contract not signed)"},
    {"section":"Definition of Ready and Definition of Done","question":"The team's DoD is below. Which item keeps this story from being done?","options":["Code review","Tests","README","Deployment"],"correct":3,"explanation":"The DoD requires deployment to the agreed environment (staging); the story is only deployed to dev.","code":"DoD: code reviewed | tests passing | docs updated | deployed to staging\nStory APP-170 status:\n  Code review ......... approved\n  Tests ............... 48 passed, 0 failed\n  README .............. updated\n  Deployed ............ dev only"},
    {"section":"Definition of Ready and Definition of Done","question":"Which checklist item is in the wrong definition?","options":["Acceptance criteria are clear","Tests passing in the pipeline","No open blockers","Documentation updated"],"correct":1,"explanation":"Tests passing is something that must be true before work counts as finished, so it belongs in the Definition of Done, not Ready.","code":"Definition of Ready\n  [ ] Acceptance criteria are clear\n  [ ] No open blockers\n  [ ] Tests passing in the pipeline\nDefinition of Done\n  [ ] Code reviewed\n  [ ] Documentation updated"},
    {"section":"Definition of Ready and Definition of Done","question":"Which statement about the two definitions is false?","options":["Deploying to the agreed env belongs in the DoR","DoR applies before development starts","DoD applies before work counts as finished","Clear acceptance criteria belong in the DoR"],"correct":0,"explanation":"Deployment to the agreed environment is part of the Definition of Done; the DoR covers what is needed before development starts."},
    {"section":"Environments","question":"Which environment does each step use, in order?","options":["Dev, Staging, Testing, Production","Testing, Dev, Staging, Production","Dev, Testing, Staging, Production","Dev, Testing, Production, Staging"],"correct":2,"explanation":"Engineers build and experiment in development, QA tests in testing, final checks happen in production-like staging, and real users use production.","code":"Life of one change\n1. Engineer tries out a caching library\n2. QA runs the regression test suite\n3. Final production-like checks before go-live\n4. Customers place real orders"},
    {"section":"Environments","question":"What is the weak point in this environment setup?","options":["Testing uses the same database as production","Staging is not production-like, so it can't predict prod","Testing and production share the same runtime","Production should use the same config as development"],"correct":1,"explanation":"Staging is meant to be production-like for final checks. This staging differs from production in database, runtime and config, so its checks won't predict production.","code":"Environment   Database   Runtime    Config source\nDevelopment   Postgres   v20        local .env file\nTesting       Postgres   v20        config service\nStaging       SQLite     v18        local .env file\nProduction    Postgres   v20        config service"},
    {"section":"Environments","question":"Which environment should be used for this task?","options":["Development","Testing","Production","Staging"],"correct":3,"explanation":"Staging is the production-like environment used for final checks before production.","code":"Task  rehearse the release and run the last checks\nNeeds\n  - same configuration as production\n  - no real customers affected\n  - last stop before go-live"},
    {"section":"Environments","question":"Based on this triage note, what should you suspect first?","options":["The bug is in the requirements, not the code","The testers ran the wrong regression tests","A difference between production and the other environments","Production users are using the system incorrectly"],"correct":2,"explanation":"Differences between environments are a common source of 'works on my machine' bugs.","code":"BUG-93  Invoice PDF shows wrong currency symbol\nDev:        cannot reproduce\nTesting:    cannot reproduce\nStaging:    not tried\nProduction: happens for every user since the release"},
    {"section":"Environments","question":"Which statement about the four environments is false?","options":["Production is where QA runs the final test suite","Development is where engineers build and experiment","Testing is where QA runs tests","Staging is a production-like place for final checks"],"correct":0,"explanation":"Production is where real users use the software; QA runs tests in the testing environment."},
    {"section":"Environments","question":"According to the lesson, what is staging?","options":["The environment where engineers experiment","The environment where QA runs most tests","The environment where real users use the app","A production-like environment for final checks"],"correct":3,"explanation":"Staging is a production-like environment for final checks before release."},
    {"section":"Practical: map an application to the SDLC","question":"This is one row of a student's SDLC mapping. What is missing?","options":["The name of the stage","What was done in the stage","Who did the work","What evidence exists"],"correct":3,"explanation":"For each stage the practical asks what was done, who did it, and what evidence exists; the evidence is empty.","code":"App:      Clinic booking system\nStage:    Testing and quality assurance\nDone:     Regression and smoke tests on each release\nWho:      QA team (2 engineers)\nEvidence: -"},
    {"section":"Practical: map an application to the SDLC","question":"Which entry belongs in the 'Evidence' column for UAT?","options":["The managers' signed-off UAT results","The developers' commit history for the flow","The staging environment configuration file","The list of non-functional requirements"],"correct":0,"explanation":"UAT is where business users confirm the software meets their needs, so their recorded sign-off is the evidence for that stage.","code":"App:   Clinic booking system\nStage: User acceptance testing\nDone:  Business users tried the redesigned booking flow\nWho:   Two clinic managers\nEvidence: ?"},
    {"section":"Practical: map an application to the SDLC","question":"A student's mapping covers only these stages. Which stage is missing?","options":["Planning and design","Requirements and discovery","Integration","Operations and maintenance"],"correct":2,"explanation":"The eight stages include integration, between development and testing and QA, which this mapping leaves out.","code":"1. Requirements and discovery\n2. Planning and design\n3. Development\n4. Testing and quality assurance\n5. User acceptance testing\n6. Release and deployment\n7. Operations and maintenance"},
    {"section":"Practical: map an application to the SDLC","question":"In this mapping row, which stage does the work actually belong to?","options":["Planning and design","Requirements and discovery","User acceptance testing","Operations and maintenance"],"correct":1,"explanation":"Understanding the problem and what users need is requirements and discovery, which a business analyst would own.","code":"App:      Clinic booking system\nStage:    Development\nDone:     Interviewed clinic staff about booking pain points\nWho:      Business analyst\nEvidence: Interview notes and a list of user needs"},
    {"section":"Practical: map an application to the SDLC","question":"In the practical, how many stages should each sample application be mapped against?","options":["Four, one per environment","Three, one per methodology","Six, the stages that involve code","Eight, each stage of the SDLC"],"correct":3,"explanation":"The practical maps the application against each stage of the SDLC, and the lesson lists eight stages."},
    {"section":"Methodologies","question":"According to the lesson, what is the trade-off of Waterfall?","options":["Fast to change but hard to predict","Cheap to run but unsafe in production","Predictable but slow to change","Flexible but needs no documentation"],"correct":2,"explanation":"Waterfall finishes each stage before the next begins, which is predictable but slow to change."},
    {"section":"The SDLC stages","question":"Which stage directly follows development in the lesson's list?","options":["Integration","Testing and quality assurance","Planning and design","User acceptance testing"],"correct":0,"explanation":"The order is requirements, planning and design, development, integration, testing and QA, UAT, release, operations."},
    {"section":"Definition of Ready and Definition of Done","question":"Which item is an example of the Definition of Done from the lesson?","options":["No open blockers on the ticket","Clear acceptance criteria are written","The work has been sized by the team","Documentation updated for the change"],"correct":3,"explanation":"The lesson's DoD examples are code reviewed, tests passing, documentation updated and deployed to the agreed environment."},
    {"section":"Functional and non-functional requirements","question":"Which list contains only non-functional qualities named in the lesson?","options":["Response time, booking, security, availability","Response time, security, availability, accessibility","Accessibility, appointments, security, uptime","Availability, refunds, response time, security"],"correct":1,"explanation":"The lesson's non-functional examples are response time, security, availability and accessibility; booking, appointments and refunds are things the system does."},
  ] as SeedQuestion[]).map(retireAt([3,5,6,13,16,18,19,23,25,35,37,38,40,41,42])),
};
