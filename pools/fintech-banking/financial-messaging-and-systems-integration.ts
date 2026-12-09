import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "financial-messaging-and-systems-integration",
  "idPrefix": "fin.messaging",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "Why do financial integrations fail?",
      "options": [
        "Messages never fail",
        "Only users cause failures",
        "Integrations don't exist",
        "Messages are malformed, mapped wrongly or lost"
      ],
      "correct": 3,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A payment provider's webhook arrives twice. What should your handler do?",
      "options": [
        "Process it once",
        "Process it twice",
        "Ignore all webhooks",
        "Delete the account"
      ],
      "correct": 0,
      "explanation": "Use case 2."
    },
    {
      "section": "Why should you know this?",
      "question": "How do you trace one payment across three systems?",
      "options": [
        "With a correlation ID",
        "By guessing timestamps",
        "By amount only",
        "You can't"
      ],
      "correct": 0,
      "explanation": "Use case 3."
    },
    {
      "section": "Message standards",
      "question": "Which standard carries card transaction messages like authorizations and reversals?",
      "options": [
        "ISO 20022",
        "SWIFT MT",
        "JSON Schema",
        "ISO 8583"
      ],
      "correct": 3,
      "explanation": "ISO 8583."
    },
    {
      "section": "Message standards",
      "question": "Which is the modern, data-rich XML-based standard for payments?",
      "options": [
        "ISO 8583",
        "SWIFT MT",
        "ISO 20022",
        "CSV"
      ],
      "correct": 2,
      "explanation": "ISO 20022."
    },
    {
      "section": "Message standards",
      "question": "What are SWIFT MT messages?",
      "options": [
        "Card messages",
        "SWIFT's older message types for international payments",
        "Mobile wallet tokens",
        "ACH files"
      ],
      "correct": 1,
      "explanation": "MT."
    },
    {
      "section": "Message standards",
      "question": "What are SWIFT MX messages?",
      "options": [
        "Card authorizations",
        "Older SWIFT formats",
        "Bank statements in PDF",
        "SWIFT's ISO 20022-based messages, replacing MT"
      ],
      "correct": 3,
      "explanation": "MX."
    },
    {
      "section": "Message standards",
      "question": "You're integrating card authorizations from a switch. Which standard will you likely see?",
      "options": [
        "SWIFT MX",
        "ISO 20022 payments only",
        "ISO 8583",
        "HTML"
      ],
      "correct": 2,
      "explanation": "Cards."
    },
    {
      "section": "Message standards",
      "question": "Which SWIFT format is being replaced?",
      "options": [
        "MX",
        "ISO 20022",
        "MT",
        "Neither"
      ],
      "correct": 2,
      "explanation": "MT to MX."
    },
    {
      "section": "Message standards",
      "question": "Which format is XML-based?",
      "options": [
        "ISO 8583",
        "SWIFT MT",
        "None",
        "ISO 20022"
      ],
      "correct": 3,
      "explanation": "XML."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "What does a message contract define?",
      "options": [
        "Fields, formats and rules",
        "Prices",
        "Staff names",
        "Branch hours"
      ],
      "correct": 0,
      "explanation": "Contract."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "When should incoming messages be validated?",
      "options": [
        "After settlement",
        "Never",
        "Only monthly",
        "Before processing"
      ],
      "correct": 3,
      "explanation": "Validate first."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "What do transformation and mapping do?",
      "options": [
        "Encrypt messages",
        "Delete messages",
        "Convert one format into another without losing or misreading data",
        "Settle payments"
      ],
      "correct": 2,
      "explanation": "Mapping."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "An amount field is mapped from cents into dollars twice by mistake. What kind of error is this?",
      "options": [
        "A mapping error",
        "A settlement error",
        "A KYC failure",
        "A chargeback"
      ],
      "correct": 0,
      "explanation": "Mapping bug."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "A message arrives with a missing mandatory field. What should happen?",
      "options": [
        "Reject it with a clear error",
        "Guess the value",
        "Process it anyway",
        "Ignore it silently"
      ],
      "correct": 0,
      "explanation": "Validation."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "Converting an ISO 20022 message into your internal payment model is what?",
      "options": [
        "Settlement",
        "Clearing",
        "Transformation and mapping",
        "Capture"
      ],
      "correct": 2,
      "explanation": "Mapping."
    },
    {
      "section": "Asynchronous integration",
      "question": "Why do many payment providers respond later rather than immediately?",
      "options": [
        "Their processing completes asynchronously",
        "They're broken",
        "They don't respond at all",
        "Regulators require delays"
      ],
      "correct": 0,
      "explanation": "Async."
    },
    {
      "section": "Asynchronous integration",
      "question": "What is a webhook?",
      "options": [
        "A type of loan",
        "A card network",
        "A database index",
        "A notification sent to your system when something happens"
      ],
      "correct": 3,
      "explanation": "Webhook."
    },
    {
      "section": "Asynchronous integration",
      "question": "Why must webhook handlers be idempotent?",
      "options": [
        "Webhooks never repeat",
        "To slow them down",
        "The same notification can arrive more than once",
        "It's optional"
      ],
      "correct": 2,
      "explanation": "Repeats."
    },
    {
      "section": "Asynchronous integration",
      "question": "What should handlers verify about a notification?",
      "options": [
        "That it really came from the provider",
        "Its font",
        "Its colour",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Authenticity."
    },
    {
      "section": "Asynchronous integration",
      "question": "Which mechanism tells your system that a payment has settled later on?",
      "options": [
        "A synchronous reply only",
        "A customer email",
        "A trial balance",
        "An asynchronous callback or webhook"
      ],
      "correct": 3,
      "explanation": "Callbacks."
    },
    {
      "section": "Asynchronous integration",
      "question": "A fake webhook claims a payment succeeded. What protects you?",
      "options": [
        "Trusting all webhooks",
        "Faster servers",
        "More logs",
        "Verifying the notification came from the provider, e.g. via a signature"
      ],
      "correct": 3,
      "explanation": "Verification."
    },
    {
      "section": "Correlation and traceability",
      "question": "What does a correlation ID do?",
      "options": [
        "Encrypts the payment",
        "Sets interest",
        "Generates fees",
        "Links every message and log entry for one payment across systems"
      ],
      "correct": 3,
      "explanation": "Correlation."
    },
    {
      "section": "Correlation and traceability",
      "question": "How should errors be handled in integrations?",
      "options": [
        "Explicitly, recorded with enough detail to investigate",
        "Silently ignored",
        "Only shown to users",
        "Deleted"
      ],
      "correct": 0,
      "explanation": "Errors."
    },
    {
      "section": "Correlation and traceability",
      "question": "Support needs to see every system a payment passed through. What enables this?",
      "options": [
        "Separate random IDs per system",
        "Traceability with a shared correlation ID",
        "No logging",
        "Screenshots"
      ],
      "correct": 1,
      "explanation": "Tracing."
    },
    {
      "section": "Secure communication",
      "question": "How are gateway and partner connections protected?",
      "options": [
        "Encrypted channels authenticated with keys or certificates",
        "Plain HTTP",
        "Shared passwords in email",
        "No protection"
      ],
      "correct": 0,
      "explanation": "Secure channels."
    },
    {
      "section": "Secure communication",
      "question": "Why might payloads be signed?",
      "options": [
        "So the receiver can check they weren't altered",
        "To compress them",
        "To slow them",
        "For decoration"
      ],
      "correct": 0,
      "explanation": "Integrity."
    },
    {
      "section": "Secure communication",
      "question": "What does signing a message protect against?",
      "options": [
        "Slow networks",
        "Currency changes",
        "Tampering in transit",
        "High fees"
      ],
      "correct": 2,
      "explanation": "Tampering."
    },
    {
      "section": "Practical: route financial messages",
      "question": "What does the routing pipeline do first with each message?",
      "options": [
        "Settle it",
        "Validate it",
        "Delete it",
        "Charge a fee"
      ],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Practical: route financial messages",
      "question": "What happens to invalid messages in the pipeline?",
      "options": [
        "They're rejected with clear errors",
        "They're processed anyway",
        "They're silently dropped",
        "They're settled"
      ],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Practical: route financial messages",
      "question": "What is logged throughout the pipeline?",
      "options": [
        "The customer's password",
        "Nothing",
        "A correlation ID",
        "Card numbers in full"
      ],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "Practical: route financial messages",
      "question": "After validation, what happens to valid messages?",
      "options": [
        "They're deleted",
        "They're transformed into an internal format and routed",
        "They're emailed",
        "They're printed"
      ],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Message standards",
      "question": "Which standard would you associate with ATM and POS messages?",
      "options": [
        "ISO 20022 cross-border",
        "SWIFT MX",
        "ISO 8583",
        "CSV"
      ],
      "correct": 2,
      "explanation": "Cards/ATM."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "Why is mapping error-prone?",
      "options": [
        "Mapping never fails",
        "It only renames files",
        "Fields can be lost, misread or put in the wrong units",
        "It's done by networks"
      ],
      "correct": 2,
      "explanation": "Risk."
    },
    {
      "section": "Asynchronous integration",
      "question": "Synchronous vs asynchronous: which waits for an immediate response?",
      "options": [
        "Webhooks",
        "Callbacks",
        "Event notifications",
        "Synchronous request/response"
      ],
      "correct": 3,
      "explanation": "Sync."
    },
    {
      "section": "Correlation and traceability",
      "question": "Without a correlation ID, what becomes hard?",
      "options": [
        "Following one payment end to end across systems",
        "Encrypting data",
        "Calculating fees",
        "Opening accounts"
      ],
      "correct": 0,
      "explanation": "Tracing."
    },
    {
      "section": "Secure communication",
      "question": "Which is an example of authenticating a partner connection?",
      "options": [
        "Plain HTTP",
        "Mutual TLS with certificates",
        "No authentication",
        "A public password"
      ],
      "correct": 1,
      "explanation": "Certificates."
    },
    {
      "section": "Message standards",
      "question": "Which pair are both SWIFT message families for international payments?",
      "options": [
        "ISO 8583 and EMV",
        "JSON and CSV",
        "MT and MX",
        "ACH and RTGS"
      ],
      "correct": 2,
      "explanation": "SWIFT families."
    },
    {
      "section": "Correlation and traceability",
      "question": "A payment fails in the third system. What lets you find its earlier messages quickly?",
      "options": [
        "Searching by today's date only",
        "Asking the customer",
        "Searching logs by its correlation ID",
        "Restarting all systems"
      ],
      "correct": 2,
      "explanation": "Correlation."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "An API contract says amount is required and positive. A message has -50. What happens?",
      "options": [
        "It's processed",
        "Validation rejects it",
        "It's rounded up",
        "It becomes a refund"
      ],
      "correct": 1,
      "explanation": "Rules."
    },
    {
      "section": "Asynchronous integration",
      "question": "Your system receives a 'payment settled' webhook for a payment it doesn't know. What should it do?",
      "options": [
        "Create a random payment",
        "Record and investigate it rather than guess",
        "Credit a random customer",
        "Ignore it forever"
      ],
      "correct": 1,
      "explanation": "Unknown event."
    },
    {
      "section": "Correlation and traceability",
      "question": "Where should the correlation ID appear?",
      "options": [
        "Only in the first message",
        "In every message and log entry for that payment",
        "Only in the UI",
        "Nowhere"
      ],
      "correct": 1,
      "explanation": "Everywhere."
    },
    {
      "section": "Message standards",
      "question": "MT vs MX: which one is the newer format?",
      "options": [
        "MT",
        "MX",
        "They're the same age",
        "Neither exists"
      ],
      "correct": 1,
      "explanation": "Newer."
    },
    {
      "section": "Secure communication",
      "question": "Should financial messages ever travel unencrypted between partners?",
      "options": [
        "Yes, if small",
        "Only on weekends",
        "Only for refunds",
        "No"
      ],
      "correct": 3,
      "explanation": "Encryption."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "What should happen if you can't map a field from an incoming message?",
      "options": [
        "Fill in a default silently",
        "Drop the message silently",
        "Duplicate it",
        "Fail clearly and record the error rather than guess"
      ],
      "correct": 3,
      "explanation": "No guessing."
    },
    {
      "section": "Asynchronous integration",
      "question": "A webhook handler processes the same 'refund issued' event twice. What's the risk?",
      "options": [
        "Nothing",
        "Double refund",
        "Faster processing",
        "Lower fees"
      ],
      "correct": 1,
      "explanation": "Duplicate effect."
    },
    {
      "section": "Practical: route financial messages",
      "question": "What kind of messages does the practical use?",
      "options": [
        "Live bank messages",
        "Customer emails",
        "Card numbers",
        "Simulated financial messages"
      ],
      "correct": 3,
      "explanation": "Simulated."
    },
    {
      "section": "Why should you know this?",
      "question": "Which skill does mapping an ISO 8583 authorization build?",
      "options": [
        "Transforming external financial messages into your internal format",
        "Designing logos",
        "Writing CSS",
        "Opening branches"
      ],
      "correct": 0,
      "explanation": "Mapping skill."
    },
    {
      "section": "Correlation and traceability",
      "question": "What makes an integration 'traceable'?",
      "options": [
        "It's encrypted",
        "It's fast",
        "You can follow each payment through every system and log",
        "It's cheap"
      ],
      "correct": 2,
      "explanation": "Traceability."
    },
    {
      "section": "Contracts, validation and mapping",
      "question": "Why agree an API contract before building an integration?",
      "options": [
        "It's a legal formality only",
        "It slows teams",
        "It's not needed",
        "Both sides then know exactly what to send and expect"
      ],
      "correct": 3,
      "explanation": "Contracts."
    }
  ]
};
