import type { Lesson } from "../types";

// Custom course (not GQ): Messaging Queues & Event Streaming. Written from the course document provided by the team.
// Generated from structured data (scripts/custom-courses) — edit the lesson text here directly.
export const messagingLessons: Lesson[] = [
  {
    "slug": "introduction-to-messaging-queues",
    "title": "Introduction to Messaging Queues",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Almost every enterprise system you will build or support passes work between applications through a messaging system: banks, insurers, payment processors, retailers and government systems all rely on it. Developers need to send and receive messages correctly, and application support engineers need to know where a message is when something goes wrong. Use case 1: A customer places an order, and the order, payment, inventory, email and warehouse systems each pick up the same order message and do their part independently. Use case 2: The inventory service goes down for 10 minutes, but orders keep being accepted because they wait safely in a queue until it comes back. Use case 3: A support ticket says \"orders are not arriving\", and you know to check the queue, the consumer and the dead-letter queue instead of guessing. This lesson covers the ideas and words every later module uses."
      },
      {
        "heading": "What is a messaging queue?",
        "content": "A messaging queue is a communication mechanism that lets two or more applications exchange information without having to talk to each other directly at the same time. Instead of Application A calling Application B directly, Application A sends a message to a messaging system. Application B retrieves and processes that message when it is ready. The software that sits in the middle and manages this is called middleware, or a message broker."
      },
      {
        "heading": "Example: an online shopping application",
        "content": "In a messaging-based design, the order application publishes one order message, and each other application processes it independently, so a slow or broken step does not hold up the others. When a customer places an order, the system may need to: 1. Record the order. 2. Process payment. 3. Update inventory. 4. Send an order confirmation. 5. Notify the warehouse."
      },
      {
        "heading": "Why use messaging queues?",
        "content": "Messaging queues give six main advantages: 1. Decoupling — applications do not need direct dependencies on one another. 2. Reliability — messages can be stored while a consumer is unavailable, depending on configuration. 3. Scalability — multiple consumers can share the workload. 4. Asynchronous processing — applications do not have to wait for processing to finish. 5. Resilience — a temporary application failure does not have to stop messages from being produced. 6. Integration — different applications and technologies can exchange information through one messaging layer."
      },
      {
        "heading": "Synchronous versus asynchronous communication",
        "content": "Synchronous communication: Application A sends a request and waits for Application B to respond. Example: a customer checks an account balance and the application waits for the banking service to answer. Asynchronous communication: Application A sends a message and carries on without waiting for the receiving application to finish. Example: an order is placed in a queue and processed later by another application. Messaging queues are the standard way to make communication asynchronous."
      },
      {
        "heading": "Two fundamental messaging patterns",
        "content": "Point-to-point messaging: a producer sends a message to a queue, and one consumer receives each message. Several consumers can compete for the work in a queue, but any given message is normally delivered to only one of them. Use it for jobs that must be done once, such as processing a payment. Publish/subscribe messaging: a producer publishes an event, and every subscriber receives its own copy. Subscribers process events independently of one another. Use it when several systems need to react to the same event, such as an order being created."
      },
      {
        "heading": "Important messaging terminology",
        "content": "These terms are used across IBM MQ, MSMQ and Kafka: 1. Producer — the application that creates and sends messages. 2. Consumer — the application that receives and processes messages. 3. Broker — the middleware that manages messaging. 4. Queue — a destination where messages are stored. 5. Topic — a named destination or stream that messages are published to. 6. Payload — the actual information carried in a message. 7. Acknowledgement — a confirmation of receipt or successful processing, depending on the technology. 8. Persistence — the ability to keep messages beyond short-lived application activity. 9. Dead-letter queue — a destination for messages that cannot be delivered normally. 10. Retry — an attempt to process a failed message again."
      },
      {
        "heading": "Knowledge check",
        "content": "Can you answer these in your own words? 1. What is the primary purpose of a messaging queue? 2. What is the difference between synchronous and asynchronous communication? 3. What is a message producer? 4. What is a message consumer? 5. What is the difference between point-to-point and publish/subscribe messaging?"
      }
    ]
  },
  {
    "slug": "messaging-architecture-and-message-structure",
    "title": "Messaging Architecture & Message Structure",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Knowing exactly how a message travels lets you find where it stopped, and knowing what a message contains lets you design messages other teams can rely on. Use case 1: A developer designs an ORDER_CREATED message with an ID, headers and a clear JSON payload that the payment and inventory teams can both read. Use case 2: A support engineer traces a missing order through each step, from producer to destination to consumer, to find the step that failed. Use case 3: A correlation ID in the message headers links a payment reply back to the original order request."
      },
      {
        "heading": "How a message travels through a messaging system",
        "content": "Every troubleshooting question later in the course comes back to these steps: which one did the message reach? A typical messaging process follows these steps: 1. A producer creates a message. 2. The producer sends the message to a messaging destination (a queue or topic). 3. The messaging system accepts and stores the message according to its configuration. 4. A consumer retrieves the message. 5. The consumer processes the message. 6. The messaging system records the completion or acknowledgement according to its delivery model."
      },
      {
        "heading": "Understanding message structure",
        "content": "Headers describe the message (who sent it, what type it is, when it expires); the payload is the business information being exchanged. A message normally contains some combination of: 1. A message identifier. 2. Message headers or metadata. 3. The message body, or payload. 4. Optional correlation information that links related messages. 5. Optional timestamp and expiration information."
      },
      {
        "heading": "Example JSON payload",
        "content": "Here is an example order message payload. The messageId identifies the message, eventType says what happened, and the remaining fields are the business data the consumers need.",
        "code": "{\n  \"messageId\": \"MSG10001\",\n  \"eventType\": \"ORDER_CREATED\",\n  \"orderId\": \"ORD5001\",\n  \"customerId\": \"CUST100\",\n  \"amount\": 250.00,\n  \"currency\": \"USD\"\n}"
      },
      {
        "heading": "Producers, destinations and consumers",
        "content": "The producer only needs to know the destination, not who will read the message. The consumer only needs to know the destination and the message format, not who sent it. This is what decoupling means in practice: either side can be changed, scaled or restarted without the other side changing, as long as both agree on the destination and the message structure. Because both sides depend on the message format, serialization (turning the payload into bytes, for example JSON) and a shared schema matter. A payload the consumer cannot interpret causes a serialization error."
      }
    ]
  },
  {
    "slug": "delivery-guarantees-persistence-and-ordering",
    "title": "Delivery Guarantees, Persistence & Ordering",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Delivery guarantees decide whether a message can be lost or processed twice, which matters a great deal when the message is money. Use case 1: A payment message is delivered twice under at-least-once delivery, and an idempotency check stops the customer being charged twice. Use case 2: The processing application is offline overnight, and persistent messages are still waiting for it in the morning. Use case 3: A dispatch event is processed before the order exists, and understanding ordering guarantees explains why and how to prevent it."
      },
      {
        "heading": "Message delivery guarantees",
        "content": "There are three delivery models, each with its own main concern: 1. At-most-once — a message is delivered zero or one time. The main concern is possible message loss. 2. At-least-once — a message may be delivered more than once. The main concern is duplicate processing. 3. Exactly-once — processing is protected against duplicate effects within defined guarantees. The main concern is that it requires correct configuration and application design."
      },
      {
        "heading": "Exactly-once is not automatic",
        "content": "Important: exactly-once delivery and exactly-once business processing are not automatically the same thing. Applications should use idempotency controls when duplicate processing could cause financial or business problems. An idempotent consumer produces the same result whether it processes a message once or several times, for example by recording each processed messageId or orderId and ignoring repeats."
      },
      {
        "heading": "Message persistence",
        "content": "Persistent messaging allows messages to survive certain system or application interruptions. Example: a payment application sends a transaction message while the processing application is offline. The messaging system can retain the message, according to its persistence and retention configuration, so it can be processed later."
      },
      {
        "heading": "Message ordering",
        "content": "Message ordering determines the sequence in which messages are delivered or processed. Different technologies provide different ordering guarantees. Kafka ordering, for example, is guaranteed within a partition, not across an entire multi-partition topic. Consider this business sequence. If the payment event is processed before the order is created, the business process could fail: 1. Customer creates an order. 2. Customer pays for the order. 3. Warehouse receives the order. 4. Warehouse dispatches the order."
      },
      {
        "heading": "Practical exercise: order processing",
        "content": "Scenario: a shopping application generates 100 orders, and the inventory service is unavailable for 10 minutes. The goal is to understand decoupling, persistence, asynchronous processing and retry mechanisms. Work out your answers to these questions: 1. What happens if the application uses synchronous communication? 2. How could a messaging queue improve reliability? 3. Where should messages be stored? 4. What happens when the inventory service becomes available? 5. What happens if an order message fails repeatedly?"
      },
      {
        "heading": "Exercise model answer",
        "content": " with synchronous calls, orders fail or wait for 10 minutes. With a queue, the 100 order messages are stored persistently on the queue (or topic) and the order application keeps working. When inventory comes back, it works through the backlog. A message that keeps failing is retried a limited number of times, then moved to a dead-letter queue for investigation."
      }
    ]
  },
  {
    "slug": "ibm-mq-architecture-and-queues",
    "title": "IBM MQ Architecture & Queues",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "IBM MQ is the backbone of messaging in many banks, insurers and payment processors, and support teams spend real time with its queues and channels. Use case 1: A payment system on one server sends messages to a settlement system on another, through queue managers connected by channels. Use case 2: A message never arrives at a remote system, and knowing about transmission queues and channels tells you exactly where to look. Use case 3: A message lands in the dead-letter queue, and you know what that queue is for and why the message went there."
      },
      {
        "heading": "What is IBM MQ?",
        "content": "IBM MQ is an enterprise messaging platform that lets applications exchange information reliably. It is commonly used in banking, insurance, payment processing, government systems, enterprise application integration and communication with legacy applications. IBM MQ provides messaging services that separate sending applications from receiving applications."
      },
      {
        "heading": "IBM MQ architecture",
        "content": "A queue belongs to a queue manager, and an application normally connects to a queue manager before it can use any messaging services. The queue manager is the central component of IBM MQ. The main components are: 1. Queue Manager — manages queues and messaging resources. 2. Local Queue — stores messages on a queue manager. 3. Remote Queue Definition — represents a destination queue on another queue manager; it is not itself where the messages are stored. 4. Transmission Queue — holds messages waiting to be sent to another queue manager. 5. Channel — the communication link between queue managers. 6. Listener — listens for incoming network connections. 7. Message Channel Agent (MCA) — transfers messages between queue managers. 8. Dead-Letter Queue — stores messages that cannot be delivered normally."
      },
      {
        "heading": "Types of IBM MQ queues",
        "content": "IBM MQ has four queue types you need to know: 1. Local queue — a queue physically managed by the queue manager. Applications can put messages onto it and get messages from it, subject to permissions. 2. Remote queue definition — a definition that identifies a destination queue on another queue manager. It provides routing information; it does not store the destination messages itself. 3. Transmission queue — a special local queue that holds messages waiting to be transmitted to another queue manager. 4. Dead-letter queue — stores messages that cannot be delivered to their intended destinations."
      },
      {
        "heading": "Understanding IBM MQ channels",
        "content": "Channels let messages move between queue managers. In a basic sender/receiver channel arrangement: 1. The sender channel sends messages. 2. The receiver channel receives messages. 3. Message Channel Agents perform the transfer. 4. A listener accepts incoming network connections."
      },
      {
        "heading": "How a message reaches another queue manager",
        "content": "Putting it together: an application puts a message to a remote queue definition, the queue manager places it on the transmission queue, the sender channel's MCA takes it across the network to the other queue manager's listener and receiver channel, and it arrives on the real local queue there."
      }
    ]
  },
  {
    "slug": "ibm-mq-administration-and-troubleshooting",
    "title": "IBM MQ Administration & Troubleshooting",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Being able to inspect and fix IBM MQ from the command line is one of the most practical skills for MQ developers and support engineers. Use case 1: You create ORDER.QUEUE with one MQSC command and test it with the sample programs before any application code exists. Use case 2: An application cannot send messages, and checking queue depth and permissions shows the queue is full. Use case 3: Remote messages stop arriving, and DISPLAY CHANNEL shows the channel has stopped."
      },
      {
        "heading": "IBM MQ message processing",
        "content": "In the last step, committed means the work is final; backed out means it is undone and the message goes back on the queue. The steps are: 1. The application connects to a queue manager. 2. The application opens a queue. 3. The application puts a message onto the queue. 4. IBM MQ stores the message according to its settings. 5. The receiving application connects to the queue manager. 6. The receiving application gets the message. 7. The message is committed or backed out according to transaction handling."
      },
      {
        "heading": "Introduction to MQSC commands",
        "content": "MQSC (IBM MQ Script Commands) is the command interface used to administer IBM MQ resources. These DISPLAY commands show the queue manager, all queues, queue status, channels and listeners:",
        "code": "DISPLAY QMGR\nDISPLAY QUEUE(*)\nDISPLAY QSTATUS(*)\nDISPLAY CHANNEL(*)\nDISPLAY LISTENER(*)"
      },
      {
        "heading": "Creating and viewing a queue",
        "content": "Create a local queue with DEFINE QLOCAL, then view its definition with DISPLAY QLOCAL:",
        "code": "DEFINE QLOCAL(ORDER.QUEUE)\nDISPLAY QLOCAL(ORDER.QUEUE)"
      },
      {
        "heading": "Sending and receiving with the sample programs",
        "content": "IBM MQ ships with sample programs for testing. amqsput puts a message on a queue and amqsget gets messages from it. Both take the queue name and the queue manager name. These examples assume an appropriately configured IBM MQ installation with the sample applications installed. Replace QM1 with your actual queue manager name.",
        "code": "amqsput ORDER.QUEUE QM1\namqsget ORDER.QUEUE QM1"
      },
      {
        "heading": "IBM MQ troubleshooting",
        "content": "For each problem, start with the first check: 1. Application cannot connect — possible cause: queue manager unavailable. First check: queue manager status. 2. Message cannot be sent — possible cause: queue full or permissions. First check: queue depth and authorization. 3. Message is not received — possible cause: consumer unavailable. First check: the application and queue status. 4. Remote message not delivered — possible cause: channel stopped. First check: the channel and the transmission queue. 5. Message in the dead-letter queue — possible cause: delivery failure. First check: the reason code and the MQ dead-letter header. 6. Connection failure — possible cause: network or TLS issue. First check: the listener, connection settings and certificates."
      },
      {
        "heading": "Practical lab: IBM MQ",
        "content": "Objective: create a local queue, then send and receive a test message. Expected result: you successfully send and retrieve a message using IBM MQ. Prerequisites: IBM MQ installed in a lab environment, a running queue manager, administrative access, and the IBM MQ sample applications. Use a licensed or otherwise authorised training installation. Exercises: 1. Start the queue manager. 2. Open the MQ command environment (runmqsc). 3. Display queue manager information. 4. Create ORDER.QUEUE. 5. Display the queue definition. 6. Send a test message. 7. Retrieve the message. 8. Inspect queue depth."
      },
      {
        "heading": "Lab commands",
        "content": "In MQSC, display the queue manager, create the queue and view it. Then use amqsput and type the message Order 1001 created successfully, and finally read it back with amqsget. Check CURDEPTH with DISPLAY QLOCAL before and after to watch the queue depth change.",
        "code": "DISPLAY QMGR\nDEFINE QLOCAL(ORDER.QUEUE)\nDISPLAY QLOCAL(ORDER.QUEUE)\n\namqsput ORDER.QUEUE QM1\nOrder 1001 created successfully\n\namqsget ORDER.QUEUE QM1"
      }
    ]
  },
  {
    "slug": "microsoft-message-queuing-msmq",
    "title": "Microsoft Message Queuing (MSMQ)",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Many existing Windows enterprise applications still depend on MSMQ, and supporting them means knowing how its queues work. Use case 1: A legacy .NET order system writes to a private queue that a Windows service reads from. Use case 2: A receiving application reports \"access denied\", and you know to check the queue's security permissions. Use case 3: Your team plans a migration off an older Windows server, and you can explain what the MSMQ-based parts actually do. Teach and treat MSMQ as a technology for supporting existing Windows systems, not as an automatic choice for new architectures."
      },
      {
        "heading": "What is MSMQ?",
        "content": "Microsoft Message Queuing (MSMQ) is a messaging technology Windows applications use to exchange messages asynchronously. Applications send messages to queues and retrieve them later. MSMQ is particularly relevant when supporting older or existing Windows-based enterprise applications."
      },
      {
        "heading": "MSMQ architecture",
        "content": "Important components include: 1. The Message Queuing service. 2. The queue manager. 3. Message queues. 4. Sending applications. 5. Receiving applications. 6. Message storage. 7. Transaction and acknowledgement mechanisms."
      },
      {
        "heading": "Types of MSMQ queues",
        "content": "MSMQ queues are private or public, and transactional or non-transactional: 1. Private queues — maintained locally and not registered in Active Directory. Example path: .\\Private$\\OrderQueue. 2. Public queues — registered in Active Directory and available through the enterprise MSMQ infrastructure. 3. Transactional queues — support transactional messaging, which helps make sure a message is committed or rolled back as part of a transaction. 4. Non-transactional queues — do not use MSMQ transaction processing."
      },
      {
        "heading": "MSMQ message flow",
        "content": "1. The application creates a message. 2. The application identifies the destination queue. 3. The message is submitted to MSMQ. 4. MSMQ stores and routes the message. 5. The receiving application retrieves it. 6. The application processes the message."
      },
      {
        "heading": "Creating an MSMQ queue using PowerShell",
        "content": "Create a private queue, list queues, get one queue, and check the MSMQ Windows service. These commands require MSMQ to be installed and the PowerShell MSMQ module to be available.",
        "code": "New-MsmqQueue -Name \"OrderQueue\"\nGet-MsmqQueue\nGet-MsmqQueue -Name \"OrderQueue\"\nGet-Service MSMQ"
      },
      {
        "heading": "Sending a message from .NET",
        "content": "A basic .NET Framework example using System.Messaging. It creates the private queue if it does not exist, then sends a string message.",
        "code": "using System.Messaging;\n\nstring path = @\".\\Private$\\OrderQueue\";\n\nif (!MessageQueue.Exists(path))\n{\n    MessageQueue.Create(path);\n}\n\nMessageQueue queue = new MessageQueue(path);\n\nqueue.Send(\"Order 1001 created\");"
      },
      {
        "heading": "Receiving a message in .NET",
        "content": "Receiving needs a formatter that knows the message body type, here XmlMessageFormatter for a string. Receive() takes the message off the queue. This is an illustrative example for a compatible Windows/.NET Framework environment. Production applications should add error handling, security, transaction handling and timeout settings.",
        "code": "using System.Messaging;\n\nstring path = @\".\\Private$\\OrderQueue\";\n\nMessageQueue queue = new MessageQueue(path);\n\nqueue.Formatter = new XmlMessageFormatter(\n    new string[] { \"System.String\" }\n);\n\nvar message = queue.Receive();\n\nConsole.WriteLine(message.Body);"
      },
      {
        "heading": "MSMQ troubleshooting",
        "content": "Each common problem and its usual cause: 1. Cannot connect to queue — the queue path is incorrect. 2. Queue not found — the MSMQ feature or the queue is not installed. 3. Message not received — the consumer application is not running. 4. Access denied — queue security permissions. 5. Message not delivered — a routing, destination or connectivity issue. 6. Message processing failure — an invalid payload or an application error."
      },
      {
        "heading": "Practical lab: MSMQ",
        "content": "Objective: create a private queue and verify message delivery. Expected result: you can show how a Windows application sends and receives messages using MSMQ. Environment: a Windows training machine with the MSMQ feature installed, PowerShell access, a compatible .NET development environment and permission to create private queues. Exercises: 1. Check whether MSMQ is installed. 2. Verify the MSMQ service. 3. Create a private queue named OrderQueue. 4. List the available queues. 5. Send a test message using a compatible .NET application. 6. Retrieve the message. 7. Verify the message is no longer on the queue after retrieval."
      }
    ]
  },
  {
    "slug": "kafka-fundamentals-and-topics",
    "title": "Kafka Fundamentals & Topics",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Kafka is the most common platform for event streaming and microservice events, and it behaves differently from the queues in IBM MQ and MSMQ. Use case 1: An order service publishes to the orders topic and payment, inventory and analytics each read the same events. Use case 2: A new reporting service starts next month and still reads last week's order events, because Kafka keeps them for the retention period. Use case 3: You create a topic, publish test events and consume them from the command line to prove a pipeline works end to end."
      },
      {
        "heading": "What is Apache Kafka?",
        "content": "Apache Kafka is a distributed event-streaming platform designed to handle high volumes of event data. It is used for real-time data processing, event-driven architectures, microservices communication, log aggregation, application monitoring, data integration and streaming analytics. Unlike traditional queues, Kafka topics retain events according to configured retention policies. Consumers can read retained events independently, subject to retention and access."
      },
      {
        "heading": "Kafka architecture",
        "content": "Kafka is made of these parts: 1. Broker — a Kafka server that stores and serves event data. 2. Cluster — a collection of Kafka brokers. 3. Topic — a named category of events. 4. Partition — an ordered, independently managed portion of a topic. 5. Producer — an application that publishes events. 6. Consumer — an application that reads events. 7. Consumer group — a group of consumers sharing a topic's partitions. 8. Offset — the position of a record within a partition. 9. Replication — copies of partitions kept on other brokers for resilience."
      },
      {
        "heading": "Understanding Kafka topics",
        "content": "A topic is a named stream of events. Typical topic names are orders, payments, customers, inventory and notifications. An online shopping application might publish an order event to the orders topic. Other applications subscribe to the topic and process the event."
      },
      {
        "heading": "Creating and inspecting a topic",
        "content": "Create a topic with 3 partitions, list topics, and describe a topic. A replication factor of 1 is fine for a single-broker learning environment, but not for a resilient production cluster.",
        "code": "kafka-topics.sh \\\n  --bootstrap-server localhost:9092 \\\n  --create \\\n  --topic orders \\\n  --partitions 3 \\\n  --replication-factor 1\n\nkafka-topics.sh \\\n  --bootstrap-server localhost:9092 \\\n  --list\n\nkafka-topics.sh \\\n  --bootstrap-server localhost:9092 \\\n  --describe \\\n  --topic orders"
      },
      {
        "heading": "Producing Kafka messages",
        "content": "Start the console producer, then type one event per line. Each line becomes a record in the orders topic.",
        "code": "kafka-console-producer.sh \\\n  --bootstrap-server localhost:9092 \\\n  --topic orders\n\n{\"orderId\":\"1001\",\"status\":\"CREATED\"}\n{\"orderId\":\"1002\",\"status\":\"CREATED\"}\n{\"orderId\":\"1003\",\"status\":\"CREATED\"}"
      },
      {
        "heading": "Consuming Kafka messages",
        "content": "Start the console consumer. --from-beginning reads all retained messages in the topic, not just new ones.",
        "code": "kafka-console-consumer.sh \\\n  --bootstrap-server localhost:9092 \\\n  --topic orders \\\n  --from-beginning"
      },
      {
        "heading": "Practical lab: Kafka topics",
        "content": "Objective: create a topic, publish events and consume them. Expected result: you create a Kafka topic and show events being produced and consumed. Prerequisites: Kafka installed (or a prepared Kafka training environment), a running broker, the Kafka command-line tools, a Java runtime suited to your Kafka distribution, and terminal access. Exercises: 1. Connect to the Kafka broker. 2. Create an orders topic. 3. Configure three partitions. 4. List the topics. 5. Describe the topic. 6. Start a producer. 7. Publish three order events. 8. Start a consumer. 9. Retrieve the events. 10. Investigate the topic offsets."
      }
    ]
  },
  {
    "slug": "partitions-consumer-groups-offsets-and-retention",
    "title": "Partitions, Consumer Groups, Offsets & Retention",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Partitions, consumer groups and offsets are the Kafka ideas people most often confuse, especially if they only know traditional queues. They decide ordering, parallelism and what happens after a crash. Use case 1: All events for one customer must stay in order, so they are keyed by customer ID and land in the same partition. Use case 2: Processing is too slow, and adding consumers only helps up to the number of partitions. Use case 3: A consumer crashes and restarts, and it carries on from its committed offset instead of starting over."
      },
      {
        "heading": "Understanding Kafka partitions",
        "content": "Partitions divide a topic into smaller ordered sequences, and they help Kafka spread storage and processing across brokers. In the example below, the orders topic has three partitions and each order lands in one of them.",
        "code": "Topic: orders\n\nPartition 0\n  Order 1001\n  Order 1004\n\nPartition 1\n  Order 1002\n  Order 1005\n\nPartition 2\n  Order 1003\n  Order 1006"
      },
      {
        "heading": "Partition rules to remember",
        "content": "1. Ordering is guaranteed within a partition, not across the whole topic. 2. Records with the same key normally go to the same partition with the default keyed partitioning strategy. 3. A consumer group cannot actively use more consumers than the topic has partitions at one time; extra consumers sit idle. 4. Adding partitions can increase parallelism, but may affect ordering and how keys are distributed."
      },
      {
        "heading": "Understanding Kafka consumer groups",
        "content": "A consumer group lets several consumer instances share the processing work. With a 3-partition topic and the consumer group order-processors, each consumer is assigned one partition. If another consumer group subscribes to the same topic, it independently processes the retained events with its own progress. This is how several different applications consume the same topic.",
        "code": "Topic: orders\nPartitions: 3\n\nConsumer Group: order-processors\n\nConsumer 1 -> Partition 0\nConsumer 2 -> Partition 1\nConsumer 3 -> Partition 2"
      },
      {
        "heading": "Understanding Kafka offsets",
        "content": "An offset identifies the position of a record within a partition. Consumers track their position through offsets. If a consumer fails and restarts, it can resume from its committed offset, subject to consumer configuration and record retention.",
        "code": "Partition 0\n\nOffset 0 -> Order 1001\nOffset 1 -> Order 1004\nOffset 2 -> Order 1007\nOffset 3 -> Order 1010"
      },
      {
        "heading": "Kafka retention",
        "content": "Kafka keeps events according to topic and broker configuration. The key concepts are retention time, retention size, log compaction, record deletion and consumer offsets. Important: consuming an event does not remove it from a Kafka topic. Events stay until retention removes them, which is what makes replay possible. This is the biggest difference from a traditional queue, where a received message is gone."
      },
      {
        "heading": "Consumer lag",
        "content": "Consumer lag is the difference between the latest records available in a partition and the consumer's progress (its offset), depending on how your monitoring defines it. Rising lag means consumers are falling behind producers. Investigate consumer throughput and partition assignment."
      }
    ]
  },
  {
    "slug": "messaging-operations-and-troubleshooting",
    "title": "Messaging Operations & Troubleshooting",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "This is the module application support engineers use every day. Messaging failures are often silent: the producer reports success while messages pile up or fail somewhere else. Use case 1: Queue depth climbs all morning, and you trace it to a consumer that crashed at 8 am. Use case 2: A poison message fails again and again, and a retry limit plus a dead-letter queue stops it blocking everything behind it. Use case 3: Kafka consumer lag rises during a sale, and you check consumer throughput and partition assignment. Remember: successfully sending a message does not mean the receiving business application has successfully processed it."
      },
      {
        "heading": "Common messaging issues",
        "content": "Each issue, what it means, and what to investigate: 1. Queue depth increasing — messages are accumulating. Investigate consumer availability and processing rate. 2. Messages not arriving — delivery failure. Investigate routing, connectivity and the destination. 3. Duplicate messages — a message was processed more than once. Investigate retry and acknowledgement logic. 4. Poison messages — messages that repeatedly fail processing. Investigate the payload and application errors. 5. Consumer lag — Kafka consumers are behind producers. Investigate consumer throughput and partition assignment. 6. Channel stopped — IBM MQ communication is interrupted. Investigate channel status and logs. 7. Access denied — insufficient authorization. Investigate user permissions and queue access. 8. Serialization error — the payload cannot be interpreted. Investigate the message schema and format."
      },
      {
        "heading": "Dead-letter queues",
        "content": "A dead-letter queue stores messages that cannot be delivered or processed through the normal route. Example: a payment message is sent to a destination queue that does not exist. Depending on configuration, the message may be routed to a dead-letter queue. When you find a message there: 1. Identify the affected message. 2. Review the error or reason code. 3. Work out why delivery failed. 4. Correct the underlying issue. 5. Decide whether to safely reprocess or discard the message. 6. Record the resolution."
      },
      {
        "heading": "Retry mechanisms",
        "content": "Retries let temporary failures be handled without permanently losing messages. However, unlimited retries can create processing loops. The recommended pattern: 1. Retry first after a short delay. 2. Increase the delay for each later retry. 3. Limit the maximum number of retries. 4. Move permanently failing messages to a dead-letter destination. 5. Alert support staff when someone needs to step in."
      },
      {
        "heading": "Monitoring messaging systems",
        "content": "The key metrics to watch for each technology: 1. IBM MQ — watch queue depth, channel status, connection failures and uncommitted messages. 2. MSMQ — watch queue message count, message age, service status, and journal and dead-letter activity. 3. Kafka — watch consumer lag, broker availability, partition health, under-replicated partitions and throughput."
      },
      {
        "heading": "Practical lab: troubleshooting",
        "content": "Scenario: an order-processing service is unavailable, but the order application keeps sending messages. Expected result: you can describe a structured messaging troubleshooting approach. Explain: 1. What happens to the messages already sent? 2. How would you tell whether messages are building up? 3. What happens if the queue reaches its capacity? 4. How would you confirm that processing has resumed? 5. What steps would you take if messages keep failing?"
      },
      {
        "heading": "Lab model answer",
        "content": " persistent messages wait on the queue; rising queue depth (or consumer lag in Kafka) shows the build-up; at capacity, new puts fail with a queue-full error or are redirected, depending on configuration; falling depth and messages being processed show recovery; and for repeated failures you check the payload and errors, use limited retries, and move bad messages to the dead-letter queue for investigation."
      }
    ]
  },
  {
    "slug": "choosing-ibm-mq-msmq-or-kafka",
    "title": "Choosing IBM MQ, MSMQ or Kafka",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "Picking the wrong messaging technology is expensive to undo, and interviewers often ask you to compare them. Use case 1: A bank needs reliable transactional messages between mainframe and modern systems, which points to IBM MQ. Use case 2: A legacy Windows application already uses MSMQ and only needs to keep running, so you support it rather than rebuild it. Use case 3: Several teams want to consume and replay the same high-volume stream of events, which points to Kafka."
      },
      {
        "heading": "Comparing the three technologies",
        "content": "How the three compare, feature by feature: 1. Primary model — IBM MQ: enterprise messaging. MSMQ: Windows message queuing. Kafka: event streaming. 2. Queues — IBM MQ: yes. MSMQ: yes. Kafka: not traditional queues. 3. Topics — IBM MQ: yes, publish/subscribe. MSMQ: a different messaging model. Kafka: yes. 4. Producers, consumers and persistence — all three support them. 5. Message ordering — IBM MQ and MSMQ: depends on the queue. Kafka: within a partition. 6. Distributed architecture — IBM MQ: yes. MSMQ: supported through MSMQ infrastructure. Kafka: yes. 7. Consumer groups — only Kafka has Kafka-style consumer groups. 8. Replay of retained events — Kafka: yes. IBM MQ and MSMQ: not their typical queue model."
      },
      {
        "heading": "When to choose IBM MQ",
        "content": "Choose IBM MQ when: 1. Enterprise application integration is required. 2. Reliable transactional messaging is important. 3. Multiple platforms and legacy applications must communicate. 4. There is already IBM MQ infrastructure."
      },
      {
        "heading": "When to choose MSMQ",
        "content": "MSMQ should be treated as a technology for legacy and existing-system support, not automatically recommended for new enterprise architectures. Before choosing it for a new deployment, assess the Windows Server version, supported APIs, lifecycle requirements and migration strategy. Choose MSMQ when: 1. You are supporting existing Windows-based applications. 2. A legacy application already depends on MSMQ. 3. The solution needs Windows-oriented queuing."
      },
      {
        "heading": "When to choose Kafka",
        "content": "Choose Kafka when: 1. Real-time event streaming is required. 2. Large volumes of events must be processed. 3. Multiple independent applications consume the same events. 4. Event replay and distributed stream processing are important."
      },
      {
        "heading": "Official references",
        "content": "Use the official product documentation to keep your knowledge current: 1. IBM MQ — the IBM MQ 9.4 documentation on ibm.com: the introduction, working with dead-letter queues, and distributed queuing and clusters. 2. Microsoft MSMQ — Microsoft Learn: the Message Queuing protocol overview, the New-MsmqQueue PowerShell command, and the Message Queuing architecture overview. 3. Apache Kafka — the official Kafka documentation and the Kafka quickstart on the Apache Kafka website."
      }
    ]
  },
  {
    "slug": "capstone-enterprise-order-processing",
    "title": "Capstone: Enterprise Order Processing",
    "sections": [
      {
        "heading": "Why should you know this?",
        "content": "The capstone pulls the whole course together into one design you can explain in an interview or a design review. Use case 1: You show an architecture diagram of order, payment and inventory systems talking through messaging, and justify the technology. Use case 2: You prove delivery works with real evidence: a queue or topic, a message sent and a message consumed. Use case 3: You walk through how you would handle an offline consumer, a bad message and a duplicate event."
      },
      {
        "heading": "Business scenario",
        "content": "A retail company operates three systems: 1. An online order application. 2. A payment processing application. 3. An inventory management application. The company wants to use messaging so these systems can communicate without all having to be online at the same time."
      },
      {
        "heading": "Project requirements",
        "content": "Your solution must: 1. Accept an order from a customer. 2. Publish an order message. 3. Let the payment service process the transaction. 4. Let the inventory service update stock. 5. Handle temporary application outages. 6. Support message retries. 7. Provide a way to identify failed messages. 8. Support operational monitoring."
      },
      {
        "heading": "Part A: design the solution",
        "content": "Identify: 1. The producer application. 2. The messaging technology. 3. The queue or topic. 4. The consumer applications. 5. The message format. 6. The error-handling approach."
      },
      {
        "heading": "Part B: implement with one technology",
        "content": "Pick one of these three options: 1. IBM MQ — create an order queue, send an order message, retrieve the message and investigate queue depth. 2. MSMQ — create a private queue, send an order message, retrieve the message and verify it was processed. 3. Kafka — create an orders topic, publish an order event, consume the event and inspect partitions and offsets."
      },
      {
        "heading": "Part C: troubleshooting challenge",
        "content": "Hints: think about persistence and monitoring queue depth or lag for the first problem, validation, limited retries and a dead-letter queue for the second, and idempotency controls for the third. Explain how you would investigate and resolve each of these problems: 1. The receiving application is offline. 2. A message contains invalid information. 3. The receiving application processes the same business event more than once."
      },
      {
        "heading": "Capstone deliverables",
        "content": "Submit: 1. A messaging architecture diagram. 2. Your selected technology and why you chose it. 3. The queue or topic configuration. 4. An example message payload. 5. Evidence of successful message delivery. 6. A troubleshooting report."
      },
      {
        "heading": "How the capstone is assessed",
        "content": "Capstone marks (out of 100): architecture diagram 20, technology selection 15, message design 15, working implementation 25, failure handling 15, documentation 10. Practical assessment marks (out of 100): explaining messaging architecture 10, creating the queue or topic 15, producing a message 15, consuming a message 15, explaining persistence and delivery 10, identifying common errors 15, troubleshooting 10, explaining technology selection 10. The recommended pass mark is 70% for both, and for the knowledge assessment."
      },
      {
        "heading": "Course completion",
        "content": "You have completed the course when you have: 1. Completed all the course topics. 2. Completed the IBM MQ, MSMQ and Kafka labs or equivalent guided labs. 3. Scored at least 70% on the knowledge assessment. 4. Submitted the capstone. 5. Shown you understand basic messaging troubleshooting."
      }
    ]
  }
];
