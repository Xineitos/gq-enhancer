import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "banking-accounting-and-ledgers",
  "idPrefix": "fin.ledger",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "Why is the ledger called the source of truth for money?",
      "options": ["It records every entry and must always balance", "It holds the bank's marketing data", "It's only kept for the auditors", "It stores customer passwords securely"],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A reconciliation fails because a reversal was posted on one side only. What principle was broken?",
      "options": ["Interest calculation for the accounts", "Customer onboarding checks", "Card security for payments", "Double-entry: every posting must balance"],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "In double-entry bookkeeping, what must always be true?",
      "options": [
        "Debits exceed credits",
        "Total debits equal total credits",
        "Credits exceed debits",
        "Only one side is recorded"
      ],
      "correct": 1,
      "explanation": "Balance."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "In how many accounts is each transaction recorded at minimum?",
      "options": [
        "Two",
        "One",
        "Zero",
        "Ten"
      ],
      "correct": 0,
      "explanation": "Double entry."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "For the bank, how does a liability account increase?",
      "options": [
        "With a debit",
        "With a credit",
        "With a hold",
        "With a refund only"
      ],
      "correct": 1,
      "explanation": "Liabilities."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "For the bank, how does an asset account increase?",
      "options": [
        "With a credit",
        "With a freeze",
        "It can't increase",
        "With a debit"
      ],
      "correct": 3,
      "explanation": "Assets."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "A customer deposits $500 cash. What does the bank record?",
      "options": [
        "Credit cash $500, debit deposits $500",
        "Debit cash $500, credit customer deposits $500",
        "Debit equity $500",
        "Credit income $500"
      ],
      "correct": 1,
      "explanation": "Deposit entry."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "A customer withdraws $100 cash. What does the bank record?",
      "options": [
        "Debit cash $100, credit deposits $100",
        "Debit customer deposits $100, credit cash $100",
        "Credit equity $100",
        "Debit income $100"
      ],
      "correct": 1,
      "explanation": "Withdrawal entry."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "The bank charges a $5 fee. Which accounts change?",
      "options": ["Debit cash $5, credit equity $5", "Debit cash $5, credit customer deposits $5", "Debit customer deposits $5, credit fee income $5", "Debit fee income $5, credit customer deposits $5"],
      "correct": 2,
      "explanation": "Fee entry."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "Why is a customer deposit credited (not debited) in the bank's books?",
      "options": ["Deposits are assets, which grow with credits", "Credits always mean income for the bank", "It's a liability, and liabilities grow with credits", "It's random, depending on the core system"],
      "correct": 2,
      "explanation": "Liability."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "What is the chart of accounts?",
      "options": ["The list of all accounts the bank uses", "A graph of the bank's share price", "A list of every customer's name", "A map of the bank's branches"],
      "correct": 0,
      "explanation": "Chart of accounts."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "What is the general ledger?",
      "options": [
        "A single customer's statement",
        "The bank-wide record of all accounts",
        "A list of staff",
        "A card network report"
      ],
      "correct": 1,
      "explanation": "General ledger."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "What are subledgers?",
      "options": ["Ledgers that have been deleted after audit", "Detailed ledgers that roll up into the general ledger", "Marketing lists split by customer segment", "Backup tapes kept for each branch"],
      "correct": 1,
      "explanation": "Subledgers."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "What are journal entries?",
      "options": ["Customer complaints about transactions", "The debit and credit lines for each transaction", "Diary notes made by bank staff", "Email logs about each transaction"],
      "correct": 1,
      "explanation": "Journal entries."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "Which is an example of an account on a bank's chart of accounts?",
      "options": [
        "Customer deposits",
        "Customer birthdays",
        "Branch colours",
        "Staff names"
      ],
      "correct": 0,
      "explanation": "Example."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "What is a suspense account used for in the chart of accounts?",
      "options": ["Holding amounts that can't be matched yet", "Holding permanent profit for the year", "Paying staff salaries, and nothing else", "Recording card design costs"],
      "correct": 0,
      "explanation": "Suspense."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "What is a pending transaction?",
      "options": ["Recorded and already settled", "Deleted from the core system", "Known, but not yet in the ledger", "Reversed by the bank"],
      "correct": 2,
      "explanation": "Pending."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "What is a posted transaction?",
      "options": ["One the bank doesn't know about yet", "One that's still being typed in", "One recorded in the ledger", "One that was declined"],
      "correct": 2,
      "explanation": "Posted."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "What is the posting date?",
      "options": [
        "When the customer was born",
        "When the account will close",
        "When interest is reviewed",
        "When the entry is recorded"
      ],
      "correct": 3,
      "explanation": "Posting date."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "What is the value date?",
      "options": ["When the entry was typed into the system", "When the customer's card expires", "When money counts as moved for interest", "When the bank first opened for business"],
      "correct": 2,
      "explanation": "Value date."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "Can the value date differ from the posting date?",
      "options": [
        "No, never",
        "Yes",
        "Only for loans",
        "Only for ATMs"
      ],
      "correct": 1,
      "explanation": "Can differ."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "Do holds change the ledger balance?",
      "options": ["Yes, always, as soon as they're placed", "Only on weekends, when posting stops", "No — only the available balance", "Only for credit card accounts"],
      "correct": 2,
      "explanation": "Holds."
    },
    {
      "section": "Example: an internal transfer",
      "question": "A has $1,000, B has $500. A transfers $200. What are the balances after posting?",
      "options": [
        "A $800, B $700",
        "A $1,000, B $500",
        "A $800, B $500",
        "A $1,200, B $300"
      ],
      "correct": 0,
      "explanation": "Example."
    },
    {
      "section": "Example: an internal transfer",
      "question": "In the example, what are the balances while the transfer is only initiated and validated?",
      "options": [
        "A $800, B $700",
        "A $1,000, B $500",
        "A $800, B $500",
        "A $0, B $1,500"
      ],
      "correct": 1,
      "explanation": "Before posting."
    },
    {
      "section": "Example: an internal transfer",
      "question": "What ledger entries does the bank record for the $200 transfer?",
      "options": ["Debit cash $200, credit equity $200", "Debit cash $200, credit B's deposits $200", "Debit B's deposits $200, credit A's deposits $200", "Debit A's deposit liability $200, credit B's $200"],
      "correct": 3,
      "explanation": "Entries."
    },
    {
      "section": "Example: an internal transfer",
      "question": "What is the total of A and B's balances after the transfer?",
      "options": [
        "$1,700",
        "$1,300",
        "$1,500",
        "$1,000"
      ],
      "correct": 2,
      "explanation": "Unchanged total."
    },
    {
      "section": "Example: an internal transfer",
      "question": "Why must the debit and credit commit atomically?",
      "options": ["To make the transfer run noticeably faster", "So money never leaves A without reaching B", "To add fees to the transfer automatically", "It doesn't matter for internal transfers"],
      "correct": 1,
      "explanation": "Atomic."
    },
    {
      "section": "Example: an internal transfer",
      "question": "What does the internal transfer example exclude?",
      "options": [
        "Fees and holds",
        "The debit",
        "The credit",
        "Customer B"
      ],
      "correct": 0,
      "explanation": "Simplification."
    },
    {
      "section": "Example: an internal transfer",
      "question": "Between which states do the balances in the example change?",
      "options": [
        "Validated to posted",
        "Initiated to validated",
        "Posted to completed",
        "They never change"
      ],
      "correct": 0,
      "explanation": "Posting."
    },
    {
      "section": "Trial balance and reconciliation",
      "question": "What does a trial balance check?",
      "options": ["That customers are happy with service", "That ATMs have enough cash loaded", "That total debits equal total credits", "That every card is still valid"],
      "correct": 2,
      "explanation": "Trial balance."
    },
    {
      "section": "Trial balance and reconciliation",
      "question": "The trial balance doesn't balance. What does that suggest?",
      "options": [
        "An entry is missing or wrong",
        "Everything is fine",
        "A customer closed their account",
        "Interest rates changed"
      ],
      "correct": 0,
      "explanation": "Imbalance."
    },
    {
      "section": "Trial balance and reconciliation",
      "question": "What does reconciliation compare?",
      "options": ["Two customers' birthday records", "Staff schedules across all branches", "The ledger with processor reports and statements", "Marketing budgets against actual spend"],
      "correct": 2,
      "explanation": "Reconciliation."
    },
    {
      "section": "Practical: double-entry practice",
      "question": "Record a $500 cash deposit. Which account is debited?",
      "options": [
        "Customer deposits",
        "Fee income",
        "Cash",
        "Equity"
      ],
      "correct": 2,
      "explanation": "Asset up."
    },
    {
      "section": "Practical: double-entry practice",
      "question": "Record a $100 ATM withdrawal. Which account is credited?",
      "options": [
        "Customer deposits",
        "Fee income",
        "Cash",
        "Loans"
      ],
      "correct": 2,
      "explanation": "Asset down."
    },
    {
      "section": "Practical: double-entry practice",
      "question": "How do you reverse a $5 fee correctly?",
      "options": ["Delete the original fee entry from the ledger", "Edit the fee amount to zero in place", "Ignore it until month-end close", "Post opposites: debit fee income, credit deposits"],
      "correct": 3,
      "explanation": "Reversal entry."
    },
    {
      "section": "Practical: double-entry practice",
      "question": "After recording all the practical's transactions, what do you produce?",
      "options": ["A marketing plan for the new products", "A design brief for the new cards", "A new account for the practical's customer", "A trial balance showing debits equal credits"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Level 1 exit criteria",
      "question": "Which is a Level 1 exit criterion?",
      "options": ["Design a machine-learning fraud model", "Implement sagas across microservices", "Record financial impacts with double entry", "Write ISO 8583 parsers from scratch"],
      "correct": 2,
      "explanation": "Level 1."
    },
    {
      "section": "Level 1 exit criteria",
      "question": "Which is NOT a Level 1 exit criterion?",
      "options": ["Explain how banks operate", "Classify transactions by type", "Describe transaction lifecycles", "Design a full digital bank architecture"],
      "correct": 3,
      "explanation": "That's Level 3."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "A $200 internal transfer posts only the debit to A. What will the trial balance show?",
      "options": [
        "It balances perfectly",
        "It won't balance",
        "Equity increases",
        "Nothing"
      ],
      "correct": 1,
      "explanation": "Missing credit."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "A card purchase is authorized today but posts in two days. On which day does it reach the ledger?",
      "options": ["When it posts, in two days", "Today, when it's authorized", "Never — card purchases skip it", "At year end, in one batch"],
      "correct": 0,
      "explanation": "Posting."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "Customer subledger totals should match what in the general ledger?",
      "options": [
        "The fee income account",
        "The customer deposits account",
        "The equity account",
        "The cash account"
      ],
      "correct": 1,
      "explanation": "Roll-up."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "Which account type increases with a debit for the bank?",
      "options": ["Assets such as cash and loans", "Customer deposit liabilities", "Shareholders' equity", "Fee income accounts"],
      "correct": 0,
      "explanation": "Debits."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "Which account type increases with a credit for the bank?",
      "options": ["Cash held in the bank's own vaults", "Liabilities and income, e.g. deposits", "Loans the bank has made to customers", "Reserves held at the central bank"],
      "correct": 1,
      "explanation": "Credits."
    },
    {
      "section": "Trial balance and reconciliation",
      "question": "The trial balance balances, but a customer's balance is still wrong. Is that possible?",
      "options": ["No — a balanced trial balance proves it", "Yes — a wrong-account entry can still balance", "Only for loan accounts", "Only on weekends"],
      "correct": 1,
      "explanation": "Limits of trial balance."
    },
    {
      "section": "Example: an internal transfer",
      "question": "Does an internal transfer between two customers change the bank's cash?",
      "options": ["Yes — the bank's cash rises by the amount", "No — it only moves liabilities around", "Yes — the bank's cash falls by the amount", "It doubles the bank's cash for the day"],
      "correct": 1,
      "explanation": "Internal transfer."
    },
    {
      "section": "Why should you know this?",
      "question": "A customer's available balance is lower than their ledger balance. What's the likely reason?",
      "options": [
        "A deposit",
        "Interest earned",
        "A trial balance",
        "A hold or pending debit"
      ],
      "correct": 3,
      "explanation": "Use case 3."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "A deposit is posted on Monday with a value date of Friday. When does it start earning interest?",
      "options": [
        "From the value date, Friday",
        "From Monday",
        "Never",
        "From the account opening date"
      ],
      "correct": 0,
      "explanation": "Value date."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "Which ledger gives the detail for a single customer account?",
      "options": [
        "A subledger",
        "The general ledger only",
        "The chart of accounts",
        "The trial balance"
      ],
      "correct": 0,
      "explanation": "Subledger."
    },
    {
      "section": "Practical: double-entry practice",
      "question": "Record a $200 internal transfer from A to B. Which account is credited?",
      "options": [
        "A's deposit account",
        "B's deposit account",
        "Cash",
        "Fee income"
      ],
      "correct": 1,
      "explanation": "Credit B."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "What does double-entry make it easier to detect?",
      "options": [
        "Customer preferences",
        "Marketing trends",
        "Branch footfall",
        "Missing or one-sided entries"
      ],
      "correct": 3,
      "explanation": "Detection."
    }
  ]
};
