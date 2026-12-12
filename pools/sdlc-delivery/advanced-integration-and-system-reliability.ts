import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "sdlc-delivery",
  "topicSlug": "advanced-integration-and-system-reliability",
  "idPrefix": "sdlc.reliability",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"The provider sent the same payment event twice. What does this log show was missing?","options":["Idempotency in the webhook handler","A timeout on the outbound call","A circuit breaker on the provider","Distributed tracing across services"],"correct":0,"explanation":"The same event id was processed twice; idempotency makes a repeated message safe, so the second delivery would not charge again.","code":"10:02:01 POST /webhooks/payment  event=evt_88  charge £40  OK\n10:02:03 POST /webhooks/payment  event=evt_88  charge £40  OK\n10:02:03 customer 512 charged twice for order 9031\n10:05:40 customer 512 raises a complaint\n10:06:00 support refunds £40 by hand"},
    {"section":"Why should you know this?","question":"The stock service became slow and now the whole shop hangs. Which pattern from the lesson's use cases would have contained it?","options":["More retries against stock-service","A new API version for stock-service","A circuit breaker on calls to stock-service","Sending stock-service events twice"],"correct":2,"explanation":"Use case 2: a circuit breaker stops calling the slow service so it cannot drag the whole app down; extra retries would only add load.","code":"stock-service   p99 latency 30s   (slow since 09:10)\ncheckout-api    p99 latency 30s   threads busy 200/200\nsearch-api      p99 latency 31s   waiting on checkout-api\nhome-page       requests timing out\nstatus          whole shop unavailable"},
    {"section":"Why should you know this?","question":"Which of these is NOT one of the lesson's three reliability use cases?","options":["Idempotency stops a repeated payment webhook double-charging","Load testing proves the shop copes with peak sales traffic","A circuit breaker stops a slow service taking the app down","Distributed tracing shows which service made a request slow"],"correct":1,"explanation":"The three use cases are idempotency for a duplicate webhook, a circuit breaker for a slow service and tracing for a slow request."},
    {"section":"Why should you know this?","question":"Reading this trace, which service made the request slow?","options":["order-service","api-gateway","auth-service","pricing-service"],"correct":3,"explanation":"Distributed tracing follows the request across services; pricing-service accounts for almost all of the 2,480 ms.","code":"trace 7f3a  GET /orders/42         total 2,480 ms\n  api-gateway      own time           12 ms\n  order-service    own time           40 ms\n  pricing-service  own time        2,390 ms\n  auth-service     own time           25 ms"},
    {"section":"Monoliths and distributed systems","question":"Which statement about Shop v1 and Shop v2 is true?","options":["v2 is simpler to build and deploy than the single v1 app","v1 lets each team release its own part without the others","v2 deploys services independently but must handle network failures","v1 cannot fail at all because it is deployed as one unit"],"correct":2,"explanation":"Distributed services can be deployed independently, but communicating over the network adds network failures and complexity.","code":"Shop v1: one app (catalogue, basket, payments), one deploy\nShop v2: catalogue-svc, basket-svc, payments-svc\n         each deployed separately, talking over HTTP\nRelease v2: payments-svc deployed on its own at 14:00\nIncident v2: basket-svc cannot reach payments-svc (network)"},
    {"section":"Monoliths and distributed systems","question":"Which statement about monoliths and distributed systems is FALSE?","options":["Splitting an app into services removes network failures","A monolith runs as one application","Distributed services communicate over the network","Distributed services can be deployed independently"],"correct":0,"explanation":"Splitting into services adds network failures and complexity; it does not remove them."},
    {"section":"Monoliths and distributed systems","question":"Based on the lesson's trade-offs, what is the best feedback on this proposal?","options":["Six services would remove the network complexity here","More services make every test simpler to write here","Distributed systems are always more reliable, so approve","A monolith is simpler to build and deploy for this case"],"correct":3,"explanation":"A monolith is simpler to build and deploy; the benefits of independent scaling and deploys don't apply to a small, steady app shipped by one team.","code":"Team:      3 developers\nApp:       internal holiday booker, about 40 users\nLoad:      steady, no spikes expected\nReleases:  whole team ships together monthly\nProposal:  6 services, a message queue, separate deploys"},
    {"section":"Monoliths and distributed systems","question":"Why does a distributed architecture bring failures that a monolith largely avoids?","options":["Its services must all be written in the same language","Its services communicate with each other over the network","Its services can only be deployed together once a year","Its services are not allowed to use their own databases"],"correct":1,"explanation":"In a distributed architecture the parts talk over the network, which adds network failures and complexity."},
    {"section":"Monoliths and distributed systems","question":"Which benefit of a distributed architecture addresses this problem?","options":["Scaling services independently of each other","Avoiding network calls between the modules","Deploying everything together as one unit","Removing the need for monitoring and alerts"],"correct":0,"explanation":"A distributed architecture lets teams scale and deploy services independently, so search can scale without copying reports.","code":"search module:   50x traffic on sale days\nreports module:  runs once a night\ntoday (monolith): whole app scaled 50x on sale days\ncost:            reports module copied 50 times, idle\nask:             scale search only"},
    {"section":"Synchronous, asynchronous and event-driven","question":"In this flow, how do email-service and stock-service learn about the order?","options":["order-service calls each over HTTP and waits","The user's browser calls both of them directly","They react to the published OrderPlaced event","They read the order from the user's confirmation"],"correct":2,"explanation":"This is event-driven integration: order-service publishes an event and other services react to it.","code":"1. User clicks \"Place order\"\n2. order-service saves the order (user waits)\n3. order-service publishes event OrderPlaced\n4. User sees \"Order confirmed\"\n5. email-service reacts: sends a receipt\n6. stock-service reacts: reserves the items"},
    {"section":"Synchronous, asynchronous and event-driven","question":"Why does the receipt step add only 2 ms to this response?","options":["It is synchronous, but the email server always replies quickly","It is asynchronous: the message is queued and checkout carries on","The receipt is sent before fraud-check is called, in parallel","It is a webhook, and webhooks always return in a few ms"],"correct":1,"explanation":"Asynchronous communication sends a message (here via a queue) and carries on without waiting for the work to be done.","code":"POST /checkout\n  call fraud-check  (HTTP, wait for reply)  180 ms\n  call payment      (HTTP, wait for reply)  420 ms\n  put \"send-receipt\" message on queue         2 ms\n  respond 200 to the user"},
    {"section":"Synchronous, asynchronous and event-driven","question":"What happens to receipts #1 and #2?","options":["They are lost because no service was listening at the time","Checkout failed both orders because email-service was down","They are discarded because the queue only keeps new messages","They wait in the queue and are sent once email-service is back"],"correct":3,"explanation":"With asynchronous messaging the sender carries on and the message waits in the queue until the receiver processes it.","code":"10:00  email-service DOWN\n10:00  checkout: queued \"send-receipt\" #1\n10:03  checkout: queued \"send-receipt\" #2\n10:05  email-service UP\n10:05  email-service: reading messages from queue"},
    {"section":"Synchronous, asynchronous and event-driven","question":"What is being configured here?","options":["A synchronous call your app makes to poll for refunds","A message queue running inside your own application","A webhook: the provider calls your URL when the event happens","A contract test between your app and the provider"],"correct":2,"explanation":"A webhook is an HTTP callback that a provider sends to notify you of an event.","code":"Provider settings: Notifications\n  Event:       refund.completed\n  Delivery:    HTTP POST\n  Target URL:  https://shop.example.com/hooks/refunds\n  Retries:     yes, on non-2xx responses"},
    {"section":"Synchronous, asynchronous and event-driven","question":"Which pairing of style and example matches the lesson?","options":["Synchronous: an HTTP call that waits for a response","Asynchronous: an HTTP call that waits for a reply","Event-driven: one service calling another directly","Webhook: a message your app reads from its own queue"],"correct":0,"explanation":"Synchronous communication waits for a response, such as an HTTP call; async sends and carries on, events are published for others to react to."},
    {"section":"Synchronous, asynchronous and event-driven","question":"Which statement is FALSE?","options":["An asynchronous sender does not wait for the receiver","Event publishers let other services react to the event","Webhooks are HTTP callbacks sent by a provider","A synchronous call keeps working while the callee is down"],"correct":3,"explanation":"A synchronous call waits for a response, so if the callee is down the caller gets no answer."},
    {"section":"Versioning and contract testing","question":"v2 replaces v1 at the same URL. What happens to the old mobile app?","options":["Nothing: v2 only adds a new field alongside \"name\"","It breaks: it reads \"name\", which v2 no longer returns","It shows fullName instead, since the value is the same","Only the phone number stops showing in the old app"],"correct":1,"explanation":"Renaming a field is a breaking change; versioning exists so old clients keep working while they move to the new API.","code":"v1  GET /customers/7\n    { \"id\": 7, \"name\": \"Ana\", \"phone\": \"0712 345\" }\nv2  GET /customers/7\n    { \"id\": 7, \"fullName\": \"Ana\", \"phone\": \"0712 345\" }\nold mobile app displays: response.name"},
    {"section":"Versioning and contract testing","question":"What will the contract test report for provider build #311?","options":["Fail: total is a string, not the number web-app expects","Pass: every field web-app expects is present in the body","Fail: status should be a number, not a string like PAID","Pass: contract tests only compare the HTTP status code"],"correct":0,"explanation":"Contract testing checks the provider still meets what each consumer expects; \"19.99\" is a string, but the consumer expects a number.","code":"Contract: web-app (consumer) -> orders-api (provider)\n  Request:  GET /orders/42\n  Expect:   status 200\n            body.total   number\n            body.status  string\nProvider build #311 returns: 200 { \"total\": \"19.99\", \"status\": \"PAID\" }"},
    {"section":"Versioning and contract testing","question":"Which API change is backward compatible for existing clients?","options":["Making a previously optional field required","Renaming a field that clients already send","Accepting a new optional field in the request","Removing an endpoint that clients still call"],"correct":2,"explanation":"Backward compatibility means the new version still accepts what old clients send; an optional extra field does that, the others break old requests."},
    {"section":"Versioning and contract testing","question":"The team plans to put these rules on the existing endpoint. Is that backward compatible for the old client?","options":["Yes: the old client still sends valid JSON in the body","No: the new rules reject what the old client sends","Yes: changing validation never affects existing clients","No: only adding a new endpoint can break old clients"],"correct":1,"explanation":"Backward compatibility means new versions still accept what old clients send; requiring guests rejects the old request.","code":"POST /bookings  (proposed rules)\n  roomId   required\n  date     required\n  guests   required   (was optional before)\nold client sends: { \"roomId\": 4, \"date\": \"2026-05-01\" }"},
    {"section":"Versioning and contract testing","question":"In contract testing, whose expectations is the provider checked against?","options":["The provider's own database administrators","The end users signing off during UAT","The cloud vendor hosting the provider","Each consumer that calls the provider"],"correct":3,"explanation":"Contract testing (for example with Pact) checks that a provider still meets what each consumer expects."},
    {"section":"Versioning and contract testing","question":"What does this evidence suggest about switching off /v1 today?","options":["Switch off /v1: most consumers already pass","Delete the Pact tests: they are blocking release","Keep /v1 running: billing still depends on it","Switch off /v1 but email billing about it first"],"correct":2,"explanation":"Old versions stay up so clients have time to move; the failing contract shows billing would break if /v1 were removed.","code":"orders-api release plan\n  /v1/orders  running (3 consumers use it)\n  /v2/orders  added: renames \"qty\" to \"quantity\"\n  Pact v2:    web-app PASS  mobile-app PASS  billing FAIL\n  billing still calls /v1 only\nProposed: switch off /v1/orders today"},
    {"section":"Resilience patterns","question":"What is the biggest risk in this config for a \"take payment\" call?","options":["A retried request could charge the customer twice","A call could wait forever for the provider to reply","Retries are sent instantly with no delay between them","A temporary failure is never retried by the client"],"correct":0,"explanation":"Timeouts and growing delays are set, but without idempotency a retry after a timeout can repeat the charge.","code":"payments-client:\n  timeout: 2s\n  retries: 3\n  backoff: 1s, 2s, 4s\n  retry_on: timeout, 503\n  idempotency_key: none"},
    {"section":"Resilience patterns","question":"Which part of the lesson's retry advice does this log ignore?","options":["Using a shorter timeout on each call","Allowing more retries per request","Calling stock-svc synchronously","Increasing the delay between retries"],"correct":3,"explanation":"Retries should come after increasing delays; instant retries swamp a service that is already failing.","code":"10:00:00.000  call stock-svc  -> 503\n10:00:00.001  retry 1         -> 503\n10:00:00.002  retry 2         -> 503\n10:00:00.003  retry 3         -> 503\n... 4,000 more retries within the same second"},
    {"section":"Resilience patterns","question":"What happens to the call checkout makes at 10:00:10?","options":["It is sent and waits until the timeout before failing","It is not sent, because the open breaker stops calls for a while","It is retried five times with growing delays","It is held and sent automatically at 10:00:36"],"correct":1,"explanation":"A circuit breaker stops calling a failing service for a while so it can recover; while open, calls are not sent.","code":"breaker on stock-svc: opens after 5 failures, stays open 30s\n10:00:01-05  5 calls to stock-svc fail\n10:00:06     breaker OPEN\n10:00:10     checkout calls stock-svc\n10:00:36     breaker allows calls again"},
    {"section":"Resilience patterns","question":"The client times out and resends the same request with the same key. What happens?","options":["The stored result is returned and the card is not charged again","The card is charged a second time, as the request is new","The request is rejected with an error and must be rebuilt","The first charge is refunded and a new charge is taken"],"correct":0,"explanation":"Idempotency makes repeated requests safe: the same key returns the original result instead of repeating the effect.","code":"on POST /payments with key K:\n  if a result is stored for K then\n    reply with the stored result\n  charge the card\n  store the result under K\n  reply with the result"},
    {"section":"Resilience patterns","question":"Which combination best protects a payment call to a flaky provider?","options":["Unlimited instant retries and no timeout on the call","A single call with no timeout and no retries at all","A timeout, retries with backoff and an idempotency key","Retries with backoff but no idempotency key on calls"],"correct":2,"explanation":"Timeouts stop endless waits, backoff retries cover blips, and idempotency stops a retry duplicating the payment."},
    {"section":"Resilience patterns","question":"Which statement about the resilience patterns is FALSE?","options":["A timeout stops a call waiting forever","Idempotency makes each retry happen sooner","Retries should wait longer each time","A circuit breaker gives a service time to recover"],"correct":1,"explanation":"Idempotency makes repeated requests safe so retries don't duplicate effects; it says nothing about timing."},
    {"section":"Resilience patterns","question":"Which change addresses the root problem in this incident?","options":["Add instant retries with no delay between","Add more report workers to the pool","Remove logging from the report workers","Set a timeout so calls never wait forever"],"correct":3,"explanation":"Without a timeout each call waits forever on the hung service; a timeout frees the worker.","code":"report-service -> warehouse-api\n  timeout:  none\n  retries:  0\n09:12  warehouse-api stops responding (hangs)\n09:40  all 50 report workers stuck \"waiting for reply\""},
    {"section":"Observability and security","question":"Which practices produced outputs A, B and C, in order?","options":["Monitoring, logging, distributed tracing","Distributed tracing, monitoring, logging","Logging, monitoring, distributed tracing","Logging, distributed tracing, monitoring"],"correct":2,"explanation":"Logging records what happened (A), monitoring tracks metrics and alerts (B), and tracing follows one request across services (C).","code":"A: 2026-03-01 10:02:11 ERROR order 42 payment declined\nB: checkout_error_rate 7% above 5% for 5 min -> page on-call\nC: request 9c1: gateway 10ms > orders 30ms > payments 900ms\nA, B and C were all captured during the same incident\nEach came from a different observability practice"},
    {"section":"Observability and security","question":"Which of the lesson's integration-security controls are missing from this receiver?","options":["All three: caller authentication, encryption, input validation","Only caller authentication; the rest are in place here","Only input validation; the rest are in place here","None: inbound webhooks are trusted callbacks by design"],"correct":0,"explanation":"Integration security covers authenticating callers, encrypting traffic and validating every input; this receiver does none of them.","code":"POST /hooks/payment\n  no signature or token checked on the caller\n  body parsed and trusted as-is\n  amount from the body written to the ledger\n  served over http:// (not https)"},
    {"section":"Observability and security","question":"Which practice was missing here?","options":["Logging of the checkout errors","Distributed tracing of requests","Contract testing of the API","Monitoring metrics with alerts"],"correct":3,"explanation":"Logging recorded the errors, but monitoring (tracking metrics and alerting) was missing, so nobody knew for over two hours.","code":"Monday 09:00-11:30\n  checkout errors climb from 0.2% to 9%\n  no alert fired; nobody was watching any metrics\n11:30  customer email: \"I can't pay\"\nlogs contain every error since 09:05"},
    {"section":"Observability and security","question":"Which of these is part of integration security in the lesson?","options":["Trusting calls that come from inside the network","Validating every input, even from known callers","Turning off logging so attackers learn nothing","Turning off monitoring to make calls faster"],"correct":1,"explanation":"Integration security covers authenticating callers, encrypting traffic and validating every input."},
    {"section":"Observability and security","question":"Following req=ab12 across services, where did its failure start?","options":["In payments, when charging ab12 timed out","In orders, before it called payments","In payments, when it charged cd34 ok","In orders, because cd34 started first"],"correct":0,"explanation":"Following one request id across services (the idea behind distributed tracing) shows ab12 failed after its payment charge timed out.","code":"orders    10:01:02 req=ab12 start checkout\norders    10:01:02 req=cd34 start checkout\npayments  10:01:03 req=cd34 charge ok\npayments  10:01:05 req=ab12 charge TIMEOUT\norders    10:01:05 req=ab12 checkout failed"},
    {"section":"Observability and security","question":"Which security gap remains in this integration?","options":["Callers are not authenticated","Inputs are not validated","Traffic is not encrypted in transit","Logs are not being written"],"correct":2,"explanation":"Callers and inputs are checked, but plain HTTP means traffic is not encrypted, one of the three security controls.","code":"Integration review: stock-feed\n  Caller auth:   API key checked        OK\n  Input checks:  schema validated       OK\n  Transport:     plain HTTP on port 80\n  Data:          supplier prices"},
    {"section":"Practical: a resilient integration","question":"Which practical requirement does the final line show was met?","options":["No timeout was hit on any of the attempts","No duplicated transaction despite the retries","Retries were sent with no delay between them","The circuit breaker opened after one failure"],"correct":1,"explanation":"Reusing the same key made the retries idempotent, so the transfer was recorded once: no duplicated transaction.","code":"attempt 1  POST /transfers key=T-77  -> timeout after 3s\nattempt 2  after 1s, key=T-77        -> 503\nattempt 3  after 2s, key=T-77        -> 201 created\nledger: transfer T-77 recorded 1 time\nlog: 3 attempts, 1 effect"},
    {"section":"Practical: a resilient integration","question":"Why was the customer's £500 transfer recorded twice?","options":["The timeout on the first attempt was set far too long","The retry was sent too quickly after the first attempt","The ledger does not keep a record of each transfer","The retry used a new key, so it looked like a new request"],"correct":3,"explanation":"Idempotency only works if a retry repeats the same request key; a new key makes the bank treat it as a new transfer.","code":"attempt 1  POST /transfers key=a1  -> timeout (bank did process it)\nattempt 2  POST /transfers key=b7  -> 201 created\nledger now shows:\n  transfer a1  £500\n  transfer b7  £500"},
    {"section":"Practical: a resilient integration","question":"In the practical, why log each attempt with its key and outcome?","options":["So retries happen faster after a temporary failure","So idempotency is no longer needed on the API","So failures and retries can be understood afterwards","So timeouts can safely be removed from the calls"],"correct":2,"explanation":"The practical asks for clear logging alongside timeouts, retries and idempotency so you can see what happened."},
    {"section":"Practical: a resilient integration","question":"What could still go wrong in production with this integration?","options":["A retried \"create invoice\" creates duplicate invoices","A call could hang forever waiting for a reply","Retries could hammer the supplier with no delay","A failure would leave no record of what happened"],"correct":0,"explanation":"Only idempotency is missing, so a retry after a timeout can repeat the invoice, duplicating a transaction.","code":"Review: supplier-sync integration\n  [x] timeout on every outbound call\n  [x] retries with growing delays\n  [ ] idempotency on \"create invoice\"\n  [x] structured logs for every attempt"},
    {"section":"Practical: a resilient integration","question":"Which two practical requirements does this run break?","options":["It duplicates the transaction and retries too often","It retries with no delay and sends the event twice","It uses a circuit breaker and a webhook together","It leaves the data inconsistent and has no clear logging"],"correct":3,"explanation":"The practical requires no corrupted data and clear logging; here money left A without reaching B, and nothing was logged.","code":"1. debit account A  £100            OK\n2. call bank-api to credit B        -> timeout\n3. job ends: no retry, no log line\nResult: A is down £100, B is unchanged\nNobody can see why from the logs"},
    {"section":"Practical: a resilient integration","question":"A client retries \"create shipment\" after timeouts. What must the shipment API offer for that to be safe?","options":["A circuit breaker inside the shipment API itself","Idempotency, so a repeated request adds no duplicate","Asynchronous e-mail notices for each new shipment","A brand-new API version for each retried request"],"correct":1,"explanation":"Retries are only safe when repeated requests have no extra effect, which is what idempotency provides."},
  ] as SeedQuestion[]).map(retireAt([1,2,4,16,20,21,28,29,35,38,40,41,44,45,46])),
};
