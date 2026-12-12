import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "messaging-queues",
  "domain": "operations-design-and-capstone",
  "idPrefix": "msg.m.ops",
  "questions": ([
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Why should you know this?",
      "question": "The order app shows 'sent', yet customers get no confirmations. What principle applies?",
      "options": ["A successful send doesn't mean it was processed", "The broker always processes messages itself", "Sending means delivered and processed", "Confirmations are optional for orders"],
      "correct": 0,
      "explanation": "Key principle."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Why should you know this?",
      "question": "Why are messaging problems often noticed late?",
      "options": ["They always crash the servers loudly", "They only ever affect the log files", "Sends succeed while messages pile up elsewhere", "They almost never happen in practice"],
      "correct": 2,
      "explanation": "Silent failures."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "Queue depth rose from 50 to 40,000 in an hour. What's your first line of investigation?",
      "options": ["The producer's user interface", "The topic or queue's name", "Consumer availability and rate", "Active Directory permissions"],
      "correct": 2,
      "explanation": "Accumulating."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "Messages never reach the destination queue. What do you investigate?",
      "options": ["Consumer lag on the group", "Retention size on the topic", "Routing, connectivity, destination", "The payload's encoding"],
      "correct": 2,
      "explanation": "Not arriving."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "Customers receive two confirmation emails for one order. What do you investigate?",
      "options": ["The queue's naming convention", "The broker version, and nothing else", "Topic partition count, and nothing else", "Retry and acknowledgement logic"],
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
      "options": ["The channel status", "Its payload and app errors", "The partition count", "Active Directory"],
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
      "options": ["The message schema and format", "The user's permissions", "The partition assignment", "The channel logs"],
      "correct": 0,
      "explanation": "Schema."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "For access denied, what do you investigate?",
      "options": ["Consumer throughput and lag", "Retention and expiry settings", "Message ordering on the queue", "Permissions and queue access"],
      "correct": 3,
      "explanation": "Permissions."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Common messaging issues",
      "question": "For a stopped IBM MQ channel, what do you investigate?",
      "options": ["Consumer lag", "The payload schema", "Channel status and logs", "Retention time"],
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
      "options": ["Fix the destination first", "Reprocess it straight away", "Delete the dead-letter queue", "Ignore it and move on"],
      "correct": 0,
      "explanation": "Fix first."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Dead-letter queues",
      "question": "When might you discard a dead-lettered message instead of reprocessing it?",
      "options": ["Always — it's simpler than replaying", "When reprocessing is unsafe or it's no longer valid", "Never — every message must be replayed", "Only during the end-of-week batch review"],
      "correct": 1,
      "explanation": "Reprocess or discard."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Dead-letter queues",
      "question": "Why record the resolution of DLQ messages?",
      "options": ["Kafka requires a resolution log entry", "It keeps an audit trail of disk usage", "So the team learns what happened and prevents it", "It's optional and adds no real value"],
      "correct": 2,
      "explanation": "Step 6."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Dead-letter queues",
      "question": "Reprocessing a dead-lettered payment caused a double charge. Which step was skipped?",
      "options": ["Identifying the right message", "Recording the resolution afterwards", "Deciding if reprocessing was safe", "Checking the DLQ reason code"],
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
      "options": ["Retry instantly, with no upper limit at all", "Never retry — dead-letter it right away", "Retry once more after waiting a full day", "Short, growing delays, a cap, then DLQ and alert"],
      "correct": 3,
      "explanation": "Pattern."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Retry mechanisms",
      "question": "What's the risk of retrying a broken message immediately and forever?",
      "options": ["Faster delivery of everything else", "A loop that blocks other work", "Lower processing costs overall", "There's no real risk at all"],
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
      "options": ["When the failure is permanent, e.g. bad data", "Never — retries always eventually work", "Only after the first successful attempt", "When the queue has been fully drained"],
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
      "options": ["The customers who placed orders", "Nobody — it clears itself", "Support staff, via an alert", "The producer team only"],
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
      "options": ["Consumer lag and partition health per group", "Message age and journal activity per queue", "CPU and memory on the queue manager host only", "Depth, channels, connection failures, uncommitted"],
      "correct": 3,
      "explanation": "IBM MQ."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Monitoring messaging systems",
      "question": "An MSMQ dashboard should show which metrics?",
      "options": ["Consumer lag per group", "Channel status per link", "Under-replicated partitions", "Count, age, service, journal, DLQ"],
      "correct": 3,
      "explanation": "MSMQ."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Monitoring messaging systems",
      "question": "A Kafka dashboard should show which metrics?",
      "options": ["Queue depth and channel status per manager", "Message age and journal activity per queue", "Lag, brokers, partitions, replication, throughput", "Only free disk space on each of the brokers"],
      "correct": 2,
      "explanation": "Kafka."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Monitoring messaging systems",
      "question": "Which metric warns that Kafka partitions lack their full set of copies?",
      "options": ["Under-replicated partitions", "Consumer lag per group", "Offline partition leaders", "Request queue time"],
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
      "options": ["Check the producer's CPU", "Count the topics", "Watch depth (or lag) rise", "Read the error log once"],
      "correct": 2,
      "explanation": "Model answer."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Lab model answer",
      "question": "The queue reaches capacity during the outage. What happens to new puts?",
      "options": ["They fail (queue full) or are redirected, per config", "They're processed instantly by the broker", "They're stored in the producer's memory", "Nothing — queues have no capacity limit"],
      "correct": 0,
      "explanation": "Capacity."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Lab model answer",
      "question": "After the service is fixed, how do you know processing resumed?",
      "options": ["Queue depth keeps on rising", "Depth falls as messages process", "The dead-letter queue fills", "The producer stops sending"],
      "correct": 1,
      "explanation": "Recovery."
    },
    {
      "topic": "messaging-operations-and-troubleshooting",
      "section": "Lab model answer",
      "question": "Messages keep failing even after the service is back. What's the structured response?",
      "options": ["Retry every message forever until it works", "Delete the queue and recreate it empty", "Check payloads/errors, limited retries, DLQ the bad ones", "Restart the producer repeatedly until it clears"],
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
      "options": ["Front-end developers", "Application support engineers", "Business analysts", "Database administrators"],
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
      "options": ["Consumer groups and event replay", "Active Directory-registered queues", "Transmission queues and channels", "Producers, consumers, persistence"],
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
      "options": ["Replaying a week of clickstream data", "Reliable transactional messaging across platforms", "Supporting an old Windows-only application", "High-volume analytics on event streams"],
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
      "options": ["Adopt it immediately to save time", "Assess OS version, APIs, lifecycle, migration", "Ignore the support lifecycle question", "Choose it because the team knows it"],
      "correct": 1,
      "explanation": "Assessment."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose MSMQ",
      "question": "MSMQ is best described as a technology for:",
      "options": ["New high-volume event streaming", "Mainframe transactional integration", "Mobile push notifications", "Supporting legacy Windows systems"],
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
      "options": ["A legacy Windows app already on MSMQ", "Mainframe transactional integration", "A small single-server work queue", "Many apps consuming and replaying events"],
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
      "options": ["Kafka can't store events for very long", "Kafka has no consumer model to plug in", "Kafka can't run on Windows Server", "It's about keeping a Windows dependency running"],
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
      "options": ["MSMQ keeps every message forever by default", "Kafka keeps events after consumption; MQ/MSMQ remove received ones", "Kafka deletes each event as soon as one consumer reads it", "IBM MQ relies on consumer groups to scale its reads"],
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
      "options": ["Gaming, media and video streaming", "Retail and e-commerce sites only", "Telecoms and logistics firms only", "Banking, insurance, payments, government"],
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
      "options": ["Microsoft Learn", "kafka.apache.org", "An old forum post", "IBM MQ docs on ibm.com"],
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
      "options": ["Microsoft Learn", "ibm.com", "The Apache Kafka website", "Confluent's blog"],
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
      "options": ["Many platforms and legacy apps must talk reliably", "Large-scale replay of events to many teams", "A legacy app already depends on MSMQ", "Simple Windows-only queuing on one server"],
      "correct": 0,
      "explanation": "IBM MQ reasons."
    },
    {
      "topic": "choosing-ibm-mq-msmq-or-kafka",
      "section": "When to choose MSMQ",
      "question": "Which is a course reason to choose MSMQ?",
      "options": ["Large event volumes", "Event replay", "Mainframe integration", "A legacy app needs MSMQ"],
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
      "options": ["'When would you choose IBM MQ, MSMQ or Kafka?'", "'What's your preferred programming language?'", "'How would you design a REST API?'", "'Which IDE and plugins do you use?'"],
      "correct": 0,
      "explanation": "Interviews."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Business scenario",
      "question": "In the capstone, why does the retailer want messaging between its three systems?",
      "options": ["To replace their order database", "To redesign the customer website", "To reduce support headcount", "So they can talk without all being online"],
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
      "options": ["Pub/sub, or a topic with separate consumer groups", "One point-to-point queue shared by both services", "Synchronous HTTP calls from order to each one", "A shared database table both services poll"],
      "correct": 0,
      "explanation": "Both need the event."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Project requirements",
      "question": "Which requirement is covered by persistence plus monitoring?",
      "options": ["Accepting new orders", "Choosing a currency", "Writing the README", "Temporary app outages"],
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
      "options": ["Logo, colours and fonts used in the design diagram", "Servers, cables and racks needed in the data centre", "Producer, technology, destination, consumers, format, errors", "Team names, roles and responsibilities for each system"],
      "correct": 2,
      "explanation": "Part A."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part A: design the solution",
      "question": "Which message format would be most useful to both payment and inventory?",
      "options": ["A PDF invoice attached to each order", "A screenshot of the order page", "Free text describing the order", "JSON with IDs, type, items, amount"],
      "correct": 3,
      "explanation": "Message design."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part A: design the solution",
      "question": "Which error-handling approach fits the capstone?",
      "options": ["Retry forever until it works", "Ignore errors to keep flowing", "Delete failed orders quietly", "Limited back-off retries, DLQ, alerts"],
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
      "options": ["Create a topic and inspect its offsets", "Create a queue, send an order, get it, check depth", "Create a private queue with PowerShell", "Create a consumer group and reset offsets"],
      "correct": 1,
      "explanation": "IBM MQ option."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part B: implement with one technology",
      "question": "You choose MSMQ for Part B. Which steps do you perform?",
      "options": ["Create a topic and inspect partitions", "Create a private queue, send, retrieve, verify", "Define a channel between managers", "Start a listener on port 1414"],
      "correct": 1,
      "explanation": "MSMQ option."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part B: implement with one technology",
      "question": "You choose Kafka for Part B. Which steps do you perform?",
      "options": ["Create a topic, publish, consume, check partitions/offsets", "Create a private queue and send an order to it", "Investigate CURDEPTH on the order queue", "Use amqsput to send an order message"],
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
      "options": ["kafka-console-producer.sh --bootstrap-server localhost:9092 --topic orders", "kafka-topics.sh --bootstrap-server localhost:9092 --describe --topic orders", "kafka-console-consumer.sh --bootstrap-server localhost:9092 --topic orders --from-beginning", "kafka-consumer-groups.sh --bootstrap-server localhost:9092 --describe --group orders"],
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
      "options": ["Delete the queue and recreate it later", "Retry every message instantly, forever", "Ask customers to place their orders again", "Persistence, watch depth/lag, confirm it drains"],
      "correct": 3,
      "explanation": "Offline consumer."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part C: troubleshooting challenge",
      "question": "A message has a missing customerId in Part C. What's your plan?",
      "options": ["Retry it forever until it succeeds", "Process it with a placeholder ID", "Validate, limited retries, then dead-letter it", "Drop it silently to keep things moving"],
      "correct": 2,
      "explanation": "Invalid data."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part C: troubleshooting challenge",
      "question": "The receiver processes the same business event twice in Part C. What's your plan?",
      "options": ["Add idempotency, e.g. track processed order IDs", "Increase the number of retries allowed", "Add more consumers to share the load", "Shorten retention so duplicates expire"],
      "correct": 0,
      "explanation": "Duplicates."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part C: troubleshooting challenge",
      "question": "Which concept connects all three Part C problems?",
      "options": ["Choosing fonts for the monitoring dashboards", "Server brands and hardware models", "Designing for failure: persistence, retries, DLQ, idempotency", "The choice of programming language for each service"],
      "correct": 2,
      "explanation": "Failure design."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Capstone deliverables",
      "question": "Which deliverable would you use to justify choosing Kafka over IBM MQ?",
      "options": ["The chosen technology and its justification", "The example payload with sample values", "The troubleshooting report for Part C", "The architecture diagram, and nothing else"],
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
      "options": ["The technology justification", "Evidence of successful delivery", "The example payload", "The architecture diagram"],
      "correct": 1,
      "explanation": "Evidence."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Capstone deliverables",
      "question": "Which deliverable would explain how you handled the Part C problems?",
      "options": ["The example payload", "The queue/topic config", "The troubleshooting report", "The architecture diagram"],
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
      "options": ["Architecture design and persistence", "Troubleshooting and tech selection", "All criteria carry 15 marks each", "Create, produce, consume, identify errors"],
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
      "options": ["Passing the final quiz, and nothing else at all", "Submitting the capstone project, and nothing else", "Attending every live session in full, start to end", "All topics, 3 labs, 70%+ quiz, capstone, troubleshooting"],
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
      "options": ["No — just one of the three", "No — the labs are optional", "Yes — all three, or equivalents", "Only the Kafka lab is required"],
      "correct": 2,
      "explanation": "Labs."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Why should you know this?",
      "question": "Why is the capstone valuable beyond the course?",
      "options": ["It only counts toward the final marks", "It replaces the labs for experienced learners", "It has little value once the course ends", "It's a design you can explain in interviews"],
      "correct": 3,
      "explanation": "Portfolio."
    },
    {
      "topic": "capstone-enterprise-order-processing",
      "section": "Part A: design the solution",
      "question": "Which choice makes the capstone design resilient to the payment service being down?",
      "options": ["A direct synchronous call to payment", "A persistent queue or topic in between", "Holding orders in memory until it returns", "Turning off retries so it fails fast"],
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
    },

    // 2026-12-12: replacement set.
    {"topic":"messaging-operations-and-troubleshooting","section":"Common messaging issues","question":"A ticket says \"orders stopped being processed around 8 am\". Which issue and first line of investigation does this readout point to?","options":["Messages not arriving: check routing and the destination","Poison message: check the payload and the application errors","Queue depth increasing: check consumer availability and rate","Channel stopped: check the channel status and its logs"],"correct":2,"explanation":"Puts keep arriving at about 80 a minute while gets dropped to 0 after the consumer stopped at 08:02, so messages are accumulating. The lesson's first line for rising depth is consumer availability and processing rate; the DLQ is empty and the channel is running.","code":"Queue manager QM1, local queue ORDERS.IN\nTime    Depth   Puts/min  Gets/min\n07:45     110      80        82\n08:00     118      79        81\n08:15   1,320      81         0\n08:30   2,540      80         0\n09:00   4,950      82         0\nConsumer process order-svc: not running since 08:02\nDLQ depth: 0\nChannel QM1.TO.QM2: RUNNING"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Common messaging issues","question":"What is partition 1's consumer lag now, and what does the lesson tell you to investigate?","options":["5,780 and rising: consumer throughput and partition assignment","5,780 and falling: the producer rate and the topic's retention","2,100 and steady: broker availability for that partition","5,795 in total: under-replicated partitions on the brokers"],"correct":0,"explanation":"Lag is latest minus committed: 14,980 - 9,200 = 5,780, up from 2,100, so consumer-2 is falling behind. For consumer lag the lesson says to investigate consumer throughput and partition assignment; the brokers and replication are healthy.","code":"Group order-processors on topic orders (3 partitions)\nPartition  Latest offset  Committed offset  Owner\n0          15,200         15,190            consumer-1\n1          14,980          9,200            consumer-2\n2          15,110         15,105            consumer-3\nLag on partition 1 ten minutes earlier: 2,100\nBrokers online: 3 of 3\nUnder-replicated partitions: 0"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Common messaging issues","question":"The customer was charged twice for ORD7310. Which issue is this, and where does the lesson point you?","options":["Poison message: the payload and the application errors","Duplicate message: the retry and acknowledgement logic","Serialization error: the message schema and its format","Messages not arriving: routing and the connectivity"],"correct":1,"explanation":"The same messageId was processed twice because no acknowledgement reached the broker before its timeout, so it redelivered. Duplicates point to retry and acknowledgement logic; an idempotency check on messageId or orderId would have skipped the repeat.","code":"10:02:11 order-svc  received messageId=MSG20417 orderId=ORD7310\n10:02:11 order-svc  charging card for ORD7310 amount=89.90\n10:02:14 order-svc  charge OK\n10:02:44 broker     acknowledgement timeout for MSG20417, redelivering\n10:02:45 order-svc  received messageId=MSG20417 orderId=ORD7310\n10:02:45 order-svc  charging card for ORD7310 amount=89.90\n10:02:48 order-svc  charge OK\n10:02:48 order-svc  ack sent for MSG20417"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Common messaging issues","question":"What is the root cause here, and what would more retries achieve?","options":["A consumer outage; more retries keep it waiting until a restart","A broker fault that corrupts payloads; more retries will clear it soon","A duplicate message; more retries would only process the order twice","A serialization error (XML sent, JSON expected); retries change nothing"],"correct":3,"explanation":"The consumer expects JSON but the payload is XML, so it cannot be interpreted: a serialization error, investigated through the schema and format. The same bytes fail every time, which is why the limited retries ended in the dead-letter queue; the next message processes fine, so the consumer is up.","code":"14:20:01 inventory-svc  received messageId=MSG30112\n14:20:01 inventory-svc  ERROR cannot parse payload as JSON\n14:20:01 inventory-svc  payload starts: <order><id>ORD5001</id>\n14:20:02 inventory-svc  retry 1 of 3 for MSG30112, same error\n14:20:04 inventory-svc  retry 2 of 3 for MSG30112, same error\n14:20:08 inventory-svc  retry 3 of 3 for MSG30112, same error\n14:20:08 inventory-svc  MSG30112 moved to DLQ\n14:20:09 inventory-svc  received messageId=MSG30113, processed OK"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Common messaging issues","question":"Settlement says nothing has arrived since 11:05. Where are the 3,412 messages, and what is the first check?","options":["Lost on the network: check the TLS certificates first","On SETTLE.REMOTE on QM1: check its permissions first","On QM2's dead-letter queue: check the reason code first","On QM2.XMITQ on QM1: check the channel and its logs"],"correct":3,"explanation":"A remote queue definition stores nothing; messages for QM2 wait on the transmission queue until the sender channel moves them. The channel stopped at 11:05, so the lesson's check for \"channel stopped\" is channel status and logs, together with the transmission queue.","code":"QM1 (sending side)\n  Remote queue definition  SETTLE.REMOTE, points to SETTLE.IN on QM2\n  Transmission queue       QM2.XMITQ      depth 3,412 (rising)\n  Sender channel           QM1.TO.QM2     STOPPED since 11:05\nQM2 (receiving side)\n  Local queue              SETTLE.IN      depth 0\n  Listener                 running\npayments-api log: 3,412 puts to SETTLE.REMOTE, all completed OK"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Common messaging issues","question":"Which cause and fix fit this MSMQ incident best?","options":["The queue path is wrong; correct the sender's queue path","MSMQ isn't installed; install the feature and add the queue","The account lacks rights; grant it access to the queue","The consumer is down; restart the invoice-processing app"],"correct":2,"explanation":"Access denied means insufficient authorization, so the lesson says to check user permissions and queue access. The path is correct, the service runs and the queue exists; what changed at 08:55 is the account, which has not been given rights on the queue.","code":"Server WINAPP02, MSMQ service: Running\nQueue .\\Private$\\InvoiceQueue, messages: 0\ninvoice-sender log\n  09:14:02 send to .\\Private$\\InvoiceQueue failed: Access denied\n  09:14:07 send to .\\Private$\\InvoiceQueue failed: Access denied\nChange log 08:55: invoice-sender's service account switched\n  from svc-invoice-old to svc-invoice\nQueue path check: correct, and the queue exists"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Retry mechanisms","question":"Which policy follows every step of the lesson's recommended retry pattern?","options":["Policy G","Policy B","Policy F","Policy D"],"correct":1,"explanation":"The pattern is: short first delay, growing delays, a retry limit, permanently failing messages to a dead-letter destination, and an alert for support. G skips the alert, F never grows the delay, D loops back to the main queue, and A, C and E break other steps.","code":"Retry policies proposed for payment-consumer\nPolicy A  retry every 5 s, no limit, log each failure\nPolicy B  wait 1 s, 2 s, 4 s, 8 s; then DLQ and alert\nPolicy C  wait 30 s, 20 s, 10 s, 5 s; then discard the message\nPolicy D  wait 2 s, 4 s, 8 s, 16 s; then put it back on the main queue\nPolicy E  no retries; DLQ on the first failure\nPolicy F  wait 1 s, 1 s, 1 s, 1 s, 1 s; then DLQ, no alert\nPolicy G  wait 1 s, 2 s, 4 s, 8 s; then DLQ, no alert"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Retry mechanisms","question":"What does this print?","options":["500 1000 2000 4000 DLQ+alert","500 1000 2000 4000 8000 DLQ+alert","1000 2000 4000 8000 DLQ+alert","500 500 500 500 DLQ+alert"],"correct":0,"explanation":"The loop runs 4 times (retries 1 to 4), pushing the delay before doubling it: 500, 1000, 2000, 4000. The doubled 8000 is computed but never pushed, then the plan ends with the dead-letter step and alert, as the lesson's pattern recommends.","code":"const policy = { firstDelayMs: 500, factor: 2, maxRetries: 4 };\nfunction plan(policy) {\n  const steps = [];\n  let delay = policy.firstDelayMs;\n  for (let retry = 1; retry <= policy.maxRetries; retry++) {\n    steps.push(delay);\n    delay = delay * policy.factor;\n  }\n  steps.push(\"DLQ+alert\");\n  return steps.join(\" \");\n}\nconsole.log(plan(policy));"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Retry mechanisms","question":"Following this policy, which attempt is the first to succeed?","options":["Retry 5, at t = 31 s","Retry 4, at t = 15 s","Retry 3, at t = 7 s","None: it is dead-lettered"],"correct":0,"explanation":"Delays are 1, 2, 4, 8 and 16 s, so retries run at t = 1, 3, 7, 15 and 31 s. Retries up to t = 15 s hit the outage; retry 5 at 31 s is after the database returned at 20 s and is still within the limit, so the temporary failure is handled without losing the message.","code":"Retry policy: first retry 1 s after the failure, double the delay each time,\nat most 5 retries, then DLQ and alert.\nMessage M-881: first attempt at t = 0 s fails, database unavailable.\nThe database is back at t = 20 s and stays up.\nRetry 1 at t = 1 s\nRetry 2 at t = 3 s\nRetry 3 at t = ? s\nRetry 4 at t = ? s\nRetry 5 at t = ? s"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Retry mechanisms","question":"Which change from the lesson's retry pattern would have prevented this?","options":["Add more retry threads so attempts on MSG4410 run in parallel","Shorten the delay to 1 s so the retries get through sooner","Cap the retries, then move the message to a dead-letter queue","Turn off persistence so the failing message is dropped"],"correct":2,"explanation":"Unlimited retries created a processing loop for a message that can never succeed, blocking everything behind it for three hours. The pattern limits the retries, moves permanently failing messages to a dead-letter destination and alerts support; faster or parallel retries only fail faster.","code":"11:00:00 attempt 1     MSG4410 failed: customerId CUST-??? not found\n11:00:05 attempt 2     MSG4410 failed: customerId CUST-??? not found\n11:00:10 attempt 3     MSG4410 failed: customerId CUST-??? not found\n(the same line repeats every 5 seconds)\n13:59:55 attempt 2160  MSG4410 failed: customerId CUST-??? not found\nQueue ORDERS.IN depth: 6,480 and rising, all waiting behind MSG4410\nRetry settings: delay 5 s, maxRetries unlimited\nConsumer: a single instance that processes in order"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Retry mechanisms","question":"What does this print?","options":["ok after 3 | DLQ after 3","ok after 3 | DLQ after 4","ok after 3 | it loops forever","ok after 2 | DLQ after 4"],"correct":1,"explanation":"flaky fails on calls 1 and 2 and succeeds on call 3, so A is ok after 3 attempts. broken always fails; the loop stops only when attempts (1 first try + 3 retries = 4) exceeds maxRetries, so B is dead-lettered after 4 attempts instead of looping forever.","code":"function processWithRetry(msg, handler, maxRetries) {\n  let attempts = 0;\n  while (true) {\n    attempts++;\n    try { handler(msg); return `ok after ${attempts}`; }\n    catch (e) { if (attempts > maxRetries) return `DLQ after ${attempts}`; }\n  }\n}\nlet calls = 0;\nconst flaky = () => { calls++; if (calls < 3) throw Error(\"db down\"); };\nconst broken = () => { throw Error(\"bad payload\"); };\nconst a = processWithRetry(\"A\", flaky, 3);\nconst b = processWithRetry(\"B\", broken, 3);\nconsole.log(a, \"|\", b);"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Dead-letter queues","question":"Steps 1 and 2 of the lesson's dead-letter procedure are done. What is the correct finding for step 3, and the action?","options":["Nothing more to find; replay it now that the reason is recorded","Define PAYMENT.INBOUND on QM1 and move the message straight there","Discard it at once, because a payment can never be safely replayed","payments-api targets PAYMENT.INBOUND, not PAYMENTS.INBOUND; fix it"],"correct":3,"explanation":"Step 3 is working out why delivery failed: the destination name is missing an S, so the queue does not exist. Step 4 corrects that underlying issue in payments-api; only then do you decide whether to reprocess the message to the real queue, and record it. A new PAYMENT.INBOUND would have no consumer.","code":"DLQ on QM1: 1 message\n  Original destination   PAYMENT.INBOUND\n  Reason                 unknown object name (queue does not exist)\n  Put by                 payments-api on QM2 at 16:42:09\n  Arrived via            channel QM2.TO.QM1\n  Payload                {\"orderId\":\"ORD5120\",\"amount\":75.00}\nQueues defined on QM1\n  PAYMENTS.INBOUND   depth 0\n  PAYMENTS.REPLY     depth 2"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Dead-letter queues","question":"Which part of the lesson's dead-letter procedure did the engineer skip?","options":["Identifying the messages and reviewing their reason code","Replaying in smaller batches to reduce the consumer's load","Waiting longer between replays so the consumer can recover","Working out why and correcting the cause before any replay"],"correct":3,"explanation":"The messages were identified and the reason reviewed, but nobody worked out why the currency code was wrong or corrected it (steps 3 and 4), so every replay failed the same way. Reprocessing only makes sense once the underlying issue is fixed, and the resolution should be recorded properly.","code":"Incident INC-2291, payments DLQ\n09:10  312 messages found on the DLQ\n09:12  Reason on all 312: consumer rejected, invalid currency code \"US\"\n09:15  Engineer replays all 312 to PAYMENTS.IN\n09:16  312 messages back on the DLQ, same reason\n09:30  Engineer replays all 312 again\n09:31  312 messages back on the DLQ, same reason\n09:40  Ticket closed: \"replayed twice\""},
    {"topic":"messaging-operations-and-troubleshooting","section":"Dead-letter queues","question":"The gateway outage is fixed. At step 5, what should the engineer decide about this DLQ message?","options":["Replay it: the gateway is fixed, so it will now succeed","Replay it twice so that at least one copy is sure to succeed","Discard it: replaying would charge the customer a second time","Leave it on the DLQ; recording the resolution is optional"],"correct":2,"explanation":"Step 5 is deciding whether to safely reprocess or discard. The customer already paid through a second request and the order shipped, so replaying would cause a duplicate charge; discard it and record the resolution (step 6, which is not optional).","code":"DLQ message: PAYMENT_REQUEST  orderId=ORD8841  amount=420.00\nReason: payment gateway timeout at 02:13\nCause found: gateway outage 02:10-02:40, now fixed\nOrder history for ORD8841\n  02:13  payment request moved to the DLQ\n  02:55  customer retried checkout and paid 420.00 (second request)\n  03:05  order ORD8841 dispatched\nEngineer's plan: replay the DLQ message to PAYMENTS.IN"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Dead-letter queues","question":"What underlying issue must be corrected before the 640 dead-lettered messages are replayed?","options":["STOCK.IN is full with no reader; restore its consumer first","The channel from QM1 is stopped; restart it, then replay","The payload is invalid JSON; fix the format, then replay","The DLQ itself is full; raise its capacity, then replay"],"correct":0,"explanation":"The dead-letter header says why: the destination STOCK.IN was full, and nothing is reading it. Replaying now would only hit the full queue again; restore the consumer so the depth drains, then reprocess. The channel clearly delivered (the messages arrived on QM2) and the payload is valid.","code":"Browse of QM2's DLQ, message 1 of 640\n  DLQ header\n    Reason        queue full\n    Destination   STOCK.IN on QM2\n    Arrived via   channel QM1.TO.QM2 from QM1\n    Put time      07:41:12\n  Payload         {\"orderId\":\"ORD6120\",\"sku\":\"A-77\",\"qty\":2}\nQueue STOCK.IN on QM2: depth 50,000 (its capacity), 0 processes reading"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Monitoring messaging systems","question":"Which conclusion fits this MSMQ dashboard?","options":["MSMQ is down, so the messages cannot be stored at all","The messages are stored, but the consumer is not running","The queue path is wrong, so the sending app is failing","MSMQ is dead-lettering the messages before delivery"],"correct":1,"explanation":"The service is running and the count and message age keep growing while sends succeed, with no dead-letter activity. MSMQ is storing the messages; the receiving application is not running, which is the lesson's usual cause of \"message not received\".","code":"Server WINORD01, MSMQ dashboard at 15:00\nService MSMQ                        Running\n.\\Private$\\OrderQueue  count        1,846\n.\\Private$\\OrderQueue  oldest       2 h 41 min\nDLQ      count        0\nJournal activity                    normal\nOrderProcessor.exe (consumer)       not in the process list\nSending app log                     sends succeeding"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Monitoring messaging systems","question":"Measured against the lesson's Kafka metrics, which panel is this dashboard still missing?","options":["Uncommitted messages","Message age per queue","Channel status per link","Under-replicated partitions"],"correct":3,"explanation":"The lesson's Kafka list is consumer lag, broker availability, partition health, under-replicated partitions and throughput; only under-replicated partitions is missing. Uncommitted messages and channel status are IBM MQ metrics, and message age is an MSMQ one.","code":"Kafka dashboard \"orders-platform\", panels\n1. Events in per second (throughput)\n2. Brokers online\n3. Consumer lag per group and partition\n4. Partition health (offline partitions)\n5. Disk use per broker\n6. Request latency per broker\n7. Network bytes out\n8. Producer error rate"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Monitoring messaging systems","question":"Which two panels of this IBM MQ dashboard come from another technology's metric list in the lesson?","options":["Panels 4 and 6, which are Kafka metrics","Panels 3 and 5, which are MSMQ metrics","Panels 2 and 7, which are Kafka metrics","Panels 1 and 8, which are MSMQ metrics"],"correct":0,"explanation":"IBM MQ's list is queue depth, channel status, connection failures and uncommitted messages. Consumer lag and under-replicated partitions belong to Kafka, which has partitions; IBM MQ queues do not.","code":"Proposed IBM MQ dashboard for QM_PAY\nPanel 1  Queue depth: PAY.IN, PAY.OUT and the DLQ\nPanel 2  Channel status: QM_PAY.TO.QM_SETTLE\nPanel 3  Connection failures per minute\nPanel 4  Consumer lag per partition\nPanel 5  Uncommitted messages\nPanel 6  Under-replicated partitions\nPanel 7  Listener state\nPanel 8  Queue-full events"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Practical lab: troubleshooting","question":"In this run of the lab, what explains the 10:51 errors, and what has happened to the first 5,000 messages?","options":["At capacity the oldest are deleted; the first 5,000 are gone","Puts fail once the queue is full; the stored 5,000 still wait","Capacity doubles automatically; all the puts still succeed","Puts are held in the order app's memory until depth drops"],"correct":1,"explanation":"The lab model answer says that at capacity new puts fail with a queue-full error (or are redirected, depending on configuration). The persistent messages already on the queue stay there, waiting for the service to come back.","code":"Lab: order-processing service stopped at 10:00; the order app keeps sending\nQueue ORDER.QUEUE, persistent messages, capacity 5,000 messages\n10:00  depth 0\n10:20  depth 2,000\n10:40  depth 4,000\n10:50  depth 5,000\n10:51  order app: put failed, queue full\n10:52  order app: put failed, queue full"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Lab model answer","question":"The consumer was restarted at 11:00. At this rate, when will the backlog be cleared, and what shows processing has resumed?","options":["About 11:16; the depth falling as confirmations rise","About 11:31; the service restart itself is the proof","About 11:31; the depth falling as confirmations rise","About 11:47; producer sends succeeding again is proof"],"correct":2,"explanation":"The queue drains 160 a minute, so 2,600 more messages take about 16 minutes after 11:15, roughly 11:31. The lab model answer's evidence of recovery is falling depth and messages actually being processed, here the confirmations in the database, not just a running service.","code":"order-processing service restarted at 11:00\nTime   Depth   Gets/min  Orders confirmed (DB)\n11:00  5,000      0          0\n11:05  4,200    160        800\n11:10  3,400    160      1,600\n11:15  2,600    160      2,400\nOrder app puts/min: 0 (it stopped sending at capacity)\nDLQ depth: 0    Consumer errors: none"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Why should you know this?","question":"The product owner says \"send errors are 0, so messaging is fine\". Which reply matches the lesson?","options":["Sends worked, but 36,308 messages have waited since 06:12","Agreed: zero send errors prove the emails were delivered","The queue lost 36,308 messages, so they must be resent","The email service is fine; the depth is order-app's backlog"],"correct":0,"explanation":"48,210 sent minus 11,902 processed leaves exactly the 36,308 on the queue: nothing was lost, it simply hasn't been processed since 06:12. As the lesson says, a successful send does not mean the receiving application processed it; failures are often silent.","code":"order-app metrics, last 24 h\n  sends attempted        48,210\n  sends succeeded        48,210\n  send errors                 0\nconfirmation-email service\n  emails sent            11,902\n  last email sent        06:12 (it is now 18:40)\nORDERS.CONFIRM queue depth   36,308"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Common messaging issues","question":"Which ticket is paired with the wrong first investigation?","options":["T3, since duplicates call for routing and connectivity checks","T7, since a repeat failure calls for channel status checks","T2, since an unknown format calls for permission checks","T5, since lag calls for consumer throughput and assignment"],"correct":3,"explanation":"Every other row matches the lesson's table. Consumer lag means Kafka consumers are behind producers, so you investigate consumer throughput and partition assignment; routing and connectivity are for messages not arriving.","code":"Ticket  Symptom                              Investigate first\nT1      Queue depth climbing since 07:00     consumer availability and rate\nT2      Payload rejected: unknown format     message schema and format\nT3      Same order shipped twice             retry and acknowledgement logic\nT4      IBM MQ remote link interrupted       channel status and logs\nT5      Kafka lag rising on 2 partitions     routing and connectivity\nT6      Not authorised to put to PAY.IN      user permissions and queue access\nT7      One order fails on every retry       payload and application errors"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Common messaging issues","question":"During the sale, why did doubling the consumers not reduce the lag?","options":["The 4 extra consumers have no offsets yet; reset the group to the start","Only 4 partitions, so only 4 consumers work; add partitions or speed each up","Lag this high is a broker fault; restart the brokers to rebalance","Each consumer needs its own group; give every one a separate group"],"correct":1,"explanation":"A consumer group cannot actively use more consumers than the topic has partitions; consumers 5 to 8 sit idle. Raise throughput per consumer, or add partitions (which can increase parallelism but may affect ordering and key distribution). Separate groups would each read every event, multiplying the work.","code":"Sale day, topic orders: 4 partitions\nGroup order-processors, lag before and after scaling\nTime   Consumers  Total lag\n12:00      4       18,000\n12:10      8       21,500\n12:20      8       25,000\nConsumers 5-8: running, no partitions assigned\nBrokers online 3 of 3; partition health OK"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Common messaging issues","question":"The billing consumer restarts and resumes from its committed offset. Which orders get billed a second time?","options":["None, because committed offsets prevent all repeats","Only order 2204, the last one it processed","Orders 2202, 2203 and 2204","Orders 2201 to 2204, from the start of the partition"],"correct":2,"explanation":"It resumes from offset 41, so records 41, 42 and 43 (orders 2202, 2203, 2204) are processed again: duplicate messages. The lesson says to investigate retry and acknowledgement (here, offset commit) logic; an idempotency check on orderId would stop the double billing.","code":"Partition 0 of topic orders, consumer group billing\nOffset 40 -> Order 2201\nOffset 41 -> Order 2202\nOffset 42 -> Order 2203\nOffset 43 -> Order 2204\nCommitted offset before the crash: 41 (the next record to read)\nThe consumer had processed offsets 41, 42 and 43, then crashed\nbefore committing again. Billing has no idempotency check."},
    {"topic":"messaging-operations-and-troubleshooting","section":"Common messaging issues","question":"The warehouse has received no orders since 13:00. Which issue is this, and what fixes it?","options":["Rising depth: the warehouse consumer is too slow to keep up","Poison messages: one payload fails again and again","Access denied: the warehouse account cannot read the queue","Not arriving: a wrong destination; fix it, then handle the DLQ"],"correct":3,"explanation":"Messages never reached the warehouse queue: a delivery failure, investigated through routing, connectivity and the destination. The 12:58 change misspelt the queue name, so the messages went to the dead-letter queue; correct the destination, then work through the 1,204 DLQ messages with the lesson's six steps.","code":"Ticket: \"warehouse has received no orders since 13:00\"\norder-app log, 13:00-14:00: 1,204 sends, all accepted\norder-app config changed at 12:58\n  destination before: WAREHOUSE.ORDERS\n  destination after:  WAREHOUSE.ORDER\nWAREHOUSE.ORDERS: depth 0, warehouse consumer connected and idle\nDLQ: 1,204 messages, reason destination not found\nConsumer errors: none"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Why should you know this?","question":"Which description and remedy fit this incident?","options":["A duplicate-message problem; fix the acknowledgement logic","A consumer-lag problem; add partitions to the topic","A poison message blocking the queue; limit retries, add a DLQ","A serialization error that clears after enough retries"],"correct":2,"explanation":"INV-77 fails on every attempt, so it is a poison message, and with no limit it blocks the 9,400 valid invoices behind it. The lesson's use case: a retry limit plus a dead-letter queue stops one bad message blocking everything behind it.","code":"Queue INVOICES.IN, one consumer, strict in-order processing\n08:00  message INV-77 fails: field \"total\" missing\n08:00  INV-77 goes back on the queue and is retried at once\n08:01  INV-77 fails again (attempt 61)\n(the same failure repeats every second)\n10:00  INV-77 fails again (attempt about 7,200)\nDepth behind INV-77: 9,400 valid invoices waiting\nRetry limit: none    DLQ: not configured"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Monitoring messaging systems","question":"Which reading of these Kafka metrics is right?","options":["Copies on broker-3 are missing, but every partition is still served","Events are being lost, because one of the brokers is offline","Consumers are falling behind and need more partitions added","Nothing is wrong: under-replicated partitions are normal"],"correct":0,"explanation":"Replication keeps copies of partitions on other brokers for resilience. With broker-3 down, 18 partitions lack a full set of copies (under-replicated), yet none is offline and throughput and lag are normal, so data is still served; the risk is reduced resilience until broker-3 returns.","code":"Kafka cluster orders-prod at 10:15\nBrokers online                2 of 3 (broker-3 down since 10:02)\nUnder-replicated partitions   18\nOffline partitions            0\nProducer throughput           normal\nConsumer lag (all groups)     normal\nTopic orders                  replication factor 3\nTopic payments                replication factor 3"},
    {"topic":"messaging-operations-and-troubleshooting","section":"Monitoring messaging systems","question":"Three systems each have a stalled consumer. Which metric would show the build-up in each, per the lesson's monitoring list?","options":["IBM MQ: consumer lag; MSMQ: under-replicated partitions; Kafka: queue depth","IBM MQ: queue depth; MSMQ: message count and age; Kafka: consumer lag","IBM MQ: channel status; MSMQ: service status; Kafka: broker availability","IBM MQ: uncommitted messages; MSMQ: journal activity; Kafka: throughput"],"correct":1,"explanation":"Queue depth (IBM MQ), queue message count and message age (MSMQ) and consumer lag (Kafka) are the metrics that grow when a consumer stops. Channel, service and broker status show the plumbing is up, which it is when only the consumer has stalled."},
    {"topic":"messaging-operations-and-troubleshooting","section":"Monitoring messaging systems","question":"A team monitors only queue depth on its IBM MQ queue managers. Remote messages stop reaching QM2 while QM1's application queues look normal. Which lesson metric would have caught it?","options":["Consumer lag on the receiving group","Channel status between the managers","Message age on the private queues","Under-replicated partitions on QM2"],"correct":1,"explanation":"Messages to another queue manager travel through the transmission queue and a channel; a stopped channel interrupts them while the application queues look fine. The lesson lists channel status among IBM MQ's key metrics, next to queue depth, connection failures and uncommitted messages."},
    {"topic":"messaging-operations-and-troubleshooting","section":"Retry mechanisms","question":"Which statement about retries is false?","options":["Retries let temporary failures be handled without losing messages","The first retry should come after a short delay, not immediately","Unlimited retries are safe as long as each retry is delayed a little","Messages that keep failing should move to a dead-letter destination"],"correct":2,"explanation":"The lesson warns that unlimited retries can create processing loops, however long the delay; the pattern caps the retries and then dead-letters the message. The other three statements are steps or purposes from the lesson."},
    {"topic":"messaging-operations-and-troubleshooting","section":"Retry mechanisms","question":"A payment message is dead-lettered at 3 am after its final retry. What else does the recommended pattern require at that point?","options":["Alert support staff, because someone now needs to step in","Put it straight back on the main queue for another round of retries","Delete it from the DLQ once the morning batch has finished","Double the retry limit, so that tomorrow's copy can succeed"],"correct":0,"explanation":"Step 5 of the pattern is to alert support staff when someone needs to step in; a dead-lettered payment will not fix itself. Sending it back round the retry loop would recreate the loop the limit was meant to stop."},
    {"topic":"messaging-operations-and-troubleshooting","section":"Dead-letter queues","question":"Why does the course route undeliverable messages to a dead-letter queue instead of simply discarding them?","options":["The dead-letter queue delivers each message straight to the consumer","A dead-letter queue retries each message automatically until it works","Discarding is not possible in IBM MQ, MSMQ or Kafka at all","They are kept for investigation, a fix and a reprocess-or-discard choice"],"correct":3,"explanation":"A dead-letter queue stores messages that cannot be delivered or processed normally, so support can identify them, review the reason, fix the cause and then decide to reprocess or discard. It does not retry or deliver anything on its own."},
    {"topic":"messaging-operations-and-troubleshooting","section":"Dead-letter queues","question":"Which statement about a message found on a dead-letter queue is false?","options":["Its reason code helps explain why delivery failed","Being on the DLQ means it was processed and can be deleted","It should be reprocessed only after the cause is fixed","The resolution should be recorded once it is handled"],"correct":1,"explanation":"A DLQ holds messages that could not be delivered or processed through the normal route, so they have not been processed. The lesson's steps are to identify it, review the reason code, work out why, fix the cause, decide to reprocess or discard, and record the resolution."},
    {"topic":"messaging-operations-and-troubleshooting","section":"Common messaging issues","question":"Which pairing of a common issue with the technology it is specific to is correct?","options":["Channel stopped with MSMQ; consumer lag with IBM MQ","Channel stopped with Kafka; consumer lag with MSMQ","Consumer lag with IBM MQ; channel stopped with MSMQ","Channel stopped with IBM MQ; consumer lag with Kafka"],"correct":3,"explanation":"The lesson's table defines consumer lag as Kafka consumers being behind producers, and a stopped channel as IBM MQ communication being interrupted. The other issues, such as rising depth, duplicates or poison messages, apply across technologies."},
    {"topic":"messaging-operations-and-troubleshooting","section":"Common messaging issues","question":"A consumer is configured for at-least-once delivery. Why should the team expect the \"duplicate messages\" issue, and what protects the business?","options":["Duplicates only arise under at-most-once; switching models removes them","Duplicates are always broker bugs; upgrading the broker prevents them","A message may arrive more than once; an idempotent consumer stops a repeat","A dead-letter queue catches every duplicate before it reaches the consumer"],"correct":2,"explanation":"At-least-once may deliver a message more than once, so duplicate processing is its main concern. An idempotent consumer, for example one that records each processed messageId or orderId and ignores repeats, gives the same result however many copies arrive."},
    {"topic":"messaging-operations-and-troubleshooting","section":"Practical lab: troubleshooting","question":"In a Kafka version of the lab, the order consumer stays down for 9 days while the orders topic has a 7-day retention time. What is the risk?","options":["Events older than 7 days may be removed before the consumer resumes","None: consumed or not, Kafka keeps every event until it is read","The consumer must start again at offset 0 and process all events twice","Producers are blocked once the retention period has been reached"],"correct":0,"explanation":"Kafka keeps events until retention removes them, and a consumer resumes from its committed offset only subject to retention. After 9 days, events older than 7 days may already have been deleted, so they would never be processed; consumer lag would have shown the build-up long before."},
    {"topic":"messaging-operations-and-troubleshooting","section":"Practical lab: troubleshooting","question":"In the lab, the broker restarts while the order-processing service is still down. Which messages are still waiting for it afterwards?","options":["Every message, because brokers always save everything to disk","None, because a restart clears every queue on the broker","Only messages the consumer had already partly processed","The persistent ones, kept according to their configuration"],"correct":3,"explanation":"Persistence lets messages survive certain system or application interruptions, according to persistence and retention configuration. The lab model answer relies on this: persistent messages wait on the queue until the service comes back."},
    {"topic":"messaging-operations-and-troubleshooting","section":"Lab model answer","question":"Which piece of evidence is NOT enough on its own to confirm processing has resumed after the outage?","options":["Queue depth (or consumer lag) falling steadily over time","The consumer service showing a status of Running again","Business records showing the waiting orders being completed","Messages being taken off the queue and processed successfully"],"correct":1,"explanation":"A service can be running yet stuck, failing or disconnected. The lab model answer confirms recovery from falling depth and messages actually being processed, which is the evidence that work is getting done."},
    {"topic":"messaging-operations-and-troubleshooting","section":"Common messaging issues","question":"A consumer reports \"access denied\" when it reads ORDERS.IN, yet the producer's puts to the same queue succeed. Where does the lesson tell you to look?","options":["At the consumer user's permissions and its queue access","At the payload schema, because the format may be unreadable","At the queue's routing, because the messages may not arrive","At the producer's retry logic, since it may resend messages"],"correct":0,"explanation":"Access denied means insufficient authorization, investigated through user permissions and queue access. Permissions are per user, so the producer's account can be allowed to put while the consumer's account lacks the right to get."},
    {"topic":"messaging-operations-and-troubleshooting","section":"Why should you know this?","question":"Which statement best captures why the lesson calls messaging failures \"often silent\"?","options":["Brokers suppress error messages to protect throughput","Consumers never log errors when a message cannot be processed","The producer sees success while messages pile up or fail elsewhere","Every failure is caught by the producer's own error handling"],"correct":2,"explanation":"The send succeeds, so the producer reports no problem, while messages build up on a queue or fail at the consumer. That is why the lesson stresses that a successful send does not mean the business application processed the message, and why depth, lag and DLQ monitoring matter."},
    {"topic":"messaging-operations-and-troubleshooting","section":"Why should you know this?","question":"Queue depth climbs all morning and nobody notices until customers complain at noon. Which practice from this module would have surfaced it earliest?","options":["Checking the producer's send-success count every hour","Adding retries to the producer so it resends each order","Raising the queue's capacity so it cannot fill as fast","Monitoring queue depth and consumer status with alerts"],"correct":3,"explanation":"The module's first use case is rising depth traced to a crashed consumer; watching queue depth (and the consumer) is how you catch it early. The producer's sends kept succeeding, so its own metrics stayed green."},
    {"topic":"messaging-operations-and-troubleshooting","section":"Common messaging issues","question":"What explains this lag pattern, and what is the first fix?","options":["inv-1 took over inv-3's partition and can't keep up; restore inv-3","inv-2 is too slow; give it partitions 0 and 1 as well","Partition 2 is unhealthy; move its leader to another broker","The producers are faulty; cut them to 125 events/s each"],"correct":0,"explanation":"With inv-3 gone its partition was reassigned to inv-1, which now gets about 400 events/s but handles 250, so lag grows on both of its partitions while inv-2 (250 handled, 200 arriving) keeps up. The lesson says lag means checking consumer throughput and partition assignment; bringing inv-3 back restores one partition per consumer.","code":"Group inventory on topic orders (3 partitions), 14:30\nConsumer   Assigned partitions    Events/s it handles\ninv-1      0 and 1                250\ninv-2      2                      250\ninv-3      none (stopped 14:02)   0\nProducers: about 200 events/s into each partition\nLag: partition 0 rising, partition 1 rising, partition 2 steady\ninv-1 log: no errors"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose IBM MQ","question":"Which technology does the lesson's guidance point to for these requirements?","options":["Kafka, because a flow of payments is event streaming","IBM MQ: transactional, cross-platform and already in place","MSMQ, because one of the platforms involved is Windows","Kafka, because only Kafka offers message persistence"],"correct":1,"explanation":"Reliable transactional messaging, multiple platforms and legacy systems communicating, and existing IBM MQ infrastructure are exactly the lesson's reasons to choose IBM MQ. Nothing calls for replay or high-volume streaming, and all three technologies support persistence.","code":"Integration requirements, payments programme at a bank\n1. Payment instructions move between a mainframe and Java services\n2. Each instruction is committed or rolled back as one unit of work\n3. Linux, Windows and mainframe platforms must talk to each other\n4. The bank already runs queue managers and channels for card payments\n5. Each instruction is handled by exactly one processing service\n6. Re-reading last month's instructions is not needed\n7. About 40 messages per second at peak\n8. The operations team is trained on MQSC"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose Kafka","question":"Which technology fits, and how should requirement 4 be met?","options":["Kafka, relying on its ordering across the whole multi-partition topic","Kafka, with one partition per team so each team sees ordered data","IBM MQ, with a pub/sub topic so every team gets its own copy","Kafka, keying events by user ID so a user's events share a partition"],"correct":3,"explanation":"High volume, real-time streaming, several independent consumers and replay are the lesson's Kafka reasons. Kafka orders only within a partition, and records with the same key normally land in the same partition, so keying by user ID keeps each user's events in order.","code":"Requirements, clickstream project\n1. 2 million page-view events per minute at peak\n2. Analytics, fraud, recommendations and marketing each read every event\n3. A machine-learning team joining next quarter must re-read 14 days\n4. Events for one user must be processed in the order they happened\n5. Teams deploy and scale their readers independently\n6. No mainframe or legacy Windows systems are involved\n7. Real-time dashboards update within seconds\n8. The data team already runs stream processing jobs"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose MSMQ","question":"What does the lesson's guidance suggest for this ticket?","options":["Move it to IBM MQ, because MSMQ cannot run transactional queues","Rebuild it on Kafka now so it can replay its dispatch messages","Keep supporting MSMQ for the remaining life of the existing app","Run Kafka beside MSMQ so that both carry every dispatch message"],"correct":2,"explanation":"The lesson treats MSMQ as a technology for supporting existing Windows applications, and its use case is a legacy app that only needs to keep running: you support it rather than rebuild it. MSMQ does have transactional queues, and nothing here needs replay.","code":"Ticket CHG-1187: \"Replace or keep MSMQ for the dispatch app?\"\nApp          DispatchManager (.NET Framework on Windows Server)\nQueue        .\\Private$\\DispatchQueue (private, transactional)\nReaders      one Windows service on the same server\nVolume       about 2,000 messages per day\nPlan         the app retires in 18 months when the ERP replaces it\nConstraint   no budget for rework; it must keep running until then\nHistory      no incidents since 2019; needs routine support only"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose MSMQ","question":"What is the right response from the review board, according to the lesson?","options":["Hold: MSMQ isn't an automatic choice; the open checks are needed","Approve: familiarity with MSMQ is the main selection criterion","Approve, provided the queues are public and in Active Directory","Reject outright: the lesson rules out MSMQ in every situation"],"correct":0,"explanation":"MSMQ should not be automatically recommended for new enterprise architectures; before choosing it for a new deployment you assess the Windows Server version, supported APIs, lifecycle requirements and migration strategy, exactly the unchecked boxes. The lesson does not forbid it, so an outright rejection goes too far.","code":"Architecture proposal AP-42: an order-routing service for a fresh platform\nProposed technology: MSMQ\nReason given: \"the team already knows MSMQ from the old system\"\nChecks attached to the proposal\n  [x] team skills\n  [x] estimated message volume\n  [ ] Windows Server version and its support\n  [ ] supported APIs for the chosen framework\n  [ ] lifecycle requirements\n  [ ] migration strategy"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"One row of this draft comparison slide is wrong. Which one?","options":["Topics","Persistence","Replay retained","Ordering"],"correct":3,"explanation":"Kafka guarantees ordering within a partition, not across a whole multi-partition topic. The other rows match the lesson's comparison: IBM MQ topics are pub/sub, MSMQ uses a different model for topics, replay is Kafka's and all three support persistence.","code":"Feature              IBM MQ             MSMQ               Kafka\nPrimary model        enterprise msg     Windows queuing    event streaming\nTraditional queues   yes                yes                not traditional\nTopics               yes (pub/sub)      different model    yes\nOrdering             depends on queue   depends on queue   across whole topic\nConsumer groups      not Kafka-style    not Kafka-style    yes\nReplay retained      not typical        not typical        yes\nPersistence          yes                yes                yes\nDistributed          yes                via MSMQ infra     yes"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"Which statement in these interview notes is wrong, and why?","options":["(b), because MSMQ topics work just like Kafka's topics","(e), because only Kafka has Kafka-style consumer groups","(g), because MSMQ cannot be distributed in any way","(f), because IBM MQ replays retained events by default"],"correct":1,"explanation":"The comparison lists Kafka-style consumer groups for Kafka only. Statements (b), (f) and (g) are correct as written: MSMQ uses a different model for topics, replay is not the typical MQ or MSMQ queue model, and MSMQ supports distribution through its own infrastructure.","code":"Interview notes, candidate's answer to \"compare the three\"\na) IBM MQ is enterprise messaging; it has queues and pub/sub topics\nb) MSMQ is Windows message queuing; topics are a different model there\nc) Kafka is event streaming; its topics are not traditional queues\nd) All three support producers, consumers and persistence\ne) Kafka-style consumer groups exist in Kafka and in IBM MQ\nf) Replaying retained events is normal in Kafka, not in MQ or MSMQ\ng) MSMQ distributes messages through its own MSMQ infrastructure\nh) IBM MQ and Kafka both support distributed architecture"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"Which step of this Kafka runbook belongs in an IBM MQ runbook instead?","options":["Step 3","Step 6","Step 4","Step 5"],"correct":2,"explanation":"Transmission queues and sender channels move messages between IBM MQ queue managers; Kafka has brokers, partitions, consumer groups and offsets instead. Every other step uses Kafka concepts from the lesson's monitoring and troubleshooting lists.","code":"Runbook: \"orders not processed\", Kafka platform\nStep 1  Check broker availability for the cluster\nStep 2  Check consumer lag for group order-processors\nStep 3  Check partition assignment for each consumer\nStep 4  Check the transmission queue and the sender channel status\nStep 5  Check for under-replicated partitions\nStep 6  Check the consumer's committed offset after any restart\nStep 7  Check the consumer logs for serialization errors"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"Which technology is this handover about, and which lesson metric does its last line use?","options":["MSMQ, using the message age metric","IBM MQ, using uncommitted messages","Kafka, using the consumer lag metric","MSMQ, using the channel status metric"],"correct":0,"explanation":"Private$ paths, Get-MsmqQueue, Active Directory and journal activity are MSMQ. Its monitoring list is queue message count, message age, service status, and journal and dead-letter activity; \"oldest message older than 30 minutes\" is message age. Channel status is an IBM MQ metric.","code":"Handover note, night shift\nThe count on .\\Private$\\PayQueue reached 4,000.\nThe Windows service PayReader had stopped; restarted at 02:10.\nRunning Get-MsmqQueue shows the count falling since the restart.\nJournal and DLQ activity are normal.\nThe queue is private, so it is not registered in Active Directory.\nPayReader logs: no errors since the restart.\nEscalate if the oldest message is older than 30 minutes."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose Kafka","question":"Which requirement is the strongest reason to also consider Kafka for this insurer?","options":["R5: replay of retained events, which isn't MQ's typical model","R6: persistence, which only Kafka offers among the three","R7: ordering, which only Kafka guarantees within a partition","R2: units of work, which IBM MQ cannot provide at all"],"correct":0,"explanation":"Replaying retained events is a Kafka strength and not the typical IBM MQ or MSMQ queue model. All three support persistence, MQ ordering depends on the queue, and reliable transactional messaging is a reason to choose IBM MQ, which most of this list (R1 to R3) points to.","code":"Requirements for the insurer's claims integration\nR1  Claims move between the mainframe and a Java claims system\nR2  Each claim is committed or rolled back as one unit of work\nR3  The insurer already runs IBM MQ for policy updates\nR4  Each claim is handled by one claims-processing service\nR5  The audit team must re-read the past 30 days of claim events on demand\nR6  Messages must survive a restart of the claims system\nR7  Claims for one policy must keep their order\nR8  About 5,000 claims per day"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose Kafka","question":"Which two claims in this design note are wrong?","options":["Claims 1 and 6","Claims 2 and 7","Claims 3 and 8","Claims 4 and 5"],"correct":1,"explanation":"Kafka guarantees ordering within a partition only, and a consumer group cannot actively use more consumers than there are partitions, so extra consumers sit idle. The other claims match the Kafka lessons and the reasons to choose Kafka.","code":"Design note DN-7: \"Why we chose Kafka for the events platform\"\n1. Kafka keeps events after they are consumed, so we can replay them\n2. Kafka orders every event across the whole topic\n3. Several teams can read the same events using separate groups\n4. Kafka handles large volumes of events\n5. Kafka is distributed and supports stream processing\n6. Events stay until retention removes them\n7. Adding consumers beyond the partition count adds throughput\n8. Consumers resume from their committed offset after a restart"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"Which fix gives per-account ordering, as the course describes it?","options":["Add consumers to the ledger group so it processes faster","Add partitions so each event type gets its own partition","Key each event by account ID so they share one partition","Read with --from-beginning so the consumer sees all events"],"correct":2,"explanation":"Kafka orders only within a partition; the three events sat in three partitions read by different consumers, so their order was lost. Records with the same key normally go to the same partition, so keying by account ID keeps each account's events in sequence.","code":"Topic account-events: 6 partitions, default keyed partitioning\nThe producer sends these for account A-17, in this order\n  ACCOUNT_OPENED    no key   landed on partition 4\n  DEPOSIT 500       no key   landed on partition 1\n  WITHDRAW 200      no key   landed on partition 3\nConsumer group ledger: 6 consumers, one per partition\nObserved: WITHDRAW 200 processed before DEPOSIT 500 for A-17\nThe balance check rejected the withdrawal: insufficient funds"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose MSMQ","question":"Which choice on this review list conflicts with the lesson's guidance?","options":["A, since existing MSMQ apps should be rebuilt on Kafka","E, since existing infrastructure doesn't count as a reason","G, since Windows-oriented queuing is a reason for IBM MQ","D, since MSMQ isn't an automatic choice for new architectures"],"correct":3,"explanation":"The lesson treats MSMQ as a technology for legacy and existing-system support and says not to recommend it automatically for new enterprise architectures; habit is no substitute for assessing the Windows Server version, APIs, lifecycle and migration. The other rows follow the \"when to choose\" lists.","code":"Technology choices awaiting sign-off\nA  Keep a .NET Framework app's existing private queues         MSMQ\nB  Transactional mainframe-to-Java payments at a bank          IBM MQ\nC  Five teams each replay the same high-volume event stream    Kafka\nD  A greenfield cloud microservices platform, picked by habit  MSMQ\nE  Firm already has an IBM MQ estate; adding one integration   IBM MQ\nF  Real-time event streaming with stream processing            Kafka\nG  Windows-oriented queuing for an existing system             MSMQ\nH  Several independent apps consume the same order events      Kafka"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"On Tuesday, what does the fraud group get from Kafka, and what would a late reader of the MQ queue find?","options":["Kafka: 1001 to 1004; MQ queue: replayed from the journal","Kafka: only 1004; MQ queue: 1001 to 1003 are still there","Kafka: nothing, analytics used them up; MQ queue: empty","Kafka: 1001 to 1004; MQ queue: 1001 to 1003 are gone"],"correct":3,"explanation":"Consuming does not remove events from a Kafka topic, and a new group reads the retained events independently with its own progress, so fraud gets all four. On a traditional queue a received message is gone, and replay is not the typical queue model.","code":"Kafka, topic orders (retention 7 days)\n  Monday   events 1001, 1002 and 1003 published\n  Monday   group analytics reads all three and commits its offsets\n  Tuesday  event 1004 published\n  Tuesday  group fraud subscribes for the first time, reading\n           from the beginning of the retained events\nIBM MQ, local queue ORDERS.Q\n  Monday   messages 1001, 1002 and 1003 put; analytics gets all three"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"Which statement about this hour's reads is right?","options":["inventory's consumer reads all 900; each payments consumer about 300","inventory's consumer reads 300, sharing the topic with other groups","each of the six consumers reads 150, as the groups split the topic","analytics' two consumers each read all 900, 1,800 reads in total"],"correct":0,"explanation":"Every group processes all the topic's events independently, and within a group the partitions are shared out. inventory's single consumer takes all 3 partitions (900); payments has one partition per consumer (300 each); analytics splits 600 and 300 between its two.","code":"Topic orders, 3 partitions, 900 events this hour\n  Partition 0: 300 events\n  Partition 1: 300 events\n  Partition 2: 300 events\nGroup payments    3 consumers\nGroup inventory   1 consumer\nGroup analytics   2 consumers\nEach group keeps its own committed offsets"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Official references","question":"Which entry on this wiki page is not one of the lesson's official references?","options":["Entry 2","Entry 6","Entry 4","Entry 5"],"correct":1,"explanation":"The lesson points to the vendors' own documentation: IBM MQ 9.4 on ibm.com, Microsoft Learn for MSMQ and the Apache Kafka website, to keep knowledge current. An old forum thread is not official documentation.","code":"Team wiki, \"Messaging references\"\n1. IBM MQ 9.4 documentation on ibm.com: working with DLQs\n2. IBM MQ 9.4 documentation on ibm.com: distributed queuing and clusters\n3. Microsoft Learn: the New-MsmqQueue PowerShell command\n4. Microsoft Learn: the Message Queuing architecture overview\n5. Apache Kafka website: the Kafka quickstart\n6. A 2014 forum thread on tuning MSMQ for cloud services\n7. Apache Kafka website: the official Kafka documentation\n8. IBM MQ 9.4 documentation on ibm.com: the introduction"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose IBM MQ","question":"Which bullet on this slide is a reason for Kafka, not for IBM MQ?","options":["Bullet 3","Bullet 2","Bullet 5","Bullet 4"],"correct":2,"explanation":"Replaying retained events for several consumers is a reason to choose Kafka and not the typical IBM MQ queue model. Bullets 1 to 4 are the lesson's four reasons to choose IBM MQ.","code":"Slide: \"When IBM MQ is the right call\"\n1. Enterprise application integration is required\n2. Reliable transactional messaging matters\n3. Multiple platforms and legacy applications must communicate\n4. IBM MQ infrastructure is already in place\n5. Several teams must replay last quarter's events on demand\n6. Banks, insurers and payment processors use it widely\n7. Messages can be persistent\n8. Queue managers connect to each other through channels"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose Kafka","question":"Which bullet on this slide does not belong, because it describes a different technology?","options":["Bullet 3","Bullet 7","Bullet 4","Bullet 6"],"correct":3,"explanation":"Windows-oriented queuing for legacy apps is a reason to choose MSMQ. Bullets 1 to 5 are the lesson's Kafka reasons, and 7 and 8 match Kafka's ordering and consumer-group behaviour.","code":"Slide: \"Reasons we picked Kafka for the events platform\"\n1. Real-time event streaming is required\n2. Large volumes of events must be processed\n3. Multiple independent applications consume the same events\n4. Event replay is important\n5. Distributed stream processing is important\n6. The legacy apps expect Windows-oriented queuing\n7. Per-customer ordering is enough (key by customer ID)\n8. A topic can have several consumer groups"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Why should you know this?","question":"Which mapping of these requests to technologies matches the lesson?","options":["1 Kafka, 2 MSMQ, 3 Kafka, 4 IBM MQ, 5 IBM MQ","1 IBM MQ, 2 Kafka, 3 Kafka, 4 MSMQ, 5 Kafka","1 IBM MQ, 2 MSMQ, 3 Kafka, 4 IBM MQ, 5 Kafka","1 IBM MQ, 2 MSMQ, 3 IBM MQ, 4 Kafka, 5 Kafka"],"correct":2,"explanation":"Transactional mainframe messaging and an existing MQ estate point to IBM MQ; a legacy app already on MSMQ is supported, not rebuilt; several teams consuming and replaying a high-volume stream, and re-reading past events, point to Kafka.","code":"Requests to the architecture team this week\nReq 1  A bank links its mainframe core to a Java loans service;\n       every transfer must be transactional and reliable\nReq 2  An old Windows warehouse app already writes to MSMQ;\n       it only needs to keep working until it is retired\nReq 3  Six teams want the same high-volume order events, with replay\nReq 4  An insurer with an IBM MQ estate adds a claims feed\nReq 5  Marketing wants last week's click events re-read for a model"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose Kafka","question":"What happens to this capacity plan?","options":["Only 6 settlement consumers get work; the other 6 sit idle","All 12 settlement consumers share the work, 1/12 each","reporting gets only 2 of the 6 partitions, missing events","settlement and reporting split the topic's events between them"],"correct":0,"explanation":"A consumer group cannot actively use more consumers than the topic has partitions, so 6 settlement instances are idle. Each group reads all the events, so reporting's two consumers share all 6 partitions. Adding partitions would raise parallelism but may change how merchant keys are distributed.","code":"Capacity plan, topic payment-events\nPartitions: 6\nGroup settlement: 12 consumer instances planned, one per pod\nGroup reporting: 2 consumer instances\nTarget: each settlement consumer handles 1/12 of the traffic\nOrdering need: per merchant\nKey: merchantId\nReplication factor: 3"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"Each test puts or publishes 3 order messages, then reads them. Which row of results is right?","options":["MQ 0 and 0, MSMQ 0 and 0, Kafka 3 and 3","MQ 0 and 0, MSMQ 0 and 0, Kafka 0 and 3","MQ 3 and 3, MSMQ 0 and 0, Kafka 0 and 3","MQ 0 and 3, MSMQ 0 and 3, Kafka 0 and 0"],"correct":1,"explanation":"On IBM MQ and MSMQ queues a received message is gone, so later reads find nothing. In Kafka R1 resumes from its offset and has nothing new, while R2's separate group reads all 3 retained events, since consuming does not remove them.","code":"Test: 3 order messages sent, then read once by reader R1\nTwo more reads are then tried\n  Read 2: R1 reads again (Kafka: R1 continues from its offset)\n  Read 3: a different app R2 reads (Kafka: its own group,\n          starting from the beginning of the retained events)\nTechnology       Read 1   Read 2   Read 3\nIBM MQ queue       3        ?        ?\nMSMQ queue         3        ?        ?\nKafka topic        3        ?        ?"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose Kafka","question":"On 1 June, what will the reporting service find on the topic?","options":["Every event since 1 May, because Kafka never deletes events","Every event since 20 May, because consuming nothing keeps them","Only about the last 3 days; 20 to 28 May will already be removed","Nothing at all, because events disappear once they are published"],"correct":2,"explanation":"Replay is possible only for retained events: Kafka keeps them according to the retention configuration, and with a 3-day retention time older events are removed whether or not anyone read them. The team must raise retention before 20 May's events expire, or the plan fails.","code":"Plan: the reporting service goes live on 1 June. It must read every\norder event from 20 May onwards, reading the orders topic from the\nbeginning of the retained events.\nTopic orders: retention time 3 days, no log compaction\nEvents published since 1 May: about 4 million\nProducers publish every day; nothing is paused\nTeam assumption: \"Kafka keeps everything, so we can read it later\"\nToday: 28 May"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"Which statement in this review summary is wrong?","options":["Statement 7","Statement 5","Statement 1","Statement 3"],"correct":0,"explanation":"Consuming an event does not remove it from a Kafka topic; events stay until retention removes them, which is what makes replay possible. The other statements match the lesson's comparison table.","code":"Review summary: moving the \"order events\" feed\n1. All three of IBM MQ, MSMQ and Kafka support persistence\n2. IBM MQ supports topics through publish/subscribe\n3. MSMQ ordering depends on the queue, as with IBM MQ\n4. Kafka topics are not traditional queues\n5. MSMQ is supported in distributed setups through MSMQ infrastructure\n6. Kafka-style consumer groups are only found in Kafka\n7. In a Kafka topic, consuming an event removes it for everyone\n8. Kafka supports distributed architecture"},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Why should you know this?","question":"An interviewer asks: \"Kafka is newer, so why not move every queue we have onto it?\" Which answer matches the lesson?","options":["Agree: Kafka replaces IBM MQ and MSMQ in every single case","Choose per need: each of MQ, MSMQ and Kafka fits different cases","Disagree: Kafka cannot persist messages, so queues are safer","Agree, but only after every app has been moved off Windows"],"correct":1,"explanation":"The lesson stresses that picking the wrong technology is expensive to undo, and gives a use case for each: IBM MQ for reliable transactional cross-platform messaging, supporting existing MSMQ apps instead of rebuilding them, and Kafka for high-volume replayable streams."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"Which statement about the three technologies is false?","options":["IBM MQ and Kafka both support topics","All three support producers, consumers and persistence","MSMQ topics follow a different messaging model","IBM MQ has no topics, only point-to-point queues"],"correct":3,"explanation":"The comparison shows IBM MQ supports topics through publish/subscribe as well as queues. Kafka has topics, MSMQ uses a different model for topics, and all three support producers, consumers and persistence."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"A payment job must be done exactly once by one of several competing workers. Which pattern is this, and which technologies offer it as traditional queues?","options":["Publish/subscribe; IBM MQ and Kafka","Point-to-point; IBM MQ and MSMQ","Point-to-point; MSMQ and Kafka only","Publish/subscribe; MSMQ and Kafka"],"correct":1,"explanation":"Point-to-point sends each message to one consumer, even when several compete for the work, which suits jobs done once such as a payment. IBM MQ and MSMQ have queues; Kafka topics are not traditional queues."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"A team moves an ordered feed from a single IBM MQ queue to a 6-partition Kafka topic and sees events processed out of order. Why?","options":["Kafka never guarantees any ordering for its events","IBM MQ reorders events before they reach Kafka","Kafka orders events only within a partition, not across them","Six partitions is too few; Kafka needs at least twelve"],"correct":2,"explanation":"Kafka ordering is guaranteed within a partition, not across a multi-partition topic. Events that must stay in sequence need the same key so they land in the same partition; MQ ordering, by contrast, depends on the queue."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"A design document says \"we must use Kafka because IBM MQ and MSMQ cannot keep messages persistently\". What is wrong with that reasoning?","options":["All three support persistence, so it cannot decide the choice","Nothing: persistence is unique to Kafka among the three","Only MSMQ supports persistence, so MSMQ would be required","Persistence is never needed when consumers stay online"],"correct":0,"explanation":"The comparison lists producers, consumers and persistence as supported by all three. The real Kafka differentiators are event streaming, consumer groups and replay of retained events."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"Three applications must each get every order event, and each must scale across several instances. How does Kafka handle this?","options":["One consumer group shared by all three applications","One partition per application within a single group","One topic per application, each with a single consumer","One consumer group per app, with several consumers in each"],"correct":3,"explanation":"Each consumer group processes the topic's events independently with its own progress, so a group per app gives each one every event, and the consumers inside a group share the partitions for parallelism. One shared group would split the events between the apps."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose IBM MQ","question":"A bank with a large IBM MQ estate needs a low-volume, transactional link between a mainframe and a Java service, with no replay. Someone proposes Kafka \"because it is more modern\". What does the lesson's guidance suggest?","options":["Kafka, since newer platforms should always be preferred","IBM MQ, since every reason given in the lesson applies here","MSMQ, since it is simplest to set up for one link only","Kafka, since only Kafka connects to mainframe systems"],"correct":1,"explanation":"Enterprise integration, reliable transactional messaging, multiple platforms including legacy, and existing IBM MQ infrastructure are the lesson's reasons for IBM MQ. Nothing here needs streaming, high volume or replay."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose IBM MQ","question":"Which situation is NOT one of the lesson's reasons to choose IBM MQ?","options":["Several platforms, including legacy apps, must communicate","Reliable transactional messaging is important","IBM MQ infrastructure is already in place","Several teams must replay retained events independently"],"correct":3,"explanation":"Independent consumption and replay of retained events are Kafka reasons; replay is not IBM MQ's typical queue model. The other three are on the lesson's IBM MQ list, along with enterprise application integration."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose MSMQ","question":"Why does the lesson say MSMQ should not be the automatic recommendation for a new enterprise architecture?","options":["It is for legacy support; assess version, APIs and lifecycle","MSMQ cannot store messages while a consumer is offline","MSMQ only works between applications on the same machine","MSMQ has no transactional queues for business messages"],"correct":0,"explanation":"The lesson treats MSMQ as a technology for legacy and existing-system support, and asks you to assess the Windows Server version, supported APIs, lifecycle requirements and migration strategy before any new deployment. MSMQ does persist messages, supports transactional queues and can be distributed."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose MSMQ","question":"A legacy Windows app depends on MSMQ and works well. A junior engineer wants to rewrite it on Kafka \"to standardise\". Which lesson guidance applies?","options":["Rewrite it: MSMQ apps should always move to Kafka","Rewrite it on IBM MQ, which is the closer replacement","Support it: it already depends on MSMQ and just needs to run","Run Kafka and MSMQ side by side for every message"],"correct":2,"explanation":"Supporting existing Windows applications that already depend on MSMQ is the lesson's first reason to choose MSMQ, and its use case is exactly this: support the app rather than rebuild it. Rework would bring cost without a stated need."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose Kafka","question":"Which requirement on its own does NOT justify choosing Kafka over IBM MQ?","options":["Several independent applications must consume the same events","A late-joining consumer must replay retained events","Large volumes of events must be processed in real time","Messages must be persisted until they are processed"],"correct":3,"explanation":"All three technologies support persistence, so it does not distinguish Kafka. Independent consumers, replay and large real-time volumes are on the lesson's list of reasons to choose Kafka."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"When to choose Kafka","question":"A business wants one strict order for every event across all customers, while keeping lots of parallel consumers in one group. Why is that hard in Kafka?","options":["Kafka orders nothing, so no design can give any ordering","Global order needs one partition, and a group then uses one consumer","Ordering is free, but consumers can only read one event at a time","Kafka orders events across a topic only if replication is 1"],"correct":1,"explanation":"Ordering is guaranteed only within a partition, so a single total order means a single partition, and a consumer group cannot actively use more consumers than partitions. Keying by customer gives per-customer order while still spreading work across partitions."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"Two Windows servers in different offices must exchange MSMQ messages across the enterprise. Which queue type does the MSMQ material point to for that?","options":["Public queues, registered in Active Directory for the enterprise","Private queues, as they are kept only on the local machine","Non-transactional queues, since only they can leave the server","Journal queues, since they forward messages between servers"],"correct":0,"explanation":"Private queues are local and not registered in Active Directory; public queues are registered there and available through the enterprise MSMQ infrastructure, which is how the comparison says MSMQ supports distributed architecture."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Official references","question":"You need to confirm how current IBM MQ handles dead-letter queues before a design review. Where does the lesson send you?","options":["The Apache Kafka quickstart on the Kafka website","Microsoft Learn's Message Queuing overview","The IBM MQ 9.4 documentation on ibm.com","The New-MsmqQueue PowerShell command page"],"correct":2,"explanation":"The lesson lists the IBM MQ 9.4 documentation on ibm.com, including working with dead-letter queues, as the official IBM MQ reference. Microsoft Learn covers MSMQ and the Apache site covers Kafka."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Why should you know this?","question":"The lesson's third use case points several teams with a replayable high-volume stream to Kafka. Which two comparison features make it fit?","options":["Traditional queues and Windows-oriented storage","Consumer groups and replay of retained events","Channels and transmission queues between managers","Private queues and Active Directory registration"],"correct":1,"explanation":"Kafka-style consumer groups let each team process the stream independently, and replay of retained events lets them re-read it; both are Kafka-only rows in the comparison. Channels and transmission queues are IBM MQ, and private queues with Active Directory are MSMQ."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"A legacy Windows app on MSMQ needs publish/subscribe topics like IBM MQ's. What does the lesson's comparison say about MSMQ here?","options":["MSMQ uses a different messaging model for topics","MSMQ has pub/sub topics identical to IBM MQ's","MSMQ topics are Kafka topics under another name","MSMQ supports topics only through consumer groups"],"correct":0,"explanation":"The comparison's topics row reads: IBM MQ yes (publish/subscribe), MSMQ a different messaging model, Kafka yes. Consumer groups are Kafka-only."},
    {"topic":"choosing-ibm-mq-msmq-or-kafka","section":"Comparing the three technologies","question":"A feed moves from an IBM MQ queue to a Kafka topic. Which metric should replace queue depth on the dashboard as the sign that a consumer is falling behind?","options":["Under-replicated partitions on the brokers","Broker availability across the cluster","Channel status between the queue managers","Consumer lag for each group and partition"],"correct":3,"explanation":"On a queue, a backlog shows as rising depth; in Kafka, events stay on the topic whether read or not, so the backlog is consumer lag, the gap between the latest records and the consumer's offset. Under-replication and broker availability are about the cluster's health, and channels are IBM MQ."},
    {"topic":"capstone-enterprise-order-processing","section":"Business scenario","question":"What happens to the orders placed during Sunday's maintenance window, and which capstone goal does this design miss?","options":["They fail or time out; the three systems shouldn't all need to be online","They wait on a queue; v1 already meets the capstone's main goal","They go to a dead-letter queue; v1 lacks only a retry policy","They succeed, as payment-svc holds them until inventory returns"],"correct":0,"explanation":"v1 is synchronous: each call waits for the next system, so when inventory is down the whole chain fails or times out. The business scenario wants messaging so the order, payment and inventory systems can communicate without all being online at the same time.","code":"Design v1, retail order flow\norder-app     calls payment-svc over HTTP and waits for the answer\npayment-svc   calls inventory-svc over HTTP and waits for the answer\ninventory-svc replies OK, then payment-svc replies OK to order-app\nTimeout at each hop: 30 s\nInventory maintenance window: Sundays 01:00-03:00\nOrders on a Sunday between 01:00 and 03:00: about 900\nNo queue or topic anywhere in the design"},
    {"topic":"capstone-enterprise-order-processing","section":"Part A: design the solution","question":"Why did each service see only part of the orders, and which fix matches the course?","options":["The queue filled up; raise its capacity so both get all 10","inventory-svc is slow; add a second inventory-svc instance","MQ lost 10 messages; make the order messages persistent","Point-to-point gives each message to one consumer; use pub/sub"],"correct":3,"explanation":"On a queue, competing consumers each get different messages, so the 10 orders were split 6 and 4. When several systems must react to the same event, the course uses publish/subscribe, where every subscriber gets its own copy.","code":"Design v2 (IBM MQ)\nProducer     order-app puts each order on queue ORDERS.Q\nConsumers    payment-svc and inventory-svc both get from ORDERS.Q\nMessage      JSON, eventType ORDER_CREATED\nErrors       3 retries with growing delay, then ORDERS.DLQ\nTest run     10 orders put\nResult       payment-svc got 6 orders, inventory-svc got 4\nExpected     both services act on all 10 orders"},
    {"topic":"capstone-enterprise-order-processing","section":"Part A: design the solution","question":"How many orders does inventory-svc see, and what is the fix?","options":["9: every consumer gets every event in Kafka; no fix is needed","0: a group can hold only one application; delete the group","3: one shared group splits partitions; give each service a group","9: but only after payment-svc has committed its own offsets"],"correct":2,"explanation":"Inside one consumer group the partitions are shared out, so inventory-svc only reads partition 2's 3 orders. Each separate consumer group processes the retained events independently, so payment and inventory need a group each.","code":"Design v3 (Kafka)\nTopic orders, 3 partitions\npayment-svc    consumer group order-consumers (2 instances)\ninventory-svc  consumer group order-consumers (1 instance)\nTest: 9 orders published, 3 per partition\nPartition assignment observed\n  payment-svc-1   partition 0\n  payment-svc-2   partition 1\n  inventory-svc   partition 2"},
    {"topic":"capstone-enterprise-order-processing","section":"Part A: design the solution","question":"payment-svc reads amount as a number, and inventory-svc skips duplicates by message ID. Compared with the course's example payload, which two problems does this order message have?","options":["No currency field, and orderId should be a number","No messageId or eventType, and amount isn't a number","The timestamp is invalid, and items must be a list","Nothing: JSON describes itself to any consumer"],"correct":1,"explanation":"The course's example carries a messageId to identify the message and an eventType saying what happened, which inventory-svc needs for its duplicate check. \"250 dollars\" is text where payment-svc expects a number like 250.00, which would cause a serialization or processing error.","code":"{\n  \"orderId\": \"ORD5001\",\n  \"customerId\": \"CUST100\",\n  \"amount\": \"250 dollars\",\n  \"currency\": \"USD\",\n  \"items\": 3,\n  \"placedAt\": \"2026-05-04T10:15:00Z\"\n}"},
    {"topic":"capstone-enterprise-order-processing","section":"Part B: implement with one technology","question":"The student stops the consumer, then runs the same consumer command again. What do they see?","options":["Nothing: the first run removed both events from the topic","Both events again, because consuming doesn't remove them","Only 1002, because 1001 was already read the first time","An error, because the topic has a replication factor of 1"],"correct":1,"explanation":"Consuming an event does not remove it from a Kafka topic, and --from-beginning reads all retained messages, so both events appear again. Replication factor 1 is fine for a single-broker learning environment.","code":"kafka-topics.sh --bootstrap-server localhost:9092 \\\n  --create --topic orders --partitions 3 --replication-factor 1\nkafka-console-producer.sh --bootstrap-server localhost:9092 \\\n  --topic orders\n{\"orderId\":\"1001\",\"status\":\"CREATED\"}\n{\"orderId\":\"1002\",\"status\":\"CREATED\"}\nkafka-console-consumer.sh --bootstrap-server localhost:9092 \\\n  --topic orders --from-beginning"},
    {"topic":"capstone-enterprise-order-processing","section":"Part B: implement with one technology","question":"What does the final command show for the queue depth, and what does it prove for the capstone?","options":["3: the messages were sent and stored but not yet consumed","0, because amqsput hands each message straight to a consumer","1, because a local queue keeps only the most recent message","3, which also proves that all three orders were processed"],"correct":0,"explanation":"amqsput puts each typed line as a message, so the depth rises from 0 to 3. That is evidence of sending, but the messages wait on the queue until amqsget (or a consumer) gets them; the capstone needs both a message sent and a message consumed.","code":"DEFINE QLOCAL(ORDER.QUEUE)\nDISPLAY QLOCAL(ORDER.QUEUE) CURDEPTH\n   CURDEPTH(0)\namqsput ORDER.QUEUE QM1\nOrder 1001 created\nOrder 1002 created\nOrder 1003 created\n\nDISPLAY QLOCAL(ORDER.QUEUE) CURDEPTH"},
    {"topic":"capstone-enterprise-order-processing","section":"Part B: implement with one technology","question":"After this code runs, how many messages are left on OrderQueue?","options":["2, because Receive() only reads a copy of the message","0, because Receive() empties the whole queue at once","2, because messages stay until the journal is cleared","1, because Receive() takes one message off the queue"],"correct":3,"explanation":"Two messages are sent and Receive() takes one message off the queue, leaving one. The MSMQ option asks you to verify exactly this: the retrieved message is no longer on the queue.","code":"using System.Messaging;\n\nstring path = @\".\\Private$\\OrderQueue\";\nMessageQueue queue = new MessageQueue(path);\nqueue.Formatter = new XmlMessageFormatter(new string[] { \"System.String\" });\n\nqueue.Send(\"Order 1001 created\");\nqueue.Send(\"Order 1002 created\");\n\nvar first = queue.Receive();\nConsole.WriteLine(first.Body);"},
    {"topic":"capstone-enterprise-order-processing","section":"Part C: troubleshooting challenge","question":"Which evidence best fits the course's hints for this first troubleshooting problem?","options":["The order app's own send-success log for the whole window","A screenshot showing inventory-svc's process is running now","Persistent messages, plus depth or lag rising, then back to 0","The dead-letter queue count rising during the outage window"],"correct":2,"explanation":"The hint for an offline receiver is persistence and monitoring queue depth or lag: messages were kept while it was down, the backlog grew, then drained once it returned. Send success and a running process prove nothing about processing, and an outage is not a reason to dead-letter.","code":"Troubleshooting report draft, problem 1: \"inventory-svc offline\"\n08:00  inventory-svc stops for host patching\n08:00 to 09:30  order-app keeps publishing; payment-svc unaffected\n09:30  inventory-svc is back; the backlog of 2,700 clears by 09:48\nReport sections written so far\n  Cause      host patching\n  Impact     stock updated up to 48 min late, no orders lost\n  Evidence   (to be added)"},
    {"topic":"capstone-enterprise-order-processing","section":"Part C: troubleshooting challenge","question":"What does this print?","options":["O1,O2,O4 | O3","O1,O4 | O2,O3","O1,O2,O3,O4 |","O1 | O2,O3,O4"],"correct":1,"explanation":"Validation rejects O2 (amount is the string \"40\", not a number) and O3 (negative), sending them to the DLQ list; O1 and O4 are valid numbers above 0. This is the hint for invalid information: validate, and move bad messages to a dead-letter queue instead of retrying them forever.","code":"const dlq = [];\nconst processed = [];\nfunction consume(msg) {\n  if (typeof msg.amount !== \"number\" || msg.amount <= 0) {\n    dlq.push(msg.orderId);\n    return;\n  }\n  processed.push(msg.orderId);\n}\n[\n  { orderId: \"O1\", amount: 40 }, { orderId: \"O2\", amount: \"40\" },\n  { orderId: \"O3\", amount: -5 }, { orderId: \"O4\", amount: 12.5 },\n].forEach(consume);\nconsole.log(processed.join(\",\"), \"|\", dlq.join(\",\"));"},
    {"topic":"capstone-enterprise-order-processing","section":"Part C: troubleshooting challenge","question":"What does this print?","options":["180 5","100 5","180 3","100 3"],"correct":3,"explanation":"The repeat deliveries of M1 and M2 are skipped because their IDs were already recorded, so only 50 + 30 + 20 = 100 is charged and the set holds 3 IDs. Recording processed message IDs and ignoring repeats is the idempotency control the course recommends for the third problem.","code":"const seen = new Set();\nlet charges = 0;\nfunction handle(msg) {\n  if (seen.has(msg.messageId)) return;\n  seen.add(msg.messageId);\n  charges += msg.amount;\n}\nconst delivered = [\n  { messageId: \"M1\", amount: 50 }, { messageId: \"M2\", amount: 30 },\n  { messageId: \"M1\", amount: 50 }, { messageId: \"M3\", amount: 20 },\n  { messageId: \"M2\", amount: 30 },\n];\ndelivered.forEach(handle);\nconsole.log(charges, seen.size);"},
    {"topic":"capstone-enterprise-order-processing","section":"Part C: troubleshooting challenge","question":"What does this print?","options":["charged skipped skipped 60","charged charged charged 180","charged charged skipped 120","charged skipped charged 120"],"correct":2,"explanation":"The check is keyed on messageId, so the re-published order with a fresh ID M-2 is charged again; only the exact redelivery of M-1 is skipped, giving 120. Keying the check on the business ID (orderId), as the course also suggests, would stop the second charge.","code":"const done = new Set();\nlet charged = 0;\nfunction onPayment(msg) {\n  if (done.has(msg.messageId)) return \"skipped\";\n  done.add(msg.messageId);\n  charged += msg.amount;\n  return \"charged\";\n}\n// order-app timed out and re-published the same order under a fresh messageId\nconst a = onPayment({ messageId: \"M-1\", orderId: \"ORD7\", amount: 60 });\nconst b = onPayment({ messageId: \"M-2\", orderId: \"ORD7\", amount: 60 });\nconst c = onPayment({ messageId: \"M-1\", orderId: \"ORD7\", amount: 60 });\nconsole.log(a, b, c, charged);"},
    {"topic":"capstone-enterprise-order-processing","section":"How the capstone is assessed","question":"What is this student's capstone total, and the outcome against the recommended pass mark?","options":["68, which is below the 70% pass mark","68, which passes as 60% is enough","72, which passes the 70% pass mark","70, exactly matching the pass mark"],"correct":0,"explanation":"16 + 9 + 12 + 14 + 8 + 9 = 68 out of 100, short of the recommended 70%. The weakest area is working implementation, the most heavily weighted part at 25 marks.","code":"Capstone marks for student S-14\nArchitecture diagram          16 / 20\nTechnology selection           9 / 15\nMessage design                12 / 15\nWorking implementation        14 / 25\nFailure handling               8 / 15\nDocumentation                  9 / 10\nRecommended pass mark: 70%"},
    {"topic":"capstone-enterprise-order-processing","section":"How the capstone is assessed","question":"What does this student score on the practical assessment, against the recommended pass mark?","options":["75, which passes with five marks to spare","60, which is below the 70% pass mark","70, which meets the 70% pass mark","70, but any zero is an automatic fail"],"correct":2,"explanation":"Consuming a message is worth 15 and identifying common errors 15, so S-22 loses 30 of 100 and scores 70, meeting the recommended 70% pass mark. The course states no rule that a single zero fails the assessment.","code":"Practical assessment, student S-22\nExplaining messaging architecture      full marks\nCreating the queue or topic            full marks\nProducing a message                    full marks\nConsuming a message                    0 (the consumer never connected)\nExplaining persistence and delivery    full marks\nIdentifying common errors              0 (skipped)\nTroubleshooting                        full marks\nExplaining technology selection        full marks"},
    {"topic":"capstone-enterprise-order-processing","section":"Course completion","question":"Has learner L-301 completed the course?","options":["Yes: only the capstone needs to reach 70%","Yes: the capstone's 81 makes up for the 66%","No: an equivalent guided lab doesn't count","No: the knowledge assessment is below 70%"],"correct":3,"explanation":"Completion needs at least 70% on the knowledge assessment, alongside all topics, the three labs (or equivalent guided labs), a submitted capstone and basic troubleshooting understanding. Scores do not average across assessments.","code":"Completion record, learner L-301\nAll course topics                       completed\nIBM MQ lab                              done\nMSMQ lab                                equivalent guided lab done\nKafka lab                               done\nKnowledge assessment                    66%\nCapstone                                submitted, scored 81\nBasic troubleshooting understanding     shown"},
    {"topic":"capstone-enterprise-order-processing","section":"Capstone deliverables","question":"Which required deliverable is missing from this submission?","options":["A troubleshooting report","Evidence of successful delivery","The queue or topic configuration","An example message payload"],"correct":0,"explanation":"The six deliverables are an architecture diagram, the selected technology and why, the queue or topic configuration, an example payload, evidence of successful delivery and a troubleshooting report. A scaling runbook and slides don't replace the report.","code":"Capstone submission, team Orion: contents\n1. Architecture diagram: order-app, payment-svc, inventory-svc, topic\n2. \"Why we chose Kafka\" (one page)\n3. Topic configuration: orders, 3 partitions, replication factor 1\n4. Sample payload: ORDER_CREATED JSON with messageId\n5. Screenshots: event published, event consumed by both groups\n6. Runbook for scaling brokers\n7. Slide deck summarising the project"},
    {"topic":"capstone-enterprise-order-processing","section":"Project requirements","question":"Which requirement is weakly covered by this design, and what is the course's answer for it?","options":["R6: retries need no limit to be safe for every order","R7: failed messages need a dead-letter queue to find them","R2: the capstone needs a queue and never a topic","R8: monitoring on IBM MQ must show consumer lag"],"correct":1,"explanation":"After the last retry a failing message must go somewhere it can be found and investigated: the course's dead-letter queue. A line in an application log is not a way to identify, review and reprocess failed messages. Consumer lag is a Kafka metric.","code":"Requirement coverage, design v4 (IBM MQ)\nR1 Accept an order                 order-app web form\nR2 Publish an order message        put to ORDERS topic (pub/sub)\nR3 Payment processes transaction   payment-svc subscription\nR4 Inventory updates stock         inventory-svc subscription\nR5 Handle temporary outages        persistent messages\nR6 Support retries                 3 retries with a growing delay\nR7 Identify failed messages        failures written to the app log only\nR8 Operational monitoring          depth and channel status dashboard"},
    {"topic":"capstone-enterprise-order-processing","section":"Part A: design the solution","question":"Which Part A item is missing from this worksheet, and what should a complete answer include?","options":["Consumers: the warehouse must be the only consumer","Producer: the payment service should publish the orders","Error handling: limited retries, a DLQ and idempotency checks","Message format: JSON cannot carry an orderId field"],"correct":2,"explanation":"Part A asks for the producer, technology, destination, consumers, message format and error-handling approach. Error handling is blank; the course's answer combines limited retries, a dead-letter queue for failed messages and idempotency against duplicates.","code":"Part A worksheet, team Delta\nProducer          online order application\nTechnology        IBM MQ (reliable, transactional, existing estate)\nDestination       ORDERS topic, publish/subscribe\nConsumers         payment-svc and inventory-svc\nMessage format    JSON ORDER_CREATED with messageId and orderId\nError handling    (left blank)\nNotes             both consumers must survive restarts"},
    {"topic":"capstone-enterprise-order-processing","section":"Part B: implement with one technology","question":"These IBM MQ steps from a student's log are out of order. Which order matches Part B?","options":["d, b, a, c","b, d, a, c","b, a, d, c","c, b, d, a"],"correct":1,"explanation":"Create the queue first (DEFINE QLOCAL), send with amqsput, retrieve with amqsget, then investigate the queue depth with DISPLAY QLOCAL. You cannot put to a queue before it exists.","code":"Student's Part B log, IBM MQ option (queue manager QM1 is running)\na) amqsget ORDER.QUEUE QM1\nb) DEFINE QLOCAL(ORDER.QUEUE)\nc) DISPLAY QLOCAL(ORDER.QUEUE) to check the depth\nd) amqsput ORDER.QUEUE QM1, typing \"Order 2001 created\"\nPart B wording for IBM MQ: create an order queue, send an order\nmessage, retrieve the message and investigate queue depth.\nEvidence is needed for each step."},
    {"topic":"capstone-enterprise-order-processing","section":"Capstone deliverables","question":"Which team's \"selected technology and why\" would lose marks, judged by the course's guidance?","options":["Team F","Team E","Team A","Team C"],"correct":3,"explanation":"MSMQ is for supporting existing Windows systems and should not be recommended automatically for new architectures. Team F's reason (an existing app already depends on MSMQ) is valid; the others match the IBM MQ and Kafka lists.","code":"\"Selected technology and why\", excerpts from submissions\nTeam A  Kafka: several services read every order; replay for audits\nTeam B  IBM MQ: reliable transactional messaging; the firm runs MQ already\nTeam C  MSMQ: a greenfield cloud platform, and MSMQ is the easy default\nTeam D  Kafka: high order volume and independent consumers\nTeam E  IBM MQ: orders cross mainframe and Windows platforms\nTeam F  MSMQ: the retailer's existing Windows order app already uses it\nTeam G  Kafka: real-time stream processing of order events"},
    {"topic":"capstone-enterprise-order-processing","section":"Part C: troubleshooting challenge","question":"What is wrong with the fix this troubleshooting report proposes?","options":["At-most-once risks losing orders; use an idempotency check","Nothing: at-most-once removes duplicates with no downside","The cause is wrong: duplicates only come from the producer","It should switch to exactly-once, which needs no app changes"],"correct":0,"explanation":"At-most-once trades duplicates for possible message loss, so \"no side effects\" is false. The course's hint for the third problem is idempotency controls, and exactly-once is not automatic: it needs correct configuration and application design.","code":"Troubleshooting report, problem 3: \"stock reduced twice\"\nObserved      ORD7781 reduced stock by 4 instead of 2\nTrace         ORDER_CREATED M-55 delivered at 10:01 and again at 10:03\nCause         consumer restarted at 10:02 before acknowledging M-55\nDelivery      currently at-least-once\nProposed fix  switch the delivery model to at-most-once\nSide effects  \"none\"\nStatus        awaiting review"},
    {"topic":"capstone-enterprise-order-processing","section":"Part C: troubleshooting challenge","question":"What is the flaw in the team's answer to the \"receiving application is offline\" problem?","options":["None: committed offsets keep events until they are read","Offsets reset to 0 after 24 h, so every event is read again","Events older than 24 h may be removed before inventory returns","Kafka blocks the producers whenever a consumer is offline"],"correct":2,"explanation":"Kafka keeps events according to retention, and a consumer resumes from its committed offset only subject to that retention. A 60-hour outage outlives a 24-hour retention, so some orders would never reach inventory; retention must exceed the longest expected outage.","code":"Capstone design, Kafka option\nTopic orders: 3 partitions, retention time 24 hours\ninventory-svc: patched monthly, sometimes offline a whole weekend (~60 h)\nMonitoring: consumer lag alert at 50,000\nTeam's answer to Part C problem 1:\n  \"Kafka keeps the events, so an offline consumer simply\n   catches up from its committed offset when it returns.\"\nNobody has compared the retention time with the longest outage."},
    {"topic":"capstone-enterprise-order-processing","section":"Why should you know this?","question":"In this \"what if\" table, which row's control does not match the capstone's hints?","options":["Row 3: duplicates need an idempotency check, not retries","Row 1: offline consumers need a DLQ, not persistence","Row 2: invalid data should be retried with no limit","Row 6: failing payloads should be discarded silently"],"correct":0,"explanation":"The hints are persistence and depth/lag monitoring for an offline consumer, validation with limited retries and a DLQ for bad data, and idempotency for duplicates. More retries cannot stop a message being processed twice; they create more chances for it.","code":"Design review, \"what if\" table\nFailure                                  Control proposed\nPayment service offline for an hour      persistent messages, depth alert\nOrder arrives with a negative amount     validation, limited retries, DLQ\nSame ORDER_CREATED delivered twice       more retries with a longer delay\nQueue reaches its capacity               producer puts fail; alert on depth\nInventory too slow at peak               watch depth or lag, add consumers\nBad payload keeps failing                cap retries, then DLQ and alert"},
    {"topic":"capstone-enterprise-order-processing","section":"Project requirements","question":"What is happening on this dashboard, and what should you check?","options":["payment-svc is falling behind; add brokers to the cluster","Brokers are failing, so inventory events are being lost","Orders are invalid; inventory sends them to orders.dlq","inventory-svc is falling behind; check its throughput"],"correct":3,"explanation":"Only inventory-svc's lag is large and rising while brokers and replication are healthy and the DLQ is empty, so its consumers are not keeping up. For consumer lag the course says to investigate consumer throughput and partition assignment; this is the operational monitoring requirement at work.","code":"Ops dashboard, Kafka option, 12:00\nBrokers online                  3 of 3\nUnder-replicated partitions     0\nTopic orders                    6 partitions\nGroup payment-svc, lag          12\nGroup inventory-svc, lag        48,300 (rising)\nOrders published per second     220\nDLQ topic orders.dlq            0"},
    {"topic":"capstone-enterprise-order-processing","section":"Project requirements","question":"What does this print?","options":["A:ok@1 B:ok@2 C:DLQ","A:ok@1 B:ok@3 C:DLQ","A:ok@0 B:ok@2 C:ok@5","A:ok@1 B:DLQ C:DLQ"],"correct":1,"explanation":"A never fails, so attempt 1 works. B fails twice, so attempt 3 (2 < 3) works. C would need a 6th attempt but only 3 are allowed, so it goes to the DLQ: retries cover temporary failures, and failed messages are kept where they can be identified.","code":"// failuresBefore[id] = how many times an order fails before it succeeds\nconst failuresBefore = { A: 0, B: 2, C: 5 };\nconst results = [];\nfunction deliver(id) {\n  for (let attempt = 1; attempt <= 3; attempt++) {\n    if (failuresBefore[id] < attempt) {\n      results.push(`${id}:ok@${attempt}`);\n      return;\n    }\n  }\n  results.push(`${id}:DLQ`);\n}\n[\"A\", \"B\", \"C\"].forEach(deliver);\nconsole.log(results.join(\" \"));"},
    {"topic":"capstone-enterprise-order-processing","section":"Business scenario","question":"In the capstone's messaging design, inventory-svc is offline at 2 am while the order app and payment service are up. What happens to an order placed at 2 am?","options":["It is rejected until all three systems are back online","It is held by the order app until inventory confirms receipt","It is accepted, but the inventory update is lost for good","It is accepted and paid; its inventory copy waits until inventory returns"],"correct":3,"explanation":"The scenario's goal is that the systems communicate without all being online at the same time. The order is published, payment processes its copy, and inventory's copy waits (persisted) until it comes back."},
    {"topic":"capstone-enterprise-order-processing","section":"Business scenario","question":"Which element of a messaging design is what lets the order, payment and inventory systems work without all being online at once?","options":["A queue or topic in the middle that stores the messages","A synchronous HTTP call from each system to the next one","A shared database table that each system polls every minute","A retry loop inside the order app that waits for each system"],"correct":0,"explanation":"The broker's queue or topic sits between producer and consumers and stores messages until each consumer is ready, which decouples the systems in time. Synchronous calls require the receiver to be up."},
    {"topic":"capstone-enterprise-order-processing","section":"Project requirements","question":"A design retries a failing order three times and then simply drops it. Which capstone requirement does it fail?","options":["Accepting an order from a customer","Identifying failed messages","Supporting operational monitoring","Publishing an order message"],"correct":1,"explanation":"Requirement 7 asks for a way to identify failed messages; dropping them after the retries makes them disappear. A dead-letter queue keeps them for investigation, alongside the retries that requirement 6 asks for."},
    {"topic":"capstone-enterprise-order-processing","section":"Project requirements","question":"Which statement about the capstone's project requirements is false?","options":["The solution must handle temporary application outages","The payment service must be able to process the transaction","The solution must replay every order from last month","The solution must support operational monitoring"],"correct":2,"explanation":"The eight requirements are: accept an order, publish an order message, let payment process it, let inventory update stock, handle temporary outages, support retries, identify failed messages and support monitoring. Replay is not among them."},
    {"topic":"capstone-enterprise-order-processing","section":"Part A: design the solution","question":"Payment and inventory must each act on every order exactly once. Which destination design fits the course?","options":["One queue that payment and inventory both get from","One Kafka consumer group shared by both services","One queue per order, created by the order app","A pub/sub topic, or a Kafka group per service"],"correct":3,"explanation":"Each service needs its own copy of every order, which is publish/subscribe: every subscriber (or every Kafka consumer group) gets the event. A shared queue or shared group splits the orders between the services; \"exactly once\" is then protected with idempotency."},
    {"topic":"capstone-enterprise-order-processing","section":"Part A: design the solution","question":"Why does the course's example order message carry a messageId and an eventType alongside the business fields?","options":["To encrypt the payload for the consumers","To identify the message and say what happened","To tell the broker which consumer to pick","To set the message's expiry and priority"],"correct":1,"explanation":"The messageId identifies the message (and supports duplicate checks) and eventType, for example ORDER_CREATED, says what happened; the remaining fields are the business data consumers need. The producer never needs to know which consumer will read it."},
    {"topic":"capstone-enterprise-order-processing","section":"Part A: design the solution","question":"The retailer already runs IBM MQ and needs reliable, transactional order messages between its systems, with no replay. Which technology choice would score best on justification?","options":["IBM MQ, citing transactions and the existing estate","Kafka, because every capstone must use streaming","MSMQ, because it is the simplest Windows default","None, because the capstone forbids existing systems"],"correct":0,"explanation":"Reliable transactional messaging and existing IBM MQ infrastructure are the course's reasons to choose IBM MQ, and the technology-selection marks reward a justified choice. Any of the three options is allowed in Part B."},
    {"topic":"capstone-enterprise-order-processing","section":"Part B: implement with one technology","question":"In the Kafka option, why does Part B ask you to inspect partitions and offsets after consuming the event?","options":["Offsets show which broker wrote the event to disk","Partitions show how many consumer groups exist on the topic","They show where each event landed and how far consumers have read","Offsets show how long until retention deletes the event"],"correct":2,"explanation":"Partitions show where each event was stored, and an offset is a record's position within a partition, which consumers use to track their progress. Together they are evidence that the event was produced and consumed."},
    {"topic":"capstone-enterprise-order-processing","section":"Part B: implement with one technology","question":"Why does the MSMQ option ask you to verify the message is no longer on the queue after retrieving it?","options":["The message stays on the queue until the journal expires","MSMQ copies each message to every receiving application","Receiving takes it off the queue, proving it was consumed","It proves the message was sent to a public queue in AD"],"correct":2,"explanation":"On an MSMQ queue, Receive() takes the message off the queue, so an empty queue after retrieval is evidence of consumption. Unlike a Kafka topic, a traditional queue does not keep a message once it has been received."},
    {"topic":"capstone-enterprise-order-processing","section":"Part C: troubleshooting challenge","question":"For the second problem, a message containing invalid information, which response goes against the course's hints?","options":["Validate the message before acting on it","Retry it until it finally succeeds","Move it to a DLQ and investigate there","Retry only a limited number of times"],"correct":1,"explanation":"The hint is validation, limited retries and a dead-letter queue. Invalid data never becomes valid on its own, so retrying until success creates the processing loop the course warns about."},
    {"topic":"capstone-enterprise-order-processing","section":"Part C: troubleshooting challenge","question":"Which description of an idempotent consumer matches the course?","options":["One that gives the same result however often a message arrives","One that processes each message within one second","One that never receives the same message twice from the broker","One that acknowledges a message before processing it"],"correct":0,"explanation":"An idempotent consumer produces the same result whether it processes a message once or several times, for example by recording processed messageId or orderId values and ignoring repeats. It cannot stop the broker redelivering; it makes redelivery harmless."},
    {"topic":"capstone-enterprise-order-processing","section":"How the capstone is assessed","question":"A team running short of time must leave one capstone area weak. Which area, done badly, costs the most marks?","options":["The architecture diagram","The documentation","The failure handling","The working implementation"],"correct":3,"explanation":"The capstone weights are architecture diagram 20, technology selection 15, message design 15, working implementation 25, failure handling 15 and documentation 10, so the implementation carries the most."},
    {"topic":"capstone-enterprise-order-processing","section":"How the capstone is assessed","question":"Which statement about the course's recommended pass marks is true?","options":["70% for the capstone, 50% for the knowledge assessment","70% for the knowledge assessment only, nothing for others","60% for the practical, 70% for the capstone assessment","70% for the capstone, practical and knowledge assessments"],"correct":3,"explanation":"The recommended pass mark is 70% for the capstone, for the practical assessment and for the knowledge assessment alike."},
    {"topic":"capstone-enterprise-order-processing","section":"Course completion","question":"Which of these is NOT one of the course's completion requirements?","options":["Scoring at least 70% on the knowledge assessment","Submitting the capstone project","Passing a vendor certification exam for IBM MQ","Completing the three labs or equivalent guided labs"],"correct":2,"explanation":"Completion needs all course topics, the IBM MQ, MSMQ and Kafka labs (or equivalent guided labs), at least 70% on the knowledge assessment, a submitted capstone and an understanding of basic troubleshooting. No vendor exam is required."},
    {"topic":"capstone-enterprise-order-processing","section":"Why should you know this?","question":"In a design review, what counts as real evidence that delivery works, per the capstone's second use case?","options":["A queue or topic, a message sent and a message consumed","A diagram showing arrows from producer to consumers","The producer's log showing every send was accepted","A statement that the broker supports persistence"],"correct":0,"explanation":"The use case is to prove delivery with real evidence: a queue or topic exists, a message was sent, and a message was consumed. A send log only proves acceptance, not processing."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
