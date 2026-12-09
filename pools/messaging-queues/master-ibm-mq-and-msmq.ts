import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "messaging-queues",
  "domain": "ibm-mq-and-msmq",
  "idPrefix": "msg.m.mq",
  "questions": [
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
      "options": [
        "Gaming, music, film",
        "Banking, insurance, payment processing, government",
        "Retail POS only",
        "Social media only"
      ],
      "correct": 1,
      "explanation": "Sectors."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "What is IBM MQ?",
      "question": "What does IBM MQ provide between sending and receiving applications?",
      "options": [
        "A shared database",
        "A direct socket",
        "A shared file",
        "Separation through messaging services"
      ],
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
      "options": [
        "The local queue on the destination queue manager",
        "The remote queue definition",
        "Both equally",
        "Neither"
      ],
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
      "options": [
        "Delivery succeeded",
        "The channel to QM2 isn't moving them, often because it's stopped",
        "The DLQ is full",
        "The consumer on QM1 is fast"
      ],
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
      "options": [
        "Private, public, transactional",
        "Topics, partitions, offsets",
        "Inbox, outbox, archive",
        "Local, remote queue definition, transmission and dead-letter"
      ],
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
      "options": [
        "It speeds up delivery",
        "It replaces the transmission queue",
        "It stores channel definitions",
        "Failed messages are kept for investigation instead of disappearing"
      ],
      "correct": 3,
      "explanation": "Investigation."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Understanding IBM MQ channels",
      "question": "Which pair forms a basic channel arrangement between queue managers?",
      "options": [
        "A listener and a payload",
        "A sender channel and a receiver channel",
        "A DLQ and a local queue",
        "A producer and a topic"
      ],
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
      "options": [
        "Local queues on QM1",
        "Applications reading local messages",
        "The channel between them, so remote messages stop moving",
        "Nothing"
      ],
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
      "options": [
        "The transmission queue",
        "The sending app",
        "The DLQ",
        "The listener (with the receiver channel)"
      ],
      "correct": 3,
      "explanation": "Accepting connections."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "How a message reaches another queue manager",
      "question": "Remote messages from QM1 aren't arriving at QM2's queue, and QM1's transmission queue is empty. Where else could they be?",
      "options": [
        "Still in the sending app",
        "QM2's dead-letter queue, if the destination queue was wrong or missing",
        "In the listener",
        "In Active Directory"
      ],
      "correct": 1,
      "explanation": "Delivered but undeliverable."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Why should you know this?",
      "question": "Why do MQ support teams care about channels and transmission queues?",
      "options": [
        "They're where cross-system messages get stuck",
        "They control colours",
        "They hold passwords",
        "They never fail"
      ],
      "correct": 0,
      "explanation": "Troubleshooting."
    },
    {
      "topic": "ibm-mq-architecture-and-queues",
      "section": "Why should you know this?",
      "question": "A payment on one server and settlement on another talk through IBM MQ. What connects them?",
      "options": [
        "A shared Excel file",
        "An email account",
        "Queue managers linked by channels",
        "A USB stick"
      ],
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
      "options": [
        "Both are links",
        "The listener is the link",
        "The channel is the link; the listener accepts incoming connections",
        "Neither"
      ],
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
      "options": [
        "Only new mobile games",
        "Only static sites",
        "Legacy and enterprise application integration",
        "Only analytics dashboards"
      ],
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
      "options": [
        "Start a Kafka broker",
        "Define a listener on the app",
        "Connect to the queue manager and open the queue",
        "Create a consumer group"
      ],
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
      "options": [
        "It deletes duplicates",
        "It stops the queue manager",
        "It encrypts the message",
        "The message isn't lost; it returns to the queue"
      ],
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
      "options": [
        "A message was got",
        "A message was put on the queue",
        "The queue was deleted",
        "The channel stopped"
      ],
      "correct": 1,
      "explanation": "Depth rises on put."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Creating and viewing a queue",
      "question": "CURDEPTH keeps growing on ORDER.QUEUE all morning. What does that suggest?",
      "options": [
        "The consumer is very fast",
        "The producer stopped",
        "Messages are arriving faster than they're consumed, or the consumer is down",
        "Everything is healthy"
      ],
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
      "options": [
        "Your queue name",
        "Your password",
        "Your message text",
        "Your actual queue manager name"
      ],
      "correct": 3,
      "explanation": "QM name."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Sending and receiving with the sample programs",
      "question": "Why are amqsput and amqsget handy before application code exists?",
      "options": [
        "They compile the application",
        "They create Kafka topics",
        "They let you test that the queue works",
        "They configure TLS"
      ],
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
      "options": [
        "The IBM MQ sample applications",
        "Active Directory",
        "A Kafka broker",
        "The MSMQ feature"
      ],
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
      "options": [
        "Queue depth (and authorization)",
        "Channel status",
        "Certificates",
        "Kafka offsets"
      ],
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
      "options": [
        "The listener only",
        "The transmission queue only",
        "Active Directory",
        "The consuming application and queue status"
      ],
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
      "options": [
        "The queue manager's name",
        "The reason code in the MQ dead-letter header",
        "The listener port",
        "The CURDEPTH of the DLQ"
      ],
      "correct": 1,
      "explanation": "Reason code."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "IBM MQ troubleshooting",
      "question": "Client connections fail after a certificate was renewed. What do you check?",
      "options": [
        "Queue depth",
        "The DLQ only",
        "The listener, connection settings and certificates (TLS)",
        "Payload format"
      ],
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
      "options": [
        "Create a Kafka topic",
        "Open the MQ command environment",
        "Delete the DLQ",
        "Install MSMQ"
      ],
      "correct": 1,
      "explanation": "Exercise 2."
    },
    {
      "topic": "ibm-mq-administration-and-troubleshooting",
      "section": "Lab commands",
      "question": "In the lab, which text do you send with amqsput?",
      "options": [
        "Order 1001 created successfully",
        "ORDER_CREATED",
        "Hello",
        "Test message 1"
      ],
      "correct": 0,
      "explanation": "Lab text."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "What is MSMQ?",
      "question": "A legacy Windows order app sends messages to a Windows service through MSMQ. What kind of technology is MSMQ?",
      "options": [
        "An event-streaming platform",
        "Microsoft's Windows message queuing technology",
        "A mainframe database",
        "A web server"
      ],
      "correct": 1,
      "explanation": "MSMQ."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "What is MSMQ?",
      "question": "When is MSMQ most relevant today according to the course?",
      "options": [
        "For every new cloud system",
        "For mobile games",
        "For Linux-only stacks",
        "When supporting older or existing Windows applications"
      ],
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
      "options": [
        "MSMQ migrates itself",
        "You can explain what the MSMQ-based parts do before migrating",
        "MSMQ isn't on Windows",
        "It doesn't matter"
      ],
      "correct": 1,
      "explanation": "Migration."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Why should you know this?",
      "question": "Should a team recommend MSMQ by default for a new architecture?",
      "options": [
        "Yes, always",
        "Yes, for streaming",
        "No; it's mainly for supporting existing Windows systems",
        "Only for Kafka"
      ],
      "correct": 2,
      "explanation": "Course guidance."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ architecture",
      "question": "Which component is a Windows service in MSMQ's architecture?",
      "options": [
        "The consumer group",
        "The partition",
        "The Message Queuing service",
        "The listener"
      ],
      "correct": 2,
      "explanation": "Service."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ architecture",
      "question": "Which MSMQ component handles committing or rolling back?",
      "options": [
        "Message storage only",
        "The sending app only",
        "Transaction and acknowledgement mechanisms",
        "Active Directory"
      ],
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
      "options": [
        "Yes, identical",
        "Private means transactional",
        "Public means non-transactional",
        "No; one is about Active Directory registration, the other about transactions"
      ],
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
      "options": [
        "The Kafka broker",
        "The IBM MQ listener",
        "That MSMQ and the PowerShell MSMQ module are installed",
        "The JSON schema"
      ],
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
      "options": [
        "Sends a message",
        "Creates the queue at that path",
        "Reads a message",
        "Deletes the queue"
      ],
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
      "options": [
        "To avoid creating a queue that already exists",
        "To read messages",
        "To start the service",
        "To encrypt the queue"
      ],
      "correct": 0,
      "explanation": "Safe create."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Receiving a message in .NET",
      "question": "Why set queue.Formatter before receiving?",
      "options": [
        "So the code knows how to read the body type",
        "To send messages faster",
        "To create the queue",
        "To delete old messages"
      ],
      "correct": 0,
      "explanation": "Formatter."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Receiving a message in .NET",
      "question": "Which formatter reads a string body in the course example?",
      "options": [
        "XmlMessageFormatter with System.String",
        "JsonFormatter",
        "No formatter",
        "CsvFormatter"
      ],
      "correct": 0,
      "explanation": "XmlMessageFormatter."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Receiving a message in .NET",
      "question": "After queue.Receive() returns a message, is it still on the queue?",
      "options": [
        "Yes, always",
        "Only for private queues",
        "No, Receive takes it off the queue",
        "Only for public queues"
      ],
      "correct": 2,
      "explanation": "Removed."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "Receiving a message in .NET",
      "question": "Production MSMQ receivers should add which settings the basic example skips?",
      "options": [
        "Nothing",
        "Error handling, security, transaction handling and timeouts",
        "Only colours",
        "Kafka offsets"
      ],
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
      "options": [
        "A Kafka topic",
        "The MSMQ feature or the queue itself",
        "An IBM MQ channel",
        "A consumer group"
      ],
      "correct": 1,
      "explanation": "Not installed."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ troubleshooting",
      "question": "Messages pile up in an MSMQ queue. What's the usual cause?",
      "options": [
        "The path is too short",
        "The consumer application isn't running",
        "Active Directory is slow",
        "JSON is used"
      ],
      "correct": 1,
      "explanation": "Consumer down."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ troubleshooting",
      "question": "A service account gets 'access denied' on an MSMQ queue. What do you fix?",
      "options": [
        "The Kafka offsets",
        "The channel status",
        "The partition count",
        "The queue's security permissions"
      ],
      "correct": 3,
      "explanation": "Permissions."
    },
    {
      "topic": "microsoft-message-queuing-msmq",
      "section": "MSMQ troubleshooting",
      "question": "MSMQ messages to a remote server never arrive. What do you investigate?",
      "options": [
        "Consumer group rebalancing",
        "Kafka retention",
        "IBM MQ listener",
        "Routing, destination and connectivity"
      ],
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
    }
  ]
};
