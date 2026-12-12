import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "messaging-architecture-and-message-structure",
  "idPrefix": "msg.arch",
  "questions": ([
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
      "options": ["Sends it to a destination, e.g. a queue or topic", "Processes it itself before anything else", "Deletes it once it's been logged", "Writes it to the consumer's database"],
      "correct": 0,
      "explanation": "Step 2."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "What does the messaging system do when it receives a message?",
      "options": ["Deletes it right away", "Sends it back to the producer", "Accepts and stores it per its config", "Prints it to the console"],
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
      "options": ["The producer creates a new queue for the reply", "The consumer deletes the message from the broker", "Completion or ack is recorded per its model", "Nothing at all is recorded at the very end"],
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
      "options": ["The consumer processes it", "Completion is recorded", "The producer creates it", "The system accepts and stores it"],
      "correct": 3,
      "explanation": "Store comes before retrieve."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "Which step comes immediately after 'a consumer retrieves the message'?",
      "options": ["The producer sends it", "The consumer processes it", "The message is stored", "The producer creates it"],
      "correct": 1,
      "explanation": "Retrieve, then process."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "When troubleshooting a missing message, what question does the journey help you answer?",
      "options": ["Which step did the message reach?", "Which font did the producer use?", "Who wrote the consumer code?", "How old is the broker server?"],
      "correct": 0,
      "explanation": "Find the failing step."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "The message is on the queue but nothing processed it. Which step likely failed?",
      "options": ["A consumer getting or processing it", "The producer creating it correctly", "The broker accepting and storing it", "None — the message never arrived"],
      "correct": 0,
      "explanation": "It reached storage."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "The producer logs 'sent', but the destination is empty. Which steps should you check?",
      "options": ["Sending, and the system accepting and storing it", "Consumer processing, and nothing else", "Acknowledgement only, at the very end", "Nothing — the log says it's fine"],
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
      "options": ["Only the business data itself", "The consumer's credentials", "The message: type, sender, expiry", "The broker's network address"],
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
      "options": ["Linking related messages, e.g. reply to request", "Encrypting the payload before sending", "Deleting old messages once replied to", "Choosing which broker handles it"],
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
      "options": ["The payload, in every case", "The identifier, and nothing else", "Nothing — every part is required", "Correlation, timestamp and expiry"],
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
      "options": ["It makes messages smaller to send", "Consumers can tell each kind apart and handle it", "It encrypts the message body", "It deletes older messages of that kind"],
      "correct": 1,
      "explanation": "Routing by type."
    },
    {
      "section": "Example JSON payload",
      "question": "messageId vs orderId: which would stay the same if the same order event were sent twice?",
      "options": ["messageId, in every case", "Neither of the two", "orderId (the business key)", "The timestamp field"],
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
      "options": ["The destination and the format", "The producer's source code", "Only the producer's IP address", "Nothing at all"],
      "correct": 0,
      "explanation": "Destination and format."
    },
    {
      "section": "Producers, destinations and consumers",
      "question": "What does decoupling mean in practice?",
      "options": ["Producer and consumer run inside one shared process", "Messages are never stored by the messaging system", "Consumers call the producers directly to get data", "Each side changes freely if destination and format hold"],
      "correct": 3,
      "explanation": "Decoupling in practice."
    },
    {
      "section": "Producers, destinations and consumers",
      "question": "What is serialization?",
      "options": ["Deleting old messages from a queue", "Sorting queues alphabetically by name", "Encrypting the broker's storage", "Turning the payload into bytes, e.g. JSON"],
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
      "options": ["It makes the network faster", "Both rely on the format to understand it", "Windows requires a shared schema", "It isn't important at all"],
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
      "options": ["Messages are never actually read", "It only affects how they're displayed", "Other teams rely on the structure", "Brokers ignore the structure"],
      "correct": 2,
      "explanation": "Shared contract."
    },
    {
      "section": "Why should you know this?",
      "question": "Which use case in the lesson shows correlation information at work?",
      "options": ["A correlation ID links a payment reply to its order", "A queue being deleted when no longer needed", "A consumer crashing in the middle of a message", "A broker restarting during the night"],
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
      "options": ["An expiration time header", "A correlation ID header", "A payload with the business data", "A reply-to queue name in headers"],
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
      "options": ["JSON requires a currency field", "It makes the message expire sooner", "Other systems can't safely assume it", "It belongs in a header, not payload"],
      "correct": 2,
      "explanation": "Explicit data."
    },
    {
      "section": "How a message travels through a messaging system",
      "question": "When is the work for a message considered complete by the messaging system?",
      "options": ["As soon as the producer creates it", "When the queue is first created", "When completion or ack is recorded per its model", "Never — the system doesn't track completion"],
      "correct": 2,
      "explanation": "Final step."
    },
    {
      "section": "Understanding message structure",
      "question": "Which part of a message would typically say what kind of event it is?",
      "options": ["The broker's name", "Headers or an eventType field", "The current queue depth", "The consumer group id"],
      "correct": 1,
      "explanation": "Describes the message."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Following use case 2, which step did order ORD7310 fail to reach?","options":["The producer creating the message","The system storing the message","The consumer retrieving the message","The producer sending it to ORDERS"],"correct":2,"explanation":"Tracing step by step, the message was created, sent and stored, but no consumer retrieved it, so that is the step that failed.","code":"Trace for order ORD7310\n  step                          reached?\n  producer created message      yes, log 10:01:02\n  sent to queue ORDERS          yes, log 10:01:02\n  stored by messaging system    yes, depth went 0 to 1\n  consumer retrieved it         no\n  consumer processed it         no"},
    {"section":"Why should you know this?","question":"Which order does reply MSG9050 belong to?","options":["ORD7, the first request sent","ORD8, via its correlation ID","Neither, it has no orderId","Both, replies cover all orders"],"correct":1,"explanation":"As in use case 3, the correlation ID links the payment reply back to the original request: MSG2002, which was for ORD8.","code":"kind     messageId  eventType        orderId  correlationId\nrequest  MSG2001    PAYMENT_REQUEST  ORD7     (none)\nrequest  MSG2002    PAYMENT_REQUEST  ORD8     (none)\nreply    MSG9050    PAYMENT_REPLY    (none)   MSG2002\nreply    MSG9051    PAYMENT_REPLY    (none)   MSG2001"},
    {"section":"Why should you know this?","question":"Which field tells both the payment and inventory teams what happened?","options":["messageId","orderId","amount","eventType"],"correct":3,"explanation":"eventType says what happened (ORDER_CREATED); messageId identifies the message and the other fields are business data.","code":"{\n  \"messageId\": \"MSG10442\",\n  \"eventType\": \"ORDER_CREATED\",\n  \"orderId\": \"ORD5120\",\n  \"amount\": 75.00,\n  \"currency\": \"USD\"\n}"},
    {"section":"Why should you know this?","question":"According to the lesson, what does knowing exactly how a message travels let you do?","options":["Find the step where a message stopped","Choose which broker product to buy","Make every message expire sooner","Skip the need for message headers"],"correct":0,"explanation":"Knowing how a message travels lets you find where it stopped; knowing what it contains lets you design messages others can rely on."},
    {"section":"Why should you know this?","question":"In use case 1, which two teams must both be able to read the ORDER_CREATED message?","options":["Email and warehouse","Billing and audit","Fraud and loyalty","Payment and inventory"],"correct":3,"explanation":"Use case 1: a developer designs ORDER_CREATED with an ID, headers and a clear JSON payload that the payment and inventory teams can both read."},
    {"section":"Why should you know this?","question":"At which step of the journey did MSG55 stop?","options":["Step 1: the producer creating it","Step 4: the consumer retrieving it","Step 2: sending it to the destination","Step 5: the consumer processing it"],"correct":2,"explanation":"MSG55 was created but the send to the destination failed, so it never reached the queue or the consumer.","code":"Ticket: order ORD8801 never shipped\n  producer log   MSG55 created at 09:14:01\n  producer log   send to ORDERS failed: destination not found\n  queue ORDERS   no MSG55, depth 0\n  consumer log   no entries for MSG55"},
    {"section":"Why should you know this?","question":"Which task relies on knowing message structure rather than the message journey?","options":["Finding which step a missing order reached","Checking whether the consumer retrieved it","Designing an ORDER_CREATED others can read","Tracing an order from producer to consumer"],"correct":2,"explanation":"Knowing what a message contains lets you design messages other teams can rely on; tracing steps uses the journey."},
    {"section":"Why should you know this?","question":"Which draft matches use case 1's ORDER_CREATED design?","options":["A","B","C","D"],"correct":1,"explanation":"Use case 1 designs the message with an ID, headers and a clear JSON payload; only B has all three with readable field names.","code":"Draft ORDER_CREATED designs\n  A  payload only, {\"o\":\"5120\",\"a\":75}\n  B  messageId, headers, payload {\"orderId\":\"ORD5120\",\"amount\":75.00}\n  C  messageId and headers, but no payload at all\n  D  payload {\"orderId\":\"ORD5120\"} with no messageId"},
    {"section":"How a message travels through a messaging system","question":"What does the last line record, in the lesson's step 6?","options":["Completion or acknowledgement of MSG300","MSG300 being sent again to ORDERS","A reply queue being created for MSG300","The queue ORDERS being deleted"],"correct":0,"explanation":"Step 6: the messaging system records the completion or acknowledgement according to its delivery model.","code":"10:00:01  producer  created MSG300\n10:00:01  producer  sent MSG300 to queue ORDERS\n10:00:01  broker    accepted MSG300 and stored it\n10:00:05  consumer  retrieved MSG300 from ORDERS\n10:00:06  consumer  finished processing MSG300\n10:00:06  broker    ???"},
    {"section":"How a message travels through a messaging system","question":"What is the last step MSG410 completed?","options":["Step 3: stored by the system","Step 5: processed by the consumer","Step 6: completion recorded","Step 4: retrieved by the consumer"],"correct":3,"explanation":"MSG410 was retrieved (step 4) but processing failed, so step 5 and step 6 never happened.","code":"11:20:00  producer  created MSG410 and sent it to ORDERS\n11:20:00  broker    accepted and stored MSG410\n11:20:03  consumer  retrieved MSG410\n11:20:03  consumer  error: database unavailable\n11:20:03  broker    no completion recorded for MSG410"},
    {"section":"How a message travels through a messaging system","question":"Where should you investigate first?","options":["The consumer that should read ORDERS","The producer creating the message","The final acknowledgement step","The messaging system accepting it"],"correct":3,"explanation":"MSG77 was created and sent but not accepted and stored, so step 3, the messaging system, is where it stopped.","code":"Journey for MSG77\n  step 1  created           yes\n  step 2  sent to ORDERS    yes\n  step 3  accepted, stored  no, the broker refused it\n  step 4  retrieved         not reached\n  step 5  processed         not reached"},
    {"section":"How a message travels through a messaging system","question":"Which order follows the lesson's message journey?","options":["c, b, e, d, a, f","c, e, d, b, a, f","c, e, b, d, a, f","c, e, b, a, d, f"],"correct":2,"explanation":"Create, send to a destination, accept and store, retrieve, process, then record completion or acknowledgement.","code":"a  the consumer processes the message\nb  the system accepts and stores the message\nc  the producer creates the message\nd  the consumer retrieves the message\ne  the producer sends it to a queue or topic\nf  completion or acknowledgement is recorded"},
    {"section":"How a message travels through a messaging system","question":"In step 2, which two kinds of messaging destination does the lesson name?","options":["A queue or a topic","A database or a file","A consumer or a broker","A header or a payload"],"correct":0,"explanation":"Step 2: the producer sends the message to a messaging destination, a queue or topic."},
    {"section":"How a message travels through a messaging system","question":"Steps 3 and 6 each happen \"according to\" something. Which pairing is right?","options":["Storing: delivery model; recording: configuration","Storing: the producer; recording: the consumer","Storing: configuration; recording: delivery model","Storing: the payload; recording: the headers"],"correct":2,"explanation":"The system accepts and stores the message according to its configuration, and records completion according to its delivery model."},
    {"section":"How a message travels through a messaging system","question":"At which step did 3 messages stop?","options":["Step 3: accept and store","Step 4: retrieve","Step 5: process","Step 6: record completion"],"correct":2,"explanation":"All 120 were retrieved but only 117 processed, so 3 stopped at step 5, the consumer processing them.","code":"Queue ORDERS, last hour\n  messages accepted and stored   120\n  messages retrieved             120\n  messages processed             117\n  completions recorded           117"},
    {"section":"How a message travels through a messaging system","question":"Which statement about the message journey is false?","options":["The producer sends to a queue or topic","The system stores messages per its configuration","Completion is recorded per the delivery model","The consumer must know the producer to retrieve"],"correct":3,"explanation":"The consumer only needs the destination and the message format, not who sent it; the other three are journey steps."},
    {"section":"Understanding message structure","question":"Which line links this message to a related message?","options":["messageId MSG20017","correlationId MSG10442","timestamp 2026-03-02T10:15:00Z","eventType PAYMENT_REPLY"],"correct":1,"explanation":"Correlation information is the optional part that links related messages, such as a reply to its request.","code":"headers\n  messageId      MSG20017\n  eventType      PAYMENT_REPLY\n  correlationId  MSG10442\n  timestamp      2026-03-02T10:15:00Z\npayload\n  {\"orderId\":\"ORD5120\",\"status\":\"PAID\"}"},
    {"section":"Understanding message structure","question":"Which of the lesson's five parts are absent from this message?","options":["Correlation and expiration information","The identifier and the payload","Headers and the timestamp","Nothing, all five parts are present"],"correct":0,"explanation":"It has an identifier, headers, a payload and a timestamp, but no correlation information and no expiration.","code":"messageId   MSG30001\neventType   STOCK_RESERVED\nsentBy      inventory-service\ntimestamp   2026-03-02T09:00:00Z\npayload     {\"sku\":\"SKU-9\",\"qty\":3}\n(no other fields)"},
    {"section":"Understanding message structure","question":"A field \"sentBy: order-service\" says who sent the message. Where does the lesson put that?","options":["In the headers, as metadata","In the payload, as business data","In the correlation information","In the expiration information"],"correct":0,"explanation":"Headers describe the message: who sent it, what type it is and when it expires."},
    {"section":"Understanding message structure","question":"What can the consumer conclude when it reads this message at 10:00:45?","options":["The quote is valid for 45 more seconds","The quote expired 15 seconds earlier","It is a duplicate of an earlier MSG40002","It must first be linked to a reply message"],"correct":1,"explanation":"Expiration information says when a message expires; at 10:00:45 the 10:00:30 expiry has passed by 15 seconds.","code":"messageId   MSG40002\neventType   PRICE_QUOTE\ntimestamp   10:00:00\nexpires     10:00:30\npayload     {\"sku\":\"SKU-9\",\"price\":19.99}"},
    {"section":"Understanding message structure","question":"According to the lesson, what kinds of thing do headers describe?","options":["Its amount, its currency and its order number","The queue depth, the broker and its port","Who sent it, what type it is, when it expires","The consumer, its retries and its DLQ name"],"correct":2,"explanation":"Headers describe the message (who sent it, what type it is, when it expires); the payload is the business information."},
    {"section":"Understanding message structure","question":"Which fields are payload, the business information?","options":["1 and 2","2 and 5","1, 3 and 4","3 and 4"],"correct":3,"explanation":"The amount and currency are the business data; the identifier, sender and expiry describe the message.","code":"Fields in a PAYMENT_REQUEST message\n  1  messageId   MSG5050\n  2  sentBy      checkout-service\n  3  amount      250.00\n  4  currency    USD\n  5  expiresAt   10:05:00"},
    {"section":"Understanding message structure","question":"Which statement about message structure is false?","options":["Every message must carry correlation information","The payload is the business information exchanged","Headers describe the message, such as its type","Timestamp and expiration information are optional"],"correct":0,"explanation":"Correlation information is optional; a message normally contains some combination of the five parts."},
    {"section":"Understanding message structure","question":"What is the problem with this reply?","options":["It has no message identifier","It has no payload with business data","It has no correlation info to link a request","Its eventType says it is not a reply"],"correct":2,"explanation":"Without correlation information the reply cannot be linked back to MSG601, MSG602 or MSG603.","code":"Pending requests: MSG601 (ORD1), MSG602 (ORD2), MSG603 (ORD3)\nReply received\n  messageId   MSG990\n  eventType   PAYMENT_REPLY\n  timestamp   2026-03-02T11:00:00Z\n  payload     {\"status\":\"PAID\"}"},
    {"section":"Example JSON payload","question":"Several event kinds share this destination. What can a consumer not tell from this message?","options":["What happened to the order","Which order it is about","How much the order is for","Which message this is"],"correct":0,"explanation":"eventType says what happened; without it the consumer can't tell an order being created from any other kind of event.","code":"{\n  \"messageId\": \"MSG10005\",\n  \"orderId\": \"ORD5004\",\n  \"customerId\": \"CUST100\",\n  \"amount\": 250.00,\n  \"currency\": \"USD\"\n}"},
    {"section":"Example JSON payload","question":"Compared with the lesson's example, what does this message tell consumers?","options":["Order ORD5001 was created again","Customer CUST100 was removed","Order ORD5001 was cancelled","Message MSG10001 was resent"],"correct":2,"explanation":"eventType says what happened; this is a different message (MSG10002) saying order ORD5001 was cancelled.","code":"{\n  \"messageId\": \"MSG10002\",\n  \"eventType\": \"ORDER_CANCELLED\",\n  \"orderId\": \"ORD5001\",\n  \"customerId\": \"CUST100\",\n  \"amount\": 250.00,\n  \"currency\": \"USD\"\n}"},
    {"section":"Example JSON payload","question":"Which field from the lesson's example payload is missing here?","options":["messageId","currency","orderId","customerId"],"correct":3,"explanation":"The lesson's example has messageId, eventType, orderId, customerId, amount and currency; customerId is missing.","code":"{\n  \"messageId\": \"MSG10003\",\n  \"eventType\": \"ORDER_CREATED\",\n  \"orderId\": \"ORD5002\",\n  \"amount\": 250.00,\n  \"currency\": \"USD\"\n}"},
    {"section":"Example JSON payload","question":"Which field shows that both messages are about the same order?","options":["orderId","messageId","eventType","None of them"],"correct":0,"explanation":"orderId is the business data identifying the order (ORD9 in both); messageId identifies each message and differs.","code":"first message\n  {\"messageId\":\"MSG1\",\"eventType\":\"ORDER_CREATED\",\"orderId\":\"ORD9\"}\nsecond message\n  {\"messageId\":\"MSG2\",\"eventType\":\"ORDER_PAID\",\"orderId\":\"ORD9\"}\nboth arrived on queue ORDERS"},
    {"section":"Example JSON payload","question":"In the lesson's example, what are the fields other than messageId and eventType?","options":["Headers that describe the message","Correlation data linking replies","Business data the consumers need","Expiration data for the broker"],"correct":2,"explanation":"messageId identifies the message, eventType says what happened, and the remaining fields are the business data the consumers need."},
    {"section":"Example JSON payload","question":"The consumer can't interpret this payload. Why, and what error results?","options":["amount must be text: an access error","currency is wrong: an expiration error","eventType is unknown: a correlation error","The closing brace is missing: a serialization error"],"correct":3,"explanation":"The JSON is cut off, so it cannot be interpreted; a payload the consumer cannot interpret causes a serialization error.","code":"{\n  \"messageId\": \"MSG10004\",\n  \"eventType\": \"ORDER_CREATED\",\n  \"orderId\": \"ORD5003\",\n  \"amount\": 250.00,\n  \"currency\": \"USD\","},
    {"section":"Example JSON payload","question":"After all four messages, how many orders are created and not cancelled?","options":["1","2","3","4"],"correct":1,"explanation":"eventType says what happened: ORD1, ORD2 and ORD3 were created and ORD1 was cancelled, leaving ORD2 and ORD3.","code":"messages on ORDERS, in arrival order\n  {\"messageId\":\"MSG1\",\"eventType\":\"ORDER_CREATED\",\"orderId\":\"ORD1\"}\n  {\"messageId\":\"MSG2\",\"eventType\":\"ORDER_CREATED\",\"orderId\":\"ORD2\"}\n  {\"messageId\":\"MSG3\",\"eventType\":\"ORDER_CANCELLED\",\"orderId\":\"ORD1\"}\n  {\"messageId\":\"MSG4\",\"eventType\":\"ORDER_CREATED\",\"orderId\":\"ORD3\"}"},
    {"section":"Example JSON payload","question":"In the lesson's example, which two fields are not business data?","options":["messageId and eventType","orderId and customerId","amount and currency","customerId and amount"],"correct":0,"explanation":"messageId identifies the message and eventType says what happened; the remaining fields are business data."},
    {"section":"Producers, destinations and consumers","question":"Which change could break the other side?","options":["Monday's rewrite","Tuesday's scaling","Wednesday's rename","Thursday's restart"],"correct":2,"explanation":"Either side can be changed, scaled or restarted as long as both agree on the destination and message structure; renaming a field breaks the structure.","code":"Change log for queue PAYMENTS\n  Mon  payment consumer rewritten in another language\n  Tue  payment consumer scaled from 2 to 6 instances\n  Wed  order producer renames the field amount to total\n  Thu  payment consumer restarted for patching"},
    {"section":"Producers, destinations and consumers","question":"Which error does MSG702 most likely cause, per the lesson?","options":["A destination not found error","A serialization error","An expired message error","A correlation mismatch error"],"correct":1,"explanation":"MSG702 is not in the agreed JSON format, so the consumer cannot interpret the payload: a serialization error.","code":"consumer payment-svc expects JSON from PAYMENTS\n  MSG700  {\"orderId\":\"ORD1\",\"amount\":10.00}   processed\n  MSG701  {\"orderId\":\"ORD2\",\"amount\":12.50}   processed\n  MSG702  orderId=ORD3 amount=9.99            ERROR\n  MSG703  {\"orderId\":\"ORD4\",\"amount\":5.00}    processed"},
    {"section":"Producers, destinations and consumers","question":"According to the lesson, what does the producer not need to know?","options":["The destination it sends to","Who will read the message","The agreed message structure","How to serialize the payload"],"correct":1,"explanation":"The producer only needs to know the destination, not who will read the message."},
    {"section":"Producers, destinations and consumers","question":"Either side can be changed, scaled or restarted without the other changing, as long as what holds?","options":["Both sides use one programming language","Both agree on destination and structure","Both sides always restart at the same time","The producer knows each consumer's address"],"correct":1,"explanation":"Decoupling holds as long as both sides agree on the destination and the message structure."},
    {"section":"Producers, destinations and consumers","question":"What is the risk in these settings?","options":["The two services use different destinations","Payment may fail to interpret the payload","Order-service must learn payment's address","There is no risk, both sides use JSON"],"correct":1,"explanation":"Both sides depend on the message format, so a shared schema matters; different schemas risk a payload the consumer cannot interpret.","code":"order-service\n  destination   ORDERS\n  format        JSON, schema order-v2\npayment-service\n  destination   ORDERS\n  format        JSON, schema order-v1"},
    {"section":"Producers, destinations and consumers","question":"What is the \"serialized as\" step called, and why does it matter?","options":["Correlation: it links a reply to its request","Acknowledgement: it confirms the receipt","Serialization: both sides rely on the format","Expiration: it marks when the data is stale"],"correct":2,"explanation":"Serialization turns the payload into bytes (for example JSON); because both sides depend on the format, a shared schema matters.","code":"producer side\n  payload       orderId ORD5001, amount 250.00\n  serialized as {\"orderId\":\"ORD5001\",\"amount\":250.00}\n  sent as       bytes to ORDERS\nconsumer side\n  reads the bytes and turns them back into an order"},
    {"section":"Producers, destinations and consumers","question":"Which idea does this timeline show?","options":["Decoupling","Serialization","Correlation","Expiration"],"correct":0,"explanation":"Decoupling: one side can be changed or restarted without the other changing, as long as destination and structure stay the same.","code":"14:00  payment-service stopped for an upgrade\n14:00  order-service keeps sending to PAYMENTS\n14:10  payment-service v2 starts: same destination, same format\n14:10  payment-service v2 reads the waiting messages\n14:11  order-service code unchanged throughout"},
    {"section":"Producers, destinations and consumers","question":"Which statement is false?","options":["The consumer needs the destination and the format","A payload it can't interpret causes a serialization error","Serialization turns the payload into bytes, such as JSON","The producer must list every consumer of its messages"],"correct":3,"explanation":"The producer only needs to know the destination, not who will read its messages."},
  ] as SeedQuestion[]).map(retireAt([3,5,7,10,13,26,27,30,38,40,41,42,44,46,48])),
};
