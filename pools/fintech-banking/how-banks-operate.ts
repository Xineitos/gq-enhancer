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
      "options": ["Deposits should be shown as equity", "Deposits should be shown as income", "Nothing is wrong with that", "Deposits are a liability for the bank"],
      "correct": 3,
      "explanation": "Use case 3."
    },
    {
      "section": "Why should you know this?",
      "question": "Why does a bank care so much about failed loan repayments?",
      "options": ["They increase the bank's profit", "They don't affect the bank at all", "They only affect marketing plans", "They cut interest income and capital"],
      "correct": 3,
      "explanation": "Use case 1."
    },
    {
      "section": "How banks earn money",
      "question": "What is a bank's main source of income?",
      "options": ["Selling branches to other banks", "Printing money for its customers", "Interest: charging more than it pays", "Grants from the government"],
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
      "options": ["The bank's capital", "The margin or spread", "The bank's reserve", "The bank's liquidity"],
      "correct": 1,
      "explanation": "Spread."
    },
    {
      "section": "How banks earn money",
      "question": "What constrains a bank's ability to create deposits through lending?",
      "options": ["Nothing at all — it's unlimited", "Only the number of branches it runs", "Only the number of staff it employs", "Capital, liquidity, funding, rules, risk"],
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
      "options": ["Interest income from the bank's loans", "Credit losses, tax and other expenses", "Fees that are charged to customers", "Operating costs of the bank's branches"],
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
      "options": ["The bank owns the deposited money", "It's income for the bank", "The bank must give the money back", "It's part of the bank's equity"],
      "correct": 2,
      "explanation": "Owed to customer."
    },
    {
      "section": "The bank balance sheet",
      "question": "What is equity?",
      "options": ["The owners' stake, which absorbs losses", "Customer deposits held by the bank", "Loans the bank has made", "Reserves held at the central bank"],
      "correct": 0,
      "explanation": "Equity."
    },
    {
      "section": "The bank balance sheet",
      "question": "A customer deposits $500 cash. What happens on the bank's balance sheet?",
      "options": ["Equity increases by $500", "Loans increase by $500", "Nothing changes on the balance sheet", "Cash and deposits both rise by $500"],
      "correct": 3,
      "explanation": "Both sides."
    },
    {
      "section": "The bank balance sheet",
      "question": "The bank makes a $1,000 loan paid into the borrower's account. What changes?",
      "options": ["Cash and equity both fall by $1,000", "Only equity rises by $1,000", "Nothing changes on the balance sheet", "Loans and deposits both rise by $1,000"],
      "correct": 3,
      "explanation": "Loan creation."
    },
    {
      "section": "The bank balance sheet",
      "question": "A customer withdraws $200 cash. What happens?",
      "options": ["Equity falls by $200 on the balance sheet", "Loans fall by $200 on the balance sheet", "Cash and deposits both fall by $200", "Total assets rise by $200 overall"],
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
      "options": ["The owners' stake held in the bank", "Meeting cash demands as they arrive", "The bank's profit for the full year", "The number of branches the bank runs"],
      "correct": 1,
      "explanation": "Liquidity."
    },
    {
      "section": "Liquidity, capital and reserves",
      "question": "What is capital?",
      "options": ["Customer deposits held by the bank", "Cash loaded into the bank's ATMs", "The equity cushion that absorbs losses", "Loan applications waiting for approval"],
      "correct": 2,
      "explanation": "Capital."
    },
    {
      "section": "Liquidity, capital and reserves",
      "question": "What do banks use their central bank reserves for?",
      "options": ["Paying staff salaries each month", "Funding marketing campaigns", "Printing new cards for customers", "Settling payments with other banks"],
      "correct": 3,
      "explanation": "Reserves."
    },
    {
      "section": "Liquidity, capital and reserves",
      "question": "What is credit allocation?",
      "options": ["Allocating desks to staff in branches", "Deciding who gets loans and on what terms", "Printing money for the economy", "Setting tax rates for borrowers"],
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
      "options": ["A bank writing letters to its customers", "A central bank programme for lending", "A type of loan between banks", "A bank's account at another bank, to pay there"],
      "correct": 3,
      "explanation": "Correspondent banking."
    },
    {
      "section": "Correspondent banking and core banking systems",
      "question": "What is the core banking system?",
      "options": ["The core software for accounts and the ledger", "The bank's public website, and nothing more", "The HR system that pays the bank's staff", "A card network that routes card payments"],
      "correct": 0,
      "explanation": "Core banking."
    },
    {
      "section": "Correspondent banking and core banking systems",
      "question": "Why is correspondent banking important for international payments?",
      "options": ["It sets the exchange rates for currencies", "It issues currency for foreign banks", "It lets payments reach banks with no direct link", "It replaces SWIFT for international payments"],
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
      "options": ["Cash equals the bank's equity", "Assets = liabilities + equity", "Loans equal the deposits held", "Income equals total expenses"],
      "correct": 1,
      "explanation": "Balance check."
    },
    {
      "section": "Front, middle and back office",
      "question": "Why does the middle office check the front office?",
      "options": ["To make more sales for the bank", "To print customer statements", "To design adverts for products", "To control risk and ensure compliance"],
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
      "options": ["Both absorb losses equally well", "Liquidity absorbs the losses", "Neither absorbs any losses", "Capital: losses; liquidity: cash"],
      "correct": 3,
      "explanation": "Distinction."
    }
  ]
};
