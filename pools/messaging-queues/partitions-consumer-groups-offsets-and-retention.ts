import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "partitions-consumer-groups-offsets-and-retention",
  "idPrefix": "msg.partitions",
  "questions": ([
    {
      "section": "Understanding Kafka partitions",
      "question": "What do partitions do to a topic?",
      "options": ["Merge it with other topics", "Delete the oldest events", "Encrypt the topic's data", "Split it into ordered logs"],
      "correct": 3,
      "explanation": "Partitions."
    },
    {
      "section": "Understanding Kafka partitions",
      "question": "How do partitions help Kafka scale?",
      "options": ["They reduce the event count", "They remove the need for brokers", "They spread load across brokers", "They make topics single-threaded"],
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
      "options": ["No — each goes to one partition", "Yes — it's copied to all of them", "Only into partition 0", "Only into the last partition"],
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
      "options": ["Use the customer ID as the key", "Use a random key per event", "Use a separate topic per event", "Turn off retention for it"],
      "correct": 0,
      "explanation": "Same key, same partition."
    },
    {
      "section": "Partition rules to remember",
      "question": "A topic has 3 partitions and a consumer group has 5 consumers. How many are actively consuming?",
      "options": ["All 5 consume in parallel", "Only 1 consumes at a time", "15, one per pair", "3; the extra 2 sit idle"],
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
      "options": ["Nothing at all", "The broker's IP address", "The topic's name", "Ordering and key spread"],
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
      "options": ["It doubles throughput", "It breaks the topic", "Nothing — it sits idle", "It deletes events"],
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
      "options": ["Share a topic's processing work", "Each read every event twice", "Write events to the topic", "Delete partitions as they go"],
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
      "options": ["Its own independent read of retained events", "Nothing — the first group used them up", "Half the events, split with the first group", "Only events the first group skipped"],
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
      "options": ["A record's position in a partition", "A broker's network address", "A consumer's password", "A topic's retention policy"],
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
      "options": ["Always from offset 0 of the partition", "Its committed offset, within retention", "The latest offset, skipping everything", "It can't resume once it has failed"],
      "correct": 1,
      "explanation": "Committed offset."
    },
    {
      "section": "Understanding Kafka offsets",
      "question": "Are offsets unique across the whole topic?",
      "options": ["Yes — global across the topic", "Only for keyed records", "No — per partition", "Only in partition 0"],
      "correct": 2,
      "explanation": "Per partition."
    },
    {
      "section": "Understanding Kafka offsets",
      "question": "A consumer committed offset 3 in partition 0 and restarts. What does it read next?",
      "options": ["Offset 0 again, from the start", "The record after it — offset 4 on", "Nothing until a new commit", "Only records in partition 1"],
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
      "options": ["Until one consumer has read them", "Per topic and broker retention settings", "Forever — Kafka never deletes events", "Until every consumer group commits"],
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
      "options": ["Events stay until retention removes them", "Producers resend every event on request", "Consumers keep their own copies", "Brokers forward events to an archive"],
      "correct": 0,
      "explanation": "Retention enables replay."
    },
    {
      "section": "Kafka retention",
      "question": "What is the biggest difference between a Kafka topic and a traditional queue?",
      "options": ["A read queue message is gone; Kafka events stay until retention", "A Kafka topic can't store events once they're consumed", "Queues keep messages forever; Kafka deletes on read", "There's no real difference between the two"],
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
      "options": ["Latest records minus the consumer's progress", "The broker's network round-trip delay", "The time it takes to create a topic", "The number of partitions in the topic"],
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
      "options": ["The producer's batch size and linger settings", "Consumer processing rate and partition assignment", "The topic's name, description and owner", "The broker's licence version and support plan"],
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
      "options": ["More partitions (and consumers) or faster processing", "More consumers, even beyond the partition count", "Shorter topic names to reduce overhead", "A new IP address for the busiest broker"],
      "correct": 0,
      "explanation": "Partition limit."
    },
    {
      "section": "Consumer lag",
      "question": "Lag is zero and stays flat. What does that mean?",
      "options": ["The consumers are broken", "The topic was deleted", "Retention is switched off", "Consumers keep up"],
      "correct": 3,
      "explanation": "Healthy."
    },
    {
      "section": "Why should you know this?",
      "question": "Which Kafka ideas are most often confused by people who only know traditional queues?",
      "options": ["Brokers and clusters only", "Headers and payloads", "Producers and topics only", "Partitions, groups, offsets"],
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
      "options": ["It's reassigned within the group", "The partition is deleted", "Its events are lost", "It's never read again"],
      "correct": 0,
      "explanation": "Rebalance."
    },
    {
      "section": "Partition rules to remember",
      "question": "To get global ordering across all orders, what would you need?",
      "options": ["One partition, limiting parallelism", "More partitions, one per order", "More consumer groups reading", "A longer retention period"],
      "correct": 0,
      "explanation": "Trade-off."
    },
    {
      "section": "Kafka retention",
      "question": "A new analytics team wants to process the last 7 days of orders. What makes that possible?",
      "options": ["MSMQ persistence on the topic", "Retention of 7+ days on the topic", "An IBM MQ channel to the topic", "Resetting the group's offsets only"],
      "correct": 1,
      "explanation": "Replay within retention."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Understanding Kafka partitions","question":"How many payments does this topic hold in total?","options":["3","7","9","6"],"correct":3,"explanation":"Each payment lands in exactly one partition, so the topic holds 3 + 2 + 1 = 6; nothing is copied into every partition.","code":"Topic: payments\nPartition 0\n  Payment 501\n  Payment 504\n  Payment 507\nPartition 1\n  Payment 502\n  Payment 505\nPartition 2\n  Payment 503"},
    {"section":"Understanding Kafka partitions","question":"The orders topic's three partitions are stored on three different brokers. What benefit does the lesson tie to this?","options":["Every event is copied to every broker","Ordering holds across the whole topic","Storage and processing spread across brokers","Each broker gets its own consumer group"],"correct":2,"explanation":"Partitions divide a topic into smaller ordered sequences and help Kafka spread storage and processing across brokers."},
    {"section":"Understanding Kafka partitions","question":"A consumer reads only partition 2 of this topic. What does it see, in order?","options":["Order 1006, then 1003","Order 1003, then 1006","Order 1001, then 1004","Only order 1003"],"correct":1,"explanation":"Partition 2 is its own ordered sequence holding 1003 and then 1006; the other orders are in partitions 0 and 1.","code":"Topic: orders\nPartition 0\n  Order 1001\n  Order 1004\nPartition 1\n  Order 1002\n  Order 1005\nPartition 2\n  Order 1003\n  Order 1006"},
    {"section":"Understanding Kafka partitions","question":"Using this layout, which pair's processing order is guaranteed?","options":["1001 before 1002","1002 before 1003","1001 before 1004","1004 before 1005"],"correct":2,"explanation":"Ordering is guaranteed within a partition only; 1001 and 1004 share partition 0, while every other pair spans two partitions.","code":"Topic: orders\nPartition 0: Order 1001, Order 1004\nPartition 1: Order 1002, Order 1005\nPartition 2: Order 1003, Order 1006\n(one consumer per partition, all running at once)"},
    {"section":"Understanding Kafka partitions","question":"According to the lesson, what is each partition of a topic?","options":["A full copy of the whole topic","A smaller ordered sequence","A separate topic of its own","A consumer's private queue"],"correct":1,"explanation":"Partitions divide a topic into smaller ordered sequences; each order lands in one of them."},
    {"section":"Understanding Kafka partitions","question":"With the partitions from the lesson's example, does this consumer output break any Kafka ordering guarantee?","options":["Yes: 1002 came before 1001","Yes: the topic must be read in order","No: each partition is still in order","No: Kafka has no ordering at all"],"correct":2,"explanation":"Partition 0 gives 1001 then 1004, partition 1 gives 1002 then 1005, partition 2 gives 1003 then 1006, and all three hold here; across partitions there is no guarantee.","code":"consumer output, reading all 3 partitions:\nOrder 1002\nOrder 1001\nOrder 1003\nOrder 1005\nOrder 1004\nOrder 1006"},
    {"section":"Partition rules to remember","question":"Where does customer-42's OrderPaid event normally go?","options":["Partition 0","Partition 1","Partition 2","Any of them"],"correct":2,"explanation":"With the default keyed partitioning strategy, records with the same key normally go to the same partition, here partition 2.","code":"topic: orders, 3 partitions, default keyed partitioning\nkey=customer-42   OrderPlaced   -> partition 2\nkey=customer-7    OrderPlaced   -> partition 0\nkey=customer-42   OrderPaid     -> partition ?\n(the partition count has not changed)"},
    {"section":"Partition rules to remember","question":"How many consumers in billing are actively consuming?","options":["6 active, 0 idle","2 active, 4 idle","1 active, 5 idle","4 active, 2 idle"],"correct":3,"explanation":"A group can't actively use more consumers than the topic has partitions: 4 partitions means 4 active consumers, and 6 - 4 = 2 sit idle.","code":"Topic: invoices\nPartitions: 4\nConsumer Group: billing\nConsumers running: 6\n(no other groups read invoices)"},
    {"section":"Partition rules to remember","question":"Which partition rule from the lesson explains this change?","options":["Same key, same partition, forever","Ordering holds across the topic","More partitions can change key spread","Extra consumers sit idle"],"correct":2,"explanation":"Adding partitions can increase parallelism but may affect ordering and how keys are distributed, which is what happened to customer-42.","code":"Before: orders has 3 partitions\nkey=customer-42 always landed in partition 2\nChange: orders increased to 5 partitions\nAfter: key=customer-42 events land in partition 4\nOld customer-42 events are still in partition 2"},
    {"section":"Partition rules to remember","question":"Which statement is false?","options":["Same-key records normally share a partition","Consumers beyond the partition count sit idle","Ordering is guaranteed across the whole topic","Adding partitions can increase parallelism"],"correct":2,"explanation":"Ordering is guaranteed within a partition, not across the whole topic; the other three are the lesson's partition rules."},
    {"section":"Partition rules to remember","question":"What can go wrong here, and what does the lesson suggest?","options":["Nothing; the whole topic is ordered","Out of order; key events by customer ID","Events lost; add more consumers","Placed deleted; raise retention time"],"correct":1,"explanation":"With no key the events spread over partitions, and ordering only holds within one; keying by customer ID keeps a customer's events in one partition (use case 1).","code":"event                       key      partition\ncustomer-9 OrderPlaced      (none)   1\ncustomer-9 OrderPaid        (none)   0\ncustomer-9 OrderShipped     (none)   2\nthe consumer of partition 0 runs ahead of the others"},
    {"section":"Partition rules to remember","question":"Which strategy makes records with the same key normally share a partition?","options":["Round-robin with no keys","The default keyed partitioning","A random partition per record","One partition per consumer"],"correct":1,"explanation":"Rule 2: records with the same key normally go to the same partition with the default keyed partitioning strategy."},
    {"section":"Understanding Kafka consumer groups","question":"How many events does each group process in total?","options":["6 each","3 each","6, then 0 for analytics","2 for each group"],"correct":0,"explanation":"Each group independently processes the retained events with its own progress, so both process all 6; order-processors just splits them across 3 consumers.","code":"Topic: orders (3 partitions, 6 retained events)\nGroup order-processors:\n  Consumer 1 -> P0, Consumer 2 -> P1, Consumer 3 -> P2\nGroup analytics:\n  Consumer A -> P0, P1, P2"},
    {"section":"Understanding Kafka consumer groups","question":"Someone drew this plan for a 3-partition topic. What does the lesson say actually happens with the 4th consumer?","options":["Two consumers share partition 1","Kafka adds a fourth partition","Every consumer reads all three","One consumer sits idle"],"correct":3,"explanation":"A group cannot actively use more consumers than partitions; with 3 partitions each active consumer gets one and the extra consumer sits idle.","code":"Topic: orders\nPartitions: 3\nConsumer Group: order-processors\nConsumer 1 -> Partition 0\nConsumer 2 -> Partition 1\nConsumer 3 -> Partition 1\nConsumer 4 -> Partition 2"},
    {"section":"Understanding Kafka consumer groups","question":"Three payment instances must split the work on orders, and analytics must also see every order. How many consumer groups?","options":["1","2","3","4"],"correct":1,"explanation":"The payment instances share one group so they split the partitions; analytics needs its own group to process every event independently."},
    {"section":"Understanding Kafka consumer groups","question":"Why can analytics still read offsets 4 to 8?","options":["Each group has its own progress","order-processors must reset first","analytics borrows the other's offset","Records 4 to 8 were copied for it"],"correct":0,"explanation":"Another group processes the retained events independently with its own progress; order-processors reading them removed nothing.","code":"Topic: orders, partition 0, latest offset 9\ngroup order-processors committed offset: 9\ngroup analytics committed offset: 4\nboth groups read the same topic\nretention still keeps every one of these records"},
    {"section":"Understanding Kafka consumer groups","question":"In the lesson's example (3 partitions, group order-processors, 3 consumers), how many partitions is each consumer assigned?","options":["One","Two","Three","None until restarted"],"correct":0,"explanation":"With a 3-partition topic and the group order-processors, each consumer is assigned one partition."},
    {"section":"Understanding Kafka consumer groups","question":"Instance 3 was given the group name \"payment\" by mistake. What is the effect?","options":["It sits idle as an extra consumer","It shares the work with 1 and 2","It reads every event on its own","It can't read the topic at all"],"correct":2,"explanation":"A different group name is a separate consumer group, which processes all retained events independently, so payments get handled twice.","code":"payment-service instance 1    group: payments\npayment-service instance 2    group: payments\npayment-service instance 3    group: payment\nanalytics-service             group: analytics\ntopic orders has 3 partitions"},
    {"section":"Understanding Kafka offsets","question":"The consumer restarts after a crash. Which order does it resume from?","options":["Order 1001","Order 1004","Order 1010","Order 1007"],"correct":3,"explanation":"A restarted consumer resumes from its committed offset; offset 2 in partition 0 is Order 1007.","code":"Partition 0\nOffset 0 -> Order 1001\nOffset 1 -> Order 1004\nOffset 2 -> Order 1007\nOffset 3 -> Order 1010\n(the consumer's committed offset is 2)"},
    {"section":"Understanding Kafka offsets","question":"The group's committed offset is 1, but retention has deleted offsets 0 to 2. What is true?","options":["It resumes at offset 1 as normal","Retention restores offset 1 for it","It switches to reading partition 1","Offset 1 is gone; config decides"],"correct":3,"explanation":"Resuming from a committed offset is subject to consumer configuration and record retention; record 1 no longer exists, so the configuration decides where it starts.","code":"Partition 0 (after retention ran)\nOffset 3 -> Order 1010\nOffset 4 -> Order 1013\nOffset 5 -> Order 1016\n(group committed offset: 1)"},
    {"section":"Understanding Kafka offsets","question":"Two more orders are added to this partition. Which offsets do they get?","options":["4 and 5","5 and 6","0 and 1","3 and 4"],"correct":0,"explanation":"An offset is a record's position in its partition; positions 0 to 3 are taken, so the next two are 4 and 5.","code":"Partition 0\nOffset 0 -> Order 1001\nOffset 1 -> Order 1004\nOffset 2 -> Order 1007\nOffset 3 -> Order 1010"},
    {"section":"Understanding Kafka offsets","question":"From which offset does the consumer resume, and what is the consequence?","options":["7; nothing is repeated","0; the whole partition again","6; offset 6 is processed twice","5; two records are repeated"],"correct":2,"explanation":"It resumes from its committed offset, 6, and offset 6 was already processed before the crash, so it is processed again.","code":"10:00 consumer reads offset 5, processes it, commits offset 6\n10:01 consumer reads offset 6 and processes it\n10:01 consumer crashes before committing again\n10:05 consumer restarts\n(retention keeps all of these records)"},
    {"section":"Understanding Kafka offsets","question":"Besides record retention, what else does the lesson say affects resuming from a committed offset?","options":["Consumer configuration","The topic's name","The producer's batch size","The number of brokers"],"correct":0,"explanation":"A restarted consumer can resume from its committed offset, subject to consumer configuration and record retention."},
    {"section":"Understanding Kafka offsets","question":"A log line names no partition. Which orders could it refer to?","options":["Only 1004","1004, 1005 or 1006","Only 1002","1001, 1002 or 1003"],"correct":1,"explanation":"Offsets are positions within a partition, so every partition has an offset 1; without the partition it could be any of the three.","code":"Partition 0: offset 0 -> 1001, offset 1 -> 1004\nPartition 1: offset 0 -> 1002, offset 1 -> 1005\nPartition 2: offset 0 -> 1003, offset 1 -> 1006\nerror log: processing failed at offset 1\n(the log line has no partition number)"},
    {"section":"Understanding Kafka offsets","question":"Analytics wants to reprocess partition 0 starting at Order 1004. Which offset should it start from?","options":["0","1","2","1004"],"correct":1,"explanation":"An offset is the record's position in the partition, not its order number; Order 1004 sits at offset 1.","code":"Partition 0\nOffset 0 -> Order 1001\nOffset 1 -> Order 1004\nOffset 2 -> Order 1007\nOffset 3 -> Order 1010"},
    {"section":"Kafka retention","question":"Retention removes events older than 3 days. Which events can analytics read on Friday?","options":["1 to 200","None of them","1 to 100","101 to 200"],"correct":3,"explanation":"By Friday 09:00 Monday's events are 4 days old (past 3, removed) and Wednesday's are about 2 days old (kept).","code":"topic: clicks    retention time: 3 days\nMon 08:00   events 1 to 100 published\nWed 08:00   events 101 to 200 published\nFri 09:00   analytics starts from the earliest retained event\n(no other events were published)"},
    {"section":"Kafka retention","question":"Does the audit group get event 50 at 10:05?","options":["No: two groups already consumed it","Yes: reading didn't remove it","No: only the first group gets it","Only if analytics resets offsets"],"correct":1,"explanation":"Consuming an event does not remove it from a Kafka topic; it stays until retention removes it, so audit can read it too.","code":"topic orders, retention time 7 days\n10:00 order-processors reads and commits event 50\n10:02 analytics reads and commits event 50\n10:05 audit group joins and reads from the beginning\n(audit is a separate consumer group)"},
    {"section":"Kafka retention","question":"Which of these is NOT one of the lesson's key retention concepts?","options":["Log compaction","Retention size","Consumer offsets","Replication factor"],"correct":3,"explanation":"The key retention concepts are retention time, retention size, log compaction, record deletion and consumer offsets; replication factor is about copies, not retention."},
    {"section":"Kafka retention","question":"A team wants to replay last month's events, but the topic's retention time is 7 days. What happens?","options":["Older events are gone; replay can't reach them","It works, as reading never removes events","It works if the group resets its offset to 0","It works, but only for keyed events"],"correct":0,"explanation":"Events stay until retention removes them; consuming doesn't delete them, but retention does, so only the last 7 days can be replayed."},
    {"section":"Kafka retention","question":"Which statement about Kafka retention is false?","options":["Topic and broker configuration set it","Events stay until retention removes them","Log compaction is one of its concepts","Committing an offset deletes the event"],"correct":3,"explanation":"Consuming (and committing) does not remove an event from a Kafka topic; only retention does, which is what makes replay possible."},
    {"section":"Consumer lag","question":"What is the group's total lag?","options":["50","180","230","3680"],"correct":2,"explanation":"Lag per partition is 1200 - 1150 = 50, 980 - 980 = 0 and 1500 - 1320 = 180, so the total is 230.","code":"group: order-processors   topic: orders\npartition   end-offset   committed\n0           1200         1150\n1           980          980\n2           1500         1320\n(monitoring defines lag as end-offset minus committed)"},
    {"section":"Consumer lag","question":"What does this trend show, and what does the lesson say to look at?","options":["Falling behind: throughput, assignment","Caught up: no action needed at all","Producers stopped: check producers","Retention ran: check retention size"],"correct":0,"explanation":"Rising lag means consumers are falling behind producers; the lesson says to investigate consumer throughput and partition assignment.","code":"time    lag on partition 0\n09:00   20\n09:05   340\n09:10   910\n09:15   1800"},
    {"section":"Consumer lag","question":"Which partition's consumer is furthest behind?","options":["Partition 0","Partition 1","Partition 2","All are equal"],"correct":1,"explanation":"Lags are 5000 - 4990 = 10, 5200 - 3100 = 2100 and 4800 - 4795 = 5, so partition 1 is far behind.","code":"group: payments\npartition   end-offset   committed\n0           5000         4990\n1           5200         3100\n2           4800         4795\n(lag = end-offset minus committed)"},
    {"section":"Consumer lag","question":"Lag is rising on a 6-partition topic and the group already has 6 consumers. What does a 7th consumer do?","options":["Cuts lag by about a seventh","Shares the busiest partition","Sits idle; lag isn't reduced","Creates a 7th partition for itself"],"correct":2,"explanation":"A group can't actively use more consumers than partitions, so the 7th sits idle; adding consumers only helps up to the partition count."},
    {"section":"Consumer lag","question":"Per the lesson, consumer lag compares the latest records in a partition with what?","options":["The consumer's offset","The producer's offset","The retention size","The replication factor"],"correct":0,"explanation":"Lag is the difference between the latest records available in a partition and the consumer's progress (its offset)."},
    {"section":"Consumer lag","question":"Following the lesson's advice on lag, what stands out here?","options":["Retention: partition 2 is too small","Assignment: consumer 3 has no partition","Ordering: partition 2 is out of order","Replication: partition 2 lost a copy"],"correct":1,"explanation":"The lesson says to investigate throughput and partition assignment; consumer 2 carries two partitions (one lagging badly) while consumer 3 has none.","code":"group: order-processors, topic: orders (3 partitions)\nconsumer 1 -> partition 0    lag 12\nconsumer 2 -> partition 1    lag 9\nconsumer 2 -> partition 2    lag 4100\nconsumer 3 -> (no partition)"},
    {"section":"Why should you know this?","question":"Where does the consumer carry on after the restart?","options":["From offset 0, starting over","From the latest offset only","From offset 121","From offset 120"],"correct":3,"explanation":"As in use case 3, a restarted consumer carries on from its committed offset (120) instead of starting over.","code":"partition 1: consumer's committed offset is 120\n14:02 consumer crashes\n14:03 consumer restarts\nrecord 120 is still retained\nconsumer configuration is unchanged"},
    {"section":"Why should you know this?","question":"According to the lesson, what do partitions, consumer groups and offsets decide?","options":["Ordering, parallelism and crash recovery","Security, naming and retention size","Encryption, routing and compression","Licensing, backups and monitoring"],"correct":0,"explanation":"They decide ordering, parallelism and what happens after a crash."},
    {"section":"Why should you know this?","question":"Which proposal can actually add parallelism, per the lesson?","options":["A, as every consumer adds speed","A, as extra consumers share partitions","B, though it may affect key ordering","Neither; Kafka can't scale reads"],"correct":2,"explanation":"Consumers only help up to the partition count, so A leaves 4 idle; adding partitions increases parallelism but may affect ordering and key distribution.","code":"topic: shipments, partitions: 4\ngroup: dispatch, consumers: 4, lag rising\nproposal A: add 4 more consumers to dispatch\nproposal B: add partitions, then add consumers\n(ordering by key matters for shipments)"},
    {"section":"Why should you know this?","question":"customer-42's events must stay in order. What is wrong with this setup?","options":["Nothing; same customer, same partition","Keyed by order ID, not customer ID","The topic needs fewer consumers","Retention time is too short"],"correct":1,"explanation":"Use case 1 keys by customer ID so all of a customer's events land in one partition; keying by order ID spreads customer-42 over partitions.","code":"customer-42 events, sent with key = order ID\norder 9001 Placed   -> partition 0\norder 9002 Placed   -> partition 2\norder 9001 Paid     -> partition 0\ncustomer-42's events must be processed in order"},
  ] as SeedQuestion[]).map(retireAt([4,10,17,23,26,27,30,31,33,34,39,45,46,48,50])),
};
