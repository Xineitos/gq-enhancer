import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "emerging-fintech-technologies-and-financial-innovation",
  "idPrefix": "fin.emerging",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "How should engineers judge new fintech technologies?",
      "options": ["By how popular they are on social media", "On business value and risks, not hype", "By how well-designed their logos look", "By the licence price, and nothing else"],
      "correct": 1,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A team proposes AI document processing for loan applications. What should you raise?",
      "options": ["Nothing — AI output is always correct", "Only the cost of the AI vendor licence", "The colour scheme of the upload screen", "The review and fairness controls it needs"],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "Open and embedded finance",
      "question": "What is open finance?",
      "options": ["Banks that operate without branches", "Accounts that are free of all fees", "Lending that's outside of regulation", "Sharing financial data, with consent"],
      "correct": 3,
      "explanation": "Open finance."
    },
    {
      "section": "Open and embedded finance",
      "question": "What is embedded finance?",
      "options": ["Bank branches placed inside shops", "Cash kept at home under the mattress", "Finance built into other apps, like BNPL", "Mainframe software used by banks"],
      "correct": 2,
      "explanation": "Embedded."
    },
    {
      "section": "Open and embedded finance",
      "question": "What is a super app?",
      "options": ["A fast database for banking data", "One app for payments, banking and more", "A card network for mobile payments", "A type of loan for app developers"],
      "correct": 1,
      "explanation": "Super app."
    },
    {
      "section": "Open and embedded finance",
      "question": "In embedded finance, what role does BaaS play?",
      "options": ["It replaces regulation for the product", "A licensed bank provides the regulated parts", "It issues currency for the platform", "It runs the shop that sells the product"],
      "correct": 1,
      "explanation": "BaaS."
    },
    {
      "section": "Open and embedded finance",
      "question": "Which payment development makes new instant products possible?",
      "options": [
        "Real-time payment rails",
        "Cheques",
        "Monthly batches",
        "Fax"
      ],
      "correct": 0,
      "explanation": "Real-time."
    },
    {
      "section": "Open and embedded finance",
      "question": "A clothing site offers 'pay in four' loans at checkout. What is this?",
      "options": [
        "Open banking only",
        "Embedded finance",
        "A CBDC",
        "A stablecoin"
      ],
      "correct": 1,
      "explanation": "Embedded."
    },
    {
      "section": "AI in banking",
      "question": "What is intelligent document processing?",
      "options": ["Printing documents for customers to sign", "Shredding documents after they're scanned", "Extracting data from statements and IDs", "Storing documents in an archive only"],
      "correct": 2,
      "explanation": "IDP."
    },
    {
      "section": "AI in banking",
      "question": "What does AI fraud detection do?",
      "options": [
        "Approves every payment",
        "Models spot unusual patterns",
        "Sets interest rates",
        "Issues cards"
      ],
      "correct": 1,
      "explanation": "AI fraud."
    },
    {
      "section": "AI in banking",
      "question": "What is RegTech?",
      "options": ["Tech that automates compliance work", "A type of bank that's regulated online", "A payment rail built for regulated firms", "A currency used for regulatory payments"],
      "correct": 0,
      "explanation": "RegTech."
    },
    {
      "section": "AI in banking",
      "question": "What does responsible AI require?",
      "options": ["Speed above all other concerns", "Explainability, fairness and human review", "No oversight, so models can learn freely", "Secrecy about how the models work"],
      "correct": 1,
      "explanation": "Responsible AI."
    },
    {
      "section": "AI in banking",
      "question": "Why is explainability important for an AI loan decision?",
      "options": ["It makes the model run faster", "People need to know why the decision was made", "It's decoration for the loan letter", "It isn't important for automated decisions"],
      "correct": 1,
      "explanation": "Explainability."
    },
    {
      "section": "AI in banking",
      "question": "Automated transaction monitoring reports are an example of what?",
      "options": [
        "Open banking",
        "A CBDC",
        "Embedded finance",
        "RegTech"
      ],
      "correct": 3,
      "explanation": "RegTech."
    },
    {
      "section": "Blockchain and digital assets",
      "question": "What is a blockchain or distributed ledger?",
      "options": ["A single bank's central database", "A paper ledger kept at a branch", "A card network's routing system", "A shared record kept by many parties"],
      "correct": 3,
      "explanation": "DLT."
    },
    {
      "section": "Blockchain and digital assets",
      "question": "What is a stablecoin?",
      "options": ["A coin minted from stainless steel", "A central bank's paper banknotes", "A token built to hold a steady value", "A loan backed by digital currency"],
      "correct": 2,
      "explanation": "Stablecoin."
    },
    {
      "section": "Blockchain and digital assets",
      "question": "What are tokenized assets?",
      "options": ["Card tokens used only for payments", "Traditional assets represented as tokens", "Assets that have been deleted from records", "Physical gold held in a vault only"],
      "correct": 1,
      "explanation": "Tokenized assets."
    },
    {
      "section": "Blockchain and digital assets",
      "question": "What is a CBDC?",
      "options": [
        "A stablecoin from a private company",
        "A card network",
        "A credit union",
        "Digital money issued by a central bank"
      ],
      "correct": 3,
      "explanation": "CBDC."
    },
    {
      "section": "Blockchain and digital assets",
      "question": "Stablecoin vs CBDC: who issues each?",
      "options": ["Both are issued by central banks", "Private issuers vs a central bank", "Both are issued by the card networks", "Neither is issued by anyone at all"],
      "correct": 1,
      "explanation": "Issuers."
    },
    {
      "section": "Blockchain and digital assets",
      "question": "A bond represented as a digital token on a distributed ledger is what?",
      "options": [
        "A CBDC",
        "A tokenized asset",
        "A stablecoin",
        "A chargeback"
      ],
      "correct": 1,
      "explanation": "Tokenized."
    },
    {
      "section": "Inclusion and challenges",
      "question": "How can fintech support financial inclusion?",
      "options": ["By raising fees on basic accounts", "By reaching people the system has underserved", "By closing branches and nothing else", "By avoiding mobile channels entirely"],
      "correct": 1,
      "explanation": "Inclusion."
    },
    {
      "section": "Inclusion and challenges",
      "question": "Which challenges do new technologies bring?",
      "options": ["None — new technology is risk-free", "Only marketing challenges for banks", "Only design challenges for apps", "Consumer protection, privacy and resilience"],
      "correct": 3,
      "explanation": "Challenges."
    },
    {
      "section": "Practical: evaluate a fintech product",
      "question": "Which four aspects does the evaluation cover?",
      "options": ["Business model, infrastructure, risks, regulation", "Logo, slogan, colours and brand fonts", "Staff, offices, cars and coffee supplies", "Nothing — no structured evaluation is done"],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Capstone: a simulated digital banking platform",
      "question": "What data does the capstone use?",
      "options": ["Real customer data from production", "Live production money in real accounts", "Synthetic data and simulated funds only", "Data scraped from public profiles"],
      "correct": 2,
      "explanation": "Capstone."
    },
    {
      "section": "Capstone: a simulated digital banking platform",
      "question": "Which component does the capstone's transaction engine connect to for external payments?",
      "options": [
        "Real SWIFT",
        "Live card networks",
        "The central bank",
        "A payment rail simulator"
      ],
      "correct": 3,
      "explanation": "Capstone."
    },
    {
      "section": "Capstone: a simulated digital banking platform",
      "question": "Which deliverable belongs to the accounting and reconciliation area?",
      "options": [
        "A reconciliation engine",
        "A role and permission matrix",
        "Maker-checker controls",
        "API documentation"
      ],
      "correct": 0,
      "explanation": "Area."
    },
    {
      "section": "Capstone: a simulated digital banking platform",
      "question": "Which deliverable belongs to the risk and compliance area?",
      "options": [
        "Double-entry ledger",
        "Internal transfers",
        "Operational runbook",
        "A simulated KYC workflow"
      ],
      "correct": 3,
      "explanation": "Area."
    },
    {
      "section": "Capstone: a simulated digital banking platform",
      "question": "Which deliverable belongs to the transaction processing area?",
      "options": [
        "End-of-day financial report",
        "Duplicate transaction prevention",
        "Audit trail",
        "UAT evidence"
      ],
      "correct": 1,
      "explanation": "Area."
    },
    {
      "section": "Capstone: a simulated digital banking platform",
      "question": "Which deliverable belongs to engineering and delivery?",
      "options": [
        "Simulated KYC",
        "Refund processing",
        "Account lifecycle",
        "An operational runbook"
      ],
      "correct": 3,
      "explanation": "Area."
    },
    {
      "section": "Capstone: a simulated digital banking platform",
      "question": "Which deliverable belongs to the banking domain area?",
      "options": [
        "Reconciliation engine",
        "Fraud workflow",
        "A role and permission matrix",
        "Integration test suite"
      ],
      "correct": 2,
      "explanation": "Area."
    },
    {
      "section": "Capstone: a simulated digital banking platform",
      "question": "How many deliverable areas does the capstone have?",
      "options": [
        "Five",
        "Two",
        "Ten",
        "Three"
      ],
      "correct": 0,
      "explanation": "Five areas."
    },
    {
      "section": "Assessment and competency",
      "question": "Which assessment category carries the most weight, tied with the capstone?",
      "options": [
        "Payment infrastructure (10%)",
        "Practical engineering (10%)",
        "Transaction processing (20%)",
        "Risk (10%)"
      ],
      "correct": 2,
      "explanation": "Weights."
    },
    {
      "section": "Assessment and competency",
      "question": "What weight does the capstone and independent delivery carry?",
      "options": [
        "10%",
        "20%",
        "15%",
        "50%"
      ],
      "correct": 1,
      "explanation": "Weights."
    },
    {
      "section": "Assessment and competency",
      "question": "What weight does banking domain knowledge carry?",
      "options": [
        "20%",
        "10%",
        "5%",
        "15%"
      ],
      "correct": 3,
      "explanation": "Weights."
    },
    {
      "section": "Assessment and competency",
      "question": "What is the course's target competency level?",
      "options": [
        "Level 3, Independent",
        "Level 1, Awareness",
        "Level 2, Assisted",
        "Level 0"
      ],
      "correct": 0,
      "explanation": "Target."
    },
    {
      "section": "Assessment and competency",
      "question": "Which is a mandatory competency gate?",
      "options": ["Design a logo for the bank's new mobile app", "Write a short novel about banking history", "Separate authorization, posting, clearing, settlement", "Open a new branch for the bank in another city"],
      "correct": 2,
      "explanation": "Gates."
    },
    {
      "section": "Assessment and competency",
      "question": "Which accounting skill is a mandatory competency gate?",
      "options": ["Maintain balanced double-entry records", "Memorise every bank's name worldwide", "Build a working CBDC from scratch", "Trade stocks for the bank's own account"],
      "correct": 0,
      "explanation": "Gates."
    },
    {
      "section": "Assessment and competency",
      "question": "Which gate is about turning business needs into system work?",
      "options": ["Design marketing campaigns for products", "Set the interest rates for the bank", "Approve loans personally for customers", "Turn business needs into technical requirements"],
      "correct": 3,
      "explanation": "Gates."
    },
    {
      "section": "Assessment and competency",
      "question": "How many mandatory competency gates are listed?",
      "options": [
        "Three",
        "Twelve",
        "Eight",
        "Five"
      ],
      "correct": 2,
      "explanation": "Eight gates."
    },
    {
      "section": "Assessment and competency",
      "question": "What does Level 3, Independent look like?",
      "options": ["Recognises the terminology, and nothing more", "Analyses workflows, finds risks, builds solutions", "Needs guidance for every task they take on", "Can't yet explain the basic concepts"],
      "correct": 1,
      "explanation": "Level 3."
    },
    {
      "section": "Recommended resources",
      "question": "Which resource covers Jamaican banking?",
      "options": ["Nacha (the US ACH rules body)", "Stripe (a payment provider)", "The Bank of Jamaica", "OWASP (web security)"],
      "correct": 2,
      "explanation": "Resources."
    },
    {
      "section": "Recommended resources",
      "question": "Which resource covers financial crime standards?",
      "options": [
        "FATF",
        "Stripe",
        "TigerBeetle",
        "Nacha"
      ],
      "correct": 0,
      "explanation": "Resources."
    },
    {
      "section": "Recommended resources",
      "question": "Which resource is about ledger engineering?",
      "options": ["FATF (financial crime standards)", "PCI SSC (card data security)", "TigerBeetle's documentation", "Bank of England publications"],
      "correct": 2,
      "explanation": "Resources."
    },
    {
      "section": "Recommended resources",
      "question": "Which resource covers payment card security?",
      "options": [
        "FATF",
        "IMF",
        "World Bank",
        "PCI SSC"
      ],
      "correct": 3,
      "explanation": "Resources."
    },
    {
      "section": "Recommended resources",
      "question": "Should the recommended readings be verified during authoring?",
      "options": [
        "No, they're final",
        "Only the US ones",
        "Yes",
        "Only the paid ones"
      ],
      "correct": 2,
      "explanation": "Verify."
    },
    {
      "section": "Blockchain and digital assets",
      "question": "Which of these is issued by a central bank?",
      "options": [
        "A stablecoin",
        "A tokenized bond",
        "A card token",
        "A CBDC"
      ],
      "correct": 3,
      "explanation": "CBDC."
    },
    {
      "section": "Open and embedded finance",
      "question": "An app combining chat, rides, payments and savings is an example of what?",
      "options": [
        "A CBDC",
        "A super app",
        "A clearing house",
        "A mainframe"
      ],
      "correct": 1,
      "explanation": "Super app."
    },
    {
      "section": "AI in banking",
      "question": "AI extracts income figures from uploaded payslips. Which capability?",
      "options": ["RegTech reporting to the regulator", "Tokenization of the payslip data", "Intelligent document processing", "Netting of income across accounts"],
      "correct": 2,
      "explanation": "IDP."
    },
    {
      "section": "Why should you know this?",
      "question": "Someone asks how a stablecoin differs from a CBDC. What's the key difference?",
      "options": ["They're identical apart from the name", "Stablecoins are paper; CBDCs are digital", "Who issues it: private issuers vs a central bank", "CBDCs are loans; stablecoins are deposits"],
      "correct": 2,
      "explanation": "Use case 3."
    },
    {
      "section": "Inclusion and challenges",
      "question": "Which challenge is about keeping services running through disruptions?",
      "options": [
        "Consumer protection",
        "Data privacy",
        "Operational resilience",
        "Financial inclusion"
      ],
      "correct": 2,
      "explanation": "Resilience."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"How should an engineer respond to this proposal, following the lesson?","options":["Ask for its business value and risks, not hype","Approve it, since blockchains are shared ledgers","Approve it, since early adoption beats competitors","Reject it, since banks may never use blockchain"],"correct":0,"explanation":"The lesson says engineers judge new technologies on their business value and risks, not hype; this proposal gives only hype and lists no value or risks.","code":"Proposal: move all customer accounts onto a blockchain\nWhy:  \"Every competitor is talking about blockchain\"\n      \"It will look great in the press release\"\nCost: not estimated\nRisks: none identified"},
    {"section":"Why should you know this?","question":"A product manager sends this. Which reply matches the lesson's first use case?","options":["Nothing more, since a checkout loan is only a screen","We'd need to become a central bank to issue the loans","It's embedded finance, with infrastructure and regulation behind it","It's a CBDC, so the central bank handles the infrastructure"],"correct":2,"explanation":"The first use case is explaining the infrastructure and regulation behind embedded payments; a checkout loan in a non-financial app is embedded finance.","code":"To: engineering\nSubject: checkout loans\nWe want customers to pay in instalments right inside our\nfurniture shop app. We're not a bank. What would this involve\nbeyond adding a button?"},
    {"section":"Why should you know this?","question":"Which controls does the lesson's second use case say to raise for this design?","options":["Human review and fairness checks on the decisions","Rate limiting and input validation on the upload API","Tokenization of the documents and a stablecoin fee","Faster model hardware and a larger upload size limit"],"correct":0,"explanation":"The second use case is raising review and fairness controls for AI document processing in loans; this design has no human step and no fairness check.","code":"Loan document AI v1 design\n  input:      payslips, bank statements, ID scans\n  extraction: automatic\n  decision:   approve/decline set by the model\n  human step: none\n  fairness:   not checked"},
    {"section":"Why should you know this?","question":"Which is NOT one of the lesson's three use cases?","options":["Explaining the infrastructure and regulation behind embedded payments","Raising review and fairness controls for AI loan document processing","Explaining how a stablecoin differs from a CBDC","Choosing which cryptocurrency the bank should invest its reserves in"],"correct":3,"explanation":"The three use cases are embedded payments, AI document processing for loans and stablecoin versus CBDC; investing reserves isn't one of them."},
    {"section":"Open and embedded finance","question":"What does this record represent?","options":["Embedded finance, a loan offered inside BudgetPal","BaaS, Bank A providing a licence to BudgetPal","A CBDC wallet issued to the customer by Bank A","Open finance, data shared across providers with permission"],"correct":3,"explanation":"Open finance is customers sharing financial data and permissions across providers; this record lets BudgetPal read the customer's Bank A data until a set date.","code":"{\n  \"customer\": \"C-1042\",\n  \"data_holder\": \"Bank A\",\n  \"recipient\": \"BudgetPal app\",\n  \"permissions\": [\"read_balances\", \"read_transactions\"],\n  \"expires\": \"2027-06-30\"\n}"},
    {"section":"Open and embedded finance","question":"In this setup, which part plays the BaaS role?","options":["RideGo app, because it shows the balances","PayCore API, because it moves the money","Harbour Bank, because it's licensed and regulated","RideGo users, because they load the money"],"correct":2,"explanation":"BaaS is a licensed bank providing the regulated parts behind products like this; Harbour Bank holds the accounts and handles the regulated side.","code":"RideGo app      shows wallet balance, pays drivers and riders\nPayCore API     moves money over instant payment rails\nHarbour Bank    licensed bank; holds the wallet accounts\n                and handles the regulated parts\nRideGo users    load money and pay for rides"},
    {"section":"Open and embedded finance","question":"Which row is labelled wrongly?","options":["Row 1","Row 2","Row 3","Row 4"],"correct":3,"explanation":"A payment arriving in seconds at any hour describes real-time payments; BaaS is a licensed bank providing the regulated parts behind these products.","code":"Product                                          Label\n1  Instalment loan at a furniture shop checkout  Embedded finance\n2  One app for chat, taxis, payments, savings    Super app\n3  App reads balances from two banks, by consent Open finance\n4  Payment arrives in seconds, at any hour       BaaS"},
    {"section":"Open and embedded finance","question":"Why does the lesson list real-time payments among open and embedded finance?","options":["Instant rails make new products possible","They replace the need for a licensed bank","They let customers share data across providers","They are digital money issued by a central bank"],"correct":0,"explanation":"The lesson describes real-time payments as instant rails that make new products possible."},
    {"section":"Open and embedded finance","question":"A retailer with no banking licence wants to offer accounts inside its app. What does the lesson's model suggest?","options":["Issue its own CBDC to hold customer balances","Treat it as open finance, which needs no regulated partner","Partner with a licensed bank that provides the regulated parts","Wait until real-time payments remove the need for a bank"],"correct":2,"explanation":"BaaS is licensed banks providing the regulated parts behind embedded products, so a non-bank partners with one."},
    {"section":"AI in banking","question":"Which AI capability produced this output?","options":["Intelligent document processing","RegTech reporting","AI fraud detection","Open finance data sharing"],"correct":0,"explanation":"Intelligent document processing extracts data from documents such as statements and IDs; here it pulled fields out of a payslip.","code":"input:  payslip_2026-11.pdf\noutput:\n  employer:      Island Foods Ltd\n  gross_pay:     185,000.00 JMD\n  pay_period:    2026-11\n  employee_name: K. Brown"},
    {"section":"AI in banking","question":"Which responsible-AI elements are missing from this decision record?","options":["Explainability, human review and accountability","Fairness only, since the reason was not recorded","None, since the model reached a clear decision","Explainability only, since a reviewer isn't needed"],"correct":0,"explanation":"Responsible AI asks for explainability, fairness, human review and accountability; this record has no reason, no reviewer and no owner.","code":"application:  L-5521\nmodel:        credit-v4\ndecision:     DECLINE\nreason:       (not recorded)\nreviewed_by:  (none)\nowner:        (unassigned)"},
    {"section":"AI in banking","question":"Which AI-in-banking item does this job describe?","options":["Intelligent document processing","RegTech","Responsible AI","Embedded finance"],"correct":1,"explanation":"RegTech is technology that automates regulatory compliance, such as monitoring and reporting, which is what this job does.","code":"job: nightly-compliance\n  01:00  run monitoring rules over all of today's transactions\n  01:30  build suspicious activity summary\n  02:00  generate regulatory report\n  02:15  submit report to regulator portal"},
    {"section":"AI in banking","question":"Applicants in both groups have similar incomes and histories. Which responsible-AI concern does this table raise?","options":["Fairness, since similar applicants get unequal results","Explainability, since the rates are written down","RegTech, since the report should go to the regulator","Intelligent document processing, since data was extracted"],"correct":0,"explanation":"Fairness is part of responsible AI; similar applicants approved at 72% versus 31% points to an unfair model that needs review.","code":"AI loan model, Q3 results\ngroup   applicants   approved   approval rate\nA       1,200          864        72%\nB       1,150          357        31%\n(income and credit history similar across groups)"},
    {"section":"AI in banking","question":"Which statement about responsible AI is false?","options":["Automated decisions should be explainable","Someone must be accountable for automated decisions","Human review can stop once the model is accurate enough","Fairness is part of responsible AI"],"correct":2,"explanation":"The lesson lists human review as part of responsible AI for automated decisions, without exceptions for accurate models."},
    {"section":"Blockchain and digital assets","question":"Which digital asset does this describe?","options":["A stablecoin","A tokenized asset","A CBDC","A blockchain"],"correct":2,"explanation":"A CBDC is digital money issued by a central bank, which is what this describes.","code":"Name:      Digital Dollar (DD)\nIssuer:    Central Bank of Exampleland\nForm:      digital money held in wallets\nStatus:    legal tender, alongside notes and coins\nPilot:     2027"},
    {"section":"Blockchain and digital assets","question":"Which digital asset does this whitepaper extract describe?","options":["A stablecoin","A CBDC","A tokenized bond","A card token"],"correct":0,"explanation":"A stablecoin is a digital token designed to hold a steady value, often against a currency; it isn't issued by a central bank, so it isn't a CBDC.","code":"Each XUSD token is designed to stay worth 1.00 USD.\nReserves are held so that every token can be redeemed\nfor one US dollar. Tokens move on a public blockchain.\nIssuer: XPay Ltd (a private company)\nTarget value: 1.00 USD per token"},
    {"section":"Blockchain and digital assets","question":"What does this describe, and what does one token stand for?","options":["A stablecoin; each token is worth 1.00 USD","A CBDC; each token is worth 1,000.00 USD","A tokenized asset; each token is a 1,000.00 USD share","A tokenized asset; each token is a 100.00 USD share"],"correct":2,"explanation":"Tokenized assets are traditional assets represented as digital tokens; 10,000,000 / 10,000 = 1,000.00 USD per token.","code":"Asset:     office building, Kingston\nValue:     10,000,000.00 USD\nTokens:    10,000 issued on a distributed ledger\nRights:    each token = an equal share of the building\nTrading:   tokens can move between registered holders"},
    {"section":"Blockchain and digital assets","question":"Which setup is a distributed ledger as the lesson defines it?","options":["Setup 1","Setup 2","Setup 3","Setup 4"],"correct":1,"explanation":"Blockchain and distributed ledgers are shared records maintained by many parties; only setup 2 has one record kept by several parties together.","code":"Setup 1: Bank A keeps the only copy; others send it updates\nSetup 2: Five banks each keep the shared record and maintain\n         it together\nSetup 3: Each bank keeps its own separate private ledger\nSetup 4: A central bank prints a daily paper ledger"},
    {"section":"Blockchain and digital assets","question":"Which row is labelled wrongly?","options":["Row 1","Row 2","Row 3","Row 4"],"correct":3,"explanation":"A record maintained by many parties is a blockchain or distributed ledger, not a CBDC, which is digital money issued by a central bank.","code":"Item                                             Label\n1  Digital money issued by a central bank        CBDC\n2  Token built to stay at 1.00 EUR               Stablecoin\n3  Government bond represented as a token        Tokenized asset\n4  Record maintained by many parties together    CBDC"},
    {"section":"Inclusion and challenges","question":"Which challenges from the lesson does this launch review show?","options":["Data privacy, operational resilience, consumer protection","Data privacy, financial inclusion, open finance","Operational resilience, RegTech, tokenization","Consumer protection, BaaS, real-time payments"],"correct":0,"explanation":"Sharing data without consent is a privacy issue, a single data centre is a resilience issue, and no way to complain is a consumer protection issue; the first line is the inclusion benefit.","code":"Launch review: rural microloan app\n+ 40,000 new customers who never had a bank account\n- customer data shared with marketing partners, no consent\n- one data centre, no failover; outage stops all lending\n- no way for customers to complain or appeal"},
    {"section":"Inclusion and challenges","question":"Which challenge does this incident show?","options":["Operational resilience","Consumer protection","Data privacy","Financial inclusion"],"correct":0,"explanation":"The lesson names operational resilience as a challenge; a two-day outage with no backup shows the service couldn't keep running through disruption.","code":"Incident W-19: wallet app\n  Duration:  2 days\n  Impact:    customers can't pay or receive money\n  Cause:     single cloud region failed, no backup\n  Status:    restored 2026-11-30"},
    {"section":"Inclusion and challenges","question":"According to the lesson, how can fintech support financial inclusion?","options":["By making traditional branches the only way to bank","By reaching people the traditional system has underserved","By replacing all regulation with automated checks","By limiting services to customers who already bank"],"correct":1,"explanation":"The lesson says fintech can extend financial services to people the traditional system has underserved."},
    {"section":"Inclusion and challenges","question":"Which statement is false, according to the lesson?","options":["Fintech can extend services to underserved people","New technologies bring regulatory challenges","New fintech products avoid privacy concerns entirely","Operational resilience is one of the challenges"],"correct":2,"explanation":"The lesson lists data privacy among the challenges new technologies bring, so they don't avoid it."},
    {"section":"Practical: evaluate a fintech product","question":"Which part of the practical's evaluation is still missing?","options":["The business model and fees","The infrastructure it uses","The main risks it carries","The regulatory considerations"],"correct":3,"explanation":"The practical evaluates a product's business model, infrastructure, main risks and regulatory considerations; the regulatory section is empty.","code":"Product: QuickPay BNPL\nBusiness model:   merchant fee per loan, late fees\nInfrastructure:   partner bank, card rails, credit scoring API\nMain risks:       credit losses, fraud, outages at the bank\nRegulatory notes:\nStatus: draft"},
    {"section":"Practical: evaluate a fintech product","question":"Under which heading of the evaluation do these notes belong?","options":["Business model","Infrastructure it depends on","Regulatory considerations","Financial inclusion"],"correct":1,"explanation":"These notes list the systems and partners the product relies on, which is the infrastructure heading of the practical.","code":"- runs on a licensed partner bank's accounts\n- sends payouts over a real-time payment rail\n- uses a third-party document AI service\n- hosted in one cloud region\n- calls the card network for checkout payments"},
    {"section":"Practical: evaluate a fintech product","question":"Which note belongs under business model in the practical's evaluation?","options":["a","b","c","d"],"correct":0,"explanation":"The business model is how the product makes money; b and e are infrastructure, c is a risk and d is a regulatory consideration.","code":"a) earns 3% from merchants on each checkout loan\nb) depends on a partner bank for the regulated parts\nc) customers may be lent more than they can repay\nd) needs consumer lending rules in each market\ne) data stored in one cloud region"},
    {"section":"Practical: evaluate a fintech product","question":"An evaluation scores a product highly because \"everyone is talking about it\". What is wrong with that?","options":["It judges hype instead of business value and risks","Nothing, since regulators approve popular products","Nothing, since popularity proves the business model","It should score infrastructure only"],"correct":0,"explanation":"The lesson asks engineers to judge new technologies on business value and risks, not hype; popularity alone says nothing about either."},
    {"section":"Capstone: a simulated digital banking platform","question":"Which line breaks the capstone's rules?","options":["customers, since profiles should be fewer","funds, since balances should be zero","kyc, since KYC must be real","seed_from, since it uses real customer data"],"correct":3,"explanation":"The capstone uses synthetic customer data and simulated funds only; seeding from a production customer export brings in real data.","code":"capstone-config:\n  customers:  generate 500 synthetic profiles\n  funds:      simulated, opening balance 1,000.00 each\n  kyc:        simulated checks\n  seed_from:  production customer export (anonymised)\n  payments:   payment rail simulator"},
    {"section":"Capstone: a simulated digital banking platform","question":"Which capstone component is missing from this architecture list?","options":["An open finance data hub","A CBDC wallet service","A reconciliation service","A stablecoin issuer"],"correct":2,"explanation":"The capstone's parts include a reconciliation service between the double-entry ledger and audit; the other options aren't capstone parts.","code":"1  Digital banking app\n2  API gateway\n3  Customer and account service\n4  Transaction engine\n5  Fraud and compliance services\n6  Payment rail simulator\n7  Double-entry ledger\n8  Audit, reporting, monitoring and security"},
    {"section":"Capstone: a simulated digital banking platform","question":"This is the accounting and reconciliation checklist. Which item belongs to a different area?","options":["Double-entry ledger","Available and ledger balances","Maker-checker approval","Exception workflow"],"correct":2,"explanation":"Maker-checker is a risk and compliance deliverable; the rest of the list belongs to accounting and reconciliation.","code":"Accounting and reconciliation\n[ ] Double-entry ledger\n[ ] Available and ledger balances\n[ ] Maker-checker approval\n[ ] Reconciliation engine\n[ ] Exception workflow"},
    {"section":"Capstone: a simulated digital banking platform","question":"Which transaction processing deliverable is missing from this list?","options":["Account lifecycle","Refunds and reversals","End-of-day report","Simulated KYC"],"correct":1,"explanation":"The capstone's transaction processing area also covers refunds and reversals; account lifecycle is banking domain, end-of-day report is accounting and simulated KYC is risk and compliance.","code":"Transaction processing\n- deposits and withdrawals\n- internal and simulated external transfers\n- validation and limits\n- state management\n- duplicate prevention"},
    {"section":"Capstone: a simulated digital banking platform","question":"In this capstone request flow, which component should replace the step marked ???","options":["Customer and account service","Reconciliation service","API gateway","Payment rail simulator"],"correct":3,"explanation":"The capstone uses only simulated funds, so a payment rail simulator stands in for the real external rail.","code":"1  Digital banking app: customer sends an external transfer\n2  API gateway: authenticates and routes the request\n3  Transaction engine: validates limits, sets state\n4  Fraud and compliance services: score and screen\n5  ???: hands the payment to a simulated external rail\n6  Double-entry ledger: posts debit and credit"},
    {"section":"Capstone: a simulated digital banking platform","question":"Which deliverable area do UAT evidence and an operational runbook belong to?","options":["Banking domain","Transaction processing","Risk and compliance","Engineering and delivery"],"correct":3,"explanation":"Engineering and delivery covers architecture diagrams, API docs, integration and financial integrity tests, UAT evidence, technical documentation and an operational runbook."},
    {"section":"Assessment and competency","question":"Using the course weights, what is this learner's overall score?","options":["75.0","75.5","72.5","78.0"],"correct":1,"explanation":"15%x80 + 20%x70 + 15%x90 + 10%x60 + 10%x100 + 10%x50 + 20%x75 = 12 + 14 + 13.5 + 6 + 10 + 5 + 15 = 75.5; 75.0 is the unweighted average.","code":"Category                         Score\nBanking domain knowledge          80\nTransaction processing            70\nAccounting and reconciliation     90\nPayment infrastructure            60\nRisk, security and compliance    100\nPractical engineering             50\nCapstone and independent delivery 75"},
    {"section":"Assessment and competency","question":"Which weight in this table does not match the lesson?","options":["Transaction processing","Accounting and reconciliation","Risk, security and compliance","Capstone and independent delivery"],"correct":2,"explanation":"Risk, security and compliance is weighted 10% in the lesson, so this table adds up to 105%.","code":"Banking domain knowledge            15%\nTransaction processing              20%\nAccounting and reconciliation       15%\nPayment infrastructure              10%\nRisk, security and compliance       15%\nPractical engineering               10%\nCapstone and independent delivery   20%"},
    {"section":"Assessment and competency","question":"Which item in this list is NOT one of the mandatory competency gates?","options":["Item 1","Item 2","Item 3","Item 4"],"correct":3,"explanation":"The eight gates include explaining bank operations, tracing transactions, keeping balanced double-entry records and demonstrating financial integrity protections; building a CBDC isn't one.","code":"1  Explain commercial bank operations\n2  Trace transactions from initiation to settlement\n3  Maintain balanced double-entry records\n4  Build and launch a CBDC\n5  Demonstrate financial integrity protections"},
    {"section":"Assessment and competency","question":"A learner explains concepts well but needs step-by-step guidance to build any solution. Have they reached the course target?","options":["Yes, since explaining concepts is the Level 3 target","No, since Level 3 means implementing solutions independently","Yes, since the competency gates only test explanations","No, since Level 3 needs a perfect assessment score"],"correct":1,"explanation":"The target is Level 3, Independent: analyses workflows, identifies risks and implements solutions; needing guidance for every build falls short of that."},
    {"section":"Assessment and competency","question":"Which two categories together carry 40% of the assessment?","options":["Banking domain knowledge and payment infrastructure","Transaction processing and capstone delivery","Accounting and reconciliation and practical engineering","Risk, security and compliance and banking domain"],"correct":1,"explanation":"Transaction processing and capstone and independent delivery are 20% each; the other pairs add to 25%, 25% and 25%."},
    {"section":"Recommended resources","question":"Which row of this reading list is mismatched?","options":["Banking basics","Messaging and payments","Financial crime","Ledger engineering"],"correct":2,"explanation":"The lesson lists FATF for financial crime; OWASP is listed for application security.","code":"Topic                     Source\nBanking basics            Bank of England explainers\nMessaging and payments    ISO 20022, SWIFT and Nacha\nFinancial crime           OWASP\nPayment card security     PCI SSC\nLedger engineering        TigerBeetle's documentation"},
    {"section":"Recommended resources","question":"Which recommended source does the lesson give for application security?","options":["FATF","CPMI","OWASP","Nacha"],"correct":2,"explanation":"The lesson lists OWASP for application security; FATF is for financial crime, CPMI for financial systems and Nacha for messaging and payments."},
  ] as SeedQuestion[]).map(retireAt([1,7,10,18,20,25,31,35,36,37,39,45,46,47,49])),
};
