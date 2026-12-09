import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "messaging-architecture-and-message-structure",
  "idPrefix": "msg.arch",
  "questions": [
    {
      "section": "How a message travels through a messaging system",
      "question": "What is the first step in a typical messaging process?",
      "options": [
        "A consumer processes a message",
        "The broker deletes the queue",
        "An acknowledgement is recorded",
        "A producer creates a message"
      ],
      "correct": 3,
      "explanation": "Step 1."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "After creating a message, what does the producer do?",
      "options": [
        "Sends it to a messaging destination such as a queue or topic",
        "Processes it itself",
        "Deletes it",
        "Sends it to the consumer's database"
      ],
      "correct": 0,
      "explanation": "Step 2."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "What does the messaging system do when it receives a message?",
      "options": [
        "Deletes it immediately",
        "Sends it back to the producer",
        "Accepts and stores it according to its configuration",
        "Prints it"
      ],
      "correct": 2,
      "explanation": "Step 3."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "What happens in step 4 of the message journey?",
      "options": [
        "The producer creates the message",
        "The broker records an acknowledgement",
        "The queue is deleted",
        "A consumer retrieves the message"
      ],
      "correct": 3,
      "explanation": "Step 4."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "What happens in step 5?",
      "options": [
        "The consumer processes the message",
        "The producer sends it again",
        "The broker stores it",
        "The message is created"
      ],
      "correct": 0,
      "explanation": "Step 5."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "What is the final step of the message journey?",
      "options": [
        "The producer creates a new queue",
        "The consumer deletes the broker",
        "The messaging system records completion or acknowledgement according to its delivery model",
        "Nothing is recorded"
      ],
      "correct": 2,
      "explanation": "Step 6."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "How many steps are in the typical message journey described in the course?",
      "options": [
        "Two",
        "Ten",
        "Three",
        "Six"
      ],
      "correct": 3,
      "explanation": "Create, send, store, retrieve, process, record."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "Which step comes immediately before 'a consumer retrieves the message'?",
      "options": [
        "The consumer processes the message",
        "Completion is recorded",
        "The producer creates the message",
        "The messaging system accepts and stores the message"
      ],
      "correct": 3,
      "explanation": "Store comes before retrieve."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "Which step comes immediately after 'a consumer retrieves the message'?",
      "options": [
        "The producer sends it",
        "The consumer processes the message",
        "The message is stored",
        "The producer creates it"
      ],
      "correct": 1,
      "explanation": "Retrieve, then process."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "When troubleshooting a missing message, what question does the journey help you answer?",
      "options": [
        "Which step did the message reach?",
        "Which font was used?",
        "Who wrote the code?",
        "How old is the server?"
      ],
      "correct": 0,
      "explanation": "Find the failing step."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "The message is on the queue but nothing processed it. Which step likely failed?",
      "options": [
        "A consumer retrieving or processing it",
        "The producer creating it",
        "The broker storing it",
        "None"
      ],
      "correct": 0,
      "explanation": "It reached storage."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "The producer logs 'sent', but the destination is empty. Which steps should you check?",
      "options": [
        "Sending to the destination and the system accepting and storing it",
        "Consumer processing only",
        "Acknowledgement only",
        "Nothing; it's fine"
      ],
      "correct": 0,
      "explanation": "Between send and store."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "What decides how the system stores an accepted message?",
      "options": [
        "The consumer's mood",
        "The message colour",
        "Its configuration",
        "The time of day only"
      ],
      "correct": 2,
      "explanation": "Stored according to configuration."
    },
    {
      "section": "Understanding message structure",
      "question": "Which part of a message identifies it uniquely?",
      "options": [
        "The payload amount",
        "The message identifier",
        "The currency",
        "The consumer name"
      ],
      "correct": 1,
      "explanation": "Message ID."
    },
    {
      "section": "Understanding message structure",
      "question": "What do headers or metadata describe?",
      "options": [
        "Only the business data",
        "The consumer's password",
        "The message itself, such as type, sender or expiry",
        "The broker's IP address"
      ],
      "correct": 2,
      "explanation": "Headers describe the message."
    },
    {
      "section": "Understanding message structure",
      "question": "What is the message body also called?",
      "options": [
        "The header",
        "The payload",
        "The acknowledgement",
        "The topic"
      ],
      "correct": 1,
      "explanation": "Body = payload."
    },
    {
      "section": "Understanding message structure",
      "question": "What is correlation information used for?",
      "options": [
        "Linking related messages, such as a reply to its request",
        "Encrypting the payload",
        "Deleting old messages",
        "Choosing the broker"
      ],
      "correct": 0,
      "explanation": "Correlation links messages."
    },
    {
      "section": "Understanding message structure",
      "question": "Which optional information controls when a message is no longer useful?",
      "options": [
        "The message identifier",
        "The payload currency",
        "Expiration information",
        "The producer name only"
      ],
      "correct": 2,
      "explanation": "Expiry."
    },
    {
      "section": "Understanding message structure",
      "question": "Which parts of a message are optional according to the course?",
      "options": [
        "The payload always",
        "The identifier only",
        "Nothing is optional",
        "Correlation information, timestamp and expiration information"
      ],
      "correct": 3,
      "explanation": "Optional parts."
    },
    {
      "section": "Understanding message structure",
      "question": "A payment reply must be matched to its original order request. Which part helps?",
      "options": [
        "The expiration time",
        "The currency field",
        "Correlation information",
        "The queue depth"
      ],
      "correct": 2,
      "explanation": "Correlation ID."
    },
    {
      "section": "Understanding message structure",
      "question": "Headers vs payload: which holds the business information being exchanged?",
      "options": [
        "The payload",
        "The headers",
        "Both equally always",
        "Neither"
      ],
      "correct": 0,
      "explanation": "Payload is business data."
    },
    {
      "section": "Understanding message structure",
      "question": "A price quote is only valid for 30 seconds. Which message part expresses that?",
      "options": [
        "The message identifier",
        "The correlation ID",
        "Expiration information",
        "The payload currency"
      ],
      "correct": 2,
      "explanation": "Expiry."
    },
    {
      "section": "Understanding message structure",
      "question": "Which part of a message records when it was created?",
      "options": [
        "The correlation ID",
        "The payload amount",
        "The timestamp",
        "The topic name"
      ],
      "correct": 2,
      "explanation": "Timestamp."
    },
    {
      "section": "Example JSON payload",
      "question": "In the example payload, what does eventType ORDER_CREATED tell the consumer?",
      "options": [
        "Who the customer is",
        "How much was paid",
        "The queue name",
        "What happened"
      ],
      "correct": 3,
      "explanation": "Event type.",
      "code": "{\n  \"messageId\": \"MSG10001\",\n  \"eventType\": \"ORDER_CREATED\"\n}"
    },
    {
      "section": "Example JSON payload",
      "question": "In the example payload, which field identifies the message itself?",
      "options": [
        "orderId",
        "messageId",
        "customerId",
        "currency"
      ],
      "correct": 1,
      "explanation": "MSG10001."
    },
    {
      "section": "Example JSON payload",
      "question": "In the example payload, what is the amount?",
      "options": [
        "5001",
        "100",
        "250.00",
        "10001"
      ],
      "correct": 2,
      "explanation": "amount: 250.00."
    },
    {
      "section": "Example JSON payload",
      "question": "In the example payload, which currency is used?",
      "options": [
        "EUR",
        "GBP",
        "JPY",
        "USD"
      ],
      "correct": 3,
      "explanation": "currency: USD."
    },
    {
      "section": "Example JSON payload",
      "question": "Which field in the example links the message to a specific customer?",
      "options": [
        "messageId",
        "eventType",
        "customerId",
        "currency"
      ],
      "correct": 2,
      "explanation": "CUST100."
    },
    {
      "section": "Example JSON payload",
      "question": "Which field in the example identifies the business order?",
      "options": [
        "messageId",
        "orderId",
        "eventType",
        "amount"
      ],
      "correct": 1,
      "explanation": "ORD5001."
    },
    {
      "section": "Example JSON payload",
      "question": "Which format is the example payload written in?",
      "options": [
        "XML",
        "CSV",
        "JSON",
        "YAML"
      ],
      "correct": 2,
      "explanation": "JSON."
    },
    {
      "section": "Example JSON payload",
      "question": "Why is a clear eventType useful when several event kinds share one destination?",
      "options": [
        "It makes messages smaller",
        "Consumers can tell what happened and handle each kind correctly",
        "It encrypts the message",
        "It deletes old messages"
      ],
      "correct": 1,
      "explanation": "Routing by type."
    },
    {
      "section": "Example JSON payload",
      "question": "messageId vs orderId: which would stay the same if the same order event were sent twice?",
      "options": [
        "messageId always",
        "Neither",
        "orderId (the business key)",
        "The timestamp"
      ],
      "correct": 2,
      "explanation": "Business key identifies the order; a resend may get a new message ID."
    },
    {
      "section": "Producers, destinations and consumers",
      "question": "What does a producer need to know to send a message?",
      "options": [
        "Every consumer's address",
        "The consumer's database password",
        "The destination",
        "Nothing at all"
      ],
      "correct": 2,
      "explanation": "Only the destination."
    },
    {
      "section": "Producers, destinations and consumers",
      "question": "What does a consumer need to know to read a message?",
      "options": [
        "The destination and the message format",
        "The producer's source code",
        "The producer's IP only",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Destination and format."
    },
    {
      "section": "Producers, destinations and consumers",
      "question": "What does decoupling mean in practice?",
      "options": [
        "Producer and consumer share one process",
        "Messages are never stored",
        "Consumers call producers directly",
        "Either side can change, scale or restart without the other changing, as long as they agree on destination and format"
      ],
      "correct": 3,
      "explanation": "Decoupling in practice."
    },
    {
      "section": "Producers, destinations and consumers",
      "question": "What is serialization?",
      "options": [
        "Deleting old messages",
        "Sorting queues alphabetically",
        "Encrypting the broker",
        "Turning the payload into bytes, for example JSON, to send it"
      ],
      "correct": 3,
      "explanation": "Serialization."
    },
    {
      "section": "Producers, destinations and consumers",
      "question": "A consumer cannot interpret the payload it received. What error is this?",
      "options": [
        "A channel stopped error",
        "A serialization error",
        "A queue full error",
        "An access denied error"
      ],
      "correct": 1,
      "explanation": "Format mismatch."
    },
    {
      "section": "Producers, destinations and consumers",
      "question": "Why does a shared schema matter between producer and consumer?",
      "options": [
        "It makes the network faster",
        "Both depend on the message format to understand it",
        "It's required by Windows",
        "It isn't important"
      ],
      "correct": 1,
      "explanation": "Shared contract."
    },
    {
      "section": "Producers, destinations and consumers",
      "question": "The payment team replaces its consumer with a new version. What must stay the same for the order producer to be unaffected?",
      "options": [
        "The destination and message format",
        "The consumer's server name",
        "The consumer's language",
        "Nothing can change"
      ],
      "correct": 0,
      "explanation": "Contract stays."
    },
    {
      "section": "Producers, destinations and consumers",
      "question": "A producer renames a payload field without telling consumers. Likely result?",
      "options": [
        "Messages get faster",
        "Nothing happens",
        "Consumers fail to interpret messages",
        "The broker fixes it automatically"
      ],
      "correct": 2,
      "explanation": "Broken contract."
    },
    {
      "section": "Producers, destinations and consumers",
      "question": "Does the producer need to know who will read its message?",
      "options": [
        "Yes, always",
        "Only in point-to-point",
        "No",
        "Only for JSON"
      ],
      "correct": 2,
      "explanation": "Decoupled."
    },
    {
      "section": "Why should you know this?",
      "question": "Why should a developer design messages carefully?",
      "options": [
        "Messages are never read",
        "It only affects colours",
        "Other teams rely on the structure to process them",
        "Brokers ignore structure"
      ],
      "correct": 2,
      "explanation": "Shared contract."
    },
    {
      "section": "Why should you know this?",
      "question": "Which use case in the lesson shows correlation information at work?",
      "options": [
        "A correlation ID links a payment reply back to the original order request",
        "A queue being deleted",
        "A consumer crashing",
        "A broker restart"
      ],
      "correct": 0,
      "explanation": "Use case 3."
    },
    {
      "section": "Why should you know this?",
      "question": "Tracing a missing order step by step from producer to consumer uses which idea from this lesson?",
      "options": [
        "The message journey",
        "Message colours",
        "Font sizes",
        "Logo design"
      ],
      "correct": 0,
      "explanation": "Use case 2."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "Put these in order: store, create, process, send.",
      "options": [
        "Send, create, process, store",
        "Store, create, send, process",
        "Create, send, store, process",
        "Process, store, send, create"
      ],
      "correct": 2,
      "explanation": "Journey order."
    },
    {
      "section": "Understanding message structure",
      "question": "Which part is mandatory in every useful message?",
      "options": [
        "An expiration time",
        "A correlation ID",
        "A payload carrying the business information",
        "A reply queue"
      ],
      "correct": 2,
      "explanation": "Optional vs core parts."
    },
    {
      "section": "Producers, destinations and consumers",
      "question": "A queue between order and payment services lets you restart payment for an upgrade. Which benefit is this?",
      "options": [
        "Serialization",
        "Ordering",
        "Decoupling",
        "Expiration"
      ],
      "correct": 2,
      "explanation": "Restart without affecting producer."
    },
    {
      "section": "Example JSON payload",
      "question": "Why include the currency in a payment payload instead of assuming it?",
      "options": [
        "JSON requires it",
        "It makes messages expire",
        "Consumers in other systems can't safely assume it",
        "It's a header"
      ],
      "correct": 2,
      "explanation": "Explicit data."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "When is the work for a message considered complete by the messaging system?",
      "options": [
        "As soon as the producer creates it",
        "When the queue is created",
        "When it records completion or acknowledgement according to its delivery model",
        "Never"
      ],
      "correct": 2,
      "explanation": "Final step."
    },
    {
      "section": "Understanding message structure",
      "question": "Which part of a message would typically say what kind of event it is?",
      "options": [
        "The broker name",
        "Headers/metadata or an event type field",
        "The queue depth",
        "The consumer group"
      ],
      "correct": 1,
      "explanation": "Describes the message."
    }
  ]
};
