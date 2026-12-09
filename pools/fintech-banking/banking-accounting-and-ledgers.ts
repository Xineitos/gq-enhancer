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
      "options": [
        "It records every financial entry and must always balance",
        "It holds marketing data",
        "It's only for auditors",
        "It stores passwords"
      ],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A reconciliation fails because a reversal was posted on one side only. What principle was broken?",
      "options": [
        "Interest calculation",
        "Customer onboarding",
        "Card security",
        "Double-entry: every transaction must post balancing entries"
      ],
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
      "options": [
        "Debit cash $5, credit equity $5",
        "Credit deposits $5",
        "Debit customer deposits $5, credit fee income $5",
        "Debit fee income $5"
      ],
      "correct": 2,
      "explanation": "Fee entry."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "Why is a customer deposit credited (not debited) in the bank's books?",
      "options": [
        "Deposits are assets",
        "Credits always mean income",
        "It's a liability for the bank, and liabilities increase with credits",
        "It's random"
      ],
      "correct": 2,
      "explanation": "Liability."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "What is the chart of accounts?",
      "options": [
        "The list of all accounts the bank uses",
        "A graph of share prices",
        "A list of customers",
        "A map of branches"
      ],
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
      "options": [
        "Deleted ledgers",
        "Detailed ledgers, such as one per customer account, that roll up into the general ledger",
        "Marketing lists",
        "Backup tapes"
      ],
      "correct": 1,
      "explanation": "Subledgers."
    },
    {
      "section": "Chart of accounts and ledgers",
      "question": "What are journal entries?",
      "options": [
        "Customer complaints",
        "The individual debit and credit lines recorded for each transaction",
        "Diary notes",
        "Email logs"
      ],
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
      "options": [
        "Temporarily holding amounts that can't yet be matched",
        "Permanent profit",
        "Staff salaries only",
        "Card designs"
      ],
      "correct": 0,
      "explanation": "Suspense."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "What is a pending transaction?",
      "options": [
        "Recorded and settled",
        "Deleted",
        "Known but not yet recorded in the ledger",
        "Reversed"
      ],
      "correct": 2,
      "explanation": "Pending."
    },
    {
      "section": "Pending and posted, value and posting dates",
      "question": "What is a posted transaction?",
      "options": [
        "One not yet known",
        "One being typed",
        "One whose entries are recorded in the ledger",
        "One that was declined"
      ],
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
      "options": [
        "When the entry was typed",
        "When the card expires",
        "When the money is considered to move for interest and balance purposes",
        "When the bank opened"
      ],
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
      "options": [
        "Yes, always",
        "Only on weekends",
        "No, only the available balance",
        "Only for credit cards"
      ],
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
      "options": [
        "Debit cash $200",
        "Credit equity $200",
        "Debit B's deposits $200",
        "Debit A's deposit liability $200, credit B's deposit liability $200"
      ],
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
      "options": [
        "To make it faster",
        "So money is never removed from A without reaching B, or vice versa",
        "To add fees",
        "It doesn't matter"
      ],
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
      "options": [
        "That customers are happy",
        "That ATMs have cash",
        "That total debits equal total credits across all ledger accounts",
        "That cards are valid"
      ],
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
      "options": [
        "Two customers' birthdays",
        "Staff schedules",
        "The ledger with other records such as processor reports and bank statements",
        "Marketing budgets"
      ],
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
      "options": [
        "Delete the original fee entry",
        "Edit the amount to zero",
        "Ignore it",
        "Post opposite entries: debit fee income $5, credit customer deposits $5"
      ],
      "correct": 3,
      "explanation": "Reversal entry."
    },
    {
      "section": "Practical: double-entry practice",
      "question": "After recording all the practical's transactions, what do you produce?",
      "options": [
        "A marketing plan",
        "A card design",
        "A new account",
        "A trial balance confirming debits equal credits"
      ],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Level 1 exit criteria",
      "question": "Which is a Level 1 exit criterion?",
      "options": [
        "Design a fraud ML model",
        "Implement sagas",
        "Account for financial impacts with double-entry records",
        "Write ISO 8583 parsers"
      ],
      "correct": 2,
      "explanation": "Level 1."
    },
    {
      "section": "Level 1 exit criteria",
      "question": "Which is NOT a Level 1 exit criterion?",
      "options": [
        "Explain bank operations",
        "Classify transactions",
        "Describe transaction lifecycles",
        "Design an integrated digital bank architecture"
      ],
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
      "options": [
        "When it posts, in two days",
        "Today",
        "Never",
        "At year end"
      ],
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
      "options": [
        "Assets such as cash and loans",
        "Customer deposits",
        "Equity",
        "Fee income"
      ],
      "correct": 0,
      "explanation": "Debits."
    },
    {
      "section": "Double-entry bookkeeping",
      "question": "Which account type increases with a credit for the bank?",
      "options": [
        "Cash",
        "Liabilities and income, such as deposits and fee income",
        "Loans",
        "Reserves"
      ],
      "correct": 1,
      "explanation": "Credits."
    },
    {
      "section": "Trial balance and reconciliation",
      "question": "The trial balance balances, but a customer's balance is still wrong. Is that possible?",
      "options": [
        "No, never",
        "Yes, an entry can be in the wrong account while debits still equal credits",
        "Only for loans",
        "Only on weekends"
      ],
      "correct": 1,
      "explanation": "Limits of trial balance."
    },
    {
      "section": "Example: an internal transfer",
      "question": "Does an internal transfer between two customers change the bank's cash?",
      "options": [
        "Yes, cash rises",
        "No, it only moves liabilities between customers",
        "Yes, cash falls",
        "It doubles cash"
      ],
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
