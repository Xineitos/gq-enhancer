import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "capstone-enterprise-order-processing",
  "idPrefix": "msg.capstone",
  "questions": ([
    {
      "section": "Business scenario",
      "question": "How many systems does the retail company in the capstone operate?",
      "options": [
        "One",
        "Five",
        "Ten",
        "Three"
      ],
      "correct": 3,
      "explanation": "Order, payment, inventory."
    },
    {
      "section": "Business scenario",
      "question": "Which three systems are in the capstone scenario?",
      "options": ["CRM, HR and payroll systems", "Online orders, payments, inventory", "Email, chat and video calls", "Web, mobile and desktop apps"],
      "correct": 1,
      "explanation": "Scenario."
    },
    {
      "section": "Business scenario",
      "question": "What does the company want messaging to achieve?",
      "options": ["Let systems talk without all being online", "Replace all of its databases with queues", "Speed up its website's CSS loading", "Remove the payment system entirely"],
      "correct": 0,
      "explanation": "Goal."
    },
    {
      "section": "Project requirements",
      "question": "The inventory app goes down for an hour. Which capstone requirement covers this?",
      "options": ["Handle temporary application outages", "Use exactly one consumer per queue", "Avoid any retries on failure", "Store messages in an email inbox"],
      "correct": 0,
      "explanation": "Requirements."
    },
    {
      "section": "Project requirements",
      "question": "A payment fails because of a brief network blip. Which capstone requirement applies?",
      "options": [
        "Never retry",
        "Delete failed messages silently",
        "Support message retries",
        "Use synchronous calls only"
      ],
      "correct": 2,
      "explanation": "Requirements."
    },
    {
      "section": "Project requirements",
      "question": "Support needs to find orders that could not be processed. Which capstone requirement is this?",
      "options": ["Hide failed messages from users", "Ignore failures to keep flowing", "A way to identify failed messages", "Restart the servers every night"],
      "correct": 2,
      "explanation": "Requirements."
    },
    {
      "section": "Project requirements",
      "question": "The team wants to watch queue depth and failures in real time. Which capstone requirement is this?",
      "options": ["Support operational monitoring", "Turn off logging to save space", "Avoid collecting any metrics", "Use no dashboards at all"],
      "correct": 0,
      "explanation": "Requirements."
    },
    {
      "section": "Project requirements",
      "question": "What should the solution do after accepting an order from a customer?",
      "options": [
        "Publish an order message",
        "Call the payment API synchronously only",
        "Email the warehouse manually",
        "Store it in a spreadsheet"
      ],
      "correct": 0,
      "explanation": "Requirements."
    },
    {
      "section": "Project requirements",
      "question": "Which services must be able to act on the order message?",
      "options": ["Only the marketing service", "Only the HR service", "No service acts on it", "Payment and inventory"],
      "correct": 3,
      "explanation": "Consumers."
    },
    {
      "section": "Project requirements",
      "question": "How many requirements does the capstone list?",
      "options": [
        "Three",
        "Eight",
        "Twelve",
        "Five"
      ],
      "correct": 1,
      "explanation": "Eight requirements."
    },
    {
      "section": "Part A: design the solution",
      "question": "What must you identify in Part A?",
      "options": ["Producer, technology, destination, consumers, format, errors", "Only the server brand, model and hosting provider", "Only the programming language for each service", "Only the team members and their responsibilities"],
      "correct": 0,
      "explanation": "Part A."
    },
    {
      "section": "Part A: design the solution",
      "question": "In the capstone, which application is the producer?",
      "options": [
        "The inventory service",
        "The payment service",
        "The dead-letter queue",
        "The online order application"
      ],
      "correct": 3,
      "explanation": "Producer."
    },
    {
      "section": "Part A: design the solution",
      "question": "In the capstone, which applications are consumers?",
      "options": [
        "The order application only",
        "The payment and inventory services",
        "The broker",
        "The DLQ"
      ],
      "correct": 1,
      "explanation": "Consumers."
    },
    {
      "section": "Part A: design the solution",
      "question": "Payment and inventory both need every order. Which pattern fits best?",
      "options": ["One point-to-point queue shared by both", "Pub/sub, or a topic with separate groups", "Synchronous HTTP calls only", "No messaging — use a shared table"],
      "correct": 1,
      "explanation": "Both need copies."
    },
    {
      "section": "Part A: design the solution",
      "question": "Why should Part A include an error-handling approach?",
      "options": ["It's decoration for the document", "Messaging never fails in practice", "Outages and bad messages need a plan", "It's optional in production designs"],
      "correct": 2,
      "explanation": "Error handling."
    },
    {
      "section": "Part A: design the solution",
      "question": "Which message format would suit the capstone, based on the course examples?",
      "options": ["A screenshot of each order page", "A Word document attached per order", "Plain text with no identifiers at all", "JSON with messageId, eventType, orderId, amount"],
      "correct": 3,
      "explanation": "Message design."
    },
    {
      "section": "Part B: implement with one technology",
      "question": "How many technology options does Part B offer?",
      "options": ["One: Kafka only", "Two: IBM MQ or Kafka", "Four: including RabbitMQ", "Three: IBM MQ, MSMQ or Kafka"],
      "correct": 3,
      "explanation": "Options."
    },
    {
      "section": "Part B: implement with one technology",
      "question": "In the IBM MQ option, what do you investigate after retrieving the message?",
      "options": [
        "Partitions and offsets",
        "Active Directory",
        "Consumer lag",
        "Queue depth"
      ],
      "correct": 3,
      "explanation": "IBM MQ option."
    },
    {
      "section": "Part B: implement with one technology",
      "question": "In the MSMQ option, what kind of queue do you create?",
      "options": [
        "A Kafka topic",
        "An IBM MQ transmission queue",
        "A private queue",
        "A public queue in AD"
      ],
      "correct": 2,
      "explanation": "MSMQ option."
    },
    {
      "section": "Part B: implement with one technology",
      "question": "In the Kafka option, what do you inspect after consuming the event?",
      "options": [
        "Queue depth only",
        "Partitions and offsets",
        "Channel status",
        "MSMQ journal"
      ],
      "correct": 1,
      "explanation": "Kafka option."
    },
    {
      "section": "Part B: implement with one technology",
      "question": "In the Kafka option, what do you create first?",
      "options": [
        "A private queue",
        "An orders topic",
        "A local queue",
        "A channel"
      ],
      "correct": 1,
      "explanation": "Kafka option."
    },
    {
      "section": "Part B: implement with one technology",
      "question": "In the MSMQ option, what do you verify at the end?",
      "options": [
        "That Kafka received it",
        "That the channel started",
        "That the message was processed",
        "That partitions exist"
      ],
      "correct": 2,
      "explanation": "MSMQ option."
    },
    {
      "section": "Part C: troubleshooting challenge",
      "question": "Which problem is NOT one of the three in Part C?",
      "options": [
        "The receiving application is offline",
        "A message contains invalid information",
        "The same business event is processed more than once",
        "The broker's licence expired"
      ],
      "correct": 3,
      "explanation": "Three problems."
    },
    {
      "section": "Part C: troubleshooting challenge",
      "question": "The receiving application is offline. Which ideas help?",
      "options": ["Deleting the queue", "Persistence plus depth/lag monitoring", "Turning off the producer for good", "Idempotency, and nothing else"],
      "correct": 1,
      "explanation": "Hint 1."
    },
    {
      "section": "Part C: troubleshooting challenge",
      "question": "A message contains invalid information. Which ideas help?",
      "options": ["Unlimited retries until it passes", "Validation, limited retries, a DLQ", "Silent deletion of the message", "More partitions on the topic"],
      "correct": 1,
      "explanation": "Hint 2."
    },
    {
      "section": "Part C: troubleshooting challenge",
      "question": "The same business event is processed twice. Which control helps?",
      "options": [
        "More retries",
        "Idempotency controls",
        "A larger queue",
        "Turning off persistence"
      ],
      "correct": 1,
      "explanation": "Hint 3."
    },
    {
      "section": "Part C: troubleshooting challenge",
      "question": "An order message has amount = 'abc'. Where should it end up after limited retries?",
      "options": ["The inventory database", "The DLQ, for investigation", "Retried forever", "Every consumer's inbox"],
      "correct": 1,
      "explanation": "Invalid data."
    },
    {
      "section": "Part C: troubleshooting challenge",
      "question": "The payment service charged the same order twice after a redelivery. What is the fix?",
      "options": ["Remove the queue and call payment directly", "Make payment idempotent, tracking order IDs", "Increase the number of retries allowed", "Add more consumers to the payment service"],
      "correct": 1,
      "explanation": "Duplicates."
    },
    {
      "section": "Part C: troubleshooting challenge",
      "question": "Inventory was offline for an hour. How do you show it caught up afterwards?",
      "options": ["The producer restarts on its own", "Queue depth or lag falls back to normal", "The dead-letter queue starts filling", "Nothing can show it caught up"],
      "correct": 1,
      "explanation": "Recovery."
    },
    {
      "section": "Capstone deliverables",
      "question": "Which deliverable shows how the order, payment and inventory systems connect?",
      "options": [
        "A messaging architecture diagram",
        "A logo",
        "A spreadsheet of salaries",
        "A video game"
      ],
      "correct": 0,
      "explanation": "Deliverables."
    },
    {
      "section": "Capstone deliverables",
      "question": "Which deliverable explains your choice between IBM MQ, MSMQ and Kafka?",
      "options": ["The chosen technology and why", "The broker's licence key", "A list of competitor products", "Your account password"],
      "correct": 0,
      "explanation": "Deliverables."
    },
    {
      "section": "Capstone deliverables",
      "question": "Which deliverable shows what an order message looks like?",
      "options": [
        "A CSS file",
        "A database dump",
        "A screenshot of your desktop",
        "An example message payload"
      ],
      "correct": 3,
      "explanation": "Deliverables."
    },
    {
      "section": "Capstone deliverables",
      "question": "Which deliverable proves your implementation actually sent and received a message?",
      "options": ["A promise that it works", "A blank page", "A design diagram only", "Evidence of delivery"],
      "correct": 3,
      "explanation": "Deliverables."
    },
    {
      "section": "Capstone deliverables",
      "question": "Which deliverable explains how you would handle the offline consumer, bad message and duplicate?",
      "options": [
        "A troubleshooting report",
        "A marketing plan",
        "A holiday request",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Deliverables."
    },
    {
      "section": "Capstone deliverables",
      "question": "Which deliverable records how your queue or topic is set up?",
      "options": ["The office floor plan", "A sales forecast", "The project logo", "The queue/topic config"],
      "correct": 3,
      "explanation": "Deliverables."
    },
    {
      "section": "Capstone deliverables",
      "question": "How many capstone deliverables are there?",
      "options": [
        "Two",
        "Ten",
        "Six",
        "Four"
      ],
      "correct": 2,
      "explanation": "Six deliverables."
    },
    {
      "section": "How the capstone is assessed",
      "question": "Which capstone criterion carries the most marks?",
      "options": [
        "Documentation (10)",
        "Working implementation (25)",
        "Technology selection (15)",
        "Message design (15)"
      ],
      "correct": 1,
      "explanation": "Rubric."
    },
    {
      "section": "How the capstone is assessed",
      "question": "How many marks is the architecture diagram worth?",
      "options": [
        "20",
        "10",
        "25",
        "5"
      ],
      "correct": 0,
      "explanation": "Rubric."
    },
    {
      "section": "How the capstone is assessed",
      "question": "How many marks is failure handling worth in the capstone?",
      "options": [
        "15",
        "25",
        "5",
        "30"
      ],
      "correct": 0,
      "explanation": "Rubric."
    },
    {
      "section": "How the capstone is assessed",
      "question": "How many marks is documentation worth in the capstone?",
      "options": [
        "20",
        "25",
        "15",
        "10"
      ],
      "correct": 3,
      "explanation": "Rubric."
    },
    {
      "section": "How the capstone is assessed",
      "question": "What is the recommended pass mark for the knowledge, practical and capstone assessments?",
      "options": [
        "50%",
        "70%",
        "90%",
        "100%"
      ],
      "correct": 1,
      "explanation": "Pass mark."
    },
    {
      "section": "How the capstone is assessed",
      "question": "In the practical rubric, how many marks are for producing a message?",
      "options": [
        "15",
        "10",
        "25",
        "5"
      ],
      "correct": 0,
      "explanation": "Practical rubric."
    },
    {
      "section": "How the capstone is assessed",
      "question": "In the practical rubric, how many marks are for identifying common messaging errors?",
      "options": [
        "15",
        "10",
        "5",
        "20"
      ],
      "correct": 0,
      "explanation": "Practical rubric."
    },
    {
      "section": "How the capstone is assessed",
      "question": "In the practical rubric, how many marks are for explaining technology selection?",
      "options": [
        "10",
        "15",
        "25",
        "5"
      ],
      "correct": 0,
      "explanation": "Practical rubric."
    },
    {
      "section": "How the capstone is assessed",
      "question": "What is the total for both the capstone and practical rubrics?",
      "options": [
        "50 each",
        "70 each",
        "100 marks each",
        "200 combined only"
      ],
      "correct": 2,
      "explanation": "Totals."
    },
    {
      "section": "Course completion",
      "question": "What score must you reach on the knowledge assessment to complete the course?",
      "options": [
        "At least 50%",
        "100%",
        "Any score",
        "At least 70%"
      ],
      "correct": 3,
      "explanation": "Completion."
    },
    {
      "section": "Course completion",
      "question": "Which hands-on work is required to complete the course?",
      "options": ["The IBM MQ, MSMQ and Kafka labs (or equivalents)", "Writing a short essay on messaging history", "Installing all three products in production", "Passing a timed typing test"],
      "correct": 0,
      "explanation": "Completion."
    },
    {
      "section": "Course completion",
      "question": "Besides the labs and the quiz, which project must you submit to complete the course?",
      "options": [
        "Submitting the capstone",
        "Buying a licence",
        "Running a production outage",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Completion."
    },
    {
      "section": "Course completion",
      "question": "Which skill must you demonstrate to complete the course?",
      "options": ["Memorising every IBM MQ command", "Basic messaging troubleshooting", "Writing Kafka from scratch", "Building a full website"],
      "correct": 1,
      "explanation": "Completion."
    },
    {
      "section": "Why should you know this?",
      "question": "Why build the capstone?",
      "options": ["It's decoration for the course portfolio", "It replaces the lessons for experienced learners", "It's only used by instructors for grading", "It ties the course into one design you can explain"],
      "correct": 3,
      "explanation": "Lesson intro."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which of the lesson's three use cases does this demo plan leave out?","options":["Handling an offline consumer, bad message, duplicate","Showing the architecture diagram of the systems","Proving delivery with a message sent and consumed","Justifying the chosen messaging technology"],"correct":0,"explanation":"Use case 3 is walking through how you would handle an offline consumer, a bad message and a duplicate event; the plan covers use cases 1 and 2 only.","code":"Capstone demo plan\n1. Show the order, payment and inventory diagram\n2. Justify the technology choice\n3. Show a message sent and a message consumed\n4. Show the queue in the admin console\n5. Take questions"},
    {"section":"Why should you know this?","question":"Which evidence does the lesson's use case 2 say proves that delivery works?","options":["A diagram of the order, payment and inventory systems","A written promise from the team that it all works","A queue or topic, a message sent, a message consumed","A list of the three technologies that were compared"],"correct":2,"explanation":"Use case 2: prove delivery with real evidence: a queue or topic, a message sent and a message consumed."},
    {"section":"Why should you know this?","question":"Based on the lesson's use case 1, which gap would the reviewer flag?","options":["The diagram does not show the systems","The technology choice is not justified","There is no evidence of a consumed event","Failure handling has not been covered"],"correct":1,"explanation":"Use case 1 shows the architecture diagram and justifies the technology; here the choice is stated with no reason.","code":"Design review feedback\ndiagram: clear, three systems shown\ntechnology: \"we used Kafka\", no reason given\nevidence: topic created, event consumed\nfailure handling: offline, bad message, duplicate covered"},
    {"section":"Business scenario","question":"Which part of the business scenario's goal does this design miss?","options":["The design has no online order application","Payment is never told about the orders at all","Inventory is updated before payment is taken","Systems can't work unless all are online at once"],"correct":3,"explanation":"The company wants messaging so the systems can communicate without all having to be online at the same time; direct calls reject orders whenever one system is down.","code":"Current design: direct calls\norder app calls the payment API and waits\nthen calls the inventory API and waits\nif either is down, the order is rejected\nSunday 02:00 inventory is patched for 30 minutes"},
    {"section":"Business scenario","question":"The order message uses publish/subscribe and both services subscribe. How many order copies are delivered in total?","options":["1,000","3,000","2,000","500"],"correct":2,"explanation":"In publish/subscribe every subscriber receives its own copy, so 1,000 messages reach two subscribers as 2,000 copies.","code":"Day of trading\norders accepted: 1,000\norder messages published: 1,000, one per order\nsubscribers: payment app, inventory app\neach subscriber handles each order once"},
    {"section":"Business scenario","question":"The payment app is down for maintenance at 02:00 while customers keep ordering. What does the scenario's goal require?","options":["Orders are still accepted and paid for later","Orders are rejected until payment is back","The order app waits for payment to answer","Orders skip payment and go to inventory"],"correct":0,"explanation":"The point of messaging in the scenario is that the systems can communicate without all being online at the same time, so orders wait for payment to return."},
    {"section":"Project requirements","question":"Which project requirement does this design miss?","options":["Support message retries after failures","Handle temporary outages","Identify failed messages","Support operational monitoring"],"correct":3,"explanation":"Every requirement is covered except operational monitoring, which the design leaves out.","code":"Design checklist\naccept order: order app web form\npublish order message: orders topic\npayment: consumes and processes the transaction\ninventory: consumes and updates stock\noutages: messages are kept until consumers come back\nretries: 3, with a growing delay\nfailed messages: sent to DLQ.ORDERS\nmonitoring: none planned"},
    {"section":"Project requirements","question":"Which project requirement does this design fail?","options":["Support message retries after failures","Provide a way to identify failed messages","Support operational monitoring of queues","Publish an order message for each order"],"correct":1,"explanation":"Failing messages are deleted without a trace, so support has no way to identify them; a dead-letter destination would meet the requirement.","code":"Design checklist\norders published to topic orders, persistent\npayment and inventory each have their own subscription\nretries: 3 per message, growing delay\nafter the 3rd failure: message deleted, logged nowhere\ndashboard: queue depth and consumer status"},
    {"section":"Project requirements","question":"Which capstone requirement does message persistence most directly address?","options":["Handle temporary application outages","Support message retries after failures","Provide a way to identify failed messages","Support operational monitoring of queues"],"correct":0,"explanation":"Persistent messages wait while a consumer is offline, which is how the solution handles temporary application outages."},
    {"section":"Project requirements","question":"Which is NOT one of the capstone's eight requirements?","options":["Support message retries after failures","Let the inventory service update stock","Guarantee exactly-once delivery by default","Support operational monitoring of queues"],"correct":2,"explanation":"The requirements are accept, publish, payment, inventory, outages, retries, identifying failed messages and monitoring; exactly-once is not one of them."},
    {"section":"Project requirements","question":"Which test covers the requirement \"handle temporary application outages\"?","options":["T1","T3","T4","T5"],"correct":1,"explanation":"T3 stops a consumer and shows it catching up afterwards; T4 covers identifying failed messages and T5 monitoring.","code":"Test evidence\nT1: order 1001 accepted, ORDER_CREATED published\nT2: payment consumer charged order 1001\nT3: inventory stopped 10 min, then caught up\nT4: a bad order sent, found in DLQ.ORDERS\nT5: depth and lag shown on the dashboard"},
    {"section":"Part A: design the solution","question":"Consumers will ignore repeats by recording each processed ID. What is this payload missing?","options":["A currency code field","An eventType string field","A customerId string field","A messageId or orderId field"],"correct":3,"explanation":"An idempotent consumer records each processed messageId or orderId and ignores repeats; this payload has neither.","code":"{\n  \"eventType\": \"ORDER_CREATED\",\n  \"customerId\": \"CUST100\",\n  \"amount\": 250.00,\n  \"currency\": \"USD\"\n}"},
    {"section":"Part A: design the solution","question":"Which Part A item is missing from this design?","options":["The producer application","The queue or topic","The error-handling approach","The message format"],"correct":2,"explanation":"Part A asks for the producer, technology, queue or topic, consumers, message format and error-handling approach; error handling is missing.","code":"Part A design\nproducer: online order application\ntechnology: Kafka\ndestination: topic orders\nconsumers: payment, inventory\nmessage format: JSON, ORDER_CREATED"},
    {"section":"Part A: design the solution","question":"What goes wrong with this design?","options":["Each order reaches only one of the two services","Both services get every order twice","The order app must wait for both services","Messages stay on ORDERS.Q after being read"],"correct":0,"explanation":"In point-to-point messaging each message goes to only one consumer, so payment and inventory compete; both need their own copy (publish/subscribe or separate subscriptions).","code":"Design\norder app puts ORDER_CREATED on ORDERS.Q\npayment service gets from ORDERS.Q\ninventory service gets from ORDERS.Q\none message per order, point-to-point queue"},
    {"section":"Part A: design the solution","question":"In the course's order message, what does the eventType field tell consumers?","options":["Which queue manager stored the message","How many times it has been retried","Which consumer group must read it","What happened, such as ORDER_CREATED"],"correct":3,"explanation":"The messageId identifies the message, eventType says what happened, and the remaining fields are the business data."},
    {"section":"Part A: design the solution","question":"Payment and inventory both need every order, and a reporting team later wants to replay a month of orders. Which technology suits Part A best?","options":["IBM MQ, with one shared point-to-point queue","Kafka, with a topic and a group per service","MSMQ, with one private queue for both","Direct HTTP calls from the order app"],"correct":1,"explanation":"Multiple independent consumers and replay of retained events are reasons to choose Kafka; a shared queue gives each order to only one service."},
    {"section":"Part A: design the solution","question":"Payment sends a reply for an order. Which part of the message design links the reply back to the original order request?","options":["Correlation information in the headers","The currency field of the payload","The expiration time of the message","The name of the destination queue"],"correct":0,"explanation":"Optional correlation information links related messages, such as a payment reply back to the original order request."},
    {"section":"Part B: implement with one technology","question":"In the Kafka option, what does the lesson say about this replication factor?","options":["It is required whenever there are 3 partitions","It stops consumers from reading the partitions","Fine for a one-broker lab, not resilient production","It keeps three copies of every partition"],"correct":2,"explanation":"A replication factor of 1 is fine for a single-broker learning environment but not for a resilient production cluster.","code":"kafka-topics.sh \\\n  --bootstrap-server localhost:9092 \\\n  --create \\\n  --topic orders \\\n  --partitions 3 \\\n  --replication-factor 1"},
    {"section":"Part B: implement with one technology","question":"Billing already read both events. What does this console consumer show?","options":["Nothing, as billing consumed them","Both events, 1001 and 1002","Only events produced after it starts","Only the first event, 1001"],"correct":1,"explanation":"--from-beginning reads all retained messages, and consuming an event does not remove it from a Kafka topic.","code":"kafka-console-producer.sh \\\n  --bootstrap-server localhost:9092 --topic orders\n{\"orderId\":\"1001\",\"status\":\"CREATED\"}\n{\"orderId\":\"1002\",\"status\":\"CREATED\"}\n\nkafka-console-consumer.sh \\\n  --bootstrap-server localhost:9092 --topic orders \\\n  --from-beginning"},
    {"section":"Part B: implement with one technology","question":"ORDER.QUEUE starts empty. What does CURDEPTH show after amqsput, and then after amqsget?","options":["0, then 1","1, then 1","0, then 0","1, then 0"],"correct":3,"explanation":"amqsput puts the one message on the queue (depth 1) and amqsget gets it off again (depth 0).","code":"DEFINE QLOCAL(ORDER.QUEUE)\nDISPLAY QLOCAL(ORDER.QUEUE)\n\namqsput ORDER.QUEUE QM1\nOrder 1001 created successfully\n\namqsget ORDER.QUEUE QM1"},
    {"section":"Part B: implement with one technology","question":"What is wrong with this IBM MQ lab sequence?","options":["amqsget must run before amqsput","DISPLAY QLOCAL must come before DEFINE","It puts to ORDER.QUEUE before defining it","amqsput needs the queue manager first"],"correct":2,"explanation":"The lab creates the queue with DEFINE QLOCAL first, then sends with amqsput and reads with amqsget; here the put runs before the queue exists.","code":"amqsput ORDER.QUEUE QM1\nOrder 1001 created\nDEFINE QLOCAL(ORDER.QUEUE)\nDISPLAY QLOCAL(ORDER.QUEUE)\namqsget ORDER.QUEUE QM1"},
    {"section":"Part B: implement with one technology","question":"Sending fails with \"queue not found\". Which line confirms whether OrderQueue itself exists?","options":["Get-MsmqQueue -Name \"OrderQueue\"","Get-Service MSMQ","New-MsmqQueue -Name \"OrderQueue\"","Get-MsmqQueue -Name \"PaymentQueue\""],"correct":0,"explanation":"Get-MsmqQueue -Name \"OrderQueue\" gets that one queue; Get-Service MSMQ only checks the Windows service and New-MsmqQueue creates a queue.","code":"New-MsmqQueue -Name \"OrderQueue\"\nGet-MsmqQueue\nGet-MsmqQueue -Name \"OrderQueue\"\nGet-Service MSMQ\nGet-MsmqQueue -Name \"PaymentQueue\""},
    {"section":"Part B: implement with one technology","question":"OrderQueue held only this one message. What is left on the queue after the code prints it?","options":["The message, as Receive() only reads a copy","The message, until the app is restarted","Two copies, one of them marked as read","Nothing: Receive() took the message off"],"correct":3,"explanation":"Receive() takes the message off the queue, which is why the MSMQ lab verifies the message is no longer on the queue after retrieval.","code":"using System.Messaging;\n\nstring path = @\".\\Private$\\OrderQueue\";\nMessageQueue queue = new MessageQueue(path);\nqueue.Formatter = new XmlMessageFormatter(\n    new string[] { \"System.String\" }\n);\nvar message = queue.Receive();\nConsole.WriteLine(message.Body);"},
    {"section":"Part B: implement with one technology","question":"The consumer restarts after a crash. Which order does it process next?","options":["Order 1004","Order 1007","Order 1010","Order 1001"],"correct":1,"explanation":"A restarted consumer resumes from its committed offset; offset 2 in partition 0 holds Order 1007.","code":"Partition 0\n\nOffset 0 -> Order 1001\nOffset 1 -> Order 1004\nOffset 2 -> Order 1007\nOffset 3 -> Order 1010\n\ngroup order-processors resumes from committed offset 2"},
    {"section":"Part C: troubleshooting challenge","question":"The payment consumer records processed messageIds. How many charges do these three incoming messages cause?","options":["1","2","3","0"],"correct":0,"explanation":"An idempotent consumer ignores messageIds it has already processed, so only MSG10003 causes a charge.","code":"Payment consumer, idempotency check\nalready processed: MSG10001, MSG10002\nincoming: MSG10002 (redelivered)\nincoming: MSG10003\nincoming: MSG10001 (redelivered)"},
    {"section":"Part C: troubleshooting challenge","question":"Which Part C hint would have stopped ORD-77 using up three retries?","options":["Adding idempotency controls","Adding partitions to the topic","Validating the message first","Making the messages persistent"],"correct":2,"explanation":"For a message with invalid information the hints are validation, limited retries and a dead-letter queue; validation catches it before any retry.","code":"Order flow log\nORD-77 received, amount \"abc\"\npayment: retry 1 failed, invalid amount\npayment: retry 2 failed, invalid amount\npayment: retry 3 failed, moved to DLQ"},
    {"section":"Part C: troubleshooting challenge","question":"Which statement does this incident timeline support?","options":["The orders were lost while it was offline","Persistence kept the orders until it returned","The dead-letter queue received the backlog","Payment had to reprocess all the orders"],"correct":1,"explanation":"The orders waited on the queue (depth rose) and were processed when inventory returned (depth fell to 0): persistence plus depth monitoring, the hints for problem 1.","code":"Incident: inventory offline 01:00 to 03:00\n01:00 ORDERS depth 0\n02:00 ORDERS depth 1,800\n03:00 inventory back online\n03:40 ORDERS depth 0"},
    {"section":"Part C: troubleshooting challenge","question":"Which pairing of Part C problems and hints is right?","options":["Offline: idempotency; bad data: persistence; repeat: DLQ","Offline: DLQ; bad data: idempotency; repeat: persistence","Offline: retries; bad data: idempotency; repeat: DLQ","Offline: persistence; bad data: DLQ; repeat: idempotency"],"correct":3,"explanation":"Offline consumer: persistence and monitoring depth or lag. Invalid information: validation, limited retries and a DLQ. Duplicate event: idempotency controls."},
    {"section":"Part C: troubleshooting challenge","question":"Stock dropped twice for one order. What fixes this?","options":["Turn off retries on the inventory queue","Add a second inventory consumer","Record processed orderIds and skip repeats","Make the order messages non-persistent"],"correct":2,"explanation":"The same business event was processed twice after redelivery; idempotency controls, such as recording processed orderIds and ignoring repeats, stop the duplicate effect.","code":"02:00:00 inventory gets ORDER 1001, stock 10 to 9\n02:00:01 inventory crashes before acknowledging\n02:01:00 inventory restarts, ORDER 1001 redelivered\n02:01:01 stock 9 to 8\n02:01:02 ORDER 1001 acknowledged"},
    {"section":"Part C: troubleshooting challenge","question":"What does this lag readout show at 04:20?","options":["Inventory is catching up on the backlog","Inventory has lost 2,100 order events","Producers stopped sending at 04:00","The events were moved to a dead-letter queue"],"correct":0,"explanation":"Falling consumer lag means the restarted consumer is working through the retained events it missed; consuming does not lose events.","code":"group inventory, topic orders\n03:00 lag 0\n03:30 lag 2,400, inventory offline\n04:00 lag 2,400, inventory restarted\n04:20 lag 300"},
    {"section":"Capstone deliverables","question":"Which deliverable is missing from this submission?","options":["The selected technology and why","The queue or topic configuration","An example message payload","Evidence of successful message delivery"],"correct":3,"explanation":"The six deliverables are the diagram, technology and why, queue or topic configuration, example payload, evidence of delivery and troubleshooting report.","code":"Capstone submission\n1. Architecture diagram: order, payment, inventory\n2. Technology: Kafka, with reasons\n3. Topic config: orders, 3 partitions\n4. Example ORDER_CREATED payload\n5. Troubleshooting report"},
    {"section":"Capstone deliverables","question":"Which capstone deliverable is this?","options":["The queue or topic configuration","An example message payload","Evidence of successful delivery","The troubleshooting report"],"correct":1,"explanation":"A sample ORDER_CREATED message with its fields is the example message payload deliverable.","code":"{\n  \"messageId\": \"MSG10001\",\n  \"eventType\": \"ORDER_CREATED\",\n  \"orderId\": \"ORD5001\",\n  \"amount\": 250.00\n}"},
    {"section":"Capstone deliverables","question":"Which capstone deliverable does this excerpt provide?","options":["Evidence of successful message delivery","The queue or topic configuration","The messaging architecture diagram","The troubleshooting report"],"correct":0,"explanation":"A message put and then got back from the queue is evidence of successful message delivery.","code":"Evidence pack, IBM MQ option\namqsput ORDER.QUEUE QM1\ntyped: Order 1001 created successfully\namqsget ORDER.QUEUE QM1\noutput: Order 1001 created successfully"},
    {"section":"Capstone deliverables","question":"Which deliverable does this belong in?","options":["An example message payload","Evidence of successful delivery","The queue or topic configuration","The selected technology and why"],"correct":2,"explanation":"Commands that create and display the queues show how they are set up: the queue or topic configuration deliverable.","code":"DEFINE QLOCAL(ORDER.QUEUE)\nDEFINE QLOCAL(ORDER.DLQ)\nDISPLAY QLOCAL(ORDER.QUEUE)\nDISPLAY QLOCAL(ORDER.DLQ)\nDISPLAY QMGR"},
    {"section":"Capstone deliverables","question":"A student submits a strong diagram but just writes \"we picked Kafka\". Which deliverable is incomplete?","options":["The messaging architecture diagram","The selected technology and why","The queue or topic configuration","The example message payload"],"correct":1,"explanation":"The deliverable is your selected technology and why you chose it; the reason is missing."},
    {"section":"How the capstone is assessed","question":"What is this capstone score, and does it pass?","options":["71: just above the pass mark","69: a pass, as 60% is enough","74: a comfortable pass","69: below the 70% pass mark"],"correct":3,"explanation":"18 + 10 + 12 + 15 + 8 + 6 = 69 out of 100, just below the recommended 70% pass mark.","code":"Capstone marks\narchitecture diagram 18 of 20\ntechnology selection 10 of 15\nmessage design 12 of 15\nworking implementation 15 of 25\nfailure handling 8 of 15\ndocumentation 6 of 10"},
    {"section":"How the capstone is assessed","question":"What is this practical assessment score, and does it pass?","options":["65: a fail","75: a fail, as 80% is needed","75: a pass","85: a pass"],"correct":2,"explanation":"Consuming a message is worth 15 and troubleshooting 10, so 25 marks are lost: 75 out of 100, above the 70% pass mark.","code":"Practical assessment, marks lost\ncreating the queue or topic: 0 lost\nproducing a message: 0 lost\nconsuming a message: all lost, nothing consumed\ntroubleshooting: all lost\nevery other criterion: 0 lost"},
    {"section":"How the capstone is assessed","question":"Which practical assessment criterion is worth 15 marks?","options":["Creating the queue or topic","Explaining messaging architecture","Troubleshooting","Explaining persistence and delivery"],"correct":0,"explanation":"Creating the queue or topic is worth 15; explaining architecture, troubleshooting and explaining persistence and delivery are worth 10 each."},
    {"section":"Course completion","question":"Has student A completed the course?","options":["Yes: every other requirement is met","No: the capstone also needs a pass first","Yes: 68% rounds up to the 70% needed","No: the knowledge assessment is below 70%"],"correct":3,"explanation":"Completion needs at least 70% on the knowledge assessment; 68% falls short even though everything else is done.","code":"Course record, student A\nall topics: completed\nlabs: IBM MQ, MSMQ and Kafka done\nknowledge assessment: 68%\ncapstone: submitted\ntroubleshooting: demonstrated"},
    {"section":"Course completion","question":"What stops student B completing the course?","options":["The MSMQ lab was an equivalent lab","The capstone has not been submitted","The assessment needs at least 80%","Troubleshooting is not required"],"correct":1,"explanation":"Equivalent guided labs count and 74% clears the 70% bar, but submitting the capstone is required.","code":"Course record, student B\nall topics: completed\nlabs: IBM MQ and Kafka; MSMQ via an equivalent guided lab\nknowledge assessment: 74%\ncapstone: not submitted\ntroubleshooting: demonstrated"},
  ] as SeedQuestion[]).map(retireAt([1,9,10,30,31,32,33,34,35,36,39,40,44,46,48])),
};
