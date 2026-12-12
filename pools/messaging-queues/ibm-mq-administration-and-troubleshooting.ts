import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "ibm-mq-administration-and-troubleshooting",
  "idPrefix": "msg.mqadmin",
  "questions": [
    {
      "section": "IBM MQ message processing",
      "question": "What is the first step of IBM MQ message processing?",
      "options": ["The app gets a message from a queue", "The app connects to a queue manager", "The app commits its unit of work", "The app opens the dead-letter queue"],
      "correct": 1,
      "explanation": "Step 1."
    },
    {
      "section": "IBM MQ message processing",
      "question": "After connecting, what does the application do before putting a message?",
      "options": [
        "Closes the queue manager",
        "Starts a channel",
        "Opens a queue",
        "Deletes the queue"
      ],
      "correct": 2,
      "explanation": "Step 2."
    },
    {
      "section": "IBM MQ message processing",
      "question": "What does IBM MQ do after the application puts a message?",
      "options": ["Deletes it once delivered", "Stores it per its settings", "Sends it to all queues", "Prints it to the log"],
      "correct": 1,
      "explanation": "Step 4."
    },
    {
      "section": "IBM MQ message processing",
      "question": "What must the receiving application do before getting a message?",
      "options": [
        "Restart the listener",
        "Create a channel",
        "Nothing",
        "Connect to the queue manager"
      ],
      "correct": 3,
      "explanation": "Step 5."
    },
    {
      "section": "IBM MQ message processing",
      "question": "What is the final step of IBM MQ message processing?",
      "options": ["It's committed or backed out", "The queue is deleted", "The channel stops", "A new queue manager is made"],
      "correct": 0,
      "explanation": "Step 7."
    },
    {
      "section": "IBM MQ message processing",
      "question": "What does 'committed' mean for a message got under a transaction?",
      "options": [
        "The work is undone",
        "The message is duplicated",
        "The work is final",
        "The queue is deleted"
      ],
      "correct": 2,
      "explanation": "Commit."
    },
    {
      "section": "IBM MQ message processing",
      "question": "What does 'backed out' mean?",
      "options": ["Work is undone; message is back on the queue", "The message is permanently deleted", "The message goes to every consumer", "The channel is restarted"],
      "correct": 0,
      "explanation": "Backout."
    },
    {
      "section": "IBM MQ message processing",
      "question": "A consumer gets a message, then crashes before committing. What happens under transaction handling?",
      "options": ["The message is lost for good", "It's backed out and available again", "The message is forwarded to Kafka", "Nothing can be done to recover it"],
      "correct": 1,
      "explanation": "Backout on failure."
    },
    {
      "section": "IBM MQ message processing",
      "question": "How many steps does the lesson list for IBM MQ message processing?",
      "options": [
        "Three",
        "Seven",
        "Ten",
        "Five"
      ],
      "correct": 1,
      "explanation": "Seven steps."
    },
    {
      "section": "Introduction to MQSC commands",
      "question": "What is MQSC?",
      "options": ["A Kafka client library for MQ", "IBM MQ Script Commands for admin", "A Windows service for MQ", "A message payload format"],
      "correct": 1,
      "explanation": "MQSC."
    },
    {
      "section": "Introduction to MQSC commands",
      "question": "Which MQSC command shows the queue manager?",
      "options": [
        "SHOW MANAGER",
        "DISPLAY QMGR",
        "DISPLAY QLOCAL(QM)",
        "LIST QMGR"
      ],
      "correct": 1,
      "explanation": "DISPLAY QMGR."
    },
    {
      "section": "Introduction to MQSC commands",
      "question": "Which MQSC command lists all queues?",
      "options": [
        "LIST QUEUES",
        "SHOW ALL",
        "DISPLAY QMGR(*)",
        "DISPLAY QUEUE(*)"
      ],
      "correct": 3,
      "explanation": "DISPLAY QUEUE(*)."
    },
    {
      "section": "Introduction to MQSC commands",
      "question": "Which MQSC command shows queue status, such as how many messages are on each queue?",
      "options": [
        "DISPLAY QMGR",
        "DISPLAY QSTATUS(*)",
        "DISPLAY LISTENER(*)",
        "DEFINE QLOCAL(*)"
      ],
      "correct": 1,
      "explanation": "Queue status."
    },
    {
      "section": "Introduction to MQSC commands",
      "question": "Which MQSC command shows all channels?",
      "options": [
        "DISPLAY QUEUE(*)",
        "SHOW CHANNELS",
        "DISPLAY CHANNEL(*)",
        "LIST CHL"
      ],
      "correct": 2,
      "explanation": "DISPLAY CHANNEL(*)."
    },
    {
      "section": "Introduction to MQSC commands",
      "question": "Which MQSC command shows listeners?",
      "options": [
        "DISPLAY CHANNEL(*)",
        "DISPLAY LISTENER(*)",
        "SHOW LISTEN",
        "DISPLAY QMGR(LISTENER)"
      ],
      "correct": 1,
      "explanation": "DISPLAY LISTENER(*)."
    },
    {
      "section": "Introduction to MQSC commands",
      "question": "Remote messages aren't arriving. Which MQSC command would you run to check the link?",
      "options": [
        "DISPLAY CHANNEL(*)",
        "DEFINE QLOCAL(X)",
        "amqsput",
        "DISPLAY QMGR only"
      ],
      "correct": 0,
      "explanation": "Check channel."
    },
    {
      "section": "Introduction to MQSC commands",
      "question": "Clients can't connect over the network. Which object would you display first?",
      "options": ["DISPLAY QUEUE(*) only", "DISPLAY CHANNEL(*) only", "DEFINE QLOCAL(*)", "DISPLAY LISTENER(*)"],
      "correct": 3,
      "explanation": "Listener accepts connections."
    },
    {
      "section": "Introduction to MQSC commands",
      "question": "Which program opens the interactive MQSC command environment?",
      "options": [
        "runmqsc",
        "amqsput",
        "kafka-topics.sh",
        "New-MsmqQueue"
      ],
      "correct": 0,
      "explanation": "runmqsc."
    },
    {
      "section": "Creating and viewing a queue",
      "question": "Which command creates a local queue named ORDER.QUEUE?",
      "options": [
        "DEFINE QLOCAL(ORDER.QUEUE)",
        "CREATE QUEUE ORDER.QUEUE",
        "New-MsmqQueue ORDER.QUEUE",
        "DISPLAY QLOCAL(ORDER.QUEUE)"
      ],
      "correct": 0,
      "explanation": "DEFINE QLOCAL.",
      "code": "DEFINE QLOCAL(ORDER.QUEUE)"
    },
    {
      "section": "Creating and viewing a queue",
      "question": "Which command shows the definition of ORDER.QUEUE?",
      "options": [
        "DEFINE QLOCAL(ORDER.QUEUE)",
        "amqsget ORDER.QUEUE QM1",
        "DISPLAY QLOCAL(ORDER.QUEUE)",
        "DISPLAY QMGR"
      ],
      "correct": 2,
      "explanation": "DISPLAY QLOCAL."
    },
    {
      "section": "Creating and viewing a queue",
      "question": "Which attribute of a local queue shows how many messages are on it now?",
      "options": ["MAXDEPTH", "DESCR", "DEFPSIST", "CURDEPTH"],
      "correct": 3,
      "explanation": "Queue depth."
    },
    {
      "section": "Creating and viewing a queue",
      "question": "What does DEFINE do in MQSC?",
      "options": ["Creates an MQ object, e.g. a queue", "Shows an object's attributes", "Deletes an existing object", "Sends a test message"],
      "correct": 0,
      "explanation": "DEFINE creates."
    },
    {
      "section": "Creating and viewing a queue",
      "question": "What does DISPLAY do in MQSC?",
      "options": ["Creates a new MQ object", "Starts the queue manager", "Shows an object's attributes or status", "Gets the next message off a queue"],
      "correct": 2,
      "explanation": "DISPLAY shows."
    },
    {
      "section": "Creating and viewing a queue",
      "question": "In DEFINE QLOCAL(ORDER.QUEUE), what does QLOCAL mean?",
      "options": [
        "A local queue",
        "A remote queue definition",
        "A Kafka topic",
        "A listener"
      ],
      "correct": 0,
      "explanation": "Local queue type."
    },
    {
      "section": "Sending and receiving with the sample programs",
      "question": "Which sample program puts a message on a queue?",
      "options": [
        "amqsget",
        "runmqsc",
        "Get-MsmqQueue",
        "amqsput"
      ],
      "correct": 3,
      "explanation": "amqsput."
    },
    {
      "section": "Sending and receiving with the sample programs",
      "question": "Which sample program gets messages from a queue?",
      "options": [
        "amqsput",
        "amqsget",
        "DISPLAY QLOCAL",
        "kafka-console-consumer.sh"
      ],
      "correct": 1,
      "explanation": "amqsget."
    },
    {
      "section": "Sending and receiving with the sample programs",
      "question": "In amqsput ORDER.QUEUE QM1, what is QM1?",
      "options": [
        "The queue name",
        "The message text",
        "The queue manager name",
        "The channel name"
      ],
      "correct": 2,
      "explanation": "Replace with your QM.",
      "code": "amqsput ORDER.QUEUE QM1"
    },
    {
      "section": "Sending and receiving with the sample programs",
      "question": "In amqsget ORDER.QUEUE QM1, what is ORDER.QUEUE?",
      "options": [
        "The queue name",
        "The queue manager name",
        "The listener",
        "The payload"
      ],
      "correct": 0,
      "explanation": "Queue argument.",
      "code": "amqsget ORDER.QUEUE QM1"
    },
    {
      "section": "Sending and receiving with the sample programs",
      "question": "What do the sample programs let you do before any application code exists?",
      "options": ["Compile and package the Java client", "Test a queue by sending and receiving", "Create Kafka topics for later use", "Register queues in Active Directory"],
      "correct": 1,
      "explanation": "Testing."
    },
    {
      "section": "Sending and receiving with the sample programs",
      "question": "Your queue manager is called PAYQM. How do you put a message on ORDER.QUEUE?",
      "options": [
        "amqsput PAYQM",
        "amqsput ORDER.QUEUE PAYQM",
        "amqsget ORDER.QUEUE PAYQM",
        "DEFINE QLOCAL(PAYQM)"
      ],
      "correct": 1,
      "explanation": "Queue then QM."
    },
    {
      "section": "Sending and receiving with the sample programs",
      "question": "What do the sample programs require to work?",
      "options": ["A running Kafka broker on the same host", "MSMQ installed alongside IBM MQ", "A configured IBM MQ with samples installed", "Nothing — they run fully standalone"],
      "correct": 2,
      "explanation": "Prerequisites."
    },
    {
      "section": "Sending and receiving with the sample programs",
      "question": "After amqsget reads the only message on ORDER.QUEUE, what will CURDEPTH show?",
      "options": [
        "1",
        "2",
        "It can't be checked",
        "0"
      ],
      "correct": 3,
      "explanation": "Get removes it."
    },
    {
      "section": "IBM MQ troubleshooting",
      "question": "An application cannot connect. What's the possible cause in the course table?",
      "options": ["The channel stopped", "The queue manager is down", "The queue is full", "The payload is invalid"],
      "correct": 1,
      "explanation": "First check: queue manager status."
    },
    {
      "section": "IBM MQ troubleshooting",
      "question": "An application cannot connect. What should you check first?",
      "options": [
        "Transmission queue",
        "Message payload",
        "Consumer group",
        "Queue manager status"
      ],
      "correct": 3,
      "explanation": "First check."
    },
    {
      "section": "IBM MQ troubleshooting",
      "question": "A message cannot be sent. What are the possible causes?",
      "options": [
        "Channel stopped",
        "Consumer offline",
        "Queue full or permissions",
        "TLS on the consumer"
      ],
      "correct": 2,
      "explanation": "Course table."
    },
    {
      "section": "IBM MQ troubleshooting",
      "question": "A message cannot be sent. What do you check first?",
      "options": ["Queue depth and authorisation", "The listener, and nothing else", "The dead-letter header", "The consumer's code"],
      "correct": 0,
      "explanation": "First check."
    },
    {
      "section": "IBM MQ troubleshooting",
      "question": "A message is not received. What's the possible cause?",
      "options": [
        "Queue manager renamed",
        "Consumer unavailable",
        "Payload too small",
        "Listener running"
      ],
      "correct": 1,
      "explanation": "Course table."
    },
    {
      "section": "IBM MQ troubleshooting",
      "question": "A message is not received. What do you check first?",
      "options": [
        "Certificates only",
        "The transmission queue only",
        "Queue manager logs only",
        "The application and queue status"
      ],
      "correct": 3,
      "explanation": "First check."
    },
    {
      "section": "IBM MQ troubleshooting",
      "question": "A remote message is not delivered. What's the possible cause?",
      "options": [
        "Queue full on the producer",
        "Invalid JSON",
        "Channel stopped",
        "Too many consumers"
      ],
      "correct": 2,
      "explanation": "Course table."
    },
    {
      "section": "IBM MQ troubleshooting",
      "question": "A remote message is not delivered. What do you check first?",
      "options": ["The payload, and nothing else", "The channel and transmission queue", "Active Directory registration", "The consumer group"],
      "correct": 1,
      "explanation": "First check."
    },
    {
      "section": "IBM MQ troubleshooting",
      "question": "A message ended up in the dead-letter queue. What do you examine first?",
      "options": ["The listener port", "The producer's laptop", "The reason code and DLQ header", "The queue manager's name"],
      "correct": 2,
      "explanation": "First check."
    },
    {
      "section": "IBM MQ troubleshooting",
      "question": "A connection fails with a TLS error. What do you check?",
      "options": ["Queue depth on the target queue only", "Listener, connection settings, certificates", "The message payload format and schema", "Only the contents of the dead-letter queue"],
      "correct": 1,
      "explanation": "Network or TLS."
    },
    {
      "section": "IBM MQ troubleshooting",
      "question": "What does the MQ dead-letter header tell you?",
      "options": ["The consumer's user ID and password", "The queue manager's licence details", "Only the time the message arrived", "The reason code and original destination"],
      "correct": 3,
      "explanation": "Diagnostic info."
    },
    {
      "section": "Practical lab: IBM MQ",
      "question": "What is the objective of the IBM MQ lab?",
      "options": ["Install Kafka", "Create an MSMQ private queue", "Write a JSON schema", "Create a queue; send and receive"],
      "correct": 3,
      "explanation": "Lab objective."
    },
    {
      "section": "Practical lab: IBM MQ",
      "question": "Which is NOT a prerequisite for the IBM MQ lab?",
      "options": [
        "A running queue manager",
        "Administrative access",
        "A Kafka broker",
        "The IBM MQ sample applications"
      ],
      "correct": 2,
      "explanation": "Kafka isn't needed."
    },
    {
      "section": "Practical lab: IBM MQ",
      "question": "What kind of IBM MQ installation should you use for the lab?",
      "options": ["A live production system", "A licensed or authorised training install", "Any copy you can find online", "A customer's server, with no approval"],
      "correct": 1,
      "explanation": "Authorised use."
    },
    {
      "section": "Practical lab: IBM MQ",
      "question": "What is the last exercise in the IBM MQ lab?",
      "options": [
        "Inspect queue depth",
        "Start the queue manager",
        "Create ORDER.QUEUE",
        "Display queue manager information"
      ],
      "correct": 0,
      "explanation": "Exercise 8."
    },
    {
      "section": "Practical lab: IBM MQ",
      "question": "What is the expected result of the IBM MQ lab?",
      "options": ["You delete the queue manager", "You create a Kafka topic", "You configure Active Directory", "You send and retrieve a message"],
      "correct": 3,
      "explanation": "Expected result."
    },
    {
      "section": "Lab commands",
      "question": "In the lab, which message text do you type into amqsput?",
      "options": ["Hello world, from the sample", "Order 1001 created successfully", "ORDER_CREATED as a single token", "Test 123, then a blank line"],
      "correct": 1,
      "explanation": "Lab message."
    },
    {
      "section": "Lab commands",
      "question": "In the lab, how do you watch the queue depth change?",
      "options": ["Restart the queue manager", "Run DEFINE QLOCAL again", "Check CURDEPTH before and after", "Open the listener log"],
      "correct": 2,
      "explanation": "Before/after."
    }
  ]
};
