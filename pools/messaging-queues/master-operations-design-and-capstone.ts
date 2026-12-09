import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "messaging-queues",
  "domain": "operations-design-and-capstone",
  "idPrefix": "msg.m.ops",
  "questions": [
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Why should you know this?",
      "question": "The order app shows 'sent', yet customers get no confirmations. What principle applies?",
      "options": [
        "Sending successfully doesn't mean the business application processed it",
        "The broker always processes messages",
        "Sending means delivered and processed",
        "Confirmations are optional"
      ],
      "correct": 0,
      "explanation": "Key principle."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Why should you know this?",
      "question": "Why are messaging problems often noticed late?",
      "options": [
        "They always crash servers",
        "They only affect logs",
        "Producers keep succeeding while messages pile up or fail elsewhere",
        "They never happen"
      ],
      "correct": 2,
      "explanation": "Silent failures."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "Queue depth rose from 50 to 40,000 in an hour. What's your first line of investigation?",
      "options": [
        "The producer's UI",
        "The topic's name",
        "Consumer availability and processing rate",
        "Active Directory"
      ],
      "correct": 2,
      "explanation": "Accumulating."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "Messages never reach the destination queue. What do you investigate?",
      "options": [
        "Consumer lag",
        "Retention size",
        "Routing, connectivity and the destination",
        "Payload colours"
      ],
      "correct": 2,
      "explanation": "Not arriving."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "Customers receive two confirmation emails for one order. What do you investigate?",
      "options": [
        "Queue name",
        "Broker version only",
        "Topic partitions only",
        "Retry and acknowledgement logic"
      ],
      "correct": 3,
      "explanation": "Duplicates."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "One message has failed 50 times and keeps coming back. What is it?",
      "options": [
        "A healthy message",
        "A heartbeat",
        "A poison message",
        "A dead broker"
      ],
      "correct": 2,
      "explanation": "Poison."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "For a poison message, where do you look?",
      "options": [
        "Channel status",
        "Its payload and the application errors",
        "Partition count",
        "Active Directory"
      ],
      "correct": 1,
      "explanation": "Investigate."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "Kafka consumers are 2 hours behind. Which issue is this?",
      "options": [
        "Channel stopped",
        "Access denied",
        "Serialization error",
        "Consumer lag"
      ],
      "correct": 3,
      "explanation": "Lag."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "Partner messages stopped and DISPLAY CHANNEL shows a stopped channel. Which issue?",
      "options": [
        "Consumer lag",
        "Serialization error",
        "Poison message",
        "Channel stopped (IBM MQ)"
      ],
      "correct": 3,
      "explanation": "Channel."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "A new service account can't read from a queue. Which issue?",
      "options": [
        "Consumer lag",
        "Access denied",
        "Channel stopped",
        "Poison message"
      ],
      "correct": 1,
      "explanation": "Permissions."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "After a producer upgrade, consumers fail with 'unexpected field type'. Which issue?",
      "options": [
        "Access denied",
        "Serialization error",
        "Channel stopped",
        "Queue depth"
      ],
      "correct": 1,
      "explanation": "Schema mismatch."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "What should you investigate for a serialization error?",
      "options": [
        "The message schema and format",
        "User permissions",
        "Partition assignment",
        "Channel logs"
      ],
      "correct": 0,
      "explanation": "Schema."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "For access denied, what do you investigate?",
      "options": [
        "Consumer throughput",
        "Retention",
        "Message ordering",
        "User permissions and queue access"
      ],
      "correct": 3,
      "explanation": "Permissions."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "For a stopped IBM MQ channel, what do you investigate?",
      "options": [
        "Consumer lag",
        "Payload schema",
        "Channel status and logs",
        "Retention time"
      ],
      "correct": 2,
      "explanation": "Channel."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Dead-letter queues",
      "question": "A message for a non-existent queue disappears from the producer's side. Where should you look?",
      "options": [
        "The producer's code",
        "The dead-letter queue",
        "The listener",
        "A Kafka topic"
      ],
      "correct": 1,
      "explanation": "DLQ."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Dead-letter queues",
      "question": "You find 200 messages in the DLQ. What's the first step?",
      "options": [
        "Reprocess them all immediately",
        "Identify the affected messages",
        "Delete them",
        "Restart the cluster"
      ],
      "correct": 1,
      "explanation": "Step 1."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Dead-letter queues",
      "question": "After identifying a DLQ message, what do you check next?",
      "options": [
        "Its error or reason code",
        "Its font",
        "The office Wi-Fi",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Step 2."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Dead-letter queues",
      "question": "The reason code says the destination queue was missing. What do you do before reprocessing?",
      "options": [
        "Create or fix the destination (correct the underlying issue)",
        "Reprocess immediately",
        "Delete the DLQ",
        "Ignore it"
      ],
      "correct": 0,
      "explanation": "Fix first."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Dead-letter queues",
      "question": "When might you discard a dead-lettered message instead of reprocessing it?",
      "options": [
        "Always",
        "When reprocessing isn't safe or the message is no longer valid",
        "Never",
        "Only on Fridays"
      ],
      "correct": 1,
      "explanation": "Reprocess or discard."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Dead-letter queues",
      "question": "Why record the resolution of DLQ messages?",
      "options": [
        "It's required by Kafka",
        "To fill disk space",
        "So the team knows what happened and can prevent it recurring",
        "No reason"
      ],
      "correct": 2,
      "explanation": "Step 6."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Dead-letter queues",
      "question": "Reprocessing a dead-lettered payment caused a double charge. Which step was skipped?",
      "options": [
        "Identifying the message",
        "Recording the resolution",
        "Deciding whether it was safe to reprocess",
        "Nothing was skipped"
      ],
      "correct": 2,
      "explanation": "Safety check."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Dead-letter queues",
      "question": "How many steps does the course give for handling a DLQ message?",
      "options": [
        "Two",
        "Ten",
        "Four",
        "Six"
      ],
      "correct": 3,
      "explanation": "Six steps."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Retry mechanisms",
      "question": "Which retry policy follows the course's recommendation?",
      "options": [
        "Retry instantly forever",
        "Never retry",
        "Retry once after a year",
        "Short first delay, increasing delays, a maximum, then dead-letter and alert"
      ],
      "correct": 3,
      "explanation": "Pattern."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Retry mechanisms",
      "question": "What's the risk of retrying a broken message immediately and forever?",
      "options": [
        "Faster delivery",
        "A processing loop that blocks other work",
        "Lower cost",
        "No risk"
      ],
      "correct": 1,
      "explanation": "Loops."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Retry mechanisms",
      "question": "A downstream API is down for 30 seconds. What handles this best?",
      "options": [
        "Discarding the messages",
        "Unlimited instant retries",
        "Deleting the queue",
        "Retries with increasing delay"
      ],
      "correct": 3,
      "explanation": "Temporary failure."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Retry mechanisms",
      "question": "When do retries stop helping?",
      "options": [
        "When the failure is permanent, such as invalid data",
        "Never",
        "After the first success",
        "When the queue is empty"
      ],
      "correct": 0,
      "explanation": "Permanent failure."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Retry mechanisms",
      "question": "Where do messages go after reaching the maximum retries?",
      "options": [
        "Back to the producer",
        "A dead-letter destination",
        "To all consumers",
        "Nowhere"
      ],
      "correct": 1,
      "explanation": "DLQ."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Retry mechanisms",
      "question": "Who should be told when messages hit the dead-letter destination and need action?",
      "options": [
        "Customers",
        "Nobody",
        "Support staff, via an alert",
        "The producer only"
      ],
      "correct": 2,
      "explanation": "Alerting."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Retry mechanisms",
      "question": "Why increase the delay between retries?",
      "options": [
        "To make processing slower on purpose",
        "It's required by JSON",
        "To duplicate messages",
        "To give a struggling system time to recover"
      ],
      "correct": 3,
      "explanation": "Back off."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Monitoring messaging systems",
      "question": "An IBM MQ dashboard should show which metrics?",
      "options": [
        "Consumer lag and partitions",
        "Message age and journal",
        "CPU only",
        "Queue depth, channel status, connection failures and uncommitted messages"
      ],
      "correct": 3,
      "explanation": "IBM MQ."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Monitoring messaging systems",
      "question": "An MSMQ dashboard should show which metrics?",
      "options": [
        "Consumer lag",
        "Channel status",
        "Under-replicated partitions",
        "Message count, message age, service status, journal and dead-letter activity"
      ],
      "correct": 3,
      "explanation": "MSMQ."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Monitoring messaging systems",
      "question": "A Kafka dashboard should show which metrics?",
      "options": [
        "Queue depth and channel status",
        "Message age and journal",
        "Consumer lag, broker availability, partition health, under-replicated partitions and throughput",
        "Only disk space"
      ],
      "correct": 2,
      "explanation": "Kafka."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Monitoring messaging systems",
      "question": "Which metric warns that Kafka partitions lack their full set of copies?",
      "options": [
        "Under-replicated partitions",
        "Consumer lag",
        "Message age",
        "Queue depth"
      ],
      "correct": 0,
      "explanation": "Replication health."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Monitoring messaging systems",
      "question": "Which MSMQ metric shows messages waiting too long?",
      "options": [
        "Channel status",
        "Consumer lag",
        "Message age",
        "Under-replicated partitions"
      ],
      "correct": 2,
      "explanation": "Age."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Monitoring messaging systems",
      "question": "Which IBM MQ metric shows work got but not yet committed?",
      "options": [
        "Consumer lag",
        "Uncommitted messages",
        "Message age",
        "Partition health"
      ],
      "correct": 1,
      "explanation": "Uncommitted."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Practical lab: troubleshooting",
      "question": "The order-processing service is down but orders keep coming. What happens to messages already sent?",
      "options": [
        "Persistent messages wait on the queue",
        "They are lost",
        "They return to customers",
        "They are processed by the producer"
      ],
      "correct": 0,
      "explanation": "Model answer."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Practical lab: troubleshooting",
      "question": "How do you confirm messages are building up during the outage?",
      "options": [
        "Check the producer's CPU",
        "Count topics",
        "Watch queue depth rise (or consumer lag in Kafka)",
        "Read the logo"
      ],
      "correct": 2,
      "explanation": "Model answer."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Lab model answer",
      "question": "The queue reaches capacity during the outage. What happens to new puts?",
      "options": [
        "They fail with a queue-full error or are redirected, depending on configuration",
        "They're processed instantly",
        "They're stored in the browser",
        "Nothing; queues are infinite"
      ],
      "correct": 0,
      "explanation": "Capacity."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Lab model answer",
      "question": "After the service is fixed, how do you know processing resumed?",
      "options": [
        "Queue depth keeps rising",
        "Queue depth falls and messages are processed",
        "The DLQ fills",
        "The producer stops"
      ],
      "correct": 1,
      "explanation": "Recovery."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Lab model answer",
      "question": "Messages keep failing even after the service is back. What's the structured response?",
      "options": [
        "Retry forever",
        "Delete the queue",
        "Check payloads and errors, use limited retries, move bad messages to the DLQ for investigation",
        "Restart the producer repeatedly"
      ],
      "correct": 2,
      "explanation": "Model answer."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Monitoring messaging systems",
      "question": "Which metric would warn you first that an IBM MQ consumer has stopped reading?",
      "options": [
        "Rising queue depth",
        "Falling queue depth",
        "Listener port number",
        "Queue manager name"
      ],
      "correct": 0,
      "explanation": "Build-up."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Why should you know this?",
      "question": "Which role benefits most from this module according to the course?",
      "options": [
        "Graphic designers",
        "Application support engineers",
        "Accountants",
        "Copywriters"
      ],
      "correct": 1,
      "explanation": "Audience."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Which technology is described as 'enterprise messaging'?",
      "options": [
        "IBM MQ",
        "MSMQ",
        "Kafka",
        "None"
      ],
      "correct": 0,
      "explanation": "Primary model."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Which technology is described as 'Windows message queuing'?",
      "options": [
        "IBM MQ",
        "MSMQ",
        "Kafka",
        "None"
      ],
      "correct": 1,
      "explanation": "Primary model."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Which technology is described as 'event streaming'?",
      "options": [
        "IBM MQ",
        "Kafka",
        "MSMQ",
        "None"
      ],
      "correct": 1,
      "explanation": "Primary model."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Which technology lacks traditional queues?",
      "options": [
        "IBM MQ",
        "Kafka",
        "MSMQ",
        "All have them"
      ],
      "correct": 1,
      "explanation": "Queues."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Which two offer topics with publish/subscribe?",
      "options": [
        "MSMQ and Kafka",
        "IBM MQ and Kafka",
        "MSMQ and IBM MQ",
        "Only MSMQ"
      ],
      "correct": 1,
      "explanation": "Topics."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Which technology's ordering is 'within a partition'?",
      "options": [
        "IBM MQ",
        "Kafka",
        "MSMQ",
        "All three"
      ],
      "correct": 1,
      "explanation": "Ordering."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Which technologies have queue-dependent ordering?",
      "options": [
        "IBM MQ and MSMQ",
        "Only Kafka",
        "All three",
        "None"
      ],
      "correct": 0,
      "explanation": "Ordering."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Which is the only one with Kafka-style consumer groups?",
      "options": [
        "IBM MQ",
        "MSMQ",
        "None",
        "Kafka"
      ],
      "correct": 3,
      "explanation": "Consumer groups."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Replay of retained events is typical in which technology?",
      "options": [
        "IBM MQ",
        "Kafka",
        "MSMQ",
        "None"
      ],
      "correct": 1,
      "explanation": "Replay."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Which features do all three share?",
      "options": [
        "Consumer groups and replay",
        "Active Directory queues",
        "Transmission queues",
        "Producers, consumers and persistence"
      ],
      "correct": 3,
      "explanation": "Shared."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "MSMQ's distributed architecture is supported through what?",
      "options": [
        "Kafka brokers",
        "IBM MQ channels",
        "MSMQ infrastructure",
        "It isn't supported"
      ],
      "correct": 2,
      "explanation": "Distributed."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose IBM MQ",
      "question": "An insurer must integrate a mainframe policy system with modern apps reliably and transactionally. Choose:",
      "options": [
        "MSMQ",
        "Kafka",
        "Email",
        "IBM MQ"
      ],
      "correct": 3,
      "explanation": "Enterprise integration."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose IBM MQ",
      "question": "The organisation already runs IBM MQ across its estate. What does that suggest?",
      "options": [
        "Replace it with MSMQ",
        "It rules IBM MQ out",
        "IBM MQ is a natural choice",
        "It doesn't matter at all"
      ],
      "correct": 2,
      "explanation": "Existing infrastructure."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose IBM MQ",
      "question": "Which need points most strongly to IBM MQ?",
      "options": [
        "Replaying a week of clickstream data",
        "Reliable transactional messaging across many platforms and legacy apps",
        "Supporting an old Windows-only app",
        "Hosting a static website"
      ],
      "correct": 1,
      "explanation": "IBM MQ."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose MSMQ",
      "question": "An old Windows service already uses MSMQ and works fine. What's the sensible approach?",
      "options": [
        "Keep supporting it on MSMQ",
        "Rebuild it in Kafka immediately",
        "Delete it",
        "Move it to IBM MQ without assessment"
      ],
      "correct": 0,
      "explanation": "Existing dependency."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose MSMQ",
      "question": "A team proposes MSMQ for a brand-new cross-platform architecture. What should they do first?",
      "options": [
        "Adopt it immediately",
        "Assess Windows Server version, supported APIs, lifecycle and migration strategy",
        "Ignore support lifecycle",
        "Choose it because it's familiar"
      ],
      "correct": 1,
      "explanation": "Assessment."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose MSMQ",
      "question": "MSMQ is best described as a technology for:",
      "options": [
        "New high-volume event streaming",
        "Mainframe integration",
        "Mobile push notifications",
        "Legacy and existing Windows system support"
      ],
      "correct": 3,
      "explanation": "Course framing."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose Kafka",
      "question": "Several teams want to consume and replay the same stream of a million events per hour. Choose:",
      "options": [
        "MSMQ",
        "An IBM MQ local queue",
        "Email",
        "Kafka"
      ],
      "correct": 3,
      "explanation": "Streaming."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose Kafka",
      "question": "Which requirement points most strongly to Kafka?",
      "options": [
        "A legacy Windows app already using MSMQ",
        "Mainframe transactional integration",
        "A tiny single-server queue",
        "Multiple independent applications consuming and replaying the same events"
      ],
      "correct": 3,
      "explanation": "Kafka."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose Kafka",
      "question": "A company needs distributed stream processing of large event volumes. Choose:",
      "options": [
        "MSMQ",
        "IBM MQ only",
        "Kafka",
        "None"
      ],
      "correct": 2,
      "explanation": "Stream processing."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose Kafka",
      "question": "Why is Kafka a poor fit for 'support our existing MSMQ app'?",
      "options": [
        "Kafka can't store events",
        "Kafka has no consumers",
        "Kafka only runs on Windows",
        "That need is about keeping an existing Windows dependency running"
      ],
      "correct": 3,
      "explanation": "Wrong fit."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Why should you know this?",
      "question": "Why compare technologies before choosing?",
      "options": [
        "They're all identical",
        "It's a formality",
        "Choices can be swapped instantly",
        "Undoing the wrong choice is expensive"
      ],
      "correct": 3,
      "explanation": "Cost of change."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "A system needs both transactional point-to-point queues and pub/sub topics in an enterprise estate. Which product offers both models?",
      "options": [
        "MSMQ only",
        "None",
        "A spreadsheet",
        "IBM MQ"
      ],
      "correct": 3,
      "explanation": "Queues and topics."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Which statement is correct?",
      "options": [
        "MSMQ keeps every message forever",
        "Kafka keeps events after consumption; IBM MQ and MSMQ queues normally remove a received message",
        "Kafka deletes on read",
        "IBM MQ has consumer groups"
      ],
      "correct": 1,
      "explanation": "Model difference."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Which technology would you associate with Active Directory-registered queues?",
      "options": [
        "Kafka",
        "IBM MQ",
        "MSMQ",
        "None"
      ],
      "correct": 2,
      "explanation": "Public queues."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Which technology would you associate with channels and transmission queues?",
      "options": [
        "Kafka",
        "IBM MQ",
        "MSMQ",
        "None"
      ],
      "correct": 1,
      "explanation": "IBM MQ terms."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Which technology would you associate with partitions, offsets and consumer lag?",
      "options": [
        "IBM MQ",
        "MSMQ",
        "Kafka",
        "None"
      ],
      "correct": 2,
      "explanation": "Kafka terms."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose Kafka",
      "question": "A new data platform must feed the same events to analytics, ML and audit teams. Which fits?",
      "options": [
        "A single MSMQ private queue",
        "Kafka with a consumer group per team",
        "One IBM MQ local queue shared by all",
        "Email"
      ],
      "correct": 1,
      "explanation": "Fan-out with replay."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose IBM MQ",
      "question": "Which industries does the course mention for IBM MQ?",
      "options": [
        "Gaming and film",
        "Fashion",
        "Tourism only",
        "Banking, insurance, payments, government"
      ],
      "correct": 3,
      "explanation": "Users."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose MSMQ",
      "question": "A Windows .NET Framework app uses System.Messaging. Which technology does it depend on?",
      "options": [
        "Kafka",
        "IBM MQ",
        "None",
        "MSMQ"
      ],
      "correct": 3,
      "explanation": "System.Messaging."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Official references",
      "question": "Where should you check current IBM MQ behaviour, such as dead-letter queues?",
      "options": [
        "Microsoft Learn",
        "kafka.apache.org",
        "An old forum post",
        "The IBM MQ documentation on ibm.com"
      ],
      "correct": 3,
      "explanation": "Official docs."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Official references",
      "question": "Where should you check the New-MsmqQueue command's options?",
      "options": [
        "ibm.com",
        "The Kafka quickstart",
        "Microsoft Learn",
        "A random blog"
      ],
      "correct": 2,
      "explanation": "MSMQ docs."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Official references",
      "question": "Where is the Kafka quickstart?",
      "options": [
        "Microsoft Learn",
        "ibm.com",
        "The Apache Kafka website",
        "Windows Help"
      ],
      "correct": 2,
      "explanation": "Kafka docs."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Persistence is supported by which technologies?",
      "options": [
        "Only Kafka",
        "All three",
        "Only IBM MQ",
        "Only MSMQ"
      ],
      "correct": 1,
      "explanation": "Persistence."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose Kafka",
      "question": "Which is a course reason to choose Kafka?",
      "options": [
        "Event replay is important",
        "An app already depends on MSMQ",
        "There's existing IBM MQ infrastructure",
        "Windows-oriented queuing is needed"
      ],
      "correct": 0,
      "explanation": "Kafka reasons."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose IBM MQ",
      "question": "Which is a course reason to choose IBM MQ?",
      "options": [
        "Multiple platforms and legacy applications must communicate",
        "Large-scale event replay",
        "A legacy app depends on MSMQ",
        "Windows-only queuing"
      ],
      "correct": 0,
      "explanation": "IBM MQ reasons."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose MSMQ",
      "question": "Which is a course reason to choose MSMQ?",
      "options": [
        "Large event volumes",
        "Event replay",
        "Mainframe integration",
        "A legacy application already depends on MSMQ"
      ],
      "correct": 3,
      "explanation": "MSMQ reasons."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Comparing the three technologies",
      "question": "Which technology's topics are 'not traditional queues'?",
      "options": [
        "IBM MQ",
        "MSMQ",
        "Kafka",
        "None"
      ],
      "correct": 2,
      "explanation": "Kafka topics."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "Why should you know this?",
      "question": "Which interview question does this topic prepare you for?",
      "options": [
        "'When would you choose IBM MQ, MSMQ or Kafka?'",
        "'What's your favourite colour?'",
        "'How do you write CSS?'",
        "'Which IDE do you use?'"
      ],
      "correct": 0,
      "explanation": "Interviews."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Business scenario",
      "question": "In the capstone, why does the retailer want messaging between its three systems?",
      "options": [
        "To replace their database",
        "To redesign their website",
        "To cut staff",
        "So they can communicate without all being online at the same time"
      ],
      "correct": 3,
      "explanation": "Goal."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Business scenario",
      "question": "Which systems does the retailer run?",
      "options": [
        "HR, payroll and email",
        "Search, ads and CMS",
        "Order, payment and inventory",
        "Chat, video and voice"
      ],
      "correct": 2,
      "explanation": "Systems."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Project requirements",
      "question": "The design must let payment process the transaction and inventory update stock from the same order. Which pattern supports this?",
      "options": [
        "Publish/subscribe, or a topic with separate consumer groups",
        "One point-to-point queue shared by both",
        "Synchronous calls only",
        "A shared spreadsheet"
      ],
      "correct": 0,
      "explanation": "Both need the event."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Project requirements",
      "question": "Which requirement is covered by persistence plus monitoring?",
      "options": [
        "Accepting orders",
        "Choosing a currency",
        "Writing a README",
        "Handling temporary application outages"
      ],
      "correct": 3,
      "explanation": "Outages."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Project requirements",
      "question": "Which requirement is met by a dead-letter queue?",
      "options": [
        "Accepting orders",
        "Publishing an order message",
        "Updating stock",
        "Identifying failed messages"
      ],
      "correct": 3,
      "explanation": "Failed messages."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Project requirements",
      "question": "Which requirement is met by watching queue depth or lag?",
      "options": [
        "Retries",
        "Message format",
        "Operational monitoring",
        "Producer design"
      ],
      "correct": 2,
      "explanation": "Monitoring."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Project requirements",
      "question": "Which requirement is met by limited retries with back-off?",
      "options": [
        "Accepting orders",
        "Identifying the producer",
        "Supporting message retries",
        "Publishing events"
      ],
      "correct": 2,
      "explanation": "Retries."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part A: design the solution",
      "question": "Which application is the producer in the capstone?",
      "options": [
        "The payment service",
        "The online order application",
        "The inventory service",
        "The DLQ"
      ],
      "correct": 1,
      "explanation": "Producer."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part A: design the solution",
      "question": "Which list is the full set of Part A items?",
      "options": [
        "Logo, colours, fonts",
        "Servers, cables, racks",
        "Producer, technology, queue or topic, consumers, message format, error handling",
        "Team names only"
      ],
      "correct": 2,
      "explanation": "Part A."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part A: design the solution",
      "question": "Which message format would be most useful to both payment and inventory?",
      "options": [
        "A PDF invoice",
        "A screenshot",
        "Free text with no IDs",
        "JSON with messageId, eventType, orderId, items and amount"
      ],
      "correct": 3,
      "explanation": "Message design."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part A: design the solution",
      "question": "Which error-handling approach fits the capstone?",
      "options": [
        "Retry forever",
        "Ignore errors",
        "Delete failed orders",
        "Limited retries with back-off, a dead-letter queue and alerts"
      ],
      "correct": 3,
      "explanation": "Error handling."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part A: design the solution",
      "question": "If you pick Kafka, how should payment and inventory consume the orders topic?",
      "options": [
        "In the same consumer group",
        "As producers",
        "In separate consumer groups",
        "By reading each other's databases"
      ],
      "correct": 2,
      "explanation": "Separate groups."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part B: implement with one technology",
      "question": "You choose IBM MQ for Part B. Which steps do you perform?",
      "options": [
        "Create a topic and inspect offsets",
        "Create an order queue, send an order message, retrieve it, investigate queue depth",
        "Create a private queue in PowerShell",
        "Write a CSS file"
      ],
      "correct": 1,
      "explanation": "IBM MQ option."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part B: implement with one technology",
      "question": "You choose MSMQ for Part B. Which steps do you perform?",
      "options": [
        "Create a topic, inspect partitions",
        "Create a private queue, send an order message, retrieve it, verify processing",
        "Define a channel",
        "Start a listener"
      ],
      "correct": 1,
      "explanation": "MSMQ option."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part B: implement with one technology",
      "question": "You choose Kafka for Part B. Which steps do you perform?",
      "options": [
        "Create an orders topic, publish an event, consume it, inspect partitions and offsets",
        "Create a private queue",
        "Investigate CURDEPTH",
        "Use amqsput"
      ],
      "correct": 0,
      "explanation": "Kafka option."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part B: implement with one technology",
      "question": "For the IBM MQ option, which command would you use to send the test order?",
      "options": [
        "kafka-console-producer.sh",
        "New-MsmqQueue -Name \"OrderQueue\"",
        "DISPLAY QMGR",
        "amqsput ORDER.QUEUE QM1"
      ],
      "correct": 3,
      "explanation": "IBM MQ send."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part B: implement with one technology",
      "question": "For the Kafka option, which command reads the order event back?",
      "options": [
        "amqsget ORDER.QUEUE QM1",
        "Get-MsmqQueue",
        "kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning",
        "DISPLAY QLOCAL(orders)"
      ],
      "correct": 2,
      "explanation": "Kafka read."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part B: implement with one technology",
      "question": "For the MSMQ option, which PowerShell command creates the queue?",
      "options": [
        "DEFINE QLOCAL(OrderQueue)",
        "kafka-topics.sh --create",
        "amqsput OrderQueue",
        "New-MsmqQueue -Name \"OrderQueue\""
      ],
      "correct": 3,
      "explanation": "MSMQ create."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part C: troubleshooting challenge",
      "question": "The receiving application is offline in Part C. What's your plan?",
      "options": [
        "Delete the queue",
        "Retry instantly forever",
        "Ask customers to reorder",
        "Rely on persistence, monitor depth or lag, and confirm it drains once the app is back"
      ],
      "correct": 3,
      "explanation": "Offline consumer."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part C: troubleshooting challenge",
      "question": "A message has a missing customerId in Part C. What's your plan?",
      "options": [
        "Retry forever",
        "Process it with a fake ID",
        "Validate it, retry a limited number of times if useful, then dead-letter it for investigation",
        "Ignore it silently"
      ],
      "correct": 2,
      "explanation": "Invalid data."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part C: troubleshooting challenge",
      "question": "The receiver processes the same business event twice in Part C. What's your plan?",
      "options": [
        "Add idempotency controls, such as tracking processed order IDs",
        "Increase retries",
        "Add consumers",
        "Shorten retention"
      ],
      "correct": 0,
      "explanation": "Duplicates."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part C: troubleshooting challenge",
      "question": "Which concept connects all three Part C problems?",
      "options": [
        "Choosing fonts",
        "Server brands",
        "Designing for failure: persistence, retries, dead-lettering and idempotency",
        "Programming language choice"
      ],
      "correct": 2,
      "explanation": "Failure design."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Capstone deliverables",
      "question": "Which deliverable would you use to justify choosing Kafka over IBM MQ?",
      "options": [
        "The selected technology and justification",
        "The example payload",
        "The troubleshooting report",
        "The architecture diagram only"
      ],
      "correct": 0,
      "explanation": "Justification."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Capstone deliverables",
      "question": "Which deliverable shows the order flowing from producer to consumers?",
      "options": [
        "The queue configuration only",
        "The payload only",
        "The README title",
        "The messaging architecture diagram"
      ],
      "correct": 3,
      "explanation": "Diagram."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Capstone deliverables",
      "question": "Which deliverable would include partition count or queue settings?",
      "options": [
        "The architecture diagram only",
        "The example payload",
        "The queue or topic configuration",
        "The rubric"
      ],
      "correct": 2,
      "explanation": "Configuration."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Capstone deliverables",
      "question": "Which deliverable would include amqsget output or consumer output?",
      "options": [
        "The technology justification",
        "Evidence of successful message delivery",
        "The payload",
        "The diagram"
      ],
      "correct": 1,
      "explanation": "Evidence."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Capstone deliverables",
      "question": "Which deliverable would explain how you handled the Part C problems?",
      "options": [
        "The payload",
        "The configuration",
        "The troubleshooting report",
        "The diagram"
      ],
      "correct": 2,
      "explanation": "Report."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "How the capstone is assessed",
      "question": "What is the capstone's highest-weighted criterion?",
      "options": [
        "Documentation, 10 marks",
        "Message design, 15 marks",
        "Working implementation, 25 marks",
        "Technology selection, 15 marks"
      ],
      "correct": 2,
      "explanation": "Rubric."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "How the capstone is assessed",
      "question": "How many marks does message design carry?",
      "options": [
        "25",
        "10",
        "20",
        "15"
      ],
      "correct": 3,
      "explanation": "Rubric."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "How the capstone is assessed",
      "question": "How many marks does technology selection carry in the capstone?",
      "options": [
        "25",
        "20",
        "15",
        "5"
      ],
      "correct": 2,
      "explanation": "Rubric."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "How the capstone is assessed",
      "question": "Which practical-assessment criteria carry 15 marks each?",
      "options": [
        "Architecture and persistence",
        "Troubleshooting and selection",
        "All of them",
        "Creating the queue/topic, producing, consuming and identifying errors"
      ],
      "correct": 3,
      "explanation": "Practical rubric."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "How the capstone is assessed",
      "question": "In the practical rubric, how many marks are for explaining persistence and delivery?",
      "options": [
        "15",
        "25",
        "5",
        "10"
      ],
      "correct": 3,
      "explanation": "Practical rubric."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "How the capstone is assessed",
      "question": "What's the recommended pass mark across the assessments?",
      "options": [
        "60%",
        "70%",
        "80%",
        "100%"
      ],
      "correct": 1,
      "explanation": "Pass mark."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Course completion",
      "question": "Which set of conditions completes the course?",
      "options": [
        "Only the quiz",
        "Only the capstone",
        "Attendance only",
        "All topics, the three labs (or equivalent), at least 70% on the quiz, the capstone, and basic troubleshooting understanding"
      ],
      "correct": 3,
      "explanation": "Completion."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Course completion",
      "question": "A learner scores 65% on the knowledge assessment but submits the capstone. Have they completed the course?",
      "options": [
        "Yes",
        "Only if the capstone scores 100%",
        "Yes, if they attended",
        "No; at least 70% is required"
      ],
      "correct": 3,
      "explanation": "Threshold."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Course completion",
      "question": "Must learners complete labs for all three technologies?",
      "options": [
        "No, only one",
        "No labs needed",
        "Yes, the three labs or equivalent guided labs",
        "Only Kafka"
      ],
      "correct": 2,
      "explanation": "Labs."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Why should you know this?",
      "question": "Why is the capstone valuable beyond the course?",
      "options": [
        "It's only for marks",
        "It replaces the labs",
        "It has no value",
        "It gives you a design you can explain in interviews and design reviews"
      ],
      "correct": 3,
      "explanation": "Portfolio."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part A: design the solution",
      "question": "Which choice makes the capstone design resilient to the payment service being down?",
      "options": [
        "A direct synchronous call to payment",
        "A persistent queue or topic between order and payment",
        "Storing orders only in memory",
        "Turning off retries"
      ],
      "correct": 1,
      "explanation": "Resilience."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Project requirements",
      "question": "Which requirement is the starting point of the whole flow?",
      "options": [
        "Update stock",
        "Accept an order from a customer",
        "Identify failed messages",
        "Support monitoring"
      ],
      "correct": 1,
      "explanation": "Start."
    }
  ]
};
