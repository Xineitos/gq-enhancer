import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "messaging-queues",
  "domain": "messaging-foundations",
  "idPrefix": "msg.m.found",
  "questions": [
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
      "options": [
        "They are lost",
        "Bookings stop",
        "They wait on the queue and are sent when the service is back",
        "They are sent twice"
      ],
      "correct": 2,
      "explanation": "Queue holds work."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "What is a messaging queue?",
      "question": "Which phrase best describes middleware?",
      "options": [
        "The application's user interface",
        "The database schema",
        "A network cable",
        "Software in the middle that manages messages between applications"
      ],
      "correct": 3,
      "explanation": "Middleware."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "What is a messaging queue?",
      "question": "Which statement about a messaging queue is true?",
      "options": [
        "Applications don't need to talk directly at the same time",
        "Both apps must always be online together",
        "It replaces every database",
        "It only works on Windows"
      ],
      "correct": 0,
      "explanation": "Core idea."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Example: an online shopping application",
      "question": "A shop adds a new loyalty-points service that should react to every order. With messaging, what changes in the order app?",
      "options": [
        "Nothing much; the new service consumes the existing order messages",
        "The order app must call the new service directly",
        "The order app must be rewritten",
        "Orders must stop during the change"
      ],
      "correct": 0,
      "explanation": "Decoupled extension."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Example: an online shopping application",
      "question": "The warehouse notification service is broken, but payment still works. Which property of messaging explains this?",
      "options": [
        "All services share one thread",
        "The warehouse controls payment",
        "Messages are only sent to payment",
        "Each consumer processes the order message independently"
      ],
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
      "options": [
        "Reliability, depending on configuration",
        "Scalability, always automatic",
        "Integration, depending on CSS",
        "Ordering, depending on users"
      ],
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
      "options": [
        "Checkout gets slower",
        "Checkout can return immediately while the tax work is done asynchronously",
        "Tax is skipped",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Remove waiting."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Synchronous versus asynchronous communication",
      "question": "Which risk comes with synchronous dependencies between many services?",
      "options": [
        "Messages pile up in queues",
        "Consumer lag grows",
        "Partitions rebalance",
        "One slow or failed service slows or breaks the callers"
      ],
      "correct": 3,
      "explanation": "Coupled failures."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Synchronous versus asynchronous communication",
      "question": "Which example from the course is synchronous?",
      "options": [
        "Placing an order in a queue for later processing",
        "Checking an account balance and waiting for the banking service",
        "Publishing an event to a topic",
        "Retrying a failed message"
      ],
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
      "options": [
        "Broker / messaging middleware",
        "Producer",
        "Payload",
        "Consumer"
      ],
      "correct": 0,
      "explanation": "Broker."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Important messaging terminology",
      "question": "Queue vs topic: which statement is correct?",
      "options": [
        "They're identical",
        "Topics can't store anything",
        "A queue stores messages for consumers; a topic is a named destination or stream messages are published to",
        "Queues are only for Kafka"
      ],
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
      "options": [
        "An application that creates messages",
        "An application that retrieves and processes messages",
        "A firewall",
        "A message header"
      ],
      "correct": 1,
      "explanation": "Knowledge check."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Why should you know this?",
      "question": "A support engineer is asked 'where is order 5001?'. Which messaging knowledge helps most?",
      "options": [
        "Knowing CSS",
        "Knowing to check the queue, consumer and dead-letter queue",
        "Knowing the office layout",
        "Knowing the logo colours"
      ],
      "correct": 1,
      "explanation": "Troubleshooting."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Why should you know this?",
      "question": "Which developers need to understand messaging, according to the course?",
      "options": [
        "Only database administrators",
        "Only designers",
        "Nobody",
        "Developers who send and receive messages and support engineers who track them"
      ],
      "correct": 3,
      "explanation": "Audience."
    },
    {
      "topic": "introduction-to-messaging-queues",
      "section": "Synchronous versus asynchronous communication",
      "question": "Asynchronous messaging means the sender:",
      "options": [
        "Waits for a reply every time",
        "Shuts down after sending",
        "Must be on the same server",
        "Continues working without waiting for the receiver to finish"
      ],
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
      "options": [
        "The messaging system accepting and storing it",
        "The consumer processing it",
        "Recording completion",
        "The producer creating it"
      ],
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
      "options": [
        "The producer creating the message",
        "The messaging system recording completion or acknowledgement",
        "The consumer retrieving it",
        "The broker storing it"
      ],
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
      "options": [
        "Creating and sending",
        "Storing and routing",
        "Defining queues",
        "Retrieving and processing the message"
      ],
      "correct": 3,
      "explanation": "Consumer steps."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "Which step is done by the messaging system right after receiving the message?",
      "options": [
        "Processing it",
        "Accepting and storing it according to configuration",
        "Creating it",
        "Deleting it"
      ],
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
      "options": [
        "In the consumer's memory",
        "On the producer's disk",
        "Deleted",
        "Waiting in the messaging destination"
      ],
      "correct": 3,
      "explanation": "In the queue."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "What does the journey teach about troubleshooting?",
      "options": [
        "Find which step the message reached, then look at the next step",
        "Always restart everything",
        "Always blame the network",
        "Delete and resend"
      ],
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
      "options": [
        "Message creation",
        "Choosing a destination",
        "Acknowledgement / completion recording",
        "Payload design"
      ],
      "correct": 2,
      "explanation": "Redelivery."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "How a message travels through a messaging system",
      "question": "Configuration decides how the system stores accepted messages. What could that configuration control?",
      "options": [
        "The consumer's programming language",
        "The producer's UI colours",
        "Whether messages are persisted and for how long",
        "The message's business meaning"
      ],
      "correct": 2,
      "explanation": "Storage config."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Understanding message structure",
      "question": "A message has headers saying type=REFUND and expires=60s. What do these headers do?",
      "options": [
        "Describe the message and when it stops being useful",
        "Carry the refund amount",
        "Encrypt the payload",
        "Choose the consumer"
      ],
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
      "options": [
        "Correlation information, timestamp and expiration",
        "Identifier and payload",
        "Headers and body",
        "Producer and consumer"
      ],
      "correct": 0,
      "explanation": "Optional parts."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Understanding message structure",
      "question": "What does 'metadata' mean in a message?",
      "options": [
        "Information about the message rather than the business data",
        "The business data",
        "The consumer's code",
        "The broker's licence"
      ],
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
      "options": [
        "To pick the font",
        "To see when a message was created and how long it waited",
        "To encrypt the payload",
        "To create queues"
      ],
      "correct": 1,
      "explanation": "Timing."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Understanding message structure",
      "question": "A consumer receives a message whose expiration has passed. What is the intended effect of expiry?",
      "options": [
        "It must be processed twice",
        "It becomes a topic",
        "It moves to the producer",
        "The message is no longer useful and shouldn't be processed"
      ],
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
      "options": [
        "They are always identical",
        "messageId is the amount",
        "orderId is optional metadata",
        "messageId identifies the message; orderId identifies the business order"
      ],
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
      "options": [
        "It's encrypted by default",
        "Brokers require JSON",
        "Many languages and systems can parse it",
        "It can't be changed"
      ],
      "correct": 2,
      "explanation": "Interoperable."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Producers, destinations and consumers",
      "question": "The payment team moves its consumer to a new server. What must the order producer change?",
      "options": [
        "Its code to point at the new server",
        "Its database",
        "Nothing, as long as the destination and format stay the same",
        "Its payload to XML"
      ],
      "correct": 2,
      "explanation": "Decoupling."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Producers, destinations and consumers",
      "question": "A consumer upgrades from version 1 to 2 and now expects a new required field. What problem can follow?",
      "options": [
        "Producers speed up",
        "The broker crashes",
        "Old messages without the field may fail to be interpreted",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Contract change."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Producers, destinations and consumers",
      "question": "What is the shared 'contract' between producer and consumer?",
      "options": [
        "The server hardware",
        "The programming language",
        "The team names",
        "The destination and the message format (schema)"
      ],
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
      "options": [
        "It forces both to deploy together",
        "It disables monitoring",
        "It removes the need for testing",
        "You can deploy or restart one side without the other changing"
      ],
      "correct": 3,
      "explanation": "Independent deploys."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Producers, destinations and consumers",
      "question": "Serialization turns the payload into what?",
      "options": [
        "A database table",
        "A queue manager",
        "A partition",
        "Bytes that can be sent, for example as JSON"
      ],
      "correct": 3,
      "explanation": "Serialization."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Producers, destinations and consumers",
      "question": "Who needs to know the message format?",
      "options": [
        "Only the broker",
        "Both the producer and the consumer",
        "Only the producer",
        "Nobody"
      ],
      "correct": 1,
      "explanation": "Both sides."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Why should you know this?",
      "question": "Which skill from this lesson helps a developer design events other teams can rely on?",
      "options": [
        "Clear message structure with IDs, headers and a well-defined payload",
        "Choosing colours",
        "Writing CSS",
        "Setting fonts"
      ],
      "correct": 0,
      "explanation": "Use case 1."
    },
    {
      "topic": "messaging-architecture-and-message-structure",
      "section": "Why should you know this?",
      "question": "Which skill from this lesson helps a support engineer find a missing order?",
      "options": [
        "Restarting all servers",
        "Reading the logo guide",
        "Following the message journey step by step",
        "Deleting queues"
      ],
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
      "options": [
        "Never receiving anything",
        "Receiving the same message more than once",
        "Messages arriving encrypted",
        "Messages from other topics"
      ],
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
      "options": [
        "It's lost",
        "It goes to every consumer",
        "The queue is deleted",
        "The message is redelivered, so it may be processed twice"
      ],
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
      "options": [
        "Nothing is wrong",
        "Exactly-once delivery doesn't automatically make business processing exactly-once",
        "Exactly-once loses messages",
        "Databases can't have duplicates"
      ],
      "correct": 1,
      "explanation": "Course warning."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exactly-once is not automatic",
      "question": "How does an idempotent payment consumer handle a repeated message for order ORD5001?",
      "options": [
        "Charges again",
        "Deletes the order",
        "Sees ORD5001 was already charged and skips it",
        "Sends it to every consumer"
      ],
      "correct": 2,
      "explanation": "Idempotency."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exactly-once is not automatic",
      "question": "Which design makes a consumer idempotent?",
      "options": [
        "Retry every message twice",
        "Store processed message or order IDs and ignore repeats",
        "Disable acknowledgements",
        "Use more partitions"
      ],
      "correct": 1,
      "explanation": "Track IDs."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exactly-once is not automatic",
      "question": "When are idempotency controls most important?",
      "options": [
        "Only for log messages",
        "When duplicate processing could cause financial or business problems",
        "Never",
        "Only on weekends"
      ],
      "correct": 1,
      "explanation": "Course guidance."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exactly-once is not automatic",
      "question": "Setting a stock level to 10 (not 'add 10') is naturally idempotent. Why?",
      "options": [
        "It's faster",
        "Applying it twice gives the same result",
        "It's encrypted",
        "It skips the broker"
      ],
      "correct": 1,
      "explanation": "Same result."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exactly-once is not automatic",
      "question": "'Add 10 to stock' processed twice gives what result?",
      "options": [
        "Stock increases by 10",
        "Nothing changes",
        "Stock is increased by 20 — a duplicate effect",
        "An error always"
      ],
      "correct": 2,
      "explanation": "Not idempotent."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exactly-once is not automatic",
      "question": "Which is the safest way to handle a refund message under at-least-once delivery?",
      "options": [
        "Issue it every time it arrives",
        "Ignore all refunds",
        "Check whether the refund for that ID was already issued before issuing it",
        "Retry forever"
      ],
      "correct": 2,
      "explanation": "Idempotent refund."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exactly-once is not automatic",
      "question": "What does 'exactly-once business processing' depend on besides the broker?",
      "options": [
        "The office Wi-Fi",
        "The number of topics",
        "Nothing else",
        "The application's design, such as idempotency"
      ],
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
      "options": [
        "Consumer lag",
        "Message ordering",
        "Persistence and retention configuration",
        "Serialization"
      ],
      "correct": 2,
      "explanation": "Persistence."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message persistence",
      "question": "Does persistence protect against every possible failure?",
      "options": [
        "Yes, all failures",
        "Only network failures",
        "Only consumer failures",
        "No, it lets messages survive certain interruptions depending on configuration"
      ],
      "correct": 3,
      "explanation": "Limits."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message persistence",
      "question": "For which messages is persistence most clearly worth it?",
      "options": [
        "Temporary UI hints",
        "Live cursor positions",
        "Debug noise",
        "Financial transactions such as payments"
      ],
      "correct": 3,
      "explanation": "High value."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message persistence",
      "question": "Which risk does persistence reduce?",
      "options": [
        "Message loss during interruptions",
        "Duplicate processing",
        "Out-of-order processing",
        "Slow consumers"
      ],
      "correct": 0,
      "explanation": "Loss."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message persistence",
      "question": "Which setting decides how long messages are kept for later processing?",
      "options": [
        "Persistence and retention configuration",
        "The consumer's language",
        "The message's colour",
        "The producer's CPU"
      ],
      "correct": 0,
      "explanation": "Retention."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message ordering",
      "question": "Shipping events arrive before the matching order exists. What should the team look at?",
      "options": [
        "Message ordering guarantees and how related events are routed",
        "Persistence only",
        "Queue names",
        "Expiration only"
      ],
      "correct": 0,
      "explanation": "Ordering."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message ordering",
      "question": "In Kafka, how do you keep all events for one order in sequence?",
      "options": [
        "Use a different topic per event",
        "Send them with the same key so they land in the same partition",
        "Use random keys",
        "Add more consumer groups"
      ],
      "correct": 1,
      "explanation": "Same partition."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message ordering",
      "question": "A 6-partition Kafka topic holds events for thousands of orders. What ordering do you get?",
      "options": [
        "Global order across all partitions",
        "No ordering at all",
        "Order by consumer name",
        "Order within each partition, not across the whole topic"
      ],
      "correct": 3,
      "explanation": "Partition ordering."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message ordering",
      "question": "Which business sequence from the course must stay in order?",
      "options": [
        "Create order, pay, warehouse receives, dispatch",
        "Dispatch, pay, create, receive",
        "Pay, dispatch, create, receive",
        "Any order works"
      ],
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
      "options": [
        "Create then pay for the same order",
        "Open then close the same account",
        "Reserve then release the same seat",
        "Independent events, such as page views from unrelated users"
      ],
      "correct": 3,
      "explanation": "Independence."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Message ordering",
      "question": "A payment event is processed before 'order created'. What is the likely outcome?",
      "options": [
        "The payment can't be matched to an order and the process fails",
        "Nothing happens",
        "The order is created automatically",
        "The payment doubles"
      ],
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
      "options": [
        "Retry forever and block the queue",
        "Delete it",
        "Retry a limited number of times, then dead-letter it for investigation",
        "Charge the customer twice"
      ],
      "correct": 2,
      "explanation": "Retry then DLQ."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Exercise model answer",
      "question": "Which concepts does the exercise's model answer use?",
      "options": [
        "Decoupling, persistence, asynchronous processing and retries",
        "Encryption and compression",
        "Sharding and caching",
        "CSS and HTML"
      ],
      "correct": 0,
      "explanation": "Concepts."
    },
    {
      "topic": "delivery-guarantees-persistence-and-ordering",
      "section": "Why should you know this?",
      "question": "Why do delivery guarantees matter most for payments?",
      "options": [
        "Losing or duplicating a payment has a direct financial impact",
        "Payments are small",
        "Payments never fail",
        "They don't matter"
      ],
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
    }
  ]
};
