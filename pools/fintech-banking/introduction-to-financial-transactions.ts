import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "introduction-to-financial-transactions",
  "idPrefix": "fin.txn",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "Why do you need a shared vocabulary for transactions?",
      "options": ["Transactions are rare in most products", "Only accountants work with transactions", "Every banking feature creates or reports on them", "It only helps the marketing team"],
      "correct": 2,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "Should a balance inquiry create a ledger entry?",
      "options": [
        "Yes, always",
        "Only on weekends",
        "No, it's non-monetary",
        "Only for loans"
      ],
      "correct": 2,
      "explanation": "Use case 1."
    },
    {
      "section": "Monetary and non-monetary transactions",
      "question": "What is a monetary transaction?",
      "options": [
        "One that changes a balance",
        "One that changes an address",
        "One that changes a PIN",
        "One that shows a balance"
      ],
      "correct": 0,
      "explanation": "Monetary."
    },
    {
      "section": "Monetary and non-monetary transactions",
      "question": "Which is a non-monetary transaction?",
      "options": [
        "A cash withdrawal",
        "A card purchase",
        "A PIN change",
        "A loan repayment"
      ],
      "correct": 2,
      "explanation": "Non-monetary."
    },
    {
      "section": "Monetary and non-monetary transactions",
      "question": "Which is a monetary transaction?",
      "options": [
        "A deposit",
        "A balance inquiry",
        "An address change",
        "A PIN change"
      ],
      "correct": 0,
      "explanation": "Monetary."
    },
    {
      "section": "Monetary and non-monetary transactions",
      "question": "From the account holder's view, what does a debit do?",
      "options": [
        "Increases their balance",
        "Reduces their balance",
        "Changes their address",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Debit."
    },
    {
      "section": "Monetary and non-monetary transactions",
      "question": "From the account holder's view, what does a credit do?",
      "options": [
        "Reduces their balance",
        "Closes the account",
        "Nothing",
        "Increases their balance"
      ],
      "correct": 3,
      "explanation": "Credit."
    },
    {
      "section": "Ways to classify transactions",
      "question": "Both accounts are at the same bank. Which classification?",
      "options": [
        "Off-us",
        "Cross-border",
        "On-us",
        "Pull"
      ],
      "correct": 2,
      "explanation": "Institution."
    },
    {
      "section": "Ways to classify transactions",
      "question": "The two accounts are at different banks. Which classification?",
      "options": [
        "On-us",
        "Non-monetary",
        "Off-us",
        "Batch"
      ],
      "correct": 2,
      "explanation": "Institution."
    },
    {
      "section": "Ways to classify transactions",
      "question": "The payer initiates the payment. Which initiation type?",
      "options": [
        "Pull",
        "Batch",
        "Push",
        "Offline"
      ],
      "correct": 2,
      "explanation": "Push."
    },
    {
      "section": "Ways to classify transactions",
      "question": "The payee collects with the payer's authority. Which initiation type?",
      "options": [
        "Push",
        "On-us",
        "Pull",
        "Gross"
      ],
      "correct": 2,
      "explanation": "Pull."
    },
    {
      "section": "Ways to classify transactions",
      "question": "Payments collected and processed together at set times are processed how?",
      "options": [
        "In real time",
        "Offline only",
        "Gross only",
        "In batch"
      ],
      "correct": 3,
      "explanation": "Batch."
    },
    {
      "section": "Ways to classify transactions",
      "question": "Which classification describes ATM, POS, mobile, web, branch or API?",
      "options": [
        "Channel",
        "Geography",
        "Settlement",
        "Currency"
      ],
      "correct": 0,
      "explanation": "Channel."
    },
    {
      "section": "Ways to classify transactions",
      "question": "Domestic vs cross-border describes which dimension?",
      "options": [
        "Direction",
        "Channel",
        "Frequency",
        "Geography"
      ],
      "correct": 3,
      "explanation": "Geography."
    },
    {
      "section": "Ways to classify transactions",
      "question": "One-time, recurring or scheduled describes which dimension?",
      "options": [
        "Frequency",
        "Settlement",
        "Currency",
        "Direction"
      ],
      "correct": 0,
      "explanation": "Frequency."
    },
    {
      "section": "Ways to classify transactions",
      "question": "Gross vs net describes which dimension?",
      "options": [
        "Settlement",
        "Channel",
        "Initiation",
        "Currency"
      ],
      "correct": 0,
      "explanation": "Settlement."
    },
    {
      "section": "Ways to classify transactions",
      "question": "Single vs multi-currency describes which dimension?",
      "options": [
        "Currency",
        "Geography",
        "Direction",
        "Channel"
      ],
      "correct": 0,
      "explanation": "Currency."
    },
    {
      "section": "Ways to classify transactions",
      "question": "Online vs offline (where supported) describes which dimension?",
      "options": [
        "Channel",
        "Frequency",
        "Authorization",
        "Settlement"
      ],
      "correct": 2,
      "explanation": "Authorization."
    },
    {
      "section": "Ways to classify transactions",
      "question": "A card swipe at a supermarket terminal is which channel?",
      "options": [
        "ATM",
        "Branch",
        "POS",
        "API"
      ],
      "correct": 2,
      "explanation": "Point of sale."
    },
    {
      "section": "Common transaction types",
      "question": "Adding physical cash to an account is what?",
      "options": [
        "A cash withdrawal",
        "A direct debit",
        "A cash deposit",
        "A refund"
      ],
      "correct": 2,
      "explanation": "Cash deposit."
    },
    {
      "section": "Common transaction types",
      "question": "Moving funds within one bank is what?",
      "options": [
        "An interbank transfer",
        "A wire",
        "A chargeback",
        "An internal transfer"
      ],
      "correct": 3,
      "explanation": "Internal."
    },
    {
      "section": "Common transaction types",
      "question": "Moving funds between banks is what?",
      "options": [
        "An internal transfer",
        "An interbank transfer",
        "A balance inquiry",
        "Interest posting"
      ],
      "correct": 1,
      "explanation": "Interbank."
    },
    {
      "section": "Common transaction types",
      "question": "An ACH payment the sender initiates is what?",
      "options": [
        "An ACH credit",
        "An ACH debit",
        "A chargeback",
        "A standing order only"
      ],
      "correct": 0,
      "explanation": "ACH credit."
    },
    {
      "section": "Common transaction types",
      "question": "An authorized ACH collection is what?",
      "options": [
        "An ACH credit",
        "An ACH debit",
        "A wire",
        "A deposit"
      ],
      "correct": 1,
      "explanation": "ACH debit."
    },
    {
      "section": "Common transaction types",
      "question": "A scheduled instruction the customer set up to pay the same amount regularly is what?",
      "options": [
        "A standing order",
        "A direct debit",
        "A chargeback",
        "A reversal"
      ],
      "correct": 0,
      "explanation": "Standing order."
    },
    {
      "section": "Common transaction types",
      "question": "An authorized collection from an account by a company, such as a utility, is what?",
      "options": [
        "A standing order",
        "A wire",
        "A direct debit",
        "A refund"
      ],
      "correct": 2,
      "explanation": "Direct debit."
    },
    {
      "section": "Common transaction types",
      "question": "Paying a service provider such as an electricity company is what?",
      "options": [
        "A loan disbursement",
        "A bill payment",
        "Interest posting",
        "A chargeback"
      ],
      "correct": 1,
      "explanation": "Bill payment."
    },
    {
      "section": "Common transaction types",
      "question": "Standing order vs direct debit: who initiates each?",
      "options": ["Both are set up and initiated by the payee", "Standing order: payer; direct debit: payee collects", "Both are set up and initiated by the payer", "Neither — the bank initiates both of them"],
      "correct": 1,
      "explanation": "Initiation."
    },
    {
      "section": "More transaction types",
      "question": "Distributing salaries to employees is what?",
      "options": [
        "Payroll",
        "Loan disbursement",
        "Refund",
        "Fee assessment"
      ],
      "correct": 0,
      "explanation": "Payroll."
    },
    {
      "section": "More transaction types",
      "question": "Paying out approved loan funds is what?",
      "options": [
        "A loan repayment",
        "Interest posting",
        "A loan disbursement",
        "Payroll"
      ],
      "correct": 2,
      "explanation": "Disbursement."
    },
    {
      "section": "More transaction types",
      "question": "Paying principal, interest or fees on a loan is what?",
      "options": [
        "A loan disbursement",
        "A refund",
        "A chargeback",
        "A loan repayment"
      ],
      "correct": 3,
      "explanation": "Repayment."
    },
    {
      "section": "More transaction types",
      "question": "Converting one currency to another is what?",
      "options": [
        "A reversal",
        "A fee assessment",
        "Foreign exchange",
        "A balance inquiry"
      ],
      "correct": 2,
      "explanation": "FX."
    },
    {
      "section": "More transaction types",
      "question": "A dispute-related return under card network rules is what?",
      "options": [
        "A chargeback",
        "A refund",
        "A reversal",
        "A standing order"
      ],
      "correct": 0,
      "explanation": "Chargeback."
    },
    {
      "section": "More transaction types",
      "question": "Applying earned or charged interest is what?",
      "options": [
        "Interest posting",
        "Fee assessment",
        "Refund",
        "Payroll"
      ],
      "correct": 0,
      "explanation": "Interest posting."
    },
    {
      "section": "More transaction types",
      "question": "Applying a charge to an account is what?",
      "options": [
        "Interest posting",
        "A chargeback",
        "Fee assessment",
        "A deposit"
      ],
      "correct": 2,
      "explanation": "Fees."
    },
    {
      "section": "More transaction types",
      "question": "Retrieving a balance without moving funds is what?",
      "options": [
        "A withdrawal",
        "A transfer",
        "A balance inquiry",
        "A reversal"
      ],
      "correct": 2,
      "explanation": "Inquiry."
    },
    {
      "section": "Refunds versus reversals",
      "question": "Who usually initiates a refund?",
      "options": ["The card network", "The central bank", "The regulator", "The merchant"],
      "correct": 3,
      "explanation": "Refund."
    },
    {
      "section": "Refunds versus reversals",
      "question": "What does a reversal do?",
      "options": ["Creates a new loan for the customer", "Offsets an earlier transaction, often after an error", "Increases fees on the customer's account", "Closes the customer's account"],
      "correct": 1,
      "explanation": "Reversal."
    },
    {
      "section": "Refunds versus reversals",
      "question": "How is a refund usually recorded?",
      "options": ["As a new transaction linked to the original", "By deleting the original transaction", "By editing the original amount in place", "It isn't recorded in the ledger at all"],
      "correct": 0,
      "explanation": "Linked transaction."
    },
    {
      "section": "Refunds versus reversals",
      "question": "A monthly subscription charged automatically is which kind of payment?",
      "options": [
        "Scheduled once",
        "Batch only",
        "Cross-border only",
        "Recurring"
      ],
      "correct": 3,
      "explanation": "Recurring."
    },
    {
      "section": "Refunds versus reversals",
      "question": "A payment set to run once next Friday is which kind?",
      "options": [
        "Recurring",
        "Pull",
        "Scheduled",
        "Reversal"
      ],
      "correct": 2,
      "explanation": "Scheduled."
    },
    {
      "section": "Identifiers, timestamps, references and statuses",
      "question": "Why does every transaction need a unique identifier?",
      "options": ["For marketing and loyalty programmes", "To set the interest rate on the payment", "So it can be found and never processed twice", "It doesn't actually need one"],
      "correct": 2,
      "explanation": "Identifier."
    },
    {
      "section": "Identifiers, timestamps, references and statuses",
      "question": "Which timestamps should a transaction record?",
      "options": ["Only the customer's date of birth", "Only the date the bank was founded", "When it was created, posted and settled", "None — timestamps aren't stored"],
      "correct": 2,
      "explanation": "Timestamps."
    },
    {
      "section": "Identifiers, timestamps, references and statuses",
      "question": "What do references link a transaction to?",
      "options": ["The bank's logo and its branding", "The branch manager who approved it", "The instruction, original or network", "Nothing — references are only labels"],
      "correct": 2,
      "explanation": "References."
    },
    {
      "section": "Identifiers, timestamps, references and statuses",
      "question": "What does a status show?",
      "options": ["Where it is in its lifecycle", "The customer's credit score", "The branch's address", "The account's interest rate"],
      "correct": 0,
      "explanation": "Status."
    },
    {
      "section": "Identifiers, timestamps, references and statuses",
      "question": "A refund needs to point back to the purchase it refunds. What does it use?",
      "options": ["A new customer number for the refund", "A reference to the original transaction", "The bank's SWIFT code, and nothing else", "Nothing — refunds aren't linked"],
      "correct": 1,
      "explanation": "Linking."
    },
    {
      "section": "Practical: classify 30 transactions",
      "question": "In the practical, which four attributes do you classify each transaction by?",
      "options": ["Colour, size, weight and shape", "Type, channel, parties and impact", "Only the amount of each transaction", "Only the date of each transaction"],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Practical: classify 30 transactions",
      "question": "In the practical, what else should you note about the transactions?",
      "options": ["Which transactions look the prettiest", "Which banks have the best mobile apps", "Which are non-monetary or create several entries", "Nothing more beyond the classification"],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "Ways to classify transactions",
      "question": "A customer pays a friend at another bank using a mobile app, and the friend's bank is in the same country. Which classification fits?",
      "options": ["Off-us, domestic, push, mobile", "On-us, cross-border, pull, branch", "Non-monetary, domestic, push", "Batch, branch, pull, cross-border"],
      "correct": 0,
      "explanation": "Classification."
    },
    {
      "section": "Why should you know this?",
      "question": "Support asks the difference between a refund and a reversal. Why should you know it?",
      "options": ["They're processed and recorded differently", "They're identical in every way", "Neither of them moves any money", "Only the regulators care about it"],
      "correct": 0,
      "explanation": "Use case 3."
    }
  ]
};
