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
      "options": [
        "Integration never fails",
        "Only databases have bugs",
        "Applications are made of parts that must work together",
        "Only users cause bugs"
      ],
      "correct": 2,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "The frontend shows an empty list after the API renamed a field. What broke?",
      "options": [
        "The database",
        "The user's browser",
        "Nothing",
        "The data contract between frontend and API"
      ],
      "correct": 3,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "An app works locally but fails in testing. What is a likely cause?",
      "options": [
        "The code is perfect",
        "Testing is broken",
        "The user",
        "A missing environment variable"
      ],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "What integration means",
      "question": "What is integration?",
      "options": [
        "Writing one big file",
        "Deleting old code",
        "Designing a logo",
        "Connecting separate components so they work as one system"
      ],
      "correct": 3,
      "explanation": "Definition."
    },
    {
      "section": "What integration means",
      "question": "Which is an integration?",
      "options": [
        "Renaming a variable",
        "A frontend calling a backend API",
        "Writing a comment",
        "Choosing a font"
      ],
      "correct": 1,
      "explanation": "Example."
    },
    {
      "section": "Frontend, backend and database",
      "question": "What is the frontend?",
      "options": [
        "The database",
        "The user interface in the browser or app",
        "The server's business logic",
        "The network cable"
      ],
      "correct": 1,
      "explanation": "Frontend."
    },
    {
      "section": "Frontend, backend and database",
      "question": "What is the backend?",
      "options": [
        "The browser UI",
        "The keyboard",
        "The CSS file",
        "The server that holds business logic and exposes APIs"
      ],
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
      "options": [
        "Yes, always",
        "Only for reads",
        "No, it goes through the backend",
        "Only on mobile"
      ],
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
      "options": [
        "A database table",
        "A CSS framework",
        "A test plan",
        "A defined way for one system to ask another to do something"
      ],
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
      "options": [
        "Only a status code",
        "A method, a URL, headers and sometimes a body",
        "Only a database row",
        "A screenshot"
      ],
      "correct": 1,
      "explanation": "Request."
    },
    {
      "section": "APIs and HTTP",
      "question": "What does the server return?",
      "options": [
        "Only a URL",
        "A status code and a response body",
        "A request method",
        "Nothing"
      ],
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
      "options": [
        "A legal agreement with users",
        "A database backup",
        "A UI mockup",
        "A description of exactly which fields a request and response contain and their types"
      ],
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
      "options": [
        "The app's users",
        "The team members",
        "The CSS colours",
        "The libraries and services an application relies on"
      ],
      "correct": 3,
      "explanation": "Dependencies."
    },
    {
      "section": "Dependencies and environment variables",
      "question": "What do environment variables hold?",
      "options": [
        "The source code",
        "Configuration that changes between environments, such as API URLs and keys",
        "The database rows",
        "User passwords"
      ],
      "correct": 1,
      "explanation": "Env vars."
    },
    {
      "section": "Dependencies and environment variables",
      "question": "Why use environment variables?",
      "options": [
        "To hide bugs",
        "To slow the app",
        "For decoration",
        "So the same code can run in any environment"
      ],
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
      "options": [
        "The app calls the wrong address and fails",
        "It works everywhere",
        "It's faster",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Hard-coding."
    },
    {
      "section": "Postman and Swagger",
      "question": "What does Postman let you do?",
      "options": [
        "Design logos",
        "Send API requests by hand, inspect responses and save collections",
        "Manage databases only",
        "Write CSS"
      ],
      "correct": 1,
      "explanation": "Postman."
    },
    {
      "section": "Postman and Swagger",
      "question": "What does Swagger (OpenAPI) do?",
      "options": [
        "Hosts databases",
        "Runs unit tests only",
        "Documents an API and often lets you try requests in the browser",
        "Designs UIs"
      ],
      "correct": 2,
      "explanation": "Swagger."
    },
    {
      "section": "Postman and Swagger",
      "question": "How can Postman show whether a bug is in the frontend or the API?",
      "options": [
        "It can't",
        "By redesigning the UI",
        "Call the API directly; if the response is correct, the bug is in the frontend",
        "By deleting the database"
      ],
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
      "options": [
        "Delete the API",
        "Skip validation",
        "Write a novel",
        "Validate the response with Postman"
      ],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: connect a frontend to an API",
      "question": "What do you change on purpose in the practical?",
      "options": [
        "The database password",
        "The font",
        "Nothing",
        "A field name in the response, to see the frontend break"
      ],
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
      "options": [
        "It's a legal formality",
        "It slows teams",
        "It isn't needed",
        "Both sides know exactly what to send and expect"
      ],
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
      "options": [
        "Only CSS files",
        "Frontend, backend, database and sometimes external services",
        "Only the keyboard",
        "Only the logo"
      ],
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
      "options": [
        "Unit tests",
        "Markdown",
        "Environment configuration",
        "User stories"
      ],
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
      "options": [
        "It would expose the database and bypass business rules",
        "It's faster",
        "Databases can't be reached",
        "No reason"
      ],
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
      "options": [
        "Their secret values",
        "Which ones are needed and what they're for",
        "Nothing",
        "Only their colours"
      ],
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
      "options": [
        "Problems between components are found sooner and cheaper",
        "Integration can't fail",
        "It's required by law",
        "No reason"
      ],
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
      "options": [
        "To prove whether a bug is in the frontend or the API",
        "To design the UI",
        "To store data",
        "To deploy"
      ],
      "correct": 0,
      "explanation": "Use case 3."
    }
  ]
};
