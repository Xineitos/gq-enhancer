import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "clearing-settlement-and-reconciliation",
  "idPrefix": "fin.recon",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "Why is reconciliation one of the most common fintech engineering jobs?",
      "options": [
        "Money is only safe when every record agrees, and reconciliation proves it",
        "It's a marketing task",
        "It only happens once a year",
        "Banks don't reconcile"
      ],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "Your ledger says a payment settled but the processor report doesn't have it. What do you do?",
      "options": [
        "Investigate the gap as a reconciliation exception",
        "Ignore it",
        "Delete the ledger entry",
        "Close the account"
      ],
      "correct": 0,
      "explanation": "Use case 1."
    },
    {
      "section": "Why should you know this?",
      "question": "Unexplained amounts sit in a suspense account. What should happen?",
      "options": [
        "They stay there permanently",
        "They become profit",
        "They should be investigated and cleared",
        "They're deleted"
      ],
      "correct": 2,
      "explanation": "Use case 3."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "Which step approves a transaction and may reserve funds?",
      "options": [
        "Clearing",
        "Settlement",
        "Authorization",
        "Reconciliation"
      ],
      "correct": 2,
      "explanation": "Authorization."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "Which step exchanges details and works out obligations between institutions?",
      "options": [
        "Clearing",
        "Authorization",
        "Settlement",
        "Posting"
      ],
      "correct": 0,
      "explanation": "Clearing."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "Which step actually moves the money to discharge obligations?",
      "options": [
        "Clearing",
        "Settlement",
        "Authorization",
        "Validation"
      ],
      "correct": 1,
      "explanation": "Settlement."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "What is a clearing house?",
      "options": [
        "A bank branch",
        "An organisation that receives transactions from many banks, calculates what each owes and arranges settlement",
        "A card issuer",
        "A credit bureau"
      ],
      "correct": 1,
      "explanation": "Clearing house."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "Where do banks often hold settlement accounts?",
      "options": [
        "At the merchant",
        "At SWIFT",
        "At the gateway",
        "At the central bank"
      ],
      "correct": 3,
      "explanation": "Settlement accounts."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "Are authorization, clearing and settlement the same thing?",
      "options": [
        "No, they're three different steps",
        "Yes",
        "Only for cards",
        "Only for wires"
      ],
      "correct": 0,
      "explanation": "Distinct."
    },
    {
      "section": "Settlement concepts",
      "question": "What is finality?",
      "options": [
        "The first step of a payment",
        "A type of fee",
        "The point after which a settled payment can't be reversed by the system",
        "A customer complaint"
      ],
      "correct": 2,
      "explanation": "Finality."
    },
    {
      "section": "Settlement concepts",
      "question": "What are settlement cycles?",
      "options": [
        "The schedule of settlement runs",
        "Loan repayment plans",
        "Card expiry dates",
        "Interest periods"
      ],
      "correct": 0,
      "explanation": "Cycles."
    },
    {
      "section": "Settlement concepts",
      "question": "What does end-of-day processing do?",
      "options": [
        "Opens new accounts",
        "Closes the day, posts interest and fees and produces reports",
        "Approves card payments",
        "Issues currency"
      ],
      "correct": 1,
      "explanation": "EOD."
    },
    {
      "section": "Settlement concepts",
      "question": "Settlement during the day is called what?",
      "options": [
        "End-of-day",
        "Batch only",
        "Intraday processing",
        "Monthly close"
      ],
      "correct": 2,
      "explanation": "Intraday."
    },
    {
      "section": "Settlement concepts",
      "question": "Settling each payment individually is which kind of settlement?",
      "options": [
        "Net",
        "Final",
        "Gross",
        "Suspense"
      ],
      "correct": 2,
      "explanation": "Gross."
    },
    {
      "section": "Settlement concepts",
      "question": "Offsetting obligations and settling the difference is which kind?",
      "options": [
        "Gross",
        "Net",
        "Intraday",
        "Final"
      ],
      "correct": 1,
      "explanation": "Net."
    },
    {
      "section": "What reconciliation compares",
      "question": "Which records does reconciliation match?",
      "options": [
        "Customer emails",
        "Bank statements, processor reports and settlement reports against the ledger",
        "Staff rotas",
        "Marketing reports"
      ],
      "correct": 1,
      "explanation": "Sources."
    },
    {
      "section": "What reconciliation compares",
      "question": "On which fields should matched records agree?",
      "options": [
        "Customer's favourite colour",
        "Identifier, amount, date and status",
        "Branch name",
        "Logo"
      ],
      "correct": 1,
      "explanation": "Match keys."
    },
    {
      "section": "What reconciliation compares",
      "question": "What is the ledger compared with in processor reconciliation?",
      "options": [
        "The customer's diary",
        "The central bank's rates",
        "The processor's report",
        "The card design"
      ],
      "correct": 2,
      "explanation": "Processor."
    },
    {
      "section": "What reconciliation compares",
      "question": "Statement reconciliation compares the ledger with what?",
      "options": [
        "The interest rate",
        "The bank statement",
        "The chart of accounts only",
        "A credit score"
      ],
      "correct": 1,
      "explanation": "Statement."
    },
    {
      "section": "Suspense accounts",
      "question": "What is a suspense account?",
      "options": [
        "A permanent profit account",
        "A customer savings account",
        "A temporary account holding amounts that can't yet be matched or allocated",
        "A frozen account"
      ],
      "correct": 2,
      "explanation": "Suspense."
    },
    {
      "section": "Suspense accounts",
      "question": "Why use a suspense account?",
      "options": [
        "So the books still balance while an item is investigated",
        "To hide fraud",
        "To earn interest",
        "To avoid reconciliation"
      ],
      "correct": 0,
      "explanation": "Purpose."
    },
    {
      "section": "Suspense accounts",
      "question": "Should items be left in suspense indefinitely?",
      "options": [
        "Yes",
        "No, they must be resolved and cleared",
        "Only small amounts",
        "Only at month end"
      ],
      "correct": 1,
      "explanation": "Clear them."
    },
    {
      "section": "Common discrepancies",
      "question": "A transaction appears in the processor report but not the ledger. What kind of discrepancy?",
      "options": [
        "Duplicate",
        "Missing transaction",
        "Timing difference",
        "Matched"
      ],
      "correct": 1,
      "explanation": "Missing."
    },
    {
      "section": "Common discrepancies",
      "question": "The same transaction is recorded twice. What kind of discrepancy?",
      "options": [
        "Missing",
        "Timing difference",
        "Duplicate",
        "Unmatched amount only"
      ],
      "correct": 2,
      "explanation": "Duplicate."
    },
    {
      "section": "Common discrepancies",
      "question": "Both records have the transaction but with different amounts. What kind?",
      "options": [
        "Missing",
        "Duplicate",
        "Unmatched",
        "Timing difference"
      ],
      "correct": 2,
      "explanation": "Unmatched."
    },
    {
      "section": "Common discrepancies",
      "question": "Both records are correct but fall on different days because of a cut-off. What kind?",
      "options": [
        "Duplicate",
        "Missing",
        "Fraud",
        "Timing difference"
      ],
      "correct": 3,
      "explanation": "Timing."
    },
    {
      "section": "Common discrepancies",
      "question": "Which discrepancy type doesn't need a correcting entry, just patience until the next day's file?",
      "options": [
        "A duplicate",
        "A missing posting",
        "A wrong amount",
        "A timing difference"
      ],
      "correct": 3,
      "explanation": "Timing resolves."
    },
    {
      "section": "Exception resolution",
      "question": "What is the first step in resolving a reconciliation exception?",
      "options": [
        "Identify it",
        "Correct a random record",
        "Delete both records",
        "Close the account"
      ],
      "correct": 0,
      "explanation": "Step 1."
    },
    {
      "section": "Exception resolution",
      "question": "After identifying an exception, what comes next?",
      "options": [
        "Ignore it",
        "Write it off immediately",
        "Investigate the source records and find the cause",
        "Email the customer"
      ],
      "correct": 2,
      "explanation": "Investigate."
    },
    {
      "section": "Exception resolution",
      "question": "How should the wrong record be fixed?",
      "options": [
        "Edited directly with no trail",
        "Deleted",
        "Corrected with proper entries",
        "Left as is"
      ],
      "correct": 2,
      "explanation": "Correct properly."
    },
    {
      "section": "Exception resolution",
      "question": "What is the last step of resolving an exception?",
      "options": [
        "Delete the evidence",
        "Close the bank",
        "Document the resolution",
        "Send a chargeback"
      ],
      "correct": 2,
      "explanation": "Document."
    },
    {
      "section": "Practical: reconcile three reports",
      "question": "Which three reports does the practical reconcile?",
      "options": [
        "A ledger, a processor report and a settlement report",
        "Three customer statements",
        "Three card designs",
        "Three marketing plans"
      ],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Practical: reconcile three reports",
      "question": "For each mismatch in the practical, what must you decide?",
      "options": [
        "Which record is wrong, then write the correcting entries",
        "Which customer to blame",
        "Which bank to close",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "A card payment is authorized but hasn't settled. Has the merchant been paid?",
      "options": [
        "Not yet",
        "Yes",
        "Only half",
        "Only for debit cards"
      ],
      "correct": 0,
      "explanation": "Settlement later."
    },
    {
      "section": "Settlement concepts",
      "question": "After finality, can the payment system reverse a settled payment?",
      "options": [
        "Yes, anytime",
        "No",
        "Only on Fridays",
        "Only for cards"
      ],
      "correct": 1,
      "explanation": "Finality."
    },
    {
      "section": "Common discrepancies",
      "question": "A processor sent the same settlement file twice and both were loaded. Which discrepancy results?",
      "options": [
        "Missing transactions",
        "Timing differences",
        "Nothing",
        "Duplicates"
      ],
      "correct": 3,
      "explanation": "Duplicate file."
    },
    {
      "section": "What reconciliation compares",
      "question": "Why reconcile processor reports with the ledger daily?",
      "options": [
        "Regulators ban it",
        "To catch missing, duplicate and mismatched items quickly",
        "To slow processing",
        "It's optional decoration"
      ],
      "correct": 1,
      "explanation": "Timeliness."
    },
    {
      "section": "Suspense accounts",
      "question": "An incoming payment has no matching account number. Where might it be held while investigated?",
      "options": [
        "The customer's savings",
        "Fee income",
        "A suspense account",
        "Equity"
      ],
      "correct": 2,
      "explanation": "Unallocated."
    },
    {
      "section": "Exception resolution",
      "question": "A $50 difference is found between ledger and settlement. Can you just adjust the total to match?",
      "options": [
        "No, find the cause and correct the specific record with proper entries",
        "Yes, always",
        "Only if it's small",
        "Only at year end"
      ],
      "correct": 0,
      "explanation": "No plugs."
    },
    {
      "section": "Settlement concepts",
      "question": "Which processing run posts interest and fees and produces reports?",
      "options": [
        "Authorization",
        "End-of-day processing",
        "Intraday clearing",
        "Capture"
      ],
      "correct": 1,
      "explanation": "EOD."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "Clearing vs settlement: which calculates and which pays?",
      "options": [
        "Clearing calculates obligations; settlement pays them",
        "Settlement calculates; clearing pays",
        "Both pay",
        "Neither"
      ],
      "correct": 0,
      "explanation": "Roles."
    },
    {
      "section": "Common discrepancies",
      "question": "Name the four common discrepancy types in the lesson.",
      "options": [
        "Fraud, theft, typos, interest",
        "Debits, credits, holds, fees",
        "Gross, net, final, intraday",
        "Missing, duplicate, unmatched and timing differences"
      ],
      "correct": 3,
      "explanation": "Four types."
    },
    {
      "section": "Why should you know this?",
      "question": "A batch arrives twice. What should reconciliation do before posting?",
      "options": [
        "Detect the duplicates",
        "Post both",
        "Delete the ledger",
        "Close the batch rail"
      ],
      "correct": 0,
      "explanation": "Use case 2."
    },
    {
      "section": "Settlement concepts",
      "question": "Why does finality matter to banks?",
      "options": [
        "It sets interest rates",
        "It issues cards",
        "It opens accounts",
        "It tells them when a payment is irrevocable"
      ],
      "correct": 3,
      "explanation": "Certainty."
    },
    {
      "section": "What reconciliation compares",
      "question": "A ledger entry and processor record have the same amount and date but different statuses. Are they matched?",
      "options": [
        "Yes, perfectly",
        "Not fully; the status mismatch needs investigation",
        "Status doesn't matter",
        "They're duplicates"
      ],
      "correct": 1,
      "explanation": "All fields."
    },
    {
      "section": "Exception resolution",
      "question": "Why document every resolution?",
      "options": [
        "So there's an audit trail and the cause can be prevented in future",
        "To fill disk space",
        "It's optional",
        "For marketing"
      ],
      "correct": 0,
      "explanation": "Audit."
    },
    {
      "section": "Authorization, clearing and settlement",
      "question": "Which organisation calculates what each bank owes for a batch of payments?",
      "options": [
        "A card issuer",
        "A clearing house",
        "A merchant",
        "A credit bureau"
      ],
      "correct": 1,
      "explanation": "Clearing house."
    },
    {
      "section": "Suspense accounts",
      "question": "Does using a suspense account keep debits equal to credits?",
      "options": [
        "No",
        "Only for loans",
        "Yes, the books still balance",
        "Only for cards"
      ],
      "correct": 2,
      "explanation": "Balance."
    },
    {
      "section": "Practical: reconcile three reports",
      "question": "What type of data does the reconciliation practical use?",
      "options": [
        "Real customer data",
        "Live production data",
        "Simulated reports",
        "Social media data"
      ],
      "correct": 2,
      "explanation": "Simulated."
    },
    {
      "section": "Settlement concepts",
      "question": "Net settlement needs less of what than gross settlement?",
      "options": [
        "Messaging",
        "Reconciliation",
        "Accounts",
        "Liquidity"
      ],
      "correct": 3,
      "explanation": "Liquidity."
    }
  ]
};
