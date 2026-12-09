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
      "options": [
        "Microsoft's messaging technology for Windows applications to exchange messages asynchronously",
        "An IBM mainframe database",
        "A Kafka plugin",
        "A Linux file system"
      ],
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
      "options": [
        "For every new cloud-native system",
        "Only for mobile apps",
        "Only on Linux",
        "When supporting older or existing Windows-based enterprise applications"
      ],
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
      "options": [
        "As the best choice for every new design",
        "As obsolete and impossible to support",
        "As a technology for supporting existing Windows systems, not an automatic choice for new architectures",
        "As a Kafka replacement"
      ],
      "correct": 2,
      "explanation": "Course guidance."
    },
    {
      "section": "Why should you know this?",
      "question": "A receiving app reports 'access denied' on an MSMQ queue. What do you check?",
      "options": [
        "The Kafka offsets",
        "The IBM MQ channel",
        "The JSON schema",
        "The queue's security permissions"
      ],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "Why should you know this?",
      "question": "Why might a team need to understand MSMQ during a server upgrade?",
      "options": [
        "To explain what the MSMQ-based parts of a legacy system do before migrating",
        "MSMQ upgrades itself",
        "It isn't used anywhere",
        "To install Kafka"
      ],
      "correct": 0,
      "explanation": "Use case 3."
    },
    {
      "section": "MSMQ architecture",
      "question": "Which Windows service runs MSMQ?",
      "options": [
        "The Message Queuing service",
        "The Print Spooler",
        "IIS only",
        "Windows Update"
      ],
      "correct": 0,
      "explanation": "Service."
    },
    {
      "section": "MSMQ architecture",
      "question": "Which of these is an MSMQ architecture component?",
      "options": [
        "Transaction and acknowledgement mechanisms",
        "Consumer groups",
        "Partitions",
        "Offsets"
      ],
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
      "options": [
        "A queue registered in Active Directory",
        "A Kafka partition",
        "An IBM MQ channel",
        "A queue maintained locally and not registered in Active Directory"
      ],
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
      "options": [
        "Replaying events",
        "Consumer groups",
        "Partitions",
        "Committing or rolling back a message as part of a transaction"
      ],
      "correct": 3,
      "explanation": "Transactional messaging."
    },
    {
      "section": "Types of MSMQ queues",
      "question": "What is a non-transactional queue?",
      "options": [
        "A queue in Active Directory",
        "A queue that doesn't use MSMQ transaction processing",
        "A queue that can't hold messages",
        "A Kafka topic"
      ],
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
      "options": [
        "Processes it",
        "Identifies the destination queue",
        "Deletes the queue",
        "Creates a topic"
      ],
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
      "options": [
        "MSMQ creates the message",
        "The queue is deleted",
        "The service restarts",
        "The application processes the message"
      ],
      "correct": 3,
      "explanation": "Step 6."
    },
    {
      "section": "MSMQ message flow",
      "question": "Put in order: receiving app retrieves, message submitted to MSMQ, app creates message, MSMQ stores and routes.",
      "options": [
        "Retrieve, create, submit, route",
        "Create, submit, store and route, retrieve",
        "Submit, create, retrieve, route",
        "Route, retrieve, create, submit"
      ],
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
      "options": [
        "A Kafka broker",
        "IBM MQ installed",
        "Linux",
        "MSMQ installed and the PowerShell MSMQ module available"
      ],
      "correct": 3,
      "explanation": "Prerequisites."
    },
    {
      "section": "Creating an MSMQ queue using PowerShell",
      "question": "Get-MsmqQueue fails with 'command not found'. Likely reason?",
      "options": [
        "MSMQ or its PowerShell module isn't installed",
        "The queue is full",
        "The consumer is offline",
        "The channel stopped"
      ],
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
      "options": [
        "To speed up sending",
        "To encrypt the message",
        "It's required by Kafka",
        "To avoid trying to create a queue that already exists"
      ],
      "correct": 3,
      "explanation": "Safe creation."
    },
    {
      "section": "Sending a message from .NET",
      "question": "Which .NET version does the System.Messaging example target?",
      "options": [
        "Any Linux container",
        "A compatible Windows/.NET Framework environment",
        "Node.js",
        "Python"
      ],
      "correct": 1,
      "explanation": "Windows/.NET Framework."
    },
    {
      "section": "Receiving a message in .NET",
      "question": "Why does the receiving example set a formatter?",
      "options": [
        "To delete the message",
        "To send faster",
        "So it knows how to read the message body type",
        "To create the queue"
      ],
      "correct": 2,
      "explanation": "Formatter."
    },
    {
      "section": "Receiving a message in .NET",
      "question": "Which formatter does the course example use to read a string?",
      "options": [
        "JsonFormatter",
        "BinaryFormatter only",
        "XmlMessageFormatter with System.String",
        "No formatter"
      ],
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
      "options": [
        "Nothing; it's production-ready",
        "Only logging colours",
        "Error handling, security, transaction handling and timeout settings",
        "A Kafka producer"
      ],
      "correct": 2,
      "explanation": "Course warning."
    },
    {
      "section": "Receiving a message in .NET",
      "question": "Receive() is called on an empty queue with no timeout. What risk does that create?",
      "options": [
        "It deletes the queue",
        "It returns a random message",
        "The call can block waiting for a message",
        "It sends a message"
      ],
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
      "options": [
        "Too many consumers",
        "The listener is stopped",
        "The MSMQ feature or the queue isn't installed",
        "A full partition"
      ],
      "correct": 2,
      "explanation": "Course table."
    },
    {
      "section": "MSMQ troubleshooting",
      "question": "A message isn't received in MSMQ. What's the usual cause?",
      "options": [
        "The queue path is too long",
        "Active Directory is too fast",
        "The payload is JSON",
        "The consumer application isn't running"
      ],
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
      "options": [
        "A routing, destination or connectivity issue",
        "Too few partitions",
        "A consumer group rebalance",
        "A stopped listener in IBM MQ"
      ],
      "correct": 0,
      "explanation": "Course table."
    },
    {
      "section": "MSMQ troubleshooting",
      "question": "An MSMQ message fails during processing. Possible causes?",
      "options": [
        "Active Directory registration",
        "Queue path format",
        "An invalid payload or an application error",
        "The service name"
      ],
      "correct": 2,
      "explanation": "Course table."
    },
    {
      "section": "Practical lab: MSMQ",
      "question": "What should you verify at the end of the MSMQ lab?",
      "options": [
        "The message is no longer on the queue after retrieval",
        "The queue was deleted",
        "The message was duplicated",
        "Kafka received the message"
      ],
      "correct": 0,
      "explanation": "Exercise 7."
    },
    {
      "section": "Practical lab: MSMQ",
      "question": "Which environment does the MSMQ lab need?",
      "options": [
        "A Linux server with Kafka",
        "An IBM mainframe",
        "A Windows machine with MSMQ, PowerShell, a compatible .NET environment and permission to create private queues",
        "A Mac with Docker only"
      ],
      "correct": 2,
      "explanation": "Lab environment."
    }
  ]
};
