# Fintech: Banking & Transaction Processing — lessons, Level 3 (Advanced).
from coursekit import lesson

lesson("core-banking-systems-and-financial-architecture", "Core Banking Systems and Financial Architecture",
("Why should you know this?",
 "Many fintech engineering jobs are about connecting new products to existing banking systems or modernising them. "
 "Use case 1: You integrate a mobile app with a bank's core system through its API layer. "
 "Use case 2: A nightly batch job on a mainframe delays balance updates, and you understand why. "
 "Use case 3: You design a digital bank and decide which systems it needs."),
("Core banking components",
 "A bank's technology is made of several connected systems: "
 "1. Customer information system — the master record of customers and their details. 2. Account management — products, accounts, limits and statuses. 3. Ledger engine — records every financial entry and keeps balances. 4. Payment hub — receives, validates and routes payments to the right rail. 5. Switch — routes card and ATM transactions to and from networks."),
("Supporting systems",
 "1. Card management — issues cards and handles authorizations. 2. Loan system — originates and services loans. 3. Treasury system — manages liquidity, funding and FX. 4. Fraud system — scores and blocks suspicious activity. 5. Regulatory reporting — produces reports for regulators."),
("Legacy infrastructure",
 "Many banks still run core systems on mainframes, with important processing done in overnight batch jobs. These systems are reliable but slow to change, so new products are often built around them rather than replacing them in one go."),
("Modern architecture",
 "1. API banking — the bank exposes its capabilities through APIs. 2. BaaS (banking as a service) — a licensed bank lets other companies offer banking products on its infrastructure. 3. Open banking — customers can securely share their bank data with, or let third parties initiate payments from, their accounts. 4. Event-driven architecture — systems publish events, such as 'payment posted', that other systems react to."),
("Practical: design a digital bank",
 "Design the architecture for an integrated digital bank. Show the mobile and web apps, an API gateway, customer and account services, a transaction engine, a double-entry ledger, a payment hub connected to rails, fraud and compliance services, reconciliation and reporting. Mark which interactions are synchronous calls and which are events."),
)

lesson("advanced-transaction-processing-and-reliability", "Advanced Transaction Processing and Reliability",
("Why should you know this?",
 "In financial systems a bug can move money twice or lose it. Reliability techniques are what stop that. "
 "Use case 1: A customer double-taps 'pay' and is only charged once because of an idempotency key. "
 "Use case 2: Two withdrawals arrive at the same moment and the balance never goes negative. "
 "Use case 3: A transfer fails halfway, and a compensating transaction puts everything right."),
("ACID transactions",
 "Database transactions should be ACID: "
 "1. Atomic — all of the transaction happens or none of it does. 2. Consistent — it moves the data from one valid state to another. 3. Isolated — concurrent transactions don't see each other's partial work. 4. Durable — once committed, it survives crashes."),
("Concurrency and race conditions",
 "A race condition happens when two operations read and update the same data at the same time and the result depends on timing. For example, two $80 withdrawals both read a $100 balance and both succeed. "
 "Isolation levels, row locks and optimistic concurrency checks prevent this, so the second withdrawal sees the updated balance or is rejected."),
("Double spending and idempotency",
 "Double spending is the same money being spent twice. Idempotency prevents duplicate effects: the client sends a unique idempotency key with each request, and the server remembers which keys it has processed, so a retried request returns the original result instead of debiting again."),
("State machines",
 "A transaction moves through defined states, and only certain transitions are allowed. The course's illustrative flow: initiated, then validating; validating leads to rejected, authorized or declined; authorized leads to processing; processing can go to pending (and back), failed or posted; posted leads to completed. "
 "Settlement may be tracked separately, and refunds and reversals may be separate linked transactions. Enforcing allowed transitions prevents impossible states, such as a declined payment being posted."),
("Transaction statuses",
 "1. Initiated — request received. 2. Validating — eligibility and details checked. 3. Authorized — permission granted. 4. Declined — authorization denied. 5. Rejected — validation failed. 6. Pending — awaiting processing or confirmation. 7. Processing — execution under way. 8. Posted — financial entries recorded. 9. Settled — obligations discharged. 10. Completed — defined requirements satisfied. 11. Failed — processing couldn't complete. 12. Reversed — financial effect offset. 13. Refunded — funds returned. 14. Disputed — transaction challenged. 15. Expired — validity period exceeded."),
("Distributed transactions and sagas",
 "When a payment spans several services, one database transaction can't cover them all. A saga breaks the work into steps, each with a compensating step that undoes it if a later step fails. "
 "The transactional outbox pattern writes a business change and the event announcing it in the same database transaction, then publishes the event from the outbox, so events are never lost or sent for changes that didn't happen."),
("Retries, timeouts and ordering",
 "Retries must be safe, so they rely on idempotency. Timeouts must be followed by a status check before deciding what happened. Some operations must be processed in order, such as a debit before its reversal. Many systems are eventually consistent: different services agree after a short delay rather than instantly."),
("Precision, rounding and currencies",
 "Never store money in floating-point numbers, because they can't represent many decimal values exactly. Use integer minor units (cents) or decimal types such as Python's Decimal or Java's BigDecimal. Define rounding rules explicitly, and always store the currency with the amount, because different currencies have different decimal places."),
("Practical: a safe transfer service",
 "Implement a service that prevents duplicate debits with idempotency keys, handles concurrent transfers without letting balances go negative, and recovers from a failure between the debit and the credit by completing or compensating the transfer."),
)

lesson("financial-messaging-and-systems-integration", "Financial Messaging and Systems Integration",
("Why should you know this?",
 "Banks and payment networks talk to each other in standard message formats. Integrations fail when messages are malformed, mapped wrongly or lost. "
 "Use case 1: You map an ISO 8583 card authorization into your internal format. "
 "Use case 2: A webhook from a payment provider arrives twice, and your handler processes it once. "
 "Use case 3: You trace a payment across three systems using one correlation ID."),
("Message standards",
 "1. ISO 8583 — the long-standing standard for card transaction messages, such as authorizations and reversals. 2. ISO 20022 — a modern, data-rich XML-based standard for payments and other financial messages. 3. SWIFT MT — SWIFT's older message types for international payments. 4. SWIFT MX — SWIFT's ISO 20022-based messages, which are replacing MT."),
("Contracts, validation and mapping",
 "Every message or API call follows a contract that defines its fields, formats and rules. Incoming messages must be validated against that contract before processing. Transformation and mapping convert one format into another, such as from an ISO 20022 message into your internal payment model, without losing or misreading data."),
("Asynchronous integration",
 "Many payment providers respond later rather than immediately. Webhooks and asynchronous callbacks notify your system when something happens, such as a payment settling. Handlers must be idempotent because the same notification can arrive more than once, and they should verify that the notification really came from the provider."),
("Correlation and traceability",
 "A correlation ID links every message and log entry for one payment across systems, so you can follow it end to end. Errors must be handled explicitly and recorded with enough detail to investigate."),
("Secure communication",
 "Gateway and partner connections use encrypted channels, authenticated with keys or certificates. Payloads may be signed so the receiver can check they weren't altered."),
("Practical: route financial messages",
 "Build a small pipeline that validates simulated financial messages, rejects invalid ones with clear errors, transforms valid ones into an internal format, and routes them to the right destination, logging a correlation ID throughout."),
)

lesson("financial-system-security-and-fraud-detection", "Financial System Security and Fraud Detection",
("Why should you know this?",
 "Financial systems are prime targets for attackers and insiders. Strong controls and fraud detection protect customers and the bank. "
 "Use case 1: An employee tries to approve their own high-value payment, and maker-checker stops it. "
 "Use case 2: A legitimate purchase is flagged as fraud, and you tune the rules to reduce false positives. "
 "Use case 3: You design an audit log that can't be quietly edited."),
("Identity and access",
 "1. Encryption — protects data in transit and at rest. 2. Authentication — proves who a user or system is. 3. Authorization — decides what they may do. 4. MFA (multi-factor authentication) — requires two or more kinds of proof. 5. Role-based access — permissions are granted by role, not person by person."),
("Segregation of duties and maker-checker",
 "Segregation of duties means no one person controls a whole sensitive process. Maker-checker approval requires one person to create a transaction and a different person to approve it, which catches errors and makes fraud harder."),
("Keys, HSMs and tokenization",
 "An HSM (hardware security module) is tamper-resistant hardware that stores and uses cryptographic keys, such as those for PINs and card data. Key management covers creating, rotating and retiring keys safely. Tokenization replaces sensitive data, such as card numbers, with tokens."),
("Fraud detection",
 "1. Rule-based detection — explicit rules, such as 'flag transfers over a limit to a new payee'. 2. Machine-learning detection — models score transactions on patterns learned from history. 3. Real-time risk scoring — a score is calculated during the transaction so risky ones can be blocked or challenged. 4. False positives — legitimate transactions wrongly flagged, which annoy customers. 5. False negatives — fraud that isn't caught, which costs money."),
("Audit and API security",
 "Financial APIs need strong authentication, authorization on every request, input validation and rate limiting. Tamper-evident audit records, such as append-only logs with hash chaining, make it possible to detect if a record was changed."),
("Practical: an auditable fraud workflow",
 "Design a fraud detection and approval workflow: rules and scores that flag transactions, a queue for analysts, maker-checker approval for releasing held payments, and an audit trail recording every decision and who made it."),
)

lesson("financial-system-testing-and-production-readiness", "Financial System Testing and Production Readiness",
("Why should you know this?",
 "Financial software must be proven correct before release, because mistakes move real money. "
 "Use case 1: A test catches a rounding bug that would have shorted customers a cent per transaction. "
 "Use case 2: A concurrency test proves two simultaneous withdrawals can't overdraw an account. "
 "Use case 3: An end-of-day check confirms the ledger balances before reports go out."),
("Functional testing",
 "1. Positive tests — valid inputs produce the right result. 2. Negative tests — invalid inputs are rejected safely. 3. Boundary tests — values at the edges, such as exactly the daily limit. 4. Ledger integrity tests — every transaction keeps debits equal to credits. 5. Payment integration tests — the system works correctly with payment rails and providers."),
("Failure and recovery testing",
 "Test duplicate requests, concurrent transactions, reconciliation mismatches, partial failures and recovery after a crash. Each test should prove that money is neither lost nor created and that statuses end up correct."),
("Non-functional testing",
 "1. Performance and load testing — the system meets its targets at expected and peak volumes. 2. Security testing — vulnerabilities are found and fixed. 3. Compliance testing — controls required by regulation work as intended. 4. Banking UAT — business users confirm the system meets their requirements."),
("Production readiness",
 "Before release, confirm end-of-day validation, disaster recovery and business continuity plans, observability (logs, metrics, traces and alerts) and release controls such as approvals and rollback plans."),
("Practical: a financial test suite",
 "Develop and run a comprehensive financial transaction test suite covering positive, negative and boundary cases, ledger integrity, duplicates, concurrency, reconciliation and recovery. Report what passed, what failed and the risk of each failure."),
)

lesson("emerging-fintech-technologies-and-financial-innovation", "Emerging Fintech Technologies and Financial Innovation",
("Why should you know this?",
 "Banking is changing quickly, and engineers need to judge new technologies on their business value and risks, not hype. "
 "Use case 1: Your company considers embedding payments in its app, and you explain the infrastructure and regulation involved. "
 "Use case 2: A team proposes AI document processing for loan applications, and you raise the review and fairness controls it needs. "
 "Use case 3: Someone asks how a stablecoin differs from a CBDC."),
("Open and embedded finance",
 "1. Open finance — customers share financial data and permissions across providers. 2. Embedded finance — financial products built into non-financial apps, such as checkout loans. 3. Wallets and super apps — single apps that combine payments, banking and other services. 4. BaaS — licensed banks providing the regulated parts behind these products. 5. Real-time payments — instant rails that make new products possible."),
("AI in banking",
 "1. Intelligent document processing — extracting data from documents such as statements and IDs. 2. AI fraud detection — models that spot unusual patterns. 3. RegTech — technology that automates regulatory compliance, such as monitoring and reporting. 4. Responsible AI — explainability, fairness, human review and accountability for automated decisions."),
("Blockchain and digital assets",
 "1. Blockchain and distributed ledgers — shared records maintained by many parties. 2. Stablecoins — digital tokens designed to hold a steady value, often against a currency. 3. Tokenized assets — traditional assets represented as digital tokens. 4. CBDCs (central bank digital currencies) — digital money issued by a central bank."),
("Inclusion and challenges",
 "Fintech can extend financial services to people the traditional system has underserved. New technologies also bring regulatory and operational challenges, such as consumer protection, data privacy and operational resilience."),
("Practical: evaluate a fintech product",
 "Choose a fintech product and evaluate its business model, the infrastructure it depends on, its main risks and its regulatory considerations."),
("Capstone: a simulated digital banking platform",
 "Build a simulated digital banking platform using synthetic customer data and simulated funds only. Its parts: a digital banking app, an API gateway, a customer and account service, a transaction engine, fraud and compliance services, a payment rail simulator, a double-entry ledger, a reconciliation service, and audit, reporting, monitoring and security. "
 "Deliverables cover five areas: 1. Banking domain — business model, onboarding, account lifecycle, product rules, role and permission matrix. 2. Transaction processing — deposits, withdrawals, internal and simulated external transfers, validation and limits, state management, duplicate prevention, refunds and reversals. 3. Accounting and reconciliation — double-entry ledger, available and ledger balances, history, reconciliation engine, exception workflow, end-of-day report. 4. Risk and compliance — simulated KYC, monitoring rules, fraud workflow, maker-checker, audit trail. 5. Engineering and delivery — architecture diagrams, API docs, integration and financial integrity tests, UAT evidence, technical documentation and an operational runbook."),
("Assessment and competency",
 "Weights: banking domain knowledge 15%, transaction processing 20%, accounting and reconciliation 15%, payment infrastructure 10%, risk, security and compliance 10%, practical engineering 10%, capstone and independent delivery 20%. The target is Level 3, Independent: analyses workflows, identifies risks and implements solutions. "
 "The mandatory competency gates are: 1. Explain commercial bank operations. 2. Trace transactions from initiation to settlement. 3. Distinguish authorization, posting, clearing and settlement. 4. Maintain balanced double-entry records. 5. Investigate failed, duplicate and inconsistent transactions. 6. Identify financial risks and compliance controls. 7. Translate business requirements into technical requirements. 8. Demonstrate financial integrity protections."),
("Recommended resources",
 "Useful free sources, to verify during authoring: the Bank of England explainers and Federal Reserve Education for banking basics; the IMF, World Bank, BIS and its payments committee (CPMI) for financial systems; ISO 20022, SWIFT and Nacha for messaging and payments; PCI SSC for payment security; FATF for financial crime; Open Banking UK; the Bank of Jamaica and Jamaica's Financial Services Commission for local rules; OWASP for application security; and TigerBeetle's documentation for ledger engineering."),
)
