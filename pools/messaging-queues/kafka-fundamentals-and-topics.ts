import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "kafka-fundamentals-and-topics",
  "idPrefix": "msg.kafka",
  "questions": [
    {
      "section": "What is Apache Kafka?",
      "question": "What is Apache Kafka?",
      "options": ["A Windows message queue for local apps", "A distributed platform for streaming events", "A relational database with change feeds", "An IBM queue manager for mainframes"],
      "correct": 1,
      "explanation": "Definition."
    },
    {
      "section": "What is Apache Kafka?",
      "question": "Which of these is a typical Kafka use?",
      "options": ["Editing shared spreadsheets", "Sending faxes between offices", "Rendering web pages on servers", "Real-time, event-driven processing"],
      "correct": 3,
      "explanation": "Kafka uses."
    },
    {
      "section": "What is Apache Kafka?",
      "question": "Which use does the course list for Kafka?",
      "options": [
        "Word processing",
        "Image editing",
        "Printer management",
        "Log aggregation"
      ],
      "correct": 3,
      "explanation": "Kafka uses."
    },
    {
      "section": "What is Apache Kafka?",
      "question": "A team wants live dashboards computed from a stream of click events. Which Kafka use is this?",
      "options": [
        "Streaming analytics",
        "Desktop publishing",
        "Email signatures",
        "Font design"
      ],
      "correct": 0,
      "explanation": "Kafka uses."
    },
    {
      "section": "What is Apache Kafka?",
      "question": "How do Kafka topics differ from traditional queues?",
      "options": ["Events are kept by retention; consumers read on their own", "Each message is deleted once any consumer reads it", "A topic can only ever have a single consumer", "Topics forward events but never store them"],
      "correct": 0,
      "explanation": "Retention vs queues."
    },
    {
      "section": "What is Apache Kafka?",
      "question": "Can different consumers read the same retained Kafka events independently?",
      "options": [
        "Yes, subject to retention and access",
        "No, only one consumer ever",
        "Only on Windows",
        "Only if the producer restarts"
      ],
      "correct": 0,
      "explanation": "Independent readers."
    },
    {
      "section": "What is Apache Kafka?",
      "question": "Kafka is used for microservices communication. What does that look like?",
      "options": ["Services share one database table for updates", "Services send each other emails to coordinate", "Services publish and consume events on topics", "Services exchange files over FTP shares"],
      "correct": 2,
      "explanation": "Event-driven services."
    },
    {
      "section": "Kafka architecture",
      "question": "What is a Kafka broker?",
      "options": ["A consumer application", "An event payload", "A server storing and serving events", "A Windows background service"],
      "correct": 2,
      "explanation": "Broker."
    },
    {
      "section": "Kafka architecture",
      "question": "What is a Kafka cluster?",
      "options": ["A single partition", "A group of producers", "A set of Kafka brokers", "A message header"],
      "correct": 2,
      "explanation": "Cluster."
    },
    {
      "section": "Kafka architecture",
      "question": "What is a Kafka topic?",
      "options": ["A Windows service", "A named stream of events", "An IBM MQ listener", "A network firewall"],
      "correct": 1,
      "explanation": "Course quiz answer."
    },
    {
      "section": "Kafka architecture",
      "question": "What is a Kafka partition?",
      "options": [
        "An ordered subdivision of a topic",
        "A separate operating system",
        "A consumer password",
        "A message header"
      ],
      "correct": 0,
      "explanation": "Course quiz answer."
    },
    {
      "section": "Kafka architecture",
      "question": "What is a Kafka producer?",
      "options": [
        "An application that reads events",
        "A broker",
        "An offset",
        "An application that publishes events"
      ],
      "correct": 3,
      "explanation": "Producer."
    },
    {
      "section": "Kafka architecture",
      "question": "What is a Kafka consumer?",
      "options": [
        "An application that publishes events",
        "An application that reads events",
        "A cluster",
        "A partition"
      ],
      "correct": 1,
      "explanation": "Consumer."
    },
    {
      "section": "Kafka architecture",
      "question": "What is a consumer group?",
      "options": ["Consumers sharing a topic's partitions", "A group of brokers in the cluster", "A list of related topics", "A policy for replicating data"],
      "correct": 0,
      "explanation": "Consumer group."
    },
    {
      "section": "Kafka architecture",
      "question": "What does a Kafka offset represent?",
      "options": ["The broker's IP address", "A consumer's password", "A topic's security policy", "A record's spot in a partition"],
      "correct": 3,
      "explanation": "Course quiz answer."
    },
    {
      "section": "Kafka architecture",
      "question": "What is replication in Kafka?",
      "options": ["Sending every event to every consumer", "Partition copies on other brokers", "Duplicating topics under new names", "Retrying consumers that failed"],
      "correct": 1,
      "explanation": "Replication."
    },
    {
      "section": "Kafka architecture",
      "question": "Why does Kafka replicate partitions?",
      "options": [
        "To slow producers down",
        "To make messages smaller",
        "So data survives if a broker fails",
        "To order events across topics"
      ],
      "correct": 2,
      "explanation": "Resilience."
    },
    {
      "section": "Kafka architecture",
      "question": "Which Kafka component actually stores the event data?",
      "options": [
        "The broker",
        "The consumer",
        "The producer",
        "The offset"
      ],
      "correct": 0,
      "explanation": "Brokers store."
    },
    {
      "section": "Kafka architecture",
      "question": "Three Kafka servers working together form what?",
      "options": [
        "A cluster",
        "A partition",
        "A consumer group",
        "A topic"
      ],
      "correct": 0,
      "explanation": "Cluster."
    },
    {
      "section": "Understanding Kafka topics",
      "question": "Which is a typical Kafka topic name from the course?",
      "options": [
        "ORDER.QUEUE",
        "orders",
        ".\\Private$\\OrderQueue",
        "QM1"
      ],
      "correct": 1,
      "explanation": "Topic names."
    },
    {
      "section": "Understanding Kafka topics",
      "question": "An online shop publishes an order event. Where does it go?",
      "options": [
        "A private MSMQ queue",
        "An IBM MQ transmission queue",
        "The orders topic",
        "A consumer's database"
      ],
      "correct": 2,
      "explanation": "Course example."
    },
    {
      "section": "Understanding Kafka topics",
      "question": "How do other applications get events from the orders topic?",
      "options": ["The producer calls each app directly", "They subscribe and process the events", "They read files from the producer's disk", "They poll a shared email inbox"],
      "correct": 1,
      "explanation": "Subscribe."
    },
    {
      "section": "Understanding Kafka topics",
      "question": "Which of these is NOT one of the course's example topic names?",
      "options": [
        "transmission",
        "payments",
        "inventory",
        "notifications"
      ],
      "correct": 0,
      "explanation": "Examples: orders, payments, customers, inventory, notifications."
    },
    {
      "section": "Creating and inspecting a topic",
      "question": "Which tool creates and lists Kafka topics?",
      "options": [
        "kafka-topics.sh",
        "kafka-console-producer.sh",
        "amqsput",
        "New-MsmqQueue"
      ],
      "correct": 0,
      "explanation": "kafka-topics.sh."
    },
    {
      "section": "Creating and inspecting a topic",
      "question": "Which option tells the Kafka tools where the broker is?",
      "options": ["--queue-manager QM1", "--bootstrap-server localhost:9092", "--path .\\Private$\\orders", "--listener localhost:1414"],
      "correct": 1,
      "explanation": "Bootstrap server."
    },
    {
      "section": "Creating and inspecting a topic",
      "question": "In the course command, how many partitions does the orders topic get?",
      "options": [
        "3",
        "1",
        "9092",
        "10"
      ],
      "correct": 0,
      "explanation": "--partitions 3.",
      "code": "kafka-topics.sh \\\n  --bootstrap-server localhost:9092 \\\n  --create \\\n  --topic orders \\\n  --partitions 3 \\\n  --replication-factor 1"
    },
    {
      "section": "Creating and inspecting a topic",
      "question": "Which option sets how many copies of each partition Kafka keeps?",
      "options": [
        "--partitions",
        "--from-beginning",
        "--replication-factor",
        "--bootstrap-server"
      ],
      "correct": 2,
      "explanation": "Replication factor."
    },
    {
      "section": "Creating and inspecting a topic",
      "question": "Is a replication factor of 1 suitable for a resilient production cluster?",
      "options": ["No — only for single-broker learning", "Yes — it's fine in any cluster", "Only when traffic is light", "Yes, if there are 3 partitions"],
      "correct": 0,
      "explanation": "Course note."
    },
    {
      "section": "Creating and inspecting a topic",
      "question": "Which kafka-topics.sh option lists all topics?",
      "options": [
        "--describe",
        "--list",
        "--create",
        "--delete-all"
      ],
      "correct": 1,
      "explanation": "--list."
    },
    {
      "section": "Creating and inspecting a topic",
      "question": "Which kafka-topics.sh option shows a topic's partitions and replicas?",
      "options": [
        "--list",
        "--describe",
        "--create",
        "--from-beginning"
      ],
      "correct": 1,
      "explanation": "--describe."
    },
    {
      "section": "Creating and inspecting a topic",
      "question": "What does port 9092 refer to in the course commands?",
      "options": ["The IBM MQ listener", "The MSMQ service", "A local web server", "Kafka's default listener"],
      "correct": 3,
      "explanation": "localhost:9092."
    },
    {
      "section": "Creating and inspecting a topic",
      "question": "Which option creates a new topic?",
      "options": [
        "--list",
        "--describe",
        "--produce",
        "--create"
      ],
      "correct": 3,
      "explanation": "--create."
    },
    {
      "section": "Creating and inspecting a topic",
      "question": "You want to confirm the orders topic really has 3 partitions. Which command?",
      "options": ["kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders", "kafka-topics.sh --bootstrap-server localhost:9092 --list --topic orders", "kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe", "kafka-topics.sh --bootstrap-server localhost:9092 --describe --topic orders"],
      "correct": 3,
      "explanation": "Describe."
    },
    {
      "section": "Producing Kafka messages",
      "question": "Which tool lets you type events into a topic from the terminal?",
      "options": [
        "kafka-console-consumer.sh",
        "kafka-topics.sh",
        "amqsget",
        "kafka-console-producer.sh"
      ],
      "correct": 3,
      "explanation": "Console producer."
    },
    {
      "section": "Producing Kafka messages",
      "question": "In the console producer, what becomes a record in the topic?",
      "options": [
        "Only the first line",
        "Each line you type",
        "The whole session as one record",
        "Nothing until restart"
      ],
      "correct": 1,
      "explanation": "One line per record."
    },
    {
      "section": "Producing Kafka messages",
      "question": "What is the status in the course's sample events?",
      "options": [
        "SHIPPED",
        "PAID",
        "CANCELLED",
        "CREATED"
      ],
      "correct": 3,
      "explanation": "Sample events.",
      "code": "{\"orderId\":\"1001\",\"status\":\"CREATED\"}"
    },
    {
      "section": "Producing Kafka messages",
      "question": "How many sample order events does the course publish?",
      "options": ["Three (1001, 1002, 1003)", "One (just 1001)", "Five (1001–1005)", "Ten (1001–1010)"],
      "correct": 0,
      "explanation": "Three events."
    },
    {
      "section": "Producing Kafka messages",
      "question": "Which option on the console producer names the destination topic?",
      "options": [
        "--partitions 3",
        "--from-beginning",
        "--group",
        "--topic orders"
      ],
      "correct": 3,
      "explanation": "--topic."
    },
    {
      "section": "Consuming Kafka messages",
      "question": "Which tool reads events from a topic in the terminal?",
      "options": [
        "kafka-console-consumer.sh",
        "kafka-console-producer.sh",
        "kafka-topics.sh",
        "amqsput"
      ],
      "correct": 0,
      "explanation": "Console consumer."
    },
    {
      "section": "Consuming Kafka messages",
      "question": "What does --from-beginning do?",
      "options": ["Deletes the older messages", "Starts the broker for you", "Creates the topic if missing", "Reads all retained messages"],
      "correct": 3,
      "explanation": "From the start.",
      "code": "kafka-console-consumer.sh \\\n  --bootstrap-server localhost:9092 \\\n  --topic orders \\\n  --from-beginning"
    },
    {
      "section": "Consuming Kafka messages",
      "question": "You start a consumer without --from-beginning after events were produced. What will it typically show?",
      "options": ["Every past event in the topic", "Nothing at all, ever", "Only events marked deleted", "Only events produced after it starts"],
      "correct": 3,
      "explanation": "Default starts at the end for a new consumer."
    },
    {
      "section": "Consuming Kafka messages",
      "question": "After the console consumer reads the three events, are they removed from the topic?",
      "options": ["Yes — they're removed as read", "Only the first one is removed", "Only if acknowledged twice", "No — they stay until retention"],
      "correct": 3,
      "explanation": "Consuming doesn't delete."
    },
    {
      "section": "Consuming Kafka messages",
      "question": "A second consumer with --from-beginning reads the topic after the first. What does it see?",
      "options": [
        "Nothing, they were consumed",
        "Only half of them",
        "An error",
        "The same retained events"
      ],
      "correct": 3,
      "explanation": "Independent reading."
    },
    {
      "section": "Practical lab: Kafka topics",
      "question": "What is the objective of the Kafka lab?",
      "options": ["Install and configure an IBM MQ manager", "Create a topic, publish and consume events", "Create and secure an MSMQ private queue", "Write a Groovy producer for the topic"],
      "correct": 1,
      "explanation": "Lab objective."
    },
    {
      "section": "Practical lab: Kafka topics",
      "question": "Which is a prerequisite for the Kafka lab?",
      "options": ["A running broker and Kafka CLI tools", "Active Directory domain access", "An IBM MQ queue manager", "The MSMQ Windows feature"],
      "correct": 0,
      "explanation": "Prerequisites."
    },
    {
      "section": "Practical lab: Kafka topics",
      "question": "Which runtime does Kafka's distribution need?",
      "options": [
        "The .NET Framework",
        "PowerShell only",
        "A Java runtime",
        "No runtime"
      ],
      "correct": 2,
      "explanation": "Java."
    },
    {
      "section": "Practical lab: Kafka topics",
      "question": "What is the last exercise in the Kafka lab?",
      "options": ["Create the orders topic", "Start a console producer", "Investigate the topic's offsets", "List every topic on the broker"],
      "correct": 2,
      "explanation": "Exercise 10."
    },
    {
      "section": "Practical lab: Kafka topics",
      "question": "How many partitions does the lab tell you to configure?",
      "options": [
        "Three",
        "One",
        "Five",
        "Ten"
      ],
      "correct": 0,
      "explanation": "Three partitions."
    },
    {
      "section": "Practical lab: Kafka topics",
      "question": "What is the expected result of the Kafka lab?",
      "options": ["You delete and recreate a broker", "You create and start an IBM MQ channel", "You create a topic and produce/consume events", "You configure an MSMQ private queue"],
      "correct": 2,
      "explanation": "Expected result."
    },
    {
      "section": "Why should you know this?",
      "question": "Why can a reporting service started next month still read last week's order events?",
      "options": [
        "Kafka copies events into the report",
        "Kafka keeps events for the retention period",
        "The producer resends them",
        "It can't"
      ],
      "correct": 1,
      "explanation": "Use case 2."
    }
  ]
};
