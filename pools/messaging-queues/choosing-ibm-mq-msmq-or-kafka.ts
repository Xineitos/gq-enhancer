import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "choosing-ibm-mq-msmq-or-kafka",
  "idPrefix": "msg.choose",
  "questions": ([
    {
      "section": "Comparing the three technologies",
      "question": "What is IBM MQ's primary model?",
      "options": [
        "Event streaming",
        "Windows message queuing",
        "File transfer",
        "Enterprise messaging"
      ],
      "correct": 3,
      "explanation": "Primary model."
    },
    {
      "section": "Comparing the three technologies",
      "question": "What is MSMQ's primary model?",
      "options": [
        "Windows message queuing",
        "Event streaming",
        "Enterprise mainframe messaging only",
        "Batch file transfer"
      ],
      "correct": 0,
      "explanation": "Primary model."
    },
    {
      "section": "Comparing the three technologies",
      "question": "What is Kafka's primary model?",
      "options": [
        "Event streaming",
        "Windows message queuing",
        "Enterprise queue manager messaging",
        "Email delivery"
      ],
      "correct": 0,
      "explanation": "Primary model."
    },
    {
      "section": "Comparing the three technologies",
      "question": "Which technology does NOT use traditional queues?",
      "options": [
        "IBM MQ",
        "MSMQ",
        "Kafka",
        "None of them"
      ],
      "correct": 2,
      "explanation": "Not traditional queues."
    },
    {
      "section": "Comparing the three technologies",
      "question": "Which technologies support topics with publish/subscribe?",
      "options": [
        "IBM MQ and Kafka",
        "Only MSMQ",
        "Only IBM MQ",
        "None"
      ],
      "correct": 0,
      "explanation": "MSMQ uses a different model."
    },
    {
      "section": "Comparing the three technologies",
      "question": "Which of the three support producers, consumers and persistence?",
      "options": [
        "Only Kafka",
        "All three",
        "Only IBM MQ",
        "Only MSMQ"
      ],
      "correct": 1,
      "explanation": "All three."
    },
    {
      "section": "Comparing the three technologies",
      "question": "How is message ordering described for IBM MQ and MSMQ?",
      "options": [
        "Queue-dependent",
        "Within a partition",
        "Never ordered",
        "Globally guaranteed always"
      ],
      "correct": 0,
      "explanation": "Ordering."
    },
    {
      "section": "Comparing the three technologies",
      "question": "How is message ordering described for Kafka?",
      "options": [
        "Within a partition",
        "Queue-dependent",
        "Across all topics",
        "Never"
      ],
      "correct": 0,
      "explanation": "Ordering."
    },
    {
      "section": "Comparing the three technologies",
      "question": "How does MSMQ support distributed architecture?",
      "options": [
        "Through MSMQ infrastructure",
        "It can't at all",
        "Through Kafka brokers",
        "Through IBM MQ channels"
      ],
      "correct": 0,
      "explanation": "Distributed."
    },
    {
      "section": "Comparing the three technologies",
      "question": "Which technology has consumer groups?",
      "options": [
        "Only Kafka",
        "IBM MQ and MSMQ",
        "All three",
        "None"
      ],
      "correct": 0,
      "explanation": "Kafka-style consumer groups."
    },
    {
      "section": "Comparing the three technologies",
      "question": "Which technology supports replaying retained events as part of its normal model?",
      "options": [
        "Kafka",
        "IBM MQ",
        "MSMQ",
        "None"
      ],
      "correct": 0,
      "explanation": "Replay."
    },
    {
      "section": "Comparing the three technologies",
      "question": "Is replaying retained events the typical queue model in IBM MQ and MSMQ?",
      "options": [
        "Yes, for both",
        "No",
        "Only IBM MQ",
        "Only MSMQ"
      ],
      "correct": 1,
      "explanation": "Not typical."
    },
    {
      "section": "Comparing the three technologies",
      "question": "Which pairing is correct?",
      "options": ["MSMQ — partitions; Kafka — Active Directory", "IBM MQ — consumer groups; MSMQ — offsets", "Kafka — transmission queues and channels", "IBM MQ — managers/channels; Kafka — topics/partitions"],
      "correct": 3,
      "explanation": "Concepts."
    },
    {
      "section": "Comparing the three technologies",
      "question": "Which is a Windows-oriented technology?",
      "options": [
        "Kafka",
        "IBM MQ only",
        "MSMQ",
        "None"
      ],
      "correct": 2,
      "explanation": "Windows."
    },
    {
      "section": "When to choose IBM MQ",
      "question": "When should you choose IBM MQ?",
      "options": ["For replaying event streams to many teams", "For reliable, transactional enterprise integration", "Only for legacy Windows applications", "For hosting static websites"],
      "correct": 1,
      "explanation": "IBM MQ."
    },
    {
      "section": "When to choose IBM MQ",
      "question": "Many platforms and legacy applications must communicate reliably. Which technology fits?",
      "options": [
        "MSMQ",
        "Kafka only",
        "None",
        "IBM MQ"
      ],
      "correct": 3,
      "explanation": "Multi-platform legacy."
    },
    {
      "section": "When to choose IBM MQ",
      "question": "The company already runs IBM MQ infrastructure. What does the course suggest?",
      "options": ["A reason to choose IBM MQ", "Replace it with MSMQ", "Ignore it in the decision", "It rules IBM MQ out"],
      "correct": 0,
      "explanation": "Existing infrastructure."
    },
    {
      "section": "When to choose IBM MQ",
      "question": "A bank needs reliable transactional messages between mainframe and modern systems. Which fits?",
      "options": [
        "MSMQ",
        "IBM MQ",
        "Kafka",
        "Email"
      ],
      "correct": 1,
      "explanation": "Use case 1."
    },
    {
      "section": "When to choose IBM MQ",
      "question": "Which is NOT one of the course's reasons to choose IBM MQ?",
      "options": ["Enterprise application integration", "Reliable transactional messaging", "Replaying big event streams to many consumers", "Existing IBM MQ infrastructure in place"],
      "correct": 2,
      "explanation": "That's Kafka."
    },
    {
      "section": "When to choose MSMQ",
      "question": "When should you choose MSMQ?",
      "options": ["For every new cloud-native architecture", "Supporting Windows apps that already use it", "For high-volume, real-time event streaming", "For mainframe transactional integration"],
      "correct": 1,
      "explanation": "MSMQ."
    },
    {
      "section": "When to choose MSMQ",
      "question": "A legacy application already depends on MSMQ and just needs to keep running. What should you do?",
      "options": [
        "Rewrite it in Kafka immediately",
        "Delete it",
        "Move it to IBM MQ without assessment",
        "Support it with MSMQ rather than rebuild it"
      ],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "When to choose MSMQ",
      "question": "Should MSMQ be automatically recommended for new enterprise architectures?",
      "options": [
        "No",
        "Yes",
        "Only for banks",
        "Only with Kafka"
      ],
      "correct": 0,
      "explanation": "Course guidance."
    },
    {
      "section": "When to choose MSMQ",
      "question": "Before choosing MSMQ for a new deployment, what should an organisation assess?",
      "options": ["Only the vendor's logo and brand", "Server version, APIs, lifecycle, migration plan", "The number of consumer groups it needs", "Kafka retention settings for the data"],
      "correct": 1,
      "explanation": "Assessment."
    },
    {
      "section": "When to choose MSMQ",
      "question": "How should MSMQ be treated in the course?",
      "options": ["As the newest streaming platform", "As an IBM MQ replacement everywhere", "As unsupported and unusable", "For legacy and existing-system support"],
      "correct": 3,
      "explanation": "Legacy support."
    },
    {
      "section": "When to choose MSMQ",
      "question": "A solution needs Windows-oriented queuing for an existing system. Which fits?",
      "options": [
        "Kafka",
        "IBM MQ only",
        "None",
        "MSMQ"
      ],
      "correct": 3,
      "explanation": "Windows queuing."
    },
    {
      "section": "When to choose Kafka",
      "question": "When should you choose Kafka?",
      "options": ["A legacy Windows app depends on MSMQ", "Tiny single-machine queues, and nothing else", "Large-volume, real-time event streaming", "Mainframe transactions, and nothing else"],
      "correct": 2,
      "explanation": "Kafka."
    },
    {
      "section": "When to choose Kafka",
      "question": "Several teams want to consume and replay the same high-volume event stream. Which fits?",
      "options": [
        "MSMQ",
        "IBM MQ local queues",
        "Kafka",
        "Email"
      ],
      "correct": 2,
      "explanation": "Use case 3."
    },
    {
      "section": "When to choose Kafka",
      "question": "Multiple independent applications need to consume the same events. Which technology suits this best?",
      "options": [
        "MSMQ private queues",
        "Kafka",
        "IBM MQ remote definitions",
        "None"
      ],
      "correct": 1,
      "explanation": "Independent consumers."
    },
    {
      "section": "When to choose Kafka",
      "question": "Which is a reason to choose Kafka?",
      "options": ["The app already depends on MSMQ", "Mainframe transactional integration", "Event replay and stream processing matter", "A Windows-only deployment is required"],
      "correct": 2,
      "explanation": "Kafka reasons."
    },
    {
      "section": "When to choose Kafka",
      "question": "A company needs to process millions of click events per minute for analytics. Which fits?",
      "options": [
        "MSMQ",
        "IBM MQ local queues only",
        "Kafka",
        "A spreadsheet"
      ],
      "correct": 2,
      "explanation": "High volume streaming."
    },
    {
      "section": "When to choose Kafka",
      "question": "Which is NOT one of the course's reasons to choose Kafka?",
      "options": ["Real-time event streaming", "A legacy Windows app depends on it", "Large volumes of events to process", "Replaying past events on demand"],
      "correct": 1,
      "explanation": "That's MSMQ."
    },
    {
      "section": "Why should you know this?",
      "question": "Why does picking the right messaging technology matter?",
      "options": ["All three are identical anyway", "The wrong choice is costly to undo", "It only affects dashboard colours", "It can be switched instantly"],
      "correct": 1,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "Why might interviewers ask you to compare IBM MQ, MSMQ and Kafka?",
      "options": ["It shows you know when each fits", "They want product trivia only", "It's never actually asked", "To test how fast you type"],
      "correct": 0,
      "explanation": "Interviews."
    },
    {
      "section": "Comparing the three technologies",
      "question": "A payment must be processed once, transactionally, between two enterprise systems. Which model fits best?",
      "options": [
        "Enterprise queuing such as IBM MQ",
        "Event streaming with replay",
        "A public dashboard",
        "File sharing"
      ],
      "correct": 0,
      "explanation": "Transactional queuing."
    },
    {
      "section": "Comparing the three technologies",
      "question": "Which technology lets a new consumer read events published last week, within retention?",
      "options": [
        "Kafka",
        "MSMQ",
        "IBM MQ local queues",
        "None"
      ],
      "correct": 0,
      "explanation": "Retention and replay."
    },
    {
      "section": "Comparing the three technologies",
      "question": "In which technology would you talk about a queue manager?",
      "options": ["IBM MQ (and MSMQ has one too)", "Kafka, through its brokers", "None of the three products", "Kafka's consumer group coordinator"],
      "correct": 0,
      "explanation": "Queue managers."
    },
    {
      "section": "Comparing the three technologies",
      "question": "In which technology would you talk about offsets?",
      "options": [
        "IBM MQ",
        "MSMQ",
        "Kafka",
        "All three"
      ],
      "correct": 2,
      "explanation": "Offsets."
    },
    {
      "section": "Comparing the three technologies",
      "question": "In which technology would you talk about private and public queues registered in Active Directory?",
      "options": [
        "Kafka",
        "MSMQ",
        "IBM MQ",
        "None"
      ],
      "correct": 1,
      "explanation": "MSMQ queues."
    },
    {
      "section": "Comparing the three technologies",
      "question": "In which technology would you talk about transmission queues and channels?",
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
      "section": "When to choose IBM MQ",
      "question": "Which industries does the course associate with IBM MQ?",
      "options": ["Banking, insurance, payments, government", "Gaming, social media and ad-tech apps", "Video streaming and media platforms only", "Retail point-of-sale terminals only"],
      "correct": 0,
      "explanation": "IBM MQ users."
    },
    {
      "section": "When to choose MSMQ",
      "question": "A team is designing a brand-new cloud microservices platform. Should MSMQ be the default choice?",
      "options": ["Yes — it's always the safe default", "Yes — it's the only option on Windows", "Only if the licence is free", "No — it's mainly for existing Windows systems"],
      "correct": 3,
      "explanation": "Not automatic."
    },
    {
      "section": "When to choose Kafka",
      "question": "Which Kafka feature lets several independent applications each get every event?",
      "options": [
        "One shared consumer",
        "Private queues",
        "Transmission queues",
        "Separate consumer groups"
      ],
      "correct": 3,
      "explanation": "Groups."
    },
    {
      "section": "Comparing the three technologies",
      "question": "Which technologies keep messages persistently?",
      "options": [
        "All three",
        "Only Kafka",
        "Only IBM MQ",
        "None"
      ],
      "correct": 0,
      "explanation": "Persistence."
    },
    {
      "section": "Comparing the three technologies",
      "question": "Where is Kafka's ordering guarantee weaker than a single queue's?",
      "options": ["Within a single partition", "Within one consumer's reads", "Across a topic's partitions", "It's never weaker at all"],
      "correct": 2,
      "explanation": "Partition ordering."
    },
    {
      "section": "Official references",
      "question": "Where is the official IBM MQ documentation?",
      "options": ["IBM MQ 9.4 docs on ibm.com", "Microsoft Learn", "The Apache Kafka site", "Stack Overflow only"],
      "correct": 0,
      "explanation": "Official docs."
    },
    {
      "section": "Official references",
      "question": "Where is the official New-MsmqQueue documentation?",
      "options": [
        "ibm.com",
        "kafka.apache.org",
        "A random blog",
        "Microsoft Learn"
      ],
      "correct": 3,
      "explanation": "MSMQ docs."
    },
    {
      "section": "Official references",
      "question": "Where are the Kafka documentation and quickstart?",
      "options": [
        "The Apache Kafka website",
        "Microsoft Learn",
        "ibm.com",
        "A Windows help file"
      ],
      "correct": 0,
      "explanation": "Kafka docs."
    },
    {
      "section": "Official references",
      "question": "Why use official product documentation?",
      "options": ["It keeps your knowledge current and accurate", "It's the only place with diagrams", "You need it to log in to the product", "There's no real reason to"],
      "correct": 0,
      "explanation": "Stay current."
    },
    {
      "section": "Official references",
      "question": "Which IBM MQ topics does the course point you to in the docs?",
      "options": ["Kafka partitions and consumer groups", "MSMQ PowerShell cmdlets", "Intro, DLQs, distributed queuing, clusters", "JSON schema design for payloads"],
      "correct": 2,
      "explanation": "IBM references."
    },
    {
      "section": "Comparing the three technologies",
      "question": "Which statement is correct?",
      "options": ["MSMQ retains every message forever", "Kafka keeps consumed events; a queue removes them", "IBM MQ uses consumer groups for scaling", "Kafka deletes events as soon as they're read"],
      "correct": 1,
      "explanation": "Key difference."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"Which technology does the lesson's use case point to for this brief?","options":["IBM MQ","Kafka","MSMQ","A shared database table"],"correct":0,"explanation":"Use case 1: a bank needing reliable transactional messages between mainframe and modern systems points to IBM MQ.","code":"Project brief: settlement link\n1. Core banking runs on a mainframe\n2. The payment hub runs on Linux servers\n3. Each transfer must be transactional\n4. No message may ever be lost"},
    {"section":"Why should you know this?","question":"What does the lesson's use case 2 recommend for this application?","options":["Rebuild it on Kafka before anything else","Move it to IBM MQ without any assessment","Support it on MSMQ rather than rebuild it","Switch it to synchronous calls instead"],"correct":2,"explanation":"A legacy Windows application that already uses MSMQ and only needs to keep running is supported, not rebuilt.","code":"Ticket: legacy claims app\nplatform: Windows Server, .NET Framework\nmessaging: MSMQ private queues since 2012\nrequest: keep it running for two more years\nbudget for a rebuild: none"},
    {"section":"Why should you know this?","question":"Which technology does the lesson's use case 3 point to?","options":["IBM MQ","Kafka","MSMQ","One shared point-to-point queue"],"correct":1,"explanation":"Several teams consuming and replaying the same high-volume stream of events points to Kafka.","code":"Request from four teams\n1. Analytics, fraud, search and billing want the same order events\n2. About 2 million events a day\n3. Fraud wants to replay the last 7 days\n4. Each team reads at its own pace"},
    {"section":"Why should you know this?","question":"A colleague says \"every system should use Kafka now\". Which lesson use case contradicts this?","options":["A shared event stream to replay suits Kafka","High event volumes suit Kafka streaming","Many teams reading one stream suit Kafka","A bank's transactional mainframe link suits IBM MQ"],"correct":3,"explanation":"Use case 1 points a bank's reliable transactional mainframe messaging to IBM MQ, so Kafka is not the answer to everything."},
    {"section":"Why should you know this?","question":"Which line of this interview answer goes against the lesson?","options":["Line 1","Line 2","Line 4","Line 3"],"correct":2,"explanation":"The lesson treats MSMQ as a technology for legacy and existing-system support, not an automatic choice for new architectures.","code":"Candidate's interview answer\n1. IBM MQ: reliable transactional bank messaging\n2. MSMQ: keep existing Windows apps running\n3. Kafka: many teams replay one event stream\n4. MSMQ: first choice for greenfield cloud platforms"},
    {"section":"Comparing the three technologies","question":"Which row of this comparison table is wrong?","options":["Replay","Topics","Ordering","Queues"],"correct":0,"explanation":"Replay of retained events is Kafka's model; for IBM MQ and MSMQ it is not their typical queue model.","code":"Feature          IBM MQ    MSMQ     Kafka\nQueues           yes       yes      not traditional\nTopics           yes       other    yes\nOrdering         queue     queue    within partition\nConsumer groups  no        no       yes\nReplay           typical   typical  yes"},
    {"section":"Comparing the three technologies","question":"All three events belong to customer 7. Which order does Kafka guarantee?","options":["A, then B, then C","B before A, as offset 4 is lower","None, Kafka never orders events","A before C only"],"correct":3,"explanation":"Kafka orders messages within a partition: A and C share partition 0, so A comes before C; B is in another partition, so nothing is guaranteed about it.","code":"Kafka topic customer-events, 3 partitions\nevent A: customer 7, partition 0, offset 10\nevent B: customer 7, partition 2, offset 4\nevent C: customer 7, partition 0, offset 11\nconsumers: one group, one consumer per partition"},
    {"section":"Comparing the three technologies","question":"Which line of this design note uses a feature only Kafka has, on the wrong product?","options":["Line 1","Line 4","Line 2","Line 3"],"correct":1,"explanation":"Only Kafka has Kafka-style consumer groups; MSMQ applications read queues instead.","code":"Design note\n1. Payments reads ORDERS.Q on IBM MQ\n2. Kafka group billing reads topic orders\n3. Kafka group audit reads topic orders too\n4. An MSMQ consumer group shares OrderQueue"},
    {"section":"Comparing the three technologies","question":"How does the lesson's comparison describe MSMQ under \"Topics\"?","options":["A different messaging model","Yes, publish/subscribe","Yes, split into partitions","Only through a Kafka bridge"],"correct":0,"explanation":"IBM MQ and Kafka support topics; for MSMQ the comparison says it uses a different messaging model."},
    {"section":"Comparing the three technologies","question":"Which statement about the comparison is false?","options":["Kafka orders messages within a partition","Only Kafka has Kafka-style consumer groups","IBM MQ's typical model is replaying retained events","MSMQ distributes through MSMQ infrastructure"],"correct":2,"explanation":"Replay of retained events is Kafka's; it is not the typical queue model of IBM MQ or MSMQ."},
    {"section":"Comparing the three technologies","question":"Based on the lesson's comparison, which product fits this checklist?","options":["Kafka","IBM MQ","MSMQ","None of the three"],"correct":1,"explanation":"IBM MQ has both queues and publish/subscribe topics and links multiple platforms; Kafka has no traditional queues and MSMQ uses a different model for topics and is Windows-oriented.","code":"Requirement checklist\nneeds queues: yes\nneeds publish/subscribe topics: yes\nneeds consumer groups: no\nneeds replay of retained events: no\nruns on: mainframe and Linux"},
    {"section":"Comparing the three technologies","question":"For which feature does the comparison say IBM MQ and MSMQ \"depend on the queue\"?","options":["Consumer groups","Replay of events","Distributed architecture","Message ordering"],"correct":3,"explanation":"Message ordering: IBM MQ and MSMQ depend on the queue, Kafka orders within a partition."},
    {"section":"Comparing the three technologies","question":"What would the fraud team find on each platform?","options":["Kafka: none; a typical queue: all 5,000","Both platforms: all 5,000 orders","Kafka: all 5,000; a typical queue: none","Both platforms: none of the orders"],"correct":2,"explanation":"Kafka keeps events for the retention period so a later reader can replay them; in a typical queue a received message is gone.","code":"Mon 09:00 orders published: 5,000\nMon 18:00 all 5,000 read by billing\nTue 09:00 fraud team starts reading\nKafka topic retention: 7 days\nQueue version: billing gets each message off the queue"},
    {"section":"Comparing the three technologies","question":"Which mapping of these team notes to technologies is right?","options":["A IBM MQ, B MSMQ, C Kafka, D Kafka","A IBM MQ, B MSMQ, C Kafka, D IBM MQ","A MSMQ, B IBM MQ, C Kafka, D Kafka","A Kafka, B MSMQ, C IBM MQ, D MSMQ"],"correct":0,"explanation":"Queue managers and channels are IBM MQ, private queues in a Windows service are MSMQ, and partitions, offsets, consumer groups and replay are Kafka.","code":"Team notes\nA: queue managers, channels, transmission queues\nB: private queues, a Windows service, Active Directory\nC: brokers, partitions, offsets, consumer groups\nD: replay of retained events"},
    {"section":"When to choose IBM MQ","question":"Which brief best fits IBM MQ?","options":["Brief A","Brief B","Brief D","Brief C"],"correct":3,"explanation":"Reliable transactional messaging between multiple platforms, including legacy ones, is the IBM MQ case; A and D are Kafka, B is MSMQ.","code":"Integration briefs on the table\nBrief A: ten teams replay the same click stream\nBrief B: an old Windows app already uses MSMQ\nBrief C: mainframe and Linux apps swap transactional payments\nBrief D: real-time analytics over billions of events"},
    {"section":"When to choose IBM MQ","question":"Which reason in this decision record is not one the lesson gives for IBM MQ?","options":["Reason 1","Reason 3","Reason 2","Reason 4"],"correct":1,"explanation":"Replaying retained events is a Kafka reason; the other three are on the lesson's IBM MQ list.","code":"Architecture decision: choose IBM MQ\nreason 1: enterprise application integration is needed\nreason 2: reliable transactional messaging matters\nreason 3: several teams must replay last month's events\nreason 4: IBM MQ infrastructure is already in place"},
    {"section":"When to choose IBM MQ","question":"An architect proposes Kafka \"because it is more modern\" for this need. What is the best response?","options":["Keep IBM MQ: it meets every stated need","Use Kafka: a more modern tool always wins","Use MSMQ: it is the safest greenfield choice","Use none: call the mainframe directly"],"correct":0,"explanation":"Existing IBM MQ infrastructure, reliable transactional messaging and multiple platforms are all lesson reasons to choose IBM MQ; nothing here needs replay or many consumer teams.","code":"Current estate and need\nIBM MQ queue managers already run in the data centre\nmainframe payments must reach a Linux service\neach payment is transactional and must not be lost\none settlement service reads each payment once"},
    {"section":"When to choose IBM MQ","question":"Which requirement is the one IBM MQ's typical queue model does not cover?","options":["Requirement 1","Requirement 2","Requirement 3","Requirement 4"],"correct":2,"explanation":"Replay of retained events is Kafka's model and not the typical IBM MQ queue model; the other requirements are IBM MQ reasons.","code":"Integration brief\n1. Payments flow between a mainframe and Linux\n2. Each payment is transactional, never lost\n3. A fraud team must re-read last month's payments\n4. IBM MQ is already in place"},
    {"section":"When to choose IBM MQ","question":"What does the lesson suggest for the extra application?","options":["Add a Kafka cluster just for this app","Use the existing IBM MQ infrastructure","Add MSMQ on a separate Windows server","Rebuild all 30 apps on Kafka first"],"correct":1,"explanation":"Existing IBM MQ infrastructure and reliable transactional messaging are both reasons to choose IBM MQ.","code":"Current estate\nqueue managers: QM1, QM2 (IBM MQ 9.4)\nchannels: 12 running\napplications: 30 put and get messages daily\nextra need: one more app must send transactional orders"},
    {"section":"When to choose IBM MQ","question":"Which statement about choosing IBM MQ is false?","options":["It suits enterprise application integration","It suits reliable transactional messaging","It links multiple platforms and legacy apps","It is ruled out if IBM MQ is already installed"],"correct":3,"explanation":"Existing IBM MQ infrastructure is one of the lesson's reasons to choose IBM MQ, not a reason to rule it out."},
    {"section":"When to choose IBM MQ","question":"Which technology does the lesson point to, and why?","options":["Kafka: replay and many independent readers","MSMQ: Windows-oriented queuing for legacy","IBM MQ: reliable, transactional, cross-platform","Kafka: high-volume, real-time event streaming"],"correct":2,"explanation":"Reliable transactional messaging between multiple platforms and legacy systems is an IBM MQ case; nothing needs replay or many independent consumers.","code":"Bank requirement list\n1. Mainframe core banking must talk to modern services\n2. Every transfer is a transaction: all or nothing\n3. Each message is read once by one settlement system\n4. No team needs to replay old transfers"},
    {"section":"When to choose MSMQ","question":"Which item from the lesson's assessment list is missing from this checklist?","options":["Migration strategy","Supported APIs","Windows Server version","Lifecycle requirements"],"correct":0,"explanation":"Before choosing MSMQ for a new deployment, assess the Windows Server version, supported APIs, lifecycle requirements and migration strategy.","code":"Checklist before a fresh MSMQ deployment\n1. Windows Server version checked\n2. Supported APIs reviewed\n3. Lifecycle requirements reviewed\n4. Team already knows PowerShell"},
    {"section":"When to choose MSMQ","question":"Which proposal matches the lesson's guidance on MSMQ?","options":["Proposal A","Proposal C","Proposal D","Proposal B"],"correct":3,"explanation":"MSMQ is for supporting existing Windows applications that already depend on it, not for greenfield architectures, replay or mainframe links.","code":"Proposals from the architecture review\nProposal A: greenfield cloud microservices on MSMQ\nProposal B: keep MSMQ for the existing .NET order app\nProposal C: MSMQ for replaying a week of events\nProposal D: MSMQ to link a mainframe and Linux"},
    {"section":"When to choose MSMQ","question":"A legacy app depends on MSMQ, and a separate reporting service must replay last week's events. What fits the lesson?","options":["Move both onto MSMQ public queues","Keep MSMQ for the app; replay suits Kafka","Rebuild the legacy app first, then decide","Use MSMQ replay for the reporting service"],"correct":1,"explanation":"The legacy app is supported on MSMQ; event replay is a Kafka reason and not MSMQ's typical queue model."},
    {"section":"When to choose MSMQ","question":"Which list matches the lesson's reasons to choose MSMQ?","options":["Existing Windows apps, MSMQ legacy, Windows queuing","High-volume streams, replay, many consumer teams","Mainframe links, transactions, existing IBM MQ","Cloud platforms, microservices, analytics"],"correct":0,"explanation":"Choose MSMQ when supporting existing Windows-based applications, when a legacy application already depends on it, or when the solution needs Windows-oriented queuing."},
    {"section":"When to choose MSMQ","question":"Which step of this migration plan contradicts the lesson?","options":["Step 1","Step 2","Step 4","Step 3"],"correct":2,"explanation":"MSMQ should not be automatically recommended for new enterprise architectures; supporting the existing app and assessing version, lifecycle and migration are all lesson guidance.","code":"Migration plan, Windows order system\n1. Keep MSMQ running while the old app is in use\n2. Check the Windows Server version and lifecycle\n3. Write a migration strategy before changes\n4. Recommend MSMQ for all future services"},
    {"section":"When to choose MSMQ","question":"Why should MSMQ be assessed carefully before a fresh deployment?","options":["It only runs on the very latest Windows release","It's treated as legacy, not a default for new work","It needs a Kafka cluster to be installed first","Its consumer groups depend on the server version"],"correct":1,"explanation":"The lesson treats MSMQ as a technology for legacy and existing-system support, so a new deployment needs the version, API, lifecycle and migration checks first."},
    {"section":"When to choose MSMQ","question":"What is the weakness of this proposal, according to the lesson?","options":["Kafka cannot run alongside Windows servers","Private queues can never be migrated at all","Kafka has no producers or consumers","It rebuilds an app that only needs support"],"correct":3,"explanation":"A legacy application that already depends on MSMQ and only needs to keep running is a reason to support it on MSMQ, not to rebuild it.","code":"Request from the warehouse team\napp: 15-year-old Windows warehouse app\nuses: MSMQ transactional private queues\nproblem: none, it just needs to keep running\nproposal: rewrite it on Kafka this quarter"},
    {"section":"When to choose Kafka","question":"How many of these requirements match the lesson's reasons to choose Kafka?","options":["3","2","4","1"],"correct":2,"explanation":"Multiple independent consumers, event replay, large volumes and real-time streaming are all on the lesson's Kafka list.","code":"Requirements for an integration\n1. Ten teams read the same events independently\n2. A late-joining team must replay last week's events\n3. 50,000 events per second at peak\n4. Real-time stream processing"},
    {"section":"When to choose Kafka","question":"The audit app only sees some of the orders. What is wrong?","options":["Both apps share one consumer group","The topic needs a fourth partition","Audit must read from a queue instead","Billing should use the same group as audit"],"correct":0,"explanation":"Consumers in one group share the partitions; each independent application needs its own consumer group to see every event.","code":"Kafka setup\ntopic: orders, 3 partitions\nbilling app: consumer group billing\naudit app: consumer group billing\ngoal: billing and audit each see every order"},
    {"section":"When to choose Kafka","question":"Which brief best fits Kafka?","options":["Brief A","Brief B","Brief D","Brief C"],"correct":3,"explanation":"Many independent consumers and event replay are Kafka reasons; A and D are MSMQ support cases and B is IBM MQ.","code":"Integration briefs on the table\nBrief A: keep a 2009 Windows app on its queues\nBrief B: mainframe transfers, all or nothing\nBrief C: replay one clickstream to many teams\nBrief D: one Windows service reads one private queue"},
    {"section":"When to choose Kafka","question":"Which reason in this decision record belongs to a different technology?","options":["Reason 1","Reason 3","Reason 2","Reason 4"],"correct":1,"explanation":"Existing IBM MQ infrastructure is a reason to choose IBM MQ; the other three are on the lesson's Kafka list.","code":"Decision: choose Kafka\nreason 1: real-time event streaming is needed\nreason 2: large volumes of events\nreason 3: IBM MQ infrastructure is already in place\nreason 4: event replay matters"},
    {"section":"When to choose Kafka","question":"Why does Kafka suit several independent applications consuming the same events?","options":["Each app's group reads every event itself","A queue copies each message to every reader","Kafka deletes events once one app reads them","Queues cannot hold more than one message"],"correct":0,"explanation":"Each consumer group processes the retained events independently with its own progress, so several applications can consume the same topic."},
    {"section":"When to choose Kafka","question":"What does the fraud team get when it reads the topic from the beginning?","options":["All 7 days, as Kafka keeps every event","Nothing, as billing already consumed them","Only the last 3 days of retained events","Only events published after it started"],"correct":2,"explanation":"Replay works on retained events; with 3-day retention, older events have already been removed. Consuming an event does not remove it.","code":"Kafka replay request\nfraud-detection team starts today\nneeds: the last 7 days of payment events\ntopic: payments\nretention: 3 days"},
    {"section":"When to choose Kafka","question":"Which pair does the lesson list together as its fourth reason to choose Kafka?","options":["Transactional messaging and integration","Event replay and distributed stream processing","Windows queuing and legacy support","Mainframe links and multiple platforms"],"correct":1,"explanation":"Reason 4: event replay and distributed stream processing are important."},
    {"section":"When to choose Kafka","question":"Is Kafka a good fit here?","options":["Yes: Kafka suits every kind of workload","Yes: it supports producers and consumers","No: Kafka cannot store 200 messages","No: none of the lesson's Kafka reasons apply"],"correct":3,"explanation":"There is no streaming, high volume, multiple consumers or replay; this is an existing MSMQ application to support.","code":"Workload review\n1. An existing Windows .NET app\n2. Uses MSMQ today and works fine\n3. Low volume, about 200 messages a day\n4. No other team reads the messages"},
    {"section":"Official references","question":"Which entry in this reading list points to the wrong source?","options":["IBM MQ DLQ handling","MSMQ cmdlet New-MsmqQueue","MSMQ architecture overview","Kafka quickstart"],"correct":2,"explanation":"The Message Queuing architecture overview is on Microsoft Learn, not ibm.com.","code":"Reading list\nIBM MQ DLQ handling: IBM MQ 9.4 docs, ibm.com\nMSMQ cmdlet New-MsmqQueue: Microsoft Learn\nKafka quickstart: the Apache Kafka website\nMSMQ architecture overview: ibm.com"},
    {"section":"Official references","question":"Which MSMQ topics does the lesson point you to on Microsoft Learn?","options":["Protocol overview, New-MsmqQueue, architecture","Dead-letter queues, distributed queuing, clusters","The quickstart and the official documentation","Consumer groups, offsets and retention"],"correct":0,"explanation":"Microsoft Learn: the Message Queuing protocol overview, the New-MsmqQueue PowerShell command and the Message Queuing architecture overview."},
    {"section":"Official references","question":"Which IBM MQ documentation version does the lesson reference?","options":["8.0","9.0","10.1","9.4"],"correct":3,"explanation":"The lesson points to the IBM MQ 9.4 documentation on ibm.com."},
    {"section":"Official references","question":"You want a first guided Kafka setup. Which lesson reference fits best?","options":["The IBM MQ 9.4 introduction on ibm.com","The Kafka quickstart on the Apache Kafka site","The Message Queuing overview on Microsoft Learn","The New-MsmqQueue page on Microsoft Learn"],"correct":1,"explanation":"The lesson lists the official Kafka documentation and the Kafka quickstart on the Apache Kafka website."},
  ] as SeedQuestion[]).map(retireAt([12,14,16,18,22,25,27,28,30,32,33,36,43,46,48])),
};
