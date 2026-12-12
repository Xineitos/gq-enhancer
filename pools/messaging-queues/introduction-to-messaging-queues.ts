import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "introduction-to-messaging-queues",
  "idPrefix": "msg.intro",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which engineer's first step matches the lesson's use case 3?","options":["Ana","Ben","Chen","Dev"],"correct":1,"explanation":"Use case 3: when orders are not arriving, you check the queue, the consumer and the dead-letter queue instead of guessing.","code":"Ticket 4471: \"orders are not arriving in the warehouse\"\nFirst step each engineer proposes\n  Ana   reinstall the warehouse app on every server\n  Ben   inspect the queue, its consumer and its DLQ\n  Chen  ask every customer to place the order again\n  Dev   switch the order flow to direct synchronous calls"},
    {"section":"Why should you know this?","question":"What does this timeline show, as in the lesson's use case 2?","options":["Orders were rejected while inventory was down","Inventory kept processing orders during the outage","Orders waited in the queue until inventory came back","The web shop waited for inventory to reply each time"],"correct":2,"explanation":"Use case 2: the inventory service is down for 10 minutes, but orders keep being accepted because they wait safely in a queue until it comes back.","code":"10:00  inventory service stops after a failed deploy\n10:00  web shop keeps accepting orders\n10:04  queue INVENTORY.IN holds 380 order messages\n10:10  inventory service starts again\n10:12  queue INVENTORY.IN holds 0 order messages"},
    {"section":"Why should you know this?","question":"Which of the lesson's use cases does this flow illustrate?","options":["Use case 1: several systems each do their part of one order","Use case 2: orders wait in a queue while a service is down","Use case 3: a ticket says orders are not arriving","None: this is a synchronous chain of direct calls"],"correct":0,"explanation":"Use case 1: the order, payment, inventory, email and warehouse systems each pick up the same order message and do their part independently.","code":"order app  publishes ORDER_CREATED for ord-77\npayment    picks up ord-77 and charges the card\ninventory  picks up ord-77 and reserves stock\nemail      picks up ord-77 and sends a confirmation\nwarehouse  picks up ord-77 and books a picker"},
    {"section":"Why should you know this?","question":"Why does the lesson say both developers and support engineers need this knowledge?","options":["Developers size the servers; support writes the payloads","Developers run the broker; support writes the consumers","Developers send and receive; support finds where a message is","Both must configure the broker's network before go-live"],"correct":2,"explanation":"Developers need to send and receive messages correctly, and support engineers need to know where a message is when something goes wrong."},
    {"section":"Why should you know this?","question":"What does the lesson say this introductory module covers?","options":["How to install and tune an IBM MQ queue manager","How to size Kafka partitions for heavy traffic","How to secure MSMQ queues with Windows accounts","The ideas and words every later module uses"],"correct":3,"explanation":"The introduction covers the ideas and words that every later module uses."},
    {"section":"What is a messaging queue?","question":"Which design uses a messaging queue as the lesson defines it?","options":["Design 1 only","Design 2 only","Both designs","Neither design"],"correct":1,"explanation":"With a queue, A sends a message to the messaging system and B retrieves and processes it when ready; design 1 is a direct call.","code":"Design 1\n  checkout calls stock-service and waits for its answer\nDesign 2\n  checkout sends a message to the broker and moves on\n  stock-service retrieves the message when it is ready"},
    {"section":"What is a messaging queue?","question":"What does the lesson call the software marked ??? here?","options":["A consumer group coordinator","A synchronous API gateway","Middleware, or a message broker","The payload of the message"],"correct":2,"explanation":"The software that sits in the middle and manages messaging is called middleware, or a message broker.","code":"App A  -->  [ ??? ]  -->  App B\nA sends the message at 09:00 and carries on\nThe message is held in the middle\nB retrieves it at 09:40\nB processes it when it is ready"},
    {"section":"What is a messaging queue?","question":"What does this sequence show about a messaging queue?","options":["A waited 32 minutes for B to send a reply","B called A directly to fetch INV-9 at 09:31","The broker processed INV-9 for B while it was down","A and B did not need to talk at the same time"],"correct":3,"explanation":"A queue lets applications exchange information without talking to each other directly at the same time; B retrieved INV-9 when it was ready.","code":"09:00  App A sends invoice message INV-9\n09:00  App B is offline for maintenance\n09:30  App B starts again\n09:31  App B retrieves INV-9\n09:32  App B finishes processing INV-9"},
    {"section":"What is a messaging queue?","question":"Which statement about a messaging queue is false?","options":["It lets apps exchange data without talking directly","A broker sits in the middle and manages the messages","The receiver retrieves the message when it is ready","The sender must wait until the receiver has finished"],"correct":3,"explanation":"With a queue, Application A sends a message and does not have to wait; B retrieves and processes it when ready."},
    {"section":"What is a messaging queue?","question":"In the lesson's definition, who retrieves and processes the message that A sent?","options":["Application B, when it is ready","The broker, on behalf of A","Application A, right after sending","The middleware, at a fixed hour"],"correct":0,"explanation":"Application A sends a message to the messaging system; Application B retrieves and processes it when it is ready."},
    {"section":"Example: an online shopping application","question":"Which step completes the lesson's list?","options":["Refund the customer","Notify the warehouse","Delete the order record","Back up the database"],"correct":1,"explanation":"The five things are: record the order, process payment, update inventory, send an order confirmation and notify the warehouse.","code":"A customer places order ord-12.\nThe system may need to:\n  1. Record the order\n  2. Process payment\n  3. Update inventory\n  4. Send an order confirmation\n  5. ???"},
    {"section":"Example: an online shopping application","question":"In the messaging design, when was the warehouse step done?","options":["12:00:04, not held up by the slow email","12:20:00, once the confirmation finished","12:00:02, before payment was finished","Never, it waits for the email to retry"],"correct":0,"explanation":"Each application processes the order message independently, so a slow step (the confirmation) does not hold up the others.","code":"12:00:00  ord-31 order message published\n12:00:02  payment       done\n12:00:03  inventory     done\n12:00:03  confirmation  slow, email server busy\n12:00:04  warehouse     done\n12:20:00  confirmation  done"},
    {"section":"Example: an online shopping application","question":"Which problem from this design does the lesson's messaging design avoid?","options":["Payment takes longer than inventory","The order is recorded twice by mistake","Inventory runs before payment finishes","A broken step holds up the warehouse"],"correct":3,"explanation":"In the messaging design each application processes the order message independently, so a slow or broken step does not hold up the others.","code":"The order app runs these one after another,\nwaiting for each step to answer before the next:\n  payment        2 s\n  inventory      3 s\n  confirmation   broken, times out after 30 s\n  warehouse      not reached"},
    {"section":"Example: an online shopping application","question":"In which design does a broken email step not stop the warehouse?","options":["Design Y","Design X","Both designs","Neither design"],"correct":0,"explanation":"In the messaging-based design the order app publishes one order message and each application processes it independently.","code":"Design X\n  order app to payment to inventory to email to warehouse\n  (each step calls the next one and waits)\nDesign Y\n  order app publishes one order message\n  payment, inventory, email and warehouse each take it"},
    {"section":"Example: an online shopping application","question":"Which of these is NOT one of the five things the shopping system may need to do?","options":["Record the order","Update inventory","Print a paper invoice","Notify the warehouse"],"correct":2,"explanation":"The list is record the order, process payment, update inventory, send an order confirmation and notify the warehouse."},
    {"section":"Why use messaging queues?","question":"Why did the queue depth fall after 10:05?","options":["The broker deleted the oldest order messages","Four consumers shared the queue's workload","The producer waited for consumers to catch up","Each consumer got its own copy of every order"],"correct":1,"explanation":"Scalability: multiple consumers can share the workload of a queue; each message still goes to only one of them.","code":"Sale day, queue ORDERS\n  time   consumers  depth\n  10:00  1          9,000 and rising\n  10:05  4          8,700 and falling\n  10:30  4          0"},
    {"section":"Why use messaging queues?","question":"Which advantage does this setup mainly show?","options":["Scalability","Integration","Asynchronous processing","Persistence"],"correct":1,"explanation":"Integration: different applications and technologies can exchange information through one messaging layer.","code":"Mainframe COBOL app  sends to  messaging layer\n.NET billing app     sends to  messaging layer\nJava claims service  reads from  messaging layer\nPython report job    reads from  messaging layer\nAll four only share the message format"},
    {"section":"Why use messaging queues?","question":"Which of these is NOT one of the six advantages the lesson lists?","options":["Decoupling","Resilience","Integration","Guaranteed ordering"],"correct":3,"explanation":"The six are decoupling, reliability, scalability, asynchronous processing, resilience and integration."},
    {"section":"Why use messaging queues?","question":"Which three advantages do these notes show, in order?","options":["Scalability, reliability, integration","Decoupling, scalability, integration","Decoupling, asynchronous processing, resilience","Integration, asynchronous processing, reliability"],"correct":2,"explanation":"No direct dependency is decoupling, not waiting for processing is asynchronous processing, and failures not stopping production is resilience.","code":"Team notes after moving checkout to a queue\n  1. checkout no longer knows stock-service's address\n  2. checkout replies to the customer before stock is updated\n  3. stock-service crashes did not stop checkouts being sent\n  (nothing else was changed)"},
    {"section":"Why use messaging queues?","question":"Which advantage best explains the faster checkout?","options":["Asynchronous processing","Integration of technologies","Scalability across consumers","Persistence of messages"],"correct":0,"explanation":"Asynchronous processing: applications do not have to wait for processing to finish.","code":"Before\n  checkout calls stock-service and waits up to 5 s\nAfter\n  checkout puts a message on a queue for stock-service\nResult\n  checkout answers in 200 ms; stock updates seconds later"},
    {"section":"Synchronous versus asynchronous communication","question":"Which communication style does this log show?","options":["Asynchronous","Publish/subscribe","Synchronous","Point-to-point"],"correct":2,"explanation":"Synchronous communication: Application A sends a request and waits for Application B to respond.","code":"09:00:00  postcode lookup sent to the address service\n09:00:00  app shows a spinner; the user cannot continue\n09:00:03  address service answers with 4 addresses\n09:00:03  app shows the addresses\n09:00:05  user picks one and carries on"},
    {"section":"Synchronous versus asynchronous communication","question":"When did the web shop thank the customer, relative to processing?","options":["After fulfilment had finished ord-5","Before ord-5 had been processed","At 09:04:12, when ord-5 was taken","Only once the consumer had replied"],"correct":1,"explanation":"Asynchronous: the sender carries on without waiting for the receiving application to finish; ord-5 was processed later.","code":"09:00:00  ord-5 placed in queue ORDERS\n09:00:00  web shop shows \"Thank you, order received\"\n09:00:01  customer keeps browsing\n09:04:12  fulfilment app takes ord-5 from ORDERS\n09:04:13  fulfilment app finishes ord-5"},
    {"section":"Synchronous versus asynchronous communication","question":"What happens to orders placed at 10:05 under each option?","options":["Both options fail until 10:15","Option 1 keeps them; option 2 fails","Option 1 fails or waits; option 2 keeps them","Both options keep them safe until 10:15"],"correct":2,"explanation":"A synchronous call depends on the other service being up; with a queue the order waits until the consumer comes back.","code":"The fulfilment app is down from 10:00 to 10:15.\nOption 1\n  web shop calls fulfilment directly and waits\nOption 2\n  web shop puts each order on a queue"},
    {"section":"Synchronous versus asynchronous communication","question":"Which statement is false?","options":["Synchronous: A sends a request and waits for B","Asynchronous: A sends a message and carries on","Queues are the standard way to make it asynchronous","Asynchronous: B always processes the message at once"],"correct":3,"explanation":"In asynchronous communication the message can be processed later by another application, not instantly."},
    {"section":"Synchronous versus asynchronous communication","question":"A customer must see their balance before they can do anything else. Which style fits, per the lesson's examples?","options":["A synchronous request and reply","An asynchronous queue message","A publish/subscribe event","A dead-letter retry"],"correct":0,"explanation":"The lesson's synchronous example is a customer checking a balance while the application waits for the banking service to answer."},
    {"section":"Two fundamental messaging patterns","question":"With point-to-point, how many deliveries happen in total, normally?","options":["18","3","6","2"],"correct":2,"explanation":"In point-to-point each message is normally delivered to only one of the competing consumers, so six messages mean six deliveries.","code":"Queue PAYMENTS\nConsumers reading it: c1, c2, c3\nThe producer sends six messages:\n  m1, m2, m3, m4, m5, m6\nAll three consumers stay running"},
    {"section":"Two fundamental messaging patterns","question":"With publish/subscribe, how many copies are received in total?","options":["4","3","7","12"],"correct":3,"explanation":"In publish/subscribe every subscriber receives its own copy: 4 events times 3 subscribers is 12 copies.","code":"Topic ORDER_EVENTS\nSubscribers: email, stock, analytics\nThe producer publishes four events:\n  e1, e2, e3, e4\nAll three subscribers stay running"},
    {"section":"Two fundamental messaging patterns","question":"What happens with analytics?","options":["It processes its own copy of e9 as usual","It waits for stock to recover first","It skips e9 because stock failed on it","It never gets e9, since stock took it"],"correct":0,"explanation":"In publish/subscribe each subscriber gets its own copy and processes it independently of the others.","code":"Topic ORDER_EVENTS\nSubscribers: email, stock, analytics\nEvent e9 published\n  email      processed e9\n  stock      crashed while handling e9\n  analytics  ???"},
    {"section":"Two fundamental messaging patterns","question":"Which job suits point-to-point rather than publish/subscribe?","options":["Telling email, stock and analytics about orders","Charging a card once for each payment request","Sending a price change to every store system","Letting several teams react to order created"],"correct":1,"explanation":"Point-to-point is for jobs that must be done once, such as processing a payment; pub/sub is for several systems reacting to one event."},
    {"section":"Two fundamental messaging patterns","question":"Several consumers compete for the messages in one queue. Which is true?","options":["Each consumer receives its own copy","Only the first consumer may ever read","Consumers must take turns in a fixed order","Each message normally goes to only one"],"correct":3,"explanation":"Several consumers can compete for the work in a queue, but any given message is normally delivered to only one of them."},
    {"section":"Important messaging terminology","question":"Which term describes what stock-app does in the last step?","options":["A retry","A payload","An acknowledgement","Persistence"],"correct":2,"explanation":"An acknowledgement is a confirmation of receipt or successful processing, depending on the technology.","code":"1. web-shop writes {\"orderId\":\"ORD7001\"} to ORDERS\n2. the broker stores it in ORDERS\n3. stock-app reads it\n4. stock-app updates the stock level\n5. stock-app confirms it was processed successfully"},
    {"section":"Important messaging terminology","question":"Which terms describe attempts 2 and 3, and ORDERS.DLQ?","options":["Acknowledgements; a topic","Retries; a dead-letter queue","Payloads; a message broker","Consumers; a persistent topic"],"correct":1,"explanation":"A retry is an attempt to process a failed message again; a dead-letter queue holds messages that cannot be delivered normally.","code":"attempt 1  ord-8  stock-app  FAILED (timeout)\nattempt 2  ord-8  stock-app  FAILED (timeout)\nattempt 3  ord-8  stock-app  FAILED (timeout)\nord-8 cannot be delivered normally\nord-8 moved to ORDERS.DLQ"},
    {"section":"Important messaging terminology","question":"Which terms fit rows 1 to 4, in order?","options":["Consumer, broker, queue, producer","Producer, payload, broker, consumer","Broker, producer, topic, consumer","Producer, broker, topic, consumer"],"correct":3,"explanation":"Producer creates and sends, broker manages messaging, topic is a named destination or stream, and consumer receives and processes.","code":"row  name          what it does\n1    billing-app   creates and sends INVOICE messages\n2    Kafka         manages the messaging\n3    INVOICES      named stream messages are published to\n4    report-app    receives and processes the messages"},
    {"section":"Important messaging terminology","question":"Which statement about an acknowledgement matches the lesson?","options":["Receipt or processing: it depends on the technology","It always means the message was fully processed","It always means only that the message arrived","It is sent by the producer to every consumer"],"correct":0,"explanation":"An acknowledgement confirms receipt or successful processing, depending on the technology."},
    {"section":"Important messaging terminology","question":"The lesson says its messaging terms are used across which technologies?","options":["Only Kafka and its tools","Only IBM MQ and MSMQ","IBM MQ, MSMQ and Kafka","REST, SOAP and gRPC"],"correct":2,"explanation":"The terms are used across IBM MQ, MSMQ and Kafka."},
    {"section":"Knowledge check","question":"Which of these student answers is wrong?","options":["Q2","Q3","Q4","Q5"],"correct":1,"explanation":"A producer creates and sends messages; the answer given for Q3 describes a consumer.","code":"Q2 synchronous or not: waits for a reply, or carries on\nQ3 producer: the app that receives and processes messages\nQ4 consumer: the app that receives and processes messages\nQ5 P2P vs pub/sub: P2P one consumer each; pub/sub a copy each\nQ1 purpose: apps exchange data without talking at the same time"},
    {"section":"Knowledge check","question":"Which pattern fits this requirement?","options":["Point-to-point","Publish/subscribe","A synchronous request","One competing consumer"],"correct":1,"explanation":"Publish/subscribe: every subscriber receives its own copy and processes it independently.","code":"Event: payment received for order ord-3\nSystems that need it:\n  ledger, email, loyalty points\nEach system must get the event\nand process it on its own"},
    {"section":"Knowledge check","question":"Which design fits this requirement?","options":["A queue that all three workers compete on","A topic that all three workers subscribe to","A topic with refund-1 as the only publisher","Three queues, one copy for each worker"],"correct":0,"explanation":"Point-to-point: several consumers compete for a queue, but each message is normally delivered to only one of them.","code":"Job: pay one refund of 40.00 for order ord-9\nWorkers available\n  refund-1, refund-2, refund-3\nThe refund must be paid by only one worker\n(the workers all run the same code)"},
    {"section":"Knowledge check","question":"A colleague says \"a consumer creates messages and a producer reads them\". What is the fix?","options":["Nothing: that is correct","Both are names for the broker","Swap them: producers send, consumers receive","Producers store them; consumers delete them"],"correct":2,"explanation":"A producer creates and sends messages; a consumer receives and processes them."},
    {"section":"Knowledge check","question":"Which two knowledge-check ideas does this flow show?","options":["Asynchronous comms and point-to-point","Synchronous comms and point-to-point","Asynchronous comms and publish/subscribe","Synchronous comms and publish/subscribe"],"correct":0,"explanation":"The producer carries on without waiting (asynchronous), and each message goes to one consumer from a queue (point-to-point).","code":"producer  sends to queue ORDERS\n14:00     producer sends ord-1 and carries on\n14:00     producer sends ord-2 and carries on\n14:06     consumer c1 receives ord-1\n14:07     consumer c2 receives ord-2"},
  ] as SeedQuestion[]).map(retireAt([3,5,19,21,24,28,30,33,37,40,42,43,44,45,46])),
};
