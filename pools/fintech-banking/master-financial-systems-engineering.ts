import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "fintech-banking",
  "domain": "financial-systems-engineering",
  "idPrefix": "fin.m.sys",
  "questions": [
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
    }
  ]
};
