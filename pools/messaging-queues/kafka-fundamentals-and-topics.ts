import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "kafka-fundamentals-and-topics",
  "idPrefix": "msg.kafka",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"What is Apache Kafka?","question":"Which requirement relies most directly on Kafka retaining events under a retention policy?","options":["Requirement 1","Requirement 2","Requirement 3","Requirement 4"],"correct":1,"explanation":"Reading last week's events a month later only works because topics keep events for the configured retention period; the others are about fan-out, volume and real-time processing.","code":"Team requirements for order events\n1. payment, inventory and analytics each process every order\n2. a reporting service starting next month reads last week's orders\n3. thousands of events per second at peak times\n4. orders are processed in real time as they arrive"},
    {"section":"What is Apache Kafka?","question":"Which statement about Kafka is false?","options":["It is a distributed event-streaming platform","Its topics keep events per retention policies","Consumers read retained events independently","Reading an event removes it for every consumer"],"correct":3,"explanation":"Unlike traditional queues, reading does not remove an event: it stays in the topic for the retention period and other consumers can still read it."},
    {"section":"What is Apache Kafka?","question":"The lesson says consumers can read retained events independently, subject to which two things?","options":["Retention and access","Partitions and replicas","Offsets and groups","Brokers and producers"],"correct":0,"explanation":"\"Consumers can read retained events independently, subject to retention and access.\""},
    {"section":"What is Apache Kafka?","question":"A colleague picks Kafka for a job where each message must vanish once one app reads it, saying \"it's just a queue\". What does the lesson say?","options":["Kafka keeps events; reads don't remove them","Kafka deletes each event once it is read","Kafka topics allow only a single consumer","Kafka can't handle large event volumes"],"correct":0,"explanation":"The lesson stresses that, unlike traditional queues, Kafka topics retain events according to retention policies; a read does not delete the event."},
    {"section":"What is Apache Kafka?","question":"What does the lesson say Kafka is designed to handle?","options":["Small numbers of large files","High volumes of event data","Relational joins over tables","One request at a time, in sync"],"correct":1,"explanation":"Kafka is a distributed event-streaming platform designed to handle high volumes of event data."},
    {"section":"Kafka architecture","question":"In Kafka's terms, what are \"orders\" and \"payments\" in this setup?","options":["A topic and a consumer group","A consumer group and a topic","A partition and a broker","A cluster and a topic"],"correct":0,"explanation":"\"orders\" is the named category of events (a topic); \"payments\" is a group of consumers sharing that topic's partitions (a consumer group).","code":"checkout-service writes order events to \"orders\"\nbrokers kafka-1, kafka-2, kafka-3 store and serve the event data\npayment-svc-a and payment-svc-b read \"orders\" as group \"payments\"\neach payment instance handles a share of the partitions\nanalytics-service reads \"orders\" on its own"},
    {"section":"Kafka architecture","question":"The orders topic was created with replication factor 1, and the broker holding partition 1 fails. What does that mean for partition 1?","options":["Another broker holds a copy, so nothing is lost","The partition moves into the consumer group","Its offsets reset to 0 on every partition","There is no copy of it on another broker"],"correct":3,"explanation":"Replication keeps copies of partitions on other brokers for resilience; with a factor of 1 there is only the one copy, on the failed broker."},
    {"section":"Kafka architecture","question":"How many records does this topic hold?","options":["3","4","10","9"],"correct":3,"explanation":"Offsets are positions within each partition: 4 + 2 + 3 = 9 records; 4 is only the largest partition and 3 the partition count.","code":"topic: orders (3 partitions)\npartition 0: offsets 0 1 2 3\npartition 1: offsets 0 1\npartition 2: offsets 0 1 2\n(each offset is one record)"},
    {"section":"Kafka architecture","question":"Two different records in the orders topic both have offset 2. How is that possible?","options":["One of them must be a replica of the other","They are in different partitions","Offsets are reused after a consumer reads","Offsets are counted per consumer group"],"correct":1,"explanation":"An offset is the position of a record within a partition, so each partition has its own offset 2."},
    {"section":"Understanding Kafka topics","question":"shop-web publishes an order event. Which services receive it?","options":["Payment and inventory","Payment only, as the first reader","All three services","Inventory only, as the last reader"],"correct":0,"explanation":"Every application subscribed to orders processes the event; email-service subscribes to a different topic, notifications.","code":"shop-web publishes:       OrderPlaced to topic orders\npayment-service reads:    orders\ninventory-service reads:  orders\nemail-service reads:      notifications\n(each service subscribes on its own)"},
    {"section":"Understanding Kafka topics","question":"The team wants a notifications topic like the lesson's examples. What does this listing show?","options":["It exists but --list hides it","It is a partition of orders","It does not exist yet","It is merged into payments"],"correct":2,"explanation":"--list shows all topics, and notifications is not among them, so it still has to be created with kafka-topics.sh --create.","code":"kafka-topics.sh --bootstrap-server localhost:9092 --list\ncustomers\ninventory\norders\npayments"},
    {"section":"Understanding Kafka topics","question":"Payment, inventory and analytics all need each order event. What is the best design according to the lesson?","options":["Publish once to orders; each app subscribes","Publish three copies, one per app","Payment reads it and forwards it to the rest","Make analytics read from payment's database"],"correct":0,"explanation":"A topic is a named stream that many applications subscribe to; the order service publishes once and each app reads the same events."},
    {"section":"Understanding Kafka topics","question":"How many times must the shop publish the event for both services to process it?","options":["Once","Twice","Three times","Once per partition"],"correct":0,"explanation":"Subscribers each read the same event from the topic, so one publish is enough for both.","code":"1. customer places order 1001 on the shop site\n2. shop publishes OrderCreated to the orders topic\n3. inventory-service subscribes to orders\n4. email-service subscribes to orders\n5. both services must process order 1001"},
    {"section":"Creating and inspecting a topic","question":"What does this command create?","options":["Six topics named payments","payments, 1 partition, 6 copies","payments on 6 brokers, 1 partition","payments, 6 partitions, 1 copy each"],"correct":3,"explanation":"--topic names one topic, --partitions 6 splits it into six partitions and --replication-factor 1 keeps a single copy of each.","code":"kafka-topics.sh \\\n  --bootstrap-server localhost:9092 \\\n  --create \\\n  --topic payments \\\n  --partitions 6 \\\n  --replication-factor 1"},
    {"section":"Creating and inspecting a topic","question":"This topic is for a resilient production cluster. What is the problem?","options":["Factor 1 keeps no copy on another broker","3 partitions need 3 separate topics","--create must come after --topic","The server must be localhost:9092"],"correct":0,"explanation":"The lesson says replication factor 1 is fine for a single-broker learning environment but not for a resilient production cluster.","code":"# production cluster: brokers kafka-1, kafka-2, kafka-3\nkafka-topics.sh \\\n  --bootstrap-server kafka-1:9092 \\\n  --create \\\n  --topic payments \\\n  --partitions 3 \\\n  --replication-factor 1"},
    {"section":"Creating and inspecting a topic","question":"What should replace TBD to show the orders topic's details?","options":["--list --topic orders","--describe --topic orders","--create --topic orders","--topic orders --from-beginning"],"correct":1,"explanation":"The lesson describes a topic with kafka-topics.sh --describe --topic orders; --create makes it and --from-beginning is a consumer option.","code":"# exercise 4: list the topics\nkafka-topics.sh --bootstrap-server localhost:9092 --list\n# exercise 5: describe the orders topic\nkafka-topics.sh --bootstrap-server localhost:9092 TBD\n# expected: the topic's partitions are shown"},
    {"section":"Creating and inspecting a topic","question":"Which option does this command leave out that every lesson command includes?","options":["--bootstrap-server localhost:9092","--describe --topic inventory","--from-beginning","--list"],"correct":0,"explanation":"Every lesson command names the broker to connect to with --bootstrap-server localhost:9092.","code":"kafka-topics.sh \\\n  --create \\\n  --topic inventory \\\n  --partitions 3 \\\n  --replication-factor 1"},
    {"section":"Creating and inspecting a topic","question":"From this describe output, how many copies of each partition does the cluster keep?","options":["1","3","2","6"],"correct":2,"explanation":"The replication factor is 2 and each partition lists two replica brokers; 3 is the partition (and broker) count, and 6 is the total number of copies.","code":"cluster brokers: 1, 2, 3\nTopic: orders  PartitionCount: 3  ReplicationFactor: 2\n  Partition: 0  Leader: 1  Replicas: 1,2\n  Partition: 1  Leader: 2  Replicas: 2,3\n  Partition: 2  Leader: 3  Replicas: 3,1"},
    {"section":"Creating and inspecting a topic","question":"Why does the lesson say replication factor 1 is fine in the learning environment?","options":["Learning topics never hold any data","Factor 1 makes producers faster","It has only a single broker","Consumers can't read replicas"],"correct":2,"explanation":"With one broker there is nowhere else to keep a copy; the lesson says factor 1 suits a single-broker learning environment, not production."},
    {"section":"Producing Kafka messages","question":"How many records does this session add to the orders topic?","options":["1","2","4","3"],"correct":3,"explanation":"Each line typed into the console producer becomes a record; repeating orderId 1001 does not merge or replace anything.","code":"kafka-console-producer.sh \\\n  --bootstrap-server localhost:9092 \\\n  --topic orders\n{\"orderId\":\"1001\",\"status\":\"CREATED\"}\n{\"orderId\":\"1002\",\"status\":\"CREATED\"}\n{\"orderId\":\"1001\",\"status\":\"PAID\"}"},
    {"section":"Producing Kafka messages","question":"Why does terminal 2 never show order 1004?","options":["The consumer needs --partitions 3","Producers wait for a consumer first","It went to payments, not orders","JSON lines can't be consumed"],"correct":2,"explanation":"The producer's --topic is payments while the consumer reads orders; --from-beginning would have shown it if both used the same topic.","code":"# terminal 1\nkafka-console-producer.sh --bootstrap-server localhost:9092 --topic payments\n{\"orderId\":\"1004\",\"status\":\"CREATED\"}\n# terminal 2\nkafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning"},
    {"section":"Producing Kafka messages","question":"In the console producer, how do you publish three separate events?","options":["Put all three on a single line","Type each event on its own line","Wrap them in one JSON array","Send them with kafka-topics.sh"],"correct":1,"explanation":"Each line you type becomes one record, so three lines give three events."},
    {"section":"Producing Kafka messages","question":"A student types one event pretty-printed like this. How many records does it create?","options":["1","2","3","4"],"correct":3,"explanation":"The console producer turns each line into a record, so the four lines become four records; that is why the lesson puts each event on one line.","code":"kafka-console-producer.sh \\\n  --bootstrap-server localhost:9092 \\\n  --topic orders\n{\n  \"orderId\": \"1004\",\n  \"status\": \"CREATED\"\n}"},
    {"section":"Producing Kafka messages","question":"In lab exercise 7 you publish three order events. Where do they end up?","options":["Straight into each consumer's memory","Only in the producer's local log","In the orders topic, on the broker","In a queue that deletes them on read"],"correct":2,"explanation":"The producer publishes to the topic, and the broker stores and serves the event data until consumers read it."},
    {"section":"Producing Kafka messages","question":"Partition 0 of audit holds offsets 0 to 4. Which offsets do the three typed records get?","options":["4, 5, 6","5, 6, 7","1, 2, 3","0, 1, 2"],"correct":1,"explanation":"The topic has one partition and its records sit at positions 0 to 4, so the next three records take positions 5, 6 and 7.","code":"kafka-topics.sh --bootstrap-server localhost:9092 --describe --topic audit\nTopic: audit  PartitionCount: 1  ReplicationFactor: 1\nkafka-console-producer.sh --bootstrap-server localhost:9092 --topic audit\n{\"event\":\"login\"}\n{\"event\":\"logout\"}\n{\"event\":\"login\"}"},
    {"section":"Consuming Kafka messages","question":"How many events does this consumer print in total?","options":["2","3","6","5"],"correct":3,"explanation":"--from-beginning reads the 3 retained events, and the consumer then keeps printing the 2 that arrive: 3 + 2 = 5.","code":"# orders already holds 1001, 1002, 1003 (all retained)\nkafka-console-consumer.sh \\\n  --bootstrap-server localhost:9092 \\\n  --topic orders \\\n  --from-beginning\n# while it runs, a producer publishes 1004 and 1005"},
    {"section":"Consuming Kafka messages","question":"This time the consumer has no --from-beginning. How many events does it print?","options":["0","2","3","5"],"correct":1,"explanation":"Without --from-beginning the console consumer shows only events that arrive after it starts: 1004 and 1005.","code":"# orders already holds 1001, 1002, 1003 (all retained)\nkafka-console-consumer.sh \\\n  --bootstrap-server localhost:9092 \\\n  --topic orders\n# while it runs, a producer publishes 1004 and 1005"},
    {"section":"Consuming Kafka messages","question":"Retention has removed events older than 7 days. Which events can this consumer print on day 9?","options":["1001 to 1005","1004 and 1005","None of them","1001 to 1003"],"correct":1,"explanation":"On day 9 the day-1 events are 8 days old (past 7, removed) and the day-3 events are 6 days old (kept); --from-beginning reads all retained events.","code":"topic orders, retention 7 days\nday 1: events 1001 to 1003 published\nday 3: events 1004 and 1005 published\nday 9: console consumer started with --from-beginning\n(no other events were published)"},
    {"section":"Consuming Kafka messages","question":"Which option should be added to see the three earlier events?","options":["--replication-factor 1","--partitions 3","--from-beginning","--describe"],"correct":2,"explanation":"--from-beginning reads all retained messages, not just the ones that arrive after the consumer starts; the events are well within retention.","code":"kafka-console-consumer.sh \\\n  --bootstrap-server localhost:9092 \\\n  --topic orders\n# shows nothing, though 1001-1003 were produced an hour ago\n# the topic's retention is 7 days"},
    {"section":"Consuming Kafka messages","question":"Two terminals run this same command against orders, which holds 3 retained events. How many does each print?","options":["3 each","3, then 0","6 each","2 and 1"],"correct":0,"explanation":"Reading does not remove events, so each consumer independently reads all 3 retained events from the beginning.","code":"kafka-console-consumer.sh \\\n  --bootstrap-server localhost:9092 \\\n  --topic orders \\\n  --from-beginning\n# terminal 2 starts a minute after terminal 1"},
    {"section":"Consuming Kafka messages","question":"Which statement about the console consumer is false?","options":["It names its topic with --topic","It finds the broker via --bootstrap-server","Without --from-beginning it shows only new events","--from-beginning sends events back to the producer"],"correct":3,"explanation":"--from-beginning makes the consumer read all retained events in the topic; nothing is sent back to the producer."},
    {"section":"Practical lab: Kafka topics","question":"This is the output of lab exercise 5. Which earlier exercise was not done as the lab asks?","options":["Exercise 3: configure 3 partitions","Exercise 1: connect to the broker","Exercise 2: create an orders topic","Exercise 4: list the topics"],"correct":0,"explanation":"The topic exists and was listed, but it has 1 partition; exercise 3 asks for three partitions.","code":"kafka-topics.sh --bootstrap-server localhost:9092 --describe --topic orders\nTopic: orders  PartitionCount: 1  ReplicationFactor: 1\n  Partition: 0  Leader: 0  Replicas: 0\n(no other partitions are listed)\n(exercise 4 listed the orders topic fine)"},
    {"section":"Practical lab: Kafka topics","question":"Compared with the lesson's lab, which two exercises in this plan are swapped?","options":["6 and 7","6 and 8","7 and 8","4 and 5"],"correct":1,"explanation":"The lab starts a producer (6), publishes three events (7), then starts a consumer (8); here the producer and consumer are swapped.","code":"1. Connect to the Kafka broker\n2. Create an orders topic\n3. Configure three partitions\n4. List the topics\n5. Describe the topic\n6. Start a consumer\n7. Publish three order events\n8. Start a producer"},
    {"section":"Practical lab: Kafka topics","question":"Which runtime does the Kafka lab list as a prerequisite?","options":["A Python 3 runtime and pip","A .NET runtime and Visual Studio","A Java runtime suited to your Kafka","A Node.js runtime and npm"],"correct":2,"explanation":"The prerequisites include a Java runtime suited to your Kafka distribution, plus Kafka, a running broker, the CLI tools and terminal access."},
    {"section":"Practical lab: Kafka topics","question":"What does exercise 10 show about the three events?","options":["Each got a global offset, from 1 to 3","All of them are stored in partition 1","Offsets count per partition, from 0","Reading them reset their offsets to 0"],"correct":2,"explanation":"An offset is a record's position within its partition, so partitions 0 and 2 each start at offset 0; partition 1 happens to hold none.","code":"exercise 7: published 1001, 1002, 1003 to orders (3 partitions)\nexercise 9: the consumer printed all three events\nexercise 10: offsets found\n  partition 0: offset 0 (1002)\n  partition 1: none\n  partition 2: offsets 0, 1 (1001, 1003)"},
    {"section":"Practical lab: Kafka topics","question":"Which lab prerequisite is most likely missing?","options":["Terminal access","The Kafka command-line tools","Three partitions","A running broker"],"correct":3,"explanation":"The CLI tool ran in a terminal but could not reach anything at localhost:9092, so the running broker is what is missing.","code":"exercise 1: connect to the Kafka broker\nkafka-topics.sh --bootstrap-server localhost:9092 --list\nerror: connection to node localhost:9092 could not be established\nexercise 2: create an orders topic - blocked\nexercise 3: configure three partitions - blocked"},
    {"section":"Practical lab: Kafka topics","question":"Which lab exercise does this command carry out?","options":["Exercise 4: list the topics","Exercise 5: describe the topic","Exercise 2: create the topic","Exercise 10: check the offsets"],"correct":1,"explanation":"--describe --topic orders describes the topic, which is exercise 5, right after listing the topics in exercise 4.","code":"# run right after the topics were listed\nkafka-topics.sh \\\n  --bootstrap-server localhost:9092 \\\n  --describe \\\n  --topic orders"},
    {"section":"Why should you know this?","question":"Does the audit service see order 1001 on Wednesday?","options":["No: analytics already consumed it","No: it only gets events after it starts","Yes, but only if analytics re-reads it","Yes: it's still inside the 7-day retention"],"correct":3,"explanation":"As in use case 2, Kafka keeps events for the retention period; Monday to Wednesday is 2 days, and analytics reading it removed nothing.","code":"orders topic retention: 7 days\nMon 09:00  order 1001 published\nTue 10:00  analytics service reads order 1001\nWed 11:00  audit service starts for the first time\nWed 11:00  audit reads orders from the beginning"},
    {"section":"Why should you know this?","question":"Per the lesson's third use case, what do these commands prove?","options":["A pipeline works end to end","The topic is ready for production","Events are deleted once they are read","The topic has resilient replicas"],"correct":0,"explanation":"Creating a topic, publishing test events and consuming them from the command line proves a pipeline works end to end; factor 1 is not production-ready.","code":"kafka-topics.sh --bootstrap-server localhost:9092 --create --topic orders --partitions 3 --replication-factor 1\nkafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders\n{\"orderId\":\"1001\",\"status\":\"CREATED\"}\n{\"orderId\":\"1002\",\"status\":\"CREATED\"}\nkafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning"},
    {"section":"Why should you know this?","question":"In the lesson's first use case, which services read the same order events?","options":["Payment, shipping and email","Payment, inventory and analytics","Inventory, billing and audit","Analytics, search and email"],"correct":1,"explanation":"Use case 1: the order service publishes to orders and payment, inventory and analytics each read the same events."},
  ] as SeedQuestion[]).map(retireAt([2,3,4,6,10,13,20,31,33,36,37,44,46,48,49])),
};
