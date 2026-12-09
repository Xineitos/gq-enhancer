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
      "options": [
        "Products must connect to or modernise existing bank systems",
        "Core systems are never used",
        "Only designers touch them",
        "They're optional"
      ],
      "correct": 0,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A nightly mainframe batch job delays balance updates. Why does this happen?",
      "options": [
        "Important processing in legacy cores often runs in overnight batches",
        "Mainframes can't store balances",
        "The app is broken",
        "SWIFT is slow"
      ],
      "correct": 0,
      "explanation": "Use case 2."
    },
    {
      "section": "Core banking components",
      "question": "Which system is the master record of customers and their details?",
      "options": [
        "Ledger engine",
        "Payment hub",
        "Customer information system",
        "Switch"
      ],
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
      "options": [
        "Ledger engine",
        "Customer information system",
        "Switch",
        "Treasury system"
      ],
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
      "options": [
        "By deleting the core",
        "Around the core rather than replacing it in one go",
        "Never",
        "Inside the mainframe only"
      ],
      "correct": 1,
      "explanation": "Strategy."
    },
    {
      "section": "Modern architecture",
      "question": "What is API banking?",
      "options": [
        "The bank exposing its capabilities through APIs",
        "Printing statements",
        "Closing branches",
        "Using only cash"
      ],
      "correct": 0,
      "explanation": "API banking."
    },
    {
      "section": "Modern architecture",
      "question": "What is BaaS?",
      "options": [
        "A type of loan",
        "A licensed bank letting other companies offer banking products on its infrastructure",
        "A card network",
        "A currency"
      ],
      "correct": 1,
      "explanation": "BaaS."
    },
    {
      "section": "Modern architecture",
      "question": "What is open banking?",
      "options": [
        "Customers securely sharing bank data with, or letting third parties initiate payments from, their accounts",
        "Banks open 24 hours",
        "Unlocked vaults",
        "Free accounts"
      ],
      "correct": 0,
      "explanation": "Open banking."
    },
    {
      "section": "Modern architecture",
      "question": "What is event-driven architecture?",
      "options": [
        "Systems publishing events, such as 'payment posted', that other systems react to",
        "Systems polling every second",
        "Manual processing",
        "Batch files only"
      ],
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
      "options": [
        "Apps, API gateway, customer and account services, transaction engine, ledger, payment hub, fraud, reconciliation and reporting",
        "Only a mobile app",
        "Only a database",
        "Only a website"
      ],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Practical: design a digital bank",
      "question": "What should the design mark about interactions?",
      "options": [
        "Which are blue",
        "Which are free",
        "Which are synchronous calls and which are events",
        "Nothing"
      ],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "Core banking components",
      "question": "Which component is the central software most other bank systems connect to?",
      "options": [
        "The marketing site",
        "The core banking system (ledger and accounts)",
        "The HR system",
        "The card plastic printer"
      ],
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
      "options": [
        "They're cheap to replace",
        "They're critical, reliable and risky to change all at once",
        "Regulators forbid change",
        "They're empty"
      ],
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
      "options": [
        "Printing cheques",
        "Integrating partners and new channels with the bank",
        "Closing branches",
        "Running batch jobs"
      ],
      "correct": 1,
      "explanation": "Integration."
    },
    {
      "section": "Legacy infrastructure",
      "question": "A bank adds a new API layer in front of its mainframe. What approach is this?",
      "options": [
        "Building around the core rather than replacing it",
        "Replacing the core in one go",
        "Deleting the mainframe",
        "Moving to paper"
      ],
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
      "options": [
        "Cards, loans, treasury, fraud, reporting",
        "ACH, RTGS, wires, cards, wallets",
        "Customer information, account management, ledger engine, payment hub and switch",
        "KYC, AML, CTF, PEP, sanctions"
      ],
      "correct": 2,
      "explanation": "Core five."
    },
    {
      "section": "Supporting systems",
      "question": "Name the five supporting systems in the lesson.",
      "options": [
        "Card, loan, treasury, fraud and regulatory reporting systems",
        "Customer, account, ledger, hub, switch",
        "Gateway, processor, acquirer, network, issuer",
        "MT, MX, 8583, 20022, JSON"
      ],
      "correct": 0,
      "explanation": "Supporting five."
    },
    {
      "section": "Modern architecture",
      "question": "Name the four modern architecture ideas in the lesson.",
      "options": [
        "Mainframes, batch, COBOL, tape",
        "API banking, BaaS, open banking and event-driven architecture",
        "ACH, RTGS, wires, cards",
        "KYC, KYB, AML, CTF"
      ],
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
      "options": [
        "Each banking capability, from customers to payments to reporting, needs a system behind it",
        "Banks only need an app",
        "Systems are optional",
        "Regulators provide them"
      ],
      "correct": 0,
      "explanation": "Use case 3."
    }
  ]
};
