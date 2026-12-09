import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "choosing-ibm-mq-msmq-or-kafka",
  "idPrefix": "msg.choose",
  "questions": [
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
      "options": [
        "MSMQ — partitions; Kafka — Active Directory",
        "IBM MQ — consumer groups; MSMQ — offsets",
        "Kafka — transmission queues",
        "IBM MQ — queue managers and channels; Kafka — topics, partitions and consumer groups"
      ],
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
      "options": [
        "For replaying event streams to many analytics teams",
        "When enterprise application integration and reliable transactional messaging are required",
        "Only for Windows legacy apps",
        "For static websites"
      ],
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
      "options": [
        "That's a reason to choose IBM MQ",
        "Replace it with MSMQ",
        "Ignore it",
        "It rules out IBM MQ"
      ],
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
      "options": [
        "Enterprise application integration",
        "Reliable transactional messaging",
        "Replaying large event streams to many independent consumers",
        "Existing IBM MQ infrastructure"
      ],
      "correct": 2,
      "explanation": "That's Kafka."
    },
    {
      "section": "When to choose MSMQ",
      "question": "When should you choose MSMQ?",
      "options": [
        "For every new cloud architecture",
        "When supporting existing Windows-based applications that already depend on it",
        "For high-volume event streaming",
        "For mainframe integration"
      ],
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
      "options": [
        "Only the logo",
        "Windows Server version, supported APIs, lifecycle requirements and migration strategy",
        "The number of consumer groups",
        "Kafka retention"
      ],
      "correct": 1,
      "explanation": "Assessment."
    },
    {
      "section": "When to choose MSMQ",
      "question": "How should MSMQ be treated in the course?",
      "options": [
        "As the newest streaming platform",
        "As a replacement for IBM MQ everywhere",
        "As unsupported and unusable",
        "As a technology for legacy and existing-system support"
      ],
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
      "options": [
        "When a legacy Windows app depends on MSMQ",
        "For tiny single-machine queues only",
        "When real-time event streaming of large volumes is required",
        "For mainframe transactions only"
      ],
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
      "options": [
        "The app already depends on MSMQ",
        "Mainframe transactional integration",
        "Event replay and distributed stream processing are important",
        "Windows-only deployment"
      ],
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
      "options": [
        "Real-time event streaming",
        "A legacy Windows app already depends on it",
        "Large volumes of events",
        "Event replay"
      ],
      "correct": 1,
      "explanation": "That's MSMQ."
    },
    {
      "section": "Why should you know this?",
      "question": "Why does picking the right messaging technology matter?",
      "options": [
        "All three are identical",
        "The wrong choice is expensive to undo",
        "It only affects colours",
        "It can be changed instantly"
      ],
      "correct": 1,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "Why might interviewers ask you to compare IBM MQ, MSMQ and Kafka?",
      "options": [
        "It shows you understand when each fits",
        "They want trivia only",
        "It's never asked",
        "To test typing speed"
      ],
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
      "options": [
        "IBM MQ (and MSMQ has a queue manager component too)",
        "Kafka only",
        "None",
        "Only Kafka clusters"
      ],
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
      "options": [
        "Banking, insurance, payments and government",
        "Gaming and social media",
        "Video streaming only",
        "Retail POS only"
      ],
      "correct": 0,
      "explanation": "IBM MQ users."
    },
    {
      "section": "When to choose MSMQ",
      "question": "A team is designing a brand-new cloud microservices platform. Should MSMQ be the default choice?",
      "options": [
        "Yes, always",
        "Yes, it's the only option",
        "Only if it's free",
        "No; assess it carefully, as it's mainly for existing Windows systems"
      ],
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
      "options": [
        "Within a partition",
        "Within one consumer",
        "Across partitions of a multi-partition topic",
        "It's never weaker"
      ],
      "correct": 2,
      "explanation": "Partition ordering."
    },
    {
      "section": "Official references",
      "question": "Where is the official IBM MQ documentation?",
      "options": [
        "The IBM MQ 9.4 documentation on ibm.com",
        "Microsoft Learn",
        "The Apache Kafka website",
        "Stack Overflow only"
      ],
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
      "options": [
        "To keep your knowledge current and aligned with the product",
        "It's the only place with colours",
        "It's required to log in",
        "No reason"
      ],
      "correct": 0,
      "explanation": "Stay current."
    },
    {
      "section": "Official references",
      "question": "Which IBM MQ topics does the course point you to in the docs?",
      "options": [
        "Kafka partitions",
        "MSMQ PowerShell",
        "Introduction, dead-letter queues, and distributed queuing and clusters",
        "JSON schemas"
      ],
      "correct": 2,
      "explanation": "IBM references."
    },
    {
      "section": "Comparing the three technologies",
      "question": "Which statement is correct?",
      "options": [
        "MSMQ retains everything forever",
        "Kafka retains consumed events; a traditional queue removes a received message",
        "IBM MQ has consumer groups",
        "Kafka deletes events as soon as they're read"
      ],
      "correct": 1,
      "explanation": "Key difference."
    }
  ]
};
