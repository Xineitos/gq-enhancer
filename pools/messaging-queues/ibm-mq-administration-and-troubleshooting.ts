import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "ibm-mq-administration-and-troubleshooting",
  "idPrefix": "msg.mqadmin",
  "questions": ([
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
        "DISPLAY CHSTATUS(*)",
        "DEFINE QLOCAL(X)",
        "amqsput",
        "DISPLAY QMGR only"
      ],
      "correct": 0,
      "explanation": "CHSTATUS shows whether each channel is running, retrying or stopped; DISPLAY CHANNEL only shows how it is defined."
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"IBM MQ message processing","question":"This trace lists the steps of sending one order through IBM MQ. Which two steps are in the wrong order?","options":["Put and open: the queue is opened first","Connect and put: the put comes first","Store and connect: receiver connects first","Get and connect: the get comes first"],"correct":0,"explanation":"The lesson's order is connect, open the queue, put, then IBM MQ stores it; here the put is listed before the queue is opened.","code":"sender:   connect to QM1\nsender:   put the message on ORDER.QUEUE\nsender:   open ORDER.QUEUE\nIBM MQ:   store the message per its settings\nreceiver: connect to QM1\nreceiver: get the message"},
    {"section":"IBM MQ message processing","question":"Under transaction handling, how many messages are on ORDER.QUEUE after this run?","options":["2","3","4","5"],"correct":1,"explanation":"Two committed gets remove two messages (5 - 2 = 3); the backed-out get is undone and message 3 goes back on the queue, so 3 remain.","code":"ORDER.QUEUE holds 5 messages before the batch\nconsumer gets message 1, then commits\nconsumer gets message 2, then commits\nconsumer gets message 3, then backs out\nconsumer stops"},
    {"section":"IBM MQ message processing","question":"What happens to the message for order 1001 after this log?","options":["It is deleted, because the get already happened","It stays inside the receiver until it restarts","It goes back on the queue and can be got again","It is committed, because the get itself worked"],"correct":2,"explanation":"Backed out means the work is undone and the message goes back on the queue, so it is not lost when processing fails.","code":"09:14:02 receiver got order 1001 under a unit of work\n09:14:03 receiver writing order 1001 to the database\n09:14:03 database error: connection refused\n09:14:03 receiver backed out the unit of work\n09:14:04 receiver waiting for the database to recover"},
    {"section":"IBM MQ message processing","question":"Which statement about the lesson's seven processing steps is false?","options":["The sender opens a queue before putting a message","IBM MQ stores the message according to its settings","The receiver gets the message straight from the sender","The receiver connects to the queue manager before it gets"],"correct":2,"explanation":"The receiver never talks to the sender directly: it connects to the queue manager and gets the message from the queue where IBM MQ stored it."},
    {"section":"IBM MQ message processing","question":"In the last processing step, what decides whether a message is committed or backed out?","options":["Transaction handling","The current queue depth","The listener status","The channel definition"],"correct":0,"explanation":"Step 7 says the message is committed or backed out according to transaction handling."},
    {"section":"Introduction to MQSC commands","question":"Compared with the lesson's MQSC commands, which line of this script is misspelled?","options":["DISPLAY QMGR","DISPLAY QSTATUS(*)","DISPLAY LISTENER(*)","DISPLAY CHANNELS(*)"],"correct":3,"explanation":"The lesson's command is DISPLAY CHANNEL(*) (singular); the other four lines match the lesson exactly.","code":"DISPLAY QMGR\nDISPLAY QUEUE(*)\nDISPLAY QSTATUS(*)\nDISPLAY CHANNELS(*)\nDISPLAY LISTENER(*)"},
    {"section":"Introduction to MQSC commands","question":"Based on the lesson's troubleshooting table, which MQSC command is the best next check for this ticket?","options":["DISPLAY QSTATUS(*)","DISPLAY LISTENER(*)","DISPLAY QLOCAL(ORDER.QUEUE)","DEFINE QLOCAL(ORDER.QUEUE)"],"correct":1,"explanation":"The queue manager is up, so for a connection failure the next check is the listener (with connection settings and certificates); DISPLAY LISTENER(*) shows it.","code":"Ticket 4471\nProblem: client apps on another server cannot connect to QM1\nChecked: DISPLAY QMGR shows QM1 is running\nChecked: DISPLAY QUEUE(*) shows ORDER.QUEUE exists\nStill to do: one more DISPLAY command"},
    {"section":"Introduction to MQSC commands","question":"These lines were all typed inside runmqsc. Which one is not an MQSC command?","options":["DEFINE QLOCAL(ORDER.QUEUE)","DISPLAY QLOCAL(ORDER.QUEUE)","DISPLAY QSTATUS(*)","amqsput ORDER.QUEUE QM1"],"correct":3,"explanation":"amqsput is one of IBM MQ's sample programs, run on its own; DEFINE and DISPLAY are MQSC commands used inside runmqsc.","code":"DISPLAY QMGR\nDEFINE QLOCAL(ORDER.QUEUE)\nDISPLAY QLOCAL(ORDER.QUEUE)\namqsput ORDER.QUEUE QM1\nDISPLAY QSTATUS(*)"},
    {"section":"Introduction to MQSC commands","question":"In DISPLAY QUEUE(*), what does the asterisk select?","options":["Only the default queue","All of the queues","Only the first queue","Only queues with messages"],"correct":1,"explanation":"The lesson describes DISPLAY QUEUE(*) as showing all queues; the asterisk matches every name."},
    {"section":"Introduction to MQSC commands","question":"Which statement about the lesson's DISPLAY commands is false?","options":["DISPLAY QMGR shows the queue manager","DISPLAY QSTATUS(*) shows queue status","DISPLAY LISTENER(*) shows the channels","DISPLAY QUEUE(*) shows all the queues"],"correct":2,"explanation":"DISPLAY LISTENER(*) shows listeners; channels are shown by DISPLAY CHANNEL(*)."},
    {"section":"Creating and viewing a queue","question":"What CURDEPTH does the last DISPLAY show?","options":["CURDEPTH(0)","CURDEPTH(1)","CURDEPTH(3)","CURDEPTH(2)"],"correct":3,"explanation":"The new queue starts at 0 and two messages are put with nothing got, so the current depth is 0 + 2 = 2.","code":"DEFINE QLOCAL(ORDER.QUEUE)\nDISPLAY QLOCAL(ORDER.QUEUE)\n    CURDEPTH(0)\n(then amqsput runs twice, putting one message each time)\nDISPLAY QLOCAL(ORDER.QUEUE)"},
    {"section":"Creating and viewing a queue","question":"How many lines of this script change the queue manager's configuration?","options":["1","2","3","5"],"correct":0,"explanation":"Only DEFINE creates something (the local queue INVOICE.QUEUE); every DISPLAY command just shows definitions or status.","code":"DISPLAY QMGR\nDISPLAY QUEUE(*)\nDEFINE QLOCAL(INVOICE.QUEUE)\nDISPLAY QLOCAL(INVOICE.QUEUE)\nDISPLAY QSTATUS(*)"},
    {"section":"Creating and viewing a queue","question":"Step 4 of this runbook fails. Which command should replace it?","options":["CREATE QLOCAL(ORDER.QUEUE)","DEFINE QLOCAL(ORDER.QUEUE)","DEFINE QMGR(ORDER.QUEUE)","DISPLAY QLOCAL(ORDER.QUEUE)"],"correct":1,"explanation":"The lesson creates a local queue with DEFINE QLOCAL and the name in brackets; CREATE is not the verb, and DISPLAY only shows it.","code":"step 3: open runmqsc on QM1\nstep 4: DEFINE QUEUE ORDER.QUEUE\nstep 5: DISPLAY QLOCAL(ORDER.QUEUE)\nstep 6: confirm the definition is shown\nstep 7: run amqsput ORDER.QUEUE QM1"},
    {"section":"Creating and viewing a queue","question":"You want to create ORDER.QUEUE and then confirm its definition. Which pair of commands, in order?","options":["DISPLAY QLOCAL, then DEFINE QLOCAL","DEFINE QLOCAL, then DISPLAY QLOCAL","DEFINE QLOCAL, then amqsget","DISPLAY QMGR, then amqsput"],"correct":1,"explanation":"DEFINE QLOCAL creates the local queue and DISPLAY QLOCAL then shows its definition; displaying first would find nothing to show."},
    {"section":"Creating and viewing a queue","question":"Matching the lesson's second use case, what does this output show?","options":["The listener has stopped","The channel has stopped","The queue manager is down","The queue is full"],"correct":3,"explanation":"The current depth has reached the maximum, so the queue is full and the application cannot put more messages, as in use case 2.","code":"DISPLAY QLOCAL(ORDER.QUEUE)\n    QUEUE(ORDER.QUEUE)      TYPE(QLOCAL)\n    CURDEPTH(5000)          MAXDEPTH(5000)\napp log: put to ORDER.QUEUE failed\napp log: retrying in 30 seconds"},
    {"section":"Creating and viewing a queue","question":"ORDER.QUEUE starts with 2 messages. What are the two missing CURDEPTH values?","options":["3, then 0","5, then 4","5, then 1","3, then 1"],"correct":2,"explanation":"2 + 3 = 5 after the puts, and 5 - 4 = 1 after the gets.","code":"step                               CURDEPTH\nDISPLAY QLOCAL before anything     2\nafter amqsput puts 3 messages      ?\nafter amqsget receives 4 messages  ?\n(nothing else uses the queue)"},
    {"section":"Sending and receiving with the sample programs","question":"The lab uses queue manager PAYQM and queue INVOICE.QUEUE. Which step has its arguments in the wrong order?","options":["Step 1: the queue name goes first","Step 2: the manager name goes first","Both: the manager name goes first","Neither: either order is accepted"],"correct":0,"explanation":"Both sample programs take the queue name first and the queue manager name second, as in amqsput ORDER.QUEUE QM1.","code":"# step 1: put a test message\namqsput PAYQM INVOICE.QUEUE\n# step 2: read it back\namqsget INVOICE.QUEUE PAYQM\n# step 3: check the depth in runmqsc"},
    {"section":"Sending and receiving with the sample programs","question":"Which command should replace TBD to read the message back?","options":["amqsget SALESQM SALES.QUEUE","amqsget SALES.QUEUE SALESQM","amqsput SALES.QUEUE SALESQM","DISPLAY QLOCAL(SALES.QUEUE)"],"correct":1,"explanation":"amqsget reads messages and takes the queue name, then the queue manager name; DISPLAY QLOCAL only shows the definition and depth.","code":"queue manager: SALESQM\nDEFINE QLOCAL(SALES.QUEUE)\namqsput SALES.QUEUE SALESQM\nSale 77 recorded\nTBD"},
    {"section":"Sending and receiving with the sample programs","question":"QM1 and QM2 both have a local queue called ORDER.QUEUE. Why does amqsget return nothing?","options":["amqsput must be committed in runmqsc","amqsget must be run inside runmqsc","It read QM2's queue; the message is on QM1","The queue manager name must come first"],"correct":2,"explanation":"The second argument picks the queue manager: the message was put on QM1's ORDER.QUEUE (depth 1) but amqsget read QM2's.","code":"amqsput ORDER.QUEUE QM1\nOrder 1001 created successfully\namqsget ORDER.QUEUE QM2\n(no message returned)\nDISPLAY QLOCAL(ORDER.QUEUE) on QM1 shows CURDEPTH(1)"},
    {"section":"Sending and receiving with the sample programs","question":"The lesson's sample commands use QM1. What should you replace QM1 with?","options":["Your queue's name","Your listener's name","Your channel's name","Your queue manager's name"],"correct":3,"explanation":"The lesson says to replace QM1 with your actual queue manager name."},
    {"section":"Sending and receiving with the sample programs","question":"Which statement about amqsput and amqsget is false?","options":["Both take a queue name and a queue manager name","Both ship with IBM MQ as sample programs","Both are MQSC commands typed in runmqsc","amqsget gets messages from a queue"],"correct":2,"explanation":"They are sample programs for testing, run on their own; MQSC commands such as DEFINE and DISPLAY are what you type in runmqsc."},
    {"section":"IBM MQ troubleshooting","question":"For which incident is the channel and the transmission queue the right first check?","options":["INC-1","INC-2","INC-5","INC-3"],"correct":3,"explanation":"Remote messages not arriving points to a stopped channel, so you check the channel and the transmission queue first.","code":"INC-1  app log: connect to QM1 failed, queue manager unavailable\nINC-2  app log: put to ORDER.QUEUE failed, queue full\nINC-3  QM2: no messages from QM1 for the last 2 hours\nINC-4  message found on the DLQ, reason code in its header\nINC-5  client log: TLS handshake failed"},
    {"section":"IBM MQ troubleshooting","question":"Which possible cause from the lesson's table fits this ticket?","options":["Consumer unavailable","Channel stopped","Queue manager unavailable","Network or TLS issue"],"correct":0,"explanation":"Messages are put fine and pile up (40 to 95 to 160) while the consumer is down, which is the \"message is not received\" row: consumer unavailable.","code":"Ticket: orders are put on ORDER.QUEUE without errors\nDISPLAY QLOCAL(ORDER.QUEUE), CURDEPTH at 10:05 / 10:20 / 10:35: 40, 95, 160\norder-service (the only consumer): process not running\nnobody has received an order since 10:05\nno errors in the queue manager log"},
    {"section":"IBM MQ troubleshooting","question":"What is the most likely cause behind these messages?","options":["The queue is full","A channel has stopped","The queue manager is down","The consumer is offline"],"correct":2,"explanation":"If the application cannot connect and the queue manager itself is not available, the table's cause is \"queue manager unavailable\", checked through its status.","code":"app log: connect to QM1 failed\nadmin runs: runmqsc QM1\nAMQ8146E: IBM MQ queue manager not available.\nno queues, channels or listeners can be displayed\nother apps on QM1 report the same error"},
    {"section":"IBM MQ troubleshooting","question":"An app cannot send to a queue, but the queue is nearly empty. Which cause from the lesson is most likely left?","options":["A stopped channel","An offline consumer","Missing put permission","An expired certificate"],"correct":2,"explanation":"For \"message cannot be sent\" the causes are queue full or permissions; if depth rules out a full queue, authorization is what remains."},
    {"section":"IBM MQ troubleshooting","question":"Which problem-to-first-check pairing is wrong?","options":["Cannot connect: queue manager status","Remote message lost: channel, transmission queue","In dead-letter queue: listener and certificates","Connection failure: listener, settings, certificates"],"correct":2,"explanation":"For a message in the dead-letter queue you first check the reason code and the MQ dead-letter header; listener and certificates are for connection failures."},
    {"section":"IBM MQ troubleshooting","question":"What possible cause does the lesson give for a message ending up in the dead-letter queue?","options":["The consumer is offline","A delivery failure","A stopped listener","A full transmission queue"],"correct":1,"explanation":"The table lists delivery failure as the cause, and the first check is the reason code and the MQ dead-letter header."},
    {"section":"Practical lab: IBM MQ","question":"Compared with the lesson's lab, which two exercises in this plan are swapped?","options":["1 and 2","2 and 3","5 and 6","3 and 4"],"correct":3,"explanation":"The lab displays queue manager information (exercise 3) before creating ORDER.QUEUE (exercise 4); this plan has those two reversed.","code":"1. Start the queue manager\n2. Open the MQ command environment (runmqsc)\n3. Create ORDER.QUEUE\n4. Display queue manager information\n5. Display the queue definition\n6. Send a test message"},
    {"section":"Practical lab: IBM MQ","question":"Which lab exercise did this student most likely skip?","options":["Exercise 4: create ORDER.QUEUE","Exercise 6: send a test message","Exercise 1: start the queue manager","Exercise 8: inspect queue depth"],"correct":2,"explanation":"The queue manager is not available, so exercise 1 (start the queue manager) was not done; everything after it depends on a running queue manager.","code":"lab log, exercise 2: open the MQ command environment\nrunmqsc QM1\nAMQ8146E: IBM MQ queue manager not available.\nlab log, exercise 3: display queue manager information - blocked\nlab log, exercise 4: create ORDER.QUEUE - blocked"},
    {"section":"Practical lab: IBM MQ","question":"In the IBM MQ lab, which exercise comes straight after creating ORDER.QUEUE?","options":["Send a test message","Display the queue definition","Retrieve the message","Inspect queue depth"],"correct":1,"explanation":"Exercise 4 creates ORDER.QUEUE and exercise 5 displays its definition, before any message is sent."},
    {"section":"Practical lab: IBM MQ","question":"Which lab prerequisite gives you amqsput and amqsget?","options":["Administrative access","A running queue manager","The IBM MQ sample applications","The runmqsc environment"],"correct":2,"explanation":"amqsput and amqsget are IBM MQ sample programs, which is why the samples are listed as a prerequisite."},
    {"section":"Practical lab: IBM MQ","question":"A trainee plans to do the lab on the team's production queue manager. What does the lesson say instead?","options":["Production queue managers can't run MQSC","Use a lab and an authorised training install","The samples only run on a developer laptop","Production queues can't be displayed at all"],"correct":1,"explanation":"The lab's prerequisites call for IBM MQ in a lab environment, using a licensed or otherwise authorised training installation."},
    {"section":"Practical lab: IBM MQ","question":"Did this lab run meet the lab's expected result?","options":["Yes: a message was sent and retrieved","No: CURDEPTH should be 1 at the end","No: the depth should be 2 at the end","Yes, but only once a channel exists"],"correct":0,"explanation":"The expected result is sending and retrieving a message; the depth went 0, then 1 after the put, then back to 0 after the get.","code":"exercise 5: DISPLAY QLOCAL(ORDER.QUEUE)   CURDEPTH(0)\nexercise 6: amqsput ORDER.QUEUE QM1       one message typed\nexercise 7: amqsget ORDER.QUEUE QM1\n            prints: Order 1001 created successfully\nexercise 8: DISPLAY QLOCAL(ORDER.QUEUE)   CURDEPTH(0)"},
    {"section":"Lab commands","question":"What should the last DISPLAY show?","options":["CURDEPTH(0)","CURDEPTH(1)","An error, as nothing was got","CURDEPTH(2)"],"correct":3,"explanation":"Each run put one message and nothing was got, so the depth rises from 0 to 2.","code":"DISPLAY QLOCAL(ORDER.QUEUE)    CURDEPTH(0)\namqsput ORDER.QUEUE QM1        typed: Order 1001 created successfully\namqsput ORDER.QUEUE QM1        typed: Order 1002 created successfully\n(no amqsget has been run yet)\nDISPLAY QLOCAL(ORDER.QUEUE)"},
    {"section":"Lab commands","question":"Why is the depth 1 at the end of this session?","options":["amqsget ran before any message was put","amqsget never removes messages","amqsput puts two copies of a message","DISPLAY QLOCAL adds one to the count"],"correct":0,"explanation":"The lab puts with amqsput and then reads with amqsget; here the get ran first on an empty queue, so the message put afterwards is still waiting.","code":"amqsget ORDER.QUEUE QM1\n(no message returned; the program ends)\namqsput ORDER.QUEUE QM1\nOrder 1001 created successfully\nDISPLAY QLOCAL(ORDER.QUEUE) shows CURDEPTH(1)"},
    {"section":"Lab commands","question":"Which of these commands prints the text Order 1001 created successfully back to you?","options":["Command A","Command B","Command E","Command C"],"correct":3,"explanation":"In the lab you type the text into amqsput and read it back with amqsget; DISPLAY and DEFINE work on definitions and depth, not message text.","code":"cmd A   DISPLAY QLOCAL(ORDER.QUEUE)\ncmd B   amqsput ORDER.QUEUE QM1\ncmd C   amqsget ORDER.QUEUE QM1\ncmd D   DISPLAY QMGR\ncmd E   DEFINE QLOCAL(ORDER.QUEUE)"},
    {"section":"Lab commands","question":"Compared with the lesson's lab commands, what is wrong with this order?","options":["The queue is viewed before it is created","amqsget must run before amqsput","DISPLAY QMGR must be the last command","amqsput needs the manager name first"],"correct":0,"explanation":"The lab displays the queue manager, creates the queue, then views it; here DISPLAY QLOCAL runs before DEFINE QLOCAL has created ORDER.QUEUE.","code":"DISPLAY QMGR\nDISPLAY QLOCAL(ORDER.QUEUE)\nDEFINE QLOCAL(ORDER.QUEUE)\namqsput ORDER.QUEUE QM1\namqsget ORDER.QUEUE QM1"},
    {"section":"Lab commands","question":"ORDER.QUEUE already held 4 old messages. What do lines 3 and 5 show?","options":["CURDEPTH(1), then CURDEPTH(0)","CURDEPTH(5), then CURDEPTH(0)","CURDEPTH(5), then CURDEPTH(4)","CURDEPTH(4), then CURDEPTH(0)"],"correct":1,"explanation":"The put adds one to the 4 old messages (4 + 1 = 5), and reading every message empties the queue (5 - 5 = 0).","code":"1  DISPLAY QLOCAL(ORDER.QUEUE)    CURDEPTH(4)\n2  amqsput ORDER.QUEUE QM1        one message typed\n3  DISPLAY QLOCAL(ORDER.QUEUE)\n4  amqsget ORDER.QUEUE QM1        every message read\n5  DISPLAY QLOCAL(ORDER.QUEUE)"},
    {"section":"Lab commands","question":"In the lab commands, what is the first thing you do in MQSC?","options":["Display the queue manager","Create ORDER.QUEUE","Display all channels","Put the test message"],"correct":0,"explanation":"The lab commands start with DISPLAY QMGR, then DEFINE QLOCAL and DISPLAY QLOCAL, before amqsput and amqsget."},
    {"section":"Lab commands","question":"In the lab commands, which step comes between creating ORDER.QUEUE and running amqsput?","options":["Running amqsget to clear it","Viewing it with DISPLAY QLOCAL","Displaying the listeners","Restarting the queue manager"],"correct":1,"explanation":"The lab creates the queue with DEFINE QLOCAL, views it with DISPLAY QLOCAL, and only then puts a message with amqsput."},
  ] as SeedQuestion[]).map(retireAt([3,6,9,22,24,28,31,37,39,43,44,45,46,48,49])),
};
