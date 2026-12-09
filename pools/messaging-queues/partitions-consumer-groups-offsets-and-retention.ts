import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "partitions-consumer-groups-offsets-and-retention",
  "idPrefix": "msg.partitions",
  "questions": [
    {
      "section": "Understanding Kafka partitions",
      "question": "What do partitions do to a topic?",
      "options": [
        "Merge it with other topics",
        "Delete old events",
        "Encrypt it",
        "Divide it into smaller ordered sequences"
      ],
      "correct": 3,
      "explanation": "Partitions."
    },
    {
      "section": "Understanding Kafka partitions",
      "question": "How do partitions help Kafka scale?",
      "options": [
        "They reduce the number of events",
        "They remove the need for brokers",
        "They spread storage and processing across brokers",
        "They make topics single-threaded"
      ],
      "correct": 2,
      "explanation": "Distribution."
    },
    {
      "section": "Understanding Kafka partitions",
      "question": "In the course example, which partition holds orders 1001 and 1004?",
      "options": [
        "Partition 1",
        "Partition 2",
        "Partition 0",
        "All partitions"
      ],
      "correct": 2,
      "explanation": "Example.",
      "code": "Topic: orders\n\nPartition 0\n  Order 1001\n  Order 1004\n\nPartition 1\n  Order 1002\n  Order 1005\n\nPartition 2\n  Order 1003\n  Order 1006"
    },
    {
      "section": "Understanding Kafka partitions",
      "question": "In the course example, which partition holds order 1005?",
      "options": [
        "Partition 0",
        "Partition 2",
        "Partition 1",
        "None"
      ],
      "correct": 2,
      "explanation": "Example."
    },
    {
      "section": "Understanding Kafka partitions",
      "question": "Is each event stored in every partition of the topic?",
      "options": [
        "No, each event lands in one partition",
        "Yes, all of them",
        "Only in partition 0",
        "Only in the last partition"
      ],
      "correct": 0,
      "explanation": "One partition per record."
    },
    {
      "section": "Partition rules to remember",
      "question": "Where is ordering guaranteed in Kafka?",
      "options": [
        "Across the whole topic",
        "Within a partition",
        "Across all topics",
        "Across consumer groups"
      ],
      "correct": 1,
      "explanation": "Rule 1."
    },
    {
      "section": "Partition rules to remember",
      "question": "With the default keyed partitioning, where do records with the same key go?",
      "options": [
        "Normally to the same partition",
        "To random partitions",
        "To every partition",
        "To a dead-letter topic"
      ],
      "correct": 0,
      "explanation": "Rule 2."
    },
    {
      "section": "Partition rules to remember",
      "question": "All events for customer 42 must stay in order. What should you do?",
      "options": [
        "Use the customer ID as the record key",
        "Use a random key",
        "Use many topics",
        "Turn off retention"
      ],
      "correct": 0,
      "explanation": "Same key, same partition."
    },
    {
      "section": "Partition rules to remember",
      "question": "A topic has 3 partitions and a consumer group has 5 consumers. How many are actively consuming?",
      "options": [
        "5",
        "1",
        "15",
        "3; the extra 2 sit idle"
      ],
      "correct": 3,
      "explanation": "Rule 3."
    },
    {
      "section": "Partition rules to remember",
      "question": "Can a consumer group actively use more consumers than the topic has partitions?",
      "options": [
        "Yes, unlimited",
        "Only on weekends",
        "Only with replication factor 1",
        "No"
      ],
      "correct": 3,
      "explanation": "Rule 3."
    },
    {
      "section": "Partition rules to remember",
      "question": "What can adding partitions to an existing topic affect?",
      "options": [
        "Nothing at all",
        "The broker's IP address",
        "The topic name",
        "Ordering and how keys are distributed"
      ],
      "correct": 3,
      "explanation": "Rule 4."
    },
    {
      "section": "Partition rules to remember",
      "question": "Why might you add partitions to a topic?",
      "options": [
        "To guarantee global ordering",
        "To delete old events",
        "To reduce consumers",
        "To increase parallelism"
      ],
      "correct": 3,
      "explanation": "Rule 4."
    },
    {
      "section": "Partition rules to remember",
      "question": "Processing is too slow with 3 partitions and 3 consumers. What does adding a 4th consumer do?",
      "options": [
        "Doubles throughput",
        "Breaks the topic",
        "Nothing useful; it sits idle without a 4th partition",
        "Deletes events"
      ],
      "correct": 2,
      "explanation": "Partition limit."
    },
    {
      "section": "Partition rules to remember",
      "question": "Events for order 1001 are sent without a key and land in different partitions. What's at risk?",
      "options": [
        "Their persistence",
        "The broker's health",
        "The topic name",
        "Their processing order"
      ],
      "correct": 3,
      "explanation": "Ordering across partitions."
    },
    {
      "section": "Understanding Kafka consumer groups",
      "question": "What does a consumer group let several consumer instances do?",
      "options": [
        "Share the processing work of a topic",
        "Each read every event twice",
        "Write to the topic",
        "Delete partitions"
      ],
      "correct": 0,
      "explanation": "Sharing work."
    },
    {
      "section": "Understanding Kafka consumer groups",
      "question": "In the course example, which partition does Consumer 2 of order-processors read?",
      "options": [
        "Partition 0",
        "Partition 2",
        "Partition 1",
        "All three"
      ],
      "correct": 2,
      "explanation": "Example.",
      "code": "Consumer Group: order-processors\n\nConsumer 1 -> Partition 0\nConsumer 2 -> Partition 1\nConsumer 3 -> Partition 2"
    },
    {
      "section": "Understanding Kafka consumer groups",
      "question": "What is the name of the course's example consumer group?",
      "options": [
        "order-processors",
        "orders",
        "QM1",
        "OrderQueue"
      ],
      "correct": 0,
      "explanation": "Example."
    },
    {
      "section": "Understanding Kafka consumer groups",
      "question": "Within one consumer group, how many consumers read a given partition at a time?",
      "options": [
        "All of them",
        "None",
        "Two",
        "One"
      ],
      "correct": 3,
      "explanation": "One per partition."
    },
    {
      "section": "Understanding Kafka consumer groups",
      "question": "Which Kafka feature lets multiple independent applications consume the same topic?",
      "options": [
        "One shared offset for all consumers",
        "MSMQ private queues",
        "IBM MQ channels",
        "Separate consumer groups"
      ],
      "correct": 3,
      "explanation": "Course quiz answer."
    },
    {
      "section": "Understanding Kafka consumer groups",
      "question": "A second consumer group subscribes to the orders topic. What does it get?",
      "options": [
        "Its own independent processing of the retained events",
        "Nothing, the first group consumed them",
        "Half the events",
        "Only new events of the first group"
      ],
      "correct": 0,
      "explanation": "Independent groups."
    },
    {
      "section": "Understanding Kafka consumer groups",
      "question": "Payment and analytics both need every order event. How should they consume?",
      "options": [
        "In separate consumer groups",
        "In the same consumer group",
        "From one shared consumer",
        "By reading each other's databases"
      ],
      "correct": 0,
      "explanation": "Each group gets everything."
    },
    {
      "section": "Understanding Kafka consumer groups",
      "question": "Two instances of the payment service share the work on the orders topic. How should they be set up?",
      "options": [
        "In the same consumer group",
        "In different consumer groups",
        "As producers",
        "On different topics"
      ],
      "correct": 0,
      "explanation": "Same group shares work."
    },
    {
      "section": "Understanding Kafka consumer groups",
      "question": "Do IBM MQ or MSMQ have Kafka-style consumer groups?",
      "options": [
        "Yes, both",
        "Only MSMQ",
        "Only IBM MQ",
        "No"
      ],
      "correct": 3,
      "explanation": "Kafka-specific."
    },
    {
      "section": "Understanding Kafka offsets",
      "question": "What does an offset identify?",
      "options": [
        "The position of a record within a partition",
        "A broker's address",
        "A consumer's password",
        "A topic's policy"
      ],
      "correct": 0,
      "explanation": "Offset."
    },
    {
      "section": "Understanding Kafka offsets",
      "question": "In the course example, which order is at offset 2 of partition 0?",
      "options": [
        "Order 1001",
        "Order 1004",
        "Order 1010",
        "Order 1007"
      ],
      "correct": 3,
      "explanation": "Example.",
      "code": "Partition 0\n\nOffset 0 -> Order 1001\nOffset 1 -> Order 1004\nOffset 2 -> Order 1007\nOffset 3 -> Order 1010"
    },
    {
      "section": "Understanding Kafka offsets",
      "question": "What offset does the first record in a partition have?",
      "options": [
        "1",
        "-1",
        "0",
        "9092"
      ],
      "correct": 2,
      "explanation": "Starts at 0."
    },
    {
      "section": "Understanding Kafka offsets",
      "question": "How do consumers track how far they've read?",
      "options": [
        "Through offsets",
        "Through queue depth",
        "Through Active Directory",
        "Through channel status"
      ],
      "correct": 0,
      "explanation": "Offsets."
    },
    {
      "section": "Understanding Kafka offsets",
      "question": "A consumer fails and restarts. Where can it resume?",
      "options": [
        "Always from offset 0",
        "From its committed offset, subject to configuration and retention",
        "From a random position",
        "It can't resume"
      ],
      "correct": 1,
      "explanation": "Committed offset."
    },
    {
      "section": "Understanding Kafka offsets",
      "question": "Are offsets unique across the whole topic?",
      "options": [
        "Yes, global across partitions",
        "Only for keyed records",
        "No, they're positions within each partition",
        "Only in partition 0"
      ],
      "correct": 2,
      "explanation": "Per partition."
    },
    {
      "section": "Understanding Kafka offsets",
      "question": "A consumer committed offset 3 in partition 0 and restarts. What does it read next?",
      "options": [
        "Offset 0 again",
        "The record after offset 3 (offset 4 onwards)",
        "Nothing",
        "Only partition 1"
      ],
      "correct": 1,
      "explanation": "Resume after committed position."
    },
    {
      "section": "Understanding Kafka offsets",
      "question": "If committed offsets point to records that retention already deleted, what's affected?",
      "options": [
        "The broker's IP address",
        "Where the consumer can resume",
        "The topic name",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Subject to retention."
    },
    {
      "section": "Kafka retention",
      "question": "How long does Kafka keep events?",
      "options": [
        "Until one consumer reads them",
        "According to topic and broker retention configuration",
        "Forever, always",
        "For exactly one hour"
      ],
      "correct": 1,
      "explanation": "Retention config."
    },
    {
      "section": "Kafka retention",
      "question": "Which is a Kafka retention concept from the course?",
      "options": [
        "Queue depth",
        "Channel status",
        "Retention time",
        "Active Directory"
      ],
      "correct": 2,
      "explanation": "Retention concepts."
    },
    {
      "section": "Kafka retention",
      "question": "Which retention concept limits a topic by how much data it holds?",
      "options": [
        "Retention colour",
        "Consumer lag",
        "Replication factor",
        "Retention size"
      ],
      "correct": 3,
      "explanation": "Size-based."
    },
    {
      "section": "Kafka retention",
      "question": "Which retention concept keeps the latest value per key?",
      "options": [
        "Log compaction",
        "Retention time",
        "Replication",
        "Partitioning"
      ],
      "correct": 0,
      "explanation": "Compaction."
    },
    {
      "section": "Kafka retention",
      "question": "Does consuming an event remove it from a Kafka topic?",
      "options": [
        "No",
        "Yes",
        "Only for the first consumer group",
        "Only with --from-beginning"
      ],
      "correct": 0,
      "explanation": "Course warning."
    },
    {
      "section": "Kafka retention",
      "question": "What makes event replay possible in Kafka?",
      "options": [
        "Events stay in the topic until retention removes them",
        "Producers resend everything",
        "Consumers keep copies",
        "Brokers email events"
      ],
      "correct": 0,
      "explanation": "Retention enables replay."
    },
    {
      "section": "Kafka retention",
      "question": "What is the biggest difference between a Kafka topic and a traditional queue?",
      "options": [
        "A received queue message is gone; a consumed Kafka event stays until retention removes it",
        "Kafka can't store events",
        "Queues keep messages forever",
        "There is no difference"
      ],
      "correct": 0,
      "explanation": "Key difference."
    },
    {
      "section": "Kafka retention",
      "question": "Is record deletion in Kafka triggered by consumers reading records?",
      "options": [
        "Yes",
        "Only for keyed records",
        "No, by retention policies",
        "Only on Windows"
      ],
      "correct": 2,
      "explanation": "Retention deletes."
    },
    {
      "section": "Consumer lag",
      "question": "What is consumer lag?",
      "options": [
        "The difference between the latest records available and the consumer's progress",
        "The broker's network delay",
        "The time to create a topic",
        "The number of partitions"
      ],
      "correct": 0,
      "explanation": "Course definition."
    },
    {
      "section": "Consumer lag",
      "question": "What does rising consumer lag mean?",
      "options": [
        "Consumers are ahead of producers",
        "The topic is empty",
        "Consumers are falling behind producers",
        "Retention is too long"
      ],
      "correct": 2,
      "explanation": "Falling behind."
    },
    {
      "section": "Consumer lag",
      "question": "What should a support engineer investigate if Kafka consumer lag increases?",
      "options": [
        "The computer wallpaper",
        "Consumer processing rate and partition assignment",
        "The source code editor theme",
        "The database table colour"
      ],
      "correct": 1,
      "explanation": "Course quiz answer."
    },
    {
      "section": "Consumer lag",
      "question": "Latest offset is 500, the consumer's committed offset is 450. Roughly how far behind is it?",
      "options": [
        "500 records",
        "950 records",
        "0 records",
        "About 50 records"
      ],
      "correct": 3,
      "explanation": "Lag = latest − committed."
    },
    {
      "section": "Consumer lag",
      "question": "Lag rises during a sale and the group already has as many consumers as partitions. What helps scale further?",
      "options": [
        "More partitions (with more consumers) or faster processing",
        "More idle consumers",
        "Shorter topic names",
        "A new broker IP"
      ],
      "correct": 0,
      "explanation": "Partition limit."
    },
    {
      "section": "Consumer lag",
      "question": "Lag is zero and stays flat. What does that mean?",
      "options": [
        "Consumers are broken",
        "The topic is deleted",
        "Retention is off",
        "Consumers are keeping up with producers"
      ],
      "correct": 3,
      "explanation": "Healthy."
    },
    {
      "section": "Why should you know this?",
      "question": "Which Kafka ideas are most often confused by people who only know traditional queues?",
      "options": [
        "Brokers and clusters only",
        "Headers and payloads",
        "Producers and topics only",
        "Partitions, consumer groups and offsets"
      ],
      "correct": 3,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A consumer crashes and carries on from where it stopped instead of starting over. Which concept makes this work?",
      "options": [
        "Replication factor",
        "Retention size",
        "Log compaction",
        "Committed offsets"
      ],
      "correct": 3,
      "explanation": "Use case 3."
    },
    {
      "section": "Understanding Kafka consumer groups",
      "question": "A consumer in a group crashes. What happens to its partition?",
      "options": [
        "It's reassigned to another consumer in the group",
        "It's deleted",
        "Its events are lost",
        "Nothing ever reads it again"
      ],
      "correct": 0,
      "explanation": "Rebalance."
    },
    {
      "section": "Partition rules to remember",
      "question": "To get global ordering across all orders, what would you need?",
      "options": [
        "A single partition, which limits parallelism",
        "More partitions",
        "More consumer groups",
        "A longer retention time"
      ],
      "correct": 0,
      "explanation": "Trade-off."
    },
    {
      "section": "Kafka retention",
      "question": "A new analytics team wants to process the last 7 days of orders. What makes that possible?",
      "options": [
        "Persistence in MSMQ",
        "Retention of at least 7 days on the topic",
        "An IBM MQ channel",
        "Deleting offsets"
      ],
      "correct": 1,
      "explanation": "Replay within retention."
    }
  ]
};
