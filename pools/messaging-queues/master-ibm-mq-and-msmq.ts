import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "messaging-queues",
  "domain": "ibm-mq-and-msmq",
  "idPrefix": "msg.m.mq",
  "questions": ([
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "What is IBM MQ?",
      "question": "A bank needs reliable messaging between its mainframe and new cloud services. Which product is described for this in the course?",
      "options": [
        "IBM MQ",
        "MSMQ",
        "A spreadsheet",
        "Email"
      ],
      "correct": 0,
      "explanation": "Enterprise integration."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "What is IBM MQ?",
      "question": "Which sectors commonly use IBM MQ according to the course?",
      "options": ["Gaming, music and film studios", "Banking, insurance, payments, government", "Retail point-of-sale systems only", "Social media and advertising only"],
      "correct": 1,
      "explanation": "Sectors."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "What is IBM MQ?",
      "question": "What does IBM MQ provide between sending and receiving applications?",
      "options": ["A shared database both apps write to", "A direct socket held open between them", "A shared file both apps poll for changes", "Separation through messaging services"],
      "correct": 3,
      "explanation": "Decoupling."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "IBM MQ architecture",
      "question": "Before an application can put a message in IBM MQ, what must it connect to?",
      "options": [
        "A listener directly",
        "A Kafka broker",
        "Active Directory",
        "A queue manager"
      ],
      "correct": 3,
      "explanation": "Connect to QM."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "IBM MQ architecture",
      "question": "Which component would you check first if no application can use MQ at all?",
      "options": [
        "The payload",
        "The queue manager",
        "A single local queue",
        "The DLQ"
      ],
      "correct": 1,
      "explanation": "Central component."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "IBM MQ architecture",
      "question": "Which component is a communication link between two queue managers?",
      "options": [
        "Listener",
        "Channel",
        "Local queue",
        "Transmission queue"
      ],
      "correct": 1,
      "explanation": "Channel."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "IBM MQ architecture",
      "question": "Which component actually moves messages between queue managers?",
      "options": [
        "Message Channel Agent",
        "Listener",
        "Dead-letter queue",
        "Remote queue definition"
      ],
      "correct": 0,
      "explanation": "MCA."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "IBM MQ architecture",
      "question": "Which component waits for incoming network connections?",
      "options": [
        "Channel",
        "MCA",
        "Listener",
        "Local queue"
      ],
      "correct": 2,
      "explanation": "Listener."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "IBM MQ architecture",
      "question": "Which component holds messages that can't be delivered to their destination?",
      "options": [
        "Transmission queue",
        "Remote queue definition",
        "Dead-letter queue",
        "Listener"
      ],
      "correct": 2,
      "explanation": "DLQ."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "IBM MQ architecture",
      "question": "Which component points to a queue that lives on another queue manager?",
      "options": [
        "Local queue",
        "Remote queue definition",
        "Listener",
        "Transmission queue"
      ],
      "correct": 1,
      "explanation": "Remote definition."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "IBM MQ architecture",
      "question": "A message leaves QM1 for QM2. Where does it wait on QM1 before transfer?",
      "options": [
        "The remote queue definition",
        "The transmission queue",
        "The dead-letter queue",
        "The listener"
      ],
      "correct": 1,
      "explanation": "Transmission queue."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "IBM MQ architecture",
      "question": "Which statement about queues in IBM MQ is correct?",
      "options": [
        "Queues exist without queue managers",
        "Queues belong to listeners",
        "Queues belong to channels",
        "Every queue belongs to a queue manager"
      ],
      "correct": 3,
      "explanation": "Ownership."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "IBM MQ architecture",
      "question": "Which IBM MQ component has no equivalent in Kafka's architecture terms?",
      "options": [
        "Producer",
        "Consumer",
        "Transmission queue",
        "Persistence"
      ],
      "correct": 2,
      "explanation": "MQ-specific."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "IBM MQ architecture",
      "question": "Remote queue definition vs local queue: which actually stores the destination's messages?",
      "options": ["The local queue on the destination manager", "The remote queue definition on the source", "Both of them store a copy equally", "Neither — the channel stores them"],
      "correct": 0,
      "explanation": "Storage."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "IBM MQ architecture",
      "question": "Which two components work together on the receiving queue manager for incoming channel traffic?",
      "options": [
        "Transmission queue and DLQ",
        "Remote definition and payload",
        "Listener and receiver channel",
        "Producer and consumer"
      ],
      "correct": 2,
      "explanation": "Receiving side."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Types of IBM MQ queues",
      "question": "An app on QM1 wants to read orders that arrive on QM1. Which queue type does it read?",
      "options": [
        "A remote queue definition",
        "A local queue",
        "A transmission queue",
        "A listener"
      ],
      "correct": 1,
      "explanation": "Local get."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Types of IBM MQ queues",
      "question": "An app on QM1 sends to a queue that lives on QM2. Which object does it put to on QM1?",
      "options": [
        "A remote queue definition",
        "A local queue on QM1 only",
        "A listener",
        "The dead-letter queue"
      ],
      "correct": 0,
      "explanation": "Remote put."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Types of IBM MQ queues",
      "question": "What type of queue is a transmission queue technically?",
      "options": [
        "A remote queue definition",
        "A topic",
        "A channel",
        "A special local queue"
      ],
      "correct": 3,
      "explanation": "Special local queue."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Types of IBM MQ queues",
      "question": "Which queue type provides routing information but stores no destination messages?",
      "options": [
        "Local queue",
        "Transmission queue",
        "Remote queue definition",
        "Dead-letter queue"
      ],
      "correct": 2,
      "explanation": "Routing only."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Types of IBM MQ queues",
      "question": "Messages pile up on the transmission queue on QM1. What does this usually point to?",
      "options": ["Delivery succeeded; these are just copies", "The channel to QM2 isn't moving them — often stopped", "The dead-letter queue on QM2 has filled up", "The consumer on QM1 is reading them too fast"],
      "correct": 1,
      "explanation": "Stuck transmission."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Types of IBM MQ queues",
      "question": "A message's destination queue doesn't exist on the target queue manager. Where can it end up?",
      "options": [
        "The transmission queue forever",
        "The listener",
        "A Kafka topic",
        "The dead-letter queue"
      ],
      "correct": 3,
      "explanation": "Undeliverable."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Types of IBM MQ queues",
      "question": "Which queue types does this course cover for IBM MQ?",
      "options": ["Private, public and transactional queues", "Topics, partitions and offsets", "Inbox, outbox and archive queues", "Local, remote definition, transmission, DLQ"],
      "correct": 3,
      "explanation": "Four types."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Types of IBM MQ queues",
      "question": "Permissions decide whether applications can put and get on which queue type?",
      "options": [
        "Remote listeners",
        "Payloads",
        "Local queues",
        "Channels only"
      ],
      "correct": 2,
      "explanation": "Subject to permissions."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Types of IBM MQ queues",
      "question": "Why is the dead-letter queue useful to support teams?",
      "options": ["It speeds up delivery of urgent messages", "It replaces the transmission queue", "It stores the channel definitions", "Failed messages are kept for investigation"],
      "correct": 3,
      "explanation": "Investigation."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Understanding IBM MQ channels",
      "question": "Which pair forms a basic channel arrangement between queue managers?",
      "options": ["A listener and a message payload", "A sender and a receiver channel", "A DLQ and a local queue", "A producer and a topic"],
      "correct": 1,
      "explanation": "Sender/receiver."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Understanding IBM MQ channels",
      "question": "The sender channel on QM1 cannot start because QM2 isn't accepting connections. What is likely missing on QM2?",
      "options": [
        "A running listener",
        "A transmission queue on QM2",
        "A payload",
        "A remote definition on QM2"
      ],
      "correct": 0,
      "explanation": "Listener."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Understanding IBM MQ channels",
      "question": "Which component does the work of transferring each message across a channel?",
      "options": [
        "The application",
        "The Message Channel Agent",
        "The dead-letter queue",
        "The consumer"
      ],
      "correct": 1,
      "explanation": "MCA."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Understanding IBM MQ channels",
      "question": "Which side of the link sends messages?",
      "options": [
        "The receiver channel",
        "The listener",
        "The sender channel",
        "The DLQ"
      ],
      "correct": 2,
      "explanation": "Sender."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Understanding IBM MQ channels",
      "question": "What do channels allow in IBM MQ?",
      "options": [
        "Messages to skip queue managers",
        "Messages to move between queue managers",
        "Queues to be deleted",
        "Partitions to rebalance"
      ],
      "correct": 1,
      "explanation": "Channels."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Understanding IBM MQ channels",
      "question": "A network change blocks the port between QM1 and QM2. What stops working?",
      "options": ["Local queues on QM1 stop working", "Apps reading local messages fail", "The channel, so remote messages stop", "Nothing — MQ reroutes automatically"],
      "correct": 2,
      "explanation": "Network link."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "How a message reaches another queue manager",
      "question": "Order the route: receiver channel, remote definition, transmission queue, sender channel MCA, destination local queue.",
      "options": [
        "Destination local queue, receiver, sender, transmission queue, remote definition",
        "Remote definition, transmission queue, sender channel MCA, receiver channel, destination local queue",
        "Sender, remote definition, receiver, transmission queue, local queue",
        "Transmission queue, local queue, remote definition, receiver, sender"
      ],
      "correct": 1,
      "explanation": "Full route."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "How a message reaches another queue manager",
      "question": "Where does the message finally rest on the target queue manager?",
      "options": [
        "On the transmission queue",
        "On the real local queue",
        "In the listener",
        "On the remote queue definition"
      ],
      "correct": 1,
      "explanation": "Final destination."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "How a message reaches another queue manager",
      "question": "What does the queue manager do when an app puts to a remote queue definition?",
      "options": [
        "Places the message on the transmission queue",
        "Stores it on the remote definition",
        "Deletes it",
        "Sends it to the DLQ immediately"
      ],
      "correct": 0,
      "explanation": "Routing."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "How a message reaches another queue manager",
      "question": "Which object on the target side accepts the network connection from the sender?",
      "options": ["The transmission queue", "The sending application", "The dead-letter queue", "The listener + receiver channel"],
      "correct": 3,
      "explanation": "Accepting connections."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "How a message reaches another queue manager",
      "question": "Remote messages from QM1 aren't arriving at QM2's queue, and QM1's transmission queue is empty. Where else could they be?",
      "options": ["Still held inside the sending application", "QM2's DLQ, if the target queue was wrong or missing", "Held in the listener's buffer on QM2", "Parked on QM1's local queue by mistake"],
      "correct": 1,
      "explanation": "Delivered but undeliverable."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Why should you know this?",
      "question": "Why do MQ support teams care about channels and transmission queues?",
      "options": ["That's where cross-system messages get stuck", "They control the console's colours", "They hold the users' passwords", "They never fail, so they're simple"],
      "correct": 0,
      "explanation": "Troubleshooting."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Why should you know this?",
      "question": "A payment on one server and settlement on another talk through IBM MQ. What connects them?",
      "options": ["A shared Excel file on a drive", "A shared email account", "Queue managers linked by channels", "A scheduled file transfer"],
      "correct": 2,
      "explanation": "Use case 1."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "IBM MQ architecture",
      "question": "Which of these is NOT an IBM MQ component in the course table?",
      "options": [
        "Listener",
        "Consumer group",
        "Message Channel Agent",
        "Transmission queue"
      ],
      "correct": 1,
      "explanation": "Kafka concept."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Understanding IBM MQ channels",
      "question": "Channel vs listener: which is the link and which accepts connections?",
      "options": ["Both of them are links between managers", "The listener is the link; the channel accepts", "Channel: the link; listener: accepts connections", "Neither — both are where messages are stored"],
      "correct": 2,
      "explanation": "Roles."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Types of IBM MQ queues",
      "question": "Which queue would you check if messages for another queue manager are 'stuck in the outbox'?",
      "options": [
        "The DLQ",
        "A local application queue",
        "The transmission queue",
        "The remote definition"
      ],
      "correct": 2,
      "explanation": "Outbox."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "IBM MQ architecture",
      "question": "How many components are in the course's IBM MQ architecture table?",
      "options": [
        "Three",
        "Twelve",
        "Eight",
        "Five"
      ],
      "correct": 2,
      "explanation": "Eight components."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "What is IBM MQ?",
      "question": "IBM MQ is often described as a choice for which kind of systems?",
      "options": ["Only new mobile games", "Only static websites", "Legacy and enterprise integration", "Only analytics dashboards"],
      "correct": 2,
      "explanation": "Integration."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "IBM MQ message processing",
      "question": "A consumer gets a message under a transaction, then hits an error. What happens if it backs out?",
      "options": [
        "The message is deleted",
        "The message goes to every consumer",
        "The message goes back on the queue",
        "The queue manager stops"
      ],
      "correct": 2,
      "explanation": "Backout."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "IBM MQ message processing",
      "question": "What does committing a transaction do?",
      "options": [
        "Makes the work final",
        "Undoes the work",
        "Restarts the channel",
        "Deletes the queue"
      ],
      "correct": 0,
      "explanation": "Commit."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "IBM MQ message processing",
      "question": "Which step must happen before an app can put to a queue?",
      "options": ["Start a Kafka broker on the host", "Define a listener inside the app", "Connect to the manager and open the queue", "Create a consumer group for the app"],
      "correct": 2,
      "explanation": "Connect and open."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "IBM MQ message processing",
      "question": "What decides how IBM MQ stores a put message?",
      "options": [
        "The consumer's code",
        "The day of the week",
        "The listener port",
        "Its settings"
      ],
      "correct": 3,
      "explanation": "Settings."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "IBM MQ message processing",
      "question": "Who must connect to the queue manager to receive a message?",
      "options": [
        "Only the sending application",
        "Nobody",
        "The listener",
        "The receiving application"
      ],
      "correct": 3,
      "explanation": "Both connect."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "IBM MQ message processing",
      "question": "Which step ends IBM MQ message processing?",
      "options": [
        "Commit or back out",
        "Open the queue",
        "Connect",
        "Put the message"
      ],
      "correct": 0,
      "explanation": "Final step."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "IBM MQ message processing",
      "question": "Why is backout useful for a consumer that crashes mid-processing?",
      "options": ["It deletes any duplicates", "It stops the queue manager", "It encrypts the message", "The message returns to the queue"],
      "correct": 3,
      "explanation": "Safety."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Introduction to MQSC commands",
      "question": "Which command shows the queue manager's details?",
      "options": [
        "DISPLAY QUEUE(QMGR)",
        "SHOW QMGR",
        "amqsput QMGR",
        "DISPLAY QMGR"
      ],
      "correct": 3,
      "explanation": "DISPLAY QMGR."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Introduction to MQSC commands",
      "question": "Which command lists every queue on the queue manager?",
      "options": [
        "DISPLAY QUEUE(*)",
        "DISPLAY QMGR(*)",
        "LIST QUEUES",
        "Get-MsmqQueue"
      ],
      "correct": 0,
      "explanation": "DISPLAY QUEUE(*)."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Introduction to MQSC commands",
      "question": "Which command shows the status of all queues?",
      "options": [
        "DISPLAY LISTENER(*)",
        "DISPLAY CHANNEL(*)",
        "DEFINE QSTATUS",
        "DISPLAY QSTATUS(*)"
      ],
      "correct": 3,
      "explanation": "Queue status."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Introduction to MQSC commands",
      "question": "Which command shows channel definitions?",
      "options": [
        "DISPLAY CHANNEL(*)",
        "DISPLAY QSTATUS(*)",
        "DISPLAY QMGR",
        "kafka-topics.sh --list"
      ],
      "correct": 0,
      "explanation": "Channels."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Introduction to MQSC commands",
      "question": "Which command shows listeners?",
      "options": [
        "DISPLAY QUEUE(*)",
        "DISPLAY QMGR",
        "Get-Service MSMQ",
        "DISPLAY LISTENER(*)"
      ],
      "correct": 3,
      "explanation": "Listeners."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Introduction to MQSC commands",
      "question": "What is MQSC used for?",
      "options": [
        "Producing Kafka events",
        "Managing Active Directory",
        "Writing JSON schemas",
        "Administering IBM MQ resources"
      ],
      "correct": 3,
      "explanation": "Admin."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Introduction to MQSC commands",
      "question": "A channel to the settlement system seems down. Which command do you run?",
      "options": [
        "DEFINE QLOCAL(SETTLEMENT)",
        "DISPLAY CHANNEL(*)",
        "amqsget SETTLEMENT QM1",
        "DISPLAY QMGR only"
      ],
      "correct": 1,
      "explanation": "Check channel."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Introduction to MQSC commands",
      "question": "Clients get 'connection refused'. Which object do you display?",
      "options": [
        "The listener",
        "A local queue",
        "The DLQ",
        "The payload"
      ],
      "correct": 0,
      "explanation": "Listener."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Introduction to MQSC commands",
      "question": "You want to know how many messages sit on each queue right now. Which command helps?",
      "options": [
        "DISPLAY LISTENER(*)",
        "DEFINE QLOCAL(*)",
        "DISPLAY QMGR",
        "DISPLAY QSTATUS(*)"
      ],
      "correct": 3,
      "explanation": "Status/depth."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Introduction to MQSC commands",
      "question": "Which program do you run to enter MQSC commands interactively?",
      "options": [
        "amqsput",
        "amqsget",
        "runmqsc",
        "kafka-console-producer.sh"
      ],
      "correct": 2,
      "explanation": "runmqsc."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Creating and viewing a queue",
      "question": "Create a local queue called PAYMENT.QUEUE.",
      "options": [
        "CREATE QUEUE PAYMENT.QUEUE",
        "New-MsmqQueue PAYMENT.QUEUE",
        "DISPLAY QLOCAL(PAYMENT.QUEUE)",
        "DEFINE QLOCAL(PAYMENT.QUEUE)"
      ],
      "correct": 3,
      "explanation": "DEFINE QLOCAL."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Creating and viewing a queue",
      "question": "Show the definition of PAYMENT.QUEUE.",
      "options": [
        "DEFINE QLOCAL(PAYMENT.QUEUE)",
        "amqsget PAYMENT.QUEUE QM1",
        "DISPLAY QLOCAL(PAYMENT.QUEUE)",
        "Get-MsmqQueue PAYMENT.QUEUE"
      ],
      "correct": 2,
      "explanation": "DISPLAY QLOCAL."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Creating and viewing a queue",
      "question": "Which attribute tells you how many messages are on a local queue?",
      "options": [
        "CURDEPTH",
        "MAXMSGL",
        "DESCR",
        "QMNAME"
      ],
      "correct": 0,
      "explanation": "Current depth."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Creating and viewing a queue",
      "question": "CURDEPTH on ORDER.QUEUE goes from 0 to 1. What just happened?",
      "options": ["A message was got off it", "A message was put on it", "The queue was deleted", "The channel stopped"],
      "correct": 1,
      "explanation": "Depth rises on put."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Creating and viewing a queue",
      "question": "CURDEPTH keeps growing on ORDER.QUEUE all morning. What does that suggest?",
      "options": ["The consumer is processing very fast", "The producer has stopped sending", "More arrive than are consumed, or it's down", "Everything is healthy and balanced"],
      "correct": 2,
      "explanation": "Build-up."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Creating and viewing a queue",
      "question": "DEFINE vs DISPLAY: which creates an object?",
      "options": [
        "DEFINE",
        "DISPLAY",
        "Both",
        "Neither"
      ],
      "correct": 0,
      "explanation": "Create."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Sending and receiving with the sample programs",
      "question": "Put a test message on PAYMENT.QUEUE on queue manager BANKQM.",
      "options": [
        "amqsget PAYMENT.QUEUE BANKQM",
        "amqsput BANKQM PAYMENT.QUEUE",
        "DEFINE QLOCAL(BANKQM)",
        "amqsput PAYMENT.QUEUE BANKQM"
      ],
      "correct": 3,
      "explanation": "Queue then QM."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Sending and receiving with the sample programs",
      "question": "Read messages from PAYMENT.QUEUE on BANKQM.",
      "options": [
        "amqsput PAYMENT.QUEUE BANKQM",
        "DISPLAY QLOCAL(BANKQM)",
        "Get-MsmqQueue PAYMENT.QUEUE",
        "amqsget PAYMENT.QUEUE BANKQM"
      ],
      "correct": 3,
      "explanation": "amqsget."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Sending and receiving with the sample programs",
      "question": "In the course commands, what should you replace QM1 with?",
      "options": ["Your queue's name", "Your password", "Your message text", "Your queue manager's name"],
      "correct": 3,
      "explanation": "QM name."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Sending and receiving with the sample programs",
      "question": "Why are amqsput and amqsget handy before application code exists?",
      "options": ["They compile the application", "They create Kafka topics", "They let you test the queue works", "They configure TLS for you"],
      "correct": 2,
      "explanation": "Testing."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Sending and receiving with the sample programs",
      "question": "amqsget reads the only message on the queue. What does CURDEPTH show afterwards?",
      "options": [
        "0",
        "1",
        "2",
        "Unknown"
      ],
      "correct": 0,
      "explanation": "Message removed."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Sending and receiving with the sample programs",
      "question": "amqsput fails because the samples aren't on the machine. What's missing?",
      "options": ["The IBM MQ sample applications", "Active Directory access", "A running Kafka broker", "The MSMQ Windows feature"],
      "correct": 0,
      "explanation": "Prerequisite."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "IBM MQ troubleshooting",
      "question": "Apps get a 'queue manager not available' error. What do you check first?",
      "options": [
        "The payload",
        "The DLQ",
        "Queue manager status",
        "Consumer lag"
      ],
      "correct": 2,
      "explanation": "Course table."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "IBM MQ troubleshooting",
      "question": "A put fails with 'queue full'. What do you check first?",
      "options": ["Queue depth (and authorisation)", "Channel status between managers", "TLS certificates on the listener", "Kafka consumer offsets"],
      "correct": 0,
      "explanation": "Course table."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "IBM MQ troubleshooting",
      "question": "A put fails with 'not authorized'. What is the likely cause?",
      "options": [
        "Queue manager down",
        "Channel stopped",
        "Permissions on the queue",
        "Invalid JSON"
      ],
      "correct": 2,
      "explanation": "Authorization."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "IBM MQ troubleshooting",
      "question": "Messages sit on ORDER.QUEUE and nobody reads them. What do you check?",
      "options": ["The listener, and nothing else", "The transmission queue only", "Active Directory entries", "The consuming app and queue status"],
      "correct": 3,
      "explanation": "Consumer unavailable."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "IBM MQ troubleshooting",
      "question": "Remote messages aren't reaching the partner system. What do you check?",
      "options": [
        "Queue depth on the partner only",
        "The payload font",
        "The channel and the transmission queue",
        "MSMQ service"
      ],
      "correct": 2,
      "explanation": "Channel stopped."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "IBM MQ troubleshooting",
      "question": "A message landed in the DLQ. What tells you why?",
      "options": ["The queue manager's name", "The reason code in the DLQ header", "The listener's port number", "The DLQ's current depth"],
      "correct": 1,
      "explanation": "Reason code."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "IBM MQ troubleshooting",
      "question": "Client connections fail after a certificate was renewed. What do you check?",
      "options": ["Queue depth on the target queue", "Only the dead-letter queue contents", "Listener, connection settings, TLS certs", "The payload format of the messages"],
      "correct": 2,
      "explanation": "TLS issue."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Practical lab: IBM MQ",
      "question": "In the IBM MQ lab, which queue do you create?",
      "options": [
        "PAYMENT.QUEUE",
        "ORDER.QUEUE",
        "orders",
        ".\\Private$\\OrderQueue"
      ],
      "correct": 1,
      "explanation": "Lab queue."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Practical lab: IBM MQ",
      "question": "In the IBM MQ lab, what do you do right after starting the queue manager?",
      "options": ["Create a Kafka topic", "Open the MQ command environment", "Delete the dead-letter queue", "Install MSMQ on the host"],
      "correct": 1,
      "explanation": "Exercise 2."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Lab commands",
      "question": "In the lab, which text do you send with amqsput?",
      "options": ["Order 1001 created successfully", "ORDER_CREATED for order 1001", "Hello from QM1", "Test message 1 for the lab"],
      "correct": 0,
      "explanation": "Lab text."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "What is MSMQ?",
      "question": "A legacy Windows order app sends messages to a Windows service through MSMQ. What kind of technology is MSMQ?",
      "options": ["An event-streaming platform", "Microsoft's Windows message queuing", "A mainframe database", "A web server"],
      "correct": 1,
      "explanation": "MSMQ."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "What is MSMQ?",
      "question": "When is MSMQ most relevant today according to the course?",
      "options": ["For every new cloud system", "For mobile game backends", "For Linux-only stacks", "Supporting existing Windows apps"],
      "correct": 3,
      "explanation": "Legacy."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "What is MSMQ?",
      "question": "Does MSMQ support asynchronous messaging?",
      "options": [
        "Yes",
        "No, synchronous only",
        "Only for files",
        "Only with Kafka"
      ],
      "correct": 0,
      "explanation": "Asynchronous."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Why should you know this?",
      "question": "Your company is planning a Windows Server migration. Why does MSMQ knowledge matter?",
      "options": ["MSMQ migrates itself, so it doesn't matter", "You can explain what the MSMQ parts do before moving", "MSMQ isn't a part of Windows Server at all", "It only matters if Kafka is also being migrated"],
      "correct": 1,
      "explanation": "Migration."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Why should you know this?",
      "question": "Should a team recommend MSMQ by default for a new architecture?",
      "options": ["Yes — it's a safe default for any new design", "Yes — it's well suited to event streaming", "No — it's mainly for existing Windows systems", "Only when it's deployed alongside Kafka"],
      "correct": 2,
      "explanation": "Course guidance."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ architecture",
      "question": "Which component is a Windows service in MSMQ's architecture?",
      "options": ["The consumer group coordinator", "The partition leader", "The Message Queuing service", "The channel listener"],
      "correct": 2,
      "explanation": "Service."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ architecture",
      "question": "Which MSMQ component handles committing or rolling back?",
      "options": ["Message storage, and nothing else", "The sending application only", "Transactions and acknowledgements", "Active Directory registration"],
      "correct": 2,
      "explanation": "Transactions."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ architecture",
      "question": "Which of these belongs to MSMQ's architecture?",
      "options": [
        "Consumer groups",
        "Partitions",
        "A queue manager",
        "Offsets"
      ],
      "correct": 2,
      "explanation": "MSMQ components."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Types of MSMQ queues",
      "question": "A queue at .\\Private$\\PaymentQueue is which type?",
      "options": [
        "A private queue",
        "A public queue",
        "A Kafka topic",
        "An IBM MQ local queue"
      ],
      "correct": 0,
      "explanation": "Private path."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Types of MSMQ queues",
      "question": "Which queue type is registered in Active Directory?",
      "options": [
        "Public",
        "Private",
        "Transactional only",
        "Non-transactional only"
      ],
      "correct": 0,
      "explanation": "Public."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Types of MSMQ queues",
      "question": "Which queue type is kept locally and NOT in Active Directory?",
      "options": [
        "Public",
        "Topic",
        "Remote definition",
        "Private"
      ],
      "correct": 3,
      "explanation": "Private."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Types of MSMQ queues",
      "question": "Which queue type lets a message be committed or rolled back with a transaction?",
      "options": [
        "Non-transactional",
        "Public only",
        "Private only",
        "Transactional"
      ],
      "correct": 3,
      "explanation": "Transactional."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Types of MSMQ queues",
      "question": "A queue doesn't use MSMQ transaction processing. What type is it?",
      "options": [
        "Transactional",
        "Non-transactional",
        "Public",
        "Dead-letter"
      ],
      "correct": 1,
      "explanation": "Non-transactional."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Types of MSMQ queues",
      "question": "A team has no Active Directory but needs a queue on one server. Which type fits?",
      "options": [
        "Private",
        "Public",
        "IBM MQ remote definition",
        "Kafka partition"
      ],
      "correct": 0,
      "explanation": "No AD."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Types of MSMQ queues",
      "question": "An invoice must be recorded together with a database update or not at all. Which MSMQ queue type helps?",
      "options": [
        "Transactional",
        "Non-transactional",
        "Public only",
        "Any; it doesn't matter"
      ],
      "correct": 0,
      "explanation": "Atomic work."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Types of MSMQ queues",
      "question": "Private/public and transactional/non-transactional: are these the same distinction?",
      "options": ["Yes — they're identical", "Private means transactional", "Public means non-transactional", "No — AD registration vs transactions"],
      "correct": 3,
      "explanation": "Two distinctions."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ message flow",
      "question": "After the application identifies the destination queue, what happens next?",
      "options": [
        "The receiver processes it",
        "The queue is deleted",
        "The message is submitted to MSMQ",
        "MSMQ creates the message"
      ],
      "correct": 2,
      "explanation": "Step 3."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ message flow",
      "question": "Who stores and routes the message in MSMQ?",
      "options": [
        "The sending application",
        "The receiving application",
        "Active Directory",
        "MSMQ"
      ],
      "correct": 3,
      "explanation": "Step 4."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ message flow",
      "question": "What does the receiving application do after retrieving a message?",
      "options": [
        "Creates a new queue",
        "Processes it",
        "Sends it back",
        "Deletes MSMQ"
      ],
      "correct": 1,
      "explanation": "Step 6."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ message flow",
      "question": "Which step comes first in MSMQ message flow?",
      "options": [
        "MSMQ routes the message",
        "The application creates a message",
        "The receiver retrieves it",
        "The application processes it"
      ],
      "correct": 1,
      "explanation": "Step 1."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Creating an MSMQ queue using PowerShell",
      "question": "Create a private queue called InvoiceQueue in PowerShell.",
      "options": [
        "Get-MsmqQueue -Name \"InvoiceQueue\"",
        "DEFINE QLOCAL(InvoiceQueue)",
        "kafka-topics.sh --create --topic InvoiceQueue",
        "New-MsmqQueue -Name \"InvoiceQueue\""
      ],
      "correct": 3,
      "explanation": "New-MsmqQueue."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Creating an MSMQ queue using PowerShell",
      "question": "List all MSMQ queues in PowerShell.",
      "options": [
        "Get-MsmqQueue",
        "New-MsmqQueue",
        "DISPLAY QUEUE(*)",
        "Get-Service"
      ],
      "correct": 0,
      "explanation": "List."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Creating an MSMQ queue using PowerShell",
      "question": "Check whether the MSMQ service is running.",
      "options": [
        "Get-Service MSMQ",
        "Get-MsmqQueue",
        "DISPLAY QMGR",
        "systemctl status msmq"
      ],
      "correct": 0,
      "explanation": "Service."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Creating an MSMQ queue using PowerShell",
      "question": "Get only InvoiceQueue in PowerShell.",
      "options": [
        "Get-MsmqQueue *",
        "Get-MsmqQueue -Name \"InvoiceQueue\"",
        "New-MsmqQueue -Name \"InvoiceQueue\"",
        "Get-Service InvoiceQueue"
      ],
      "correct": 1,
      "explanation": "By name."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Creating an MSMQ queue using PowerShell",
      "question": "The MSMQ cmdlets aren't recognised. What do you check?",
      "options": ["That the Kafka broker is reachable", "That the IBM MQ listener is running", "That MSMQ and its PS module are installed", "That the JSON schema is registered"],
      "correct": 2,
      "explanation": "Prerequisites."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Sending a message from .NET",
      "question": "Which namespace do the course's C# examples import?",
      "options": [
        "System.Messaging",
        "Confluent.Kafka",
        "IBM.XMS",
        "System.Text.Json only"
      ],
      "correct": 0,
      "explanation": "System.Messaging."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Sending a message from .NET",
      "question": "What does this C# line do: MessageQueue.Create(path);",
      "options": ["Sends a message to the queue", "Creates the queue at that path", "Reads a message from it", "Deletes the queue"],
      "correct": 1,
      "explanation": "Create.",
      "code": "MessageQueue.Create(path);"
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Sending a message from .NET",
      "question": "Which C# call sends a string to the queue?",
      "options": [
        "queue.Receive();",
        "MessageQueue.Exists(path);",
        "Console.WriteLine(path);",
        "queue.Send(\"Order 1001 created\");"
      ],
      "correct": 3,
      "explanation": "Send."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Sending a message from .NET",
      "question": "Why check MessageQueue.Exists(path) before creating?",
      "options": ["To avoid creating an existing queue", "To read any waiting messages", "To start the MSMQ service", "To encrypt the queue"],
      "correct": 0,
      "explanation": "Safe create."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Receiving a message in .NET",
      "question": "Why set queue.Formatter before receiving?",
      "options": ["So it knows how to read the body type", "To send messages faster", "To create the queue if missing", "To delete old messages"],
      "correct": 0,
      "explanation": "Formatter."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Receiving a message in .NET",
      "question": "Which formatter reads a string body in the course example?",
      "options": ["XmlMessageFormatter with System.String", "JsonFormatter with a string type", "BinaryMessageFormatter for text", "No formatter — strings need none"],
      "correct": 0,
      "explanation": "XmlMessageFormatter."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Receiving a message in .NET",
      "question": "After queue.Receive() returns a message, is it still on the queue?",
      "options": ["Yes, always", "Only for private queues", "No — Receive takes it off", "Only for public queues"],
      "correct": 2,
      "explanation": "Removed."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Receiving a message in .NET",
      "question": "Production MSMQ receivers should add which settings the basic example skips?",
      "options": ["Nothing — it's production-ready", "Errors, security, transactions, timeouts", "Only coloured logging output", "Kafka offsets for tracking"],
      "correct": 1,
      "explanation": "Production hardening."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ troubleshooting",
      "question": "An app can't connect to its MSMQ queue and the path has a typo. Which course cause is this?",
      "options": [
        "Access denied",
        "Consumer not running",
        "Invalid payload",
        "Queue path incorrect"
      ],
      "correct": 3,
      "explanation": "Path."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ troubleshooting",
      "question": "A server reports 'queue not found'. What could be missing?",
      "options": ["A Kafka topic", "MSMQ or the queue itself", "An IBM MQ channel", "A consumer group"],
      "correct": 1,
      "explanation": "Not installed."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ troubleshooting",
      "question": "Messages pile up in an MSMQ queue. What's the usual cause?",
      "options": ["The path is too short", "The consumer app isn't running", "Active Directory is slow", "The payload is JSON"],
      "correct": 1,
      "explanation": "Consumer down."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ troubleshooting",
      "question": "A service account gets 'access denied' on an MSMQ queue. What do you fix?",
      "options": ["The Kafka offsets", "The channel status", "The partition count", "The queue's permissions"],
      "correct": 3,
      "explanation": "Permissions."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ troubleshooting",
      "question": "MSMQ messages to a remote server never arrive. What do you investigate?",
      "options": ["Consumer group rebalancing", "Kafka retention settings", "The IBM MQ listener", "Routing, destination, connectivity"],
      "correct": 3,
      "explanation": "Not delivered."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Practical lab: MSMQ",
      "question": "In the MSMQ lab, what is the name of the private queue you create?",
      "options": [
        "ORDER.QUEUE",
        "orders",
        "OrderQueue",
        "PaymentQueue"
      ],
      "correct": 2,
      "explanation": "Lab queue."
    },

    // 2026-12-12: replacement set.
    {"topic":"ibm-mq-architecture-and-queues","section":"How a message reaches another queue manager","question":"The payment app on QM1 puts an order to SETTLE.OUT while channel QM1.QM2 is stopped. Where is the message stored meanwhile?","options":["On QM2.XMIT, the transmission queue on QM1","On SETTLE.OUT, the remote queue definition on QM1","On SETTLE.IN, the local queue on QM2","On QM1's dead-letter queue until the channel restarts"],"correct":0,"explanation":"A remote queue definition only holds routing information; the queue manager puts the message on the transmission queue, where it waits until the sender channel's MCA can move it.","code":"* On QM1 (payments server)\nDEFINE QREMOTE(SETTLE.OUT) +\n       RNAME(SETTLE.IN) RQMNAME(QM2) XMITQ(QM2.XMIT)\nDEFINE QLOCAL(QM2.XMIT) USAGE(XMITQ)\nDEFINE CHANNEL(QM1.QM2) CHLTYPE(SDR) +\n       CONNAME('settle-host(1414)') XMITQ(QM2.XMIT)\n\n* On QM2 (settlement server)\nDEFINE QLOCAL(SETTLE.IN)\nDEFINE CHANNEL(QM1.QM2) CHLTYPE(RCVR)\nDEFINE LISTENER(TCP.1414) TRPTYPE(TCP) PORT(1414)"},
    {"topic":"ibm-mq-architecture-and-queues","section":"Understanding IBM MQ channels","question":"Settlement on QM2 has received nothing for an hour. What does this output point to?","options":["QM2's listener is down, so the channel has nothing to connect to","SETTLE.IN on QM2 is full, so arriving messages are being refused","The sender channel is stopped, so messages wait on QM1's transmission queue","The remote queue definition on QM1 is holding the 250 messages"],"correct":2,"explanation":"QM2's listener runs and SETTLE.IN is empty, while 250 messages sit on QM1's transmission queue behind a stopped sender channel: the channel and the transmission queue are exactly where to look.","code":"* QM1\nDISPLAY QLOCAL(QM2.XMIT) CURDEPTH\n   QUEUE(QM2.XMIT)                   CURDEPTH(250)\nDISPLAY CHSTATUS(QM1.QM2)\n   CHANNEL(QM1.QM2)  CHLTYPE(SDR)    STATUS(STOPPED)\n* QM2\nDISPLAY QLOCAL(SETTLE.IN) CURDEPTH\n   QUEUE(SETTLE.IN)                  CURDEPTH(0)\nDISPLAY LISTENER(TCP.1414)\n   LISTENER(TCP.1414)  PORT(1414)    STATUS(RUNNING)"},
    {"topic":"ibm-mq-architecture-and-queues","section":"Why should you know this?","question":"The payments-to-settlement link is being set up. Which objects are still missing for messages to reach SETTLE.REQ on SETQM?","options":["A transmission queue and a sender channel on SETQM","A receiver channel and a listener on SETQM","A local queue named SETTLE.REQ on PAYQM","A second remote queue definition on SETQM"],"correct":1,"explanation":"The sending side is complete, but SETQM has nothing to accept the network connection (listener) and nothing to receive from the sender channel (receiver channel).","code":"Payments server (queue manager PAYQM)\n  PAYMENT.APP puts to SETTLE.REQ\nSettlement server (queue manager SETQM)\n  SETTLE.APP gets from SETTLE.REQ\n\nObjects defined on PAYQM\n  SETTLE.REQ    remote queue definition (target SETQM)\n  SETQM.XMIT    transmission queue\n  PAYQM.SETQM   sender channel\nObjects defined on SETQM\n  SETTLE.REQ    local queue"},
    {"topic":"ibm-mq-architecture-and-queues","section":"Types of IBM MQ queues","question":"Which statement about a remote queue definition is FALSE?","options":["It identifies a destination queue on another queue manager","It gives the queue manager routing information for the message","Applications on the sending queue manager can put messages to it","It stores messages for the remote queue until they are delivered"],"correct":3,"explanation":"A remote queue definition provides routing information only; it does not store the destination messages. While waiting, they sit on the transmission queue."},
    {"topic":"ibm-mq-architecture-and-queues","section":"How a message reaches another queue manager","question":"Which order of these events matches the route a message takes?","options":["Q, T, S, P, R","S, Q, T, P, R","Q, S, T, P, R","Q, S, P, T, R"],"correct":2,"explanation":"The app puts to the remote definition, the queue manager places it on the transmission queue, the sender MCA carries it over, the receiving side takes it in, and it lands on the real local queue.","code":"Queue managers: QM1 (payments) and QM2 (settlement)\nEvents for message 4471, shown out of order\n\n  [P] the receiver channel on QM2 takes the message in\n  [Q] PAYAPP puts the message to SETTLE.OUT on QM1\n  [R] the message arrives on the local queue SETTLE.IN\n  [S] QM1 places the message on transmission queue QM2.XMIT\n  [T] the sender channel's MCA carries it across the network"},
    {"topic":"ibm-mq-architecture-and-queues","section":"Types of IBM MQ queues","question":"Payments from QM1 are landing on QM2's dead-letter queue. What fixes the root cause?","options":["Restart the settlement consumer so SETTLE.IN drains","Restart the sender channel QM1.QM2 on QM1","Correct the routing in QM1's remote queue definition","Start a listener on QM2 so messages can be accepted"],"correct":0,"explanation":"The channel is delivering fine; the destination queue is full because nothing reads it, so messages that cannot be put there are dead-lettered. The consumer being down is the root cause.","code":"QM2> DISPLAY QLOCAL(SETTLE.IN) CURDEPTH MAXDEPTH\n   QUEUE(SETTLE.IN)    CURDEPTH(5000)    MAXDEPTH(5000)\n\nDLQ header of a message on QM2's SYSTEM.DEAD.LETTER.QUEUE\n   Reason ........ destination queue full\n   DestQName ..... SETTLE.IN\n   DestQMgrName .. QM2\n\nSettlement consumer (reads SETTLE.IN): service stopped since 06:10\nChannel QM1.QM2: running, transmission queue QM2.XMIT empty"},
    {"topic":"ibm-mq-architecture-and-queues","section":"Why should you know this?","question":"The payment app logs successful puts to SETTLE.OUT on QM1, yet settlement on QM2 says nothing arrived. Which sequence of checks follows the message's route?","options":["The depth of SETTLE.OUT on QM1, then the receiver channel on QM2","QM2's dead-letter queue only, since the puts succeeded","QM1's listener, then the receiver channel on QM2","QM1's transmission queue and sender channel, then SETTLE.IN on QM2"],"correct":3,"explanation":"After the put, the message waits on QM1's transmission queue for the sender channel; SETTLE.OUT is a remote definition with no depth of its own, and the listener that matters is on QM2."},
    {"topic":"ibm-mq-architecture-and-queues","section":"Types of IBM MQ queues","question":"How many messages on QM1 are waiting to be sent to another queue manager?","options":["52","40","55","0"],"correct":1,"explanation":"Only the transmission queue holds messages waiting for another queue manager. ORDERS.IN holds messages for local apps, the dead-letter queue holds undeliverable ones, and the remote definition stores nothing.","code":"QM1> DISPLAY QUEUE(*) TYPE USAGE CURDEPTH\nAMQ8409I: Display Queue details.\n   QUEUE(ORDERS.IN)        TYPE(QLOCAL)    USAGE(NORMAL)   CURDEPTH(12)\nAMQ8409I: Display Queue details.\n   QUEUE(ORDERS.FWD)       TYPE(QREMOTE)\nAMQ8409I: Display Queue details.\n   QUEUE(QM2.XMIT)         TYPE(QLOCAL)    USAGE(XMITQ)    CURDEPTH(40)\nAMQ8409I: Display Queue details.\n   QUEUE(SYSTEM.DEAD.LETTER.QUEUE)  TYPE(QLOCAL)  USAGE(NORMAL)  CURDEPTH(3)"},
    {"topic":"ibm-mq-architecture-and-queues","section":"IBM MQ architecture","question":"An order app connected to QM1 must send to a queue that lives on QM2. Why use a remote queue definition on QM1 rather than have the app connect to QM2 too?","options":["The app stays connected to its own queue manager, which routes the message on","A remote definition keeps a backup copy of each message on QM1","Apps cannot put to local queues on another server without TLS","It removes the need for any channel between QM1 and QM2"],"correct":0,"explanation":"Applications connect to a queue manager to use messaging; the remote definition gives QM1 the routing information, and QM1's transmission queue and channel do the rest."},
    {"topic":"ibm-mq-architecture-and-queues","section":"How a message reaches another queue manager","question":"Which objects fill steps 2 and 4?","options":["The dead-letter queue on QM1; the listener on QM2","The transmission queue on QM1; the MCA on QM2","The transmission queue on QM1; the listener on QM2","A local queue SHIP.IN on QM1; the listener on QM2"],"correct":2,"explanation":"The queue manager places remote-bound messages on the transmission queue, and on the receiving side a listener accepts incoming network connections before the receiver channel takes the message.","code":"Route of one message from ORDERAPP (on QM1) to SHIPAPP (on QM2)\n  step 1  QM1  ORDERAPP puts to SHIP.OUT (remote queue definition)\n  step 2  QM1  the message is placed on ........ ?\n  step 3  QM1  the sender channel's MCA sends it over the network\n  step 4  QM2  the incoming connection is accepted by ........ ?\n  step 5  QM2  the receiver channel takes the message\n  step 6  QM2  the message is stored on SHIP.IN (local queue)\n  step 7  QM2  SHIPAPP gets the message from SHIP.IN"},
    {"topic":"ibm-mq-architecture-and-queues","section":"What is IBM MQ?","question":"Which statement about IBM MQ is FALSE?","options":["It lets applications exchange information reliably","The sender and receiver must both be running at the moment of sending","It is common in banking, insurance and payment processing","It is used to communicate with legacy applications"],"correct":1,"explanation":"IBM MQ provides messaging services that separate sending applications from receiving applications, so they do not have to run at the same moment."},
    {"topic":"ibm-mq-architecture-and-queues","section":"Understanding IBM MQ channels","question":"Messages from QM1 never reach INVOICE.IN on QM2. What is wrong with this setup?","options":["QM1 needs its own listener before it is able to send","INVOICE.IN on QM2 must be defined as a transmission queue","The sender channel should name INVOICE.IN instead of QM2.XMIT","QM2 defines the channel as a sender; it needs a receiver channel"],"correct":3,"explanation":"A basic arrangement is a sender channel on one side and a receiver channel on the other. Here both ends are senders, so nothing on QM2 receives the messages.","code":"* ---- run on QM1 ----\nDEFINE QLOCAL(QM2.XMIT) USAGE(XMITQ)\nDEFINE CHANNEL(QM1.TO.QM2) CHLTYPE(SDR) +\n       CONNAME('qm2-host(1414)') XMITQ(QM2.XMIT)\n* ---- run on QM2 ----\nDEFINE QLOCAL(INVOICE.IN)\nDEFINE LISTENER(LSN.1414) TRPTYPE(TCP) PORT(1414)\nDEFINE CHANNEL(QM1.TO.QM2) CHLTYPE(SDR) +\n       CONNAME('qm1-host(1414)') XMITQ(QM1.XMIT)"},
    {"topic":"ibm-mq-architecture-and-queues","section":"Types of IBM MQ queues","question":"Following this authority report for the local queue ORDERS.IN, which action fails?","options":["Step 2, because only the putting user may get a message","Step 1, because a local queue only accepts gets","Step 3, because shipsvc may not put on ORDERS.IN","None of the steps, as local queues ignore permissions"],"correct":2,"explanation":"Applications can put to and get from a local queue subject to permissions; shipsvc has get but not put authority, so its reply put is refused.","code":"Authority report, queue manager QM1, queue ORDERS.IN (local queue)\n  user        put        get\n  ordersvc    allowed    denied\n  shipsvc     denied     allowed\n  auditsvc    denied     denied\n\nPlanned test\n  1. ordersvc puts order 900 to ORDERS.IN\n  2. shipsvc gets order 900 from ORDERS.IN\n  3. shipsvc puts a reply for order 900 on ORDERS.IN"},
    {"topic":"ibm-mq-architecture-and-queues","section":"IBM MQ architecture","question":"Which note in this design review contradicts the course?","options":["Note 3","Note 4","Note 5","Note 6"],"correct":0,"explanation":"A remote queue definition represents the destination but is not itself where the messages are stored; waiting messages sit on the transmission queue (note 4).","code":"Design review notes - QM1/QM2 link (draft)\n  1. QM1 and QM2 each manage their own queues\n  2. PAY.OUT on QM1 is a remote queue definition for PAY.IN on QM2\n  3. PAY.OUT keeps each payment until QM2 confirms it arrived\n  4. QM2.XMIT on QM1 holds messages waiting to go to QM2\n  5. The sender channel's MCA moves messages from QM2.XMIT\n  6. A listener on QM2 accepts the incoming connection\n  7. SYSTEM.DEAD.LETTER.QUEUE holds what cannot be delivered\n  8. PAY.IN is a local queue on QM2"},
    {"topic":"ibm-mq-architecture-and-queues","section":"Types of IBM MQ queues","question":"A colleague asks how many payments are waiting to leave QM1 through PAY.OUT. What is the right reading of this output?","options":["PAY.OUT is missing, so the 87 messages have been lost","PAY.OUT holds the 87 messages; QM2.XMIT mirrors its depth","None are waiting; 87 is the depth of PAY.IN on QM2","87 are waiting on QM2.XMIT; PAY.OUT itself holds none"],"correct":3,"explanation":"PAY.OUT is a remote queue definition, not a local queue, so it has no depth. Messages routed through it wait on the transmission queue QM2.XMIT named in its definition.","code":"QM1> DISPLAY QLOCAL(PAY.OUT) CURDEPTH\nAMQ8147E: IBM MQ object PAY.OUT not found.\n\nQM1> DISPLAY QREMOTE(PAY.OUT)\n   QREMOTE(PAY.OUT)     RNAME(PAY.IN)\n   RQMNAME(QM2)         XMITQ(QM2.XMIT)\n\nQM1> DISPLAY QLOCAL(QM2.XMIT) CURDEPTH\n   QUEUE(QM2.XMIT)      CURDEPTH(87)"},
    {"topic":"ibm-mq-architecture-and-queues","section":"IBM MQ architecture","question":"An application must put to ORDER.QUEUE, but it cannot reach any queue manager. Which statement is correct?","options":["It can write straight into the queue's storage on disk instead","It cannot use the queue, since queues belong to a queue manager","It can put via the listener alone, without a queue manager","It can hand the message straight to the channel's MCA"],"correct":1,"explanation":"A queue belongs to a queue manager, and an application normally connects to a queue manager before it can use any messaging services."},
    {"topic":"ibm-mq-architecture-and-queues","section":"Understanding IBM MQ channels","question":"Replies must travel from QM2 back to QM1. Which channel carries them, and which end sends?","options":["QM2.TO.QM1: the sender on QM2 sends, the receiver on QM1 receives","QM1.TO.QM2: one channel pair carries traffic in both directions","QM2.TO.QM1: the sender on QM1 pulls messages over from QM2","QM3.TO.QM2: it is the other receiver channel defined on QM2"],"correct":0,"explanation":"In a sender/receiver arrangement the sender channel sends and the receiver channel receives, so traffic from QM2 needs QM2's sender QM2.TO.QM1 paired with QM1's receiver.","code":"QM1> DISPLAY CHANNEL(*) CHLTYPE\n   CHANNEL(QM1.TO.QM2)   CHLTYPE(SDR)\n   CHANNEL(QM2.TO.QM1)   CHLTYPE(RCVR)\n   CHANNEL(QM1.TO.QM3)   CHLTYPE(SDR)\n\nQM2> DISPLAY CHANNEL(*) CHLTYPE\n   CHANNEL(QM1.TO.QM2)   CHLTYPE(RCVR)\n   CHANNEL(QM2.TO.QM1)   CHLTYPE(SDR)\n   CHANNEL(QM3.TO.QM2)   CHLTYPE(RCVR)"},
    {"topic":"ibm-mq-architecture-and-queues","section":"How a message reaches another queue manager","question":"QM2's listener stopped at 14:05 and stays down for 30 minutes. What happens to WEBSHOP's orders during that time?","options":["The puts fail at once, because QM2 cannot be reached","The orders are moved straight to QM1's dead-letter queue","The puts still succeed, and the orders build up on QM2.XMIT on QM1","The orders are kept on ORDERS.OUT until the listener restarts"],"correct":2,"explanation":"WEBSHOP only talks to QM1, which places the orders on the transmission queue; they wait there because the sender channel cannot connect without QM2's listener.","code":"Incident 14:05 - listener LSN.1414 on QM2 stopped\n\nObjects on QM1\n  ORDERS.OUT   remote queue definition for ORDERS.IN on QM2\n  QM2.XMIT     transmission queue\n  QM1.QM2      sender channel (connects to QM2 on port 1414)\nObjects on QM2\n  ORDERS.IN    local queue\n  QM1.QM2      receiver channel\n\nWEBSHOP is connected to QM1 and puts orders to ORDERS.OUT"},
    {"topic":"ibm-mq-architecture-and-queues","section":"Why should you know this?","question":"A support engineer finds a payment message on the dead-letter queue. What does its presence tell them?","options":["It was delivered, and this is an audit copy kept by the queue manager","It could not be delivered normally to its intended destination","It is waiting for the sender channel to start again","It was put while the application was not connected"],"correct":1,"explanation":"The dead-letter queue stores messages that cannot be delivered to their intended destinations, so it is the place to investigate why delivery failed."},
    {"topic":"ibm-mq-architecture-and-queues","section":"Types of IBM MQ queues","question":"Which objects in this listing actually store messages?","options":["All four objects, including ORDERS.FWD","ORDERS.IN and ORDERS.FWD only","ORDERS.IN only, as the others are system objects","ORDERS.IN, QM2.XMIT and the dead-letter queue"],"correct":3,"explanation":"The transmission queue and the dead-letter queue are both local queues that hold messages; only the remote queue definition ORDERS.FWD stores nothing.","code":"QM1> DISPLAY QUEUE(*) TYPE USAGE\nAMQ8409I: Display Queue details.\n   QUEUE(ORDERS.IN)                 TYPE(QLOCAL)   USAGE(NORMAL)\nAMQ8409I: Display Queue details.\n   QUEUE(ORDERS.FWD)                TYPE(QREMOTE)\nAMQ8409I: Display Queue details.\n   QUEUE(QM2.XMIT)                  TYPE(QLOCAL)   USAGE(XMITQ)\nAMQ8409I: Display Queue details.\n   QUEUE(SYSTEM.DEAD.LETTER.QUEUE)  TYPE(QLOCAL)   USAGE(NORMAL)"},
    {"topic":"ibm-mq-architecture-and-queues","section":"IBM MQ architecture","question":"Which mapping of ticket to the component to start with follows the course's component roles?","options":["T1 listener, T2 queue manager, T3 channel, T4 transmission queue","T1 queue manager, T2 listener, T3 MCA, T4 remote queue definition","T1 queue manager, T2 channel, T3 listener, T4 dead-letter queue","T1 channel, T2 dead-letter queue, T3 listener, T4 queue manager"],"correct":2,"explanation":"The queue manager is the central component, a growing transmission queue points at the channel, the listener accepts incoming connections, and undeliverable messages are in the dead-letter queue.","code":"Ticket queue for the MQ support team\n  T1  No application on the server can use MQ at all\n  T2  QM2.XMIT on QM1 keeps growing; nothing reaches QM2\n  T3  QM2's port refuses every incoming channel connection\n  T4  A payment sits in SYSTEM.DEAD.LETTER.QUEUE\n\nComponent each ticket should start with\n  T1 -> ?    T2 -> ?    T3 -> ?    T4 -> ?"},
    {"topic":"ibm-mq-architecture-and-queues","section":"Understanding IBM MQ channels","question":"Which statement about channels, MCAs and listeners is FALSE?","options":["The MCA is the link, and the channel copies each message","A channel is the communication link between two queue managers","Message Channel Agents perform the transfer of messages","A listener accepts incoming network connections"],"correct":0,"explanation":"It is the other way round: the channel is the communication link, and the Message Channel Agent transfers the messages over it."},
    {"topic":"ibm-mq-architecture-and-queues","section":"How a message reaches another queue manager","question":"Channel QM1.QM2 is running, yet STOCK.IN on QM2 receives nothing. Why?","options":["The channel's MCA only moves messages put to remote definitions","STOCK.IN must also be defined as a remote queue on QM1","QM2 needs a transmission queue named QM1.XMIT to receive","STOCK.OUT routes to QM3.XMIT, which no sender channel takes from"],"correct":3,"explanation":"The queue manager places STOCK.OUT messages on the transmission queue named in that definition; channel QM1.QM2 only takes messages from QM2.XMIT, so 310 messages wait on QM3.XMIT.","code":"* QM1 definitions\nDEFINE QLOCAL(QM2.XMIT) USAGE(XMITQ)\nDEFINE QLOCAL(QM3.XMIT) USAGE(XMITQ)\nDEFINE QREMOTE(STOCK.OUT) RNAME(STOCK.IN) RQMNAME(QM2) +\n       XMITQ(QM3.XMIT)\nDEFINE CHANNEL(QM1.QM2) CHLTYPE(SDR) +\n       CONNAME('qm2-host(1414)') XMITQ(QM2.XMIT)\n* No sender channel serves QM3.XMIT yet\n\nQM1> DISPLAY QLOCAL(QM3.XMIT) CURDEPTH\n   QUEUE(QM3.XMIT)        CURDEPTH(310)"},
    {"topic":"ibm-mq-architecture-and-queues","section":"What is IBM MQ?","question":"Which option fits what the course says IBM MQ is for, and why?","options":["A, because retries make the two systems independent","B, because MQ reliably separates the sender from the receiver","C, because a polled file is the simplest form of separation","B, because MQ makes the mainframe answer calls faster"],"correct":1,"explanation":"IBM MQ lets applications exchange information reliably and separates sending from receiving applications, including communication with legacy systems such as a mainframe.","code":"Integration request IR-208\n  Systems: mainframe policy engine and a cloud claims portal\n  Problem today: the portal calls the mainframe directly; while\n                 the mainframe batch window runs, portal requests fail\n  Constraint: the regulator requires that no claim message is lost\n  Options under review\n    A  keep direct calls and add retries inside the portal\n    B  IBM MQ: the portal puts claims on a queue, the mainframe gets them\n    C  a shared file that the mainframe polls every hour"},
    {"topic":"ibm-mq-architecture-and-queues","section":"Types of IBM MQ queues","question":"Which event explains the 42 messages on QM2's dead-letter queue?","options":["The 09:10 change, as FX.RATE does not exist on QM2","A stopped channel, since QM2.XMIT shows 0 messages","FX.RATES becoming full after the change at 09:10","The transmission queue being cleared by mistake"],"correct":0,"explanation":"The channel runs and the transmission queue is empty, so messages reach QM2; but the remote definition now names FX.RATE, which QM2 does not have, so they cannot be delivered and go to the dead-letter queue.","code":"09:00  QM2  DISPLAY QLOCAL(SYSTEM.DEAD.LETTER.QUEUE) CURDEPTH -> 0\n09:10  QM1  remote definition FX.OUT changed: RNAME(FX.RATES) -> RNAME(FX.RATE)\n09:15  QM2  DISPLAY QLOCAL(FX.RATES) CURDEPTH -> 0\n09:15  QM2  DISPLAY QLOCAL(SYSTEM.DEAD.LETTER.QUEUE) CURDEPTH -> 42\n09:15  QM1  DISPLAY QLOCAL(QM2.XMIT) CURDEPTH -> 0\n09:15  QM1  channel QM1.QM2 status RUNNING\n09:16  QM2  local queues defined: FX.RATES, SYSTEM.DEAD.LETTER.QUEUE\n09:16  FX consumer on QM2: \"no rates received since 09:10\""},
    {"topic":"ibm-mq-architecture-and-queues","section":"Understanding IBM MQ channels","question":"Which single action lets the 1,180 waiting messages flow?","options":["Start a listener on QM1","Clear QM2.XMIT and resend","Start the listener on QM2","Make QM2's channel a sender"],"correct":2,"explanation":"The sender keeps retrying because nothing on QM2 accepts the network connection; once QM2's listener runs, the receiver channel can start and the MCA can move the backlog.","code":"QM1> DISPLAY CHSTATUS(QM1.QM2)\n   CHANNEL(QM1.QM2)  CHLTYPE(SDR)  STATUS(RETRYING)\n   CONNAME(10.20.0.7(1414))\nQM1> DISPLAY QLOCAL(QM2.XMIT) CURDEPTH\n   QUEUE(QM2.XMIT)   CURDEPTH(1180)\nQM2> DISPLAY LISTENER(*)\n   LISTENER(LSN.1414)  PORT(1414)  STATUS(STOPPED)\nQM2> DISPLAY CHSTATUS(QM1.QM2)\nAMQ8420I: Channel Status not found."},
    {"topic":"ibm-mq-architecture-and-queues","section":"How a message reaches another queue manager","question":"Which statement about the transmission queue is FALSE?","options":["It is a special local queue on the sending queue manager","Applications on QM1 normally get their incoming messages from it","It holds messages waiting to go to another queue manager","The sender channel's MCA takes messages from it"],"correct":1,"explanation":"The transmission queue is a staging area for outbound messages; applications read their own messages from ordinary local queues."},
    {"topic":"ibm-mq-architecture-and-queues","section":"How a message reaches another queue manager","question":"Where on the route does this problem lie?","options":["On QM1: the sender channel is not moving messages","On QM1: SETTLE.OUT is holding messages back","On QM2: the listener is refusing the channel connection","On QM2: messages arrive but cannot be placed on SETTLE.IN"],"correct":3,"explanation":"The transmission queue stays at 0 and the channel runs, so messages do cross to QM2; they then land on QM2's dead-letter queue instead of SETTLE.IN, so the destination side is where to look.","code":"Depth check every 5 minutes, messages for SETTLE.IN on QM2\ntime    SETTLE.OUT   QM2.XMIT on QM1   SETTLE.IN on QM2   QM2 DLQ\n10:00   n/a          0                 14                 0\n10:05   n/a          0                 0                  0\n10:10   n/a          0                 0                  37\n10:15   n/a          0                 0                  81\n\nPayments app on QM1: puts to SETTLE.OUT succeed all morning\nChannel QM1.QM2: RUNNING"},
    {"topic":"ibm-mq-architecture-and-queues","section":"Types of IBM MQ queues","question":"Why is a transmission queue described as a special local queue rather than a kind of remote queue definition?","options":["Applications read their incoming messages from it","It lives on the destination queue manager, beside the target queue","It physically holds messages on the sending queue manager until sent","Like a remote definition, it holds only routing information"],"correct":2,"explanation":"A transmission queue is a local queue managed by the sending queue manager that stores messages waiting to be transmitted; a remote queue definition stores no messages."},
    {"topic":"ibm-mq-architecture-and-queues","section":"Understanding IBM MQ channels","question":"Which fix lets this channel connect?","options":["Make the sender use port 1415, where QM2's listener is running","Start a listener on QM1 on port 1414 for the sender to use","Change QM2's receiver channel into a second sender channel","Point the sender channel at a different transmission queue"],"correct":0,"explanation":"QM2's listener accepts connections on 1415, but the sender connects to 1414, where nothing listens. The connection settings must match the listener.","code":"QM2> DISPLAY LISTENER(*)\n   LISTENER(LSN.A)   TRPTYPE(TCP)   PORT(1415)   STATUS(RUNNING)\nQM2> DISPLAY CHSTATUS(QM1.QM2)\nAMQ8420I: Channel Status not found.\n\nQM1> DISPLAY CHSTATUS(QM1.QM2)\n   CHANNEL(QM1.QM2)  CHLTYPE(SDR)   STATUS(RETRYING)\n   CONNAME(qm2-host(1414))  XMITQ(QM2.XMIT)\nQM1 error log\n   channel QM1.QM2: no connection accepted by qm2-host on port 1414"},
    {"topic":"ibm-mq-architecture-and-queues","section":"How a message reaches another queue manager","question":"Between the put and its arrival, on how many queues is this message physically stored?","options":["Three: CLAIMS.OUT, QM2.XMIT and then CLAIMS.IN","One: CLAIMS.IN, since the channel copies it there directly","Four, counting the dead-letter queue on each side","Two: QM2.XMIT on QM1, then CLAIMS.IN on QM2"],"correct":3,"explanation":"The remote definition only routes; the message is stored on the transmission queue and then on the real local queue. The dead-letter queue is not used when delivery succeeds.","code":"* QM1\nDEFINE QREMOTE(CLAIMS.OUT) RNAME(CLAIMS.IN) RQMNAME(QM2) +\n       XMITQ(QM2.XMIT)\nDEFINE QLOCAL(QM2.XMIT) USAGE(XMITQ)\nDEFINE CHANNEL(QM1.QM2) CHLTYPE(SDR) +\n       CONNAME('qm2-host(1414)') XMITQ(QM2.XMIT)\n* QM2\nDEFINE QLOCAL(CLAIMS.IN)\nDEFINE CHANNEL(QM1.QM2) CHLTYPE(RCVR)\n* The portal puts claim 12 to CLAIMS.OUT; delivery succeeds"},
    {"topic":"ibm-mq-architecture-and-queues","section":"Why should you know this?","question":"A colleague wants to delete everything on QM2's dead-letter queue to \"clear the alert\". Why is that a poor first step?","options":["Deleting them would stop the receiver channel on QM2","Those messages, and why they failed, are the evidence for the fix","The dead-letter queue doubles as QM2's transmission queue","Deleted messages are re-sent automatically and fail again"],"correct":1,"explanation":"The dead-letter queue stores messages that could not be delivered; knowing why they went there is how support finds and fixes the cause."},
    {"topic":"ibm-mq-architecture-and-queues","section":"Types of IBM MQ queues","question":"Why can't this consumer read settlement messages?","options":["SETTLE.OUT only routes to QM2; the messages are stored on SETTLE.IN there","It must first get the messages from QM1's transmission queue","The listener on QM1 is stopped, so gets are refused","The messages were all moved to the dead-letter queue"],"correct":0,"explanation":"A remote queue definition provides routing information and stores no messages; the settlement messages end up on the local queue SETTLE.IN on QM2, which is where a consumer must read.","code":"Settlement consumer config (runs on the QM1 server)\n  queue manager   QM1\n  input queue     SETTLE.OUT\n\nQM1> DISPLAY QUEUE(SETTLE.OUT) TYPE\n   QUEUE(SETTLE.OUT)    TYPE(QREMOTE)\n   RNAME(SETTLE.IN)     RQMNAME(QM2)\n\nConsumer log\n   10:02  cannot open SETTLE.OUT to get messages"},
    {"topic":"ibm-mq-architecture-and-queues","section":"Understanding IBM MQ channels","question":"Which channel definitions must QM2 hold for these flows?","options":["Two sender channels, QM1.QM2 and QM3.QM2","One receiver channel QM1.QM2 and one sender QM2.QM3","Two receiver channels, QM1.QM2 and QM3.QM2","No channels at all, as QM2 only needs a listener"],"correct":2,"explanation":"QM2 only receives (from QM1 and from QM3), and the receiving end of each pair is a receiver channel; the senders live on QM1 and QM3.","code":"Planned flows, each one way only\n  F1  QM1 -> QM2   ORDERS.IN      orders\n  F2  QM1 -> QM3   INVOICES.IN    invoices\n  F3  QM3 -> QM2   STOCK.IN       stock updates\n\nDesign rule\n  every flow gets its own sender/receiver channel pair,\n  named <from>.<to>, for example QM1.QM2\n  every receiving queue manager runs a listener on 1414"},
    {"topic":"ibm-mq-architecture-and-queues","section":"IBM MQ architecture","question":"Which statement explains every failure in this log?","options":["ORDERS.IN should have been a remote queue definition on QM1","The queue belongs to QM1, so nothing works until the app can connect to QM1","The listener must restart before ORDERS.IN accepts any puts","The two orders were moved to the dead-letter queue instead"],"correct":1,"explanation":"A queue belongs to a queue manager, and an application connects to the queue manager before it can use any messaging services; with QM1 down, open and put both fail.","code":"ordersvc.log\n  08:00:01  connecting to queue manager QM1 ...\n  08:00:01  connect failed: queue manager QM1 not available\n  08:00:02  open ORDERS.IN ... failed (not connected)\n  08:00:02  put order 5001 ... failed (not connected)\n  08:00:03  put order 5002 ... failed (not connected)\nQM1 status at 08:00: ended (stopped for patching)\nORDERS.IN: local queue on QM1, depth 0, not full"},
    {"topic":"ibm-mq-architecture-and-queues","section":"What is IBM MQ?","question":"An architect says: \"With IBM MQ, the payment app no longer needs to know whether settlement is running right now.\" Which course idea supports this?","options":["MQ lets both apps share one database table for payments","MQ keeps a direct socket open between the two apps","MQ restarts the settlement application when it fails","MQ separates sending applications from receiving applications"],"correct":3,"explanation":"IBM MQ provides messaging services that separate senders from receivers, so the payment app hands the message to MQ instead of calling settlement directly."},
    {"topic":"ibm-mq-architecture-and-queues","section":"IBM MQ architecture","question":"Which statement about the queue manager is FALSE?","options":["It manages queues and messaging resources","Applications normally connect to it before using messaging","A queue can exist on its own and be shared by any queue manager","It is the central component of IBM MQ"],"correct":2,"explanation":"A queue belongs to a queue manager; it does not exist independently of one."},
    {"topic":"ibm-mq-architecture-and-queues","section":"How a message reaches another queue manager","question":"The pricing app on QM2 answers a request. Which path does its reply take?","options":["REPLY.OUT, QM1.XMIT on QM2, channel QM2.QM1, REPLY.IN on QM1","REPLY.OUT, QM2.XMIT on QM1, channel QM1.QM2, REPLY.IN on QM1","Straight to REPLY.IN, as QM1.QM2 already links the two","REQ.IN, then back over channel QM1.QM2, then REPLY.IN"],"correct":0,"explanation":"The reply follows the same pattern in the other direction: remote definition on QM2, QM2's transmission queue, QM2's sender channel QM2.QM1, then the local queue on QM1.","code":"QM1: REQ.OUT     remote definition, to REQ.IN on QM2, via QM2.XMIT\nQM1: QM2.XMIT    transmission queue\nQM1: REPLY.IN    local queue\nQM1: channels    QM1.QM2 (sender), QM2.QM1 (receiver)\nQM2: REQ.IN      local queue\nQM2: REPLY.OUT   remote definition, to REPLY.IN on QM1, via QM1.XMIT\nQM2: QM1.XMIT    transmission queue\nQM2: channels    QM1.QM2 (receiver), QM2.QM1 (sender)\nBoth queue managers run a listener on port 1414."},
    {"topic":"ibm-mq-architecture-and-queues","section":"Understanding IBM MQ channels","question":"QM1 sends to QM2 and nothing flows back. On which queue manager must a listener run for this flow?","options":["Only on QM1, where the sender channel starts","On both, since every channel end needs one","On neither, since the MCA makes the connection","Only on QM2, the receiving side"],"correct":3,"explanation":"A listener accepts incoming network connections; the sender on QM1 connects out to QM2, so the listener is needed on QM2."},
    {"topic":"ibm-mq-architecture-and-queues","section":"IBM MQ architecture","question":"Which reading of these log extracts is accurate?","options":["The listener failed, so every message went to the dead-letter queue","The link works; [e] shows a message could not be delivered to INVOICE.IN","[b] shows all 1,200 messages landed on INVOICE.IN","The message in [e] is still waiting on QM1's transmission queue"],"correct":1,"explanation":"The listener, receiver channel and transfer all worked; INVOICE.IN does not exist on QM2, so a message addressed to it was dead-lettered as undeliverable.","code":"QM1 error log extract\n  [a] channel QM1.QM2 started; moving messages from QM2.XMIT\n  [b] 1,200 messages transferred to queue manager QM2\nQM2 error log extract\n  [c] listener on port 1414 accepted a connection from 10.0.0.5\n  [d] channel QM1.QM2 (receiver) started\n  [e] message for INVOICE.IN put to SYSTEM.DEAD.LETTER.QUEUE\nQM2> DISPLAY QLOCAL(INVOICE.IN)\nAMQ8147E: IBM MQ object INVOICE.IN not found."},
    {"topic":"ibm-mq-architecture-and-queues","section":"Types of IBM MQ queues","question":"Which two problems does this report show?","options":["ORDERSVC is not consuming, and channel QM1.QM3 is stopped","QM2.XMIT at 0 shows QM1.QM2 is broken, and ORDERSVC is fine","ORDERS.IN is growing because channel QM1.QM3 is stopped","Messages for QM3 are being moved to the dead-letter queue"],"correct":0,"explanation":"A growing local queue means its consumer is not reading; a growing transmission queue behind a stopped sender channel means the link to QM3 is down. An empty transmission queue with a running channel is healthy.","code":"QM1 queue depths, 08:00 -> 12:00\n  ORDERS.IN    local, read by ORDERSVC on QM1     5 -> 4,900\n  QM2.XMIT     transmission queue to QM2          0 -> 0\n  QM3.XMIT     transmission queue to QM3          0 -> 2,300\n  SYSTEM.DEAD.LETTER.QUEUE                        0 -> 0\nChannels on QM1\n  QM1.QM2   sender   RUNNING\n  QM1.QM3   sender   STOPPED"},
    {"topic":"ibm-mq-architecture-and-queues","section":"What is IBM MQ?","question":"What does this comparison show about IBM MQ?","options":["MQ makes the policy system restart more quickly after maintenance","MQ retries the direct call every 30 minutes until it succeeds","Sender and receiver are separated, so they need not run together","MQ moves the claim to the dead-letter queue until 09:30"],"correct":2,"explanation":"IBM MQ separates sending applications from receiving ones: the portal hands claim 77 to the queue, and the policy system gets it whenever it is available.","code":"Without MQ (direct call)\n  09:00  claims portal calls policy system: validate claim 77\n  09:00  policy system down for maintenance; portal shows an error\n  09:30  policy system back; claim 77 was never processed\nUsing IBM MQ\n  09:00  claims portal puts claim 77 on CLAIMS.IN and carries on\n  09:00  policy system down for maintenance\n  09:30  policy system back; it gets claim 77 from CLAIMS.IN"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ message processing","question":"What is CURDEPTH after the backout, and where is PAY-7781?","options":["CURDEPTH(1): the message is back on PAY.IN","CURDEPTH(0): it was removed when it was got","CURDEPTH(0): it was moved to the dead-letter queue","CURDEPTH(2): a retry copy was added to PAY.IN"],"correct":0,"explanation":"Backed out means the work is undone and the message goes back on the queue, so PAY-7781 is on PAY.IN again and the depth returns to 1.","code":"PAYSVC log (connected to QM1, reads PAY.IN under a transaction)\n  10:00:01  got message PAY-7781 from PAY.IN\n  10:00:01  debit account 4410 ... ok\n  10:00:02  credit account 9921 ... error: account locked\n  10:00:02  backing out the unit of work\nNo other application uses PAY.IN\n\nQM1> DISPLAY QLOCAL(PAY.IN) CURDEPTH\n   before 10:00:01    CURDEPTH(1)\n   after  10:00:02    CURDEPTH(?)"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ message processing","question":"What is the CURDEPTH of PAY.IN when the consumer stops?","options":["1","3","2","0"],"correct":2,"explanation":"M1 and M2 are committed and gone; M3 was backed out, so it is back on the queue next to the untouched M4.","code":"Start: CURDEPTH of PAY.IN is 4, messages M1 M2 M3 M4\nNo other application uses PAY.IN\nConsumer run, one unit of work per message\n  get M1  ->  processed  ->  commit\n  get M2  ->  error      ->  back out\n  get M2  ->  processed  ->  commit\n  get M3  ->  error      ->  back out\n  consumer stops here"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ message processing","question":"A consumer gets a payment but cannot finish posting it. Why should it back out rather than commit?","options":["Backout deletes the message so it can never be processed twice","Backout undoes the get, so the message goes back on the queue","Backout sends the message back to the sending application","Backout moves the message straight to the dead-letter queue"],"correct":1,"explanation":"Committing makes the work final and the message would be gone; backing out undoes the work and returns the message to the queue for another attempt."},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ message processing","question":"Which order matches the course's message-processing steps?","options":["d f b a g c e","b d f a c g e","d b a f g c e","d b f a g c e"],"correct":3,"explanation":"Connect, open, put, MQ stores it, the receiver connects, gets, and finally the work is committed or backed out.","code":"Steps of one IBM MQ exchange, shuffled\n  a  IBM MQ stores the message according to its settings\n  b  the sending app opens the queue\n  c  the receiving app gets the message\n  d  the sending app connects to the queue manager\n  e  the work is committed or backed out\n  f  the sending app puts the message\n  g  the receiving app connects to the queue manager"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Introduction to MQSC commands","question":"Which mapping of ticket to MQSC command fits best?","options":["T1 LISTENER, T2 CHSTATUS, T3 QSTATUS","T1 QSTATUS, T2 LISTENER, T3 QUEUE","T1 CHSTATUS, T2 LISTENER, T3 QMGR","T1 CHSTATUS, T2 QMGR, T3 LISTENER"],"correct":2,"explanation":"DISPLAY CHSTATUS shows whether the channel carrying messages to QM2 is running, retrying or stopped, listeners accept incoming network connections, and DISPLAY QMGR shows the queue manager itself.","code":"* Morning tickets for queue manager QM1\n*   T1  the link carrying settlements to QM2 seems down\n*   T2  remote clients cannot open network connections to QM1\n*   T3  is QM1 itself up, and what are its settings?\nDISPLAY QMGR\nDISPLAY QUEUE(*)\nDISPLAY QSTATUS(*)\nDISPLAY CHSTATUS(*)\nDISPLAY LISTENER(*)"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Sending and receiving with the sample programs","question":"Why did the first amqsput fail?","options":["It named QM1, but this machine's queue manager is DEVQM1","ORDER.QUEUE has to hold a message before amqsput works","amqsput cannot run straight after a runmqsc session","The queue name must come after the queue manager name"],"correct":0,"explanation":"The samples take the queue name and then the queue manager name; QM1 in the course examples must be replaced with your actual queue manager name.","code":"Developer notes - testing ORDER.QUEUE before writing any code\n  runmqsc DEVQM1\n    DEFINE QLOCAL(ORDER.QUEUE)        -> queue created\n    DISPLAY QMGR                      -> QMNAME(DEVQM1)\n  (leave runmqsc)\n  amqsput ORDER.QUEUE QM1\n    -> could not connect to a queue manager named QM1\n  amqsput ORDER.QUEUE DEVQM1\n    -> sample started, target queue is ORDER.QUEUE"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Sending and receiving with the sample programs","question":"Which runbook step is wrong?","options":["Step 2: a test queue must be defined as a remote queue","Step 7: amqsget takes the queue manager name first","Step 3: DISPLAY QLOCAL cannot show an empty queue","Step 5: the queue name must come before the queue manager"],"correct":3,"explanation":"Both amqsput and amqsget take the queue name and then the queue manager name, as in amqsput ORDER.QUEUE QM1; step 7 gets it right, step 5 swaps them.","code":"Runbook: smoke test after installing queue manager BANKQM\n  1  runmqsc BANKQM\n  2  DEFINE QLOCAL(PAYMENTS.TEST)\n  3  DISPLAY QLOCAL(PAYMENTS.TEST)\n  4  leave runmqsc\n  5  amqsput BANKQM PAYMENTS.TEST\n  6  type the text Payment 1 test\n  7  amqsget PAYMENTS.TEST BANKQM\n  8  runmqsc BANKQM, then DISPLAY QLOCAL(PAYMENTS.TEST) again"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ troubleshooting","question":"What is the cause, and what is the right first fix?","options":["Permissions: grant INVOICESVC put authority on INVOICE.Q","The queue is full because nothing reads it; restart the consumer","QM1 is unavailable: check the queue manager status first","The sender channel stopped: restart it and check the XMITQ"],"correct":1,"explanation":"Connect and open worked, so QM1 and authority are fine; the put fails because the queue is full, and it filled up because its consumer has been down since 09:00.","code":"INVOICESVC log\n  14:02:11  connected to queue manager QM1\n  14:02:11  opened INVOICE.Q for output\n  14:02:12  put invoice 88120 failed, reason 2053 MQRC_Q_FULL\n  14:02:13  put invoice 88121 failed, reason 2053 MQRC_Q_FULL\nQM1> DISPLAY QLOCAL(INVOICE.Q) CURDEPTH MAXDEPTH\n   QUEUE(INVOICE.Q)    CURDEPTH(5000)    MAXDEPTH(5000)\nBilling consumer (the only reader of INVOICE.Q)\n   service status: stopped since 09:00"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ troubleshooting","question":"Which check comes first for REFUNDSVC?","options":["The authorization of user refundsvc on REFUND.Q","The depth of REFUND.Q, as it is almost full","The status of QM1, since the open failed","The listener and the TLS certificates on QM1"],"correct":0,"explanation":"A message that cannot be sent points to a full queue or permissions; the queue holds 3 of 5000 and another user can put, so the user's authorization is what to check.","code":"REFUNDSVC log (runs as user refundsvc)\n  09:15:01  connected to queue manager QM1\n  09:15:01  open REFUND.Q for output failed, reason 2035 MQRC_NOT_AUTHORIZED\nQM1> DISPLAY QLOCAL(REFUND.Q) CURDEPTH MAXDEPTH\n   QUEUE(REFUND.Q)    CURDEPTH(3)    MAXDEPTH(5000)\nQM1> DISPLAY QMGR\n   QMNAME(QM1)    status: running\nORDERSVC (user ordersvc) puts to REFUND.Q without errors"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ troubleshooting","question":"Which first step follows the course's troubleshooting table?","options":["Read the reason codes on the dead-letter queue headers","Raise the maximum depth of the batch job's queues","Check QM1's status and start the queue manager if it is down","Check the batch user's authorization on its queues"],"correct":2,"explanation":"An application that cannot connect points to an unavailable queue manager, and the first check is the queue manager status; the notes suggest QM1 was never restarted.","code":"BATCH-EOD log\n  23:00:00  connecting to QM1 ...\n  23:00:00  connect failed, reason 2059 MQRC_Q_MGR_NOT_AVAILABLE\n  23:00:30  retry 1 failed, reason 2059\n  23:01:00  retry 2 failed, reason 2059\nOps notes\n  22:45  QM1 stopped for OS patching (planned 15 minutes)\n  22:50  patching finished; restart of QM1 not yet confirmed\n  23:05  other apps on QM1 report the same error"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ troubleshooting","question":"What fix do the header and the display point to?","options":["Restart the channel, as the message stopped in the middle of transfer","Route the portal's claims to CLAIMS.IN, the queue QM2 really has","Raise the maximum depth of CLAIMS.IN so more claims fit","Grant claims-portal put authority on SYSTEM.DEAD.LETTER.QUEUE"],"correct":1,"explanation":"The first check for a dead-lettered message is the reason code and the dead-letter header: they name CLAIMS.INPUT, an object QM2 does not have; its claims queue is CLAIMS.IN.","code":"Message found on SYSTEM.DEAD.LETTER.QUEUE (QM2)\nDLQ header\n   Reason ............ 2085 MQRC_UNKNOWN_OBJECT_NAME\n   DestQName ......... CLAIMS.INPUT\n   DestQMgrName ...... QM2\n   PutApplName ....... claims-portal\nMessage data\n   claimId=5512 amount=1200.00\nQM2> DISPLAY QUEUE(CLAIMS*)\n   QUEUE(CLAIMS.IN)    TYPE(QLOCAL)\nclaims-portal is connected to QM1; its claims reach QM2 over channel QM1.QM2"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ troubleshooting","question":"What should be fixed?","options":["Start the queue manager QM1","Renew QM1's TLS certificate","Clear the messages on APP.IN","Start the listener on QM1"],"correct":3,"explanation":"For a connection failure the first checks are the listener, connection settings and certificates; QM1 runs, but its listener is stopped, so network connections are refused.","code":"Client app log (connects over the network to QM1 at mq01, port 1414)\n  08:01  connect failed: connection refused by mq01(1414)\n  08:02  connect failed: connection refused by mq01(1414)\nQM1 status: running\nQM1> DISPLAY LISTENER(*)\n   LISTENER(LSN.1414)   TRPTYPE(TCP)   PORT(1414)   STATUS(STOPPED)\nQM1> DISPLAY QLOCAL(APP.IN) CURDEPTH MAXDEPTH\n   QUEUE(APP.IN)    CURDEPTH(12)    MAXDEPTH(5000)"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ troubleshooting","question":"Which pairing of symptom and first check is FALSE according to the course?","options":["Application cannot connect: check the queue manager status","Remote message not delivered: check the channel and transmission queue","Message in the dead-letter queue: check the listener and certificates","Message cannot be sent: check queue depth and authorization"],"correct":2,"explanation":"For a dead-lettered message, the first check is the reason code and the MQ dead-letter header; the listener and certificates are the checks for a connection failure."},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ troubleshooting","question":"The warehouse says \"no shipping requests received\". What is the cause and the right action?","options":["The consumer is not running; restart it and it will work off the backlog","SHIP.REQ is full, so raise its maximum depth before anything else","The producer lacks authority, so its messages are silently dropped","The sender channel stopped, so the requests wait on the XMITQ"],"correct":0,"explanation":"A message that is not received points to an unavailable consumer; the requests are safely stored on SHIP.REQ, far below its maximum depth, waiting for the stopped service.","code":"QM1> DISPLAY QLOCAL(SHIP.REQ) CURDEPTH MAXDEPTH\n   08:00   CURDEPTH(0)       MAXDEPTH(50000)\n   10:00   CURDEPTH(640)     MAXDEPTH(50000)\n   12:00   CURDEPTH(1310)    MAXDEPTH(50000)\nProducer log: puts to SHIP.REQ succeed, no errors\nWarehouse consumer (should read SHIP.REQ): service stopped since 07:55\nQM1 status: running\nAll applications connect to QM1; no channels are involved"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ troubleshooting","question":"For \"remote message not delivered\", a colleague's first move is to restart the receiving application. Why is that not the course's first check?","options":["Restarting a receiving app clears the dead-letter queue","The receiving app must never be restarted during a transfer","Remote messages are only delivered after the sender commits twice","The likely cause is a stopped channel, so check it and the XMITQ"],"correct":3,"explanation":"The course lists a stopped channel as the likely cause for remote messages not delivered, with the channel and the transmission queue as the first check."},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Creating and viewing a queue","question":"What does this runmqsc session show?","options":["DEFINE failed silently, and the second DISPLAY created the queue","The queue exists; the first DISPLAY asked for a different name","DISPLAY QLOCAL only works once a message has been put","ORDER.QUEUE was created as a remote queue definition"],"correct":1,"explanation":"DEFINE QLOCAL created ORDER.QUEUE; the not-found error came from asking for ORDERS.QUEUE, a different name. DISPLAY only shows objects, it never creates them.","code":"runmqsc QM1\nDEFINE QLOCAL(ORDER.QUEUE)\nAMQ8006I: IBM MQ queue created.\nDISPLAY QLOCAL(ORDERS.QUEUE)\nAMQ8147E: IBM MQ object ORDERS.QUEUE not found.\nDISPLAY QLOCAL(ORDER.QUEUE)\nAMQ8409I: Display Queue details.\n   QUEUE(ORDER.QUEUE)    TYPE(QLOCAL)    CURDEPTH(0)"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Creating and viewing a queue","question":"The admin meant to create PAYMENT.QUEUE and REFUND.QUEUE. Which statement is true afterwards?","options":["PAYMENT.QUEUE was never created, as its line used DISPLAY, not DEFINE","All three queues exist, since each command ran without stopping","PAYMENT.QUEUE exists but is empty, which is why it was not found","REFUND.QUEUE is missing, as DISPLAY ran right after the DEFINE"],"correct":0,"explanation":"DEFINE QLOCAL creates a local queue and DISPLAY QLOCAL only views one; PAYMENT.QUEUE was only displayed, so it does not exist, while REFUND.QUEUE and AUDIT.QUEUE were created.","code":"DISPLAY QLOCAL(PAYMENT.QUEUE)\nAMQ8147E: IBM MQ object PAYMENT.QUEUE not found.\nDEFINE QLOCAL(REFUND.QUEUE)\nAMQ8006I: IBM MQ queue created.\nDISPLAY QLOCAL(REFUND.QUEUE)\nAMQ8409I: Display Queue details.\nDEFINE QLOCAL(AUDIT.QUEUE)\nAMQ8006I: IBM MQ queue created."},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Lab commands","question":"Why does the lab have you check CURDEPTH before and after the test messages?","options":["CURDEPTH resets the queue, so it must run before every put","amqsget will only run once CURDEPTH has been displayed","The change in depth proves the put and the get really happened","CURDEPTH shows whether the listener accepted the message"],"correct":2,"explanation":"The lab checks CURDEPTH with DISPLAY QLOCAL before and after so you can watch the depth change as the message is put and then got."},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Sending and receiving with the sample programs","question":"What does the last DISPLAY show?","options":["CURDEPTH(4)","CURDEPTH(3)","CURDEPTH(2)","CURDEPTH(1)"],"correct":1,"explanation":"Order C went to TEST.Q on QMX and was read there; QM1's TEST.Q holds Order A, B and D. The second argument of the samples names the queue manager.","code":"Commands run in this order; each DISPLAY is run in runmqsc QM1\n  DISPLAY QLOCAL(TEST.Q) CURDEPTH      -> CURDEPTH(0)\n  amqsput TEST.Q QM1     typed text: Order A\n  amqsput TEST.Q QM1     typed text: Order B\n  amqsput TEST.Q QMX     typed text: Order C\n  amqsget TEST.Q QMX     printed: Order C\n  amqsput TEST.Q QM1     typed text: Order D\n  DISPLAY QLOCAL(TEST.Q) CURDEPTH      -> CURDEPTH(?)\nQMX is a second queue manager with its own local queue TEST.Q"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Sending and receiving with the sample programs","question":"Why did amqsget show nothing?","options":["amqsget only shows messages once the put has been committed twice","The message is waiting on a transmission queue between QM2 and QM1","The put failed, and CURDEPTH(1) is an older message on QM2","The message was put on QM2's ORDER.QUEUE, and amqsget read QM1's"],"correct":3,"explanation":"The samples take the queue name and the queue manager name; the put went to QM2 (depth 1 there), while amqsget looked at the empty queue on QM1.","code":"Tester's session\n  amqsput ORDER.QUEUE QM2\n  Order 1001 created successfully\n  amqsget ORDER.QUEUE QM1\n  (no messages shown)\n\nrunmqsc QM1:  DISPLAY QLOCAL(ORDER.QUEUE)  ->  CURDEPTH(0)\nrunmqsc QM2:  DISPLAY QLOCAL(ORDER.QUEUE)  ->  CURDEPTH(1)\nBoth queue managers have a local queue named ORDER.QUEUE"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Practical lab: IBM MQ","question":"Which step must be redone to meet the lab's expected result?","options":["Step 4, as the queue must be defined again","Step 6, as the message never reached the queue","Step 7, run against QM1 instead of QM2","Step 8, as DISPLAY should be run on QM2"],"correct":2,"explanation":"The expected result is to send and retrieve a message; it was put on QM1 (depth 1), but the get named QM2, so the retrieval must be repeated against QM1.","code":"Lab record - IBM MQ practical (training installation)\n  1  start queue manager QM1                done\n  2  runmqsc QM1                            done\n  3  DISPLAY QMGR                           done\n  4  DEFINE QLOCAL(ORDER.QUEUE)             done\n  5  DISPLAY QLOCAL(ORDER.QUEUE)            CURDEPTH(0)\n  6  amqsput ORDER.QUEUE QM1                typed: Order 1001 created successfully\n  7  amqsget ORDER.QUEUE QM2                failed, no message read\n  8  DISPLAY QLOCAL(ORDER.QUEUE) on QM1     CURDEPTH(1)"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Practical lab: IBM MQ","question":"Which \"no\" in this checklist blocks the IBM MQ lab?","options":["The missing amqsput and amqsget sample programs","ORDER.QUEUE not being defined before the lab starts","Port 1414 not being open to the internet","The missing .NET Framework development tools"],"correct":0,"explanation":"The lab's prerequisites include the IBM MQ sample applications, which it uses to send and retrieve the test message; ORDER.QUEUE is created during the lab itself.","code":"Training VM checklist for the IBM MQ lab\n  IBM MQ installed (licensed training installation)    yes\n  queue manager QM1 created and running                yes\n  administrative access for runmqsc                    yes\n  ORDER.QUEUE defined                                  no, done in exercise 4\n  sample programs (amqsput, amqsget) present           no\n  port 1414 open to the internet                       no\n  .NET Framework development tools                     no"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Lab commands","question":"Which recorded value cannot be right?","options":["The first CURDEPTH(0), since DEFINE adds a sample message","The middle CURDEPTH(1), since amqsput needs a commit first","The printed text, as amqsget only prints a message count","The last CURDEPTH(1), since amqsget took the only message"],"correct":3,"explanation":"After the only message has been got, the queue is empty again, so the final DISPLAY should show CURDEPTH(0).","code":"Lab notes, all commands on QM1\n  DEFINE QLOCAL(ORDER.QUEUE)\n  DISPLAY QLOCAL(ORDER.QUEUE)    -> CURDEPTH(0)\n  amqsput ORDER.QUEUE QM1        -> typed: Order 1001 created successfully\n  DISPLAY QLOCAL(ORDER.QUEUE)    -> CURDEPTH(1)\n  amqsget ORDER.QUEUE QM1        -> printed: Order 1001 created successfully\n  DISPLAY QLOCAL(ORDER.QUEUE)    -> CURDEPTH(1)\nNo other application uses ORDER.QUEUE"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Introduction to MQSC commands","question":"Which reading of this health check is correct?","options":["QM1 cannot receive from QM2, because the listener is stopped","Only the link to QM2 is broken; ORDERS.IN and the listener look fine","The dead-letter queue is filling, so start with its reason codes","ORDERS.IN is full and that is blocking the sender channel"],"correct":1,"explanation":"2,210 messages wait on the transmission queue behind the stopped sender channel QM1.QM2; the listener runs, the dead-letter queue is empty and ORDERS.IN holds only 4.","code":"QM1> DISPLAY QMGR\n   QMNAME(QM1)                         DEADQ(SYSTEM.DEAD.LETTER.QUEUE)\nQM1> DISPLAY QSTATUS(*)\n   QUEUE(ORDERS.IN)                    CURDEPTH(4)\n   QUEUE(QM2.XMIT)                     CURDEPTH(2210)\n   QUEUE(SYSTEM.DEAD.LETTER.QUEUE)     CURDEPTH(0)\nQM1> DISPLAY CHSTATUS(*)\n   CHANNEL(QM1.QM2)    CHLTYPE(SDR)    STATUS(STOPPED)\n   CHANNEL(QM2.QM1)    CHLTYPE(RCVR)   STATUS(RUNNING)\nQM1> DISPLAY LISTENER(*)\n   LISTENER(LSN.1414)                  STATUS(RUNNING)"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ message processing","question":"The ledger rejects message P9 three times in a row. Where is P9 after the third attempt?","options":["Back on PAY.IN, ready to be got again","Removed from PAY.IN, as it was got three times","On the dead-letter queue, with a reason code","Committed, since the worker finished each attempt"],"correct":0,"explanation":"Each failure backs out the unit of work, which undoes the get and puts the message back on the queue; nothing in this flow commits it or moves it elsewhere.","code":"PAYSVC worker (pseudocode)\n  connect to queue manager QM1\n  open queue PAY.IN\n  repeat\n    get the next message under a transaction\n    post the payment to the ledger\n    on success  -> commit\n    on failure  -> back out\n  until stopped"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Introduction to MQSC commands","question":"Which statement about MQSC is FALSE?","options":["It is the command interface used to administer IBM MQ","Its DISPLAY commands show queues, channels and listeners","It is the library applications call to put and get messages","DEFINE QLOCAL in MQSC creates a local queue"],"correct":2,"explanation":"MQSC (IBM MQ Script Commands) is for administering IBM MQ resources; applications send and receive messages through the queue manager, as the sample programs do."},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ troubleshooting","question":"Which list of causes matches the course table, in order?","options":["Permissions; listener stopped; queue full; channel stopped","Queue full; queue manager unavailable; permissions; network or TLS","Queue full; channel stopped; permissions; consumer unavailable","Consumer unavailable; queue manager unavailable; queue full; TLS"],"correct":1,"explanation":"A full queue and missing permissions both stop sends, an ended queue manager stops connections, and a TLS handshake error is a network or TLS connection failure.","code":"Overnight MQ report, generated 06:00 by the monitoring job\nAll four applications worked yesterday\n\n  I-1  BILLING: put to BILL.Q fails; BILL.Q depth 5000 of 5000\n  I-2  HR-SYNC: connect fails; queue manager HRQM shows status ended\n  I-3  CRM: put to CRM.Q fails, user crmsvc not authorized; depth 2\n  I-4  PARTNER: client connect fails; TLS handshake error after a cert change\n\nClassify each incident with the course troubleshooting table"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ troubleshooting","question":"A message cannot be sent, yet the queue holds 12 of 5000 messages. Which course cause remains, and what do you check?","options":["Queue full: raise the queue's maximum depth anyway","Channel stopped: check the sender channel and XMITQ","Consumer unavailable: restart the receiving application","Permissions: check the application's authorization on the queue"],"correct":3,"explanation":"The course gives queue full or permissions as causes for a failed send; with plenty of room left, authorization is what to check."},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Practical lab: IBM MQ","question":"A trainee wants to do the IBM MQ lab on the production queue manager \"because it's already running\". Why is that wrong?","options":["Production queue managers cannot run the DISPLAY QMGR command","The sample programs only work against queue managers named QM1","The lab needs a lab environment and an authorised training installation","Production queue managers do not allow local queues to be defined"],"correct":2,"explanation":"The lab's prerequisites are IBM MQ in a lab environment, using a licensed or otherwise authorised training installation, not a live production system."},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Sending and receiving with the sample programs","question":"Before any application code exists, why test ORDER.QUEUE with amqsput and amqsget?","options":["It proves the queue and queue manager work, so later faults point to the app","The samples create ORDER.QUEUE automatically if it is missing","The samples set the queue permissions that the application needs","Messages put by the samples are kept on the queue for production"],"correct":0,"explanation":"The sample programs put and get messages using just the queue and queue manager names, which lets you test the MQ side on its own before writing code."},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Sending and receiving with the sample programs","question":"To test the reply side without the app, which sample command reads what the app would read?","options":["amqsget BANKQM PAYMENT.REPLY","amqsput PAYMENT.REPLY BANKQM","amqsget PAYMENT.REQUEST BANKQM","amqsget PAYMENT.REPLY BANKQM"],"correct":3,"explanation":"The app reads from its input queue PAYMENT.REPLY on BANKQM; amqsget gets messages and takes the queue name first, then the queue manager name.","code":"payment-api.properties\n  mq.queueManager=BANKQM\n  mq.host=mq-prod-01\n  mq.port=1414\n  mq.outputQueue=PAYMENT.REQUEST\n  mq.inputQueue=PAYMENT.REPLY\n  mq.channel=APP.SVRCONN\n  mq.user=paysvc"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Creating and viewing a queue","question":"The runbook's \"create queue\" step was run a second time by mistake. What does the last DISPLAY show?","options":["CURDEPTH(0), as DEFINE re-created an empty queue","CURDEPTH(7), as the DEFINE failed and changed nothing","CURDEPTH(14), as the second DEFINE doubled the queue","AMQ8147E not found, as the failed DEFINE deleted it"],"correct":1,"explanation":"The DEFINE was rejected because ORDER.QUEUE already exists, so the queue and its 7 messages are untouched.","code":"QM1> DISPLAY QLOCAL(ORDER.QUEUE) CURDEPTH\n   QUEUE(ORDER.QUEUE)    CURDEPTH(7)\nQM1> DEFINE QLOCAL(ORDER.QUEUE)\nAMQ8150E: IBM MQ object already exists.\nQM1> DISPLAY QLOCAL(ORDER.QUEUE) CURDEPTH\n   QUEUE(ORDER.QUEUE)    CURDEPTH(?)\n\nNothing else used ORDER.QUEUE in between"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ troubleshooting","question":"Remote messages are not delivered, but the channel is running and QM1's transmission queue is empty. Where do you look next?","options":["The target queue manager's dead-letter queue and its reason codes","QM1's listener, since the sender channel uses it to connect out","The remote queue definition's depth on QM1","QM1's TLS certificates, since the channel is running"],"correct":0,"explanation":"An empty transmission queue and a running channel mean the messages crossed; if they did not reach the target queue, they were undeliverable there, and the dead-letter header and reason code explain why."},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ troubleshooting","question":"Every app on the server fails to connect, and partners' messages have stopped arriving. What do you check first, and why?","options":["The dead-letter queue, since undelivered messages are stored there","Each application's authorization on its queues, one by one","The queue manager status, since a stopped QM explains both symptoms","The depth of each local queue, to see if any is full"],"correct":2,"explanation":"The queue manager is the central component: when it is unavailable apps cannot connect and its channels cannot deliver, so its status is the first check."},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Introduction to MQSC commands","question":"The lab's first command in runmqsc is DISPLAY QMGR. What does it confirm before anything is created?","options":["That ORDER.QUEUE has been created and is empty","That you are working on the queue manager you expect","That the sample programs are installed on the server","That every channel to other queue managers is running"],"correct":1,"explanation":"DISPLAY QMGR shows the queue manager, so you know which one you are administering before you create queues on it."},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ message processing","question":"Where is order 3001 at the end of this trace?","options":["Lost, because no receiver was connected at the time","Returned to SENDER, because the get never happened","On the dead-letter queue, as step 5 failed","Stored on ORDER.QUEUE on QM1, waiting to be got"],"correct":3,"explanation":"Step 4 stored the message on the queue; it stays there until a receiving application connects and gets it.","code":"Trace of one exchange on QM1\n  1  SENDER connects to QM1                ok\n  2  SENDER opens ORDER.QUEUE              ok\n  3  SENDER puts order 3001                ok\n  4  QM1 stores the message                ok\n  5  RECEIVER connects to QM1              not started (service down)\n  6  RECEIVER gets order 3001              not reached\n  7  commit or back out                    not reached"},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Sending and receiving with the sample programs","question":"Which statement about amqsput and amqsget is FALSE?","options":["They ship with IBM MQ for testing","They take the queue name, then the queue manager name","You build them from your own application code first","They let you test a queue before any app code exists"],"correct":2,"explanation":"They are sample programs that come with IBM MQ (when the samples are installed); you do not write or build them yourself."},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"Creating and viewing a queue","question":"Which statement about DEFINE QLOCAL(ORDER.QUEUE) is FALSE?","options":["It points to an ORDER.QUEUE held on another queue manager","It creates a local queue on the queue manager you're in","Its result can be checked with DISPLAY QLOCAL(ORDER.QUEUE)","Applications can then put to and get from ORDER.QUEUE"],"correct":0,"explanation":"QLOCAL is a local queue that stores messages on this queue manager; pointing at a queue elsewhere is the job of a remote queue definition."},
    {"topic":"ibm-mq-administration-and-troubleshooting","section":"IBM MQ troubleshooting","question":"A message is on the dead-letter queue. A junior wants to put it straight back on its original queue. Why read the reason code first?","options":["The reason code must be deleted before the message can be moved","Messages on the dead-letter queue can never be put again","The dead-letter queue blocks re-puts until the channel restarts","Unless the cause is fixed, it fails again and lands back in the DLQ"],"correct":3,"explanation":"The course's first check for a dead-lettered message is its reason code and dead-letter header, which tell you what to fix before trying delivery again."},
    {"topic":"microsoft-message-queuing-msmq","section":"Sending a message from .NET","question":"OrderQueue does not exist yet and nothing receives from it. This program is run twice. How many messages are on the queue, and how many times was it created?","options":["4 messages; the queue was created once","2 messages; the second run re-created it empty","4 messages; the queue was created on each run","2 messages; the second run's sends replaced the first"],"correct":0,"explanation":"The first run creates the queue and sends two messages; on the second run Exists is true, so Create is skipped and two more messages are added.","code":"using System.Messaging;\n\nstring path = @\".\\Private$\\OrderQueue\";\n\nif (!MessageQueue.Exists(path))\n{\n    MessageQueue.Create(path);\n}\n\nMessageQueue queue = new MessageQueue(path);\nqueue.Send(\"Order 1001 created\");\nqueue.Send(\"Order 1002 created\");"},
    {"topic":"microsoft-message-queuing-msmq","section":"MSMQ troubleshooting","question":"Service B fails to open its queue. Which course cause fits?","options":["Service B lacks permission on OrderQueue","The MSMQ feature is not installed on the server","The queue path in service B is incorrect","The message payload sent by service A is invalid"],"correct":2,"explanation":"The sender uses .\\Private$\\OrderQueue but the receiver opens .\\Private$\\Orders; \"cannot connect to queue\" is the course's symptom of an incorrect queue path.","code":"// Service A (sender)\nstring sendPath = @\".\\Private$\\OrderQueue\";\nMessageQueue outbox = new MessageQueue(sendPath);\noutbox.Send(\"Order 1001 created\");\n\n// Service B (receiver), same server\nstring readPath = @\".\\Private$\\Orders\";\nMessageQueue inbox = new MessageQueue(readPath);\ninbox.Formatter = new XmlMessageFormatter(new string[] { \"System.String\" });\nvar message = inbox.Receive();\n// Service B log: cannot connect to queue .\\Private$\\Orders"},
    {"topic":"microsoft-message-queuing-msmq","section":"Receiving a message in .NET","question":"A message arrives, but printing its body fails. Which change follows the course?","options":["Call MessageQueue.Create(path) before calling Receive()","Set an XmlMessageFormatter for System.String before Receive()","Use queue.Send() instead, which returns the message body","Make the queue public so the body is kept in Active Directory"],"correct":1,"explanation":"Receiving needs a formatter that knows the message body type; the course sets queue.Formatter to an XmlMessageFormatter for System.String before Receive().","code":"using System.Messaging;\n\nstring path = @\".\\Private$\\OrderQueue\";\n\nMessageQueue queue = new MessageQueue(path);\n\nvar message = queue.Receive();\n\nConsole.WriteLine(message.Body);\n// fails: the body cannot be read as a string"},
    {"topic":"microsoft-message-queuing-msmq","section":"Receiving a message in .NET","question":"OrderQueue held 3 messages and nothing else touches it. How many are left after this runs once?","options":["3","0","1","2"],"correct":3,"explanation":"Receive() takes one message off the queue; the code calls it once, so two of the three remain.","code":"using System.Messaging;\n\nstring path = @\".\\Private$\\OrderQueue\";\n\nMessageQueue queue = new MessageQueue(path);\n\nqueue.Formatter = new XmlMessageFormatter(\n    new string[] { \"System.String\" }\n);\n\nvar message = queue.Receive();\n\nConsole.WriteLine(message.Body);"},
    {"topic":"microsoft-message-queuing-msmq","section":"Creating an MSMQ queue using PowerShell","question":"OrderEntry suddenly cannot use its queue after a server reboot. What does this output show?","options":["OrderQueue was deleted by the reboot, so re-create it","The queue path in OrderEntry is wrong after the reboot","The Message Queuing service is stopped, so start it","OrderEntry lacks permission on OrderQueue after reboot"],"correct":2,"explanation":"Get-Service MSMQ is the course's check of the MSMQ Windows service; it is stopped, and without the Message Queuing service no queue can be used.","code":"Get-Service MSMQ\n\nStatus   Name   DisplayName\n------   ----   -----------\nStopped  MSMQ   Message Queuing\n\nGet-MsmqQueue -Name \"OrderQueue\"\nGet-MsmqQueue : the Message Queuing service is not available\nOrderEntry log: cannot send to .\\Private$\\OrderQueue"},
    {"topic":"microsoft-message-queuing-msmq","section":"MSMQ troubleshooting","question":"What does this session on a freshly built server show?","options":["The MSMQ feature is not installed on this server","The queue path in the application is misspelled","The app's account lacks permission on OrderQueue","The consumer application is not running yet"],"correct":0,"explanation":"Neither the MSMQ cmdlets nor the MSMQ service exist, so the feature is not installed; \"queue not found\" because MSMQ or the queue is not installed is a course troubleshooting case.","code":"New-MsmqQueue -Name \"OrderQueue\"\nNew-MsmqQueue : The term 'New-MsmqQueue' is not recognized as the name\nof a cmdlet, script file, or operable program.\n\nGet-Service MSMQ\nGet-Service : Cannot find any service with service name 'MSMQ'.\n\nApp log: queue not found: .\\Private$\\OrderQueue"},
    {"topic":"microsoft-message-queuing-msmq","section":"Types of MSMQ queues","question":"Invoices must be committed or rolled back together with a database update, and other servers must find the queue through Active Directory. Which queue fits?","options":["InvLocalB","InvEnterpriseC","InvLocalA","InvEnterpriseD"],"correct":3,"explanation":"Being found through Active Directory makes it a public queue, and committing or rolling back with a transaction needs a transactional queue: only InvEnterpriseD is both.","code":"Candidate queues for the invoice flow\n\n  name            registered in AD    transactional\n  InvLocalA       no                  no\n  InvLocalB       no                  yes\n  InvEnterpriseC  yes                 no\n  InvEnterpriseD  yes                 yes\n\nAll four run on the same Windows server"},
    {"topic":"microsoft-message-queuing-msmq","section":"Types of MSMQ queues","question":"Which statement about MSMQ queue types is FALSE?","options":["A public queue is registered in Active Directory","A private queue is always non-transactional","A private queue is not registered in Active Directory","A non-transactional queue skips MSMQ transaction processing"],"correct":1,"explanation":"Private/public (Active Directory or not) and transactional/non-transactional are two separate choices, so a private queue can be transactional."},
    {"topic":"microsoft-message-queuing-msmq","section":"MSMQ message flow","question":"Which order matches the MSMQ message flow?","options":["d b f a c e","b d f a c e","d f b a c e","d b f c a e"],"correct":0,"explanation":"Create the message, identify the destination, submit it to MSMQ, MSMQ stores and routes it, the receiver retrieves it, then processes it.","code":"MSMQ message flow, shuffled\n  a  MSMQ stores and routes the message\n  b  the application identifies the destination queue\n  c  the receiving application retrieves the message\n  d  the application creates a message\n  e  the application processes the message\n  f  the message is submitted to MSMQ\n\nPut the six steps in order"},
    {"topic":"microsoft-message-queuing-msmq","section":"MSMQ message flow","question":"Where is \"Order 2001\" at 10:15?","options":["Held in OrderEntry's memory until the receiver is back","Lost, since the receiver was down when it was sent","Stored by MSMQ in OrderQueue, waiting to be retrieved","Inside OrderProcessor, waiting for it to restart"],"correct":2,"explanation":"MSMQ stores and routes the message after it is submitted; it stays on the queue until the receiving application retrieves it, which is the point of asynchronous messaging.","code":"10:00  OrderEntry creates \"Order 2001\"\n10:00  OrderEntry identifies .\\Private$\\OrderQueue as the destination\n10:00  the message is submitted to MSMQ\n10:00  MSMQ stores the message\n10:01  OrderProcessor (the receiver) stopped for a deployment\n10:15  OrderProcessor still stopped\n10:30  OrderProcessor starts and retrieves \"Order 2001\"\n10:30  OrderProcessor processes the order"},
    {"topic":"microsoft-message-queuing-msmq","section":"MSMQ architecture","question":"Which statement about MSMQ's architecture is FALSE?","options":["The Message Queuing service is one of its components","Messages pass straight from sender to receiver with no storage","It includes transaction and acknowledgement mechanisms","Sending and receiving applications are both part of it"],"correct":1,"explanation":"Message storage is one of MSMQ's listed components; messages are stored on queues between sending and receiving."},
    {"topic":"microsoft-message-queuing-msmq","section":"MSMQ troubleshooting","question":"Which fix does this incident call for?","options":["Correct the queue path used by BillingWorker","Install the MSMQ feature on SRV-BILL-01","Start BillingWorker so the messages are read","Grant svc-billing permission on InvoiceQueue"],"correct":3,"explanation":"The queue exists, the service runs and the path resolves; \"access denied\" is caused by the queue's security permissions for that account.","code":"Application event log, SRV-BILL-01\n  09:02  BillingWorker (runs as CORP\\svc-billing)\n  09:02  opening .\\Private$\\InvoiceQueue for receive\n  09:02  error: access to Message Queuing system is denied\n\nGet-MsmqQueue -Name \"InvoiceQueue\"\n  QueueName: private$\\invoicequeue    MessageCount: 214\nGet-Service MSMQ\n  Status: Running"},
    {"topic":"microsoft-message-queuing-msmq","section":"MSMQ troubleshooting","question":"Which course cause best fits this incident?","options":["Message not received: the consumer is not running","Access denied: queue security on OrderQueue","Message not delivered: a routing or connectivity issue","Queue not found: MSMQ is not installed on SRV-WH"],"correct":2,"explanation":"The receiver runs and its queue is empty while 1,450 messages wait on the sending side with the network unreachable: a delivery problem from routing, destination or connectivity.","code":"Incident 3 Dec, order flow from the shop to the warehouse\n  sender:   OrderEntry on SRV-SHOP sends to OrderQueue on SRV-WH\n  SRV-SHOP  messages waiting to go to SRV-WH      1,450\n  SRV-WH    OrderQueue message count              0\n  SRV-WH    MSMQ service                          Running\n  SRV-WH    OrderProcessor service                Running\n  network   SRV-SHOP to SRV-WH                    host unreachable\n  change    firewall rule set replaced on 3 Dec"},
    {"topic":"microsoft-message-queuing-msmq","section":"MSMQ troubleshooting","question":"Which course cause matches this log?","options":["Processing failure: an invalid payload","Message not delivered: a routing issue","Access denied: queue permissions","Cannot connect: the queue path is wrong"],"correct":0,"explanation":"Both messages were received, so path, permissions and delivery work; one body contains \"10O2\" with a letter O, an invalid payload that makes processing fail.","code":"OrderProcessor log\n  11:20:01  received message from .\\Private$\\OrderQueue\n  11:20:01  body: \"Order 10O2 created\"\n  11:20:01  error: order number \"10O2\" is not numeric\n  11:20:02  received message from .\\Private$\\OrderQueue\n  11:20:02  body: \"Order 1003 created\"\n  11:20:02  order 1003 saved\nGet-Service MSMQ   ->  Running"},
    {"topic":"microsoft-message-queuing-msmq","section":"Practical lab: MSMQ","question":"Which lab exercise has not been shown to succeed yet?","options":["Exercise 3: the queue must be created as a public queue","Exercise 5: the send has to be repeated with PowerShell","Exercise 2: Get-Service cannot confirm the MSMQ service","Exercise 7: confirm the message is no longer on the queue"],"correct":3,"explanation":"The lab ends by verifying the message is no longer on the queue after retrieval, which proves Receive() took it off; that step is still open.","code":"MSMQ lab record (Windows training VM)\n  1  check MSMQ is installed               feature present\n  2  verify the MSMQ service               Get-Service MSMQ -> Running\n  3  create private queue OrderQueue       New-MsmqQueue -Name \"OrderQueue\"\n  4  list the queues                       private$\\orderqueue listed\n  5  send a test message (.NET app)        \"Order 1001 created\" sent\n  6  retrieve the message                  body printed by the receiver\n  7  verify it has left the queue          not checked yet"},
    {"topic":"microsoft-message-queuing-msmq","section":"Why should you know this?","question":"A team designing a greenfield order service proposes MSMQ \"because the old order system uses it\". What is the best response per the course?","options":["MSMQ is the right default, since it is built into Windows","MSMQ is for supporting existing Windows systems, not a default for designs","MSMQ should be used only with public queues in Active Directory","MSMQ is fine as long as every queue is made transactional"],"correct":1,"explanation":"The course says to treat MSMQ as a technology for supporting existing Windows systems, not as an automatic choice for new architectures."},
    {"topic":"microsoft-message-queuing-msmq","section":"What is MSMQ?","question":"Which statement about MSMQ is FALSE?","options":["The receiving app must be running at the moment a message is sent","Windows applications use it to exchange messages asynchronously","Applications send messages to queues and retrieve them later","It matters most when supporting existing Windows applications"],"correct":0,"explanation":"MSMQ is asynchronous: senders put messages on queues and receivers retrieve them later, so both need not run at the same time."},
    {"topic":"microsoft-message-queuing-msmq","section":"Receiving a message in .NET","question":"In code review of the course's receive example, which comment is NOT one of the production additions the course lists?","options":["Add error handling around the receive","Add security and transaction handling","Drop the formatter, as bodies need no type","Add timeout settings for the receive"],"correct":2,"explanation":"The course says production code should add error handling, security, transaction handling and timeout settings; the formatter is required to read the body type."},
    {"topic":"microsoft-message-queuing-msmq","section":"Sending a message from .NET","question":"Neither queue exists before this runs, and nothing reads them. How many messages end up on each queue?","options":["OrderQueue 3, AuditQueue 3","OrderQueue 3, AuditQueue 2","OrderQueue 3, AuditQueue 1","OrderQueue 2, AuditQueue 2"],"correct":1,"explanation":"Every pass sends one order (i = 1, 2, 3), and only odd i (1 and 3) sends an audit message.","code":"using System.Messaging;\n\nstring[] paths = { @\".\\Private$\\OrderQueue\", @\".\\Private$\\AuditQueue\" };\nforeach (string p in paths)\n{\n    if (!MessageQueue.Exists(p)) MessageQueue.Create(p);\n}\n\nfor (int i = 1; i <= 3; i++)\n{\n    new MessageQueue(paths[0]).Send(\"Order \" + i);\n    if (i % 2 == 1) new MessageQueue(paths[1]).Send(\"Audit \" + i);\n}"},
    {"topic":"microsoft-message-queuing-msmq","section":"Creating an MSMQ queue using PowerShell","question":"The payment service later reports \"queue not found\". What does this session show, and what is the fix?","options":["MSMQ is not installed; add the feature first and retry the listing","The service is stopped; Start the MSMQ service, then list the queues","PaymentQueue is public; it must be looked up in Active Directory","PaymentQueue was never created; run New-MsmqQueue -Name \"PaymentQueue\""],"correct":3,"explanation":"The service runs and the other queues exist, but no PaymentQueue was ever created, which is the \"queue not installed\" cause of \"queue not found\".","code":"Get-Service MSMQ\n  Status: Running    Name: MSMQ\nNew-MsmqQueue -Name \"OrderQueue\"\nNew-MsmqQueue -Name \"InvoiceQueue\"\nGet-MsmqQueue\n  private$\\orderqueue\n  private$\\invoicequeue\nGet-MsmqQueue -Name \"PaymentQueue\"\n  (nothing returned)"},
    {"topic":"microsoft-message-queuing-msmq","section":"Types of MSMQ queues","question":"Which change addresses requirement R-12?","options":["Make InvoiceQueue public so Active Directory tracks each message","Add an XmlMessageFormatter to the receiving application","Use a transactional queue so the send commits or rolls back with it","Restart the Message Queuing service before each invoice is booked"],"correct":2,"explanation":"Transactional queues help make sure a message is committed or rolled back as part of a transaction, which is what R-12 needs; public or private has no bearing on it.","code":"Requirement R-12 (finance)\n  Once an invoice is booked, the invoice row in SQL and the\n  message to InvoiceQueue must both happen or neither happen.\nCurrent queue settings\n  path                       .\\Private$\\InvoiceQueue\n  registered in AD           no\n  transactional              no\nIncident 7 Dec: the DB update rolled back, but the invoice\nmessage had already been sent"},
    {"topic":"microsoft-message-queuing-msmq","section":"Types of MSMQ queues","question":"What is wrong with this proposal?","options":["Public queues need Active Directory; a private queue fits here","Public queues cannot be used by a Windows service","A transactional queue is required whenever AD is absent","Nothing; public queues work the same without a domain"],"correct":0,"explanation":"Public queues are registered in Active Directory; private queues are kept locally and need no AD, which suits two apps on one server.","code":"Site survey - branch office server BR-07\n  Windows Server with the MSMQ feature installed\n  not joined to an Active Directory domain\n  one app sends and one Windows service on the same server receives\n  messages never leave this server\n\nProposal: create a public queue \"BranchOrders\" for the two apps\nReviewer: approved?"},
    {"topic":"microsoft-message-queuing-msmq","section":"Why should you know this?","question":"Which statement belongs in the migration plan for this server?","options":["ReportJob depends on MSMQ, so it has to be migrated first","OrderQueue is in Active Directory, so the services can move apart","MSMQ can be dropped, as nothing ever reads from OrderQueue","OrderEntry hands orders to OrderProcessor through MSMQ's OrderQueue"],"correct":3,"explanation":"OrderEntry sends to the private OrderQueue and the OrderProcessor service receives from it; that is the MSMQ-based part, and private queues are local, not in Active Directory.","code":"Server WIN-LEGACY-02 inventory (migration wave 3)\n  OrderEntry.exe     .NET Framework 4.8, sends to .\\Private$\\OrderQueue\n  OrderProcessor     Windows service, receives from .\\Private$\\OrderQueue\n  ReportJob          reads the SQL database every night\n  Windows features   Message Queuing (MSMQ) installed, service running\n\nTarget: a replacement Windows server\nOwner question: \"what does the MSMQ part actually do?\""},
    {"topic":"microsoft-message-queuing-msmq","section":"Sending a message from .NET","question":"Which statement about the course's sending example is FALSE?","options":["It creates the private queue only if it does not already exist","It waits until a receiver has read the message before continuing","It uses the System.Messaging namespace","It sends a string message with queue.Send()"],"correct":1,"explanation":"MSMQ is asynchronous: Send() hands the message to MSMQ, which stores it until a receiver retrieves it later."},
    {"topic":"microsoft-message-queuing-msmq","section":"Receiving a message in .NET","question":"OrderQueue holds O1, O2, O3 and O4, and only these two services use it. What is true after both finish?","options":["One message remains, and no message is printed by both","No messages remain, since all four were read","All four remain, since Receive() only reads a copy","One remains, but A and B may both print the same one"],"correct":0,"explanation":"Receive() takes a message off the queue, so three calls remove three different messages and one is left.","code":"// Service A runs this block once\nvar m = queue.Receive();\nConsole.WriteLine(\"A got \" + m.Body);\n\n// Service B runs this block twice\nvar n = queue.Receive();\nConsole.WriteLine(\"B got \" + n.Body);\n\n// Both use the same .\\Private$\\OrderQueue path and a\n// formatter for System.String, as in the course example"},
    {"topic":"microsoft-message-queuing-msmq","section":"MSMQ architecture","question":"An invoice message must be confirmed as handled, or undone, together with a database update. Which MSMQ architecture component is involved?","options":["The sending application's message formatter","The Active Directory registration of the queue","The transaction and acknowledgement mechanisms","The receiving application's console output"],"correct":2,"explanation":"The course lists transaction and acknowledgement mechanisms as an MSMQ component; transactional messaging commits or rolls back a message as part of a transaction."},
    {"topic":"microsoft-message-queuing-msmq","section":"MSMQ troubleshooting","question":"The warehouse says \"no orders received\". What is the cause?","options":["The queue path is incorrect in the sender","The consumer application is not running","The MSMQ feature or queue is not installed","A routing or connectivity issue on delivery"],"correct":1,"explanation":"Messages are on the queue and MSMQ runs, but the OrderProcessor service that reads them is stopped: \"message not received\" because the consumer is not running.","code":"Get-MsmqQueue -Name \"OrderQueue\" | Select-Object QueueName, MessageCount\n  QueueName              MessageCount\n  private$\\orderqueue    1240\n\nGet-Service MSMQ\n  Status   Name   DisplayName\n  Running  MSMQ   Message Queuing\n\nGet-Service OrderProcessor\n  Status   Name             DisplayName\n  Stopped  OrderProcessor   Order Processor"},
    {"topic":"microsoft-message-queuing-msmq","section":"MSMQ troubleshooting","question":"Which pairing of MSMQ symptom and usual cause is FALSE?","options":["Queue not found: the MSMQ feature or queue is not installed","Cannot connect to queue: the queue path is incorrect","Processing failure: an invalid payload or application error","Access denied: the consumer application is not running"],"correct":3,"explanation":"Access denied comes from queue security permissions; a consumer that is not running explains messages not being received."},
    {"topic":"microsoft-message-queuing-msmq","section":"MSMQ troubleshooting","question":"Which list of causes matches these incidents, in order?","options":["Wrong path; not installed; permissions; consumer down","Not installed; routing issue; permissions; consumer down","Not installed; wrong path; permissions; invalid payload","Routing issue; wrong path; invalid payload; permissions"],"correct":2,"explanation":"A missing feature gives \"queue not found\", a misspelled path gives \"cannot connect\", access denied is permissions, and a bad body is an invalid payload.","code":"Overnight MSMQ incidents\n  I-1  SRV-A: app reports queue not found; the Message Queuing\n       Windows feature is absent from the server\n  I-2  SRV-B: app cannot connect to .\\Private$\\OrderQeue;\n       the queue on that server is named OrderQueue\n  I-3  Billing account svc-bill: access denied on InvoiceQueue\n  I-4  invoice body \"amount=abc\" makes the processor fail\n\nClassify each with the course troubleshooting list"},
    {"topic":"microsoft-message-queuing-msmq","section":"Practical lab: MSMQ","question":"Which missing item stops this machine from running the MSMQ lab?","options":["Permission to create private queues","Active Directory domain membership","A public queue registered in AD","None, as all required items are present"],"correct":0,"explanation":"The lab environment needs permission to create private queues; it creates a private queue, which needs no Active Directory.","code":"Environment check for the MSMQ lab\n  Windows training machine                         yes\n  MSMQ feature installed                           yes\n  PowerShell access                                yes\n  compatible .NET development environment         yes\n  permission to create private queues              no\n  Active Directory domain membership               no\n  public queue registered in AD                    no"},
    {"topic":"microsoft-message-queuing-msmq","section":"Practical lab: MSMQ","question":"Why does the MSMQ lab end by verifying the message is no longer on the queue?","options":["It proves the queue was registered in Active Directory","It checks that the sender rolled back its transaction","It confirms the MSMQ service stopped after the test","It shows that retrieving the message took it off the queue"],"correct":3,"explanation":"Receive() takes the message off the queue, so an empty queue after retrieval confirms the message was delivered and consumed."},
    {"topic":"microsoft-message-queuing-msmq","section":"What is MSMQ?","question":"Which MSMQ property does this timeline show?","options":["Synchronous request and reply between the two apps","Asynchronous exchange: sent now, retrieved later","Public queue lookup through Active Directory","Transactional rollback of the order message"],"correct":1,"explanation":"MSMQ lets Windows applications exchange messages asynchronously: they send to queues and the messages are retrieved later.","code":"10:00  OrderEntry sends \"Order 2001\" to .\\Private$\\OrderQueue\n10:00  OrderEntry shows \"order accepted\" to the clerk\n10:00  OrderEntry moves on to the next order\n10:05  OrderProcessor service is stopped for an update\n10:20  OrderProcessor starts again\n10:20  OrderProcessor retrieves \"Order 2001\"\n10:21  \"Order 2001\" saved to the order database\n10:21  no errors on either side"},
    {"topic":"microsoft-message-queuing-msmq","section":"Receiving a message in .NET","question":"The sender sent the string \"Order 1001 created\". What is wrong with this receiver?","options":["The formatter's type must match the string body","Receive() must be called before setting a formatter","The path needs a public queue to receive strings","The queue must be created again before receiving"],"correct":0,"explanation":"The formatter has to know the message body type; the body is a string, so it needs System.String, as in the course example, not System.Int32.","code":"using System.Messaging;\n\nstring path = @\".\\Private$\\OrderQueue\";\n\nMessageQueue queue = new MessageQueue(path);\n\nqueue.Formatter = new XmlMessageFormatter(\n    new string[] { \"System.Int32\" }\n);\n\nvar message = queue.Receive();\nConsole.WriteLine(message.Body);"},
    {"topic":"microsoft-message-queuing-msmq","section":"Types of MSMQ queues","question":"Why does SRV-APP2 return nothing?","options":["The MSMQ service on SRV-APP2 is stopped","Get-MsmqQueue only lists public queues from Active Directory","Private queues are kept locally on the machine that created them","OrderQueue must be transactional to be listed"],"correct":2,"explanation":"New-MsmqQueue created a private queue on SRV-APP1; private queues are maintained locally and not registered in Active Directory, so SRV-APP2 does not see it.","code":"on SRV-APP1\nNew-MsmqQueue -Name \"OrderQueue\"\nGet-MsmqQueue -Name \"OrderQueue\"\n   private$\\orderqueue\n\non SRV-APP2\nGet-MsmqQueue -Name \"OrderQueue\"\n   (nothing returned)\nBoth servers run the MSMQ service"},
    {"topic":"microsoft-message-queuing-msmq","section":"Why should you know this?","question":"During a migration, a manager asks: \"Can we just switch off MSMQ on the old server?\" What is the best answer?","options":["Yes, since MSMQ is not used by .NET applications","First find which apps send and receive through its queues","Yes, since messages are kept safely in Active Directory","No, since MSMQ can never be removed from a server"],"correct":1,"explanation":"Many existing Windows applications still depend on MSMQ; knowing what the MSMQ-based parts actually do is what lets you plan the migration safely."},
    {"topic":"microsoft-message-queuing-msmq","section":"Sending a message from .NET","question":"Which queue receives the message?","options":["AuditQueue, the path's value when Send() runs","Both queues, since path held both values","Neither, since AuditQueue was never created","OrderQueue, the path the queue object was built with"],"correct":3,"explanation":"The MessageQueue object is created with the OrderQueue path; changing the path variable afterwards does not change the queue object, so Send() goes to OrderQueue.","code":"using System.Messaging;\n\nstring path = @\".\\Private$\\OrderQueue\";\nif (!MessageQueue.Exists(path))\n{\n    MessageQueue.Create(path);\n}\nMessageQueue queue = new MessageQueue(path);\n\npath = @\".\\Private$\\AuditQueue\";\nqueue.Send(\"Order 1001 created\");"},
    {"topic":"microsoft-message-queuing-msmq","section":"Receiving a message in .NET","question":"A tester runs the receive example, sees the body printed, and runs it again expecting the same message. Why doesn't it appear?","options":["The formatter deletes the body after it has been printed","The queue is non-transactional, so it hides read messages","Receive() took the message off the queue the first time","MSMQ only keeps a message until the sender disconnects"],"correct":2,"explanation":"Receive() takes the message off the queue, so it is no longer there for a second run."},
    {"topic":"microsoft-message-queuing-msmq","section":"MSMQ architecture","question":"Which components appear in lines 1, 3 and 5?","options":["Message Queuing service; message storage; transaction mechanisms","Queue manager; sending application; message queues","Message Queuing service; receiving application; message storage","Sending application; message storage; acknowledgement-free mode"],"correct":0,"explanation":"Line 1 is the Message Queuing service, line 3 message storage and line 5 the transaction and acknowledgement mechanisms, all listed in MSMQ's architecture.","code":"Event log extract, SRV-APP1\n  [1] service \"Message Queuing\" started\n  [2] OrderEntry.exe sent a message to .\\Private$\\OrderQueue\n  [3] message written to the queue's message store\n  [4] OrderProcessor received a message from OrderQueue\n  [5] transaction committed for message 7731\n\nMap lines 1, 3 and 5 to MSMQ architecture components"},
    {"topic":"microsoft-message-queuing-msmq","section":"Creating an MSMQ queue using PowerShell","question":"OrderEntry is configured with .\\Private$\\OrderQueue. What does this readiness script show?","options":["OrderQueue is missing, because the last lookup returned nothing","The MSMQ service is stopped, so the last lookup came back empty","AuditQueue has replaced OrderQueue on this server","OrderEntry's queue exists; the last lookup asked for another name"],"correct":3,"explanation":"The service is running and the listing shows orderqueue; Get-MsmqQueue -Name \"Orders\" looks for a different queue name, so its empty result says nothing about OrderQueue.","code":"Readiness script for the order servers, run on SRV-ORD-02\nGet-Service MSMQ\n   Status: Running\nNew-MsmqQueue -Name \"OrderQueue\"\nGet-MsmqQueue\n   private$\\orderqueue\n   private$\\auditqueue\nGet-MsmqQueue -Name \"Orders\"\n   (nothing returned)"},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
