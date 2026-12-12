import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "delivery-guarantees-persistence-and-ordering",
  "idPrefix": "msg.delivery",
  "questions": [
    {
      "section": "Message delivery guarantees",
      "question": "What does at-most-once delivery mean?",
      "options": [
        "A message may be delivered more than once",
        "A message is always delivered exactly once",
        "Messages are never delivered",
        "A message is delivered zero or one time"
      ],
      "correct": 3,
      "explanation": "Zero or one."
    },
    {
      "section": "Message delivery guarantees",
      "question": "What is the main concern with at-most-once delivery?",
      "options": [
        "Possible message loss",
        "Duplicate processing",
        "Too much ordering",
        "Slow persistence"
      ],
      "correct": 0,
      "explanation": "May be lost."
    },
    {
      "section": "Message delivery guarantees",
      "question": "What does at-least-once delivery mean?",
      "options": [
        "Messages can never be duplicated",
        "A message may be delivered more than once",
        "Messages are always deleted immediately",
        "Messages are never persisted"
      ],
      "correct": 1,
      "explanation": "Course quiz answer."
    },
    {
      "section": "Message delivery guarantees",
      "question": "What is the main concern with at-least-once delivery?",
      "options": [
        "Message loss",
        "Ordering across partitions",
        "Expiration",
        "Duplicate processing"
      ],
      "correct": 3,
      "explanation": "Duplicates."
    },
    {
      "section": "Message delivery guarantees",
      "question": "What does exactly-once mean in the course's table?",
      "options": ["Duplicate effects are prevented, within limits", "Messages are never stored on the broker", "Every consumer receives its own copy", "Messages are delivered zero or one time"],
      "correct": 0,
      "explanation": "Within defined guarantees."
    },
    {
      "section": "Message delivery guarantees",
      "question": "What is the main concern with exactly-once?",
      "options": ["It needs correct config and app design", "It loses messages under heavy load", "It always duplicates every message", "It's impossible to configure at all"],
      "correct": 0,
      "explanation": "Needs care."
    },
    {
      "section": "Message delivery guarantees",
      "question": "Losing an occasional sensor reading is acceptable. Which delivery model could fit?",
      "options": [
        "Exactly-once only",
        "At-most-once",
        "At-least-once only",
        "None"
      ],
      "correct": 1,
      "explanation": "Loss is tolerable."
    },
    {
      "section": "Message delivery guarantees",
      "question": "A message must never be lost, and duplicates can be handled. Which model fits?",
      "options": [
        "At-most-once",
        "No delivery guarantee",
        "Fire and forget",
        "At-least-once"
      ],
      "correct": 3,
      "explanation": "No loss, possible duplicates."
    },
    {
      "section": "Message delivery guarantees",
      "question": "Which delivery model can result in a customer being charged twice if the consumer isn't careful?",
      "options": [
        "At-most-once",
        "None",
        "Persistence",
        "At-least-once"
      ],
      "correct": 3,
      "explanation": "Duplicate payment processing."
    },
    {
      "section": "Message delivery guarantees",
      "question": "Which delivery model can result in an order silently disappearing?",
      "options": [
        "At-least-once",
        "At-most-once",
        "Exactly-once",
        "Persistent at-least-once"
      ],
      "correct": 1,
      "explanation": "Loss risk."
    },
    {
      "section": "Message delivery guarantees",
      "question": "Rank by risk of duplicates, lowest first: at-least-once, at-most-once.",
      "options": ["Both carry the same risk of duplicates", "At-most-once duplicates more often", "Neither can ever produce duplicates", "At-most-once: none; at-least-once: maybe"],
      "correct": 3,
      "explanation": "Comparison."
    },
    {
      "section": "Exactly-once is not automatic",
      "question": "Are exactly-once delivery and exactly-once business processing automatically the same?",
      "options": [
        "Yes, always",
        "Only in MSMQ",
        "Only with JSON",
        "No"
      ],
      "correct": 3,
      "explanation": "Course warning."
    },
    {
      "section": "Exactly-once is not automatic",
      "question": "What should applications use when duplicate processing could cause financial problems?",
      "options": [
        "More consumers",
        "Bigger queues",
        "Idempotency controls",
        "Shorter messages"
      ],
      "correct": 2,
      "explanation": "Idempotency."
    },
    {
      "section": "Exactly-once is not automatic",
      "question": "What is an idempotent consumer?",
      "options": ["One that skips messages it has seen before", "Same result whether it runs once or several times", "One that deletes duplicates from the broker", "One that only reads the message headers"],
      "correct": 1,
      "explanation": "Idempotency."
    },
    {
      "section": "Exactly-once is not automatic",
      "question": "How can a consumer become idempotent?",
      "options": ["Record processed IDs and ignore repeats", "Process every message twice to be safe", "Turn off acknowledgements entirely", "Increase the number of retries"],
      "correct": 0,
      "explanation": "Track processed IDs."
    },
    {
      "section": "Exactly-once is not automatic",
      "question": "The same payment message arrives twice. An idempotent consumer will:",
      "options": ["Charge the customer twice", "Crash on the second copy", "Charge once; ignore the repeat", "Delete the payments queue"],
      "correct": 2,
      "explanation": "Same result."
    },
    {
      "section": "Exactly-once is not automatic",
      "question": "Which business operation most needs idempotency?",
      "options": [
        "Displaying a welcome banner",
        "Logging a page view count roughly",
        "Charging a card",
        "Refreshing a cache"
      ],
      "correct": 2,
      "explanation": "Financial impact."
    },
    {
      "section": "Exactly-once is not automatic",
      "question": "Why might exactly-once settings in a broker still not prevent a duplicate email to a customer?",
      "options": ["Work outside the broker's guarantee can still run twice", "Emails can't be duplicated by any system", "The broker sends the email itself, exactly once", "Exactly-once mode deletes duplicate emails"],
      "correct": 0,
      "explanation": "Guarantees have boundaries."
    },
    {
      "section": "Message persistence",
      "question": "What does persistent messaging allow?",
      "options": ["Messages to be processed faster", "Messages to skip the broker", "Messages to survive some interruptions", "Messages to be encrypted at rest"],
      "correct": 2,
      "explanation": "Persistence."
    },
    {
      "section": "Message persistence",
      "question": "A payment app sends a message while the processing app is offline. With persistence, what happens?",
      "options": ["The message is lost while it's down", "The payment app crashes on send", "The message goes to every consumer", "It's kept until the app processes it"],
      "correct": 3,
      "explanation": "Course example."
    },
    {
      "section": "Message persistence",
      "question": "What decides how long a persistent message is kept?",
      "options": ["The consumer's processing speed", "Persistence and retention config", "The payload size, and nothing else", "The day of the week it was sent"],
      "correct": 1,
      "explanation": "Configuration."
    },
    {
      "section": "Message persistence",
      "question": "The broker restarts. Which messages are most likely to survive?",
      "options": [
        "Persistent messages",
        "Non-persistent messages",
        "None ever",
        "Only the first message"
      ],
      "correct": 0,
      "explanation": "Survive interruptions."
    },
    {
      "section": "Message persistence",
      "question": "Is persistence guaranteed for every interruption?",
      "options": ["Yes — any disaster at all", "Only on Linux brokers", "No — some, depending on config", "Only for small messages"],
      "correct": 2,
      "explanation": "Certain interruptions."
    },
    {
      "section": "Message persistence",
      "question": "Why is persistence important for financial transactions?",
      "options": ["It makes them process faster", "It's only cosmetic for audits", "It encrypts the card numbers", "Losing one could hurt the business"],
      "correct": 3,
      "explanation": "No loss."
    },
    {
      "section": "Message ordering",
      "question": "What does message ordering determine?",
      "options": ["The size of each message", "Which broker is used", "The sequence of processing", "The payload format"],
      "correct": 2,
      "explanation": "Ordering."
    },
    {
      "section": "Message ordering",
      "question": "In the course's sequence, what should happen first?",
      "options": [
        "The customer pays",
        "The warehouse dispatches",
        "The warehouse receives the order",
        "The customer creates an order"
      ],
      "correct": 3,
      "explanation": "Create comes first."
    },
    {
      "section": "Message ordering",
      "question": "What could go wrong if the payment event is processed before the order is created?",
      "options": [
        "Nothing",
        "The business process could fail",
        "The order is created twice",
        "The payment gets faster"
      ],
      "correct": 1,
      "explanation": "Out-of-order failure."
    },
    {
      "section": "Message ordering",
      "question": "What is the correct order of the course's business sequence?",
      "options": ["Pay, create, dispatch, receive", "Dispatch, receive, pay, create", "Create, pay, receive, dispatch", "Receive, create, pay, dispatch"],
      "correct": 2,
      "explanation": "Sequence."
    },
    {
      "section": "Message ordering",
      "question": "Do all messaging technologies provide the same ordering guarantees?",
      "options": [
        "Yes, all identical",
        "None provide any ordering",
        "Only MSMQ orders messages",
        "No, they differ"
      ],
      "correct": 3,
      "explanation": "Different guarantees."
    },
    {
      "section": "Message ordering",
      "question": "Where is Kafka ordering guaranteed?",
      "options": [
        "Across the whole multi-partition topic",
        "Across all topics",
        "Nowhere",
        "Within a partition"
      ],
      "correct": 3,
      "explanation": "Partition-level ordering."
    },
    {
      "section": "Message ordering",
      "question": "A Kafka topic has 3 partitions. Are events across all 3 partitions guaranteed to be read in global order?",
      "options": [
        "Yes",
        "Only on Sundays",
        "Only with one consumer group",
        "No"
      ],
      "correct": 3,
      "explanation": "Only within each partition."
    },
    {
      "section": "Message ordering",
      "question": "Which events most need strict ordering?",
      "options": ["Unrelated page views across sites", "Independent log lines from different apps", "Same-order events: created, paid, dispatched", "Random metrics from several hosts"],
      "correct": 2,
      "explanation": "Same entity."
    },
    {
      "section": "Message ordering",
      "question": "The warehouse dispatches before it 'receives' the order. What property was violated?",
      "options": [
        "Message ordering",
        "Persistence",
        "Decoupling",
        "Serialization"
      ],
      "correct": 0,
      "explanation": "Order of events."
    },
    {
      "section": "Practical exercise: order processing",
      "question": "In the exercise, how many orders does the shop generate?",
      "options": [
        "100",
        "10",
        "1,000",
        "5"
      ],
      "correct": 0,
      "explanation": "100 orders."
    },
    {
      "section": "Practical exercise: order processing",
      "question": "In the exercise, how long is the inventory service unavailable?",
      "options": [
        "10 seconds",
        "10 hours",
        "10 days",
        "10 minutes"
      ],
      "correct": 3,
      "explanation": "10 minutes."
    },
    {
      "section": "Practical exercise: order processing",
      "question": "What is the goal of the order-processing exercise?",
      "options": ["Picking a broker based on raw speed", "Decoupling, persistence, async and retries", "Designing the order database schema", "Tuning the web server for checkout"],
      "correct": 1,
      "explanation": "Expected outcome."
    },
    {
      "section": "Exercise model answer",
      "question": "With synchronous calls, what happens to orders while inventory is down?",
      "options": [
        "They're stored automatically",
        "They're processed twice",
        "They fail or wait",
        "Nothing changes"
      ],
      "correct": 2,
      "explanation": "Model answer."
    },
    {
      "section": "Exercise model answer",
      "question": "With a queue, where are the 100 order messages kept while inventory is down?",
      "options": ["Persistently, on the queue or topic", "In the customer's browser storage", "On the customer's phone", "Nowhere — they're dropped"],
      "correct": 0,
      "explanation": "Model answer."
    },
    {
      "section": "Exercise model answer",
      "question": "With a queue, can the order application keep accepting orders during the outage?",
      "options": [
        "No",
        "Only one order",
        "Yes",
        "Only after a restart"
      ],
      "correct": 2,
      "explanation": "Decoupled."
    },
    {
      "section": "Exercise model answer",
      "question": "What happens when inventory comes back after the outage?",
      "options": ["It works through the stored backlog", "It loses everything sent during the outage", "It only processes orders placed after restart", "It needs every order to be resent manually"],
      "correct": 0,
      "explanation": "Process backlog."
    },
    {
      "section": "Exercise model answer",
      "question": "What should happen to an order message that fails again and again?",
      "options": ["Retry forever until it eventually succeeds", "Delete it silently so others can proceed", "Send it to every consumer to try", "Retry a few times, then dead-letter it"],
      "correct": 3,
      "explanation": "Model answer."
    },
    {
      "section": "Exercise model answer",
      "question": "Why limit retries for a repeatedly failing order?",
      "options": ["Retries are free, so it doesn't matter", "It speeds up the rest of the queue", "Unlimited retries can cause loops", "Brokers allow exactly one retry"],
      "correct": 2,
      "explanation": "Avoid loops."
    },
    {
      "section": "Why should you know this?",
      "question": "Which message type makes delivery guarantees matter most according to the lesson?",
      "options": [
        "Weather updates",
        "Page themes",
        "Money (payments)",
        "Log colours"
      ],
      "correct": 2,
      "explanation": "Financial impact."
    },
    {
      "section": "Why should you know this?",
      "question": "Which use case shows persistence in the lesson?",
      "options": ["A customer changes their password", "A topic gets renamed", "An app is offline overnight; messages wait", "A consumer group is added"],
      "correct": 2,
      "explanation": "Use case 2."
    },
    {
      "section": "Message delivery guarantees",
      "question": "A consumer crashes after processing a message but before acknowledging it. Under at-least-once, what happens?",
      "options": [
        "It's lost forever",
        "It's delivered to every consumer",
        "The message may be delivered again",
        "The broker deletes the queue"
      ],
      "correct": 2,
      "explanation": "Redelivery leads to duplicates."
    },
    {
      "section": "Exactly-once is not automatic",
      "question": "Which field in the course's example payload would an idempotency check most naturally use?",
      "options": ["currency code", "orderId (or messageId)", "timestamp field", "customerName field"],
      "correct": 1,
      "explanation": "Unique key."
    },
    {
      "section": "Message persistence",
      "question": "Persistence mainly protects against which risk?",
      "options": ["Losing messages in outages", "Duplicate processing", "Wrong ordering", "Slow consumers"],
      "correct": 0,
      "explanation": "Loss protection."
    },
    {
      "section": "Message ordering",
      "question": "To keep one customer's events in order in Kafka, what helps?",
      "options": ["Use many topics, one per event", "Turn off persistence", "Add more consumer groups", "Same partition, e.g. same key"],
      "correct": 3,
      "explanation": "Same partition."
    },
    {
      "section": "Message delivery guarantees",
      "question": "Which pairing is correct?",
      "options": [
        "At-least-once — loss; at-most-once — duplicates",
        "Both — loss",
        "Both — nothing",
        "At-least-once — duplicates; at-most-once — loss"
      ],
      "correct": 3,
      "explanation": "Concerns."
    },
    {
      "section": "Exercise model answer",
      "question": "Which concepts does the queue-based answer to the exercise demonstrate?",
      "options": ["Encryption and message compression", "Decoupling, persistence, async, retries", "Caching and content delivery networks", "Database sharding and indexing"],
      "correct": 1,
      "explanation": "Learning outcome."
    }
  ]
};
