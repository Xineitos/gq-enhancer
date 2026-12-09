import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "transaction-processing-fundamentals",
  "idPrefix": "fin.processing",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "A card purchase is approved but the merchant hasn't been paid. Why?",
      "options": [
        "The card network lost the money",
        "Approval means no payment is due",
        "The bank forgot",
        "Authorization comes before clearing and settlement"
      ],
      "correct": 3,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "A transfer is stuck in 'pending'. What helps you investigate?",
      "options": [
        "Changing its amount",
        "Deleting it",
        "Restarting the app",
        "Knowing which processing stages it must pass through"
      ],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "The transaction lifecycle",
      "question": "What is the first stage of the transaction lifecycle?",
      "options": [
        "Initiation",
        "Settlement",
        "Reconciliation",
        "Routing"
      ],
      "correct": 0,
      "explanation": "Stage 1."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage verifies the identity of whoever initiated the transaction?",
      "options": [
        "Settlement",
        "Routing",
        "Authentication",
        "Clearing"
      ],
      "correct": 2,
      "explanation": "Stage 2."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage checks account, currency, amount and format?",
      "options": [
        "Validation",
        "Settlement",
        "Notification",
        "Clearing"
      ],
      "correct": 0,
      "explanation": "Stage 3."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage applies fraud, sanctions and limit controls?",
      "options": [
        "Routing",
        "Settlement",
        "Risk and compliance",
        "Notification"
      ],
      "correct": 2,
      "explanation": "Stage 4."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage permits the transaction and reserves funds where applicable?",
      "options": [
        "Routing",
        "Authorization",
        "Clearing",
        "Reconciliation"
      ],
      "correct": 1,
      "explanation": "Stage 5."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage identifies the destination or payment rail?",
      "options": [
        "Validation",
        "Authentication",
        "Routing",
        "Settlement"
      ],
      "correct": 2,
      "explanation": "Stage 6."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage processes the instruction and records entries?",
      "options": [
        "Routing",
        "Authentication",
        "Notification",
        "Execution and posting"
      ],
      "correct": 3,
      "explanation": "Stage 7."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage exchanges details and calculates obligations?",
      "options": [
        "Settlement",
        "Clearing",
        "Posting",
        "Validation"
      ],
      "correct": 1,
      "explanation": "Stage 8."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage discharges obligations between institutions?",
      "options": [
        "Clearing",
        "Routing",
        "Validation",
        "Settlement"
      ],
      "correct": 3,
      "explanation": "Stage 9."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage matches records and investigates discrepancies?",
      "options": [
        "Authorization",
        "Routing",
        "Reconciliation",
        "Initiation"
      ],
      "correct": 2,
      "explanation": "Stage 10."
    },
    {
      "section": "The transaction lifecycle",
      "question": "What is the final stage of the lifecycle?",
      "options": [
        "Initiation",
        "Validation",
        "Notification and reporting",
        "Routing"
      ],
      "correct": 2,
      "explanation": "Stage 11."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Do all payment rails go through every stage in the same order?",
      "options": [
        "Yes, always identical",
        "Only card payments do",
        "Only wires do",
        "No, stages vary by rail and may be asynchronous or combined"
      ],
      "correct": 3,
      "explanation": "Course note."
    },
    {
      "section": "The transaction lifecycle",
      "question": "How many stages does the course's transaction lifecycle list?",
      "options": [
        "Three",
        "Five",
        "Twenty",
        "Eleven"
      ],
      "correct": 3,
      "explanation": "Eleven stages."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which comes first: clearing or settlement?",
      "options": [
        "Settlement",
        "They're the same step",
        "Clearing",
        "Neither happens"
      ],
      "correct": 2,
      "explanation": "Order."
    },
    {
      "section": "Authentication versus authorization",
      "question": "What does authentication check?",
      "options": [
        "Who is making the request",
        "Whether funds are available",
        "Which rail to use",
        "The exchange rate"
      ],
      "correct": 0,
      "explanation": "Authentication."
    },
    {
      "section": "Authentication versus authorization",
      "question": "What does authorization decide?",
      "options": [
        "Whether this transaction is allowed",
        "Who the customer is",
        "The customer's address",
        "The bank's logo"
      ],
      "correct": 0,
      "explanation": "Authorization."
    },
    {
      "section": "Authentication versus authorization",
      "question": "A customer logs in correctly but their payment is declined for insufficient funds. Which step failed?",
      "options": [
        "Authorization",
        "Authentication",
        "Routing",
        "Clearing"
      ],
      "correct": 0,
      "explanation": "Authorized vs authenticated."
    },
    {
      "section": "Authentication versus authorization",
      "question": "Which is an example of authentication?",
      "options": [
        "Checking the daily limit",
        "Calculating interchange",
        "Settling with the central bank",
        "Entering a one-time code"
      ],
      "correct": 3,
      "explanation": "Authentication."
    },
    {
      "section": "Authentication versus authorization",
      "question": "Can a customer be fully authenticated and still have a transaction declined?",
      "options": [
        "No, never",
        "Only on weekends",
        "Only for loans",
        "Yes"
      ],
      "correct": 3,
      "explanation": "Different checks."
    },
    {
      "section": "Limits, screening and holds",
      "question": "Which limits might a transaction be checked against?",
      "options": [
        "Only yearly",
        "Only by branch colour",
        "None",
        "Per transaction, daily or by channel"
      ],
      "correct": 3,
      "explanation": "Limits."
    },
    {
      "section": "Limits, screening and holds",
      "question": "What does a hold do?",
      "options": [
        "Posts the transaction immediately",
        "Deletes the transaction",
        "Reserves funds so the available balance drops before anything is posted",
        "Increases the ledger balance"
      ],
      "correct": 2,
      "explanation": "Hold."
    },
    {
      "section": "Limits, screening and holds",
      "question": "When is a hold released?",
      "options": [
        "When the transaction posts, or is cancelled or expires",
        "Never",
        "Only at year end",
        "When the customer logs in"
      ],
      "correct": 0,
      "explanation": "Release."
    },
    {
      "section": "Limits, screening and holds",
      "question": "A hold reduces which balance?",
      "options": [
        "The ledger balance",
        "The credit limit",
        "The available balance",
        "Equity"
      ],
      "correct": 2,
      "explanation": "Available."
    },
    {
      "section": "Limits, screening and holds",
      "question": "When does fraud and compliance screening happen?",
      "options": [
        "After settlement only",
        "Never",
        "At month end only",
        "Before money moves"
      ],
      "correct": 3,
      "explanation": "Screening."
    },
    {
      "section": "Posting, clearing and settlement",
      "question": "What does posting do?",
      "options": [
        "Moves money between banks",
        "Authenticates the user",
        "Routes the payment",
        "Records the financial entries in the ledger"
      ],
      "correct": 3,
      "explanation": "Posting."
    },
    {
      "section": "Posting, clearing and settlement",
      "question": "What is clearing?",
      "options": [
        "Recording entries in the ledger",
        "Exchanging transaction details between institutions and calculating who owes whom",
        "Verifying identity",
        "Sending a receipt"
      ],
      "correct": 1,
      "explanation": "Clearing."
    },
    {
      "section": "Posting, clearing and settlement",
      "question": "What is settlement?",
      "options": [
        "The actual discharge of obligations, when funds move between institutions",
        "Checking the PIN",
        "Placing a hold",
        "Calculating interest"
      ],
      "correct": 0,
      "explanation": "Settlement."
    },
    {
      "section": "Posting, clearing and settlement",
      "question": "Does authorization mean the merchant has received funds?",
      "options": [
        "Yes, always",
        "No, settlement often happens later",
        "Only for debit cards",
        "Only online"
      ],
      "correct": 1,
      "explanation": "Course point."
    },
    {
      "section": "Posting, clearing and settlement",
      "question": "Which step actually moves money between banks?",
      "options": [
        "Settlement",
        "Clearing",
        "Authentication",
        "Validation"
      ],
      "correct": 0,
      "explanation": "Settlement."
    },
    {
      "section": "Completion, failure, decline and pending",
      "question": "A transaction whose authorization was refused is what?",
      "options": [
        "Declined",
        "Failed",
        "Completed",
        "Pending"
      ],
      "correct": 0,
      "explanation": "Declined."
    },
    {
      "section": "Completion, failure, decline and pending",
      "question": "A transaction whose processing couldn't finish is what?",
      "options": [
        "Declined",
        "Completed",
        "Settled",
        "Failed"
      ],
      "correct": 3,
      "explanation": "Failed."
    },
    {
      "section": "Completion, failure, decline and pending",
      "question": "A transaction waiting for processing or confirmation is what?",
      "options": [
        "Declined",
        "Failed",
        "Reversed",
        "Pending"
      ],
      "correct": 3,
      "explanation": "Pending."
    },
    {
      "section": "Completion, failure, decline and pending",
      "question": "When is a transaction completed?",
      "options": [
        "When it's initiated",
        "When it's declined",
        "When all required stages are done",
        "When it's pending"
      ],
      "correct": 2,
      "explanation": "Completed."
    },
    {
      "section": "Completion, failure, decline and pending",
      "question": "Why must statuses be accurate?",
      "options": [
        "For decoration",
        "They don't matter",
        "So a pending payment isn't shown as failed or completed to customers and support",
        "To slow processing"
      ],
      "correct": 2,
      "explanation": "Accuracy."
    },
    {
      "section": "Completion, failure, decline and pending",
      "question": "Declined vs failed: which is a refusal at authorization?",
      "options": [
        "Failed",
        "Both",
        "Declined",
        "Neither"
      ],
      "correct": 2,
      "explanation": "Distinction."
    },
    {
      "section": "Example: a $100 card payment",
      "question": "In the card example, who does the merchant send the authorization request to?",
      "options": [
        "The issuer directly",
        "Its acquirer",
        "The customer",
        "The central bank"
      ],
      "correct": 1,
      "explanation": "Acquirer."
    },
    {
      "section": "Example: a $100 card payment",
      "question": "Who routes the authorization request to the issuer?",
      "options": [
        "The merchant",
        "The customer",
        "The acquirer's ATM",
        "The card network"
      ],
      "correct": 3,
      "explanation": "Network."
    },
    {
      "section": "Example: a $100 card payment",
      "question": "Who approves or declines the card payment?",
      "options": [
        "The merchant",
        "The issuer (the customer's bank)",
        "The acquirer",
        "The card network"
      ],
      "correct": 1,
      "explanation": "Issuer."
    },
    {
      "section": "Example: a $100 card payment",
      "question": "What happens after the customer gets a receipt?",
      "options": [
        "Capture, clearing and settlement follow as applicable",
        "Nothing else",
        "The card is cancelled",
        "The issuer pays the customer"
      ],
      "correct": 0,
      "explanation": "After auth."
    },
    {
      "section": "Example: a $100 card payment",
      "question": "Order the authorization path: issuer, merchant, network, acquirer.",
      "options": [
        "Issuer, network, acquirer, merchant",
        "Network, merchant, issuer, acquirer",
        "Acquirer, issuer, merchant, network",
        "Merchant, acquirer, network, issuer"
      ],
      "correct": 3,
      "explanation": "Path."
    },
    {
      "section": "Practical: trace two transactions",
      "question": "Which two transactions do you trace in the practical?",
      "options": [
        "A mortgage and a fixed deposit",
        "A debit card purchase and a bank transfer",
        "Two balance inquiries",
        "Two refunds"
      ],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Practical: trace two transactions",
      "question": "For each stage in the practical, what do you record?",
      "options": [
        "Only the time",
        "Only the amount",
        "Which system does the work, what's checked, and the effect on ledger and available balances",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "Limits, screening and holds",
      "question": "A $300 card authorization places a hold. The ledger balance is $1,000. What happens to the ledger balance at authorization?",
      "options": [
        "It drops to $700",
        "It rises to $1,300",
        "It becomes $0",
        "It stays at $1,000"
      ],
      "correct": 3,
      "explanation": "Hold affects available only."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage would block a payment to a sanctioned person?",
      "options": [
        "Risk and compliance",
        "Routing",
        "Notification",
        "Clearing"
      ],
      "correct": 0,
      "explanation": "Sanctions."
    },
    {
      "section": "The transaction lifecycle",
      "question": "Which stage notices that the account number has the wrong format?",
      "options": [
        "Settlement",
        "Reconciliation",
        "Validation",
        "Notification"
      ],
      "correct": 2,
      "explanation": "Validation."
    },
    {
      "section": "Limits, screening and holds",
      "question": "A customer tries to send $6,000 with a $5,000 daily limit. What should happen?",
      "options": [
        "The transaction is declined or held for review",
        "It goes through",
        "The limit doubles",
        "The account closes"
      ],
      "correct": 0,
      "explanation": "Limits."
    },
    {
      "section": "Why should you know this?",
      "question": "Where do bugs and failures in transaction processing tend to happen?",
      "options": [
        "Only in the app's colours",
        "Only at the ATM",
        "Nowhere",
        "Between the many steps behind a payment"
      ],
      "correct": 3,
      "explanation": "Lesson intro."
    },
    {
      "section": "Posting, clearing and settlement",
      "question": "Clearing vs posting: which happens between institutions?",
      "options": [
        "Posting",
        "Both equally",
        "Neither",
        "Clearing"
      ],
      "correct": 3,
      "explanation": "Between banks."
    }
  ]
};
