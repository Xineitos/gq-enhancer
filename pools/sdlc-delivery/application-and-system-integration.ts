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
    }
  ]
};
