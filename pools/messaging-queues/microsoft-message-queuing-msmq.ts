import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "microsoft-message-queuing-msmq",
  "idPrefix": "msg.msmq",
  "questions": ([
    {
      "section": "What is MSMQ?",
      "question": "What is MSMQ?",
      "options": ["Microsoft's async messaging for Windows apps", "An IBM mainframe database for messages", "A Kafka plugin for Windows servers", "A Linux file system for message storage"],
      "correct": 0,
      "explanation": "Definition."
    },
    {
      "section": "What is MSMQ?",
      "question": "What does MSMQ stand for?",
      "options": [
        "Microsoft Message Queuing",
        "Managed Server Message Queue",
        "Multi-System Message Queue",
        "Microsoft Mail Queue"
      ],
      "correct": 0,
      "explanation": "Name."
    },
    {
      "section": "What is MSMQ?",
      "question": "When is MSMQ particularly relevant?",
      "options": ["For every new cloud-native system", "Only for mobile apps", "Only on Linux servers", "Supporting existing Windows apps"],
      "correct": 3,
      "explanation": "Legacy support."
    },
    {
      "section": "What is MSMQ?",
      "question": "Does MSMQ let applications send messages and retrieve them later?",
      "options": [
        "No, it's synchronous only",
        "Only on the same thread",
        "Only for files",
        "Yes"
      ],
      "correct": 3,
      "explanation": "Asynchronous queuing."
    },
    {
      "section": "Why should you know this?",
      "question": "How should MSMQ be treated according to the course?",
      "options": ["The best choice for every new design", "Obsolete and impossible to support", "For existing Windows systems, not new designs", "A drop-in replacement for Kafka"],
      "correct": 2,
      "explanation": "Course guidance."
    },
    {
      "section": "Why should you know this?",
      "question": "A receiving app reports 'access denied' on an MSMQ queue. What do you check?",
      "options": ["The consumer group's Kafka offsets", "The IBM MQ channel status", "The JSON schema of the message", "The queue's security permissions"],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "Why should you know this?",
      "question": "Why might a team need to understand MSMQ during a server upgrade?",
      "options": ["To explain what MSMQ parts do before migrating", "MSMQ upgrades itself, so no action is needed", "It isn't used anywhere in modern estates", "To install Kafka alongside it on the server"],
      "correct": 0,
      "explanation": "Use case 3."
    },
    {
      "section": "MSMQ architecture",
      "question": "Which Windows service runs MSMQ?",
      "options": ["The Message Queuing service", "The Print Spooler service", "IIS, and nothing else", "The Windows Update service"],
      "correct": 0,
      "explanation": "Service."
    },
    {
      "section": "MSMQ architecture",
      "question": "Which of these is an MSMQ architecture component?",
      "options": ["Transactions and acknowledgements", "Consumer groups and rebalancing", "Partitions and replicas", "Offsets and retention"],
      "correct": 0,
      "explanation": "MSMQ components."
    },
    {
      "section": "MSMQ architecture",
      "question": "Which of these is NOT part of MSMQ's architecture in the course?",
      "options": [
        "The queue manager",
        "Kafka-style consumer groups",
        "Message storage",
        "Sending and receiving applications"
      ],
      "correct": 1,
      "explanation": "Not MSMQ."
    },
    {
      "section": "Types of MSMQ queues",
      "question": "What is a private MSMQ queue?",
      "options": ["A queue registered in Active Directory", "A local partition of a Kafka topic", "A channel between two IBM MQ managers", "A local queue not registered in AD"],
      "correct": 3,
      "explanation": "Course quiz answer."
    },
    {
      "section": "Types of MSMQ queues",
      "question": "What is a public MSMQ queue?",
      "options": [
        "A queue only on one machine and not in AD",
        "A queue registered in Active Directory",
        "A Kafka topic",
        "An IBM MQ transmission queue"
      ],
      "correct": 1,
      "explanation": "Public queue."
    },
    {
      "section": "Types of MSMQ queues",
      "question": "What does a transactional queue support?",
      "options": ["Replaying past events from an offset", "Consumer group membership and rebalancing", "Partitioned parallel reads by key", "Commit or roll back with a transaction"],
      "correct": 3,
      "explanation": "Transactional messaging."
    },
    {
      "section": "Types of MSMQ queues",
      "question": "What is a non-transactional queue?",
      "options": ["A queue published in Active Directory", "A queue without MSMQ transactions", "A queue that can't hold messages", "A Kafka topic with no replicas"],
      "correct": 1,
      "explanation": "No transactions."
    },
    {
      "section": "Types of MSMQ queues",
      "question": "What is the path format of a local private queue called OrderQueue?",
      "options": [
        "\\\\Public\\OrderQueue",
        "OrderQueue@QM1",
        ".\\Private$\\OrderQueue",
        "orders/partition-0"
      ],
      "correct": 2,
      "explanation": "Private path.",
      "code": ".\\Private$\\OrderQueue"
    },
    {
      "section": "Types of MSMQ queues",
      "question": "In .\\Private$\\OrderQueue, what does the leading '.' mean?",
      "options": [
        "The domain controller",
        "The local machine",
        "A remote server",
        "The root of Active Directory"
      ],
      "correct": 1,
      "explanation": "Local machine."
    },
    {
      "section": "Types of MSMQ queues",
      "question": "Which queue type would you use for a single app on one server with no Active Directory?",
      "options": [
        "A public queue",
        "A private queue",
        "A Kafka topic",
        "An IBM MQ remote definition"
      ],
      "correct": 1,
      "explanation": "Not in AD."
    },
    {
      "section": "Types of MSMQ queues",
      "question": "A payment must either be fully recorded or not at all. Which queue type helps?",
      "options": [
        "Non-transactional queue",
        "Public queue only",
        "Transactional queue",
        "Private queue only"
      ],
      "correct": 2,
      "explanation": "Commit or roll back."
    },
    {
      "section": "Types of MSMQ queues",
      "question": "Private vs public: which one depends on Active Directory?",
      "options": [
        "Public",
        "Private",
        "Both",
        "Neither"
      ],
      "correct": 0,
      "explanation": "AD registration."
    },
    {
      "section": "MSMQ message flow",
      "question": "What is the first step of MSMQ message flow?",
      "options": [
        "MSMQ routes the message",
        "The receiver processes it",
        "The application creates a message",
        "The queue is deleted"
      ],
      "correct": 2,
      "explanation": "Step 1."
    },
    {
      "section": "MSMQ message flow",
      "question": "After creating a message, what does the application do?",
      "options": ["Processes it right away", "Identifies the destination queue", "Deletes the source queue", "Creates a new topic"],
      "correct": 1,
      "explanation": "Step 2."
    },
    {
      "section": "MSMQ message flow",
      "question": "What does MSMQ do with a submitted message?",
      "options": [
        "Deletes it",
        "Replays it to all consumers",
        "Stores and routes it",
        "Converts it to Kafka"
      ],
      "correct": 2,
      "explanation": "Step 4."
    },
    {
      "section": "MSMQ message flow",
      "question": "What is the final step of MSMQ message flow?",
      "options": ["MSMQ creates the message", "The queue is deleted", "The service restarts", "The app processes it"],
      "correct": 3,
      "explanation": "Step 6."
    },
    {
      "section": "MSMQ message flow",
      "question": "Put in order: receiving app retrieves, message submitted to MSMQ, app creates message, MSMQ stores and routes.",
      "options": ["Retrieve, create, submit, route", "Create, submit, store/route, retrieve", "Submit, create, retrieve, route", "Route, retrieve, create, submit"],
      "correct": 1,
      "explanation": "Flow order."
    },
    {
      "section": "Creating an MSMQ queue using PowerShell",
      "question": "Which PowerShell command creates a private queue named OrderQueue?",
      "options": [
        "Get-MsmqQueue -Name \"OrderQueue\"",
        "DEFINE QLOCAL(OrderQueue)",
        "kafka-topics.sh --create --topic OrderQueue",
        "New-MsmqQueue -Name \"OrderQueue\""
      ],
      "correct": 3,
      "explanation": "New-MsmqQueue.",
      "code": "New-MsmqQueue -Name \"OrderQueue\""
    },
    {
      "section": "Creating an MSMQ queue using PowerShell",
      "question": "Which PowerShell command lists MSMQ queues?",
      "options": [
        "Get-MsmqQueue",
        "New-MsmqQueue",
        "Get-Service MSMQ",
        "DISPLAY QUEUE(*)"
      ],
      "correct": 0,
      "explanation": "Get-MsmqQueue."
    },
    {
      "section": "Creating an MSMQ queue using PowerShell",
      "question": "Which command retrieves only the queue called OrderQueue?",
      "options": [
        "Get-MsmqQueue *",
        "New-MsmqQueue -Name \"OrderQueue\"",
        "Get-Service OrderQueue",
        "Get-MsmqQueue -Name \"OrderQueue\""
      ],
      "correct": 3,
      "explanation": "Filter by name."
    },
    {
      "section": "Creating an MSMQ queue using PowerShell",
      "question": "Which command checks the MSMQ Windows service?",
      "options": [
        "Get-MsmqQueue",
        "DISPLAY QMGR",
        "systemctl status msmq",
        "Get-Service MSMQ"
      ],
      "correct": 3,
      "explanation": "Service check."
    },
    {
      "section": "Creating an MSMQ queue using PowerShell",
      "question": "What do the MSMQ PowerShell commands require?",
      "options": ["A running Kafka broker on the host", "IBM MQ installed alongside it", "A Linux host with PowerShell Core", "MSMQ installed plus its PS module"],
      "correct": 3,
      "explanation": "Prerequisites."
    },
    {
      "section": "Creating an MSMQ queue using PowerShell",
      "question": "Get-MsmqQueue fails with 'command not found'. Likely reason?",
      "options": ["MSMQ or its PS module isn't installed", "The queue is full and rejects calls", "The consumer is offline", "The channel has stopped"],
      "correct": 0,
      "explanation": "Module missing."
    },
    {
      "section": "Sending a message from .NET",
      "question": "Which .NET namespace does the course use for MSMQ?",
      "options": [
        "System.Net.Http",
        "System.Messaging",
        "Confluent.Kafka",
        "IBM.WMQ"
      ],
      "correct": 1,
      "explanation": "System.Messaging."
    },
    {
      "section": "Sending a message from .NET",
      "question": "What does MessageQueue.Exists(path) check?",
      "options": [
        "Whether messages are waiting",
        "Whether the service is running",
        "Whether the consumer is online",
        "Whether the queue already exists"
      ],
      "correct": 3,
      "explanation": "Existence check.",
      "code": "if (!MessageQueue.Exists(path))\n{\n    MessageQueue.Create(path);\n}"
    },
    {
      "section": "Sending a message from .NET",
      "question": "What does MessageQueue.Create(path) do?",
      "options": [
        "Creates the queue",
        "Sends a message",
        "Deletes the queue",
        "Reads a message"
      ],
      "correct": 0,
      "explanation": "Create."
    },
    {
      "section": "Sending a message from .NET",
      "question": "Which line sends a message in the course example?",
      "options": [
        "queue.Send(\"Order 1001 created\");",
        "queue.Receive(\"Order 1001 created\");",
        "MessageQueue.Create(\"Order 1001\");",
        "Console.WriteLine(\"Order 1001\");"
      ],
      "correct": 0,
      "explanation": "Send."
    },
    {
      "section": "Sending a message from .NET",
      "question": "Why does the sending example check Exists before Create?",
      "options": ["To speed up sending messages", "To encrypt the message on send", "Kafka requires the check", "To avoid recreating an existing queue"],
      "correct": 3,
      "explanation": "Safe creation."
    },
    {
      "section": "Sending a message from .NET",
      "question": "Which .NET version does the System.Messaging example target?",
      "options": [".NET 8 in a Linux container image", "A compatible Windows/.NET Framework env", ".NET Core on any operating system", ".NET Standard for cross-platform use"],
      "correct": 1,
      "explanation": "Windows/.NET Framework."
    },
    {
      "section": "Receiving a message in .NET",
      "question": "Why does the receiving example set a formatter?",
      "options": ["To delete the message once read", "To send messages faster", "So it can read the body's type", "To create the queue if missing"],
      "correct": 2,
      "explanation": "Formatter."
    },
    {
      "section": "Receiving a message in .NET",
      "question": "Which formatter does the course example use to read a string?",
      "options": ["JsonFormatter for the string body", "BinaryFormatter, which reads anything", "XmlMessageFormatter with System.String", "No formatter — it's read as raw bytes"],
      "correct": 2,
      "explanation": "XmlMessageFormatter.",
      "code": "queue.Formatter = new XmlMessageFormatter(\n    new string[] { \"System.String\" }\n);"
    },
    {
      "section": "Receiving a message in .NET",
      "question": "What does queue.Receive() do?",
      "options": [
        "Peeks without removing",
        "Takes a message off the queue",
        "Deletes the queue",
        "Sends a message"
      ],
      "correct": 1,
      "explanation": "Receive removes it."
    },
    {
      "section": "Receiving a message in .NET",
      "question": "Which line prints the received message content?",
      "options": [
        "Console.WriteLine(message.Body);",
        "Console.WriteLine(queue.Path);",
        "queue.Send(message);",
        "MessageQueue.Create(path);"
      ],
      "correct": 0,
      "explanation": "Body."
    },
    {
      "section": "Receiving a message in .NET",
      "question": "What should production MSMQ code add to the basic example?",
      "options": ["Nothing — it's ready for production", "Only coloured logging output", "Errors, security, transactions, timeouts", "A Kafka producer for mirroring"],
      "correct": 2,
      "explanation": "Course warning."
    },
    {
      "section": "Receiving a message in .NET",
      "question": "Receive() is called on an empty queue with no timeout. What risk does that create?",
      "options": ["It deletes the queue", "It returns a random message", "It can block waiting", "It sends a message"],
      "correct": 2,
      "explanation": "Why timeouts matter."
    },
    {
      "section": "MSMQ troubleshooting",
      "question": "'Cannot connect to queue' in MSMQ is usually caused by what?",
      "options": [
        "A stopped IBM MQ channel",
        "High Kafka lag",
        "An incorrect queue path",
        "An invalid JSON field"
      ],
      "correct": 2,
      "explanation": "Course table."
    },
    {
      "section": "MSMQ troubleshooting",
      "question": "'Queue not found' in MSMQ is usually caused by what?",
      "options": ["Too many consumers reading", "The listener is stopped", "MSMQ or the queue isn't installed", "A partition is full"],
      "correct": 2,
      "explanation": "Course table."
    },
    {
      "section": "MSMQ troubleshooting",
      "question": "A message isn't received in MSMQ. What's the usual cause?",
      "options": ["The queue path is too long", "Active Directory is too fast", "The payload is JSON", "The consumer app isn't running"],
      "correct": 3,
      "explanation": "Course table."
    },
    {
      "section": "MSMQ troubleshooting",
      "question": "'Access denied' in MSMQ is caused by what?",
      "options": [
        "A wrong offset",
        "A stopped channel",
        "A missing partition",
        "Queue security permissions"
      ],
      "correct": 3,
      "explanation": "Course table."
    },
    {
      "section": "MSMQ troubleshooting",
      "question": "An MSMQ message isn't delivered to a remote queue. Possible causes?",
      "options": ["Routing, destination or connectivity issues", "Too few partitions on the queue", "A consumer group rebalance in progress", "A stopped listener in IBM MQ"],
      "correct": 0,
      "explanation": "Course table."
    },
    {
      "section": "MSMQ troubleshooting",
      "question": "An MSMQ message fails during processing. Possible causes?",
      "options": ["Active Directory registration", "The queue path format", "A bad payload or app error", "The service's name"],
      "correct": 2,
      "explanation": "Course table."
    },
    {
      "section": "Practical lab: MSMQ",
      "question": "What should you verify at the end of the MSMQ lab?",
      "options": ["It's no longer on the queue after retrieval", "The queue was deleted at the end", "The message was duplicated on purpose", "Kafka received a copy of the message"],
      "correct": 0,
      "explanation": "Exercise 7."
    },
    {
      "section": "Practical lab: MSMQ",
      "question": "Which environment does the MSMQ lab need?",
      "options": ["A Linux server running Kafka and ZooKeeper", "An IBM mainframe with MQ installed and running", "Windows with MSMQ, PowerShell, .NET and queue rights", "A Mac running Docker with a Windows image only"],
      "correct": 2,
      "explanation": "Lab environment."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"What is MSMQ?","question":"Based on the lesson, which technology most likely carries the messages between App A and App B?","options":["Microsoft Message Queuing","Apache Kafka topics","IBM MQ local queues","A shared database table"],"correct":0,"explanation":"A Windows .NET app writing to a .\\Private$\\ path that a Windows service reads later is the lesson's MSMQ picture: asynchronous messaging between Windows applications.","code":"System inventory: billing estate\nApp A: .NET Framework service on Windows Server\nApp A sends invoices to .\\Private$\\InvoiceQueue\nApp B: Windows service that reads InvoiceQueue later\nApp A and App B never call each other directly"},
    {"section":"What is MSMQ?","question":"Which statement about MSMQ is false?","options":["Windows apps use it to exchange messages asynchronously","Apps send messages to queues and retrieve them later","The receiver must be running when a message is sent","It matters most when supporting existing Windows apps"],"correct":2,"explanation":"MSMQ is asynchronous: applications send to queues and retrieve messages later, so the receiver does not have to be running at send time."},
    {"section":"What is MSMQ?","question":"How does the lesson say applications exchange messages with MSMQ?","options":["Synchronously, over HTTP calls","Through shared database tables","By copying files to a share","Asynchronously, through queues"],"correct":3,"explanation":"MSMQ is a messaging technology Windows applications use to exchange messages asynchronously: they send messages to queues and retrieve them later."},
    {"section":"Why should you know this?","question":"Using the lesson's troubleshooting list, what should you check first?","options":["Whether OrderQueue is registered in Active Directory","Whether the receiver uses XmlMessageFormatter","Whether the OrderProcessor service is running","Whether the queue is non-transactional"],"correct":2,"explanation":"Messages are being written but not processed, which is \"message not received\" whose usual cause is that the consumer application is not running; private queues are never registered in AD.","code":"Support ticket 812\nSystem: legacy .NET order system\nSender: order web app writes to .\\Private$\\OrderQueue\nReader: OrderProcessor Windows service\nSymptom: orders accepted on the site but never processed\nOrderQueue: message count rising, nothing is taken off"},
    {"section":"Why should you know this?","question":"In the lesson's first use case, what reads from the legacy order system's private queue?","options":["A Windows service","A scheduled batch job","A web API controller","A PowerShell script"],"correct":0,"explanation":"Use case 1: a legacy .NET order system writes to a private queue that a Windows service reads from."},
    {"section":"MSMQ architecture","question":"Which architecture component covers committing or acknowledging messages?","options":["Message storage and the queue manager","The Message Queuing Windows service","Sending and receiving applications","Transaction and acknowledgement mechanisms"],"correct":3,"explanation":"The lesson's seventh component is the transaction and acknowledgement mechanisms; storage holds messages and the service runs MSMQ."},
    {"section":"MSMQ architecture","question":"Which architecture component does this output show is not running?","options":["Message storage","The Message Queuing service","The receiving application","The OrderQueue queue itself"],"correct":1,"explanation":"Get-Service MSMQ checks the MSMQ Windows service, the Message Queuing service, and its status here is Stopped.","code":"Get-Service MSMQ\n\nStatus   Name   DisplayName\n------   ----   -----------\nStopped  MSMQ   Message Queuing"},
    {"section":"MSMQ architecture","question":"In this setup, which architecture component is OrderProcessor.exe?","options":["A sending application","The queue manager","A receiving application","Message storage"],"correct":2,"explanation":"OrderProcessor.exe retrieves and handles messages, so it is a receiving application; OrderWeb.exe is the sending application.","code":"OrderWeb.exe         builds order messages and sends them\n.\\Private$\\OrderQueue holds them until they are read\nOrderProcessor.exe   reads each order and handles it\nMessage Queuing service runs on SRV01\nboth programs run on SRV01"},
    {"section":"MSMQ architecture","question":"Which pair from the architecture list are your own programs rather than parts of MSMQ?","options":["Sending and receiving applications","The queue manager and message storage","The service and the message queues","Storage and acknowledgement mechanisms"],"correct":0,"explanation":"Sending and receiving applications use MSMQ; the service, queue manager, queues, storage and transaction mechanisms are MSMQ's own components."},
    {"section":"Types of MSMQ queues","question":"How should InvoiceQueue be described?","options":["Public and transactional","Private and transactional","Public and non-transactional","Private and non-transactional"],"correct":3,"explanation":"Not registered in Active Directory means private, and no MSMQ transaction processing means non-transactional.","code":"queue          registered in AD   transactional\nOrderQueue     no                 yes\nAuditQueue     yes                no\nInvoiceQueue   no                 no\nReportQueue    yes                yes"},
    {"section":"Types of MSMQ queues","question":"Which queue type fits these requirements?","options":["Public, transactional","Private, transactional","Public, non-transactional","Private, non-transactional"],"correct":0,"explanation":"Being found through Active Directory across the enterprise makes it public, and commit-or-rollback needs a transactional queue.","code":"Requirements for the payments queue\n1. apps across the enterprise must find it through Active Directory\n2. each message is committed or rolled back with its transaction\n3. it serves several servers, not just one machine\n4. it supports an existing Windows payments system"},
    {"section":"Types of MSMQ queues","question":"Which statement about MSMQ queue types is false?","options":["A queue can be both private and transactional","Public queues are registered in Active Directory","Non-transactional queues roll back failed messages","Private queues are maintained on the local machine"],"correct":2,"explanation":"Non-transactional queues do not use MSMQ transaction processing, so there is no commit or rollback; the two pairings (private/public, transactional or not) combine freely."},
    {"section":"Types of MSMQ queues","question":"What do these paths tell you about the two queues?","options":["Both are public queues in Active Directory","Both are private, not registered in AD","OrderQueue is public, InvoiceQueue private","Both must be transactional, being private"],"correct":1,"explanation":"The Private$ part marks a private queue, maintained locally and not registered in Active Directory; the path says nothing about transactions.","code":"string orders = @\".\\Private$\\OrderQueue\";\nstring invoices = @\".\\Private$\\InvoiceQueue\";\nvar q1 = new MessageQueue(orders);\nvar q2 = new MessageQueue(invoices);\nq1.Send(\"Order 1001 created\");"},
    {"section":"MSMQ message flow","question":"Compared with the lesson's message flow, which two steps are swapped?","options":["1 and 2","4 and 5","5 and 6","2 and 3"],"correct":3,"explanation":"The application identifies the destination queue before the message is submitted to MSMQ; this list has those two steps reversed.","code":"1. The application creates a message\n2. The message is submitted to MSMQ\n3. The application identifies the destination queue\n4. MSMQ stores and routes the message\n5. The receiving application retrieves it\n6. The application processes the message"},
    {"section":"MSMQ message flow","question":"Which step of the message flow does the queue.Send line perform?","options":["Identifying the destination queue","Submitting the message to MSMQ","MSMQ storing and routing it","The receiver retrieving it"],"correct":1,"explanation":"The path picks the destination queue; Send hands the message to MSMQ, which then stores and routes it.","code":"using System.Messaging;\n\nstring path = @\".\\Private$\\OrderQueue\";\nMessageQueue queue = new MessageQueue(path);\nqueue.Send(\"Order 1001 created\");"},
    {"section":"MSMQ message flow","question":"The receiving application is offline when a message is submitted. What does the message flow mean for it?","options":["The send fails until the receiver is up","The message is dropped after one minute","The sender must resend it every second","MSMQ stores it until the receiver retrieves it"],"correct":3,"explanation":"MSMQ stores and routes the message, and the receiving application retrieves it later; that is what asynchronous messaging means."},
    {"section":"MSMQ message flow","question":"Which step of the message flow has not happened yet for order 1001?","options":["MSMQ stores and routes it","The receiver retrieves it","The application processes it","The destination is identified"],"correct":2,"explanation":"Steps 1 to 5 appear in the log (create, identify, submit, store, retrieve); step 6, processing the message, has not been logged yet.","code":"10:00:01 OrderWeb created message for order 1001\n10:00:01 OrderWeb destination .\\Private$\\OrderQueue\n10:00:01 OrderWeb submitted message to MSMQ\n10:00:01 MSMQ stored message in OrderQueue\n10:00:05 OrderProcessor retrieved message for order 1001"},
    {"section":"Creating an MSMQ queue using PowerShell","question":"This script must create OrderQueue and then show only that queue. What replaces TBD?","options":["New-MsmqQueue -Name \"OrderQueue\"","Get-MsmqQueue -Name \"OrderQueue\"","Get-Service -Name \"OrderQueue\"","Get-MsmqQueue"],"correct":1,"explanation":"Get-MsmqQueue -Name returns one named queue; plain Get-MsmqQueue lists them all, and Get-Service checks Windows services, not queues.","code":"Get-Service MSMQ\nNew-MsmqQueue -Name \"OrderQueue\"\nWrite-Host \"OrderQueue created, details:\"\nTBD\nWrite-Host \"Done\""},
    {"section":"Creating an MSMQ queue using PowerShell","question":"What does this session show?","options":["MSMQ is not installed on this machine","OrderQueue has not been created yet","The queue path is incorrect","The consumer app is not running"],"correct":0,"explanation":"There is no MSMQ service and no MSMQ cmdlets, so the feature is not installed; the commands need MSMQ and its PowerShell module.","code":"PS> Get-MsmqQueue\nThe term 'Get-MsmqQueue' is not recognized as a cmdlet\nPS> Get-Service MSMQ\nCannot find any service with service name 'MSMQ'.\nPS> (lab paused)"},
    {"section":"Creating an MSMQ queue using PowerShell","question":"On a fresh machine with MSMQ installed, why does line 1 fail while the rest work?","options":["OrderQueue is only created by line 2","Get-MsmqQueue needs no -Name parameter","Get-Service MSMQ must always run first","New-MsmqQueue must be called twice"],"correct":0,"explanation":"Line 1 asks for a queue that does not exist yet; New-MsmqQueue on line 2 creates it, so later lookups succeed.","code":"Get-MsmqQueue -Name \"OrderQueue\"\nNew-MsmqQueue -Name \"OrderQueue\"\nGet-MsmqQueue\nGet-Service MSMQ\n(only the first line returned an error)"},
    {"section":"Creating an MSMQ queue using PowerShell","question":"You want to see in one command whether both OrderQueue and InvoiceQueue exist. Which do you run?","options":["Get-Service MSMQ","New-MsmqQueue -Name \"OrderQueue\"","Get-MsmqQueue -Name \"OrderQueue\"","Get-MsmqQueue"],"correct":3,"explanation":"Get-MsmqQueue with no name lists the queues, so both show up if they exist; the -Name form returns only one queue."},
    {"section":"Creating an MSMQ queue using PowerShell","question":"Which command fixes the problem in this output?","options":["Start-Service MSMQ","New-MsmqQueue -Name \"OrderQueue\"","Get-MsmqQueue -Name \"OrderQueue\"","Restart-Service MSMQ"],"correct":1,"explanation":"The service is already running and the module works; only the queue is missing, so creating it with New-MsmqQueue fixes it.","code":"Get-Service MSMQ\n  Status: Running   Name: MSMQ   DisplayName: Message Queuing\nGet-MsmqQueue -Name \"OrderQueue\"\n  error: queue not found\n(the MSMQ PowerShell module loaded fine)"},
    {"section":"Sending a message from .NET","question":"OrderQueue already exists and holds 2 messages. How many does it hold after this runs once?","options":["1","2","3","4"],"correct":2,"explanation":"Exists returns true, so Create is skipped and the queue keeps its 2 messages; Send adds one: 2 + 1 = 3.","code":"string path = @\".\\Private$\\OrderQueue\";\nif (!MessageQueue.Exists(path))\n{\n    MessageQueue.Create(path);\n}\nMessageQueue queue = new MessageQueue(path);\nqueue.Send(\"Order 1001 created\");"},
    {"section":"Sending a message from .NET","question":"OrderQueue starts empty. How many messages are on it after this runs?","options":["2","4","1","3"],"correct":3,"explanation":"The loop runs for 1001, 1002 and 1003 (the <= includes 1003), so Send is called three times.","code":"string path = @\".\\Private$\\OrderQueue\";\nMessageQueue queue = new MessageQueue(path);\nfor (int i = 1001; i <= 1003; i++)\n{\n    queue.Send(\"Order \" + i + \" created\");\n}"},
    {"section":"Sending a message from .NET","question":"Compared with the lesson's example, what is wrong with this path?","options":["The leading dot must be removed","Private is missing its $ sign","The @ before the string must go","OrderQueue needs a file extension"],"correct":1,"explanation":"A local private queue path is .\\Private$\\OrderQueue; without the $ the path is incorrect, which the lesson lists as the cause of \"cannot connect to queue\".","code":"using System.Messaging;\n\nstring path = @\".\\Private\\OrderQueue\";\nMessageQueue queue = new MessageQueue(path);\nqueue.Send(\"Order 1001 created\");"},
    {"section":"Sending a message from .NET","question":"This file fails to compile with the error shown. Which line is missing at the top?","options":["using System.Net.Http;","using System.Text.Json;","using System.Threading;","using System.Messaging;"],"correct":3,"explanation":"MessageQueue lives in System.Messaging, which the lesson's example imports with using System.Messaging;.","code":"string path = @\".\\Private$\\OrderQueue\";\nMessageQueue queue = new MessageQueue(path);\nqueue.Send(\"Order 1001 created\");\n\nerror: The type or namespace name 'MessageQueue' could not be found"},
    {"section":"Sending a message from .NET","question":"OrderQueue does not exist yet. Which calls run, in order?","options":["Exists, then Send","Exists, Create, then Send","Create, Exists, then Send","Send, then Create"],"correct":1,"explanation":"Exists runs first and returns false, so !false is true and Create runs; then the queue object is made and Send is called.","code":"string path = @\".\\Private$\\OrderQueue\";\nif (!MessageQueue.Exists(path))\n{\n    MessageQueue.Create(path);\n}\nMessageQueue queue = new MessageQueue(path);\nqueue.Send(\"Order 1001 created\");"},
    {"section":"Receiving a message in .NET","question":"Compared with the lesson's receive example, what is this code missing?","options":["A call to MessageQueue.Create(path)","A queue.Send() before Receive()","A Formatter, an XmlMessageFormatter","A using System.Net.Http line"],"correct":2,"explanation":"Receiving needs a formatter that knows the body type; the lesson sets queue.Formatter to an XmlMessageFormatter for System.String before calling Receive().","code":"string path = @\".\\Private$\\OrderQueue\";\nMessageQueue queue = new MessageQueue(path);\nvar message = queue.Receive();\nConsole.WriteLine(message.Body);\n// fails: the body can't be read as a string"},
    {"section":"Receiving a message in .NET","question":"OrderQueue holds two messages. How many remain after this runs?","options":["1","0","2","3"],"correct":0,"explanation":"Receive() is called once and takes one message off the queue: 2 - 1 = 1.","code":"MessageQueue queue = new MessageQueue(@\".\\Private$\\OrderQueue\");\nqueue.Formatter = new XmlMessageFormatter(\n    new string[] { \"System.String\" }\n);\nvar message = queue.Receive();\nConsole.WriteLine(message.Body);"},
    {"section":"Receiving a message in .NET","question":"The sender called queue.Send(\"Order 1001 created\"). Why can this receiver not read the body properly?","options":["Receive() must run before Formatter is set","XmlMessageFormatter can never read text","The formatter expects Int32, not a string","Console.WriteLine can't print a Body"],"correct":2,"explanation":"The formatter must know the body type; the message body is a string, so it should list System.String as in the lesson.","code":"MessageQueue queue = new MessageQueue(@\".\\Private$\\OrderQueue\");\nqueue.Formatter = new XmlMessageFormatter(\n    new string[] { \"System.Int32\" }\n);\nvar message = queue.Receive();\nConsole.WriteLine(message.Body);"},
    {"section":"Receiving a message in .NET","question":"Of the production additions the lesson lists, which one does this code already have?","options":["Error handling","Timeout settings","Transaction handling","Security settings"],"correct":0,"explanation":"The try/catch is error handling; Receive() is still called with no timeout, no transaction and no security setup.","code":"try\n{\n    var message = queue.Receive();\n    Console.WriteLine(message.Body);\n}\ncatch (MessageQueueException ex) { Log(ex); }"},
    {"section":"Receiving a message in .NET","question":"Why does printing message.Body work in the lesson's receive example?","options":["Receive() always returns the body as text","Send() stored the body as a plain file","The formatter says the body is a string","Console.WriteLine decodes any message"],"correct":2,"explanation":"The example sets an XmlMessageFormatter for System.String, so the received body can be read as a string and printed."},
    {"section":"MSMQ troubleshooting","question":"Which incident's usual cause is that the consumer application is not running?","options":["INC-1","INC-3","INC-4","INC-5"],"correct":2,"explanation":"Messages piling up with the reader stopped is \"message not received\", caused by the consumer not running; INC-1 is a wrong path, INC-3 permissions, INC-5 a bad payload.","code":"INC-1  OrderWeb: cannot connect to queue .\\Private$\\OrdrQueue\nINC-2  OrderWeb: queue not found, MSMQ feature missing on SRV02\nINC-3  OrderProcessor: access denied reading OrderQueue\nINC-4  OrderQueue: 300 messages waiting, OrderProcessor stopped\nINC-5  OrderProcessor: message failed, payload has no order id"},
    {"section":"MSMQ troubleshooting","question":"Which usual cause from the lesson's list fits this case?","options":["The MSMQ feature is not installed","Queue security permissions","The queue path is incorrect","The consumer app is not running"],"correct":2,"explanation":"MSMQ runs and the queue exists, but the app's path is misspelled (OrderQueu), and \"cannot connect to queue\" is usually an incorrect queue path.","code":"MSMQ service status        Running\nqueues listed              private$\\orderqueue\napp config QueuePath       .\\Private$\\OrderQueu\napp log                    cannot connect to queue\nother apps on this server  sending to OrderQueue fine"},
    {"section":"MSMQ troubleshooting","question":"An app gets \"access denied\" reading a private queue. Which fix matches the lesson?","options":["Register the queue in Active Directory","Recreate it as a transactional queue","Fix the queue's security permissions","Restart the Message Queuing service"],"correct":2,"explanation":"Access denied is caused by the queue's security permissions, so the fix is to grant the app's account the rights it needs."},
    {"section":"MSMQ troubleshooting","question":"Which problem and cause from the lesson's list does this log show?","options":["Not received: consumer is down","Not delivered: routing issue","Access denied: permissions","Processing failure: bad payload"],"correct":3,"explanation":"Messages are received, but 4471's body lacks the order number, so processing fails: an invalid payload (or application error).","code":"10:02:11 OrderProcessor received message 4471\n10:02:11 body: \"Order created\" (no order number)\n10:02:11 error: cannot read order number from payload\n10:02:12 OrderProcessor received message 4472\n10:02:12 processed order 1002"},
    {"section":"Practical lab: MSMQ","question":"Compared with the lesson's lab, which two exercises in this plan are swapped?","options":["3 and 4","4 and 5","5 and 6","1 and 2"],"correct":1,"explanation":"The lab lists the available queues (exercise 4) before sending the test message (exercise 5); this plan reverses them.","code":"1. Check whether MSMQ is installed\n2. Verify the MSMQ service\n3. Create a private queue named OrderQueue\n4. Send a test message using a .NET application\n5. List the available queues\n6. Retrieve the message"},
    {"section":"Practical lab: MSMQ","question":"If exercises 5 and 6 work as intended, what should exercise 7 find?","options":["0 messages","1 message","2 messages","The queue is gone"],"correct":0,"explanation":"0 + 1 sent - 1 received = 0; exercise 7 verifies the message is no longer on the queue after retrieval.","code":"exercise 4: Get-MsmqQueue           OrderQueue, 0 messages\nexercise 5: .NET app sends one test message\nexercise 6: .NET app calls queue.Receive() once\nexercise 7: Get-MsmqQueue -Name \"OrderQueue\"\n            message count = ?"},
    {"section":"Practical lab: MSMQ","question":"Which permission does the lab environment call for?","options":["Rights to register public queues in AD","Permission to create private queues","Domain admin rights on every server","Rights to change the AD schema"],"correct":1,"explanation":"The environment needs MSMQ installed, PowerShell access, a compatible .NET environment and permission to create private queues."},
    {"section":"Practical lab: MSMQ","question":"What does the lab use to send its test message?","options":["A PowerShell cmdlet","A compatible .NET application","The amqsput sample","A Windows service restart"],"correct":1,"explanation":"Exercise 5 sends a test message using a compatible .NET application; PowerShell is used to check, create and list queues."},
  ] as SeedQuestion[]).map(retireAt([1,2,4,8,9,10,14,16,22,23,29,33,42,46,50])),
};
