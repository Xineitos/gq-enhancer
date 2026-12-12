import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "messaging-operations-and-troubleshooting",
  "idPrefix": "msg.ops",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "Why are messaging failures hard to spot?",
      "options": ["They always crash the broker loudly", "They're always logged as red errors", "They mostly happen during overnight batches", "They're often silent: sends succeed, work stalls"],
      "correct": 3,
      "explanation": "Silent failures."
    },
    {
      "section": "Why should you know this?",
      "question": "Does a successfully sent message mean the business application processed it?",
      "options": [
        "No",
        "Yes, always",
        "Only in Kafka",
        "Only for persistent messages"
      ],
      "correct": 0,
      "explanation": "Key troubleshooting point."
    },
    {
      "section": "Why should you know this?",
      "question": "Queue depth climbs all morning. What did the lesson's use case trace it to?",
      "options": ["A consumer that crashed at 8 am", "A new producer sending twice as much", "A broker upgrade that slowed puts", "A topic renamed by mistake overnight"],
      "correct": 0,
      "explanation": "Use case 1."
    },
    {
      "section": "Common messaging issues",
      "question": "Queue depth keeps increasing. What does it mean?",
      "options": [
        "Messages are being delivered faster",
        "Messages are accumulating",
        "The queue is empty",
        "The producer stopped"
      ],
      "correct": 1,
      "explanation": "Accumulating."
    },
    {
      "section": "Common messaging issues",
      "question": "Queue depth is increasing. What do you investigate?",
      "options": ["The producer's logging format", "The queue's name and description", "Consumer availability and rate", "The broker's licence expiry"],
      "correct": 2,
      "explanation": "Course table."
    },
    {
      "section": "Common messaging issues",
      "question": "Messages aren't arriving. What do you investigate?",
      "options": ["Consumer lag, and nothing else", "Routing, connectivity, destination", "The payload's character encoding", "The retention size on the topic"],
      "correct": 1,
      "explanation": "Course table."
    },
    {
      "section": "Common messaging issues",
      "question": "The same message was processed more than once. What do you investigate?",
      "options": ["The length of the queue name", "Retry and acknowledgement logic", "The broker's hostname setting", "The number of topic partitions"],
      "correct": 1,
      "explanation": "Duplicates."
    },
    {
      "section": "Common messaging issues",
      "question": "What is a poison message?",
      "options": [
        "A message with a virus attachment",
        "A message that's never sent",
        "A message that repeatedly fails processing",
        "A message in the transmission queue"
      ],
      "correct": 2,
      "explanation": "Poison message."
    },
    {
      "section": "Common messaging issues",
      "question": "For poison messages, what do you investigate?",
      "options": ["The payload and app errors", "The channel status", "The partition count", "Active Directory entries"],
      "correct": 0,
      "explanation": "Course table."
    },
    {
      "section": "Common messaging issues",
      "question": "What is consumer lag?",
      "options": ["Kafka consumers behind producers", "A producer sending too slowly", "A stopped IBM MQ channel", "An MSMQ queue at capacity"],
      "correct": 0,
      "explanation": "Consumer lag."
    },
    {
      "section": "Common messaging issues",
      "question": "For consumer lag, what do you investigate?",
      "options": ["Consumer throughput, partition assignment", "The MSMQ queue path format", "Active Directory registration", "TLS certificates, and nothing else"],
      "correct": 0,
      "explanation": "Course table."
    },
    {
      "section": "Common messaging issues",
      "question": "'Channel stopped' belongs to which technology?",
      "options": [
        "Kafka",
        "IBM MQ",
        "MSMQ",
        "All three equally"
      ],
      "correct": 1,
      "explanation": "IBM MQ channels."
    },
    {
      "section": "Common messaging issues",
      "question": "An IBM MQ channel stopped. What do you investigate?",
      "options": ["Consumer lag on the group", "The payload schema", "The topic retention size", "Channel status and logs"],
      "correct": 3,
      "explanation": "Course table."
    },
    {
      "section": "Common messaging issues",
      "question": "Access denied on a queue. What do you investigate?",
      "options": ["Consumer lag on the queue", "Message ordering rules", "Retention time settings", "User permissions and access"],
      "correct": 3,
      "explanation": "Course table."
    },
    {
      "section": "Common messaging issues",
      "question": "What is a serialization error?",
      "options": ["The queue is full", "The payload can't be read", "The channel has stopped", "The broker is down"],
      "correct": 1,
      "explanation": "Serialization."
    },
    {
      "section": "Common messaging issues",
      "question": "For a serialization error, what do you investigate?",
      "options": ["The message schema and format", "The current queue depth", "The partition assignment", "The user's permissions"],
      "correct": 0,
      "explanation": "Course table."
    },
    {
      "section": "Common messaging issues",
      "question": "A producer started sending XML but the consumer expects JSON. Which issue will appear?",
      "options": [
        "Serialization error",
        "Channel stopped",
        "Consumer lag",
        "Access denied"
      ],
      "correct": 0,
      "explanation": "Format mismatch."
    },
    {
      "section": "Common messaging issues",
      "question": "One malformed order keeps failing and blocks everything behind it. Which issue is this?",
      "options": [
        "Consumer lag",
        "Channel stopped",
        "A poison message",
        "Access denied"
      ],
      "correct": 2,
      "explanation": "Poison."
    },
    {
      "section": "Common messaging issues",
      "question": "A consumer retries after a timeout, but the first attempt had actually succeeded. What issue results?",
      "options": [
        "Messages not arriving",
        "Channel stopped",
        "Serialization error",
        "Duplicate messages"
      ],
      "correct": 3,
      "explanation": "Retry-induced duplicates."
    },
    {
      "section": "Dead-letter queues",
      "question": "What does a dead-letter queue store?",
      "options": ["Every message that was processed successfully", "A copy of each message for audit purposes", "Messages the normal route couldn't handle", "Messages waiting for a consumer to connect"],
      "correct": 2,
      "explanation": "DLQ."
    },
    {
      "section": "Dead-letter queues",
      "question": "A payment message is sent to a queue that doesn't exist. Where might it go?",
      "options": ["To a DLQ, depending on config", "Straight to the consumer", "To every queue on the broker", "It's always silently deleted"],
      "correct": 0,
      "explanation": "Course example."
    },
    {
      "section": "Dead-letter queues",
      "question": "What is the first step when you find a message in the DLQ?",
      "options": [
        "Identify the affected message",
        "Delete the DLQ",
        "Restart all servers",
        "Reprocess everything blindly"
      ],
      "correct": 0,
      "explanation": "Step 1."
    },
    {
      "section": "Dead-letter queues",
      "question": "After identifying the message, what do you review?",
      "options": [
        "The consumer's font",
        "The queue's creation date",
        "Nothing",
        "The error or reason code"
      ],
      "correct": 3,
      "explanation": "Step 2."
    },
    {
      "section": "Dead-letter queues",
      "question": "What must you do before reprocessing a dead-lettered message?",
      "options": ["Nothing — just replay it", "Delete and recreate the queue", "Double the retry count", "Fix the underlying issue first"],
      "correct": 3,
      "explanation": "Step 4."
    },
    {
      "section": "Dead-letter queues",
      "question": "After fixing the cause, what decision do you make about the message?",
      "options": ["Whether to rename the broker", "Whether to purge the whole DLQ", "Whether to add more partitions", "Whether to reprocess or discard it"],
      "correct": 3,
      "explanation": "Step 5."
    },
    {
      "section": "Dead-letter queues",
      "question": "What is the last step of handling a DLQ message?",
      "options": [
        "Identify the message",
        "Review the reason code",
        "Correct the issue",
        "Record the resolution"
      ],
      "correct": 3,
      "explanation": "Step 6."
    },
    {
      "section": "Dead-letter queues",
      "question": "Why should you not reprocess a DLQ message before fixing the cause?",
      "options": [
        "It will probably fail again",
        "Reprocessing is impossible",
        "It deletes the queue",
        "It's always fine"
      ],
      "correct": 0,
      "explanation": "Fix first."
    },
    {
      "section": "Dead-letter queues",
      "question": "Why must you think before reprocessing a dead-lettered payment?",
      "options": ["Payments can never be reprocessed", "DLQs encrypt payments so they're unusable", "It may double-charge if part already ran", "It's always safe — DLQs are idempotent"],
      "correct": 2,
      "explanation": "Safely reprocess or discard."
    },
    {
      "section": "Dead-letter queues",
      "question": "Put in order: correct the issue, identify the message, record the resolution, review the reason code.",
      "options": ["Record, correct, identify, review", "Correct, identify, record, review", "Review, record, identify, correct", "Identify, review, correct, record"],
      "correct": 3,
      "explanation": "DLQ steps."
    },
    {
      "section": "Retry mechanisms",
      "question": "Why use retries?",
      "options": ["To recover from temporary failures safely", "To duplicate messages on purpose for safety", "To slow producers down when consumers lag", "To clear out poison messages automatically"],
      "correct": 0,
      "explanation": "Course answer."
    },
    {
      "section": "Retry mechanisms",
      "question": "What is the danger of unlimited retries?",
      "options": [
        "Messages get smaller",
        "Queues get faster",
        "Consumers stop",
        "Processing loops"
      ],
      "correct": 3,
      "explanation": "Loops."
    },
    {
      "section": "Retry mechanisms",
      "question": "In the recommended pattern, when is the first retry?",
      "options": [
        "After a short delay",
        "Immediately and forever",
        "After a week",
        "Never"
      ],
      "correct": 0,
      "explanation": "Short delay first."
    },
    {
      "section": "Retry mechanisms",
      "question": "What happens to the delay for later retries?",
      "options": [
        "It increases",
        "It stays at zero",
        "It decreases",
        "It becomes random"
      ],
      "correct": 0,
      "explanation": "Back off."
    },
    {
      "section": "Retry mechanisms",
      "question": "What does the recommended pattern do with the number of retries?",
      "options": [
        "Makes it unlimited",
        "Sets it to zero",
        "Doubles it every hour forever",
        "Limits it to a maximum"
      ],
      "correct": 3,
      "explanation": "Max retries."
    },
    {
      "section": "Retry mechanisms",
      "question": "Where do permanently failing messages go?",
      "options": [
        "Back to the producer",
        "To every consumer",
        "To a dead-letter destination",
        "To the transmission queue"
      ],
      "correct": 2,
      "explanation": "DLQ."
    },
    {
      "section": "Retry mechanisms",
      "question": "When should support staff be alerted?",
      "options": [
        "When intervention is required",
        "Never",
        "On every successful message",
        "Only weekly"
      ],
      "correct": 0,
      "explanation": "Alerting."
    },
    {
      "section": "Retry mechanisms",
      "question": "Which retry schedule follows the recommended pattern?",
      "options": ["Retry instantly, with no limit at all", "Retry every 1 ms until it succeeds", "One single retry after 30 days", "1 s, 5 s, 30 s, then DLQ and alert"],
      "correct": 3,
      "explanation": "Increasing, limited."
    },
    {
      "section": "Retry mechanisms",
      "question": "A database is briefly unavailable for 20 seconds. Which mechanism handles this without losing messages?",
      "options": [
        "Discarding the messages",
        "Retries with increasing delay",
        "Deleting the queue",
        "Unlimited instant retries"
      ],
      "correct": 1,
      "explanation": "Temporary failure."
    },
    {
      "section": "Retry mechanisms",
      "question": "A message has an invalid customer ID and will never succeed. What should the retry policy eventually do?",
      "options": ["Move it to a DLQ and alert support", "Keep retrying it until it succeeds", "Delete it silently to unblock others", "Broadcast it to every consumer"],
      "correct": 0,
      "explanation": "Permanent failure."
    },
    {
      "section": "Monitoring messaging systems",
      "question": "Which metric is listed for IBM MQ?",
      "options": [
        "Consumer lag",
        "Under-replicated partitions",
        "Queue depth",
        "Journal activity"
      ],
      "correct": 2,
      "explanation": "IBM MQ metrics."
    },
    {
      "section": "Monitoring messaging systems",
      "question": "Which metrics does the course list for IBM MQ?",
      "options": ["Consumer lag and partition health", "Message age and journal activity", "Broker availability, and nothing else", "Depth, channels, connections, uncommitted"],
      "correct": 3,
      "explanation": "IBM MQ."
    },
    {
      "section": "Monitoring messaging systems",
      "question": "Which metric is listed for MSMQ?",
      "options": [
        "Consumer lag",
        "Channel status",
        "Under-replicated partitions",
        "Message age"
      ],
      "correct": 3,
      "explanation": "MSMQ metrics."
    },
    {
      "section": "Monitoring messaging systems",
      "question": "Which metrics does the course list for MSMQ?",
      "options": ["Consumer lag and partition health", "Channel status, and nothing else", "Uncommitted messages, and nothing else", "Count, age, service, journal and DLQ"],
      "correct": 3,
      "explanation": "MSMQ."
    },
    {
      "section": "Monitoring messaging systems",
      "question": "Which metric is listed for Kafka?",
      "options": ["Message age on the queue", "Channel status per link", "Journal activity per queue", "Under-replicated partitions"],
      "correct": 3,
      "explanation": "Kafka metrics."
    },
    {
      "section": "Monitoring messaging systems",
      "question": "Which metrics does the course list for Kafka?",
      "options": ["Queue depth and channel status per manager", "Message age and journal activity per queue", "Lag, brokers, partitions, replication, throughput", "Service status and uncommitted messages only"],
      "correct": 2,
      "explanation": "Kafka."
    },
    {
      "section": "Monitoring messaging systems",
      "question": "Which technology's monitoring includes 'uncommitted messages'?",
      "options": [
        "Kafka",
        "IBM MQ",
        "MSMQ",
        "None"
      ],
      "correct": 1,
      "explanation": "IBM MQ."
    },
    {
      "section": "Practical lab: troubleshooting",
      "question": "In the troubleshooting lab, what is unavailable?",
      "options": [
        "The order application",
        "The order-processing service",
        "The broker",
        "The network"
      ],
      "correct": 1,
      "explanation": "Scenario."
    },
    {
      "section": "Practical lab: troubleshooting",
      "question": "In the troubleshooting lab, what happens to new orders when the queue reaches capacity?",
      "options": ["They're processed instantly", "The consumer auto-starts", "Nothing changes at all", "Puts fail (queue full) or reroute"],
      "correct": 3,
      "explanation": "Capacity limits."
    },
    {
      "section": "Lab model answer",
      "question": "How do you tell messages are building up while the consumer is down?",
      "options": ["Queue depth falling steadily", "Rising depth, or rising Kafka lag", "Producer CPU climbing", "The topic name changing"],
      "correct": 1,
      "explanation": "Model answer."
    },
    {
      "section": "Lab model answer",
      "question": "How do you confirm processing has resumed?",
      "options": ["Queue depth keeps climbing", "Depth falls as messages process", "The producer restarts on its own", "The dead-letter queue fills up"],
      "correct": 1,
      "explanation": "Model answer."
    }
  ]
};
