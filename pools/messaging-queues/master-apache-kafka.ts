import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "messaging-queues",
  "domain": "apache-kafka",
  "idPrefix": "msg.m.kafka",
  "questions": [
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "What is Apache Kafka?",
      "question": "A ride-share app streams millions of location updates per minute to several teams. Which platform is designed for this?",
      "options": [
        "MSMQ",
        "Apache Kafka",
        "A single IBM MQ local queue",
        "A spreadsheet"
      ],
      "correct": 1,
      "explanation": "High-volume streaming."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "What is Apache Kafka?",
      "question": "Which description of Kafka matches the course?",
      "options": [
        "A Windows queue service",
        "A distributed event-streaming platform for high volumes of event data",
        "A relational database",
        "A web framework"
      ],
      "correct": 1,
      "explanation": "Definition."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "What is Apache Kafka?",
      "question": "A company collects logs from 500 servers into one stream for analysis. Which Kafka use is this?",
      "options": [
        "Data deletion",
        "Log aggregation",
        "Desktop publishing",
        "Email delivery"
      ],
      "correct": 1,
      "explanation": "Log aggregation."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "What is Apache Kafka?",
      "question": "Services react to 'order placed' events instead of calling each other. Which Kafka use is this?",
      "options": [
        "Batch printing",
        "Event-driven architecture / microservices communication",
        "File compression",
        "Image editing"
      ],
      "correct": 1,
      "explanation": "Event-driven."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "What is Apache Kafka?",
      "question": "A dashboard shows live sales per minute computed from events. Which Kafka use is this?",
      "options": [
        "Long-term tape backup",
        "Static HTML hosting",
        "Streaming analytics / real-time data processing",
        "Password storage"
      ],
      "correct": 2,
      "explanation": "Real-time."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "What is Apache Kafka?",
      "question": "What happens to a Kafka event after one consumer reads it?",
      "options": [
        "It's deleted immediately",
        "It stays in the topic until retention removes it",
        "It moves to a dead-letter topic",
        "It's sent back to the producer"
      ],
      "correct": 1,
      "explanation": "Retention."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "What is Apache Kafka?",
      "question": "Unlike a traditional queue, what can several Kafka consumers do with the same events?",
      "options": [
        "Read them independently, subject to retention and access",
        "Only one can ever read them",
        "They must share a single copy",
        "They must read in lockstep"
      ],
      "correct": 0,
      "explanation": "Independent reads."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "What is Apache Kafka?",
      "question": "Which use is NOT listed for Kafka in the course?",
      "options": [
        "Data integration",
        "Application monitoring",
        "Editing documents",
        "Log aggregation"
      ],
      "correct": 2,
      "explanation": "Kafka uses."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "A Kafka server crashes. Which component was it?",
      "options": [
        "A topic",
        "A broker",
        "An offset",
        "A consumer group"
      ],
      "correct": 1,
      "explanation": "Broker."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "Five brokers working together form what?",
      "options": [
        "A cluster",
        "A topic",
        "A partition",
        "A consumer group"
      ],
      "correct": 0,
      "explanation": "Cluster."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "Which component gives each record its position within a partition?",
      "options": [
        "The broker",
        "The cluster",
        "The topic name",
        "The offset"
      ],
      "correct": 3,
      "explanation": "Offset."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "Which component publishes events to a topic?",
      "options": [
        "A consumer",
        "A producer",
        "A broker",
        "An offset"
      ],
      "correct": 1,
      "explanation": "Producer."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "Which component reads events from a topic?",
      "options": [
        "A consumer",
        "A producer",
        "A broker",
        "A replica"
      ],
      "correct": 0,
      "explanation": "Consumer."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "Which component is a group of consumers sharing a topic's partitions?",
      "options": [
        "A cluster",
        "A replica set",
        "A consumer group",
        "A topic"
      ],
      "correct": 2,
      "explanation": "Consumer group."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "Which component keeps copies of partitions on other brokers?",
      "options": [
        "Retention",
        "Compaction",
        "Offsets",
        "Replication"
      ],
      "correct": 3,
      "explanation": "Replication."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "A broker holding a partition fails, but data is still available. Why?",
      "options": [
        "Consumers kept copies",
        "The producer resent everything",
        "Offsets store data",
        "The partition was replicated to another broker"
      ],
      "correct": 3,
      "explanation": "Resilience."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "Which component is an ordered, independently managed portion of a topic?",
      "options": [
        "A broker",
        "A consumer",
        "A cluster",
        "A partition"
      ],
      "correct": 3,
      "explanation": "Partition."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "Which Kafka component is closest to IBM MQ's 'queue manager' in being the server that stores data?",
      "options": [
        "The offset",
        "The broker",
        "The consumer group",
        "The producer"
      ],
      "correct": 1,
      "explanation": "Server role."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "Which two components store event data?",
      "options": [
        "Producers and consumers",
        "Offsets and consumer groups",
        "Brokers, organised into a cluster",
        "Topics and passwords"
      ],
      "correct": 2,
      "explanation": "Storage."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Understanding Kafka topics",
      "question": "A payments team publishes every payment event. What should they publish to?",
      "options": [
        "An MSMQ private queue",
        "A transmission queue",
        "A topic such as payments",
        "A consumer group"
      ],
      "correct": 2,
      "explanation": "Topic."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Understanding Kafka topics",
      "question": "Which of these would make a sensible Kafka topic name?",
      "options": [
        "QM1",
        ".\\Private$\\Inventory",
        "inventory",
        "CURDEPTH"
      ],
      "correct": 2,
      "explanation": "Topic naming."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Understanding Kafka topics",
      "question": "Three services need the order events. How do they get them?",
      "options": [
        "Each subscribes to the orders topic",
        "The producer calls each one",
        "They share one database table",
        "They read the producer's logs"
      ],
      "correct": 0,
      "explanation": "Subscribe."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Understanding Kafka topics",
      "question": "What is a topic, in one phrase?",
      "options": [
        "A named stream of events",
        "A Windows service",
        "A firewall rule",
        "A consumer password"
      ],
      "correct": 0,
      "explanation": "Definition."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Creating and inspecting a topic",
      "question": "Create a topic called payments with 6 partitions and replication factor 3.",
      "options": [
        "kafka-topics.sh --bootstrap-server localhost:9092 --create --topic payments --partitions 6 --replication-factor 3",
        "kafka-console-producer.sh --create payments",
        "DEFINE QLOCAL(payments)",
        "New-MsmqQueue -Name \"payments\""
      ],
      "correct": 0,
      "explanation": "kafka-topics.sh --create."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Creating and inspecting a topic",
      "question": "Which command shows how many partitions and replicas the payments topic has?",
      "options": [
        "kafka-topics.sh --list",
        "kafka-console-consumer.sh --topic payments",
        "kafka-topics.sh --bootstrap-server localhost:9092 --describe --topic payments",
        "DISPLAY QSTATUS(payments)"
      ],
      "correct": 2,
      "explanation": "Describe."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Creating and inspecting a topic",
      "question": "Which command lists all topics on the broker?",
      "options": [
        "kafka-topics.sh --describe",
        "kafka-console-producer.sh --list",
        "kafka-topics.sh --bootstrap-server localhost:9092 --list",
        "Get-MsmqQueue"
      ],
      "correct": 2,
      "explanation": "List."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Creating and inspecting a topic",
      "question": "A learner creates a topic with replication factor 1 on a single broker. Is that OK?",
      "options": [
        "Yes, it's ideal for production",
        "No, it's impossible",
        "Yes for learning, but not for a resilient production cluster",
        "Only with 1 partition"
      ],
      "correct": 2,
      "explanation": "Course note."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Creating and inspecting a topic",
      "question": "Why would replication factor 3 need at least 3 brokers?",
      "options": [
        "It doesn't",
        "Each copy of a partition must live on a different broker",
        "Topics need 3 names",
        "Consumers need 3 groups"
      ],
      "correct": 1,
      "explanation": "Replicas on separate brokers."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Creating and inspecting a topic",
      "question": "What does --bootstrap-server localhost:9092 tell the tool?",
      "options": [
        "Which queue manager to use",
        "Which consumer group to join",
        "Which Kafka broker to connect to",
        "Which file to read"
      ],
      "correct": 2,
      "explanation": "Broker address."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Creating and inspecting a topic",
      "question": "Which option sets how many ordered sequences a topic is split into?",
      "options": [
        "--replication-factor",
        "--from-beginning",
        "--partitions",
        "--topic"
      ],
      "correct": 2,
      "explanation": "Partitions."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Producing Kafka messages",
      "question": "Which tool lets you type test events into the orders topic?",
      "options": [
        "kafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders",
        "kafka-console-consumer.sh --topic orders",
        "amqsput orders QM1",
        "kafka-topics.sh --produce"
      ],
      "correct": 0,
      "explanation": "Console producer."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Producing Kafka messages",
      "question": "You type three JSON lines into the console producer. How many records are created?",
      "options": [
        "One",
        "Zero",
        "Six",
        "Three"
      ],
      "correct": 3,
      "explanation": "One per line."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Producing Kafka messages",
      "question": "In the course's sample events, which field identifies the order?",
      "options": [
        "orderId",
        "status",
        "partition",
        "offset"
      ],
      "correct": 0,
      "explanation": "Sample event.",
      "code": "{\"orderId\":\"1001\",\"status\":\"CREATED\"}"
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Producing Kafka messages",
      "question": "Without a key, can the course's three sample events land in different partitions?",
      "options": [
        "No, always partition 0",
        "No, they're rejected",
        "Yes",
        "Only with one broker"
      ],
      "correct": 2,
      "explanation": "Unkeyed distribution."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Consuming Kafka messages",
      "question": "Read every retained event on the orders topic from the start.",
      "options": [
        "kafka-console-producer.sh --topic orders",
        "kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning",
        "kafka-topics.sh --describe --topic orders",
        "amqsget orders QM1"
      ],
      "correct": 1,
      "explanation": "From beginning."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Consuming Kafka messages",
      "question": "You run the console consumer without --from-beginning on a busy topic. What does it typically show?",
      "options": [
        "Every past event",
        "Only new events from now on",
        "Nothing ever",
        "Deleted events"
      ],
      "correct": 1,
      "explanation": "Latest by default."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Consuming Kafka messages",
      "question": "Two teams both run the console consumer with --from-beginning. Do they see the same events?",
      "options": [
        "Only the first team does",
        "They split the events",
        "Neither sees anything",
        "Yes, each reads the retained events independently"
      ],
      "correct": 3,
      "explanation": "Independent."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Consuming Kafka messages",
      "question": "After consuming, a learner checks the topic again. Are the events gone?",
      "options": [
        "No, they remain until retention removes them",
        "Yes, consumed events are deleted",
        "Only the last one remains",
        "They move to a DLQ"
      ],
      "correct": 0,
      "explanation": "Retention."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Practical lab: Kafka topics",
      "question": "What's the first exercise of the Kafka lab?",
      "options": [
        "Investigate the offsets",
        "Publish three events",
        "Start a consumer",
        "Connect to the Kafka broker"
      ],
      "correct": 3,
      "explanation": "Exercise 1."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Practical lab: Kafka topics",
      "question": "In the lab, what do you do right after creating the orders topic with three partitions?",
      "options": [
        "Delete the topic",
        "Restart the broker",
        "Create a consumer group in AD",
        "List the topics, then describe the topic"
      ],
      "correct": 3,
      "explanation": "Order of exercises."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Practical lab: Kafka topics",
      "question": "Which tools does the Kafka lab rely on?",
      "options": [
        "MQSC and runmqsc",
        "PowerShell MSMQ cmdlets",
        "The Kafka command-line tools and terminal access",
        "A web browser only"
      ],
      "correct": 2,
      "explanation": "Lab tools."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Practical lab: Kafka topics",
      "question": "Why does the Kafka lab end by investigating offsets?",
      "options": [
        "To see each record's position within its partition",
        "To delete the topic",
        "To create a new broker",
        "To configure TLS"
      ],
      "correct": 0,
      "explanation": "Offsets."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Practical lab: Kafka topics",
      "question": "Which runtime must be installed for Kafka?",
      "options": [
        "The .NET Framework",
        "Python 2",
        "Java",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Java runtime."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Why should you know this?",
      "question": "Why is Kafka different to learn if you only know IBM MQ or MSMQ?",
      "options": [
        "It's exactly the same",
        "It has no consumers",
        "It's an event log with retention, partitions and consumer groups, not a traditional queue",
        "It only runs on Windows"
      ],
      "correct": 2,
      "explanation": "Different model."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Why should you know this?",
      "question": "A new fraud model must be trained on last week's events. Which Kafka property makes this possible?",
      "options": [
        "Point-to-point delivery",
        "Message expiry",
        "Retention, so events can be replayed",
        "Queue depth"
      ],
      "correct": 2,
      "explanation": "Replay."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "What is Apache Kafka?",
      "question": "Which statement is true?",
      "options": [
        "Kafka retains events by policy; consumers track their own position",
        "Kafka deletes events when read",
        "Kafka has no producers",
        "Kafka needs Active Directory"
      ],
      "correct": 0,
      "explanation": "Core idea."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "Consumer group vs topic: which is the stream of events and which is a set of readers?",
      "options": [
        "Both are streams",
        "The consumer group is the stream",
        "Neither",
        "The topic is the stream; the consumer group is a set of readers"
      ],
      "correct": 3,
      "explanation": "Roles."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Creating and inspecting a topic",
      "question": "kafka-topics.sh --describe shows 'ReplicationFactor: 1'. What risk does that carry in production?",
      "options": [
        "Too many copies",
        "Faster consumers",
        "No risk",
        "Losing data if that broker fails"
      ],
      "correct": 3,
      "explanation": "Single copy."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Understanding Kafka topics",
      "question": "A topic named notifications carries email and SMS events. Who produces to it?",
      "options": [
        "Only the broker",
        "Only the consumer group",
        "Active Directory",
        "Any service that needs to send a notification event"
      ],
      "correct": 3,
      "explanation": "Producers."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Consuming Kafka messages",
      "question": "Which flag would you add to replay a topic from its earliest retained event?",
      "options": [
        "--from-beginning",
        "--partitions",
        "--replication-factor",
        "--create"
      ],
      "correct": 0,
      "explanation": "Replay."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "Which component would you scale out to store more data and handle more traffic?",
      "options": [
        "Add brokers to the cluster",
        "Add offsets",
        "Add more topic names",
        "Add consumer passwords"
      ],
      "correct": 0,
      "explanation": "Scale out."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "What is Apache Kafka?",
      "question": "Kafka is used for data integration. What does that mean in practice?",
      "options": [
        "Merging spreadsheets by hand",
        "Emailing CSV files",
        "Moving data between systems as streams of events",
        "Printing reports"
      ],
      "correct": 2,
      "explanation": "Integration."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Producing Kafka messages",
      "question": "What does the console producer do with each line you press Enter on?",
      "options": [
        "Deletes it",
        "Sends it to a DLQ",
        "Prints it locally only",
        "Publishes it as a record to the topic"
      ],
      "correct": 3,
      "explanation": "Publish."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Consuming Kafka messages",
      "question": "The console consumer shows events from all three partitions mixed together. Why might they appear out of the order they were sent?",
      "options": [
        "Ordering is only guaranteed within each partition",
        "Kafka shuffles everything randomly",
        "The consumer is broken",
        "The producer sent them backwards"
      ],
      "correct": 0,
      "explanation": "Partition ordering."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Creating and inspecting a topic",
      "question": "Which kafka-topics.sh action would you use to check a topic exists before producing?",
      "options": [
        "--list (or --describe)",
        "--create only",
        "--from-beginning",
        "--partitions"
      ],
      "correct": 0,
      "explanation": "Check first."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "Which concept is the Kafka equivalent of 'how far have I read'?",
      "options": [
        "The replication factor",
        "The broker count",
        "The consumer's committed offset",
        "The topic name"
      ],
      "correct": 2,
      "explanation": "Offset."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Understanding Kafka topics",
      "question": "Why might you use separate topics for orders and payments?",
      "options": [
        "Kafka allows only one event per topic",
        "They are different categories of events",
        "To avoid partitions",
        "Topics can't hold JSON"
      ],
      "correct": 1,
      "explanation": "Categories."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Practical lab: Kafka topics",
      "question": "What is the expected result of the Kafka lab?",
      "options": [
        "An IBM MQ channel is started",
        "An MSMQ queue is created",
        "A topic is created and events are produced and consumed",
        "A database is restored"
      ],
      "correct": 2,
      "explanation": "Expected result."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Producing Kafka messages",
      "question": "Which status value do the course's sample events use?",
      "options": [
        "NEW",
        "DONE",
        "CREATED",
        "OPEN"
      ],
      "correct": 2,
      "explanation": "Sample."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "Which part of Kafka gives resilience against a broker failure?",
      "options": [
        "Offsets",
        "Consumer lag",
        "Replication",
        "Topic names"
      ],
      "correct": 2,
      "explanation": "Resilience."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka partitions",
      "question": "An orders topic has 4 partitions. How is the data organised?",
      "options": [
        "Into one global sequence",
        "Into 4 separate topics",
        "Into 4 consumer groups",
        "Into 4 ordered sequences spread across brokers"
      ],
      "correct": 3,
      "explanation": "Partitions."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka partitions",
      "question": "Why does Kafka split topics into partitions?",
      "options": [
        "To guarantee global order",
        "To spread storage and processing across brokers",
        "To delete events faster",
        "To avoid producers"
      ],
      "correct": 1,
      "explanation": "Distribution."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka partitions",
      "question": "In the course example, which partition holds order 1006?",
      "options": [
        "Partition 0",
        "Partition 2",
        "Partition 1",
        "None"
      ],
      "correct": 1,
      "explanation": "Example."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka partitions",
      "question": "Does an event get copied into every partition?",
      "options": [
        "Yes, always",
        "Only keyed events",
        "No, each record goes to one partition (replicas are copies on other brokers)",
        "Only for small topics"
      ],
      "correct": 2,
      "explanation": "One partition."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Partition rules to remember",
      "question": "All updates for account A-17 must be processed in order. What do you do?",
      "options": [
        "Use A-17 as the record key so they share a partition",
        "Use a random key",
        "Create a topic per update",
        "Set replication factor to 1"
      ],
      "correct": 0,
      "explanation": "Keyed ordering."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Partition rules to remember",
      "question": "A topic has 2 partitions; its consumer group has 6 instances. How many are busy?",
      "options": [
        "2",
        "6",
        "1",
        "12"
      ],
      "correct": 0,
      "explanation": "Max = partitions."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Partition rules to remember",
      "question": "Which change increases the maximum number of active consumers in a group?",
      "options": [
        "Adding topic names",
        "Adding replicas only",
        "Adding partitions",
        "Adding producers"
      ],
      "correct": 2,
      "explanation": "Parallelism."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Partition rules to remember",
      "question": "What is a side effect of adding partitions to an existing keyed topic?",
      "options": [
        "Nothing changes",
        "Keys may map to different partitions, affecting ordering",
        "All data is deleted",
        "Consumers stop forever"
      ],
      "correct": 1,
      "explanation": "Key distribution."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Partition rules to remember",
      "question": "Where is ordering guaranteed?",
      "options": [
        "Across the whole topic",
        "Within a single partition",
        "Across the cluster",
        "Across consumer groups"
      ],
      "correct": 1,
      "explanation": "Rule 1."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Partition rules to remember",
      "question": "Records with the same key, using the default keyed partitioner, go where?",
      "options": [
        "Round-robin across all partitions",
        "To a random topic",
        "To every partition",
        "Normally to the same partition"
      ],
      "correct": 3,
      "explanation": "Rule 2."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Partition rules to remember",
      "question": "You need strict global ordering of every event. What's the trade-off?",
      "options": [
        "One partition, which limits parallelism to one consumer per group",
        "More partitions",
        "No consumers",
        "Turning off retention"
      ],
      "correct": 0,
      "explanation": "Trade-off."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Partition rules to remember",
      "question": "Order 1001's 'created' and 'paid' events used no key and landed in different partitions. What can go wrong?",
      "options": [
        "Nothing",
        "'paid' may be processed before 'created'",
        "Both are deleted",
        "They merge into one event"
      ],
      "correct": 1,
      "explanation": "Unkeyed ordering risk."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Partition rules to remember",
      "question": "Lag is high and the group already has one consumer per partition. Adding more consumers will:",
      "options": [
        "Halve the lag",
        "Double throughput",
        "Not help, since extra consumers sit idle",
        "Delete old events"
      ],
      "correct": 2,
      "explanation": "Partition cap."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka consumer groups",
      "question": "Two instances of the inventory service should share the orders workload. How?",
      "options": [
        "Run them in different groups",
        "Run one as a producer",
        "Run both in the same consumer group",
        "Use two topics"
      ],
      "correct": 2,
      "explanation": "Share work."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka consumer groups",
      "question": "Inventory and analytics both need every order. How?",
      "options": [
        "Use a separate consumer group for each",
        "Put them in one consumer group",
        "Let analytics read inventory's database",
        "Use one consumer for both"
      ],
      "correct": 0,
      "explanation": "Each group gets all."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka consumer groups",
      "question": "In a consumer group, how many members read a given partition at once?",
      "options": [
        "All members",
        "Two",
        "One",
        "None"
      ],
      "correct": 2,
      "explanation": "One per partition."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka consumer groups",
      "question": "A consumer in order-processors crashes. What happens to its partition?",
      "options": [
        "Another member of the group takes it over",
        "It's never read again",
        "It's deleted",
        "It moves to another topic"
      ],
      "correct": 0,
      "explanation": "Reassignment."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka consumer groups",
      "question": "A new group, audit-service, subscribes to orders. What does it process?",
      "options": [
        "Nothing, they were consumed",
        "Only events after other groups finish",
        "Half of the events",
        "The retained events independently of other groups"
      ],
      "correct": 3,
      "explanation": "Independent groups."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka consumer groups",
      "question": "In the course example, which consumer handles partition 0?",
      "options": [
        "Consumer 2",
        "Consumer 1",
        "Consumer 3",
        "All three"
      ],
      "correct": 1,
      "explanation": "Example."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka consumer groups",
      "question": "Which Kafka feature has no direct equivalent in IBM MQ or MSMQ?",
      "options": [
        "Producers",
        "Persistence",
        "Consumer groups",
        "Consumers"
      ],
      "correct": 2,
      "explanation": "Kafka-specific."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka consumer groups",
      "question": "One consumer group has 3 consumers on a 3-partition topic. A 4th group member joins. What does it do?",
      "options": [
        "Takes a share of every partition",
        "Doubles throughput",
        "Sits idle until a partition frees up",
        "Crashes the group"
      ],
      "correct": 2,
      "explanation": "Idle member."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka offsets",
      "question": "Each partition numbers its records from which offset?",
      "options": [
        "0",
        "1",
        "100",
        "It varies randomly"
      ],
      "correct": 0,
      "explanation": "Starts at 0."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka offsets",
      "question": "In the course example, what's at offset 3 in partition 0?",
      "options": [
        "Order 1010",
        "Order 1001",
        "Order 1004",
        "Order 1007"
      ],
      "correct": 0,
      "explanation": "Example."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka offsets",
      "question": "Offset 5 in partition 0 and offset 5 in partition 1 refer to what?",
      "options": [
        "The same record",
        "Two different records",
        "Nothing",
        "The same consumer"
      ],
      "correct": 1,
      "explanation": "Per partition."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka offsets",
      "question": "A consumer restarts after a crash. Where does it continue?",
      "options": [
        "Always from offset 0",
        "From its committed offset, subject to configuration and retention",
        "From the newest record only",
        "It can't continue"
      ],
      "correct": 1,
      "explanation": "Committed offset."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka offsets",
      "question": "A consumer processes records but never commits offsets, then restarts. What risk is there?",
      "options": [
        "It loses all data",
        "It skips the topic",
        "The broker crashes",
        "It may reprocess records it already handled"
      ],
      "correct": 3,
      "explanation": "Duplicates."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka offsets",
      "question": "A consumer commits an offset before processing, then crashes mid-processing. What risk is there?",
      "options": [
        "That record may be skipped (lost for this consumer)",
        "It's duplicated",
        "Nothing",
        "The topic is deleted"
      ],
      "correct": 0,
      "explanation": "Loss."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka offsets",
      "question": "Which concept does a consumer use to track its position?",
      "options": [
        "Replicas",
        "Brokers",
        "Topic names",
        "Offsets"
      ],
      "correct": 3,
      "explanation": "Offsets."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka offsets",
      "question": "What limits how far back a consumer can resume?",
      "options": [
        "The topic name",
        "Retention, since deleted records can't be read",
        "The broker's IP",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Subject to retention."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "What controls how long events stay in a topic?",
      "options": [
        "Topic and broker retention configuration",
        "How many consumers read them",
        "The producer's speed",
        "The event's colour"
      ],
      "correct": 0,
      "explanation": "Retention."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "A topic is set to keep data for 7 days. A new consumer starts on day 3. What can it read?",
      "options": [
        "Nothing",
        "Everything still within the 7-day window",
        "Only today's events",
        "Only events from day 8"
      ],
      "correct": 1,
      "explanation": "Within retention."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "Which retention concept limits a topic by how much space it uses?",
      "options": [
        "Retention time",
        "Retention size",
        "Log compaction",
        "Replication"
      ],
      "correct": 1,
      "explanation": "Size."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "Which retention concept keeps the latest record for each key?",
      "options": [
        "Retention size",
        "Retention time",
        "Partitioning",
        "Log compaction"
      ],
      "correct": 3,
      "explanation": "Compaction."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "Does reading an event remove it from Kafka?",
      "options": [
        "Yes",
        "Only for the first group",
        "No",
        "Only without a key"
      ],
      "correct": 2,
      "explanation": "Consumption doesn't delete."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "Why can Kafka replay events but a traditional queue usually can't?",
      "options": [
        "Kafka keeps consumed events until retention removes them; a queue removes received messages",
        "Queues are faster",
        "Kafka copies events to every consumer",
        "Queues don't store messages"
      ],
      "correct": 0,
      "explanation": "Key difference."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "A bug corrupted a consumer's output yesterday. The team fixes it. How can it rebuild the output?",
      "options": [
        "Ask producers to resend",
        "It's impossible",
        "Reset the consumer's offset and re-read retained events",
        "Restore the DLQ"
      ],
      "correct": 2,
      "explanation": "Replay."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "Which of these is a Kafka retention concept from the course?",
      "options": [
        "Queue depth",
        "Channel status",
        "Record deletion",
        "Active Directory"
      ],
      "correct": 2,
      "explanation": "Retention concepts."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "A customer profile topic only needs the latest profile per customer. Which retention approach fits?",
      "options": [
        "Very short retention time",
        "Replication factor 1",
        "Retention size 1 byte",
        "Log compaction"
      ],
      "correct": 3,
      "explanation": "Latest per key."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Consumer lag",
      "question": "Latest offset 10,000; committed offset 9,200. What's the lag?",
      "options": [
        "10,000",
        "19,200",
        "0",
        "About 800 records"
      ],
      "correct": 3,
      "explanation": "Difference."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Consumer lag",
      "question": "Lag rises steadily during a promotion. What does it tell you?",
      "options": [
        "Consumers can't keep up with producers",
        "Producers stopped",
        "The topic is empty",
        "Everything is faster"
      ],
      "correct": 0,
      "explanation": "Falling behind."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Consumer lag",
      "question": "What do you investigate when lag grows?",
      "options": [
        "Consumer throughput and partition assignment",
        "Queue path format",
        "Active Directory",
        "The topic's name"
      ],
      "correct": 0,
      "explanation": "Course table."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Consumer lag",
      "question": "Lag is high on one partition only. What could explain it?",
      "options": [
        "The cluster is down",
        "That partition's consumer is slow, stuck or overloaded by a hot key",
        "All consumers are idle",
        "Retention is too long"
      ],
      "correct": 1,
      "explanation": "Partition-specific."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Consumer lag",
      "question": "Lag drops to near zero after scaling. What does that confirm?",
      "options": [
        "The topic was deleted",
        "Producers stopped",
        "Consumers are keeping up again",
        "Retention expired"
      ],
      "correct": 2,
      "explanation": "Healthy."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Consumer lag",
      "question": "Which IBM MQ metric is the closest analogue of Kafka consumer lag?",
      "options": [
        "Channel status",
        "Listener port",
        "Queue manager name",
        "Queue depth"
      ],
      "correct": 3,
      "explanation": "Build-up."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Consumer lag",
      "question": "Lag is rising and consumers are already one per partition. What's a valid fix?",
      "options": [
        "Add idle consumers",
        "Rename the topic",
        "Add partitions with more consumers, or make processing faster",
        "Lower the replication factor"
      ],
      "correct": 2,
      "explanation": "Scale."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Why should you know this?",
      "question": "A team keys orders by order ID. Which property does that give them?",
      "options": [
        "Global ordering of all orders",
        "Events for each order stay in sequence within one partition",
        "No duplicates ever",
        "Automatic deletion"
      ],
      "correct": 1,
      "explanation": "Keying."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Why should you know this?",
      "question": "Why does a crashed consumer not start from scratch?",
      "options": [
        "Kafka copies its memory",
        "It resumes from its committed offset",
        "Producers resend",
        "It always starts from scratch"
      ],
      "correct": 1,
      "explanation": "Offsets."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka consumer groups",
      "question": "Which setup gives three services each their own full copy of the orders stream?",
      "options": [
        "One consumer group with three members",
        "One shared consumer",
        "Three partitions with no groups",
        "Three different consumer groups"
      ],
      "correct": 3,
      "explanation": "Separate groups."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Partition rules to remember",
      "question": "Which statement is correct?",
      "options": [
        "More partitions guarantee global ordering",
        "More partitions allow more parallel consumers but can affect ordering and key distribution",
        "Partitions have no effect on consumers",
        "Partitions are the same as topics"
      ],
      "correct": 1,
      "explanation": "Rule 4."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka offsets",
      "question": "Offsets are positions within what?",
      "options": [
        "A cluster",
        "A consumer group",
        "A partition",
        "A broker's disk only"
      ],
      "correct": 2,
      "explanation": "Definition."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "Retention removed events older than 3 days. A consumer whose committed offset pointed to a 5-day-old event restarts. What happens?",
      "options": [
        "It can't resume there; that data is gone",
        "It reads the deleted events",
        "It crashes the broker",
        "Nothing changes"
      ],
      "correct": 0,
      "explanation": "Subject to retention."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Consumer lag",
      "question": "How is consumer lag defined in the course?",
      "options": [
        "The network delay to the broker",
        "The time to create a topic",
        "The difference between the latest available records and the consumer's progress",
        "The size of each message"
      ],
      "correct": 2,
      "explanation": "Definition."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka partitions",
      "question": "Partitions help Kafka distribute what?",
      "options": [
        "Passwords",
        "Topic names",
        "Consumer licences",
        "Storage and processing"
      ],
      "correct": 3,
      "explanation": "Distribution."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Partition rules to remember",
      "question": "A topic has 8 partitions. What's the most consumers one group can actively use?",
      "options": [
        "1",
        "8",
        "16",
        "Unlimited"
      ],
      "correct": 1,
      "explanation": "Max = partitions."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "Which is NOT a retention concept listed in the course?",
      "options": [
        "Retention time",
        "Channel status",
        "Log compaction",
        "Consumer offsets"
      ],
      "correct": 1,
      "explanation": "IBM MQ term."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka offsets",
      "question": "Which statement about committed offsets is correct?",
      "options": [
        "They let a consumer resume where it left off",
        "They delete events",
        "They create partitions",
        "They replace replication"
      ],
      "correct": 0,
      "explanation": "Purpose."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Consumer lag",
      "question": "Which Kafka monitoring metric directly shows consumers falling behind?",
      "options": [
        "Consumer lag",
        "Broker count",
        "Topic name length",
        "Replication factor"
      ],
      "correct": 0,
      "explanation": "Metric."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka consumer groups",
      "question": "If a second consumer group subscribes to a topic, does it affect the first group's progress?",
      "options": [
        "Yes, it resets the first group",
        "No, each group tracks its own offsets",
        "Yes, it halves its events",
        "It deletes the first group"
      ],
      "correct": 1,
      "explanation": "Independent offsets."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka partitions",
      "question": "Orders 1001 and 1004 are in partition 0. In what order will a consumer read them?",
      "options": [
        "Random order",
        "1004 then 1001",
        "At the same time",
        "1001 then 1004, the order they were written to the partition"
      ],
      "correct": 3,
      "explanation": "Partition order."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "Why is replay useful when launching a new reporting service?",
      "options": [
        "It can process historical events still in retention",
        "It makes producers faster",
        "It deletes old reports",
        "It avoids consumer groups"
      ],
      "correct": 0,
      "explanation": "Replay value."
    }
  ]
};
