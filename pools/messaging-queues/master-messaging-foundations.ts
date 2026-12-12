import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "messaging-queues",
  "domain": "messaging-foundations",
  "idPrefix": "msg.m.found",
  "questions": ([
    {
      "topic": "introduction-to-messaging-queues",
      "section": "What is a messaging queue?",
      "question": "A hotel booking site and its email service must exchange data without waiting on each other. What fits best?",
      "options": [
        "A messaging queue between them",
        "A direct synchronous call for every booking",
        "A shared spreadsheet",
        "Restarting both services together"
      ],
      "correct": 0,
      "explanation": "Asynchronous exchange."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "What is a messaging queue?",
      "question": "The email service is restarted for 5 minutes. With a queue in place, what happens to booking confirmations?",
      "options": ["They're lost while it's down", "Bookings stop being accepted", "They wait and send once it's back", "They're sent twice on restart"],
      "correct": 2,
      "explanation": "Queue holds work."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "What is a messaging queue?",
      "question": "Which phrase best describes middleware?",
      "options": ["The application's user interface layer", "The database schema shared by apps", "The network cabling between servers", "Software that manages messages between apps"],
      "correct": 3,
      "explanation": "Middleware."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "What is a messaging queue?",
      "question": "Which statement about a messaging queue is true?",
      "options": ["Apps needn't talk directly or at the same time", "Both apps must always be online together", "It replaces every database in the system", "It only works on Windows servers"],
      "correct": 0,
      "explanation": "Core idea."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Example: an online shopping application",
      "question": "A shop adds a new loyalty-points service that should react to every order. With messaging, what changes in the order app?",
      "options": ["Little — the new service reads the existing orders", "The order app must call the new service directly", "The order app must be rewritten around it", "Orders must stop while the change is made"],
      "correct": 0,
      "explanation": "Decoupled extension."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Example: an online shopping application",
      "question": "The warehouse notification service is broken, but payment still works. Which property of messaging explains this?",
      "options": ["All the services share one thread", "The warehouse service controls payment", "Messages are only sent to payment", "Each consumer handles it independently"],
      "correct": 3,
      "explanation": "Independent processing."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Example: an online shopping application",
      "question": "In the shopping example, how many messages does the order app publish per order?",
      "options": [
        "One order message",
        "One per downstream service, sent synchronously",
        "None",
        "Ten"
      ],
      "correct": 0,
      "explanation": "One message."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Why use messaging queues?",
      "question": "An airline wants its booking system and loyalty system to evolve separately. Which advantage helps most?",
      "options": [
        "Ordering",
        "Decoupling",
        "Expiration",
        "Serialization"
      ],
      "correct": 1,
      "explanation": "No direct dependency."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Why use messaging queues?",
      "question": "Black Friday doubles orders, so you run four inventory consumers instead of two. Which advantage is this?",
      "options": [
        "Scalability",
        "Integration",
        "Persistence",
        "Correlation"
      ],
      "correct": 0,
      "explanation": "More consumers."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Why use messaging queues?",
      "question": "A Java app and a .NET app need to exchange order data. Which advantage of messaging applies?",
      "options": [
        "Ordering",
        "Expiration",
        "Integration",
        "Retry"
      ],
      "correct": 2,
      "explanation": "Different technologies."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Why use messaging queues?",
      "question": "The checkout page returns instantly while invoice generation happens later. Which advantage is this?",
      "options": [
        "Integration",
        "Asynchronous processing",
        "Persistence only",
        "Ordering"
      ],
      "correct": 1,
      "explanation": "Don't wait."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Why use messaging queues?",
      "question": "The fraud-check service crashes briefly, yet orders keep being accepted. Which advantage is this?",
      "options": [
        "Serialization",
        "Ordering",
        "Resilience",
        "Correlation"
      ],
      "correct": 2,
      "explanation": "Failure doesn't stop producers."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Why use messaging queues?",
      "question": "Messages survive while a consumer is offline because the broker stores them. Which advantage is this, and what does it depend on?",
      "options": ["Reliability, depending on config", "Scalability, always automatic", "Integration, through the UI layer", "Ordering, depending on the users"],
      "correct": 0,
      "explanation": "Configured reliability."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Synchronous versus asynchronous communication",
      "question": "A login screen must confirm the password before letting the user in. Which communication style fits?",
      "options": [
        "Asynchronous queue",
        "Publish/subscribe",
        "Dead-letter routing",
        "Synchronous"
      ],
      "correct": 3,
      "explanation": "Needs an immediate answer."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Synchronous versus asynchronous communication",
      "question": "Generating a monthly PDF statement after a request can happen in the background. Which style fits?",
      "options": [
        "Synchronous",
        "Blocking RPC only",
        "Asynchronous",
        "None"
      ],
      "correct": 2,
      "explanation": "Background work."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Synchronous versus asynchronous communication",
      "question": "A synchronous call to a slow tax service makes checkout take 8 seconds. What would messaging change?",
      "options": ["Checkout gets slower overall", "Checkout returns now; tax runs async", "Tax is skipped entirely", "Nothing changes at all"],
      "correct": 1,
      "explanation": "Remove waiting."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Synchronous versus asynchronous communication",
      "question": "Which risk comes with synchronous dependencies between many services?",
      "options": ["Messages pile up in the queues", "Consumer lag keeps growing", "Partitions keep rebalancing", "One slow service drags callers down"],
      "correct": 3,
      "explanation": "Coupled failures."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Synchronous versus asynchronous communication",
      "question": "Which example from the course is synchronous?",
      "options": ["Placing an order on a queue for later", "Checking a balance and waiting for the reply", "Publishing an event to a topic", "Retrying a failed message later"],
      "correct": 1,
      "explanation": "Course example."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Two fundamental messaging patterns",
      "question": "Ten worker instances share a queue of image-resize jobs. How many workers resize each image?",
      "options": [
        "One",
        "All ten",
        "None",
        "Two"
      ],
      "correct": 0,
      "explanation": "Point-to-point."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Two fundamental messaging patterns",
      "question": "A price change must reach the website, the mobile app and the search index. Which pattern?",
      "options": [
        "Point-to-point",
        "Synchronous RPC",
        "Publish/subscribe",
        "A single competing consumer"
      ],
      "correct": 2,
      "explanation": "Many copies."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Two fundamental messaging patterns",
      "question": "Which pattern describes 'competing consumers'?",
      "options": [
        "Point-to-point",
        "Publish/subscribe",
        "Broadcast",
        "Request/reply"
      ],
      "correct": 0,
      "explanation": "Competing for work."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Two fundamental messaging patterns",
      "question": "In publish/subscribe, the analytics subscriber is down. Does the email subscriber still get its copy?",
      "options": [
        "No, all subscribers wait",
        "Only if analytics restarts",
        "No, the event is lost",
        "Yes, subscribers are independent"
      ],
      "correct": 3,
      "explanation": "Independent."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Two fundamental messaging patterns",
      "question": "Using point-to-point for an event that three services all need causes what problem?",
      "options": [
        "Each message reaches all three",
        "Messages are duplicated automatically",
        "Nothing",
        "Each message reaches only one of them"
      ],
      "correct": 3,
      "explanation": "Wrong pattern."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Two fundamental messaging patterns",
      "question": "Which destination type usually goes with publish/subscribe?",
      "options": [
        "A private queue only",
        "A topic",
        "A transmission queue",
        "A dead-letter queue"
      ],
      "correct": 1,
      "explanation": "Topics."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Important messaging terminology",
      "question": "Which term names the business data inside a message?",
      "options": [
        "Broker",
        "Offset",
        "Payload",
        "Listener"
      ],
      "correct": 2,
      "explanation": "Payload."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Important messaging terminology",
      "question": "Which term names the confirmation that a message was received or processed?",
      "options": [
        "Acknowledgement",
        "Persistence",
        "Payload",
        "Retry"
      ],
      "correct": 0,
      "explanation": "Acknowledgement."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Important messaging terminology",
      "question": "Which term names keeping messages beyond short-lived application activity?",
      "options": [
        "Acknowledgement",
        "Retry",
        "Persistence",
        "Payload"
      ],
      "correct": 2,
      "explanation": "Persistence."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Important messaging terminology",
      "question": "Which term names trying to process a failed message again?",
      "options": [
        "Persistence",
        "Broker",
        "Topic",
        "Retry"
      ],
      "correct": 3,
      "explanation": "Retry."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Important messaging terminology",
      "question": "Which term names the destination for messages that can't be delivered normally?",
      "options": [
        "Transmission queue",
        "Dead-letter queue",
        "Topic",
        "Payload"
      ],
      "correct": 1,
      "explanation": "DLQ."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Important messaging terminology",
      "question": "In 'the billing service reads invoices from a queue', what is the billing service?",
      "options": [
        "A producer",
        "A broker",
        "A payload",
        "A consumer"
      ],
      "correct": 3,
      "explanation": "Consumer."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Important messaging terminology",
      "question": "In 'the checkout service publishes ORDER_PLACED events', what is the checkout service?",
      "options": [
        "A consumer",
        "A producer",
        "A broker",
        "A queue"
      ],
      "correct": 1,
      "explanation": "Producer."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Important messaging terminology",
      "question": "Which term best describes IBM MQ's role in a messaging design?",
      "options": ["Broker / messaging middleware", "The producer of the messages", "The payload format standard", "The consumer of the messages"],
      "correct": 0,
      "explanation": "Broker."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Important messaging terminology",
      "question": "Queue vs topic: which statement is correct?",
      "options": ["They're identical in every way that matters", "Topics can't store any messages, only route them", "A queue holds messages for consumers; a topic is a published stream", "A topic holds messages for one consumer; a queue is broadcast"],
      "correct": 2,
      "explanation": "Definitions."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Important messaging terminology",
      "question": "Which term does NOT describe an application?",
      "options": [
        "Producer",
        "Consumer",
        "Subscriber",
        "Payload"
      ],
      "correct": 3,
      "explanation": "Payload is data."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Knowledge check",
      "question": "Which answer correctly explains a message producer?",
      "options": [
        "An application that creates and sends messages",
        "An application that deletes the broker",
        "A tool that monitors operating systems",
        "An application that restarts consumers"
      ],
      "correct": 0,
      "explanation": "Knowledge check."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Knowledge check",
      "question": "Which answer correctly explains a message consumer?",
      "options": ["An app that creates messages", "An app that retrieves and processes them", "A firewall in front of the broker", "A header on each message"],
      "correct": 1,
      "explanation": "Knowledge check."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Why should you know this?",
      "question": "A support engineer is asked 'where is order 5001?'. Which messaging knowledge helps most?",
      "options": ["Knowing how CSS is structured", "Checking the queue, consumer and DLQ", "Knowing the office floor layout", "Knowing the brand's colours"],
      "correct": 1,
      "explanation": "Troubleshooting."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Why should you know this?",
      "question": "Which developers need to understand messaging, according to the course?",
      "options": ["Only database administrators who run brokers", "Only UI designers who show order status", "Nobody — messaging is fully automatic now", "Senders, receivers and the engineers supporting them"],
      "correct": 3,
      "explanation": "Audience."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Synchronous versus asynchronous communication",
      "question": "Asynchronous messaging means the sender:",
      "options": ["Waits for a reply every time", "Shuts down after sending", "Must share a server with it", "Keeps working without waiting"],
      "correct": 3,
      "explanation": "Definition."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Two fundamental messaging patterns",
      "question": "Which pattern lets subscribers process an event at different speeds without affecting each other?",
      "options": [
        "Publish/subscribe",
        "Point-to-point",
        "Synchronous request/reply",
        "None"
      ],
      "correct": 0,
      "explanation": "Independent subscribers."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Why use messaging queues?",
      "question": "Which advantage is directly about NOT losing work while a consumer is down?",
      "options": [
        "Integration",
        "Reliability",
        "Scalability",
        "Asynchronous processing"
      ],
      "correct": 1,
      "explanation": "Stored messages."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "What is a messaging queue?",
      "question": "A queue sits between a producer and a consumer. What is the consumer free to do?",
      "options": [
        "Process messages when it's ready",
        "Ignore all messages forever",
        "Delete the producer",
        "Change the producer's code"
      ],
      "correct": 0,
      "explanation": "When ready."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "A message was created and sent, but the broker rejected it. Which step failed?",
      "options": ["The system accepting and storing it", "The consumer retrieving and processing it", "Recording completion or acknowledgement", "The producer creating the message"],
      "correct": 0,
      "explanation": "Store step."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "The consumer retrieved a message but threw an exception. Which step failed?",
      "options": [
        "Creating",
        "Processing",
        "Storing",
        "Sending"
      ],
      "correct": 1,
      "explanation": "Process step."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "Which step is responsible for recording that the work is done?",
      "options": ["The producer creating the message", "The system recording completion or ack", "The consumer retrieving it", "The broker storing it"],
      "correct": 1,
      "explanation": "Final step."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "Which two steps are done by the producer?",
      "options": [
        "Retrieving and processing",
        "Storing and acknowledging",
        "Creating and sending the message",
        "Processing and recording"
      ],
      "correct": 2,
      "explanation": "Producer steps."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "Which two steps are done by the consumer?",
      "options": ["Creating and sending", "Storing and routing", "Defining queues", "Retrieving and processing"],
      "correct": 3,
      "explanation": "Consumer steps."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "Which step is done by the messaging system right after receiving the message?",
      "options": ["Processing it for the consumer", "Accepting and storing it per config", "Creating a reply to the producer", "Deleting it once it's been logged"],
      "correct": 1,
      "explanation": "Broker step."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "A message is stored but no completion is ever recorded. What might happen depending on the delivery model?",
      "options": [
        "It's always deleted",
        "It may be delivered again",
        "It turns into a topic",
        "Nothing at all"
      ],
      "correct": 1,
      "explanation": "Unacknowledged."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "Support finds the message stored on the queue. Which steps can you rule out as failed?",
      "options": [
        "Retrieving and processing",
        "Recording completion",
        "Creating, sending and storing",
        "None"
      ],
      "correct": 2,
      "explanation": "It reached storage."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "Where is the message between 'stored' and 'retrieved'?",
      "options": ["In the consumer's memory", "On the producer's disk", "It's already deleted", "Waiting in the destination"],
      "correct": 3,
      "explanation": "In the queue."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "What does the journey teach about troubleshooting?",
      "options": ["Find the step it reached, then check the next", "Always restart every component first", "Always assume it's the network", "Delete the message and resend it"],
      "correct": 0,
      "explanation": "Method."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "Which statement is true about the destination in step 2?",
      "options": [
        "It is always the consumer's database",
        "It is the producer itself",
        "It is a queue or a topic",
        "It is an email inbox"
      ],
      "correct": 2,
      "explanation": "Destination."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "A message reaches the consumer twice. Which step's behaviour most likely caused it?",
      "options": ["Creating the message", "Choosing a destination", "Acknowledgement / completion", "Designing the payload"],
      "correct": 2,
      "explanation": "Redelivery."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "Configuration decides how the system stores accepted messages. What could that configuration control?",
      "options": ["The consumer's programming language", "The producer's UI colours", "Whether and how long messages persist", "The message's business meaning"],
      "correct": 2,
      "explanation": "Storage config."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Understanding message structure",
      "question": "A message has headers saying type=REFUND and expires=60s. What do these headers do?",
      "options": ["Describe the message and when it's stale", "Carry the refund amount to the consumer", "Encrypt the payload while in transit", "Choose which consumer will receive it"],
      "correct": 0,
      "explanation": "Metadata."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Understanding message structure",
      "question": "Which part would carry the refund amount and order number?",
      "options": [
        "The headers only",
        "The payload",
        "The expiration field",
        "The message ID only"
      ],
      "correct": 1,
      "explanation": "Business data."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Understanding message structure",
      "question": "A stock price message older than 10 seconds is useless. What should the message include?",
      "options": [
        "A correlation ID",
        "Expiration information",
        "A larger payload",
        "A second message ID"
      ],
      "correct": 1,
      "explanation": "Expiry."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Understanding message structure",
      "question": "A request goes to a pricing service and the reply comes back on another queue. What links them?",
      "options": [
        "Correlation information",
        "Expiration",
        "Persistence",
        "The queue depth"
      ],
      "correct": 0,
      "explanation": "Correlation."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Understanding message structure",
      "question": "Which part of a message is best for spotting the exact same message being redelivered?",
      "options": [
        "The message identifier",
        "The currency",
        "The amount",
        "The timestamp only"
      ],
      "correct": 0,
      "explanation": "Message ID."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Understanding message structure",
      "question": "Which parts does the course list as optional?",
      "options": ["Correlation info, timestamp, expiry", "The identifier and the payload", "The headers and the body", "The producer and consumer names"],
      "correct": 0,
      "explanation": "Optional parts."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Understanding message structure",
      "question": "What does 'metadata' mean in a message?",
      "options": ["Data about the message, not the business data", "The business data carried in the payload", "The consumer's processing code and config", "The broker's licence and version information"],
      "correct": 0,
      "explanation": "Metadata."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Understanding message structure",
      "question": "Two messages describe the same order update. Which field should differ if they're separate sends?",
      "options": [
        "The orderId",
        "The customerId",
        "The currency",
        "The message identifier"
      ],
      "correct": 3,
      "explanation": "Different messages, same business key."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Understanding message structure",
      "question": "When are timestamps useful in troubleshooting?",
      "options": ["To pick the display font for the message", "To see when it was made and how long it waited", "To encrypt the payload before it's sent", "To create the queues automatically on demand"],
      "correct": 1,
      "explanation": "Timing."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Understanding message structure",
      "question": "A consumer receives a message whose expiration has passed. What is the intended effect of expiry?",
      "options": ["It must be processed twice", "It becomes a topic", "It moves back to the producer", "It's stale and shouldn't be processed"],
      "correct": 3,
      "explanation": "Expired."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Example JSON payload",
      "question": "In the course's JSON example, which field would a payment service use to know how much to charge?",
      "options": [
        "eventType",
        "messageId",
        "customerId",
        "amount"
      ],
      "correct": 3,
      "explanation": "Amount.",
      "code": "{\n  \"messageId\": \"MSG10001\",\n  \"eventType\": \"ORDER_CREATED\",\n  \"orderId\": \"ORD5001\",\n  \"customerId\": \"CUST100\",\n  \"amount\": 250.00,\n  \"currency\": \"USD\"\n}"
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Example JSON payload",
      "question": "In the course's JSON example, which field tells a consumer this is a new order?",
      "options": [
        "currency: USD",
        "amount: 250.00",
        "customerId: CUST100",
        "eventType: ORDER_CREATED"
      ],
      "correct": 3,
      "explanation": "Event type."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Example JSON payload",
      "question": "A consumer receives {\"eventType\":\"ORDER_CANCELLED\",\"orderId\":\"ORD5001\"}. What should it understand?",
      "options": [
        "A new order was created",
        "Order ORD5001 was cancelled",
        "The amount is zero",
        "The customer is new"
      ],
      "correct": 1,
      "explanation": "Event type meaning."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Example JSON payload",
      "question": "Which field would let a warehouse look up the shipping address for the order's buyer?",
      "options": [
        "messageId",
        "eventType",
        "currency",
        "customerId"
      ],
      "correct": 3,
      "explanation": "Customer link."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Example JSON payload",
      "question": "Why include messageId as well as orderId?",
      "options": ["They're always identical values", "messageId holds the payment amount", "orderId is optional metadata only", "messageId: the message; orderId: the order"],
      "correct": 3,
      "explanation": "Different purposes."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Example JSON payload",
      "question": "Which value in the example is MSG10001?",
      "options": [
        "orderId",
        "messageId",
        "customerId",
        "eventType"
      ],
      "correct": 1,
      "explanation": "Message ID."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Example JSON payload",
      "question": "Which is the best reason to send the example as JSON?",
      "options": ["It's encrypted by default", "Brokers require JSON", "Many systems can parse it", "It can't be changed"],
      "correct": 2,
      "explanation": "Interoperable."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Producers, destinations and consumers",
      "question": "The payment team moves its consumer to a new server. What must the order producer change?",
      "options": ["Its code, to point at the new server", "Its database connection", "Nothing, if destination and format hold", "Its payload format, to XML"],
      "correct": 2,
      "explanation": "Decoupling."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Producers, destinations and consumers",
      "question": "A consumer upgrades from version 1 to 2 and now expects a new required field. What problem can follow?",
      "options": ["Producers start sending faster", "The broker crashes on read", "Old messages may fail to parse", "Nothing changes at all"],
      "correct": 2,
      "explanation": "Contract change."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Producers, destinations and consumers",
      "question": "What is the shared 'contract' between producer and consumer?",
      "options": ["The server hardware", "The programming language", "The team names", "Destination and message format"],
      "correct": 3,
      "explanation": "Contract."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Producers, destinations and consumers",
      "question": "A consumer logs 'cannot deserialize payload'. Which issue is this?",
      "options": [
        "A channel stopped",
        "Consumer lag",
        "A serialization error",
        "Access denied"
      ],
      "correct": 2,
      "explanation": "Format issue."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Producers, destinations and consumers",
      "question": "Why is decoupling valuable during deployments?",
      "options": ["It forces both sides to deploy together", "It disables monitoring during deploys", "It removes the need for any testing", "Either side can deploy without the other"],
      "correct": 3,
      "explanation": "Independent deploys."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Producers, destinations and consumers",
      "question": "Serialization turns the payload into what?",
      "options": ["A database table", "A queue manager", "A partition", "Bytes to send, e.g. JSON"],
      "correct": 3,
      "explanation": "Serialization."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Producers, destinations and consumers",
      "question": "Who needs to know the message format?",
      "options": ["Only the broker", "Producer and consumer", "Only the producer", "Nobody at all"],
      "correct": 1,
      "explanation": "Both sides."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Why should you know this?",
      "question": "Which skill from this lesson helps a developer design events other teams can rely on?",
      "options": ["Clear structure: IDs, headers, defined payload", "Choosing colours for the payload viewer", "Writing CSS for the admin console", "Setting fonts in the message viewer"],
      "correct": 0,
      "explanation": "Use case 1."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Why should you know this?",
      "question": "Which skill from this lesson helps a support engineer find a missing order?",
      "options": ["Restarting all the servers in order", "Reading the team's brand guide", "Following the message journey step by step", "Deleting and recreating the queues"],
      "correct": 2,
      "explanation": "Use case 2."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message delivery guarantees",
      "question": "A telemetry system can tolerate losing a few readings but must never double-count. Which model suits it?",
      "options": [
        "At-least-once",
        "Neither",
        "At-most-once",
        "Retry forever"
      ],
      "correct": 2,
      "explanation": "Loss OK, duplicates not."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message delivery guarantees",
      "question": "An order system must never lose an order. Which model, with idempotency, is the usual choice?",
      "options": [
        "At-least-once",
        "At-most-once",
        "Fire and forget",
        "No acknowledgement"
      ],
      "correct": 0,
      "explanation": "No loss."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message delivery guarantees",
      "question": "Under at-least-once delivery, a consumer must be ready for what?",
      "options": ["Never receiving anything at all", "Getting the same message more than once", "Messages arriving encrypted", "Messages from unrelated topics"],
      "correct": 1,
      "explanation": "Duplicates."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message delivery guarantees",
      "question": "Under at-most-once delivery, what should the business accept?",
      "options": [
        "Some messages will be duplicated",
        "Messages arrive in reverse",
        "Messages never expire",
        "Some messages might be lost"
      ],
      "correct": 3,
      "explanation": "Loss."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message delivery guarantees",
      "question": "What does 'exactly-once' need to work?",
      "options": [
        "Nothing; it's automatic everywhere",
        "Correct configuration and application design",
        "Only a faster network",
        "Only more consumers"
      ],
      "correct": 1,
      "explanation": "Requires care."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message delivery guarantees",
      "question": "Which model matches 'zero or one time'?",
      "options": [
        "At-least-once",
        "At-most-once",
        "Exactly-once",
        "Persistent delivery"
      ],
      "correct": 1,
      "explanation": "Definition."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message delivery guarantees",
      "question": "Which model matches 'one or more times'?",
      "options": [
        "At-most-once",
        "At-least-once",
        "Exactly-once",
        "None"
      ],
      "correct": 1,
      "explanation": "Definition."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message delivery guarantees",
      "question": "A consumer processes a message, then crashes before its acknowledgement is recorded. Under at-least-once, what follows?",
      "options": ["It's lost for good after the crash", "It goes to every consumer at once", "The queue is deleted and recreated", "It's redelivered — maybe processed twice"],
      "correct": 3,
      "explanation": "Duplicate risk."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message delivery guarantees",
      "question": "Which delivery model's main concern is duplicate processing?",
      "options": [
        "At-least-once",
        "At-most-once",
        "Exactly-once",
        "Persistence"
      ],
      "correct": 0,
      "explanation": "Concern."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message delivery guarantees",
      "question": "Which delivery model's main concern is message loss?",
      "options": [
        "At-most-once",
        "At-least-once",
        "Exactly-once",
        "Ordering"
      ],
      "correct": 0,
      "explanation": "Concern."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message delivery guarantees",
      "question": "A team says 'we use exactly-once, so duplicates are impossible in our database'. What's wrong with this?",
      "options": ["Nothing — the statement is correct", "Exactly-once delivery ≠ exactly-once business effects", "Exactly-once mode loses messages under load", "Databases can't store duplicates anyway"],
      "correct": 1,
      "explanation": "Course warning."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exactly-once is not automatic",
      "question": "How does an idempotent payment consumer handle a repeated message for order ORD5001?",
      "options": ["Charges the customer again", "Deletes the order record", "Sees ORD5001 was charged; skips it", "Sends it to every consumer"],
      "correct": 2,
      "explanation": "Idempotency."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exactly-once is not automatic",
      "question": "Which design makes a consumer idempotent?",
      "options": ["Retry every message twice", "Store processed IDs; ignore repeats", "Disable acknowledgements entirely", "Spread work over more partitions"],
      "correct": 1,
      "explanation": "Track IDs."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exactly-once is not automatic",
      "question": "When are idempotency controls most important?",
      "options": ["Only for log and debug messages", "When duplicates cause financial or business harm", "Never — the broker always handles duplicates", "Only for messages sent during weekend batches"],
      "correct": 1,
      "explanation": "Course guidance."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exactly-once is not automatic",
      "question": "Setting a stock level to 10 (not 'add 10') is naturally idempotent. Why?",
      "options": ["It's faster than adding to stock", "Applying it twice gives the same result", "The value is encrypted before sending", "It bypasses the broker's acknowledgement"],
      "correct": 1,
      "explanation": "Same result."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exactly-once is not automatic",
      "question": "'Add 10 to stock' processed twice gives what result?",
      "options": ["Stock rises by exactly 10, once", "Nothing changes the second time", "Stock rises by 20 — a duplicate effect", "The second message always errors"],
      "correct": 2,
      "explanation": "Not idempotent."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exactly-once is not automatic",
      "question": "Which is the safest way to handle a refund message under at-least-once delivery?",
      "options": ["Issue it every time it arrives, to be safe", "Ignore all refund messages until audited", "Check if that ID was refunded before issuing", "Retry it forever until the bank accepts it"],
      "correct": 2,
      "explanation": "Idempotent refund."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exactly-once is not automatic",
      "question": "What does 'exactly-once business processing' depend on besides the broker?",
      "options": ["The office Wi-Fi", "The number of topics", "Nothing else", "App design, e.g. idempotency"],
      "correct": 3,
      "explanation": "Application design."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message persistence",
      "question": "A broker restarts for patching. Which messages are most likely still there afterwards?",
      "options": [
        "Non-persistent messages",
        "None",
        "Only expired messages",
        "Persistent messages"
      ],
      "correct": 3,
      "explanation": "Survive restart."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message persistence",
      "question": "The processing app is offline overnight. In the morning, the payment messages are still waiting. What made this possible?",
      "options": ["Consumer lag tracking", "Message ordering rules", "Persistence and retention", "Payload serialization"],
      "correct": 2,
      "explanation": "Persistence."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message persistence",
      "question": "Does persistence protect against every possible failure?",
      "options": ["Yes — every kind of failure", "Only network failures", "Only consumer failures", "No — only some, per configuration"],
      "correct": 3,
      "explanation": "Limits."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message persistence",
      "question": "For which messages is persistence most clearly worth it?",
      "options": ["Temporary UI hints", "Live cursor positions", "Debug noise", "Financial transactions"],
      "correct": 3,
      "explanation": "High value."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message persistence",
      "question": "Which risk does persistence reduce?",
      "options": ["Message loss during interruptions", "Duplicate processing of messages", "Out-of-order processing of events", "Slow consumers falling behind"],
      "correct": 0,
      "explanation": "Loss."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message persistence",
      "question": "Which setting decides how long messages are kept for later processing?",
      "options": ["Persistence and retention settings", "The consumer's programming language", "The message's priority colour", "The producer's CPU allocation"],
      "correct": 0,
      "explanation": "Retention."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message ordering",
      "question": "Shipping events arrive before the matching order exists. What should the team look at?",
      "options": ["Ordering guarantees and how related events are routed", "Persistence settings on each queue, and nothing else", "The names of the queues and topics involved", "Expiration times on the shipping messages only"],
      "correct": 0,
      "explanation": "Ordering."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message ordering",
      "question": "In Kafka, how do you keep all events for one order in sequence?",
      "options": ["Use a different topic per event type", "Same key, so they share a partition", "Use random keys to spread them", "Add more consumer groups"],
      "correct": 1,
      "explanation": "Same partition."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message ordering",
      "question": "A 6-partition Kafka topic holds events for thousands of orders. What ordering do you get?",
      "options": ["Global order across all partitions", "No ordering at all", "Ordered by consumer name", "Per partition, not across the topic"],
      "correct": 3,
      "explanation": "Partition ordering."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message ordering",
      "question": "Which business sequence from the course must stay in order?",
      "options": ["Create, pay, receive, dispatch", "Dispatch, pay, create, receive", "Pay, dispatch, create, receive", "Any order works fine"],
      "correct": 0,
      "explanation": "Sequence."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message ordering",
      "question": "Do IBM MQ, MSMQ and Kafka offer identical ordering guarantees?",
      "options": [
        "Yes, identical",
        "No; each technology differs",
        "None offer ordering",
        "Only MSMQ orders"
      ],
      "correct": 1,
      "explanation": "Different guarantees."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message ordering",
      "question": "Which events can safely be processed in any order?",
      "options": ["Create then pay for one order", "Open then close one account", "Reserve then release one seat", "Unrelated users' page views"],
      "correct": 3,
      "explanation": "Independence."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message ordering",
      "question": "A payment event is processed before 'order created'. What is the likely outcome?",
      "options": ["It can't match an order, so it fails", "Nothing happens either way", "The order is created automatically", "The payment amount doubles"],
      "correct": 0,
      "explanation": "Failure."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Practical exercise: order processing",
      "question": "In the exercise, what happens to the 100 orders under synchronous communication while inventory is down?",
      "options": [
        "They're stored automatically",
        "They're processed instantly",
        "The order calls fail or wait",
        "They're duplicated"
      ],
      "correct": 2,
      "explanation": "Synchronous."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Practical exercise: order processing",
      "question": "Which design change most improves reliability in the exercise?",
      "options": [
        "Adding more synchronous retries in the browser",
        "Turning off inventory",
        "Shortening timeouts to zero",
        "Putting orders on a persistent queue or topic"
      ],
      "correct": 3,
      "explanation": "Queue."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Practical exercise: order processing",
      "question": "Where should the order messages be stored during the outage?",
      "options": [
        "In the browser cache",
        "On a persistent queue or topic",
        "In the customer's email",
        "Nowhere"
      ],
      "correct": 1,
      "explanation": "Storage."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exercise model answer",
      "question": "When inventory comes back after 10 minutes, how does it catch up?",
      "options": [
        "It only handles new orders",
        "It processes the stored backlog",
        "It asks customers to reorder",
        "It deletes the backlog"
      ],
      "correct": 1,
      "explanation": "Backlog."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exercise model answer",
      "question": "One order keeps failing in the exercise. What should the design do?",
      "options": ["Retry it forever, blocking the queue", "Delete it to keep the flow moving", "Retry a few times, then dead-letter it", "Charge the customer twice to be safe"],
      "correct": 2,
      "explanation": "Retry then DLQ."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exercise model answer",
      "question": "Which concepts does the exercise's model answer use?",
      "options": ["Decoupling, persistence, async, retries", "Encryption and message compression", "Database sharding and caching", "Load balancing and CDNs"],
      "correct": 0,
      "explanation": "Concepts."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Why should you know this?",
      "question": "Why do delivery guarantees matter most for payments?",
      "options": ["Losing or duplicating one costs real money", "Payments are small, so errors are cheap", "Payments never fail in practice", "They don't matter much for payments"],
      "correct": 0,
      "explanation": "Money."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Why should you know this?",
      "question": "A dispatch event was processed before the order existed. Which concept explains this?",
      "options": [
        "Persistence",
        "Serialization",
        "Ordering guarantees",
        "Middleware"
      ],
      "correct": 2,
      "explanation": "Use case 3."
    },

    // 2026-12-12: replacement set.
    {"topic":"introduction-to-messaging-queues","section":"What is a messaging queue?","question":"After the change, what happens to checkout during billing's nightly restart?","options":["It still errors, because billing must answer first","Its messages are dropped until billing is back","It waits up to 3 minutes for billing to reply","It keeps sending; billing picks the messages up later"],"correct":3,"explanation":"With a queue, checkout no longer talks to billing directly or at the same time: messages wait on BILLING.IN and billing retrieves them when it is ready.","code":"Design note - checkout v2\nBefore (v1)\n  checkout calls billing over HTTP and waits for the reply\n  billing restarts every night at 02:00 for about 3 minutes\n  checkout shows errors to customers during that window\nAfter (v2)\n  checkout puts a BILL_ORDER message on queue BILLING.IN\n  billing takes messages from BILLING.IN when it is ready\n  an IBM MQ queue manager sits between the two apps"},
    {"topic":"introduction-to-messaging-queues","section":"What is a messaging queue?","question":"Which statement about a messaging queue is false?","options":["Both apps must be running at the same moment","The receiver retrieves the message when it is ready","Middleware, or a broker, manages messages in between","The sender hands its message to a messaging system"],"correct":0,"explanation":"The whole point of a queue is that the two applications need not talk directly or at the same time; the middleware holds the message in between."},
    {"topic":"introduction-to-messaging-queues","section":"What is a messaging queue?","question":"Which statement does this log support?","options":["invoice-app lost M1 and M2 during its deployment","orders-app never needed invoice-app to be up to send","orders-app sent M1 and M2 again after 09:04:30","the broker handed M1 and M2 back to orders-app"],"correct":1,"explanation":"orders-app sent while invoice-app was stopped; the broker held both messages (depth 2) and invoice-app retrieved them when it was ready.","code":"08:58:00 invoice-app  stopped for deployment\n09:00:00 orders-app   sent INVOICE_REQUEST id=M1 to INVOICE.Q\n09:00:01 orders-app   sent INVOICE_REQUEST id=M2 to INVOICE.Q\n09:00:02 broker       INVOICE.Q depth=2\n09:04:30 invoice-app  started\n09:04:31 invoice-app  received id=M1\n09:04:31 invoice-app  received id=M2\n09:04:32 broker       INVOICE.Q depth=0"},
    {"topic":"introduction-to-messaging-queues","section":"What is a messaging queue?","question":"Which design is a messaging queue in the lesson's sense?","options":["A calls B's API and waits for B's reply","A and B open a direct socket and stream data","A writes into B's log file and B tails it live","A sends to middleware; B takes it when ready"],"correct":3,"explanation":"A messaging queue means A sends a message to a messaging system (middleware or broker) and B retrieves and processes it when it is ready."},
    {"topic":"introduction-to-messaging-queues","section":"Why should you know this?","question":"Following the lesson, what is the best next step for support?","options":["Restart the web shop so it resends every order","Ask customers to place their orders again","Check the queue, the warehouse consumer and the DLQ","Rebuild the order app, as its sends must be failing"],"correct":2,"explanation":"For \"orders are not arriving\" the lesson says to check the queue, the consumer and the dead-letter queue instead of guessing; the producer already logs successful sends.","code":"Ticket INC-4471  priority P2\nReported by   store manager, Leeds\nSummary       orders are not arriving at the warehouse\nFacts so far  the web shop confirms every order to customers\n              the order app logs \"sent ORDER_CREATED\" each time\n              the warehouse screen shows no orders since 13:10\nAssigned to   application support\nNext step     ?"},
    {"topic":"introduction-to-messaging-queues","section":"Why should you know this?","question":"Which statement about this incident is false?","options":["The order app waited for inventory before accepting orders","Orders waited on INVENTORY.IN while inventory was down","Inventory worked through the backlog once it restarted","One service failing did not stop orders being produced"],"correct":0,"explanation":"Orders kept being accepted and simply waited on the queue; the order app never waited for inventory, which is the lesson's second use case.","code":"12:00  inventory service stops (database patch)\n12:00  order app keeps accepting orders\n12:01  queue INVENTORY.IN depth 40\n12:05  queue INVENTORY.IN depth 210\n12:10  inventory service starts again\n12:10  inventory service reads from INVENTORY.IN\n12:14  queue INVENTORY.IN depth 0\n12:14  no orders lost, no customer saw an error"},
    {"topic":"introduction-to-messaging-queues","section":"Knowledge check","question":"A trainee writes: \"Point-to-point gives each message to every consumer; pub/sub gives it to one.\" What is wrong?","options":["Pub/sub has no consumers, only producers","Both give each message to every consumer","Both give each message to exactly one consumer","The two definitions are swapped"],"correct":3,"explanation":"Point-to-point delivers each message to one consumer; publish/subscribe gives every subscriber its own copy. The trainee reversed them."},
    {"topic":"introduction-to-messaging-queues","section":"Knowledge check","question":"Which of the trainee's answers need correcting?","options":["Answer 2 only","Answers 3 and 4","Answers 1 and 5","Answer 5 only"],"correct":1,"explanation":"The producer creates and sends messages and the consumer receives and processes them; answers 3 and 4 have the two roles swapped.","code":"Knowledge check - trainee answers\n1. Purpose of a queue: apps can exchange data without\n   talking directly or at the same time\n2. Sync vs asynchronous: sync waits for the reply; asynchronous sends\n   and carries on\n3. Producer: the app that receives and processes messages\n4. Consumer: the app that creates and sends messages\n5. P2P vs pub/sub: one consumer per message vs a copy\n   for every subscriber"},
    {"topic":"introduction-to-messaging-queues","section":"Example: an online shopping application","question":"What does the customer experience today, and what would the lesson's messaging design change?","options":["Nothing; email is step 4, so it can't slow checkout","A slow checkout; messaging would make email itself faster","A slow checkout; with one order message, email delays no one","A failed order; messaging would retry email synchronously"],"correct":2,"explanation":"Every step waits in turn, so the slow email call delays the reply. With one published order message each application works independently, so a slow step holds up no one else.","code":"placeOrder(order)\n  step 1  save order to the ORDERS table\n  step 2  call payment API, wait for reply\n  step 3  call inventory API, wait for reply\n  step 4  call email API, wait for reply\n  step 5  call warehouse API, wait for reply\n  reply \"order placed\" to the customer\nNote: the email API takes 6 s to answer today"},
    {"topic":"introduction-to-messaging-queues","section":"Example: an online shopping application","question":"What does this trace show about the messaging design?","options":["A broken step did not hold up the other steps","The order app must publish again for the warehouse","The warehouse outage blocked payment and email","The email step waited for the warehouse to finish"],"correct":0,"explanation":"Each application processes the one order message independently, so the broken warehouse step does not hold up payment, inventory or email.","code":"Event ORDER_CREATED for ORD7002 published at 10:15:00\n  payment     processed 10:15:01  OK\n  inventory   processed 10:15:01  OK\n  email       processed 10:15:02  OK\n  warehouse   service down since 09:50 (no read yet)\nCustomer status page at 10:16\n  paid, stock reserved, confirmation email sent\n  warehouse notified ... pending"},
    {"topic":"introduction-to-messaging-queues","section":"Example: an online shopping application","question":"A team keeps a direct call from checkout to payment and puts one message on a queue for inventory, email and warehouse. Which risk remains?","options":["Inventory, email and warehouse now block checkout","Payment will now be processed twice per order","The order message can no longer reach the warehouse","A slow payment service still holds up every checkout"],"correct":3,"explanation":"Only the steps behind the queue are decoupled; the remaining synchronous payment call still makes checkout wait whenever payment is slow or down."},
    {"topic":"introduction-to-messaging-queues","section":"Example: an online shopping application","question":"Which option matches the lesson's shopping design, and why?","options":["A: each app needs its own command to be decoupled","B: one order message that each app handles on its own","B: because the apps then process it one after another","A: because pub/sub can't deliver to four applications"],"correct":1,"explanation":"The lesson's design publishes one order message and each application processes it independently, so the order app needn't know about each step.","code":"Option A\n  order app sends PAY_ORDER to PAYMENT.Q\n  order app sends RESERVE_STOCK to INVENTORY.Q\n  order app sends SEND_EMAIL to EMAIL.Q\n  order app sends NOTIFY to WAREHOUSE.Q\nOption B\n  order app publishes ORDER_CREATED once\n  payment, inventory, email and warehouse each receive it\n  each one does its own part independently"},
    {"topic":"introduction-to-messaging-queues","section":"Example: an online shopping application","question":"Compared with the lesson's shopping example, which step is missing from this runbook?","options":["Process payment","Notify the warehouse","Record the order","Update inventory"],"correct":3,"explanation":"The lesson's five steps are record the order, process payment, update inventory, send a confirmation and notify the warehouse; inventory is missing here.","code":"Runbook - what happens after \"Place order\"\n  a. order row saved in the orders database\n  b. card charged by the payment service\n  c. confirmation email sent to the customer\n  d. warehouse told to pick and pack\nEach step reads the same ORDER_CREATED message.\nOwner team: platform\nLast reviewed: 2026-11-30"},
    {"topic":"introduction-to-messaging-queues","section":"Why use messaging queues?","question":"Which pair of advantages does this log best show?","options":["Scalability and decoupling","Resilience and integration","Integration and reliability","Asynchronous processing and integration"],"correct":0,"explanation":"More consumers shared the workload (scalability) and the producer needed no change because it doesn't depend on the consumers (decoupling).","code":"Black Friday - PAYMENT.Q (point-to-point)\n08:00  consumers 2   depth 150     processed/min 300\n09:00  consumers 2   depth 4,800   processed/min 300\n09:05  ops adds 4 more payment consumer instances\n09:30  consumers 6   depth 1,200   processed/min 900\n10:00  consumers 6   depth 40      processed/min 900\nNo change was made to the checkout producer.\nNo message was processed twice."},
    {"topic":"introduction-to-messaging-queues","section":"Why use messaging queues?","question":"Which statement about the advantages of queues is false?","options":["Messages can wait while a consumer is unavailable","Storing messages works the same in every configuration","Several consumers can share one queue's workload","Apps need no direct dependency on each other"],"correct":1,"explanation":"The lesson says messages can be stored while a consumer is unavailable \"depending on configuration\"; it is not the same in every setup."},
    {"topic":"introduction-to-messaging-queues","section":"Why use messaging queues?","question":"The architecture review asks which advantage this layout shows most directly. Which one?","options":["Persistence","Scalability","Asynchronous processing","Integration"],"correct":3,"explanation":"Integration is the advantage of letting different applications and technologies exchange information through one messaging layer.","code":"Systems exchanging data at Northbank\n  core banking    COBOL on mainframe   sends to CORE.OUT\n  mobile backend  Java 21              reads CORE.OUT\n  card platform   .NET 8               sends to CARD.OUT\n  reporting       Python job           reads REPORT.Q nightly\nNone of these teams call each other's APIs.\nThey only agree on queue names and message formats.\nMessaging product: IBM MQ"},
    {"topic":"introduction-to-messaging-queues","section":"Why use messaging queues?","question":"What does this table show?","options":["The PDF is now generated faster than before","The queue removed the card charge from checkout","Checkout stops waiting for the PDF, made later","Customers get their invoice before checkout ends"],"correct":2,"explanation":"Asynchronous processing: checkout replies after 325 ms because it no longer waits for the PDF; the PDF itself is not faster (ready at about 3000 ms).","code":"Checkout timings (ms)             v1 sync    v2 queue\n  validate basket                     20          20\n  charge card                        300         300\n  generate PDF invoice              2500           -\n  put INVOICE_REQUEST on queue         -           5\n  response to customer              2820         325\nInvoice PDF ready for customer      2820       ~3000\nInvoice worker reads INVOICE.Q in the background"},
    {"topic":"introduction-to-messaging-queues","section":"Why use messaging queues?","question":"The fraud-check service crashes for a minute at a time. Which design keeps orders being produced during those crashes?","options":["Putting fraud-check work on a queue it reads","Calling fraud-check twice in a row","Restarting the order app when fraud-check fails","Calling fraud-check with a longer timeout"],"correct":0,"explanation":"Resilience: with a queue, a temporary failure of the consumer does not stop messages from being produced; synchronous calls still fail or wait."},
    {"topic":"introduction-to-messaging-queues","section":"Why use messaging queues?","question":"The reviewer says one label is wrong. Which one?","options":["A: should be Reliability, not Resilience","E: should be Scalability, not Reliability","F: should be Integration, not Decoupling","D: should be Asynchronous processing"],"correct":3,"explanation":"Not waiting for processing to finish is asynchronous processing; A, B, C, E and F are labelled correctly.","code":"Post-incident review - which advantage helped?\n  A  payment down 8 min; orders kept being produced  -> Resilience\n  B  4 extra consumers drained a backlog              -> Scalability\n  C  Java and .NET apps swapped data via one layer    -> Integration\n  D  checkout no longer waits for invoice creation    -> Decoupling\n  E  orders waited on the queue until payment woke    -> Reliability\n  F  billing rebuilt; order app code not touched      -> Decoupling\nReviewer notes one label is wrong."},
    {"topic":"introduction-to-messaging-queues","section":"Why use messaging queues?","question":"Why did the order app need no change?","options":["Go and Java share the same runtime libraries","It depends only on the queue and message format","The broker rewrote BILL_ORDER into the new format","Billing kept the same server names as before"],"correct":1,"explanation":"Decoupling: the order app only depends on the destination and the agreed message format, both unchanged, so billing could be rewritten and moved freely.","code":"Change record CR-218\n  billing service rewritten from Java to Go\n  billing moved to other servers in another data centre\n  billing still reads BILLING.IN and accepts BILL_ORDER v1\nImpact on order app\n  code changes    none\n  config changes  none\n  downtime        none (messages waited on BILLING.IN)"},
    {"topic":"introduction-to-messaging-queues","section":"Why use messaging queues?","question":"Which advantage-definition pair is wrong?","options":["Decoupling: no direct dependency between apps","Scalability: several consumers share the work","Integration: messages wait while consumers are down","Resilience: a brief failure doesn't stop production"],"correct":2,"explanation":"Keeping messages while a consumer is unavailable is reliability; integration is about different applications and technologies sharing one messaging layer."},
    {"topic":"introduction-to-messaging-queues","section":"Synchronous versus asynchronous communication","question":"Which interaction in this trace is synchronous?","options":["The balance check: web waits 1.9 s for the reply","The order: web waits 36 s for order-worker to finish","Both: each one ends with a reply to the customer","Neither: both go through the messaging system"],"correct":0,"explanation":"The balance request blocks until balance-svc answers (synchronous); the order is put on a queue and web carries on after 3 ms (asynchronous).","code":"10:00:00.000  web          -> balance-svc  GET /accounts/77/balance\n10:00:00.000  web          waiting...\n10:00:01.900  balance-svc  -> web          200 {\"balance\": 912.40}\n10:00:01.901  web          shows balance to customer\n10:00:05.000  web          -> ORDERS.Q     put ORDER_PLACED (ORD88)\n10:00:05.003  web          shows \"order received\"\n10:00:41.000  order-worker got ORDER_PLACED (ORD88)\n10:00:41.200  order-worker order ORD88 stored"},
    {"topic":"introduction-to-messaging-queues","section":"Synchronous versus asynchronous communication","question":"With the proposal, what happens during the same 45-second lock?","options":["Checkout still fails, but after 45 s instead of 10 s","Points are lost because loyalty-svc can't answer","Checkout waits for LOYALTY.Q to confirm the points","Checkout confirms the order; points are added later"],"correct":3,"explanation":"Asynchronously, checkout sends the message and carries on without waiting; loyalty-svc processes AWARD_POINTS later, once the lock clears.","code":"checkout       saves order, then calls loyalty-svc and waits\nloyalty-svc    calls points-ledger and waits\npoints-ledger  stuck on a database lock for 45 s\ncheckout timeout 10 s -> customer sees \"Something went wrong\"\nloyalty points are not needed to confirm the order\nProposal\n  checkout puts AWARD_POINTS on LOYALTY.Q and replies at once\n  loyalty-svc reads LOYALTY.Q when it is able to"},
    {"topic":"introduction-to-messaging-queues","section":"Synchronous versus asynchronous communication","question":"Which of these is the best candidate to stay synchronous?","options":["Emailing a receipt after an order","Showing customers their balance on screen","Telling the warehouse to pack an order","Updating sales reports with a new order"],"correct":1,"explanation":"The customer is waiting to see the balance, so the app must wait for the answer, like the lesson's balance example; the others can be done later."},
    {"topic":"introduction-to-messaging-queues","section":"Synchronous versus asynchronous communication","question":"Which statement about asynchronous communication is false?","options":["The sender carries on without waiting for the receiver","A messaging queue is the standard way to achieve it","The receiver may process the message some time later","The sender gets the receiver's result before continuing"],"correct":3,"explanation":"Waiting for the receiver's result is synchronous; asynchronously, the sender carries on and the message is processed later."},
    {"topic":"introduction-to-messaging-queues","section":"Synchronous versus asynchronous communication","question":"Which statement matches this timeline?","options":["No customer saw an error; all 3 ran after 14:20","The shop waited 20 minutes before saying \"thanks\"","Only ORD3 ran; ORD1 and ORD2 were lost in the crash","ORD1 to ORD3 failed because the worker was down"],"correct":0,"explanation":"The shop sent asynchronously and carried on; the three stored messages waited and the worker processed them after it restarted.","code":"14:00  worker   crashed (out of memory)\n14:01  shop     put ORD1 on ORDERS.Q, customer sees \"thanks\"\n14:03  shop     put ORD2 on ORDERS.Q, customer sees \"thanks\"\n14:07  shop     put ORD3 on ORDERS.Q, customer sees \"thanks\"\n14:20  worker   restarted\n14:20  worker   reads ORDERS.Q (depth 3)\n14:22  ORDERS.Q depth 0\nMessages are persistent; nothing expired."},
    {"topic":"introduction-to-messaging-queues","section":"Synchronous versus asynchronous communication","question":"Which version communicates asynchronously with the other application?","options":["Both, since each line uses await","B: it hands off the work and carries on","Neither, since both wait for something","A: it only reads, so it never has to wait"],"correct":1,"explanation":"A waits for the bank service's answer before showing it (synchronous). B only waits for the send; the statement is produced later by another app (asynchronous).","code":"// version A: account screen\nconst balance = await bankApi.getBalance(accountId);\nshowOnScreen(balance);\n\n// version B: statement request\nawait queue.send(\"STATEMENT.Q\", { accountId, month: \"2026-11\" });\nshowOnScreen(\"Your statement will be emailed to you\");\n// a statement worker reads STATEMENT.Q later"},
    {"topic":"introduction-to-messaging-queues","section":"Synchronous versus asynchronous communication","question":"A bank wants the \"check my balance\" screen to go through a queue so the app never waits. What is the flaw?","options":["An async message can't carry an account number","Account balances can't be put in a message payload","Queues only support point-to-point payment jobs","The customer needs the answer now, so the app still waits"],"correct":3,"explanation":"The balance check is the lesson's synchronous example: the customer is waiting for the answer, so the app has to wait for it either way."},
    {"topic":"introduction-to-messaging-queues","section":"Two fundamental messaging patterns","question":"Which outcome for P5 and P6 fits point-to-point messaging?","options":["Both go to c1 and to c3, one copy each","They wait on the queue until c2 is back","Each goes to just one of c1 or c3","They go back to the producer as undeliverable"],"correct":2,"explanation":"Consumers compete for the work and each message normally goes to only one of them; the remaining consumers c1 and c3 keep taking messages.","code":"Queue PAYMENTS.Q (point-to-point), consumers c1 c2 c3\nput P1  -> taken by c2\nput P2  -> taken by c1\nput P3  -> taken by c3\nput P4  -> taken by c2\nc2 crashes after finishing P4\nput P5  -> ?\nput P6  -> ?"},
    {"topic":"introduction-to-messaging-queues","section":"Two fundamental messaging patterns","question":"When analytics resumes, what happens with ORD301?","options":["Analytics gets its own copy; email and loyalty don't again","None; email and loyalty used up the only copy","Analytics gets it, and email and loyalty get it again","Analytics must ask the producer to publish ORD301 again"],"correct":0,"explanation":"In publish/subscribe every subscriber receives its own copy and processes it independently; analytics' copy doesn't affect the others.","code":"Topic order.events (publish/subscribe)\nSubscribers: email, analytics, loyalty\n10:00:00  published ORDER_CREATED ORD301\n10:00:01  email      processed ORD301\n10:00:01  loyalty    processed ORD301\n10:00:01  analytics  paused for maintenance\n10:30:00  analytics  resumed\nMessages are kept while a subscriber is away."},
    {"topic":"introduction-to-messaging-queues","section":"Two fundamental messaging patterns","question":"Payment must be charged once per order, and three systems all react to \"order created\". Which pairing fits?","options":["Payment: pub/sub topic; order created: queue","Both: point-to-point queues","Both: publish/subscribe topics","Payment: point-to-point queue; order created: pub/sub"],"correct":3,"explanation":"Point-to-point suits jobs done once, such as a payment; publish/subscribe suits several systems reacting to the same event."},
    {"topic":"introduction-to-messaging-queues","section":"Two fundamental messaging patterns","question":"What explains the numbers?","options":["Half the messages expired before they were read","They compete on one queue; each order reaches one","Analytics is slower, so it lost 512 messages","The producer sent each order to one service at random"],"correct":1,"explanation":"On a point-to-point queue each message goes to one consumer (512 + 488 = 1,000). Both services need every order, which is publish/subscribe.","code":"Queue ORDER.EVENTS (point-to-point)\nReaders: email-svc, analytics-svc\nDay totals\n  orders placed            1,000\n  emails sent                512\n  orders in analytics        488\nNo errors in either service.\nBoth teams expected all 1,000 orders."},
    {"topic":"introduction-to-messaging-queues","section":"Two fundamental messaging patterns","question":"Which part of the proposed design is wrong?","options":["PRICE_CHANGED should go to a queue","The IMG4 resize should go to a topic","The ORD9 charge and ORDER_CREATED are swapped","Nothing; every job uses the right pattern"],"correct":2,"explanation":"The one-time charge belongs on a point-to-point queue and ORDER_CREATED, needed by three systems, on a pub/sub topic; IMG4 and PRICE_CHANGED are right.","code":"Job                               Needs\n  charge card for ORD9            exactly one charge\n  ORDER_CREATED for ORD9          email, stock, analytics react\n  resize image IMG4               done once, by any worker\n  PRICE_CHANGED for SKU12         web, app, search all update\nProposed design\n  ORD9 charge  -> topic     ORDER_CREATED  -> queue\n  IMG4 resize  -> queue     PRICE_CHANGED  -> topic"},
    {"topic":"introduction-to-messaging-queues","section":"Two fundamental messaging patterns","question":"Which statement about point-to-point messaging is false?","options":["Adding consumers gives each message to all of them","Several consumers may compete for the queue's work","A producer sends each message to a queue","It suits jobs that must be done only once"],"correct":0,"explanation":"Extra consumers share the work; any given message is still normally delivered to only one of them."},
    {"topic":"introduction-to-messaging-queues","section":"Two fundamental messaging patterns","question":"How many jobs did w4 process?","options":["120","0","30","90"],"correct":2,"explanation":"In point-to-point each job goes to one worker, so the four counts add up to 120: 120 - (31 + 29 + 30) = 30.","code":"Queue IMAGES.Q (point-to-point), 120 jobs put at 09:00\nWorkers w1 w2 w3 w4 run the same code and compete for jobs\nEach job is a single image resize\n09:10 each worker reports its own count\n  w1 31\n  w2 29\n  w3 30\nNo job failed; none were retried; queue depth now 0."},
    {"topic":"introduction-to-messaging-queues","section":"Two fundamental messaging patterns","question":"How many deliveries happened in total across the three subscribers?","options":["50","100","150","17 each, 50 in total"],"correct":2,"explanation":"In publish/subscribe every subscriber gets its own copy of each event: 3 subscribers x 50 events = 150 deliveries.","code":"Topic stock.changed (publish/subscribe), 50 events at 08:00\nSubscribers\n  web-cache     processed 50\n  search-index  processed 50\n  mobile-push   processed ?\nEvery subscriber was running all day.\nNo subscriber filters events.\nCounts are deliveries, not unique events."},
    {"topic":"introduction-to-messaging-queues","section":"Important messaging terminology","question":"Which mapping of lines to terms is correct?","options":["1 consumer, 4 retry, 5 dead-letter queue","3 producer, 4 acknowledgement, 7 retry","2 consumer, 6 acknowledgement, 7 persistence","1 producer, 4 acknowledgement, 5 dead-letter queue"],"correct":3,"explanation":"checkout-svc creates and sends (producer), the confirmation is an acknowledgement, and orders.dlq takes messages that cannot be delivered normally.","code":"Order flow at a parcel company\n1  checkout-svc creates ORDER_PLACED and sends it\n2  the broker stores it on queue orders.q\n3  fulfil-svc reads it and packs the parcel\n4  fulfil-svc confirms it finished the message\n5  a malformed message is moved to orders.dlq\n6  fulfil-svc tries a failed message again after 30 s\n7  orders.q keeps messages across a broker restart"},
    {"topic":"introduction-to-messaging-queues","section":"Important messaging terminology","question":"Which definition is wrong?","options":["Acknowledgement: another attempt at a failed message","Queue: a destination where messages are stored","Broker: the middleware that manages messaging","Topic: a named destination messages are published to"],"correct":0,"explanation":"Another attempt is a retry; an acknowledgement confirms receipt or successful processing."},
    {"topic":"introduction-to-messaging-queues","section":"Important messaging terminology","question":"Support hears that three payments \"vanished\" after failing repeatedly. Where should they look first?","options":["PAY.REQUEST","PAY.REQUEST.DLQ","order.events","INV.UPDATE"],"correct":1,"explanation":"Messages that cannot be delivered normally, such as ones that exhaust their retries, go to the dead-letter queue, which holds exactly 3.","code":"NAME              TYPE    DEPTH  READERS\nPAY.REQUEST       queue   12     1\nPAY.REQUEST.DLQ   queue   3      0\norder.events      topic   -      4 subscribers\nINV.UPDATE        queue   0      2\nORD.AUDIT         queue   0      1\nRetry limit for PAY.REQUEST is 3 attempts\nLast 24 h, 3 messages hit the retry limit"},
    {"topic":"introduction-to-messaging-queues","section":"Important messaging terminology","question":"Which set of words fills blanks 1 to 5?","options":["producer, acknowledgement, persistence, retries, payload","consumer, retry, acknowledgement, persistence, payload","consumer, acknowledgement, persistence, retries, broker","consumer, acknowledgement, persistence, retries, payload"],"correct":3,"explanation":"The app that reads is the consumer, its confirmation an acknowledgement, surviving restarts is persistence, re-attempts are retries and the business data is the payload.","code":"Support handover note - fill in the blanks\n  The inventory app is the (1) for STOCK.Q.\n  It reads each message and sends a (2) when done.\n  Messages on STOCK.Q survive restarts thanks to (3).\n  Failed messages get 3 (4) and then go to STOCK.DLQ.\n  The (5) inside each message holds sku and quantity.\n  The order app is the producer that writes to STOCK.Q.\n  Escalate to the platform team if STOCK.DLQ grows."},
    {"topic":"introduction-to-messaging-queues","section":"Important messaging terminology","question":"An engineer says \"a topic is just another name for a queue\". Which reply fits the lesson?","options":["Right; both give each message to one consumer","A topic is where failed messages go after retries","A topic is published to, and each subscriber gets a copy","A topic is the broker software, not a destination"],"correct":2,"explanation":"A topic is a named destination or stream that messages are published to, used for publish/subscribe; a queue stores messages for point-to-point delivery."},
    {"topic":"introduction-to-messaging-queues","section":"Important messaging terminology","question":"A message fails, is attempted three more times, then is parked for a person to look at. Which terms describe \"attempted again\" and \"parked\"?","options":["Retry, then dead-letter queue","Retry, then persistence","Acknowledgement, then persistence","Acknowledgement, then dead-letter queue"],"correct":0,"explanation":"Processing a failed message again is a retry; a destination for messages that cannot be delivered normally is the dead-letter queue."},
    {"topic":"messaging-architecture-and-message-structure","section":"How a message travels through a messaging system","question":"Which step of the message journey failed?","options":["Step 6: the broker never recorded the acknowledgement","Step 4: the consumer could not retrieve it from ORDERS.IN","Step 5: the consumer failed while processing it","Step 2: the producer sent it to a misspelled destination"],"correct":3,"explanation":"The message was created (step 1) but sent to ORDERS.INN, which doesn't exist, so it never reached ORDERS.IN; nothing after step 2 could happen.","code":"11:02:09 shop      customer placed order ORD5521\n11:02:10 producer  created message MSG2201 (ORDER_CREATED)\n11:02:10 producer  send to ORDERS.INN\n11:02:10 broker    destination ORDERS.INN does not exist\n11:02:10 producer  send failed, message discarded\n11:02:11 consumer  polling ORDERS.IN ... no messages\n11:05:00 consumer  polling ORDERS.IN ... no messages\n11:05:00 broker    ORDERS.IN depth 0"},
    {"topic":"messaging-architecture-and-message-structure","section":"How a message travels through a messaging system","question":"At which step is the journey stuck?","options":["Step 1: the producer is not creating messages","Step 4: nothing is retrieving the stored messages","Step 3: the broker is not storing messages","Step 6: acks are recorded but messages stay"],"correct":1,"explanation":"Messages are being sent and stored (depth rising) but none are got and no consumer has the queue open, so step 4, retrieval, is not happening.","code":"Queue INVOICE.Q status at 15:40\n  current depth            1,240\n  messages put (last 1 h)    620\n  messages got (last 1 h)      0\n  open input handles           0\n  oldest message age        2 h 05 m\nProducer log - last send OK at 15:39:58\nInvoice consumer - deployment rolled back at 13:35"},
    {"topic":"messaging-architecture-and-message-structure","section":"How a message travels through a messaging system","question":"Which steps did attempt 1 complete?","options":["Steps 1-3; it failed during step 4 (retrieval)","Steps 1-5; it failed during step 6 (acknowledging)","Steps 1-4; it failed during step 5 (processing)","All six; attempt 2 was a fresh send by the producer"],"correct":2,"explanation":"The consumer retrieved MSG901 (step 4) and failed while charging the card (step 5), so no completion was recorded and the broker made it available again.","code":"16:20:01 consumer  got MSG901 from PAYMENTS.Q\n16:20:01 consumer  parsing payload ... ok\n16:20:02 consumer  charging card for ORD771 ...\n16:20:02 consumer  ERROR card gateway timeout\n16:20:02 consumer  no acknowledgement sent for MSG901\n16:20:32 broker    MSG901 made available again (attempt 2)\n16:20:32 consumer  got MSG901 from PAYMENTS.Q\n16:20:33 consumer  charging card for ORD771 ... ok\n16:20:33 consumer  acknowledged MSG901"},
    {"topic":"messaging-architecture-and-message-structure","section":"How a message travels through a messaging system","question":"What is the correct journey order of these lines?","options":["c, f, a, e, b, d","c, f, a, b, e, d","c, a, f, e, b, d","f, c, a, e, d, b"],"correct":0,"explanation":"Create (c), send (f), store (a), retrieve (e), process (b), record completion (d), the lesson's six steps in order.","code":"(a) broker    stored MSG77 on SHIP.Q (persistent)\n(b) shipper   label printed for ORD77\n(c) orders    built MSG77, type ORDER_PAID\n(d) broker    recorded completion of MSG77\n(e) shipper   took MSG77 from SHIP.Q\n(f) orders    sent MSG77 to SHIP.Q\nLines were copied out of order from three log files.\nEach line is one step of the journey."},
    {"topic":"messaging-architecture-and-message-structure","section":"How a message travels through a messaging system","question":"Which step did the message for ORD3310 never complete?","options":["Step 1: the refund app creating it","Step 6: recording completion after processing","Step 4: the consumer retrieving it","Step 3: the broker accepting and storing it"],"correct":3,"explanation":"The refund app created and sent it, but the broker rejected the put because the queue was full, so it was never accepted and stored (41 stored vs 42 sent).","code":"Ticket - refund for ORD3310 never reached the customer\nFinding 1  refund-app log \"REFUND_REQUESTED for ORD3310 sent\" 09:14\nFinding 2  REFUNDS.Q browse shows no message for ORD3310\nFinding 3  REFUNDS.Q put count 09:00-10:00 is 41\nFinding 4  refund-app sent 42 messages in that hour\nFinding 5  broker log 09:14 \"REFUNDS.Q full, put rejected\"\nFinding 6  refund consumer healthy, reading normally\nLead asks which journey step ORD3310 did not reach"},
    {"topic":"messaging-architecture-and-message-structure","section":"How a message travels through a messaging system","question":"A support engineer restarts the producer whenever an order is \"missing\". This time the order's message is sitting on the queue. Why is a restart the wrong move?","options":["Restarting a producer deletes the queue's messages","The message has already passed the producer's steps","Producers can only be restarted by the broker","A stored message must be re-created before reading"],"correct":1,"explanation":"The message is stored, so steps 1 to 3 worked; the problem is at retrieval or later, on the consumer side, and restarting the producer changes nothing."},
    {"topic":"messaging-architecture-and-message-structure","section":"How a message travels through a messaging system","question":"Which step went wrong, and what did the customer see?","options":["Step 4; the customer got no email","Step 5; the customer got the email once","Step 2; the customer got the email three times","Step 6; the customer got the email twice"],"correct":3,"explanation":"Processing worked but recording completion (step 6) failed, so the broker delivered MSG500 again and the email went out twice.","code":"10:00:00 broker    stored MSG500 on EMAIL.Q\n10:00:02 mailer    got MSG500\n10:00:03 mailer    email sent to customer 41\n10:00:03 mailer    sending acknowledgement ... connection lost\n10:00:33 broker    no acknowledgement for MSG500, delivering again\n10:00:34 mailer    got MSG500\n10:00:35 mailer    email sent to customer 41\n10:00:35 mailer    acknowledged MSG500"},
    {"topic":"messaging-architecture-and-message-structure","section":"How a message travels through a messaging system","question":"Which statement about step 3, \"the messaging system accepts and stores the message\", is false?","options":["It works the same whatever the configuration is","The messaging system, not the consumer, does it","It happens after the producer sends the message","It comes before a consumer can retrieve the message"],"correct":0,"explanation":"The lesson says the system accepts and stores the message \"according to its configuration\", so it does not work the same everywhere."},
    {"topic":"messaging-architecture-and-message-structure","section":"How a message travels through a messaging system","question":"Where are the 38 problem messages failing?","options":["Step 3: the broker storing them","Step 5: inventory processing them","Step 4: inventory retrieving them","Step 2: the order app sending them"],"correct":1,"explanation":"All 500 were created, sent, stored and retrieved; 38 hit errors during processing (step 5), so no completion was recorded for them.","code":"Hourly counts for ORDER_CREATED, 10:00-11:00\n  order app  messages created         500\n  order app  send calls returned OK   500\n  broker     messages stored          500\n  inventory  messages retrieved       500\n  inventory  processed successfully   462\n  inventory  errors logged             38\n  broker     completions recorded     462\nMessages still on queue at 11:00 - 38"},
    {"topic":"messaging-architecture-and-message-structure","section":"How a message travels through a messaging system","question":"Which pairing of journey step and who does it is wrong?","options":["Create the message: producer","Accept and store it: messaging system","Process the message: consumer","Retrieve the message: messaging system"],"correct":3,"explanation":"The consumer retrieves the message (step 4); the messaging system accepts and stores it and records completion."},
    {"topic":"messaging-architecture-and-message-structure","section":"How a message travels through a messaging system","question":"Compared with the lesson's journey, what risk does this consumer design create?","options":["A restart after 2 always charges the card twice","The broker rejects acks sent before processing","A restart after 2 can leave the payment unprocessed","None; acknowledging early is how step 6 works"],"correct":2,"explanation":"In the journey, completion is recorded after processing. Acknowledging first tells the broker the work is done, so a crash before charging loses the payment.","code":"Consumer design v3 (proposed)\n  1  get next message from PAYMENTS.Q\n  2  acknowledge it to the broker straight away\n  3  charge the card\n  4  write the result to the ledger\nReason given - \"acknowledging first keeps the queue short\"\nKnown issue - the pod restarts during deployments\nReviewer asked to compare with the lesson's six steps"},
    {"topic":"messaging-architecture-and-message-structure","section":"Understanding message structure","question":"The refund service reads this message at 10:31 on 3 Nov 2026. What should happen, per its headers?","options":["It is past expiresAt, so it should not be acted on","It is valid for 10 minutes after it is read","It must be resent with a new messageId first","It is valid; expiry applies to the payload only"],"correct":0,"explanation":"Headers describe when a message expires. It expired at 10:25 and was read at 10:31, so it is no longer useful.","code":"{\n  \"messageId\": \"MSG30017\",\n  \"headers\": {\n    \"type\": \"REFUND_REQUESTED\",\n    \"source\": \"returns-app\",\n    \"timestamp\": \"2026-11-03T10:15:00Z\",\n    \"expiresAt\": \"2026-11-03T10:25:00Z\"\n  },\n  \"payload\": {\n    \"orderId\": \"ORD5001\",\n    \"refundAmount\": 40.00,\n    \"currency\": \"USD\"\n  }\n}"},
    {"topic":"messaging-architecture-and-message-structure","section":"Understanding message structure","question":"Which reply answers the request above?","options":["MSG-B10","None, as its correlationId is empty","MSG-B12","MSG-B11"],"correct":3,"explanation":"Correlation information links related messages: MSG-B11 carries correlationId MSG-A91, the request's messageId. The request's own empty correlationId is irrelevant.","code":"Request on PRICE.REQ\n  messageId      MSG-A91\n  correlationId  (none)\n  type           PRICE_QUOTE_REQUEST\n  payload        {\"sku\": \"SKU-7\", \"qty\": 3}\nReplies on PRICE.REPLY\n  messageId MSG-B10  correlationId MSG-A77  total 15.00\n  messageId MSG-B11  correlationId MSG-A91  total 27.00\n  messageId MSG-B12  correlationId MSG-A93  total 9.50"},
    {"topic":"messaging-architecture-and-message-structure","section":"Understanding message structure","question":"Which statement about headers and payload is false?","options":["Headers can say when the message expires","The payload says who sent it and its type","The payload carries the business information","Headers are metadata describing the message"],"correct":1,"explanation":"Who sent the message and what type it is belong in the headers; the payload is the business information being exchanged."},
    {"topic":"messaging-architecture-and-message-structure","section":"Understanding message structure","question":"ORDER_CREATED and ORDER_CANCELLED messages share one destination. Which missing item makes this message ambiguous?","options":["A correlationId linking it to a reply","An expiry time for the message","A type, such as eventType ORDER_CREATED","A second messageId inside the payload"],"correct":2,"explanation":"Headers say what type the message is; without one, the consumer can't tell a created order from a cancelled one with the same fields.","code":"{\n  \"messageId\": \"MSG40002\",\n  \"timestamp\": \"2026-11-20T08:00:00Z\",\n  \"payload\": {\n    \"orderId\": \"ORD5001\",\n    \"customerId\": \"CUST100\",\n    \"amount\": 250.00,\n    \"currency\": \"USD\"\n  }\n}"},
    {"topic":"messaging-architecture-and-message-structure","section":"Understanding message structure","question":"Which field is classified wrongly?","options":["expiresAt","eventType","trackingNumber","sentBy"],"correct":0,"explanation":"Expiration describes the message, so it is header/metadata information; orderId, trackingNumber and carrier are business data.","code":"Field review for SHIPMENT_DISPATCHED\n  messageId       metadata\n  eventType       metadata\n  sentBy          metadata\n  sentAt          metadata\n  expiresAt       payload\n  orderId         payload\n  trackingNumber  payload\n  carrier         payload"},
    {"topic":"messaging-architecture-and-message-structure","section":"Understanding message structure","question":"What is the credit service doing wrong?","options":["It must reply on the same queue as the request","It should reuse the request's id as its messageId","It should put the customer in the messageId","It copies its own messageId into correlationId"],"correct":3,"explanation":"Correlation information links a reply to its request, so each reply's correlationId should be the request's messageId (R-100, R-101), not its own.","code":"Request  messageId R-100  type CREDIT_CHECK  customer CUST9\nRequest  messageId R-101  type CREDIT_CHECK  customer CUST4\nReply    messageId R-500  correlationId R-500  result APPROVED\nReply    messageId R-501  correlationId R-501  result DECLINED\nOrder app log\n  cannot match reply R-500 to any request\n  cannot match reply R-501 to any request\nBoth credit checks stay \"pending\""},
    {"topic":"messaging-architecture-and-message-structure","section":"Understanding message structure","question":"Support wants to link an order, its payment reply and a later refund in one search. Which optional part of a message helps most?","options":["An expiration time","Correlation information","A second payload","A longer message body"],"correct":1,"explanation":"Correlation information is the optional part that links related messages, like the lesson's payment reply linked to its order request."},
    {"topic":"messaging-architecture-and-message-structure","section":"Understanding message structure","question":"Which statement about this message is correct?","options":["Its body says it expires after 300 seconds","The body is metadata; the other lines are business data","MSG77001 and MSG77120 are the same message","It is linked to an earlier message, MSG77001"],"correct":3,"explanation":"CorrelId links it to the related message MSG77001; expiry, sender and type are header metadata, while the body holds the business data.","code":"MsgId      MSG77120\nCorrelId   MSG77001\nMsgType    PAYMENT_RESULT\nPutTime    2026-11-03 10:15:02\nExpiry     300 s\nSender     payments-app\nFormat     JSON (UTF-8)\nBody       {\"orderId\":\"ORD5001\",\"status\":\"PAID\"}"},
    {"topic":"messaging-architecture-and-message-structure","section":"Understanding message structure","question":"A team puts customerId, amount and currency in the headers and leaves the body empty. What is wrong, per the lesson?","options":["Business data belongs in the payload, not headers","Headers can only hold the messageId","Nothing; any field can go in either part","A message with an empty body can't be sent"],"correct":0,"explanation":"Headers describe the message (sender, type, expiry); the payload is the business information being exchanged."},
    {"topic":"messaging-architecture-and-message-structure","section":"Example JSON payload","question":"The consumer logs a serialization error for this message. What causes it?","options":["99.50 must be written in quotes","The orderId line has no comma after it","\"messageId\" must be a number, not text","\"currency\" must be the first field"],"correct":1,"explanation":"JSON fields must be separated by commas; the missing comma after \"ORD5002\" makes the payload impossible to interpret. Unquoted 99.50 is valid JSON.","code":"{\n  \"messageId\": \"MSG10002\",\n  \"eventType\": \"ORDER_CREATED\",\n  \"orderId\": \"ORD5002\"\n  \"customerId\": \"CUST100\",\n  \"amount\": 99.50,\n  \"currency\": \"USD\"\n}"},
    {"topic":"messaging-architecture-and-message-structure","section":"Example JSON payload","question":"What do these three received messages show?","options":["All three are one message delivered three times","1 and 3 are one message because orderId matches","They are three unrelated orders for three customers","1 and 2 are one message sent twice; 3 is a new send"],"correct":3,"explanation":"messageId identifies the message: 1 and 2 share MSG10001 (one message delivered twice); 3 has its own messageId, a separate message about the same order.","code":"[\n  {\"messageId\": \"MSG10001\", \"eventType\": \"ORDER_CREATED\",\n   \"orderId\": \"ORD5001\", \"amount\": 250.00, \"currency\": \"USD\"},\n  {\"messageId\": \"MSG10001\", \"eventType\": \"ORDER_CREATED\",\n   \"orderId\": \"ORD5001\", \"amount\": 250.00, \"currency\": \"USD\"},\n  {\"messageId\": \"MSG10007\", \"eventType\": \"ORDER_CREATED\",\n   \"orderId\": \"ORD5001\", \"amount\": 250.00, \"currency\": \"USD\"}\n]"},
    {"topic":"messaging-architecture-and-message-structure","section":"Example JSON payload","question":"What happens to stock for ORD6001?","options":["Stock is reserved twice, once per spelling","Stock is reserved; eventType ignores letter case","Nothing is reserved: the agreed format changed","The broker turns OrderCreated into ORDER_CREATED"],"correct":2,"explanation":"eventType says what happened, and the consumer depends on the agreed value; the producer changed it on its own, so the consumer doesn't recognise the event.","code":"Producer (v2) now sends\n{\n  \"messageId\": \"MSG20001\",\n  \"eventType\": \"OrderCreated\",\n  \"orderId\": \"ORD6001\",\n  \"amount\": 75.00,\n  \"currency\": \"USD\"\n}\nInventory consumer rule\n  act only when eventType equals \"ORDER_CREATED\""},
    {"topic":"messaging-architecture-and-message-structure","section":"Example JSON payload","question":"Payment's agreed schema says amount is a number such as 250.00. The JSON itself parses. What happens?","options":["Payment can't interpret amount: a serialization error","Nothing; JSON accepts numbers inside quotes","The broker rejects it at step 3 as bad JSON","Payment charges 25000 by dropping the comma"],"correct":0,"explanation":"The text \"250,00\" isn't the number the schema promises, so the consumer can't interpret the payload, which the lesson calls a serialization error.","code":"{\n  \"messageId\": \"MSG10003\",\n  \"eventType\": \"ORDER_CREATED\",\n  \"orderId\": \"ORD5003\",\n  \"customerId\": \"CUST212\",\n  \"amount\": \"250,00\",\n  \"currency\": \"USD\"\n}"},
    {"topic":"messaging-architecture-and-message-structure","section":"Example JSON payload","question":"The order app sometimes re-sends an order as a new message with a new messageId. Which field should payment record to avoid charging twice?","options":["messageId","currency","eventType","orderId"],"correct":3,"explanation":"A re-send has a different messageId but the same orderId; recording processed orderIds catches it, as the lesson's idempotency example suggests."},
    {"topic":"messaging-architecture-and-message-structure","section":"Example JSON payload","question":"The payment consumer needs to know how much, in what money, and for which order. Which fields give it that?","options":["amount, messageId, eventType","amount, currency, orderId","customerId, currency, eventType","amount, customerId, messageId"],"correct":1,"explanation":"How much is amount, in what money is currency, and which order is orderId; messageId identifies the message, not the order.","code":"{\n  \"messageId\": \"MSG10001\",\n  \"eventType\": \"ORDER_CREATED\",\n  \"orderId\": \"ORD5001\",\n  \"customerId\": \"CUST100\",\n  \"amount\": 250.00,\n  \"currency\": \"USD\"\n}"},
    {"topic":"messaging-architecture-and-message-structure","section":"Example JSON payload","question":"What does this consumer print?","options":["charge 250.00 USD for ORD5001","skip duplicate MSG10001","charge 250 USD for ORD5001","charge 250 USD for MSG10001"],"correct":2,"explanation":"MSG10001 isn't in the set, the event is ORDER_CREATED, and the number 250.00 prints as 250; the order is identified by orderId.","code":"const raw = '{\"messageId\":\"MSG10001\",\"eventType\":\"ORDER_CREATED\",' +\n  '\"orderId\":\"ORD5001\",\"amount\":250.00,\"currency\":\"USD\"}';\nconst msg = JSON.parse(raw);\nconst seen = new Set([\"MSG09999\"]);\nif (seen.has(msg.messageId)) {\n  console.log(\"skip duplicate\", msg.messageId);\n} else if (msg.eventType === \"ORDER_CREATED\") {\n  seen.add(msg.messageId);\n  console.log(\"charge\", msg.amount, msg.currency, \"for\", msg.orderId);\n}"},
    {"topic":"messaging-architecture-and-message-structure","section":"Example JSON payload","question":"Which statement about the lesson's example payload is false?","options":["eventType is business data, just like amount","eventType says what happened, e.g. ORDER_CREATED","messageId identifies this particular message","orderId, amount and currency are business data"],"correct":0,"explanation":"The lesson separates them: messageId identifies the message, eventType says what happened, and the remaining fields are the business data."},
    {"topic":"messaging-architecture-and-message-structure","section":"Producers, destinations and consumers","question":"What is the root cause?","options":["The eventType should be ORDER_UPDATED","The warehouse consumer can't read JSON at all","MSG10010 went to the wrong destination","The producer broke the agreed format: order_id"],"correct":3,"explanation":"Both sides depend on the message structure; the producer renamed orderId to order_id, so the consumer couldn't interpret it.","code":"Producer sends\n  {\"messageId\":\"MSG10010\",\"eventType\":\"ORDER_CREATED\",\n   \"order_id\":\"ORD5010\",\"amount\":120.00,\"currency\":\"USD\"}\nWarehouse consumer reads the field orderId\nWarehouse log\n  10:01:02 received MSG10010 ORDER_CREATED\n  10:01:02 orderId is missing, cannot look up the order\n  10:01:02 message moved to WAREHOUSE.DLQ"},
    {"topic":"messaging-architecture-and-message-structure","section":"Producers, destinations and consumers","question":"Payment moved and scaled out as shown. Which order-app setting must change?","options":["mq.destination, to point at pay-07","Neither of them","mq.format, to a version for three hosts","Both, since the payment hosts changed"],"correct":1,"explanation":"The producer only needs to know the destination and format, both unchanged; the consumer can be moved and scaled without the producer changing.","code":"order-app.properties\n  mq.destination = ORDERS.IN\n  mq.format      = order-v1 (JSON)\npayment-app.properties (before)\n  mq.source = ORDERS.IN    host = pay-01\npayment-app.properties (after)\n  mq.source = ORDERS.IN    host = pay-07, pay-08, pay-09\nDestination and format were not changed by the move."},
    {"topic":"messaging-architecture-and-message-structure","section":"Producers, destinations and consumers","question":"What is the best fix, in line with the lesson?","options":["Restart the broker so that it adds taxCode","Move the payment consumer to a new queue","Delete the messages so that new ones arrive","Agree v2 with the producer before relying on it"],"correct":3,"explanation":"Both sides depend on the shared schema; the consumer changed it alone, so the payloads can't be interpreted. The change must be agreed with the producer.","code":"Schema order-v1 (agreed)    orderId, customerId, amount, currency\nSchema order-v2 (consumer)  orderId, customerId, amount, currency,\n                            taxCode (required)\nDeployed today\n  payment consumer  expects order-v2\n  order producer    still sends order-v1\nPayment log\n  10:02 cannot interpret MSG10044, missing taxCode\n  10:02 cannot interpret MSG10045, missing taxCode"},
    {"topic":"messaging-architecture-and-message-structure","section":"Producers, destinations and consumers","question":"Which statement about decoupling is false?","options":["The producer must know which consumers read it","Either side can restart without the other changing","The consumer needn't know who sent the message","Both sides must agree on destination and format"],"correct":0,"explanation":"The producer only needs to know the destination, not who will read the message."},
    {"topic":"messaging-architecture-and-message-structure","section":"Producers, destinations and consumers","question":"What kind of problem is this?","options":["A broker outage: INVOICE.Q rejects messages","A serialization error: the two formats differ","A retrieval failure: invoice-svc can't reach the queue","An ordering problem: body came before headers"],"correct":1,"explanation":"The message was retrieved but the consumer can't interpret a payload in a format it doesn't expect, a serialization error.","code":"Producer   billing-legacy (sending since 2019)\nBody sent  ORD5011;80.00;USD  (fixed text format)\nConsumer   invoice-svc (built 2026), expects JSON order-v1\ninvoice-svc log\n  14:00:01 got MSG55001 from INVOICE.Q\n  14:00:01 cannot deserialize body, unexpected token 'O'\n  14:00:01 MSG55001 not processed\nQueue INVOICE.Q is healthy; depth rising"},
    {"topic":"messaging-architecture-and-message-structure","section":"Producers, destinations and consumers","question":"Two teams agree on destination ORDERS.IN and the JSON format order-v1. What can the producer team now do without asking the consumer team?","options":["Rename orderId to id in the payload","Start sending to ORDERS.IN2 instead","Switch the payload from JSON to XML","Restart or scale out the producer"],"correct":3,"explanation":"Either side can be changed, scaled or restarted freely as long as the destination and message structure stay as agreed; the other three break that agreement."},
    {"topic":"messaging-architecture-and-message-structure","section":"Producers, destinations and consumers","question":"Which statement about this producer is true?","options":["It sends the message straight to the payment app","JSON.stringify makes the message persistent","It names the destination, not who will read it","It must wait until a consumer has processed it"],"correct":2,"explanation":"The producer only needs the destination and the format (serialized to JSON); it does not know who will read the message.","code":"// order-app producer\nconst message = {\n  messageId: \"MSG10020\",\n  eventType: \"ORDER_CREATED\",\n  orderId: \"ORD5020\",\n  amount: 250.0,\n  currency: \"USD\",\n};\nbroker.send(\"ORDERS.IN\", JSON.stringify(message));\nconsole.log(\"sent\", message.messageId, \"to ORDERS.IN\");"},
    {"topic":"messaging-architecture-and-message-structure","section":"Producers, destinations and consumers","question":"What does this proposal give up?","options":["Decoupling: order-app must change when they move","Integration: only one app may then read ORDERS.IN","Persistence: HTTP posts make ORDERS.IN non-persistent","Async sending: queues can't carry the same JSON"],"correct":0,"explanation":"Posting to named hosts makes the producer depend on who reads the order, so every move or split of payment or stock forces an order-app change.","code":"order-app config (proposed)\n  send ORDER_CREATED to ORDERS.IN\n  also post the same order to http://pay-01:8080/orders\n  also post the same order to http://stock-02:8080/orders\nReason given\n  \"so we know the payment and stock apps got it\"\nPayment moves to pay-07 next week.\nStock is being split into two services."},
    {"topic":"messaging-architecture-and-message-structure","section":"Producers, destinations and consumers","question":"Which change needs the producer and consumer teams to coordinate?","options":["Restarting the consumer for patching","Adding two more consumer instances","Moving the producer to a new server","Making amount a string instead of a number"],"correct":3,"explanation":"Both sides depend on the message format, so changing a field's type must be agreed; restarts, scaling and moves don't affect the other side."},
    {"topic":"messaging-architecture-and-message-structure","section":"Why should you know this?","question":"Which PAYMENT_RESULT answers ORD5001's payment request?","options":["MSG30390","MSG30310","MSG30311","Both PAYMENT_RESULT messages"],"correct":1,"explanation":"MSG30310's correlationId is MSG20044, the payment request for this order; MSG30390 points to MSG20051, a different request.","code":"Support trace for ORD5001 (built by searching headers)\n  09:00:01 ORDER_CREATED    messageId MSG10001\n  09:00:02 PAYMENT_REQUEST  messageId MSG20044 correlationId MSG10001\n  09:00:05 PAYMENT_RESULT   messageId MSG30310 correlationId MSG20044\n  09:00:06 STOCK_RESERVED   messageId MSG30311 correlationId MSG10001\n  09:00:09 PAYMENT_RESULT   messageId MSG30390 correlationId MSG20051\n  09:00:10 EMAIL_SENT       messageId MSG30400 correlationId MSG10001\nAll times are from the broker's put timestamps."},
    {"topic":"messaging-architecture-and-message-structure","section":"Why should you know this?","question":"A developer designs ORDER_CREATED for the payment and inventory teams. What matters most for both teams?","options":["A destination name that includes each team's name","Sending it directly to each team's servers","An ID, headers and a clear, agreed JSON payload","Leaving the format open so each team can adapt"],"correct":2,"explanation":"The lesson's first use case: a message with an ID, headers and a clear JSON payload that both teams can read and rely on."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message delivery guarantees","question":"Which delivery model is this, and what went wrong?","options":["At-most-once: MSG3 was lost","At-least-once: MSG3 was duplicated","Exactly-once: MSG3 was protected","At-least-once: MSG3 will come back later"],"correct":0,"explanation":"Each message is delivered zero or one time; MSG3 was acknowledged and then never processed, the message loss at-most-once risks.","code":"Consumer settings - acknowledge on receipt, no redelivery\n10:00:00  got MSG1  ack sent  processed OK\n10:00:01  got MSG2  ack sent  processed OK\n10:00:02  got MSG3  ack sent  consumer crashed while processing\n10:00:30  consumer restarted\n10:00:31  got MSG4  ack sent  processed OK\n10:00:32  got MSG5  ack sent  processed OK\nMSG3 is never delivered again; its customer opens a ticket."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message delivery guarantees","question":"What is SKU-4's stock after 11:00:40, and which concern does it show?","options":["44; duplicate processing under at-least-once","43; message loss under at-most-once","44; nothing went wrong under exactly-once","43; duplicate processing under at-least-once"],"correct":3,"explanation":"MSG8 was delivered and processed twice: 50 - 2 - 1 - 1 - 3 = 43 instead of 44, the duplicate processing at-least-once risks.","code":"Consumer settings - acknowledge after processing, redeliver if no ack\nConsumer has no duplicate check. Stock for SKU-4 at 11:00 is 50.\nAll messages below are for SKU-4.\n11:00:00  got MSG7  processed (stock -2)  ack sent\n11:00:05  got MSG8  processed (stock -1)  ack lost, network blip\n11:00:35  got MSG8  processed (stock -1)  ack sent\n11:00:40  got MSG9  processed (stock -3)  ack sent\nSupport compares the stock figure with the warehouse count."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message delivery guarantees","question":"A \"user is typing\" indicator is sent several times a second, and dropping one now and then is harmless. Which model fits, and which risk is accepted?","options":["At-least-once, accepting duplicate indicators","At-most-once, accepting the odd lost indicator","Exactly-once, accepting the setup effort","At-most-once, accepting duplicate indicators"],"correct":1,"explanation":"At-most-once delivers zero or one time; its concern, occasional loss, doesn't matter here. Duplicates are not the risk of at-most-once."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message delivery guarantees","question":"Which statement about delivery models is false?","options":["At-most-once may deliver a message zero times","At-least-once may deliver a message more than once","Exactly-once needs correct configuration and design","At-least-once processes each message one time only"],"correct":3,"explanation":"At-least-once may deliver more than once, so duplicate processing is its main concern."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message delivery guarantees","question":"Which reading is consistent with the lesson's delivery models?","options":["A fits at-most-once; B fits at-least-once","A fits at-least-once; B fits at-most-once","B fits exactly-once, since nothing was lost","C proves that system is exactly-once"],"correct":0,"explanation":"Zero-or-one deliveries (with a 0) is at-most-once; one-or-more (with 2 and 3) is at-least-once. A failure-free day proves nothing about C's model.","code":"Deliveries per message over one day\n            MSG1  MSG2  MSG3  MSG4  MSG5\n  System A     1     1     0     1     1\n  System B     1     2     1     1     3\n  System C     1     1     1     1     1\nSystem C ran on a test day with no failures at all.\nProducers sent each message once.\nConsumers record every delivery they receive."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message delivery guarantees","question":"A team switches its email notifications from at-least-once to at-most-once to stop duplicate emails. Which new risk do they accept?","options":["Emails will be sent three or more times","Some emails may never be sent at all","Emails will arrive in reverse order","Emails will need an idempotency check"],"correct":1,"explanation":"At-most-once removes duplicates but its main concern is message loss: a message may be delivered zero times."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message delivery guarantees","question":"With no duplicate check, what happens after the pod restarts?","options":["MSG6611 is lost and ORD912 is never charged","MSG6611 comes back but the charge is skipped","MSG6611 is acknowledged automatically on restart","MSG6611 comes back and ORD912 is charged twice"],"correct":3,"explanation":"The card was charged but no acknowledgement was recorded, so the message is redelivered (at-least-once) and, with no idempotency check, charged again.","code":"payment-consumer steps\n  read message from PAY.Q\n  charge card through the gateway\n  write ledger row\n  acknowledge message to the broker\nBroker redelivers any message that has no acknowledgement.\nIncident 02:14 - pod killed right after \"write ledger row\"\nMessage involved - MSG6611 for ORD912, amount 80.00"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message delivery guarantees","question":"This simulates a broker that redelivers unacknowledged messages. What is printed, and what does it show?","options":["ABBC: a duplicate under at-least-once","ABC: nothing lost and nothing repeated","ABCB: a duplicate under at-least-once","ACB: B was lost and then found again"],"correct":2,"explanation":"B is processed, its ack is lost, and it is put back at the end, so it is processed again after C: ABCB, a duplicate as at-least-once allows.","code":"const queue = [\"A\", \"B\", \"C\"];\nconst log = [];\nlet ackLostOnce = true;\nwhile (queue.length > 0) {\n  const msg = queue.shift();\n  log.push(msg); // processed\n  if (msg === \"B\" && ackLostOnce) { // ack for B is lost\n    ackLostOnce = false;\n    queue.push(msg); // broker redelivers B later\n  }\n}\nconsole.log(log.join(\"\"));"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Exactly-once is not automatic","question":"Which team note shows a misunderstanding?","options":["Ledger postings","Page-view counters","Card payments","Order emails"],"correct":0,"explanation":"Exactly-once needs correct configuration and application design; a broker setting alone doesn't make business processing exactly-once.","code":"Flow                  Model chosen     Team note\n  card payments       at-least-once    consumer dedupes by orderId\n  page-view counters  at-most-once     a lost view now and then is fine\n  ledger postings     exactly-once     \"broker setting on, done\"\n  order emails        at-least-once    duplicate check on messageId\nReview date 2026-11-28\nFlow owner - payments platform\nArchitect review - one note shows a misunderstanding."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Exactly-once is not automatic","question":"MSG2 is the producer re-sending the same ORD5 order. What is printed, and is the customer safe?","options":["200: MSG1 was charged twice before being recorded","100: the check stopped both repeats of ORD5","300: the Set does not stop any repeat at all","200: the re-send got past a check keyed on messageId"],"correct":3,"explanation":"The second MSG1 is skipped, but MSG2 has a new messageId, so ORD5 is charged again (200). Recording orderId would have caught it.","code":"const processed = new Set();\nlet charged = 0;\nfunction handle(msg) {\n  if (processed.has(msg.messageId)) return \"skip\";\n  processed.add(msg.messageId);\n  charged += msg.amount;\n  return \"charged\";\n}\nhandle({ messageId: \"MSG1\", orderId: \"ORD5\", amount: 100 });\nhandle({ messageId: \"MSG1\", orderId: \"ORD5\", amount: 100 });\nhandle({ messageId: \"MSG2\", orderId: \"ORD5\", amount: 100 });\nconsole.log(charged);"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Exactly-once is not automatic","question":"What does this consumer print?","options":["540","290","790","250"],"correct":1,"explanation":"M1 (250) and M3 (40) count; M2 is a cancellation and the second M1 is a repeat the idempotency check skips: 290.","code":"const batch = [\n  { messageId: \"M1\", eventType: \"ORDER_CREATED\", amount: 250 },\n  { messageId: \"M2\", eventType: \"ORDER_CANCELLED\", amount: 250 },\n  { messageId: \"M3\", eventType: \"ORDER_CREATED\", amount: 40 },\n  { messageId: \"M1\", eventType: \"ORDER_CREATED\", amount: 250 },\n];\nconst done = new Set();\nlet total = 0;\nfor (const m of batch) {\n  if (m.eventType !== \"ORDER_CREATED\" || done.has(m.messageId)) continue;\n  done.add(m.messageId);\n  total += m.amount;\n}\nconsole.log(total);"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Exactly-once is not automatic","question":"Which consumer is idempotent?","options":["One that retries a failed charge until it works","One that acknowledges each message on arrival","One that records each orderId and ignores repeats","One that handles messages strictly in arrival order"],"correct":2,"explanation":"An idempotent consumer gives the same result however often it sees a message, for example by recording each processed orderId or messageId."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Exactly-once is not automatic","question":"Why did the customer get 60.00 back?","options":["The check runs after the refund, so it can't stop it","At-least-once never delivers a message twice","Step 4 should come first to stop duplicates","done_table should store the amount, not the id"],"correct":0,"explanation":"The duplicate check must come before the side effect; here the refund is sent at step 1 on every delivery. Acknowledging first would risk losing refunds instead.","code":"on message m from REFUND.Q\n  step 1  send a refund of m.amount to the customer's card\n  step 2  stop here when m.messageId is already in done_table\n  step 3  insert m.messageId into done_table\n  step 4  acknowledge m\nDelivery model - at-least-once\nLast night MSG880 (refund 30.00) was delivered twice\nCustomer complaint - refunded twice"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Exactly-once is not automatic","question":"This consumer is meant to ignore repeats. What does it print?","options":["ship ORD1, ship ORD2, skip ORD1","ship ORD1, ship ORD2, ship ORD1","ship ORD1, skip ORD2, ship ORD1","ship ORD1, skip ORD2, skip ORD1"],"correct":3,"explanation":"It records customerId, so the customer's second, genuine order ORD2 is skipped too; the check should use messageId or orderId.","code":"const seen = new Set();\nconst results = [];\nconst msgs = [\n  { messageId: \"M1\", orderId: \"ORD1\", customerId: \"C9\" },\n  { messageId: \"M2\", orderId: \"ORD2\", customerId: \"C9\" },\n  { messageId: \"M1\", orderId: \"ORD1\", customerId: \"C9\" },\n];\nfor (const m of msgs) {\n  if (seen.has(m.customerId)) { results.push(\"skip \" + m.orderId); continue; }\n  seen.add(m.customerId);\n  results.push(\"ship \" + m.orderId);\n}\nconsole.log(results.join(\", \"));"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Exactly-once is not automatic","question":"A bank wants no lost payments and no double charges. Which design fits the lesson?","options":["At-most-once delivery plus extra retries in the app","At-least-once delivery plus an idempotent consumer","An exactly-once broker setting with no app changes","At-most-once delivery plus a persistent queue"],"correct":1,"explanation":"At-least-once avoids loss, and idempotency stops the duplicates it can cause; exactly-once is not automatic from a broker setting alone."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Exactly-once is not automatic","question":"What total does the consumer charge for these four messages?","options":["60.00","75.00","85.00","50.00"],"correct":3,"explanation":"MSG1 charges 10.00 and records ORD5002; MSG2 (ORD5001) and MSG3 (ORD5002) are repeats; MSG4 charges 40.00: 50.00.","code":"done_table (orderIds already processed)\n  ORD5001\n  ORD5003\nIncoming on PAY.Q, in this order\n  MSG1  ORD5002  amount 10.00\n  MSG2  ORD5001  amount 25.00\n  MSG3  ORD5002  amount 10.00\n  MSG4  ORD5004  amount 40.00\nThe consumer adds the orderId after each successful charge."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message persistence","question":"Which messages are most likely waiting at 06:00?","options":["MSG1 and MSG3","All four of them","MSG2 and MSG4","None; a restart clears every queue"],"correct":0,"explanation":"Persistent messaging lets messages survive interruptions such as a broker restart; non-persistent ones are not protected that way.","code":"Queue PAY.Q before the broker restart at 03:00\n  MSG1  persistent      payment 120.00\n  MSG2  non-persistent  payment  15.00\n  MSG3  persistent      payment  60.00\n  MSG4  non-persistent  status ping\nBroker restarted for patching, 03:00-03:04\nConsumer starts at 06:00\nRetention is long enough for all messages"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message persistence","question":"What will the processing app most likely find at 07:00?","options":["All of them; persistence keeps messages forever","None; they outlived the 2-hour retention","Only the last one, stored at 23:50","All of them, but each marked as a duplicate"],"correct":1,"explanation":"Messages are kept according to persistence and retention configuration; even the 23:50 message passed its 2-hour retention at 01:50.","code":"Destination TXN.EVENTS\n  persistence      on\n  retention        2 hours\nOvernight\n  22:00  processing app stopped for a release\n  22:10  first transaction message stored\n  23:50  last transaction message stored\n  07:00  processing app started"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message persistence","question":"Which statement about persistence is false?","options":["It lets messages survive certain interruptions","How long messages are kept depends on retention","It lets an offline consumer process messages later","It keeps every message through any failure at all"],"correct":3,"explanation":"The lesson says persistence lets messages survive \"certain\" interruptions, according to persistence and retention configuration, not every failure."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message persistence","question":"A team turns persistence off for payment messages to gain speed. Which risk do they take on?","options":["Payments will be processed twice each","Payments will be delivered out of order","Payments may vanish in a broker interruption","Payments will need a new message format"],"correct":2,"explanation":"Persistence is what lets messages survive interruptions; without it, a payment waiting for an offline processor can be lost."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message persistence","question":"Which change best addresses the root cause?","options":["Send refund messages as persistent","Add more refund consumers","Move refunds to at-most-once delivery","Raise retention from 7 to 30 days"],"correct":0,"explanation":"The requests were non-persistent, so the reboot lost them; retention was already ample and more consumers wouldn't help while they were offline.","code":"Incident review INC-902\n  queue          REFUND.Q\n  message type   non-persistent\n  retention      7 days\n  what happened  broker host rebooted at 04:10\n  impact         38 refund requests gone after reboot\n  consumer       offline 04:00-05:00 (planned)\nProposed fixes are listed in the options"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message persistence","question":"Persistence is turned on. Can a consumer still process the same message twice?","options":["Only if retention is shorter than one day","No; persistent messages are delivered exactly once","No; persistence turns at-least-once into at-most-once","Yes; persistence is about surviving outages, not duplicates"],"correct":3,"explanation":"Persistence keeps messages through interruptions; duplicates depend on the delivery model and idempotency, which persistence doesn't change."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message ordering","question":"Why could ORD7 DISPATCHED be processed before ORD7 CREATED?","options":["Kafka broke its guarantee inside partition 0","It is in another partition; order holds within one","Kafka orders by timestamp, so t=5 must be last","The consumer read partition 0 backwards"],"correct":1,"explanation":"Kafka guarantees order within a partition, not across a multi-partition topic; ORD7's events within partition 0 stayed in order.","code":"Topic order-events (Kafka), 3 partitions\n  partition 0  ORD7 CREATED (t=1)  ORD7 PAID (t=4)\n  partition 1  ORD9 CREATED (t=2)  ORD9 PAID (t=3)\n  partition 2  ORD7 DISPATCHED (t=5)\nConsumers read the three partitions in parallel\nObserved processing order\n  ORD9 CREATED, ORD7 DISPATCHED, ORD9 PAID,\n  ORD7 CREATED, ORD7 PAID"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message ordering","question":"Which pair is guaranteed to be processed in the order it was sent?","options":["PAY-1 before PAY-3","PAY-3 before PAY-7","PAY-2 before PAY-6","PAY-4 before PAY-5"],"correct":2,"explanation":"Only PAY-2 and PAY-6 share a partition (p1), and order is guaranteed only within a partition; the other pairs sit in different partitions.","code":"Topic payments (Kafka), 4 partitions\n  p0  PAY-1 (CUST1)   PAY-5 (CUST3)\n  p1  PAY-2 (CUST2)   PAY-6 (CUST2)\n  p2  PAY-3 (CUST1)\n  p3  PAY-4 (CUST4)   PAY-7 (CUST1)\nProducer sent PAY-1 to PAY-7 in number order.\nOne consumer reads each partition.\nThe question is about processing order only."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message ordering","question":"Which statement about message ordering is false?","options":["Kafka orders every message across a whole topic","Technologies differ in the ordering they guarantee","Ordering is the sequence messages are processed in","Kafka guarantees order within one partition"],"correct":0,"explanation":"Kafka ordering is guaranteed within a partition, not across an entire multi-partition topic."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message ordering","question":"Which step of the lesson's business sequence went wrong?","options":["None; the retry was simply a duplicate","Dispatch happened before the warehouse got it","The order was created after it was dispatched","The payment was processed before the order existed"],"correct":3,"explanation":"The lesson warns that processing the payment before the order is created can make the process fail, exactly what the first error shows.","code":"Warehouse consumer log for ORD5050\n  08:00:01  PAYMENT_RECEIVED    -> error, order not found\n  08:00:01  PAYMENT_RECEIVED    moved to retry\n  08:00:02  ORDER_CREATED       -> order saved\n  08:00:31  PAYMENT_RECEIVED    (retry 1) -> marked paid\n  08:00:40  WAREHOUSE_RECEIVED  -> pick list created\n  08:05:00  DISPATCHED          -> parcel shipped\nEvents came from three producers onto one destination"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message ordering","question":"To go faster, a team spreads one order's events across many Kafka partitions. Which risk does the lesson point to?","options":["Each event will be delivered to every partition","The order's events may be processed out of sequence","The topic will lose events whenever it is restarted","Partitions will turn the events into duplicates"],"correct":1,"explanation":"Kafka keeps order only within a partition, so one order's events in different partitions can be processed in any order."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message ordering","question":"What processing order does the lesson's business sequence require?","options":["2, 4, 3, 1","2, 3, 1, 4","3, 2, 4, 1","2, 3, 4, 1"],"correct":3,"explanation":"Create the order, pay for it, the warehouse receives it, then dispatches it: events 2, 3, 4, 1.","code":"Events for ORD8001 in the order they were processed\n  1  WAREHOUSE_DISPATCHED   warehouse\n  2  ORDER_CREATED          shop\n  3  PAYMENT_TAKEN          payments\n  4  WAREHOUSE_RECEIVED     warehouse\nEach event took under 1 second to process\nAll four events were delivered once\nSupport wants the sequence the business needs"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message ordering","question":"Why would the proposed fix work?","options":["Kafka keeps order within a single partition","Fewer partitions make Kafka order the topic","One partition per order stops all duplicates","Round-robin is what breaks persistence"],"correct":0,"explanation":"Ordering is guaranteed within a partition, so putting all of one order's events in the same partition keeps them in sequence.","code":"Producer config, topic order-events (6 partitions)\n  partition chosen   round-robin per message\nEvents for ORD300 written\n  CREATED   -> partition 4\n  PAID      -> partition 1\n  PACKED    -> partition 5\nConsumers sometimes see PAID before CREATED\nProposed fix - send all events of one order to one partition"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Message ordering","question":"A team moves a flow to a different messaging technology and assumes its ordering will behave the same. Why is that risky?","options":["Ordering only exists in Kafka","Technologies give different ordering guarantees","Order is always random in other technologies","Ordering only matters for at-most-once"],"correct":1,"explanation":"The lesson says different technologies provide different ordering guarantees, so the new one must be checked, not assumed."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Practical exercise: order processing","question":"Which results fit the exercise's model answer?","options":["A: all 100 accepted; B: orders fail or wait","B accepts all 100 but loses them at 12:10","A and B both accept all 100 without errors","A: orders fail or wait; B: all 100 accepted"],"correct":3,"explanation":"With synchronous calls orders fail or wait during the outage; with a queue the orders are stored and the order app keeps working.","code":"Exercise run - 100 orders between 12:00 and 12:10\nInventory service down 12:00-12:10\nDesign A (sync call to inventory, 5 s timeout)\n  orders accepted      ?\n  customer errors      ?\nDesign B (orders put on INVENTORY.Q, persistent)\n  orders accepted      ?\n  customer errors      ?"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Practical exercise: order processing","question":"A team proposes keeping the 100 orders in the order app's memory until inventory is back. What is the weakness compared with the model answer?","options":["Inventory couldn't read orders from memory faster","Memory makes the order app synchronous again","The orders are lost if the order app restarts","Orders in memory would reach inventory twice"],"correct":2,"explanation":"The model answer stores the orders persistently on a queue (or topic) so they survive interruptions; in-app memory doesn't."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Practical exercise: order processing","question":"After the outage, inventory runs two instances to clear the backlog, and each order must reduce stock once. Which pattern should they read with?","options":["Point-to-point: they compete for the orders","Pub/sub: each instance gets every order","Pub/sub: with one instance per partition","Point-to-point: each order to both instances"],"correct":0,"explanation":"Point-to-point lets several consumers share a queue's work while each message goes to only one of them, so stock is reduced once per order."},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Exercise model answer","question":"After attempt 4, where is ORD5077, and why?","options":["Back on INVENTORY.Q, to be retried forever","Sent back to the order app to be re-created","Deleted, since it failed four times in a row","On INVENTORY.DLQ, waiting to be investigated"],"correct":3,"explanation":"A message that keeps failing is retried a limited number of times (1 attempt + 3 retries) and then moved to a dead-letter queue for investigation.","code":"Retry policy on INVENTORY.Q - 3 retries, then INVENTORY.DLQ\nEach retry waits 30 s\nORD5077  attempt 1  error, unknown SKU \"XX-9\"\nORD5077  attempt 2  error, unknown SKU \"XX-9\"\nORD5077  attempt 3  error, unknown SKU \"XX-9\"\nORD5077  attempt 4  error, unknown SKU \"XX-9\"\nORD5078  attempt 1  ok\nORD5079  attempt 1  ok"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Exercise model answer","question":"What does 12:10 to 12:14 show, per the model answer?","options":["The order app resending the 100 orders","Inventory working through the stored backlog","Orders expiring because inventory was down","The queue moving orders to the dead-letter queue"],"correct":1,"explanation":"The stored orders waited on the queue; when inventory came back it worked through the backlog until the depth reached 0.","code":"INVENTORY.Q depth (100 orders arrived 12:00-12:10)\n  12:00  0\n  12:05  52\n  12:10  100   inventory service back online\n  12:11  71\n  12:12  38\n  12:13  9\n  12:14  0"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Exercise model answer","question":"Which point contradicts the model answer?","options":["Point 2: the orders are held in memory instead","Point 3: the order app must pause in the outage","Point 5: it goes to a DLQ after limited retries","Point 1: sync calls simply queue up the orders"],"correct":2,"explanation":"The model answer retries a failing message a limited number of times and then moves it to a dead-letter queue; the other points match it.","code":"Team's summary of the exercise\n  1  sync calls - orders fail or wait while inventory is down\n  2  queue - the 100 orders are stored persistently\n  3  queue - the order app keeps accepting orders\n  4  recovery - inventory works through the backlog\n  5  poison order - retried until it finally succeeds\n  6  concepts - decoupling, persistence, asynchronous, retry\nReviewer notes one point contradicts the model answer"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Exercise model answer","question":"Which support plan follows the model answer?","options":["b: investigate, fix the data, then reprocess","a: delete them so the alert clears","c: raise the retry limit and replay them","None; DLQ messages can't be looked at"],"correct":0,"explanation":"Messages are moved to the dead-letter queue for investigation; deleting loses two orders and more retries can't fix bad data.","code":"INVENTORY.DLQ after the outage\n  ORD5077  reason unknown SKU \"XX-9\"   attempts 4\n  ORD5091  reason quantity -2          attempts 4\nINVENTORY.Q depth is 0\nInventory processed 98 of the 100 orders\nSupport plan options\n  a  delete both DLQ messages to clear the alert\n  b  investigate both, fix the data, then reprocess\n  c  raise the retry limit to 100 and replay them"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Why should you know this?","question":"How much was the customer charged in total, and what stopped more?","options":["500.00; at-least-once delivered it twice","0.00; the failed ack cancelled the charge","250.00; the broker deleted the duplicate","250.00; the idempotency check skipped it"],"correct":3,"explanation":"The message was delivered twice, but the consumer recorded ORD5001 and ignored the repeat, the lesson's first use case.","code":"payment-consumer log (at-least-once)\n  10:00:00  got MSG10001  order ORD5001  amount 250.00\n  10:00:01  ORD5001 not in processed list -> charged 250.00\n  10:00:01  ORD5001 added to processed list\n  10:00:01  ack failed (broker failover)\n  10:00:31  got MSG10001  order ORD5001  amount 250.00\n  10:00:31  ORD5001 in processed list -> skipped, ack sent\nCustomer statement for ORD5001 checked at 11:00"},
    {"topic":"delivery-guarantees-persistence-and-ordering","section":"Why should you know this?","question":"A product owner asks why the team spent a sprint on delivery guarantees for payments. Which answer matches the lesson?","options":["They decide how fast each payment is processed","They decide if a payment can be lost or done twice","They decide which currency a payment is sent in","They decide which team owns the payment queue"],"correct":1,"explanation":"Delivery guarantees decide whether a message can be lost or processed twice, which matters most when the message is money."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
