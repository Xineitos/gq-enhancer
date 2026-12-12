import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "financial-system-security-and-fraud-detection",
  "idPrefix": "fin.security",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"What does this payment record show?","options":["A normal release, since the approval came after the creation","Maker-checker failed: the same person created and approved it","A false positive, because a genuine payment was flagged","A tokenization gap, because the amount is stored in clear text"],"correct":1,"explanation":"Maker-checker needs one person to create a transaction and a different person to approve it; here jdoe did both, which is exactly the first use case the lesson describes.","code":"payment_id:   PAY-20931\namount:       250,000.00 USD\ncreated_by:   jdoe\ncreated_at:   2026-11-03 09:12\napproved_by:  jdoe\napproved_at:  2026-11-03 09:13\nstatus:       RELEASED"},
    {"section":"Why should you know this?","question":"What does this fraud review summary show, and what is the right response?","options":["Many false positives; tune R7 so fewer genuine purchases are flagged","Many false negatives; switch off R7 and rely on customer reports","Many false negatives; loosen review so fewer cases reach analysts","Many false positives; block these customers' cards to be safe"],"correct":0,"explanation":"40 of 42 flags were legitimate purchases wrongly flagged, which are false positives that annoy customers; the lesson's second use case answers this by tuning the rules.","code":"Rule R7: flag card purchases over 200 at a new merchant\nLast 7 days:\n  flagged by R7:              42\n  confirmed fraud:             2\n  customer confirmed genuine: 40\nComplaints mentioning \"card declined\": up 300%"},
    {"section":"Why should you know this?","question":"Which of the lesson's use cases does this audit log design fail?","options":["Stopping an employee from approving their own high-value payment","Tuning the fraud rules so a legitimate purchase isn't flagged again","Encrypting card numbers so a stolen backup is unreadable","Keeping an audit log that can't be quietly edited"],"correct":3,"explanation":"ops_admin can UPDATE and DELETE rows and nothing chains them together, so records can be changed without trace; the lesson's third use case calls for a log that can't be quietly edited.","code":"CREATE TABLE audit_log (\n  id         BIGINT PRIMARY KEY,\n  actor      VARCHAR(50),\n  action     VARCHAR(200),\n  created_at TIMESTAMP\n);\nGRANT SELECT, INSERT, UPDATE, DELETE ON audit_log TO ops_admin;"},
    {"section":"Why should you know this?","question":"The lesson names insiders as well as outside attackers. Which control is aimed most directly at the insider risk?","options":["Rate limiting on public login and payment APIs","Maker-checker approval of high-value payments","Input validation on every incoming API request","Encryption of data while it travels over networks"],"correct":1,"explanation":"Insiders already have legitimate access, so controls that stop one employee acting alone, such as maker-checker, target them; the other options mainly defend against outside traffic."},
    {"section":"Why should you know this?","question":"Which pairing of a lesson use case with its control is correct?","options":["Own-payment approval: hash chaining; flagged purchase: MFA","Own-payment approval: rule tuning; quiet log edits: maker-checker","Own-payment approval: maker-checker; flagged purchase: rule tuning","Flagged purchase: maker-checker; quiet log edits: rule tuning"],"correct":2,"explanation":"The lesson pairs self-approval with maker-checker, the false alarm with tuning the rules, and editable logs with a tamper-evident audit design."},
    {"section":"Identity and access","question":"Which user's access does not follow role-based access?","options":["amara, because a teller can view accounts without approval","ben, because he holds a permission granted to him personally","chen, because an approver should not be able to view accounts","none of them, because every user is linked to at least one role"],"correct":1,"explanation":"Role-based access grants permissions by role, not person by person; ben's extra approve_payment is a personal grant outside any role.","code":"roles:\n  teller:   [view_account, post_deposit]\n  approver: [view_account, approve_payment]\nusers:\n  amara: { roles: [teller] }\n  ben:   { roles: [teller], extra: [approve_payment] }\n  chen:  { roles: [approver] }"},
    {"section":"Identity and access","question":"The bank's policy requires MFA for staff logins. What does this log show?","options":["Authorization failed, because an approver opened the pending list","Encryption failed, because the token was issued over the login call","Rate limiting failed, because two requests came within a minute","MFA is missing, because a password alone was enough to sign in"],"correct":3,"explanation":"MFA requires two or more kinds of proof; the session was issued after only a password check, so the second factor was never asked for.","code":"09:14:02 POST /staff/login user=ben\n09:14:02   password check: OK\n09:14:02   session token issued (role=approver)\n09:14:05 GET  /payments/pending   -> 200\n09:14:31 POST /payments/881/approve -> 200"},
    {"section":"Identity and access","question":"Amara is a teller who may view accounts and post deposits only. Which control failed here?","options":["Authorization, since her role should not let her approve a payment","Authentication, since the token didn't prove who she was","MFA, since she should need a third factor for each request","Encryption, since the statement was returned over the API"],"correct":0,"explanation":"Authentication and MFA worked (the token proves she is amara); the failure is authorization, which decides what she may do, and a teller may not approve payments.","code":"token: valid   user=amara   role=teller   mfa=passed\nGET  /accounts/1042            -> 200 OK\nPOST /deposits                 -> 201 Created\nPOST /payments/77/approve      -> 200 OK\nGET  /accounts/1042/statement  -> 200 OK"},
    {"section":"Identity and access","question":"Which gap does this configuration leave, according to the lesson's controls?","options":["Data in transit is unprotected, because the API runs without TLS","Data at rest is exposed, because backups use the same key","Authentication is missing, because MFA replaces the password","Role-based access is missing, because the database is encrypted"],"correct":0,"explanation":"The lesson says encryption should protect data in transit and at rest; storage is encrypted but the API serves plain HTTP with TLS off, so data in transit is not.","code":"database:\n  encryption_at_rest: true\n  backups_encrypted:  true\napi:\n  listen: http://0.0.0.0:8080\n  tls:    false\nauth:\n  mfa_required: true"},
    {"section":"Identity and access","question":"Which pair correctly matches each question to the control that answers it?","options":["\"What may they do?\" authentication; \"Who are they?\" authorization","\"Who are they?\" encryption; \"What may they do?\" authentication","\"Who are they?\" role-based access; \"What may they do?\" MFA","\"Who are they?\" authentication; \"What may they do?\" authorization"],"correct":3,"explanation":"Authentication proves who a user or system is; authorization decides what they may do."},
    {"section":"Identity and access","question":"A bank with 300 tellers must give all of them a new permission. Why does role-based access help?","options":["Each teller is updated one by one, so nobody is missed","The permission is copied into each teller's password","The permission is added once to the teller role, not per person","The permission is granted automatically by passing MFA"],"correct":2,"explanation":"Role-based access grants permissions by role, not person by person, so one change to the teller role reaches every teller."},
    {"section":"Segregation of duties and maker-checker","question":"What is wrong with this role assignment?","options":["chen can both create and approve, so one person could run the process","ben and dee share a role, which breaks role-based access","ana cannot approve anything, so payments will pile up","dee has no maker role, so she can't act as a checker"],"correct":0,"explanation":"Segregation of duties means no one person controls a whole sensitive process; giving chen both roles lets one person create and approve the same payment.","code":"roles:\n  payment_maker:   [create_payment]\n  payment_checker: [approve_payment]\nusers:\n  ana:  [payment_maker]\n  ben:  [payment_checker]\n  chen: [payment_maker, payment_checker]\n  dee:  [payment_checker]"},
    {"section":"Segregation of duties and maker-checker","question":"Which payment breaks maker-checker?","options":["P-01","P-02","P-03","P-04"],"correct":2,"explanation":"P-03 was created and approved by dee; P-04 is pending with no approval yet, which is the correct state until a different person approves it.","code":"id    amount     created_by  approved_by  status\nP-01  12,000.00  ana         ben          RELEASED\nP-02   9,500.00  ben         dee          RELEASED\nP-03  48,000.00  dee         dee          RELEASED\nP-04   3,200.00  chen        (none)       PENDING\nP-05  15,000.00  ana         chen         RELEASED"},
    {"section":"Segregation of duties and maker-checker","question":"Chen has both maker and checker roles. What happens when he approves his own payment with this code?","options":["It returns \"APPROVED\", because nothing compares the approver with the creator","It throws \"not a checker\", because he also holds the maker role","It throws \"not pending\", because a maker's payment starts approved","It returns \"PENDING\", because the status change is ignored for makers"],"correct":0,"explanation":"The code only checks the role and the status; maker-checker also needs a check that the approver is not the person who created the payment.","code":"function approve(payment, user) {\n  if (!user.roles.includes(\"checker\")) throw new Error(\"not a checker\");\n  if (payment.status !== \"PENDING\") throw new Error(\"not pending\");\n  payment.status = \"APPROVED\";\n  payment.approvedBy = user.id;\n  return payment.status;\n}"},
    {"section":"Segregation of duties and maker-checker","question":"A manager proposes letting senior staff create and approve their own payments \"to save time\". Which response matches the lesson?","options":["Fine for senior staff, because seniority replaces a second approver","Fine if they use MFA, because MFA proves the approval is genuine","Fine for small payments only, because maker-checker is about errors","Reject it, because no one person should control a whole sensitive process"],"correct":3,"explanation":"Segregation of duties means no one person controls a whole sensitive process, whatever their seniority; MFA proves identity but doesn't add a second person."},
    {"section":"Segregation of duties and maker-checker","question":"What does this supplier payment process show?","options":["Proper segregation, because Ben reviews the payments later","Proper maker-checker, because the steps happen in order","A false negative, because the payment was not scored","No segregation of duties, because Ana controls the whole process"],"correct":3,"explanation":"Ana sets up the payee, enters the invoice and approves the release herself; a later report review doesn't stop one person controlling the whole sensitive process.","code":"Step 1  Ana adds a new supplier and its bank account\nStep 2  Ana enters the supplier's invoice for 80,000\nStep 3  Ana approves the payment for release\nStep 4  The payment is released to the supplier's account\nStep 5  Ben reviews the monthly payments report"},
    {"section":"Segregation of duties and maker-checker","question":"Besides making fraud harder, what does the lesson say maker-checker catches?","options":["Duplicate requests sent by retrying clients","Brute-force logins against the approval screen","Errors made by the person creating the transaction","Data read by attackers while it is in transit"],"correct":2,"explanation":"Maker-checker catches errors and makes fraud harder, because a second person reviews what the first person created."},
    {"section":"Keys, HSMs and tokenization","question":"What does this configuration get wrong, according to the lesson?","options":["The PIN key should move from the HSM into app.yaml","Card numbers should be stored in full instead of tokens","The card key sits in a config file and is never rotated","The HSM should store the card numbers instead of keys"],"correct":2,"explanation":"Keys belong in an HSM and key management includes rotating them; the card data key is in plain config and set to never rotate, while the PIN key and tokenized card numbers are already right.","code":"# app.yaml\ncard_data_key:      \"3F9A0C77E1B24D58A6C0B21C\"\ncard_key_created:   2019-03-01\ncard_key_rotation:  never\npin_key_location:   hsm://slot/2\ncard_numbers:       stored_tokenized"},
    {"section":"Keys, HSMs and tokenization","question":"An attacker copies this merchant table. Which statement is right?","options":["All four card numbers are exposed, since tokens are card numbers","No card numbers are exposed, since every row was tokenized","Only the amounts are exposed, since the table has no card column","Only Ben's card number is exposed, since his row wasn't tokenized"],"correct":3,"explanation":"Tokenization replaces card numbers with tokens; three rows hold tokens, but row 1002 stores Ben's real card number.","code":"id    customer  card                 amount\n1001  Ana       tok_7Hq2Lm9xR4       45.00\n1002  Ben       4539 1488 0343 6467  12.50\n1003  Chen      tok_Px81Vb3kT0       80.00\n1004  Dee       tok_Qz55Wn2cY8       19.99"},
    {"section":"Keys, HSMs and tokenization","question":"Policy: rotate active keys at least every 3 years. Today is 2026-12-12. Which key is overdue?","options":["K1, because it is the oldest card data key","K2, because it is the active card data key","K3, because it has been active for over 8 years","K4, because it isn't active yet"],"correct":2,"explanation":"K3 is active and dates from 2018, far past three years; K1 is already retired, K2 is about 2.5 years old and K4 isn't in use yet.","code":"key_id  purpose    created     status\nK1      card data  2021-01-10  retired\nK2      card data  2024-06-01  active\nK3      PIN        2018-02-14  active\nK4      card data  2026-11-20  pending"},
    {"section":"Keys, HSMs and tokenization","question":"An attacker gains control of the app server that sends PIN checks to an HSM. Why is the PIN key still hard to steal?","options":["The key is stored and used inside tamper-resistant hardware","The app server deletes the key after every PIN check","The key is tokenized, so it's only a token on the server","The key is rotated every time a customer enters a PIN"],"correct":0,"explanation":"An HSM is tamper-resistant hardware that stores and uses the keys itself, so the app asks the HSM to do the work instead of holding the key."},
    {"section":"Keys, HSMs and tokenization","question":"Which activity is NOT part of key management as the lesson describes it?","options":["Creating new keys safely","Rotating keys on a schedule","Retiring old keys safely","Sharing keys with teams by email"],"correct":3,"explanation":"Key management covers creating, rotating and retiring keys safely; sending keys around by email is the opposite of safe handling."},
    {"section":"Fraud detection","question":"What score and decision does this transaction get?","options":["75, so the payment is challenged","115, so the payment is blocked","50, so the payment is challenged","75, so the payment is blocked"],"correct":0,"explanation":"R1 (30) + R3 (20) + R4 (25) = 75, which falls in the 50-79 challenge band; R2 doesn't fire because the payee was added 3 days ago.","code":"R1  amount > 1,000                  +30\nR2  payee added less than 24h ago   +40\nR3  login from a new device         +20\nR4  country differs from home       +25\nBlock if score >= 80; challenge if 50-79; else allow\n\nTxn: amount 1,500; payee added 3 days ago; new device; abroad"},
    {"section":"Fraud detection","question":"Using the same rules, what does this transaction score?","options":["90, so the payment is blocked","60, so the payment is challenged","60, so the payment is allowed","40, so the payment is allowed"],"correct":1,"explanation":"R1 needs more than 1,000, so exactly 1,000 doesn't fire; R2 (40) + R3 (20) = 60, which is in the challenge band.","code":"R1  amount > 1,000                  +30\nR2  payee added less than 24h ago   +40\nR3  login from a new device         +20\nR4  country differs from home       +25\nBlock if score >= 80; challenge if 50-79; else allow\n\nTxn: amount 1,000; payee added 2h ago; new device; home country"},
    {"section":"Fraud detection","question":"How many false positives and false negatives does this week show?","options":["12 false positives and 5 false negatives","5 false positives and 88 false negatives","88 false positives and 5 false negatives","88 false positives and 12 false negatives"],"correct":2,"explanation":"False positives are legitimate transactions wrongly flagged (88); false negatives are fraud that wasn't caught (5).","code":"Week 14 fraud results\nflagged, confirmed fraud           12\nflagged, customer was genuine      88\nnot flagged, later found fraud      5\nnot flagged, genuine           41,200"},
    {"section":"Fraud detection","question":"The team moved rule R2's threshold from 500 to 2,000. What changed?","options":["False positives fell from 280 to 25; false negatives rose from 1 to 6","False positives rose from 25 to 280; false negatives fell from 6 to 1","False positives fell from 300 to 40; false negatives stayed the same","False positives fell from 280 to 25; false negatives fell from 6 to 1"],"correct":0,"explanation":"Genuine flags are flagged minus fraud: 300-20 = 280 before and 40-15 = 25 after; missed fraud rose from 1 to 6, the usual trade-off when a rule is loosened.","code":"R2: flag transfers over a threshold to a new payee\nSame 30 days of transactions replayed against both versions\n\n                     flagged  fraud in flagged  fraud missed\nR2 v1 (> 500)          300            20              1\nR2 v2 (> 2,000)         40            15              6"},
    {"section":"Fraud detection","question":"What went wrong in this transaction's processing?","options":["The score came too late, since it was computed after completion","The score was too low, since 91 is under the block threshold","The real-time score was ignored, since 91 should have blocked it","Nothing, since the nightly scan caught it before settlement"],"correct":2,"explanation":"A real-time score is calculated during the transaction so risky ones can be blocked or challenged; T88 scored 91 against an 80 threshold yet was allowed, so the score was never acted on.","code":"10:02:11.120  txn T88 received  amount=4,800\n10:02:11.180  risk score = 91   (block threshold 80)\n10:02:11.190  decision = ALLOW\n10:02:12.400  txn T88 completed\n10:45:00.000  nightly fraud scan: T88 flagged as fraud"},
    {"section":"Fraud detection","question":"A new fraud pattern appears that nobody has written a rule for yet. Which detection approach could still catch it?","options":["Rule-based detection, because rules are updated automatically","Machine-learning detection, scoring on patterns learned from history","Rule-based detection, because rules flag every new payee","Neither, since only false negatives can reveal a new pattern"],"correct":1,"explanation":"Rule-based detection only fires on the explicit rules someone wrote; machine-learning models score transactions on patterns learned from history, so they can spot what no rule names."},
    {"section":"Fraud detection","question":"Which statement about fraud detection is false?","options":["False positives annoy customers whose genuine payments are flagged","False negatives cost money, because the fraud gets through","False positives cost nothing, so rules should flag generously","Real-time scoring lets a risky payment be blocked or challenged"],"correct":2,"explanation":"The lesson says false positives annoy customers, so flagging too generously has a real cost; the other three statements come straight from the lesson."},
    {"section":"Audit and API security","question":"An auditor recomputes record 3's hash and gets 52aa. What does that show?","options":["Record 3 was changed after it was written, so the chain breaks there","Record 4 was tampered with, because its prev_hash is e4b8","Records 1 and 2 were changed, because they come before record 3","Nothing, because hash values always differ when recomputed"],"correct":0,"explanation":"With hash chaining each record's hash covers its content; a recomputed hash that doesn't match the stored e4b8 shows record 3 was altered, which is what makes the log tamper-evident.","code":"no record                           prev_hash  hash\n1  ana approved P-01                0000       a91f\n2  ben released P-01                a91f       7c03\n3  ana changed limit 5,000->50,000  7c03       e4b8\n4  chen approved P-07               e4b8       19d2"},
    {"section":"Audit and API security","question":"Which gaps does this API definition leave, compared with the lesson?","options":["Authentication is missing, and so is input validation","Authorization isn't checked per request, and there's no rate limit","Input validation is missing, and authorization is too strict","Rate limiting is missing, and authentication is checked too often"],"correct":1,"explanation":"The lesson asks for strong authentication, authorization on every request, input validation and rate limiting; here authorization is only checked at login and rate limiting is off.","code":"POST /v1/transfers\n  authentication: bearer token required\n  authorization:  checked once at login\n  validation:     amount > 0, currency in [USD, JMD]\n  rate_limit:     none"},
    {"section":"Audit and API security","question":"Which API control is missing, based on this log?","options":["Authentication, because the token should have been refused","Rate limiting, because the request was accepted at once","Authorization, because the user doesn't own ACC-1001","Input validation, because a negative amount was accepted"],"correct":3,"explanation":"The user was authenticated and authorized, but a negative amount went through and raised their balance; input validation should reject it.","code":"POST /v1/transfers\n  from=ACC-1001 to=ACC-2002 amount=-500.00 currency=USD\n  auth: token valid, user may transfer from ACC-1001\n-> 201 Created\nACC-1001 balance: 1,200.00 -> 1,700.00"},
    {"section":"Audit and API security","question":"Which control would have slowed this most?","options":["Rate limiting on the login API","Input validation on the transfer body","Tokenization of the account numbers","Hash chaining of the audit records"],"correct":0,"explanation":"Thousands of failed logins from one source in a minute is a brute-force attempt; rate limiting caps how many requests a client can make.","code":"12:07:00-12:07:59  POST /v1/login user=ben  -> 401\n                   (4,102 attempts, all from 203.0.113.50)\n12:07:59           POST /v1/login user=ben  -> 200\n12:08:04           POST /v1/transfers       -> 201\n12:08:05           ACC-ben balance 9,400.00 -> 0.00"},
    {"section":"Audit and API security","question":"An admin bypasses the app and edits a row in an append-only audit table directly. What lets the bank detect it?","options":["Hash chaining, because the edited record no longer matches the chain","MFA, because the admin needed two kinds of proof","Rate limiting, because the admin sent an unusual request","Role-based access, because admins have a role"],"correct":0,"explanation":"Tamper-evident records, such as append-only logs with hash chaining, make it possible to detect if a record was changed, even by someone who had access."},
    {"section":"Audit and API security","question":"Which is NOT one of the lesson's requirements for financial APIs?","options":["Authorization on every request","Input validation","Rate limiting","Public access without tokens"],"correct":3,"explanation":"Financial APIs need strong authentication, authorization on every request, input validation and rate limiting; open access without tokens drops authentication altogether."},
    {"section":"Practical: an auditable fraud workflow","question":"Which step in this case breaks the practical's design?","options":["Step 1, because a held payment shouldn't go to a queue","Step 3, because analysts mustn't record their findings","Step 5, because the release is approved by its own requester","Step 6, because the audit trail shouldn't name the analyst"],"correct":2,"explanation":"The practical uses maker-checker for releasing held payments, so a different person must approve the release ana requested.","code":"1  T91 scored 82 by rules -> held, sent to fraud-review queue\n2  analyst ana opens T91 from the queue\n3  ana marks T91 \"customer confirmed genuine\"\n4  ana requests release of T91\n5  ana approves the release of T91\n6  audit: each step recorded with actor and time"},
    {"section":"Practical: an auditable fraud workflow","question":"What is missing from this audit trail, according to the practical?","options":["The time of each decision, so the order can be rebuilt","The transaction each decision applies to","The reason for each decision, since none is given","Who made each decision, since no actor is recorded"],"correct":3,"explanation":"The practical's audit trail records every decision and who made it; these entries carry time, transaction and reason but no actor.","code":"2026-12-01 09:14:07  T91  decision=HOLD     reason=score 82\n2026-12-01 09:31:40  T91  decision=REVIEW   reason=queue\n2026-12-01 09:40:12  T91  decision=RELEASE  reason=genuine\n2026-12-01 09:40:13  T91  status=COMPLETED\n2026-12-01 09:55:02  T92  decision=HOLD     reason=score 88"},
    {"section":"Practical: an auditable fraud workflow","question":"Which order matches the practical's workflow?","options":["b, c, e, a, with d at the end","b, e, c, a, with d at every step","e, b, c, a, with d at the end","b, e, a, c, with d at every step"],"correct":1,"explanation":"Rules and scores flag it, it waits in the queue, an analyst reviews it, a checker approves any release, and the audit trail records every decision along the way.","code":"a  A checker who did not create the release request approves it\nb  Rules and scores flag the transaction\nc  An analyst reviews the case from the queue\nd  The audit trail records each decision and who made it\ne  The flagged transaction waits in the analyst queue"},
    {"section":"Practical: an auditable fraud workflow","question":"Which change brings this queue configuration in line with the practical?","options":["Remove the supervisor from the view list","Set self_approval so a requester can't approve","Let analysts approve releases with no request","Turn off the audit for approved releases"],"correct":1,"explanation":"Releasing a held payment needs maker-checker, so whoever requests the release must not be able to approve it; self_approval: allowed breaks that.","code":"fraud_review_queue:\n  view:            [analyst, supervisor]\n  request_release: [analyst]\n  approve_release: [analyst, supervisor]\n  self_approval:   allowed\n  audit:           every decision, with actor"},
    {"section":"Practical: an auditable fraud workflow","question":"Transactions scoring 60 or more go to the review queue. How many of these are queued?","options":["2, T3 and T5","3, T2, T3 and T5","4, T1, T2, T3 and T5","1, T3 only"],"correct":1,"explanation":"\"60 or more\" includes 60 itself, so T2, T3 and T5 are queued; T1 at 59 is just below the line.","code":"T1  score 59\nT2  score 60\nT3  score 85\nT4  score 12\nT5  score 61\nT6  score 6"},
  ] as SeedQuestion[]).map(retireAt([2,4,5,10,14,17,25,33,34,36,37,39,41,47,49])),
};
