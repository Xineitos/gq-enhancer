import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "introduction-to-software-integration",
  "idPrefix": "sdlc.integration",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"The API changed between releases. What will a frontend that reads `patientName` show?","options":["No name, because the field was renamed","The name, because the value itself is unchanged","An error on the server, because the request failed","The time in place of the name, as fields shift"],"correct":0,"explanation":"The frontend still looks for `patientName`, which no longer exists, so the name comes back empty. Renaming a field breaks the data contract.","code":"// release 1.4 response\n{ \"id\": 7, \"patientName\": \"Ana Ruiz\", \"time\": \"09:30\" }\n\n// release 1.5 response\n{ \"id\": 7, \"fullName\": \"Ana Ruiz\", \"time\": \"09:30\" }"},
    {"section":"Why should you know this?","question":"What does this comparison prove?","options":["The bug is in the API, because the list is empty","The bug is in the database, which lost the rows","The bug is in the frontend; the API returns data","Postman can't show where the bug is"],"correct":2,"explanation":"Calling the API directly with Postman shows the API returns the data, so the problem is in how the frontend handles it.","code":"Bug: appointment list page is empty\nPostman  GET /api/appointments  -> 3 appointments returned\nBrowser  page /appointments     -> \"No appointments\"\nSame environment, same user, same time\nFrontend console: no network errors"},
    {"section":"Why should you know this?","question":"Why does the app fail in testing but not locally?","options":["The test database is down","An environment variable is missing in testing","The code was not deployed to testing","The API renamed a field in its response"],"correct":1,"explanation":"The testing environment never sets API_URL, so the app has no base URL to call. A missing environment variable is a classic integration bug.","code":"Local .env              Testing environment\nAPI_URL=http://localhost:5000   (API_URL not set)\nDB_HOST=localhost       DB_HOST=db-test\nError in testing:\n  Cannot call API: base URL is undefined"},
    {"section":"Why should you know this?","question":"According to the lesson, where do many real-world bugs live?","options":["Inside single functions that run alone","In the colours and fonts of the UI","In the documentation that describes the code","In integration, where parts must work together"],"correct":3,"explanation":"Almost every application is made of parts that must work together, and integration is where many real-world bugs live."},
    {"section":"What integration means","question":"How many integration points are in this flow?","options":["One","Two","Three","Four"],"correct":2,"explanation":"Steps 1-3 connect separate components (frontend to backend, backend to database, backend to external service). Steps 4 and 5 happen inside one component.","code":"1. Browser app calls the booking API\n2. Booking API saves the booking in the database\n3. Booking API calls an external SMS service\n4. Browser app re-draws the calendar on screen\n5. Booking API formats the date as text"},
    {"section":"What integration means","question":"Which part of this design is the integration work?","options":["Build the calendar screen","Write the slot-availability rules","Connect the calendar screen to the slots API","Design the appointment table columns"],"correct":2,"explanation":"Integration is connecting separate components so they work as one system, such as a frontend calling a backend.","code":"Team plan for the clinic app\n- Build the calendar screen\n- Write the slot-availability rules\n- Connect the calendar screen to the slots API\n- Pick the colour scheme\n- Design the appointment table columns"},
    {"section":"What integration means","question":"Which statement about integration is false?","options":["A frontend calling a backend is integration","A backend reading a database is integration","A backend calling an external service is integration","A backend rule calculating a price is integration"],"correct":3,"explanation":"Calculating a price is logic inside one component. Integration means connecting separate components so they work as one system."},
    {"section":"What integration means","question":"According to the lesson, what does integration aim to produce?","options":["One component with all the code merged in","Separate components working as one system","A frontend that no longer needs a backend","A database that every part reads directly"],"correct":1,"explanation":"Integration is connecting separate components so they work as one system."},
    {"section":"What integration means","question":"In the lesson's typical setup, which component may call external services?","options":["The backend","The frontend","The database","The browser"],"correct":0,"explanation":"The frontend calls a backend, the backend reads and writes a database, and the backend may call external services."},
    {"section":"Frontend, backend and database","question":"What is wrong with this frontend code?","options":["It should use POST instead of a database query","It should read from staging instead of production","The frontend should go through the backend, not the DB","It should render the rows before querying them"],"correct":2,"explanation":"The frontend never talks to the database directly; it goes through the backend, which holds business logic and exposes APIs.","code":"// frontend/src/appointments.js (runs in the browser)\nconst db = connect(\"postgres://admin:pw@db-prod:5432/clinic\");\nconst rows = await db.query(\"SELECT * FROM appointments\");\nrender(rows);\n// called when the page loads"},
    {"section":"Frontend, backend and database","question":"Put each item in the right component.","options":["A-frontend, B-database, C-backend","A-frontend, B-backend, C-database","A-backend, B-frontend, C-database","A-frontend, B-frontend, C-database"],"correct":1,"explanation":"The frontend is the UI, the backend holds business logic and exposes APIs, and the database is where data is stored.","code":"A. The booking form shown in the browser\nB. The rule \"no double bookings for a slot\"\nC. The table of saved appointments\nComponents: frontend | backend | database\nAnswer format: A-?, B-?, C-?"},
    {"section":"Frontend, backend and database","question":"Which arrow in this diagram should not exist?","options":["Arrow 1","Arrow 2","Arrow 3","Arrow 4"],"correct":3,"explanation":"The frontend never talks to the database directly; it goes through the backend.","code":"[Browser app] --(1)--> [Backend API]\n[Backend API] --(2)--> [Database]\n[Backend API] --(3)--> [Payment service]\n[Browser app] --(4)--> [Database]\nClinic booking app, proposed design v2"},
    {"section":"Frontend, backend and database","question":"Which statement about the three layers is false?","options":["The frontend is the user interface in the browser or app","The backend holds business logic and exposes APIs","The frontend reads the database directly for speed","The database is where the data is stored"],"correct":2,"explanation":"The frontend never talks to the database directly; it always goes through the backend."},
    {"section":"Frontend, backend and database","question":"According to the lesson, what does the backend expose?","options":["APIs","The database tables","The browser's screens","Stylesheets"],"correct":0,"explanation":"The backend is the server that holds business logic and exposes APIs."},
    {"section":"APIs and HTTP","question":"What is this request asking the server to do?","options":["Read appointment 12","Read all appointments","Delete the appointment at 09:30","Create a new appointment"],"correct":3,"explanation":"POST is used to create, and the body carries the data for the new appointment.","code":"POST /api/appointments HTTP/1.1\nHost: clinic.example.com\nContent-Type: application/json\n\n{ \"patientId\": 12, \"time\": \"2026-03-01T09:30\" }"},
    {"section":"APIs and HTTP","question":"In this request, which line is a header?","options":["GET","/api/patients/12","Accept: application/json","(no body)"],"correct":2,"explanation":"The request has a method (GET), a URL (/api/patients/12), headers such as Accept, and here no body.","code":"GET /api/patients/12 HTTP/1.1\nHost: clinic.example.com\nAccept: application/json\n\n(no body)"},
    {"section":"APIs and HTTP","question":"Which two parts does the server send back here?","options":["A status code and a response body","A method and a URL","A URL and a request body","A method and a status code"],"correct":0,"explanation":"The server returns a status code and a response body; the method and URL belong to the request.","code":"HTTP/1.1 201 Created\nContent-Type: application/json\n\n{ \"id\": 88, \"patientId\": 12, \"time\": \"09:30\" }\n// reply to: POST /api/appointments"},
    {"section":"APIs and HTTP","question":"A developer wants to show patient 12's details on screen. Which request fits?","options":["POST /api/patients/12 with an empty body","POST /api/patients with patient 12 in the body","GET /api/patients/12","GET /api/patients with a body holding 12"],"correct":2,"explanation":"GET is used to read data, and the URL identifies which patient to read; POST is used to create."},
    {"section":"APIs and HTTP","question":"Which list holds only parts of an HTTP request in the lesson?","options":["Method, status code, URL, body","Method, URL, headers, body","Status code, headers, URL, body","Method, URL, headers, status code"],"correct":1,"explanation":"A request has a method, a URL, headers and sometimes a body. The status code is part of the response."},
    {"section":"Requests, responses and JSON","question":"The contract and the response are below. What has broken?","options":["The field `id` has the wrong type","The field `time` has the wrong type","Nothing, every field is present","The field `patientId` has the wrong type"],"correct":3,"explanation":"The contract says `patientId` is a number, but the response sends the string \"12\". A contract covers field types, not just names.","code":"Contract: Appointment\n  id: number, patientId: number, time: string\n\nResponse received\n{ \"id\": 88, \"patientId\": \"12\", \"time\": \"09:30\" }"},
    {"section":"Requests, responses and JSON","question":"Which field does this response miss from the contract?","options":["id","name","email","phone"],"correct":2,"explanation":"The contract says a Patient has id, name, email and phone; the response leaves out email.","code":"Contract: Patient\n  id: number, name: string, email: string, phone: string\n\nResponse received\n{ \"id\": 12, \"name\": \"Ana Ruiz\", \"phone\": \"555-0101\" }"},
    {"section":"Requests, responses and JSON","question":"The backend team made this change without telling anyone. What happens?","options":["The frontend breaks where it reads \"time\"","The frontend keeps working, as values match","Nothing, since only the testing env changed","The database breaks, as the column was renamed"],"correct":0,"explanation":"If either side changes the contract without the other knowing, the integration breaks; the frontend still reads \"time\".","code":"Changelog for appointments API v2.3\n- Renamed field \"time\" to \"startTime\"\n- No change to the frontend\n- No message sent to the frontend team\n- Deployed to testing on Monday"},
    {"section":"Requests, responses and JSON","question":"Which of these responses matches the contract?","options":["A","B","C","D"],"correct":1,"explanation":"Only B has both fields with the agreed names and types. A sends free as a string, C renames start, and D sends start as a number.","code":"Contract: Slot  { \"start\": string, \"free\": boolean }\n\nA: { \"start\": \"09:00\", \"free\": \"true\" }\nB: { \"start\": \"09:00\", \"free\": true }\nC: { \"begin\": \"09:00\", \"free\": true }\nD: { \"start\": 900, \"free\": true }"},
    {"section":"Requests, responses and JSON","question":"What does a data contract describe?","options":["Which team owns which API and its deadlines","The exact fields and types in requests and responses","The servers and URLs used in each environment","The order in which the API endpoints are built"],"correct":1,"explanation":"A data contract describes exactly which fields a request and response contain and their types."},
    {"section":"Requests, responses and JSON","question":"Which statement about data contracts is false?","options":["Only the backend has to follow the contract","They cover the fields a request and response contain","They cover the type of each field","Breaking one without telling the other side breaks it"],"correct":0,"explanation":"Both sides rely on the contract; if either side changes it without the other knowing, the integration breaks."},
    {"section":"Requests, responses and JSON","question":"What should these two teams agree before they start?","options":["Which HTTP status codes each page returns","Which Postman collection names to use","The data contract for requests and responses","The environment variable names for secrets"],"correct":2,"explanation":"A data contract tells both sides exactly which fields and types to send and expect, so they can build in parallel without breaking each other.","code":"Kick-off notes: \"Reminders\" feature\n- Team A builds the reminders API (backend)\n- Team B builds the reminders screen (frontend)\n- Both teams start on Monday, in parallel\n- Open question: what will the API send back?"},
    {"section":"Dependencies and environment variables","question":"What is wrong with this config file in the repo?","options":["apiUrl should be hard-coded instead","A secret key is committed in the code","timeoutMs must be an environment variable","module.exports cannot hold strings"],"correct":1,"explanation":"Secrets should never be committed to the code. The SMS key belongs in environment configuration, like apiUrl.","code":"// config/settings.js  (committed to Git)\nconst settings = {\n  apiUrl: process.env.API_URL,\n  smsKey: \"sk_live_8f2a91c7d3\",\n  timeoutMs: 5000,\n};\nmodule.exports = settings;"},
    {"section":"Dependencies and environment variables","question":"Which value should NOT be the same in every environment?","options":["MAX_SLOTS_PER_DAY","PAYMENT_API_URL","DATE_FORMAT","PAGE_SIZE"],"correct":1,"explanation":"Environment variables hold configuration that changes between environments, such as API URLs and keys; a test payment URL must not be used in production.","code":"# values used by the booking service\nMAX_SLOTS_PER_DAY = 20\nPAYMENT_API_URL  = https://pay-test.example.com\nDATE_FORMAT      = YYYY-MM-DD\nPAGE_SIZE        = 50"},
    {"section":"Dependencies and environment variables","question":"How many dependencies does this service list?","options":["Two","Three","Four","Six"],"correct":2,"explanation":"Dependencies are the libraries and services an application relies on: two libraries plus two services. Config values and people aren't dependencies.","code":"Booking service\n  Libraries:  date-utils, http-client\n  Services:   payments API, SMS provider\n  Config:     API_URL, SMS_KEY\n  Team:       3 developers"},
    {"section":"Dependencies and environment variables","question":"Why does this same build behave differently in each environment?","options":["Each environment sets its own API_URL value","Each environment got a different build","The code checks which server it is running on","The API changes its contract per environment"],"correct":0,"explanation":"Environment variables hold configuration that changes between environments, so the same code can run anywhere and call the right API.","code":"Build 1.8.2 deployed to all environments\n  testing:    API_URL=https://api-test.clinic.local\n  staging:    API_URL=https://api-stg.clinic.local\n  production: API_URL=https://api.clinic.com\nCode: fetch(process.env.API_URL + \"/slots\")"},
    {"section":"Dependencies and environment variables","question":"What is the best reply to this pull request comment?","options":["Fine, because the repository is private","Fine, but move it into a code comment","No: move the key into the frontend code","No: secrets go in env config, not in code"],"correct":3,"explanation":"Secrets should never be committed to the code; keys belong in environment configuration.","code":"PR #214  \"Add SMS reminders\"\n+ const SMS_KEY = \"sk_live_8f2a91c7d3\";  // prod key\nAuthor: \"Putting the prod key here so it's easy\n         to find. The repo is private anyway.\"\nReviewer: ?"},
    {"section":"Dependencies and environment variables","question":"According to the lesson, what do environment variables make possible?","options":["Running each environment on different code","Running the same code in any environment","Removing the need for any dependencies","Committing secrets safely to the code"],"correct":1,"explanation":"Environment variables hold configuration that changes between environments, so the same code can run anywhere."},
    {"section":"Postman and Swagger","question":"Which tool fits each need?","options":["1 Swagger, 2 Postman","1 Postman, 2 Swagger","1 Swagger, 2 Swagger","1 Postman, 2 Postman"],"correct":0,"explanation":"Swagger (OpenAPI) documents an API and often lets you try requests from the browser. Postman sends requests by hand, inspects responses and saves collections.","code":"Need 1: read what endpoints the API offers, and try\n        one from the browser\nNeed 2: send a hand-made request, check the response\n        and save it with related requests to reuse\nTools:  Postman | Swagger (OpenAPI)"},
    {"section":"Postman and Swagger","question":"What does this Postman result tell you?","options":["The API is down in testing","The slots data has the wrong types","The UI calls the wrong base URL in testing","Postman is pointing at the wrong server"],"correct":2,"explanation":"Postman shows the testing API works, but the UI calls localhost, so its API URL configuration is wrong for testing.","code":"Postman  GET https://api-test.clinic.local/api/slots\nStatus:  200 OK\nBody:    [ { \"start\": \"09:00\", \"free\": true } ]\nUI on testing: \"Could not load slots\"\nUI log: GET http://localhost:5000/api/slots failed"},
    {"section":"Postman and Swagger","question":"Which statement about Postman and Swagger is false?","options":["Postman can save collections of requests","Swagger is used to save collections of requests","Postman lets you inspect API responses","Swagger (OpenAPI) documents an API"],"correct":1,"explanation":"Saving collections of requests is a Postman feature; Swagger documents an API and often lets you try requests."},
    {"section":"Postman and Swagger","question":"What is Swagger also known as in the lesson?","options":["Postman","JSON Schema","HTTP","OpenAPI"],"correct":3,"explanation":"The lesson names it Swagger (OpenAPI)."},
    {"section":"Practical: connect a frontend to an API","question":"In the practical you change the API like this. What should you observe?","options":["\"Check-up\", since the value is still the same","\"09:00\", since the fields shifted along","The list item no longer shows \"Check-up\"","An error, since the API rejects the request"],"correct":2,"explanation":"The frontend still reads `title`, which no longer exists, so the title is missing. This is how a contract change breaks the frontend.","code":"// before\n{ \"id\": 1, \"title\": \"Check-up\", \"time\": \"09:00\" }\n// after your change\n{ \"id\": 1, \"name\": \"Check-up\", \"time\": \"09:00\" }\n// frontend list item shows the value of item.title"},
    {"section":"Practical: connect a frontend to an API","question":"What is the right order of the practical's steps?","options":["c, d, a, b, e","a, b, c, d, e","c, a, b, d, e","b, c, d, a, e"],"correct":0,"explanation":"Connect the frontend, display the response, validate it with Postman, then change a field name and observe the break.","code":"a. Validate the API response with Postman\nb. Change a field name in the response\nc. Connect the frontend to the existing API\nd. Display the response in the frontend\ne. Observe how the frontend breaks"},
    {"section":"Practical: connect a frontend to an API","question":"Where should this break be fixed?","options":["In Postman, by renaming the field back","In the database, by renaming the column","In the environment variables for testing","In the frontend, so it reads the new field"],"correct":3,"explanation":"Postman shows the API returns the data under its new name, and the change is staying, so the frontend must be updated to read the new field.","code":"Practical, step 5\nPostman GET /api/visits -> [ { \"id\": 1, \"name\": \"Check-up\" } ]\nFrontend reads:            item.title\nPage:                      blank list items\nAPI change was deliberate and is staying"},
    {"section":"Practical: connect a frontend to an API","question":"What does the practical ask you to connect the frontend to?","options":["A database directly","An existing API","A new API you write first","A Swagger page"],"correct":1,"explanation":"The practical connects a frontend application to an existing API, then validates it with Postman."},
  ] as SeedQuestion[]).map(retireAt([4,8,10,13,15,17,19,21,24,30,31,32,36,40,46])),
};
