import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "banking-products-and-customer-accounts",
  "idPrefix": "fin.products",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "A customer sees different balances on their statement and in the app. What concept explains it?",
      "options": ["Exchange rates applied to the account", "Interest rates applied to the balance", "Ledger balance versus available balance", "Branch opening hours for the bank"],
      "correct": 2,
      "explanation": "Use case 2."
    },
    {
      "section": "Why should you know this?",
      "question": "Compliance asks you to freeze an account. What must you understand?",
      "options": [
        "How to delete the account",
        "How to raise interest",
        "How to change the logo",
        "What a freeze must block"
      ],
      "correct": 3,
      "explanation": "Use case 3."
    },
    {
      "section": "Deposit accounts",
      "question": "Which account is the everyday account for payments, cards and transfers?",
      "options": ["Current or checking account", "Fixed deposit account", "Mortgage loan account", "Prepaid card account"],
      "correct": 0,
      "explanation": "Current account."
    },
    {
      "section": "Deposit accounts",
      "question": "Which account usually earns interest and may limit transactions?",
      "options": [
        "Savings account",
        "Current account",
        "Credit card",
        "Mortgage"
      ],
      "correct": 0,
      "explanation": "Savings."
    },
    {
      "section": "Deposit accounts",
      "question": "Money locked away for a fixed period at a fixed rate is what?",
      "options": [
        "A fixed (term) deposit",
        "A current account",
        "A prepaid card",
        "A personal loan"
      ],
      "correct": 0,
      "explanation": "Fixed deposit."
    },
    {
      "section": "Deposit accounts",
      "question": "What usually happens if you withdraw a fixed deposit early?",
      "options": [
        "You earn extra interest",
        "Nothing",
        "A penalty applies",
        "The bank closes"
      ],
      "correct": 2,
      "explanation": "Early withdrawal."
    },
    {
      "section": "Deposit accounts",
      "question": "Which account usually pays little or no interest?",
      "options": ["Current or checking account", "Fixed deposit account", "Savings account", "Term deposit account"],
      "correct": 0,
      "explanation": "Low interest."
    },
    {
      "section": "Loans and cards",
      "question": "Which loan is secured on property?",
      "options": [
        "Personal loan",
        "Mortgage",
        "Credit card",
        "Prepaid card"
      ],
      "correct": 1,
      "explanation": "Mortgage."
    },
    {
      "section": "Loans and cards",
      "question": "Financing for a business is called what?",
      "options": [
        "A commercial loan",
        "A mortgage",
        "A prepaid card",
        "A savings account"
      ],
      "correct": 0,
      "explanation": "Commercial loan."
    },
    {
      "section": "Loans and cards",
      "question": "Which card spends directly from the customer's account?",
      "options": [
        "Credit card",
        "Debit card",
        "Prepaid card",
        "Loyalty card"
      ],
      "correct": 1,
      "explanation": "Debit."
    },
    {
      "section": "Loans and cards",
      "question": "Which card spends against a credit limit that's repaid later?",
      "options": [
        "Credit card",
        "Debit card",
        "Prepaid card",
        "ATM card"
      ],
      "correct": 0,
      "explanation": "Credit."
    },
    {
      "section": "Loans and cards",
      "question": "Which card spends a balance loaded in advance?",
      "options": [
        "Credit card",
        "Debit card",
        "Mortgage card",
        "Prepaid card"
      ],
      "correct": 3,
      "explanation": "Prepaid."
    },
    {
      "section": "Loans and cards",
      "question": "What does a digital wallet store?",
      "options": ["Only photos of the customer's cards", "Only loyalty points from shops", "Payment credentials or a balance on a phone", "Bank branch locations near the user"],
      "correct": 2,
      "explanation": "Wallet."
    },
    {
      "section": "Loans and cards",
      "question": "An amount borrowed by an individual and repaid in instalments with interest is what?",
      "options": [
        "A fixed deposit",
        "A personal loan",
        "A current account",
        "A prepaid card"
      ],
      "correct": 1,
      "explanation": "Personal loan."
    },
    {
      "section": "The account lifecycle",
      "question": "What is the first stage of the account lifecycle?",
      "options": ["Closure of the account", "A freeze on the account", "Active everyday use", "Application and onboarding"],
      "correct": 3,
      "explanation": "Stage 1."
    },
    {
      "section": "The account lifecycle",
      "question": "What happens during onboarding?",
      "options": ["Paying interest on the opening balance", "Closing any older accounts first", "Collecting details and identity documents", "Issuing chargebacks for old disputes"],
      "correct": 2,
      "explanation": "Onboarding."
    },
    {
      "section": "The account lifecycle",
      "question": "Which stage covers identity, eligibility and compliance checks?",
      "options": [
        "Closure",
        "Active use",
        "Verification",
        "Restriction"
      ],
      "correct": 2,
      "explanation": "Verification."
    },
    {
      "section": "The account lifecycle",
      "question": "When is the account created with its product, owner and permissions?",
      "options": [
        "At closure",
        "During a freeze",
        "Before application",
        "At opening"
      ],
      "correct": 3,
      "explanation": "Opening."
    },
    {
      "section": "The account lifecycle",
      "question": "What happens at closure?",
      "options": ["The balance is settled; the account closes", "The account is frozen forever with its balance", "Interest on the remaining balance doubles", "The account reopens automatically after a month"],
      "correct": 0,
      "explanation": "Closure."
    },
    {
      "section": "The account lifecycle",
      "question": "Which stage stops money moving, for example during an investigation?",
      "options": [
        "Verification",
        "Freeze",
        "Opening",
        "Onboarding"
      ],
      "correct": 1,
      "explanation": "Freeze."
    },
    {
      "section": "The account lifecycle",
      "question": "Put in order: verification, closure, application, active use.",
      "options": [
        "Application, verification, active use, closure",
        "Closure, application, verification, active use",
        "Active use, application, closure, verification",
        "Verification, closure, application, active use"
      ],
      "correct": 0,
      "explanation": "Lifecycle order."
    },
    {
      "section": "Ownership, permissions and restrictions",
      "question": "What does ownership define?",
      "options": ["The interest rate on the account", "The design on the account's card", "Who the account belongs to", "The branch that holds the account"],
      "correct": 2,
      "explanation": "Ownership."
    },
    {
      "section": "Ownership, permissions and restrictions",
      "question": "Which ownership options exist?",
      "options": ["Only one person, never joint", "Only businesses, never people", "One person, joint owners or a business", "Only banks, on behalf of customers"],
      "correct": 2,
      "explanation": "Ownership types."
    },
    {
      "section": "Ownership, permissions and restrictions",
      "question": "What do permissions define?",
      "options": ["The format of the account number", "Who can do what, e.g. view, pay or approve", "The interest rate paid on the account", "The currency the account is held in"],
      "correct": 1,
      "explanation": "Permissions."
    },
    {
      "section": "Ownership, permissions and restrictions",
      "question": "A daily withdrawal limit is an example of what?",
      "options": [
        "A freeze",
        "Ownership",
        "A closure",
        "A restriction"
      ],
      "correct": 3,
      "explanation": "Restriction."
    },
    {
      "section": "Ownership, permissions and restrictions",
      "question": "Restriction vs freeze: which is stronger?",
      "options": ["A restriction, which closes the account", "They're identical in effect", "Neither one affects the money", "A freeze — it stops money leaving"],
      "correct": 3,
      "explanation": "Freeze."
    },
    {
      "section": "Ownership, permissions and restrictions",
      "question": "Where must account rules like freezes be enforced?",
      "options": ["On every transaction, not just in the UI", "Only in the mobile app's screens", "Only on the monthly statements", "Nowhere — they're only advisory"],
      "correct": 0,
      "explanation": "Server-side enforcement."
    },
    {
      "section": "Ownership, permissions and restrictions",
      "question": "A frozen account receives a payment from an API that skips the UI. What should happen if rules are built correctly?",
      "options": ["The payment ignores the freeze completely", "The rules still apply on every transaction", "The account is closed automatically", "The user interface crashes"],
      "correct": 1,
      "explanation": "Enforcement."
    },
    {
      "section": "Interest, fees and balances",
      "question": "What is the ledger balance?",
      "options": [
        "The total of posted transactions",
        "What the customer can spend right now",
        "The credit limit",
        "Pending transactions only"
      ],
      "correct": 0,
      "explanation": "Ledger balance."
    },
    {
      "section": "Interest, fees and balances",
      "question": "What is the available balance usually?",
      "options": ["The ledger balance plus any holds on it", "Ledger balance minus holds and pending debits", "The credit limit agreed on the account", "Last month's closing balance on the statement"],
      "correct": 1,
      "explanation": "Available balance."
    },
    {
      "section": "Interest, fees and balances",
      "question": "When do ledger and available balances differ?",
      "options": ["Never — the two always match exactly", "When money is reserved but not yet posted", "Only on weekends and bank holidays", "Only for loan and mortgage accounts"],
      "correct": 1,
      "explanation": "Holds."
    },
    {
      "section": "Interest, fees and balances",
      "question": "Ledger balance $1,000 and a $150 card hold. What is the available balance?",
      "options": [
        "$850",
        "$1,150",
        "$1,000",
        "$150"
      ],
      "correct": 0,
      "explanation": "1000 − 150."
    },
    {
      "section": "Interest, fees and balances",
      "question": "Who earns interest on a deposit account?",
      "options": [
        "The card network",
        "The customer",
        "The central bank only",
        "Nobody"
      ],
      "correct": 1,
      "explanation": "Deposit interest."
    },
    {
      "section": "Interest, fees and balances",
      "question": "Who is charged interest on a loan?",
      "options": ["The customer (borrower)", "The bank lending the money", "The regulator overseeing it", "The merchant selling the goods"],
      "correct": 0,
      "explanation": "Loan interest."
    },
    {
      "section": "Interest, fees and balances",
      "question": "A monthly maintenance charge is what?",
      "options": [
        "Interest",
        "A hold",
        "A fee",
        "A reversal"
      ],
      "correct": 2,
      "explanation": "Fees."
    },
    {
      "section": "Practical: design a digital account lifecycle",
      "question": "In the practical, what can a frozen account still do in the course's example?",
      "options": [
        "Send payments",
        "Withdraw cash",
        "Close itself",
        "Receive interest"
      ],
      "correct": 3,
      "explanation": "Example."
    },
    {
      "section": "Practical: design a digital account lifecycle",
      "question": "What should the lifecycle design show besides the states?",
      "options": ["Only the logo shown on each of the screens", "The checks between states, and who moves accounts", "Only the interest rate that applies in each state", "Nothing beyond the list of states themselves"],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Practical: design a digital account lifecycle",
      "question": "For each state, what should you list?",
      "options": ["The staff on duty for that state", "What actions the state allows", "The branch address for the account", "The colour of the account's card"],
      "correct": 1,
      "explanation": "Practical."
    },
    {
      "section": "Deposit accounts",
      "question": "A customer wants the highest fixed return and won't need the money for a year. Which product fits best?",
      "options": [
        "A current account",
        "A fixed deposit",
        "A credit card",
        "A prepaid card"
      ],
      "correct": 1,
      "explanation": "Term deposit."
    },
    {
      "section": "Loans and cards",
      "question": "Which card type exposes the customer to borrowing?",
      "options": [
        "Debit card",
        "Prepaid card",
        "Credit card",
        "Gift card"
      ],
      "correct": 2,
      "explanation": "Credit."
    },
    {
      "section": "The account lifecycle",
      "question": "Why might an account be restricted rather than frozen?",
      "options": ["Restrictions close the account entirely", "Restrictions delete the customer's data", "To limit some actions but keep it usable", "They're the same thing in practice"],
      "correct": 2,
      "explanation": "Partial limits."
    },
    {
      "section": "Interest, fees and balances",
      "question": "A deposit posted today but a hold placed yesterday. Which balance reflects the hold?",
      "options": [
        "Ledger balance",
        "Available balance",
        "Credit limit",
        "Statement balance only"
      ],
      "correct": 1,
      "explanation": "Holds."
    },
    {
      "section": "Ownership, permissions and restrictions",
      "question": "Two people share one account. What ownership type is this?",
      "options": [
        "Business ownership",
        "No ownership",
        "Bank ownership",
        "Joint ownership"
      ],
      "correct": 3,
      "explanation": "Joint."
    },
    {
      "section": "Loans and cards",
      "question": "Which product could be stored in a digital wallet on a phone?",
      "options": ["A mortgage deed for a house", "A bank branch's address", "A trial balance for the bank", "A card's payment credentials"],
      "correct": 3,
      "explanation": "Wallet."
    },
    {
      "section": "The account lifecycle",
      "question": "A customer fails identity verification. What should happen?",
      "options": ["The account opens anyway, to be fixed later", "It's opened, then closed with a balance", "It isn't opened until checks pass", "It's frozen with money already in it"],
      "correct": 2,
      "explanation": "Verification gate."
    },
    {
      "section": "Interest, fees and balances",
      "question": "Can the available balance ever be higher than the ledger balance?",
      "options": ["Yes — always, for every type of account", "Only on Fridays, before weekend posting", "Only for loan accounts with overpayments", "Not usually — holds keep it lower or equal"],
      "correct": 3,
      "explanation": "Typical rule."
    },
    {
      "section": "Deposit accounts",
      "question": "Which account would a business use for daily payments and receipts?",
      "options": [
        "A fixed deposit",
        "A mortgage",
        "A current account",
        "A prepaid card"
      ],
      "correct": 2,
      "explanation": "Everyday banking."
    },
    {
      "section": "Why should you know this?",
      "question": "Why is account design central to banking software?",
      "options": ["Accounts rarely change once they're opened", "Banks don't really use accounts any more", "Only the marketing team works with accounts", "Most banking software manages products and accounts"],
      "correct": 3,
      "explanation": "Lesson intro."
    },
    {
      "section": "Ownership, permissions and restrictions",
      "question": "A business account lets one person create payments and another approve them. What controls this?",
      "options": [
        "Ownership type only",
        "Interest rates",
        "Permissions",
        "The ledger balance"
      ],
      "correct": 2,
      "explanation": "Who can do what."
    },
    {
      "section": "Interest, fees and balances",
      "question": "A $10 transfer fee is applied. Which balance changes once it posts?",
      "options": ["Only the credit limit on the account", "Nothing — fees don't touch balances", "Only the interest rate on the account", "The ledger balance (and the available one)"],
      "correct": 3,
      "explanation": "Posted fee."
    }
  ]
};
