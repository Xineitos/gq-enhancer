import type { Lesson } from "../types";

// Custom course (not GQ): SDLC: Integration to Production Readiness. Written from the course document provided by the team.
// Generated from structured data (scripts/custom-courses) — edit the lesson text here directly.
export const sdlcLessons: Lesson[] = [
  {
    "slug": "introduction-to-the-software-development-lifecycle",
    "title": "Introduction to the Software Development Lifecycle",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Writing code that works on your machine is only one part of delivering software. The SDLC is the whole journey from an idea to software that runs reliably for real users. Use case 1: A feature is 'done' in code but nobody tested, documented or deployed it, and the SDLC shows what's missing. Use case 2: A team argues about what 'ready' means for a ticket, and a Definition of Ready settles it. Use case 3: A bug appears only in production because staging was set up differently, and you understand why environments matter."
      },
      {
        "heading": "The SDLC stages",
        "content": "Documentation is a continuous responsibility throughout the lifecycle, and integration and testing should happen incrementally, not only at the end. The reason is cost: a problem caught the week it's made is a small fix, but one found in the final fortnight may mean reworking everything built on top of it and delaying the release. Docs left to the end miss decisions nobody remembers any more. The stages are: 1. Requirements and discovery — understand the problem and what users need. 2. Planning and design — decide how to build it. 3. Development — write the code. 4. Integration — connect it with other components and systems. 5. Testing and quality assurance — check it works and meets quality standards. 6. User acceptance testing — business users confirm it meets their needs. 7. Release and deployment — put it into production. 8. Operations and maintenance — run, monitor and improve it."
      },
      {
        "heading": "Methodologies",
        "content": "1. Waterfall — each stage is finished before the next begins; predictable but slow to change, because requirements are fixed early, so a need discovered during testing sends the work back through design and development. 2. Agile — work is delivered in short iterations with frequent feedback, so a wrong assumption costs a couple of weeks rather than the whole project. 3. Iterative development — the product is built and improved in repeated cycles. Most teams today use an agile or iterative approach, because requirements usually change once people see working software."
      },
      {
        "heading": "Roles and responsibilities",
        "content": "Typical roles include product owners or business analysts (requirements), developers (building), testers or QA engineers (quality), DevOps or platform engineers (environments and releases), and business stakeholders (acceptance). Everyone shares responsibility for quality and documentation. If quality is left to QA alone, developers hand over code nobody has checked and defects surface late, when they cost most to fix; if documentation is one person's job, it only covers what that person knows."
      },
      {
        "heading": "Functional and non-functional requirements",
        "content": "Functional requirements describe what the system does, such as 'a customer can book an appointment'. Non-functional requirements describe how well it does it, such as response time, security, availability and accessibility. Non-functional requirements are the ones most often forgotten, because a demo shows features working, not how fast or secure they are. A booking page that works but takes 30 seconds to load, or can't be used with a screen reader, still fails its users, so write them down with numbers, such as 'search results appear within 2 seconds'."
      },
      {
        "heading": "Definition of Ready and Definition of Done",
        "content": "1. Definition of Ready — what a piece of work needs before development starts, such as clear acceptance criteria and no open blockers. Without it, developers start unclear work and either build the wrong thing or stall halfway waiting for an answer. 2. Definition of Done — what must be true before work counts as finished, such as code reviewed, tests passing, documentation updated and deployed to the agreed environment. Without a shared definition, 'done' means 'code written' to one person and 'tested and deployed' to another, so unfinished work is counted as finished and the gap only shows at release."
      },
      {
        "heading": "Environments",
        "content": "1. Development — where engineers build and experiment. 2. Testing — where QA runs tests. 3. Staging — a production-like environment for final checks. 4. Production — where real users use the software. Keeping them separate means experiments and tests can't damage real users' data. Differences between environments are a common source of 'works on my machine' bugs: if staging runs an older library version or different settings from production, a check that passes in staging proves little about production. That's why staging should match production as closely as possible: the same versions, the same kind of configuration and realistic data."
      },
      {
        "heading": "Practical: map an application to the SDLC",
        "content": "Take a sample application and map it against each stage of the SDLC. For each stage, write what was done, who did it, and what evidence exists. Evidence matters because 'QA tested it' can't be checked, while a test report or a sign-off can; a stage with no evidence is a gap."
      }
    ]
  },
  {
    "slug": "introduction-to-software-integration",
    "title": "Introduction to Software Integration",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Almost every application is made of parts that must work together. Integration is where many real-world bugs live. Use case 1: The frontend shows an empty list because the API renamed a field. Use case 2: An app works locally but fails in testing because an environment variable is missing. Use case 3: You use Postman to prove whether a bug is in the frontend or the API."
      },
      {
        "heading": "What integration means",
        "content": "Integration is connecting separate components so they work as one system: a frontend calls a backend, the backend reads and writes a database, and the backend may call external services. Each connection is a point where two separately built parts must agree on the format and meaning of the data they exchange, which is why so many bugs appear there rather than inside one part."
      },
      {
        "heading": "Frontend, backend and database",
        "content": "1. Frontend — the user interface in the browser or app. 2. Backend — the server that holds business logic and exposes APIs. 3. Database — where data is stored. The frontend never talks to the database directly; it goes through the backend. That's because frontend code runs on the user's device, where anyone can read and change it: database credentials placed there could be used to read or delete every record, and rules such as 'customers see only their own bookings' could simply be skipped. The backend keeps the credentials and enforces the rules for every client."
      },
      {
        "heading": "APIs and HTTP",
        "content": "An API is a defined way for one system to ask another to do something. Web APIs use HTTP: a client sends a request with a method (such as GET to read or POST to create), a URL, headers and sometimes a body, and the server returns a status code and a response body. The status code tells the client what happened, for example `200` for success or `404` when the item doesn't exist, so it can react correctly."
      },
      {
        "heading": "Requests, responses and JSON",
        "content": "Most web APIs send data as JSON, a plain-text format of named fields and values. A data contract describes exactly which fields a request and response contain and their types. If either side changes the contract without the other knowing, the integration breaks, and often silently: if the backend renames `fullName` to `name`, the frontend still looks for `fullName`, finds nothing and shows blank names, with no error message pointing at the cause."
      },
      {
        "heading": "Dependencies and environment variables",
        "content": "Dependencies are the libraries and services an application relies on; if one is missing or a different version, the app may fail to start or behave differently. Environment variables hold configuration that changes between environments, such as API URLs and keys, so the same code can run anywhere. Hard-code the test API's URL instead and production would quietly call the test system. Secrets should never be committed to the code: anyone with access to the repository can read and use them, and deleting them later doesn't help, because they stay in the version history. A leaked key has to be revoked and replaced."
      },
      {
        "heading": "Postman and Swagger",
        "content": "Postman lets you send API requests by hand, inspect responses and save collections of requests. Swagger (OpenAPI) documents an API and often lets you try requests from the browser. Calling the API directly takes the frontend out of the picture: if Postman gets the right response, the bug is in the frontend; if it doesn't, the bug is in the API."
      },
      {
        "heading": "Practical: connect a frontend to an API",
        "content": "Connect a frontend application to an existing API, display the response, and validate it with Postman. Then change a field name in the response and observe how the frontend breaks — usually not with an error, but with data quietly missing from the screen."
      }
    ]
  },
  {
    "slug": "software-testing-fundamentals",
    "title": "Software Testing Fundamentals",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Testing is how you find out whether software really works before users do. Use case 1: A form accepts a negative quantity because nobody tested the boundary. Use case 2: A vague bug report wastes a developer's afternoon, while a structured one gets fixed in an hour. Use case 3: A team relies only on manual testing and keeps reintroducing old bugs."
      },
      {
        "heading": "Quality assurance versus quality control",
        "content": "Quality assurance is about the process: preventing defects by building quality into how the team works. Quality control is about the product: finding defects by checking the software. Teams need both: quality control alone only catches defects after they've been built, when they cost more to fix, while quality assurance reduces how many are made in the first place. A rule that every change is code-reviewed is QA; running test cases against a build is QC."
      },
      {
        "heading": "Manual and automated testing",
        "content": "Manual testing is done by a person following steps and judging results; it's good for exploration and usability, because a person notices a confusing screen that no script was told to check. Automated testing runs scripted checks by machine; it's fast, repeatable and good for regression. Re-running 300 checks by hand after every change would take days, and people start skipping steps, which is how old bugs slip back in."
      },
      {
        "heading": "Levels of testing",
        "content": "1. Unit testing — individual functions, such as 'does the discount calculation work?'. 2. Integration testing — connected components, such as 'does the order service talk to the payment service?'. 3. System testing — the complete application, such as 'can the whole ordering workflow be completed?'. 4. Acceptance testing — whether it meets business and user expectations. Each level catches what the others miss: a unit test is fast and points straight at the broken function but can't see two services disagreeing, while a system test sees the whole workflow but is slower and harder to pinpoint. Rely on one level and the others' bugs are left for users to find."
      },
      {
        "heading": "Positive, negative and edge cases",
        "content": "Positive tests use valid inputs and expect success. Negative tests use invalid inputs and expect a safe, clear failure. Edge cases and boundary conditions test the limits, such as zero, the maximum allowed value and one more than the maximum. Bugs cluster at the limits because boundary rules are easy to get slightly wrong: writing `<` instead of `<=` rejects the maximum itself. If the maximum is 10, test 10 (accepted) and 11 (rejected). Skip negative tests and a form can end up accepting a quantity of -3, producing an order with a negative total."
      },
      {
        "heading": "Expected versus actual results",
        "content": "Every test case states the expected result before it's run; decide it afterwards and you tend to accept whatever the software did as correct. The test passes only if the actual result matches. A mismatch is a defect, or a sign the requirement is unclear."
      },
      {
        "heading": "Writing a defect report",
        "content": "A good defect report lets someone reproduce the problem without asking you questions. It includes: 1. A short, specific title. 2. Steps to reproduce. 3. Expected result. 4. Actual result. 5. Environment and version. 6. Evidence, such as screenshots or logs. 7. Severity. Each part has a job: without steps the developer can't make the bug happen again, and a bug nobody can reproduce rarely gets fixed; the environment and version matter because a bug may exist only on one build or environment; severity tells the team how urgently to look at it."
      },
      {
        "heading": "Practical: test and report",
        "content": "Test an application, identify defects, and write a structured bug report for each one using the format above."
      }
    ]
  },
  {
    "slug": "documentation-fundamentals",
    "title": "Documentation Fundamentals",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Good documentation lets other people use, run and change your work without needing you. Use case 1: A new engineer gets an app running in 15 minutes from the README instead of two days of questions. Use case 2: A known limitation is written down, so nobody wastes time treating it as a bug. Use case 3: Out-of-date setup steps break onboarding, and version-controlled docs fix it."
      },
      {
        "heading": "Why documentation matters",
        "content": "Documentation preserves knowledge when people leave, speeds up onboarding, reduces mistakes and makes the system easier to support. Undocumented software depends on the memory of whoever wrote it, so when that person leaves, goes on holiday or simply forgets, nobody can safely fix or change it."
      },
      {
        "heading": "Technical versus functional documentation",
        "content": "Technical documentation explains how the system is built and run: architecture, setup, configuration and APIs. Functional documentation explains what the system does for users: features, workflows and business rules. They serve different readers — engineers need the first; users, support staff and the business need the second — so mixing them leaves both hunting for what they need."
      },
      {
        "heading": "Writing a good README",
        "content": "A README is the front door of a project. It should cover: 1. What the project is and who it's for. 2. Prerequisites. 3. Installation and setup steps. 4. Configuration, including environment variables. 5. How to run it and run the tests. 6. Known limitations. 7. Where to get help. Each missing item is a place where a new reader gets stuck and has to find someone to ask."
      },
      {
        "heading": "Markdown",
        "content": "Markdown is a simple text format for documentation. It supports headings, lists, links, tables and code blocks, and renders nicely on platforms like GitHub. Because it's plain text, it can live in the repository beside the code, and a change to it shows up line by line in a code review, which a word-processor file can't do."
      },
      {
        "heading": "Guides, assumptions and limitations",
        "content": "Installation and configuration guides should be tested by following them on a clean machine, because your own machine already has the tools and settings the guide may forget to mention, so you'd never notice the gap. Document the assumptions your software makes and its known limitations, so readers understand its boundaries: 'assumes every clinic is in one time zone' warns the team before they add a clinic abroad, and a documented export limit stops being reported as a new bug every week."
      },
      {
        "heading": "Documentation version control",
        "content": "Keep documentation in the same repository as the code and update it in the same change. That way the docs match the version of the code they describe, and a reviewer can spot a missing doc update in the same pull request. Docs kept somewhere else drift: an environment variable is renamed in the code, the wiki still shows the old name, and the next new starter's setup fails."
      },
      {
        "heading": "Practical: document an application",
        "content": "Document an existing application so another engineer can install and run it independently. Then ask someone else to follow your instructions and fix every place they get stuck."
      },
      {
        "heading": "Level 1 exit criteria",
        "content": "By the end of Level 1 you should be able to explain the development lifecycle, perform basic integrations, run manual tests, report defects and produce foundational documentation with guidance."
      }
    ]
  },
  {
    "slug": "application-and-system-integration",
    "title": "Application and System Integration",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Real applications connect to databases, identity providers and third-party services, and each connection can fail in its own way. Use case 1: A payment provider is down, and your app shows a clear message instead of crashing. Use case 2: You mock an email service so tests run without sending real emails. Use case 3: A 401 error turns out to be an expired token, and you trace it in minutes."
      },
      {
        "heading": "API contracts and specifications",
        "content": "An API specification, often written in OpenAPI, defines endpoints, request and response formats, status codes and errors. Agreeing on it first lets frontend and backend teams work in parallel. Without it, each side guesses at field names and formats, and the mismatches only show up when the two halves are finally connected, usually late, when fixing them delays everything."
      },
      {
        "heading": "Authentication and authorization",
        "content": "Authentication proves who is calling, for example with a login session or token. Authorization decides what that caller may do. Integrations must pass credentials securely and handle expired or invalid ones. Credentials sent over plain HTTP or written to logs can be copied and reused by someone else. Tokens expire on purpose, so a stolen one stops working; an integration that doesn't expect this starts failing every request with `401` once its token runs out, until it gets a new one."
      },
      {
        "heading": "Database and third-party integration",
        "content": "Database integration covers connecting, querying and handling connection failures. Third-party integration covers external services such as payments, email or maps, which you don't control and which may be slow, change or fail. Plan for that: if your code waits on a slow provider with no time limit, your own pages hang too, and if the database connection drops mid-request, the user should get a clear error rather than a crash."
      },
      {
        "heading": "Error handling and status codes",
        "content": "Common HTTP status codes tell the caller what happened: 1. 200 OK — success. 2. 201 Created — a resource was created. 3. 400 Bad Request — invalid input. 4. 401 Unauthorized — not authenticated. 5. 403 Forbidden — authenticated but not allowed. 6. 404 Not Found — the resource doesn't exist. 7. 500 Internal Server Error — the server failed. 8. 503 Service Unavailable — the service is temporarily down. The code matters because callers decide what to do from it: a 4xx means the request must be fixed, so sending it again won't help, while a 500 or 503 may succeed later. An API that returns 200 with an error message in the body hides the failure from clients and from monitoring."
      },
      {
        "heading": "Mocking and configuration",
        "content": "Mocking replaces an external dependency with a fake that behaves predictably, so you can test without the real service. That helps because the real one may send real emails or take real payments, may be slow or down, and can't be made to fail on demand. A mock only does what you told it, though, so it can't prove the real service accepts your requests. Dependency and configuration management keeps versions and settings consistent across environments, because a test only predicts production if it ran against the same thing: if staging uses version 2.3 of a PDF library and production 2.1, invoices can work in staging and break in production. Pinning exact versions and managing each environment's settings deliberately prevents that."
      },
      {
        "heading": "Troubleshooting integration failures",
        "content": "Work from the outside in: confirm the request is correct, check the response status and body, read the logs on both sides, compare configuration between environments, and test the external service on its own. Each step rules out a whole layer, so you narrow the cause down instead of guessing: if the request is right but the response is wrong, the problem is on the server side, and its logs usually say why."
      },
      {
        "heading": "Practical: integrate a full application",
        "content": "Integrate a frontend, backend, database and an external service into one working application. Handle the external service being unavailable gracefully."
      }
    ]
  },
  {
    "slug": "integration-testing-and-quality-assurance",
    "title": "Integration Testing and Quality Assurance",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Unit tests prove the parts work; integration and end-to-end tests prove they work together. Use case 1: Every unit test passes, but checkout fails because two services disagree on a date format. Use case 2: A regression suite catches a bug before release instead of a customer catching it after. Use case 3: Shared test data keeps changing and makes tests fail randomly, until you manage it properly."
      },
      {
        "heading": "Integration test strategies",
        "content": "Integration tests check that connected components work together, such as an API and its database. Decide which connections matter most, because you can't test every combination; start where a failure would cost most, such as payments. Test them with real or realistic dependencies, because a mock only behaves the way you programmed it, so it can't reveal that the real database rejects a query or the real service expects a different date format."
      },
      {
        "heading": "API and end-to-end testing",
        "content": "API tests send requests directly to the backend and check responses, including error cases. End-to-end tests drive the application like a user, across the whole system, such as 'register, order, pay and receive confirmation'. API tests are fast and show exactly which endpoint failed; end-to-end tests are slower and break more easily, for example when a button moves, but they're the only tests that prove a whole journey works. Teams usually write many API tests and a few end-to-end tests for the most important journeys."
      },
      {
        "heading": "Test data and regression",
        "content": "Test data should be known, repeatable and independent between tests. If tests share data, one test changing it can make another fail depending on the order they run in, and failures that have nothing to do with the code teach people to ignore failing tests. Regression testing re-runs existing tests after changes to make sure previous functionality still works, because a change in one place often breaks something that looks unrelated."
      },
      {
        "heading": "Coverage, severity and priority",
        "content": "Test coverage measures how much of the code or requirements tests exercise; high coverage doesn't guarantee good tests, because it counts what ran, not what was checked. A test that calls a function and never checks the result adds coverage but can never fail. Severity is how much damage a defect does; priority is how soon it must be fixed. A typo on the home page can be low severity but high priority."
      },
      {
        "heading": "Automation and CI/CD",
        "content": "Automated tests are most valuable when they run on every change in a CI/CD pipeline, so problems are caught before merging or releasing. A failure then points at one small change, which is fixed while it's fresh. A suite run 'when someone remembers' lets broken code sit in the main branch for days, and by then nobody knows which of twenty changes caused it."
      },
      {
        "heading": "The testing layers",
        "content": "Passing all technical tests doesn't automatically mean the application satisfies business requirements, because the tests check the software against the requirements as written; if a need was never written down, every test can pass and the software is still wrong. The layers: 1. Unit — individual functions. 2. Integration — connected components. 3. System — the complete application. 4. End-to-end — a complete user journey. 5. Regression — existing functionality still works after a change. 6. UAT — business and user expectations. 7. Smoke — critical functionality works after deployment."
      },
      {
        "heading": "Practical: an automated integration suite",
        "content": "Build and run an automated integration test suite covering both successful and unsuccessful scenarios, and run it in a CI pipeline."
      }
    ]
  },
  {
    "slug": "user-acceptance-testing",
    "title": "User Acceptance Testing",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Software can pass every technical test and still not do what the business needs. UAT is where the business confirms it does. Use case 1: Testers confirm the booking flow works, but the business points out it ignores public holidays. Use case 2: A traceability matrix shows two requirements have no tests at all. Use case 3: A formal sign-off protects the team when a stakeholder later says they never approved a change."
      },
      {
        "heading": "UAT versus QA versus system testing",
        "content": "QA and system testing check that the software works as specified. UAT checks that it meets business needs in realistic use, and it's done by or with the business users. Both are needed because the specification itself can be wrong or incomplete: QA confirms the software matches it, but only the people who do the work every day can tell you that, say, the clinic also opens on Saturday mornings."
      },
      {
        "heading": "Requirements, user stories and acceptance criteria",
        "content": "A user story describes a need from the user's view: 'As a customer, I want to reschedule a booking so that I don't lose my deposit.' The 'so that' part gives the reason, which helps the team decide sensibly when an unexpected case comes up. Acceptance criteria are the testable conditions that must be true for the story to be accepted. They must be testable because a vague criterion such as 'easy to use' can't pass or fail, so acceptance turns into an argument."
      },
      {
        "heading": "Given, When, Then",
        "content": "Scenarios are often written in Given/When/Then form: Given a customer with a booking tomorrow, When they reschedule it to next week, Then the booking moves and the deposit is kept. Each part maps to setup, action and expected outcome. Because it's plain language, business users can read and correct the scenarios, and the same scenario then works as a test case."
      },
      {
        "heading": "Traceability",
        "content": "A requirements traceability matrix links each requirement to its tests and their results, so you can prove every requirement was tested and see which ones weren't. Without it, an untested requirement stays invisible until a user hits the problem in production; and when a requirement changes, the matrix shows which tests need updating."
      },
      {
        "heading": "Planning and running UAT",
        "content": "1. Plan the scope, participants, schedule and entry criteria. 2. Prepare a UAT environment and realistic test data. 3. Brief stakeholders and facilitate the testing sessions. 4. Triage defects found and retest fixes. 5. Obtain formal acceptance and sign-off. Entry criteria matter because business users test alongside their day jobs, and unstable software wastes their time and their trust. Realistic data matters because made-up data like 'Test Test' hides problems with real long names, addresses and histories. Fixes are retested because a fix can fail or break something nearby."
      },
      {
        "heading": "Practical: a simulated UAT session",
        "content": "Create a UAT plan and facilitate a simulated acceptance testing session with business stakeholders. Record results, triage defects and document the sign-off decision."
      }
    ]
  },
  {
    "slug": "technical-and-functional-documentation",
    "title": "Technical and Functional Documentation",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "As systems grow, a README isn't enough. Teams need documents that explain decisions, design and behaviour. Use case 1: An ADR explains why the team chose a message queue, so a new engineer doesn't undo it. Use case 2: An OpenAPI spec lets a partner integrate without a single meeting. Use case 3: Release notes tell support staff exactly what changed."
      },
      {
        "heading": "Requirements and design documents",
        "content": "1. Software requirements specification — the agreed requirements, functional and non-functional. 2. Architecture diagrams — the main components and how they connect. 3. Entity relationship diagrams — the data model and relationships. 4. Sequence diagrams — the order of interactions between components for a workflow. The specification is the agreed baseline, so 'that's not what we agreed' is settled by reading it rather than from memory; the diagrams let a newcomer understand the system in an hour instead of reading code for days."
      },
      {
        "heading": "API documentation and ADRs",
        "content": "API documentation using OpenAPI describes every endpoint precisely and can be used to generate clients and tests. That keeps it honest: hand-written docs can drift from the code unnoticed, but a wrong spec breaks the generated clients and tests, so someone notices. An Architecture Decision Record captures one important decision: the context, the options considered, the decision and its consequences. Without the reasons, a later engineer sees only the decision, may take it for a mistake and undo it, bringing back the problem it solved."
      },
      {
        "heading": "User and test documentation",
        "content": "1. User guides and workflows — how users achieve their goals. 2. Test plans — what will be tested, how and with what data. 3. Test reports — what was tested and the results. 4. Release notes and changelogs — what changed in each version. The plan is written before testing so gaps and disagreements surface early rather than halfway through; the report is the evidence behind the release decision; release notes stop support staff and users being surprised by a change."
      },
      {
        "heading": "Documentation reviews",
        "content": "Documents should be reviewed like code: checked for accuracy, clarity and completeness by someone other than the author. The author knows what they meant and fills in missing steps without noticing; a reviewer who follows the text exactly finds those gaps before a real reader does."
      },
      {
        "heading": "Practical: a documentation package",
        "content": "Produce a complete documentation package for an integrated application: requirements, architecture and sequence diagrams, an OpenAPI spec, at least one ADR, a user guide, a test report and release notes."
      },
      {
        "heading": "Level 2 exit criteria",
        "content": "By the end of Level 2 you should be able to integrate multiple systems, develop structured test plans, facilitate UAT and produce professional documentation with limited supervision."
      }
    ]
  },
  {
    "slug": "advanced-integration-and-system-reliability",
    "title": "Advanced Integration and System Reliability",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "In distributed systems, other services will be slow, fail or send the same message twice. Reliable integrations handle this without corrupting data. Use case 1: A payment webhook arrives twice, and idempotency prevents a double charge. Use case 2: A slow downstream service triggers a circuit breaker instead of taking your whole app down. Use case 3: Distributed tracing shows exactly which service made a request slow."
      },
      {
        "heading": "Monoliths and distributed systems",
        "content": "A monolith runs as one application, which is simpler to build and deploy. A distributed architecture splits it into services that communicate over the network, which lets teams scale and deploy independently but adds network failures and complexity. A function call inside a monolith can't get lost, but a network call can time out, arrive twice or fail halfway, and your code must handle each case. Debugging gets harder too, because one request's story is spread across several services' logs."
      },
      {
        "heading": "Synchronous, asynchronous and event-driven",
        "content": "Synchronous communication waits for a response, such as an HTTP call, so the caller is stuck if the other side is slow. Asynchronous communication sends a message and carries on, using message queues: checkout can confirm the order at once while the email is sent a few seconds later, and an email outage doesn't stop orders. The trade-off is that the result arrives later and a message can be delivered more than once. In event-driven integration, services publish events, such as 'order placed', and other services react. Webhooks are HTTP callbacks a provider sends to notify you of an event, so you don't have to keep asking whether it has happened yet."
      },
      {
        "heading": "Versioning and contract testing",
        "content": "API versioning lets you change an API without breaking existing clients. Backward compatibility means new versions still accept what old clients send and still return the fields they read. Adding an optional field is usually safe; renaming or removing a field, changing its type or making an optional field required breaks old clients. This matters because you can't update every client at once: a mobile app stays on users' phones until they update it, so if `name` is renamed to `fullName` in place, the old app shows blank names. Breaking changes therefore go into a new version, such as `/v2/`, while the old one keeps running. Contract testing, for example with Pact, checks that a provider still meets what each consumer expects, so a breaking change fails in the provider's pipeline instead of in production."
      },
      {
        "heading": "Resilience patterns",
        "content": "1. Timeouts — never wait forever for a response; without one, calls to a hung service pile up holding connections until your own app stops responding. 2. Retries — try again after a temporary failure, such as a timeout or a 503, with increasing delays, because instant retries from many clients hammer a struggling service and keep it down. Don't retry a 400: it will fail the same way. 3. Circuit breakers — stop calling a failing service for a while so it can recover, and so users get a fast error instead of each waiting for the timeout. 4. Idempotency — make repeated requests safe, so retries don't duplicate effects. A retry may repeat a request that actually succeeded but whose response was lost; without idempotency, that's a second charge."
      },
      {
        "heading": "Observability and security",
        "content": "Logging records what happened, monitoring tracks metrics and alerts, and distributed tracing follows one request across services. Tracing is needed because each service's logs show only its own part, so without it you can't tell which of five services made a request slow. Integration security covers authenticating callers, encrypting traffic and validating every input, even from your own services, because a buggy or compromised service can send harmful data just as an outsider can."
      },
      {
        "heading": "Practical: a resilient integration",
        "content": "Implement an integration that handles service failures without corrupting data or duplicating transactions, using timeouts, retries, idempotency and clear logging."
      }
    ]
  },
  {
    "slug": "advanced-testing-and-uat-governance",
    "title": "Advanced Testing and UAT Governance",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Senior engineers decide what to test most, when software is ready, and how to handle disagreement. Use case 1: There's only a week to test, and risk-based testing focuses it on payments, not the help page. Use case 2: Two stakeholders want contradictory behaviour, and you facilitate a decision. Use case 3: A critical defect is found during UAT, and you make a clear go/no-go recommendation."
      },
      {
        "heading": "Risk-based testing",
        "content": "Risk-based testing spends the most effort where failure would do the most harm or is most likely, such as money handling, security and complex workflows. Testing time is always limited, and spreading it evenly gives the payment flow the same attention as the help page. Risk combines how likely a failure is with how bad it would be, so a rarely used feature that could overpay customers still ranks high."
      },
      {
        "heading": "Specialised testing",
        "content": "1. Performance and load testing — the system meets response times and handles expected and peak load. 2. Security testing — vulnerabilities are found before attackers find them. 3. Accessibility testing — people with disabilities can use the system. 4. Complex business workflow validation — long, multi-step processes work end to end. These need their own tests because ordinary functional testing doesn't reveal them: a site can work perfectly for one tester and take 20 seconds for 5,000 users, a security hole doesn't show in normal use, and a button with no text label works with a mouse but is unusable with a screen reader."
      },
      {
        "heading": "Regression and coverage",
        "content": "Automated regression strategies decide which tests run on every change and which run nightly or before release, because running a three-hour suite on every change would hold up every developer. The trade-off is that a bug only the slow suite catches is found the next morning rather than within minutes. Requirements coverage analysis checks every requirement has tests and identifies gaps, because code coverage can be high while a whole requirement has no test at all."
      },
      {
        "heading": "Governing UAT",
        "content": "1. Entry criteria — what must be true before UAT starts, such as system testing complete and no open critical defects; starting earlier wastes business users' time on software that isn't ready. 2. Exit criteria — what must be true to finish, such as all scenarios run and no critical defects open; without them, UAT ends when time runs out rather than when the evidence says it's ready. 3. Conditional acceptance — the business accepts with known issues to be fixed by a date; without an owner and a date, a known issue quietly becomes permanent. 4. Go/no-go recommendation — a clear, evidence-based release recommendation. 5. Audit evidence — records that show what was tested and approved, which auditors or regulators may ask for months later and which settle 'who approved this?' disputes."
      },
      {
        "heading": "Conflicting stakeholders",
        "content": "When stakeholders disagree, bring the requirements and evidence, make the trade-offs explicit, and get a decision from the person with authority, recording it. Engineers shouldn't quietly pick a side: they don't own the business trade-off, and whoever loses will blame them. An unrecorded decision also tends to be reopened weeks later, after the work is built."
      },
      {
        "heading": "Practical: lead a UAT cycle",
        "content": "Lead a UAT cycle involving multiple stakeholders, conflicting requirements and critical defects, and finish with a documented go/no-go recommendation."
      }
    ]
  },
  {
    "slug": "release-management-and-production-readiness",
    "title": "Release Management and Production Readiness",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "A release is where all the earlier work pays off or fails publicly. Good release management makes it boring and reversible. Use case 1: A feature flag lets you turn off a broken feature in seconds without redeploying. Use case 2: A failed database migration has a tested rollback plan. Use case 3: A smoke test catches a broken login immediately after deployment."
      },
      {
        "heading": "CI/CD and quality gates",
        "content": "Continuous integration builds and tests every change automatically, so a problem is caught while the change is small and fresh. Continuous delivery keeps the software always releasable and automates the steps up to production, so releasing is a routine, one-click step rather than a risky manual procedure. (Continuous deployment goes one step further and releases every passing change to production automatically.) Quality gates stop a release if checks such as tests or security scans fail. Because the gate is a rule, deadline pressure can't talk anyone into shipping a known problem."
      },
      {
        "heading": "Release strategies and feature flags",
        "content": "1. Big bang — release to everyone at once; simplest, but if it breaks, it breaks for everyone. 2. Blue-green — run the new version alongside the old and switch traffic; switching back is almost instant, but you need two full environments. 3. Canary — release to a small share of users first, then widen, so a problem hits, say, 5% of users instead of all of them. 4. Feature flags — deploy code switched off and turn it on separately, for some or all users; a broken feature can be switched off in seconds, though old flags must be removed later or they pile up as clutter in the code."
      },
      {
        "heading": "Migrations and configuration",
        "content": "Database migrations change the schema in a controlled, versioned way and should be backward compatible where possible, meaning the previous version of the code still works on the new schema. That matters because old and new code often run at the same time during a release (blue-green, canary), and a rollback puts the old code back on the new schema. Rename `phone` to `mobile` in one step and the old version fails on every query that reads `phone`, so even rolling back doesn't help. The safe pattern is to add `mobile`, copy the data across, move the code over, and remove `phone` in a later release. Environment configuration must be correct and consistent for the target environment: a production release still pointing at the staging database fails even though the code is fine. Secrets must be managed securely, never stored in the code or written to logs."
      },
      {
        "heading": "Rollback and smoke testing",
        "content": "A rollback strategy defines how to return to the previous working version quickly, and it should be rehearsed, because an untried plan tends to fail when it's needed: a missing database step or an unknown password turns a ten-minute rollback into an hour-long outage. Smoke tests check critical functionality straight after deployment, so a broken login is caught in minutes, before most users hit it and while rolling back is still simple."
      },
      {
        "heading": "Operating the release",
        "content": "After release, production monitoring watches errors, performance and key business metrics. Business metrics are included because servers can look healthy while customers can't complete a booking. Incident management defines how problems are reported, handled and communicated, so during an outage people aren't all fixing the same thing while nobody tells customers. Operational handover gives the support team what they need to run the system; without it, every user question ends up with the developers."
      },
      {
        "heading": "Practical: a controlled release",
        "content": "Prepare, validate and execute a release in a controlled environment, then simulate a failure and perform a rollback."
      }
    ]
  },
  {
    "slug": "documentation-governance-and-engineering-ownership",
    "title": "Documentation Governance and Engineering Ownership",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "The ultimate test of your work is whether another team can run and change it without you. Use case 1: A runbook lets the on-call engineer fix a 3 a.m. outage without waking the original developer. Use case 2: A technical debt register helps leadership decide what to fix first. Use case 3: A complete handover lets you move to a new project cleanly."
      },
      {
        "heading": "Documentation as code",
        "content": "Documentation as code keeps docs in version control next to the code, reviews them in the same way and checks them automatically, for example for broken links, so docs change and get reviewed alongside the code they describe. There should be one source of truth for each topic, because copies drift apart and readers can't tell which one is right, with a clear owner responsible for keeping it accurate; a document everyone owns is updated by no one."
      },
      {
        "heading": "Operational documentation",
        "content": "1. Operational runbooks — step-by-step procedures for routine tasks and incidents, written so someone who has never touched the system can follow them at 3 a.m.; guessing under pressure makes outages longer or worse. 2. Troubleshooting guides — symptoms, causes and fixes for common problems. 3. Security and compliance documentation — controls, data handling and evidence for audits; when an auditor asks for proof, a control with no records counts as not done."
      },
      {
        "heading": "Technical debt and knowledge transfer",
        "content": "A technical debt register records known shortcuts and weaknesses, their impact and the plan to address them. Debt that isn't recorded is invisible to the people who set priorities, so it isn't scheduled until it causes an incident; with its impact written down, it can be weighed against new features. Knowledge transfer moves understanding to others through documentation, walkthroughs and pairing: documents capture the steps, while walkthroughs and pairing pass on the reasons and the odd cases nobody thought to write down."
      },
      {
        "heading": "Handover and retrospectives",
        "content": "An engineering handover gives the receiving team everything they need to own the system. A post-release retrospective reviews what went well and what to improve, and turns the lessons into actions, each with an owner and a date. A lesson with no action behind it is forgotten, and the same problem comes back next release."
      },
      {
        "heading": "Practical: hand over an application",
        "content": "Hand over a complete application to another engineering team without them needing verbal instructions from the original developers. Any question they have to ask is a gap to fix in the documentation."
      },
      {
        "heading": "Capstone: a production-ready application",
        "content": "Work on one application, such as a service booking and management platform, throughout the course, growing it from a frontend, backend and database into a fully tested, documented and releasable system. The deliverables cover four areas: 1. Integration — working frontend, backend and database, an external service, API contracts, an error-handling strategy and integration test evidence. 2. Testing and UAT — a master test plan, manual and automated test cases, a traceability matrix, a defect register, UAT evidence and stakeholder sign-off. 3. Documentation — README, architecture diagrams, API docs, ADRs, installation guide, user guide and runbook. 4. Production readiness — a CI/CD pipeline, deployment and rollback plans, release notes, a readiness checklist and a handover package."
      },
      {
        "heading": "Assessment and completion",
        "content": "Weights: knowledge checks 10%, practical exercises 20%, integration 15%, testing and UAT 20%, documentation 15%, capstone and independent delivery 20%. Completion requires Level 3, Independent, in each core area — a high quiz score can't make up for being unable to integrate, test or document independently. The ultimate test: another engineer can receive your work, understand it, run it, test it, maintain it and extend it without depending on you."
      },
      {
        "heading": "Level 3 exit criteria",
        "content": "By the end of Level 3 you should independently manage integration, testing, UAT, documentation and release readiness, communicate risks, and provide evidence to support delivery decisions."
      }
    ]
  }
];
