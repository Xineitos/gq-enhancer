import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "messaging-queues",
  "topicSlug": "capstone-enterprise-order-processing",
  "idPrefix": "msg.capstone",
  "questions": [
    {
      "section": "Business scenario",
      "question": "How many systems does the retail company in the capstone operate?",
      "options": [
        "One",
        "Five",
        "Ten",
        "Three"
      ],
      "correct": 3,
      "explanation": "Order, payment, inventory."
    },
    {
      "section": "Business scenario",
      "question": "Which three systems are in the capstone scenario?",
      "options": ["CRM, HR and payroll systems", "Online orders, payments, inventory", "Email, chat and video calls", "Web, mobile and desktop apps"],
      "correct": 1,
      "explanation": "Scenario."
    },
    {
      "section": "Business scenario",
      "question": "What does the company want messaging to achieve?",
      "options": ["Let systems talk without all being online", "Replace all of its databases with queues", "Speed up its website's CSS loading", "Remove the payment system entirely"],
      "correct": 0,
      "explanation": "Goal."
    },
    {
      "section": "Project requirements",
      "question": "The inventory app goes down for an hour. Which capstone requirement covers this?",
      "options": ["Handle temporary application outages", "Use exactly one consumer per queue", "Avoid any retries on failure", "Store messages in an email inbox"],
      "correct": 0,
      "explanation": "Requirements."
    },
    {
      "section": "Project requirements",
      "question": "A payment fails because of a brief network blip. Which capstone requirement applies?",
      "options": [
        "Never retry",
        "Delete failed messages silently",
        "Support message retries",
        "Use synchronous calls only"
      ],
      "correct": 2,
      "explanation": "Requirements."
    },
    {
      "section": "Project requirements",
      "question": "Support needs to find orders that could not be processed. Which capstone requirement is this?",
      "options": ["Hide failed messages from users", "Ignore failures to keep flowing", "A way to identify failed messages", "Restart the servers every night"],
      "correct": 2,
      "explanation": "Requirements."
    },
    {
      "section": "Project requirements",
      "question": "The team wants to watch queue depth and failures in real time. Which capstone requirement is this?",
      "options": ["Support operational monitoring", "Turn off logging to save space", "Avoid collecting any metrics", "Use no dashboards at all"],
      "correct": 0,
      "explanation": "Requirements."
    },
    {
      "section": "Project requirements",
      "question": "What should the solution do after accepting an order from a customer?",
      "options": [
        "Publish an order message",
        "Call the payment API synchronously only",
        "Email the warehouse manually",
        "Store it in a spreadsheet"
      ],
      "correct": 0,
      "explanation": "Requirements."
    },
    {
      "section": "Project requirements",
      "question": "Which services must be able to act on the order message?",
      "options": ["Only the marketing service", "Only the HR service", "No service acts on it", "Payment and inventory"],
      "correct": 3,
      "explanation": "Consumers."
    },
    {
      "section": "Project requirements",
      "question": "How many requirements does the capstone list?",
      "options": [
        "Three",
        "Eight",
        "Twelve",
        "Five"
      ],
      "correct": 1,
      "explanation": "Eight requirements."
    },
    {
      "section": "Part A: design the solution",
      "question": "What must you identify in Part A?",
      "options": ["Producer, technology, destination, consumers, format, errors", "Only the server brand, model and hosting provider", "Only the programming language for each service", "Only the team members and their responsibilities"],
      "correct": 0,
      "explanation": "Part A."
    },
    {
      "section": "Part A: design the solution",
      "question": "In the capstone, which application is the producer?",
      "options": [
        "The inventory service",
        "The payment service",
        "The dead-letter queue",
        "The online order application"
      ],
      "correct": 3,
      "explanation": "Producer."
    },
    {
      "section": "Part A: design the solution",
      "question": "In the capstone, which applications are consumers?",
      "options": [
        "The order application only",
        "The payment and inventory services",
        "The broker",
        "The DLQ"
      ],
      "correct": 1,
      "explanation": "Consumers."
    },
    {
      "section": "Part A: design the solution",
      "question": "Payment and inventory both need every order. Which pattern fits best?",
      "options": ["One point-to-point queue shared by both", "Pub/sub, or a topic with separate groups", "Synchronous HTTP calls only", "No messaging — use a shared table"],
      "correct": 1,
      "explanation": "Both need copies."
    },
    {
      "section": "Part A: design the solution",
      "question": "Why should Part A include an error-handling approach?",
      "options": ["It's decoration for the document", "Messaging never fails in practice", "Outages and bad messages need a plan", "It's optional in production designs"],
      "correct": 2,
      "explanation": "Error handling."
    },
    {
      "section": "Part A: design the solution",
      "question": "Which message format would suit the capstone, based on the course examples?",
      "options": ["A screenshot of each order page", "A Word document attached per order", "Plain text with no identifiers at all", "JSON with messageId, eventType, orderId, amount"],
      "correct": 3,
      "explanation": "Message design."
    },
    {
      "section": "Part B: implement with one technology",
      "question": "How many technology options does Part B offer?",
      "options": ["One: Kafka only", "Two: IBM MQ or Kafka", "Four: including RabbitMQ", "Three: IBM MQ, MSMQ or Kafka"],
      "correct": 3,
      "explanation": "Options."
    },
    {
      "section": "Part B: implement with one technology",
      "question": "In the IBM MQ option, what do you investigate after retrieving the message?",
      "options": [
        "Partitions and offsets",
        "Active Directory",
        "Consumer lag",
        "Queue depth"
      ],
      "correct": 3,
      "explanation": "IBM MQ option."
    },
    {
      "section": "Part B: implement with one technology",
      "question": "In the MSMQ option, what kind of queue do you create?",
      "options": [
        "A Kafka topic",
        "An IBM MQ transmission queue",
        "A private queue",
        "A public queue in AD"
      ],
      "correct": 2,
      "explanation": "MSMQ option."
    },
    {
      "section": "Part B: implement with one technology",
      "question": "In the Kafka option, what do you inspect after consuming the event?",
      "options": [
        "Queue depth only",
        "Partitions and offsets",
        "Channel status",
        "MSMQ journal"
      ],
      "correct": 1,
      "explanation": "Kafka option."
    },
    {
      "section": "Part B: implement with one technology",
      "question": "In the Kafka option, what do you create first?",
      "options": [
        "A private queue",
        "An orders topic",
        "A local queue",
        "A channel"
      ],
      "correct": 1,
      "explanation": "Kafka option."
    },
    {
      "section": "Part B: implement with one technology",
      "question": "In the MSMQ option, what do you verify at the end?",
      "options": [
        "That Kafka received it",
        "That the channel started",
        "That the message was processed",
        "That partitions exist"
      ],
      "correct": 2,
      "explanation": "MSMQ option."
    },
    {
      "section": "Part C: troubleshooting challenge",
      "question": "Which problem is NOT one of the three in Part C?",
      "options": [
        "The receiving application is offline",
        "A message contains invalid information",
        "The same business event is processed more than once",
        "The broker's licence expired"
      ],
      "correct": 3,
      "explanation": "Three problems."
    },
    {
      "section": "Part C: troubleshooting challenge",
      "question": "The receiving application is offline. Which ideas help?",
      "options": ["Deleting the queue", "Persistence plus depth/lag monitoring", "Turning off the producer for good", "Idempotency, and nothing else"],
      "correct": 1,
      "explanation": "Hint 1."
    },
    {
      "section": "Part C: troubleshooting challenge",
      "question": "A message contains invalid information. Which ideas help?",
      "options": ["Unlimited retries until it passes", "Validation, limited retries, a DLQ", "Silent deletion of the message", "More partitions on the topic"],
      "correct": 1,
      "explanation": "Hint 2."
    },
    {
      "section": "Part C: troubleshooting challenge",
      "question": "The same business event is processed twice. Which control helps?",
      "options": [
        "More retries",
        "Idempotency controls",
        "A larger queue",
        "Turning off persistence"
      ],
      "correct": 1,
      "explanation": "Hint 3."
    },
    {
      "section": "Part C: troubleshooting challenge",
      "question": "An order message has amount = 'abc'. Where should it end up after limited retries?",
      "options": ["The inventory database", "The DLQ, for investigation", "Retried forever", "Every consumer's inbox"],
      "correct": 1,
      "explanation": "Invalid data."
    },
    {
      "section": "Part C: troubleshooting challenge",
      "question": "The payment service charged the same order twice after a redelivery. What is the fix?",
      "options": ["Remove the queue and call payment directly", "Make payment idempotent, tracking order IDs", "Increase the number of retries allowed", "Add more consumers to the payment service"],
      "correct": 1,
      "explanation": "Duplicates."
    },
    {
      "section": "Part C: troubleshooting challenge",
      "question": "Inventory was offline for an hour. How do you show it caught up afterwards?",
      "options": ["The producer restarts on its own", "Queue depth or lag falls back to normal", "The dead-letter queue starts filling", "Nothing can show it caught up"],
      "correct": 1,
      "explanation": "Recovery."
    },
    {
      "section": "Capstone deliverables",
      "question": "Which deliverable shows how the order, payment and inventory systems connect?",
      "options": [
        "A messaging architecture diagram",
        "A logo",
        "A spreadsheet of salaries",
        "A video game"
      ],
      "correct": 0,
      "explanation": "Deliverables."
    },
    {
      "section": "Capstone deliverables",
      "question": "Which deliverable explains your choice between IBM MQ, MSMQ and Kafka?",
      "options": ["The chosen technology and why", "The broker's licence key", "A list of competitor products", "Your account password"],
      "correct": 0,
      "explanation": "Deliverables."
    },
    {
      "section": "Capstone deliverables",
      "question": "Which deliverable shows what an order message looks like?",
      "options": [
        "A CSS file",
        "A database dump",
        "A screenshot of your desktop",
        "An example message payload"
      ],
      "correct": 3,
      "explanation": "Deliverables."
    },
    {
      "section": "Capstone deliverables",
      "question": "Which deliverable proves your implementation actually sent and received a message?",
      "options": ["A promise that it works", "A blank page", "A design diagram only", "Evidence of delivery"],
      "correct": 3,
      "explanation": "Deliverables."
    },
    {
      "section": "Capstone deliverables",
      "question": "Which deliverable explains how you would handle the offline consumer, bad message and duplicate?",
      "options": [
        "A troubleshooting report",
        "A marketing plan",
        "A holiday request",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Deliverables."
    },
    {
      "section": "Capstone deliverables",
      "question": "Which deliverable records how your queue or topic is set up?",
      "options": ["The office floor plan", "A sales forecast", "The project logo", "The queue/topic config"],
      "correct": 3,
      "explanation": "Deliverables."
    },
    {
      "section": "Capstone deliverables",
      "question": "How many capstone deliverables are there?",
      "options": [
        "Two",
        "Ten",
        "Six",
        "Four"
      ],
      "correct": 2,
      "explanation": "Six deliverables."
    },
    {
      "section": "How the capstone is assessed",
      "question": "Which capstone criterion carries the most marks?",
      "options": [
        "Documentation (10)",
        "Working implementation (25)",
        "Technology selection (15)",
        "Message design (15)"
      ],
      "correct": 1,
      "explanation": "Rubric."
    },
    {
      "section": "How the capstone is assessed",
      "question": "How many marks is the architecture diagram worth?",
      "options": [
        "20",
        "10",
        "25",
        "5"
      ],
      "correct": 0,
      "explanation": "Rubric."
    },
    {
      "section": "How the capstone is assessed",
      "question": "How many marks is failure handling worth in the capstone?",
      "options": [
        "15",
        "25",
        "5",
        "30"
      ],
      "correct": 0,
      "explanation": "Rubric."
    },
    {
      "section": "How the capstone is assessed",
      "question": "How many marks is documentation worth in the capstone?",
      "options": [
        "20",
        "25",
        "15",
        "10"
      ],
      "correct": 3,
      "explanation": "Rubric."
    },
    {
      "section": "How the capstone is assessed",
      "question": "What is the recommended pass mark for the knowledge, practical and capstone assessments?",
      "options": [
        "50%",
        "70%",
        "90%",
        "100%"
      ],
      "correct": 1,
      "explanation": "Pass mark."
    },
    {
      "section": "How the capstone is assessed",
      "question": "In the practical rubric, how many marks are for producing a message?",
      "options": [
        "15",
        "10",
        "25",
        "5"
      ],
      "correct": 0,
      "explanation": "Practical rubric."
    },
    {
      "section": "How the capstone is assessed",
      "question": "In the practical rubric, how many marks are for identifying common messaging errors?",
      "options": [
        "15",
        "10",
        "5",
        "20"
      ],
      "correct": 0,
      "explanation": "Practical rubric."
    },
    {
      "section": "How the capstone is assessed",
      "question": "In the practical rubric, how many marks are for explaining technology selection?",
      "options": [
        "10",
        "15",
        "25",
        "5"
      ],
      "correct": 0,
      "explanation": "Practical rubric."
    },
    {
      "section": "How the capstone is assessed",
      "question": "What is the total for both the capstone and practical rubrics?",
      "options": [
        "50 each",
        "70 each",
        "100 marks each",
        "200 combined only"
      ],
      "correct": 2,
      "explanation": "Totals."
    },
    {
      "section": "Course completion",
      "question": "What score must you reach on the knowledge assessment to complete the course?",
      "options": [
        "At least 50%",
        "100%",
        "Any score",
        "At least 70%"
      ],
      "correct": 3,
      "explanation": "Completion."
    },
    {
      "section": "Course completion",
      "question": "Which hands-on work is required to complete the course?",
      "options": ["The IBM MQ, MSMQ and Kafka labs (or equivalents)", "Writing a short essay on messaging history", "Installing all three products in production", "Passing a timed typing test"],
      "correct": 0,
      "explanation": "Completion."
    },
    {
      "section": "Course completion",
      "question": "Besides the labs and the quiz, which project must you submit to complete the course?",
      "options": [
        "Submitting the capstone",
        "Buying a licence",
        "Running a production outage",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Completion."
    },
    {
      "section": "Course completion",
      "question": "Which skill must you demonstrate to complete the course?",
      "options": ["Memorising every IBM MQ command", "Basic messaging troubleshooting", "Writing Kafka from scratch", "Building a full website"],
      "correct": 1,
      "explanation": "Completion."
    },
    {
      "section": "Why should you know this?",
      "question": "Why build the capstone?",
      "options": ["It's decoration for the course portfolio", "It replaces the lessons for experienced learners", "It's only used by instructors for grading", "It ties the course into one design you can explain"],
      "correct": 3,
      "explanation": "Lesson intro."
    }
  ]
};
