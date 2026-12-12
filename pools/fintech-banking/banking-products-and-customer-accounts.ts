import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "banking-products-and-customer-accounts",
  "idPrefix": "fin.products",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"According to the lesson, what does most banking software do with products and accounts?","options":["Price them, advertise them and sell them","Open them, change them and enforce their rules","Audit them, report on them and archive them","Design them, brand them and launch them"],"correct":1,"explanation":"The lesson says most banking software is about products and accounts: opening them, changing them and enforcing their rules."},
    {"section":"Why should you know this?","question":"Compliance has asked for account 4471 to be frozen. What is wrong with this plan?","options":["It only hides a button; the API and cards can still pay out","It should also close the account and settle the balance","It should block every incoming payment to the account too","Nothing; hiding the button in the app is enough for a freeze"],"correct":0,"explanation":"A freeze stops money leaving the account, and software must enforce it on every transaction, not just in the user interface. Closing the account or blocking incoming money isn't what a freeze means.","code":"COMPLIANCE-88: Freeze account 4471 pending investigation\nDev plan:\n  1. Hide the \"Send money\" button in the mobile app\n  2. Leave the payments API unchanged\n  3. Leave card transactions unchanged\n  4. Mark the ticket as done"},
    {"section":"Why should you know this?","question":"A customer raises this ticket. What most likely explains the $50 gap?","options":["A $50 interest credit that hasn't been earned yet","A $50 hold or pending debit that hasn't posted yet","The app is showing the card's credit limit instead","A $50 fee that only ever appears on the statement"],"correct":1,"explanation":"The statement shows posted transactions (ledger balance); the app shows the available balance, which is the ledger balance minus holds and pending debits. They differ when money is reserved but not yet posted.","code":"Support ticket #5521\nCustomer: \"My statement says $640 but the app says $590.\"\nCustomer: \"I haven't spent anything since yesterday.\"\nAgent:    \"Did you use your card at a petrol station recently?\"\nCustomer: \"Yes, this morning.\""},
    {"section":"Deposit accounts","question":"Which mapping of these products is correct?","options":["P1 savings, P2 current, P3 fixed deposit","P1 current, P2 savings, P3 fixed deposit","P1 current, P2 fixed deposit, P3 savings","P1 fixed deposit, P2 savings, P3 current"],"correct":1,"explanation":"The everyday account for payments with little interest is the current account; the interest-earning account with transaction limits is savings; money locked for a fixed period with a penalty for early withdrawal is a fixed deposit.","code":"Product   Interest   Access                              Early withdrawal\nP1        0.1%       Cards, payments and transfers       n/a\nP2        2.0%       Limited number of transactions      n/a\nP3        4.5%       Locked for a fixed 12 months        Penalty\nUse:      pick one product per customer need"},
    {"section":"Deposit accounts","question":"Using the product's rules, how much does the customer receive when they withdraw in month 8?","options":["$10,500","$10,000","$9,900","$10,400"],"correct":2,"explanation":"Before maturity the interest is forfeited and the $100 penalty applies: $10,000 − $100 = $9,900. $10,500 is only paid at maturity.","code":"Fixed deposit: $10,000 for 12 months at 5% fixed\nInterest paid at maturity: principal x rate\nEarly withdrawal penalty: all interest lost, plus a $100 fee\nCustomer: withdraws everything in month 8\nPayout: ?"},
    {"section":"Deposit accounts","question":"How much interest is credited on 31 December?","options":["$150","$1,500","$15","$6,150"],"correct":0,"explanation":"Interest is calculated on the balance: $6,000 × 2.5% = $150. $6,150 is the new balance, not the interest.","code":"Savings account — simple annual interest at 2.5%\nBalance held all year:      $6,000\nWithdrawals this year:      3 (product limit: 4)\nMonthly fee:                none\nInterest credited 31 Dec:   ?"},
    {"section":"Deposit accounts","question":"The customer keeps this fixed deposit for the full term. How much is paid out at maturity?","options":["$5,020","$5,400","$7,000","$5,200"],"correct":3,"explanation":"Interest = $5,000 × 4% = $200, so the customer receives $5,200 at maturity.","code":"Fixed deposit\nAmount placed:      $5,000\nTerm:               1 year, fixed\nRate:               4% fixed, paid at maturity\nEarly withdrawal:   penalty applies"},
    {"section":"Deposit accounts","question":"A customer wants money ready for daily bills but also wants to earn interest on savings. Which set-up fits the lesson's products best?","options":["A current account for bills plus a savings account","A fixed deposit for both the bills and the savings","A prepaid card for the bills and nothing for savings","A savings account alone, used for the bills too"],"correct":0,"explanation":"The current account is the everyday account for payments and cards; the savings account holds money and usually earns interest. A fixed deposit locks money away, which doesn't suit daily bills."},
    {"section":"Deposit accounts","question":"Which statement about deposit accounts is false?","options":["A savings account usually earns interest","A current account is used for payments and cards","A fixed deposit has a fixed period and a fixed rate","A fixed deposit allows free withdrawals at any time"],"correct":3,"explanation":"Fixed deposits lock money away for a fixed period, with penalties for early withdrawal."},
    {"section":"Deposit accounts","question":"What makes a fixed deposit different from a savings account?","options":["It is the account used for everyday card payments","The money is locked for a set period at a fixed rate","It has a credit limit that is repaid later","It never earns any interest at all"],"correct":1,"explanation":"A fixed (term) deposit locks money away for a fixed period at a fixed rate, with penalties for early withdrawal. A savings account holds money and earns interest without that lock."},
    {"section":"Loans and cards","question":"Which mapping of cards A, B and C is correct?","options":["A credit, B debit, C prepaid","A prepaid, B credit, C debit","A debit, B credit, C prepaid","A debit, B prepaid, C credit"],"correct":2,"explanation":"A debit card spends directly from the account, a credit card spends against a credit limit repaid later, and a prepaid card spends a balance loaded in advance.","code":"Card A: $50 purchase -> current account balance falls by $50 now\nCard B: $50 purchase -> owed against a $2,000 limit, repaid later\nCard C: $50 purchase -> loaded balance falls from $80 to $30\nCard D: not used this month\nStatement date: 30 June"},
    {"section":"Loans and cards","question":"How much of the credit limit is still available to spend?","options":["$875","$1,125","$1,550","$2,000"],"correct":1,"explanation":"A credit card spends against a credit limit: $450 + $300 + $125 = $875 used, so $2,000 − $875 = $1,125 is left until it's repaid.","code":"Credit card\nCredit limit:          $2,000\nPurchase 1:              $450\nPurchase 2:              $300\nPurchase 3:              $125\nRepayments made:           $0"},
    {"section":"Loans and cards","question":"What happens to the $20 purchase attempt on this prepaid card?","options":["It fails: only $10.50 of loaded balance is left","It succeeds and draws on the card's credit limit","It succeeds and is debited from the current account","It succeeds and leaves the card at -$9.50"],"correct":0,"explanation":"A prepaid card spends a balance loaded in advance: $100 − $4.50 − $30 − $55 = $10.50, which isn't enough for $20. There's no credit limit or linked account behind it.","code":"Prepaid card\nLoaded on Monday:     $100.00\nCoffee:                -$4.50\nBus pass:             -$30.00\nGroceries:            -$55.00\nAttempted purchase:    $20.00"},
    {"section":"Loans and cards","question":"Each instalment repays an equal share of the amount borrowed plus the interest. What is each instalment?","options":["$500","$60","$560","$600"],"correct":2,"explanation":"A personal loan is repaid in instalments with interest: ($12,000 + $1,440) ÷ 24 = $560. $500 leaves out the interest.","code":"Personal loan\nAmount borrowed:     $12,000\nTerm:                24 monthly instalments\nTotal interest:      $1,440 (fixed)\nEach instalment:     ?"},
    {"section":"Loans and cards","question":"Which mapping of these loans is correct?","options":["A personal loan, B mortgage, C commercial loan","A commercial loan, B personal loan, C mortgage","A mortgage, B commercial loan, C personal loan","A mortgage, B personal loan, C commercial loan"],"correct":3,"explanation":"A mortgage is a long-term loan secured on property, a personal loan is borrowed by an individual and repaid in instalments, and a commercial loan is financing for a business.","code":"Loan A: $250,000 over 25 years, secured on the house being bought\nLoan B: $6,000 to an individual, repaid in instalments over 3 years\nLoan C: $400,000 to Blue Bay Hotels Ltd to build a new wing\nStatus: all three approved\nReview date: 1 July"},
    {"section":"Loans and cards","question":"According to the lesson, which two things can a digital wallet store?","options":["Payment credentials or a balance","Mortgage deeds or loan contracts","Branch codes or bank addresses","Credit limits or term deposits"],"correct":0,"explanation":"A digital wallet stores payment credentials or a balance in an app or phone."},
    {"section":"Loans and cards","question":"Debit card versus credit card: where does the money for a purchase come from?","options":["Debit: a credit limit; credit: the customer's account","Debit: the customer's account; credit: a limit repaid later","Both: a balance the customer loaded onto the card first","Both: the customer's savings account, a day later"],"correct":1,"explanation":"A debit card spends directly from the customer's account; a credit card spends against a credit limit that's repaid later."},
    {"section":"The account lifecycle","question":"What is wrong with this proposed account-opening flow?","options":["Closure should be the second step of the flow","Verification must come before the account is opened","A freeze should happen before collecting details","Deposits should be allowed before step 1 starts"],"correct":1,"explanation":"The lifecycle runs application and onboarding, then verification, then opening. Here the account is created before the checks run.","code":"Proposed account-opening flow\n1. Collect name, address and ID documents\n2. Create the account and issue a debit card\n3. Run identity, eligibility and compliance checks\n4. Allow deposits, payments and transfers"},
    {"section":"The account lifecycle","question":"Which lifecycle stage happened at 09:06?","options":["Opening","Verification","Active use","Onboarding"],"correct":0,"explanation":"Opening is when the account is created with its product, owner and permissions. 09:05 is verification and 10:30 onwards is active use.","code":"09:00  Application received, ID documents uploaded\n09:05  Identity check: PASS; eligibility check: PASS\n09:06  Account 7781 created (savings, owner K. Reid, permissions set)\n10:30  Deposit of $500\n11:15  Transfer of $120 to another bank"},
    {"section":"The account lifecycle","question":"What is wrong with this closure request?","options":["A frozen account can never be closed","The account must first return to onboarding","The balance must be settled before it closes","Closure should add one more month of interest"],"correct":2,"explanation":"At closure the balance is settled and the account is closed. Leaving money sitting in a closed account skips that step.","code":"Close account 5520\nLedger balance:     $340.00\nPending debit:       $40.00\nPlanned action:     set status to CLOSED now\nRemaining balance:  leave it in the account"},
    {"section":"The account lifecycle","question":"Put these stages in the lesson's lifecycle order.","options":["Verification, application, opening, active use, freeze","Application, opening, verification, active use, freeze","Application, verification, opening, active use, freeze","Application, verification, active use, opening, freeze"],"correct":2,"explanation":"The lesson's order is application and onboarding, verification, opening, active use, restrictions, freeze and closure.","code":"Stages seen for account 9012 (unordered)\n- Freeze\n- Opening\n- Active use\n- Verification\n- Application and onboarding"},
    {"section":"The account lifecycle","question":"During an investigation, money must stop moving but the account must stay open. Which lifecycle state fits?","options":["Closure","Verification","Freeze","Restriction"],"correct":2,"explanation":"A freeze stops the account from moving money, for example during an investigation. A restriction only limits certain actions, and closure ends the account."},
    {"section":"The account lifecycle","question":"Which lifecycle stage is the one where deposits, payments and transfers happen?","options":["Opening","Active use","Verification","Restrictions"],"correct":1,"explanation":"Active use is the stage of deposits, payments and transfers. Opening creates the account; it doesn't cover its day-to-day use."},
    {"section":"Ownership, permissions and restrictions","question":"The clerk creates a $7,000 payment. What should happen?","options":["It goes out at once, because the clerk can pay","It waits until a user with Approve signs it off","The auditor can approve it, as a user who can view","The account is frozen until the owner logs in"],"correct":1,"explanation":"Permissions define who can do what. The clerk can create the payment, but over $5,000 it needs someone with Approve — only the owner here.","code":"Account: Blue Bay Hotels Ltd (business)\nUser      View   Pay   Approve\nOwner     yes    yes   yes\nClerk     yes    yes   no\nAuditor   yes    no    no\nRule: payments over $5,000 need a user with Approve"},
    {"section":"Ownership, permissions and restrictions","question":"What happens to the 18:30 withdrawal?","options":["Approved: each withdrawal is under $500","Declined: the day's total would be $550","Approved: the limit resets after midday","Declined: the account is now frozen"],"correct":1,"explanation":"A daily withdrawal limit is a restriction on the day's total: $200 + $250 + $100 = $550, which is over $500. The account isn't frozen.","code":"Restriction: daily ATM withdrawal limit $500\n08:10  ATM withdrawal $200  -> approved\n12:45  ATM withdrawal $250  -> approved\n18:30  ATM withdrawal $100  -> ?\nAccount status: active"},
    {"section":"Ownership, permissions and restrictions","question":"Account 6620 is frozen. Through which channel could money still leave it?","options":["Mobile app","Web banking","Card network","Payments API"],"correct":3,"explanation":"Rules must be enforced on every transaction, not just in the user interface. Any channel that skips the check, here the payments API, lets money leave.","code":"Channel          Checks the freeze before paying out?\nMobile app       yes\nWeb banking      yes\nPayments API     no\nCard network     yes\nAccount 6620:    FROZEN"},
    {"section":"Ownership, permissions and restrictions","question":"D. Brown tries to send $50 from this account. What happens if the rules are enforced correctly?","options":["Blocked: D. Brown can view but not pay","Allowed: family members share ownership","Allowed: the account has no restriction","Blocked: joint accounts can't send money"],"correct":0,"explanation":"Ownership says whose account it is (joint owners A and C); permissions say who can do what. D. Brown has view only, so a payment is blocked even with no restrictions.","code":"Account 3301 — savings\nOwners:        A. Brown and C. Brown (joint)\nPermission:    D. Brown — view only\nRestriction:   none\nStatus:        active"},
    {"section":"Ownership, permissions and restrictions","question":"A customer can still withdraw up to $200 a day but no more. Which control is in place?","options":["A freeze: money can't leave at all","A restriction: it limits but allows some","Closure: the balance has been settled","Verification: checks are still running"],"correct":1,"explanation":"Restrictions limit specific actions, such as daily withdrawal limits. A freeze is stronger — it stops money leaving altogether."},
    {"section":"Ownership, permissions and restrictions","question":"Which three actions does the lesson give as examples of permissions?","options":["Open, freeze and close","Deposit, lend and settle","View, pay and approve","Own, share and inherit"],"correct":2,"explanation":"Permissions define who can do what, such as view, pay or approve."},
    {"section":"Interest, fees and balances","question":"What available balance should the app show?","options":["$2,300.00","$2,160.00","$2,100.00","$2,240.00"],"correct":2,"explanation":"Ledger balance = 1,200 + 2,000 − 900 = $2,300. Available = ledger minus holds and pending debits = 2,300 − 60 − 140 = $2,100.","code":"Statement (posted items only)\nOpening balance            $1,200.00\nSalary credit             +$2,000.00\nRent debit                  -$900.00\nNot yet posted\nCard hold (petrol)           -$60.00\nPending debit (bill pay)    -$140.00"},
    {"section":"Interest, fees and balances","question":"What are the ledger and available balances on Wednesday?","options":["Ledger $380, available $380","Ledger $500, available $380","Ledger $380, available $260","Ledger $500, available $500"],"correct":0,"explanation":"Once the charge posts, the ledger balance falls to $380 and the hold is released, so nothing is reserved and both balances are $380. Counting both the hold and the posting would wrongly give $260.","code":"Mon  Ledger balance:  $500.00\nMon  Card hold (hotel): $120.00\nWed  Hotel charge of $120.00 posts\nWed  Hold of $120.00 released\nWed  No other activity"},
    {"section":"Interest, fees and balances","question":"How much interest is charged to the customer this month?","options":["$960","$80","$96","$800"],"correct":1,"explanation":"$8,000 × 12% ÷ 12 = $80. $960 is a full year's interest.","code":"Personal loan\nBalance owed:        $8,000\nAnnual rate:         12% (simple)\nMonthly interest:    balance x rate / 12\nCharged to:          the borrower"},
    {"section":"Interest, fees and balances","question":"What is the closing ledger balance on this statement?","options":["$251.50","$253.00","$255.00","$250.00"],"correct":3,"explanation":"Fees are charges for services and post to the ledger like other debits: 300 − 5 − 3 − 42 = $250.00.","code":"Monthly statement\nOpening (ledger)            $300.00\nMaintenance fee              -$5.00\nTransfer fees (2 x $1.50)     ?\nCard purchase               -$42.00\nClosing (ledger)              ?"},
    {"section":"Interest, fees and balances","question":"Can this $300 payment go through on the available balance?","options":["Yes: the ledger balance shows $1,450","Yes: holds aren't real money yet","No: only $275 is available to spend","No: only $75 is available to spend"],"correct":2,"explanation":"Available balance = ledger minus holds and pending debits = 1,450 − 200 − 75 − 900 = $275, which is less than $300.","code":"Ledger balance:          $1,450.00\nCard hold (hotel):         $200.00\nCard hold (fuel):           $75.00\nPending debit (rent):      $900.00\nCustomer tries to pay:     $300.00"},
    {"section":"Interest, fees and balances","question":"Which statement about balances is false?","options":["The ledger balance is the total of posted transactions","Available is usually ledger minus holds and pending debits","The two differ when money is reserved but not yet posted","A hold lowers the ledger balance as soon as it is placed"],"correct":3,"explanation":"A hold reserves money but isn't posted, so it lowers the available balance, not the ledger balance."},
    {"section":"Interest, fees and balances","question":"Complete the lesson's rule: interest is earned by the customer on ___ and charged to the customer on ___.","options":["deposits; loans and credit","loans; deposits and savings","fees; holds and transfers","cards; current accounts only"],"correct":0,"explanation":"Interest is calculated on balances and either earned by the customer (deposits) or charged to them (loans and credit)."},
    {"section":"Practical: design a digital account lifecycle","question":"Which value belongs in the Frozen row's \"Send payments\" column?","options":["yes — only the app screens are blocked","limited — up to the daily withdrawal limit","no — a freeze stops money leaving","yes — once the next interest run is done"],"correct":2,"explanation":"A freeze stops money leaving the account until it's lifted. The practical's example: a frozen account can receive interest but not send payments.","code":"State        Receive interest   Receive deposits   Send payments\nActive       yes                yes                yes\nRestricted   yes                yes                limited\nFrozen       yes                yes                ?\nClosed       no                 no                 no"},
    {"section":"Practical: design a digital account lifecycle","question":"According to the practical, what is this design draft still missing?","options":["A list of states from application to closure","The checks between states and who moves them","What each state allows the account to do","Nothing; the practical only asks for states"],"correct":1,"explanation":"The practical asks for the states from application to closure, the checks between them, who or what moves an account between states, and what each state allows.","code":"Design draft — digital account lifecycle\nStates: Application, Verification, Opening, Active, Frozen, Closed\nChecks between states: (not written yet)\nWho moves each state: (not written yet)\nAllowed actions per state: written"},
    {"section":"Practical: design a digital account lifecycle","question":"In the practical's example, a frozen account still receives an interest credit. Why is that consistent with a freeze?","options":["The freeze is lifted for each interest run","A freeze stops money leaving, not coming in","Interest isn't a transaction on the account","Frozen accounts turn into savings accounts"],"correct":1,"explanation":"A freeze stops money leaving the account. An interest credit is money coming in, so the practical's example allows it."},
    {"section":"Practical: design a digital account lifecycle","question":"The account is in the Restricted state. Which outcomes are correct, in order?","options":["Allowed, allowed, declined","Allowed, declined, declined","Declined, allowed, allowed","Allowed, allowed, allowed"],"correct":0,"explanation":"A restriction limits specific actions only. The salary credit is fine, $250 is within the limit, and the extra $100 would take the day to $350, over $300.","code":"State: Restricted\nRule:  daily withdrawal limit of $300\nRequest 1: receive a salary credit of $1,800\nRequest 2: withdraw $250 at an ATM\nRequest 3: withdraw another $100 the same day"},
  ] as SeedQuestion[]).map(retireAt([2,6,7,13,22,27,28,33,34,37,38,43,44,46,48])),
};
