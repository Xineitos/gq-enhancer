import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "application-and-system-integration",
  "idPrefix": "sdlc.sysint",
  "questions": [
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
      "options": [
        "Crash",
        "Charge twice",
        "Hide all errors",
        "Show a clear message instead of crashing"
      ],
      "correct": 3,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "Why mock an email service in tests?",
      "options": [
        "To send more emails",
        "To slow tests",
        "For decoration",
        "So tests run without sending real emails"
      ],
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
      "options": [
        "Endpoints, request and response formats, status codes and errors",
        "UI colours",
        "Staff rotas",
        "Server hardware"
      ],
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
      "options": [
        "It slows teams",
        "It replaces testing",
        "It removes the backend",
        "Frontend and backend teams can work in parallel"
      ],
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
      "options": [
        "A database row",
        "A CSS rule",
        "A test plan",
        "An authentication credential"
      ],
      "correct": 3,
      "explanation": "Credential."
    },
    {
      "section": "Database and third-party integration",
      "question": "What does database integration cover?",
      "options": [
        "Choosing colours",
        "Writing release notes",
        "Hiring",
        "Connecting, querying and handling connection failures"
      ],
      "correct": 3,
      "explanation": "Database."
    },
    {
      "section": "Database and third-party integration",
      "question": "What are third-party integrations?",
      "options": [
        "Internal functions",
        "CSS files",
        "External services such as payments, email or maps",
        "Unit tests"
      ],
      "correct": 2,
      "explanation": "Third-party."
    },
    {
      "section": "Database and third-party integration",
      "question": "Why are third-party services risky?",
      "options": [
        "They never fail",
        "You don't control them, and they may be slow, change or fail",
        "They're always free",
        "They're always local"
      ],
      "correct": 1,
      "explanation": "Risk."
    },
    {
      "section": "Database and third-party integration",
      "question": "The maps provider changes its API. What could happen to your app?",
      "options": [
        "Nothing",
        "The integration breaks",
        "It speeds up",
        "It fixes bugs"
      ],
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
      "options": [
        "Not authenticated",
        "Bad input",
        "Authenticated but not allowed",
        "Success"
      ],
      "correct": 2,
      "explanation": "403."
    },
    {
      "section": "Error handling and status codes",
      "question": "What does 404 Not Found mean?",
      "options": [
        "Server failed",
        "The resource doesn't exist",
        "Unauthorized",
        "Created"
      ],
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
      "options": [
        "Resource created",
        "Forbidden",
        "Bad request",
        "The service is temporarily down"
      ],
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
      "options": [
        "400 Bad Request",
        "500",
        "201",
        "503"
      ],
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
      "options": [
        "Insulting the code",
        "Replacing an external dependency with a fake that behaves predictably",
        "Deleting tests",
        "Deploying to production"
      ],
      "correct": 1,
      "explanation": "Mocking."
    },
    {
      "section": "Mocking and configuration",
      "question": "Why mock a payment provider in tests?",
      "options": [
        "To test without the real service",
        "To charge real cards",
        "To slow tests",
        "It's required by law"
      ],
      "correct": 0,
      "explanation": "Mocks."
    },
    {
      "section": "Mocking and configuration",
      "question": "What does dependency and configuration management keep consistent?",
      "options": [
        "Versions and settings across environments",
        "Team lunch orders",
        "UI colours",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Consistency."
    },
    {
      "section": "Troubleshooting integration failures",
      "question": "What is the first step in troubleshooting an integration failure?",
      "options": [
        "Rewrite the app",
        "Confirm the request is correct",
        "Blame the provider",
        "Delete logs"
      ],
      "correct": 1,
      "explanation": "Step 1."
    },
    {
      "section": "Troubleshooting integration failures",
      "question": "After confirming the request, what do you check?",
      "options": [
        "The team's mood",
        "The response status and body",
        "The logo",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Step 2."
    },
    {
      "section": "Troubleshooting integration failures",
      "question": "Where should you read logs?",
      "options": [
        "Only the frontend",
        "Nowhere",
        "On both sides of the integration",
        "Only in production"
      ],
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
      "options": [
        "The external service being unavailable",
        "Only perfect conditions",
        "Nothing",
        "Only happy paths"
      ],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Practical: integrate a full application",
      "question": "Which parts does the practical integrate?",
      "options": [
        "Only the database",
        "Only CSS",
        "Frontend, backend, database and an external service",
        "Only Postman"
      ],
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
      "options": [
        "Crash silently",
        "Handle the connection failure and return a clear error",
        "Return 200 with no data",
        "Delete data"
      ],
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
      "options": [
        "Rewrite the API",
        "Compare configuration between the environments",
        "Delete staging",
        "Change the logo"
      ],
      "correct": 1,
      "explanation": "Config."
    },
    {
      "section": "Error handling and status codes",
      "question": "Why return proper status codes instead of 200 for everything?",
      "options": [
        "It's decoration",
        "200 is always right",
        "Callers can tell what happened and react correctly",
        "It's slower"
      ],
      "correct": 2,
      "explanation": "Clarity."
    },
    {
      "section": "Mocking and configuration",
      "question": "Why manage dependency versions explicitly?",
      "options": [
        "To make builds random",
        "It's not useful",
        "For decoration",
        "To avoid surprises when versions differ between environments"
      ],
      "correct": 3,
      "explanation": "Versions."
    },
    {
      "section": "Error handling and status codes",
      "question": "A bug in your code throws an unhandled exception. Which status will the client likely see?",
      "options": [
        "404",
        "201",
        "403",
        "500 Internal Server Error"
      ],
      "correct": 3,
      "explanation": "Server error."
    }
  ]
};
