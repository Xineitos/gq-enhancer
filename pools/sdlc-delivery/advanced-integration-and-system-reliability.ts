import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "advanced-integration-and-system-reliability",
  "idPrefix": "sdlc.reliability",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "What must reliable integrations in distributed systems handle?",
      "options": ["Slow, failing or duplicate-sending services", "Nothing — internal networks are reliable", "Only bugs in the user interface", "Only typos in the API docs"],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A payment webhook arrives twice but the customer is charged once. What prevented the double charge?",
      "options": [
        "Idempotency",
        "A faster network",
        "A bigger database",
        "Luck"
      ],
      "correct": 0,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "A slow downstream service triggers protection instead of taking the whole app down. Which pattern?",
      "options": [
        "A feature flag",
        "A changelog",
        "A circuit breaker",
        "A unit test"
      ],
      "correct": 2,
      "explanation": "Use case 2."
    },
    {
      "section": "Why should you know this?",
      "question": "Which tool shows exactly which service made a request slow?",
      "options": [
        "A README",
        "Distributed tracing",
        "A Gantt chart",
        "Markdown"
      ],
      "correct": 1,
      "explanation": "Use case 3."
    },
    {
      "section": "Monoliths and distributed systems",
      "question": "What is a monolith?",
      "options": ["Many small services", "One deployable unit", "A database only", "A test framework"],
      "correct": 1,
      "explanation": "Monolith."
    },
    {
      "section": "Monoliths and distributed systems",
      "question": "What is a distributed architecture?",
      "options": ["One big deployable application", "A single source file", "A shared spreadsheet", "Services talking over the network"],
      "correct": 3,
      "explanation": "Distributed."
    },
    {
      "section": "Monoliths and distributed systems",
      "question": "What is an advantage of a monolith?",
      "options": [
        "Independent team deployments",
        "Simpler to build and deploy",
        "No complexity ever",
        "No testing needed"
      ],
      "correct": 1,
      "explanation": "Simplicity."
    },
    {
      "section": "Monoliths and distributed systems",
      "question": "What is an advantage of distributed services?",
      "options": ["Independent scaling and deployment", "No network failures to handle", "No added complexity at all", "No need for monitoring"],
      "correct": 0,
      "explanation": "Independence."
    },
    {
      "section": "Monoliths and distributed systems",
      "question": "What do distributed systems add that monoliths largely avoid?",
      "options": ["Simplicity for every team", "Network failures and complexity", "Fewer services to run", "No deployments at all"],
      "correct": 1,
      "explanation": "Trade-off."
    },
    {
      "section": "Synchronous, asynchronous and event-driven",
      "question": "What is synchronous communication?",
      "options": ["The caller waits for a response, e.g. HTTP", "Sending a message and carrying on", "Publishing an event for others", "Writing a log line for later"],
      "correct": 0,
      "explanation": "Sync."
    },
    {
      "section": "Synchronous, asynchronous and event-driven",
      "question": "What is asynchronous communication?",
      "options": ["Waiting for the reply before continuing", "A join across two databases", "A UI click handled in the browser", "Sending and carrying on, often via a queue"],
      "correct": 3,
      "explanation": "Async."
    },
    {
      "section": "Synchronous, asynchronous and event-driven",
      "question": "What is event-driven integration?",
      "options": ["Services always call each other directly", "There's no communication between them", "Services publish events others react to", "Teams email each other about changes"],
      "correct": 2,
      "explanation": "Events."
    },
    {
      "section": "Synchronous, asynchronous and event-driven",
      "question": "What is a webhook?",
      "options": ["A database trigger, and nothing else", "A reusable UI component", "A runner for integration tests", "An HTTP callback announcing an event"],
      "correct": 3,
      "explanation": "Webhook."
    },
    {
      "section": "Synchronous, asynchronous and event-driven",
      "question": "Sending a confirmation email after booking without making the user wait suits which style?",
      "options": [
        "Synchronous",
        "Asynchronous",
        "Neither",
        "Manual"
      ],
      "correct": 1,
      "explanation": "Async."
    },
    {
      "section": "Synchronous, asynchronous and event-driven",
      "question": "Checking a password at login suits which style?",
      "options": [
        "Asynchronous",
        "Event-driven only",
        "Synchronous",
        "Batch"
      ],
      "correct": 2,
      "explanation": "Needs an answer."
    },
    {
      "section": "Synchronous, asynchronous and event-driven",
      "question": "Where do asynchronous messages wait before being processed?",
      "options": [
        "In the browser",
        "In a README",
        "In a message queue",
        "Nowhere"
      ],
      "correct": 2,
      "explanation": "Queue."
    },
    {
      "section": "Versioning and contract testing",
      "question": "What does API versioning let you do?",
      "options": ["Delete clients on the old version", "Skip testing for new endpoints", "Change it without breaking clients", "Remove the old documentation"],
      "correct": 2,
      "explanation": "Versioning."
    },
    {
      "section": "Versioning and contract testing",
      "question": "What is backward compatibility?",
      "options": ["Old versions are deleted on release", "Only new clients are supported", "New versions accept what old clients send", "No changes to the API are allowed"],
      "correct": 2,
      "explanation": "Compatibility."
    },
    {
      "section": "Versioning and contract testing",
      "question": "What does contract testing check?",
      "options": ["A provider still meets each consumer's needs", "The UI layout across supported browsers", "Server CPU and memory under heavy load", "Spelling and grammar in the API docs"],
      "correct": 0,
      "explanation": "Contract testing."
    },
    {
      "section": "Versioning and contract testing",
      "question": "Which tool is named for contract testing?",
      "options": [
        "Postman only",
        "Pact",
        "Markdown",
        "Docusaurus"
      ],
      "correct": 1,
      "explanation": "Pact."
    },
    {
      "section": "Versioning and contract testing",
      "question": "An API adds an optional field. Is that usually backward compatible?",
      "options": [
        "No",
        "Never",
        "Yes",
        "Only in v1"
      ],
      "correct": 2,
      "explanation": "Additive change."
    },
    {
      "section": "Versioning and contract testing",
      "question": "An API removes a field clients use. What should the team do?",
      "options": ["Remove it silently in the next release", "Force the clients to upgrade immediately", "Ship a new version; keep the old for current clients", "Nothing — clients should handle it"],
      "correct": 2,
      "explanation": "Breaking change."
    },
    {
      "section": "Resilience patterns",
      "question": "Why use timeouts?",
      "options": ["To slow requests down", "To retry forever", "To skip errors", "Never wait forever"],
      "correct": 3,
      "explanation": "Timeouts."
    },
    {
      "section": "Resilience patterns",
      "question": "What are retries for?",
      "options": ["Trying again after a blip, with growing delays", "Repeating instantly until it succeeds", "Sending each payment twice to be safe", "Skipping errors without logging them"],
      "correct": 0,
      "explanation": "Retries."
    },
    {
      "section": "Resilience patterns",
      "question": "What does a circuit breaker do?",
      "options": ["Turns off the failing server", "Deletes the queued data", "Retries the call forever", "Pauses calls so it can recover"],
      "correct": 3,
      "explanation": "Circuit breaker."
    },
    {
      "section": "Resilience patterns",
      "question": "What does idempotency make safe?",
      "options": ["Repeated requests, so retries don't duplicate", "Deleting data without any further checks", "Skipping slow tests in the pipeline", "Unlimited traffic to any downstream service"],
      "correct": 0,
      "explanation": "Idempotency."
    },
    {
      "section": "Resilience patterns",
      "question": "Why increase the delay between retries?",
      "options": ["To finish the work faster", "It's just random jitter", "To duplicate the work", "To avoid swamping it"],
      "correct": 3,
      "explanation": "Backoff."
    },
    {
      "section": "Resilience patterns",
      "question": "Retries without idempotency on a payment API risk what?",
      "options": [
        "Faster payments",
        "Duplicate charges",
        "Lower costs",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Duplicates."
    },
    {
      "section": "Resilience patterns",
      "question": "A dependency is failing every call. Which pattern stops wasting calls on it?",
      "options": [
        "Circuit breaker",
        "Retry immediately forever",
        "Feature flag",
        "Changelog"
      ],
      "correct": 0,
      "explanation": "Breaker."
    },
    {
      "section": "Resilience patterns",
      "question": "Name the four resilience patterns in the lesson.",
      "options": ["Timeouts, retries, circuit breakers, idempotency", "Logs, metrics, traces and on-call alerts", "Unit, integration, system and UAT testing", "Blue-green, canary, flags and big bang"],
      "correct": 0,
      "explanation": "Four patterns."
    },
    {
      "section": "Observability and security",
      "question": "What does logging do?",
      "options": [
        "Records what happened",
        "Tracks requests across services",
        "Blocks attacks",
        "Deploys code"
      ],
      "correct": 0,
      "explanation": "Logging."
    },
    {
      "section": "Observability and security",
      "question": "What does monitoring do?",
      "options": ["Tracks metrics; raises alerts", "Writes the documentation", "Designs the user interface", "Merges code changes"],
      "correct": 0,
      "explanation": "Monitoring."
    },
    {
      "section": "Observability and security",
      "question": "What does distributed tracing do?",
      "options": ["Compresses each service's log files", "Encrypts the data in transit", "Follows one request across services", "Writes the integration tests"],
      "correct": 2,
      "explanation": "Tracing."
    },
    {
      "section": "Observability and security",
      "question": "What does integration security cover?",
      "options": ["Authenticating callers, encrypting traffic, validating input", "Choosing a consistent colour scheme for the APIs", "Writing clear READMEs for each integration", "Nothing — internal networks are trusted"],
      "correct": 0,
      "explanation": "Security."
    },
    {
      "section": "Observability and security",
      "question": "Should a webhook receiver trust any request that arrives?",
      "options": ["Yes — it's an inbound callback", "Only on weekends", "No — verify the caller; validate input", "Only small payloads"],
      "correct": 2,
      "explanation": "Verify."
    },
    {
      "section": "Practical: a resilient integration",
      "question": "What must the resilient integration avoid?",
      "options": ["Using timeouts on any of the calls", "Corrupting data or duplicating transactions", "Writing logs while services are failing", "Retrying calls that failed temporarily"],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Practical: a resilient integration",
      "question": "Which techniques does the practical use?",
      "options": ["Only bigger servers for the services", "Only a README for the integration", "No special techniques at all", "Timeouts, retries, idempotency, logging"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Monoliths and distributed systems",
      "question": "A small team builds a simple internal tool. Which architecture is likely simpler?",
      "options": [
        "Twenty microservices",
        "Event mesh",
        "A monolith",
        "No architecture"
      ],
      "correct": 2,
      "explanation": "Fit."
    },
    {
      "section": "Synchronous, asynchronous and event-driven",
      "question": "Five services must react when an order is placed. Which style avoids the order service calling each one?",
      "options": [
        "Event-driven",
        "Synchronous chain",
        "Manual emails",
        "Polling every second"
      ],
      "correct": 0,
      "explanation": "Decoupling."
    },
    {
      "section": "Resilience patterns",
      "question": "A call hangs for 5 minutes and ties up the app. Which pattern was missing?",
      "options": [
        "A changelog",
        "A timeout",
        "An ADR",
        "A smoke test"
      ],
      "correct": 1,
      "explanation": "Timeout."
    },
    {
      "section": "Observability and security",
      "question": "Logs show an error but not which upstream request caused it. What would help?",
      "options": [
        "Distributed tracing",
        "Fewer logs",
        "A new font",
        "Deleting monitoring"
      ],
      "correct": 0,
      "explanation": "Tracing."
    },
    {
      "section": "Versioning and contract testing",
      "question": "A provider's contract test fails for one consumer before release. What does that prevent?",
      "options": ["Every bug in the release", "Any deployment going ahead", "Breaking that consumer in production", "Nothing — it's informational"],
      "correct": 2,
      "explanation": "Early warning."
    },
    {
      "section": "Resilience patterns",
      "question": "Why combine retries with circuit breakers?",
      "options": ["Retries cover blips; breakers stop hammering a dead service", "They do exactly the same thing, so it's redundant", "It slows everything down on purpose", "They conflict, so you should pick only one"],
      "correct": 0,
      "explanation": "Combination."
    },
    {
      "section": "Synchronous, asynchronous and event-driven",
      "question": "A provider notifies you when a payment settles by calling your URL. What is this?",
      "options": [
        "A database index",
        "A unit test",
        "A webhook",
        "A circuit breaker"
      ],
      "correct": 2,
      "explanation": "Webhook."
    },
    {
      "section": "Monoliths and distributed systems",
      "question": "Which architecture makes 'one service is down' a normal failure mode to design for?",
      "options": [
        "Monolith",
        "Neither",
        "Distributed",
        "Spreadsheet"
      ],
      "correct": 2,
      "explanation": "Partial failure."
    },
    {
      "section": "Observability and security",
      "question": "Which observability tool raises an alert when errors spike?",
      "options": [
        "A README",
        "An ADR",
        "Monitoring",
        "A changelog"
      ],
      "correct": 2,
      "explanation": "Alerts."
    },
    {
      "section": "Resilience patterns",
      "question": "A client sends the same 'create order' request twice after a timeout. What should an idempotent API return the second time?",
      "options": ["A second, duplicate order", "An error, in every case", "Nothing at all", "The original order, unchanged"],
      "correct": 3,
      "explanation": "Idempotent."
    },
    {
      "section": "Versioning and contract testing",
      "question": "Why keep old API versions running for a while?",
      "options": ["Clients need time to move to the new one", "HTTP requires old versions to stay up", "To confuse clients into upgrading", "There's no real reason to"],
      "correct": 0,
      "explanation": "Migration."
    },
    {
      "section": "Practical: a resilient integration",
      "question": "In the practical, a downstream service fails mid-request. What must remain true?",
      "options": ["The app crashes cleanly", "Some data is lost", "Nothing in particular", "No corruption, no duplicates"],
      "correct": 3,
      "explanation": "Integrity."
    },
    {
      "section": "Observability and security",
      "question": "Name the three observability practices in the lesson.",
      "options": ["Logging, monitoring and distributed tracing", "Timeouts, retries and circuit breakers", "Unit, system and acceptance testing", "Docs, ADRs and engineering notes"],
      "correct": 0,
      "explanation": "Observability."
    }
  ]
};
