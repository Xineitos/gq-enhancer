# SDLC: Integration to Production Readiness — lessons, written from SDLC_Course_Curriculum.md
# (a master curriculum: topic outlines are expanded here into plain explanations). Generate with:
#   python scripts/custom-courses/build.py lessons sdlc/lessons sdlcLessons sdlc.ts "SDLC: Integration to Production Readiness"
from coursekit import lesson

# ---------------------------------------------------------------- Level 1: Beginner

lesson("introduction-to-the-software-development-lifecycle", "Introduction to the Software Development Lifecycle",
("Why should you know this?",
 "Writing code that works on your machine is only one part of delivering software. The SDLC is the whole journey from an idea to software that runs reliably for real users. "
 "Use case 1: A feature is 'done' in code but nobody tested, documented or deployed it, and the SDLC shows what's missing. "
 "Use case 2: A team argues about what 'ready' means for a ticket, and a Definition of Ready settles it. "
 "Use case 3: A bug appears only in production because staging was set up differently, and you understand why environments matter."),
("The SDLC stages",
 "Documentation is a continuous responsibility throughout the lifecycle, and integration and testing should happen incrementally, not only at the end. The stages are: "
 "1. Requirements and discovery — understand the problem and what users need. 2. Planning and design — decide how to build it. 3. Development — write the code. 4. Integration — connect it with other components and systems. 5. Testing and quality assurance — check it works and meets quality standards. 6. User acceptance testing — business users confirm it meets their needs. 7. Release and deployment — put it into production. 8. Operations and maintenance — run, monitor and improve it."),
("Methodologies",
 "1. Waterfall — each stage is finished before the next begins; predictable but slow to change. 2. Agile — work is delivered in short iterations with frequent feedback. 3. Iterative development — the product is built and improved in repeated cycles. Most teams today use an agile or iterative approach."),
("Roles and responsibilities",
 "Typical roles include product owners or business analysts (requirements), developers (building), testers or QA engineers (quality), DevOps or platform engineers (environments and releases), and business stakeholders (acceptance). Everyone shares responsibility for quality and documentation."),
("Functional and non-functional requirements",
 "Functional requirements describe what the system does, such as 'a customer can book an appointment'. Non-functional requirements describe how well it does it, such as response time, security, availability and accessibility."),
("Definition of Ready and Definition of Done",
 "1. Definition of Ready — what a piece of work needs before development starts, such as clear acceptance criteria and no open blockers. 2. Definition of Done — what must be true before work counts as finished, such as code reviewed, tests passing, documentation updated and deployed to the agreed environment."),
("Environments",
 "1. Development — where engineers build and experiment. 2. Testing — where QA runs tests. 3. Staging — a production-like environment for final checks. 4. Production — where real users use the software. Differences between environments are a common source of 'works on my machine' bugs."),
("Practical: map an application to the SDLC",
 "Take a sample application and map it against each stage of the SDLC. For each stage, write what was done, who did it, and what evidence exists."),
)

lesson("introduction-to-software-integration", "Introduction to Software Integration",
("Why should you know this?",
 "Almost every application is made of parts that must work together. Integration is where many real-world bugs live. "
 "Use case 1: The frontend shows an empty list because the API renamed a field. "
 "Use case 2: An app works locally but fails in testing because an environment variable is missing. "
 "Use case 3: You use Postman to prove whether a bug is in the frontend or the API."),
("What integration means",
 "Integration is connecting separate components so they work as one system: a frontend calls a backend, the backend reads and writes a database, and the backend may call external services."),
("Frontend, backend and database",
 "1. Frontend — the user interface in the browser or app. 2. Backend — the server that holds business logic and exposes APIs. 3. Database — where data is stored. The frontend never talks to the database directly; it goes through the backend."),
("APIs and HTTP",
 "An API is a defined way for one system to ask another to do something. Web APIs use HTTP: a client sends a request with a method (such as GET to read or POST to create), a URL, headers and sometimes a body, and the server returns a status code and a response body."),
("Requests, responses and JSON",
 "Most web APIs send data as JSON. A data contract describes exactly which fields a request and response contain and their types. If either side changes the contract without the other knowing, the integration breaks."),
("Dependencies and environment variables",
 "Dependencies are the libraries and services an application relies on. Environment variables hold configuration that changes between environments, such as API URLs and keys, so the same code can run anywhere. Secrets should never be committed to the code."),
("Postman and Swagger",
 "Postman lets you send API requests by hand, inspect responses and save collections of requests. Swagger (OpenAPI) documents an API and often lets you try requests from the browser."),
("Practical: connect a frontend to an API",
 "Connect a frontend application to an existing API, display the response, and validate it with Postman. Then change a field name in the response and observe how the frontend breaks."),
)

lesson("software-testing-fundamentals", "Software Testing Fundamentals",
("Why should you know this?",
 "Testing is how you find out whether software really works before users do. "
 "Use case 1: A form accepts a negative quantity because nobody tested the boundary. "
 "Use case 2: A vague bug report wastes a developer's afternoon, while a structured one gets fixed in an hour. "
 "Use case 3: A team relies only on manual testing and keeps reintroducing old bugs."),
("Quality assurance versus quality control",
 "Quality assurance is about the process: preventing defects by building quality into how the team works. Quality control is about the product: finding defects by checking the software."),
("Manual and automated testing",
 "Manual testing is done by a person following steps and judging results; it's good for exploration and usability. Automated testing runs scripted checks by machine; it's fast, repeatable and good for regression."),
("Levels of testing",
 "1. Unit testing — individual functions, such as 'does the discount calculation work?'. 2. Integration testing — connected components, such as 'does the order service talk to the payment service?'. 3. System testing — the complete application, such as 'can the whole ordering workflow be completed?'. 4. Acceptance testing — whether it meets business and user expectations."),
("Positive, negative and edge cases",
 "Positive tests use valid inputs and expect success. Negative tests use invalid inputs and expect a safe, clear failure. Edge cases and boundary conditions test the limits, such as zero, the maximum allowed value and one more than the maximum."),
("Expected versus actual results",
 "Every test case states the expected result before it's run. The test passes only if the actual result matches. A mismatch is a defect, or a sign the requirement is unclear."),
("Writing a defect report",
 "A good defect report lets someone reproduce the problem without asking you questions. It includes: "
 "1. A short, specific title. 2. Steps to reproduce. 3. Expected result. 4. Actual result. 5. Environment and version. 6. Evidence, such as screenshots or logs. 7. Severity."),
("Practical: test and report",
 "Test an application, identify defects, and write a structured bug report for each one using the format above."),
)

lesson("documentation-fundamentals", "Documentation Fundamentals",
("Why should you know this?",
 "Good documentation lets other people use, run and change your work without needing you. "
 "Use case 1: A new engineer gets an app running in 15 minutes from the README instead of two days of questions. "
 "Use case 2: A known limitation is written down, so nobody wastes time treating it as a bug. "
 "Use case 3: Out-of-date setup steps break onboarding, and version-controlled docs fix it."),
("Why documentation matters",
 "Documentation preserves knowledge when people leave, speeds up onboarding, reduces mistakes and makes the system easier to support. Undocumented software depends on the memory of whoever wrote it."),
("Technical versus functional documentation",
 "Technical documentation explains how the system is built and run: architecture, setup, configuration and APIs. Functional documentation explains what the system does for users: features, workflows and business rules."),
("Writing a good README",
 "A README is the front door of a project. It should cover: "
 "1. What the project is and who it's for. 2. Prerequisites. 3. Installation and setup steps. 4. Configuration, including environment variables. 5. How to run it and run the tests. 6. Known limitations. 7. Where to get help."),
("Markdown",
 "Markdown is a simple text format for documentation. It supports headings, lists, links, tables and code blocks, and renders nicely on platforms like GitHub."),
("Guides, assumptions and limitations",
 "Installation and configuration guides should be tested by following them on a clean machine. Document the assumptions your software makes and its known limitations, so readers understand its boundaries."),
("Documentation version control",
 "Keep documentation in the same repository as the code and update it in the same change. That way the docs match the version of the code they describe."),
("Practical: document an application",
 "Document an existing application so another engineer can install and run it independently. Then ask someone else to follow your instructions and fix every place they get stuck."),
("Level 1 exit criteria",
 "By the end of Level 1 you should be able to explain the development lifecycle, perform basic integrations, run manual tests, report defects and produce foundational documentation with guidance."),
)

# ---------------------------------------------------------------- Level 2: Intermediate

lesson("application-and-system-integration", "Application and System Integration",
("Why should you know this?",
 "Real applications connect to databases, identity providers and third-party services, and each connection can fail in its own way. "
 "Use case 1: A payment provider is down, and your app shows a clear message instead of crashing. "
 "Use case 2: You mock an email service so tests run without sending real emails. "
 "Use case 3: A 401 error turns out to be an expired token, and you trace it in minutes."),
("API contracts and specifications",
 "An API specification, often written in OpenAPI, defines endpoints, request and response formats, status codes and errors. Agreeing on it first lets frontend and backend teams work in parallel."),
("Authentication and authorization",
 "Authentication proves who is calling, for example with a login session or token. Authorization decides what that caller may do. Integrations must pass credentials securely and handle expired or invalid ones."),
("Database and third-party integration",
 "Database integration covers connecting, querying and handling connection failures. Third-party integration covers external services such as payments, email or maps, which you don't control and which may be slow, change or fail."),
("Error handling and status codes",
 "Common HTTP status codes tell the caller what happened: "
 "1. 200 OK — success. 2. 201 Created — a resource was created. 3. 400 Bad Request — invalid input. 4. 401 Unauthorized — not authenticated. 5. 403 Forbidden — authenticated but not allowed. 6. 404 Not Found — the resource doesn't exist. 7. 500 Internal Server Error — the server failed. 8. 503 Service Unavailable — the service is temporarily down."),
("Mocking and configuration",
 "Mocking replaces an external dependency with a fake that behaves predictably, so you can test without the real service. Dependency and configuration management keeps versions and settings consistent across environments."),
("Troubleshooting integration failures",
 "Work from the outside in: confirm the request is correct, check the response status and body, read the logs on both sides, compare configuration between environments, and test the external service on its own."),
("Practical: integrate a full application",
 "Integrate a frontend, backend, database and an external service into one working application. Handle the external service being unavailable gracefully."),
)

lesson("integration-testing-and-quality-assurance", "Integration Testing and Quality Assurance",
("Why should you know this?",
 "Unit tests prove the parts work; integration and end-to-end tests prove they work together. "
 "Use case 1: Every unit test passes, but checkout fails because two services disagree on a date format. "
 "Use case 2: A regression suite catches a bug before release instead of a customer catching it after. "
 "Use case 3: Shared test data keeps changing and makes tests fail randomly, until you manage it properly."),
("Integration test strategies",
 "Integration tests check that connected components work together, such as an API and its database. Decide which connections matter most and test them with real or realistic dependencies."),
("API and end-to-end testing",
 "API tests send requests directly to the backend and check responses, including error cases. End-to-end tests drive the application like a user, across the whole system, such as 'register, order, pay and receive confirmation'."),
("Test data and regression",
 "Test data should be known, repeatable and independent between tests. Regression testing re-runs existing tests after changes to make sure previous functionality still works."),
("Coverage, severity and priority",
 "Test coverage measures how much of the code or requirements tests exercise; high coverage doesn't guarantee good tests. Severity is how much damage a defect does; priority is how soon it must be fixed. A typo on the home page can be low severity but high priority."),
("Automation and CI/CD",
 "Automated tests are most valuable when they run on every change in a CI/CD pipeline, so problems are caught before merging or releasing."),
("The testing layers",
 "Passing all technical tests doesn't automatically mean the application satisfies business requirements. The layers: "
 "1. Unit — individual functions. 2. Integration — connected components. 3. System — the complete application. 4. End-to-end — a complete user journey. 5. Regression — existing functionality still works after a change. 6. UAT — business and user expectations. 7. Smoke — critical functionality works after deployment."),
("Practical: an automated integration suite",
 "Build and run an automated integration test suite covering both successful and unsuccessful scenarios, and run it in a CI pipeline."),
)

lesson("user-acceptance-testing", "User Acceptance Testing",
("Why should you know this?",
 "Software can pass every technical test and still not do what the business needs. UAT is where the business confirms it does. "
 "Use case 1: Testers confirm the booking flow works, but the business points out it ignores public holidays. "
 "Use case 2: A traceability matrix shows two requirements have no tests at all. "
 "Use case 3: A formal sign-off protects the team when a stakeholder later says they never approved a change."),
("UAT versus QA versus system testing",
 "QA and system testing check that the software works as specified. UAT checks that it meets business needs in realistic use, and it's done by or with the business users."),
("Requirements, user stories and acceptance criteria",
 "A user story describes a need from the user's view: 'As a customer, I want to reschedule a booking so that I don't lose my deposit.' Acceptance criteria are the testable conditions that must be true for the story to be accepted."),
("Given, When, Then",
 "Scenarios are often written in Given/When/Then form: Given a customer with a booking tomorrow, When they reschedule it to next week, Then the booking moves and the deposit is kept. Each part maps to setup, action and expected outcome."),
("Traceability",
 "A requirements traceability matrix links each requirement to its tests and their results, so you can prove every requirement was tested and see which ones weren't."),
("Planning and running UAT",
 "1. Plan the scope, participants, schedule and entry criteria. 2. Prepare a UAT environment and realistic test data. 3. Brief stakeholders and facilitate the testing sessions. 4. Triage defects found and retest fixes. 5. Obtain formal acceptance and sign-off."),
("Practical: a simulated UAT session",
 "Create a UAT plan and facilitate a simulated acceptance testing session with business stakeholders. Record results, triage defects and document the sign-off decision."),
)

lesson("technical-and-functional-documentation", "Technical and Functional Documentation",
("Why should you know this?",
 "As systems grow, a README isn't enough. Teams need documents that explain decisions, design and behaviour. "
 "Use case 1: An ADR explains why the team chose a message queue, so a new engineer doesn't undo it. "
 "Use case 2: An OpenAPI spec lets a partner integrate without a single meeting. "
 "Use case 3: Release notes tell support staff exactly what changed."),
("Requirements and design documents",
 "1. Software requirements specification — the agreed requirements, functional and non-functional. 2. Architecture diagrams — the main components and how they connect. 3. Entity relationship diagrams — the data model and relationships. 4. Sequence diagrams — the order of interactions between components for a workflow."),
("API documentation and ADRs",
 "API documentation using OpenAPI describes every endpoint precisely and can be used to generate clients and tests. An Architecture Decision Record captures one important decision: the context, the options considered, the decision and its consequences."),
("User and test documentation",
 "1. User guides and workflows — how users achieve their goals. 2. Test plans — what will be tested, how and with what data. 3. Test reports — what was tested and the results. 4. Release notes and changelogs — what changed in each version."),
("Documentation reviews",
 "Documents should be reviewed like code: checked for accuracy, clarity and completeness by someone other than the author."),
("Practical: a documentation package",
 "Produce a complete documentation package for an integrated application: requirements, architecture and sequence diagrams, an OpenAPI spec, at least one ADR, a user guide, a test report and release notes."),
("Level 2 exit criteria",
 "By the end of Level 2 you should be able to integrate multiple systems, develop structured test plans, facilitate UAT and produce professional documentation with limited supervision."),
)

# ---------------------------------------------------------------- Level 3: Advanced

lesson("advanced-integration-and-system-reliability", "Advanced Integration and System Reliability",
("Why should you know this?",
 "In distributed systems, other services will be slow, fail or send the same message twice. Reliable integrations handle this without corrupting data. "
 "Use case 1: A payment webhook arrives twice, and idempotency prevents a double charge. "
 "Use case 2: A slow downstream service triggers a circuit breaker instead of taking your whole app down. "
 "Use case 3: Distributed tracing shows exactly which service made a request slow."),
("Monoliths and distributed systems",
 "A monolith runs as one application, which is simpler to build and deploy. A distributed architecture splits it into services that communicate over the network, which lets teams scale and deploy independently but adds network failures and complexity."),
("Synchronous, asynchronous and event-driven",
 "Synchronous communication waits for a response, such as an HTTP call. Asynchronous communication sends a message and carries on, using message queues. In event-driven integration, services publish events, such as 'order placed', and other services react. Webhooks are HTTP callbacks a provider sends to notify you of an event."),
("Versioning and contract testing",
 "API versioning lets you change an API without breaking existing clients. Backward compatibility means new versions still accept what old clients send. Contract testing, for example with Pact, checks that a provider still meets what each consumer expects."),
("Resilience patterns",
 "1. Timeouts — never wait forever for a response. 2. Retries — try again after a temporary failure, with increasing delays. 3. Circuit breakers — stop calling a failing service for a while so it can recover. 4. Idempotency — make repeated requests safe, so retries don't duplicate effects."),
("Observability and security",
 "Logging records what happened, monitoring tracks metrics and alerts, and distributed tracing follows one request across services. Integration security covers authenticating callers, encrypting traffic and validating every input."),
("Practical: a resilient integration",
 "Implement an integration that handles service failures without corrupting data or duplicating transactions, using timeouts, retries, idempotency and clear logging."),
)

lesson("advanced-testing-and-uat-governance", "Advanced Testing and UAT Governance",
("Why should you know this?",
 "Senior engineers decide what to test most, when software is ready, and how to handle disagreement. "
 "Use case 1: There's only a week to test, and risk-based testing focuses it on payments, not the help page. "
 "Use case 2: Two stakeholders want contradictory behaviour, and you facilitate a decision. "
 "Use case 3: A critical defect is found during UAT, and you make a clear go/no-go recommendation."),
("Risk-based testing",
 "Risk-based testing spends the most effort where failure would do the most harm or is most likely, such as money handling, security and complex workflows."),
("Specialised testing",
 "1. Performance and load testing — the system meets response times and handles expected and peak load. 2. Security testing — vulnerabilities are found before attackers find them. 3. Accessibility testing — people with disabilities can use the system. 4. Complex business workflow validation — long, multi-step processes work end to end."),
("Regression and coverage",
 "Automated regression strategies decide which tests run on every change and which run nightly or before release. Requirements coverage analysis checks every requirement has tests and identifies gaps."),
("Governing UAT",
 "1. Entry criteria — what must be true before UAT starts, such as system testing complete and no open critical defects. 2. Exit criteria — what must be true to finish, such as all scenarios run and no critical defects open. 3. Conditional acceptance — the business accepts with known issues to be fixed by a date. 4. Go/no-go recommendation — a clear, evidence-based release recommendation. 5. Audit evidence — records that show what was tested and approved."),
("Conflicting stakeholders",
 "When stakeholders disagree, bring the requirements and evidence, make the trade-offs explicit, and get a decision from the person with authority, recording it."),
("Practical: lead a UAT cycle",
 "Lead a UAT cycle involving multiple stakeholders, conflicting requirements and critical defects, and finish with a documented go/no-go recommendation."),
)

lesson("release-management-and-production-readiness", "Release Management and Production Readiness",
("Why should you know this?",
 "A release is where all the earlier work pays off or fails publicly. Good release management makes it boring and reversible. "
 "Use case 1: A feature flag lets you turn off a broken feature in seconds without redeploying. "
 "Use case 2: A failed database migration has a tested rollback plan. "
 "Use case 3: A smoke test catches a broken login immediately after deployment."),
("CI/CD and quality gates",
 "Continuous integration builds and tests every change automatically. Continuous delivery keeps the software always releasable and automates deployment. Quality gates stop a release if checks such as tests or security scans fail."),
("Release strategies and feature flags",
 "1. Big bang — release to everyone at once. 2. Blue-green — run the new version alongside the old and switch traffic. 3. Canary — release to a small share of users first, then widen. 4. Feature flags — deploy code switched off and turn it on separately, for some or all users."),
("Migrations and configuration",
 "Database migrations change the schema in a controlled, versioned way and should be backward compatible where possible. Environment configuration must be correct and consistent for the target environment, with secrets managed securely."),
("Rollback and smoke testing",
 "A rollback strategy defines how to return to the previous working version quickly, and it should be rehearsed. Smoke tests check critical functionality straight after deployment."),
("Operating the release",
 "After release, production monitoring watches errors, performance and key business metrics. Incident management defines how problems are reported, handled and communicated. Operational handover gives the support team what they need to run the system."),
("Practical: a controlled release",
 "Prepare, validate and execute a release in a controlled environment, then simulate a failure and perform a rollback."),
)

lesson("documentation-governance-and-engineering-ownership", "Documentation Governance and Engineering Ownership",
("Why should you know this?",
 "The ultimate test of your work is whether another team can run and change it without you. "
 "Use case 1: A runbook lets the on-call engineer fix a 3 a.m. outage without waking the original developer. "
 "Use case 2: A technical debt register helps leadership decide what to fix first. "
 "Use case 3: A complete handover lets you move to a new project cleanly."),
("Documentation as code",
 "Documentation as code keeps docs in version control next to the code, reviews them in the same way and checks them automatically. There should be one source of truth for each topic, with a clear owner responsible for keeping it accurate."),
("Operational documentation",
 "1. Operational runbooks — step-by-step procedures for routine tasks and incidents. 2. Troubleshooting guides — symptoms, causes and fixes for common problems. 3. Security and compliance documentation — controls, data handling and evidence for audits."),
("Technical debt and knowledge transfer",
 "A technical debt register records known shortcuts and weaknesses, their impact and the plan to address them. Knowledge transfer moves understanding to others through documentation, walkthroughs and pairing."),
("Handover and retrospectives",
 "An engineering handover gives the receiving team everything they need to own the system. A post-release retrospective reviews what went well and what to improve, and turns the lessons into actions."),
("Practical: hand over an application",
 "Hand over a complete application to another engineering team without them needing verbal instructions from the original developers. Any question they have to ask is a gap to fix in the documentation."),
("Capstone: a production-ready application",
 "Work on one application, such as a service booking and management platform, throughout the course, growing it from a frontend, backend and database into a fully tested, documented and releasable system. "
 "The deliverables cover four areas: 1. Integration — working frontend, backend and database, an external service, API contracts, an error-handling strategy and integration test evidence. 2. Testing and UAT — a master test plan, manual and automated test cases, a traceability matrix, a defect register, UAT evidence and stakeholder sign-off. 3. Documentation — README, architecture diagrams, API docs, ADRs, installation guide, user guide and runbook. 4. Production readiness — a CI/CD pipeline, deployment and rollback plans, release notes, a readiness checklist and a handover package."),
("Assessment and completion",
 "Weights: knowledge checks 10%, practical exercises 20%, integration 15%, testing and UAT 20%, documentation 15%, capstone and independent delivery 20%. Completion requires Level 3, Independent, in each core area — a high quiz score can't make up for being unable to integrate, test or document independently. "
 "The ultimate test: another engineer can receive your work, understand it, run it, test it, maintain it and extend it without depending on you."),
("Level 3 exit criteria",
 "By the end of Level 3 you should independently manage integration, testing, UAT, documentation and release readiness, communicate risks, and provide evidence to support delivery decisions."),
)
