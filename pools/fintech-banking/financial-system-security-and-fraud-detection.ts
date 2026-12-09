import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "financial-system-security-and-fraud-detection",
  "idPrefix": "fin.security",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "Why are financial systems prime targets?",
      "options": [
        "They're easy to use",
        "They hold and move money, attracting attackers and insiders",
        "They have no users",
        "They're always offline"
      ],
      "correct": 1,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "An employee tries to approve their own high-value payment. What stops it?",
      "options": [
        "A faster server",
        "Interest posting",
        "A chargeback",
        "Maker-checker approval"
      ],
      "correct": 3,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "A legitimate purchase is flagged as fraud. What do you do?",
      "options": [
        "Disable fraud detection",
        "Tune the rules to reduce false positives",
        "Block the customer forever",
        "Ignore it"
      ],
      "correct": 1,
      "explanation": "Use case 2."
    },
    {
      "section": "Identity and access",
      "question": "What does encryption protect?",
      "options": [
        "Only passwords on paper",
        "Branch doors",
        "Data in transit and at rest",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Encryption."
    },
    {
      "section": "Identity and access",
      "question": "What does authentication prove?",
      "options": [
        "What they may do",
        "How much they earn",
        "Who a user or system is",
        "Where the branch is"
      ],
      "correct": 2,
      "explanation": "Authentication."
    },
    {
      "section": "Identity and access",
      "question": "What does authorization decide?",
      "options": [
        "What an authenticated user or system may do",
        "Who they are",
        "The exchange rate",
        "The interest rate"
      ],
      "correct": 0,
      "explanation": "Authorization."
    },
    {
      "section": "Identity and access",
      "question": "What is MFA?",
      "options": [
        "A type of loan",
        "A payment rail",
        "Requiring two or more kinds of proof to sign in",
        "A currency"
      ],
      "correct": 2,
      "explanation": "MFA."
    },
    {
      "section": "Identity and access",
      "question": "A password plus a code from an app is an example of what?",
      "options": [
        "Role-based access",
        "Tokenization",
        "Maker-checker",
        "Multi-factor authentication"
      ],
      "correct": 3,
      "explanation": "MFA."
    },
    {
      "section": "Identity and access",
      "question": "What is role-based access?",
      "options": [
        "Permissions granted by role rather than person by person",
        "Everyone gets admin",
        "Access by seniority only",
        "No permissions at all"
      ],
      "correct": 0,
      "explanation": "RBAC."
    },
    {
      "section": "Identity and access",
      "question": "A new teller automatically gets teller permissions by being assigned the 'teller' role. Which model?",
      "options": [
        "Maker-checker",
        "Tokenization",
        "Role-based access",
        "MFA"
      ],
      "correct": 2,
      "explanation": "RBAC."
    },
    {
      "section": "Segregation of duties and maker-checker",
      "question": "What is segregation of duties?",
      "options": [
        "Separating staff by floor",
        "Splitting salaries",
        "Dividing customers by name",
        "No one person controls a whole sensitive process"
      ],
      "correct": 3,
      "explanation": "SoD."
    },
    {
      "section": "Segregation of duties and maker-checker",
      "question": "What is maker-checker?",
      "options": [
        "One person does everything",
        "A customer approves their own loan",
        "A machine approves all",
        "One person creates a transaction and a different person approves it"
      ],
      "correct": 3,
      "explanation": "Maker-checker."
    },
    {
      "section": "Segregation of duties and maker-checker",
      "question": "Why does maker-checker reduce fraud?",
      "options": [
        "It's faster",
        "One person can't both create and approve a payment",
        "It removes audits",
        "It hides payments"
      ],
      "correct": 1,
      "explanation": "Control."
    },
    {
      "section": "Segregation of duties and maker-checker",
      "question": "What else does maker-checker catch besides fraud?",
      "options": [
        "Interest",
        "Errors",
        "FX gains",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Errors."
    },
    {
      "section": "Segregation of duties and maker-checker",
      "question": "A scenario lists 'unauthorized employee approval'. Which control addresses it?",
      "options": [
        "Idempotency",
        "Netting",
        "Retention",
        "Segregation of duties"
      ],
      "correct": 3,
      "explanation": "Course scenario."
    },
    {
      "section": "Keys, HSMs and tokenization",
      "question": "What is an HSM?",
      "options": [
        "A type of loan",
        "A payment rail",
        "A fraud rule",
        "Tamper-resistant hardware that stores and uses cryptographic keys"
      ],
      "correct": 3,
      "explanation": "HSM."
    },
    {
      "section": "Keys, HSMs and tokenization",
      "question": "Which keys might an HSM protect?",
      "options": [
        "Office door keys",
        "Car keys",
        "Nothing",
        "Keys for PINs and card data"
      ],
      "correct": 3,
      "explanation": "HSM keys."
    },
    {
      "section": "Keys, HSMs and tokenization",
      "question": "What does key management cover?",
      "options": [
        "Printing keys on cards",
        "Emailing keys",
        "Ignoring keys",
        "Creating, rotating and retiring keys safely"
      ],
      "correct": 3,
      "explanation": "Key management."
    },
    {
      "section": "Keys, HSMs and tokenization",
      "question": "What does tokenization replace?",
      "options": [
        "Interest rates",
        "Sensitive data, such as card numbers, with tokens",
        "Customer names",
        "Account types"
      ],
      "correct": 1,
      "explanation": "Tokenization."
    },
    {
      "section": "Keys, HSMs and tokenization",
      "question": "Why rotate encryption keys?",
      "options": [
        "To limit the damage if a key is exposed",
        "To slow systems",
        "It's decoration",
        "Keys never change"
      ],
      "correct": 0,
      "explanation": "Rotation."
    },
    {
      "section": "Fraud detection",
      "question": "What is rule-based fraud detection?",
      "options": [
        "Random checks",
        "Manual reading of every payment",
        "Explicit rules, such as flagging transfers over a limit to a new payee",
        "No checks"
      ],
      "correct": 2,
      "explanation": "Rules."
    },
    {
      "section": "Fraud detection",
      "question": "What is machine-learning fraud detection?",
      "options": [
        "Models that score transactions on patterns learned from history",
        "Hard-coded rules only",
        "Customer surveys",
        "Interest calculations"
      ],
      "correct": 0,
      "explanation": "ML."
    },
    {
      "section": "Fraud detection",
      "question": "What is real-time risk scoring?",
      "options": [
        "Scoring once a year",
        "Scoring after settlement only",
        "Calculating a score during the transaction so risky ones can be blocked or challenged",
        "No scoring"
      ],
      "correct": 2,
      "explanation": "Real-time."
    },
    {
      "section": "Fraud detection",
      "question": "What is a false positive?",
      "options": [
        "Fraud that isn't caught",
        "A legitimate transaction wrongly flagged",
        "A correct approval",
        "A refund"
      ],
      "correct": 1,
      "explanation": "False positive."
    },
    {
      "section": "Fraud detection",
      "question": "What is a false negative?",
      "options": [
        "A legitimate transaction flagged",
        "Fraud that isn't caught",
        "A correct decline",
        "A fee"
      ],
      "correct": 1,
      "explanation": "False negative."
    },
    {
      "section": "Fraud detection",
      "question": "Which error costs the bank money directly through missed fraud?",
      "options": [
        "False positives",
        "False negatives",
        "True positives",
        "True negatives"
      ],
      "correct": 1,
      "explanation": "Missed fraud."
    },
    {
      "section": "Fraud detection",
      "question": "Which error mainly annoys genuine customers?",
      "options": [
        "False positives",
        "False negatives",
        "True negatives",
        "Settlement risk"
      ],
      "correct": 0,
      "explanation": "Friction."
    },
    {
      "section": "Fraud detection",
      "question": "Tightening rules to catch more fraud usually increases which error?",
      "options": [
        "False negatives",
        "Neither",
        "False positives",
        "Settlement errors"
      ],
      "correct": 2,
      "explanation": "Trade-off."
    },
    {
      "section": "Audit and API security",
      "question": "What do financial APIs need on every request?",
      "options": [
        "Nothing after login",
        "Authentication and authorization checks",
        "Only a username",
        "A captcha only"
      ],
      "correct": 1,
      "explanation": "API security."
    },
    {
      "section": "Audit and API security",
      "question": "What else should financial APIs apply?",
      "options": [
        "Input validation and rate limiting",
        "Unlimited requests",
        "No validation",
        "Public access"
      ],
      "correct": 0,
      "explanation": "Controls."
    },
    {
      "section": "Audit and API security",
      "question": "What is a tamper-evident audit record?",
      "options": [
        "A log anyone can edit freely",
        "A deleted log",
        "A record where changes can be detected, such as an append-only log with hash chaining",
        "A printed receipt only"
      ],
      "correct": 2,
      "explanation": "Tamper-evident."
    },
    {
      "section": "Audit and API security",
      "question": "Why use hash chaining in audit logs?",
      "options": [
        "To compress logs",
        "To speed up queries",
        "For colour",
        "Changing one record breaks the chain, revealing tampering"
      ],
      "correct": 3,
      "explanation": "Hash chain."
    },
    {
      "section": "Audit and API security",
      "question": "Why rate-limit a login or payment API?",
      "options": [
        "To annoy customers",
        "To raise fees",
        "To slow brute-force and abuse",
        "It doesn't help"
      ],
      "correct": 2,
      "explanation": "Rate limits."
    },
    {
      "section": "Practical: an auditable fraud workflow",
      "question": "What does the fraud workflow practical include?",
      "options": [
        "Only a marketing email",
        "Rules and scores, an analyst queue, maker-checker release and an audit trail",
        "Only a login page",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Practical: an auditable fraud workflow",
      "question": "Who releases a held payment in the practical's design?",
      "options": [
        "A checker who didn't create the payment, under maker-checker",
        "The customer",
        "The fraudster",
        "Anyone"
      ],
      "correct": 0,
      "explanation": "Release."
    },
    {
      "section": "Practical: an auditable fraud workflow",
      "question": "What must the audit trail record for each decision?",
      "options": [
        "What was decided and who made it",
        "Only the date",
        "The weather",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Audit."
    },
    {
      "section": "Identity and access",
      "question": "Authentication vs authorization: which comes first?",
      "options": [
        "Authorization",
        "Both at once",
        "Authentication",
        "Neither"
      ],
      "correct": 2,
      "explanation": "Order."
    },
    {
      "section": "Keys, HSMs and tokenization",
      "question": "Why keep cryptographic keys in an HSM instead of a config file?",
      "options": [
        "Keys can be used without being exposed, and the hardware resists tampering",
        "HSMs are cheaper",
        "Config files are faster",
        "No difference"
      ],
      "correct": 0,
      "explanation": "Protection."
    },
    {
      "section": "Fraud detection",
      "question": "A rule flags first-time large transfers to new payees. Which detection type?",
      "options": [
        "Machine learning",
        "Manual only",
        "Rule-based",
        "Settlement"
      ],
      "correct": 2,
      "explanation": "Rule."
    },
    {
      "section": "Fraud detection",
      "question": "Why combine rules and machine learning?",
      "options": [
        "They're identical",
        "Rules catch known patterns; models spot subtler ones",
        "To slow detection",
        "Regulators forbid one"
      ],
      "correct": 1,
      "explanation": "Combination."
    },
    {
      "section": "Segregation of duties and maker-checker",
      "question": "In a maker-checker system, can the maker approve their own transaction?",
      "options": [
        "Yes",
        "No",
        "Only small ones",
        "Only at night"
      ],
      "correct": 1,
      "explanation": "Separation."
    },
    {
      "section": "Audit and API security",
      "question": "Who should be able to edit past audit records?",
      "options": [
        "Any admin",
        "The customer",
        "The developer on call",
        "No one; they should be append-only"
      ],
      "correct": 3,
      "explanation": "Immutability."
    },
    {
      "section": "Identity and access",
      "question": "Which control protects stolen database backups from being readable?",
      "options": [
        "MFA",
        "Encryption at rest",
        "Rate limiting",
        "Maker-checker"
      ],
      "correct": 1,
      "explanation": "Encryption."
    },
    {
      "section": "Keys, HSMs and tokenization",
      "question": "A merchant stores tokens instead of card numbers. What does it reduce?",
      "options": [
        "The damage if its data is stolen",
        "Its sales",
        "Interest",
        "Settlement time"
      ],
      "correct": 0,
      "explanation": "Tokenization."
    },
    {
      "section": "Fraud detection",
      "question": "A score above a threshold triggers a one-time code challenge instead of a block. Why?",
      "options": [
        "To charge fees",
        "To slow all payments",
        "It's random",
        "To confirm genuine customers while stopping fraud"
      ],
      "correct": 3,
      "explanation": "Step-up."
    },
    {
      "section": "Why should you know this?",
      "question": "Why design an audit log that can't be quietly edited?",
      "options": [
        "To save disk space",
        "It's decoration",
        "So actions on money can be trusted and proven",
        "Logs aren't needed"
      ],
      "correct": 2,
      "explanation": "Use case 3."
    },
    {
      "section": "Practical: an auditable fraud workflow",
      "question": "Where do flagged transactions wait for review in the practical?",
      "options": [
        "In the customer's inbox",
        "In the trash",
        "In an analyst queue",
        "In equity"
      ],
      "correct": 2,
      "explanation": "Queue."
    },
    {
      "section": "Identity and access",
      "question": "Name the five identity and access controls in the lesson.",
      "options": [
        "KYC, AML, CTF, PEP, sanctions",
        "Encryption, authentication, authorization, MFA and role-based access",
        "ACH, RTGS, wires, cards, wallets",
        "ACID, saga, outbox, retry, timeout"
      ],
      "correct": 1,
      "explanation": "Five controls."
    },
    {
      "section": "Fraud detection",
      "question": "Real-time scoring lets a risky transaction be what?",
      "options": [
        "Refunded automatically next month",
        "Ignored",
        "Posted twice",
        "Blocked or challenged before it completes"
      ],
      "correct": 3,
      "explanation": "Real-time."
    },
    {
      "section": "Audit and API security",
      "question": "Which API control limits how many requests a client can make?",
      "options": [
        "Tokenization",
        "Netting",
        "Capture",
        "Rate limiting"
      ],
      "correct": 3,
      "explanation": "Rate limiting."
    }
  ]
};
