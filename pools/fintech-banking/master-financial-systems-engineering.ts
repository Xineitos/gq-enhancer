import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "fintech-banking",
  "domain": "financial-systems-engineering",
  "idPrefix": "fin.m.sys",
  "questions": ([
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Core banking components",
      "question": "A customer updates their phone number in the app, and every bank system should see it. Which system holds the master record?",
      "options": ["The core ledger engine", "The customer information system", "The card authorization switch", "The treasury management system"],
      "correct": 1,
      "explanation": "CIS."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Core banking components",
      "question": "A savings account is changed to 'frozen'. Which system records that status?",
      "options": [
        "The switch",
        "Regulatory reporting",
        "The card network",
        "Account management"
      ],
      "correct": 3,
      "explanation": "Accounts."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Core banking components",
      "question": "Every debit and credit must be recorded and balances kept. Which system?",
      "options": [
        "The CIS",
        "The switch",
        "The ledger engine",
        "The loan system"
      ],
      "correct": 2,
      "explanation": "Ledger."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Core banking components",
      "question": "An outgoing payment must be sent via ACH, RTGS or a wire. Which system decides and routes it?",
      "options": [
        "The switch",
        "The CIS",
        "The treasury system",
        "The payment hub"
      ],
      "correct": 3,
      "explanation": "Payment hub."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Core banking components",
      "question": "A customer uses their card at another bank's ATM. Which system routes the request to and from the network?",
      "options": [
        "The switch",
        "The payment hub",
        "The loan system",
        "The ledger engine"
      ],
      "correct": 0,
      "explanation": "Switch."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Supporting systems",
      "question": "A new credit card must be issued and its authorizations handled. Which system?",
      "options": [
        "Loan system",
        "Card management",
        "Treasury system",
        "CIS"
      ],
      "correct": 1,
      "explanation": "Cards."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Supporting systems",
      "question": "A mortgage application needs approving and its repayments tracking. Which system?",
      "options": [
        "Card management",
        "The loan system",
        "Switch",
        "Payment hub"
      ],
      "correct": 1,
      "explanation": "Loans."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Supporting systems",
      "question": "The bank needs to manage its FX exposure and funding. Which system?",
      "options": [
        "The treasury system",
        "Fraud system",
        "CIS",
        "Switch"
      ],
      "correct": 0,
      "explanation": "Treasury."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Supporting systems",
      "question": "A login from an unusual country is scored and blocked. Which system?",
      "options": [
        "Treasury system",
        "Loan system",
        "Regulatory reporting",
        "The fraud system"
      ],
      "correct": 3,
      "explanation": "Fraud."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Supporting systems",
      "question": "Quarterly figures must be submitted to the regulator. Which system produces them?",
      "options": [
        "Switch",
        "Card management",
        "Regulatory reporting",
        "Payment hub"
      ],
      "correct": 2,
      "explanation": "Reporting."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Legacy infrastructure",
      "question": "Balances in a bank's app only update overnight. What legacy trait is likely behind this?",
      "options": ["Real-time events published by the core", "Open banking APIs called each night", "Instant payments settled overnight", "Batch processing on a mainframe core"],
      "correct": 3,
      "explanation": "Batch."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Legacy infrastructure",
      "question": "A bank wants a new mobile app but its core is a 30-year-old mainframe. What's the usual approach?",
      "options": ["Replace the whole core overnight in one go", "Delete the mainframe and migrate later", "Build new services around the core, step by step", "Stop offering apps until the core is replaced"],
      "correct": 2,
      "explanation": "Wrap the core."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Legacy infrastructure",
      "question": "Why are banks cautious about changing legacy cores?",
      "options": ["They're critical, and changing them is risky and slow", "They're cheap and quick to replace when needed", "They hold no customer data worth migrating", "Regulators ban any changes to core systems"],
      "correct": 0,
      "explanation": "Risk."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Modern architecture",
      "question": "A retailer offers its customers a branded bank account run on a licensed bank's infrastructure. Which model?",
      "options": [
        "BaaS",
        "Open banking",
        "A mainframe",
        "RTGS"
      ],
      "correct": 0,
      "explanation": "BaaS."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Modern architecture",
      "question": "With the customer's consent, a budgeting app reads their transactions from three banks. Which model?",
      "options": [
        "BaaS",
        "Correspondent banking",
        "Open banking",
        "Batch processing"
      ],
      "correct": 2,
      "explanation": "Open banking."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Modern architecture",
      "question": "When a loan is approved, the documents, notifications and analytics services all react without the loan service calling each one. Which pattern?",
      "options": [
        "Batch files",
        "Manual processing",
        "Synchronous chains",
        "Event-driven architecture"
      ],
      "correct": 3,
      "explanation": "Events."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Modern architecture",
      "question": "A bank exposes 'create payment' and 'get balance' to partners through documented endpoints. What is this?",
      "options": [
        "API banking",
        "Mainframe batch",
        "Correspondent banking",
        "Clearing"
      ],
      "correct": 0,
      "explanation": "API banking."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Practical: design a digital bank",
      "question": "In your digital bank design, where should mobile and web apps send their requests?",
      "options": [
        "Straight to the ledger database",
        "Through an API gateway",
        "To SWIFT",
        "To the card network directly"
      ],
      "correct": 1,
      "explanation": "Gateway."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Practical: design a digital bank",
      "question": "Which component in your design connects the transaction engine to external payment rails?",
      "options": [
        "The payment hub",
        "The CIS",
        "The fraud service",
        "The mobile app"
      ],
      "correct": 0,
      "explanation": "Rails."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Practical: design a digital bank",
      "question": "Notifications should react to 'payment posted' without blocking the payment. How should that interaction be marked?",
      "options": [
        "As a synchronous call",
        "As an event (asynchronous)",
        "As a batch file",
        "Not at all"
      ],
      "correct": 1,
      "explanation": "Async."
    },
    {
      "topic": "core-banking-systems-and-financial-architecture",
      "section": "Why should you know this?",
      "question": "Why do fintech engineers need to know core banking components?",
      "options": ["They never interact with the core systems", "Only auditors ever use the core systems", "They're optional for most banking products", "New products must connect to or modernise them"],
      "correct": 3,
      "explanation": "Relevance."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "ACID transactions",
      "question": "A transfer debits A, then the database crashes before crediting B, and on restart A's debit is gone too. Which property protected the customer?",
      "options": [
        "Durability",
        "Atomicity",
        "Isolation",
        "Consistency"
      ],
      "correct": 1,
      "explanation": "All or nothing."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "ACID transactions",
      "question": "After a confirmed payment, the server crashes, and on restart the payment is still recorded. Which property?",
      "options": [
        "Atomicity",
        "Durability",
        "Isolation",
        "Consistency"
      ],
      "correct": 1,
      "explanation": "Survives crashes."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "ACID transactions",
      "question": "Two transfers run at once, and neither sees the other's half-finished updates. Which property?",
      "options": [
        "Durability",
        "Isolation",
        "Atomicity",
        "Consistency"
      ],
      "correct": 1,
      "explanation": "Isolation."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Concurrency and race conditions",
      "question": "Two simultaneous $60 withdrawals both succeed on a $100 balance, leaving −$20. What happened?",
      "options": [
        "A race condition",
        "Correct behaviour",
        "A chargeback",
        "Netting"
      ],
      "correct": 0,
      "explanation": "Race."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Concurrency and race conditions",
      "question": "Which fix stops two withdrawals from reading the same stale balance?",
      "options": ["A bigger server that runs requests faster", "More logging around each withdrawal", "Row locks or optimistic concurrency checks", "A faster network between the services"],
      "correct": 2,
      "explanation": "Locking."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Double spending and idempotency",
      "question": "A mobile app retries a payment after a timeout with the same idempotency key. What should the server do?",
      "options": ["Charge the customer again for the retry", "Return the original result, charging nothing new", "Reject the customer as a likely fraudster", "Create a new key and process it as new"],
      "correct": 1,
      "explanation": "Idempotency."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Double spending and idempotency",
      "question": "A customer double-taps 'pay' and two identical requests arrive. Which mechanism prevents two charges?",
      "options": [
        "A faster button",
        "Interest posting",
        "An idempotency key",
        "A chargeback"
      ],
      "correct": 2,
      "explanation": "Duplicate taps."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "State machines",
      "question": "A bug lets a declined payment move to 'posted'. Which design would have prevented it?",
      "options": ["More logging around each status change", "A faster database for status updates", "A new UI that hides declined payments", "A state machine enforcing allowed transitions"],
      "correct": 3,
      "explanation": "Transitions."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "State machines",
      "question": "In the course's flow, which state comes straight after 'authorized'?",
      "options": [
        "Validating",
        "Processing",
        "Completed",
        "Declined"
      ],
      "correct": 1,
      "explanation": "Flow."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Transaction statuses",
      "question": "A transfer's entries are recorded, but interbank obligations aren't discharged yet. Which status fits best?",
      "options": ["Posted (not yet settled)", "Settled with the other bank", "Initiated by the customer", "Declined by the issuer"],
      "correct": 0,
      "explanation": "Posted vs settled."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Transaction statuses",
      "question": "A payment link's validity period passes before the customer pays. Which status?",
      "options": [
        "Failed",
        "Expired",
        "Disputed",
        "Refunded"
      ],
      "correct": 1,
      "explanation": "Expired."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Distributed transactions and sagas",
      "question": "A payment spans the account, fraud and ledger services. Why can't one database transaction cover it?",
      "options": ["Databases are too small for payments", "It's illegal for one transaction to span services", "All the services share one database table", "Each service owns its data, across a network"],
      "correct": 3,
      "explanation": "Distributed."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Distributed transactions and sagas",
      "question": "In a saga, step 3 fails after steps 1 and 2 succeeded. What runs?",
      "options": ["Nothing — the saga simply stops", "Step 3 again, forever, until it works", "The compensating steps for 1 and 2", "A new saga starting from step 1"],
      "correct": 2,
      "explanation": "Compensation."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Distributed transactions and sagas",
      "question": "A service saves a payment but crashes before publishing the 'payment created' event. Which pattern prevents a lost event?",
      "options": ["The transactional outbox", "A larger message queue", "Manual emails to teams", "More retries on publish"],
      "correct": 0,
      "explanation": "Outbox."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Retries, timeouts and ordering",
      "question": "A downstream call times out. What must happen before deciding whether to retry?",
      "options": ["Retry immediately, just in case", "Assume the call failed", "Check the transaction's actual status", "Assume the call succeeded"],
      "correct": 2,
      "explanation": "Status check."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Retries, timeouts and ordering",
      "question": "A reversal is processed before the original debit it reverses. What property was violated?",
      "options": [
        "Durability",
        "Ordering",
        "Tokenization",
        "Netting"
      ],
      "correct": 1,
      "explanation": "Order."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Retries, timeouts and ordering",
      "question": "The balance service and the statement service briefly disagree after a payment, then match. What is this?",
      "options": [
        "Eventual consistency",
        "Data loss",
        "Fraud",
        "A race condition"
      ],
      "correct": 0,
      "explanation": "Eventual."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Precision, rounding and currencies",
      "question": "A developer stores $19.99 as a float and totals are off by a cent. What's the fix?",
      "options": ["Use integer minor units or a decimal type", "Round the totals randomly to hide it", "Use larger floats with more precision", "Ignore it, since it's only a cent"],
      "correct": 0,
      "explanation": "Precision."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Precision, rounding and currencies",
      "question": "A system stores 100 without a currency. Why is that dangerous?",
      "options": ["It isn't — a number means the same everywhere", "100 JMD and 100 USD differ, with different decimals", "All currencies are equal in value anyway", "It saves space in the database without risk"],
      "correct": 1,
      "explanation": "Currency."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Precision, rounding and currencies",
      "question": "Interest calculations produce fractions of a cent. What should the system have?",
      "options": ["No rounding — keep every fraction", "An explicit, defined rounding rule", "Random rounding to average out", "Rounding left to the language default"],
      "correct": 1,
      "explanation": "Rounding."
    },
    {
      "topic": "advanced-transaction-processing-and-reliability",
      "section": "Practical: a safe transfer service",
      "question": "Your transfer service crashes between the debit and the credit. On recovery, what must it do?",
      "options": ["Complete the transfer or compensate the debit", "Leave it half-done for the support team", "Delete both the debit and the credit", "Debit the customer again to be safe"],
      "correct": 0,
      "explanation": "Recovery."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Message standards",
      "question": "Your switch receives card authorization messages. Which standard are they most likely in?",
      "options": [
        "ISO 20022",
        "SWIFT MT",
        "ISO 8583",
        "HTML"
      ],
      "correct": 2,
      "explanation": "ISO 8583."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Message standards",
      "question": "A bank is upgrading its international payments to richer, structured XML messages. Which standard?",
      "options": [
        "ISO 20022",
        "ISO 8583",
        "SWIFT MT",
        "CSV"
      ],
      "correct": 0,
      "explanation": "ISO 20022."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Message standards",
      "question": "SWIFT is moving banks from MT messages to which format?",
      "options": ["MX (ISO 20022-based)", "ISO 8583 card messages", "JSON over REST only", "Fax for large payments"],
      "correct": 0,
      "explanation": "MX."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Contracts, validation and mapping",
      "question": "An incoming payment message is missing the beneficiary account. What should the system do?",
      "options": ["Guess the account from the name", "Process it anyway and fix it later", "Drop it silently from the queue", "Reject it with a clear validation error"],
      "correct": 3,
      "explanation": "Validation."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Contracts, validation and mapping",
      "question": "You convert ISO 20022 payments into your internal model, and amounts arrive 100× too large. Where is the bug?",
      "options": ["In the SWIFT network's handling", "In the customer's own bank", "In the settlement with the other bank", "In the mapping (a units conversion)"],
      "correct": 3,
      "explanation": "Mapping."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Contracts, validation and mapping",
      "question": "Why validate messages before processing rather than after?",
      "options": ["It's faster to validate afterwards", "Validation is optional for trusted partners", "So bad data never reaches the ledger", "To slow processing down for safety"],
      "correct": 2,
      "explanation": "Validate first."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Asynchronous integration",
      "question": "A payment provider calls your URL to say a payment settled. What is this?",
      "options": ["A synchronous reply to a request", "A batch file sent overnight", "A SWIFT message to your bank", "A webhook (asynchronous callback)"],
      "correct": 3,
      "explanation": "Webhook."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Asynchronous integration",
      "question": "The provider sends the same 'payment settled' webhook three times. How should your handler behave?",
      "options": ["Credit the customer three times", "Ignore all of them as duplicates", "Crash so someone investigates", "Process it once (idempotently)"],
      "correct": 3,
      "explanation": "Idempotent handler."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Asynchronous integration",
      "question": "An attacker posts a fake 'payment succeeded' webhook to your endpoint. What protects you?",
      "options": ["Trusting every webhook that arrives", "Verifying it came from the provider", "A faster server to handle webhooks", "More logs for every webhook"],
      "correct": 1,
      "explanation": "Authenticity."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Correlation and traceability",
      "question": "A payment passes through the gateway, the payment hub and the ledger. How do you find every log line for it?",
      "options": [
        "Search by its correlation ID",
        "Search by today's date",
        "Ask the customer",
        "Restart all systems"
      ],
      "correct": 0,
      "explanation": "Correlation."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Correlation and traceability",
      "question": "An integration error is logged as just 'failed'. What's missing?",
      "options": ["Enough detail to investigate", "Nothing — failed is enough", "A shorter, smaller message", "A colour code for the level"],
      "correct": 0,
      "explanation": "Error detail."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Secure communication",
      "question": "A partner wants to connect over plain HTTP to send payment files. What should you require?",
      "options": ["Nothing — plain HTTP is fine for files", "A shared password sent by email", "A faster connection for large files", "An encrypted, authenticated channel"],
      "correct": 3,
      "explanation": "Secure channel."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Secure communication",
      "question": "How can a receiver tell a payment file wasn't altered in transit?",
      "options": ["The file is unusually large", "The file's name matches", "The payload's signature checks out", "The time the file arrived"],
      "correct": 2,
      "explanation": "Signatures."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Practical: route financial messages",
      "question": "In your routing pipeline, a message fails validation. What happens to it?",
      "options": ["It's routed anyway, with a warning", "It's silently dropped from the pipeline", "It's settled at the end of the day", "It's rejected with a clear error"],
      "correct": 3,
      "explanation": "Reject."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Practical: route financial messages",
      "question": "In your pipeline, what must every log line include?",
      "options": [
        "The customer's card number",
        "Nothing",
        "The correlation ID",
        "A random number"
      ],
      "correct": 2,
      "explanation": "Traceability."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Practical: route financial messages",
      "question": "After validation, what are the pipeline's next two steps?",
      "options": ["Transform to the internal format, then route it", "Delete the message, then email the sender", "Settle the payment, then audit it", "Nothing further happens to it"],
      "correct": 0,
      "explanation": "Pipeline."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Why should you know this?",
      "question": "Your integration processes a provider's 'refund issued' event twice. What harm follows?",
      "options": [
        "Nothing",
        "Faster refunds",
        "A double refund",
        "Lower fees"
      ],
      "correct": 2,
      "explanation": "Duplicates."
    },
    {
      "topic": "financial-messaging-and-systems-integration",
      "section": "Contracts, validation and mapping",
      "question": "Why agree a message contract with a partner before building?",
      "options": ["Both sides know exactly what to expect", "It's only a legal formality", "It slows delivery down needlessly", "It's never needed for partners"],
      "correct": 0,
      "explanation": "Contracts."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Identity and access",
      "question": "A bank employee logs in with a password and a code from a hardware token. What control is this?",
      "options": ["Role-based access control", "Multi-factor authentication", "Tokenization of credentials", "Maker-checker approval"],
      "correct": 1,
      "explanation": "MFA."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Identity and access",
      "question": "New support agents automatically get read-only customer access through their job role. What model?",
      "options": [
        "MFA",
        "Maker-checker",
        "Role-based access",
        "Encryption"
      ],
      "correct": 2,
      "explanation": "RBAC."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Identity and access",
      "question": "A stolen database backup is unreadable to the thief. Which control helped?",
      "options": [
        "Rate limiting",
        "Encryption at rest",
        "Maker-checker",
        "Capture"
      ],
      "correct": 1,
      "explanation": "Encryption."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Identity and access",
      "question": "A user is logged in but tries to view another customer's account. Which control should stop them?",
      "options": [
        "Authentication",
        "Authorization",
        "Encryption in transit",
        "Tokenization"
      ],
      "correct": 1,
      "explanation": "Authorization."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Segregation of duties and maker-checker",
      "question": "A payments clerk enters a $250,000 payment. What should happen before it's sent?",
      "options": ["The clerk approves it themselves", "It's sent automatically once entered", "It's deleted for being too large", "A different person approves it"],
      "correct": 3,
      "explanation": "Maker-checker."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Segregation of duties and maker-checker",
      "question": "One administrator can create users, grant themselves approval rights and approve payments. Which principle is broken?",
      "options": ["Idempotency of payment requests", "Netting of interbank obligations", "Value dating of entries", "Segregation of duties"],
      "correct": 3,
      "explanation": "SoD."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Segregation of duties and maker-checker",
      "question": "Maker-checker catches a payment typed as $50,000 instead of $5,000. What did it prevent?",
      "options": ["An error, not just fraud", "Nothing of any value", "A chargeback later on", "A KYC failure at onboarding"],
      "correct": 0,
      "explanation": "Errors."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Keys, HSMs and tokenization",
      "question": "PIN verification keys must never be exposed to application servers. Where should they live?",
      "options": [
        "In a config file",
        "In an HSM",
        "In the source code",
        "In an email"
      ],
      "correct": 1,
      "explanation": "HSM."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Keys, HSMs and tokenization",
      "question": "An encryption key may have been exposed. What key management step follows?",
      "options": [
        "Ignore it",
        "Print it",
        "Share it",
        "Rotate the key"
      ],
      "correct": 3,
      "explanation": "Rotation."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Keys, HSMs and tokenization",
      "question": "A merchant stores tokens instead of card numbers. Its database is breached. What's the main benefit?",
      "options": ["Stolen tokens aren't real card numbers", "Nothing — it's the same as cards", "The bank is closed by regulators", "Interest rates rise for customers"],
      "correct": 0,
      "explanation": "Tokenization."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Fraud detection",
      "question": "A rule blocks first-time transfers over $5,000 to new payees. What kind of detection?",
      "options": [
        "Machine learning",
        "Rule-based",
        "Manual",
        "None"
      ],
      "correct": 1,
      "explanation": "Rules."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Fraud detection",
      "question": "A model learns each customer's normal spending and scores unusual purchases. What kind of detection?",
      "options": [
        "Machine-learning detection",
        "Rule-based only",
        "Manual review only",
        "Clearing"
      ],
      "correct": 0,
      "explanation": "ML."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Fraud detection",
      "question": "A genuine customer's holiday purchases are repeatedly blocked. What problem is this?",
      "options": [
        "False positives",
        "False negatives",
        "True positives",
        "Settlement risk"
      ],
      "correct": 0,
      "explanation": "False positives."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Fraud detection",
      "question": "Fraudulent transfers keep getting through undetected. What problem is this?",
      "options": [
        "False negatives",
        "False positives",
        "True negatives",
        "Liquidity risk"
      ],
      "correct": 0,
      "explanation": "False negatives."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Fraud detection",
      "question": "A purchase gets a high risk score mid-transaction and the customer is asked for a one-time code. What is this?",
      "options": ["A batch review run overnight", "Settlement of the payment funds", "Real-time scoring with a challenge", "Netting of the bank's obligations"],
      "correct": 2,
      "explanation": "Real-time."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Audit and API security",
      "question": "A payment API accepts unlimited requests per second from one client. What's missing?",
      "options": [
        "Tokenization",
        "Rate limiting",
        "Netting",
        "Capture"
      ],
      "correct": 1,
      "explanation": "Rate limits."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Audit and API security",
      "question": "Someone edits an old audit record, and the hash chain breaks. What does this show?",
      "options": [
        "The log is tamper-evident",
        "The log is broken and useless",
        "Nothing",
        "A deposit was made"
      ],
      "correct": 0,
      "explanation": "Tamper evidence."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Audit and API security",
      "question": "An API checks the login token at the gateway but not on each internal endpoint. What should change?",
      "options": [
        "Nothing",
        "Authorize every request",
        "Remove the gateway",
        "Add colours"
      ],
      "correct": 1,
      "explanation": "Every request."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Practical: an auditable fraud workflow",
      "question": "In your fraud workflow, who may release a payment held for review?",
      "options": ["The person who created the payment", "The customer who sent the payment", "Anyone on the operations team", "An approver who didn't create it"],
      "correct": 3,
      "explanation": "Maker-checker."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Practical: an auditable fraud workflow",
      "question": "Auditors ask why a payment was released. What must your workflow be able to show?",
      "options": ["Only the amount of the payment", "The decision, who made it and when", "Nothing — releases aren't recorded", "The logo on the release screen"],
      "correct": 1,
      "explanation": "Audit."
    },
    {
      "topic": "financial-system-security-and-fraud-detection",
      "section": "Why should you know this?",
      "question": "An employee tries to approve their own high-value payment. Which control should stop them?",
      "options": [
        "MFA alone",
        "Encryption",
        "Maker-checker",
        "Rate limiting"
      ],
      "correct": 2,
      "explanation": "Use case."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Functional testing",
      "question": "The daily limit is $5,000. Which three values make a good boundary test set?",
      "options": ["$10, $20 and $30", "$4,999.99, $5,000 and $5,000.01", "$2,500 only, in the middle", "$100,000 only, far above it"],
      "correct": 1,
      "explanation": "Boundaries."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Functional testing",
      "question": "A test sends a transfer with a negative amount and expects rejection. Which type?",
      "options": [
        "Positive test",
        "Negative test",
        "Load test",
        "Smoke test"
      ],
      "correct": 1,
      "explanation": "Negative."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Functional testing",
      "question": "After running 1,000 test transactions, you check total debits equal total credits. Which test type?",
      "options": [
        "Load",
        "Accessibility",
        "Ledger integrity",
        "Security"
      ],
      "correct": 2,
      "explanation": "Integrity."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Functional testing",
      "question": "You test that your system handles responses from a payment provider's sandbox correctly. Which type?",
      "options": [
        "Unit test only",
        "Ledger integrity only",
        "UI test",
        "Payment integration test"
      ],
      "correct": 3,
      "explanation": "Integration."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Failure and recovery testing",
      "question": "A test sends the same payment request twice with the same idempotency key. What should it prove?",
      "options": [
        "Two payments are made",
        "The system crashes",
        "Nothing",
        "Only one payment is made"
      ],
      "correct": 3,
      "explanation": "Duplicates."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Failure and recovery testing",
      "question": "A test fires 50 simultaneous withdrawals at one account. What should it prove?",
      "options": ["That all 50 of the withdrawals succeed", "The balance never goes negative", "That the account is closed for safety", "Nothing beyond response times"],
      "correct": 1,
      "explanation": "Concurrency."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Failure and recovery testing",
      "question": "A test kills the service between the debit and the credit. What should happen on restart?",
      "options": ["The money is lost for good", "Extra money is created", "Nothing happens at all", "It completes or is compensated"],
      "correct": 3,
      "explanation": "Recovery."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Failure and recovery testing",
      "question": "A test feeds a processor report with one missing record into reconciliation. What should it prove?",
      "options": ["It's ignored as a rounding issue", "The ledger is deleted and rebuilt", "It's flagged as an exception", "Nothing — reconciliation passes"],
      "correct": 2,
      "explanation": "Reconciliation."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Failure and recovery testing",
      "question": "What should every failure test ultimately prove?",
      "options": ["The UI looks the same afterwards", "No money is lost or created; statuses end right", "The tests run quickly in the pipeline", "The logs are long enough to explain it"],
      "correct": 1,
      "explanation": "Integrity."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Non-functional testing",
      "question": "Month-end payroll triples transaction volume. Which test confirms the system copes?",
      "options": [
        "Performance and load testing",
        "UAT",
        "Boundary testing",
        "Accessibility testing"
      ],
      "correct": 0,
      "explanation": "Load."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Non-functional testing",
      "question": "A tester tries to change the amount in a payment request to someone else's account. Which test type?",
      "options": [
        "Load testing",
        "UAT",
        "Security testing",
        "Smoke testing"
      ],
      "correct": 2,
      "explanation": "Security."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Non-functional testing",
      "question": "A test confirms that payments to sanctioned names are always blocked. Which test type?",
      "options": [
        "Load testing",
        "Compliance testing",
        "Accessibility",
        "UI testing"
      ],
      "correct": 1,
      "explanation": "Compliance."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Non-functional testing",
      "question": "Branch staff try the new account-opening flow and confirm it matches their process. Which test?",
      "options": [
        "Unit test",
        "Load test",
        "Banking UAT",
        "Penetration test"
      ],
      "correct": 2,
      "explanation": "UAT."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Production readiness",
      "question": "Before go-live, the team checks the end-of-day run posts interest and fees correctly. What is this?",
      "options": [
        "Branding review",
        "Marketing sign-off",
        "End-of-day validation",
        "Code formatting"
      ],
      "correct": 2,
      "explanation": "EOD."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Production readiness",
      "question": "The primary data centre floods. Which plans keep the bank operating?",
      "options": ["Marketing plans for the outage", "Test plans, and nothing else", "Nothing — the bank simply closes", "Disaster recovery and continuity plans"],
      "correct": 3,
      "explanation": "DR/BCP."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Production readiness",
      "question": "After release, the team sees reconciliation exceptions spike on a dashboard and gets alerted. Which readiness area?",
      "options": [
        "UAT",
        "Boundary testing",
        "Branding",
        "Observability"
      ],
      "correct": 3,
      "explanation": "Observability."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Production readiness",
      "question": "A release needs sign-off from risk and a tested way back to the old version. Which readiness area?",
      "options": [
        "Observability only",
        "UAT only",
        "Load testing",
        "Release controls"
      ],
      "correct": 3,
      "explanation": "Controls."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Practical: a financial test suite",
      "question": "Your test report lists 3 failures. Which should be fixed first?",
      "options": ["A typo in a label on one screen", "Whichever one is fastest to fix", "The highest risk, e.g. a double debit", "Any one of them, picked at random"],
      "correct": 2,
      "explanation": "Risk-based."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Why should you know this?",
      "question": "Why prove financial software correct before release?",
      "options": [
        "Testing is optional",
        "Customers will find bugs",
        "Mistakes move real money",
        "Regulators don't check"
      ],
      "correct": 2,
      "explanation": "Stakes."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Functional testing",
      "question": "Which test checks that valid deposits are recorded with the right amounts?",
      "options": [
        "A negative test",
        "A load test",
        "A positive test",
        "A security test"
      ],
      "correct": 2,
      "explanation": "Positive."
    },
    {
      "topic": "financial-system-testing-and-production-readiness",
      "section": "Failure and recovery testing",
      "question": "Why include recovery tests and not just success paths?",
      "options": ["Real systems fail; failures mustn't lose money", "Success paths cover every case already", "Failures never happen in production", "To slow the test suite down on purpose"],
      "correct": 0,
      "explanation": "Reality."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "Open and embedded finance",
      "question": "A ride-hailing app offers drivers a wallet and instant cash-out of earnings. Which trend?",
      "options": ["A central bank digital currency", "Correspondent banking", "Mainframe batch processing", "Embedded finance (and wallets)"],
      "correct": 3,
      "explanation": "Embedded."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "Open and embedded finance",
      "question": "A customer shares their bank data with a lending app to get a faster loan decision. Which trend?",
      "options": ["Banking as a service", "Stablecoins", "RTGS settlement", "Open finance / open banking"],
      "correct": 3,
      "explanation": "Open finance."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "Open and embedded finance",
      "question": "A single app offers messaging, shopping, payments and savings. What is it?",
      "options": [
        "A CBDC",
        "A clearing house",
        "A core system",
        "A super app"
      ],
      "correct": 3,
      "explanation": "Super app."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "Open and embedded finance",
      "question": "An embedded finance product needs a licensed partner to hold deposits. Which model provides that?",
      "options": [
        "Open banking",
        "Tokenized assets",
        "BaaS",
        "Netting"
      ],
      "correct": 2,
      "explanation": "BaaS."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "AI in banking",
      "question": "A lender uses AI to read payslips and bank statements automatically. Which capability?",
      "options": ["RegTech compliance reporting", "Tokenization of document data", "Clearing of payslip payments", "Intelligent document processing"],
      "correct": 3,
      "explanation": "IDP."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "AI in banking",
      "question": "A bank automates its suspicious activity monitoring and regulatory reports. Which category?",
      "options": [
        "RegTech",
        "Embedded finance",
        "CBDC",
        "Super app"
      ],
      "correct": 0,
      "explanation": "RegTech."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "AI in banking",
      "question": "An AI model rejects loan applications but no one can explain why. Which responsible AI principle is failing?",
      "options": [
        "Speed",
        "Tokenization",
        "Netting",
        "Explainability"
      ],
      "correct": 3,
      "explanation": "Explainability."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "AI in banking",
      "question": "An AI credit model treats some groups unfairly. Which responsible AI controls apply?",
      "options": ["Faster servers for the model", "Fairness checks and human review", "No oversight, to avoid bias", "More marketing to explain it"],
      "correct": 1,
      "explanation": "Fairness."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "Blockchain and digital assets",
      "question": "A central bank launches digital money that citizens can hold in an app. What is it?",
      "options": [
        "A CBDC",
        "A stablecoin",
        "A tokenized bond",
        "A card token"
      ],
      "correct": 0,
      "explanation": "CBDC."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "Blockchain and digital assets",
      "question": "A private company issues a token pegged one-to-one to the US dollar. What is it?",
      "options": [
        "A CBDC",
        "A stablecoin",
        "A Nostro account",
        "A clearing house"
      ],
      "correct": 1,
      "explanation": "Stablecoin."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "Blockchain and digital assets",
      "question": "A building's ownership is split into digital tokens that investors can trade. What are they?",
      "options": [
        "CBDCs",
        "Card tokens",
        "Tokenized assets",
        "Fixed deposits"
      ],
      "correct": 2,
      "explanation": "Tokenized."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "Blockchain and digital assets",
      "question": "A record shared and maintained by many parties rather than one bank is what?",
      "options": [
        "A general ledger at one bank",
        "A paper ledger",
        "A trial balance",
        "A distributed ledger"
      ],
      "correct": 3,
      "explanation": "DLT."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "Inclusion and challenges",
      "question": "A mobile wallet lets rural customers without bank branches save and pay. Which benefit?",
      "options": [
        "Market risk",
        "Financial inclusion",
        "Settlement risk",
        "Netting"
      ],
      "correct": 1,
      "explanation": "Inclusion."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "Inclusion and challenges",
      "question": "A new instant lending app grows fast but its outages strand customers. Which challenge?",
      "options": [
        "Financial inclusion",
        "Tokenization",
        "Interchange",
        "Operational resilience"
      ],
      "correct": 3,
      "explanation": "Resilience."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "Practical: evaluate a fintech product",
      "question": "Evaluating a buy-now-pay-later product, which four areas do you assess?",
      "options": ["Logo, slogan, colours and fonts used", "Business model, infrastructure, risk, regulation", "Office space, staff, cars and coffee", "Nothing — the product's already approved"],
      "correct": 1,
      "explanation": "Evaluation."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "Capstone: a simulated digital banking platform",
      "question": "Your capstone needs customer data. What must you use?",
      "options": ["Real customer data from production", "Synthetic data and simulated funds only", "Real production accounts and balances", "Data scraped from public websites"],
      "correct": 1,
      "explanation": "Synthetic."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "Assessment and competency",
      "question": "A learner scores well on quizzes but can't trace a transaction from initiation to settlement. Have they met the gates?",
      "options": ["Yes — the quiz scores are enough", "Only if the quiz score is 100%", "Gates are optional extras", "No — tracing is a mandatory gate"],
      "correct": 3,
      "explanation": "Gates."
    },
    {
      "topic": "emerging-fintech-technologies-and-financial-innovation",
      "section": "Why should you know this?",
      "question": "Why judge new fintech technologies on value and risk, not hype?",
      "options": ["Hype is always a reliable guide", "Risk doesn't matter for new technology", "Hype says nothing of value, infrastructure or risk", "Business value is irrelevant to engineers"],
      "correct": 2,
      "explanation": "Judgement."
    },

    // 2026-12-12: replacement set.
    {"topic":"core-banking-systems-and-financial-architecture","section":"Core banking components","question":"Given the lesson's core banking components, which step of this trace names the wrong system for its job?","options":["Step 2: customer details belong to the CIS","Step 5: the switch should pick the rail","Step 7: liquidity is the ledger engine's job","Step 3: limits belong to the payment hub"],"correct":0,"explanation":"The customer information system is the master record of customers and their details. The payment hub (not the switch) routes payments to rails, account management holds limits and statuses, and treasury manages liquidity.","code":"Trace: outgoing wire for customer C-7781\n1. API gateway      authenticates the mobile app request\n2. Ledger engine    looks up the customer's name and address\n3. Account mgmt     checks the account is active and within its limits\n4. Fraud system     scores the payment: 12 (low risk)\n5. Payment hub      validates the payment and picks the wire rail\n6. Ledger engine    records the debit entry and updates the balance\n7. Treasury system  checks the bank's liquidity for the day\n8. Event published  payment.posted"},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Core banking components","question":"Which of these tickets belong to the payment hub?","options":["T1, T2, T4 and T5","T2 and T4 only","T2, T4 and T7","T2, T4, T6 and T7"],"correct":2,"explanation":"The payment hub receives, validates and routes payments to the right rail (T2, T4, T7). Card and ATM routing (T1, T5) is the switch's job, T3 is the CIS and T6 is the ledger engine.","code":"Platform team backlog\nT1  Route a card authorization from the card network to the issuer\nT2  Choose between ACH and RTGS for an outgoing payment\nT3  Store a customer's changed home address\nT4  Validate a payment file before it is sent to a rail\nT5  Route a cash request from another bank's ATM\nT6  Record the debit and credit entries of an internal transfer\nT7  Receive an incoming RTGS payment and validate it"},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Core banking components","question":"The API layer assembled this response from core systems. Which pairing of field and source system is right?","options":["customer.name: the ledger engine","status and dailyTransferLimit: account management","ledgerBalance: the payment hub","status: the customer information system"],"correct":1,"explanation":"Account management holds products, accounts, limits and statuses. Customer details come from the CIS and balances from the ledger engine; the payment hub only routes payments.","code":"GET /v1/accounts/ACC-3301        (bank API gateway → core systems)\n{\n  \"accountId\": \"ACC-3301\",\n  \"customer\": { \"id\": \"C-1002\", \"name\": \"R. Brown\", \"kycStatus\": \"verified\" },\n  \"product\": \"Everyday Checking\",\n  \"status\": \"frozen\",\n  \"dailyTransferLimit\": 250000,\n  \"ledgerBalance\": 82050,\n  \"currency\": \"JMD\"\n}"},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Core banking components","question":"The ledger engine keeps balances from its entries. Which rows does this query return?","options":["CHK-1 1500 and SAV-9 15000","SAV-9 with 15000 only","No rows at all","CHK-1 with 1500 only"],"correct":3,"explanation":"CHK-1 sums to 50000 − 12000 − 38000 + 1500 = 1500 and SAV-9 to 15000; only CHK-1 is under 10000.","code":"CREATE TABLE entries (account TEXT, amount INT);  -- minor units; + credit, - debit\nINSERT INTO entries VALUES\n  ('CHK-1', 50000), ('CHK-1', -12000), ('SAV-9', 20000),\n  ('CHK-1', -38000), ('SAV-9', -5000), ('CHK-1', 1500);\nSELECT account, SUM(amount) AS balance\nFROM entries\nGROUP BY account\nHAVING SUM(amount) < 10000\nORDER BY account;"},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Core banking components","question":"A bank adds a new instant-payment rail for outgoing transfers. Which component needs the most change to start using it?","options":["The switch, which routes card and ATM traffic","The CIS, which holds customer master records","The payment hub, which routes payments to rails","Account management, which holds account statuses"],"correct":2,"explanation":"The payment hub receives, validates and routes payments to the right rail, so a new rail is wired in there. The switch only handles card and ATM transactions."},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Supporting systems","question":"Which lesson supporting system should cover the row marked ???","options":["The treasury system","The payment hub","The ledger engine","Account management"],"correct":0,"explanation":"The treasury system manages liquidity, funding and FX. The hub routes payments, the ledger records entries and account management holds products and limits.","code":"New product: \"Global Wallet\" (multi-currency accounts)\nCapability required                                    Covered by\nIssue a virtual debit card on sign-up                  Card management\nBlock a transfer that scores as high risk              Fraud system\nSend monthly figures to the regulator                  Regulatory reporting\nKeep enough funds for large payouts and manage FX      ???\nOffer a small instalment loan inside the wallet        Loan system\nStatus: draft, owner: architecture team"},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Supporting systems","question":"A card purchase must be approved or declined, and also scored for risk. Which pairing of systems matches the lesson?","options":["The switch authorizes; card management scores it","The fraud system authorizes; the switch scores it","The payment hub authorizes; treasury scores it","Card management authorizes; the fraud system scores it"],"correct":3,"explanation":"Card management issues cards and handles authorizations, and the fraud system scores and blocks suspicious activity. The switch only routes the card transaction to and from networks."},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Supporting systems","question":"What allowed this high-risk purchase through?","options":["The switch approved it without asking card management","Card management approved by fallback before a score came back","The fraud system scored it as low risk at first","The card network skipped the issuer's authorization"],"correct":1,"explanation":"Real-time scoring only helps if the score arrives during the transaction. Card management gave up after 2 s and approved by default; the 94 came six seconds too late.","code":"Card auth for card ****4410, merchant ElectroMart, $1,900\n10:02:01.120  Switch           received auth request from the card network\n10:02:01.135  Switch           routed to card management\n10:02:01.140  Card management  card active, limit OK\n10:02:01.141  Card management  calling fraud system for a score\n10:02:03.141  Card management  fraud call timed out after 2000 ms\n10:02:03.142  Card management  approved (fallback: approve on timeout)\n10:02:09.000  Fraud system     score ready: 94/100 (high risk)"},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Supporting systems","question":"Which pairing of supporting system and job is wrong?","options":["Fraud system: issues cards and handles authorizations","Loan system: originates and services loans","Treasury system: manages liquidity, funding and FX","Regulatory reporting: produces reports for regulators"],"correct":0,"explanation":"Issuing cards and handling authorizations is card management. The fraud system scores and blocks suspicious activity."},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Legacy infrastructure","question":"Why does the statement API show $20 on Monday evening?","options":["The payment hub lost the transfer until Tuesday","The ledger rejected the transfer, then retried it","The core only posts entries in its overnight batch","The mobile app showed a transfer that never came"],"correct":2,"explanation":"Mainframe cores often do important processing in overnight batch jobs, so the ledger balance only changes after the 03:40 run. Nothing was lost or rejected.","code":"Core: mainframe; balances updated by an overnight batch (01:00–04:00)\nMon 14:10  Customer receives a $500 transfer (accepted by the payment hub)\nMon 14:11  Mobile app shows \"incoming $500\" from the hub's event\nMon 18:00  Statement API reads the core ledger balance: $20\nTue 03:40  Batch job posts the transfer to the core ledger\nTue 08:00  Statement API reads the core ledger balance: $520\nNo errors in any system log\nOps question: why the gap?"},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Legacy infrastructure","question":"What does this model of a batch-posting core print?","options":["-200 -200 0","1000 -200 1","1000 0 1","1000 -200 0"],"correct":1,"explanation":"Daytime payments wait in the batch queue, so at 6 p.m. the ledger still says 1000. The batch applies −1200 (→ −200), and the 200 accepted afterwards waits for the next run.","code":"const ledger = { balance: 1000 };\nconst pending = [];\nfunction acceptPayment(amount) { pending.push(amount); }   // daytime\nfunction nightlyBatch() {                                  // 01:00\n  for (const a of pending) ledger.balance += a;\n  pending.length = 0;\n}\nacceptPayment(-300);\nacceptPayment(-900);\nconst at6pm = ledger.balance;\nnightlyBatch();\nacceptPayment(200);\nconsole.log(at6pm, ledger.balance, pending.length);"},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Legacy infrastructure","question":"Leadership wants to replace the mainframe core in one weekend so a new app can launch. What does the lesson suggest instead?","options":["Replace the core in one go, since mainframes are unreliable","Delay the app until the whole core has been rewritten","Move the overnight batch jobs into the mobile app","Build the new product around the core and change it gradually"],"correct":3,"explanation":"Mainframe cores are reliable but slow to change, so banks usually build new products around them rather than replacing them in one go."},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Legacy infrastructure","question":"Which statement about legacy core systems is false, according to the lesson?","options":["Many still run on mainframes with overnight batch processing","They are reliable but slow to change","They are usually replaced in one go when a new product launches","New products are often built around them"],"correct":2,"explanation":"The lesson says new products are often built around legacy cores rather than replacing them in one go."},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Modern architecture","question":"Which mapping of partner to lesson term is correct?","options":["A BaaS, B open banking, C event-driven, D API banking","A open banking, B BaaS, C event-driven, D API banking","A BaaS, B API banking, C open banking, D event-driven","A API banking, B open banking, C BaaS, D event-driven"],"correct":0,"explanation":"A licensed bank letting another company offer products on its infrastructure is BaaS; customer-consented data sharing is open banking; reacting to published events is event-driven; exposing capabilities through endpoints is API banking.","code":"Bank X partnerships, 2027 plan\nA: A retailer offers its customers savings accounts that are held\n   on Bank X's licence and infrastructure.\nB: With the customer's consent, a budgeting app reads that\n   customer's transactions from Bank X.\nC: Bank X's ledger publishes \"payment posted\"; the notification\n   service and the rewards service each react to it.\nD: A payroll company calls Bank X's /payments endpoint directly."},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Modern architecture","question":"What does this event-driven sketch print?","options":["notify P1, rewards P1, notify P2, rewards P2","notify P1, notify P2, rewards P2, alert P2","notify P2, rewards P2","notify P1, notify P2, rewards P2"],"correct":3,"explanation":"Both posted events reach the notify subscriber, only P2 (250) passes the rewards check, and nobody subscribes to payment.settled, so that publish does nothing.","code":"const subscribers = {};\nconst on = (evt, fn) => (subscribers[evt] ??= []).push(fn);\nconst publish = (evt, data) => (subscribers[evt] ?? []).forEach((fn) => fn(data));\n\nconst log = [];\non(\"payment.posted\", (p) => log.push(`notify ${p.id}`));\non(\"payment.posted\", (p) => p.amount >= 100 && log.push(`rewards ${p.id}`));\non(\"payment.failed\", (p) => log.push(`alert ${p.id}`));\n\npublish(\"payment.posted\", { id: \"P1\", amount: 40 });\npublish(\"payment.posted\", { id: \"P2\", amount: 250 });\npublish(\"payment.settled\", { id: \"P2\", amount: 250 });\nconsole.log(log.join(\", \"));"},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Modern architecture","question":"A new loyalty service must react whenever a payment posts. The ledger already publishes \"payment posted\" events. What does the ledger team need to change?","options":["Add a direct call from the ledger to loyalty","Nothing: loyalty subscribes to the existing event","Make loyalty read the ledger tables every night","Publish a second, loyalty-only copy of each event"],"correct":1,"explanation":"In event-driven architecture, systems publish events and other systems react to them; a new consumer subscribes without the publisher changing."},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Modern architecture","question":"Which incoming request should the bank refuse?","options":["R4: BudgetPal was only allowed to read data","R2: third parties may never start payments","R3: transaction data can't be shared outside","R1: balances need a separate consent from data"],"correct":0,"explanation":"Open banking lets customers share data with, or let third parties initiate payments from, their accounts, and each request must be authorized. BudgetPal has read consent only, so its payment request is refused.","code":"Open banking consents for customer C-1002\nconsent  third party   permissions granted by the customer\nK1       BudgetPal     read balances, read transactions\nK2       QuickPay      initiate payments\nK3       LoanScore     read transactions\nIncoming requests\nR1  BudgetPal  GET  /accounts/balances\nR2  QuickPay   POST /payments        ($40 to a utility)\nR3  LoanScore  GET  /transactions\nR4  BudgetPal  POST /payments        ($40 to a utility)"},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Modern architecture","question":"Which statement about modern bank architecture is false?","options":["BaaS lets companies offer products on a licensed bank's infrastructure","API banking means the bank exposes its capabilities through APIs","Open banking means a bank runs its products on another bank's licence","Open banking can let third parties initiate payments from accounts"],"correct":2,"explanation":"Offering products on a licensed bank's infrastructure is BaaS. Open banking is about customers sharing their data with, or letting third parties initiate payments from, their accounts."},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Practical: design a digital bank","question":"Which interaction in this draft should stay a synchronous call rather than become an event?","options":["Ledger → reporting","Transaction engine → fraud service","Ledger → reconciliation","None: all of them can be events"],"correct":1,"explanation":"The fraud score must come back during the transaction so a risky payment can be blocked before posting, so that call stays synchronous. Reporting and reconciliation can react to ledger events later.","code":"Digital bank design (draft 2)\nMobile app ──► API gateway ──► Account service\nAPI gateway ──► Transaction engine\nTransaction engine ──► Fraud service     (score needed before posting)\nTransaction engine ──► Double-entry ledger\nTransaction engine ──► Payment hub ──► rails\nLedger ──(event: entry.posted)──► Reconciliation\nLedger ──(event: entry.posted)──► Reporting\nProposal: turn every arrow into an event to decouple services"},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Practical: design a digital bank","question":"Compared with the lesson's practical, what is this digital bank design missing?","options":["A card switch","A treasury system","A loan system","A reconciliation service"],"correct":3,"explanation":"The practical lists apps, gateway, customer and account services, transaction engine, double-entry ledger, payment hub, fraud and compliance, and reconciliation and reporting. Reporting is there, reconciliation is not.","code":"Design review: \"Nova\" digital bank\nApps:          iOS, Android and web ──► API gateway\nServices:      customer service, account service, transaction engine\nMoney records: double-entry ledger\nPayments:      payment hub ──► ACH and RTGS rails\nControls:      fraud service, compliance service\nBack office:   regulatory and management reporting\nEvents:        payment.posted published to reporting"},
    {"topic":"core-banking-systems-and-financial-architecture","section":"Practical: design a digital bank","question":"Which part of this design falls short of the lesson's practical?","options":["Apps should call services directly, not a gateway","Reporting should be a synchronous call, not an event","Money records: it needs a double-entry ledger","Fraud and compliance must be one combined service"],"correct":2,"explanation":"The practical calls for a double-entry ledger; a balance column updated in place keeps no entries to check or reconcile. A gateway and events for reporting are part of the lesson's design.","code":"Design review: \"Kite\" digital bank\nApps:          iOS, Android and web ──► API gateway\nServices:      customer service, account service, transaction engine\nMoney records: accounts.balance column, updated in place\nPayments:      payment hub ──► ACH and RTGS rails\nControls:      fraud service, compliance service\nBack office:   reconciliation job, regulatory reports\nEvents:        payment.posted published to reporting"},
    {"topic":"advanced-transaction-processing-and-reliability","section":"ACID transactions","question":"Which ACID property does each finding break?","options":["F1 durability, F2 atomicity, F3 isolation, F4 consistency","F1 atomicity, F2 durability, F3 isolation, F4 consistency","F1 durability, F2 isolation, F3 atomicity, F4 consistency","F1 consistency, F2 atomicity, F3 isolation, F4 durability"],"correct":0,"explanation":"Committed work surviving crashes is durability; all-or-nothing is atomicity; not seeing partial work is isolation; moving from one valid state to another is consistency.","code":"Post-incident findings, transfer service v2\nEach finding breaks exactly one ACID property.\n\nF1  After a power cut, a transfer the API had confirmed as committed was gone.\nF2  A crash between debit and credit left the debit applied and no credit.\nF3  A report read a transfer's debit before its credit had been written.\nF4  A committed transfer left an account below the minimum-balance rule.\nOwner: payments platform team"},
    {"topic":"advanced-transaction-processing-and-reliability","section":"ACID transactions","question":"What does the final SELECT return?","options":["total 170, top 140","total 120, top 140","total 120, top 90","total 70, top 90"],"correct":2,"explanation":"Transfer 1 commits (A 30, B 90). Transfer 2 is rolled back as a whole, so B's 50 credit is undone too: the total stays 120 and the highest balance is 90.","code":"CREATE TABLE accounts (id TEXT PRIMARY KEY, balance INT NOT NULL CHECK (balance >= 0));\nINSERT INTO accounts VALUES ('A', 100), ('B', 20);\n-- transfer 1: A -> B 70\nBEGIN;\nUPDATE accounts SET balance = balance - 70 WHERE id = 'A';\nUPDATE accounts SET balance = balance + 70 WHERE id = 'B';\nCOMMIT;\n-- transfer 2: A -> B 50; credit first, then the debit fails the CHECK\nBEGIN;\nUPDATE accounts SET balance = balance + 50 WHERE id = 'B';\n-- the debit of A raised an error, so the app runs:\nROLLBACK;\nSELECT SUM(balance) AS total, MAX(balance) AS top FROM accounts;"},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Concurrency and race conditions","question":"What does this program print?","options":["ok,declined 20","ok,ok 20","ok,ok -60","ok,declined -60"],"correct":1,"explanation":"Both calls read 100 before either writes, so both approve and both write 100 − 80. Two $80 withdrawals succeed and the balance shows 20: a race condition that silently loses $80.","code":"let balance = 100;\nconst sleep = (ms) => new Promise((r) => setTimeout(r, ms));\nasync function withdraw(amount) {\n  const read = balance;                 // read the balance\n  await sleep(10);                      // e.g. a call to the fraud service\n  if (read >= amount) { balance = read - amount; return \"ok\"; }\n  return \"declined\";\n}\nPromise.all([withdraw(80), withdraw(80)]).then((r) =>\n  console.log(r.join(\",\"), balance));"},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Concurrency and race conditions","question":"Workers W1 and W2 both read version 7, then each runs its update. What does the SELECT return?","options":["70, 8, 1","-10, 8, 1","20, 9, 1","20, 8, 0"],"correct":3,"explanation":"This is an optimistic concurrency check: W1 bumps the version to 8, so W2's WHERE version = 7 matches no row (0 rows changed). W2 must re-read and try again instead of overwriting.","code":"CREATE TABLE accounts (id TEXT PRIMARY KEY, balance INT, version INT);\nINSERT INTO accounts VALUES ('A', 100, 7);\n-- W1 and W2 both read: balance 100, version 7\n-- W1 withdraws 80:\nUPDATE accounts SET balance = 20, version = 8 WHERE id = 'A' AND version = 7;\n-- W2 withdraws 30:\nUPDATE accounts SET balance = 70, version = 8 WHERE id = 'A' AND version = 7;\nSELECT balance, version, changes() AS w2_rows FROM accounts;"},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Concurrency and race conditions","question":"Which of these does NOT stop two $80 withdrawals from both succeeding on a $100 balance?","options":["Locking the account row while reading and updating","An optimistic check on a version column","Having the app check the balance twice before writing","A stricter isolation level for the transaction"],"correct":2,"explanation":"Row locks, isolation levels and optimistic concurrency checks make the second withdrawal see the new balance or be rejected. Checking twice in the app still reads stale data."},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Double spending and idempotency","question":"What does this print?","options":["300 400","400 400","300 300","-699 -699"],"correct":0,"explanation":"The k-1 retry and the late k-1 call return the stored result (balance 400) without debiting. The new key k-2 is treated as a new payment, so the balance ends at 300.","code":"const processed = new Map();\nlet balance = 500;\nfunction pay(key, amount) {\n  if (processed.has(key)) return processed.get(key);\n  balance -= amount;\n  const result = { status: \"posted\", balance };\n  processed.set(key, result);\n  return result;\n}\npay(\"k-1\", 100);\npay(\"k-1\", 100);          // retry after a timeout\npay(\"k-2\", 100);          // user taps Pay again; the app made a new key\nconst r = pay(\"k-1\", 999);\nconsole.log(balance, r.balance);"},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Double spending and idempotency","question":"With correct idempotency, how many debits of 2,500 hit account A, and what is A's balance?","options":["1 debit, A = 7,500","3 debits, A = 2,500","5 debits, A = -2,500","2 debits, A = 5,000"],"correct":3,"explanation":"Two distinct keys means two intended transfers; every retry of a known key returns the original result without debiting again.","code":"Idempotency log, account A, starting balance 10,000\nThe client creates one key per payment the customer intends.\n10:00:01  POST /transfers key=7f3a-01 A→B 2,500  → 201 T-881 posted\n10:00:31  POST /transfers key=7f3a-01 A→B 2,500  (client retry after timeout)\n10:00:45  POST /transfers key=9c2e-02 A→B 2,500  (customer sends a second transfer)\n10:01:10  POST /transfers key=9c2e-02 A→B 2,500  (client retry)\n10:01:12  POST /transfers key=7f3a-01 A→B 2,500  (late retry)\nThe server stores processed keys with their results."},
    {"topic":"advanced-transaction-processing-and-reliability","section":"State machines","question":"What does this transition check print?","options":["ok, then stop at posted","ok, then stop at processing","stop at pending, then stop at processing","ok, then ok"],"correct":1,"explanation":"The first path follows the lesson's flow (pending may go back to processing). In the second, declined has no allowed next state, so the move to processing is refused, which is how the machine stops a declined payment being posted.","code":"const allowed = {\n  initiated: [\"validating\"],\n  validating: [\"rejected\", \"authorized\", \"declined\"],\n  authorized: [\"processing\"],\n  processing: [\"pending\", \"failed\", \"posted\"],\n  pending: [\"processing\"],\n  posted: [\"completed\"],\n};\nfunction run(path) {\n  for (let i = 1; i < path.length; i++)\n    if (!(allowed[path[i - 1]] ?? []).includes(path[i])) return `stop at ${path[i]}`;\n  return \"ok\";\n}\nconsole.log(run([\"initiated\", \"validating\", \"authorized\", \"processing\", \"pending\", \"processing\", \"posted\", \"completed\"]));\nconsole.log(run([\"initiated\", \"validating\", \"declined\", \"processing\", \"posted\"]));"},
    {"topic":"advanced-transaction-processing-and-reliability","section":"State machines","question":"Which transition should the state machine have refused?","options":["failed → posted","pending → processing","authorized → processing","processing → pending"],"correct":0,"explanation":"In the lesson's flow processing can go to pending (and back), failed or posted, but failed has no way on to posted. The other moves are all allowed.","code":"Payment P-5520 status history\n09:00:00  initiated\n09:00:01  validating\n09:00:02  authorized\n09:00:02  processing\n09:00:05  pending\n09:03:40  processing\n09:03:41  failed\n09:04:10  posted"},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Transaction statuses","question":"Which status assignment matches the lesson's definitions?","options":["P1 declined, P2 rejected, P3 posted, P4 disputed, P5 expired, P6 reversed","P1 rejected, P2 declined, P3 settled, P4 disputed, P5 expired, P6 refunded","P1 rejected, P2 declined, P3 posted, P4 disputed, P5 expired, P6 reversed","P1 rejected, P2 declined, P3 posted, P4 pending, P5 failed, P6 reversed"],"correct":2,"explanation":"Rejected is failed validation, declined is denied authorization, posted means entries recorded (settled means obligations discharged), disputed is challenged, expired is past validity, and reversed means the financial effect was offset.","code":"Ops dashboard: payments needing a status (use the lesson's 15 statuses)\nP1  Account number fails the format check before any approval\nP2  Issuer refuses: insufficient funds\nP3  Ledger entries written; obligations not yet discharged\nP4  Customer's challenge of a charge is under review\nP5  Payment link not used within its 48-hour validity\nP6  Posted payment offset by an opposite entry after an error\nOwner: payments operations"},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Transaction statuses","question":"After a settled $100 purchase, the merchant returns $30 to the customer for a returned item. Which status best describes this new linked transaction?","options":["Reversed","Refunded","Declined","Failed"],"correct":1,"explanation":"Refunded means funds returned to the customer. Reversed means a transaction's financial effect is offset, typically to undo an error; declined and failed don't apply to a completed purchase."},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Distributed transactions and sagas","question":"The credit step throws. What does this saga print?","options":["reserve > debit A > release > credit A back","reserve > debit A > debit B back > credit A back > release","reserve > debit A > credit A back > release > notify","reserve > debit A > credit A back > release"],"correct":3,"explanation":"Only completed steps are compensated, newest first. The failed credit never happened, so it has no undo, and notify never runs.","code":"const log = [];\nconst steps = [\n  { run: () => log.push(\"reserve\"), undo: () => log.push(\"release\") },\n  { run: () => log.push(\"debit A\"), undo: () => log.push(\"credit A back\") },\n  { run: () => { throw new Error(\"B closed\"); }, undo: () => log.push(\"debit B back\") },\n  { run: () => log.push(\"notify\"), undo: () => {} },\n];\nconst done = [];\ntry {\n  for (const s of steps) { s.run(); done.push(s); }\n} catch (e) {\n  for (const s of done.reverse()) s.undo();\n}\nconsole.log(log.join(\" > \"));"},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Distributed transactions and sagas","question":"What did the v1 crash cause, and how does v2 prevent it?","options":["Event sent for no transfer; v2 publishes before committing","Money debited twice; v2 adds an idempotency key to the event","Transfer posted, event lost; v2 commits the event with the change","Transfer rolled back; v2 retries the whole database transaction"],"correct":2,"explanation":"In v1 the change committed but the event was never published. The outbox stores the event in the same transaction as the change and publishes it afterwards, so it can't be lost.","code":"Transfer service v1 (no outbox)\n  1. BEGIN; UPDATE accounts ...; INSERT INTO ledger ...; COMMIT;\n  2. broker.publish(\"transfer.posted\", {...})\nIncident: the process crashed between step 1 and step 2.\n\nTransfer service v2 (outbox)\n  1. BEGIN; UPDATE accounts ...; INSERT INTO ledger ...;\n     INSERT INTO outbox (event) VALUES ('transfer.posted'); COMMIT;\n  2. A relay reads unsent outbox rows, publishes them, marks them sent."},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Distributed transactions and sagas","question":"Which statement about sagas and the outbox is false?","options":["A saga wraps the whole payment in one ACID transaction","Each saga step has a compensating step that undoes it","The outbox writes a change and its event in one transaction","Events are published from the outbox after the commit"],"correct":0,"explanation":"A saga is used precisely because one database transaction can't span several services; it breaks the work into steps with compensations instead."},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Retries, timeouts and ordering","question":"The provider processes a request but its reply times out twice. What does this print?","options":["1; the provider removes repeated attempts","2; only the timed-out attempts count","3; the retry limit should be lower","3; retries must reuse the same key"],"correct":3,"explanation":"Each retry gets a new key, so the provider sees three different payments and charges three times. Safe retries depend on idempotency: the same key on every retry would give one charge.","code":"const provider = { seen: new Set(), charges: 0 };\nfunction charge(key, slow) {\n  if (!provider.seen.has(key)) { provider.seen.add(key); provider.charges++; }\n  if (slow) throw new Error(\"timeout\");        // processed, but the reply is lost\n  return \"ok\";\n}\nfunction payWithRetry(newKeyEachTry) {\n  let key = \"ord-77\";\n  for (let attempt = 1; attempt <= 3; attempt++) {\n    try { return charge(key, attempt < 3); }\n    catch { if (newKeyEachTry) key = `ord-77-${attempt}`; }\n  }\n}\npayWithRetry(true);\nconsole.log(provider.charges);"},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Retries, timeouts and ordering","question":"What is A's final balance, and what does the lesson say is missing?","options":["100; the reversal cancels the debit anyway","60; the debit must be processed before its reversal","60; the debit needed an idempotency key","140; the reversal was applied twice"],"correct":1,"explanation":"The reversal arrives first, references an unknown debit and is dropped; the debit then applies, leaving 60 instead of 100. Some operations must be processed in order, such as a debit before its reversal.","code":"Ledger consumer for account A; events listed in arrival order\n#1  10:00:02  REVERSAL of D-17  +40   (producer sequence 2)\n#2  10:00:03  DEBIT D-17        -40   (producer sequence 1)\nConsumer rules:\n  - a reversal must reference a debit already applied, else it is dropped\n  - each event is applied once, in arrival order\nStarting balance: 100\nNo other events for A today"},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Retries, timeouts and ordering","question":"A payment request to a provider times out after 5 seconds with no reply. What should the service do next?","options":["Check the payment's status before deciding what happened","Mark it failed and tell the customer to pay again","Send it again at once with a brand-new key","Reverse the customer's debit straight away"],"correct":0,"explanation":"A timeout doesn't say whether the payment went through, so the lesson says to follow it with a status check before deciding."},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Precision, rounding and currencies","question":"What does this print?","options":["true, then true 0.60","false, then false 0.6","false, then true 0.60","true, then true 0.6"],"correct":2,"explanation":"Floating point can't hold 0.1, 0.2 or 0.3 exactly, so the float total is 0.6000000000000001. Integer cents add exactly to 60, which formats as 0.60.","code":"// a basket of three items, stored two ways\nconst dollars = [0.1, 0.2, 0.3];\nconst cents = [10, 20, 30];\nlet floatTotal = 0;\nfor (const x of dollars) floatTotal += x;\nconst centTotal = cents.reduce((a, b) => a + b, 0);\nconsole.log(floatTotal === 0.6);\nconsole.log(centTotal === 60, (centTotal / 100).toFixed(2));"},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Precision, rounding and currencies","question":"The report divides every amount by 100. Which payments does it display correctly?","options":["P1 and P2","P1 only","P1, P2 and P3","P1 and P3"],"correct":1,"explanation":"Different currencies have different decimal places, so the divisor must come from the stored currency: 10^0 for XYZ and 10^3 for KWD. Only the USD payment is shown right.","code":"currencies:  code  decimals\n             USD   2\n             JMD   2\n             XYZ   0      (whole units only)\n             KWD   3\npayments:    id  amount_minor  currency\n             P1  125050        USD\n             P2  125050        XYZ\n             P3  125050        KWD\nreport:      display = amount_minor / 100"},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Precision, rounding and currencies","question":"A 1.5% fee on $10.10 comes to 15.15 cents. Which approach follows the lesson?","options":["Store the fee as the float 0.1515 and round only on statements","Let each service round the fee however its language does","Drop the currency field, since every account here uses dollars","Compute in integer cents or a decimal type with a defined rounding rule"],"correct":3,"explanation":"Money belongs in integer minor units or decimal types, rounding rules must be explicit, and the currency is always stored with the amount."},
    {"topic":"advanced-transaction-processing-and-reliability","section":"Practical: a safe transfer service","question":"What does this transfer service print?","options":["posted,declined,declined,posted 50 50","posted,declined,posted,posted 20 80","posted,declined,posted,posted 50 50","posted,posted,posted,posted -30 130"],"correct":2,"explanation":"t1 moves 80 (A 20, B 80); t2 is declined, so A never goes negative; the t1 retry returns its stored \"posted\" without moving money; t3 moves 30 back (A 50, B 50).","code":"const accounts = { A: 100, B: 0 };\nconst seen = new Map();\nfunction transfer(key, from, to, amt) {\n  if (seen.has(key)) return seen.get(key);\n  let result;\n  if (accounts[from] < amt) result = \"declined\";\n  else { accounts[from] -= amt; accounts[to] += amt; result = \"posted\"; }\n  seen.set(key, result);\n  return result;\n}\nconst r = [transfer(\"t1\", \"A\", \"B\", 80), transfer(\"t2\", \"A\", \"B\", 80),\n           transfer(\"t1\", \"A\", \"B\", 80), transfer(\"t3\", \"B\", \"A\", 30)];\nconsole.log(r.join(\",\"), accounts.A, accounts.B);"},
    {"topic":"financial-messaging-and-systems-integration","section":"Message standards","question":"Which statement about this inventory agrees with the lesson?","options":["The MT103 link should move to SWIFT MX, i.e. ISO 20022","The card link uses ISO 20022 and should move to ISO 8583","The RTGS link uses SWIFT MT and should be migrated too","SWIFT MX will replace ISO 8583 on the card link next"],"correct":0,"explanation":"SWIFT MT is the older format for international payments and MX, which is ISO 20022-based, is replacing it. Card authorizations and reversals use ISO 8583, and the XML pacs.008 link is already ISO 20022.","code":"Integration inventory, Bank X\nLink                        Format seen today          Plan\nCard switch ↔ card network  0100 / 0110 auth messages  keep\nCorrespondent bank (intl)   SWIFT MT103 text blocks    migrate\nRTGS (domestic)             ISO 20022 pacs.008 XML     keep\nPartner payments API        JSON (internal contract)   keep\nThe card link also carries reversals.\nPlan column: keep or migrate."},
    {"topic":"financial-messaging-and-systems-integration","section":"Message standards","question":"Which statement about message standards is false?","options":["ISO 8583 carries card messages such as authorizations","SWIFT MX messages are based on ISO 20022","ISO 8583 is the XML-based, data-rich standard for payments","SWIFT MT is the older SWIFT format MX is replacing"],"correct":2,"explanation":"The modern, data-rich XML standard is ISO 20022. ISO 8583 is the long-standing standard for card transaction messages."},
    {"topic":"financial-messaging-and-systems-integration","section":"Message standards","question":"A correspondent bank says it will stop accepting SWIFT MT messages next year. What does that mean for your integration?","options":["Move the link to ISO 8583, which replaces SWIFT MT","Move the link to SWIFT MX, which is based on ISO 20022","Swap the link for webhooks, since SWIFT is ending","Nothing: MX is just a new name for the MT formats"],"correct":1,"explanation":"SWIFT MX messages are ISO 20022-based and are replacing the older MT types. ISO 8583 is for card transactions."},
    {"topic":"financial-messaging-and-systems-integration","section":"Contracts, validation and mapping","question":"What does this validator print (its two lines shown separated by |)?","options":["valid | missing creditorAccount; bad amount","bad currency | missing creditorAccount","valid | bad amount","bad currency | missing creditorAccount; bad amount"],"correct":3,"explanation":"\"usd\" isn't in the contract's list (the check is case-sensitive), and M2 lacks creditorAccount and has a non-integer amount, so it collects both errors.","code":"const contract = { required: [\"msgId\", \"amount\", \"currency\", \"creditorAccount\"],\n                   currencies: [\"USD\", \"JMD\"] };\nfunction validate(m) {\n  const errors = [];\n  for (const f of contract.required) if (m[f] === undefined) errors.push(`missing ${f}`);\n  if (!Number.isInteger(m.amount) || m.amount <= 0) errors.push(\"bad amount\");\n  if (!contract.currencies.includes(m.currency)) errors.push(\"bad currency\");\n  return errors.length ? errors.join(\"; \") : \"valid\";\n}\nconsole.log(validate({ msgId: \"M1\", amount: 1250, currency: \"usd\", creditorAccount: \"123\" }));\nconsole.log(validate({ msgId: \"M2\", amount: 12.5, currency: \"JMD\" }));"},
    {"topic":"financial-messaging-and-systems-integration","section":"Contracts, validation and mapping","question":"ISO 20022 amounts arrive as decimal text. What does this mapping print?","options":["1999 125000 29","1999 125000 28","1998 125000 28","1998 125000 29"],"correct":2,"explanation":"19.99 × 100 is 1998.9999… in floating point and 0.29 × 100 is 28.9999…, so truncating loses a cent on each. Mapping must not misread data; use decimal arithmetic for money.","code":"// map incoming amounts into the internal model's minor units\nconst incoming = [\n  { id: \"M1\", amt: \"19.99\", ccy: \"USD\" },\n  { id: \"M2\", amt: \"1250.00\", ccy: \"JMD\" },\n  { id: \"M3\", amt: \"0.29\", ccy: \"USD\" },\n];\nconst mapped = incoming.map((m) => ({\n  id: m.id,\n  amountMinor: Math.trunc(parseFloat(m.amt) * 100),\n  currency: m.ccy,\n}));\nconsole.log(mapped.map((m) => m.amountMinor).join(\" \"));"},
    {"topic":"financial-messaging-and-systems-integration","section":"Contracts, validation and mapping","question":"Which two rows of this mapping spec break the lesson's mapping rules?","options":["The @Ccy row and the Cdtr/Nm row","The MsgId row and the amount row","The amount row and the @Ccy row","The Dbtr/Nm row and the CdtrAcct row"],"correct":0,"explanation":"Dropping the currency loses data, and mapping the creditor's name into debtorName misreads it and overwrites the debtor. The amount rule with decimal math is fine.","code":"Mapping spec: ISO 20022 pacs.008 → internal Payment\nSource element                      Internal field     Rule\nGrpHdr/MsgId                        messageId          copy\nCdtTrfTxInf/IntrBkSttlmAmt          amountMinor        × 100, decimal math\nCdtTrfTxInf/IntrBkSttlmAmt/@Ccy     (not mapped)       \"all accounts are USD\"\nCdtTrfTxInf/Dbtr/Nm                 debtorName         copy\nCdtTrfTxInf/Cdtr/Nm                 debtorName         copy\nCdtTrfTxInf/CdtrAcct/Id             creditorAccount    copy"},
    {"topic":"financial-messaging-and-systems-integration","section":"Contracts, validation and mapping","question":"How should the receiving service handle this message?","options":["Process it and convert \"125000\" to a number later","Process it, since every required field is present","Reject it, because a remittance field is missing","Reject it before processing, naming amountMinor's type"],"correct":3,"explanation":"amountMinor must be an integer but arrives as a string. Messages are validated against the contract before processing, and invalid ones are rejected with a clear error.","code":"Contract: POST /internal/payments\n  messageId      string, required, unique\n  amountMinor    integer > 0, required\n  currency       3-character code, required\n  debtorAccount  string, required\nReceived message (JSON):\n{ \"messageId\": \"M-55\",\n  \"amountMinor\": \"125000\",\n  \"currency\": \"JMD\",\n  \"debtorAccount\": \"5521\" }"},
    {"topic":"financial-messaging-and-systems-integration","section":"Asynchronous integration","question":"What does this webhook handler print?","options":["credited credited rejected 1000","credited duplicate rejected 500","credited duplicate duplicate 500","credited duplicate credited 5500"],"correct":1,"explanation":"The repeat of evt_1 is caught as a duplicate, and the altered body no longer matches the signature, so the sender check rejects it before the duplicate check runs. Only one 500 credit happens.","code":"const crypto = require(\"node:crypto\");\nconst secret = \"whsec_demo\";\nconst handled = new Set();\nlet credits = 0;\nfunction onWebhook(body, sig) {\n  const expected = crypto.createHmac(\"sha256\", secret).update(body).digest(\"hex\");\n  if (sig !== expected) return \"rejected\";\n  const evt = JSON.parse(body);\n  if (handled.has(evt.id)) return \"duplicate\";\n  handled.add(evt.id); credits += evt.amount;\n  return \"credited\";\n}\nconst b = JSON.stringify({ id: \"evt_1\", amount: 500 });\nconst s = crypto.createHmac(\"sha256\", secret).update(b).digest(\"hex\");\nconsole.log(onWebhook(b, s), onWebhook(b, s), onWebhook(b.replace(\"500\", \"5000\"), s), credits);"},
    {"topic":"financial-messaging-and-systems-integration","section":"Asynchronous integration","question":"What should the handler do at 12:00:30.3?","options":["See evt_77 was handled, skip the credit, return 200","Credit +2,000 again, since the first reply failed","Return 500 so that the provider stops retrying","Reject it, as that signature was already used"],"correct":0,"explanation":"The same notification can arrive more than once, so the handler must be idempotent: evt_77 was already applied, so it acknowledges without crediting again.","code":"Provider: \"We retry a webhook until your endpoint returns 2xx.\"\n12:00:00.0  POST /webhooks  evt_77 payment.settled P-901 +2,000\n12:00:00.4    handler: signature OK\n12:00:00.6    handler: credited account 5521 +2,000, stored evt_77\n12:00:01.0    handler: crashed before responding → provider sees 500\n12:00:30.0  POST /webhooks  evt_77 payment.settled P-901 +2,000 (retry)\n12:00:30.2    handler: signature OK\n12:00:30.3    handler: ???"},
    {"topic":"financial-messaging-and-systems-integration","section":"Asynchronous integration","question":"Which statement about webhooks and callbacks is false?","options":["Providers often notify you later rather than reply at once","The same notification can arrive more than once","A valid signature proves the event is not a duplicate","Handlers should check the provider really sent it"],"correct":2,"explanation":"A signature proves who sent the notification and that it wasn't altered; a retried notification carries a valid signature too, so handlers must still be idempotent."},
    {"topic":"financial-messaging-and-systems-integration","section":"Correlation and traceability","question":"What does this program print?","options":["api>fraud>hub>ledger | api>fraud>hub","api>fraud>hub>ledger | api>fraud","api>fraud>hub>hub>ledger | api>fraud","api>fraud>hub>ledger | api"],"correct":1,"explanation":"Filtering by correlation ID gives each payment's path. The RTGS entry has no correlation ID, so it belongs to neither trace and can't be followed.","code":"const logs = [\n  { sys: \"api\",    corr: \"c-1\", msg: \"payment received\" },\n  { sys: \"fraud\",  corr: \"c-1\", msg: \"score 12\" },\n  { sys: \"api\",    corr: \"c-2\", msg: \"payment received\" },\n  { sys: \"hub\",    corr: \"c-1\", msg: \"routed to ACH\" },\n  { sys: \"hub\",    corr: null,  msg: \"routed to RTGS\" },\n  { sys: \"ledger\", corr: \"c-1\", msg: \"posted\" },\n  { sys: \"fraud\",  corr: \"c-2\", msg: \"score 91, held\" },\n];\nconst trace = (id) => logs.filter((l) => l.corr === id).map((l) => l.sys);\nconsole.log(trace(\"c-1\").join(\">\"), \"|\", trace(\"c-2\").join(\">\"));"},
    {"topic":"financial-messaging-and-systems-integration","section":"Correlation and traceability","question":"What does this print, showing where the trace breaks?","options":["gateway:c-77 fraud:c-77 hub:new ledger:new","gateway:c-77 fraud:c-77 hub:c-77 ledger:c-77","gateway:new fraud:new hub:new ledger:new","gateway:c-77 fraud:c-77 hub:c-77 ledger:new"],"correct":3,"explanation":"The hub receives c-77 but doesn't pass it on, so the ledger invents a new ID and its entries can't be linked to the payment end to end.","code":"const { randomUUID } = require(\"node:crypto\");\nconst seen = [];\nfunction handle(service, headers, next) {\n  const corr = headers[\"x-correlation-id\"] ?? randomUUID().slice(0, 4);\n  seen.push(`${service}:${corr === \"c-77\" ? \"c-77\" : \"new\"}`);\n  if (next) next({ \"x-correlation-id\": service === \"hub\" ? undefined : corr });\n}\nhandle(\"gateway\", { \"x-correlation-id\": \"c-77\" }, (h) =>\n  handle(\"fraud\", h, (h2) =>\n    handle(\"hub\", h2, (h3) =>\n      handle(\"ledger\", h3))));\nconsole.log(seen.join(\" \"));"},
    {"topic":"financial-messaging-and-systems-integration","section":"Correlation and traceability","question":"The payment hub rejects a payment with a routing problem. Which way of handling it follows the lesson?","options":["Log just \"error\" to keep the logs small and fast to read","Retry quietly and log nothing unless the retry fails","Record it explicitly with the correlation ID and what failed","Log the details only at the gateway, which saw it first"],"correct":2,"explanation":"Errors must be handled explicitly and recorded with enough detail to investigate, and the correlation ID lets you link that entry to the rest of the payment."},
    {"topic":"financial-messaging-and-systems-integration","section":"Secure communication","question":"What does this signing check print?","options":["true false false","true false true","true true true","false false false"],"correct":0,"explanation":"A signature covers the exact payload bytes. Changing the account fails the check, and so does reordering the fields, even though the meaning is the same.","code":"const crypto = require(\"node:crypto\");\nconst { publicKey, privateKey } = crypto.generateKeyPairSync(\"ed25519\");\nconst sign = (s) => crypto.sign(null, Buffer.from(s), privateKey);\nconst check = (s, sig) => crypto.verify(null, Buffer.from(s), publicKey, sig);\n\nconst msg = '{\"payId\":\"P-1\",\"amount\":150000,\"to\":\"ACC-9\"}';\nconst sig = sign(msg);\nconst changed = msg.replace(\"ACC-9\", \"ACC-6\");\nconst reordered = '{\"amount\":150000,\"payId\":\"P-1\",\"to\":\"ACC-9\"}';\nconsole.log(check(msg, sig), check(changed, sig), check(reordered, sig));"},
    {"topic":"financial-messaging-and-systems-integration","section":"Secure communication","question":"Which line of this partner connection breaks the lesson's rules for secure communication?","options":["Mutual TLS can't authenticate a partner bank's link","Signed payloads shouldn't be checked by the receiver","pacs.008 is a SWIFT MT type and can't be signed","The endpoint uses http, so the channel isn't encrypted"],"correct":3,"explanation":"Partner connections must use encrypted channels authenticated with keys or certificates; a plain http endpoint isn't encrypted. Certificates and signed payloads are what the lesson asks for.","code":"partner: correspondent-bank-b\nendpoint: http://gateway.bankb.example/iso20022/inbound\nauth:\n  type: mutual-tls\n  client_cert: /secrets/bankx-client.pem\npayload:\n  format: pacs.008\n  signature: detached-jws\n  verify_partner_signature: true"},
    {"topic":"financial-messaging-and-systems-integration","section":"Practical: route financial messages","question":"What does this pipeline print?","options":["1 a4 -> card-switch 75","2 a4 -> card-switch 75","2 undefined","1 a3 -> card-switch 0"],"correct":1,"explanation":"a2 has no route and a3's amount of 0 fails the > 0 check, so two messages are rejected; out still has four lines, and the fourth is a4's route.","code":"const routes = { \"pacs.008\": \"rtgs\", \"0100\": \"card-switch\" };\nconst out = [];\nfunction pipeline(m) {\n  const corr = m.corr ?? \"none\";\n  if (!m.type || !routes[m.type]) return out.push(`${corr} REJECT unknown type ${m.type}`);\n  if (!(m.amount > 0)) return out.push(`${corr} REJECT amount must be > 0`);\n  out.push(`${corr} -> ${routes[m.type]} ${m.amount}`);\n}\n[{ corr: \"a1\", type: \"pacs.008\", amount: 900 },\n { corr: \"a2\", type: \"MT103\", amount: 50 },\n { corr: \"a3\", type: \"0100\", amount: 0 },\n { corr: \"a4\", type: \"0100\", amount: 75 }].forEach(pipeline);\nconsole.log(out.filter((l) => l.includes(\"REJECT\")).length, out[3]);"},
    {"topic":"financial-messaging-and-systems-integration","section":"Practical: route financial messages","question":"A teammate proposes transforming every message into the internal format first and validating it afterwards. What is the risk?","options":["Bad data can be misread or lost in mapping before any check","Valid messages would be rejected with unclear errors","The correlation ID can only be logged after validation","Routing would need a second correlation ID per message"],"correct":0,"explanation":"Validation against the contract comes before processing, so malformed messages are rejected with clear errors instead of being transformed into something wrong."},
    {"topic":"financial-messaging-and-systems-integration","section":"Why should you know this?","question":"Which fix matches each incident?","options":["41 correlation ID, 42 checked mapping, 43 idempotent handler","41 idempotent handler, 42 correlation ID, 43 checked mapping","41 checked mapping, 42 idempotent handler, 43 correlation ID","41 checked mapping, 42 correlation ID, 43 idempotent handler"],"correct":2,"explanation":"Mapping must convert formats without misreading data; webhook handlers must be idempotent; one correlation ID across systems makes a payment traceable end to end.","code":"Integration incidents this quarter\nINC-41  ISO 8583 authorizations mapped into the internal model;\n        the amount landed in the fee field for 3 hours.\nINC-42  A provider's \"payment settled\" webhook arrived twice;\n        the customer's account was credited twice.\nINC-43  Support couldn't follow payment P-77 across gateway, hub\n        and ledger: each system logged its own reference.\nOwner: integration team"},
    {"topic":"financial-system-security-and-fraud-detection","section":"Identity and access","question":"Which entry breaks the access policy?","options":["carl: approve-payment isn't part of his role","dina: auditors may not see any payments","amy and carl may not share the same role","ben: an approver can't view what he approves"],"correct":0,"explanation":"Role-based access grants permissions by role, not person by person. carl has an extra approve permission, which also lets him approve his own payments.","code":"Access review, payments back office\nRoles: operator = create, view; approver = approve, view; auditor = view, audit-log\nuser   role                granted permissions\namy    payments-operator   create-payment, view-payment\nben    payments-approver   approve-payment, view-payment\ncarl   payments-operator   create-payment, view-payment, approve-payment\ndina   auditor             view-payment, view-audit-log\nPolicy: permissions come from the role; no individual extras."},
    {"topic":"financial-system-security-and-fraud-detection","section":"Identity and access","question":"A teller logs in with password and one-time code, then calls an endpoint to raise a customer's limit, which tellers may not do. Which control must stop the call?","options":["Authentication","MFA","Authorization","Encryption"],"correct":2,"explanation":"Authentication and MFA proved who the teller is; deciding what they may do is authorization."},
    {"topic":"financial-system-security-and-fraud-detection","section":"Identity and access","question":"What does this access check print?","options":["200 403 200 401","200 403 401 401","200 401 403 401","200 403 403 401"],"correct":1,"explanation":"t1 may view; t1 has MFA but the teller role can't approve (403); m1's role could approve but m1 lacks MFA (401); x9 is unknown (401).","code":"const users = { t1: { role: \"teller\", mfa: true }, m1: { role: \"manager\", mfa: false } };\nconst canDo = { teller: [\"view\"], manager: [\"view\", \"approve\"] };\nfunction request(token, action) {\n  const u = users[token];\n  if (!u) return 401;                                  // unknown caller\n  if (action === \"approve\" && !u.mfa) return 401;      // approvals need MFA\n  if (!canDo[u.role].includes(action)) return 403;     // role check\n  return 200;\n}\nconsole.log([\"t1:view\", \"t1:approve\", \"m1:approve\", \"x9:view\"]\n  .map((s) => request(...s.split(\":\"))).join(\" \"));"},
    {"topic":"financial-system-security-and-fraud-detection","section":"Identity and access","question":"Which findings break the lesson's identity and access controls?","options":["F3 and F5 only","F1, F3 and F5","F4, F5 and F6","F3, F5 and F6"],"correct":3,"explanation":"Data in transit must be encrypted (F3), sensitive access should need two kinds of proof (F5) and permissions should be granted by role (F6). F4 is MFA done right.","code":"Security review findings, mobile banking\nF1  Passwords hashed; database disks encrypted at rest\nF2  App ↔ API traffic over TLS\nF3  Payment hub ↔ ledger calls over plain HTTP inside the data centre\nF4  Customer login: password plus a one-time code from the phone\nF5  Admin console: password only, for any staff member on the VPN\nF6  Permissions granted person by person through tickets, not by role\nF7  Access tokens expire after 15 minutes"},
    {"topic":"financial-system-security-and-fraud-detection","section":"Segregation of duties and maker-checker","question":"What does this approval flow print?","options":["1:released 1:not pending 2:released 1:not pending","1:same person 1:released 2:released 1:same person","1:same person 1:released 2:same person 1:not pending","1:same person 1:released 2:same person 1:released"],"correct":2,"explanation":"amy can't approve her own payment; ben approves it; ben can't approve the payment he made; and payment 1 is no longer pending when amy tries again.","code":"const payments = [];\nfunction create(maker, amount) {\n  payments.push({ id: payments.length + 1, maker, amount, state: \"pending\" });\n}\nfunction approve(checker, id) {\n  const p = payments.find((x) => x.id === id);\n  if (p.state !== \"pending\") return `${id}:not pending`;\n  if (p.maker === checker) return `${id}:same person`;\n  p.state = \"released\"; return `${id}:released`;\n}\ncreate(\"amy\", 90000); create(\"ben\", 12000);\nconst r = [approve(\"amy\", 1), approve(\"ben\", 1), approve(\"ben\", 2), approve(\"amy\", 1)];\nconsole.log(r.join(\" \"));"},
    {"topic":"financial-system-security-and-fraud-detection","section":"Segregation of duties and maker-checker","question":"What does change request CR-19 do to this process?","options":["Marcus could approve payments he created himself","Nothing, because Lena still releases every payment","It only matters if Marcus can also add vendors","It weakens control only for payments over $5,000"],"correct":0,"explanation":"Maker-checker needs a different person to approve what someone created. Under CR-19 Marcus could create and approve the same payment, so one person controls it, whatever happens at release.","code":"Vendor payment process: who does each step\nStep                           Person\n1 Add a vendor and its bank   Priya (procurement)\n2 Create payment to vendor     Marcus (AP clerk)\n3 Approve the payment          Lena (finance manager)\n4 Release to the payment hub   Lena (finance manager)\n5 Reconcile the bank statement Marcus (AP clerk)\nCR-19: let Marcus also approve payments under $5,000"},
    {"topic":"financial-system-security-and-fraud-detection","section":"Segregation of duties and maker-checker","question":"Which statement about maker-checker is false?","options":["The person approving must differ from the person creating","It catches errors as well as making fraud harder","It is a form of segregation of duties","It is met if the maker approves later from a second device"],"correct":3,"explanation":"Maker-checker requires a different person to approve; the same person on another device is still one person controlling the process."},
    {"topic":"financial-system-security-and-fraud-detection","section":"Keys, HSMs and tokenization","question":"Which step undoes the benefit of tokenization?","options":["Step 4","Step 6","Step 5","Step 7"],"correct":1,"explanation":"Tokenization replaces card numbers with tokens so other systems never hold them. Copying raw card numbers into analytics spreads the sensitive data again.","code":"Card data flow, design v3\n1. Checkout page sends the card number to the payment API over TLS\n2. Payment API asks the tokenization service for a token\n3. Tokenization service keeps card ↔ token in its vault and returns tok_8f21\n4. Orders DB stores tok_8f21 and the last four digits\n5. PIN keys stay in the HSM, which performs PIN checks itself\n6. Analytics export copies the raw card number for fraud modelling\n7. Encryption keys are rotated yearly and old keys retired"},
    {"topic":"financial-system-security-and-fraud-detection","section":"Keys, HSMs and tokenization","question":"To speed things up, a developer wants to keep the PIN encryption key in an environment variable on the app servers. What does the lesson point to instead?","options":["Keep the key in an HSM, which stores and uses it","Store the key in the database, encrypted with itself","Rotate the variable's value once a month instead","Tokenize the key so it can be logged safely"],"correct":0,"explanation":"An HSM is tamper-resistant hardware that stores and uses cryptographic keys such as PIN keys, so the key never sits on ordinary servers."},
    {"topic":"financial-system-security-and-fraud-detection","section":"Keys, HSMs and tokenization","question":"Which key breaks this key management policy?","options":["k-tok-04","k-tok-03","k-pin-01","k-api-02"],"correct":2,"explanation":"k-pin-01 has been active since 2019 without rotation. k-api-02 is under a year old, k-tok-04 was rotated in June and k-tok-03 was properly retired.","code":"Key inventory (from the HSM)\nkey id     purpose          created      last rotated   status\nk-pin-01   PIN encryption   2019-03-01   never          active\nk-tok-04   tokenization     2025-06-10   2026-06-10     active\nk-tok-03   tokenization     2024-06-10   2025-06-10     retired\nk-api-02   API signing      2026-01-15   (none yet)     active\nPolicy: rotate every 12 months; retire old keys after rotation.\nToday: 2026-12-12"},
    {"topic":"financial-system-security-and-fraud-detection","section":"Fraud detection","question":"What does this rule engine print?","options":["T1 big-new-payee, T2 velocity+night-abroad, T3 big-new-payee","T1 big-new-payee, T2 velocity+night-abroad, T3 clear","T1 big-new-payee, T2 velocity, T3 clear","T1 clear, T2 velocity+night-abroad, T3 big-new-payee"],"correct":1,"explanation":"T3's amount equals 100000, which is not over the limit, its count is 4 (< 5) and it is domestic, so it is clear. T2 hits both the velocity and night-abroad rules.","code":"const rules = [\n  { name: \"big-new-payee\", hit: (t) => t.amount > 100000 && t.payeeAgeDays < 1 },\n  { name: \"velocity\",      hit: (t) => t.countLastHour >= 5 },\n  { name: \"night-abroad\",  hit: (t) => t.country !== \"JM\" && t.hour < 5 },\n];\nconst txns = [\n  { id: \"T1\", amount: 150000, payeeAgeDays: 0,  countLastHour: 1, country: \"JM\", hour: 14 },\n  { id: \"T2\", amount: 20000,  payeeAgeDays: 30, countLastHour: 5, country: \"US\", hour: 3 },\n  { id: \"T3\", amount: 100000, payeeAgeDays: 0,  countLastHour: 4, country: \"JM\", hour: 2 },\n];\nfor (const t of txns)\n  console.log(t.id, rules.filter((r) => r.hit(t)).map((r) => r.name).join(\"+\") || \"clear\");"},
    {"topic":"financial-system-security-and-fraud-detection","section":"Fraud detection","question":"Which statement about rule R7 is right?","options":["It held 10 good payments and missed 360 frauds","It held 40 good payments and missed 10 frauds","It held 360 good payments and missed 40 frauds","It held 360 good payments and missed 10 frauds"],"correct":3,"explanation":"False positives are legitimate transactions wrongly flagged (360); false negatives are fraud that isn't caught (10). The 40 flagged frauds were caught correctly.","code":"Fraud rule R7 trial, 10,000 transactions\n                          flagged by R7   not flagged\nactually fraud                  40              10\nactually legitimate            360           9,590\n\nEvery flag holds the payment for analyst review.\nFraud on unflagged payments cost $12,400.\nCustomer complaints about held payments: 212"},
    {"topic":"financial-system-security-and-fraud-detection","section":"Fraud detection","question":"The team lowers a fraud model's threshold so it flags more transactions. What is the most likely trade-off?","options":["Fewer false positives, more false negatives","Fewer of both false positives and negatives","Fewer false negatives, more false positives","More of both false positives and negatives"],"correct":2,"explanation":"Flagging more catches more fraud (fewer false negatives) but also flags more legitimate payments, which annoys customers (more false positives)."},
    {"topic":"financial-system-security-and-fraud-detection","section":"Fraud detection","question":"What does this real-time scoring sketch print?","options":["A allow, B challenge, C challenge","A allow, B block, C challenge","A allow, B challenge, C allow","A challenge, B block, C challenge"],"correct":0,"explanation":"A scores 40 (allow), B 75 (challenge, under 80) and C exactly 50, which meets the challenge threshold.","code":"function decide(score) {\n  if (score >= 80) return \"block\";\n  if (score >= 50) return \"challenge\";\n  return \"allow\";\n}\nconst weights = { newDevice: 30, newPayee: 25, foreignIp: 20, largeAmount: 15 };\nconst txns = {\n  A: [\"newPayee\", \"largeAmount\"],\n  B: [\"newDevice\", \"newPayee\", \"foreignIp\"],\n  C: [\"newDevice\", \"foreignIp\"],\n};\nfor (const [id, signals] of Object.entries(txns))\n  console.log(id, decide(signals.reduce((s, k) => s + weights[k], 0)));"},
    {"topic":"financial-system-security-and-fraud-detection","section":"Fraud detection","question":"What does this comparison of two model thresholds print?","options":["t=0.8 FP=2 FN=1 | t=0.6 FP=1 FN=2","t=0.8 FP=1 FN=1 | t=0.6 FP=2 FN=1","t=0.8 FP=1 FN=2 | t=0.6 FP=3 FN=1","t=0.8 FP=1 FN=2 | t=0.6 FP=2 FN=1"],"correct":3,"explanation":"At 0.8 only #1 (fraud) and #5 (legit) are flagged: 1 false positive, and frauds #3 and #6 are missed. At 0.6 #2 and #5 are false positives and only #6 is missed.","code":"const scored = [\n  { id: 1, score: 0.92, fraud: true },  { id: 2, score: 0.71, fraud: false },\n  { id: 3, score: 0.66, fraud: true },  { id: 4, score: 0.40, fraud: false },\n  { id: 5, score: 0.85, fraud: false }, { id: 6, score: 0.30, fraud: true },\n  { id: 7, score: 0.10, fraud: false }, { id: 8, score: 0.55, fraud: false },\n];\nfunction at(threshold) {\n  const flagged = scored.filter((t) => t.score >= threshold);\n  const fp = flagged.filter((t) => !t.fraud).length;\n  const fn = scored.filter((t) => t.fraud && t.score < threshold).length;\n  return `t=${threshold} FP=${fp} FN=${fn}`;\n}\nconsole.log(at(0.8), \"|\", at(0.6));"},
    {"topic":"financial-system-security-and-fraud-detection","section":"Audit and API security","question":"Someone quietly edits record 1. What does this hash-chain check print?","options":["2","1","-1","0"],"correct":1,"explanation":"Each record's hash covers the previous hash plus its entry. Recomputing record 1 no longer matches its stored hash, so the edit is detected right where it was made.","code":"const crypto = require(\"node:crypto\");\nconst h = (s) => crypto.createHash(\"sha256\").update(s).digest(\"hex\").slice(0, 8);\nconst log = [];\nfunction append(entry) {\n  const prev = log.length ? log[log.length - 1].hash : \"genesis\";\n  log.push({ entry, prev, hash: h(prev + entry) });\n}\n[\"amy created P-1 $900\", \"ben approved P-1\", \"ben released P-1\"].forEach(append);\nlog[1].entry = \"amy approved P-1\";            // quiet edit\nconst broken = log.findIndex((r, i) =>\n  r.hash !== h((i ? log[i - 1].hash : \"genesis\") + r.entry));\nconsole.log(broken);"},
    {"topic":"financial-system-security-and-fraud-detection","section":"Audit and API security","question":"Which two of the lesson's API controls does this endpoint lack?","options":["Authorization on the account, and input validation","Authentication of the caller, and rate limiting","Encryption in transit, and authentication","Rate limiting, and input validation"],"correct":0,"explanation":"The token proves who the caller is, and the gateway encrypts and rate-limits. But nothing checks that req.user may use this account, and amount and toAccount go in unchecked.","code":"app.post(\"/v1/accounts/:id/transfers\", requireToken, async (req, res) => {\n  // requireToken verifies the access token and sets req.user\n  const { amount, toAccount } = req.body;\n  const account = await db.accounts.find(req.params.id);\n  if (!account) return res.status(404).end();\n  await transfers.create({ from: account.id, to: toAccount, amount });\n  res.status(201).end();\n});\n// gateway: TLS on; 1,000 requests per minute per client"},
    {"topic":"financial-system-security-and-fraud-detection","section":"Audit and API security","question":"Auditors need to detect if anyone changes a past audit record. Which design does the lesson point to?","options":["A table admins can update, with a modified date","Nightly CSV copies of the audit table","Append-only records linked by hash chaining","Audit lines written to each server's console"],"correct":2,"explanation":"Tamper-evident records, such as append-only logs with hash chaining, make it possible to detect a changed record; the other designs allow quiet edits."},
    {"topic":"financial-system-security-and-fraud-detection","section":"Practical: an auditable fraud workflow","question":"What does this audit trail show is wrong with the workflow?","options":["The rule should not hold payments to new payees","j.reid both requested and approved the release","The system, not an analyst, must release payments","The trail should leave out who made each decision"],"correct":1,"explanation":"The practical asks for maker-checker approval when releasing held payments, so the release needs a second person. The trail itself does its job by showing who did what.","code":"Held payment H-311 ($240,000 to a first-time payee): audit trail\n09:14:02  rule first-payee fired; score 88; payment held     by: fraud-engine\n09:20:45  assigned to analyst queue                          by: system\n09:31:10  reviewed: customer confirmed by phone              by: j.reid\n09:31:12  release requested                                  by: j.reid\n09:31:40  release approved                                   by: j.reid\n09:31:41  payment sent to the payment hub                    by: system\nEvery decision and who made it is recorded."},
    {"topic":"financial-system-security-and-fraud-detection","section":"Practical: an auditable fraud workflow","question":"Which statement about the practical's fraud workflow is false?","options":["Rules and scores decide which transactions get flagged","Flagged transactions go to a queue for analysts","Every decision and who made it is recorded","An analyst may release a held payment alone if a reason is noted"],"correct":3,"explanation":"The workflow requires maker-checker approval to release held payments, so no analyst can release one alone."},
    {"topic":"financial-system-security-and-fraud-detection","section":"Why should you know this?","question":"A customer's genuine purchases abroad keep getting blocked. In the lesson's terms, what are these and what is the fix?","options":["False negatives; tune the rules to reduce them","False positives; switch off fraud checks abroad","False positives; tune the rules to reduce them","False negatives; block all foreign purchases"],"correct":2,"explanation":"Legitimate transactions wrongly flagged are false positives, and the lesson's use case is tuning rules to reduce them without letting fraud through."},
    {"topic":"financial-system-testing-and-production-readiness","section":"Functional testing","question":"The rule is \"up to and including the daily limit\". What does this test run print?","options":["FAIL exactly limit","FAIL one cent over","Nothing: all four pass","FAIL under limit"],"correct":0,"explanation":"100000 + 400000 equals the limit, and < rejects it although the rule allows it. Only the boundary test at exactly the limit catches the off-by-one.","code":"const DAILY_LIMIT = 500000;                     // cents\nfunction canTransfer(spentToday, amount) {\n  return spentToday + amount < DAILY_LIMIT;\n}\nconst tests = [\n  [\"under limit\",     [100000, 399999], true],\n  [\"exactly limit\",   [100000, 400000], true],\n  [\"one cent over\",   [100000, 400001], false],\n  [\"zero spent, big\", [0, 500001],      false],\n];\nfor (const [name, args, want] of tests)\n  if (canTransfer(...args) !== want) console.log(\"FAIL\", name);"},
    {"topic":"financial-system-testing-and-production-readiness","section":"Functional testing","question":"This ledger integrity test lists unbalanced transactions. Which rows does it return?","options":["T4 -2700 only","T3 150 and T4 2700","T3 -150 and T4 -2700","No rows: every total matches"],"correct":2,"explanation":"T3 has its fee credit written twice (150 debit vs 300 credit) and T4 has a typo (300 vs 3000). Each transaction must keep debits equal to credits.","code":"CREATE TABLE entries (txn TEXT, account TEXT, debit INT, credit INT);\nINSERT INTO entries VALUES\n  ('T1', 'cash', 5000, 0), ('T1', 'deposits', 0, 5000),\n  ('T2', 'deposits', 2000, 0), ('T2', 'cash', 0, 2000),\n  ('T3', 'fees', 0, 150), ('T3', 'deposits', 150, 0), ('T3', 'fees', 0, 150),\n  ('T4', 'deposits', 300, 0), ('T4', 'cash', 0, 3000);\nSELECT txn, SUM(debit) - SUM(credit) AS diff\nFROM entries\nGROUP BY txn\nHAVING diff <> 0\nORDER BY txn;"},
    {"topic":"financial-system-testing-and-production-readiness","section":"Functional testing","question":"Which are all the boundary tests in this plan?","options":["TC3, TC5 and TC6","TC2, TC4 and TC6","TC1, TC2 and TC4","TC2 and TC6 only"],"correct":1,"explanation":"Boundary tests sit at the edges: exactly the limit (TC2), exactly the minimum (TC4) and one cent over the limit (TC6). TC3 and TC5 are negative tests and TC7 is a duplicate test.","code":"Test cases for POST /transfers (daily limit 5,000.00; minimum 0.01)\nTC1  transfer 250.00 between own accounts         → 201, balances updated\nTC2  transfer 5,000.00 with nothing spent today   → 201\nTC3  transfer -10.00                              → 400, no entries\nTC4  transfer 0.01                                → 201\nTC5  transfer to a closed account                 → 422, no entries\nTC6  transfer 5,000.01 with nothing spent today   → 422, no entries\nTC7  same request sent twice with one key         → one transfer"},
    {"topic":"financial-system-testing-and-production-readiness","section":"Functional testing","question":"A new provider's sandbox answers \"pending\" and confirms the payment later by webhook. Which of the lesson's test types checks your system handles this correctly?","options":["A boundary test","A ledger integrity test","A banking UAT session","A payment integration test"],"correct":3,"explanation":"Payment integration tests check the system works correctly with payment rails and providers, including how they respond."},
    {"topic":"financial-system-testing-and-production-readiness","section":"Functional testing","question":"A transfer test only checks that A's balance dropped by 50. Which test type would catch a bug that credits B with 500?","options":["A boundary test","A load test","A ledger integrity test","A positive test on A"],"correct":2,"explanation":"A ledger integrity test checks that every transaction keeps debits equal to credits, so a 50 debit against a 500 credit fails it."},
    {"topic":"financial-system-testing-and-production-readiness","section":"Failure and recovery testing","question":"What does this duplicate-request test print?","options":["FAIL total=700 400 300","PASS 700 300","FAIL total=400 400 0","PASS 400 300"],"correct":0,"explanation":"The duplicate is spotted only after A is debited again, so 300 vanishes: A 400, B 300, total 700. The test proves money was lost.","code":"function makeService() {\n  const acct = { A: 1000, B: 0 }, keys = new Set();\n  return {\n    acct,\n    transfer(key, amt) {\n      acct.A -= amt;                       // debit first\n      if (keys.has(key)) return \"dup\";     // duplicate check after the debit\n      keys.add(key); acct.B += amt; return \"ok\";\n    },\n  };\n}\nconst s = makeService();\ns.transfer(\"k1\", 300); s.transfer(\"k1\", 300);\nconst total = s.acct.A + s.acct.B;\nconsole.log(total === 1000 ? \"PASS\" : `FAIL total=${total}`, s.acct.A, s.acct.B);"},
    {"topic":"financial-system-testing-and-production-readiness","section":"Failure and recovery testing","question":"Which refs does this reconciliation test report as exceptions?","options":["R2 only","R3 and R5","R2 and R3","R2, R3 and R5"],"correct":3,"explanation":"R2's amounts differ, R3 is only in the ledger and R5 only on the statement. R1 and R4 match.","code":"CREATE TABLE ledger (ref TEXT, amount INT);\nCREATE TABLE bank_statement (ref TEXT, amount INT);\nINSERT INTO ledger VALUES ('R1', 5000), ('R2', 1200), ('R3', 800), ('R4', 300);\nINSERT INTO bank_statement VALUES ('R1', 5000), ('R2', 1250), ('R4', 300), ('R5', 75);\nSELECT COALESCE(l.ref, b.ref) AS ref, l.amount AS ledger, b.amount AS bank\nFROM ledger l FULL OUTER JOIN bank_statement b ON b.ref = l.ref\nWHERE l.ref IS NULL OR b.ref IS NULL OR l.amount <> b.amount\nORDER BY ref;"},
    {"topic":"financial-system-testing-and-production-readiness","section":"Failure and recovery testing","question":"What should this recovery test report?","options":["Pass: the debit survived the crash durably","Fail: 250.00 has vanished and T-9 is stuck","Pass: no money was created by the crash","Fail: the debit should never have been saved"],"correct":1,"explanation":"Recovery must complete or compensate the transfer. Here 250.00 is neither in A nor in B and T-9 stays in processing, so both checks fail.","code":"Recovery test RT-4: kill the transfer service between debit and credit\nBefore:   A = 1,000.00   B = 0.00   transfer T-9 (A→B 250.00) started\nCrash:    after \"debit A posted\", before \"credit B posted\"\nRestart:  recovery job scans transfers in state \"processing\"\nAfter:    A = 750.00     B = 0.00   T-9 status: processing\nExpected: money neither lost nor created; statuses end correct\nOwner: QA\nResult:   ???"},
    {"topic":"financial-system-testing-and-production-readiness","section":"Failure and recovery testing","question":"Why must a recovery test check transaction statuses as well as balances?","options":["Balances can be right while a payment is left in a wrong state","Statuses are checked by the database, so balances aren't","Only statuses survive a crash; balances are rebuilt later","Balances are tested in UAT, so recovery tests skip them"],"correct":0,"explanation":"The lesson says each failure test should prove money is neither lost nor created and that statuses end up correct; a stuck or wrong status misleads customers and operations."},
    {"topic":"financial-system-testing-and-production-readiness","section":"Failure and recovery testing","question":"What does this concurrency test print?","options":["ok,ok FAIL -60","ok,ok PASS 20","ok,declined PASS 20","declined,ok PASS 20"],"correct":2,"explanation":"The lock chains the withdrawals, so the second reads 20 after the first finishes and is declined. The test proves two simultaneous withdrawals can't overdraw the account.","code":"let balance = 100;\nconst tick = () => new Promise((r) => setImmediate(r));\nlet lock = Promise.resolve();\nfunction withdrawLocked(amount) {\n  const run = lock.then(async () => {\n    const read = balance;\n    await tick();\n    if (read >= amount) { balance = read - amount; return \"ok\"; }\n    return \"declined\";\n  });\n  lock = run.catch(() => {});\n  return run;\n}\nPromise.all([withdrawLocked(80), withdrawLocked(80)])\n  .then((r) => console.log(r.join(\",\"), balance >= 0 ? \"PASS\" : \"FAIL\", balance));"},
    {"topic":"financial-system-testing-and-production-readiness","section":"Non-functional testing","question":"Does the payments API meet its performance targets, given the forecast?","options":["No: the ×5 stage misses both targets, so it fails","Yes: it meets both targets at expected and forecast peak","No: p95 at the ×3 peak is too close to the target","Yes: but only because errors stay under 3% everywhere"],"correct":1,"explanation":"Performance testing checks targets at expected and peak volumes. The forecast peak is ×3, where 290 ms and 0.05% are within target; ×5 is beyond what is expected.","code":"Load test LT-12, payments API\nTargets: p95 latency ≤ 300 ms and errors ≤ 0.1%\nstage         requests/s   p95 ms   errors %\nexpected         200         180      0.00\npeak (×3)        600         290      0.05\npeak (×5)       1000         820      2.40\nBusiness forecast: peak day (salary day) = 3× expected volume\nDecision needed: go / no-go"},
    {"topic":"financial-system-testing-and-production-readiness","section":"Non-functional testing","question":"Which test type most likely found each finding?","options":["1 boundary, 2 performance, 3 compliance, 4 security, 5 UAT","1 negative, 2 UAT, 3 security, 4 compliance, 5 performance","1 security, 2 performance, 3 negative, 4 UAT, 5 compliance","1 negative, 2 performance, 3 security, 4 compliance, 5 UAT"],"correct":3,"explanation":"Invalid input accepted is a negative test; latency at volume is performance; injection is security; a regulatory control is compliance; business users confirming their flow is banking UAT.","code":"Release 4.2 test summary\nNo. finding\n1  /transfers accepts amount=-500 and credits the sender\n2  p95 latency 1.9 s at salary-day volume (target 300 ms)\n3  SQL injection possible in the /statements?from= parameter\n4  Maker-checker skipped for payments created by bulk upload\n5  Branch staff can't complete the cash-deposit flow the way they work\nClassify each with the lesson's test types."},
    {"topic":"financial-system-testing-and-production-readiness","section":"Non-functional testing","question":"Which pairing of check and test type is wrong?","options":["Penetration testing the public API: security testing","Proving a required control works: compliance testing","Checking salary-day volumes: compliance testing","Operations staff signing off a flow: banking UAT"],"correct":2,"explanation":"Checking the system at peak volumes is performance and load testing; compliance testing checks that controls required by regulation work."},
    {"topic":"financial-system-testing-and-production-readiness","section":"Non-functional testing","question":"What is banking UAT for?","options":["Business users confirm the system meets their needs","Engineers prove the system handles peak volumes","Regulators audit the controls before go-live","Developers check every unit test still passes"],"correct":0,"explanation":"In banking UAT, business users confirm the system meets their requirements. Peak volumes are load testing, and regulatory controls are compliance testing."},
    {"topic":"financial-system-testing-and-production-readiness","section":"Production readiness","question":"Which item on this checklist should block the release?","options":["A failover that takes 14 minutes","Alerting only on the error rate","Approval given four days early","The missing rollback plan"],"correct":3,"explanation":"Release controls include approvals and rollback plans. Every other readiness item is in place; \"not needed\" is not a rollback plan.","code":"Release checklist: instant payments v1\n[x] End-of-day validation: ledger balances before reports run\n[x] Observability: logs, metrics, traces; alert on error rate > 1%\n[x] Disaster recovery plan tested: failover to region B in 14 min\n[x] Business continuity: manual fallback documented for branches\n[ ] Rollback plan: \"not needed, the release is forward-only\"\n[x] Release approval: change board sign-off on 2026-12-10\nGo-live: 2026-12-14"},
    {"topic":"financial-system-testing-and-production-readiness","section":"Production readiness","question":"What does this end-of-day check print?","options":["release reports","hold reports: off by 4000","hold reports: off by -4000","hold reports: off by 4199"],"correct":1,"explanation":"Debits total 16699 and credits 12699: the last cash debit has no matching credit. End-of-day validation stops reports going out on an unbalanced ledger.","code":"const entries = [\n  { acct: \"cash\", dr: 10000, cr: 0 },  { acct: \"deposits\", dr: 0, cr: 10000 },\n  { acct: \"deposits\", dr: 2500, cr: 0 }, { acct: \"cash\", dr: 0, cr: 2500 },\n  { acct: \"fees\", dr: 0, cr: 199 },    { acct: \"deposits\", dr: 199, cr: 0 },\n  { acct: \"cash\", dr: 4000, cr: 0 },\n];\nconst dr = entries.reduce((s, e) => s + e.dr, 0);\nconst cr = entries.reduce((s, e) => s + e.cr, 0);\nconst eod = dr === cr ? \"release reports\" : `hold reports: off by ${dr - cr}`;\nconsole.log(eod);"},
    {"topic":"financial-system-testing-and-production-readiness","section":"Production readiness","question":"Which production readiness area failed most in this incident?","options":["Observability: the errors raised no alert","Disaster recovery: there was no failover","Release controls: there was no rollback","End-of-day validation: the ledger was off"],"correct":0,"explanation":"Observability means logs, metrics, traces and alerts. Errors sat in a local file for seven hours and nobody was alerted; there was no release to roll back and the ledger balanced.","code":"Incident INC-88, Saturday\n02:10        Payment hub starts rejecting all RTGS messages (certificate expired)\n02:10–08:55  No alert fires; errors written only to the hub's local log file\n09:00        Customers call: transfers stuck since 2 a.m.\n09:20        Engineer connects to the hub host and reads the local log\n09:40        Certificate renewed; queue drains\nLedger balanced at end of day; no release that week\nPost-mortem: which readiness area failed most?"},
    {"topic":"financial-system-testing-and-production-readiness","section":"Production readiness","question":"Which statement about production readiness is false?","options":["End-of-day validation runs before reports go out","A rollback plan is part of release controls","Disaster recovery plans can be skipped if tests are good","Observability covers logs, metrics, traces and alerts"],"correct":2,"explanation":"The lesson lists disaster recovery and business continuity plans among the things to confirm before release; good tests don't replace them."},
    {"topic":"financial-system-testing-and-production-readiness","section":"Practical: a financial test suite","question":"Which failure carries the higher money risk, and why?","options":["Boundary: the limit check loses money","Duplicates: customers get debited twice","Boundary: declines leave ledger gaps","Duplicates: only a log line is doubled"],"correct":1,"explanation":"A double debit moves real money wrongly. The boundary bug wrongly declines a valid payment, which is annoying but moves no money.","code":"Financial test suite, run #212\narea               result   note\npositive           12/12\nnegative            9/9\nboundary            5/6     a transfer of exactly the daily limit is declined\nledger integrity   40/40\nduplicates          3/4     retry with the same key after a timeout debits twice\nconcurrency         2/2\nreconciliation      4/4\nrecovery            3/3"},
    {"topic":"financial-system-testing-and-production-readiness","section":"Practical: a financial test suite","question":"Which report of a test suite run meets what the practical asks for?","options":["The overall pass percentage and nothing else","Only the failures, without what passed","Code coverage and how long the suite took","Pass and fail per area, plus the risk of each failure"],"correct":3,"explanation":"The practical asks you to report what passed, what failed and the risk of each failure."},
    {"topic":"financial-system-testing-and-production-readiness","section":"Why should you know this?","question":"Daily interest is credited in cents. What does this print?","options":["102 102 0","103 103 0","102 103 1","102.74 103 0.26"],"correct":2,"explanation":"1,250,000 × 3 / 100 / 365 is 102.74 cents: floor gives 102 and rounding gives 103. A one-cent gap per account per day is exactly the kind of rounding bug a test must catch.","code":"// daily interest = balance × rate% / 365, credited in whole cents\nfunction interestFloor(balanceCents, ratePct) {\n  return Math.floor((balanceCents * ratePct) / 100 / 365);\n}\nfunction interestRound(balanceCents, ratePct) {\n  return Math.round((balanceCents * ratePct) / 100 / 365);\n}\nconst b = 1250000, r = 3;\nconst diff = interestRound(b, r) - interestFloor(b, r);\nconsole.log(interestFloor(b, r), interestRound(b, r), diff);"},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"Open and embedded finance","question":"Which mapping of pitch to lesson term is correct?","options":["P1 embedded finance, P2 super app, P3 open finance, P4 BaaS","P1 BaaS, P2 super app, P3 embedded finance, P4 open finance","P1 embedded finance, P2 open finance, P3 super app, P4 BaaS","P1 open finance, P2 embedded finance, P3 BaaS, P4 super app"],"correct":0,"explanation":"A loan built into a non-financial checkout is embedded finance; one app combining many services is a super app; sharing data across providers is open finance; a licensed bank providing the regulated parts is BaaS.","code":"Product pitches at the fintech meetup\nP1  An electronics store's checkout offers a 6-month instalment loan;\n    a licensed bank issues the loan behind the scenes.\nP2  One app handles payments, a bank account, ride booking and bill pay.\nP3  A customer allows a budgeting app to see balances at three banks.\nP4  A startup offers accounts under its own brand, running on a\n    licensed bank's regulated infrastructure.\nJudge: pick the best term for each pitch"},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"Open and embedded finance","question":"An online store wants to offer checkout loans but has no banking licence. Who usually provides the regulated part?","options":["The store itself, once it has a wallet app","The card network that carries the repayments","A licensed bank, through banking as a service","The central bank, through its digital currency"],"correct":2,"explanation":"Embedded finance builds products into non-financial apps, and BaaS banks provide the regulated parts behind them."},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"Open and embedded finance","question":"Which statement about open and embedded finance is false?","options":["Embedded finance puts financial products inside other apps","Open finance means moving all your accounts to one provider","Wallets and super apps combine payments, banking and more","Real-time payment rails make new products possible"],"correct":1,"explanation":"Open finance is customers sharing financial data and permissions across providers; their accounts can stay where they are."},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"AI in banking","question":"Which responsible-AI controls does this design lack?","options":["A per-field confidence value and monthly retraining","A higher cut-off score and fewer extracted fields","Faster scoring and automatic approvals as well","Human review and an explanation of each decline"],"correct":3,"explanation":"Responsible AI asks for explainability, fairness, human review and accountability. Declines here happen with no person involved and no reason given; confidence values and retraining are already in the design.","code":"Design: AI-assisted loan applications\n1. Applicant uploads payslips, bank statements and ID\n2. Document model extracts income, employer and ID number,\n   plus a confidence value per field\n3. Credit model scores the application from 0 to 1000\n4. Score < 550: auto-declined; no person ever sees the file\n5. Decline notice: \"Your application was unsuccessful.\"\n6. Model retrained monthly on the latest decisions"},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"AI in banking","question":"Which fields does this document-processing step send to human review?","options":["employer, idNumber","income, employer, idNumber","employer, idNumber, address","auto-accept"],"correct":2,"explanation":"employer (0.62) and idNumber (0.88) are under 0.9, and address has no value even though its confidence is 0.91.","code":"const extracted = [\n  { field: \"income\",   value: 185000, confidence: 0.97 },\n  { field: \"employer\", value: \"Acme\", confidence: 0.62 },\n  { field: \"idNumber\", value: \"1234\", confidence: 0.88 },\n  { field: \"address\",  value: \"—\",    confidence: 0.91 },\n];\nconst THRESHOLD = 0.9;\nconst review = extracted.filter((f) => f.confidence < THRESHOLD || f.value === \"—\");\nconsole.log(review.map((f) => f.field).join(\", \") || \"auto-accept\");"},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"AI in banking","question":"Which mapping of vendor demo to lesson term is correct?","options":["V1 IDP, V2 RegTech, V3 AI fraud detection, V4 responsible AI","V1 RegTech, V2 IDP, V3 AI fraud detection, V4 responsible AI","V1 IDP, V2 AI fraud detection, V3 RegTech, V4 responsible AI","V1 IDP, V2 RegTech, V3 responsible AI, V4 AI fraud detection"],"correct":0,"explanation":"Extracting data from documents is intelligent document processing; automating compliance reporting is RegTech; models spotting unusual patterns are AI fraud detection; explanations and human override are responsible AI.","code":"Vendor demos, AI week\nV1  Reads 40,000 scanned bank statements a day and extracts the balances\nV2  Monitors transactions and builds the monthly regulator report itself\nV3  Learns each customer's normal spending and flags odd card payments\nV4  Shows the top factors behind each automated loan decline and allows a\n    reviewer override it\nScoring sheet: one term per vendor\nPanel: risk, compliance, engineering"},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"AI in banking","question":"A credit model turns out to decline far more applicants from one region than others with similar finances. Which lesson principle does this test?","options":["RegTech: automating the bank's regulatory reports","Intelligent document processing of the applications","Real-time risk scoring during the transaction","Responsible AI: fairness, human review and accountability"],"correct":3,"explanation":"Responsible AI covers explainability, fairness, human review and accountability for automated decisions; a skew like this is a fairness problem."},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"Blockchain and digital assets","question":"Using the lesson's terms, what are D1 to D4?","options":["D1 stablecoin, D2 CBDC, D3 tokenized asset, D4 distributed ledger","D1 CBDC, D2 stablecoin, D3 tokenized asset, D4 distributed ledger","D1 CBDC, D2 tokenized asset, D3 stablecoin, D4 distributed ledger","D1 CBDC, D2 stablecoin, D3 distributed ledger, D4 tokenized asset"],"correct":1,"explanation":"Digital money from a central bank is a CBDC; a token designed to hold a steady value against a currency is a stablecoin; a traditional asset represented as tokens is a tokenized asset; a shared record kept by many parties is a distributed ledger.","code":"Digital asset briefing\nD1  Issued by the central bank of country X\n    Purpose: digital money of country X\nD2  Issued by a private company\n    Purpose: keep one token worth one US dollar\nD3  Issued by a fund manager\n    Purpose: represent shares of an office building as tokens\nD4  Not an asset: a shared record of transfers kept by many parties"},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"Blockchain and digital assets","question":"In this proposal, what are JMD-T and BB$?","options":["JMD-T is a CBDC; BB$ is a stablecoin","JMD-T is a stablecoin; BB$ is a CBDC","Both are CBDCs, since both are in JMD","Both are tokenized assets, like BOND-27"],"correct":0,"explanation":"Digital money issued by a central bank is a CBDC; a privately issued token designed to hold a steady value against a currency is a stablecoin.","code":"Proposal: settle interbank transfers on a shared ledger\n• Six banks each run a node; every node holds the same record\n• Transfers are paid in \"JMD-T\", digital money issued by the\n  central bank\n• Bank B also issues \"BB$\", a token it promises to keep worth\n  exactly 1 JMD\n• Government bonds would be recorded on it as \"BOND-27\" tokens\nReview board: payments committee"},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"Blockchain and digital assets","question":"Someone asks how a stablecoin differs from a CBDC. Which answer fits the lesson?","options":["A stablecoin is always issued by a central bank","A CBDC is a tokenized share in a company","A CBDC is issued by a central bank; a stablecoin needn't be","They are the same thing under two names"],"correct":2,"explanation":"A CBDC is digital money issued by a central bank; a stablecoin is a token designed to hold a steady value, often against a currency, and can be issued privately."},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"Inclusion and challenges","question":"Which reviewer note does NOT fit the lesson?","options":["Data privacy: phone-usage data must be handled with care","Inclusion: people without a bank history can't be served","Resilience: one region with no failover is an operational risk","Consumer protection: the marketing plays down loan risk"],"correct":1,"explanation":"The lesson says fintech can extend services to people the traditional system has underserved. Consumer protection, data privacy and operational resilience are the challenges it names.","code":"Launch review: \"PocketCredit\" micro-loans inside a super app\n- Target users: market vendors with no bank account history\n- Loan offers based on phone usage and wallet activity data\n- Loans of up to $200 for 14 days\n- Repayment auto-deducted from the wallet on payday\n- Runs in one cloud region; no failover plan yet\n- Marketing line: \"Instant cash, no questions asked\"\nReviewer notes are listed in the question."},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"Practical: evaluate a fintech product","question":"Against the practical's four areas, what is this evaluation missing?","options":["Its business model","The infrastructure it needs","Its main risks","Its regulatory considerations"],"correct":3,"explanation":"The practical asks for the business model, the infrastructure it depends on, its main risks and its regulatory considerations. Nothing here covers regulation.","code":"Evaluation: \"SplitPay\" pay-later at checkout\nBusiness model:  merchant fee of 4% per order; late fees from customers\nInfrastructure:  card rails for repayments; a BaaS bank issues the credit\nMain risks:      credit losses; fraud using stolen identities\nConclusion:      recommended for launch next quarter\nReviewers:       product and engineering\nSources:         company website, two customer interviews\nStatus:          final"},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"Capstone: a simulated digital banking platform","question":"Which issues break the capstone brief?","options":["Simulated funds, and a rail simulator in place of rails","Masked names, and a double-entry ledger","Real customer data, and no compliance or audit","Only the missing audit trail"],"correct":2,"explanation":"The capstone uses synthetic customer data and simulated funds only, and its parts include fraud and compliance services and an audit trail. Masking real data doesn't make it synthetic.","code":"Capstone plan, team 3\n• Customer data: export of 500 real customers, names masked\n• Funds: simulated\n• Components: app, API gateway, account service, transaction engine,\n  payment rail simulator, double-entry ledger, reconciliation service\n• Fraud: rules engine with an analyst queue\n• Not planned: compliance service, audit trail\nDeadline: week 12"},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"Capstone: a simulated digital banking platform","question":"Which deliverable belongs to the capstone's accounting and reconciliation area?","options":["A reconciliation engine and an end-of-day report","Maker-checker and a simulated KYC process","Duplicate prevention and refunds and reversals","A role and permission matrix for the bank"],"correct":0,"explanation":"Accounting and reconciliation covers the ledger, balances, history, reconciliation engine, exception workflow and end-of-day report. The others belong to risk and compliance, transaction processing and banking domain."},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"Assessment and competency","question":"Using the course's assessment weights, what does this print?","options":["75 risk","75.5 capstone","74.5 txn","75.5 txn"],"correct":3,"explanation":"The weighted total is 12 + 14 + 13.5 + 6 + 5 + 10 + 15 = 75.5. The most weighted points lost are in transaction processing (6), ahead of risk and capstone (5 each).","code":"const weights = { domain: 15, txn: 20, accounting: 15, payments: 10,\n                  risk: 10, engineering: 10, capstone: 20 };\nconst scores = { domain: 80, txn: 70, accounting: 90, payments: 60,\n                 risk: 50, engineering: 100, capstone: 75 };\nlet total = 0;\nfor (const k in weights) total += (weights[k] * scores[k]) / 100;\nconst weakest = Object.keys(weights)\n  .map((k) => [k, (weights[k] * (100 - scores[k])) / 100])\n  .sort((a, b) => b[1] - a[1])[0][0];\nconsole.log(total, weakest);"},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"Assessment and competency","question":"Which of these is NOT one of the course's mandatory competency gates?","options":["Distinguish authorization, posting, clearing and settlement","Run a production blockchain settlement network","Maintain balanced double-entry records","Investigate failed, duplicate and inconsistent transactions"],"correct":1,"explanation":"The eight gates cover bank operations, tracing transactions, the four stages, double-entry, investigations, risks and controls, requirements and integrity protections; none is about blockchain."},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"Assessment and competency","question":"Which candidates show the target competency level?","options":["C2 and C4","C2 only","C1 and C2","C1, C2 and C4"],"correct":0,"explanation":"Level 3, Independent, means analysing workflows, identifying risks and implementing solutions; C2 and C4 do all three. C1 follows instructions and C3 only knows a definition.","code":"Assessor notes\nC1  Restarts the reconciliation job by following the runbook when asked\nC2  Traced a duplicate debit from app to ledger, found the missing\n    idempotency check, fixed it and added a test\nC3  Can define \"settlement\" but hasn't yet traced a real transaction\nC4  Spotted a race condition in transfers, explained the risk and\n    shipped a fix using an optimistic version check\nTarget level for the course: Level 3"},
    {"topic":"emerging-fintech-technologies-and-financial-innovation","section":"Recommended resources","question":"The capstone team needs authoritative guidance on protecting card data. Which recommended source fits best?","options":["FATF","Nacha","PCI SSC","TigerBeetle's docs"],"correct":2,"explanation":"The course lists PCI SSC for payment security. FATF covers financial crime, Nacha payments and TigerBeetle ledger engineering."},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
