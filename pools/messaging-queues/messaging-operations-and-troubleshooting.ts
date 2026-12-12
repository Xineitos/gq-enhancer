import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "messaging-operations-and-troubleshooting",
  "idPrefix": "msg.ops",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"What does this support ticket show?","options":["Sends succeeded, but nothing has been processed","The producer failed to send any of the orders","The queue lost all 1,240 messages overnight","The warehouse processed every order twice"],"correct":0,"explanation":"The sends succeeded and the depth equals the number sent, so the messages are waiting unprocessed: a successful send is not the same as successful processing.","code":"Ticket 4471: orders not shipping\n09:00 order app log: 1,240 messages sent, 0 errors\n09:00 ORDERS queue depth: 1,240\n09:05 warehouse app: no orders received today\n09:06 producer status: healthy"},
    {"section":"Why should you know this?","question":"Lag climbs during a sale. Which check does the lesson suggest?","options":["Retry limit and dead-letter configuration","Channel status and the transmission queue","Consumer throughput and partition assignment","User permissions on the orders topic"],"correct":2,"explanation":"Rising Kafka consumer lag means consumers are falling behind producers; the lesson's use case 3 checks consumer throughput and partition assignment.","code":"Flash sale: orders topic, group order-processors\n10:00 lag 120\n10:15 lag 4,800\n10:30 lag 19,500\nproducer rate: 3x normal since 10:00\nconsumer errors: none"},
    {"section":"Why should you know this?","question":"According to the lesson, what stops this message blocking everything behind it?","options":["More consumers reading the same queue","A retry limit plus a dead-letter queue","A larger maximum depth for ORDERS.IN","Restarting the consumer every hour"],"correct":1,"explanation":"This is a poison message; the lesson's use case 2 uses a retry limit plus a dead-letter queue so it stops blocking the messages behind it.","code":"Queue ORDERS.IN\nmsg 7781 attempt 1 failed: invalid amount\nmsg 7781 attempt 2 failed: invalid amount\nmsg 7781 attempt 3 failed: invalid amount\nmsg 7781 attempt 412 failed: invalid amount\nmessages waiting behind 7781: 3,900"},
    {"section":"Why should you know this?","question":"A producer's send call returns success. Which statement is true?","options":["The consumer has already finished processing it","The business transaction is now fully committed","The message can no longer fail anywhere downstream","The message may still sit unprocessed on the queue"],"correct":3,"explanation":"Successfully sending a message does not mean the receiving business application has successfully processed it."},
    {"section":"Common messaging issues","question":"Which issue is this, and what do you investigate?","options":["Channel stopped: channel status and logs","Serialization error: the message schema","Access denied: user permissions and queue access","Consumer lag: partition assignment"],"correct":2,"explanation":"\"Not authorized\" is the access denied issue (insufficient authorization), so you investigate user permissions and queue access.","code":"consumer: payments-svc\n14:02 get from PAY.IN failed\nreason: not authorized\nuser: svc_payments\nqueue: PAY.IN"},
    {"section":"Common messaging issues","question":"Which row of this support runbook is wrong?","options":["Consumer lag","Duplicates","Channel stopped","Access denied"],"correct":0,"explanation":"For consumer lag you investigate consumer throughput and partition assignment; the payload and application errors belong to poison messages.","code":"Runbook: symptom, then what to investigate\nQueue depth rising: consumer availability and rate\nDuplicates: retry and acknowledgement logic\nChannel stopped: channel status and logs\nConsumer lag: the payload and application errors\nAccess denied: user permissions and queue access"},
    {"section":"Common messaging issues","question":"Remote messages stopped arriving. Which issue is this, and where do you look?","options":["Consumer down: consumer availability","Poison message: the payload and errors","Access denied: permissions on SALES.IN","Channel stopped: channel status and logs"],"correct":3,"explanation":"The channel between the queue managers is stopped, so messages pile up on the transmission queue; you investigate channel status and logs. The consumer is running but has nothing to read.","code":"Link QM1 to QM2, 11:40\nchannel QM1.TO.QM2: STOPPED\nQM1 transmission queue depth: 2,315 and rising\nQM2 SALES.IN depth: 0\nQM2 consumer: running, idle"},
    {"section":"Common messaging issues","question":"The bank shows two charges for order 5001. What should you investigate?","options":["Routing, connectivity and destination","Retry and acknowledgement logic","The message schema and format","Partition assignment and lag"],"correct":1,"explanation":"A message processed more than once is the duplicate messages issue, and the lesson says to investigate retry and acknowledgement logic.","code":"Payment log, order 5001\n10:00:01 charge sent, waiting for acknowledgement\n10:00:31 acknowledgement timeout, retrying\n10:00:32 charge sent again\n10:00:33 bank: 2 charges for order 5001"},
    {"section":"Common messaging issues","question":"Which statement about the lesson's common issues is false?","options":["Consumer lag means an IBM MQ channel has stopped","Rising queue depth means messages are accumulating","A serialization error means the payload can't be read","Access denied means insufficient authorization"],"correct":0,"explanation":"Consumer lag is a Kafka issue (consumers behind producers); a stopped channel is the separate IBM MQ \"channel stopped\" issue."},
    {"section":"Common messaging issues","question":"Messages are not arriving. Which item on the lesson's list is the likely cause?","options":["Consumer throughput","Retry and ack logic","The destination name","The message schema"],"correct":2,"explanation":"For messages not arriving you check routing, connectivity and the destination; the producer sends to INVOICE.QUEUE but the consumer reads INVOICES.QUEUE.","code":"Billing producer settings\ndestination: INVOICE.QUEUE\nQueues on the broker: INVOICES.QUEUE, PAY.QUEUE\nproducer log: 300 sent\nbilling consumer on INVOICES.QUEUE: received 0"},
    {"section":"Common messaging issues","question":"For which two issues does the lesson send you to look at the message content itself?","options":["Channel stopped and access denied","Poison messages and serialization errors","Rising queue depth and consumer lag","Duplicates and messages not arriving"],"correct":1,"explanation":"Poison messages: investigate the payload and application errors. Serialization errors: investigate the message schema and format."},
    {"section":"Common messaging issues","question":"What is the most likely cause, and the right next step?","options":["Producer is down; restart the order app","Queue is full; delete the oldest messages","Poison message; move it to the DLQ","Consumer is down; restore it, then watch depth fall"],"correct":3,"explanation":"Depth rising steadily with no consumer heartbeat since 08:04 means messages are accumulating; check consumer availability, restore it and confirm depth falls.","code":"Queue ORDERS.IN, depth each hour\n08:00  12\n09:00  610\n10:00  1,230\n11:00  1,840\nconsumer process: last heartbeat 08:04"},
    {"section":"Dead-letter queues","question":"Following the lesson's steps, what do you do right after identifying this message?","options":["Reprocess it to PAYMENT.QUEUE","Record the resolution in the ticket","Review the error or reason code","Decide whether to discard it"],"correct":2,"explanation":"Step 1 is identify the message, step 2 is review the error or reason code; reprocessing, discarding and recording come later.","code":"DLQ entry 1\noriginal destination: PAYMENT.QUEUE\nreason: destination queue not found\npayload: payment PAY-882, 120.00 USD\nput time: 02:14"},
    {"section":"Dead-letter queues","question":"Which dead-letter step did this on-call engineer skip?","options":["Record the resolution","Review the reason code","Correct the underlying issue","Identify the affected message"],"correct":0,"explanation":"The engineer identified, reviewed, found the cause, fixed it and decided to reprocess, but closed the alert without recording the resolution (step 6).","code":"02:20 found PAY-882 on the DLQ\n02:22 reason: destination queue not found\n02:30 queue name typo fixed in producer config\n02:33 checked PAY-882 not yet charged: safe to replay\n02:35 replayed PAY-882 to PAYMENT.QUEUE\n02:40 closed the alert, no notes written"},
    {"section":"Dead-letter queues","question":"What is wrong with this runbook?","options":["It reviews the reason code too early","It should begin by recording the result","It has no step to identify the message","It reprocesses before the cause is fixed"],"correct":3,"explanation":"Reprocessing comes only after reviewing the reason, working out the cause and correcting it; this runbook replays first and never corrects the issue.","code":"DLQ runbook\n1. Identify the affected message\n2. Reprocess it to the original queue\n3. Review the reason code\n4. Work out why delivery failed\n5. Record the resolution"},
    {"section":"Dead-letter queues","question":"What is the sensible step-5 decision for this message?","options":["Reprocess it to the order queue","Discard it, then record the resolution","Retry it with a longer delay","Send it back to the producer"],"correct":1,"explanation":"The order was cancelled and refunded, so reprocessing would be wrong; step 5 is to decide whether to reprocess or discard, here discard, then record the resolution.","code":"DLQ message ORD-3310\nreason: product SKU-90 not found\nsales: SKU-90 has been withdrawn\nfinance: ORD-3310 refunded on 3 May\ncustomer: informed, order cancelled"},
    {"section":"Dead-letter queues","question":"A message is sent to a queue that does not exist. Does it always go to a dead-letter queue?","options":["No, it depends on the configuration","Yes, every broker always does this","No, it is always deleted silently","Yes, but only in Kafka topics"],"correct":0,"explanation":"The lesson says the message may be routed to a dead-letter queue, depending on configuration."},
    {"section":"Dead-letter queues","question":"What is the most likely cause of this dead-letter build-up?","options":["A destination queue was deleted at 09:12","The consumer lost access to its queue","The 09:12 order app release sends bad payloads","The dead-letter queue has reached capacity"],"correct":2,"explanation":"Almost all entries are invalid payloads that started a minute after the order app release, so that release is the underlying issue to correct.","code":"DLQ.ORDERS message count by reason\ndestination not found    1\nnot authorized           0\npayload invalid        318\nlast order app release: 09:12\nfirst invalid payload: 09:13"},
    {"section":"Dead-letter queues","question":"On-call purges every dead-letter message to clear a dashboard alert. What does this skip?","options":["Nothing: a dead-letter queue only holds copies","Working out why each failed, and deciding on it","Only the last step, recording the result","Only restarting the consumer afterwards"],"correct":1,"explanation":"The lesson's steps are to review the reason, work out why delivery failed, correct it and decide per message whether to reprocess or discard; purging skips all of that."},
    {"section":"Retry mechanisms","question":"Which problem does the lesson warn this retry policy can cause?","options":["Permanent loss of the failing messages","Messages delivered out of their order","Consumer lag across all partitions","A processing loop on failing messages"],"correct":3,"explanation":"The lesson warns that unlimited retries can create processing loops; the pattern uses a short delay, growing delays, a limit and a dead-letter destination.","code":"Retry policy for PAY.IN\nfirst retry: immediately\nlater retries: every 0 s\nmax retries: unlimited\nafter the last retry: keep it on the queue"},
    {"section":"Retry mechanisms","question":"Following the lesson's pattern, what happens next?","options":["Retry it once more in 300 s","Start again with a retry in 2 s","Move it to the DLQ and alert support","Delete it to unblock the queue"],"correct":2,"explanation":"Attempt 1 was the first try and attempts 2 to 4 were the three retries, so the limit is reached: the message goes to the dead-letter destination and support is alerted.","code":"policy: max retries 3\nmsg 9002 attempt 1 failed, retry in 2 s\nmsg 9002 attempt 2 failed, retry in 10 s\nmsg 9002 attempt 3 failed, retry in 60 s\nmsg 9002 attempt 4 failed"},
    {"section":"Retry mechanisms","question":"Which part of this plan does not follow the lesson's pattern?","options":["Retry 3, because the delay doesn't grow","Retry 1, because it should be immediate","The DLQ step, since retries never end","Paging on-call, since alerts aren't needed"],"correct":0,"explanation":"The pattern increases the delay for each later retry; retry 3 repeats the 5 s delay instead of increasing it.","code":"Retry plan, ORDERS.IN consumer\nretry 1 after 1 s\nretry 2 after 5 s\nretry 3 after 5 s\nretry 4 after 30 s\nthen: DLQ and page on-call"},
    {"section":"Retry mechanisms","question":"Which messages should end up in the dead-letter destination?","options":["A and C","Only D","All four","B and D"],"correct":3,"explanation":"A and C were temporary failures that retries handled; B and D failed permanently after the maximum retries, so they move to the dead-letter destination.","code":"Failure log, payments consumer\nA: database timeout, succeeded on retry 2\nB: invalid account number, failed retries 1 to 5\nC: broker connection reset, succeeded on retry 1\nD: invalid account number, failed retries 1 to 5\nmax retries: 5"},
    {"section":"Retry mechanisms","question":"What is the final step of the lesson's recommended retry pattern?","options":["Retry once more with no delay at all","Alert support staff when someone must step in","Delete the message from the queue","Send the message back to the producer"],"correct":1,"explanation":"Step 5: alert support staff when someone needs to step in, after permanently failing messages move to the dead-letter destination."},
    {"section":"Retry mechanisms","question":"Which statement about retries is false?","options":["Retries alone will fix a message with bad data","They let temporary failures pass without loss","Unlimited retries can create processing loops","Permanent failures go to a dead-letter destination"],"correct":0,"explanation":"Retries help with temporary failures; a message with bad data fails every time, which is why the pattern limits retries and dead-letters it."},
    {"section":"Retry mechanisms","question":"How does this alerting differ from the lesson's pattern?","options":["It should alert on every message, even successes","It alerts too late: alerts belong before retry 1","It alerts on routine retries but not the DLQ move","Nothing: this matches the recommended pattern"],"correct":2,"explanation":"Support should be alerted when someone needs to step in, such as a permanently failing message moved to the dead-letter destination, not for retries that recover.","code":"Alerts sent to support, last 24 h\nmsg 101 retry 1 failed: alert\nmsg 101 retry 2 failed: alert\nmsg 101 retry 3 succeeded\nmsg 102 retry 1 succeeded: alert\nmsg 103 moved to DLQ: no alert"},
    {"section":"Retry mechanisms","question":"A message fails every time. Ignoring processing time, how long after the first failure does it reach the DLQ?","options":["8 s","15 s","16 s","31 s"],"correct":1,"explanation":"The four delays are 1, 2, 4 and 8 seconds, which add up to 15 s; 31 s would need a fifth retry.","code":"Retry policy\ndelay before retry 1: 1 s\neach later delay: double the previous delay\nmax retries: 4\nafter the last failed retry: DLQ"},
    {"section":"Monitoring messaging systems","question":"Which metric on this Kafka dashboard needs attention?","options":["Broker availability","Under-replicated partitions","Throughput","Consumer lag"],"correct":3,"explanation":"Brokers, replication and throughput are healthy; rising consumer lag shows the billing consumers are falling behind the producers.","code":"Kafka dashboard, cluster prod\nbrokers up: 3 of 3\nunder-replicated partitions: 0\ngroup billing, lag: 42,000 and rising\nthroughput in: steady"},
    {"section":"Monitoring messaging systems","question":"Which MSMQ metric from the lesson's list is NOT on this readout?","options":["Message age","Service status","Journal activity","Queue message count"],"correct":2,"explanation":"The lesson's MSMQ list is queue message count, message age, service status, and journal and dead-letter activity; journal activity is the one missing here.","code":"MSMQ, server WIN-APP-02\nMessage Queuing service: Running\nOrderQueue (private), message count: 4,120\nOrderQueue, oldest message age: 3 h 10 min\nDLQ, message count: 0"},
    {"section":"Monitoring messaging systems","question":"Which line of this IBM MQ readout looks suspicious?","options":["Uncommitted messages","Queue depth","Channel status","Connection failures"],"correct":0,"explanation":"Uncommitted messages are on the lesson's IBM MQ list; 37 messages left uncommitted for two hours means work is neither committed nor backed out.","code":"IBM MQ, queue manager QM1\nORDER.QUEUE depth: 0\nchannel QM1.TO.QM2: RUNNING\nconnection failures, last hour: 0\nuncommitted messages: 37, unchanged for 2 h"},
    {"section":"Monitoring messaging systems","question":"A team watches only ORDER.QUEUE depth on the receiving queue manager. Remote messages stop arriving and depth stays at 0. Which IBM MQ metric would have caught it?","options":["Message age","Consumer lag","Journal activity","Channel status"],"correct":3,"explanation":"Channel status is on the lesson's IBM MQ list; a stopped channel keeps messages from reaching the remote queue, so its depth never moves. Message age and journal activity are MSMQ metrics, consumer lag is Kafka."},
    {"section":"Monitoring messaging systems","question":"Which line of this monitoring plan puts a metric under the wrong technology?","options":["IBM MQ: uncommitted messages","MSMQ: under-replicated partitions","MSMQ: message age, service status","Kafka: consumer lag, broker availability"],"correct":1,"explanation":"Under-replicated partitions is a Kafka metric; MSMQ has no partitions.","code":"Monitoring plan\nIBM MQ: queue depth, channel status\nMSMQ: message age, service status\nKafka: consumer lag, broker availability\nMSMQ: under-replicated partitions\nIBM MQ: uncommitted messages"},
    {"section":"Monitoring messaging systems","question":"Which Kafka metric shows that some partitions have fewer copies than they should?","options":["Under-replicated partitions","Uncommitted messages","Journal activity","Consumer lag"],"correct":0,"explanation":"Under-replicated partitions is on the lesson's Kafka list; uncommitted messages is IBM MQ, journal activity is MSMQ, and lag measures consumers falling behind."},
    {"section":"Monitoring messaging systems","question":"What does this Kafka readout point to?","options":["Consumers are falling behind the producers","A poison message is blocking a partition","A broker is down, so partition copies are missing","The consumer group needs more members"],"correct":2,"explanation":"Broker availability and under-replicated partitions both point at a missing broker; lag is low and steady, so consumers are keeping up.","code":"Kafka dashboard, cluster prod\nbrokers up: 2 of 3\nunder-replicated partitions: 14\ngroup order-processors, lag: 80, steady\nthroughput in: steady"},
    {"section":"Practical lab: troubleshooting","question":"If nothing is consumed, at about what time does the queue reach capacity?","options":["13:50","14:40","14:00","15:00"],"correct":1,"explanation":"5,000 messages at 50 per minute takes 100 minutes, so the queue is full at 14:40.","code":"Lab: order-processing service down at 13:00\norder app: still sending 50 orders per minute\nqueue maximum depth: 5,000\nqueue depth at 13:00: 0\nnothing else reads the queue"},
    {"section":"Lab model answer","question":"In the lab, what happens to the persistent messages already sent while the service is down?","options":["They are returned to the order app","They go straight to the dead-letter queue","They are handed to another application","They wait on the queue for the service"],"correct":3,"explanation":"The model answer: persistent messages wait on the queue until processing resumes."},
    {"section":"Practical lab: troubleshooting","question":"Does this timeline show that processing has resumed?","options":["No: depth is still well above zero","No: the dead-letter queue should be filling","Yes: depth is falling as messages are processed","Yes: because the service process started"],"correct":2,"explanation":"Falling depth with messages being processed is what shows recovery; a restarted process alone proves nothing, and depth need not be zero yet.","code":"13:00 service down, depth 0\n14:00 depth 3,000\n14:05 service restarted\n14:15 depth 2,400\n14:25 depth 1,700"},
    {"section":"Practical lab: troubleshooting","question":"Which is NOT one of the five questions the troubleshooting lab asks you to explain?","options":["How would you add partitions to the topic?","What happens to the messages already sent?","What happens if the queue reaches capacity?","How would you confirm processing has resumed?"],"correct":0,"explanation":"The lab asks about messages already sent, spotting a build-up, reaching capacity, confirming recovery and repeated failures; adding partitions is not one of them."},
    {"section":"Lab model answer","question":"Which statement about the messages already on ORDERS.IN is correct?","options":["They are dead-lettered to make room","The oldest are dropped to accept new ones","They are sent back to the order app","They stay queued; only new puts are refused"],"correct":3,"explanation":"At capacity, new puts fail with a queue-full error or are redirected, depending on configuration; the messages already on the queue keep waiting.","code":"order app log, 14:41\nput ORD-7001 to ORDERS.IN: OK\nput ORD-7002 to ORDERS.IN: failed, queue full\nput ORD-7003 to ORDERS.IN: failed, queue full\nORDERS.IN depth: 5,000 of 5,000"},
    {"section":"Lab model answer","question":"Messages keep failing after the service is back. Which response matches the model answer?","options":["Raise the queue's maximum depth and restart","Check payload and errors, limit retries, then DLQ","Retry each one until it finally goes through","Purge the queue so that new orders can flow"],"correct":1,"explanation":"For repeated failures the model answer checks the payload and errors, uses limited retries and moves bad messages to the dead-letter queue for investigation."},
  ] as SeedQuestion[]).map(retireAt([2,4,22,23,27,31,32,33,34,36,40,42,44,46,47])),
};
