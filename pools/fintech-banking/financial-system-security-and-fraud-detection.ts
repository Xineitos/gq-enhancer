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
      "options": ["They're easy to use, so attackers can learn them fast", "They hold and move money, drawing attackers and insiders", "They have very few users, so attacks go unnoticed", "They're usually offline, so patches are rarely applied"],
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
      "options": ["Disable fraud detection for that customer's account", "Tune the rules to reduce false positives", "Block the customer permanently to be safe", "Ignore it, since false alarms are expected"],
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
      "options": ["What an authenticated user or system may do", "Who the user or system claims to be", "The exchange rate applied to a payment", "The interest rate on the customer's account"],
      "correct": 0,
      "explanation": "Authorization."
    },
    {
      "section": "Identity and access",
      "question": "What is MFA?",
      "options": ["A type of loan for small business owners", "A payment rail for fast domestic transfers", "Requiring two or more kinds of proof to sign in", "A currency used for cross-border trades"],
      "correct": 2,
      "explanation": "MFA."
    },
    {
      "section": "Identity and access",
      "question": "A password plus a code from an app is an example of what?",
      "options": ["Role-based access control", "Tokenization of card data", "Maker-checker approval", "Multi-factor authentication"],
      "correct": 3,
      "explanation": "MFA."
    },
    {
      "section": "Identity and access",
      "question": "What is role-based access?",
      "options": ["Permissions granted by role, not per person", "Everyone receives admin rights by default", "Access is granted by seniority only", "No permissions are granted to anyone"],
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
      "options": ["Separating staff onto different office floors", "Splitting salaries across several accounts", "Dividing customers into groups by surname", "No one person controls a whole sensitive process"],
      "correct": 3,
      "explanation": "SoD."
    },
    {
      "section": "Segregation of duties and maker-checker",
      "question": "What is maker-checker?",
      "options": ["One person handles every step of a payment", "A customer approves their own loan application", "A machine approves every transaction automatically", "One person creates it; another approves it"],
      "correct": 3,
      "explanation": "Maker-checker."
    },
    {
      "section": "Segregation of duties and maker-checker",
      "question": "Why does maker-checker reduce fraud?",
      "options": ["It makes every payment process run faster", "No one can both create and approve a payment", "It removes the need for any internal audits", "It hides payments from the rest of the staff"],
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
      "options": ["Idempotency keys on payment requests", "Netting of obligations between banks", "A longer data retention period", "Segregation of duties"],
      "correct": 3,
      "explanation": "Course scenario."
    },
    {
      "section": "Keys, HSMs and tokenization",
      "question": "What is an HSM?",
      "options": ["A type of loan backed by hardware", "A payment rail used for securities", "A fraud rule that scores transactions", "Tamper-resistant hardware for crypto keys"],
      "correct": 3,
      "explanation": "HSM."
    },
    {
      "section": "Keys, HSMs and tokenization",
      "question": "Which keys might an HSM protect?",
      "options": ["The office's physical door keys", "Keys to the bank's company cars", "Nothing — HSMs store passwords only", "Keys for PINs and card data"],
      "correct": 3,
      "explanation": "HSM keys."
    },
    {
      "section": "Keys, HSMs and tokenization",
      "question": "What does key management cover?",
      "options": ["Printing keys on the back of cards", "Emailing keys to the teams that need them", "Ignoring keys once systems are running", "Creating, rotating and retiring keys safely"],
      "correct": 3,
      "explanation": "Key management."
    },
    {
      "section": "Keys, HSMs and tokenization",
      "question": "What does tokenization replace?",
      "options": ["The interest rates shown to customers", "Sensitive data, such as card numbers, with tokens", "Customer names on statements and letters", "Account types in the product catalogue"],
      "correct": 1,
      "explanation": "Tokenization."
    },
    {
      "section": "Keys, HSMs and tokenization",
      "question": "Why rotate encryption keys?",
      "options": ["To limit the damage if a key is exposed", "To slow systems down so attacks are harder", "It's decoration that auditors like to see", "Keys never need to change once created"],
      "correct": 0,
      "explanation": "Rotation."
    },
    {
      "section": "Fraud detection",
      "question": "What is rule-based fraud detection?",
      "options": ["Random checks on a sample of payments", "Manual reading of every single payment", "Explicit rules, e.g. a big transfer to a new payee", "No checks at all, relying on customer complaints"],
      "correct": 2,
      "explanation": "Rules."
    },
    {
      "section": "Fraud detection",
      "question": "What is machine-learning fraud detection?",
      "options": ["Models scoring payments on learned patterns", "Hard-coded rules only, with fixed thresholds", "Customer surveys about suspicious activity", "Interest calculations that detect anomalies"],
      "correct": 0,
      "explanation": "ML."
    },
    {
      "section": "Fraud detection",
      "question": "What is real-time risk scoring?",
      "options": ["Scoring each customer once a year", "Scoring transactions only after settlement", "Scoring live so risky payments can be challenged", "No scoring, just random manual reviews"],
      "correct": 2,
      "explanation": "Real-time."
    },
    {
      "section": "Fraud detection",
      "question": "What is a false positive?",
      "options": ["Fraud that isn't caught by any check", "A legitimate transaction wrongly flagged", "A correct approval of a genuine payment", "A refund issued after a dispute"],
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
      "options": ["Nothing extra once the user has logged in", "Authentication and authorization checks", "Only a username in a request header", "A captcha, and nothing else"],
      "correct": 1,
      "explanation": "API security."
    },
    {
      "section": "Audit and API security",
      "question": "What else should financial APIs apply?",
      "options": ["Input validation and rate limiting", "Unlimited requests so clients never wait", "No validation, to keep latency low", "Public access so partners can integrate"],
      "correct": 0,
      "explanation": "Controls."
    },
    {
      "section": "Audit and API security",
      "question": "What is a tamper-evident audit record?",
      "options": ["A log that any admin can edit freely", "A log that's deleted after each audit", "One where any change shows, e.g. hash-chained", "A printed receipt kept in a filing cabinet"],
      "correct": 2,
      "explanation": "Tamper-evident."
    },
    {
      "section": "Audit and API security",
      "question": "Why use hash chaining in audit logs?",
      "options": ["To compress the logs so they use less disk space", "To speed up queries over very large audit logs", "To colour-code entries by their severity level", "Changing one record breaks the chain, revealing tampering"],
      "correct": 3,
      "explanation": "Hash chain."
    },
    {
      "section": "Audit and API security",
      "question": "Why rate-limit a login or payment API?",
      "options": ["To annoy customers into using another channel", "To raise fees for heavy users of the API", "To slow brute-force and abuse", "It doesn't help with security in any way"],
      "correct": 2,
      "explanation": "Rate limits."
    },
    {
      "section": "Practical: an auditable fraud workflow",
      "question": "What does the fraud workflow practical include?",
      "options": ["Only a marketing email sent to customers", "Rules, scores, a review queue, maker-checker, audit", "Only a login page for the fraud analysts", "Nothing beyond a single fraud rule"],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Practical: an auditable fraud workflow",
      "question": "Who releases a held payment in the practical's design?",
      "options": ["A checker who didn't create it (maker-checker)", "The customer who made the original payment", "The same person who created the payment", "Anyone on the operations team who's free"],
      "correct": 0,
      "explanation": "Release."
    },
    {
      "section": "Practical: an auditable fraud workflow",
      "question": "What must the audit trail record for each decision?",
      "options": ["What was decided and who made it", "Only the date the decision was made", "The weather on the day of the decision", "Nothing — decisions aren't recorded"],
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
      "options": ["Keys are used without exposure, in tamper-proof hardware", "HSMs are cheaper than a config file", "Config files are faster to read at startup", "There's no practical difference between them"],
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
      "options": ["They're the same technique under two names", "Rules catch known patterns; models spot subtler ones", "Combining them deliberately slows detection", "Regulators forbid using only one of them"],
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
      "options": ["Any admin with database access", "The customer the record is about", "The developer who is on call", "No one; they should be append-only"],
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
      "options": ["The damage if its data is stolen", "Its sales volume each month", "The interest it earns on balances", "Its settlement time with the bank"],
      "correct": 0,
      "explanation": "Tokenization."
    },
    {
      "section": "Fraud detection",
      "question": "A score above a threshold triggers a one-time code challenge instead of a block. Why?",
      "options": ["To charge the customer a fee for the challenge", "To slow every payment down by a few seconds", "It's random, chosen to confuse fraudsters", "To confirm genuine customers while stopping fraud"],
      "correct": 3,
      "explanation": "Step-up."
    },
    {
      "section": "Why should you know this?",
      "question": "Why design an audit log that can't be quietly edited?",
      "options": ["To save disk space on the logging servers", "It's decoration for compliance reports", "So actions on money can be trusted and proven", "Logs aren't needed for money movements"],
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
      "options": ["KYC, AML, CTF, PEP checks and sanctions screening", "Encryption, authentication, authorization, MFA and role-based access", "ACH, RTGS, wire transfers, cards and digital wallets", "ACID, sagas, the outbox pattern, retries and timeouts"],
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
