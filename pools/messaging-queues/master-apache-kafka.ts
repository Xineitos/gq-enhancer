import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "messaging-queues",
  "domain": "apache-kafka",
  "idPrefix": "msg.m.kafka",
  "questions": ([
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
      "options": ["A Windows queue service for local apps", "A distributed platform for streaming events", "A relational database with change logs", "A web framework for event-driven sites"],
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
      "options": ["Batch printing of order slips", "Event-driven microservices communication", "Compressing files between services", "Image editing on upload"],
      "correct": 1,
      "explanation": "Event-driven."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "What is Apache Kafka?",
      "question": "A dashboard shows live sales per minute computed from events. Which Kafka use is this?",
      "options": ["Long-term tape backup of events", "Static HTML hosting for dashboards", "Streaming analytics in real time", "Password storage for the dashboard"],
      "correct": 2,
      "explanation": "Real-time."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "What is Apache Kafka?",
      "question": "What happens to a Kafka event after one consumer reads it?",
      "options": ["It's deleted immediately", "It stays until retention removes it", "It moves to a dead-letter topic", "It's sent back to the producer"],
      "correct": 1,
      "explanation": "Retention."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "What is Apache Kafka?",
      "question": "Unlike a traditional queue, what can several Kafka consumers do with the same events?",
      "options": ["Read them independently, within retention", "Only one consumer can ever read them", "They must share a single copy between them", "They must read in lockstep with each other"],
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
      "options": ["Consumers kept their own copies", "The producer resent everything", "Offsets store the data", "It was replicated to another broker"],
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
      "options": ["kafka-topics.sh --bootstrap-server localhost:9092 --create --topic payments --partitions 6 --replication-factor 3", "kafka-topics.sh --bootstrap-server localhost:9092 --create --topic payments --partitions 3 --replication-factor 6", "kafka-topics.sh --bootstrap-server localhost:9092 --alter --topic payments --partitions 6 --replication-factor 3", "kafka-console-producer.sh --bootstrap-server localhost:9092 --create --topic payments --partitions 6"],
      "correct": 0,
      "explanation": "kafka-topics.sh --create."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Creating and inspecting a topic",
      "question": "Which command shows how many partitions and replicas the payments topic has?",
      "options": ["kafka-topics.sh --bootstrap-server localhost:9092 --list", "kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic payments", "kafka-topics.sh --bootstrap-server localhost:9092 --describe --topic payments", "kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe"],
      "correct": 2,
      "explanation": "Describe."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Creating and inspecting a topic",
      "question": "Which command lists all topics on the broker?",
      "options": ["kafka-topics.sh --bootstrap-server localhost:9092 --describe", "kafka-console-producer.sh --bootstrap-server localhost:9092 --list", "kafka-topics.sh --bootstrap-server localhost:9092 --list", "kafka-consumer-groups.sh --bootstrap-server localhost:9092 --list"],
      "correct": 2,
      "explanation": "List."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Creating and inspecting a topic",
      "question": "A learner creates a topic with replication factor 1 on a single broker. Is that OK?",
      "options": ["Yes — it's ideal for production", "No — Kafka won't allow it", "Fine for learning; not for resilient prod", "Only if the topic has 1 partition"],
      "correct": 2,
      "explanation": "Course note."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Creating and inspecting a topic",
      "question": "Why would replication factor 3 need at least 3 brokers?",
      "options": ["It doesn't — one broker is enough", "Each copy must sit on a different broker", "Topics need three separate names", "Consumers need three groups to read"],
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
      "options": ["kafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders", "kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders", "kafka-topics.sh --bootstrap-server localhost:9092 --produce --topic orders", "kafka-producer-perf-test.sh --bootstrap-server localhost:9092 --topic orders"],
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
      "options": ["kafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning", "kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning", "kafka-topics.sh --bootstrap-server localhost:9092 --describe --topic orders --from-beginning", "kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --offset latest"],
      "correct": 1,
      "explanation": "From beginning."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Consuming Kafka messages",
      "question": "You run the console consumer without --from-beginning on a busy topic. What does it typically show?",
      "options": ["Every past event in the topic", "Only new events from now on", "Nothing, ever, until restarted", "Events already deleted by retention"],
      "correct": 1,
      "explanation": "Latest by default."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Consuming Kafka messages",
      "question": "Two teams both run the console consumer with --from-beginning. Do they see the same events?",
      "options": ["Only the first team sees them", "They split the events between them", "Neither sees anything at all", "Yes — each reads them independently"],
      "correct": 3,
      "explanation": "Independent."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Consuming Kafka messages",
      "question": "After consuming, a learner checks the topic again. Are the events gone?",
      "options": ["No — they stay until retention", "Yes — consumed events are deleted", "Only the last one remains", "They move to a dead-letter topic"],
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
      "options": ["Delete the topic and recreate it", "Restart the broker to apply it", "Create a consumer group in AD", "List the topics, then describe it"],
      "correct": 3,
      "explanation": "Order of exercises."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Practical lab: Kafka topics",
      "question": "Which tools does the Kafka lab rely on?",
      "options": ["MQSC commands and runmqsc", "PowerShell MSMQ cmdlets", "The Kafka CLI tools in a terminal", "A web browser, and nothing else"],
      "correct": 2,
      "explanation": "Lab tools."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Practical lab: Kafka topics",
      "question": "Why does the Kafka lab end by investigating offsets?",
      "options": ["To see each record's position in its partition", "To delete the topic once the lab is over", "To create a new broker for the cluster", "To configure TLS between the clients"],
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
      "options": ["It's exactly the same queue model", "It has no consumers, only producers", "It's a retained, partitioned log with groups", "It only runs on Windows Server hosts"],
      "correct": 2,
      "explanation": "Different model."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Why should you know this?",
      "question": "A new fraud model must be trained on last week's events. Which Kafka property makes this possible?",
      "options": ["Point-to-point delivery", "Message expiry", "Retention, so events replay", "Queue depth"],
      "correct": 2,
      "explanation": "Replay."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "What is Apache Kafka?",
      "question": "Which statement is true?",
      "options": ["Kafka retains by policy; consumers track their position", "Kafka deletes each event once it's been read", "Kafka works without any producers at all", "Kafka requires Active Directory to run"],
      "correct": 0,
      "explanation": "Core idea."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Kafka architecture",
      "question": "Consumer group vs topic: which is the stream of events and which is a set of readers?",
      "options": ["Both are streams of events", "The consumer group is the stream", "Neither — both are readers", "Topic: the stream; group: the readers"],
      "correct": 3,
      "explanation": "Roles."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Creating and inspecting a topic",
      "question": "kafka-topics.sh --describe shows 'ReplicationFactor: 1'. What risk does that carry in production?",
      "options": ["Too many copies of each partition", "Consumers reading faster than expected", "No risk — one copy is enough", "Data loss if that broker fails"],
      "correct": 3,
      "explanation": "Single copy."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Understanding Kafka topics",
      "question": "A topic named notifications carries email and SMS events. Who produces to it?",
      "options": ["Only the broker itself", "Only the consumer group", "Active Directory, on a schedule", "Any service sending notifications"],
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
      "options": ["Merging spreadsheets from each team by hand", "Emailing CSV extracts to each system daily", "Moving data between systems as event streams", "Printing reports for each downstream team"],
      "correct": 2,
      "explanation": "Integration."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Producing Kafka messages",
      "question": "What does the console producer do with each line you press Enter on?",
      "options": ["Deletes it from the topic", "Sends it to a dead-letter topic", "Prints it locally and nothing else", "Publishes it as a record"],
      "correct": 3,
      "explanation": "Publish."
    },
    {
      "topic": "kafka-fundamentals-and-topics",
      "section": "Consuming Kafka messages",
      "question": "The console consumer shows events from all three partitions mixed together. Why might they appear out of the order they were sent?",
      "options": ["Order is only guaranteed within a partition", "Kafka shuffles every event at random", "The console consumer is broken", "The producer sent them backwards"],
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
      "options": ["The replication factor", "The broker count", "The committed offset", "The topic name"],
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
      "options": ["An IBM MQ channel is started and running", "An MSMQ private queue is created and secured", "A topic is made; events produced and consumed", "A database is restored from last night's backup"],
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
      "options": ["Into one global sequence across brokers", "Into four separate topics with one name", "Into four consumer groups that read it", "Into 4 ordered logs spread across brokers"],
      "correct": 3,
      "explanation": "Partitions."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka partitions",
      "question": "Why does Kafka split topics into partitions?",
      "options": ["To guarantee global ordering", "To spread storage and processing", "To delete events faster", "To avoid needing producers"],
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
      "options": ["Yes — every partition gets a copy", "Only events that have a key", "No — each goes to one partition", "Only for small topics"],
      "correct": 2,
      "explanation": "One partition."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Partition rules to remember",
      "question": "All updates for account A-17 must be processed in order. What do you do?",
      "options": ["Use A-17 as the key so they share a partition", "Use a random key so load is spread evenly", "Create a separate topic for each update", "Set the replication factor to 1 for speed"],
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
      "options": ["Nothing changes for existing keys", "Keys may move partitions, affecting order", "All existing data is deleted", "Consumers stop permanently"],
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
      "options": ["One partition — one consumer per group", "More partitions, one per event type", "No consumers until it's all written", "Turning off retention entirely"],
      "correct": 0,
      "explanation": "Trade-off."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Partition rules to remember",
      "question": "Order 1001's 'created' and 'paid' events used no key and landed in different partitions. What can go wrong?",
      "options": ["Nothing — Kafka orders them for you", "'paid' may be processed before 'created'", "Both are deleted as duplicates", "They merge into a single event"],
      "correct": 1,
      "explanation": "Unkeyed ordering risk."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Partition rules to remember",
      "question": "Lag is high and the group already has one consumer per partition. Adding more consumers will:",
      "options": ["Halve the lag right away", "Double the throughput", "Not help — extras sit idle", "Delete the oldest events"],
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
      "options": ["Another group member takes it over", "It's never read again by anyone", "It's deleted along with its events", "It moves to another topic for safety"],
      "correct": 0,
      "explanation": "Reassignment."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka consumer groups",
      "question": "A new group, audit-service, subscribes to orders. What does it process?",
      "options": ["Nothing — the events were already consumed", "Only events after other groups finish", "Half of the events, shared with others", "The retained events, independently"],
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
      "options": ["Always from offset 0 of the partition", "Its committed offset, within retention", "The newest record, skipping the rest", "It can't continue once it crashed"],
      "correct": 1,
      "explanation": "Committed offset."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka offsets",
      "question": "A consumer processes records but never commits offsets, then restarts. What risk is there?",
      "options": ["It loses all its data", "It skips the topic", "The broker crashes", "It may reprocess records"],
      "correct": 3,
      "explanation": "Duplicates."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Understanding Kafka offsets",
      "question": "A consumer commits an offset before processing, then crashes mid-processing. What risk is there?",
      "options": ["That record may be skipped", "The record is duplicated", "Nothing happens", "The topic is deleted"],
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
      "options": ["The topic's name", "Retention — deleted data is gone", "The broker's IP address", "Nothing — it can always resume"],
      "correct": 1,
      "explanation": "Subject to retention."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "What controls how long events stay in a topic?",
      "options": ["Topic and broker retention config", "How many consumers read them", "How fast the producer sends", "The event's priority level"],
      "correct": 0,
      "explanation": "Retention."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "A topic is set to keep data for 7 days. A new consumer starts on day 3. What can it read?",
      "options": ["Nothing from before it started", "Everything within the 7-day window", "Only today's events", "Only events from day 8 on"],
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
      "options": ["Kafka keeps consumed events until retention; queues remove them", "Queues are faster, so they don't need to keep messages", "Kafka copies every event to each consumer's own store", "Queues don't store messages at any point in time"],
      "correct": 0,
      "explanation": "Key difference."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "A bug corrupted a consumer's output yesterday. The team fixes it. How can it rebuild the output?",
      "options": ["Ask every producer to resend yesterday's data", "It's impossible once the output is corrupted", "Reset its offset; re-read retained events", "Restore the data from the dead-letter queue"],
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
      "options": ["10,000 records", "19,200 records", "0 records", "About 800 records"],
      "correct": 3,
      "explanation": "Difference."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Consumer lag",
      "question": "Lag rises steadily during a promotion. What does it tell you?",
      "options": ["Consumers can't keep up with producers", "Producers have stopped sending events", "The topic has emptied out completely", "Everything is running faster than usual"],
      "correct": 0,
      "explanation": "Falling behind."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Consumer lag",
      "question": "What do you investigate when lag grows?",
      "options": ["Consumer throughput and partition assignment", "The queue path format on each host", "Active Directory group membership", "The topic's name and description"],
      "correct": 0,
      "explanation": "Course table."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Consumer lag",
      "question": "Lag is high on one partition only. What could explain it?",
      "options": ["The whole Kafka cluster is down", "That partition's consumer is slow or has a hot key", "All the consumers in the group are idle", "Retention on that topic is set too long"],
      "correct": 1,
      "explanation": "Partition-specific."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Consumer lag",
      "question": "Lag drops to near zero after scaling. What does that confirm?",
      "options": ["The topic was deleted", "Producers stopped sending", "Consumers are keeping up again", "Retention expired the backlog"],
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
      "options": ["Add more idle consumers to the group", "Rename the topic so the lag resets", "More partitions and consumers, or faster processing", "Lower the replication factor to speed up reads"],
      "correct": 2,
      "explanation": "Scale."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Why should you know this?",
      "question": "A team keys orders by order ID. Which property does that give them?",
      "options": ["Global ordering of all orders", "Each order's events stay in sequence", "No duplicates are ever delivered", "Old orders are deleted automatically"],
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
      "options": ["More partitions guarantee global ordering across the whole topic", "More partitions: more parallel consumers, but ordering/key spread can change", "Partitions have no effect on how consumers in a group share the work", "Partitions are just another name for topics within a Kafka cluster"],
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
      "options": ["It can't resume there; that data is gone", "It reads the deleted events anyway", "It crashes the broker on restart", "Nothing changes — it carries on"],
      "correct": 0,
      "explanation": "Subject to retention."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Consumer lag",
      "question": "How is consumer lag defined in the course?",
      "options": ["The network round-trip delay to the broker", "The time it takes to create a new topic", "Latest available records minus the consumer's progress", "The average size of each message in bytes"],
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
      "options": ["They let a consumer resume where it left off", "They delete events that have been read", "They create new partitions as needed", "They replace the need for replication"],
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
      "options": ["In a random order", "1004, then 1001", "Both at the same time", "1001 then 1004, as written"],
      "correct": 3,
      "explanation": "Partition order."
    },
    {
      "topic": "partitions-consumer-groups-offsets-and-retention",
      "section": "Kafka retention",
      "question": "Why is replay useful when launching a new reporting service?",
      "options": ["It can process historical events still retained", "It makes the producers send faster", "It deletes the old reports automatically", "It avoids needing consumer groups"],
      "correct": 0,
      "explanation": "Replay value."
    },

    // 2026-12-12: replacement set.
    {"topic":"kafka-fundamentals-and-topics","section":"Creating and inspecting a topic","question":"This topic was created in a single-broker training setup. Broker 1's disk then fails for good. What happens to the payments data?","options":["Only partition 0 is lost; partitions 1 to 3 survive","All four partitions are lost; each had one copy on broker 1","Another broker takes over as leader for each partition","Consumers rebuild the partitions from their committed offsets"],"correct":1,"explanation":"ReplicationFactor 1 means one copy of each partition, and every Replicas list shows only broker 1. Losing that disk loses all four partitions, which is why RF 1 is for learning only.","code":"$ kafka-topics.sh \\\n    --bootstrap-server localhost:9092 \\\n    --create \\\n    --topic payments \\\n    --partitions 4 \\\n    --replication-factor 1\nCreated topic payments.\n$ kafka-topics.sh --bootstrap-server localhost:9092 \\\n    --describe --topic payments\nTopic: payments  PartitionCount: 4  ReplicationFactor: 1\n  Partition: 0  Leader: 1  Replicas: 1  Isr: 1\n  Partition: 1  Leader: 1  Replicas: 1  Isr: 1\n  Partition: 2  Leader: 1  Replicas: 1  Isr: 1\n  Partition: 3  Leader: 1  Replicas: 1  Isr: 1"},
    {"topic":"kafka-fundamentals-and-topics","section":"Creating and inspecting a topic","question":"The training environment has a single broker. Which change lets the create command succeed?","options":["Use --partitions 1 so the three copies fit on one broker","Run --describe on orders first so the cluster sees it","Use --replication-factor 1, as copies can't exceed brokers","Add --from-beginning so the replicas are made later"],"correct":2,"explanation":"The replication factor is how many copies of each partition the cluster keeps, and it cannot be more than the number of brokers. On one broker only a replication factor of 1 works.","code":"$ kafka-topics.sh --bootstrap-server localhost:9092 --list\norders\n$ kafka-topics.sh \\\n    --bootstrap-server localhost:9092 \\\n    --create \\\n    --topic payments \\\n    --partitions 3 \\\n    --replication-factor 3\nError while executing topic command : Replication factor: 3\nlarger than available brokers: 1."},
    {"topic":"kafka-fundamentals-and-topics","section":"Producing Kafka messages","question":"How many records did this console producer session add to the orders topic?","options":["5, one record per JSON object typed","3, because the PAID line replaces the 1002 record","0, as nothing is sent until the producer exits","4, because each typed line becomes one record"],"correct":3,"explanation":"The console producer turns each line into one record, so the line holding two JSON objects is still a single record. Kafka also keeps both 1002 records; nothing is replaced.","code":"$ kafka-console-producer.sh \\\n    --bootstrap-server localhost:9092 \\\n    --topic orders\n>{\"orderId\":\"1001\",\"status\":\"CREATED\"}\n>{\"orderId\":\"1002\",\"status\":\"CREATED\"}\n>{\"orderId\":\"1003\",\"status\":\"CREATED\"} {\"orderId\":\"1004\",\"status\":\"CREATED\"}\n>{\"orderId\":\"1002\",\"status\":\"PAID\"}\n>^C"},
    {"topic":"kafka-fundamentals-and-topics","section":"Consuming Kafka messages","question":"Terminal 2 shows nothing even though the records were produced. Why?","options":["It only shows records published after it started; add --from-beginning","The records were removed when terminal 1 stopped typing","Records can only be read by the terminal that produced them","The consumer must name a partition before it prints anything"],"correct":0,"explanation":"Without --from-beginning the console consumer prints only new records. The two orders were produced at 09:00, before it started, so it waits; --from-beginning reads all retained records.","code":"# terminal 1, 09:00\n$ kafka-console-producer.sh --bootstrap-server localhost:9092 \\\n    --topic orders\n>{\"orderId\":\"1001\",\"status\":\"CREATED\"}\n>{\"orderId\":\"1002\",\"status\":\"CREATED\"}\n\n# terminal 2, 09:05\n$ kafka-console-consumer.sh \\\n    --bootstrap-server localhost:9092 \\\n    --topic orders\n(no output after two minutes)"},
    {"topic":"kafka-fundamentals-and-topics","section":"Consuming Kafka messages","question":"The orders topic keeps events for 7 days and nothing else is produced. What does the second run print?","options":["Nothing, because the first run removed the three events","The same three events again, as reading doesn't remove them","Only 1003, the last event the first run printed","An error saying the orders topic is now empty"],"correct":1,"explanation":"Consuming does not remove events from a Kafka topic; they stay until retention removes them. A second --from-beginning run reads all three retained events again.","code":"$ kafka-console-consumer.sh --bootstrap-server localhost:9092 \\\n    --topic orders --from-beginning\n{\"orderId\":\"1001\",\"status\":\"CREATED\"}\n{\"orderId\":\"1002\",\"status\":\"CREATED\"}\n{\"orderId\":\"1003\",\"status\":\"CREATED\"}\n^CProcessed a total of 3 messages\n\n# one minute later\n$ kafka-console-consumer.sh --bootstrap-server localhost:9092 \\\n    --topic orders --from-beginning"},
    {"topic":"kafka-fundamentals-and-topics","section":"What is Apache Kafka?","question":"A developer wrote these notes while moving order events from MSMQ to Kafka. Which numbered line is wrong for Kafka?","options":["Line 4","Line 5","Line 6","Line 7"],"correct":1,"explanation":"In Kafka, reading an event does not remove it; consumers read retained events independently. Lines 1 and 2 describe MSMQ correctly, and lines 4, 6 and 7 describe Kafka correctly.","code":"Migration notes: order events, MSMQ to Kafka\n1. Today billing receives each order message from OrderQueue.\n2. Once billing receives it, the message is gone from the queue.\n3. Plan: billing, shipping and analytics read the orders topic.\n4. Each service reads the order events independently.\n5. Billing reading an event removes it for shipping.\n6. Events stay until the retention policy removes them.\n7. A late service can still read events that are retained.\n8. The producer publishes each order once to the topic."},
    {"topic":"kafka-fundamentals-and-topics","section":"Kafka architecture","question":"A platform inventory labels the parts of a Kafka setup. Which pair of labels is correct?","options":["kafka01 is a cluster; shop-kafka is a broker","orders-0 is a partition; billing-app is a consumer","orders is a partition; orders-0 is a topic","order-service is a consumer; billing is a producer"],"correct":1,"explanation":"Brokers are the servers (kafka01..03) and the cluster is them together (shop-kafka). orders is the topic, orders-0 a partition, order-service a producer, billing-app a consumer and billing its consumer group.","code":"Platform inventory: shop events\nkafka01, kafka02, kafka03 : servers that store and serve events\nshop-kafka                : the three servers working as one\norders                    : named category of order events\norders-0, orders-1        : ordered portions of orders\norder-service             : publishes OrderCreated events\nbilling-app               : reads OrderCreated events\nbilling                   : billing-app instances sharing orders"},
    {"topic":"kafka-fundamentals-and-topics","section":"Kafka architecture","question":"Broker 2 stops responding at 03:10. What happens to partition 0 of orders?","options":["It is lost, because its leader copy was on broker 2","It stops serving until broker 2 comes back online","All three partitions stop, as broker 2 holds a copy of each","A copy on broker 3 or broker 1 takes over; no data is lost"],"correct":3,"explanation":"Replication keeps copies of each partition on other brokers. One copy is the leader; the followers on brokers 3 and 1 can take over when broker 2 fails, so the data survives.","code":"$ kafka-topics.sh --bootstrap-server kafka01:9092 \\\n    --describe --topic orders\nTopic: orders  PartitionCount: 3  ReplicationFactor: 3\n  Partition: 0  Leader: 2  Replicas: 2,3,1  Isr: 2,3,1\n  Partition: 1  Leader: 3  Replicas: 3,1,2  Isr: 3,1,2\n  Partition: 2  Leader: 1  Replicas: 1,2,3  Isr: 1,2,3\n\n03:10  broker 2 stops responding\n03:10  brokers 1 and 3 still running"},
    {"topic":"kafka-fundamentals-and-topics","section":"Creating and inspecting a topic","question":"A team copies the lab's create command, with --replication-factor 1, into the runbook for a 3-broker production cluster. What is the problem?","options":["The command fails, since RF 1 needs a single-broker cluster","Each partition has one copy, so losing its broker loses its data","RF 1 limits the topic to a single consumer group at a time","RF 1 makes the topic keep only the latest record per key"],"correct":1,"explanation":"The lesson says a replication factor of 1 is fine for a single-broker learning setup but not for a resilient production cluster: with one copy, a broker failure loses that partition's data."},
    {"topic":"kafka-fundamentals-and-topics","section":"Creating and inspecting a topic","question":"Which conclusion does this output support?","options":["The cluster has four brokers, one for each topic","orders holds exactly 3 records, one per partition","payments must also have 3 partitions, like orders","orders has 3 partitions, all led by broker 1"],"correct":3,"explanation":"--list shows the topic names and --describe shows partitions and replicas. Every orders partition lists Leader 1; nothing here gives record counts, broker counts or the payments layout.","code":"$ kafka-topics.sh --bootstrap-server localhost:9092 --list\ncustomers\ninventory\norders\npayments\n$ kafka-topics.sh --bootstrap-server localhost:9092 \\\n    --describe --topic orders\nTopic: orders  PartitionCount: 3  ReplicationFactor: 1\n  Partition: 0  Leader: 1  Replicas: 1  Isr: 1\n  Partition: 1  Leader: 1  Replicas: 1  Isr: 1\n  Partition: 2  Leader: 1  Replicas: 1  Isr: 1"},
    {"topic":"kafka-fundamentals-and-topics","section":"Practical lab: Kafka topics","question":"Compared with the lab's exercise order, which step in this log is out of place?","options":["Step 4 belongs before the producer is started","Step 5 belongs after the topic is described","Step 7 belongs before the events are published","Step 8 belongs first, before connecting"],"correct":0,"explanation":"The lab goes connect, create the topic with three partitions, list, describe, start a producer, publish, start a consumer, retrieve, then investigate offsets. Creating the topic comes before producing to it.","code":"Lab log: Kafka topics\n1. Connected to the broker at localhost:9092\n2. Started a console producer on orders\n3. Published three order events\n4. Created the orders topic with 3 partitions\n5. Listed the topics\n6. Described the orders topic\n7. Started a consumer and retrieved the events\n8. Investigated the topic offsets"},
    {"topic":"kafka-fundamentals-and-topics","section":"Practical lab: Kafka topics","question":"A learner hits this on a lab machine. What should be fixed first?","options":["Create the orders topic so that --list has output","Add --from-beginning to the list command","Install a Java runtime suited to the Kafka distribution","Raise the replication factor to match the broker count"],"correct":2,"explanation":"The Kafka command-line tools run on Java, and the lab lists a Java runtime as a prerequisite. The tool fails before it reaches the broker because java is missing.","code":"Lab machine checks\n[ok] Kafka tools unpacked in /opt/kafka/bin\n[ok] Terminal access\n[ok] Training broker prepared by the trainer at kafka-lab:9092\n[..] Topic to create: orders (3 partitions)\n$ kafka-topics.sh --bootstrap-server kafka-lab:9092 --list\n/opt/kafka/bin/kafka-run-class.sh: line 342: exec: java: not found\n$ java -version\nbash: java: command not found"},
    {"topic":"kafka-fundamentals-and-topics","section":"Understanding Kafka topics","question":"The shop uses the topics orders, payments, customers, inventory and notifications. Which mapping follows the lesson's topic naming?","options":["E2 to payments and E4 to customers","E3 to payments and E4 to inventory","E1 to inventory and E3 to notifications","E2 to customers and E5 to inventory"],"correct":1,"explanation":"Topics are named after the business events they carry: payments for PaymentCaptured, inventory for StockReserved, customers for CustomerRegistered and notifications for EmailSent.","code":"Events emitted by the online shop today\nId  Event               Key fields\nE1  CustomerRegistered  customerId=C77\nE2  OrderPlaced         orderId=1001 total=59.90\nE3  PaymentCaptured     orderId=1001 amount=59.90\nE4  StockReserved       sku=SKU-9 qty=2\nE5  EmailSent           customerId=C77 template=welcome\nEach event goes to the topic named after its kind of data."},
    {"topic":"kafka-fundamentals-and-topics","section":"What is Apache Kafka?","question":"A platform review lists proposed Kafka uses. Which labels match the lesson's list of uses?","options":["A is log aggregation; D is data integration","A is application monitoring; C is log aggregation","B is log aggregation; E is data integration","C is streaming analytics; D is microservices"],"correct":0,"explanation":"Collecting logs from many servers is log aggregation and moving data between systems is data integration. C is microservices communication, B real-time processing and E streaming analytics.","code":"Proposed Kafka uses: platform review\nUse  Proposal\nA    400 web servers send log lines to one app-logs topic\nB    A fraud check reads card events seconds after each swipe\nC    Order, payment and stock services react to each other's events\nD    CRM records are copied to the data lake via a customers topic\nE    A dashboard shows live sales per minute using order events\nEach team wants to know which Kafka use its proposal is."},
    {"topic":"kafka-fundamentals-and-topics","section":"Consuming Kafka messages","question":"Why does the consumer print nothing?","options":["--from-beginning skips records produced in the last minute","The record was removed when the producer was stopped","It reads the topic order, but the event went to orders","The consumer needs --partitions 3 to find the record"],"correct":2,"explanation":"The consumer's --topic is order, not orders, so it is reading a different topic. Records go to the topic named by --topic, and the orders record is still retained.","code":"$ kafka-topics.sh --bootstrap-server localhost:9092 --list\norders\npayments\n$ kafka-console-producer.sh --bootstrap-server localhost:9092 \\\n    --topic orders\n>{\"orderId\":\"2001\",\"status\":\"CREATED\"}\n>^C\n$ kafka-console-consumer.sh --bootstrap-server localhost:9092 \\\n    --topic order --from-beginning\n(no output)"},
    {"topic":"kafka-fundamentals-and-topics","section":"Creating and inspecting a topic","question":"The tools run on a learner's laptop, and the broker runs on another server. What is wrong?","options":["The port should be changed to 9029 for a remote broker","It points at localhost; use --bootstrap-server kafka01.internal:9092","--list needs a --topic option to know what to show","The laptop must have a topic created before it can list"],"correct":1,"explanation":"--bootstrap-server is the address of the broker the tool connects to first. localhost means this machine, and the laptop has no broker, so the address must name kafka01.internal.","code":"Environment sheet\n  Kafka broker : kafka01.internal, port 9092\n  Laptop       : Kafka command-line tools only, no broker\n\n$ kafka-topics.sh \\\n    --bootstrap-server localhost:9092 \\\n    --list\nWARN Connection to node -1 (localhost/127.0.0.1:9092)\ncould not be established. Broker may not be available."},
    {"topic":"kafka-fundamentals-and-topics","section":"Kafka architecture","question":"Which statement about Kafka's architecture is false?","options":["A cluster is a collection of Kafka brokers","A consumer group shares a topic's partitions among consumers","An offset gives a record's position across the whole topic","Replication keeps copies of partitions on other brokers"],"correct":2,"explanation":"An offset is the position of a record within a partition, not across the topic. The other three statements match the lesson's list of Kafka parts."},
    {"topic":"kafka-fundamentals-and-topics","section":"Why should you know this?","question":"Payment, inventory and analytics all need every order event. Which design fits how the lesson says Kafka is used?","options":["One queue per service, with the order service sending each a copy","One orders topic, read by a single consumer that forwards events","One orders topic that payment, inventory and analytics each read","One orders topic per day, deleted once all three have read it"],"correct":2,"explanation":"The lesson's first use case is an order service publishing to orders while payment, inventory and analytics each read the same events. Reading does not remove them, so no copies are needed."},
    {"topic":"kafka-fundamentals-and-topics","section":"Why should you know this?","question":"Why can a reporting service that starts next month still read last week's order events?","options":["Kafka keeps events for the retention period, even after other reads","The order service republishes old events when a new reader joins","Kafka holds every event until each known service has read it","The reporting service copies events from the payment service"],"correct":0,"explanation":"Kafka retains events for the configured retention period regardless of who has read them, so a late reader can catch up on what is still retained."},
    {"topic":"kafka-fundamentals-and-topics","section":"Producing Kafka messages","question":"Which fix makes this producer command work?","options":["Add --from-beginning so the producer knows where to write","Add --partitions 3 so the records have somewhere to land","Replace localhost:9092 with the topic name orders","Add --topic orders so each line goes to the orders topic"],"correct":3,"explanation":"Records go to the topic named by --topic, and the command left it out. The lesson's producer command passes both --bootstrap-server and --topic orders.","code":"$ kafka-console-producer.sh \\\n    --bootstrap-server localhost:9092\nMissing required argument \"[topic]\"\nOption                     Description\n------                     -----------\n--bootstrap-server         REQUIRED: The server(s) to connect to.\n--topic                    REQUIRED: The topic id to produce\n                             messages to."},
    {"topic":"kafka-fundamentals-and-topics","section":"Practical lab: Kafka topics","question":"At the end of the lab a learner investigates offsets with this command. Which offset does the record in partition 1 have?","options":["0, since each partition numbers its records from 0","1, as shown by orders:1:1 for that partition","3, the total number of records in the topic","1001, the first order ID that was typed"],"correct":0,"explanation":"Each partition got one record, and offsets start at 0 in every partition. The next offset to be written is therefore 1, so the stored record sits at offset 0.","code":"$ kafka-console-producer.sh --bootstrap-server localhost:9092 \\\n    --topic orders\n>{\"orderId\":\"1001\",\"status\":\"CREATED\"}\n>{\"orderId\":\"1002\",\"status\":\"CREATED\"}\n>{\"orderId\":\"1003\",\"status\":\"CREATED\"}\n>^C\n$ kafka-get-offsets.sh --bootstrap-server localhost:9092 \\\n    --topic orders\n# topic:partition:next offset to be written\norders:0:1\norders:1:1\norders:2:1"},
    {"topic":"kafka-fundamentals-and-topics","section":"Understanding Kafka topics","question":"Which services receive the events that payment-svc publishes?","options":["Only fraud, because billing reads orders first","billing and fraud, as both subscribe to payments","billing, warehouse and fraud, as all read orders data","Whichever of billing or fraud reads each event first"],"correct":1,"explanation":"Applications subscribe to a topic and process its events. payment-svc publishes to payments, and both billing and fraud subscribe to payments, so both get every event.","code":"Publishers\n  checkout     -> orders\n  payment-svc  -> payments\n  crm          -> customers\nSubscribers\n  billing      <- orders, payments\n  warehouse    <- orders, inventory\n  mailer       <- customers, notifications\n  fraud        <- payments"},
    {"topic":"kafka-fundamentals-and-topics","section":"Understanding Kafka topics","question":"The warehouse team says no orders reach their service. What is the fix?","options":["Subscribe warehouse-service to the orders topic as well","Ask order-service to call the warehouse service directly","Rename the inventory topic to orders on the broker","Restart warehouse-service with a new consumer group"],"correct":0,"explanation":"Order events are published to orders, and warehouse only subscribes to inventory. Applications get a topic's events by subscribing to that topic.","code":"order-service config\n  publish.topic = orders\n\nwarehouse-service config\n  subscribe.topics = inventory\n\nWarehouse log, 10:00 to 12:00\n  0 events received\n  orders placed in the same period: 214"},
    {"topic":"kafka-fundamentals-and-topics","section":"Understanding Kafka topics","question":"Which statement about Kafka topics is false?","options":["A topic is a named stream of events such as orders","Several applications can subscribe to the same topic","A topic hands each event to exactly one subscribing app","An online shop can publish an order event to orders"],"correct":2,"explanation":"A topic is a named stream that many applications can subscribe to and process. Each subscribing application gets the events; they are not handed to just one of them."},
    {"topic":"kafka-fundamentals-and-topics","section":"Understanding Kafka topics","question":"A tester published a test order to the wrong topic. Which consumer prints it?","options":["Terminal A, since Kafka routes order events to orders","Both terminals, as all topics share one stream","Neither, as the event does not match the customers topic","Terminal B, since the record was written to customers"],"correct":3,"explanation":"Records go to the topic named by --topic. Kafka does not look inside the payload, so the order event sits in customers and only the customers consumer prints it.","code":"$ kafka-console-producer.sh --bootstrap-server localhost:9092 \\\n    --topic customers\n>{\"orderId\":\"9001\",\"status\":\"CREATED\"}\n>^C\n# terminal A\n$ kafka-console-consumer.sh --bootstrap-server localhost:9092 \\\n    --topic orders --from-beginning\n# terminal B\n$ kafka-console-consumer.sh --bootstrap-server localhost:9092 \\\n    --topic customers --from-beginning"},
    {"topic":"kafka-fundamentals-and-topics","section":"What is Apache Kafka?","question":"The orders events are still within retention. Why can't the analytics service read them?","options":["Billing reading the events first removed them for analytics","The events are older than the 7-day retention time","Reading retained events is subject to access as well as retention","Analytics must use --from-beginning to see older events"],"correct":2,"explanation":"Consumers can read retained events independently, subject to retention and access. The events are retained, but analytics lost its read permission, so it is not authorized.","code":"Incident 4471: analytics cannot read orders\n09:00  orders topic retention: 7 days\n09:00  oldest retained order event: 6 days old\n09:02  analytics consumer starts, reading from its last position\n09:02  ERROR Not authorized to access topics: [orders]\n09:03  billing consumer reads orders normally\n09:05  change log: analytics read permission removed yesterday\n09:06  analytics consumer retries and gets the same error"},
    {"topic":"kafka-fundamentals-and-topics","section":"What is Apache Kafka?","question":"A queue admin compares Kafka with traditional queues. Which row of the table is wrong?","options":["Row 2","Row 3","Row 4","Row 6"],"correct":2,"explanation":"Kafka removes events according to its retention policy, not when every consumer has read them. The other rows match the lesson's contrast between Kafka and traditional queues.","code":"Aspect               Traditional queue          Kafka topic\nRow 1: after a read  message gone from queue    event kept by retention\nRow 2: many readers  compete for messages       read the events independently\nRow 3: late reader   sees only unread messages  can read retained events\nRow 4: removal       on receive                 when every consumer has read\nRow 5: purpose       point-to-point delivery    high-volume event streaming\nRow 6: replay        not usually possible       possible while retained\nRow 7: storage       queue manager              brokers in a cluster"},
    {"topic":"kafka-fundamentals-and-topics","section":"What is Apache Kafka?","question":"A colleague calls Kafka \"just a faster MSMQ\". Which difference from the lesson best shows this is wrong?","options":["Kafka needs a Java runtime while MSMQ needs Windows","Kafka topic names describe business data such as orders","Kafka's console tools take a --bootstrap-server address","Kafka topics retain events by policy so readers are independent"],"correct":3,"explanation":"The lesson's key difference is that Kafka topics retain events according to retention policies, and consumers read them independently. In a traditional queue, a received message is gone."},
    {"topic":"kafka-fundamentals-and-topics","section":"What is Apache Kafka?","question":"Which statement about Apache Kafka is false?","options":["Kafka deletes each event once a consumer has processed it","Kafka is a distributed platform for high event volumes","Kafka is used for log aggregation and data integration","Several consumers can read the same retained events"],"correct":0,"explanation":"Consuming an event does not remove it; Kafka keeps events until retention removes them. The other statements come straight from the lesson's description of Kafka."},
    {"topic":"kafka-fundamentals-and-topics","section":"Kafka architecture","question":"How many copies of partition 2 exist, and which broker serves its reads and writes?","options":["1 copy, served by broker 2","2 copies, served by broker 1","3 copies, served by broker 3","4 copies, served by broker 3"],"correct":2,"explanation":"ReplicationFactor 3 means three copies, listed as Replicas 3,1,2. The leader copy, broker 3, serves reads and writes, and the others follow it.","code":"$ kafka-topics.sh --bootstrap-server kafka01:9092 \\\n    --describe --topic payments\nTopic: payments  PartitionCount: 4  ReplicationFactor: 3\n  Partition: 0  Leader: 1  Replicas: 1,2,3  Isr: 1,2,3\n  Partition: 1  Leader: 2  Replicas: 2,3,1  Isr: 2,3,1\n  Partition: 2  Leader: 3  Replicas: 3,1,2  Isr: 3,1,2\n  Partition: 3  Leader: 1  Replicas: 1,3,2  Isr: 1,3,2\n\nBrokers in cluster: 1, 2, 3"},
    {"topic":"kafka-fundamentals-and-topics","section":"Kafka architecture","question":"Broker 4 fails. Which partitions need a new leader, and is any data lost?","options":["Partitions 3 and 5; no, copies on brokers 5 and 1 take over","Partitions 2, 3 and 5; partition 2's data is lost","Partitions 3 and 5; their data is lost with broker 4","Only partition 3; partition 5 stays led by broker 4"],"correct":0,"explanation":"Broker 4 leads partitions 3 and 5. Each has a second copy (broker 5 and broker 1) that can take over. Partition 2 only has a follower on broker 4, and its leader on broker 3 is unaffected.","code":"$ kafka-topics.sh --bootstrap-server kafka01:9092 \\\n    --describe --topic clicks\nTopic: clicks  PartitionCount: 6  ReplicationFactor: 2\n  Partition: 0  Leader: 1  Replicas: 1,2\n  Partition: 1  Leader: 2  Replicas: 2,3\n  Partition: 2  Leader: 3  Replicas: 3,4\n  Partition: 3  Leader: 4  Replicas: 4,5\n  Partition: 4  Leader: 5  Replicas: 5,1\n  Partition: 5  Leader: 4  Replicas: 4,1\n\nCluster: brokers 1 to 5"},
    {"topic":"kafka-fundamentals-and-topics","section":"Kafka architecture","question":"Brokers 1 and 2 both fail at the same time. Which partition has no running copy left?","options":["Partition 1, because its leader was on broker 2","Partition 2, because one of its copies was on broker 1","Partition 0, because both of its copies were on 1 and 2","None, because broker 3 holds a copy of every partition"],"correct":2,"explanation":"Partition 0's replicas are brokers 1 and 2, so both copies are gone. Partitions 1 and 2 each still have a copy on broker 3 that can take over.","code":"$ kafka-topics.sh --bootstrap-server kafka03:9092 \\\n    --describe --topic invoices\nTopic: invoices  PartitionCount: 3  ReplicationFactor: 2\n  Partition: 0  Leader: 1  Replicas: 1,2\n  Partition: 1  Leader: 2  Replicas: 2,3\n  Partition: 2  Leader: 3  Replicas: 3,1\n\nCluster: brokers 1, 2, 3\n02:14  broker 1 down\n02:14  broker 2 down"},
    {"topic":"kafka-fundamentals-and-topics","section":"Kafka architecture","question":"A new hire wrote this glossary. Which entry is wrong?","options":["Partition","Consumer group","Offset","Replication"],"correct":1,"explanation":"A consumer group is a group of consumers sharing a topic's partitions, not a set of topics. The other entries match the lesson's list of Kafka parts.","code":"Kafka glossary (draft)\nBroker          a Kafka server that stores and serves event data\nCluster         a collection of Kafka brokers\nTopic           a named category of events\nPartition       an ordered, independently managed part of a topic\nProducer        an application that publishes events\nConsumer group  a set of topics that one consumer reads\nOffset          the position of a record within a partition\nReplication     copies of partitions kept on other brokers"},
    {"topic":"kafka-fundamentals-and-topics","section":"Kafka architecture","question":"Which statement describes how an order event gets from the order service to the billing service?","options":["The order service sends it straight to billing's network address","The order service publishes it to a topic on the brokers; billing reads it","The broker pushes it to billing and then deletes it from the topic","Billing asks the order service for a copy of each new event"],"correct":1,"explanation":"Producers publish events to topics stored on brokers, and consumers read from there. The producer and consumer never talk directly, and the event stays until retention removes it."},
    {"topic":"kafka-fundamentals-and-topics","section":"Kafka architecture","question":"A team adds more brokers to a busy cluster. Which part of Kafka's design lets the extra brokers share the load of one big topic?","options":["Consumer offsets, which move with each new broker","Topic names, which brokers use to divide the events","Partitions, which can be spread across the brokers","The console producer, which picks the least busy broker"],"correct":2,"explanation":"A topic is split into partitions, and partitions spread storage and processing across brokers. Each broker can hold different partitions of the same topic."},
    {"topic":"kafka-fundamentals-and-topics","section":"Creating and inspecting a topic","question":"This script runs against a cluster of three brokers. Which command fails?","options":["orders, because 6 partitions exceed three brokers","payments, because RF 2 does not divide 3 partitions","audit, because 4 copies need more than three brokers","clicks, because 12 partitions need 12 brokers"],"correct":2,"explanation":"The replication factor can't be more than the number of brokers, so RF 4 on three brokers fails. The partition count isn't limited by the broker count.","code":"# cluster: kafka01, kafka02, kafka03\nkafka-topics.sh --bootstrap-server kafka01:9092 --create \\\n  --topic orders --partitions 6 --replication-factor 3\nkafka-topics.sh --bootstrap-server kafka01:9092 --create \\\n  --topic payments --partitions 3 --replication-factor 2\nkafka-topics.sh --bootstrap-server kafka01:9092 --create \\\n  --topic audit --partitions 1 --replication-factor 4\nkafka-topics.sh --bootstrap-server kafka01:9092 --create \\\n  --topic clicks --partitions 12 --replication-factor 1"},
    {"topic":"kafka-fundamentals-and-topics","section":"Creating and inspecting a topic","question":"How many partition copies does the cluster store for this topic in total?","options":["4, one copy for each partition","6, two copies on each of the three brokers","8, two copies of each of the four partitions","12, four partitions on each of the three brokers"],"correct":2,"explanation":"Replication factor 2 means each of the 4 partitions has 2 copies: 4 x 2 = 8. The broker count limits the replication factor, not the total.","code":"$ kafka-topics.sh \\\n    --bootstrap-server kafka01:9092 \\\n    --create \\\n    --topic shipments \\\n    --partitions 4 \\\n    --replication-factor 2\nCreated topic shipments.\n\nCluster: brokers 1, 2, 3\nQuestion: copies stored across all brokers?"},
    {"topic":"kafka-fundamentals-and-topics","section":"Creating and inspecting a topic","question":"With this layout, how many brokers can fail at once without losing any partition's data?","options":["0, as any broker failure loses a leader's data","1, as each partition needs two copies to survive","2, as every broker holds a copy of every partition","3, as replicas survive on the consumers' machines"],"correct":2,"explanation":"Every partition has copies on all three brokers. If any two fail, the third still holds a copy of each partition, which can take over as leader.","code":"$ kafka-topics.sh --bootstrap-server kafka01:9092 \\\n    --describe --topic orders\nTopic: orders  PartitionCount: 3  ReplicationFactor: 3\n  Partition: 0  Leader: 1  Replicas: 1,2,3\n  Partition: 1  Leader: 2  Replicas: 2,3,1\n  Partition: 2  Leader: 3  Replicas: 3,1,2\n\nCluster: brokers 1, 2, 3\nAssume the failed brokers' disks are lost."},
    {"topic":"kafka-fundamentals-and-topics","section":"Creating and inspecting a topic","question":"What must be added to make this command create the topic?","options":["--from-beginning, so the topic starts at offset 0","--create, the action that makes a new topic","--describe, so the tool can see the three partitions","--list, so the tool knows which topics exist"],"correct":1,"explanation":"kafka-topics.sh needs an action. The lesson's create command includes --create with --topic, --partitions and --replication-factor; without it nothing is made.","code":"$ kafka-topics.sh \\\n    --bootstrap-server localhost:9092 \\\n    --topic orders \\\n    --partitions 3 \\\n    --replication-factor 1\nCommand must include exactly one action:\n--list, --describe, --create, --alter or --delete\n$ kafka-topics.sh --bootstrap-server localhost:9092 --list\n(no topics)"},
    {"topic":"kafka-fundamentals-and-topics","section":"Creating and inspecting a topic","question":"A learner needs to confirm that orders really has 3 partitions before producing. Which command answers that?","options":["kafka-topics.sh --bootstrap-server localhost:9092 --list","kafka-topics.sh --bootstrap-server localhost:9092 --describe --topic orders","kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders","kafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders"],"correct":1,"explanation":"--list only shows topic names. --describe shows a topic's partitions and replicas, so it confirms the partition count."},
    {"topic":"kafka-fundamentals-and-topics","section":"Producing Kafka messages","question":"A learner pastes a pretty-printed event into the console producer. What lands in the orders topic?","options":["One record holding the whole JSON order event","Four records, each holding one fragment of the JSON","Nothing, because the producer rejects broken JSON","Two records, one for each field in the event"],"correct":1,"explanation":"The console producer turns each typed line into one record. The four lines become four records, none of them a complete JSON event, which is why the lesson types one event per line.","code":"$ kafka-console-producer.sh \\\n    --bootstrap-server localhost:9092 \\\n    --topic orders\n>{\n>  \"orderId\": \"1001\",\n>  \"status\": \"CREATED\"\n>}\n>^C\n$ # the learner expected one order event"},
    {"topic":"kafka-fundamentals-and-topics","section":"Producing Kafka messages","question":"Why does the consumer print both 1002 lines?","options":["Each line is a separate record and both stay until retention removes them","The PAID record is a copy made by replication on a second broker","The producer resends CREATED whenever the status of an order changes","--from-beginning prints the old record before replacing it"],"correct":0,"explanation":"Each line becomes its own record and Kafka keeps records until retention removes them. Nothing is updated in place; with no compaction both 1002 records remain.","code":"orders topic: retention time 7 days, no compaction\n$ kafka-console-producer.sh --bootstrap-server localhost:9092 \\\n    --topic orders\n>{\"orderId\":\"1002\",\"status\":\"CREATED\"}\n>{\"orderId\":\"1002\",\"status\":\"PAID\"}\n>^C\n$ kafka-console-consumer.sh --bootstrap-server localhost:9092 \\\n    --topic orders --from-beginning\n{\"orderId\":\"1002\",\"status\":\"CREATED\"}\n{\"orderId\":\"1002\",\"status\":\"PAID\"}"},
    {"topic":"kafka-fundamentals-and-topics","section":"Producing Kafka messages","question":"A consumer parses this record to read the order status. Which part holds the payload it parses?","options":["key","value","timestamp","offset"],"correct":1,"explanation":"A record has an optional key, a value that holds the payload, and a timestamp; the offset is its position in the partition. The status lives inside the value.","code":"Record read from orders, partition 1, offset 7\n{\n  \"key\": \"1001\",\n  \"value\": \"{\\\"orderId\\\":\\\"1001\\\",\\\"status\\\":\\\"PAID\\\"}\",\n  \"timestamp\": 1767225600000,\n  \"partition\": 1,\n  \"offset\": 7\n}\nstatus needed by the billing service"},
    {"topic":"kafka-fundamentals-and-topics","section":"Producing Kafka messages","question":"The tester and the order service both write to orders. A new consumer then reads it with --from-beginning. How many records does it print?","options":["3, as billing already read the order service's 5","5, as console producer records are not kept","8, as all records are kept no matter who read them","6, as the tester's last line is lost on Ctrl+C"],"correct":2,"explanation":"5 + 3 = 8 records are retained. Billing reading the first 5 does not remove them, and each typed line became a record before Ctrl+C.","code":"08:00  order-service publishes 5 order events to orders\n08:10  group billing reads all 5 events\n08:20  tester opens kafka-console-producer.sh on orders\n08:21  tester types 3 lines, one event per line\n08:22  tester presses Ctrl+C\n08:30  kafka-console-consumer.sh --topic orders --from-beginning\n       (retention time on orders: 7 days)\nExpected: total printed by the 08:30 consumer?"},
    {"topic":"kafka-fundamentals-and-topics","section":"Producing Kafka messages","question":"A tester must prove a new orders pipeline works end to end from the command line. Which sequence fits the lesson?","options":["Create the topic, produce one event per line, consume with --from-beginning","Produce the events first, then create the topic so it picks them up","Create the topic, then consume without --from-beginning to see old events","Describe the topic, produce one multi-line JSON event, then list topics"],"correct":0,"explanation":"The lesson creates the topic, publishes events one per line with the console producer, then reads them with the console consumer; --from-beginning shows events produced before it started."},
    {"topic":"kafka-fundamentals-and-topics","section":"Producing Kafka messages","question":"A tester runs this producer command. Where do the three events go?","options":["To orders, as Kafka reads orderId to pick the topic","To both topics, as the producer writes to all of them","To payments, the topic named by --topic","Nowhere, as order events can't go to payments"],"correct":2,"explanation":"Records go to the topic named by --topic. Kafka doesn't route by payload, so these order events land in payments, and orders consumers won't see them.","code":"$ kafka-topics.sh --bootstrap-server localhost:9092 --list\norders\npayments\n$ kafka-console-producer.sh \\\n    --bootstrap-server localhost:9092 \\\n    --topic payments\n>{\"orderId\":\"1001\",\"status\":\"CREATED\"}\n>{\"orderId\":\"1002\",\"status\":\"CREATED\"}\n>{\"orderId\":\"1003\",\"status\":\"CREATED\"}"},
    {"topic":"kafka-fundamentals-and-topics","section":"Consuming Kafka messages","question":"A consumer is started at 10:00 without --from-beginning. What does it print by 10:05?","options":["Orders 1001 to 1005, all retained records","Orders 1001 to 1003, the records it missed","Orders 1004 and 1005 only","Nothing until the consumer is restarted"],"correct":2,"explanation":"Without --from-beginning the consumer shows only records published after it starts. 1004 and 1005 arrived after 10:00; the earlier three need --from-beginning.","code":"09:30  producer writes orders 1001, 1002, 1003\n10:00  $ kafka-console-consumer.sh \\\n           --bootstrap-server localhost:9092 \\\n           --topic orders\n10:01  producer writes order 1004\n10:02  producer writes order 1005\n10:05  (learner checks the consumer terminal)\nRetention time on orders: 7 days"},
    {"topic":"kafka-fundamentals-and-topics","section":"Consuming Kafka messages","question":"Orders were typed as 1001, 1002, 1003, but the consumer printed them in a different order. Why?","options":["The consumer reads the newest record first","The producer sorts records by orderId before sending","The records are in different partitions; order is per partition","--from-beginning shuffles records across partitions"],"correct":2,"explanation":"orders has three partitions and ordering is only guaranteed within a partition. Records spread across partitions can be read in a different order than they were typed.","code":"$ kafka-console-producer.sh --bootstrap-server localhost:9092 \\\n    --topic orders\n>{\"orderId\":\"1001\",\"status\":\"CREATED\"}\n>{\"orderId\":\"1002\",\"status\":\"CREATED\"}\n>{\"orderId\":\"1003\",\"status\":\"CREATED\"}\n$ kafka-console-consumer.sh --bootstrap-server localhost:9092 \\\n    --topic orders --from-beginning\n{\"orderId\":\"1002\",\"status\":\"CREATED\"}\n{\"orderId\":\"1001\",\"status\":\"CREATED\"}\n{\"orderId\":\"1003\",\"status\":\"CREATED\"}"},
    {"topic":"kafka-fundamentals-and-topics","section":"Consuming Kafka messages","question":"A learner says the orders topic is empty because the console consumer printed nothing. Events were published an hour ago. What is the most likely cause?","options":["Kafka removed the events once the producer exited","The consumer was started without --from-beginning","The topic needs a consumer group with three members","Events are hidden until the producer commits them"],"correct":1,"explanation":"Without --from-beginning the console consumer only shows new records, so a working topic looks empty. The lesson's consumer command uses --from-beginning to read all retained records."},
    {"topic":"kafka-fundamentals-and-topics","section":"Consuming Kafka messages","question":"Which command proves that the three test events published an hour ago reached the orders topic?","options":["kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders","kafka-topics.sh --bootstrap-server localhost:9092 --list","kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning","kafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders"],"correct":2,"explanation":"Only the consumer with --from-beginning reads all retained records, including ones published before it started. --list shows only topic names."},
    {"topic":"kafka-fundamentals-and-topics","section":"Consuming Kafka messages","question":"The learner reruns the same consumer command three times. What does each run print?","options":["2 events, then 0, then 0, as reads remove events","2 events, then 1, then 0, one fewer each run","The same 2 events each time, as all retained records are read","0 events each time after the first run, until retention"],"correct":2,"explanation":"--from-beginning reads all retained messages, and consuming doesn't remove them. With nothing new and nothing expired, every run prints the same two events.","code":"$ kafka-console-consumer.sh \\\n    --bootstrap-server localhost:9092 \\\n    --topic orders \\\n    --from-beginning\n{\"orderId\":\"1001\",\"status\":\"CREATED\"}\n{\"orderId\":\"1002\",\"status\":\"CREATED\"}\n^CProcessed a total of 2 messages\n(no new events are produced; retention time 7 days)\n(the learner runs the command again, then a third time)"},
    {"topic":"kafka-fundamentals-and-topics","section":"Practical lab: Kafka topics","question":"The lab's expected result is to create a topic and show events being produced and consumed. Which part is not shown yet?","options":["Creating a topic with three partitions","Publishing events with a console producer","Describing the topic to check partitions","Consuming the events to show they can be read"],"correct":3,"explanation":"The log covers connecting, creating, listing, describing and producing, but no consumer was started, so it doesn't show the events being consumed or retrieved.","code":"Lab log: learner 14\n1. Connected to localhost:9092\n2. Created orders with 3 partitions\n3. Listed topics: orders\n4. Described orders: PartitionCount 3\n5. Started kafka-console-producer.sh on orders\n6. Published three order events\n7. Closed the producer terminal\n8. Submitted the lab"},
    {"topic":"kafka-fundamentals-and-topics","section":"Practical lab: Kafka topics","question":"Which lab exercise did this learner get wrong, and how is it fixed?","options":["Configuring partitions; the topic should be created with --partitions 3","Describing the topic; --describe should come before --create","Choosing replication; the lab needs --replication-factor 3","Connecting; localhost:9092 is not a valid broker address"],"correct":0,"explanation":"The lab creates orders with three partitions, but this one was created with --partitions 1, as the describe shows. RF 1 is right for a single-broker learning setup.","code":"$ kafka-topics.sh --bootstrap-server localhost:9092 \\\n    --create --topic orders \\\n    --partitions 1 --replication-factor 1\nCreated topic orders.\n$ kafka-topics.sh --bootstrap-server localhost:9092 \\\n    --describe --topic orders\nTopic: orders  PartitionCount: 1  ReplicationFactor: 1\n  Partition: 0  Leader: 1  Replicas: 1  Isr: 1\nLab exercise 3: configure three partitions"},
    {"topic":"kafka-fundamentals-and-topics","section":"Practical lab: Kafka topics","question":"Which statement about the Kafka lab's setup is false?","options":["It needs a running broker and the Kafka command-line tools","It needs a Java runtime suited to the Kafka distribution","It needs three brokers so the topic can use three partitions","It can run in a prepared Kafka training environment"],"correct":2,"explanation":"The partition count is not limited by the number of brokers; the lab creates three partitions on a single broker with replication factor 1. The other prerequisites are listed in the lab."},
    {"topic":"kafka-fundamentals-and-topics","section":"Practical lab: Kafka topics","question":"After publishing three events, the learner investigates offsets. Which conclusion is correct?","options":["Each partition holds one record at offset 0","Partition 0 holds two records, at offsets 0 and 1","Partition 1 holds one record, at offset 0","Partition 2 holds two records, at offsets 1 and 2"],"correct":1,"explanation":"Offsets start at 0 in each partition. A next offset of 2 means offsets 0 and 1 are used; 0 means partition 1 is empty; 1 means partition 2 holds one record at offset 0. 2 + 0 + 1 = 3 records.","code":"$ kafka-console-producer.sh --bootstrap-server localhost:9092 \\\n    --topic orders\n>{\"orderId\":\"1001\",\"status\":\"CREATED\"}\n>{\"orderId\":\"1002\",\"status\":\"CREATED\"}\n>{\"orderId\":\"1003\",\"status\":\"CREATED\"}\n$ kafka-get-offsets.sh --bootstrap-server localhost:9092 \\\n    --topic orders\n# topic:partition:next offset to be written\norders:0:2\norders:1:0\norders:2:1"},
    {"topic":"kafka-fundamentals-and-topics","section":"Why should you know this?","question":"A support engineer used to IBM MQ makes four assumptions about Kafka. Which one is correct?","options":["Once the payment service reads an order, it's gone for inventory","A topic should have one reader, as readers compete for events","A service started next week can read events still within retention","Events are kept only until every subscriber has read them"],"correct":2,"explanation":"Kafka keeps events for the retention period and consumers read them independently, so a late service can catch up. Reading doesn't remove events, and removal follows retention, not readers."},
    {"topic":"kafka-fundamentals-and-topics","section":"Why should you know this?","question":"Analytics was offline for two days. What happens when it restarts?","options":["Nothing, as payment and inventory consumed the events","Only events published after Wed 09:00","The events it missed, which are still retained","Only the events inventory has not yet read"],"correct":2,"explanation":"Payment and inventory reading events does not remove them, and two days is within 7-day retention. Analytics carries on from its own progress and reads what it missed.","code":"order-service    -> orders topic (retention time 7 days)\norders topic     -> payment (running)\norders topic     -> inventory (running)\norders topic     -> analytics (stopped Mon 09:00)\nMon to Wed       about 40,000 order events published\nWed 09:00        analytics restarted with its usual group\nPayment and inventory read all 40,000 events meanwhile.\nQuestion: what does analytics see on restart?"},
    {"topic":"kafka-fundamentals-and-topics","section":"Why should you know this?","question":"A colleague posts a check of a new pipeline. Which line shows it works end to end?","options":["The --list line, because the topic exists","The --describe line, because partitions exist","The producer line, because Kafka accepted the events","The consumer line, because the events were read back"],"correct":3,"explanation":"The lesson's end-to-end proof is creating a topic, publishing test events and consuming them. Only reading the same events back shows they flowed from producer to consumer.","code":"Pipeline check: orders\n[ok] kafka-topics.sh --list shows orders\n[ok] --describe shows PartitionCount 3\n[ok] producer accepted 3 lines without error\n[ok] consumer --from-beginning printed the same 3 events\n[--] dashboard refresh not checked yet\n[--] alerts not configured yet\nGoal: prove events flow from producer to consumer."},
    {"topic":"kafka-fundamentals-and-topics","section":"Why should you know this?","question":"Why does the lesson say Kafka behaves differently from the queues in IBM MQ and MSMQ?","options":["Kafka sends each event to exactly one consumer in the company","Reading an event doesn't remove it; topics keep events by retention","Kafka keeps events only until the producer stops","Kafka needs a queue manager for each topic it hosts"],"correct":1,"explanation":"The watch-out is not to expect Kafka to behave like an MQ or MSMQ queue: reading an event doesn't remove it, and events stay until retention removes them."},
    {"topic":"kafka-fundamentals-and-topics","section":"Understanding Kafka topics","question":"An inventory service needs only stock changes, and a mailer needs only customer events. How should they subscribe?","options":["inventory-svc to orders; mailer to notifications","inventory-svc to inventory; mailer to customers","Both to orders, filtering the events they need","inventory-svc to customers; mailer to inventory"],"correct":1,"explanation":"Applications subscribe to the topic that carries the events they need. Stock changes are on inventory and customer events are on customers.","code":"Topics on the cluster\n  orders          OrderPlaced, OrderCancelled\n  payments        PaymentCaptured, PaymentRefunded\n  customers       CustomerRegistered, AddressChanged\n  inventory       StockReserved, StockAdjusted\n  notifications   EmailRequested, SmsRequested\nNeeds\n  inventory-svc   stock changes only\n  mailer          customer sign-ups and address changes"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka partitions","question":"A producer writes these keyed records to a 3-partition topic. Which pair is guaranteed to be read in the order it was produced?","options":["Seq 1 then seq 6, both in partition 0","Seq 2 then seq 4, the next two by time","Seq 4 then seq 5, written one after another","Seq 6 then seq 7, the last two records"],"correct":0,"explanation":"Ordering is guaranteed within a partition, not across the topic. Seq 1 and 6 share key C1 and partition 0; every other pair spans two partitions.","code":"Seq  Key   Partition  Event\n1    C1    0          AddressChanged\n2    C2    2          OrderPlaced\n3    C1    0          OrderPlaced\n4    C3    1          PaymentCaptured\n5    C2    2          OrderCancelled\n6    C1    0          OrderShipped\n7    C3    1          RefundIssued\nConsumer group: one consumer per partition"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka partitions","question":"Which statement about this topic is guaranteed?","options":["Order 1003 is read before order 1004 by any group","Order 1002 is read before order 1003 by any group","Order 1002 is read before order 1008 by any group","Order 1006 is read before order 1007 by any group"],"correct":2,"explanation":"1002 and 1008 are both in partition 1 (offsets 0 and 2), and ordering is guaranteed within a partition. Every other pair sits in two different partitions.","code":"Topic: orders (3 partitions)\nPartition 0\n  Offset 0 -> Order 1001\n  Offset 1 -> Order 1004\n  Offset 2 -> Order 1007\nPartition 1\n  Offset 0 -> Order 1002\n  Offset 1 -> Order 1005\n  Offset 2 -> Order 1008\nPartition 2\n  Offset 0 -> Order 1003\n  Offset 1 -> Order 1006"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka partitions","question":"The consumer that owns partition 2 slows to a crawl; the other two are healthy. Which orders are delayed?","options":["Every order after 1003, as the topic is processed in sequence","1003, 1006 and 1009 only","1007, 1008 and 1009, the newest in each partition","None, as the other consumers share partition 2's records"],"correct":1,"explanation":"Each partition is processed independently by its own consumer. Only partition 2's records (1003, 1006, 1009) wait on the slow consumer.","code":"Topic: orders\nPartition 0: Order 1001, Order 1004, Order 1007\nPartition 1: Order 1002, Order 1005, Order 1008\nPartition 2: Order 1003, Order 1006, Order 1009\n\nConsumer group: order-processors\nConsumer 1 -> Partition 0   healthy\nConsumer 2 -> Partition 1   healthy\nConsumer 3 -> Partition 2   slow"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka partitions","question":"Each partition of clicks holds 50 GB and the topic has replication factor 1. How much clicks data does each broker store?","options":["300 GB, the whole topic on every broker","50 GB, one partition per broker","150 GB, half of the topic per broker","100 GB, two partitions per broker"],"correct":3,"explanation":"Partitions spread a topic's storage across brokers. Each broker holds two of the six partitions: 2 x 50 GB = 100 GB, and the topic totals 300 GB.","code":"$ kafka-topics.sh --bootstrap-server kafka01:9092 \\\n    --describe --topic clicks\nTopic: clicks  PartitionCount: 6  ReplicationFactor: 1\n  Partition: 0  Leader: 1  Replicas: 1\n  Partition: 1  Leader: 2  Replicas: 2\n  Partition: 2  Leader: 3  Replicas: 3\n  Partition: 3  Leader: 1  Replicas: 1\n  Partition: 4  Leader: 2  Replicas: 2\n  Partition: 5  Leader: 3  Replicas: 3\nSize of each partition: 50 GB"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka partitions","question":"How many records does the orders topic hold?","options":["130, the size of the largest partition","345, the sum of the three partitions","1,035, the sum times the replication factor","115, the average record count per partition"],"correct":1,"explanation":"Each record lands in exactly one partition, so the topic holds 120 + 95 + 130 = 345 records. Replicas are copies of the same records, not extra ones.","code":"Topic: orders  PartitionCount: 3  ReplicationFactor: 3\nRecords stored per partition (each copy holds the same):\n  Partition 0   120 records\n  Partition 1    95 records\n  Partition 2   130 records\nBrokers: 1, 2, 3\nEach partition has a copy on every broker.\nQuestion: how many distinct records are in the topic?"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka partitions","question":"Which statement about Kafka partitions is false?","options":["Partitions divide a topic into smaller ordered sequences","Partitions let Kafka spread storage across brokers","Each record of a topic lands in one of its partitions","Each record is copied into every partition of its topic"],"correct":3,"explanation":"A record lands in exactly one partition. Replication copies a partition to other brokers, but a record is not copied into the topic's other partitions."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka partitions","question":"Order 1001's three events were sent without a key. Why did the shipped step run before the paid step?","options":["Kafka orders a topic's events by time, but consumer-3 crashed","The events were spread over partitions; order holds only within one","Consumers read partitions one after another, starting at partition 1","OrderShipped was given a lower offset than OrderPaid in the topic"],"correct":1,"explanation":"Without a key the three events landed in different partitions, and ordering is guaranteed only within a partition. Keying by order ID would put them in one partition, in order.","code":"Producer log (no key set)\n  OrderCreated  1001 -> partition 0\n  OrderPaid     1001 -> partition 2\n  OrderShipped  1001 -> partition 1\nConsumer group: fulfilment, one consumer per partition\n  09:00:01 consumer-1 processed OrderCreated 1001\n  09:00:02 consumer-2 processed OrderShipped 1001\n  09:00:05 consumer-3 processed OrderPaid 1001\n  09:00:05 consumer-3 was 3 seconds behind"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka partitions","question":"A single-partition topic must be processed faster by a consumer group of four. What happens and why?","options":["All four consumers share the one partition's records evenly","One consumer does all the work; the other three sit idle","Kafka splits the topic into four partitions automatically","Each consumer reads every record, so the work is done four times"],"correct":1,"explanation":"A group cannot actively use more consumers than the topic has partitions. With one partition, one consumer is assigned and the rest are idle; partitions are what give parallelism."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka partitions","question":"Why do partitions help Kafka handle more load than a topic stored as one sequence?","options":["They let one broker keep every copy of the topic in memory","They make each record available in every partition for speed","They guarantee ordering across the whole topic at high volume","They spread storage and processing across brokers and consumers"],"correct":3,"explanation":"Partitions divide a topic into ordered sequences that can live on different brokers and be processed by different consumers in parallel. Ordering is only per partition."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Partition rules to remember","question":"orders goes from 3 to 4 partitions. This sketch mimics keyed partitioning. What risk does its output show?","options":["None, since a key always maps to the same partition","Old records are moved along so each key stays together","Only CUST100 moves; CUST200 keeps its partition","Both keys move, so new events land apart from older ones"],"correct":3,"explanation":"It prints CUST100 -> 0, CUST200 -> 1, then CUST100 -> 3, CUST200 -> 0. Both keys' new events land in a different partition from their older ones, so each key's order is no longer guaranteed across the change.","code":"const hash = (s) => [...s].reduce((h, c) => h * 31 + c.charCodeAt(0), 7);\nconst partitionFor = (key, count) => hash(key) % count;\n\n// before: orders has 3 partitions\nconsole.log(\"CUST100 ->\", partitionFor(\"CUST100\", 3));\nconsole.log(\"CUST200 ->\", partitionFor(\"CUST200\", 3));\n// after adding one partition\nconsole.log(\"CUST100 ->\", partitionFor(\"CUST100\", 4));\nconsole.log(\"CUST200 ->\", partitionFor(\"CUST200\", 4));"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Partition rules to remember","question":"Two groups read a 4-partition topic. How many consumers in total are doing work?","options":["6: four in settlement and two in fraud","8: every consumer in both groups is busy","4: the groups share the topic's 4 partitions","2: only fraud spreads its work evenly"],"correct":0,"explanation":"A group can't actively use more consumers than partitions, so settlement has 4 busy and 2 idle. Fraud's 2 consumers each own two partitions. Each group gets all 4 partitions: 4 + 2 = 6.","code":"Topic: payments  Partitions: 4\n\nGroup: settlement (6 consumers)\n  s1 -> P0   s2 -> P1   s3 -> P2   s4 -> P3\n  s5 -> (none)   s6 -> (none)\n\nGroup: fraud (2 consumers)\n  f1 -> P0, P1\n  f2 -> P2, P3\nQuestion: busy consumers across both groups?"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Partition rules to remember","question":"All events for each customer must stay in order. What is wrong with this producer setup?","options":["The key should be the customer ID, so C7 stays in one partition","The consumer group should have one consumer per customer","Six partitions are too many for one customer's events","Records need no key, so Kafka keeps them in send order"],"correct":0,"explanation":"Records with the same key normally go to the same partition, and order holds only within a partition. Keying by orderId spreads C7's events over partitions 4, 1 and 5.","code":"Requirement: all events for one customer processed in order\nProducer settings\n  topic: customer-events (6 partitions)\n  key:   orderId\nSample records\n  key=O-88  customer=C7  AddressChanged  -> partition 4\n  key=O-91  customer=C7  OrderPlaced     -> partition 1\n  key=O-93  customer=C7  AddressChanged  -> partition 5\nConsumer group: 6 consumers"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Partition rules to remember","question":"Every event in a topic must be processed in strict global order. What is the trade-off?","options":["None, as Kafka orders events across all partitions","Use one partition, so only one consumer in a group can work","Use many partitions keyed by event time for global order","Use one consumer group per partition to keep global order"],"correct":1,"explanation":"Ordering is guaranteed only within a partition, so global order needs a single partition. A group can then actively use only one consumer, which limits parallelism."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Partition rules to remember","question":"A team plans to add partitions to a keyed orders topic. Which statement about the change is false?","options":["It can raise the number of consumers a group can use at once","It may send some keys to a different partition than before","It can affect the ordering of a key's events around the change","It keeps every key in its current partition by design"],"correct":3,"explanation":"The lesson warns that adding partitions can increase parallelism but may affect ordering and how keys are distributed. Keys are not guaranteed to stay put."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Partition rules to remember","question":"Producers write 2,600 records a second and each consumer handles 500 a second. How does lag change?","options":["It rises by 600 a second, as only four consumers work","It stays flat, since the consumers match the producers","It falls by 400 a second, as six consumers do 3,000","It rises by 2,100 a second, as only one consumer works"],"correct":0,"explanation":"Only 4 consumers are active (one per partition): 4 x 500 = 2,000 a second. 2,600 - 2,000 = 600 more records a second than are consumed, so lag grows by 600 a second.","code":"Topic: telemetry  Partitions: 4\nGroup: ingest (6 consumers)\n  c1 -> P0   c2 -> P1   c3 -> P2   c4 -> P3\n  c5 -> idle c6 -> idle\nThroughput\n  producers:     2,600 records/second in total\n  each consumer:   500 records/second\nQuestion: change in total lag each second?"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Partition rules to remember","question":"Lag keeps rising and the group already has one consumer per partition. Which plan can raise throughput?","options":["Plan A","Plan B","Plan C","Plan D"],"correct":1,"explanation":"Consumers beyond the partition count sit idle, so plan A adds nothing. Adding partitions raises the parallelism limit (watching key ordering). A second group reads everything again, and plan D reprocesses old events.","code":"Topic: orders  Partitions: 3\nGroup: order-processors\n  Consumer 1 -> Partition 0\n  Consumer 2 -> Partition 1\n  Consumer 3 -> Partition 2\nPlan A: start a 4th and 5th consumer in the group\nPlan B: add partitions, then add consumers to match\nPlan C: create a second group to share the load\nPlan D: restart all three consumers from offset 0"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Partition rules to remember","question":"Some account events were sent without a key. Which change guarantees A-17's events are read in order?","options":["Add a consumer so each event gets its own reader","Send every A-17 event with key A-17","Raise the partition count so null keys spread less","Read the topic with --from-beginning each time"],"correct":1,"explanation":"Records with the same key normally go to the same partition, where order is kept. The two null-key events landed in partitions 0 and 3, so they can be read out of order.","code":"Topic: accounts (4 partitions)\nKey      Account  Event            Partition\nA-17     A-17     Opened           2\nA-17     A-17     DepositMade      2\n(null)   A-17     AddressChanged   0\nA-17     A-17     WithdrawalMade   2\n(null)   A-17     Closed           3\nConsumer group: one consumer per partition"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Partition rules to remember","question":"A 4-partition topic is read by a group of 6 consumers. Which statement is true of the 2 extra consumers?","options":["They each read a copy of every partition for safety","They split the busiest partition between them","They make Kafka add two partitions to the topic","They sit idle and can take over if another consumer fails"],"correct":3,"explanation":"A group can't actively use more consumers than partitions, so the extras sit idle. An idle consumer acts as a standby that can take over a partition when another consumer fails."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka consumer groups","question":"At 10:05 order-processors commits offset 520 on partition 0. What is analytics' current offset on partition 0 afterwards?","options":["520, because both groups share partition 0's offset","500, because analytics takes the other group's old position","120, because each group keeps its own progress","0, because another group's commit resets analytics"],"correct":2,"explanation":"Each consumer group processes the topic independently with its own progress. order-processors committing 520 does not touch analytics, which stays at 120 until it commits.","code":"$ kafka-consumer-groups.sh --bootstrap-server localhost:9092 \\\n    --describe --group order-processors\nGROUP             TOPIC   PARTITION  CURRENT-OFFSET  LOG-END-OFFSET  LAG\norder-processors  orders  0          500             520             20\n$ kafka-consumer-groups.sh --bootstrap-server localhost:9092 \\\n    --describe --group analytics\nGROUP      TOPIC   PARTITION  CURRENT-OFFSET  LOG-END-OFFSET  LAG\nanalytics  orders  0          120             520             400\n10:05  order-processors commits offset 520 on partition 0\n10:05  analytics has not committed anything since 10:00"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka consumer groups","question":"Consumer 2 crashes. What can happen to partition 1?","options":["Consumer 4, the idle standby, can take over partition 1","Partition 1 stops until consumer 2 itself restarts","Partition 1's records are deleted with consumer 2","Consumer 4 starts reading all three partitions"],"correct":0,"explanation":"An idle consumer in a group has no partition but acts as a standby: if another consumer fails, it can take over that partition. Records stay in the topic.","code":"Topic: orders\nPartitions: 3\n\nConsumer Group: order-processors\nConsumer 1 -> Partition 0\nConsumer 2 -> Partition 1\nConsumer 3 -> Partition 2\nConsumer 4 -> (idle)\n\n11:42  Consumer 2 stops responding"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka consumer groups","question":"Some customers are charged twice. What causes it?","options":["srv-a has two partitions, so it reads each record twice","Three servers are too many for a 3-partition topic","srv-b only has one partition, so it retries its records","srv-c's typo makes its own group, which processes every order too"],"correct":3,"explanation":"A different group name forms a separate consumer group, which independently processes all the retained events. srv-c reads every partition, so each order is charged by both groups.","code":"Deployment: payment-processor app on 3 servers\n  srv-a  group: order-processors\n  srv-b  group: order-processors\n  srv-c  group: order-processor\nTopic: orders (3 partitions)\nAssignments seen in monitoring\n  order-processors : srv-a -> P0, P1   srv-b -> P2\n  order-processor  : srv-c -> P0, P1, P2\nSymptom: some orders are charged twice"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka consumer groups","question":"Billing and analytics both need every order. What is wrong with this setup?","options":["The topic needs 8 partitions so each app gets four","The apps share a group, so they split the partitions","Analytics must read with --from-beginning","Billing should commit offsets less often"],"correct":1,"explanation":"Consumers in one group share the partitions, so each app sees only its own half. Different applications should use their own consumer groups to each read the whole topic.","code":"Topic: orders (4 partitions)\nbilling-app    group: shared-readers\nanalytics-app  group: shared-readers\n\nAssignments\n  billing-app   -> P0, P1\n  analytics-app -> P2, P3\n\nSymptom: analytics shows about half the orders,\nand billing misses about half of the invoices."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka consumer groups","question":"orders gets 3,000 events a minute and each consumer handles 1,000 a minute. How does lag change in each setup?","options":["Setup 1 grows 2,000 a minute; setup 2 stays flat","Setup 1 grows 3,000 a minute; setup 2 grows 1,000","Setup 1 flat; setup 2 grows 2,000 a minute","Both grow 2,000 a minute, as the load is the same"],"correct":0,"explanation":"Setup 1 handles 1,000 a minute against 3,000 arriving, so lag grows by 2,000 a minute. Setup 2 has three active consumers: 3 x 1,000 = 3,000, which keeps up.","code":"Topic: orders  Partitions: 3\nLoad: 3,000 events per minute in total\n\nSetup 1, group order-processors\n  Consumer 1 -> Partitions 0, 1, 2\nSetup 2, group order-processors\n  Consumer 1 -> Partition 0\n  Consumer 2 -> Partition 1\n  Consumer 3 -> Partition 2\nEach consumer processes 1,000 events per minute."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka consumer groups","question":"Three different applications must each process every event on orders. How should they be set up?","options":["One shared group, so the partitions are split between them","One consumer group per application, each with its own progress","One topic per application, each fed by the order service","One group with one consumer, which forwards events to the others"],"correct":1,"explanation":"A consumer group shares partitions among its own consumers. Another group on the same topic processes the retained events independently, which is how several applications consume one topic."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka consumer groups","question":"Which statement about consumer groups is false?","options":["A group lets several consumer instances share the processing work","Within a group, each partition is assigned to one consumer","Each group tracks its own progress through the topic","Two groups on one topic split the topic's events between them"],"correct":3,"explanation":"Different groups each process all the retained events independently. Only consumers within the same group split the partitions."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka consumer groups","question":"A new group, audit, starts at the earliest retained record of each partition and nothing new is produced. How many records does it process to catch up?","options":["850, the next offsets added together","150, the earliest offsets added together","700, the retained records across the partitions","400, the highest next offset of any partition"],"correct":2,"explanation":"Partition 0 has offsets 100 to 399 (300 records), partition 1 has 0 to 249 (250) and partition 2 has 50 to 199 (150): 300 + 250 + 150 = 700. Other groups' reads don't matter.","code":"Topic: orders  retention time: 7 days\nPartition  Earliest retained offset  Next offset to be written\n0          100                       400\n1          0                         250\n2          50                        200\n\nNew consumer group: audit\nStarts from the earliest retained record in each partition.\nOther groups have already read everything."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka consumer groups","question":"Two instances of the inventory service share orders. How many times does inventory process each order?","options":["Once, because the group splits the partitions between them","Twice, because each instance reads every partition","Once per partition, so three times in total","It depends on which instance reads the record first"],"correct":0,"explanation":"Consumers in the same group share the partitions, and each partition is assigned to one consumer in the group. Each order sits in one partition, so the group processes it once.","code":"Topic: orders (3 partitions)\ninventory instance 1   group: inventory\ninventory instance 2   group: inventory\n\nAssignments\n  instance 1 -> Partition 0, Partition 1\n  instance 2 -> Partition 2\n\nOrders published this hour: 1,200"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka consumer groups","question":"A new fraud team needs every order event, but must not slow down or disturb order-processors. What should they do?","options":["Join the order-processors group so the work is shared","Reset order-processors to offset 0 and read alongside it","Ask the order service to publish a copy to a fraud queue","Start a new consumer group that reads the orders topic"],"correct":3,"explanation":"A separate consumer group on the same topic processes the retained events independently with its own offsets. Joining order-processors would take partitions away from it."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka offsets","question":"A consumer committed offset 4 on partition 0 and then restarted. Which order does it read first?","options":["Order 1013, at the committed offset","Order 1010, to redo the last record finished","Order 1016, the record after offset 4","Order 1001, as a restart begins at offset 0"],"correct":0,"explanation":"The committed offset is the restart point, meaning everything before it is finished. The consumer resumes at offset 4, Order 1013, without repeating 1001 to 1010.","code":"Partition 0\n\nOffset 0 -> Order 1001\nOffset 1 -> Order 1004\nOffset 2 -> Order 1007\nOffset 3 -> Order 1010\nOffset 4 -> Order 1013\nOffset 5 -> Order 1016\n\nCommitted offset for the group: 4"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka offsets","question":"This sketch commits each offset before processing it and crashes once. Which order is skipped because of the crash?","options":["1004","1007","1010","1013"],"correct":2,"explanation":"It prints 1004 1007 1013. Offset 3 (1010) was committed before it was processed, so after the crash the restart begins at offset 4 and 1010 is skipped.","code":"const partition = [\"1001\", \"1004\", \"1007\", \"1010\", \"1013\"];\nlet committed = 1;           // saved in Kafka\nconst processed = [];\n// run 1: commit first, then process; crashes on offset 3\nfor (let o = committed; o < partition.length; o++) {\n  committed = o + 1;\n  if (o === 3) break;        // crash before processing\n  processed.push(partition[o]);\n}\n// run 2: restart from the committed offset\nfor (let o = committed; o < partition.length; o++) {\n  processed.push(partition[o]);\n  committed = o + 1;\n}\nconsole.log(processed.join(\" \"));"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka offsets","question":"This consumer commits after processing. Which records does it process a second time after the restart?","options":["None, since all three were processed before the crash","Only offset 42, the last one before the crash","Offsets 41 and 42","Offsets 40, 41 and 42"],"correct":3,"explanation":"The committed offset is still 40, the restart point. The consumer resumes at 40 and reprocesses 40, 41 and 42; committing at the wrong time causes duplicates.","code":"Partition 0, consumer-1 (commits after processing)\n10:00:01  committed offset = 40\n10:00:02  processed offset 40 (Order 7781)\n10:00:03  processed offset 41 (Order 7782)\n10:00:04  processed offset 42 (Order 7783)\n10:00:04  crash before the next commit\n10:00:09  restart, resume from the committed offset\n10:00:10  first record read: ?"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka offsets","question":"Ops wants to retry the failed record. Why is this note not enough to find it?","options":["Offsets are counted across the whole topic, so 5 is too low","An offset is a position in a partition, so the partition is needed","Offset 5 was removed when the billing consumer read it","The note must give the consumer group, not the offset"],"correct":1,"explanation":"An offset identifies a record's position within a partition. Each of the three partitions has its own offset 5, so the alert must also say which partition.","code":"Alert from billing consumer\n  topic:   payments\n  offset:  5\n  error:   amount field missing\n\nOps note: \"Replay offset 5 of payments to retry it.\"\n\nTopic payments has 3 partitions,\nand each partition already holds more than 5 records."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka offsets","question":"A consumer restarts after a long outage. What is true about its next read?","options":["Offsets 120 to 299 are gone, so it can't resume at 120","It reads offset 120, as committed offsets keep records alive","It reads offset 950, as it has missed everything already","It reads offsets 120 to 949, as retention skips paused groups"],"correct":0,"explanation":"Resuming from a committed offset is subject to record retention. Offsets 120 to 299 (180 records) were removed, so the consumer can't read them; what it does next depends on its configuration.","code":"Partition 0 of orders\n  Committed offset of group billing: 120\n  Earliest retained offset:           300\n  Next offset to be written:          950\nRetention time: 3 days\nbilling was stopped 5 days ago\nRestart time: 09:00 today\nbilling restarts with its usual group name"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka offsets","question":"What does this sketch print?","options":["1004, 1002, 1006","1007, 1002, nothing","1010, 1005, 1009","1007, 1005, nothing"],"correct":1,"explanation":"Each committed offset is the next record to read in its partition: offset 2 of partition 0 is 1007, offset 0 of partition 1 is 1002, and partition 2 has no offset 3 yet.","code":"const partitions = {\n  0: [\"1001\", \"1004\", \"1007\", \"1010\"],\n  1: [\"1002\", \"1005\"],\n  2: [\"1003\", \"1006\", \"1009\"],\n};\nconst committed = { 0: 2, 1: 0, 2: 3 };\n\nfor (const p of [0, 1, 2]) {\n  const next = partitions[p][committed[p]] ?? \"nothing\";\n  console.log(\"partition\", p, \"->\", next);\n}"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka offsets","question":"Which offset does consumer-3 read first on partition 2 after a restart?","options":["900, the newest record in partition 2","813, the record after the committed one","0, the start of partition 2","812, the group's committed offset"],"correct":3,"explanation":"The consumer resumes from its committed offset, which is the next record to read: 812. The lag of 88 (900 - 812) is what it still has to work through.","code":"$ kafka-consumer-groups.sh --bootstrap-server localhost:9092 \\\n    --describe --group shipping\nGROUP     TOPIC      PARTITION  CURRENT-OFFSET  LOG-END-OFFSET  LAG\nshipping  shipments  0          640             640             0\nshipping  shipments  1          598             600             2\nshipping  shipments  2          812             900             88\n(CURRENT-OFFSET is the group's committed offset)\n11:20  consumer-3 (partition 2) restarts"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka offsets","question":"After every restart, a consumer reprocesses its partition from offset 0. What is the most likely cause?","options":["Retention removes records each time the consumer stops","Offsets are reset because the topic has too few partitions","Another consumer group is committing on its behalf","It never commits offsets, so it has no restart point"],"correct":3,"explanation":"A consumer resumes from its committed offset. If it never commits its progress, there is no saved position to resume from, so it starts over."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Understanding Kafka offsets","question":"A consumer must not lose any record if it crashes. When should it commit each offset?","options":["After processing, accepting a few may be redone","Before processing, so the restart point is saved early","Only at shutdown, so the commit happens once","Never, as Kafka tracks progress on its own"],"correct":0,"explanation":"Committing before processing can lose a record if the consumer crashes in between. Committing after processing means a crash causes some reprocessing instead of loss."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Kafka retention","question":"How old is the oldest event kept in each partition, once both are running steadily?","options":["Partition 0 about 7 days; partition 1 about 2.5 days","Both about 7 days, since time retention always applies","Partition 0 about 10 days; partition 1 about 2.5 days","Partition 0 about 7 days; partition 1 about 4 days"],"correct":0,"explanation":"Partition 0 holds 7 GB after 7 days, under 10 GB, so time applies. Partition 1 reaches 10 GB after 10 / 4 = 2.5 days, so size removes older events first.","code":"Topic: events\n  retention time: 7 days\n  retention size: 10 GB per partition\nPartition 0 receives 1 GB of events a day\nPartition 1 receives 4 GB of events a day\nWhichever limit is hit first removes the oldest events.\nBoth partitions have been running for 30 days.\nQuestion: age of the oldest event kept?"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Kafka retention","question":"The fraud consumer was stopped for five days. Which of the events it missed can it still read?","options":["All of them, as committed offsets stop removal","None of them, as the consumer was gone too long","Only those from Fri 00:00 onwards","Only those from Wed 00:00 onwards"],"correct":3,"explanation":"At Sat 00:00 events older than 3 days, from before Wed 00:00, are gone. Events from Mon and Tue are lost to the consumer; Wed to Fri are still retained.","code":"Topic: card-events  retention time: 3 days\nMon 00:00  fraud consumer stops (committed up to Mon 00:00)\nMon-Fri    card events keep arriving\nSat 00:00  fraud consumer restarts with its usual group\nEvents older than 3 days are removed by retention.\nIgnore any small delay in the removal.\nQuestion: which missed events are still in the topic\nwhen the consumer restarts at Sat 00:00?"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Kafka retention","question":"This compacted topic holds customer addresses. Which records remain after compaction?","options":["CUST1 Leeds, CUST2 York, CUST3 Hull","All seven, as compaction only removes duplicates","CUST1 Bath, CUST2 Bristol, CUST3 Hull","CUST1 Leeds, CUST2 Bristol, CUST3 Hull"],"correct":3,"explanation":"Log compaction keeps the latest record for each key: CUST1's latest is Leeds (offset 6), CUST2's is Bristol (offset 4) and CUST3's is Hull (offset 5).","code":"Topic: customer-addresses (log compaction)\nOffset  Key    Value\n0       CUST1  Leeds\n1       CUST2  York\n2       CUST1  Bath\n3       CUST3  Hull\n4       CUST2  Bristol\n5       CUST3  Hull\n6       CUST1  Leeds"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Kafka retention","question":"A reporting service is deployed on 10 June and reads orders from the earliest retained event. Which orders can it read?","options":["Those from about 3 June onwards, within the 7 days","All from 1 June, as each read resets the retention clock","None, as payment and inventory already consumed them","Only those published after 10 June, when it joined"],"correct":0,"explanation":"Consuming does not remove events; retention does. On 10 June, events older than 7 days (before about 3 June) are gone, and everything from then on is retained.","code":"Topic: orders\n  retention time: 7 days\n  log compaction: off\nTimeline\n  1 June   order-service starts publishing to orders\n  8 June   payment and inventory have read every event\n  10 June  reporting service deployed, reads from the start\nQuestion: which orders are still available on 10 June?"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Kafka retention","question":"Which statement about Kafka retention is false?","options":["Retention can be limited by time or by size","Consuming an event does not remove it from the topic","Retained events can be replayed by a consumer","Log compaction keeps the oldest record for each key"],"correct":3,"explanation":"Log compaction keeps the latest record for each key, not the oldest. The other statements match the lesson's retention concepts."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Kafka retention","question":"A service needs the current address of every customer, kept indefinitely. Which topic setup fits?","options":["Option 1","Option 2","Option 3","Option 4"],"correct":1,"explanation":"Log compaction keeps the latest record for each key, so keying by customer ID keeps each customer's current address. Compaction needs a key to work on; time or size limits would drop old customers.","code":"Option 1: customer-addresses\n  retention time: 1 day, no compaction\nOption 2: customer-addresses\n  log compaction on, key = customer ID\nOption 3: customer-addresses\n  retention size: 1 GB, key = address\nOption 4: customer-addresses\n  log compaction on, no key on records"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Kafka retention","question":"Each partition is capped at 10 GB by retention size. What is the most disk the topic can use across the cluster?","options":["10 GB, one cap for the whole topic","30 GB, three partitions of 10 GB","60 GB, three partitions times two copies","90 GB, three partitions on each of three brokers"],"correct":2,"explanation":"Each partition holds up to 10 GB and each has 2 copies: 3 x 10 x 2 = 60 GB. Each broker ends up with two of the six copies, 20 GB.","code":"$ kafka-topics.sh --bootstrap-server kafka01:9092 \\\n    --describe --topic audit\nTopic: audit  PartitionCount: 3  ReplicationFactor: 2\n  Partition: 0  Leader: 1  Replicas: 1,2\n  Partition: 1  Leader: 2  Replicas: 2,3\n  Partition: 2  Leader: 3  Replicas: 3,1\nRetention size: 10 GB per partition (each copy)\nRetention time: 30 days\nAssume time never applies first."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Kafka retention","question":"To save disk, a team cuts the orders retention time to 1 hour. Which lesson use case breaks?","options":["A new reporting service reading last week's events","Adding consumers up to the partition count for speed","Keying events by customer ID to keep them in order","Resuming from a committed offset after a quick restart"],"correct":0,"explanation":"A late reader or a replay can only use events that are still retained. With 1-hour retention, last week's events are gone; keying and parallelism are unaffected."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Kafka retention","question":"This sketch replays a topic after a bug fix. What does it print?","options":["5, then [ 'e0', 'e1' ]","0, then [ 'e3', 'e4' ]","0, then [ 'e2', 'e3', 'e4' ]","5, then [ 'e2', 'e3', 'e4' ]"],"correct":2,"explanation":"At offset 5 the consumer is caught up, so nothing is left to read (0). Resetting to offset 2 replays e2, e3 and e4, which is possible because Kafka keeps consumed events.","code":"const topic = [\"e0\", \"e1\", \"e2\", \"e3\", \"e4\"];\nconst readFrom = (offset) => topic.slice(offset);\n\nlet committed = 5;           // caught up\nconsole.log(readFrom(committed).length);\n\n// bug fixed: reprocess from offset 2\ncommitted = 2;\nconsole.log(readFrom(committed));\n// nothing has been removed by retention yet"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Kafka retention","question":"A bug corrupted yesterday's output from the billing consumer. The bug is fixed. What is the best way to rebuild the output?","options":["Ask the producers to republish yesterday's events","Raise the retention time so the bad output expires","Create a new topic and copy today's events into it","Reset billing's offset to before the bad run and replay"],"correct":3,"explanation":"Consumed events stay in the topic until retention removes them, so the consumer can reset its offset and process yesterday's events again."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Consumer lag","question":"Which partition needs attention, and what is the total lag?","options":["Partition 2; total lag 1,380","Partition 0; total lag 290","Partition 2; total lag 2,570","Partition 1; total lag 1,380"],"correct":0,"explanation":"The lags are 1500 - 1210 = 290, 1000 - 980 = 20 and 1450 - 380 = 1,070. Partition 2 is furthest behind, and 290 + 20 + 1,070 = 1,380.","code":"$ kafka-consumer-groups.sh --bootstrap-server localhost:9092 \\\n    --describe --group order-processors\nGROUP             TOPIC   PARTITION  CURRENT-OFFSET  LOG-END-OFFSET  LAG\norder-processors  orders  0          1210            1500            ?\norder-processors  orders  1          980             1000            ?\norder-processors  orders  2          380             1450            ?\n(LAG = LOG-END-OFFSET - CURRENT-OFFSET)\nProducers: steady, about 50 records a minute per partition\nConsumers: one per partition, all running"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Consumer lag","question":"What do these lag readings show?","options":["Producers are falling behind by about 240 records a minute","Lag is stable, as it rises by the same amount each time","Consumers are catching up by about 1,200 records a minute","Consumers are falling behind by about 240 records a minute"],"correct":3,"explanation":"Lag rises 1,200 every 5 minutes, which is 240 a minute. Rising lag means consumers are falling behind producers; investigate consumer throughput and partition assignment.","code":"Group: invoicing  Topic: invoices  (total lag)\n10:00  200\n10:05  1,400\n10:10  2,600\n10:15  3,800\nConsumers: 3, one per partition, all running\nProducers: normal end-of-month volume\nBrokers: healthy"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Consumer lag","question":"Lag is 0 when the sale starts at 12:00. What is the total lag at 12:30?","options":["0, because three consumers keep up with the load","6,600, because one consumer falls 2,200 behind","18,000, because the group falls 600 a minute behind","66,000, because each consumer falls 2,200 a minute behind"],"correct":2,"explanation":"Three consumers handle 3 x 800 = 2,400 a minute against 3,000 arriving, so lag grows 600 a minute: 600 x 30 = 18,000 after 30 minutes.","code":"Topic: orders  Partitions: 3\nGroup: order-processors\n  Consumer 1 -> Partition 0\n  Consumer 2 -> Partition 1\n  Consumer 3 -> Partition 2\nEach consumer handles 800 records per minute.\nFrom 12:00 producers write 3,000 records per minute.\nAssume the rates stay steady for 30 minutes."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Consumer lag","question":"Only partition 1 shows high lag. What should you check first?","options":["consumer-2's throughput, as it alone owns partition 1","The producers, as they write too fast to all partitions","The retention time, as it is removing partition 1's records","The group size, as a fourth consumer would share partition 1"],"correct":0,"explanation":"Lag on one partition points to the consumer assigned to it. consumer-2 processes slowly, while the other partitions keep up with the same producers. A 4th consumer would sit idle.","code":"$ kafka-consumer-groups.sh --bootstrap-server localhost:9092 \\\n    --describe --group fulfilment\nPARTITION  CURRENT-OFFSET  LOG-END-OFFSET  LAG    CONSUMER\n0          8,010           8,020           10     consumer-1\n1          2,300           9,900           7,600  consumer-2\n2          7,995           8,000           5      consumer-3\nconsumer-2 host: CPU at 100%, each record takes 400 ms\nconsumer-1 and consumer-3 hosts: normal"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Consumer lag","question":"Two groups read the same payments topic. What does this readout tell you?","options":["The payments topic is failing, so both groups are affected","billing is reading events that analytics should have read","Producers are too fast for every consumer of the topic","analytics is falling behind; check its throughput and assignment"],"correct":3,"explanation":"Lag is per group: billing keeps up while analytics falls behind. With one consumer on three partitions, check analytics' throughput and assignment, not the topic or producers.","code":"Topic: payments  (3 partitions)\nGroup       Total lag   Consumers   Trend\nbilling     0           3           flat\nanalytics   50,000      1           rising\n\nProducers: normal volume\nBrokers: healthy\nRetention time: 7 days"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Consumer lag","question":"Which statement about consumer lag is false?","options":["Rising lag means producers are falling behind the consumers","It compares the latest records with the consumer's progress","Lag shrinks when consumers read faster than producers write","High lag calls for a look at throughput and partition assignment"],"correct":0,"explanation":"Rising lag means consumers are falling behind producers, not the other way round. The other statements match the lesson."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Consumer lag","question":"What does this sketch print?","options":["partition 2 lag 1050, then total 1050","partition 0 lag 300, then total 1350","partition 2 lag 1450, then total 2350","partition 2 lag 1050, then total 1350"],"correct":3,"explanation":"The lags are 300, 0 and 1050. Only partition 2 exceeds 500, so it alone is printed, and the total is 300 + 0 + 1050 = 1350.","code":"const logEnd = { 0: 1500, 1: 1000, 2: 1450 };\nconst committed = { 0: 1200, 1: 1000, 2: 400 };\nlet total = 0;\n\nfor (const p of Object.keys(logEnd)) {\n  const lag = logEnd[p] - committed[p];\n  total += lag;\n  if (lag > 500) console.log(\"partition\", p, \"lag\", lag);\n}\nconsole.log(\"total\", total);"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Consumer lag","question":"The team added partitions and consumers at 14:00. What do the readings confirm?","options":["Consumer throughput was the limit; more partitions let more work","The two extra consumers at 13:30 started the recovery","Producers slowed down at 14:00, which shrank the lag","Retention removed the backlog between 14:00 and 15:00"],"correct":0,"explanation":"At 13:30 the extra consumers sat idle (5 for 3 partitions) and lag kept rising. Once partitions and consumers rose to 6, lag fell, so consumer throughput was the bottleneck.","code":"Group: order-processors  Topic: orders\nTime   Partitions  Consumers  Total lag\n13:00  3           3          42,000\n13:30  3           5          57,000\n14:00  6           6          61,000\n14:30  6           6          30,500\n15:00  6           6          1,200\nProducers: steady volume all afternoon"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Why should you know this?","question":"Three incidents are listed in a support ticket. Which concepts explain A, B and C?","options":["A offsets; B retention; C log compaction","A retention; B consumer lag; C partition keys","A consumer lag; B replication; C retention size","A keys and partitions; B partition count; C committed offsets"],"correct":3,"explanation":"Ordering depends on keys landing in one partition, a group can't use more consumers than partitions, and a restarted consumer resumes from its committed offset.","code":"Ticket 3310: Kafka questions from the support team\nA  Customer C9's events were processed out of order;\n   they were sent without a key and spread across partitions.\nB  A 5th consumer was added to a 4-partition topic;\n   throughput did not change.\nC  A consumer crashed at 02:00 and on restart\n   carried on from where it had got to.\nPlease explain each one."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Why should you know this?","question":"Processing of a 6-partition topic is too slow with 6 consumers in the group. Why won't adding a 7th consumer help?","options":["A group can't actively use more consumers than partitions","The 7th consumer would reread every partition again","New consumers only read events published after they join","Kafka caps each group at six consumers by default"],"correct":0,"explanation":"Adding consumers only helps up to the number of partitions. The 7th consumer would sit idle; adding partitions raises the limit."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Why should you know this?","question":"A consumer crashes and restarts. Why doesn't it reprocess the whole partition from the start?","options":["Kafka deletes the records it had already read","Another group tells it where to continue","The producer resends only the unread records","It resumes from its committed offset, its saved position"],"correct":3,"explanation":"A consumer tracks its position through offsets and, after a restart, carries on from its committed offset instead of starting over."},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Why should you know this?","question":"Two engineers discuss a new topic. Which of the four messages in the options is correct?","options":["dev-b's second message, about 7 idle consumers","dev-a's second message, about 10x speed","dev-a's first message, about ordering","dev-b's third message, about who reads first"],"correct":0,"explanation":"With 3 partitions a group can use only 3 consumers, so 7 of 10 sit idle. Ordering holds only within a partition, and reading an event doesn't remove it for other groups.","code":"#kafka-help, 09:14\ndev-a: ordering is guaranteed across the whole orders topic\ndev-b: no, only within each partition\ndev-a: then 10 consumers on 3 partitions means 10x speed\ndev-b: no, 7 of them sit idle in the group\ndev-a: and once billing reads an order it's gone for analytics\ndev-b: right, unless analytics reads it first\ndev-a: ok, thanks\ndev-b: np"},
    {"topic":"partitions-consumer-groups-offsets-and-retention","section":"Why should you know this?","question":"All events for one customer must stay in order. What does the lesson's first use case do?","options":["Add partitions until every customer has their own","Send all customers' events to one consumer group per customer","Give each customer their own topic with one partition","Key the events by customer ID so they land in one partition"],"correct":3,"explanation":"Records with the same key normally go to the same partition, and ordering is guaranteed within a partition. Keying by customer ID keeps each customer's events in order."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
