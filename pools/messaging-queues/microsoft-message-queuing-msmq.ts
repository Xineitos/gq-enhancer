import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "microsoft-message-queuing-msmq",
  "idPrefix": "msg.msmq",
  "questions": [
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
    }
  ]
};
