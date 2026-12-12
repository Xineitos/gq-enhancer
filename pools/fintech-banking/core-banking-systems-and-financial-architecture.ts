import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "core-banking-systems-and-financial-architecture",
  "idPrefix": "fin.core",
  "questions": [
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
    }
  ]
};
