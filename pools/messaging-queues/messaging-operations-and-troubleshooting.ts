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
      "options": [
        "They always crash the server",
        "They're always logged in red",
        "They only happen at night",
        "They're often silent: the producer reports success while messages pile up or fail elsewhere"
      ],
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
      "options": [
        "A consumer that crashed at 8 am",
        "A new producer",
        "A broker upgrade",
        "A renamed topic"
      ],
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
      "options": [
        "The producer's font",
        "The queue's name",
        "Consumer availability and processing rate",
        "The broker's licence"
      ],
      "correct": 2,
      "explanation": "Course table."
    },
    {
      "section": "Common messaging issues",
      "question": "Messages aren't arriving. What do you investigate?",
      "options": [
        "Consumer lag only",
        "Routing, connectivity and the destination",
        "Payload colours",
        "Retention size"
      ],
      "correct": 1,
      "explanation": "Course table."
    },
    {
      "section": "Common messaging issues",
      "question": "The same message was processed more than once. What do you investigate?",
      "options": [
        "Queue name length",
        "Retry and acknowledgement logic",
        "Broker hostname",
        "Topic colour"
      ],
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
      "options": [
        "The payload and application errors",
        "Channel status",
        "Partition count",
        "Active Directory"
      ],
      "correct": 0,
      "explanation": "Course table."
    },
    {
      "section": "Common messaging issues",
      "question": "What is consumer lag?",
      "options": [
        "Kafka consumers being behind producers",
        "A slow producer",
        "A stopped IBM MQ channel",
        "A full MSMQ queue"
      ],
      "correct": 0,
      "explanation": "Consumer lag."
    },
    {
      "section": "Common messaging issues",
      "question": "For consumer lag, what do you investigate?",
      "options": [
        "Consumer throughput and partition assignment",
        "Queue path format",
        "Active Directory",
        "TLS certificates only"
      ],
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
      "options": [
        "Consumer lag",
        "Payload schema",
        "Retention size",
        "Channel status and logs"
      ],
      "correct": 3,
      "explanation": "Course table."
    },
    {
      "section": "Common messaging issues",
      "question": "Access denied on a queue. What do you investigate?",
      "options": [
        "Consumer lag",
        "Message ordering",
        "Retention time",
        "User permissions and queue access"
      ],
      "correct": 3,
      "explanation": "Course table."
    },
    {
      "section": "Common messaging issues",
      "question": "What is a serialization error?",
      "options": [
        "The queue is full",
        "The payload can't be interpreted",
        "The channel stopped",
        "The broker is down"
      ],
      "correct": 1,
      "explanation": "Serialization."
    },
    {
      "section": "Common messaging issues",
      "question": "For a serialization error, what do you investigate?",
      "options": [
        "The message schema and format",
        "Queue depth",
        "Partition assignment",
        "User permissions"
      ],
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
      "options": [
        "Every successful message",
        "Producer source code",
        "Messages that can't be delivered or processed through the normal route",
        "Consumer passwords"
      ],
      "correct": 2,
      "explanation": "DLQ."
    },
    {
      "section": "Dead-letter queues",
      "question": "A payment message is sent to a queue that doesn't exist. Where might it go?",
      "options": [
        "To a dead-letter queue, depending on configuration",
        "Directly to the consumer",
        "To every queue",
        "It's always deleted"
      ],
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
      "options": [
        "Nothing",
        "Delete the queue",
        "Double the retries",
        "Correct the underlying issue"
      ],
      "correct": 3,
      "explanation": "Step 4."
    },
    {
      "section": "Dead-letter queues",
      "question": "After fixing the cause, what decision do you make about the message?",
      "options": [
        "Whether to rename the broker",
        "Whether to delete all messages",
        "Whether to add partitions",
        "Whether to safely reprocess or discard it"
      ],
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
      "options": [
        "Payments can't be reprocessed",
        "DLQs encrypt payments",
        "It might cause a duplicate charge if part of it already succeeded",
        "It's always safe"
      ],
      "correct": 2,
      "explanation": "Safely reprocess or discard."
    },
    {
      "section": "Dead-letter queues",
      "question": "Put in order: correct the issue, identify the message, record the resolution, review the reason code.",
      "options": [
        "Record, correct, identify, review",
        "Correct, identify, record, review",
        "Review, record, identify, correct",
        "Identify, review reason code, correct the issue, record the resolution"
      ],
      "correct": 3,
      "explanation": "DLQ steps."
    },
    {
      "section": "Retry mechanisms",
      "question": "Why use retries?",
      "options": [
        "To recover from temporary processing failures without losing messages",
        "To duplicate messages on purpose",
        "To slow producers down",
        "To delete poison messages"
      ],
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
      "options": [
        "0 s forever",
        "Retry every 1 ms with no limit",
        "One retry after 30 days",
        "1 s, 5 s, 30 s, then dead-letter and alert"
      ],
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
      "options": [
        "Move it to a dead-letter destination and alert support",
        "Retry it forever",
        "Silently delete it",
        "Send it to all consumers"
      ],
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
      "options": [
        "Consumer lag and partitions",
        "Message age and journal",
        "Broker availability only",
        "Queue depth, channel status, connection failures and uncommitted messages"
      ],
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
      "options": [
        "Consumer lag and partitions",
        "Channel status only",
        "Uncommitted messages only",
        "Queue message count, message age, service status, journal and dead-letter activity"
      ],
      "correct": 3,
      "explanation": "MSMQ."
    },
    {
      "section": "Monitoring messaging systems",
      "question": "Which metric is listed for Kafka?",
      "options": [
        "Message age",
        "Channel status",
        "Journal activity",
        "Under-replicated partitions"
      ],
      "correct": 3,
      "explanation": "Kafka metrics."
    },
    {
      "section": "Monitoring messaging systems",
      "question": "Which metrics does the course list for Kafka?",
      "options": [
        "Queue depth and channel status",
        "Message age and journal",
        "Consumer lag, broker availability, partition health, under-replicated partitions and throughput",
        "Service status only"
      ],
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
      "options": [
        "They are processed instantly",
        "The consumer starts automatically",
        "Nothing changes",
        "New puts fail with a queue-full error or are redirected, depending on configuration"
      ],
      "correct": 3,
      "explanation": "Capacity limits."
    },
    {
      "section": "Lab model answer",
      "question": "How do you tell messages are building up while the consumer is down?",
      "options": [
        "Falling queue depth",
        "Rising queue depth, or rising consumer lag in Kafka",
        "The producer's CPU",
        "The topic name"
      ],
      "correct": 1,
      "explanation": "Model answer."
    },
    {
      "section": "Lab model answer",
      "question": "How do you confirm processing has resumed?",
      "options": [
        "Queue depth keeps rising",
        "Queue depth falls and messages are being processed",
        "The producer restarts",
        "The DLQ fills up"
      ],
      "correct": 1,
      "explanation": "Model answer."
    }
  ]
};
