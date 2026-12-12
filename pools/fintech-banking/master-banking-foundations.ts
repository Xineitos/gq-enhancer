import type { MasterPool, MasterSeedQuestion } from "../types";

// 2026-12-12: all 120 original questions retired (kept so ids keep their positions) and replaced by
// harder, lesson-only questions — two thirds code snippets, verified by running them.
const retireFirst = (n: number) => (q: MasterSeedQuestion, i: number): MasterSeedQuestion =>
  i < n ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "fintech-banking",
  "domain": "banking-foundations",
  "idPrefix": "fin.m.found",
  "questions": ([
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Types of banks",
      "question": "A Jamaican shopper opens a savings account and applies for a car loan at the same institution. What kind of institution is this most likely?",
      "options": [
        "The central bank",
        "A commercial bank",
        "An investment bank",
        "A card network"
      ],
      "correct": 1,
      "explanation": "Deposits and loans."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Types of banks",
      "question": "The government needs to issue new banknotes and adjust monetary policy. Which institution acts?",
      "options": [
        "A commercial bank",
        "A credit union",
        "A fintech",
        "The central bank"
      ],
      "correct": 3,
      "explanation": "Monetary authority."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Types of banks",
      "question": "A manufacturer wants advice on acquiring a competitor and raising capital. Who would it call?",
      "options": [
        "An investment bank",
        "A credit union",
        "The central bank",
        "A neobank"
      ],
      "correct": 0,
      "explanation": "Corporate finance."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Types of banks",
      "question": "A bank's team handles payroll accounts and lending for local businesses. Which part of the bank is this?",
      "options": [
        "Retail banking",
        "Central banking",
        "Investment banking",
        "Corporate banking"
      ],
      "correct": 3,
      "explanation": "Business clients."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Types of banks",
      "question": "Two commercial banks need to settle what they owe each other at the end of the day. Where do they usually do it?",
      "options": ["Through a credit union they both belong to", "Through their reserves at the central bank", "Through a fintech app that both banks use", "In cash, carried between their branches"],
      "correct": 1,
      "explanation": "Settlement."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Other financial institutions",
      "question": "A teachers' cooperative pools members' savings and lends to members at low rates. What is it?",
      "options": [
        "An investment bank",
        "A central bank",
        "A card network",
        "A credit union"
      ],
      "correct": 3,
      "explanation": "Member-owned."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Other financial institutions",
      "question": "An app lets you hold money and get a card, but the deposits are held by a licensed partner bank. What is the app?",
      "options": [
        "A central bank",
        "A neobank",
        "A credit union",
        "A clearing house"
      ],
      "correct": 1,
      "explanation": "Partner bank."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Other financial institutions",
      "question": "A remittance company sends money abroad but has no full banking licence. What category does it fall into?",
      "options": ["A licensed commercial bank", "The country's central bank", "A non-bank financial institution", "An investment bank that trades"],
      "correct": 2,
      "explanation": "Non-bank."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Other financial institutions",
      "question": "A licensed bank operates with no branches, only through its app. What is it?",
      "options": [
        "A credit union",
        "A digital bank",
        "A central bank",
        "A clearing house"
      ],
      "correct": 1,
      "explanation": "Digital bank."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Other financial institutions",
      "question": "A start-up builds a budgeting app that connects to customers' bank accounts. What is it?",
      "options": [
        "A fintech",
        "A central bank",
        "A commercial bank",
        "An investment bank"
      ],
      "correct": 0,
      "explanation": "Fintech."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Money and its functions",
      "question": "A farmer sells crops for cash and uses it to buy fertiliser. Which function of money is at work?",
      "options": [
        "Store of value",
        "Unit of account",
        "Intermediation",
        "Medium of exchange"
      ],
      "correct": 3,
      "explanation": "Exchange."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Money and its functions",
      "question": "A family keeps money aside to pay for university in four years. Which function?",
      "options": [
        "Store of value",
        "Unit of account",
        "Medium of exchange",
        "Settlement"
      ],
      "correct": 0,
      "explanation": "Storage."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Money and its functions",
      "question": "A loan agreement states the debt as JMD 500,000. Which function does that use?",
      "options": [
        "Medium of exchange",
        "Store of value",
        "Unit of account",
        "Clearing"
      ],
      "correct": 2,
      "explanation": "Measuring."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Financial intermediaries and regulation",
      "question": "A bank takes savers' deposits and lends them to home buyers. What role is the bank playing?",
      "options": [
        "Financial intermediary",
        "Monetary authority",
        "Card network",
        "Clearing house"
      ],
      "correct": 0,
      "explanation": "Intermediation."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Financial intermediaries and regulation",
      "question": "A regulator requires banks to keep enough equity to absorb losses. Which rule area is this?",
      "options": [
        "Marketing",
        "Capital",
        "Branch design",
        "Card colours"
      ],
      "correct": 1,
      "explanation": "Capital rules."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Financial intermediaries and regulation",
      "question": "A regulator requires banks to check customers' identity and report suspicious activity. Which rule area?",
      "options": ["Financial crime prevention", "Liquidity requirements", "Product pricing rules", "Advertising standards"],
      "correct": 0,
      "explanation": "Financial crime."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "Financial intermediaries and regulation",
      "question": "A fintech launches in the US after succeeding in Jamaica. Why must it re-check its rules?",
      "options": [
        "Regulatory arrangements vary by country",
        "Rules are identical everywhere",
        "Fintechs aren't regulated",
        "Only the logo changes"
      ],
      "correct": 0,
      "explanation": "Country rules."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "The financial ecosystem",
      "question": "You design a bill-pay app. Which participant's infrastructure will actually move the money between banks?",
      "options": [
        "The central bank's website",
        "The app store",
        "Payment infrastructure",
        "A credit bureau"
      ],
      "correct": 2,
      "explanation": "Payment rails."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "The financial ecosystem",
      "question": "In the ecosystem diagram, which participant sits above both commercial banks and payment infrastructure?",
      "options": [
        "Fintech companies",
        "The central bank",
        "Individuals",
        "Other financial institutions"
      ],
      "correct": 1,
      "explanation": "Top of diagram."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "The financial ecosystem",
      "question": "A fintech wants to offer accounts. Which participant must it usually work with, according to the ecosystem?",
      "options": [
        "The central bank only",
        "Only individuals",
        "No one",
        "Commercial banks"
      ],
      "correct": 3,
      "explanation": "Banks."
    },
    {
      "topic": "introduction-to-banking-and-financial-services",
      "section": "The financial ecosystem",
      "question": "Which participants interact directly with individuals and businesses in the diagram?",
      "options": ["Only the central bank, directly", "Banks, fintechs and other institutions", "Only the payment infrastructure", "No one — they all work indirectly"],
      "correct": 1,
      "explanation": "Customer-facing."
    },
    {
      "topic": "how-banks-operate",
      "section": "The profitability example",
      "question": "A bank has a $2,000,000 loan portfolio at 8%, funded at 3%. What is net interest income?",
      "options": [
        "$160,000",
        "$60,000",
        "$220,000",
        "$100,000"
      ],
      "correct": 3,
      "explanation": "160k − 60k."
    },
    {
      "topic": "how-banks-operate",
      "section": "The profitability example",
      "question": "Using the course's numbers, operating costs rise from $35,000 to $50,000. What's the new simplified profit?",
      "options": [
        "$25,000",
        "$40,000",
        "$55,000",
        "$10,000"
      ],
      "correct": 0,
      "explanation": "60 + 15 − 50."
    },
    {
      "topic": "how-banks-operate",
      "section": "The profitability example",
      "question": "Using the course's numbers, fees rise to $30,000. What's the simplified profit?",
      "options": [
        "$40,000",
        "$70,000",
        "$25,000",
        "$55,000"
      ],
      "correct": 3,
      "explanation": "60 + 30 − 35."
    },
    {
      "topic": "how-banks-operate",
      "section": "The profitability example",
      "question": "A bank lends at 12% and pays depositors 5%. What's the spread?",
      "options": [
        "7 percentage points",
        "17 percentage points",
        "5 percentage points",
        "12 percentage points"
      ],
      "correct": 0,
      "explanation": "12 − 5."
    },
    {
      "topic": "how-banks-operate",
      "section": "The profitability example",
      "question": "Why is the course's $40,000 profit called 'simplified'?",
      "options": ["It includes every income and expense", "It excludes credit losses, tax and other costs", "It's always overstated by about half", "It ignores interest income entirely"],
      "correct": 1,
      "explanation": "Simplification."
    },
    {
      "topic": "how-banks-operate",
      "section": "How banks earn money",
      "question": "A bank waives all account fees. Which income does it lose?",
      "options": [
        "Non-interest income",
        "Interest income",
        "Equity",
        "Reserves"
      ],
      "correct": 0,
      "explanation": "Fees."
    },
    {
      "topic": "how-banks-operate",
      "section": "How banks earn money",
      "question": "Many borrowers stop repaying. What happens to the bank's interest income?",
      "options": [
        "It rises",
        "It's unaffected",
        "It doubles",
        "It falls"
      ],
      "correct": 3,
      "explanation": "Credit losses."
    },
    {
      "topic": "how-banks-operate",
      "section": "The bank balance sheet",
      "question": "A customer deposits $10,000. Which two balance sheet lines increase?",
      "options": ["Equity and loans both increase", "Loans and fee income both increase", "Cash and customer deposits both increase", "Nothing changes on the balance sheet"],
      "correct": 2,
      "explanation": "Deposit."
    },
    {
      "topic": "how-banks-operate",
      "section": "The bank balance sheet",
      "question": "The bank lends $20,000 by crediting the borrower's account. Which two lines increase?",
      "options": ["Cash and equity both increase", "Equity and fee income both increase", "Loans and customer deposits both increase", "Nothing changes on the balance sheet"],
      "correct": 2,
      "explanation": "Loan."
    },
    {
      "topic": "how-banks-operate",
      "section": "The bank balance sheet",
      "question": "A borrower repays $5,000 principal from their deposit account. What happens?",
      "options": ["Loans and deposits both fall", "Equity rises by $5,000", "Cash doubles on the balance sheet", "Nothing changes for the bank"],
      "correct": 0,
      "explanation": "Repayment."
    },
    {
      "topic": "how-banks-operate",
      "section": "The bank balance sheet",
      "question": "Assets are $500m and liabilities are $450m. What is equity?",
      "options": [
        "$950m",
        "$450m",
        "$50m",
        "$500m"
      ],
      "correct": 2,
      "explanation": "A − L."
    },
    {
      "topic": "how-banks-operate",
      "section": "The bank balance sheet",
      "question": "A developer labels customer deposits as 'bank assets' in a report. What should be corrected?",
      "options": ["Nothing — deposits are assets", "They should be shown as equity", "They should be shown as income", "Deposits are the bank's liabilities"],
      "correct": 3,
      "explanation": "Classification."
    },
    {
      "topic": "how-banks-operate",
      "section": "Liquidity, capital and reserves",
      "question": "A rumour causes many customers to withdraw at once. Which resource is tested?",
      "options": [
        "Equity only",
        "Liquidity",
        "Branding",
        "Interest rates"
      ],
      "correct": 1,
      "explanation": "Liquidity."
    },
    {
      "topic": "how-banks-operate",
      "section": "Liquidity, capital and reserves",
      "question": "A big loan default wipes out part of the bank's equity. Which buffer absorbed the loss?",
      "options": [
        "Liquidity",
        "Capital",
        "Reserves only",
        "Deposits"
      ],
      "correct": 1,
      "explanation": "Capital."
    },
    {
      "topic": "how-banks-operate",
      "section": "Liquidity, capital and reserves",
      "question": "A bank decides to lend more to small businesses and less to property. What is this decision?",
      "options": [
        "Credit allocation",
        "Clearing",
        "Settlement",
        "Tokenization"
      ],
      "correct": 0,
      "explanation": "Allocation."
    },
    {
      "topic": "how-banks-operate",
      "section": "Liquidity, capital and reserves",
      "question": "Why must a bank keep reserves at the central bank?",
      "options": ["To pay its staff every month", "To fund its advertising budget", "To settle payments with other banks", "To pay for printing new cards"],
      "correct": 2,
      "explanation": "Reserves."
    },
    {
      "topic": "how-banks-operate",
      "section": "Front, middle and back office",
      "question": "A trader books a currency deal. Which office is the trader in?",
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
      "topic": "how-banks-operate",
      "section": "Front, middle and back office",
      "question": "A team checks that the trader's deal is within risk limits. Which office?",
      "options": [
        "Front office",
        "Back office",
        "Middle office",
        "Customer service"
      ],
      "correct": 2,
      "explanation": "Middle."
    },
    {
      "topic": "how-banks-operate",
      "section": "Front, middle and back office",
      "question": "A team settles and records the deal. Which office?",
      "options": [
        "Front office",
        "Middle office",
        "Treasury",
        "Back office"
      ],
      "correct": 3,
      "explanation": "Back."
    },
    {
      "topic": "how-banks-operate",
      "section": "Banking departments",
      "question": "A customer complains their transfer is missing. Which department takes the first call?",
      "options": [
        "Treasury",
        "Customer service",
        "Internal audit",
        "Corporate banking"
      ],
      "correct": 1,
      "explanation": "Service."
    },
    {
      "topic": "how-banks-operate",
      "section": "Banking departments",
      "question": "A team checks that the ledger matches the card processor's report every day. Which department?",
      "options": [
        "Retail banking",
        "Treasury",
        "Reconciliation",
        "Marketing"
      ],
      "correct": 2,
      "explanation": "Matching."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "Deposit accounts",
      "question": "A small shop needs an account for daily card receipts and supplier payments. Which account fits?",
      "options": ["A fixed deposit account", "A current (checking) account", "A mortgage account", "A prepaid card account"],
      "correct": 1,
      "explanation": "Everyday account."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "Deposit accounts",
      "question": "A retiree wants a guaranteed rate for 12 months and won't touch the money. Which product?",
      "options": [
        "A current account",
        "A fixed deposit",
        "A credit card",
        "A digital wallet"
      ],
      "correct": 1,
      "explanation": "Term."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "Deposit accounts",
      "question": "A student wants to earn some interest but keep access to the money. Which account?",
      "options": [
        "A mortgage",
        "A fixed deposit with penalties",
        "A savings account",
        "A commercial loan"
      ],
      "correct": 2,
      "explanation": "Savings."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "Loans and cards",
      "question": "A family buys a house with a 25-year loan secured on the property. What is it?",
      "options": [
        "A mortgage",
        "A personal loan",
        "A prepaid card",
        "A commercial loan"
      ],
      "correct": 0,
      "explanation": "Mortgage."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "Loans and cards",
      "question": "A parent loads $50 onto a card for their teenager to spend. Which card type?",
      "options": [
        "Credit",
        "Debit",
        "Prepaid",
        "Corporate credit"
      ],
      "correct": 2,
      "explanation": "Prepaid."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "Loans and cards",
      "question": "A customer pays at a shop and the money leaves their checking account. Which card?",
      "options": [
        "Credit",
        "Prepaid",
        "Debit",
        "Gift card"
      ],
      "correct": 2,
      "explanation": "Debit."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "Loans and cards",
      "question": "A customer buys a laptop now and pays the bill at month end. Which card?",
      "options": [
        "Debit",
        "Credit",
        "Prepaid",
        "ATM card"
      ],
      "correct": 1,
      "explanation": "Credit."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "Loans and cards",
      "question": "A customer pays with their phone using stored card credentials. What are they using?",
      "options": [
        "A fixed deposit",
        "A mortgage",
        "A digital wallet",
        "A cheque"
      ],
      "correct": 2,
      "explanation": "Wallet."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "The account lifecycle",
      "question": "A new customer uploads ID but it hasn't been checked yet. Which lifecycle stage are they in?",
      "options": [
        "Verification",
        "Active use",
        "Closure",
        "Freeze"
      ],
      "correct": 0,
      "explanation": "Verification."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "The account lifecycle",
      "question": "An account under fraud investigation must not send money but must keep its balance. What is applied?",
      "options": [
        "Closure",
        "Opening",
        "A fixed deposit",
        "A freeze"
      ],
      "correct": 3,
      "explanation": "Freeze."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "The account lifecycle",
      "question": "A customer closes their account with $25 left. What must happen first?",
      "options": [
        "The $25 is kept by the bank",
        "Nothing",
        "The account is frozen forever",
        "The balance is settled (paid out)"
      ],
      "correct": 3,
      "explanation": "Closure."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "The account lifecycle",
      "question": "An account is opened before identity verification is complete. What rule was broken?",
      "options": ["None — opening first is allowed", "Verification must happen before opening", "The account closure rules", "The interest rate rules"],
      "correct": 1,
      "explanation": "Order."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "Ownership, permissions and restrictions",
      "question": "A couple wants both of them to own one account. What ownership type?",
      "options": [
        "Business ownership",
        "Single ownership",
        "No ownership",
        "Joint ownership"
      ],
      "correct": 3,
      "explanation": "Joint."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "Ownership, permissions and restrictions",
      "question": "A business lets its bookkeeper view the account but not make payments. What controls this?",
      "options": [
        "Ownership",
        "Interest",
        "Permissions",
        "The ledger"
      ],
      "correct": 2,
      "explanation": "Permissions."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "Ownership, permissions and restrictions",
      "question": "A $500 daily ATM limit stops a $700 withdrawal. What blocked it?",
      "options": [
        "A freeze",
        "Closure",
        "A chargeback",
        "A restriction"
      ],
      "correct": 3,
      "explanation": "Restriction."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "Ownership, permissions and restrictions",
      "question": "The app hides the 'send money' button on a frozen account, but the API still accepts payments. What's wrong?",
      "options": ["Nothing — hiding the button is enough", "The freeze isn't enforced on every transaction", "The button is simply too small to notice", "The account has already been closed"],
      "correct": 1,
      "explanation": "Enforcement."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "Interest, fees and balances",
      "question": "Ledger balance $2,000; a $300 hotel hold and a $100 pending debit. Available balance?",
      "options": [
        "$2,000",
        "$1,600",
        "$2,400",
        "$1,700"
      ],
      "correct": 1,
      "explanation": "2000 − 400."
    },
    {
      "topic": "banking-products-and-customer-accounts",
      "section": "Interest, fees and balances",
      "question": "A customer's statement shows $500 but the app says $380 available. What's the most likely reason?",
      "options": ["Interest earned since the statement", "A $120 hold or pending debit", "A deposit that hasn't cleared yet", "A fee refund still being processed"],
      "correct": 1,
      "explanation": "Holds."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Ways to classify transactions",
      "question": "A customer pays their electricity bill from a banking app to the utility's account at another bank. Classify it.",
      "options": ["Non-monetary, on-us, branch channel", "Monetary, customer debit, off-us, push, mobile", "Pull, branch, cross-border, batch", "A balance inquiry, with no money moved"],
      "correct": 1,
      "explanation": "Classification."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Ways to classify transactions",
      "question": "A gym collects a monthly fee from a member's account under a mandate. Which initiation type?",
      "options": [
        "Push",
        "On-us",
        "Non-monetary",
        "Pull"
      ],
      "correct": 3,
      "explanation": "Pull."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Ways to classify transactions",
      "question": "An employee's salary arrives from the employer's bank in the same country. Which geography?",
      "options": [
        "Cross-border",
        "Domestic",
        "On-us",
        "Offline"
      ],
      "correct": 1,
      "explanation": "Domestic."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Ways to classify transactions",
      "question": "A US company pays a Jamaican freelancer. Which geography?",
      "options": [
        "Domestic",
        "On-us",
        "Non-monetary",
        "Cross-border"
      ],
      "correct": 3,
      "explanation": "Cross-border."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Ways to classify transactions",
      "question": "A customer withdraws cash at their own bank's ATM. Which institution classification?",
      "options": [
        "Off-us",
        "Cross-border",
        "On-us",
        "Pull"
      ],
      "correct": 2,
      "explanation": "On-us."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Ways to classify transactions",
      "question": "A partner app moves money through the bank's API. Which channel?",
      "options": [
        "Branch",
        "ATM",
        "API",
        "POS"
      ],
      "correct": 2,
      "explanation": "API."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Ways to classify transactions",
      "question": "Insurance premiums debited on the 1st of every month. Which frequency?",
      "options": [
        "Recurring",
        "One-time",
        "Scheduled once",
        "Batch only"
      ],
      "correct": 0,
      "explanation": "Recurring."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Monetary and non-monetary transactions",
      "question": "A customer updates their email address in the app. Should this create a ledger entry?",
      "options": [
        "Yes",
        "Only on weekends",
        "Only for joint accounts",
        "No, it's non-monetary"
      ],
      "correct": 3,
      "explanation": "Non-monetary."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Monetary and non-monetary transactions",
      "question": "A customer checks their balance at an ATM. Which type of transaction?",
      "options": [
        "Monetary",
        "Debit",
        "Credit",
        "Non-monetary"
      ],
      "correct": 3,
      "explanation": "Inquiry."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Monetary and non-monetary transactions",
      "question": "From the customer's view, a salary payment arriving is what?",
      "options": [
        "A debit",
        "Non-monetary",
        "A chargeback",
        "A credit"
      ],
      "correct": 3,
      "explanation": "Credit."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Common transaction types",
      "question": "A customer sets up a fixed $200 monthly transfer to their landlord themselves. Which type?",
      "options": [
        "Standing order",
        "Direct debit",
        "Chargeback",
        "Interest posting"
      ],
      "correct": 0,
      "explanation": "Customer instruction."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Common transaction types",
      "question": "A phone company collects varying bill amounts from the customer's account with permission. Which type?",
      "options": [
        "Standing order",
        "Direct debit",
        "Wire",
        "Refund"
      ],
      "correct": 1,
      "explanation": "Collection."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Common transaction types",
      "question": "A company pays 500 suppliers through an ACH file it sends. Which ACH type?",
      "options": [
        "ACH debit",
        "ACH credit",
        "Chargeback",
        "Reversal"
      ],
      "correct": 1,
      "explanation": "Sender initiates."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Common transaction types",
      "question": "A customer deposits cash over the counter. Which type?",
      "options": [
        "Cash deposit",
        "Cash withdrawal",
        "Direct debit",
        "Interest posting"
      ],
      "correct": 0,
      "explanation": "Deposit."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "More transaction types",
      "question": "A bank pays out a newly approved $10,000 personal loan into the borrower's account. Which type?",
      "options": [
        "Loan repayment",
        "Payroll",
        "Refund",
        "Loan disbursement"
      ],
      "correct": 3,
      "explanation": "Disbursement."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "More transaction types",
      "question": "A customer pays $300, of which $250 is principal and $50 interest. Which type?",
      "options": [
        "Loan disbursement",
        "Loan repayment",
        "Fee assessment",
        "Interest posting"
      ],
      "correct": 1,
      "explanation": "Repayment."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "More transaction types",
      "question": "At month end, the bank adds $2.10 interest to savings accounts. Which type?",
      "options": [
        "Fee assessment",
        "Refund",
        "Interest posting",
        "Reversal"
      ],
      "correct": 2,
      "explanation": "Interest."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "More transaction types",
      "question": "A customer converts USD to JMD in the app. Which type?",
      "options": [
        "Foreign exchange",
        "Chargeback",
        "Balance inquiry",
        "Payroll"
      ],
      "correct": 0,
      "explanation": "FX."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "More transaction types",
      "question": "A card network rules that a disputed purchase must be returned to the cardholder. Which type?",
      "options": [
        "Refund",
        "Interest posting",
        "Chargeback",
        "Standing order"
      ],
      "correct": 2,
      "explanation": "Chargeback."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Refunds versus reversals",
      "question": "An online shop returns $40 for a returned item. Which type?",
      "options": [
        "Reversal",
        "Chargeback",
        "Interest posting",
        "Refund"
      ],
      "correct": 3,
      "explanation": "Merchant returns."
    },
    {
      "topic": "introduction-to-financial-transactions",
      "section": "Refunds versus reversals",
      "question": "A transfer posted by mistake is offset by an opposite entry the same day. Which type?",
      "options": [
        "Reversal",
        "Refund",
        "Chargeback",
        "Payroll"
      ],
      "correct": 0,
      "explanation": "Offset."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "The transaction lifecycle",
      "question": "A transfer is submitted, then fails because the destination account number has an invalid format. At which stage did it fail?",
      "options": [
        "Settlement",
        "Notification",
        "Validation",
        "Reconciliation"
      ],
      "correct": 2,
      "explanation": "Format checks."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "The transaction lifecycle",
      "question": "A payment is blocked because the recipient is on a sanctions list. Which stage?",
      "options": [
        "Routing",
        "Risk and compliance",
        "Clearing",
        "Notification"
      ],
      "correct": 1,
      "explanation": "Screening."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "The transaction lifecycle",
      "question": "The system decides an interbank transfer should go via the instant payment rail. Which stage?",
      "options": [
        "Authentication",
        "Posting",
        "Routing",
        "Reconciliation"
      ],
      "correct": 2,
      "explanation": "Routing."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "The transaction lifecycle",
      "question": "Banks work out the net amounts they owe each other for the day's payments. Which stage?",
      "options": [
        "Settlement",
        "Authorization",
        "Validation",
        "Clearing"
      ],
      "correct": 3,
      "explanation": "Clearing."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "The transaction lifecycle",
      "question": "Banks move the net amounts between their central bank accounts. Which stage?",
      "options": [
        "Settlement",
        "Clearing",
        "Routing",
        "Validation"
      ],
      "correct": 0,
      "explanation": "Settlement."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "The transaction lifecycle",
      "question": "Overnight, operations match the day's processor file against the ledger. Which stage?",
      "options": [
        "Authorization",
        "Routing",
        "Reconciliation",
        "Initiation"
      ],
      "correct": 2,
      "explanation": "Matching."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "The transaction lifecycle",
      "question": "The customer receives a push message saying 'Transfer complete'. Which stage?",
      "options": ["Validation of the details", "Clearing between the banks", "Authentication of the user", "Notification and reporting"],
      "correct": 3,
      "explanation": "Notify."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "The transaction lifecycle",
      "question": "Which stage records the debit and credit entries in the ledger?",
      "options": [
        "Routing",
        "Authentication",
        "Execution and posting",
        "Initiation"
      ],
      "correct": 2,
      "explanation": "Posting."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "Authentication versus authorization",
      "question": "A customer enters the right password but tries to send more than their limit. What happens?",
      "options": ["Authentication fails for the user", "Authenticated, but not authorized", "The payment is allowed anyway", "The account is closed for safety"],
      "correct": 1,
      "explanation": "Different checks."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "Authentication versus authorization",
      "question": "A fraudster uses a stolen one-time code to log in. Which control was defeated?",
      "options": [
        "Authorization",
        "Authentication",
        "Clearing",
        "Settlement"
      ],
      "correct": 1,
      "explanation": "Authentication."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "Authentication versus authorization",
      "question": "The system approves a $50 purchase because funds and limits allow it. Which step?",
      "options": [
        "Authentication",
        "Clearing",
        "Authorization",
        "Notification"
      ],
      "correct": 2,
      "explanation": "Authorization."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "Limits, screening and holds",
      "question": "A $120 restaurant authorization places a hold. The meal is captured at $140 with tip. What happens to the hold?",
      "options": ["It stays forever on the account", "It's doubled to cover the tip", "It's ignored by the bank", "It's replaced by the final posting"],
      "correct": 3,
      "explanation": "Hold release."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "Limits, screening and holds",
      "question": "A customer sees money 'missing' after a cancelled hotel booking. What's the likely reason?",
      "options": ["The money was stolen from the account", "Interest was charged on the booking", "A cancellation fee was posted", "The hold hasn't been released yet"],
      "correct": 3,
      "explanation": "Pending hold."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "Limits, screening and holds",
      "question": "Which balance does a hold reduce?",
      "options": [
        "Ledger balance",
        "Equity",
        "Available balance",
        "Credit score"
      ],
      "correct": 2,
      "explanation": "Available."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "Limits, screening and holds",
      "question": "A $3,000 transfer exceeds the $2,000 mobile channel limit but not the branch limit. What does this show?",
      "options": [
        "Limits are always global",
        "Limits can be set per channel",
        "The branch is broken",
        "Limits don't exist"
      ],
      "correct": 1,
      "explanation": "Channel limits."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "Posting, clearing and settlement",
      "question": "A merchant sees 'approved' at 2 pm but the money arrives two days later. Why?",
      "options": ["The bank forgot to send the payment", "The customer's card was fake", "Approval means no payment is due", "Clearing and settlement come after approval"],
      "correct": 3,
      "explanation": "Settlement later."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "Posting, clearing and settlement",
      "question": "Which step actually moves money between the merchant's bank and the cardholder's bank?",
      "options": [
        "Settlement",
        "Authorization",
        "Clearing",
        "Validation"
      ],
      "correct": 0,
      "explanation": "Settlement."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "Posting, clearing and settlement",
      "question": "Which step updates the customer's ledger balance?",
      "options": [
        "Authentication",
        "Routing",
        "Notification",
        "Posting"
      ],
      "correct": 3,
      "explanation": "Posting."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "Completion, failure, decline and pending",
      "question": "A card payment is refused for insufficient funds. Which status?",
      "options": [
        "Failed",
        "Declined",
        "Pending",
        "Completed"
      ],
      "correct": 1,
      "explanation": "Declined."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "Completion, failure, decline and pending",
      "question": "A transfer can't finish because the receiving bank's system is down. Which status (if it gives up)?",
      "options": [
        "Failed",
        "Declined",
        "Completed",
        "Settled"
      ],
      "correct": 0,
      "explanation": "Failed."
    },
    {
      "topic": "transaction-processing-fundamentals",
      "section": "Completion, failure, decline and pending",
      "question": "A transfer is waiting for the next batch window. Which status?",
      "options": [
        "Pending",
        "Completed",
        "Declined",
        "Reversed"
      ],
      "correct": 0,
      "explanation": "Pending."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Double-entry bookkeeping",
      "question": "A customer deposits $1,000 in cash. Which entries does the bank post?",
      "options": ["Credit cash $1,000; debit customer deposits $1,000", "Debit equity $1,000; credit cash $1,000", "Credit customer deposits $1,000, and nothing else", "Debit cash $1,000; credit customer deposits $1,000"],
      "correct": 3,
      "explanation": "Deposit."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Double-entry bookkeeping",
      "question": "The bank charges a $10 fee. Which entries?",
      "options": ["Debit fee income $10; credit customer deposits $10", "Debit cash $10; credit equity $10", "Debit customer deposits $10, and nothing else", "Debit customer deposits $10; credit fee income $10"],
      "correct": 3,
      "explanation": "Fee."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Double-entry bookkeeping",
      "question": "A $10 fee is refunded. Which entries?",
      "options": ["Delete the original fee entry", "Debit customer deposits $10 again", "Debit fee income $10; credit deposits $10", "Credit cash $10, and nothing else"],
      "correct": 2,
      "explanation": "Reversal."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Double-entry bookkeeping",
      "question": "Customer A sends $300 to customer B at the same bank. Which entries?",
      "options": ["Debit cash $300; credit equity $300", "Credit A's deposit $300; debit B's deposit $300", "Debit A's deposit $300; credit B's deposit $300", "Debit A's deposit $300, and nothing else"],
      "correct": 2,
      "explanation": "Transfer."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Double-entry bookkeeping",
      "question": "A customer withdraws $200 at an ATM. Which entries?",
      "options": ["Debit customer deposits $200; credit cash $200", "Debit cash $200; credit customer deposits $200", "Credit equity $200; debit cash $200", "Credit cash $200, and nothing else"],
      "correct": 0,
      "explanation": "Withdrawal."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Double-entry bookkeeping",
      "question": "A batch posts 1,000 debits totalling $50,000 but credits totalling $49,900. What's true?",
      "options": ["It's fine — small gaps are normal", "The bank made a $100 profit", "It's unbalanced and must be investigated", "$100 of interest was earned"],
      "correct": 2,
      "explanation": "Imbalance."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Chart of accounts and ledgers",
      "question": "A developer creates a new account code 'misc' to make a difference disappear. What's the problem?",
      "options": ["Nothing — it's a common fix", "It's best practice for small gaps", "It improves the bank's reporting", "It hides an imbalance, not fixing it"],
      "correct": 3,
      "explanation": "No plugs."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Chart of accounts and ledgers",
      "question": "Total of all customer subledgers is $9.8m but the general ledger deposits account says $10m. What does this indicate?",
      "options": ["Everything is fine — rounding explains it", "The bank made $200,000 in profit", "A subledger/general ledger mismatch to investigate", "A fee of $200,000 was posted"],
      "correct": 2,
      "explanation": "Roll-up."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Chart of accounts and ledgers",
      "question": "Where would you look to see each line of debit and credit for a single transfer?",
      "options": [
        "The chart of accounts",
        "The trial balance only",
        "Its journal entries",
        "The logo"
      ],
      "correct": 2,
      "explanation": "Journal."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Pending and posted, value and posting dates",
      "question": "A deposit is made on Saturday, posted Monday, with value date Saturday. From when does interest accrue?",
      "options": ["Saturday (the value date)", "Monday (the posting date)", "Never, for weekend deposits", "From the start of next month"],
      "correct": 0,
      "explanation": "Value date."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Pending and posted, value and posting dates",
      "question": "A card purchase shows as pending. Which balance has changed?",
      "options": [
        "Ledger balance",
        "Both",
        "Neither",
        "Available balance only"
      ],
      "correct": 3,
      "explanation": "Pending."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Pending and posted, value and posting dates",
      "question": "A pending card purchase posts two days later. What happens to the ledger balance?",
      "options": ["It increases by the amount", "Nothing changes on posting", "It decreases once it posts", "It doubles until it settles"],
      "correct": 2,
      "explanation": "Posting."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Example: an internal transfer",
      "question": "A has $1,000 and B $500. A sends $350. Balances after posting?",
      "options": [
        "A $1,000, B $500",
        "A $650, B $500",
        "A $650, B $850",
        "A $1,350, B $150"
      ],
      "correct": 2,
      "explanation": "Transfer."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Example: an internal transfer",
      "question": "In the same example, what's the combined customer balance before and after?",
      "options": [
        "$1,500 then $1,850",
        "$1,500 both times",
        "$1,150 then $1,500",
        "$2,000 both times"
      ],
      "correct": 1,
      "explanation": "Unchanged."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Example: an internal transfer",
      "question": "Midway through posting, the system crashes after debiting A but before crediting B. What should the atomic commit guarantee?",
      "options": ["A is debited, but B isn't", "B is credited twice", "Both are deleted forever", "Neither entry takes effect"],
      "correct": 3,
      "explanation": "Atomic."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Trial balance and reconciliation",
      "question": "End of day, total debits $1,204,000 and total credits $1,203,500. What next?",
      "options": ["Publish the reports as normal", "Find the missing or wrong $500 entry", "Record the $500 as profit", "Ignore it as a rounding gap"],
      "correct": 1,
      "explanation": "Investigate."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Trial balance and reconciliation",
      "question": "The trial balance balances, but one customer's fee was posted to another customer. Will the trial balance catch it?",
      "options": ["Yes — the trial balance always catches it", "It deletes the misposted fee", "No — debits still equal credits; reviews must", "It doubles the fee on the account"],
      "correct": 2,
      "explanation": "Limits."
    },
    {
      "topic": "banking-accounting-and-ledgers",
      "section": "Trial balance and reconciliation",
      "question": "Which check compares the ledger to the card processor's settlement file?",
      "options": [
        "Trial balance",
        "Authentication",
        "Reconciliation",
        "Routing"
      ],
      "correct": 2,
      "explanation": "External records."
    },

    // 2026-12-12: replacement set.
    {"topic":"introduction-to-banking-and-financial-services","section":"Money and its functions","question":"A product note describes three features of a savings app. Which function of money does each feature rely on, in order 1, 2, 3?","options":["Store of value, unit of account, medium of exchange","Medium of exchange, unit of account, store of value","Medium of exchange, store of value, unit of account","Unit of account, medium of exchange, store of value"],"correct":1,"explanation":"Accepting money for goods is the medium of exchange, measuring prices and budgets in it is the unit of account, and holding it to spend later is the store of value.","code":"Feature notes - \"Pocket\" savings app\n-------------------------------------\n1. Users pay a cafe by scanning a QR code;\n   the cafe accepts JMD in exchange for coffee.\n2. Every item in the app shows its price in JMD,\n   and monthly budgets are tracked in JMD.\n3. Users park JMD in a \"Later\" pot to pay next\n   year's school fees."},
    {"topic":"introduction-to-banking-and-financial-services","section":"Money and its functions","question":"During a year of very fast price rises, shops still accept the local currency and still price goods in it, but families rush to swap their savings into other assets. Which function of money is failing them most?","options":["Medium of exchange, because shops stop taking it","Unit of account, because prices are no longer shown in it","Store of value, because it no longer holds value over time","All three equally, because money stops being money"],"correct":2,"explanation":"Shops still accept it (medium of exchange) and price in it (unit of account); what breaks is its ability to hold value until it is spent later, its store-of-value job."},
    {"topic":"introduction-to-banking-and-financial-services","section":"Types of banks","question":"A ministry briefing lists eight requests. Which ones belong to the central bank?","options":["R1 and R7 only","R1, R4 and R7","R1, R2, R4 and R7","R1, R4, R7 and R8"],"correct":1,"explanation":"The central bank issues currency (R1), holds reserves for commercial banks (R4) and sets monetary policy (R7). R2 and R6 are investment-bank work; R3, R5 and R8 are commercial-bank services.","code":"Request log - Ministry briefing\nR1  Issue a fresh series of $5,000 banknotes\nR2  Underwrite a government bond issue and advise on pricing\nR3  Open an account and overdraft for a bakery\nR4  Hold settlement reserves for commercial Bank X\nR5  Personal loan for a teacher\nR6  Advise on a merger between two manufacturers\nR7  Change monetary policy to cool inflation\nR8  Cash management for a shipping company"},
    {"topic":"introduction-to-banking-and-financial-services","section":"Types of banks","question":"A commercial bank's pipeline report is below. How many items belong to corporate banking rather than retail banking?","options":["2","3","4","7"],"correct":1,"explanation":"Corporate banking serves businesses with financing and cash management: Coastal Freight, Island Foods and Harbour Hotels. The other four are individuals, served by retail banking.","code":"Customer pipeline - week 14\n- Mrs Brown: savings account and a debit card\n- Coastal Freight Ltd: working-capital financing\n- Mr Lee: personal loan for a car\n- Island Foods Ltd: cash management service\n- Ms Grant: credit card application\n- Harbour Hotels Ltd: financing for a renovation\n- Mr Patel: current account for his salary"},
    {"topic":"introduction-to-banking-and-financial-services","section":"Types of banks","question":"A new developer writes in the glossary: \"Retail banking and corporate banking are two kinds of bank, like central and investment banks.\" What is the right correction?","options":["They're parts of a bank, split by serving individuals or businesses","Retail banking is a central-bank job and corporate banking isn't","They're the same: both give individuals accounts and personal loans","Corporate banking is an investment bank, so it can't take deposits"],"correct":0,"explanation":"The lesson lists retail banking as the part of a bank serving individuals and corporate banking as the part serving businesses; they are divisions, not separate types of institution."},
    {"topic":"introduction-to-banking-and-financial-services","section":"Other financial institutions","question":"A market scan lists six providers. Which pairing of label to provider matches the lesson?","options":["Alpha is a digital bank and Beta is a neobank","Alpha is a neobank and Beta is a digital bank","Beta is a credit union and Kappa is a neobank","Kappa is a digital bank and Delta is a fintech"],"correct":0,"explanation":"A digital bank is licensed and works mainly through apps (Alpha). A neobank is app-first and partners with a licensed bank that holds the deposits (Beta). Kappa is a credit union; Gamma and Epsilon are non-bank financial institutions.","code":"Provider  Licence held        Main channel   Deposits held by\n--------  ------------------  -------------  ----------------\nAlpha     full banking        app / online   Alpha\nBeta      none                app            partner bank Delta\nGamma     insurer licence     agents         (no deposits)\nKappa     co-op, member-owned branch         Kappa (members)\nDelta     full banking        branches       Delta\nEpsilon   lender permit       web            (lends own funds)"},
    {"topic":"introduction-to-banking-and-financial-services","section":"Other financial institutions","question":"A startup wants to offer customers accounts in an app within months and has no banking licence. Which model from the lesson fits?","options":["Register as a credit union and open accounts for any member of the public","Partner with a licensed bank that holds the deposits, as neobanks often do","Call itself a digital bank, since app-only banks don't need a licence","Hold the deposits itself as a non-bank institution with no licence"],"correct":1,"explanation":"Neobanks are app-first providers that often partner with a licensed bank, which holds the deposits. Digital banks are licensed; credit unions serve their members; non-bank institutions don't hold a full banking licence."},
    {"topic":"introduction-to-banking-and-financial-services","section":"Other financial institutions","question":"Support needs a reply for the last line of this chat. Which reply is accurate?","options":["A digital bank that holds your deposits under its own licence","A credit union owned by the people who use its app","A neobank: it runs the app, and Harbour Bank holds the deposits","A non-bank lender that holds deposits without needing a licence"],"correct":2,"explanation":"The terms show the pattern the lesson gives for neobanks: an app-first provider partnered with a licensed bank that holds the deposits.","code":"Chat transcript\nCustomer: I signed up with ZipMoney in the app store.\nCustomer: Is ZipMoney a bank? Who actually holds my money?\nAgent:    ZipMoney's terms say: \"Banking services are\n          provided by Harbour Bank Ltd, a licensed bank.\n          Your deposits are held at Harbour Bank.\"\nCustomer: So what exactly is ZipMoney?\nAgent:    [reply needed]"},
    {"topic":"introduction-to-banking-and-financial-services","section":"Other financial institutions","question":"Based on this notice, what kind of institution is the Parish Co-operative?","options":["A commercial bank's retail banking division","A credit union","A non-bank financial institution such as an insurer","A neobank partnered with a licensed bank"],"correct":1,"explanation":"A credit union is a member-owned cooperative that takes deposits from and lends to its members, which is exactly what the notice describes.","code":"Annual General Meeting notice - Parish Co-operative\n- Everyone who saves with us is a member and an owner\n- Each member has one vote\n- Members elect the board at this meeting\n- Savings accounts are open to members only\n- Loans are made only to members\n- The co-operative is not owned by outside shareholders\n- Agenda item 3: approve revised member loan rates"},
    {"topic":"introduction-to-banking-and-financial-services","section":"Financial intermediaries and regulation","question":"Read the flow diagram. What is X, and why is it supervised by regulators?","options":["A payment network; it moves money between banks","A central bank; it issues the money savers deposit","A fintech; it builds apps on top of bank systems","A financial intermediary; it holds other people's money"],"correct":3,"explanation":"An intermediary sits between savers and borrowers, managing the risk in between. Because it holds other people's money, it is regulated.","code":"Flow diagram (simplified)\n Savers --deposits-->  [ X ]  --loans------> Borrowers\n Savers <--interest--  [ X ]  <--repayments-- Borrowers\nNotes\n - X carries the risk that a borrower doesn't repay\n - X still owes the savers their money in full\n - X must meet rules on capital, liquidity and\n   customer protection"},
    {"topic":"introduction-to-banking-and-financial-services","section":"Financial intermediaries and regulation","question":"An examiner tags each finding with a regulatory area. Which tag is wrong?","options":["F1 tagged capital","F2 tagged liquidity","F4 tagged financial crime prevention","F5 tagged customer protection"],"correct":3,"explanation":"Filing returns late is a reporting failure, one of the separate rule areas the lesson lists (capital, liquidity, customer protection, financial crime prevention, reporting).","code":"Regulatory exam findings - Bank Q\nF1  Equity cushion below the required minimum\nF2  Not enough cash to meet a stress outflow of deposits\nF3  Complaints not handled under customer rules\nF4  Suspicious payments never reported to the authority\nF5  Quarterly returns filed three weeks late\nTags: F1 capital | F2 liquidity | F3 customer protection\n      F4 financial crime prevention | F5 customer protection"},
    {"topic":"introduction-to-banking-and-financial-services","section":"Financial intermediaries and regulation","question":"Why are banks regulated far more closely than, say, a shop that sells software?","options":["They hold other people's money, which they must give back","They issue the country's currency and set monetary policy","They are owned by their customers, who elect the board","They earn interest, which only a licensed firm may do"],"correct":0,"explanation":"The lesson's reason is that financial institutions hold other people's money; regulators therefore set rules for capital, liquidity, customer protection, financial crime and reporting."},
    {"topic":"introduction-to-banking-and-financial-services","section":"The financial ecosystem","question":"A student drew this ecosystem map. Which line contradicts the course's diagram?","options":["Line 2","Line 4","Line 6","Line 7"],"correct":3,"explanation":"In the course diagram the central bank oversees commercial banks and payment infrastructure; fintechs connect to banks and serve customers but oversee nobody.","code":"Draft ecosystem map - Jamaica (student)\n1. Central bank      --oversees-->  commercial banks\n2. Central bank      --oversees-->  payment infrastructure\n3. Commercial banks  --connect-->   payment infrastructure\n4. Commercial banks  --connect-->   fintech companies\n5. Fintechs          --serve-->     individuals and businesses\n6. Payment infra     --connects-->  other financial institutions\n7. Fintechs          --oversee-->   commercial banks"},
    {"topic":"introduction-to-banking-and-financial-services","section":"The financial ecosystem","question":"In this payment flow, which participant does the course's diagram show overseeing both the banks and the payment system?","options":["The national payment system","The central bank","Bank A, as the payer's bank","The fintech app that started it"],"correct":1,"explanation":"The ecosystem diagram has the central bank overseeing commercial banks and payment infrastructure; the payment system only moves the payment.","code":"Customer pays a shop with a fintech QR app\n1. App (fintech) sends the instruction to Bank A\n2. Bank A sends the payment over the national\n   payment system\n3. Payment system delivers it to Bank B (shop's bank)\n4. Bank B credits the shop's account\n5. Banks A and B settle using their reserves at\n   the central bank"},
    {"topic":"introduction-to-banking-and-financial-services","section":"The financial ecosystem","question":"A team is about to design a bill-pay wallet. Which first step follows the lesson's advice?","options":["Integrate only with the central bank, which oversees all the others","Design the screens first, then find a bank willing to support them","List each participant the wallet touches and what each one needs","Skip the payment system, since fintechs connect straight to customers"],"correct":2,"explanation":"The lesson says to ask which participants your product touches and what each one needs from you."},
    {"topic":"introduction-to-banking-and-financial-services","section":"Practical: map a country's financial ecosystem","question":"In this practical map, which participant's one-line responsibility is wrong?","options":["Central bank","Payment system","Credit union C","Fintech app"],"correct":2,"explanation":"Setting monetary policy is the central bank's job. A credit union is a member-owned cooperative that takes deposits from and lends to its members.","code":"Participant         Responsibility (one line)\n-----------------   ------------------------------------------\nCentral bank        Issues currency and oversees payment systems\nCommercial bank A   Holds the sender's deposits\nCommercial bank B   Holds the friend's deposits\nPayment system      Moves the payment between banks A and B\nCredit union C      Sets monetary policy for its members' accounts\nFintech app         Gives the sender the screen to send money\nCustomers           The sender and the friend using the app"},
    {"topic":"introduction-to-banking-and-financial-services","section":"Practical: map a country's financial ecosystem","question":"For a \"send money to a friend\" app, a classmate marks only the app and the two customers as participants. Both friends bank at different commercial banks. What has the classmate left out?","options":["Nothing: the app moves the money, so banks aren't involved","Only the central bank, which processes each friend payment","The banks holding each friend's money and the system between them","An investment bank, to raise capital for each transfer sent"],"correct":2,"explanation":"The money sits at the two commercial banks, and the payment system moves it between them; the app only gives the sender a way to send."},
    {"topic":"introduction-to-banking-and-financial-services","section":"Why should you know this?","question":"A product manager asks: \"Can a neobank do everything a commercial bank does?\" Which answer is grounded in the lesson?","options":["Not on its own: it often relies on a licensed partner bank for deposits","Yes: neobanks and commercial banks hold the same full banking licence","No: neobanks may only issue currency, not take deposits or lend","Yes: any app-first company is a commercial bank under the rules"],"correct":0,"explanation":"Neobanks are app-first providers that often partner with a licensed bank, which holds the deposits; that difference is what use case 2 asks you to explain."},
    {"topic":"introduction-to-banking-and-financial-services","section":"Types of banks","question":"An institution's mandate list for the quarter is below. Which type of institution is it?","options":["A commercial bank's corporate banking division","The central bank","An investment bank","A credit union"],"correct":2,"explanation":"Helping companies and governments raise capital, advising on deals and trading securities is what the lesson says an investment bank does.","code":"Mandates - Q3\n- Advise Caribbean Cement on buying a rival firm\n- Help the government raise capital with a bond issue\n- Trade securities for pension-fund clients\n- Help a telecom raise capital through a share offer\n- Advise two insurers on a merger\n- Trade government securities on its own books\nNo retail accounts, cards or personal loans offered."},
    {"topic":"introduction-to-banking-and-financial-services","section":"Types of banks","question":"Which statement about types of banks is false?","options":["An investment bank advises on deals and trades securities","A commercial bank provides payment services as well as loans","The central bank takes savings from individuals and lends to them","Corporate banking offers businesses financing and cash management"],"correct":2,"explanation":"The central bank is the monetary authority: it issues currency, sets policy and holds reserves for commercial banks. Taking individuals' deposits and lending to them is commercial banking."},
    {"topic":"introduction-to-banking-and-financial-services","section":"Other financial institutions","question":"Which firms in this list match the lesson's examples of non-bank financial institutions?","options":["QuickRemit and SafeLife only","LendNow, Parish Co-op and EzBank","QuickRemit, SafeLife and LendNow","All firms except Harbour Bank"],"correct":2,"explanation":"The lesson's non-bank examples are lenders, insurers and money transfer companies that lack a full banking licence. Parish Co-op is a credit union and EzBank is a licensed digital bank.","code":"Firm            Service offered                 Licence\n--------------  ------------------------------  ----------------\nQuickRemit      Sends money abroad for a fee    remittance permit\nSafeLife        Life and car insurance          insurer licence\nLendNow         Consumer loans from own funds   lender permit\nHarbour Bank    Accounts, loans, payments       full banking\nParish Co-op    Savings and loans for members   co-op, member-owned\nEzBank          App-only accounts and loans     full banking"},
    {"topic":"how-banks-operate","section":"The profitability example","question":"Using the course's simplified profit formula, what is Bank R's profit?","options":["$30,000","$50,000","$80,000","$150,000"],"correct":1,"explanation":"Interest income $180,000 minus interest expense $100,000 gives net interest income $80,000; plus fees $20,000 minus costs $50,000 = $50,000.","code":"Simulator inputs - Bank R\nLoan portfolio            $2,000,000\nFunding (same amount)     $2,000,000\nLending rate              9%\nFunding rate              5%\nAnnual fees               $20,000\nOperating costs           $50,000\nCredit losses and tax     (ignored)"},
    {"topic":"how-banks-operate","section":"The profitability example","question":"What are Bank S's interest rate spread and net interest income?","options":["5 percentage points and $60,000","5 percentage points and $25,000","19 percentage points and $95,000","5 percentage points and $13,000"],"correct":1,"explanation":"Spread = 12% - 7% = 5 percentage points. Net interest income = $60,000 - $35,000 = $25,000. ($60,000 is interest income alone; $13,000 is the simplified profit.)","code":"Bank S - annual summary (simplified)\nLoan portfolio            $500,000\nFunded by deposits        $500,000\nLending rate              12%\nFunding rate              7%\nFee income                $8,000\nOperating costs           $20,000\nCredit losses             not included"},
    {"topic":"how-banks-operate","section":"The profitability example","question":"An analyst's report contains one wrong line. Which one?","options":["The interest expense line","The net interest income line","The spread line","The simplified profit line"],"correct":3,"explanation":"Profit = $75,000 + $10,000 - $40,000 = $45,000. The report added the operating costs instead of subtracting them.","code":"Analyst report - Bank T\nLoan portfolio $1,500,000 at 8%  -> interest income   $120,000\nFunding $1,500,000 at 3%         -> interest expense   $45,000\n                                    net interest income $75,000\nSpread                           -> 5 percentage points\nFees                             -> $10,000\nOperating costs                  -> $40,000\nSimplified profit                -> $125,000"},
    {"topic":"how-banks-operate","section":"The profitability example","question":"Why does the course call its $40,000 result a \"simplified\" profit?","options":["It ignores fee income, which banks report separately","It is before credit losses, tax and other expenses","It uses the spread instead of actual interest amounts","It counts the loan portfolio as income for the year"],"correct":1,"explanation":"The example states the $40,000 is before credit losses, tax and other expenses; fees are included in it."},
    {"topic":"how-banks-operate","section":"How banks earn money","question":"From Bank U's income lines, what is its non-interest income for the month?","options":["$8,200","$9,500","$11,700","$93,000"],"correct":2,"explanation":"Non-interest income is fees and charges: $6,000 + $3,500 + $2,200 = $11,700. $93,000 is net interest income.","code":"Bank U - income lines this month\nInterest on car loans              $42,000\nMonthly account fees                $6,000\nCard fees                           $3,500\nInterest on mortgages              $81,000\nTransfer charges                    $2,200\nInterest paid to savers           ($30,000)\n(all amounts simplified)"},
    {"topic":"how-banks-operate","section":"How banks earn money","question":"A developer says: \"Banks create deposits when they lend, so a bank can lend as much as it likes.\" Which correction follows the lesson?","options":["Banks can't create deposits; they only lend out cash already held","Lending is limited by capital, liquidity, funding, regulation and risk","Only the central bank can lend, so commercial banks never create deposits","There is no limit, but each loan must be approved by the central bank"],"correct":1,"explanation":"The lesson says banks can create deposits through lending but are constrained by capital, liquidity, funding, regulation and risk."},
    {"topic":"how-banks-operate","section":"Practical: build a bank balance sheet","question":"A new bank starts with $200,000 equity in cash and records three steps. What are total assets and customer deposits at the end?","options":["Assets $255,000; deposits $55,000","Assets $295,000; deposits $55,000","Assets $295,000; deposits $95,000","Assets $255,000; deposits $95,000"],"correct":2,"explanation":"Cash ends at $255,000 and loans at $40,000, so assets are $295,000. Deposits are $80,000 - $25,000 + $40,000 = $95,000, and $295,000 = $95,000 + $200,000.","code":"Start   equity $200,000 held as cash\nStep 1  customer deposits $80,000 in cash\nStep 2  customer withdraws $25,000 in cash\nStep 3  bank makes a $40,000 loan, paid into the\n        borrower's deposit account at the bank\nAfter each step, check: assets = liabilities + equity\nAccounts used: cash, loans, customer deposits, equity\nIgnore interest, fees and credit losses"},
    {"topic":"how-banks-operate","section":"The bank balance sheet","question":"This balance sheet export doesn't balance. Which fix is correct?","options":["Move customer deposits to liabilities, so $800,000 = $800,000","Move loans to liabilities, since loans are owed to customers","Raise equity to $1,300,000 so both sides add up","Move cash and reserves to equity, since they belong to owners"],"correct":0,"explanation":"A deposit is money the bank must give back, so it is a liability. Then assets are $800,000 and liabilities plus equity are $650,000 + $50,000 + $100,000 = $800,000.","code":"Balance sheet export - Bank V (bug report)\nASSETS\n  Cash and reserves         $300,000\n  Loans to customers        $500,000\n  Customer deposits         $650,000\nLIABILITIES\n  Borrowings                 $50,000\nEQUITY\n  Shareholders' equity      $100,000"},
    {"topic":"how-banks-operate","section":"The bank balance sheet","question":"A bank approves a $25,000 loan and pays it into the borrower's deposit account at the same bank. What happens on the bank's balance sheet?","options":["Cash falls $25,000 and loans rise $25,000; deposits unchanged","Loans (asset) and deposits (liability) both rise $25,000","Loans rise $25,000 and equity rises $25,000","Deposits fall $25,000 and loans rise $25,000"],"correct":1,"explanation":"The lesson says a loan is recorded as an asset and the borrower's deposit account (a liability) is usually credited, so both sides grow by $25,000."},
    {"topic":"how-banks-operate","section":"Liquidity, capital and reserves","question":"What problem does this treasury dashboard show?","options":["A capital shortfall: equity is below the regulatory minimum","A liquidity gap: cash and reserves can't meet the day's demands","A credit allocation problem: too many loans are defaulting","A spread problem: the funding rate is above the lending rate"],"correct":1,"explanation":"Liquidity is the ability to meet cash demands such as withdrawals. $3.1m of cash and reserves can't cover $4.2m of withdrawals, even though capital is above the minimum.","code":"Treasury dashboard - 09:00\nExpected withdrawals today          $4.2m\nCash available to pay them          $2.3m\nReserves at central bank            $0.8m\nEquity / capital                    $9.0m  (above minimum)\nLoan book                          $60.0m\nLoan defaults this month            normal\nAlert: cash demands > cash + reserves"},
    {"topic":"how-banks-operate","section":"Liquidity, capital and reserves","question":"A bank writes off a large group of loans that will never be repaid. Which part of its balance sheet absorbs the loss?","options":["Customer deposits, which shrink by the amount lost","Reserves at the central bank, which pay the loss","Equity, the capital cushion that absorbs losses","Liquidity, the cash kept for daily withdrawals"],"correct":2,"explanation":"Capital is the equity cushion that absorbs losses; that's why regulators require minimum levels of it."},
    {"topic":"how-banks-operate","section":"Liquidity, capital and reserves","question":"Which statement about liquidity, capital and reserves is false?","options":["Banks use reserves at the central bank to settle payments with other banks","Credit allocation balances interest income against the risk of non-repayment","Capital is the cash a bank keeps on hand to pay daily withdrawals","Regulators require banks to hold a minimum level of capital"],"correct":2,"explanation":"Capital is the equity cushion that absorbs losses. Meeting cash demands such as withdrawals is liquidity."},
    {"topic":"how-banks-operate","section":"Front, middle and back office","question":"Which routing in this draft table is wrong?","options":["T3","T5","T6","T7"],"correct":3,"explanation":"Managing the bank's liquidity, funding, investments and FX is Treasury. The back office processes, settles, reconciles and records transactions.","code":"Work routing table (draft)\nT1  Relationship manager meets a corporate client  -> Front office\nT2  Trader executes an FX deal for a client        -> Front office\nT3  Check the FX deal against risk limits          -> Middle office\nT4  Compliance review of an incoming client        -> Middle office\nT5  Settle and record the FX deal                  -> Back office\nT6  Reconcile yesterday's payments                 -> Back office\nT7  Manage the bank's own liquidity and funding    -> Back office"},
    {"topic":"how-banks-operate","section":"Banking departments","question":"Which set of department assignments for this incident queue is fully correct?","options":["I-1 Risk management, I-2 Finance and accounting, I-4 Compliance","I-1 Fraud operations, I-3 Risk management, I-7 Payment operations","I-1 Fraud operations, I-2 Reconciliation, I-4 Internal audit","I-2 Reconciliation, I-4 Compliance, I-5 Technology"],"correct":2,"explanation":"Fraud operations handles detection, reconciliation matches records, and internal audit independently assesses controls. I-3 is compliance, I-5 customer service, I-6 technology and I-7 treasury.","code":"Incident queue\nI-1  Card used in three countries within ten minutes\nI-2  Ledger total differs from the processor's report\nI-3  Sanctions screening rule must be updated by law\nI-4  Independent review of whether controls work\nI-5  Customer can't find last week's salary credit\nI-6  Core banking server running out of disk space\nI-7  Bank's own funding plan for next quarter"},
    {"topic":"how-banks-operate","section":"Banking departments","question":"Which statement about banking departments is false?","options":["Credit and lending assesses, approves and monitors loans","Payment operations handles processing and settlement","Compliance covers regulatory duties and financial crime prevention","Internal audit runs the day-to-day controls it later assesses"],"correct":3,"explanation":"Internal audit gives an independent assessment of controls; it doesn't run them. The middle office (risk, compliance and controls) does that."},
    {"topic":"how-banks-operate","section":"Correspondent banking and core banking systems","question":"What arrangement makes this payment route possible?","options":["Correspondent banking","A shared core banking system","Central bank monetary policy","Retail banking"],"correct":0,"explanation":"Correspondent banking is one bank holding an account with another, often abroad, so payments can reach banks with no direct relationship.","code":"Payment route - Kingston Bank to Banco Lima (Peru)\nKingston Bank  has NO account with      Banco Lima\nKingston Bank  holds a USD account at   NY Bank\nBanco Lima     holds a USD account at   NY Bank\nStep 1  Kingston Bank instructs NY Bank to pay Banco Lima\nStep 2  NY Bank debits Kingston Bank's account\nStep 3  NY Bank credits Banco Lima's account\nStep 4  Banco Lima credits its customer"},
    {"topic":"how-banks-operate","section":"Correspondent banking and core banking systems","question":"The system inventory below is from a mid-sized bank. If SYS-01 is down for two hours, what is the most likely impact?","options":["Only the mobile app is affected, since it is the customer channel","Nothing customer-facing, since card payments use the gateway","Deposits, withdrawals and transfers stop across connected channels","Only fraud scoring stops, so payments go through unchecked"],"correct":2,"explanation":"SYS-01 is the core banking system: the central software holding accounts, balances and the ledger. Most other systems connect to it, so its outage stops money movement through them.","code":"System inventory\nSYS-01  Holds customer accounts, balances and the ledger;\n        processes deposits, withdrawals and transfers\nSYS-02  Mobile app front end\nSYS-03  Fraud scoring engine\nSYS-04  Card network gateway\nSYS-05  Staff HR and payroll\nNote: SYS-02, SYS-03 and SYS-04 all call SYS-01's APIs"},
    {"topic":"how-banks-operate","section":"Practical: build a bank balance sheet","question":"A trainee records each step of the practical. At which step does the equation first break, and how should it read?","options":["Step 2; liabilities should stay at 40,000","Step 3; liabilities should be 45,000","Step 3; assets should stay at 125,000","Step 1; equity should rise to 140,000"],"correct":1,"explanation":"The loan adds a 20,000 asset and credits the borrower's deposit account, a 20,000 liability, so liabilities become 45,000 and 145,000 = 45,000 + 100,000.","code":"Step  Event                           Assets    Liab.    Equity\n0     Start: equity held as cash     100,000         0  100,000\n1     Customer deposits 40,000       140,000    40,000  100,000\n2     Customer withdraws 15,000      125,000    25,000  100,000\n3     Loan 20,000 paid into the      145,000    25,000  100,000\n      borrower's deposit account\nCheck after each step: Assets = Liabilities + Equity\n(amounts in $; no interest or fees)"},
    {"topic":"how-banks-operate","section":"Why should you know this?","question":"Why does a bank care so much about failed loan repayments?","options":["It loses interest income it expected, and the loss eats into capital","Repayments fund the central bank, so failures freeze its reserves","A failed repayment turns customer deposits into bank assets","Failed repayments are non-monetary, so the ledger can't record them"],"correct":0,"explanation":"Interest from borrowers is a bank's main income, and losses are absorbed by capital, which regulators require at minimum levels."},
    {"topic":"how-banks-operate","section":"The profitability example","question":"Which bank has the higher simplified profit, and by how much?","options":["Bank P, by $1,000","Bank P, by $2,000, thanks to its wider spread","Bank Q, by $1,000","They are equal, at $48,000 each"],"correct":2,"explanation":"Both have $48,000 net interest income. P: $48,000 + $10,000 - $30,000 = $28,000. Q: $48,000 + $6,000 - $25,000 = $29,000. Q's lower spread is offset by its larger portfolio.","code":"                 Bank P         Bank Q\nLoan portfolio   $800,000       $1,200,000\nFunding (equal)  $800,000       $1,200,000\nLending rate     11%            8%\nFunding rate     5%             4%\nFees             $10,000        $6,000\nOperating costs  $30,000        $25,000\nSimplified profit = NII + fees - operating costs"},
    {"topic":"how-banks-operate","section":"Liquidity, capital and reserves","question":"Which concept from the lesson explains the committee's decision?","options":["Liquidity management","Credit allocation","Correspondent banking","Capital requirements"],"correct":1,"explanation":"Credit allocation is the bank deciding who gets loans and on what terms, balancing income against the risk of not being repaid.","code":"Credit committee - three loan applications\nApp  Borrower                       Rate offered  Risk of non-repayment\n---  -----------------------------  ------------  ---------------------\nA1   Hotel with steady income       9%            low\nA2   New venture with no history    18%           very high\nA3   Grocery chain, 20 years old    8%            low\nDecision: approve A1 and A3; decline A2 despite its 18% rate\nReason given: \"the extra income doesn't justify the risk\""},
    {"topic":"banking-products-and-customer-accounts","section":"Deposit accounts","question":"Which products match customer needs N1, N2 and N3, in that order?","options":["Current account, savings account, fixed deposit","Savings account, current account, fixed deposit","Current account, fixed deposit, savings account","Fixed deposit, savings account, current account"],"correct":0,"explanation":"The current account is the everyday account with little interest, the savings account earns interest with limited transactions, and the fixed deposit locks money for a fixed period at a fixed rate.","code":"Onboarding notes - three customers\nN1  Salary paid in monthly; pays bills, transfers\n    and uses a card every day; doesn't expect interest\nN2  Saving for a house over several years; wants\n    interest; makes only a few withdrawals\nN3  Has $20,000 to lock away for 12 months at a\n    rate fixed today; won't need it before then\nBank range: savings, current, fixed (term) deposit"},
    {"topic":"banking-products-and-customer-accounts","section":"Deposit accounts","question":"A customer put $10,000 in a 12-month fixed deposit. In month 5 she asks to take it all out. What should she expect, based on the lesson?","options":["No change: fixed deposits allow free withdrawals at any time","She can't withdraw at all until month 12, under any terms","She can, but early withdrawal usually brings a penalty","The deposit turns into a current account with no interest"],"correct":2,"explanation":"A fixed deposit locks money away for a fixed period at a fixed rate, with penalties for early withdrawal."},
    {"topic":"banking-products-and-customer-accounts","section":"Loans and cards","question":"Ms Reid made an $80 purchase with each of three cards. Which card types are A, B and C?","options":["Credit, debit, prepaid","Debit, prepaid, credit","Prepaid, credit, debit","Debit, credit, prepaid"],"correct":3,"explanation":"A debit card spends straight from the account (A), a credit card spends against a limit repaid later (B), and a prepaid card spends a balance loaded in advance (C).","code":"Card activity - Ms Reid, March\nCard A  $80 purchase\n        current account balance $1,200 -> $1,120 at once\nCard B  $80 purchase\n        now owes $80 against a $2,000 limit; due on the 25th\nCard C  $100 loaded on 1 March\n        $80 purchase -> $20 left on the card\nNone of the cards is linked to a phone app."},
    {"topic":"banking-products-and-customer-accounts","section":"Loans and cards","question":"Which line of this draft product sheet is wrong?","options":["Commercial loan","Mortgage","Credit card","Digital wallet"],"correct":1,"explanation":"A mortgage is a long-term loan secured on property, not a short-term unsecured one.","code":"Product sheet (draft)\nPersonal loan    - individual borrows; repays in instalments + interest\nCommercial loan  - financing for a business\nMortgage         - short-term unsecured loan for everyday spending\nDebit card       - spends directly from the customer's account\nCredit card      - spends against a credit limit; repaid later\nPrepaid card     - spends a balance loaded in advance\nDigital wallet   - stores credentials or a balance in an app or phone"},
    {"topic":"banking-products-and-customer-accounts","section":"Loans and cards","question":"Using the wallet set-up below, what happens when the customer taps the phone for $64?","options":["The current account drops to $436 at once","The credit card owes $64; the current account stays at $500","The wallet's own balance drops by $64, with no card used","Both cards are charged $32 each"],"correct":1,"explanation":"A digital wallet stores payment credentials; the default stored card here is the credit card, which spends against its limit to be repaid later.","code":"Phone wallet \"PayTap\" - settings\nStored card 1  Debit card ****4411  (current account)\nStored card 2  Credit card ****9020 (limit $3,000)\nDefault card   ****9020\nCurrent account balance          $500.00\nCredit card amount owed            $0.00\nAction: tap phone at a POS terminal for $64.00\nCustomer doesn't change the default before tapping"},
    {"topic":"banking-products-and-customer-accounts","section":"The account lifecycle","question":"What is wrong with this account's event log?","options":["A restriction can't be applied to a savings account","Closure needs a freeze first, so FROZEN is missing","The account was opened before verification was done","Active use can't start until the account is restricted"],"correct":2,"explanation":"In the lifecycle, verification (identity, eligibility and compliance checks) comes before opening; here the account was created two minutes before the checks.","code":"Account A-77 event log\n08:01  APPLICATION   details and ID documents received\n08:03  OPENED        product=Savings, owner=K. Lewis\n08:05  VERIFICATION  identity and compliance checks passed\n08:10  ACTIVE        first deposit $200\n12:00  RESTRICTED    daily withdrawal limit set to $300\n--- three months later ---\n09:00  CLOSED        balance settled and paid out"},
    {"topic":"banking-products-and-customer-accounts","section":"The account lifecycle","question":"A tester wrote expected results for a FROZEN account. Which one is wrong?","options":["TC3","TC4","TC5","TC6"],"correct":1,"explanation":"A card purchase moves money out of the account, so a freeze must block it. Receiving interest is still allowed, as the practical example says.","code":"Test plan - account state FROZEN (under investigation)\nTC1  Customer sends a transfer in the app      -> blocked\nTC2  ATM cash withdrawal                       -> blocked\nTC3  Monthly interest is credited              -> allowed\nTC4  Card purchase at a supermarket            -> allowed\nTC5  Bill payment to the electricity company   -> blocked\nTC6  Standing order to the landlord runs       -> blocked\nRule: a freeze stops money leaving until it's lifted"},
    {"topic":"banking-products-and-customer-accounts","section":"Ownership, permissions and restrictions","question":"Compliance asks you to stop any money leaving an account while they investigate. Which action meets the request?","options":["Freeze the account so nothing leaves until the freeze is lifted","Set a daily withdrawal limit of $50 on the account","Close the account and pay the balance to the customer","Hide the Pay button in the app for this customer"],"correct":0,"explanation":"A restriction only limits specific actions; a freeze stops money leaving. Closing pays money out, and hiding a button is only a UI change."},
    {"topic":"banking-products-and-customer-accounts","section":"Ownership, permissions and restrictions","question":"What does this log show about how the freeze was built?","options":["It works: the app blocked the transfer, so the freeze held","The ledger is wrong: frozen accounts can't post any entries","The rule lives only in the UI; it must run on every transaction","The partner should have used the mobile app instead"],"correct":2,"explanation":"The lesson says software must enforce these rules on every transaction, not just in the user interface. The API let a frozen account send $500.","code":"Release note 4.2: \"Pay\" button hidden when state=FROZEN\nAPI log 14:02 (call made from a partner integration)\nPOST /transfers\n  account=F-22  state=FROZEN  amount=500.00\n-> 201 Created\n-> status=POSTED, ledger debit F-22 500.00\nInvestigation note: account frozen since 09:30\nMobile app: no transfer attempted"},
    {"topic":"banking-products-and-customer-accounts","section":"Ownership, permissions and restrictions","question":"Which attempts should the system reject?","options":["2 only","4 only","3 and 4","2 and 4"],"correct":3,"explanation":"Permissions define who can do what. Ben has no Pay permission (2) and Ana has no Approve permission (4); attempts 1 and 3 are within each user's permissions.","code":"Account B-310 - owner: Seaview Ltd (business)\nUser    View   Pay   Approve\nAna     yes    yes   no\nBen     yes    no    no\nCarla   yes    yes   yes\nRule: payments over $5,000 need approval by a user\n      who holds Approve permission\nAttempts\n1  Ana submits a $2,000 supplier payment\n2  Ben submits a $300 payment\n3  Carla approves Ana's $7,000 payment\n4  Ana approves her own $6,000 payment"},
    {"topic":"banking-products-and-customer-accounts","section":"Ownership, permissions and restrictions","question":"Which statement about ownership, permissions and restrictions is false?","options":["A joint account belongs to more than one owner","Permissions say who can view, pay or approve","A restriction stops all money leaving the account","Rules must be enforced on every transaction"],"correct":2,"explanation":"A restriction limits specific actions, such as a daily withdrawal limit. Stopping money leaving altogether is a freeze, which is stronger."},
    {"topic":"banking-products-and-customer-accounts","section":"Interest, fees and balances","question":"What are this account's ledger balance and available balance?","options":["Ledger $2,600.00; available $2,304.50","Ledger $2,304.50; available $2,600.00","Ledger $2,600.00; available $2,600.00","Ledger $3,500.00; available $3,204.50"],"correct":0,"explanation":"Ledger = posted transactions: 1,500 + 2,000 - 900 = 2,600. Available = ledger minus holds and pending debits: 2,600 - 250 - 45.50 = 2,304.50.","code":"Account 4411 - snapshot\nPosted transactions\n  Opening balance                  $1,500.00\n  Salary credit                   +$2,000.00\n  Rent payment                      -$900.00\nHolds and pending debits\n  Hotel pre-authorization hold      -$250.00\n  Card purchase (pending)            -$45.50"},
    {"topic":"banking-products-and-customer-accounts","section":"Interest, fees and balances","question":"Across all of Customer K's month-end postings, what did K earn in interest and what did K pay in interest and in fees?","options":["Earned $12.40; paid $38.10 interest and $60.50 fees","Earned $12.40; paid $98.60 interest and no fees","Earned $93.10; paid $12.40 interest and $5.50 fees","Earned $12.40; paid $93.10 interest and $5.50 fees"],"correct":3,"explanation":"Interest is earned on deposits ($12.40) and charged on credit and loans ($38.10 + $55.00 = $93.10). Maintenance and transfer charges are fees ($5.50).","code":"Customer K - month-end postings\nAccount            Item                    Amount\n-----------------  ----------------------  --------\nSavings            interest                 +$12.40\nCredit card        interest                 -$38.10\nCurrent            monthly maintenance       -$4.00\nCurrent            transfer charge           -$1.50\nPersonal loan      interest                 -$55.00"},
    {"topic":"banking-products-and-customer-accounts","section":"Interest, fees and balances","question":"A customer's paper statement shows $500, but the app says only $420 can be spent. Nothing is wrong with either system. What is the likely reason?","options":["The statement includes interest that the app has not earned yet","$80 is held or pending, reserved but not yet posted to the ledger","The app shows the ledger balance; the statement shows available","A monthly fee of $80 was posted to the app only"],"correct":1,"explanation":"The ledger balance is the total of posted transactions; the available balance subtracts holds and pending debits. They differ whenever money is reserved but not yet posted."},
    {"topic":"banking-products-and-customer-accounts","section":"Practical: design a digital account lifecycle","question":"Which transition in this draft table should be removed?","options":["FROZEN -> ACTIVE","ACTIVE -> RESTRICTED","ACTIVE -> CLOSED","APPLIED -> ACTIVE"],"correct":3,"explanation":"Verification and opening must happen before active use; a transition that skips identity, eligibility and compliance checks breaks the lifecycle.","code":"Transition table (draft)\nAPPLIED    -> VERIFIED     by: automated ID and compliance checks\nVERIFIED   -> OPEN         by: system creates account and owner\nOPEN       -> ACTIVE       by: first deposit\nACTIVE     -> RESTRICTED   by: limit rule or operations team\nACTIVE     -> FROZEN       by: compliance investigation\nFROZEN     -> ACTIVE       by: compliance lifting the freeze\nAPPLIED    -> ACTIVE       by: customer request, skipping checks\nACTIVE     -> CLOSED       by: balance settled, then closure"},
    {"topic":"banking-products-and-customer-accounts","section":"The account lifecycle","question":"A customer asks to close an account that still holds $35.20. What does the lifecycle require?","options":["Close it now and keep the $35.20 as fee income","Settle the $35.20 balance, then close the account","Freeze it permanently instead, since it isn't empty","Mark it closed now and settle the balance later"],"correct":1,"explanation":"In the lifecycle's closure stage, the balance is settled and then the account is closed."},
    {"topic":"banking-products-and-customer-accounts","section":"Deposit accounts","question":"Which statement about deposit accounts is false?","options":["A savings account usually earns interest","A current account usually pays the most interest","A fixed deposit locks money for a fixed period","Some savings products limit the number of transactions"],"correct":1,"explanation":"The current (checking) account is the everyday payments account, usually with little or no interest."},
    {"topic":"banking-products-and-customer-accounts","section":"Ownership, permissions and restrictions","question":"An account has a daily ATM withdrawal limit of $500 and enough money for every request. Refused requests don't count toward the limit. Which withdrawals are refused?","options":["Day 2 08:30 only","Day 1 18:00 and Day 2 08:30","Day 1 18:00 only","Day 1 13:00 and Day 2 08:30"],"correct":1,"explanation":"Day 1: $200 + $250 = $450, so another $100 would make $550 and is refused. Day 2: $400 + $150 = $550 is also over $500.","code":"Restriction on account R-9\n  ATM withdrawals: up to $500 per day in total\nRequests\n  Day 1  09:00  ATM  $200\n  Day 1  13:00  ATM  $250\n  Day 1  18:00  ATM  $100\n  Day 2  08:00  ATM  $400\n  Day 2  08:30  ATM  $150"},
    {"topic":"introduction-to-financial-transactions","section":"Monetary and non-monetary transactions","question":"From the account holder's view, which entries are credits?","options":["1, 4 and 6","1 and 4","1, 4, 5 and 6","1, 3, 4, 6 and 7"],"correct":0,"explanation":"A credit increases the holder's balance: payroll, the refund and earned interest. The fee, card purchase and standing order are debits; the inquiry and PIN change are non-monetary.","code":"Account 7781 - today\nNo Description                          Amount\n1  Payroll received from employer       $1,800.00\n2  Card purchase, supermarket              $64.20\n3  Balance inquiry at an ATM                   -\n4  Refund from an online shop              $25.00\n5  Monthly fee assessment                   $3.00\n6  Interest posting (savings, earned)       $0.85\n7  PIN change in the app                       -\n8  Standing order to the landlord         $650.00"},
    {"topic":"introduction-to-financial-transactions","section":"Ways to classify transactions","question":"Which classification fits transaction TX-55021?","options":["Off-us, domestic, push, recurring","On-us, cross-border, pull, one-time","On-us, domestic, pull, recurring","On-us, domestic, push, scheduled"],"correct":2,"explanation":"Both accounts are at the same bank (on-us) in one country (domestic); the payee collects with authority (pull); and it repeats monthly (recurring).","code":"Txn TX-55021\nPayer:     J. Clarke, account at Harbour Bank (Jamaica)\nPayee:     Electric company, account at Harbour Bank (Jamaica)\nInitiated: by the payee, under a mandate signed by J. Clarke\nRepeats:   monthly on the 3rd\nChannel:   API (biller's system)\nCurrency:  JMD only\nAmount:    JMD 9,450"},
    {"topic":"introduction-to-financial-transactions","section":"Ways to classify transactions","question":"Which of these are pull payments?","options":["1, 2 and 4","2, 3 and 4","4 only","2 and 4"],"correct":3,"explanation":"ACH debits and direct debits are authorized collections by the payee. A standing order is a scheduled customer instruction, so the payer pushes it.","code":"Payment list - March\n1  Employer pays salaries by ACH credit\n2  Gym collects membership fees by ACH debit\n3  Customer's standing order pays the rent\n4  Phone company takes its bill by direct debit\n5  Customer wires a deposit to a lawyer\n6  Customer pays a bill in the bank's app\nPull = the payee collects with the payer's authority"},
    {"topic":"introduction-to-financial-transactions","section":"Ways to classify transactions","question":"Which transfers are both off-us and domestic?","options":["T2 and T6","T2, T3, T5 and T6","T1, T4 and T7","T3 and T5"],"correct":0,"explanation":"Off-us means the accounts are at different banks; domestic means one country. T3 and T5 are off-us but cross-border; T1, T4 and T7 are on-us.","code":"Ref  From (bank, country)       To (bank, country)\n---  -------------------------  -------------------------\nT1   Harbour Bank, Jamaica      Harbour Bank, Jamaica\nT2   Harbour Bank, Jamaica      Island Bank, Jamaica\nT3   Harbour Bank, Jamaica      Bank of Ohio, US\nT4   Island Bank, Jamaica       Island Bank, Jamaica\nT5   Bank of Ohio, US           Harbour Bank, Jamaica\nT6   Island Bank, Jamaica       Harbour Bank, Jamaica\nT7   Bank of Ohio, US           Bank of Ohio, US"},
    {"topic":"introduction-to-financial-transactions","section":"Ways to classify transactions","question":"Which statement about the course's classification dimensions is false?","options":["Push and pull describe who initiates the transaction","On-us and off-us describe whether one or two banks are involved","Gross and net describe how the transaction is settled","Real-time, near-real-time and batch describe settlement"],"correct":3,"explanation":"Real-time, near-real-time and batch are the processing dimension. Settlement is classified as gross or net."},
    {"topic":"introduction-to-financial-transactions","section":"Common transaction types","question":"The auto-tagger labelled seven support tickets. Which tag is wrong?","options":["The standing order tag","The direct debit tag","The wire transfer tag","The interbank transfer tag"],"correct":2,"explanation":"Paying at a supermarket with a debit card is a card purchase. A wire transfer is an electronic payment via a wire system.","code":"Ticket text                                       Tag\n\"I put $300 in notes into the ATM\"              -> Cash deposit\n\"Moved $50 from my savings to my current\"       -> Internal transfer\n\"Sent $900 to my brother at another bank\"       -> Interbank transfer\n\"Paid my water bill in the app\"                 -> Bill payment\n\"I set rent of $650 to go on the 1st monthly\"   -> Standing order\n\"The gym takes my fee each month with my OK\"    -> Direct debit\n\"Paid at the supermarket with my debit card\"    -> Wire transfer"},
    {"topic":"introduction-to-financial-transactions","section":"Common transaction types","question":"What is the difference between a standing order and a direct debit?","options":["A standing order is pulled by the payee; a direct debit is pushed by the payer","A standing order is the customer's scheduled instruction; a direct debit is collected","Both are pulled by the payee, but only a direct debit needs a signed mandate","Both are one-time payments; the only difference is the channel used"],"correct":1,"explanation":"A standing order is a scheduled customer instruction (the payer pushes it). A direct debit is an authorized account collection by the payee (pull)."},
    {"topic":"introduction-to-financial-transactions","section":"More transaction types","question":"How should the 01 Mar and 16 Apr lines be typed?","options":["Loan repayment and refund","Payroll and chargeback","Loan disbursement and refund","Loan disbursement and reversal"],"correct":3,"explanation":"Paying out approved loan funds is a loan disbursement. Offsetting an earlier transaction made in error is a reversal; a refund returns money a merchant already received.","code":"Loan L-204 - activity\n01 Mar  +$10,000  approved funds paid into the borrower's\n                  current account\n01 Apr     -$480  instalment: principal $400, interest $80\n15 Apr      -$25  late fee charged\n16 Apr      +$25  offsets the 15 Apr late fee, which was\n                  charged in error\n01 May     -$480  instalment: principal $404, interest $76"},
    {"topic":"introduction-to-financial-transactions","section":"Refunds versus reversals","question":"Which names fit cases A, B and C?","options":["Refund, reversal, chargeback","Reversal, refund, chargeback","Refund, chargeback, reversal","Chargeback, reversal, refund"],"correct":0,"explanation":"A refund returns money the merchant already received as a new linked transaction; a reversal offsets an earlier transaction, often an error; a chargeback is a dispute-related return under card network rules.","code":"Case A  Customer returns shoes bought five days ago;\n        the shop sends $60 back as a separate transaction\n        linked to the original purchase TX-1.\nCase B  A system error created a duplicate $60 debit,\n        TX-2; an entry linked to TX-2 offsets it.\nCase C  Customer disputes a card charge with the bank;\n        the money comes back under card network rules.\nEach case is linked to the original transaction."},
    {"topic":"introduction-to-financial-transactions","section":"Refunds versus reversals","question":"A $40 card purchase was accidentally submitted twice by the payments system, and the merchant never asked for the second $40. Ops plans to fix it as a merchant refund. Why is a reversal the better fit?","options":["A refund is only for amounts above $100","The duplicate was an error, and a reversal offsets an erroneous transaction","A refund never links to the original, so it can't be traced","Reversals are new purchases that replace the original one"],"correct":1,"explanation":"A reversal offsets an earlier transaction, often because it was an error or didn't complete. A refund returns money the merchant already received for a real sale."},
    {"topic":"introduction-to-financial-transactions","section":"Refunds versus reversals","question":"Which instructions are scheduled payments rather than recurring ones?","options":["P1, P3 and P6","P2 and P4","P2, P4 and P5","P5 only"],"correct":1,"explanation":"Scheduled payments run once at a set future date (P2, P4). P1, P3 and P6 repeat, so they are recurring; P5 runs now.","code":"Instruction list - customer M. Hall\nP1  Streaming subscription, $12 every month\nP2  $2,500 deposit on a car, on 30 June (once)\nP3  Savings sweep of $100 every Friday\nP4  Tuition $1,800 on 5 September (single payment)\nP5  Pay the electricity bill right now\nP6  Insurance premium, $90 every month\nRecurring = repeats on a schedule"},
    {"topic":"introduction-to-financial-transactions","section":"Identifiers, timestamps, references and statuses","question":"What would have prevented the double debit?","options":["A posted timestamp on each request","A unique transaction id the server checks to refuse repeats","Showing the first request as failed instead of pending","Splitting the payment into two requests of 125.00"],"correct":1,"explanation":"The lesson says every transaction needs a unique identifier so it can be found and never processed twice. With one sent on the retry, the server could spot the repeat.","code":"POST /payments  (app retries after a timeout)\nRequest 1  {amount: 250.00, to: \"ACC-88\", ref: \"INV-7\"}\n           -> timeout, no response received\nRequest 2  {amount: 250.00, to: \"ACC-88\", ref: \"INV-7\"}\n           -> 201 {id: \"p_9f2\", status: \"posted\"}\nLedger for ACC-88 sender: two debits of 250.00 for INV-7\nThe server creates a fresh id for every request it receives.\nThe app sends no id of its own."},
    {"topic":"introduction-to-financial-transactions","section":"Identifiers, timestamps, references and statuses","question":"Operations asks when the funds for this transaction moved between the banks. What does the record tell them?","options":["09:14:09, since posted_at is the settlement time","09:14:05, since that's when the payment was created","Nothing yet: it has no settled timestamp, so it isn't settled","It can't be known, because original_ref is null"],"correct":2,"explanation":"The lesson lists separate timestamps for created, posted and settled. This record has no settled time, so settlement isn't recorded.","code":"{\n  \"id\": \"tx_7781\",\n  \"status\": \"posted\",\n  \"created_at\": \"2026-03-02T09:14:05Z\",\n  \"posted_at\": \"2026-03-02T09:14:09Z\",\n  \"original_ref\": null,\n  \"network_ref\": \"ACH-55-0091\",\n  \"amount\": 140.00\n}"},
    {"topic":"introduction-to-financial-transactions","section":"Practical: classify 30 transactions","question":"One field in this student's classification is wrong. Which one?","options":["Channel","Institution","Direction","Impact"],"correct":2,"explanation":"The purchase reduces the customer's balance, so it's a debit to the customer, as in the lesson's own example.","code":"Txn: card purchase at a supermarket POS terminal\n     customer banks at Harbour Bank,\n     merchant banks at Island Bank\nStudent's classification\n  Type ............ card purchase\n  Channel ......... POS\n  Participants .... customer, merchant, two banks\n  Direction ....... credit to the customer\n  Institution ..... off-us\n  Impact .......... monetary"},
    {"topic":"introduction-to-financial-transactions","section":"Practical: classify 30 transactions","question":"Customer A pays customer B $200 by internal transfer; both bank at Harbour Bank. Which classification is right?","options":["On-us and monetary, with a debit to A and a credit to B","Off-us and monetary, with one entry on A's account only","On-us and non-monetary, since no money leaves the bank","Off-us and non-monetary, since it moves between customers"],"correct":0,"explanation":"It changes balances, so it's monetary; both accounts are at one bank, so it's on-us; and it creates more than one entry: a debit to A and a credit to B."},
    {"topic":"introduction-to-financial-transactions","section":"Ways to classify transactions","question":"Which channel values fill E1 to E6, in order?","options":["Branch, POS, web, API, ATM, mobile","POS, branch, API, web, ATM, mobile","Branch, ATM, API, web, POS, mobile","Branch, POS, API, web, ATM, mobile"],"correct":3,"explanation":"Teller = branch, card terminal = POS, software calling an endpoint = API, website = web, cash machine = ATM, phone app = mobile.","code":"Event feed (channel field blank)\nE1  Teller accepts cash over the counter\nE2  Card tapped at a cafe's payment terminal\nE3  Accounting software calls the bank's /payments endpoint\nE4  Customer pays on the bank's website from a laptop\nE5  Customer withdraws at a cash machine\nE6  Customer pays in the bank's phone app\nAllowed: ATM, POS, mobile, web, branch, API"},
    {"topic":"introduction-to-financial-transactions","section":"Common transaction types","question":"Which description of instruction WX-301 is accurate?","options":["Domestic, single-currency wire pushed by the payer","Cross-border, multi-currency wire pulled by the payee","Cross-border, multi-currency wire pushed by the payer","Cross-border, single-currency on-us transfer by the payer"],"correct":2,"explanation":"It crosses from the US to Jamaica, converts USD to JMD (foreign exchange, multi-currency), goes between different banks via a wire system, and the payer sends it (push).","code":"Instruction WX-301\nFrom:      Bank of Ohio, US - USD account of R. Grant\nTo:        Harbour Bank, Jamaica - JMD account of his mother\nAmount:    USD 500, converted to JMD at the bank's rate\nSent via:  wire system\nInitiated: by R. Grant (the payer) on the web banking site\nRepeats:   no\nPurpose:   one-off gift"},
    {"topic":"introduction-to-financial-transactions","section":"More transaction types","question":"Which statement about this file is false?","options":["It is payroll, distributing compensation to staff","It is batch processing rather than real-time","It is pulled by the employees from Bayside","It is recurring, as it repeats every month"],"correct":2,"explanation":"An ACH credit is initiated by the sender, so Bayside (the payer) pushes the funds. The other statements are true.","code":"Batch file PAY-2026-03 (employer: Bayside Ltd)\nRecords:    240 employees, total JMD 18,600,000\nSubmitted:  by Bayside at 18:00 in one file\nProcessed:  in the bank's nightly run\nRepeats:    every month on the 25th\nRail:       ACH credit to each employee's bank\nPurpose:    monthly salaries\nMandates:   none held from employees"},
    {"topic":"introduction-to-financial-transactions","section":"Identifiers, timestamps, references and statuses","question":"Why does a transaction need references in addition to its own unique identifier?","options":["References replace timestamps when a transaction is posted","They link it to the instruction, the original transaction or the network","They let the same transaction be processed twice safely","They hold the status: pending, posted or failed"],"correct":1,"explanation":"The lesson says references link the transaction to the customer's instruction, the original transaction or the payment network."},
    {"topic":"introduction-to-financial-transactions","section":"More transaction types","question":"A shop refuses to refund a customer for a card purchase she says never arrived. She disputes it with her bank, and the money comes back under card network rules. What is this?","options":["A reversal of an error by the shop","A refund linked to the original sale","A chargeback","A balance inquiry followed by a credit"],"correct":2,"explanation":"A chargeback is a dispute-related return under card network rules; a refund is the merchant returning money, and a reversal offsets an error."},
    {"topic":"introduction-to-financial-transactions","section":"Monetary and non-monetary transactions","question":"A tester logs this defect. What is the correct verdict?","options":["Not a defect: address and PIN changes are non-monetary","Defect: every change must post a debit and a credit","Defect: the address change should post as a credit","Not a defect, but the PIN change should post an entry"],"correct":0,"explanation":"A non-monetary transaction doesn't move money, such as a change of address or PIN, so it creates no ledger entry.","code":"DEFECT D-341\nSteps:   customer updates home address in the app\nActual:  address saved; no ledger entry; balance unchanged\nExpected (tester): a $0.00 monetary entry is posted, so\n         every change has a debit or credit\nAlso seen: PIN change creates no entry either\nSeverity proposed: high\nEnvironment: UAT"},
    {"topic":"transaction-processing-fundamentals","section":"The transaction lifecycle","question":"Compared with the course lifecycle, which two stages in this log are in the wrong order?","options":["4 and 5","2 and 3","8 and 9","6 and 7"],"correct":0,"explanation":"Risk and compliance (fraud, sanctions and limit controls) comes before authorization, which permits the transaction and reserves funds.","code":"tx_8810 stage log\n1   Initiation            request submitted from the app\n2   Authentication        one-time code verified\n3   Validation            account, currency, amount, format OK\n4   Authorization         permitted; funds reserved\n5   Risk and compliance   fraud, sanctions and limits OK\n6   Routing               rail = interbank instant\n7   Execution and posting entries recorded\n8   Clearing              obligations calculated\n9   Settlement            obligations discharged\n10  Reconciliation        records matched"},
    {"topic":"transaction-processing-fundamentals","section":"The transaction lifecycle","question":"Each error below stopped a different transaction. Which mapping of error to lifecycle stage is right?","options":["A validation, B authentication, C authorization, D routing","A authentication, B validation, C routing, D authorization","A authentication, B risk and compliance, C validation, F clearing","A authentication, B validation, C risk and compliance, D authorization"],"correct":3,"explanation":"Verifying identity is authentication, format checks are validation, sanctions screening is risk and compliance, and reserving funds is authorization. E is routing and F reconciliation.","code":"Error log (one line per transaction)\nA  One-time code wrong three times\nB  Account number format invalid\nC  Payee name matches a sanctions list entry\nD  Not enough available funds to reserve\nE  No route found to the destination bank\nF  Counterparty records don't match at day end\nAll errors were raised by the bank's transaction service."},
    {"topic":"transaction-processing-fundamentals","section":"Authentication versus authorization","question":"What is the best reply to this complaint?","options":["The decline is a bug: an authenticated user's payments must pass","The login failed in secret, which is why the transfer was declined","The decline means the account must be frozen for investigation","Authentication proved who you are; authorization still checks limits"],"correct":3,"explanation":"Authentication checks who is making the request; authorization decides whether this transaction is allowed. A fully authenticated customer can still be declined, here by the daily limit.","code":"09:01  Login: password OK, one-time code OK\n09:03  Transfer $5,000 to a first-time payee\n09:03  Result: DECLINED - daily limit is $2,000\n09:05  Complaint from customer:\n       \"I passed every security check, so the bank\n        had no right to decline my transfer.\"\nAccount: active, not frozen\nAvailable balance: $9,400"},
    {"topic":"transaction-processing-fundamentals","section":"Authentication versus authorization","question":"Which checks in this list are authentication?","options":["C1 and C2","C1, C2 and C3","C3, C4 and C5","C1 to C5, all of them"],"correct":0,"explanation":"Authentication verifies who is making the request (password, one-time code). Checking funds and limits decides whether the transaction is allowed: authorization.","code":"Checks run for a $250 web payment\nC1  Customer enters their password\nC2  One-time code sent to the phone, entered correctly\nC3  Is the available balance at least $250?\nC4  Is the $250 within the per-transaction limit?\nC5  Is the daily limit still not exceeded?\nC6  Customer's PIN verified at the bank's kiosk earlier\nOnly C1 to C5 happen in this web session."},
    {"topic":"transaction-processing-fundamentals","section":"Limits, screening and holds","question":"What are the ledger and available balances at 09:00 and at 11:00?","options":["09:00 $800/$800; 11:00 $738/$738","09:00 $900/$800; 11:00 $838/$738","09:00 $900/$800; 11:00 $838/$838","09:00 $900/$900; 11:00 $838/$838"],"correct":2,"explanation":"A hold lowers the available balance but posts nothing, so 09:00 is $900/$800. When $62 posts and the hold is released, both become $838.","code":"Time   Event                                    Ledger  Available\n08:00  Start                                    $900    $900\n09:00  Fuel pump places a $100 hold             ?       ?\n11:00  Fuel purchase posts at $62;              ?       ?\n       the $100 hold is released\nNo other activity on the account.\nAvailable = ledger - holds - pending debits\nAmounts in USD"},
    {"topic":"transaction-processing-fundamentals","section":"Limits, screening and holds","question":"Which statement about holds is false?","options":["A hold reduces the available balance before anything is posted","A hold is released when the transaction posts","A hold posts an entry that reduces the ledger balance","A hold is released if the transaction is cancelled or expires"],"correct":2,"explanation":"A hold reserves funds without posting anything, so the ledger balance doesn't change; only the available balance drops."},
    {"topic":"transaction-processing-fundamentals","section":"Limits, screening and holds","question":"Declined requests don't count toward any limit, and the account has plenty of money. Which requests are declined?","options":["12:00 only","12:00, 13:00 and 14:00","12:00 and 13:00","13:00 and 14:00"],"correct":2,"explanation":"12:00 is over the $3,000 per-transaction limit; 13:00 takes ATM use to $900, over $800. At 14:00 the approved total becomes $2,500 + $600 + $1,900 = $5,000, which is within the daily limit.","code":"Limits for account C-12\n  per transaction (any channel)    up to $3,000\n  daily total (any channel)        up to $5,000\n  ATM channel per day              up to $800\nToday's requests, in order\n  10:00  mobile transfer   $2,500\n  11:00  ATM withdrawal      $600\n  12:00  web transfer      $3,200\n  13:00  ATM withdrawal      $300\n  14:00  mobile transfer   $1,900"},
    {"topic":"transaction-processing-fundamentals","section":"Posting, clearing and settlement","question":"In this card payment timeline, when do funds actually move between the banks?","options":["Mon 14:02, when the issuer approves","Mon 14:03, when the entry is posted","Tue 02:00, during clearing","Wed 10:00, at settlement"],"correct":3,"explanation":"Clearing (Tuesday) exchanges details and calculates obligations; settlement (Wednesday) is when funds actually move between institutions. Authorization doesn't mean the merchant has been paid.","code":"Mon 14:02  Issuer approves the authorization\nMon 14:02  Merchant prints the customer's receipt\nMon 14:03  Customer's ledger entry posted by the issuer\nMon 23:00  Merchant submits its capture batch\nTue 02:00  Network exchanges transaction details and\n           calculates who owes whom\nWed 10:00  Obligations discharged between issuer and\n           acquirer"},
    {"topic":"transaction-processing-fundamentals","section":"Posting, clearing and settlement","question":"A merchant complains: \"The issuer approved the card payment yesterday, yet the money isn't in my account.\" What explains it?","options":["Approval isn't payment: clearing and settlement often happen later","The approval must have been reversed, since approval moves the funds","The customer's bank only posts entries after the merchant is paid","The acquirer is holding the funds as a fraud penalty by default"],"correct":0,"explanation":"The lesson says authorization doesn't necessarily mean the merchant has received funds; settlement often happens later."},
    {"topic":"transaction-processing-fundamentals","section":"Completion, failure, decline and pending","question":"Which label shown in the app is wrong?","options":["T1","T3","T5","T4"],"correct":3,"explanation":"A transaction waiting for processing or confirmation is pending; showing it as failed misleads the customer.","code":"Txn  What happened                                 App label\n---  --------------------------------------------  ---------\nT1   Issuer refused it: not enough funds           Declined\nT2   All required stages done                      Completed\nT3   Rail timed out; processing couldn't finish    Failed\nT4   Sent to the rail; awaiting confirmation       Failed\nT5   Over the daily limit at authorization         Declined\nRule: show customers an accurate status"},
    {"topic":"transaction-processing-fundamentals","section":"Completion, failure, decline and pending","question":"Which statement about transaction outcomes is false?","options":["Declined means processing started but couldn't finish","Completed means all required stages are done","Pending means waiting for processing or confirmation","A pending payment shouldn't be shown as completed"],"correct":0,"explanation":"Declined means authorization was refused. Processing that couldn't finish is a failure."},
    {"topic":"transaction-processing-fundamentals","section":"Example: a $100 card payment","question":"Which line contradicts the course's $100 card payment example?","options":["Line 2","Line 4","Line 5","Line 7"],"correct":3,"explanation":"Capture, clearing and settlement follow afterwards, so the merchant receives funds later, not when the receipt is printed.","code":"1  Customer pays a merchant $100 by card\n2  Merchant sends an authorization request to its acquirer\n3  Acquirer routes it through the card network\n4  Card network passes it to the customer's issuing bank\n5  Issuer approves; the response goes back via the\n   network and acquirer to the merchant\n6  Merchant gives the customer a receipt\n7  Merchant has received the $100 at this point"},
    {"topic":"transaction-processing-fundamentals","section":"Example: a $100 card payment","question":"In the $100 card payment, whose system decides whether to approve the payment?","options":["The merchant's acquirer","The card network","The customer's issuing bank","The merchant's terminal"],"correct":2,"explanation":"The acquirer routes the request through the network to the issuer, and the issuer approves it."},
    {"topic":"transaction-processing-fundamentals","section":"Practical: trace two transactions","question":"A trainee traces a $45 debit card purchase. What belongs in the last row?","options":["$255 and $255","$210 and $210","$300 and $255","$255 and $210"],"correct":0,"explanation":"Settlement moves funds between institutions; the customer's entry was already posted, so both balances stay at $255.","code":"Debit card purchase $45 - customer balances\nStage                    Ledger   Available\nBefore                   $300     $300\nAuthorization (hold)     $300     $255\nPosting (hold released)  $255     $255\nClearing                 $255     $255\nSettlement               ?        ?\n(no other activity on the account)"},
    {"topic":"transaction-processing-fundamentals","section":"Practical: trace two transactions","question":"A bank transfer is shown as pending. Which statement about it is right?","options":["It should be failed, because no confirmation has arrived","Pending is right: it awaits confirmation, funds still reserved","It should be completed, because execution has started","It should be declined, because clearing hasn't started yet"],"correct":1,"explanation":"Pending means waiting for processing or confirmation. Authorization reserved the funds, so the available balance stays reduced until the outcome is known.","code":"tx_4410 bank transfer $1,200\n09:00  initiation        ok\n09:00  authentication    ok\n09:00  validation        ok\n09:01  risk/compliance   ok\n09:01  authorization     ok - funds reserved\n09:01  routing           rail = interbank\n09:01  execution         sent to rail; no confirmation yet\nstatus shown to customer: PENDING"},
    {"topic":"transaction-processing-fundamentals","section":"Why should you know this?","question":"A developer's design reserves funds at initiation, before authentication and validation run. Why does this conflict with the course lifecycle?","options":["Funds should never be reserved; holds are only for hotels","Reserving belongs at settlement, after the funds have moved","Reserving belongs to authorization, after the earlier checks pass","Reserving at initiation is required, so the design is correct"],"correct":2,"explanation":"Authorization permits the transaction and reserves funds where applicable; it comes after authentication, validation and risk checks."},
    {"topic":"transaction-processing-fundamentals","section":"The transaction lifecycle","question":"Which lifecycle stage handles this report, and what should it do?","options":["Clearing: resend all 1,204 transfers to the rail","Settlement: pay the rail $500 to make totals agree","Notification: tell all customers their transfers failed","Reconciliation: investigate the 1 transfer and $500 gap"],"correct":3,"explanation":"Reconciliation matches records and investigates discrepancies; the ledger has one more transfer and $500 more than the rail report.","code":"End of day - instant transfers, 14 March\nSource                   Count    Total\nOur ledger               1,204    $3,410,250.00\nRail settlement report   1,203    $3,409,750.00\nDifference                   1    $500.00\nSettlement already completed by the rail\nAll 1,204 customers were notified at posting\nQuestion: what now?"},
    {"topic":"transaction-processing-fundamentals","section":"Posting, clearing and settlement","question":"Clearing has worked out today's obligations between two banks. If they are settled net, what single movement settles them?","options":["Bank B pays Bank A $150","Bank A pays Bank B $150","Bank A pays Bank B $900","No movement, as they cancel out"],"correct":1,"explanation":"A owes B $700 + $200 = $900; B owes A $450 + $300 = $750. Net, A pays B $150.","code":"Payments cleared today\nBank A -> Bank B   $700\nBank B -> Bank A   $450\nBank A -> Bank B   $200\nBank B -> Bank A   $300\nClearing = exchange details, calculate who owes whom\nSettlement = discharge the obligations\nMode: net"},
    {"topic":"transaction-processing-fundamentals","section":"The transaction lifecycle","question":"Which check belongs to validation rather than to risk and compliance?","options":["Screening the payee against sanctions lists","Scoring the payment for fraud","Checking the daily limit isn't exceeded","Checking the currency is valid for the account"],"correct":3,"explanation":"Validation checks account, currency, amount and format. Fraud, sanctions and limit controls are the risk and compliance stage."},
    {"topic":"transaction-processing-fundamentals","section":"The transaction lifecycle","question":"On one card rail, authorization and routing happen in a single round trip. Does this break the course's lifecycle?","options":["No: stages vary by rail and may be combined or run asynchronously","Yes: each stage must always run as a separate step, in order","Yes: routing must always run after settlement on card rails","No: card payments skip authorization entirely"],"correct":0,"explanation":"The lesson says stages vary by payment rail and may run asynchronously or be combined."},
    {"topic":"transaction-processing-fundamentals","section":"Completion, failure, decline and pending","question":"What went wrong in this timeline?","options":["The SMS reported a pending payment as completed","The status should have stayed pending after 11:30","The rail should not reject payments to closed accounts","The reserved funds should stay held after a failure"],"correct":0,"explanation":"Customers need accurate statuses: a pending payment mustn't be shown as completed. Notification should report the real outcome.","code":"09:00  Transfer of $300 submitted; status = pending\n09:00  SMS sent: \"Your payment of $300 is complete\"\n11:30  Rail rejects it: beneficiary account closed\n11:30  Status = failed; reserved funds released\n11:45  Customer calls: \"You told me it was complete!\"\nNotification template used: PAYMENT_DONE\nTrigger: on submission\nFinal status: failed"},
    {"topic":"banking-accounting-and-ledgers","section":"Double-entry bookkeeping","question":"A customer deposits $500 cash at a branch. Which journal is right?","options":["A, because the customer's balance goes up","B, because cash rises and the deposit liability rises","C, because the cash is new income for the bank","D, because the cash will be lent out"],"correct":1,"explanation":"Cash is an asset that increases with a debit; the deposit is a liability that increases with a credit.","code":"Candidate journals for: $500 cash deposit\nOption  Debit                      Credit\n------  -------------------------  -------------------------\nA       Customer deposits   500    Cash                500\nB       Cash                500    Customer deposits   500\nC       Cash                500    Fee income          500\nD       Cash                500    Loans               500\nBank's view: deposits are liabilities"},
    {"topic":"banking-accounting-and-ledgers","section":"Practical: double-entry practice","question":"Which rows of this practical journal are wrong?","options":["Only the ATM withdrawal row","The cash deposit and ATM withdrawal rows","The fee row and its reversal: sides swapped","None: the totals match, so all rows are right"],"correct":2,"explanation":"A fee reduces the customer's deposit (debit deposits) and adds fee income (credit fee income); the reversal does the opposite. Equal totals don't prove each row is right.","code":"Event                 Debit                     Credit\n--------------------  ------------------------  ------------------------\n$500 cash deposit     Cash 500                  Customer deposits 500\n$100 ATM withdrawal   Customer deposits 100     Cash 100\n$200 transfer A->B    Deposits A 200            Deposits B 200\n$5 monthly fee        Fee income 5              Customer deposits 5\nReversal of the fee   Customer deposits 5       Fee income 5\nTotals                810                       810"},
    {"topic":"banking-accounting-and-ledgers","section":"Practical: double-entry practice","question":"Starting from zero, these events are posted. What is customer A's deposit balance, and what does the trial balance total on each side?","options":["$340; $650 debits and $650 credits","$350; $650 debits and $650 credits","$650; $650 debits and $650 credits","$350; $660 debits and $660 credits"],"correct":1,"explanation":"A: 800 - 150 - 300 - 10 + 10 = 350; B has 300. Cash is a $650 debit; deposits A and B are $650 of credits; fee income nets to 0.","code":"1  A deposits $800 cash\n2  A withdraws $150 cash at an ATM\n3  A transfers $300 to customer B (same bank)\n4  Bank charges A a $10 monthly fee\n5  Bank reverses the $10 fee\nAccounts: cash, deposits A, deposits B, fee income\nAll entries posted; no other activity\nB's deposit starts at $0"},
    {"topic":"banking-accounting-and-ledgers","section":"Double-entry bookkeeping","question":"Which statement about a bank's double-entry records is false?","options":["Every transaction touches at least two accounts","Total debits always equal total credits","A customer deposit is a liability for the bank","Debiting a customer's deposit account increases it"],"correct":3,"explanation":"A liability account increases with a credit and decreases with a debit, so debiting a deposit account reduces it."},
    {"topic":"banking-accounting-and-ledgers","section":"Double-entry bookkeeping","question":"A customer's salary of $1,200 arrives, and her statement shows \"CREDIT $1,200\". In the bank's own ledger, what happens to her deposit account?","options":["It is debited, because the bank's view is the opposite","It is credited, because the bank's liability to her increases","It is debited, because cash is the bank's asset","Nothing changes until the salary is spent"],"correct":1,"explanation":"Her deposit is a liability for the bank, and a liability increases with a credit, so the bank credits it, matching the credit she sees."},
    {"topic":"banking-accounting-and-ledgers","section":"Chart of accounts and ledgers","question":"Which line of this chart of accounts extract is classified wrongly?","options":["1100","1200","3000","2000"],"correct":3,"explanation":"Customer deposits are money the bank must give back, so they are a liability, not an asset.","code":"Chart of accounts (extract)\nCode  Account                     Type\n1000  Cash                        Asset\n1100  Reserves at central bank    Asset\n1200  Loans to customers          Asset\n2000  Customer deposits           Asset\n3000  Equity                      Equity\n4000  Fee income                  Income\n9000  Suspense                    Suspense"},
    {"topic":"banking-accounting-and-ledgers","section":"Chart of accounts and ledgers","question":"What does this comparison show?","options":["The subledgers total $61,530.75, $100 short of the general ledger","The subledgers total $61,630.75, matching the general ledger","The subledgers total $61,530.75, $100 more than the general ledger","Subledgers don't roll up, so no comparison is meaningful"],"correct":0,"explanation":"12,400.00 + 3,150.50 + 980.25 + 45,000.00 = 61,530.75, which is $100 less than the general ledger's $61,630.75; the difference needs investigating.","code":"Customer deposits subledger (by account)\nACC-01    $12,400.00\nACC-02     $3,150.50\nACC-03       $980.25\nACC-04    $45,000.00\n---------------------------\nGeneral ledger: Customer deposits   $61,630.75\nSubledgers should roll up into the general ledger"},
    {"topic":"banking-accounting-and-ledgers","section":"Chart of accounts and ledgers","question":"An auditor wants the individual debit and credit lines recorded for transfer T-55. Where should you look?","options":["The chart of accounts","The journal entries for T-55","The trial balance totals","The general ledger's account list only"],"correct":1,"explanation":"Journal entries are the individual debit and credit lines recorded for each transaction; the chart of accounts only lists the accounts."},
    {"topic":"banking-accounting-and-ledgers","section":"Pending and posted, value and posting dates","question":"What is the ledger balance after these transactions, and from which date does T1 count for interest?","options":["$1,250, from 3 Mar","$1,450, from 3 Mar","$1,250, from 1 Mar","$1,450, from 1 Mar"],"correct":3,"explanation":"Only posted entries count: 500 + 1,000 - 50 = 1,450 (the held $200 reduces only the available balance). Interest follows the value date, 1 Mar.","code":"Opening ledger balance on 1 Mar: $500\nTxn  Status    Posting date  Value date  Amount\nT1   posted    3 Mar         1 Mar       +$1,000 (salary)\nT2   pending   -             -           -$200 (card, held)\nT3   posted    3 Mar         3 Mar       -$50\nInterest uses the value date.\nLedger = posted entries only\nAvailable = ledger - holds"},
    {"topic":"banking-accounting-and-ledgers","section":"Pending and posted, value and posting dates","question":"Which statement about pending and posted transactions is false?","options":["A pending transaction is known but not yet in the ledger","The posting date is when the entry is recorded","The value date can differ from the posting date","A hold lowers the ledger balance but not the available balance"],"correct":3,"explanation":"It's the other way round: holds reduce the available balance without changing the ledger balance."},
    {"topic":"banking-accounting-and-ledgers","section":"Example: an internal transfer","question":"Customer A transfers $750 to customer B at the same bank. Which values are right for the Validated and Posted rows?","options":["Validated $2,500/$300; posted $1,750/$1,050","Validated $1,750/$1,050; posted $1,750/$1,050","Validated $2,500/$300; posted $1,750/$300","Validated $2,500/$1,050; posted $1,750/$1,050"],"correct":0,"explanation":"Balances don't change until posting; then A has $1,750 and B $1,050, and the total stays $2,800.","code":"Stage       A balance   B balance\nInitiated   $2,500      $300\nValidated   ?           ?\nPosted      ?           ?\nCompleted   ?           ?\nIgnore fees and holds.\nBank's ledger: Dr A's deposit, Cr B's deposit\nEntries commit atomically at posting"},
    {"topic":"banking-accounting-and-ledgers","section":"Example: an internal transfer","question":"In an internal transfer, why must the debit to A's deposit and the credit to B's deposit commit atomically?","options":["So the transfer can post faster than other transactions","If only one side posted, debits and credits wouldn't balance","So that fees and holds are added to the transfer","Atomic commits let the value date differ from posting"],"correct":1,"explanation":"Both entries commit together so the ledger always balances and total customer balances stay the same; a one-sided post would leave it out of balance."},
    {"topic":"banking-accounting-and-ledgers","section":"Trial balance and reconciliation","question":"What does this trial balance tell you?","options":["It's fine: a trial balance only lists balances","Fee income must be removed, as income isn't in it","An entry is missing or wrong; trace the $500 gap","Cash should be credited to make the totals agree"],"correct":2,"explanation":"A trial balance checks that total debits equal total credits. Here credits exceed debits by $500, so an entry is missing or wrong, for example a one-sided posting.","code":"Trial balance - end of day\nAccount               Debit       Credit\nCash                  95,000\nLoans                 40,000\nCustomer deposits                 85,000\nEquity                            50,000\nFee income                           500\nTotals               135,000     135,500"},
    {"topic":"banking-accounting-and-ledgers","section":"Trial balance and reconciliation","question":"The trial balance agrees, but the card processor's report shows $300 more in purchases than the bank's ledger. Which process catches and investigates this?","options":["Reconciliation","The trial balance, run again","Double-entry posting","The chart of accounts"],"correct":0,"explanation":"A trial balance only checks the ledger's own debits and credits; reconciliation compares the ledger with other records, such as processor reports, and investigates differences."},
    {"topic":"banking-accounting-and-ledgers","section":"Double-entry bookkeeping","question":"A bank disburses a $30,000 loan into the borrower's deposit account. Which journal is right?","options":["Dr Cash 30,000 / Cr Loans 30,000","Dr Customer deposits 30,000 / Cr Loans 30,000","Dr Loans 30,000 / Cr Customer deposits 30,000","Dr Loans 30,000 / Cr Equity 30,000"],"correct":2,"explanation":"The loan is an asset, increased by a debit; the borrower's deposit is a liability, increased by a credit.","code":"Loan L-881 approved\nAmount            $30,000\nPaid into         borrower's deposit account at this bank\nCash paid out     none\nBank's accounts   Cash (asset), Loans (asset),\n                  Customer deposits (liability),\n                  Equity\nJournal required: one debit and one credit"},
    {"topic":"banking-accounting-and-ledgers","section":"Double-entry bookkeeping","question":"Which statement about journal JE-3301 is right?","options":["It balances (480 = 400 + 80) across three accounts","It doesn't balance, because there are three lines","Customer deposits should be credited, as the customer paid","Loans should be debited, because the loan is repaid"],"correct":0,"explanation":"Total debits (480) equal total credits (400 + 80). The deposit liability falls (debit), the loan asset falls (credit) and interest income rises (credit).","code":"Journal JE-3301\nLoan repayment of $480 from the customer's\ncurrent account at the same bank\nLine  Account                     Debit    Credit\n1     Customer deposits           480\n2     Loans to customers                   400\n3     Interest income                       80\nTotals                            480      480"},
    {"topic":"banking-accounting-and-ledgers","section":"Chart of accounts and ledgers","question":"Which statement about ledgers is false?","options":["The general ledger is the bank-wide record of all accounts","Subledgers hold detail, such as one per customer account","Subledgers replace the general ledger for customer accounts","The chart of accounts lists every account the bank uses"],"correct":2,"explanation":"Subledgers roll up into the general ledger; they add detail rather than replace it."},
    {"topic":"banking-accounting-and-ledgers","section":"Pending and posted, value and posting dates","question":"What are the three customers' ledger balances after this activity?","options":["A $850, B $600, C $300","A $800, B $700, C $250","A $850, B $700, C $300","A $850, B $700, C $200"],"correct":3,"explanation":"Only posted entries count: A 1,000 - 200 + 50 = 850; B 500 + 200 = 700; C 250 - 50 = 200. The pending transfer isn't in the ledger yet.","code":"Customer ledger balances before\n  A $1,000    B $500    C $250\nActivity (same bank)\n  Posted   A -> B   $200\n  Pending  B -> C   $100   validated, not yet posted\n  Posted   C -> A    $50\nLedger = posted entries only\nIgnore fees and holds"},
  ] as MasterSeedQuestion[]).map(retireFirst(120)),
};
