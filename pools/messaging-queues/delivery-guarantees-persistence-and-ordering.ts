import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "delivery-guarantees-persistence-and-ordering",
  "idPrefix": "msg.delivery",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"How much was the customer charged in total?","options":["60.00","30.00","0.00","90.00"],"correct":1,"explanation":"As in use case 1, the payment was delivered twice under at-least-once, and the idempotency check stopped a second charge.","code":"10:00:01  PAYMENTS  delivers MSG8801, order ORD42, charge 30.00\n10:00:02  consumer  charges ORD42 30.00, records MSG8801\n10:00:09  PAYMENTS  delivers MSG8801 again (at-least-once)\n10:00:09  consumer  MSG8801 already recorded, skipped\n10:00:10  no further deliveries of MSG8801"},
    {"section":"Why should you know this?","question":"What does the processing app find when it starts at 07:00?","options":["Only TXN-2, the most recent one","Nothing: both were sent while it was down","TXN-1 twice, once for each send","TXN-1 and TXN-2, still waiting for it"],"correct":3,"explanation":"Use case 2: the processing app is offline overnight and persistent messages are still waiting for it in the morning.","code":"22:00  processing app stopped for the night\n22:05  payment app sends TXN-1 (persistent)\n23:30  payment app sends TXN-2 (persistent)\n07:00  processing app starts again\n07:01  processing app reads its queue"},
    {"section":"Why should you know this?","question":"Which idea from the lesson explains this error?","options":["Ordering guarantees","Persistence and retention","At-most-once message loss","Idempotency controls"],"correct":0,"explanation":"Use case 3: a dispatch event processed before the order exists is explained by ordering guarantees.","code":"09:00:00.10  ORDER_DISPATCHED for ORD77 reaches the warehouse\n09:00:00.11  warehouse error: order ORD77 not found\n09:00:00.30  ORDER_CREATED for ORD77 is processed\n09:00:00.31  order ORD77 now exists\n09:00:01.00  no retry of the dispatch event"},
    {"section":"Why should you know this?","question":"According to the lesson, what do delivery guarantees decide?","options":["Whether a message can be lost or processed twice","Which queue a message is sent to in the end","How the payload is turned into bytes","How long a message waits before it expires"],"correct":0,"explanation":"Delivery guarantees decide whether a message can be lost or processed twice, which matters a great deal when it is money."},
    {"section":"Why should you know this?","question":"Which use case is about a message being processed twice?","options":["An app offline overnight finds messages waiting","A dispatch event handled before the order exists","An order queue keeps 100 orders during an outage","A repeated payment is stopped by an idempotency check"],"correct":3,"explanation":"Use case 1: a payment is delivered twice under at-least-once, and an idempotency check stops a double charge."},
    {"section":"Message delivery guarantees","question":"Does MSG3 break this model's promise?","options":["Yes: at-most-once never loses a message","Yes: each message must arrive twice","No: zero or one delivery is allowed","No, but only because MSG3 was persistent"],"correct":2,"explanation":"At-most-once delivers a message zero or one time; its main concern is possible message loss.","code":"Delivery model: at-most-once\n  MSG1  delivered 1 time\n  MSG2  delivered 1 time\n  MSG3  delivered 0 times\n  MSG4  delivered 1 time"},
    {"section":"Message delivery guarantees","question":"Which message breaks this model's promise?","options":["MSG2","MSG4","None of them","MSG3"],"correct":3,"explanation":"At-least-once means a message may be delivered more than once, but at least once; duplicates (MSG2, MSG4) are allowed, a lost MSG3 is not.","code":"Delivery model: at-least-once\n  MSG1  delivered 1 time\n  MSG2  delivered 2 times\n  MSG3  delivered 0 times\n  MSG4  delivered 3 times"},
    {"section":"Message delivery guarantees","question":"Which delivery models fit these two feeds?","options":["Temperature at-most-once; transfers at-least-once","Temperature at-least-once; transfers at-most-once","Both at-most-once, since duplicates are handled","Both at-least-once, since losing data is never ok"],"correct":0,"explanation":"At-most-once risks loss, which the temperature feed accepts; at-least-once risks duplicates, which the idempotent bank consumer handles.","code":"feed               losing some is ok?   duplicates handled?\nroom temperature   yes                  not needed\nbank transfers     no                   yes, idempotent consumer\n(one reading per minute for the temperature feed)\n(every transfer must arrive for the bank feed)"},
    {"section":"Message delivery guarantees","question":"Which statement about the three delivery models is false?","options":["At-least-once: the main concern is duplicates","Exactly-once: it needs correct config and design","At-most-once: the main concern is duplicates","At-most-once: delivered zero or one time"],"correct":2,"explanation":"At-most-once's main concern is possible message loss; duplicate processing is the concern of at-least-once."},
    {"section":"Message delivery guarantees","question":"Under exactly-once, what does the lesson say is protected against duplicate effects?","options":["Network traffic, in all cases","Processing, within defined guarantees","Storage, across every broker","Ordering, across all partitions"],"correct":1,"explanation":"Exactly-once: processing is protected against duplicate effects within defined guarantees."},
    {"section":"Message delivery guarantees","question":"How many rows end up in the orders table?","options":["3","2","5","4"],"correct":2,"explanation":"At-least-once may deliver a message more than once; with no idempotency check each of the 5 deliveries inserts a row.","code":"Delivery model: at-least-once, no idempotency check\nProducer sends ORDER messages A, B and C\nDeliveries the consumer sees, in order:\n  A, B, B, C, C\nEach delivery inserts one row into the orders table"},
    {"section":"Exactly-once is not automatic","question":"What does this print?","options":["45","20","25","5"],"correct":2,"explanation":"The consumer records each processed messageId and ignores repeats, so the second M1 is skipped: 20 + 5 = 25.","code":"const processed = new Set();\nlet charged = 0;\nfunction handle(msg) {\n  if (processed.has(msg.messageId)) return;\n  processed.add(msg.messageId);\n  charged += msg.amount;\n}\n[{ messageId: \"M1\", amount: 20 }, { messageId: \"M2\", amount: 5 }, { messageId: \"M1\", amount: 20 }].forEach(handle);\nconsole.log(charged);"},
    {"section":"Exactly-once is not automatic","question":"Payment M7 is redelivered. What does this print, and why?","options":["2: it records timestamps, not messageIds","1: the repeated M7 is ignored","0: both deliveries are skipped","1: a Set keeps only the first M7"],"correct":0,"explanation":"The check is keyed on the timestamp, which differs, so M7 is charged twice; recording the messageId (or orderId) would ignore the repeat.","code":"const seen = new Set();\nlet charges = 0;\nfunction handle(msg) {\n  if (seen.has(msg.timestamp)) return;\n  seen.add(msg.timestamp);\n  charges++;\n}\nhandle({ messageId: \"M7\", timestamp: \"10:00:01\" });\nhandle({ messageId: \"M7\", timestamp: \"10:00:04\" });\nconsole.log(charges);"},
    {"section":"Exactly-once is not automatic","question":"How many confirmation emails does this consumer send?","options":["5","3","2","1"],"correct":1,"explanation":"It records each processed orderId and ignores repeats, so ORD1, ORD2 and ORD3 get one email each.","code":"done = set()\nemails = 0\nmsgs = [{\"orderId\": \"ORD1\"}, {\"orderId\": \"ORD2\"}, {\"orderId\": \"ORD1\"}, {\"orderId\": \"ORD3\"}, {\"orderId\": \"ORD2\"}]\nfor msg in msgs:\n    if msg[\"orderId\"] in done:\n        continue\n    done.add(msg[\"orderId\"])\n    emails += 1\nprint(emails)"},
    {"section":"Exactly-once is not automatic","question":"Which statement about an idempotent consumer is false?","options":["It gives the same result for one or many runs","It can record each processed messageId","It can ignore repeats it has already seen","It only works with exactly-once delivery"],"correct":3,"explanation":"Idempotency is what applications add because delivery alone doesn't guarantee single business processing; it protects under at-least-once too."},
    {"section":"Exactly-once is not automatic","question":"Which deliveries are actually processed?","options":["MSG102 and MSG101","All four deliveries","MSG103 only","MSG103 and MSG105"],"correct":3,"explanation":"MSG102 and MSG101 are already recorded, so the idempotent consumer ignores them and processes only MSG103 and MSG105.","code":"processed_messages before\n  MSG101, MSG102, MSG104\nIncoming deliveries, in order\n  MSG103, MSG102, MSG105, MSG101\nRule: skip any messageId already recorded\nAfter processing a message, record its messageId"},
    {"section":"Exactly-once is not automatic","question":"When does the lesson say applications should use idempotency controls?","options":["Only when the broker is set to at-most-once","When duplicates could cause business problems","Only when messages are written in JSON","When the consumer runs on a single server"],"correct":1,"explanation":"Applications should use idempotency controls when duplicate processing could cause financial or business problems."},
    {"section":"Message persistence","question":"Is TXN-5 sure to be waiting when the app returns on Wednesday?","options":["No: the outage is longer than the retention","Yes: persistence keeps messages forever","Yes: persistence overrides any retention","No: persistent messages never survive outages"],"correct":0,"explanation":"The system retains messages according to its persistence and retention configuration; a 39-hour outage outlasts 24 hours of retention.","code":"queue TXN settings\n  persistence   on\n  retention     24 hours\nprocessing app offline Mon 18:00 to Wed 09:00\nTXN-5 sent Mon 18:30"},
    {"section":"Message persistence","question":"What makes TXN-900 still available when processing starts at 14:40?","options":["The processing app's own speed","The size of the TXN-900 payload","The ordering guarantee of the queue","The persistence and retention settings"],"correct":3,"explanation":"The messaging system can retain the message according to its persistence and retention configuration, so it can be processed later.","code":"13:50  processing app goes offline\n14:00  payment app sends transaction TXN-900\n14:00  messaging system: persistence on, retention 7 days\n14:40  processing app starts again\n14:41  processing app processes TXN-900"},
    {"section":"Message persistence","question":"According to the lesson, what does persistent messaging let messages survive?","options":["Certain system or application interruptions","Every possible disaster, with no limits","Only planned network maintenance windows","Only failures inside the consumer's code"],"correct":0,"explanation":"Persistent messaging allows messages to survive certain system or application interruptions."},
    {"section":"Message persistence","question":"Which problem does persistence NOT address?","options":["A message lost while the consumer is offline","A message lost in an application interruption","A message processed twice after redelivery","A message gone before a later restart"],"correct":2,"explanation":"Persistence keeps messages through interruptions; duplicate processing is handled by idempotency controls."},
    {"section":"Message persistence","question":"Which option still has the orders at 10:05?","options":["Option A only","Option B only","Both options","Neither option"],"correct":1,"explanation":"Messages should be stored persistently on the queue or topic; orders held only in the order app's memory are lost when it restarts.","code":"Inventory is down from 10:00 to 10:10.\nOption A: orders kept in the order app's memory\nOption B: orders stored persistently by the messaging system\nThe order app restarts at 10:04\nOrders placed 10:00 to 10:03: 40"},
    {"section":"Message ordering","question":"Which ordering is guaranteed by Kafka here?","options":["ORD1-created before ORD1-paid","ORD1-created before ORD2-created","ORD2-paid after ORD1-dispatched","All five events in one global order"],"correct":0,"explanation":"Kafka ordering is guaranteed within a partition, not across an entire multi-partition topic.","code":"Topic ORDERS, 2 partitions\n  partition 0: ORD1-created, ORD1-paid, ORD1-dispatched\n  partition 1: ORD2-created, ORD2-paid\nOne consumer reads both partitions\nEvents were written in the order shown"},
    {"section":"Message ordering","question":"Which step is out of the lesson's business sequence?","options":["Dispatch was processed before the warehouse received it","Payment was processed before the order was created","The warehouse received it before payment was made","Nothing: this follows the lesson's business sequence"],"correct":1,"explanation":"The sequence is create, pay, receive, dispatch; processing the payment before the order is created could make the business process fail.","code":"Processing log for order ORD55\n  1  ORDER_PAID           processed\n  2  ORDER_CREATED        processed\n  3  WAREHOUSE_RECEIVED   processed\n  4  ORDER_DISPATCHED     processed"},
    {"section":"Message ordering","question":"Does Kafka guarantee ORD9's events are processed in the order sent?","options":["Yes: the topic keeps all its events in order","Yes: Kafka orders every event it receives","No: the events sit in different partitions","No: Kafka never keeps any order at all"],"correct":2,"explanation":"Kafka guarantees order within a partition, not across a multi-partition topic, so ORD9's events may be processed out of order.","code":"Topic EVENTS, 3 partitions\n  ORD9 created      written to partition 0\n  ORD9 paid         written to partition 2\n  ORD9 dispatched   written to partition 1\nEvents were sent in the order shown"},
    {"section":"Message ordering","question":"How does the lesson define message ordering?","options":["The number of messages a queue can hold","The sequence messages are delivered or processed in","The priority a broker gives to each producer","The order in which consumers are started"],"correct":1,"explanation":"Message ordering determines the sequence in which messages are delivered or processed."},
    {"section":"Message ordering","question":"Which statement about ordering is false?","options":["Technologies differ in their ordering guarantees","Kafka guarantees order within a partition","Kafka orders a whole multi-partition topic","Out-of-order events can break a business flow"],"correct":2,"explanation":"Kafka ordering is guaranteed within a partition, not across an entire multi-partition topic."},
    {"section":"Message ordering","question":"Which step completes the lesson's business sequence?","options":["Customer cancels the order","Payment is refunded to the customer","Order confirmation email is resent","Warehouse receives the order"],"correct":3,"explanation":"The sequence is: create the order, pay for it, the warehouse receives it, then the warehouse dispatches it.","code":"Business sequence for an order\n  1  Customer creates an order\n  2  Customer pays for the order\n  3  ???\n  4  Warehouse dispatches the order"},
    {"section":"Practical exercise: order processing","question":"What happens to these orders, per the exercise's model answer?","options":["They fail or wait for 10 minutes","They are stored persistently on a queue","They are each processed twice","They are moved to a dead-letter queue"],"correct":0,"explanation":"With synchronous calls, orders fail or wait for the 10 minutes inventory is down.","code":"Shop design S\n  order app calls inventory directly and waits\n  inventory unavailable 10:00 to 10:10\n  orders placed 10:00 to 10:10: 100\n  no queue between the order app and inventory"},
    {"section":"Practical exercise: order processing","question":"Which is NOT one of the exercise's stated goals?","options":["Understanding decoupling","Understanding persistence","Understanding partition ordering","Understanding retry mechanisms"],"correct":2,"explanation":"The goal is to understand decoupling, persistence, asynchronous processing and retry mechanisms."},
    {"section":"Practical exercise: order processing","question":"Which exercise question does \"retried a limited number of times, then dead-lettered\" answer?","options":["Question 3","Question 4","Question 2","Question 5"],"correct":3,"explanation":"Question 5 asks what happens if an order message fails repeatedly: limited retries, then a dead-letter queue.","code":"Exercise questions\n  1  What happens if the application uses synchronous communication?\n  2  How could a messaging queue improve reliability?\n  3  Where should messages be stored?\n  4  What happens when the inventory service becomes available?\n  5  What happens if an order message fails repeatedly?"},
    {"section":"Practical exercise: order processing","question":"Which of these student answers is wrong?","options":["Q1","Q3","Q4","Q5"],"correct":0,"explanation":"With synchronous communication orders fail or wait; queuing them safely is what the messaging design adds.","code":"Student answers to the exercise\n  Q1  synchronous: orders are queued and wait safely\n  Q3  stored: persistently, on the queue or topic\n  Q4  inventory back: it works through the backlog\n  Q5  repeated failure: limited retries, then a DLQ"},
    {"section":"Practical exercise: order processing","question":"How could a messaging queue improve reliability in the exercise?","options":["Inventory runs faster with a queue in front","Orders are processed twice to be safe","Orders skip the inventory step entirely","Orders are kept until inventory can take them"],"correct":3,"explanation":"With a queue, the order messages are stored persistently and processed when inventory becomes available."},
    {"section":"Practical exercise: order processing","question":"Which exercise question is mainly about persistence?","options":["What happens with synchronous communication?","What happens when inventory comes back?","Where should messages be stored?","What if a message fails repeatedly?"],"correct":2,"explanation":"Where messages should be stored is the persistence question; the model answer says persistently on the queue or topic."},
    {"section":"Exercise model answer","question":"What should happen to ORD-66 next?","options":["A fourth retry, then a fifth","Delete it so others can proceed","Move it to the DLQ for investigation","Send it back to the order app"],"correct":2,"explanation":"A message that keeps failing is retried a limited number of times, then moved to a dead-letter queue for investigation.","code":"order ORD-66: max 3 retries, then move to the DLQ\n  attempt 1  failed\n  retry 1    failed\n  retry 2    failed\n  retry 3    failed"},
    {"section":"Exercise model answer","question":"What does this table show inventory doing from 10:10?","options":["Losing the orders sent during the outage","Working through the 100-order backlog","Processing only orders placed after 10:10","Waiting for every order to be resent"],"correct":1,"explanation":"When inventory comes back it works through the backlog: 100 stored orders, 62 then 38 processed.","code":"time   inventory  orders in  processed  queue depth\n10:00  down       0          0          0\n10:05  down       52         0          52\n10:10  up         48         0          100\n10:15  up         0          62         38\n10:20  up         0          38         0"},
    {"section":"Exercise model answer","question":"What is the risk with this retry setup?","options":["ORD-13 is lost right after the first failure","ORD-13 succeeds on the second attempt","ORD-13 retries forever, never investigated","ORD-13 goes to the DLQ after 3 retries"],"correct":2,"explanation":"The model answer limits retries and then moves the message to a dead-letter queue for investigation; here neither exists.","code":"queue ORDERS retry policy\n  max retries   unlimited\n  DLQ           none configured\nmessage ORD-13 has bad data and fails every time\nother orders arrive normally behind it"},
    {"section":"Exercise model answer","question":"According to the model answer, what does the order application do during the outage?","options":["It stops taking orders","It waits for inventory","It keeps working as usual","It restarts every minute"],"correct":2,"explanation":"With a queue, the 100 order messages are stored persistently and the order application keeps working."},
    {"section":"Exercise model answer","question":"Which statement about the queue-based model answer is false?","options":["Orders are stored persistently on a queue or topic","Inventory works through the backlog when it returns","A failing message is retried a limited number of times","Orders still fail for the 10 minutes inventory is down"],"correct":3,"explanation":"Orders fail or wait only with synchronous calls; with a queue the order application keeps working."},
    {"section":"Exercise model answer","question":"Why are ORD-13 and ORD-58 in the DLQ?","options":["They kept failing past the retry limit","They arrived while inventory was down","They were duplicates of other orders","They were sent after the outage ended"],"correct":0,"explanation":"A message that keeps failing is retried a limited number of times, then moved to a dead-letter queue for investigation.","code":"ORDERS.DLQ after the outage\n  ORD-13  failed 4 times  reason: invalid quantity\n  ORD-58  failed 4 times  reason: unknown product\nother 98 orders: processed after inventory came back\nretry limit: 3 retries after the first attempt"},
  ] as SeedQuestion[]).map(retireAt([9,12,13,17,22,23,25,27,29,31,34,35,39,43,48])),
};
