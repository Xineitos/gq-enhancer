import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "application-and-system-integration",
  "idPrefix": "sdlc.sysint",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "Why does each integration connection need its own care?",
      "options": [
        "Each can fail in its own way",
        "Connections never fail",
        "Only databases fail",
        "Only frontends fail"
      ],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A payment provider is down. What should a well-integrated app do?",
      "options": ["Crash so the problem is noticed", "Retry the charge until it succeeds", "Hide all errors from the user", "Show a clear message, not crash"],
      "correct": 3,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "Why mock an email service in tests?",
      "options": ["To send more emails per test run", "To slow the tests down realistically", "To get better test coverage figures", "So tests don't send real emails"],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "Why should you know this?",
      "question": "A 401 error turns out to be an expired token. Which integration area is this?",
      "options": [
        "Authentication",
        "Database",
        "CSS",
        "Release notes"
      ],
      "correct": 0,
      "explanation": "Use case 3."
    },
    {
      "section": "API contracts and specifications",
      "question": "What does an API specification define?",
      "options": ["Endpoints, formats, status codes and errors", "The UI colours and page layouts", "The team's rota and on-call schedule", "The server hardware and its sizing"],
      "correct": 0,
      "explanation": "Specification."
    },
    {
      "section": "API contracts and specifications",
      "question": "Which format is often used to write API specifications?",
      "options": [
        "Markdown only",
        "CSV",
        "PDF",
        "OpenAPI"
      ],
      "correct": 3,
      "explanation": "OpenAPI."
    },
    {
      "section": "API contracts and specifications",
      "question": "Why agree the API specification first?",
      "options": ["It slows teams down, so it's avoided", "It replaces the need for testing", "It removes the need for a backend", "Front and back end can work in parallel"],
      "correct": 3,
      "explanation": "Parallel work."
    },
    {
      "section": "API contracts and specifications",
      "question": "The frontend team builds against the agreed spec before the backend is ready. What makes this possible?",
      "options": [
        "An agreed API contract",
        "Luck",
        "Shared database",
        "No planning"
      ],
      "correct": 0,
      "explanation": "Contract-first."
    },
    {
      "section": "Authentication and authorization",
      "question": "What does authentication prove?",
      "options": [
        "What they may do",
        "How fast the API is",
        "Who is calling",
        "Which database to use"
      ],
      "correct": 2,
      "explanation": "Authentication."
    },
    {
      "section": "Authentication and authorization",
      "question": "What does authorization decide?",
      "options": [
        "What the caller may do",
        "Who the caller is",
        "The response format",
        "The server's location"
      ],
      "correct": 0,
      "explanation": "Authorization."
    },
    {
      "section": "Authentication and authorization",
      "question": "How should integrations pass credentials?",
      "options": [
        "Securely",
        "In plain text in URLs",
        "In public logs",
        "In screenshots"
      ],
      "correct": 0,
      "explanation": "Security."
    },
    {
      "section": "Authentication and authorization",
      "question": "What must integrations handle about credentials?",
      "options": [
        "Nothing",
        "Expired or invalid ones",
        "Only valid ones",
        "Only passwords"
      ],
      "correct": 1,
      "explanation": "Expiry."
    },
    {
      "section": "Authentication and authorization",
      "question": "A login session token is an example of what?",
      "options": ["A row in the database", "A CSS rule for login", "A test plan for auth", "An auth credential"],
      "correct": 3,
      "explanation": "Credential."
    },
    {
      "section": "Database and third-party integration",
      "question": "What does database integration cover?",
      "options": ["Choosing the database vendor and licence", "Writing release notes for schema changes", "Hiring and training database staff", "Connecting, querying, handling failures"],
      "correct": 3,
      "explanation": "Database."
    },
    {
      "section": "Database and third-party integration",
      "question": "What are third-party integrations?",
      "options": ["Internal helper functions shared across modules", "Shared CSS stylesheets used by several apps", "External services, e.g. payments, email, maps", "Unit tests that cover the integration code"],
      "correct": 2,
      "explanation": "Third-party."
    },
    {
      "section": "Database and third-party integration",
      "question": "Why are third-party services risky?",
      "options": ["They never fail, so there's little real risk", "You don't control them; they can fail or change", "They're always free, so costs can't change", "They always run on your own local network"],
      "correct": 1,
      "explanation": "Risk."
    },
    {
      "section": "Database and third-party integration",
      "question": "The maps provider changes its API. What could happen to your app?",
      "options": ["Nothing — APIs never break clients", "The integration breaks", "It speeds up automatically", "It fixes existing bugs"],
      "correct": 1,
      "explanation": "Change risk."
    },
    {
      "section": "Error handling and status codes",
      "question": "What does 200 OK mean?",
      "options": [
        "Resource created",
        "Not found",
        "Server error",
        "Success"
      ],
      "correct": 3,
      "explanation": "200."
    },
    {
      "section": "Error handling and status codes",
      "question": "What does 201 Created mean?",
      "options": [
        "A resource was created",
        "Success with no change",
        "Unauthorized",
        "Not found"
      ],
      "correct": 0,
      "explanation": "201."
    },
    {
      "section": "Error handling and status codes",
      "question": "What does 400 Bad Request mean?",
      "options": [
        "Not authenticated",
        "Server failed",
        "Invalid input",
        "Success"
      ],
      "correct": 2,
      "explanation": "400."
    },
    {
      "section": "Error handling and status codes",
      "question": "What does 401 Unauthorized mean?",
      "options": [
        "Authenticated but not allowed",
        "Resource missing",
        "Server down",
        "Not authenticated"
      ],
      "correct": 3,
      "explanation": "401."
    },
    {
      "section": "Error handling and status codes",
      "question": "What does 403 Forbidden mean?",
      "options": ["Not authenticated at all", "The input was malformed", "Authenticated, not allowed", "The request succeeded"],
      "correct": 2,
      "explanation": "403."
    },
    {
      "section": "Error handling and status codes",
      "question": "What does 404 Not Found mean?",
      "options": ["The server failed", "It doesn't exist", "Unauthorized", "Created"],
      "correct": 1,
      "explanation": "404."
    },
    {
      "section": "Error handling and status codes",
      "question": "What does 500 Internal Server Error mean?",
      "options": [
        "Bad input",
        "The server failed",
        "Success",
        "Not found"
      ],
      "correct": 1,
      "explanation": "500."
    },
    {
      "section": "Error handling and status codes",
      "question": "What does 503 Service Unavailable mean?",
      "options": ["Resource created", "Forbidden", "Bad request", "Temporarily down"],
      "correct": 3,
      "explanation": "503."
    },
    {
      "section": "Error handling and status codes",
      "question": "A logged-in user tries to open another customer's record and is refused. Which status fits?",
      "options": [
        "401 Unauthorized",
        "403 Forbidden",
        "404 Not Found",
        "200 OK"
      ],
      "correct": 1,
      "explanation": "Forbidden."
    },
    {
      "section": "Error handling and status codes",
      "question": "A request has no login token. Which status fits?",
      "options": [
        "403 Forbidden",
        "201 Created",
        "401 Unauthorized",
        "500"
      ],
      "correct": 2,
      "explanation": "Unauthenticated."
    },
    {
      "section": "Error handling and status codes",
      "question": "A booking request is missing the date field. Which status fits?",
      "options": ["400 Bad Request", "500 Internal Server Error", "201 Created", "503 Service Unavailable"],
      "correct": 0,
      "explanation": "Bad input."
    },
    {
      "section": "Error handling and status codes",
      "question": "401 vs 403: which means 'we don't know who you are'?",
      "options": [
        "403",
        "Both",
        "Neither",
        "401"
      ],
      "correct": 3,
      "explanation": "Distinction."
    },
    {
      "section": "Mocking and configuration",
      "question": "What is mocking?",
      "options": ["Mocking the code's author in review", "Swapping a dependency for a predictable fake", "Deleting tests that keep failing", "Deploying straight to production"],
      "correct": 1,
      "explanation": "Mocking."
    },
    {
      "section": "Mocking and configuration",
      "question": "Why mock a payment provider in tests?",
      "options": ["To test without the real service", "To charge real cards safely", "To slow the tests down", "It's required by law"],
      "correct": 0,
      "explanation": "Mocks."
    },
    {
      "section": "Mocking and configuration",
      "question": "What does dependency and configuration management keep consistent?",
      "options": ["Versions and settings across environments", "Team lunch orders across offices", "UI colours across pages", "Nothing in particular"],
      "correct": 0,
      "explanation": "Consistency."
    },
    {
      "section": "Troubleshooting integration failures",
      "question": "What is the first step in troubleshooting an integration failure?",
      "options": ["Rewrite the failing part of the app", "Confirm the request is correct", "Blame the provider and raise a ticket", "Delete the logs and try again"],
      "correct": 1,
      "explanation": "Step 1."
    },
    {
      "section": "Troubleshooting integration failures",
      "question": "After confirming the request, what do you check?",
      "options": ["The team's on-call rota", "The response status and body", "The frontend's page layout", "Nothing else is needed"],
      "correct": 1,
      "explanation": "Step 2."
    },
    {
      "section": "Troubleshooting integration failures",
      "question": "Where should you read logs?",
      "options": ["Only on the frontend", "Nowhere at all", "On both sides of it", "Only in production"],
      "correct": 2,
      "explanation": "Logs."
    },
    {
      "section": "Troubleshooting integration failures",
      "question": "What should you compare between environments?",
      "options": [
        "Team members",
        "Configuration",
        "Logos",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Config."
    },
    {
      "section": "Troubleshooting integration failures",
      "question": "How do you check if an external service is the problem?",
      "options": [
        "Assume it's fine",
        "Restart your laptop",
        "Ignore it",
        "Test it on its own"
      ],
      "correct": 3,
      "explanation": "Isolation."
    },
    {
      "section": "Troubleshooting integration failures",
      "question": "What approach does the lesson recommend?",
      "options": [
        "Guess and change code",
        "Rewrite everything",
        "Wait",
        "Work from the outside in"
      ],
      "correct": 3,
      "explanation": "Method."
    },
    {
      "section": "Practical: integrate a full application",
      "question": "What must the integrated application handle gracefully?",
      "options": ["The external service being unavailable", "Only perfect network conditions", "Nothing — it's out of scope", "Only the happy-path cases"],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Practical: integrate a full application",
      "question": "Which parts does the practical integrate?",
      "options": ["Only the database layer and schema", "Only the CSS and page layout", "Frontend, backend, DB and an external service", "Only the Postman collections and tests"],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "Error handling and status codes",
      "question": "The weather API is down for maintenance. Which status would it likely return?",
      "options": [
        "201 Created",
        "503 Service Unavailable",
        "200 OK",
        "400 Bad Request"
      ],
      "correct": 1,
      "explanation": "Temporary outage."
    },
    {
      "section": "Error handling and status codes",
      "question": "A new booking is saved successfully. Which status best fits?",
      "options": [
        "404",
        "401",
        "500",
        "201 Created"
      ],
      "correct": 3,
      "explanation": "Created."
    },
    {
      "section": "Mocking and configuration",
      "question": "A test uses a fake SMS service that always returns 'sent'. What is the fake?",
      "options": [
        "A production service",
        "A database",
        "A mock",
        "A release"
      ],
      "correct": 2,
      "explanation": "Mock."
    },
    {
      "section": "Database and third-party integration",
      "question": "The database connection drops mid-request. What should the backend do?",
      "options": ["Crash silently and restart", "Handle it; return a clear error", "Return 200 with no data", "Delete the partial data"],
      "correct": 1,
      "explanation": "Handle failure."
    },
    {
      "section": "API contracts and specifications",
      "question": "A backend adds a required request field without updating the spec. What happens to existing clients?",
      "options": [
        "Their requests may fail",
        "Nothing",
        "They speed up",
        "They get the field automatically"
      ],
      "correct": 0,
      "explanation": "Contract change."
    },
    {
      "section": "Authentication and authorization",
      "question": "Which comes first when handling a request: authentication or authorization?",
      "options": [
        "Authorization",
        "Neither",
        "Both at once",
        "Authentication"
      ],
      "correct": 3,
      "explanation": "Order."
    },
    {
      "section": "Troubleshooting integration failures",
      "question": "The request works in staging but not in testing. What's a good next step?",
      "options": ["Rewrite the API from scratch", "Compare config between environments", "Delete the staging environment", "Change the app's logo"],
      "correct": 1,
      "explanation": "Config."
    },
    {
      "section": "Error handling and status codes",
      "question": "Why return proper status codes instead of 200 for everything?",
      "options": ["It's purely decoration for API docs", "200 is always the correct response", "Callers can tell what happened and react", "Other codes are slower to return"],
      "correct": 2,
      "explanation": "Clarity."
    },
    {
      "section": "Mocking and configuration",
      "question": "Why manage dependency versions explicitly?",
      "options": ["To make builds unpredictable", "It isn't really useful", "For decoration in the repo", "To avoid env-to-env surprises"],
      "correct": 3,
      "explanation": "Versions."
    },
    {
      "section": "Error handling and status codes",
      "question": "A bug in your code throws an unhandled exception. Which status will the client likely see?",
      "options": ["502 Bad Gateway", "503 Service Unavailable", "504 Gateway Timeout", "500 Internal Server Error"],
      "correct": 3,
      "explanation": "Server error."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"The checkout log below falls short of which lesson use case?","options":["A provider outage should show a clear message","Tests should mock the payment provider instead","A 401 should be traced to an expired token","Every payment should be retried until it works"],"correct":0,"explanation":"Use case 1: when the payment provider is down, the app should show a clear message instead of crashing. Here one slow provider took the whole process down.","code":"10:02:11 POST /api/checkout -> calling payment provider\n10:02:41 payment provider: no response after 30s\n10:02:41 Unhandled error: ETIMEDOUT\n10:02:41 Process exited with code 1\n10:02:42 Users now see: \"This site can't be reached\""},
    {"section":"Why should you know this?","question":"What change does the lesson suggest for this test run?","options":["Point the tests at the production mail server","Retry the SMTP connection when it is slow","Mock the email service so nothing is really sent","Delete the tests that need an email service"],"correct":2,"explanation":"Use case 2: mock the email service so tests run without sending real emails. These tests reach a real mail server and email a real address.","code":"test: booking confirmation email\n  -> SMTP connect smtp.mailhost.example:587\n  -> message sent to jo.smith@customer-mail.example\n  PASS (2.4s)\ntest: password reset email\n  -> SMTP connect smtp.mailhost.example:587\n  PASS (2.1s)"},
    {"section":"Why should you know this?","question":"According to the lesson, what do real applications typically connect to?","options":["Compilers, linters and code formatters","Databases, identity providers, third parties","Spreadsheets, wikis and shared drives","Only a single local database file"],"correct":1,"explanation":"Real applications connect to databases, identity providers and third-party services, and each connection can fail in its own way."},
    {"section":"Why should you know this?","question":"Which statement is false, according to the lesson?","options":["Each connection an app makes can fail in its own way","A 401 can turn out to be caused by an expired token","An outage at a provider shouldn't crash your app","Mocking is only useful once the real service is live"],"correct":3,"explanation":"Mocking replaces a dependency with a predictable fake so you can test without the real service; it is useful exactly when the real service is unavailable or must not be used."},
    {"section":"API contracts and specifications","question":"A client sends this request. What is wrong with it?","options":["Nothing; the server fills in the date by itself","It should use GET, because it reads a booking","It omits a required field, so expect a 400","It should expect a 200 rather than a 201"],"correct":2,"explanation":"The spec makes \"date\" required, so the request is invalid input and the spec says that returns 400 Bad Request.","code":"Spec:  POST /bookings\n       body: { \"customerId\": string, \"date\": string } (both required)\n       201 -> booking created, 400 -> invalid input\n\nRequest:\nPOST /bookings\n{ \"customerId\": \"C-104\" }"},
    {"section":"API contracts and specifications","question":"The frontend and backend were built from this spec. What is the most likely result?","options":["The backend broke the contract without telling anyone","The frontend has a bug and must be rewritten","The 200 status is wrong and should be a 201","The spec was never needed for a read endpoint"],"correct":0,"explanation":"The spec defines the response format; renaming a field on one side without updating the agreed contract breaks the other side.","code":"Agreed spec:\n  GET /bookings/{id} -> 200 { \"id\", \"date\", \"status\" }\nBackend returns:\n  200 { \"id\", \"bookingDate\", \"status\" }\nFrontend shows:\n  Date: undefined\nBackend release note:\n  \"renamed date to bookingDate for clarity\""},
    {"section":"API contracts and specifications","question":"Which item is NOT something an API specification defines?","options":["The request and response formats","The status codes each endpoint returns","The errors an endpoint can return","The database engine the backend runs on"],"correct":3,"explanation":"An API specification defines endpoints, request and response formats, status codes and errors. How the backend stores data is not part of the contract."},
    {"section":"API contracts and specifications","question":"The backend team is two sprints behind. How can the frontend team keep working?","options":["Wait until the backend is deployed to staging","Build against the agreed OpenAPI specification","Read the backend's database tables directly","Guess the response fields and fix them later"],"correct":1,"explanation":"Agreeing the specification first lets frontend and backend teams work in parallel, because both build to the same contract."},
    {"section":"API contracts and specifications","question":"Which status code is missing from this specification excerpt?","options":["403 Forbidden, for booking at another clinic","200 OK, for the successful booking","404 Not Found, for an invalid date format","503 Service Unavailable, for a missing token"],"correct":0,"explanation":"An authenticated user booking for a clinic they don't belong to is authenticated but not allowed, which is 403 Forbidden. The spec should list it.","code":"POST /appointments\n  201: appointment created\n  400: invalid input, e.g. date in the past\n  401: caller not authenticated\n  500: server failed\n\nBusiness rule from the requirements:\n  a clinic user may book only for their own clinic"},
    {"section":"Authentication and authorization","question":"Which fix matches what this response shows?","options":["Ask an admin to grant the bookings role","Fix the invalid input in the request body","Get a fresh token and send the request again","Wait for the bookings service to come back up"],"correct":2,"explanation":"401 means not authenticated, and the body says the token expired. Integrations must handle expired credentials, e.g. by obtaining a new token.","code":"GET /api/bookings\nAuthorization: Bearer eyJhbGciOiJIUzI1NiJ9...\n\nHTTP/1.1 401 Unauthorized\n{ \"error\": \"token_expired\" }"},
    {"section":"Authentication and authorization","question":"What does this exchange tell you about the caller?","options":["They were not authenticated at all","They were identified but may not do this","Booking 221 doesn't exist any more","The server failed while deleting the booking"],"correct":1,"explanation":"403 means authenticated but not allowed: authentication succeeded, authorization refused the delete.","code":"DELETE /api/clinics/7/bookings/221\nAuthorization: Bearer <valid token for user \"reception-1\">\n\nHTTP/1.1 403 Forbidden\n{ \"error\": \"insufficient_permissions\" }"},
    {"section":"Authentication and authorization","question":"What is wrong with how this integration passes its credential?","options":["The key should be sent to a different endpoint","The request should use POST so it can be created","Nothing; API keys are public by design","The secret travels in the URL and lands in logs"],"correct":3,"explanation":"Integrations must pass credentials securely. A key in the URL is written to logs and dashboards where anyone can read it.","code":"# backend -> maps provider\nGET https://maps.example.com/geocode?q=London&api_key=sk_live_9f3a...\n# the same URL appears in:\n#   - the web server access log\n#   - the shared error dashboard"},
    {"section":"Authentication and authorization","question":"Which step answers \"may this caller do this?\"","options":["Step 2, checking the signature and expiry","Step 3, loading the user from the token","Step 4, checking the role allows the action","Step 5, cancelling and returning success"],"correct":2,"explanation":"Steps 1-3 are authentication (who is calling). Step 4 is authorization: deciding what that caller may do.","code":"Request handling, cancel booking endpoint\nStep 1: take the bearer token from the request\nStep 2: check the token's signature and expiry\nStep 3: look up the user named in the token\nStep 4: check the user's role includes \"cancel booking\"\nStep 5: cancel the booking and reply 200 OK"},
    {"section":"Authentication and authorization","question":"A request fails both checks: its token is invalid, and the user would lack the role anyway. Which status fits?","options":["401, because authentication fails first","403, because the role check fails","400, because the token is malformed input","404, because the user can't be found"],"correct":0,"explanation":"Authentication happens before authorization. With an invalid token the caller isn't authenticated, so the answer is 401 before any role check runs."},
    {"section":"Authentication and authorization","question":"Which pairing is correct?","options":["Authentication decides what the caller may do","Authorization proves who the caller is","A token and a role both decide what is allowed","A login session proves identity; a role grants rights"],"correct":3,"explanation":"Authentication proves who is calling (e.g. a login session or token); authorization decides what that caller may do (e.g. based on a role)."},
    {"section":"Database and third-party integration","question":"What does this log show the backend doing well?","options":["It returns success so the user isn't worried","It handles the connection failure with a clear error","It sends the error to the frontend as a 200","It stops the server until the database is back"],"correct":1,"explanation":"Database integration includes handling connection failures. The backend reports a clear 503 instead of crashing or pretending to succeed.","code":"09:14:02 GET /api/bookings/88\n09:14:02 db: connection refused (db-01:5432)\n09:14:02 db: retry 1 of 2 ... refused\n09:14:03 db: retry 2 of 2 ... refused\n09:14:03 -> 503 { \"error\": \"Bookings are temporarily unavailable\" }\n09:14:03 process still running, serving other routes"},
    {"section":"Database and third-party integration","question":"Which item belongs to third-party integration rather than database integration?","options":["a)","b)","c)","d)"],"correct":2,"explanation":"Third-party integration covers external services such as payments, email or maps. The other three are database integration: connecting, querying and handling connection failures.","code":"Integration tasks on the sprint board\n  a) Open a connection to the bookings database\n  b) Run a query that lists today's bookings\n  c) Call a maps service to show the clinic location\n  d) Handle \"connection refused\" from the database\nOwner: platform squad"},
    {"section":"Database and third-party integration","question":"Why should you plan for a third-party service changing its responses?","options":["You can ask the provider to never change anything","Third-party services change only on your request","You don't control it, so it may change without you","It only changes when your own code is redeployed"],"correct":2,"explanation":"Third-party services are outside your control; they may be slow, change or fail, so your integration must cope."},
    {"section":"Database and third-party integration","question":"The email provider sometimes takes 40 seconds to answer. What does the lesson say this shows?","options":["The email provider must be replaced at once","External services may be slow; plan for it","The database is the real cause of the delay","Slowness only happens with internal services"],"correct":1,"explanation":"The lesson warns that third-party services you don't control may be slow, change or fail. Your integration must be built to cope with that."},
    {"section":"Database and third-party integration","question":"What is the best reading of these three outages?","options":["The team's database needs a bigger server","Each outage was caused by a wrong status code","All three providers should be replaced by mocks","The app doesn't cope when external services fail"],"correct":3,"explanation":"Each failure came from an external service being slow, down or changed, and in each case the app broke instead of handling it.","code":"Incident log, week 12\nday  service             what happened     effect on our app\nMon  maps provider       timed out         booking page blank\nWed  payment provider    returned 503      checkout crashed\nFri  email provider      changed format    confirmations failed\nOur database and servers: no incidents"},
    {"section":"Error handling and status codes","question":"Which status should the server return for each request? (In order 1, 2, 3)","options":["200, 404, 500","201, 400, 500","201, 404, 503","200, 400, 503"],"correct":2,"explanation":"A created resource is 201, a missing resource is 404, and a service that is temporarily down is 503.","code":"Request 1\n  POST /bookings with a valid body; the booking is saved\nRequest 2\n  GET /bookings/999; no booking has id 999\nRequest 3\n  GET /bookings; the database is temporarily down"},
    {"section":"Error handling and status codes","question":"What is wrong with this API's error handling?","options":["It should return 400, as the input is invalid","Nothing; the body explains what went wrong","It should return 500, since the save failed","It should return 404, as no booking was made"],"correct":0,"explanation":"Status codes tell the caller what happened. Invalid input is 400 Bad Request; returning 200 tells clients the call succeeded.","code":"POST /bookings\n{ \"customerId\": \"C-12\", \"date\": \"not-a-date\" }\n\nHTTP/1.1 200 OK\n{ \"success\": false, \"error\": \"date is invalid\" }\n\n(no booking was saved)"},
    {"section":"Error handling and status codes","question":"Which response says the caller, not the server, caused the problem?","options":["A","B","C","D"],"correct":1,"explanation":"400 Bad Request means the caller sent invalid input. 500 and 503 are server-side failures and 200 is success.","code":"Four responses from the bookings API:\n\nA) 500 Internal Server Error\nB) 400 Bad Request\nC) 503 Service Unavailable\nD) 200 OK"},
    {"section":"Error handling and status codes","question":"A client gets this response. What should it do next?","options":["Get a new token and resend immediately","Treat it as temporary and try again later","Correct the clinic parameter and resend","Report that clinic 4 doesn't exist"],"correct":1,"explanation":"503 means the service is temporarily down, so the request itself may be fine and can be tried again later.","code":"GET /api/availability?clinic=4\nAuthorization: Bearer <valid token>\n\nHTTP/1.1 503 Service Unavailable\n{ \"message\": \"Scheduled maintenance until 02:00\" }\n\n(the same request worked yesterday)"},
    {"section":"Error handling and status codes","question":"A user deletes a booking, then reloads its page. What should request 3 return?","options":["404 Not Found","200 OK, with the old booking data","403 Forbidden, as it was deleted","500 Internal Server Error"],"correct":0,"explanation":"After deletion the resource no longer exists, which is 404 Not Found.","code":"Browser network tab\n\n1. GET    /bookings/52   -> 200 OK\n2. DELETE /bookings/52   -> 200 OK\n3. GET    /bookings/52   -> ???\n\n(same logged-in user throughout)"},
    {"section":"Error handling and status codes","question":"Which status code is described wrongly?","options":["201 means a resource was created","503 means the service is temporarily down","401 means authenticated but not allowed","400 means the caller sent invalid input"],"correct":2,"explanation":"401 Unauthorized means not authenticated. Authenticated but not allowed is 403 Forbidden."},
    {"section":"Error handling and status codes","question":"Which status belongs in the gap?","options":["400 Bad Request","500 Internal Server Error","503 Service Unavailable","403 Forbidden"],"correct":1,"explanation":"An unhandled exception means the server failed: 500 Internal Server Error. 503 is for a service that is temporarily down.","code":"Booking API error table\n  invalid date format ............... 400\n  no or expired token ............... 401\n  user from another clinic .......... 403\n  booking id doesn't exist .......... 404\n  unhandled exception in code ....... ???"},
    {"section":"Mocking and configuration","question":"What does this test setup do?","options":["Charges a real card for 40 in the test environment","Tests the real payment provider's approval rules","Configures the production payment settings","Tests booking logic with a mock payment provider"],"correct":3,"explanation":"The fake replaces the external payment dependency with one that behaves predictably, so the booking logic is tested without the real service.","code":"Test: booking is marked paid after a successful charge\n  Payment provider: replaced by a fake\n    the fake answers every charge with \"approved\"\n  Step: create a booking for 40.00\n  Expect: booking state is \"paid\"\n  Network calls to the real provider: none"},
    {"section":"Mocking and configuration","question":"Why does this page work in staging but fail in production?","options":["The database pool sizes are different","The payments URL is wrong in production","The maps API version differs between them","Production needs a mock maps service"],"correct":2,"explanation":"Only the maps API version differs. Configuration management keeps versions and settings consistent across environments to avoid exactly this.","code":"Config comparison for the clinic-map page\n\nsetting            staging                      production\nPAYMENTS_URL       https://pay.example/api      https://pay.example/api\nMAPS_API_VERSION   3                            2\nDB_POOL_SIZE       20                           20\n\nRelease under test: identical build in both"},
    {"section":"Mocking and configuration","question":"A mock is set up as below. What can this test NOT prove?","options":["That the real email provider accepts the message","That registration asks for one email to be sent","That no real email leaves during the test","That the test runs without the email service"],"correct":0,"explanation":"A mock behaves predictably in place of the real service, so it can't show how the real provider responds. That needs the real service tested on its own.","code":"Test: registering sends a welcome email\n  Email service: replaced by a fake\n    the fake answers every send with \"queued\"\n  Step: register the user ana@example.com\n  Expect: the fake received exactly one send\n  Result: PASS"},
    {"section":"Mocking and configuration","question":"Which is a good reason to use a mock?","options":["To make production calls faster","To hide failures of the real service","To skip handling of real errors in code","The real service is unavailable in tests"],"correct":3,"explanation":"Mocking replaces an external dependency with a predictable fake so you can test without the real service."},
    {"section":"Mocking and configuration","question":"What is the risk in this dependency file?","options":["date-utils is pinned, so it can't be updated","Each environment may install different versions","\"latest\" always installs the same version","The file needs a mock for every dependency"],"correct":1,"explanation":"\"*\" and \"latest\" can resolve to different versions at different times, so environments drift apart. Managing versions keeps them consistent.","code":"dependencies:\n  http-client: \"*\"\n  payments-sdk: \"latest\"\n  date-utils: \"2.4.1\"\n# installed fresh on every build, in every environment\n# dev, testing, staging and production"},
    {"section":"Troubleshooting integration failures","question":"Working from the outside in, what should you check first here?","options":["Whether the request the frontend sends is correct","Whether the external service works on its own","Whether staging and production config differ","Whether the backend logs show an exception"],"correct":0,"explanation":"The lesson's order starts with confirming the request is correct, then the response status and body, then logs on both sides, then configuration, then the external service on its own.","code":"Ticket BK-311\n  Reported: \"Booking page shows 'Something went wrong'.\"\n  Known:    the frontend calls POST /bookings\n  Request:  not yet inspected\n  Response: not yet inspected\n  Logs:     not yet checked\n  Config:   not yet compared"},
    {"section":"Troubleshooting integration failures","question":"The request was correct and the response is below. What is the most useful next step?","options":["Change the date format and try again","Get a new login token and try again","Read the backend logs for trace a91f","Compare the frontend's page layouts"],"correct":2,"explanation":"After checking the request and response, read the logs on both sides. A 500 means the server failed, so the backend log for that trace holds the cause.","code":"POST /bookings\nAuthorization: Bearer <valid token>\n{ \"customerId\": \"C-7\", \"date\": \"2026-03-04\" }\n\nHTTP/1.1 500 Internal Server Error\n{ \"error\": \"internal error\", \"traceId\": \"a91f\" }"},
    {"section":"Troubleshooting integration failures","question":"Which troubleshooting step has been skipped in these notes?","options":["Confirming that the request was correct","Testing the external service on its own","Reading the logs on the backend side","Comparing configuration between environments"],"correct":1,"explanation":"The log points at the maps service, but nobody tested it on its own to see whether it really sends malformed JSON before deciding to rewrite the parser.","code":"1. Request body checked against the spec: OK\n2. Response: 500, body \"upstream error\"\n3. Backend log: \"maps service returned malformed JSON\"\n4. Config dev vs prod compared: same\n5. Conclusion: our parser has a bug; rewriting it"},
    {"section":"Troubleshooting integration failures","question":"Why read the logs on both sides of an integration?","options":["One side's logs are always enough to find the fault","Logs only matter once the incident is closed","The caller's logs always contain the real cause","Each side may show a different part of the failure"],"correct":3,"explanation":"The lesson says to read the logs on both sides: the caller may see only a timeout while the other side shows why."},
    {"section":"Troubleshooting integration failures","question":"The same release fails only in testing. What does this comparison point to?","options":["The timeout is too short in testing","The API base URL is wrong in testing","The auth setting differs in testing","The code differs between the two"],"correct":2,"explanation":"Comparing configuration between environments shows only AUTH_AUDIENCE differs, so that setting is the likely cause of the failure.","code":"Build 4.2.0 deployed to both environments\n\n                 staging                 testing\nAPI_BASE_URL     https://api.stg.example https://api.stg.example\nAUTH_AUDIENCE    bookings-api            bookings-api-old\nTIMEOUT_MS       5000                    5000\n\ntesting: every call fails with 401 Unauthorized"},
    {"section":"Troubleshooting integration failures","question":"A teammate starts by rewriting the integration code. Why is that against the lesson's method?","options":["The method checks request, response, logs first","Rewriting is fine if done before reading logs","Code is the first thing to check, then config","The lesson says integrations are never the bug"],"correct":0,"explanation":"Work from the outside in: confirm the request, check the response status and body, read the logs, compare configuration and test the external service on its own before changing code."},
    {"section":"Practical: integrate a full application","question":"Which test result shows the practical's extra requirement is met?","options":["The frontend and backend run on one server","All four parts were integrated in one sprint","The database is replaced with a mock","The app handles the external service being down"],"correct":3,"explanation":"The practical asks you to integrate frontend, backend, database and an external service, and to handle the external service being unavailable gracefully.","code":"Test run: maps service switched off\n  frontend  -> booking page loads\n  backend   -> GET /clinics/4/map  -> 503 handled\n  page      -> \"Map unavailable, address shown instead\"\n  bookings  -> can still be created"},
    {"section":"Practical: integrate a full application","question":"Which project plan covers everything the practical asks for?","options":["Frontend and backend only, with a mocked database","All four parts, plus graceful external-service failure","Backend and database, with the frontend out of scope","Frontend, backend and database; no external service"],"correct":1,"explanation":"The practical integrates a frontend, backend, database and an external service into one working application, and handles the external service being unavailable."},
  ] as SeedQuestion[]).map(retireAt([1,4,8,11,12,17,29,32,35,36,37,41,42,44,48])),
};
