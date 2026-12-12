import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "introduction-to-messaging-queues",
  "idPrefix": "msg.intro",
  "questions": [
    {
      "section": "What is a messaging queue?",
      "question": "What is the primary purpose of a messaging queue?",
      "options": ["Let apps exchange messages asynchronously", "Store application source code safely", "Replace every database in the company", "Manage network addresses between servers"],
      "correct": 0,
      "explanation": "A queue lets applications exchange information without talking directly at the same time."
    },
    {
      "section": "What is a messaging queue?",
      "question": "Instead of Application A calling Application B directly, what does A do in a messaging design?",
      "options": ["Sends a message for B to pick up when ready", "Holds an open connection until B replies", "Writes the data into B's database directly", "Emails B's administrator about the request"],
      "correct": 0,
      "explanation": "A sends to the messaging system; B retrieves later."
    },
    {
      "section": "What is a messaging queue?",
      "question": "What is the software that sits between applications and manages messaging called?",
      "options": ["A compiler", "Middleware, or a broker", "A load balancer", "A firewall"],
      "correct": 1,
      "explanation": "Middleware / message broker."
    },
    {
      "section": "What is a messaging queue?",
      "question": "Do the sending and receiving applications need to be running at the same moment?",
      "options": ["Yes — both must be up", "No — B can process it later", "Only for small messages", "Only on Windows servers"],
      "correct": 1,
      "explanation": "That's the point of a queue."
    },
    {
      "section": "Example: an online shopping application",
      "question": "In the shopping example, what does the order application publish when a customer orders?",
      "options": [
        "One order message",
        "Five separate HTTP calls",
        "A database backup",
        "A payment receipt only"
      ],
      "correct": 0,
      "explanation": "One message that other systems process."
    },
    {
      "section": "Example: an online shopping application",
      "question": "Which tasks in the shopping example can process the order message independently?",
      "options": ["Only the payment step", "Only the database write", "Payment, inventory, confirmation, warehouse", "None — they run strictly in sequence"],
      "correct": 2,
      "explanation": "Each reacts on its own."
    },
    {
      "section": "Example: an online shopping application",
      "question": "Why is a messaging design helpful when the warehouse system is slow?",
      "options": ["It makes the warehouse faster", "It deletes slow orders", "It stops all processing", "Slow steps don't block others"],
      "correct": 3,
      "explanation": "Independent processing."
    },
    {
      "section": "Why use messaging queues?",
      "question": "Applications do not need direct dependencies on one another. Which advantage is this?",
      "options": [
        "Scalability",
        "Persistence",
        "Ordering",
        "Decoupling"
      ],
      "correct": 3,
      "explanation": "Decoupling."
    },
    {
      "section": "Why use messaging queues?",
      "question": "Messages can be stored while a consumer is unavailable. Which advantage is this?",
      "options": [
        "Reliability",
        "Integration",
        "Decoupling",
        "Latency"
      ],
      "correct": 0,
      "explanation": "Reliability, depending on configuration."
    },
    {
      "section": "Why use messaging queues?",
      "question": "Multiple consumers can share the workload. Which advantage is this?",
      "options": [
        "Resilience",
        "Scalability",
        "Integration",
        "Persistence"
      ],
      "correct": 1,
      "explanation": "Scalability."
    },
    {
      "section": "Why use messaging queues?",
      "question": "Applications don't have to wait for processing to finish. Which advantage is this?",
      "options": ["Loose coupling of apps", "Asynchronous processing", "System integration", "Guaranteed ordering"],
      "correct": 1,
      "explanation": "Asynchronous processing."
    },
    {
      "section": "Why use messaging queues?",
      "question": "A temporary application failure doesn't stop messages being produced. Which advantage is this?",
      "options": [
        "Resilience",
        "Scalability",
        "Integration",
        "Serialization"
      ],
      "correct": 0,
      "explanation": "Resilience."
    },
    {
      "section": "Why use messaging queues?",
      "question": "Different applications and technologies exchange information through one messaging layer. Which advantage is this?",
      "options": [
        "Persistence",
        "Integration",
        "Ordering",
        "Decoupling only"
      ],
      "correct": 1,
      "explanation": "Integration."
    },
    {
      "section": "Why use messaging queues?",
      "question": "Is reliability of stored messages automatic in every setup?",
      "options": ["No — it depends on configuration", "Yes — every broker guarantees it", "Only in Kafka clusters", "Only for small messages"],
      "correct": 0,
      "explanation": "Subject to configuration."
    },
    {
      "section": "Synchronous versus asynchronous communication",
      "question": "Application A sends a request and waits for B to respond. What type of communication is this?",
      "options": [
        "Synchronous",
        "Asynchronous",
        "Publish/subscribe",
        "Batch"
      ],
      "correct": 0,
      "explanation": "Waiting = synchronous."
    },
    {
      "section": "Synchronous versus asynchronous communication",
      "question": "Application A sends a message and continues without waiting. What type of communication is this?",
      "options": [
        "Synchronous",
        "Blocking",
        "Point-in-time",
        "Asynchronous"
      ],
      "correct": 3,
      "explanation": "Not waiting = asynchronous."
    },
    {
      "section": "Synchronous versus asynchronous communication",
      "question": "A customer checks an account balance and the app waits for the banking service. Which kind of communication?",
      "options": [
        "Synchronous",
        "Asynchronous",
        "Publish/subscribe",
        "Dead-letter"
      ],
      "correct": 0,
      "explanation": "The course's synchronous example."
    },
    {
      "section": "Synchronous versus asynchronous communication",
      "question": "An order is placed in a queue and processed later by another application. Which kind of communication?",
      "options": [
        "Synchronous",
        "Asynchronous",
        "Request/response",
        "Blocking"
      ],
      "correct": 1,
      "explanation": "The course's asynchronous example."
    },
    {
      "section": "Synchronous versus asynchronous communication",
      "question": "What is the standard way to make communication asynchronous?",
      "options": [
        "Add more threads",
        "Use a messaging queue",
        "Use a faster network",
        "Call the service twice"
      ],
      "correct": 1,
      "explanation": "Queues decouple timing."
    },
    {
      "section": "Synchronous versus asynchronous communication",
      "question": "The inventory service is down. What happens with a synchronous call to it?",
      "options": [
        "The call is stored automatically",
        "Nothing changes",
        "The caller fails or waits",
        "It retries forever by default"
      ],
      "correct": 2,
      "explanation": "No queue to hold the work."
    },
    {
      "section": "Two fundamental messaging patterns",
      "question": "In point-to-point messaging, how many consumers normally receive a given message?",
      "options": [
        "All subscribers",
        "None",
        "One",
        "Exactly two"
      ],
      "correct": 2,
      "explanation": "One competing consumer gets each message."
    },
    {
      "section": "Two fundamental messaging patterns",
      "question": "In publish/subscribe messaging, who receives a published event?",
      "options": [
        "Every subscriber gets its own copy",
        "Only the first subscriber",
        "Only the producer",
        "Nobody until polled by admin"
      ],
      "correct": 0,
      "explanation": "Each subscriber gets a copy."
    },
    {
      "section": "Two fundamental messaging patterns",
      "question": "Several consumers compete for work in a queue. Which pattern is this?",
      "options": [
        "Publish/subscribe",
        "Request/response",
        "Point-to-point",
        "Broadcast to all"
      ],
      "correct": 2,
      "explanation": "Competing consumers."
    },
    {
      "section": "Two fundamental messaging patterns",
      "question": "Which pattern suits a job that must be done once, such as processing a payment?",
      "options": [
        "Publish/subscribe",
        "Broadcast",
        "Point-to-point",
        "None"
      ],
      "correct": 2,
      "explanation": "One consumer per message."
    },
    {
      "section": "Two fundamental messaging patterns",
      "question": "Which pattern suits several systems reacting to the same 'order created' event?",
      "options": [
        "Publish/subscribe",
        "Point-to-point",
        "Synchronous RPC",
        "File transfer"
      ],
      "correct": 0,
      "explanation": "Many independent subscribers."
    },
    {
      "section": "Two fundamental messaging patterns",
      "question": "In publish/subscribe, do subscribers depend on each other to process an event?",
      "options": [
        "Yes, in a fixed order",
        "No, they process independently",
        "Only the first one processes",
        "They share one copy"
      ],
      "correct": 1,
      "explanation": "Independent processing."
    },
    {
      "section": "Two fundamental messaging patterns",
      "question": "Where does a producer send a message in point-to-point messaging?",
      "options": [
        "To every consumer directly",
        "To a topic with many copies",
        "To a log file",
        "To a queue"
      ],
      "correct": 3,
      "explanation": "Point-to-point uses a queue."
    },
    {
      "section": "Important messaging terminology",
      "question": "What is a producer?",
      "options": [
        "An application that deletes the broker",
        "A monitoring tool",
        "A database table",
        "An application that creates and sends messages"
      ],
      "correct": 3,
      "explanation": "Producer definition."
    },
    {
      "section": "Important messaging terminology",
      "question": "What is a consumer?",
      "options": ["An app that sends messages", "The broker between apps", "An app that receives and processes", "A message header field"],
      "correct": 2,
      "explanation": "Consumer definition."
    },
    {
      "section": "Important messaging terminology",
      "question": "What is a broker?",
      "options": ["A message payload", "A consumer password", "A type of queue", "The managing middleware"],
      "correct": 3,
      "explanation": "Broker definition."
    },
    {
      "section": "Important messaging terminology",
      "question": "What is a queue?",
      "options": [
        "A destination where messages are stored",
        "An application that sends messages",
        "A message header",
        "A retry policy"
      ],
      "correct": 0,
      "explanation": "Queue definition."
    },
    {
      "section": "Important messaging terminology",
      "question": "What is a topic?",
      "options": ["A Windows background service", "A named stream messages go to", "A firewall rule for the broker", "An index on a message table"],
      "correct": 1,
      "explanation": "Topic definition."
    },
    {
      "section": "Important messaging terminology",
      "question": "What is the payload of a message?",
      "options": ["The broker's address", "Its retry count only", "The queue's name", "The actual data it carries"],
      "correct": 3,
      "explanation": "Payload = business data."
    },
    {
      "section": "Important messaging terminology",
      "question": "What is an acknowledgement?",
      "options": ["A new message to all consumers", "Confirmation of receipt or processing", "A notice that the queue was deleted", "The network address of the broker"],
      "correct": 1,
      "explanation": "Acknowledgement definition."
    },
    {
      "section": "Important messaging terminology",
      "question": "What is persistence?",
      "options": ["Sending messages faster to consumers", "Encrypting every message at rest", "Deleting idle consumers automatically", "Keeping messages beyond app activity"],
      "correct": 3,
      "explanation": "Persistence definition."
    },
    {
      "section": "Important messaging terminology",
      "question": "What is a dead-letter queue?",
      "options": ["A queue for urgent messages", "Where undeliverable messages go", "A queue that deletes everything", "A backup of the producer's data"],
      "correct": 1,
      "explanation": "DLQ definition."
    },
    {
      "section": "Important messaging terminology",
      "question": "What is a retry?",
      "options": [
        "Sending a message to all subscribers",
        "An attempt to process a failed message again",
        "Deleting a message",
        "Creating a new queue"
      ],
      "correct": 1,
      "explanation": "Retry definition."
    },
    {
      "section": "Important messaging terminology",
      "question": "An application reads orders from a queue and updates stock. What is it?",
      "options": [
        "A consumer",
        "A producer",
        "A broker",
        "A payload"
      ],
      "correct": 0,
      "explanation": "It receives and processes."
    },
    {
      "section": "Important messaging terminology",
      "question": "The web shop writes ORDER_CREATED messages to a queue. What is the web shop?",
      "options": [
        "A producer",
        "A consumer",
        "A broker",
        "A dead-letter queue"
      ],
      "correct": 0,
      "explanation": "It creates and sends."
    },
    {
      "section": "Important messaging terminology",
      "question": "IBM MQ, MSMQ and Kafka all act as what in a messaging design?",
      "options": ["The broker or messaging middleware", "Producers, and nothing else", "The payloads being sent", "Consumers, and nothing else"],
      "correct": 0,
      "explanation": "They manage messaging."
    },
    {
      "section": "Knowledge check",
      "question": "Which statement best describes asynchronous communication?",
      "options": ["The sender waits for a reply every time", "Both apps must be online together", "Messages are lost if no one is listening", "The sender carries on without waiting"],
      "correct": 3,
      "explanation": "Knowledge check answer."
    },
    {
      "section": "Knowledge check",
      "question": "Which is the key difference between point-to-point and publish/subscribe?",
      "options": ["Point-to-point is only available in Kafka", "Pub/sub never stores any messages", "P2P: one consumer each; pub/sub: every subscriber", "There is no real difference between them"],
      "correct": 2,
      "explanation": "Knowledge check answer."
    },
    {
      "section": "Why should you know this?",
      "question": "Who relies on messaging systems according to this course?",
      "options": ["Mainly video game studios and media", "Mainly small websites and blogs", "Banks, insurers, payments, retail, government", "Nobody — it's been replaced by REST"],
      "correct": 2,
      "explanation": "Enterprise users."
    },
    {
      "section": "Why should you know this?",
      "question": "Why do application support engineers need messaging knowledge?",
      "options": ["To write CSS for dashboards", "To design support portals", "To buy and size servers", "To find where a message went"],
      "correct": 3,
      "explanation": "Troubleshooting."
    },
    {
      "section": "Why should you know this?",
      "question": "A ticket says 'orders are not arriving'. What should you check first instead of guessing?",
      "options": ["The queue, the consumer, and the DLQ", "The application's font settings", "The company's branding guidelines", "The developer's local laptop"],
      "correct": 0,
      "explanation": "Use case 3."
    },
    {
      "section": "Why should you know this?",
      "question": "Inventory is down for 10 minutes but orders keep being accepted. What makes this possible?",
      "options": [
        "Orders wait safely in a queue",
        "Orders are deleted",
        "The website is turned off",
        "Customers retry manually"
      ],
      "correct": 0,
      "explanation": "Use case 2."
    },
    {
      "section": "Synchronous versus asynchronous communication",
      "question": "Which communication style creates a direct dependency on the other service being available?",
      "options": [
        "Synchronous",
        "Asynchronous through a queue",
        "Publish/subscribe",
        "Dead-letter routing"
      ],
      "correct": 0,
      "explanation": "The caller needs an answer now."
    },
    {
      "section": "Two fundamental messaging patterns",
      "question": "A notification service and an analytics service both need every order event. Which pattern?",
      "options": [
        "Point-to-point",
        "Publish/subscribe",
        "A single shared consumer",
        "Synchronous calls"
      ],
      "correct": 1,
      "explanation": "Each gets a copy."
    },
    {
      "section": "Why use messaging queues?",
      "question": "During a sale you add three more consumer instances to a queue. Which advantage are you using?",
      "options": [
        "Ordering",
        "Persistence",
        "Serialization",
        "Scalability"
      ],
      "correct": 3,
      "explanation": "More consumers share the load."
    },
    {
      "section": "Important messaging terminology",
      "question": "In {\"orderId\":\"ORD5001\",\"amount\":250}, what is this data called?",
      "options": [
        "The payload",
        "The broker",
        "The acknowledgement",
        "The dead-letter queue"
      ],
      "correct": 0,
      "explanation": "Business information.",
      "code": "{\"orderId\":\"ORD5001\",\"amount\":250}"
    }
  ]
};
