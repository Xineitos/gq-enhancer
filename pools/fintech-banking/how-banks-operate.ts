import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "how-banks-operate",
  "idPrefix": "fin.ops",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "A bug shows customer deposits as a bank asset. What's wrong?",
      "options": [
        "Deposits are equity",
        "Deposits are income",
        "Nothing is wrong",
        "Customer deposits are a liability for the bank"
      ],
      "correct": 3,
      "explanation": "Use case 3."
    },
    {
      "section": "Why should you know this?",
      "question": "Why does a bank care so much about failed loan repayments?",
      "options": [
        "They increase profit",
        "They don't affect the bank",
        "They only affect marketing",
        "They reduce interest income and can eat into capital"
      ],
      "correct": 3,
      "explanation": "Use case 1."
    },
    {
      "section": "How banks earn money",
      "question": "What is a bank's main source of income?",
      "options": [
        "Selling branches",
        "Printing money",
        "Interest: charging borrowers more than it pays depositors",
        "Government grants"
      ],
      "correct": 2,
      "explanation": "Interest margin."
    },
    {
      "section": "How banks earn money",
      "question": "Account, card and transfer fees are what kind of income?",
      "options": [
        "Interest income",
        "Equity",
        "Liabilities",
        "Non-interest income"
      ],
      "correct": 3,
      "explanation": "Fees."
    },
    {
      "section": "How banks earn money",
      "question": "What is the difference between the lending rate and the deposit rate called?",
      "options": [
        "Capital",
        "The bank's margin or spread",
        "Reserve",
        "Liquidity"
      ],
      "correct": 1,
      "explanation": "Spread."
    },
    {
      "section": "How banks earn money",
      "question": "What constrains a bank's ability to create deposits through lending?",
      "options": [
        "Nothing at all",
        "Only the number of branches",
        "Only staff numbers",
        "Capital, liquidity, funding, regulation and risk"
      ],
      "correct": 3,
      "explanation": "Constraints."
    },
    {
      "section": "How banks earn money",
      "question": "What do borrowers pay back to the bank?",
      "options": [
        "Only fees",
        "Only principal",
        "Nothing",
        "Principal and interest"
      ],
      "correct": 3,
      "explanation": "Repayment."
    },
    {
      "section": "The profitability example",
      "question": "Portfolio $1,000,000 at a 10% lending rate. What is interest income?",
      "options": [
        "$10,000",
        "$40,000",
        "$100,000",
        "$1,000,000"
      ],
      "correct": 2,
      "explanation": "1,000,000 × 10%."
    },
    {
      "section": "The profitability example",
      "question": "Funding $1,000,000 at 4%. What is interest expense?",
      "options": [
        "$4,000",
        "$100,000",
        "$60,000",
        "$40,000"
      ],
      "correct": 3,
      "explanation": "1,000,000 × 4%."
    },
    {
      "section": "The profitability example",
      "question": "Interest income $100,000 and expense $40,000. What is net interest income?",
      "options": [
        "$140,000",
        "$60,000",
        "$40,000",
        "$100,000"
      ],
      "correct": 1,
      "explanation": "Income − expense."
    },
    {
      "section": "The profitability example",
      "question": "Lending rate 10%, funding rate 4%. What is the spread?",
      "options": [
        "6 percentage points",
        "14 percentage points",
        "4 percentage points",
        "40%"
      ],
      "correct": 0,
      "explanation": "10 − 4."
    },
    {
      "section": "The profitability example",
      "question": "Net interest income $60,000, fees $15,000, operating costs $35,000. Simplified profit?",
      "options": [
        "$110,000",
        "$80,000",
        "$40,000",
        "$20,000"
      ],
      "correct": 2,
      "explanation": "60 + 15 − 35."
    },
    {
      "section": "The profitability example",
      "question": "What does the simplified profit figure exclude?",
      "options": [
        "Interest income",
        "Credit losses, tax and other expenses",
        "Fees",
        "Operating costs"
      ],
      "correct": 1,
      "explanation": "Simplification."
    },
    {
      "section": "The profitability example",
      "question": "If the funding rate rose to 6% with everything else the same, what happens to net interest income?",
      "options": [
        "It rises to $80,000",
        "It falls to $40,000",
        "It stays at $60,000",
        "It becomes $160,000"
      ],
      "correct": 1,
      "explanation": "100k − 60k."
    },
    {
      "section": "The bank balance sheet",
      "question": "What equation always holds on a balance sheet?",
      "options": [
        "Assets = equity − liabilities",
        "Liabilities = assets + equity",
        "Assets = liabilities + equity",
        "Income = expenses"
      ],
      "correct": 2,
      "explanation": "Balance sheet."
    },
    {
      "section": "The bank balance sheet",
      "question": "Is a loan to a customer an asset or a liability for the bank?",
      "options": [
        "A liability",
        "An asset",
        "Equity",
        "Income"
      ],
      "correct": 1,
      "explanation": "Owed to the bank."
    },
    {
      "section": "The bank balance sheet",
      "question": "Why is a customer deposit a liability for the bank?",
      "options": [
        "The bank owns it",
        "It's income",
        "The bank must give the money back",
        "It's equity"
      ],
      "correct": 2,
      "explanation": "Owed to customer."
    },
    {
      "section": "The bank balance sheet",
      "question": "What is equity?",
      "options": [
        "The owners' stake, which absorbs losses",
        "Customer deposits",
        "Loans",
        "Reserves"
      ],
      "correct": 0,
      "explanation": "Equity."
    },
    {
      "section": "The bank balance sheet",
      "question": "A customer deposits $500 cash. What happens on the bank's balance sheet?",
      "options": [
        "Equity increases by $500",
        "Loans increase",
        "Nothing changes",
        "Cash (asset) and deposits (liability) both increase by $500"
      ],
      "correct": 3,
      "explanation": "Both sides."
    },
    {
      "section": "The bank balance sheet",
      "question": "The bank makes a $1,000 loan paid into the borrower's account. What changes?",
      "options": [
        "Cash and equity fall",
        "Only equity rises",
        "Nothing",
        "Loans (asset) and deposits (liability) both increase"
      ],
      "correct": 3,
      "explanation": "Loan creation."
    },
    {
      "section": "The bank balance sheet",
      "question": "A customer withdraws $200 cash. What happens?",
      "options": [
        "Equity falls",
        "Loans fall",
        "Cash (asset) and deposits (liability) both fall by $200",
        "Assets rise"
      ],
      "correct": 2,
      "explanation": "Withdrawal."
    },
    {
      "section": "The bank balance sheet",
      "question": "Which is an example of a bank asset?",
      "options": [
        "Customer deposits",
        "Owners' equity",
        "Reserves at the central bank",
        "Interest owed to depositors"
      ],
      "correct": 2,
      "explanation": "Assets."
    },
    {
      "section": "Liquidity, capital and reserves",
      "question": "What is liquidity?",
      "options": [
        "The owners' stake",
        "The ability to meet cash demands, such as withdrawals, when they arrive",
        "The bank's profit",
        "The number of branches"
      ],
      "correct": 1,
      "explanation": "Liquidity."
    },
    {
      "section": "Liquidity, capital and reserves",
      "question": "What is capital?",
      "options": [
        "Customer deposits",
        "Cash in ATMs",
        "The equity cushion that absorbs losses",
        "Loan applications"
      ],
      "correct": 2,
      "explanation": "Capital."
    },
    {
      "section": "Liquidity, capital and reserves",
      "question": "What do banks use their central bank reserves for?",
      "options": [
        "Paying staff",
        "Marketing",
        "Printing cards",
        "Settling payments with other banks"
      ],
      "correct": 3,
      "explanation": "Reserves."
    },
    {
      "section": "Liquidity, capital and reserves",
      "question": "What is credit allocation?",
      "options": [
        "Allocating desks",
        "Deciding who gets loans and on what terms",
        "Printing money",
        "Setting tax rates"
      ],
      "correct": 1,
      "explanation": "Credit allocation."
    },
    {
      "section": "Liquidity, capital and reserves",
      "question": "Who requires banks to hold minimum capital?",
      "options": [
        "Customers",
        "Regulators",
        "Card networks",
        "Fintechs"
      ],
      "correct": 1,
      "explanation": "Regulation."
    },
    {
      "section": "Liquidity, capital and reserves",
      "question": "Many customers withdraw at once and the bank can't pay. Which risk is this?",
      "options": [
        "Market risk",
        "Liquidity risk",
        "Credit risk only",
        "Branding risk"
      ],
      "correct": 1,
      "explanation": "Liquidity."
    },
    {
      "section": "Front, middle and back office",
      "question": "Relationship managers and traders work in which office?",
      "options": [
        "Front office",
        "Back office",
        "Middle office",
        "Internal audit"
      ],
      "correct": 0,
      "explanation": "Front."
    },
    {
      "section": "Front, middle and back office",
      "question": "Risk management and compliance checks sit in which office?",
      "options": [
        "Front office",
        "Back office",
        "Treasury",
        "Middle office"
      ],
      "correct": 3,
      "explanation": "Middle."
    },
    {
      "section": "Front, middle and back office",
      "question": "Processing, settling, reconciling and recording transactions happens in which office?",
      "options": [
        "Front office",
        "Middle office",
        "Back office",
        "Marketing"
      ],
      "correct": 2,
      "explanation": "Back."
    },
    {
      "section": "Front, middle and back office",
      "question": "Which function manages liquidity, funding, investments and FX?",
      "options": [
        "Treasury",
        "Retail banking",
        "Customer service",
        "Internal audit"
      ],
      "correct": 0,
      "explanation": "Treasury."
    },
    {
      "section": "Banking departments",
      "question": "Which department independently assesses the bank's controls?",
      "options": [
        "Internal audit",
        "Treasury",
        "Retail banking",
        "Customer service"
      ],
      "correct": 0,
      "explanation": "Audit."
    },
    {
      "section": "Banking departments",
      "question": "Which department handles loan assessment, approval and monitoring?",
      "options": [
        "Treasury",
        "Credit and lending",
        "Payment operations",
        "Reconciliation"
      ],
      "correct": 1,
      "explanation": "Credit."
    },
    {
      "section": "Banking departments",
      "question": "Which department handles processing and settlement of payments?",
      "options": [
        "Internal audit",
        "Compliance",
        "Corporate banking",
        "Payment operations"
      ],
      "correct": 3,
      "explanation": "Payments."
    },
    {
      "section": "Banking departments",
      "question": "Which department matches records?",
      "options": [
        "Treasury",
        "Fraud operations",
        "Reconciliation",
        "Retail banking"
      ],
      "correct": 2,
      "explanation": "Reconciliation."
    },
    {
      "section": "Banking departments",
      "question": "Which department handles regulatory obligations and financial crime prevention?",
      "options": [
        "Compliance",
        "Customer service",
        "Technology",
        "Treasury"
      ],
      "correct": 0,
      "explanation": "Compliance."
    },
    {
      "section": "Banking departments",
      "question": "Which department detects and investigates fraud?",
      "options": [
        "Treasury",
        "Corporate banking",
        "Fraud operations",
        "Finance"
      ],
      "correct": 2,
      "explanation": "Fraud."
    },
    {
      "section": "Banking departments",
      "question": "Which department keeps the bank's records and reporting?",
      "options": [
        "Customer service",
        "Retail banking",
        "Finance and accounting",
        "Fraud operations"
      ],
      "correct": 2,
      "explanation": "Finance."
    },
    {
      "section": "Banking departments",
      "question": "Which department provides account and transaction support to customers?",
      "options": [
        "Treasury",
        "Customer service",
        "Risk management",
        "Internal audit"
      ],
      "correct": 1,
      "explanation": "Service."
    },
    {
      "section": "Correspondent banking and core banking systems",
      "question": "What is correspondent banking?",
      "options": [
        "A bank writing letters to customers",
        "A central bank programme",
        "A type of loan",
        "One bank holding an account with another, often abroad, to make and receive payments there"
      ],
      "correct": 3,
      "explanation": "Correspondent banking."
    },
    {
      "section": "Correspondent banking and core banking systems",
      "question": "What is the core banking system?",
      "options": [
        "The central software holding accounts, balances and the ledger, processing deposits, withdrawals and transfers",
        "The bank's website only",
        "The HR system",
        "A card network"
      ],
      "correct": 0,
      "explanation": "Core banking."
    },
    {
      "section": "Correspondent banking and core banking systems",
      "question": "Why is correspondent banking important for international payments?",
      "options": [
        "It sets exchange rates",
        "It issues currency",
        "It lets payments reach banks with no direct relationship",
        "It replaces SWIFT"
      ],
      "correct": 2,
      "explanation": "Reach."
    },
    {
      "section": "Practical: build a bank balance sheet",
      "question": "A new bank starts with $100,000 equity in cash. What are its total assets?",
      "options": [
        "$0",
        "$100,000",
        "$200,000",
        "$50,000"
      ],
      "correct": 1,
      "explanation": "Cash = equity."
    },
    {
      "section": "Practical: build a bank balance sheet",
      "question": "After a $50,000 deposit, what are total liabilities if there were none before?",
      "options": [
        "$150,000",
        "$0",
        "$50,000",
        "$100,000"
      ],
      "correct": 2,
      "explanation": "Deposit liability."
    },
    {
      "section": "Practical: build a bank balance sheet",
      "question": "After each step of the practical, what must you check?",
      "options": [
        "Cash equals equity",
        "Assets equal liabilities plus equity",
        "Loans equal deposits",
        "Income equals expenses"
      ],
      "correct": 1,
      "explanation": "Balance check."
    },
    {
      "section": "Front, middle and back office",
      "question": "Why does the middle office check the front office?",
      "options": [
        "To make sales",
        "To print statements",
        "To design ads",
        "To control risk and ensure compliance"
      ],
      "correct": 3,
      "explanation": "Controls."
    },
    {
      "section": "Banking departments",
      "question": "Which department manages the bank's financial risks?",
      "options": [
        "Customer service",
        "Retail banking",
        "Technology",
        "Risk management"
      ],
      "correct": 3,
      "explanation": "Risk."
    },
    {
      "section": "The bank balance sheet",
      "question": "A bank's loan losses wipe out part of its equity. Which balance sheet item absorbed the loss?",
      "options": [
        "Customer deposits",
        "Reserves at the central bank",
        "Equity (capital)",
        "Fees"
      ],
      "correct": 2,
      "explanation": "Capital absorbs."
    },
    {
      "section": "Liquidity, capital and reserves",
      "question": "Capital vs liquidity: which absorbs losses and which meets cash demands?",
      "options": [
        "Both absorb losses",
        "Liquidity absorbs losses",
        "Neither",
        "Capital absorbs losses; liquidity meets cash demands"
      ],
      "correct": 3,
      "explanation": "Distinction."
    }
  ]
};
