import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "ibm-mq-architecture-and-queues",
  "idPrefix": "msg.mqarch",
  "questions": [
    {
      "section": "What is IBM MQ?",
      "question": "What is IBM MQ?",
      "options": ["A Windows-only shared file system", "An event log used only for analytics", "Enterprise messaging for reliable exchange", "A relational database with queue tables"],
      "correct": 2,
      "explanation": "Definition."
    },
    {
      "section": "What is IBM MQ?",
      "question": "Which industries commonly use IBM MQ?",
      "options": ["Mostly gaming and esports companies", "Mostly social media and ad platforms", "Mostly video and music streaming", "Banking, insurance, payments, government"],
      "correct": 3,
      "explanation": "Common users."
    },
    {
      "section": "What is IBM MQ?",
      "question": "What does IBM MQ separate?",
      "options": ["Code from its tests", "Frontend from its CSS", "Senders from receivers", "Users from passwords"],
      "correct": 2,
      "explanation": "Decoupling."
    },
    {
      "section": "What is IBM MQ?",
      "question": "IBM MQ is often used to communicate with which kind of systems?",
      "options": ["Brand-new mobile games", "Spreadsheets on desktops", "Office printers", "Legacy and enterprise systems"],
      "correct": 3,
      "explanation": "Legacy integration."
    },
    {
      "section": "IBM MQ architecture",
      "question": "Which component manages queues in IBM MQ?",
      "options": [
        "Kafka broker",
        "Queue Manager",
        "Consumer Group",
        "Windows Registry"
      ],
      "correct": 1,
      "explanation": "Course quiz answer."
    },
    {
      "section": "IBM MQ architecture",
      "question": "What is the central component of IBM MQ?",
      "options": [
        "The listener",
        "The queue manager",
        "The payload",
        "The sample program"
      ],
      "correct": 1,
      "explanation": "Central component."
    },
    {
      "section": "IBM MQ architecture",
      "question": "What does an application normally connect to before using IBM MQ messaging?",
      "options": [
        "A Kafka partition",
        "Active Directory",
        "A queue manager",
        "A consumer group"
      ],
      "correct": 2,
      "explanation": "Connect first."
    },
    {
      "section": "IBM MQ architecture",
      "question": "Which component stores messages on a queue manager?",
      "options": [
        "Channel",
        "Local queue",
        "Listener",
        "Remote queue definition"
      ],
      "correct": 1,
      "explanation": "Local queue."
    },
    {
      "section": "IBM MQ architecture",
      "question": "Which component is the communication link between queue managers?",
      "options": [
        "Channel",
        "Local queue",
        "Payload",
        "Dead-letter queue"
      ],
      "correct": 0,
      "explanation": "Channel."
    },
    {
      "section": "IBM MQ architecture",
      "question": "Which component listens for incoming network connections?",
      "options": [
        "Transmission queue",
        "Message Channel Agent",
        "Listener",
        "Local queue"
      ],
      "correct": 2,
      "explanation": "Listener."
    },
    {
      "section": "IBM MQ architecture",
      "question": "Which component transfers messages between queue managers?",
      "options": [
        "Listener",
        "Message Channel Agent (MCA)",
        "Local queue",
        "Queue manager alias"
      ],
      "correct": 1,
      "explanation": "MCA."
    },
    {
      "section": "IBM MQ architecture",
      "question": "Which IBM MQ object holds messages awaiting transmission to another queue manager?",
      "options": [
        "Private queue",
        "Kafka topic",
        "Transmission queue",
        "Consumer group"
      ],
      "correct": 2,
      "explanation": "Course quiz answer."
    },
    {
      "section": "IBM MQ architecture",
      "question": "Which component stores messages that cannot be delivered normally?",
      "options": [
        "Transmission queue",
        "Dead-letter queue",
        "Listener",
        "Channel"
      ],
      "correct": 1,
      "explanation": "DLQ."
    },
    {
      "section": "IBM MQ architecture",
      "question": "Which component represents a destination queue on another queue manager?",
      "options": [
        "Remote queue definition",
        "Local queue",
        "Listener",
        "Dead-letter queue"
      ],
      "correct": 0,
      "explanation": "Remote definition."
    },
    {
      "section": "IBM MQ architecture",
      "question": "Does a queue in IBM MQ exist on its own, outside any queue manager?",
      "options": ["Yes — queues are standalone", "No — it belongs to a queue manager", "Only remote queues can", "Only on Windows hosts"],
      "correct": 1,
      "explanation": "Belongs to a QM."
    },
    {
      "section": "IBM MQ architecture",
      "question": "Is a remote queue definition itself the destination message store?",
      "options": [
        "Yes",
        "Only for persistent messages",
        "No",
        "Only on mainframes"
      ],
      "correct": 2,
      "explanation": "It's routing info."
    },
    {
      "section": "Types of IBM MQ queues",
      "question": "Which queue is physically managed by the queue manager and holds messages for applications?",
      "options": [
        "Remote queue definition",
        "Kafka partition",
        "Local queue",
        "MSMQ private queue"
      ],
      "correct": 2,
      "explanation": "Local queue."
    },
    {
      "section": "Types of IBM MQ queues",
      "question": "Can applications both put messages on and get messages from a local queue?",
      "options": ["Yes, subject to permissions", "Only put, never get", "Only get, never put", "Neither put nor get"],
      "correct": 0,
      "explanation": "Put and get."
    },
    {
      "section": "Types of IBM MQ queues",
      "question": "What does a remote queue definition provide?",
      "options": ["Routing to a queue on another manager", "Storage for the remote messages", "A network listener for the channel", "A consumer group for the queue"],
      "correct": 0,
      "explanation": "Routing info."
    },
    {
      "section": "Types of IBM MQ queues",
      "question": "What kind of queue is a transmission queue?",
      "options": [
        "A remote queue definition",
        "A Kafka topic",
        "An MSMQ public queue",
        "A special local queue"
      ],
      "correct": 3,
      "explanation": "Special local queue."
    },
    {
      "section": "Types of IBM MQ queues",
      "question": "What sits on the transmission queue?",
      "options": ["Messages that failed permanently", "Consumer passwords for the channel", "Channel definitions and their status", "Messages waiting to go to another manager"],
      "correct": 3,
      "explanation": "Awaiting transmission."
    },
    {
      "section": "Types of IBM MQ queues",
      "question": "Where do messages go that cannot reach their intended destination?",
      "options": [
        "The transmission queue forever",
        "The listener",
        "Back to the producer's disk",
        "The dead-letter queue"
      ],
      "correct": 3,
      "explanation": "DLQ."
    },
    {
      "section": "Types of IBM MQ queues",
      "question": "How many IBM MQ queue types does this lesson cover?",
      "options": ["Two: local and remote queues only", "Seven, one per MQ object type", "Four: local, remote, transmission, DLQ", "Three: local, alias and model queues"],
      "correct": 2,
      "explanation": "Four types."
    },
    {
      "section": "Types of IBM MQ queues",
      "question": "A message has been sitting on the transmission queue for hours. What does that suggest?",
      "options": ["It was delivered and is just a copy", "It isn't being sent — often a stopped channel", "The consumer is processing it very quickly", "It's been marked as a dead letter by MQ"],
      "correct": 1,
      "explanation": "Stuck transmission."
    },
    {
      "section": "Types of IBM MQ queues",
      "question": "An app puts a message to ORDERS.REMOTE, a remote queue definition. Where is the message actually stored while it waits to leave?",
      "options": [
        "On ORDERS.REMOTE itself",
        "In the listener",
        "On the transmission queue",
        "In the dead-letter queue"
      ],
      "correct": 2,
      "explanation": "Remote definitions don't store."
    },
    {
      "section": "Types of IBM MQ queues",
      "question": "Which queue type would a payment consumer on the same queue manager read from?",
      "options": [
        "A remote queue definition",
        "A transmission queue",
        "A listener",
        "A local queue"
      ],
      "correct": 3,
      "explanation": "Apps get from local queues."
    },
    {
      "section": "Understanding IBM MQ channels",
      "question": "What do channels let messages do?",
      "options": [
        "Skip the queue manager",
        "Become Kafka events",
        "Move between queue managers",
        "Be deleted faster"
      ],
      "correct": 2,
      "explanation": "Channels."
    },
    {
      "section": "Understanding IBM MQ channels",
      "question": "In a sender/receiver arrangement, what does the sender channel do?",
      "options": [
        "Sends messages",
        "Receives messages",
        "Stores messages permanently",
        "Listens for connections"
      ],
      "correct": 0,
      "explanation": "Sender."
    },
    {
      "section": "Understanding IBM MQ channels",
      "question": "In a sender/receiver arrangement, what does the receiver channel do?",
      "options": [
        "Sends messages",
        "Receives messages",
        "Deletes messages",
        "Creates queues"
      ],
      "correct": 1,
      "explanation": "Receiver."
    },
    {
      "section": "Understanding IBM MQ channels",
      "question": "Who performs the actual transfer of messages across a channel?",
      "options": [
        "The listener alone",
        "The consumer",
        "The producer",
        "Message Channel Agents"
      ],
      "correct": 3,
      "explanation": "MCAs."
    },
    {
      "section": "Understanding IBM MQ channels",
      "question": "What accepts incoming network connections on the receiving side?",
      "options": [
        "The transmission queue",
        "A listener",
        "The dead-letter queue",
        "The sender channel"
      ],
      "correct": 1,
      "explanation": "Listener."
    },
    {
      "section": "Understanding IBM MQ channels",
      "question": "Remote messages stop arriving. Which object is a likely cause?",
      "options": [
        "A full local queue on the sender",
        "A renamed payload field",
        "A new consumer",
        "A stopped channel"
      ],
      "correct": 3,
      "explanation": "Channel stopped."
    },
    {
      "section": "Understanding IBM MQ channels",
      "question": "A channel can't connect because nothing is accepting connections on the target. What's missing?",
      "options": [
        "A dead-letter queue",
        "A payload",
        "A consumer group",
        "A running listener"
      ],
      "correct": 3,
      "explanation": "Listener."
    },
    {
      "section": "How a message reaches another queue manager",
      "question": "What does the application put a message to when the real queue lives on another queue manager?",
      "options": [
        "The listener",
        "The receiver channel",
        "The other queue manager's disk",
        "A remote queue definition"
      ],
      "correct": 3,
      "explanation": "Step 1."
    },
    {
      "section": "How a message reaches another queue manager",
      "question": "After the put to a remote queue definition, where does the queue manager place the message?",
      "options": [
        "In the dead-letter queue",
        "Directly on the remote local queue",
        "In the listener",
        "On the transmission queue"
      ],
      "correct": 3,
      "explanation": "Step 2."
    },
    {
      "section": "How a message reaches another queue manager",
      "question": "What takes the message across the network?",
      "options": ["The consuming application", "The local queue itself", "The sender channel's MCA", "The sending application"],
      "correct": 2,
      "explanation": "Step 3."
    },
    {
      "section": "How a message reaches another queue manager",
      "question": "On the receiving side, what accepts the incoming connection?",
      "options": ["The listener and receiver channel", "The local transmission queue", "The sending application itself", "The remote dead-letter queue"],
      "correct": 0,
      "explanation": "Step 4."
    },
    {
      "section": "How a message reaches another queue manager",
      "question": "Where does the message finally arrive?",
      "options": ["On the transmission queue", "On the real local queue over there", "On the remote queue definition", "Inside the listener"],
      "correct": 1,
      "explanation": "Step 5."
    },
    {
      "section": "How a message reaches another queue manager",
      "question": "Put in order: transmission queue, remote queue definition, local queue on target, channel.",
      "options": [
        "Remote queue definition, transmission queue, channel, local queue on target",
        "Local queue, channel, remote definition, transmission queue",
        "Channel, local queue, transmission queue, remote definition",
        "Transmission queue, local queue, remote definition, channel"
      ],
      "correct": 0,
      "explanation": "Full route."
    },
    {
      "section": "How a message reaches another queue manager",
      "question": "If the target queue on the other queue manager doesn't exist, where might the message end up?",
      "options": [
        "The listener",
        "The sender's local queue forever",
        "A Kafka topic",
        "The dead-letter queue"
      ],
      "correct": 3,
      "explanation": "Undeliverable."
    },
    {
      "section": "Why should you know this?",
      "question": "Why do support teams spend time with IBM MQ queues and channels?",
      "options": ["Many banks and payment firms rely on it", "It's mostly used for school projects", "It has very few objects to manage", "It runs itself and never fails"],
      "correct": 0,
      "explanation": "Relevance."
    },
    {
      "section": "Why should you know this?",
      "question": "A payment system on one server sends to a settlement system on another. What connects them in IBM MQ?",
      "options": ["Queue managers linked by channels", "A shared database table polled by both", "Email messages between the systems", "A file share both servers can reach"],
      "correct": 0,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "Knowing about transmission queues and channels helps most when:",
      "options": ["Choosing colours for dashboards", "Writing CSS for the console", "A message never reaches a remote system", "Naming the servers consistently"],
      "correct": 2,
      "explanation": "Use case 2."
    },
    {
      "section": "IBM MQ architecture",
      "question": "What is the difference between a channel and an MCA?",
      "options": ["They're the same thing", "The channel is the link; MCAs move messages", "MCAs store messages; channels listen", "Channels are a kind of consumer"],
      "correct": 1,
      "explanation": "Roles."
    },
    {
      "section": "IBM MQ architecture",
      "question": "An application wants to use IBM MQ. What's the correct order?",
      "options": [
        "Connect to the queue manager, then use its queues",
        "Use queues, then install a queue manager",
        "Connect to a channel directly",
        "Write to the listener"
      ],
      "correct": 0,
      "explanation": "Connect first."
    },
    {
      "section": "Types of IBM MQ queues",
      "question": "Which queue type is closest to MSMQ's or any simple 'store messages here' queue?",
      "options": [
        "Remote queue definition",
        "Transmission queue",
        "Local queue",
        "Listener"
      ],
      "correct": 2,
      "explanation": "Stores messages."
    },
    {
      "section": "IBM MQ architecture",
      "question": "Which two components work on the network side of cross-queue-manager messaging?",
      "options": [
        "Local queues and payloads",
        "Channels (with MCAs) and listeners",
        "Dead-letter queues and producers",
        "Consumers and headers"
      ],
      "correct": 1,
      "explanation": "Network side."
    },
    {
      "section": "Types of IBM MQ queues",
      "question": "Why does IBM MQ have a dedicated dead-letter queue?",
      "options": ["To keep undeliverable messages for investigation", "To speed up delivery of urgent messages", "To store channel passwords securely", "To replace local queues on the manager"],
      "correct": 0,
      "explanation": "Keep for investigation."
    },
    {
      "section": "Understanding IBM MQ channels",
      "question": "Which side of a sender/receiver pair needs a listener running?",
      "options": [
        "The receiving queue manager",
        "The sending application",
        "Neither",
        "The dead-letter queue"
      ],
      "correct": 0,
      "explanation": "Accepts connections."
    },
    {
      "section": "IBM MQ architecture",
      "question": "Is a Kafka broker part of IBM MQ's architecture?",
      "options": [
        "Yes, it's the queue manager",
        "Yes, it replaces channels",
        "Only in clusters",
        "No"
      ],
      "correct": 3,
      "explanation": "Different technology."
    }
  ]
};
