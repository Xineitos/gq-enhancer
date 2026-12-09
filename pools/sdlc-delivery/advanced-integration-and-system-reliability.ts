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
      "options": [
        "Other services being slow, failing or sending the same message twice",
        "Nothing; networks are perfect",
        "Only UI bugs",
        "Only typos"
      ],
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
      "options": [
        "Many small services",
        "An application that runs as one unit",
        "A database only",
        "A test framework"
      ],
      "correct": 1,
      "explanation": "Monolith."
    },
    {
      "section": "Monoliths and distributed systems",
      "question": "What is a distributed architecture?",
      "options": [
        "One big application",
        "A single file",
        "A spreadsheet",
        "An application split into services that communicate over the network"
      ],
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
      "options": [
        "Teams can scale and deploy independently",
        "No network failures",
        "No complexity",
        "No need for monitoring"
      ],
      "correct": 0,
      "explanation": "Independence."
    },
    {
      "section": "Monoliths and distributed systems",
      "question": "What do distributed systems add that monoliths largely avoid?",
      "options": [
        "Simplicity",
        "Network failures and complexity",
        "Fewer services",
        "No deployments"
      ],
      "correct": 1,
      "explanation": "Trade-off."
    },
    {
      "section": "Synchronous, asynchronous and event-driven",
      "question": "What is synchronous communication?",
      "options": [
        "The caller waits for a response, such as an HTTP call",
        "Sending a message and carrying on",
        "Publishing an event",
        "Writing a log"
      ],
      "correct": 0,
      "explanation": "Sync."
    },
    {
      "section": "Synchronous, asynchronous and event-driven",
      "question": "What is asynchronous communication?",
      "options": [
        "Waiting for a reply",
        "A database join",
        "A UI click",
        "Sending a message and carrying on, often via a message queue"
      ],
      "correct": 3,
      "explanation": "Async."
    },
    {
      "section": "Synchronous, asynchronous and event-driven",
      "question": "What is event-driven integration?",
      "options": [
        "Services call each other directly always",
        "No communication",
        "Services publish events, such as 'order placed', that others react to",
        "Manual emails"
      ],
      "correct": 2,
      "explanation": "Events."
    },
    {
      "section": "Synchronous, asynchronous and event-driven",
      "question": "What is a webhook?",
      "options": [
        "A database trigger only",
        "A UI component",
        "A test runner",
        "An HTTP callback a provider sends to notify you of an event"
      ],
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
      "options": [
        "Delete old clients",
        "Skip testing",
        "Change an API without breaking existing clients",
        "Remove documentation"
      ],
      "correct": 2,
      "explanation": "Versioning."
    },
    {
      "section": "Versioning and contract testing",
      "question": "What is backward compatibility?",
      "options": [
        "Old versions are deleted",
        "New clients only",
        "New versions still accept what old clients send",
        "No changes allowed"
      ],
      "correct": 2,
      "explanation": "Compatibility."
    },
    {
      "section": "Versioning and contract testing",
      "question": "What does contract testing check?",
      "options": [
        "That a provider still meets what each consumer expects",
        "The UI layout",
        "Server CPU",
        "Spelling"
      ],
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
      "options": [
        "Remove it silently",
        "Delete the clients",
        "Release it as a new version and keep the old one for existing clients",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Breaking change."
    },
    {
      "section": "Resilience patterns",
      "question": "Why use timeouts?",
      "options": [
        "To slow requests",
        "To retry forever",
        "To skip errors",
        "Never wait forever for a response"
      ],
      "correct": 3,
      "explanation": "Timeouts."
    },
    {
      "section": "Resilience patterns",
      "question": "What are retries for?",
      "options": [
        "Trying again after a temporary failure, with increasing delays",
        "Repeating forever instantly",
        "Duplicating payments",
        "Skipping errors"
      ],
      "correct": 0,
      "explanation": "Retries."
    },
    {
      "section": "Resilience patterns",
      "question": "What does a circuit breaker do?",
      "options": [
        "Turns off the server",
        "Deletes data",
        "Retries forever",
        "Stops calling a failing service for a while so it can recover"
      ],
      "correct": 3,
      "explanation": "Circuit breaker."
    },
    {
      "section": "Resilience patterns",
      "question": "What does idempotency make safe?",
      "options": [
        "Repeated requests, so retries don't duplicate effects",
        "Deleting data",
        "Skipping tests",
        "Unlimited traffic"
      ],
      "correct": 0,
      "explanation": "Idempotency."
    },
    {
      "section": "Resilience patterns",
      "question": "Why increase the delay between retries?",
      "options": [
        "To finish faster",
        "It's random",
        "To duplicate work",
        "To avoid overwhelming a struggling service"
      ],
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
      "options": [
        "Timeouts, retries, circuit breakers and idempotency",
        "Logs, metrics, traces, alerts",
        "Unit, integration, system, UAT",
        "Blue, green, canary, big bang"
      ],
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
      "options": [
        "Tracks metrics and raises alerts",
        "Writes documentation",
        "Designs UIs",
        "Merges code"
      ],
      "correct": 0,
      "explanation": "Monitoring."
    },
    {
      "section": "Observability and security",
      "question": "What does distributed tracing do?",
      "options": [
        "Compresses logs",
        "Encrypts data",
        "Follows one request across services",
        "Writes tests"
      ],
      "correct": 2,
      "explanation": "Tracing."
    },
    {
      "section": "Observability and security",
      "question": "What does integration security cover?",
      "options": [
        "Authenticating callers, encrypting traffic and validating every input",
        "Choosing colours",
        "Writing READMEs",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Security."
    },
    {
      "section": "Observability and security",
      "question": "Should a webhook receiver trust any request that arrives?",
      "options": [
        "Yes",
        "Only on weekends",
        "No, it should verify the caller and validate input",
        "Only small ones"
      ],
      "correct": 2,
      "explanation": "Verify."
    },
    {
      "section": "Practical: a resilient integration",
      "question": "What must the resilient integration avoid?",
      "options": [
        "Using timeouts",
        "Corrupting data or duplicating transactions when services fail",
        "Logging",
        "Retries"
      ],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Practical: a resilient integration",
      "question": "Which techniques does the practical use?",
      "options": [
        "Only bigger servers",
        "Only a README",
        "None",
        "Timeouts, retries, idempotency and clear logging"
      ],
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
      "options": [
        "All bugs",
        "Deployments",
        "Breaking that consumer in production",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Early warning."
    },
    {
      "section": "Resilience patterns",
      "question": "Why combine retries with circuit breakers?",
      "options": [
        "Retries handle brief blips; breakers stop hammering a service that's really down",
        "They do the same thing",
        "To slow everything",
        "They conflict"
      ],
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
      "options": [
        "A second order",
        "An error always",
        "Nothing",
        "The original order, without creating a new one"
      ],
      "correct": 3,
      "explanation": "Idempotent."
    },
    {
      "section": "Versioning and contract testing",
      "question": "Why keep old API versions running for a while?",
      "options": [
        "Existing clients need time to move to the new version",
        "It's required by HTTP",
        "To confuse clients",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Migration."
    },
    {
      "section": "Practical: a resilient integration",
      "question": "In the practical, a downstream service fails mid-request. What must remain true?",
      "options": [
        "The app crashes",
        "Data is lost",
        "Nothing",
        "Data isn't corrupted and nothing is duplicated"
      ],
      "correct": 3,
      "explanation": "Integrity."
    },
    {
      "section": "Observability and security",
      "question": "Name the three observability practices in the lesson.",
      "options": [
        "Logging, monitoring and distributed tracing",
        "Timeouts, retries, breakers",
        "Unit, system, UAT",
        "Docs, ADRs, notes"
      ],
      "correct": 0,
      "explanation": "Observability."
    }
  ]
};
