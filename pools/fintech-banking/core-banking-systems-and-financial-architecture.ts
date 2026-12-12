import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "core-banking-systems-and-financial-architecture",
  "idPrefix": "fin.core",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "Why do many fintech engineering jobs involve core banking systems?",
      "options": ["Products must connect to or modernise bank systems", "Core banking systems are never used by fintechs", "Only the design team ever touches them", "They're optional for most banking products"],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A nightly mainframe batch job delays balance updates. Why does this happen?",
      "options": ["Legacy cores often run key work in nightly batches", "Mainframes can't store account balances at all", "The mobile app is broken and needs a fix", "SWIFT is slow to deliver its messages"],
      "correct": 0,
      "explanation": "Use case 2."
    },
    {
      "section": "Core banking components",
      "question": "Which system is the master record of customers and their details?",
      "options": ["The core ledger engine", "The central payment hub", "The customer information system", "The card authorization switch"],
      "correct": 2,
      "explanation": "CIS."
    },
    {
      "section": "Core banking components",
      "question": "Which system handles products, accounts, limits and statuses?",
      "options": [
        "Switch",
        "Account management",
        "Treasury system",
        "Fraud system"
      ],
      "correct": 1,
      "explanation": "Accounts."
    },
    {
      "section": "Core banking components",
      "question": "Which system records every financial entry and keeps balances?",
      "options": [
        "The switch",
        "The customer information system",
        "The ledger engine",
        "The regulatory reporting system"
      ],
      "correct": 2,
      "explanation": "Ledger."
    },
    {
      "section": "Core banking components",
      "question": "Which system receives, validates and routes payments to the right rail?",
      "options": [
        "The ledger engine",
        "The payment hub",
        "The loan system",
        "The treasury system"
      ],
      "correct": 1,
      "explanation": "Payment hub."
    },
    {
      "section": "Core banking components",
      "question": "Which system routes card and ATM transactions to and from networks?",
      "options": [
        "The switch",
        "The payment hub",
        "The ledger engine",
        "The CIS"
      ],
      "correct": 0,
      "explanation": "Switch."
    },
    {
      "section": "Core banking components",
      "question": "A customer changes their address. Which system holds that master record?",
      "options": ["The core ledger engine", "The customer information system", "The card authorization switch", "The treasury management system"],
      "correct": 1,
      "explanation": "CIS."
    },
    {
      "section": "Core banking components",
      "question": "An ATM withdrawal request arrives from the card network. Which system routes it?",
      "options": [
        "The loan system",
        "The switch",
        "The treasury system",
        "Regulatory reporting"
      ],
      "correct": 1,
      "explanation": "Switch."
    },
    {
      "section": "Supporting systems",
      "question": "Which system issues cards and handles authorizations?",
      "options": [
        "Loan system",
        "Treasury system",
        "Card management",
        "Regulatory reporting"
      ],
      "correct": 2,
      "explanation": "Cards."
    },
    {
      "section": "Supporting systems",
      "question": "Which system originates and services loans?",
      "options": [
        "Card management",
        "Loan system",
        "Switch",
        "Payment hub"
      ],
      "correct": 1,
      "explanation": "Loans."
    },
    {
      "section": "Supporting systems",
      "question": "Which system manages liquidity, funding and FX?",
      "options": [
        "Fraud system",
        "Treasury system",
        "Card management",
        "CIS"
      ],
      "correct": 1,
      "explanation": "Treasury."
    },
    {
      "section": "Supporting systems",
      "question": "Which system scores and blocks suspicious activity?",
      "options": [
        "Fraud system",
        "Treasury system",
        "Loan system",
        "Ledger engine"
      ],
      "correct": 0,
      "explanation": "Fraud."
    },
    {
      "section": "Supporting systems",
      "question": "Which system produces reports for regulators?",
      "options": [
        "Payment hub",
        "Switch",
        "Regulatory reporting",
        "Card management"
      ],
      "correct": 2,
      "explanation": "Reporting."
    },
    {
      "section": "Legacy infrastructure",
      "question": "Where do many banks still run their core systems?",
      "options": [
        "On customers' phones",
        "On card networks",
        "On SWIFT",
        "On mainframes"
      ],
      "correct": 3,
      "explanation": "Mainframes."
    },
    {
      "section": "Legacy infrastructure",
      "question": "When is important processing often done in legacy cores?",
      "options": [
        "Instantly in real time always",
        "In overnight batch jobs",
        "Never",
        "By hand"
      ],
      "correct": 1,
      "explanation": "Batch."
    },
    {
      "section": "Legacy infrastructure",
      "question": "What is a strength of legacy core systems?",
      "options": [
        "They're quick to change",
        "They're reliable",
        "They need no maintenance",
        "They're new"
      ],
      "correct": 1,
      "explanation": "Reliability."
    },
    {
      "section": "Legacy infrastructure",
      "question": "What is a weakness of legacy core systems?",
      "options": [
        "They're unreliable",
        "They can't store data",
        "They're slow to change",
        "They're too modern"
      ],
      "correct": 2,
      "explanation": "Change."
    },
    {
      "section": "Legacy infrastructure",
      "question": "How are new products often built when the core is legacy?",
      "options": ["By deleting the core and starting fresh", "Around the core, not replacing it at once", "Never — legacy cores block new products", "Inside the mainframe only, in COBOL"],
      "correct": 1,
      "explanation": "Strategy."
    },
    {
      "section": "Modern architecture",
      "question": "What is API banking?",
      "options": ["The bank exposing capabilities through APIs", "Printing statements for customers on demand", "Closing branches to save on running costs", "Using only cash for payments between banks"],
      "correct": 0,
      "explanation": "API banking."
    },
    {
      "section": "Modern architecture",
      "question": "What is BaaS?",
      "options": ["A type of loan offered to fintech start-ups", "A licensed bank letting firms build on its platform", "A card network built for small banks", "A currency used only by digital banks"],
      "correct": 1,
      "explanation": "BaaS."
    },
    {
      "section": "Modern architecture",
      "question": "What is open banking?",
      "options": ["Customers securely sharing data or permitting payments", "Banks opening every branch 24 hours a day", "Vaults that are left unlocked for customers", "Accounts that are free of every kind of fee"],
      "correct": 0,
      "explanation": "Open banking."
    },
    {
      "section": "Modern architecture",
      "question": "What is event-driven architecture?",
      "options": ["Systems publishing events that others react to", "Systems polling each other every second", "Manual processing by operations staff", "Batch files exchanged once a night only"],
      "correct": 0,
      "explanation": "Events."
    },
    {
      "section": "Modern architecture",
      "question": "A budgeting app reads a customer's transactions from their bank with permission. Which model?",
      "options": [
        "BaaS",
        "Mainframe batch",
        "Correspondent banking",
        "Open banking"
      ],
      "correct": 3,
      "explanation": "Open banking."
    },
    {
      "section": "Modern architecture",
      "question": "A retailer offers its own branded account, powered by a licensed partner bank. Which model?",
      "options": [
        "Open banking",
        "BaaS",
        "API polling",
        "RTGS"
      ],
      "correct": 1,
      "explanation": "BaaS."
    },
    {
      "section": "Modern architecture",
      "question": "When a payment posts, the notifications service sends a push message automatically. Which pattern?",
      "options": [
        "Batch processing",
        "Event-driven architecture",
        "Manual intervention",
        "Correspondent banking"
      ],
      "correct": 1,
      "explanation": "Events."
    },
    {
      "section": "Practical: design a digital bank",
      "question": "Which components belong in the digital bank design?",
      "options": ["Apps, gateway, services, engine, ledger, payments, fraud, reports", "Only a mobile app that customers download from a store", "Only a database that holds every customer's data", "Only a website with a login page for customers"],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Practical: design a digital bank",
      "question": "What should the design mark about interactions?",
      "options": ["Which ones are drawn in blue on the diagram", "Which ones are free for the bank to use", "Which are synchronous calls and which events", "Nothing — interactions aren't marked at all"],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "Core banking components",
      "question": "Which component is the central software most other bank systems connect to?",
      "options": ["The bank's public marketing website", "The core banking system (ledger, accounts)", "The HR system that pays the bank's staff", "The printer that produces card plastics"],
      "correct": 1,
      "explanation": "Core."
    },
    {
      "section": "Supporting systems",
      "question": "A suspicious login attempt is scored in real time. Which system?",
      "options": [
        "Loan system",
        "Treasury system",
        "Fraud system",
        "Switch only"
      ],
      "correct": 2,
      "explanation": "Fraud."
    },
    {
      "section": "Modern architecture",
      "question": "Which architecture would let many services react to 'account opened' without the account service calling each one?",
      "options": [
        "Batch",
        "Mainframe-only",
        "Event-driven",
        "Manual"
      ],
      "correct": 2,
      "explanation": "Decoupling."
    },
    {
      "section": "Legacy infrastructure",
      "question": "Why don't banks simply replace legacy cores overnight?",
      "options": ["They're cheap and easy to replace quickly", "They're critical, and risky to change at once", "Regulators forbid banks from changing them", "They're empty, so there's nothing to move"],
      "correct": 1,
      "explanation": "Risk."
    },
    {
      "section": "Core banking components",
      "question": "Payment hub vs switch: which handles card and ATM traffic?",
      "options": [
        "Payment hub",
        "Both equally",
        "Switch",
        "Neither"
      ],
      "correct": 2,
      "explanation": "Distinction."
    },
    {
      "section": "Modern architecture",
      "question": "Open banking vs BaaS: which is about customers sharing their bank data with third parties?",
      "options": [
        "BaaS",
        "Both",
        "Open banking",
        "Neither"
      ],
      "correct": 2,
      "explanation": "Distinction."
    },
    {
      "section": "Supporting systems",
      "question": "Which system would calculate a mortgage repayment schedule?",
      "options": [
        "Switch",
        "Payment hub",
        "Loan system",
        "CIS"
      ],
      "correct": 2,
      "explanation": "Loans."
    },
    {
      "section": "Core banking components",
      "question": "Which system would hold a customer's account status, such as frozen?",
      "options": [
        "Treasury system",
        "Account management",
        "Switch",
        "Regulatory reporting"
      ],
      "correct": 1,
      "explanation": "Status."
    },
    {
      "section": "Practical: design a digital bank",
      "question": "Where do mobile and web apps connect in the digital bank design?",
      "options": [
        "Directly to the ledger database",
        "To SWIFT",
        "To the central bank",
        "To an API gateway"
      ],
      "correct": 3,
      "explanation": "Gateway."
    },
    {
      "section": "Modern architecture",
      "question": "What does API banking make easier?",
      "options": ["Printing cheques for customers", "Integrating partners and new channels", "Closing branches in quiet areas", "Running batch jobs overnight"],
      "correct": 1,
      "explanation": "Integration."
    },
    {
      "section": "Legacy infrastructure",
      "question": "A bank adds a new API layer in front of its mainframe. What approach is this?",
      "options": ["Building around the core, not replacing it", "Replacing the whole core in one go", "Deleting the mainframe entirely overnight", "Moving back to paper records for safety"],
      "correct": 0,
      "explanation": "Wrap."
    },
    {
      "section": "Why should you know this?",
      "question": "Which component would you integrate a mobile app with to reach the core?",
      "options": [
        "The mainframe console directly",
        "The bank's API layer",
        "The card plastic printer",
        "SWIFT"
      ],
      "correct": 1,
      "explanation": "Use case 1."
    },
    {
      "section": "Supporting systems",
      "question": "Which system's output goes to regulators?",
      "options": [
        "Card management",
        "Switch",
        "Payment hub",
        "Regulatory reporting"
      ],
      "correct": 3,
      "explanation": "Regulators."
    },
    {
      "section": "Core banking components",
      "question": "Which system decides whether a payment goes out via ACH, RTGS or a wire?",
      "options": [
        "The CIS",
        "The loan system",
        "The payment hub",
        "The switch"
      ],
      "correct": 2,
      "explanation": "Routing."
    },
    {
      "section": "Modern architecture",
      "question": "Which model can let a fintech initiate a payment from a customer's bank account with consent?",
      "options": [
        "Open banking",
        "Mainframe batch",
        "Correspondent banking",
        "Regulatory reporting"
      ],
      "correct": 0,
      "explanation": "Payment initiation."
    },
    {
      "section": "Legacy infrastructure",
      "question": "Customers see yesterday's balance until morning. Which legacy trait explains it?",
      "options": [
        "Event-driven updates",
        "Overnight batch processing",
        "Real-time APIs",
        "Open banking"
      ],
      "correct": 1,
      "explanation": "Batch lag."
    },
    {
      "section": "Core banking components",
      "question": "Name the five core banking components in the lesson.",
      "options": ["Cards, loans, treasury, fraud and reporting", "ACH, RTGS, wires, cards and wallets", "Customer info, accounts, ledger, payment hub, switch", "KYC, AML, CTF, PEP and sanctions"],
      "correct": 2,
      "explanation": "Core five."
    },
    {
      "section": "Supporting systems",
      "question": "Name the five supporting systems in the lesson.",
      "options": ["Card, loan, treasury, fraud and reporting systems", "Customer, account, ledger, hub and switch", "Gateway, processor, acquirer, network, issuer", "MT, MX, ISO 8583, ISO 20022 and JSON"],
      "correct": 0,
      "explanation": "Supporting five."
    },
    {
      "section": "Modern architecture",
      "question": "Name the four modern architecture ideas in the lesson.",
      "options": ["Mainframes, batch jobs, COBOL and tape storage", "API banking, BaaS, open banking, events", "ACH, RTGS, wire transfers and card payments", "KYC, KYB, AML and CTF compliance checks"],
      "correct": 1,
      "explanation": "Modern four."
    },
    {
      "section": "Practical: design a digital bank",
      "question": "Which service records double-entry postings in the design?",
      "options": [
        "The API gateway",
        "The mobile app",
        "The fraud service",
        "The ledger"
      ],
      "correct": 3,
      "explanation": "Ledger."
    },
    {
      "section": "Practical: design a digital bank",
      "question": "Which service connects the digital bank to external payment rails?",
      "options": [
        "The customer service",
        "The fraud service",
        "The payment hub",
        "The mobile app"
      ],
      "correct": 2,
      "explanation": "Rails."
    },
    {
      "section": "Why should you know this?",
      "question": "Why decide which systems a new digital bank needs?",
      "options": ["Every capability, from customers to reports, needs one", "Banks only need a mobile app to operate today", "Systems are optional for a small digital bank", "Regulators provide the systems for new banks"],
      "correct": 0,
      "explanation": "Use case 3."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"What best explains the stale balance in this ticket?","options":["The core applies postings in its nightly batch job","The switch routed the transfer to the wrong card network","The CIS stored the wrong balance for the customer","The fraud system held the transfer until the morning"],"correct":0,"explanation":"Use case 2: a nightly batch job on a mainframe delays balance updates, so the balance only changes after the batch runs.","code":"Ticket SUP-4410\nTransfer sent in the app:        Mon 14:05 (status \"Accepted\")\nApp balance Mon 18:00:           unchanged\nApp balance Tue 06:00:           reduced by the transfer\nCore platform: mainframe, postings applied in the nightly batch"},
    {"section":"Why should you know this?","question":"Which option matches the lesson's way of integrating a mobile app with the core?","options":["Option A","Option B","Option C","Option D"],"correct":1,"explanation":"Use case 1: you integrate a mobile app with a bank's core system through its API layer.","code":"Ticket APP-212: show account balances in the mobile app\nOption A: the app connects straight to the mainframe's database\nOption B: the app calls the bank's API layer, which calls the core\nOption C: the app reads last night's statement files from a server\nOption D: the app asks the card switch for each account's balance"},
    {"section":"Why should you know this?","question":"Which task is one of the lesson's three use cases for this topic?","options":["Setting the interchange rates that a card network charges","Deciding which systems a new digital bank needs","Choosing the central bank's policy interest rate","Writing the marketing copy for a new savings account"],"correct":1,"explanation":"Use case 3: you design a digital bank and decide which systems it needs."},
    {"section":"Core banking components","question":"Which core component belongs in the blanks in this trace?","options":["The payment hub","The ledger engine","Account management","The switch"],"correct":3,"explanation":"The switch routes card and ATM transactions to and from the networks; card management makes the authorization decision.","code":"Card purchase trace\n10:02:11  POS terminal sends an authorization request\n10:02:11  the card network delivers it to our [ ? ]\n10:02:11  [ ? ] passes it to card management for a decision\n10:02:12  card management approves it\n10:02:12  [ ? ] returns the response to the card network"},
    {"section":"Core banking components","question":"Which component most likely wrote these log lines?","options":["The ledger engine","The switch","The payment hub","The customer information system"],"correct":2,"explanation":"The payment hub receives, validates and routes payments to the right rail, which is exactly what these lines show.","code":"PAY-7781  received from mobile app: domestic transfer, 45,000.00 JMD\nPAY-7781  validated: beneficiary account format OK, amount > 0\nPAY-7781  rail selected: ACH\nPAY-7781  sent to the ACH rail\nPAY-7781  waiting for the rail's response"},
    {"section":"Core banking components","question":"One field in this account-management record belongs in another system's master record. Which one?","options":["holderHomeAddress","product","status","dailyWithdrawalLimit"],"correct":0,"explanation":"Account management holds products, accounts, limits and statuses; customer details such as an address belong in the customer information system.","code":"account:\n  accountId: 001-552-0193\n  product: Premium Savings\n  status: FROZEN\n  dailyWithdrawalLimit: 50000\n  holderHomeAddress: 12 Hope Rd, Kingston"},
    {"section":"Core banking components","question":"Which component records these entries and keeps the resulting balance?","options":["The payment hub","Account management","The switch","The ledger engine"],"correct":3,"explanation":"The ledger engine records every financial entry and keeps balances.","code":"entry   account         debit      credit\nE-901   001-552-0193    2,500.00\nE-902   GL-CASH                    2,500.00\nbalance of 001-552-0193 before: 10,000.00\nbalance of 001-552-0193 after:   7,500.00"},
    {"section":"Core banking components","question":"Which of the payment hub's jobs went wrong here?","options":["Receiving the payment","Routing it to the right rail","Validating the payment","Recording its ledger entries"],"correct":1,"explanation":"The hub received and validated the payment correctly but routed it to the wrong destination; routing to the right rail is one of its three jobs.","code":"PAY-9001  received   type=domestic-urgent, amount=12,000,000.00\nPAY-9001  checked    beneficiary OK, amount OK, fields complete\nPAY-9001  sent to    CARD NETWORK\nPAY-9001  status     REJECTED by network, message type not recognised\nPAY-9001  note       should have gone out on the RTGS rail"},
    {"section":"Core banking components","question":"Which component handles all three of these changes?","options":["Account management","The customer information system","The ledger engine","The switch"],"correct":0,"explanation":"Account management covers products, accounts, limits and statuses; none of these requests is a financial entry for the ledger.","code":"Change requests for customer C-10442\n1. Open a second, joint savings account with a 500.00 daily limit\n2. Raise that account's daily limit to 1,000.00\n3. Mark the account DORMANT after 12 months without activity\n(no money moves in any of these requests)"},
    {"section":"Core banking components","question":"Which pairing of core component and job is correct?","options":["Payment hub: keeps account balances","Ledger engine: master record of customers","Switch: routes card and ATM transactions","CIS: routes payments to the right rail"],"correct":2,"explanation":"The switch routes card and ATM transactions; the ledger keeps balances, the CIS holds customers and the payment hub routes payments."},
    {"section":"Core banking components","question":"Which row of this design document is wrong?","options":["Customer info system","Ledger engine","Payment hub","Switch"],"correct":1,"explanation":"The ledger engine records every financial entry and keeps balances; routing card and ATM transactions is the switch's job.","code":"Component              Responsibility\nCustomer info system   Master record of customers and their details\nAccount management     Products, accounts, limits and statuses\nLedger engine          Routes card and ATM transactions to networks\nPayment hub            Receives, validates and routes payments\nSwitch                 Routes card and ATM transactions to networks"},
    {"section":"Core banking components","question":"Based on the lesson, which figure should support treat as the account's balance?","options":["The mobile service's 7,500.00","The ATM fee entry of 50.00","Neither, until the CIS confirms","The ledger engine's 7,450.00"],"correct":3,"explanation":"The ledger engine records every financial entry and keeps balances, so its figure, which includes the 50.00 fee, is the balance.","code":"Support ticket SUP-5521\nBalance cached by the mobile service:   7,500.00\nLedger engine balance, 001-552-0193:    7,450.00\nLast ledger entry: E-977 debit 50.00 (ATM fee) at 09:14\nCustomer asks: \"Which number is right?\""},
    {"section":"Core banking components","question":"Which step in this design walkthrough names the wrong system?","options":["Step 1","Step 2","Step 3","Step 4"],"correct":3,"explanation":"Recording entries and keeping balances is the ledger engine's job; the payment hub receives, validates and routes payments.","code":"Card purchase at a shop, step by step\n1. The switch receives the authorization from the card network\n2. Card management approves the authorization\n3. The fraud system scores the purchase for risk\n4. The payment hub records the debit entry and keeps the balance"},
    {"section":"Supporting systems","question":"Which supporting system produced this alert?","options":["The fraud system","Card management","The treasury system","Regulatory reporting"],"correct":0,"explanation":"The fraud system scores and blocks suspicious activity; this alert is a score above a threshold followed by a block.","code":"ALERT 2026-12-03 22:41\ncard ending 4417, online electronics merchant (overseas)\nrisk score: 0.94 (block threshold 0.80)\naction: BLOCK, customer notified by SMS\nreason: amount and location unusual for this customer"},
    {"section":"Supporting systems","question":"Which supporting system's work is shown in this morning report?","options":["The loan system","The fraud system","Card management","The treasury system"],"correct":3,"explanation":"The treasury system manages liquidity, funding and FX, which is exactly a funding gap closed by an FX deal.","code":"Position at 09:00\nUSD account balance:     2.1m   expected USD outflows today: 3.4m\nJMD settlement account:  840m   expected JMD outflows today: 610m\nFunding gap: USD 1.3m\nAction: buy USD 1.5m with JMD (FX deal) before 13:00"},
    {"section":"Supporting systems","question":"Which supporting system covers every event in this timeline?","options":["Card management","The loan system","The treasury system","Account management"],"correct":1,"explanation":"The loan system originates and services loans: approval and disbursement are origination, repayments and arrears are servicing.","code":"L-3390 timeline\nJan 05  application approved: 1,200,000.00 over 24 months\nJan 07  funds disbursed to the customer's account\nJan 31  first monthly repayment collected\nFeb 28  second repayment missed; account flagged 1 day past due"},
    {"section":"Supporting systems","question":"Which supporting system handles this request?","options":["Card management","The loan system","The switch","Regulatory reporting"],"correct":0,"explanation":"Card management issues cards and handles authorizations; this request issues a new debit card.","code":"POST /cards\n{\n  \"accountId\": \"001-552-0193\",\n  \"type\": \"debit\",\n  \"embossName\": \"ANA BROWN\"\n}"},
    {"section":"Supporting systems","question":"Which supporting system runs this job?","options":["The treasury system","The fraud system","Regulatory reporting","The loan system"],"correct":2,"explanation":"Regulatory reporting produces reports for regulators; this job builds and submits one.","code":"job: monthly-prudential-report\nschedule: 1st business day of the month, 06:00\nreads: ledger balances, loan arrears, large exposures\noutput: report file submitted to the regulator\nowner: finance and compliance"},
    {"section":"Supporting systems","question":"For a card authorization, which split of work matches the lesson?","options":["Card management routes it; the switch decides on it","The switch routes it; card management decides on it","The payment hub routes it; treasury decides on it","The ledger routes it; the loan system decides on it"],"correct":1,"explanation":"The switch routes card and ATM transactions to and from networks, while card management issues cards and handles authorizations."},
    {"section":"Supporting systems","question":"A bank needs foreign currency to cover tomorrow's outgoing payments. Which system plans that?","options":["The fraud system","The loan system","Card management","The treasury system"],"correct":3,"explanation":"The treasury system manages liquidity, funding and FX, so it plans the currency the bank needs."},
    {"section":"Supporting systems","question":"Which team is mapped to the wrong system in this org chart?","options":["Team A","Team B","Team D","Team E"],"correct":2,"explanation":"Liquidity, funding and FX belong to the treasury system, not regulatory reporting.","code":"Team A: issues and blocks debit cards     -> card management\nTeam B: scores suspicious activity        -> fraud system\nTeam C: originates and services loans     -> loan system\nTeam D: manages liquidity, funding and FX -> regulatory reporting\nTeam E: produces returns for regulators   -> regulatory reporting"},
    {"section":"Supporting systems","question":"Which list contains only supporting systems from the lesson?","options":["Card management, loan, treasury, fraud","Switch, payment hub, ledger engine, CIS","Loan system, ledger engine, treasury, switch","Fraud system, CIS, payment hub, reporting"],"correct":0,"explanation":"The supporting systems are card management, loan, treasury, fraud and regulatory reporting; the switch, hub, ledger and CIS are core components."},
    {"section":"Legacy infrastructure","question":"What does this schedule illustrate about legacy cores?","options":["Balances are updated instantly through events","The core has already been replaced by APIs","The mainframe only handles card transactions","Important processing runs in overnight batch jobs"],"correct":3,"explanation":"Many banks run core systems on mainframes with important processing done in overnight batch jobs, as this schedule shows.","code":"Mainframe nightly schedule\n22:00  close the online day\n22:30  post interest and fees\n01:00  apply the day's card settlements\n03:30  recompute balances, produce statements\n05:30  reopen the online day"},
    {"section":"Legacy infrastructure","question":"Which plan fits the lesson, and for what reason?","options":["Plan A, because mainframes can't be trusted with data","Plan B, because legacy cores are slow to change","Plan A, because legacy cores are quick to change","Plan B, because regulators forbid replacing a core"],"correct":1,"explanation":"Legacy cores are reliable but slow to change, so new products are often built around them rather than replacing them in one go.","code":"Modernisation options for the mainframe core\nPlan A: switch the mainframe off on 1 March and move every\n        account to a replacement core in one weekend\nPlan B: put an API layer in front of the mainframe, build fresh\n        products on top of it, and move pieces off it gradually"},
    {"section":"Legacy infrastructure","question":"Which statement about legacy core systems is false?","options":["They are usually replaced in one go","They are usually reliable","They are slow to change","They often run key work in overnight batches"],"correct":0,"explanation":"The lesson says new products are often built around legacy cores rather than replacing them in one go."},
    {"section":"Legacy infrastructure","question":"In the lesson's terms, what does this proposal do?","options":["Replaces the legacy core in one go","Moves the whole core onto an event bus","Builds the product around the legacy core","Removes the nightly batch from the core"],"correct":2,"explanation":"The core is slow to change, so the proposal adds a new service beside it instead of replacing it, which is building around the core.","code":"Product: \"round-ups\" savings goals\nNeeds: an extra account type and a real-time balance in the app\nCore change estimate: 9 months (mainframe releases twice a year)\nProposal: hold round-ups in a separate service, then post the totals\n          to the core in its nightly batch"},
    {"section":"Legacy infrastructure","question":"Which pair of traits does the lesson give mainframe-based core systems?","options":["Quick to change, but unreliable","Reliable, but slow to change","Cheap to run, but insecure","Real-time, but hard to scale"],"correct":1,"explanation":"The lesson: these systems are reliable but slow to change."},
    {"section":"Modern architecture","question":"How do the notifications and fraud services learn about this payment?","options":["The ledger calls each consumer in turn","They poll the ledger every second","They read a nightly batch file","They react to the event that was published"],"correct":3,"explanation":"In event-driven architecture systems publish events such as 'payment posted' and other systems react to them.","code":"{\n  \"type\": \"payment.posted\",\n  \"paymentId\": \"PAY-7781\",\n  \"accountId\": \"001-552-0193\",\n  \"amount\": { \"value\": 4500000, \"currency\": \"JMD\" }\n}"},
    {"section":"Modern architecture","question":"Which model does this request show?","options":["Banking as a service","Event-driven architecture","Open banking","Overnight batch exchange"],"correct":2,"explanation":"In open banking customers securely share their bank data with third parties, here a budgeting app with the customer's consent.","code":"GET /accounts/001-552-0193/transactions\nAuthorization: Bearer <token granted by the customer>\nCaller: BudgetBuddy (a third-party budgeting app)\nConsent: read transactions for 90 days\nPurpose: show the customer's spending by category"},
    {"section":"Modern architecture","question":"Who provides the licensed infrastructure here, and what is the model called?","options":["Kingston Trust Bank, as banking as a service","ShopMart, as banking as a service","Kingston Trust Bank, as open banking","ShopMart, as open banking"],"correct":0,"explanation":"In BaaS a licensed bank lets other companies offer banking products on its infrastructure; the bank is Kingston Trust.","code":"Partner: ShopMart (retailer, no banking licence)\nOffer: \"ShopMart Money\" accounts and debit cards\nDeposits held by: Kingston Trust Bank (licensed)\nShopMart opens accounts by calling Kingston Trust's platform\nShopMart's app shows the cards under the ShopMart brand"},
    {"section":"Modern architecture","question":"What is the third party doing in this request?","options":["Offering its own accounts on a partner bank's licence","Reading the customer's transaction history","Publishing a payment-posted event to other services","Initiating a payment from the customer's account"],"correct":3,"explanation":"Open banking lets customers allow third parties to initiate payments from their accounts, as PayQuick does here with consent.","code":"POST /payments\nCaller: PayQuick (third party), customer consent CN-5521\n{ \"debtorAccount\": \"001-552-0193\",\n  \"creditorAccount\": \"002-118-4471\",\n  \"amount\": \"2500.00\", \"currency\": \"JMD\" }"},
    {"section":"Modern architecture","question":"Which modern architecture idea addresses the last comment?","options":["Run the four calls in a nightly batch","Publish an 'account opened' event to react to","Move the four calls onto the mainframe","Add the four calls to the API gateway"],"correct":1,"explanation":"With event-driven architecture the service publishes one event and other systems react, so new consumers don't require changing it.","code":"// account service, after an account is opened\nawait notifications.sendWelcome(acct);\nawait cards.issueDebitCard(acct);\nawait analytics.track(acct);\nawait crm.createProfile(acct);\n// every new consumer means changing this service"},
    {"section":"Modern architecture","question":"Which idea does this developer portal illustrate?","options":["API banking: the bank exposes APIs","Event-driven: the bank publishes events","Batch: the bank exchanges daily files","Legacy: the core runs on a mainframe"],"correct":0,"explanation":"API banking is the bank exposing its capabilities through APIs, as this list of endpoints does.","code":"Bank developer portal: available endpoints\nGET  /accounts/{id}/balance\nPOST /payments\nGET  /fx/rates\nPOST /cards/{id}/block"},
    {"section":"Modern architecture","question":"Which statement correctly contrasts BaaS and open banking?","options":["BaaS shares customer data; open banking lends a licensed bank's platform","Both mean a bank publishes events to partners instead of offering APIs","BaaS lends a licensed bank's platform; open banking shares customer data","Both mean the bank's core is replaced with a cloud platform in one go"],"correct":2,"explanation":"BaaS: a licensed bank lets other companies offer products on its infrastructure. Open banking: customers share data with, or let third parties pay from, their accounts."},
    {"section":"Modern architecture","question":"Which example event does the lesson give for event-driven architecture?","options":["Batch closed","Payment posted","Branch opened","Card printed"],"correct":1,"explanation":"The lesson's example is systems publishing events such as 'payment posted' that other systems react to."},
    {"section":"Modern architecture","question":"A bank wants new app features without changing its mainframe each time. Which approach fits the lesson?","options":["Rewrite the mainframe core in one weekend","Let each app read the core's database directly","Move all processing into the overnight batch","Expose the core through APIs and publish events"],"correct":3,"explanation":"Building around the core with API banking and event-driven architecture avoids a risky one-go replacement of a slow-to-change core."},
    {"section":"Practical: design a digital bank","question":"Which component from the practical's list is missing from this draft?","options":["An API gateway","A payment hub","A double-entry ledger","A fraud service"],"correct":2,"explanation":"The practical lists apps, an API gateway, customer and account services, a transaction engine, a double-entry ledger, a payment hub, fraud and compliance, reconciliation and reporting.","code":"Mobile and web apps -> API gateway\nAPI gateway -> customer service, account service\naccount service -> transaction engine\ntransaction engine -> payment hub -> rails\nfraud and compliance services, reconciliation, reporting"},
    {"section":"Practical: design a digital bank","question":"Which interactions in this design should be marked as events?","options":["2 and 4","1 and 3","1 and 2","3 and 4"],"correct":0,"explanation":"In 2 and 4 a system publishes and others react; in 1 and 3 the caller waits for a reply, which is a synchronous call.","code":"1. The app asks the account service for a balance and waits\n2. The ledger publishes 'payment posted'; notifications react\n3. The payment hub calls a rail and waits for acceptance\n4. The fraud service reacts to 'payment posted' to update profiles\n(the practical asks you to mark calls and events)"},
    {"section":"Practical: design a digital bank","question":"Which line breaks the practical's design?","options":["Line 2","Line 3","Line 4","Line 5"],"correct":1,"explanation":"The design puts the apps behind an API gateway in front of the services; the app reading the ledger database directly bypasses it.","code":"1. Mobile app -> API gateway -> account service\n2. Web app -> API gateway -> customer service\n3. Mobile app -> ledger database (direct read)\n4. Payment hub -> payment rails\n5. Ledger -> reconciliation and reporting"},
    {"section":"Practical: design a digital bank","question":"Why mark interactions as synchronous calls or events in the design?","options":["It decides which interactions need encryption","It shows where callers wait and where systems react","It shows which interactions the regulator approved","It marks which interactions run on the mainframe"],"correct":1,"explanation":"A synchronous call waits for a reply, while an event is published and other systems react to it; the practical asks you to show which is which."},
  ] as SeedQuestion[]).map(retireAt([1,3,7,13,15,16,17,18,29,33,34,38,40,41,50])),
};
