import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "introduction-to-software-integration",
  "idPrefix": "sdlc.integration",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "Why is integration where many real-world bugs live?",
      "options": ["Integration points rarely fail in practice", "Only the databases tend to have bugs", "Apps are parts that must work together", "Users cause most of the real bugs"],
      "correct": 2,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "The frontend shows an empty list after the API renamed a field. What broke?",
      "options": ["The database schema", "The user's browser cache", "Nothing — it's a UI glitch", "The frontend–API data contract"],
      "correct": 3,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "An app works locally but fails in testing. What is a likely cause?",
      "options": ["The code works, so it's fine", "The test environment is broken", "The tester is using it wrong", "A missing environment variable"],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "What integration means",
      "question": "What is integration?",
      "options": ["Writing one large source file", "Deleting old, unused code", "Designing a logo and brand", "Connecting parts into one system"],
      "correct": 3,
      "explanation": "Definition."
    },
    {
      "section": "What integration means",
      "question": "Which is an integration?",
      "options": ["Renaming a local variable", "A frontend calling a backend API", "Writing a code comment", "Choosing a font for the page"],
      "correct": 1,
      "explanation": "Example."
    },
    {
      "section": "Frontend, backend and database",
      "question": "What is the frontend?",
      "options": ["The database that stores data", "The UI in the browser or app", "The server's business logic", "The network between machines"],
      "correct": 1,
      "explanation": "Frontend."
    },
    {
      "section": "Frontend, backend and database",
      "question": "What is the backend?",
      "options": ["The browser user interface", "The input devices", "The stylesheet for the site", "The server with logic and APIs"],
      "correct": 3,
      "explanation": "Backend."
    },
    {
      "section": "Frontend, backend and database",
      "question": "What is the database?",
      "options": [
        "Where data is stored",
        "Where the UI is drawn",
        "Where users log in physically",
        "A type of API"
      ],
      "correct": 0,
      "explanation": "Database."
    },
    {
      "section": "Frontend, backend and database",
      "question": "Does the frontend talk to the database directly?",
      "options": ["Yes — for every query", "Only for read queries", "No — it goes via the backend", "Only on mobile devices"],
      "correct": 2,
      "explanation": "Through backend."
    },
    {
      "section": "Frontend, backend and database",
      "question": "A user clicks 'save'. What is the normal path?",
      "options": [
        "Frontend → backend API → database",
        "Frontend → database directly",
        "Database → frontend → backend",
        "Browser → printer"
      ],
      "correct": 0,
      "explanation": "Path."
    },
    {
      "section": "APIs and HTTP",
      "question": "What is an API?",
      "options": ["A table that both systems read from", "A CSS framework for building UIs", "A test plan shared between services", "A defined way to ask another system to act"],
      "correct": 3,
      "explanation": "API."
    },
    {
      "section": "APIs and HTTP",
      "question": "Which HTTP method is used to read data?",
      "options": [
        "GET",
        "POST",
        "DELETE",
        "PATCH"
      ],
      "correct": 0,
      "explanation": "GET."
    },
    {
      "section": "APIs and HTTP",
      "question": "Which HTTP method is used to create data?",
      "options": [
        "POST",
        "GET",
        "HEAD",
        "OPTIONS"
      ],
      "correct": 0,
      "explanation": "POST."
    },
    {
      "section": "APIs and HTTP",
      "question": "What does an HTTP request contain?",
      "options": ["Only a status code and a timestamp", "Method, URL, headers, maybe a body", "Only a database row to be stored", "A rendered copy of the current page"],
      "correct": 1,
      "explanation": "Request."
    },
    {
      "section": "APIs and HTTP",
      "question": "What does the server return?",
      "options": ["Only the requested URL", "A status code and a body", "The request method back", "Nothing at all"],
      "correct": 1,
      "explanation": "Response."
    },
    {
      "section": "APIs and HTTP",
      "question": "Which part of a request usually carries data for a POST?",
      "options": [
        "The method",
        "The body",
        "The status code",
        "The URL fragment only"
      ],
      "correct": 1,
      "explanation": "Body."
    },
    {
      "section": "Requests, responses and JSON",
      "question": "Which format do most web APIs use for data?",
      "options": [
        "CSV only",
        "PDF",
        "JSON",
        "Word documents"
      ],
      "correct": 2,
      "explanation": "JSON."
    },
    {
      "section": "Requests, responses and JSON",
      "question": "What is a data contract?",
      "options": ["A legal agreement signed with the users", "A nightly backup copy of the database", "A mock-up of the user interface screens", "The exact fields and types each side sends"],
      "correct": 3,
      "explanation": "Contract."
    },
    {
      "section": "Requests, responses and JSON",
      "question": "What happens if one side changes the contract without telling the other?",
      "options": [
        "Nothing",
        "The integration breaks",
        "It gets faster",
        "It fixes itself"
      ],
      "correct": 1,
      "explanation": "Breakage."
    },
    {
      "section": "Requests, responses and JSON",
      "question": "The API now returns 'fullName' instead of 'name'. What will a frontend reading 'name' show?",
      "options": [
        "The full name",
        "An extra field",
        "A faster page",
        "Missing or empty data"
      ],
      "correct": 3,
      "explanation": "Contract break."
    },
    {
      "section": "Requests, responses and JSON",
      "question": "The API returns a number as a string. Which part of the contract changed?",
      "options": [
        "The method",
        "The URL",
        "The field's type",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Type."
    },
    {
      "section": "Dependencies and environment variables",
      "question": "What are dependencies?",
      "options": ["The people who use the application", "The members of the development team", "The colours defined in the stylesheet", "Libraries and services it relies on"],
      "correct": 3,
      "explanation": "Dependencies."
    },
    {
      "section": "Dependencies and environment variables",
      "question": "What do environment variables hold?",
      "options": ["The application's compiled source code", "Per-environment config, e.g. API URLs and keys", "The rows stored in the production database", "Each user's password, stored in plain text"],
      "correct": 1,
      "explanation": "Env vars."
    },
    {
      "section": "Dependencies and environment variables",
      "question": "Why use environment variables?",
      "options": ["To hide bugs from testers", "To make the app slower", "Purely for decoration", "Same code, any environment"],
      "correct": 3,
      "explanation": "Portability."
    },
    {
      "section": "Dependencies and environment variables",
      "question": "Where should secrets never be stored?",
      "options": [
        "Committed in the code",
        "In a secrets manager",
        "In environment configuration",
        "In a vault"
      ],
      "correct": 0,
      "explanation": "Secrets."
    },
    {
      "section": "Dependencies and environment variables",
      "question": "The API URL is hard-coded to localhost. What happens in testing?",
      "options": ["It calls the wrong address and fails", "It works the same in every environment", "It runs faster in the test environment", "Nothing — tests ignore the URL"],
      "correct": 0,
      "explanation": "Hard-coding."
    },
    {
      "section": "Postman and Swagger",
      "question": "What does Postman let you do?",
      "options": ["Design logos and icons for the application", "Send API calls, inspect responses, save collections", "Manage and migrate databases, and nothing else", "Write and preview CSS for the frontend"],
      "correct": 1,
      "explanation": "Postman."
    },
    {
      "section": "Postman and Swagger",
      "question": "What does Swagger (OpenAPI) do?",
      "options": ["Hosts databases for the API", "Runs unit tests, and nothing else", "Documents an API; often lets you try calls", "Designs user interfaces from the API"],
      "correct": 2,
      "explanation": "Swagger."
    },
    {
      "section": "Postman and Swagger",
      "question": "How can Postman show whether a bug is in the frontend or the API?",
      "options": ["It can't — both look the same from Postman", "By redesigning the UI around the response", "Call the API directly; if it's right, it's the frontend", "By deleting and recreating the test database"],
      "correct": 2,
      "explanation": "Isolation."
    },
    {
      "section": "Postman and Swagger",
      "question": "What is a Postman collection?",
      "options": [
        "A database",
        "A CSS theme",
        "A saved set of requests",
        "A test environment"
      ],
      "correct": 2,
      "explanation": "Collection."
    },
    {
      "section": "Practical: connect a frontend to an API",
      "question": "What do you do after connecting the frontend in the practical?",
      "options": ["Delete the API", "Skip validation", "Rewrite the backend", "Validate it with Postman"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: connect a frontend to an API",
      "question": "What do you change on purpose in the practical?",
      "options": ["The database password", "The page font", "Nothing — leave it", "A response field name"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "APIs and HTTP",
      "question": "Which part of the response tells you if the request succeeded?",
      "options": [
        "The method",
        "The request body",
        "The URL",
        "The status code"
      ],
      "correct": 3,
      "explanation": "Status."
    },
    {
      "section": "Frontend, backend and database",
      "question": "Where should business rules like 'max 5 items per order' be enforced?",
      "options": [
        "In the backend",
        "Only in the frontend",
        "Only in CSS",
        "In the database name"
      ],
      "correct": 0,
      "explanation": "Backend."
    },
    {
      "section": "Requests, responses and JSON",
      "question": "Why agree a data contract before building?",
      "options": ["It's only a legal formality for contracts", "It mainly slows the two teams down", "It isn't needed if both teams talk often", "Both sides know what to send and expect"],
      "correct": 3,
      "explanation": "Agreement."
    },
    {
      "section": "Dependencies and environment variables",
      "question": "A library upgrade changes a function name and the app breaks. What kind of problem?",
      "options": [
        "A database problem",
        "A dependency problem",
        "A CSS problem",
        "A user problem"
      ],
      "correct": 1,
      "explanation": "Dependencies."
    },
    {
      "section": "Postman and Swagger",
      "question": "Which tool documents an API's endpoints for others to read?",
      "options": [
        "Swagger / OpenAPI",
        "Postman only",
        "Git",
        "Markdown only"
      ],
      "correct": 0,
      "explanation": "Documentation."
    },
    {
      "section": "APIs and HTTP",
      "question": "Which protocol do web APIs use, according to the lesson?",
      "options": [
        "HTTP",
        "FTP",
        "SMTP",
        "SSH"
      ],
      "correct": 0,
      "explanation": "HTTP."
    },
    {
      "section": "What integration means",
      "question": "Which components does a typical web app integrate?",
      "options": ["Only the stylesheets, images and fonts", "Frontend, backend, database, maybe external services", "Only the keyboard and mouse input handlers", "Only the logo, brand assets and favicon set"],
      "correct": 1,
      "explanation": "Components."
    },
    {
      "section": "Requests, responses and JSON",
      "question": "Is JSON readable by people as well as machines?",
      "options": [
        "No",
        "Only by databases",
        "Only when compiled",
        "Yes"
      ],
      "correct": 3,
      "explanation": "JSON."
    },
    {
      "section": "Dependencies and environment variables",
      "question": "The staging API key is used in production by mistake. What managed this badly?",
      "options": ["The unit tests", "The deploy script", "Environment configuration", "The user stories"],
      "correct": 2,
      "explanation": "Config."
    },
    {
      "section": "APIs and HTTP",
      "question": "A GET request is sent to /appointments/42. What is it most likely doing?",
      "options": [
        "Deleting appointment 42",
        "Creating an appointment",
        "Reading appointment 42",
        "Changing the database schema"
      ],
      "correct": 2,
      "explanation": "GET."
    },
    {
      "section": "Postman and Swagger",
      "question": "Postman returns the correct data, but the UI shows nothing. Where is the bug likely?",
      "options": [
        "In the API",
        "In the database",
        "In Postman",
        "In the frontend"
      ],
      "correct": 3,
      "explanation": "Isolation."
    },
    {
      "section": "Frontend, backend and database",
      "question": "Why shouldn't the frontend connect directly to the database?",
      "options": ["It would expose the DB and skip business rules", "It's faster, so it should be preferred", "Databases can't be reached from browsers", "There's no real reason to avoid it"],
      "correct": 0,
      "explanation": "Security."
    },
    {
      "section": "Requests, responses and JSON",
      "question": "Which format would a modern web API most likely use for this user record?",
      "options": [
        "XML only",
        "JSON",
        "A spreadsheet",
        "A PDF"
      ],
      "correct": 1,
      "explanation": "JSON.",
      "code": "{\"name\": \"Ana\"}"
    },
    {
      "section": "Dependencies and environment variables",
      "question": "What should the README say about environment variables?",
      "options": ["Their secret values, in full", "Which are needed and what they're for", "Nothing — they're self-explanatory", "Only the naming convention used"],
      "correct": 1,
      "explanation": "Documentation."
    },
    {
      "section": "APIs and HTTP",
      "question": "Which HTTP method would book a new appointment?",
      "options": [
        "GET",
        "POST",
        "HEAD",
        "OPTIONS"
      ],
      "correct": 1,
      "explanation": "Create."
    },
    {
      "section": "What integration means",
      "question": "Why test integration early instead of at the end?",
      "options": ["Issues between parts surface sooner and cheaper", "Integration can't fail if all unit tests pass", "It's legally required before every release", "There's no real benefit to testing early"],
      "correct": 0,
      "explanation": "Early."
    },
    {
      "section": "Postman and Swagger",
      "question": "Which tool lets you try API requests directly from the documentation page?",
      "options": [
        "Git",
        "Markdown",
        "Swagger UI",
        "A spreadsheet"
      ],
      "correct": 2,
      "explanation": "Try it out."
    },
    {
      "section": "Why should you know this?",
      "question": "Why use Postman when debugging?",
      "options": ["To prove whether it's the frontend or the API", "To design the new user interface from scratch", "To store test data between debugging sessions", "To deploy the fixed API to production quickly"],
      "correct": 0,
      "explanation": "Use case 3."
    }
  ]
};
