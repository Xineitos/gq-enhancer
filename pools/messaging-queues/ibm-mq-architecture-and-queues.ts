import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "ibm-mq-architecture-and-queues",
  "idPrefix": "msg.mqarch",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"What carries PAY-501 from server A to server B?","options":["The payment system writing to server B's disk","The settlement system reading QM_PAY's queue","The channel linking the two queue managers","A listener running on the payment server A"],"correct":2,"explanation":"Use case 1: a payment system sends to a settlement system on another server through queue managers connected by channels.","code":"Server A  payment system,     queue manager QM_PAY\nServer B  settlement system,  queue manager QM_SET\nQM_PAY to QM_SET:  channel PAY.TO.SET\nThe payment system puts message PAY-501 for settlement\nThe settlement system reads only from QM_SET"},
    {"section":"Why should you know this?","question":"Where is PAY-777, and why has it not arrived?","options":["On QM_SET.XMIT, since the channel is stopped","On SETTLE.IN, waiting for the consumer to read it","Stored inside the SETTLE.REMOTE definition","On QM_SET's DLQ, since its target was missing"],"correct":0,"explanation":"The message waits on the transmission queue until the channel sends it; with the channel stopped it cannot reach SETTLE.IN.","code":"Ticket: PAY-777 never reached settlement on QM_SET\n  QM_PAY  remote queue definition SETTLE.REMOTE   defined\n  QM_PAY  transmission queue QM_SET.XMIT          depth 1 (PAY-777)\n  QM_PAY  sender channel PAY.TO.SET               stopped\n  QM_SET  local queue SETTLE.IN                   depth 0"},
    {"section":"Why should you know this?","question":"Why did PAY-812 land in this queue?","options":["It could not reach its intended destination","It was waiting to be sent to QM_SET","Its channel was stopped before it left","It was already processed by settlement"],"correct":0,"explanation":"Use case 3: the dead-letter queue stores messages that cannot be delivered to their intended destination, here a queue name that doesn't exist.","code":"QM_SET.DLQ contents\n  message   PAY-812\n  target    SETTLE.INN on QM_SET\n  reason    no queue named SETTLE.INN exists on QM_SET\n  arrived   via channel PAY.TO.SET"},
    {"section":"Why should you know this?","question":"According to the lesson, what is IBM MQ in many banks, insurers and payment processors?","options":["A backup store for old files","A reporting database for audits","The backbone of their messaging","A web front end for customers"],"correct":2,"explanation":"IBM MQ is the backbone of messaging in many banks, insurers and payment processors."},
    {"section":"Why should you know this?","question":"In use case 2, a message never arrives at a remote system. Which objects tell you where to look?","options":["Transmission queues and channels","Local queues and consumer apps","Listeners and message payloads","Dead-letter queues and producers"],"correct":0,"explanation":"Use case 2: knowing about transmission queues and channels tells you exactly where to look when a message never arrives remotely."},
    {"section":"Why should you know this?","question":"Which of these is NOT one of the lesson's three IBM MQ use cases?","options":["Payment to settlement via channels","A message never reaching a remote system","A message landing in the dead-letter queue","Tuning the partitions of a Kafka topic"],"correct":3,"explanation":"The three use cases are payment-to-settlement via channels, a message not arriving remotely, and a message in the dead-letter queue."},
    {"section":"Why should you know this?","question":"Which checklist items does use case 2's knowledge of transmission queues and channels cover?","options":["1 and 2","3 and 4","1 and 4","2 and 3"],"correct":0,"explanation":"Use case 2 is about transmission queues and channels: item 1 checks the transmission queue and item 2 the channel.","code":"Support checklist: settlement message is missing\n  1  is it still on the sender side's transmission queue?\n  2  is the channel between the queue managers running?\n  3  is it on the receiving queue manager's DLQ?\n  4  is the receiving app reading its local queue?"},
    {"section":"What is IBM MQ?","question":"Which is NOT on the lesson's list of common IBM MQ uses?","options":["Payment processing","Government systems","Video streaming","Legacy applications"],"correct":2,"explanation":"IBM MQ is used in banking, insurance, payment processing, government systems, enterprise integration and legacy communication."},
    {"section":"What is IBM MQ?","question":"What does IBM MQ provide in the \"after\" design, per the lesson?","options":["A faster database for the ledger app","Separation of sender from receiver","One shared code base for both apps","Direct calls between the two apps"],"correct":1,"explanation":"IBM MQ provides messaging services that separate sending applications from receiving applications.","code":"Before IBM MQ\n  billing app calls the ledger app directly\n  ledger is down: billing cannot send anything\nAfter IBM MQ\n  billing app puts messages to a queue manager\n  ledger app gets them whenever it is running"},
    {"section":"What is IBM MQ?","question":"Which statement about IBM MQ is false?","options":["It lets applications exchange information reliably","It separates senders from receiving applications","It is used for enterprise application integration","It requires applications to call each other directly"],"correct":3,"explanation":"IBM MQ separates sending applications from receiving applications, so they don't call each other directly."},
    {"section":"What is IBM MQ?","question":"Which listed IBM MQ use does the first line of this plan show?","options":["Payment processing between card firms","Communication with legacy applications","Government systems for tax reporting","Video and music streaming to users"],"correct":1,"explanation":"Communication with legacy applications, such as a 1980s mainframe, is one of the lesson's listed uses of IBM MQ.","code":"Bank integration plan, all through IBM MQ\n  core banking on a 1980s mainframe   to  card payments\n  card payments service               to  settlement\n  insurance claims system             to  finance ledger\n  government reporting gateway        to  tax office"},
    {"section":"What is IBM MQ?","question":"Per the lesson, IBM MQ's messaging services separate what from what?","options":["Sending apps from receiving apps","Queue managers from their channels","Message headers from message payloads","Producers from the message broker"],"correct":0,"explanation":"IBM MQ provides messaging services that separate sending applications from receiving applications."},
    {"section":"IBM MQ architecture","question":"Which two components fill the two ??? rows, per the lesson?","options":["A listener, then a local queue","A transmission queue, then a DLQ","A channel, then a Message Channel Agent","A remote definition, then a listener"],"correct":2,"explanation":"A channel is the communication link between queue managers, and a Message Channel Agent (MCA) transfers messages between them.","code":"Server A  QM_PAY  payment system puts messages\nServer B  QM_SET  settlement system gets messages\nLink      ???     the communication link between QM_PAY and QM_SET\nMover     ???     transfers the messages between the two\nBoth servers are on the same network"},
    {"section":"IBM MQ architecture","question":"What does this sequence show?","options":["Both apps use the queue manager, not each other","ORDERS-UI calls ORDERS-BATCH directly","ORD.IN exists outside any queue manager","Only ORDERS-UI must connect to QM_ORD"],"correct":0,"explanation":"An application normally connects to a queue manager before using messaging services, and a queue belongs to a queue manager.","code":"App ORDERS-UI\n  step 1  connect to queue manager QM_ORD\n  step 2  put a message on local queue ORD.IN\nApp ORDERS-BATCH\n  step 1  connect to queue manager QM_ORD\n  step 2  get the message from ORD.IN"},
    {"section":"IBM MQ architecture","question":"Which component types are rows 1 to 4, in order?","options":["Local queue, transmission queue, remote definition, channel","Local queue, remote definition, transmission queue, listener","Remote definition, local queue, transmission queue, listener","Local queue, remote definition, transmission queue, MCA"],"correct":1,"explanation":"A local queue stores messages, a remote queue definition represents a queue elsewhere, a transmission queue holds messages to send, and a listener listens for connections.","code":"Objects on QM_PAY\n  1  PAY.IN          stores messages on QM_PAY\n  2  SETTLE.REMOTE   points to SETTLE.IN on QM_SET\n  3  QM_SET.XMIT     holds messages waiting to go to QM_SET\n  4  LSN.PAY         waits for incoming network connections"},
    {"section":"IBM MQ architecture","question":"A colleague says \"messages for QM_SET are stored on the remote queue definition\". What is wrong?","options":["Nothing, that is where they are stored","A remote definition doesn't store messages","Remote definitions only exist on QM_SET","The listener is what stores those messages"],"correct":1,"explanation":"A remote queue definition represents a destination queue on another queue manager; it is not itself where messages are stored."},
    {"section":"IBM MQ architecture","question":"According to the lesson, what does the queue manager manage?","options":["Only incoming network connections","One queue and nothing besides it","The applications' source code","Queues and messaging resources"],"correct":3,"explanation":"The queue manager is the central component of IBM MQ and manages queues and messaging resources."},
    {"section":"IBM MQ architecture","question":"Which row's description is wrong?","options":["Row 2","Row 4","Row 5","Row 3"],"correct":3,"explanation":"The communication link between queue managers is a channel; a transmission queue holds messages waiting to be sent.","code":"1  Queue manager        manages queues and messaging resources\n2  Local queue          stores messages on a queue manager\n3  Transmission queue   the communication link between QMs\n4  Listener             listens for incoming network connections\n5  MCA                  transfers messages between queue managers"},
    {"section":"IBM MQ architecture","question":"What is missing from this application's design?","options":["A listener inside the application","An MCA running inside the application","Connecting to a queue manager first","A dead-letter queue inside the app"],"correct":2,"explanation":"An application normally connects to a queue manager before it can use any messaging services, and PAY.IN belongs to a queue manager.","code":"Design notes for app PAY-WEB\n  1  build the payment message\n  2  put it to the queue PAY.IN\n  3  log \"payment sent\"\n  (no connection to any queue manager is made)"},
    {"section":"IBM MQ architecture","question":"Which statement about IBM MQ's components is false?","options":["A queue belongs to a queue manager","An MCA transfers messages between queue managers","A listener listens for incoming network connections","A channel stores messages waiting to be sent"],"correct":3,"explanation":"Messages waiting to be sent sit on a transmission queue; a channel is the communication link between queue managers."},
    {"section":"Types of IBM MQ queues","question":"A payment consumer on QM_PAY wants to get incoming payments. Which object does it read?","options":["PAY.IN","SETTLE.REMOTE","QM_SET.XMIT","PAY.DLQ"],"correct":0,"explanation":"A local queue is physically managed by the queue manager; applications put messages onto it and get messages from it.","code":"Objects on QM_PAY\n  PAY.IN          local queue\n  SETTLE.REMOTE   remote queue definition, for SETTLE.IN on QM_SET\n  QM_SET.XMIT     transmission queue to QM_SET\n  PAY.DLQ         DLQ for undeliverable messages"},
    {"section":"Types of IBM MQ queues","question":"How many messages are stored on SETTLE.REMOTE?","options":["5, waiting there for the channel","5, until SETTLE.IN reads them","0, as it only provides routing","1, the most recent message"],"correct":2,"explanation":"A remote queue definition provides routing information and does not store messages; they wait on the transmission queue.","code":"App on QM_PAY puts 5 messages to SETTLE.REMOTE\nSETTLE.REMOTE   remote queue definition for SETTLE.IN on QM_SET\nQM_SET.XMIT     transmission queue to QM_SET\nChannel PAY.TO.SET is stopped\nNothing has reached QM_SET yet"},
    {"section":"Types of IBM MQ queues","question":"Which statement about the four queue types is false?","options":["A local queue is managed by the queue manager","A DLQ holds messages that can't reach their target","A remote definition identifies a queue elsewhere","A transmission queue is a remote queue definition"],"correct":3,"explanation":"A transmission queue is a special local queue that holds messages waiting to be transmitted to another queue manager."},
    {"section":"Types of IBM MQ queues","question":"Where does M2 end up?","options":["On the DLQ of QM_SET","On SETTLE.IN, the closest name","On a transmission queue on QM_SET","Back on SETTLE.REMOTE on QM_PAY"],"correct":0,"explanation":"The dead-letter queue stores messages that cannot be delivered to their intended destinations; SETTLE.INN doesn't exist.","code":"QM_SET receives three messages from channel PAY.TO.SET\n  M1  for SETTLE.IN    (exists on QM_SET)\n  M2  for SETTLE.INN   (no such queue on QM_SET)\n  M3  for AUDIT.IN     (exists on QM_SET)\nQM_SET has a DLQ configured"},
    {"section":"Types of IBM MQ queues","question":"Which application can get messages from PAY.IN?","options":["PAY-WEB only","PAY-WEB and PAY-WORKER","PAY-WORKER only","All four applications"],"correct":2,"explanation":"Applications can put messages onto and get messages from a local queue, subject to permissions; only PAY-WORKER may get.","code":"Local queue PAY.IN on QM_PAY\n  app PAY-WEB      permission: put only\n  app PAY-WORKER   permission: get only\n  app REPORTS      permission: none\n  app AUDIT        permission: none"},
    {"section":"Types of IBM MQ queues","question":"Why does SETTLE.REMOTE show no messages?","options":["The listener deleted them after reading","The channel keeps a copy of each one","A remote definition routes, never stores","It stores only messages that expired"],"correct":2,"explanation":"A remote queue definition provides routing information and does not store the destination messages; they went via the transmission queue to QM_SET.","code":"Engineer browses QM_PAY looking for settlement messages\n  SETTLE.REMOTE   remote queue definition   messages shown: 0\n  QM_SET.XMIT     transmission queue        messages shown: 0\nChannel PAY.TO.SET running all day\nSettlement app on QM_SET reports 120 messages received today"},
    {"section":"Types of IBM MQ queues","question":"Which mapping of descriptions to queue types is right?","options":["A local, B DLQ, C transmission, D remote","A remote, B DLQ, C local, D transmission","A transmission, B local, C DLQ, D remote","A transmission, B DLQ, C local, D remote"],"correct":3,"explanation":"Transmission queues hold messages to be sent, the DLQ stores undeliverable ones, local queues are managed by the QM, and remote definitions identify queues elsewhere.","code":"A  holds messages waiting to be transmitted to another QM\nB  stores messages that cannot reach their destination\nC  physically managed by the QM; apps put and get\nD  identifies a destination queue on another QM\n(each description matches exactly one type)"},
    {"section":"Understanding IBM MQ channels","question":"Which object on QM_SET accepts the incoming network connection?","options":["Listener LSN.SET","Receiver channel PAY.TO.SET","Local queue SETTLE.IN","Transmission queue QM_SET.XMIT"],"correct":0,"explanation":"A listener accepts incoming network connections; the receiver channel receives the messages.","code":"QM_PAY (sending side)\n  sender channel PAY.TO.SET\n  transmission queue QM_SET.XMIT\nQM_SET (receiving side)\n  receiver channel PAY.TO.SET\n  listener LSN.SET\n  local queue SETTLE.IN"},
    {"section":"Understanding IBM MQ channels","question":"Which object should be started to fix this?","options":["The local queue SETTLE.IN","The listener LSN.SET on QM_SET","QM_PAY's transmission queue","The remote queue definition"],"correct":1,"explanation":"A listener accepts incoming network connections; with it stopped, the sender channel cannot connect.","code":"QM_PAY  sender channel PAY.TO.SET     retrying, connection refused\nQM_SET  receiver channel PAY.TO.SET   defined\nQM_SET  listener LSN.SET              stopped\nQM_SET  local queue SETTLE.IN         depth 0\nQM_PAY  transmission queue QM_SET.XMIT  depth 12"},
    {"section":"Understanding IBM MQ channels","question":"According to the lesson, what do channels let messages move between?","options":["Applications and their databases","Producers and payloads","Listeners and DLQs","Queue managers"],"correct":3,"explanation":"Channels let messages move between queue managers."},
    {"section":"Understanding IBM MQ channels","question":"Which statement about a sender/receiver arrangement is false?","options":["Message Channel Agents perform the transfer","A listener accepts incoming network connections","The sender channel receives the incoming messages","The receiver channel receives the messages"],"correct":2,"explanation":"The sender channel sends messages and the receiver channel receives them."},
    {"section":"Understanding IBM MQ channels","question":"Which objects fill the four ? cells, top to bottom?","options":["Sender channel, receiver channel, listener, MCA","Receiver channel, sender channel, MCA, listener","Sender channel, receiver channel, MCA, listener","Sender channel, listener, MCA, receiver channel"],"correct":2,"explanation":"The sender channel sends, the receiver channel receives, Message Channel Agents perform the transfer and a listener accepts connections.","code":"role in a sender/receiver arrangement    object\nsends messages                           ?\nreceives messages                        ?\nperforms the transfer                    ?\naccepts incoming network connections     ?"},
    {"section":"Understanding IBM MQ channels","question":"What happened to the waiting messages after 09:21?","options":["The listener on QM_PAY deleted them","The MCA moved them across to QM_SET","They were all moved to the DLQ","They stayed on the remote definition"],"correct":1,"explanation":"Once the channel runs again, its Message Channel Agent transfers the messages from the transmission queue to the other queue manager.","code":"QM_SET.XMIT depth on QM_PAY (channel PAY.TO.SET)\n  09:00   0    channel running\n  09:10   40   channel stopped at 09:05\n  09:20   95   channel still stopped\n  09:25   0    channel restarted at 09:21"},
    {"section":"Understanding IBM MQ channels","question":"Why does the receiving side of a sender/receiver pair need a listener?","options":["The listener stores the received messages","Something must accept the network connection","The listener sends acknowledgements back","It replaces the need for a receiver channel"],"correct":1,"explanation":"A listener accepts incoming network connections; without one the sender channel has nothing to connect to."},
    {"section":"How a message reaches another queue manager","question":"Which order matches the lesson's journey?","options":["c, a, d, e, b","c, d, a, e, b","d, c, a, e, b","c, d, e, a, b"],"correct":1,"explanation":"Put to a remote queue definition, placed on the transmission queue, the MCA takes it across, the listener and receiver channel take it in, it arrives on the local queue.","code":"a  the sender channel's MCA takes it across the network\nb  it arrives on the real local queue there\nc  an application puts it to a remote queue definition\nd  the queue manager places it on the transmission queue\ne  the listener and receiver channel take it in"},
    {"section":"How a message reaches another queue manager","question":"Every step so far is ok. Where should PAY-990 be now?","options":["On QM_SET.XMIT on QM_PAY","In SETTLE.REMOTE on QM_PAY","On the local queue SETTLE.IN on QM_SET","In the listener's memory on QM_SET"],"correct":2,"explanation":"After the listener and receiver channel take it in, the message arrives on the real local queue on the other queue manager.","code":"PAY-990 trace (SETTLE.IN exists on QM_SET)\n  put to SETTLE.REMOTE on QM_PAY            ok\n  placed on QM_SET.XMIT on QM_PAY           ok\n  sender channel MCA sent it to QM_SET      ok\n  QM_SET listener and receiver channel      ok"},
    {"section":"How a message reaches another queue manager","question":"Why does the app put to a remote queue definition rather than a local queue?","options":["Remote definitions are faster than local queues","The real queue lives on another queue manager","Local queues cannot receive application messages","Remote definitions keep messages for longer"],"correct":1,"explanation":"A remote queue definition represents a destination queue on another queue manager, so the app puts to it and MQ routes the message."},
    {"section":"How a message reaches another queue manager","question":"Which of these objects are on QM_SET?","options":["SETTLE.REMOTE and SETTLE.IN","QM_SET.XMIT and LSN.SET","All five of the objects","LSN.SET and SETTLE.IN"],"correct":3,"explanation":"The remote definition, transmission queue and sender channel are on the sending side; the listener and the real local queue are on the receiving queue manager.","code":"Objects on the path from QM_PAY to QM_SET\n  remote queue definition SETTLE.REMOTE\n  transmission queue QM_SET.XMIT\n  sender channel PAY.TO.SET\n  listener LSN.SET\n  local queue SETTLE.IN"},
    {"section":"How a message reaches another queue manager","question":"Which statement about a message's journey to another queue manager is false?","options":["The app puts it to a remote queue definition","The MCA takes it across the network","It ends on the real local queue on the target","It waits on the remote definition before sending"],"correct":3,"explanation":"The queue manager places it on the transmission queue; a remote queue definition does not store messages."},
    {"section":"How a message reaches another queue manager","question":"Where are the 10 messages now?","options":["7 on SETTLE.IN, 3 on QM_SET.XMIT","10 on SETTLE.REMOTE on QM_PAY","3 on SETTLE.IN, 7 on QM_SET.XMIT","7 on the DLQ, 3 on QM_SET.XMIT"],"correct":0,"explanation":"Transferred messages arrive on the real local queue on QM_SET; the rest wait on the transmission queue until the channel runs again.","code":"App on QM_PAY puts 10 messages to SETTLE.REMOTE\nAll 10 are placed on QM_SET.XMIT\nChannel PAY.TO.SET transfers 7 of them to QM_SET\nThe channel then stops\nSETTLE.IN exists on QM_SET; nothing has read from it"},
  ] as SeedQuestion[]).map(retireAt([2,3,4,5,6,15,16,17,23,27,41,43,45,46,50])),
};
