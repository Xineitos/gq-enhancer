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
      "options": [
        "The application gets a message",
        "The application connects to a queue manager",
        "The message is committed",
        "IBM MQ stores the message"
      ],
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
      "options": [
        "Deletes it",
        "Stores it according to its settings",
        "Sends it to all queues",
        "Prints it"
      ],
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
      "options": [
        "The message is committed or backed out according to transaction handling",
        "The queue is deleted",
        "The channel stops",
        "A new queue manager is created"
      ],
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
      "options": [
        "The work is undone and the message goes back on the queue",
        "The message is permanently deleted",
        "The message is sent to every consumer",
        "The channel is restarted"
      ],
      "correct": 0,
      "explanation": "Backout."
    },
    {
      "section": "IBM MQ message processing",
      "question": "A consumer gets a message, then crashes before committing. What happens under transaction handling?",
      "options": [
        "The message is lost",
        "The get is backed out and the message is available again",
        "The message is sent to Kafka",
        "Nothing can be done"
      ],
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
      "options": [
        "A Kafka client library",
        "IBM MQ Script Commands, used to administer IBM MQ resources",
        "A Windows service",
        "A message payload format"
      ],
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
      "options": [
        "DISPLAY QUEUE(*) only",
        "amqsget",
        "DEFINE QLOCAL",
        "The listener: DISPLAY LISTENER(*)"
      ],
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
      "options": [
        "MAXDEPTH",
        "DESCR",
        "DEFPSIST",
        "CURDEPTH (current depth)"
      ],
      "correct": 3,
      "explanation": "Queue depth."
    },
    {
      "section": "Creating and viewing a queue",
      "question": "What does DEFINE do in MQSC?",
      "options": [
        "Creates an MQ object such as a queue",
        "Shows an object",
        "Deletes an object",
        "Sends a message"
      ],
      "correct": 0,
      "explanation": "DEFINE creates."
    },
    {
      "section": "Creating and viewing a queue",
      "question": "What does DISPLAY do in MQSC?",
      "options": [
        "Creates an object",
        "Starts the queue manager",
        "Shows an MQ object's attributes or status",
        "Gets a message"
      ],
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
      "options": [
        "Compile Java",
        "Test a queue by sending and receiving messages",
        "Create Kafka topics",
        "Configure Active Directory"
      ],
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
      "options": [
        "A Kafka broker",
        "MSMQ installed",
        "An appropriately configured IBM MQ installation with the samples installed",
        "Nothing"
      ],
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
      "options": [
        "Channel stopped",
        "Queue manager unavailable",
        "Queue full",
        "Invalid payload"
      ],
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
      "options": [
        "Queue depth and authorization",
        "The listener only",
        "The DLQ header",
        "The consumer code"
      ],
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
      "options": [
        "The payload only",
        "The channel and the transmission queue",
        "Active Directory",
        "The consumer group"
      ],
      "correct": 1,
      "explanation": "First check."
    },
    {
      "section": "IBM MQ troubleshooting",
      "question": "A message ended up in the dead-letter queue. What do you examine first?",
      "options": [
        "The listener port",
        "The producer's laptop",
        "The reason code and the MQ dead-letter header",
        "The queue manager name"
      ],
      "correct": 2,
      "explanation": "First check."
    },
    {
      "section": "IBM MQ troubleshooting",
      "question": "A connection fails with a TLS error. What do you check?",
      "options": [
        "Queue depth only",
        "The listener, connection settings and certificates",
        "The payload format",
        "The dead-letter queue only"
      ],
      "correct": 1,
      "explanation": "Network or TLS."
    },
    {
      "section": "IBM MQ troubleshooting",
      "question": "What does the MQ dead-letter header tell you?",
      "options": [
        "The consumer's password",
        "The queue manager's licence",
        "Nothing useful",
        "Why the message couldn't be delivered (the reason code) and its original destination"
      ],
      "correct": 3,
      "explanation": "Diagnostic info."
    },
    {
      "section": "Practical lab: IBM MQ",
      "question": "What is the objective of the IBM MQ lab?",
      "options": [
        "Install Kafka",
        "Create an MSMQ private queue",
        "Write a JSON schema",
        "Create a local queue, then send and receive a test message"
      ],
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
      "options": [
        "A production system",
        "A licensed or otherwise authorised training installation",
        "Any pirated copy",
        "A customer's server"
      ],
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
      "options": [
        "You delete the queue manager",
        "You create a Kafka topic",
        "You configure Active Directory",
        "You successfully send and retrieve a message using IBM MQ"
      ],
      "correct": 3,
      "explanation": "Expected result."
    },
    {
      "section": "Lab commands",
      "question": "In the lab, which message text do you type into amqsput?",
      "options": [
        "Hello world",
        "Order 1001 created successfully",
        "ORDER_CREATED",
        "Test 123"
      ],
      "correct": 1,
      "explanation": "Lab message."
    },
    {
      "section": "Lab commands",
      "question": "In the lab, how do you watch the queue depth change?",
      "options": [
        "Restart the queue manager",
        "Run DEFINE QLOCAL again",
        "Check CURDEPTH with DISPLAY QLOCAL before and after",
        "Open the listener log"
      ],
      "correct": 2,
      "explanation": "Before/after."
    }
  ]
};
