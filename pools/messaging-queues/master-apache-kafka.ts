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
    }
  ]
};
