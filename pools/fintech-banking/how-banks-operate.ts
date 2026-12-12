import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "how-banks-operate",
  "idPrefix": "fin.ops",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"This balance sheet screen doesn't balance. Which fix makes it correct?","options":["Move deposits to liabilities; it then balances","Move deposits to equity; it then balances","Move loans to liabilities; it then balances","Nothing; assets may exceed liabilities plus equity"],"correct":0,"explanation":"A deposit is money the bank must give back, so it's a liability. With deposits as a liability, assets $800,000 = liabilities $600,000 + equity $200,000.","code":"BUG-221  Balance sheet screen\nAssets\n  Loans to customers       $800,000\n  Customer deposits        $600,000\nLiabilities\n  (none)\nEquity                     $200,000"},
    {"section":"Why should you know this?","question":"Interest income = portfolio × lending rate. If the non-paying loans earn nothing, what interest income does the bank now expect?","options":["$100,000","$80,000","$20,000","$60,000"],"correct":1,"explanation":"Only $800,000 still earns 10%, so interest income falls from $100,000 to $80,000 — why failed repayments hurt a bank's income.","code":"Loan book update\nPortfolio:              $1,000,000 at a 10% lending rate\nLoans no longer paying:   $200,000\nLoans still paying:       $800,000\nInterest now expected:    ?"},
    {"section":"Why should you know this?","question":"You're building a feature for the treasury team. Which concept from the lesson will matter most to them?","options":["Relationship managers' sales targets for the quarter","How quickly customer complaints are being closed","Liquidity: meeting cash demands as they arrive","Internal audit's independent review of controls"],"correct":2,"explanation":"Treasury manages the bank's liquidity, funding, investments and FX — the lesson's second use case is understanding what liquidity means to them."},
    {"section":"How banks earn money","question":"Which line in these flows is non-interest income for the bank?","options":["The 8% interest paid by the borrower","The 3% interest paid to the depositor","The $10,000 principal that is repaid","The $5 monthly account fee"],"correct":3,"explanation":"Account, card and transfer fees are non-interest income. The 8% is interest income, the 3% is interest expense and repaid principal isn't income at all.","code":"Depositor -> Bank       $10,000 deposit\nBank -> Depositor       3% interest per year\nBank -> Borrower        $10,000 loan\nBorrower -> Bank        8% interest plus the principal\nBank charges customer   $5 monthly account fee"},
    {"section":"How banks earn money","question":"Using the same flows, what is the bank's margin between its lending rate and its deposit rate?","options":["3 percentage points","5 percentage points","8 percentage points","11 percentage points"],"correct":1,"explanation":"The bank pays depositors 3% and charges borrowers 8%; the difference, 8 − 3 = 5 percentage points, is its margin.","code":"Depositor -> Bank       $10,000 deposit\nBank -> Depositor       3% interest per year\nBank -> Borrower        $10,000 loan\nBorrower -> Bank        8% interest plus the principal\nBank charges customer   $5 monthly account fee"},
    {"section":"How banks earn money","question":"Which statement about deposit creation matches the lesson?","options":["Banks can create unlimited deposits whenever they lend","Banks can create deposits by lending, but within limits","Deposits can never be created through a bank's lending","Only credit unions can create deposits through lending"],"correct":1,"explanation":"Banks can create deposits through lending, but they're constrained by capital, liquidity, funding, regulation and risk."},
    {"section":"How banks earn money","question":"In the lesson's flow between depositors, the bank and borrowers, what do depositors receive?","options":["Interest on the deposits they place","Principal and interest from borrowers","A share of the bank's owners' equity","The fees the bank charges on cards"],"correct":0,"explanation":"Depositors place deposits with the bank and receive interest. Borrowers repay principal and interest to the bank, not to depositors."},
    {"section":"How banks earn money","question":"What is the bank's total non-interest income for the month below?","options":["$15,000","$17,000","$18,000","$113,000"],"correct":2,"explanation":"Fees are non-interest income: $12,000 + $3,000 + $3,000 = $18,000. Interest received is interest income, so it isn't included.","code":"Monthly fees — Harbour Bank\nAccount maintenance:   4,000 accounts x $3.00\nCard fees:             1,500 cards x $2.00\nTransfer charges:      2,000 transfers x $1.50\nInterest received:     $95,000"},
    {"section":"The profitability example","question":"Using the lesson's simulator formulas, what is net interest income for these inputs?","options":["$180,000","$100,000","$80,000","$50,000"],"correct":2,"explanation":"Interest income = $2,000,000 × 9% = $180,000; interest expense = $2,000,000 × 5% = $100,000; net interest income = $80,000.","code":"Loan portfolio:     $2,000,000 (funded by an equal amount)\nLending rate:       9%\nFunding rate:       5%\nAnnual fees:        $20,000\nOperating costs:    $50,000"},
    {"section":"The profitability example","question":"With these inputs, what is the simplified profit?","options":["$50,000","$30,000","$100,000","$150,000"],"correct":0,"explanation":"Simplified profit = net interest income + fees − operating costs = $80,000 + $20,000 − $50,000 = $50,000.","code":"Loan portfolio:     $2,000,000 (funded by an equal amount)\nLending rate:       9%\nFunding rate:       5%\nAnnual fees:        $20,000\nOperating costs:    $50,000"},
    {"section":"The profitability example","question":"With these inputs, what is the interest rate spread?","options":["14 percentage points","5 percentage points","9 percentage points","4 percentage points"],"correct":3,"explanation":"Spread = lending rate − funding rate = 9% − 5% = 4 percentage points.","code":"Loan portfolio:     $2,000,000 (funded by an equal amount)\nLending rate:       9%\nFunding rate:       5%\nAnnual fees:        $20,000\nOperating costs:    $50,000"},
    {"section":"The profitability example","question":"Which line of this worked simulator run contains the mistake?","options":["The interest income line","The interest expense line","The net interest line","The operating costs line"],"correct":2,"explanation":"Net interest income is interest income minus interest expense: $100,000 − $40,000 = $60,000. Adding them carries the error into profit, which should be $40,000.","code":"Simulator run (portfolio $1,000,000, funded equally)\nInterest income  = 1,000,000 x 10% = 100,000\nInterest expense = 1,000,000 x 4%  =  40,000\nNet interest     = 100,000 + 40,000 = 140,000\nFees             = 15,000\nOperating costs  = 35,000\nProfit           = 140,000 + 15,000 - 35,000 = 120,000"},
    {"section":"The profitability example","question":"The lesson's simulator is rerun with one change: the funding rate drops to 3%. What is the new simplified profit?","options":["$40,000","$50,000","$70,000","$30,000"],"correct":1,"explanation":"Interest expense falls to $30,000, so net interest income is $70,000, and profit = $70,000 + $15,000 − $35,000 = $50,000.","code":"Portfolio:         $1,000,000 (funded by an equal amount)\nLending rate:      10%\nFunding rate:      3%   (was 4%)\nFees:              $15,000\nOperating costs:   $35,000"},
    {"section":"The profitability example","question":"Which statement about the lesson's profitability example is false?","options":["The spread is the lending rate minus the funding rate","Net interest income is interest income minus expense","Simplified profit adds fees and subtracts operating costs","The spread is measured as a percentage of the profit"],"correct":3,"explanation":"The spread is the gap between two rates, in percentage points (10% − 4% = 6 points). It isn't a share of profit."},
    {"section":"The bank balance sheet","question":"A new bank records these steps. What are its total assets after step 3?","options":["$250,000","$300,000","$330,000","$280,000"],"correct":1,"explanation":"Cash = 200,000 + 80,000 − 30,000 = $250,000, plus loans of $50,000, gives $300,000 — which equals deposits $100,000 + equity $200,000.","code":"Start:   equity of $200,000, held as cash\nStep 1:  a customer deposits $80,000 in cash\nStep 2:  the bank lends $50,000, paid into the borrower's account\nStep 3:  a customer withdraws $30,000 in cash\nCheck:   assets = liabilities + equity after each step"},
    {"section":"The bank balance sheet","question":"After step 3, what is the total of customer deposits?","options":["$50,000","$130,000","$100,000","$150,000"],"correct":2,"explanation":"The deposit adds $80,000, the loan credits the borrower's account with $50,000 and the withdrawal removes $30,000: 80,000 + 50,000 − 30,000 = $100,000.","code":"Start:   equity of $200,000, held as cash\nStep 1:  a customer deposits $80,000 in cash\nStep 2:  the bank lends $50,000, paid into the borrower's account\nStep 3:  a customer withdraws $30,000 in cash\nCheck:   assets = liabilities + equity after each step"},
    {"section":"The bank balance sheet","question":"What must equity be for this balance sheet to balance?","options":["$150,000","$50,000","$250,000","$1,050,000"],"correct":0,"explanation":"Assets total $600,000. Assets = liabilities + equity, so equity = $600,000 − $450,000 = $150,000.","code":"Bank balance sheet\nAssets\n  Cash $120,000 | Loans $380,000 | Reserves $100,000\nLiabilities\n  Customer deposits $450,000\nEquity: ?"},
    {"section":"The bank balance sheet","question":"The bank makes a $30,000 loan paid into the borrower's account. Why doesn't its cash fall?","options":["Loans are only ever recorded as equity","Cash only falls at the end of the year","The central bank pays the loan out instead","It credits the borrower's deposit account"],"correct":3,"explanation":"When the bank makes a loan it records a loan (an asset) and usually credits the borrower's deposit account (a liability). No cash leaves."},
    {"section":"The bank balance sheet","question":"Which items in this list are assets for the bank?","options":["Loans and customer deposits only","Loans, reserves and cash","Deposits, reserves and cash","Loans, deposits and reserves"],"correct":1,"explanation":"Assets are what the bank owns or is owed: loans, reserves and cash ($850,000). Deposits ($650,000) are a liability and the owners' stake ($200,000) is equity.","code":"Item                             Amount\nLoans to customers               $700,000\nCustomer deposits                $650,000\nReserves at the central bank      $90,000\nCash in vaults                    $60,000\nOwners' stake                    $200,000"},
    {"section":"Liquidity, capital and reserves","question":"Which concept describes Harbour Bank's problem this morning?","options":["Liquidity: it can't meet today's cash demands","Capital: its loss cushion has become too small","Credit allocation: it lent to the wrong people","Spread: its interest margin has become too thin"],"correct":0,"explanation":"Liquidity is the ability to meet cash demands, such as withdrawals, when they arrive. Capital is fine here; the bank is short of cash for today's requests.","code":"Harbour Bank — Monday morning\nCash and reserves available:   $2,000,000\nWithdrawal requests today:     $2,600,000\nCapital:                       well above the minimum\nLoans outstanding:             $40,000,000"},
    {"section":"Liquidity, capital and reserves","question":"The banks settle this payment using their central bank reserves. What are Bank B's reserves afterwards?","options":["$395,000","$400,000","$405,000","$895,000"],"correct":2,"explanation":"Banks use their central bank reserves to settle payments with each other. Bank A's reserves fall by $5,000 and Bank B's rise to $405,000.","code":"Payment: a Bank A customer pays $5,000 to a Bank B customer\nBank A reserves at the central bank:   $900,000\nBank B reserves at the central bank:   $400,000\nSettlement method: reserves at the central bank\nSettlement status: complete"},
    {"section":"Liquidity, capital and reserves","question":"Deciding which of these applications to approve, and on what terms, is which activity in the lesson?","options":["Liquidity management","Credit allocation","Reserve settlement","Correspondent banking"],"correct":1,"explanation":"Credit allocation is the bank deciding who gets loans and on what terms, balancing income against the risk of not being repaid.","code":"Loan applications this week\nApp  Amount    Proposed rate  Risk of not being repaid\nL1   $50,000   12%            High\nL2   $50,000   8%             Low\nL3   $50,000   6%             Very high"},
    {"section":"Liquidity, capital and reserves","question":"Which statement about capital matches the lesson?","options":["It's the cash the bank keeps for withdrawals","It's held at the central bank to settle payments","Regulators require banks to hold a minimum level","It's the gap between the lending and funding rate"],"correct":2,"explanation":"Capital is the equity cushion that absorbs losses, and regulators require minimum levels. Cash for withdrawals is liquidity, settlement uses reserves and the rate gap is the spread."},
    {"section":"Liquidity, capital and reserves","question":"In credit allocation, what does the bank weigh its interest income against?","options":["The size of its central bank reserves","The risk of the loan not being repaid","The fees it charges on current accounts","The number of branches near the borrower"],"correct":1,"explanation":"Credit allocation balances income against the risk of not being repaid."},
    {"section":"Front, middle and back office","question":"Which mapping of tasks T1–T3 to offices is correct?","options":["T1 front, T2 middle, T3 back","T1 front, T2 back, T3 middle","T1 middle, T2 front, T3 back","T1 back, T2 middle, T3 front"],"correct":0,"explanation":"Traders deal with customers and markets (front office), risk checks are middle office, and processing, settling, reconciling and recording are back office.","code":"Daily tasks — Harbour Bank\nT1  A trader buys foreign currency for a client\nT2  An analyst checks T1 against the bank's risk limits\nT3  Operations settles, reconciles and records T1\nT4  A team manages the bank's overall liquidity and FX position"},
    {"section":"Front, middle and back office","question":"Which function does task T4 belong to?","options":["Front office","Back office","Internal audit","Treasury"],"correct":3,"explanation":"Treasury manages the bank's liquidity, funding, investments and foreign exchange.","code":"Daily tasks — Harbour Bank\nT1  A trader buys foreign currency for a client\nT2  An analyst checks T1 against the bank's risk limits\nT3  Operations settles, reconciles and records T1\nT4  A team manages the bank's overall liquidity and FX position"},
    {"section":"Front, middle and back office","question":"A trader executes deals and also signs off the risk checks on those same deals. What does the lesson's split say is wrong?","options":["Settling deals belongs to the front office, not traders","Risk checks belong to the middle office, not front office","Treasury should execute every client deal on its own","Back office should approve deals before they're made"],"correct":1,"explanation":"The middle office (risk management, compliance and controls) checks the front office. A trader approving their own risk checks removes that control."},
    {"section":"Banking departments","question":"Which department should ticket #2 go to?","options":["Finance and accounting","Reconciliation","Customer service","Payment operations"],"correct":1,"explanation":"Reconciliation is the department that matches records. Finance and accounting keeps the records and reporting, but matching two sets of records is reconciliation.","code":"Ticket queue\n#1  Customer can't see yesterday's transfer in the app\n#2  Ledger totals and bank statement totals don't match\n#3  Unusual card spending pattern across 40 accounts\n#4  New rule on reporting large cash deposits\n#5  Independent review of whether loan controls work"},
    {"section":"Banking departments","question":"Which department should ticket #5 go to?","options":["Risk management","Compliance","Internal audit","Credit and lending"],"correct":2,"explanation":"Internal audit provides an independent assessment of controls. Credit and lending runs the loan process; it can't review itself independently.","code":"Ticket queue\n#1  Customer can't see yesterday's transfer in the app\n#2  Ledger totals and bank statement totals don't match\n#3  Unusual card spending pattern across 40 accounts\n#4  New rule on reporting large cash deposits\n#5  Independent review of whether loan controls work"},
    {"section":"Banking departments","question":"Which department should ticket #4 go to?","options":["Compliance","Treasury","Fraud operations","Customer service"],"correct":0,"explanation":"Compliance handles regulatory obligations and financial crime prevention — a new reporting rule is a regulatory obligation.","code":"Ticket queue\n#1  Customer can't see yesterday's transfer in the app\n#2  Ledger totals and bank statement totals don't match\n#3  Unusual card spending pattern across 40 accounts\n#4  New rule on reporting large cash deposits\n#5  Independent review of whether loan controls work"},
    {"section":"Banking departments","question":"Which statement about the bank's departments is false?","options":["Treasury looks after liquidity, funding and FX","Technology runs the systems and infrastructure","Credit and lending monitors loans once approved","Internal audit runs daily payment processing"],"correct":3,"explanation":"Payment operations handles processing and settlement. Internal audit gives an independent assessment of controls."},
    {"section":"Banking departments","question":"Which department in the lesson's table handles business financing and cash management?","options":["Retail banking","Treasury","Corporate banking","Payment operations"],"correct":2,"explanation":"Corporate banking covers business financing and cash management. Treasury manages the bank's own liquidity, funding, investments and FX."},
    {"section":"Correspondent banking and core banking systems","question":"What arrangement lets this payment reach Ohio Savings?","options":["Core banking at Kingston Bank","Credit allocation by Ohio Savings","Correspondent banking via NY Trust","Internal audit at NY Trust"],"correct":2,"explanation":"Correspondent banking is one bank holding an account with another, often abroad, so payments can reach banks with no direct relationship.","code":"Sender bank:     Kingston Bank (Jamaica)\nReceiver bank:   Ohio Savings (US)\nDirect relationship between them: none\nKingston Bank holds an account at: NY Trust (US)\nNY Trust holds an account at: Ohio Savings"},
    {"section":"Correspondent banking and core banking systems","question":"Which system is the \"?\" in this diagram?","options":["The core banking system","A correspondent bank","The treasury desk","The internal audit team"],"correct":0,"explanation":"The core banking system holds customer accounts, balances and the ledger, processes deposits, withdrawals and transfers, and most other bank systems connect to it.","code":"Mobile app     -> calls      -> ?\nCard system    -> posts to   -> ?\nPayments hub   -> posts to   -> ?\n? holds customer accounts, balances and the ledger\n? processes deposits, withdrawals and transfers"},
    {"section":"Correspondent banking and core banking systems","question":"The core banking system goes down. Based on the lesson, which work stops?","options":["Only the bank's public marketing website","Only its correspondent accounts abroad","Deposits, withdrawals and transfers","Only internal audit's review schedule"],"correct":2,"explanation":"The core banking system processes deposits, withdrawals and transfers against the accounts and ledger it holds, and most other systems depend on it."},
    {"section":"Correspondent banking and core banking systems","question":"A Jamaican bank with no US presence needs to make and receive US payments. Which approach does the lesson describe?","options":["Ask the central bank to hold its customers' US accounts","Hold an account with a US bank to pay and receive there","Run its core banking system on servers based in the US","Have internal audit approve each US payment one by one"],"correct":1,"explanation":"Correspondent banking is one bank holding an account with another, often in another country, so it can make and receive payments there."},
    {"section":"Practical: build a bank balance sheet","question":"These are the practical's steps. What are total assets after step 3?","options":["$140,000","$170,000","$180,000","$200,000"],"correct":1,"explanation":"Cash = 100,000 + 50,000 − 10,000 = $140,000, plus the $30,000 loan = $170,000, which equals deposits $70,000 + equity $100,000.","code":"Start:   new bank with $100,000 of equity in cash\nStep 1:  customer deposit of $50,000\nStep 2:  withdrawal of $10,000\nStep 3:  loan of $30,000 paid into the borrower's account\nCheck:   assets = liabilities + equity after each step"},
    {"section":"Practical: build a bank balance sheet","question":"After step 3, what are total customer deposits?","options":["$40,000","$80,000","$30,000","$70,000"],"correct":3,"explanation":"50,000 − 10,000 = $40,000 after step 2; the loan credits the borrower's account with $30,000, giving $70,000.","code":"Start:   new bank with $100,000 of equity in cash\nStep 1:  customer deposit of $50,000\nStep 2:  withdrawal of $10,000\nStep 3:  loan of $30,000 paid into the borrower's account\nCheck:   assets = liabilities + equity after each step"},
    {"section":"Practical: build a bank balance sheet","question":"Which check line is correct straight after step 2?","options":["$150,000 = $50,000 + $100,000","$140,000 = $40,000 + $100,000","$140,000 = $50,000 + $90,000","$130,000 = $30,000 + $100,000"],"correct":1,"explanation":"After the withdrawal, cash (the only asset) is $140,000, deposits are $40,000 and equity is unchanged at $100,000.","code":"Start:   new bank with $100,000 of equity in cash\nStep 1:  customer deposit of $50,000\nStep 2:  withdrawal of $10,000\nStep 3:  loan of $30,000 paid into the borrower's account\nCheck:   assets = liabilities + equity after each step"},
    {"section":"Practical: build a bank balance sheet","question":"The practical asks you to explain why a cash deposit raises both cash and liabilities. Which explanation is right?","options":["The deposit is income, so it raises cash and equity","The bank owns the deposit, so it is an asset twice","The bank gains cash but must pay the money back","The deposit is a loan the bank made to the customer"],"correct":2,"explanation":"The cash is an asset the bank now holds, and the deposit is money the bank must give back, so it's a liability. Both rise by the same amount."},
  ] as SeedQuestion[]).map(retireAt([1,2,3,6,7,16,23,25,26,27,42,44,46,47,49])),
};
