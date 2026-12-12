import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "introduction-to-banking-and-financial-services",
  "idPrefix": "fin.intro",
  "questions": ([
    {
      "section": "Why should you know this?",
      "question": "Why do fintech engineers need to understand the financial ecosystem?",
      "options": ["Fintech software never touches banks or regulators", "It sits inside a system of banks, regulators and networks", "Only the legal team needs that kind of knowledge", "It only matters for how the product is marketed"],
      "correct": 1,
      "explanation": "Context for every feature."
    },
    {
      "section": "Why should you know this?",
      "question": "Before designing a payments product, what should you map?",
      "options": ["The financial ecosystem and the parties you'll integrate with", "Only the colour scheme and branding of the app", "Only the prices competitors charge for transfers", "Nothing — just start coding and adjust later"],
      "correct": 0,
      "explanation": "Use case 3."
    },
    {
      "section": "Why should you know this?",
      "question": "A product manager asks if a neobank can do everything a commercial bank does. What should you be able to explain?",
      "options": ["That neobanks and commercial banks are identical", "That neobanks are a kind of central bank", "That neobanks never handle customer money", "How neobanks differ from licensed banks"],
      "correct": 3,
      "explanation": "Use case 2."
    },
    {
      "section": "Money and its functions",
      "question": "Which is NOT one of the three functions of money?",
      "options": [
        "A source of interest",
        "Medium of exchange",
        "Unit of account",
        "Store of value"
      ],
      "correct": 0,
      "explanation": "The three functions."
    },
    {
      "section": "Money and its functions",
      "question": "Prices and debts are measured in money. Which function is this?",
      "options": [
        "Store of value",
        "Unit of account",
        "Medium of exchange",
        "Credit creation"
      ],
      "correct": 1,
      "explanation": "Measuring value."
    },
    {
      "section": "Money and its functions",
      "question": "People accept money in return for goods and services. Which function is this?",
      "options": [
        "Medium of exchange",
        "Unit of account",
        "Store of value",
        "Liquidity"
      ],
      "correct": 0,
      "explanation": "Exchange."
    },
    {
      "section": "Money and its functions",
      "question": "Money keeps value over time so you can spend it later. Which function is this?",
      "options": [
        "Medium of exchange",
        "Unit of account",
        "Settlement",
        "Store of value"
      ],
      "correct": 3,
      "explanation": "Holding value."
    },
    {
      "section": "Money and its functions",
      "question": "What did banking originally grow up to do?",
      "options": ["Print the currency used by a country", "Set the tax rates for citizens and firms", "Keep money safe, move it and lend it", "Run stock exchanges, and nothing else"],
      "correct": 2,
      "explanation": "Core roles."
    },
    {
      "section": "Types of banks",
      "question": "Which bank takes deposits, makes loans and provides payment services to the public?",
      "options": [
        "Central bank",
        "Investment bank",
        "Clearing house",
        "Commercial bank"
      ],
      "correct": 3,
      "explanation": "Commercial bank."
    },
    {
      "section": "Types of banks",
      "question": "Which institution issues currency and sets monetary policy?",
      "options": [
        "Commercial bank",
        "Credit union",
        "Neobank",
        "Central bank"
      ],
      "correct": 3,
      "explanation": "Central bank."
    },
    {
      "section": "Types of banks",
      "question": "Where do commercial banks usually hold reserves?",
      "options": [
        "At investment banks",
        "At the central bank",
        "At credit unions",
        "At card networks"
      ],
      "correct": 1,
      "explanation": "Reserves."
    },
    {
      "section": "Types of banks",
      "question": "Which bank helps companies raise capital and advises on deals?",
      "options": [
        "Retail bank",
        "Central bank",
        "Investment bank",
        "Credit union"
      ],
      "correct": 2,
      "explanation": "Investment bank."
    },
    {
      "section": "Types of banks",
      "question": "Which part of a bank serves individuals with accounts, cards and personal loans?",
      "options": [
        "Retail banking",
        "Corporate banking",
        "Investment banking",
        "Treasury"
      ],
      "correct": 0,
      "explanation": "Retail."
    },
    {
      "section": "Types of banks",
      "question": "Which part of a bank serves businesses with financing and cash management?",
      "options": [
        "Retail banking",
        "Central banking",
        "Credit union",
        "Corporate banking"
      ],
      "correct": 3,
      "explanation": "Corporate."
    },
    {
      "section": "Types of banks",
      "question": "Who usually oversees a country's payment systems?",
      "options": [
        "The central bank",
        "Each fintech",
        "Card networks only",
        "Credit unions"
      ],
      "correct": 0,
      "explanation": "Oversight."
    },
    {
      "section": "Other financial institutions",
      "question": "What is a credit union?",
      "options": ["A member-owned co-op that takes deposits and lends", "A government office that collects taxes", "An investment bank that trades securities", "A card network that routes payments"],
      "correct": 0,
      "explanation": "Credit union."
    },
    {
      "section": "Other financial institutions",
      "question": "A money transfer company without a full banking licence is an example of what?",
      "options": ["The country's central bank", "A licensed commercial bank", "A clearing house for payments", "A non-bank financial institution"],
      "correct": 3,
      "explanation": "Non-bank."
    },
    {
      "section": "Other financial institutions",
      "question": "What is a digital bank?",
      "options": ["An unlicensed app that holds deposits", "A central bank's public website", "A licensed bank working mainly online", "A card network for mobile payments"],
      "correct": 2,
      "explanation": "Digital bank."
    },
    {
      "section": "Other financial institutions",
      "question": "A neobank often partners with whom to hold customer deposits?",
      "options": [
        "A card network",
        "A clearing house",
        "A credit bureau",
        "A licensed bank"
      ],
      "correct": 3,
      "explanation": "Partner bank."
    },
    {
      "section": "Other financial institutions",
      "question": "What is a fintech?",
      "options": ["A department inside the central bank", "A type of loan offered by banks", "A tech firm building money products", "A regulator for financial apps"],
      "correct": 2,
      "explanation": "Fintech."
    },
    {
      "section": "Other financial institutions",
      "question": "Digital bank vs neobank: which statement is most accurate?",
      "options": ["They're always exactly the same type of company", "A digital bank is licensed; a neobank often borrows one", "Neobanks issue their own currency to customers", "Digital banks aren't allowed to take deposits"],
      "correct": 1,
      "explanation": "Distinction."
    },
    {
      "section": "Other financial institutions",
      "question": "Which is an example of a non-bank financial institution?",
      "options": ["The country's central bank", "A licensed commercial bank", "An insurer or consumer lender", "A customer's savings account"],
      "correct": 2,
      "explanation": "Examples."
    },
    {
      "section": "Financial intermediaries and regulation",
      "question": "What is a financial intermediary?",
      "options": ["A software vendor that serves banks", "A tax collector for the government", "A payment card issued to customers", "An institution between savers and borrowers"],
      "correct": 3,
      "explanation": "Intermediary."
    },
    {
      "section": "Financial intermediaries and regulation",
      "question": "Why are financial institutions regulated?",
      "options": [
        "To slow down innovation",
        "For marketing",
        "They aren't regulated",
        "They hold other people's money"
      ],
      "correct": 3,
      "explanation": "Protection."
    },
    {
      "section": "Financial intermediaries and regulation",
      "question": "Which areas do financial regulators set rules for?",
      "options": ["Only the opening hours of each bank office", "Only the wording of each bank's adverts", "Capital, liquidity, crime, protection, reporting", "Only the uniforms that branch staff wear"],
      "correct": 2,
      "explanation": "Scope."
    },
    {
      "section": "Financial intermediaries and regulation",
      "question": "Are institutional and regulatory arrangements the same in every country?",
      "options": [
        "Yes, always identical",
        "Only in Europe",
        "Only for credit unions",
        "No, they vary by country"
      ],
      "correct": 3,
      "explanation": "Varies."
    },
    {
      "section": "Financial intermediaries and regulation",
      "question": "Which countries does this course use for examples?",
      "options": [
        "Only the UK",
        "Jamaica and the US",
        "Only Japan",
        "No countries"
      ],
      "correct": 1,
      "explanation": "Scope."
    },
    {
      "section": "Financial intermediaries and regulation",
      "question": "What risk does a bank manage as an intermediary between savers and borrowers?",
      "options": ["That borrowers may not repay as savers withdraw", "Printing too much currency for the economy", "Choosing the wrong designs for its debit cards", "Changing the national laws on interest rates"],
      "correct": 0,
      "explanation": "Intermediation risk."
    },
    {
      "section": "The financial ecosystem",
      "question": "In the ecosystem diagram, what does the central bank connect to?",
      "options": ["Commercial banks and payment systems", "Only the fintechs in the country", "Only individual retail customers", "Nothing — it stands completely alone"],
      "correct": 0,
      "explanation": "Diagram."
    },
    {
      "section": "The financial ecosystem",
      "question": "Who do fintechs, banks and other institutions ultimately serve?",
      "options": [
        "Only the central bank",
        "Only regulators",
        "Individuals and businesses",
        "Only each other"
      ],
      "correct": 2,
      "explanation": "Diagram."
    },
    {
      "section": "The financial ecosystem",
      "question": "Which participant connects banks with other financial institutions in the diagram?",
      "options": [
        "Individuals",
        "Payment infrastructure",
        "Fintechs only",
        "The central bank only"
      ],
      "correct": 1,
      "explanation": "Diagram."
    },
    {
      "section": "The financial ecosystem",
      "question": "What question should you ask about any product against the ecosystem?",
      "options": ["Which parties does it touch, and what do they need?", "What colour scheme does the product use on screens?", "How many developers worked on the product so far?", "Is it written in Java or in another language?"],
      "correct": 0,
      "explanation": "Design question."
    },
    {
      "section": "The financial ecosystem",
      "question": "Do commercial banks connect directly to fintech companies in the diagram?",
      "options": [
        "No, never",
        "Yes, in both directions",
        "Only through individuals",
        "Only through the central bank"
      ],
      "correct": 1,
      "explanation": "B <--> F."
    },
    {
      "section": "Practical: map a country's financial ecosystem",
      "question": "Which participants belong on a country's ecosystem map?",
      "options": ["Central bank, banks, payment systems, fintechs, customers", "Only the biggest commercial bank in the country", "Only the fintechs that offer payment apps to people", "Only the customers who use the financial products"],
      "correct": 0,
      "explanation": "Practical."
    },
    {
      "section": "Practical: map a country's financial ecosystem",
      "question": "What should you write for each participant on the map?",
      "options": ["Its current share price", "Its logo and brand colours", "The name of its CEO", "One line on its responsibility"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Practical: map a country's financial ecosystem",
      "question": "For a 'send money to a friend' app, what should you mark on the map?",
      "options": ["Which banks have the best logos", "Nothing — the map is for reference", "Only the central bank's role", "Which participants the app needs"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "Types of banks",
      "question": "A customer opens a current account and gets a debit card. Which type of bank is this most likely?",
      "options": ["The country's central bank", "An investment bank", "A commercial bank's retail arm", "A payment clearing house"],
      "correct": 2,
      "explanation": "Retail commercial."
    },
    {
      "section": "Types of banks",
      "question": "A company issues new shares with help from a bank. Which kind of bank?",
      "options": [
        "Central bank",
        "Investment bank",
        "Credit union",
        "Retail bank"
      ],
      "correct": 1,
      "explanation": "Capital raising."
    },
    {
      "section": "Other financial institutions",
      "question": "A savings group where members own the institution and borrow from it is what?",
      "options": [
        "A neobank",
        "An investment bank",
        "A credit union",
        "A central bank"
      ],
      "correct": 2,
      "explanation": "Member-owned."
    },
    {
      "section": "Financial intermediaries and regulation",
      "question": "Banks take deposits and lend them out. What is this role called?",
      "options": ["Monetary policy setting", "Payment clearing", "Financial intermediation", "Asset tokenization"],
      "correct": 2,
      "explanation": "Intermediation."
    },
    {
      "section": "Money and its functions",
      "question": "What do modern financial services add on top of money's basic jobs?",
      "options": ["New functions of money itself", "Barter systems between customers", "Gold coins as a store of value", "Digital channels, cards and instant pay"],
      "correct": 3,
      "explanation": "Modern services."
    },
    {
      "section": "The financial ecosystem",
      "question": "In the diagram, what do 'other financial institutions' connect to?",
      "options": ["Only the central bank, nothing else", "Nothing at all in the diagram", "Payment systems, people and businesses", "Only the fintechs that partner with them"],
      "correct": 2,
      "explanation": "Diagram."
    },
    {
      "section": "Types of banks",
      "question": "Which bank would a commercial bank use to settle payments with other banks, via reserves?",
      "options": [
        "The central bank",
        "A credit union",
        "A neobank",
        "An investment bank"
      ],
      "correct": 0,
      "explanation": "Settlement."
    },
    {
      "section": "Other financial institutions",
      "question": "Which statement about fintechs is true?",
      "options": ["They always hold full banking licences", "Many build on top of banks and payment rails", "They never use banks for anything", "They set the country's monetary policy"],
      "correct": 1,
      "explanation": "Fintech model."
    },
    {
      "section": "Why should you know this?",
      "question": "Why can a lack of ecosystem knowledge cause bugs?",
      "options": ["Ecosystems don't affect how software behaves", "It only affects the design of the product", "Software can break the rules of parties it relies on", "It never causes bugs in practice"],
      "correct": 2,
      "explanation": "Rules."
    },
    {
      "section": "Money and its functions",
      "question": "A shop lists all its prices in JMD. Which function of money does this show?",
      "options": [
        "Unit of account",
        "Store of value",
        "Medium of exchange",
        "Intermediation"
      ],
      "correct": 0,
      "explanation": "Pricing."
    },
    {
      "section": "Money and its functions",
      "question": "You save money for next year's school fees. Which function?",
      "options": [
        "Unit of account",
        "Medium of exchange",
        "Settlement",
        "Store of value"
      ],
      "correct": 3,
      "explanation": "Saving."
    },
    {
      "section": "Types of banks",
      "question": "Which institution is the country's monetary authority?",
      "options": [
        "The biggest commercial bank",
        "A fintech",
        "The central bank",
        "A credit union"
      ],
      "correct": 2,
      "explanation": "Monetary authority."
    },
    {
      "section": "Financial intermediaries and regulation",
      "question": "Which regulatory topic is about preventing money laundering?",
      "options": ["Capital requirements", "Financial crime prevention", "Interest rate rules", "Branding rules"],
      "correct": 1,
      "explanation": "Financial crime."
    },
    {
      "section": "Other financial institutions",
      "question": "Who typically holds deposits for a neobank's customers?",
      "options": [
        "The neobank's developers",
        "The card network",
        "Its licensed partner bank",
        "Nobody"
      ],
      "correct": 2,
      "explanation": "Partner bank."
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"The team writes this product brief. Based on the lesson, which institution should hold the customers' money?","options":["The fintech app itself, as the wallet's owner","First Island Bank, the licensed partner bank","The central bank, as the monetary authority","The payment network that moves the funds"],"correct":1,"explanation":"A fintech without a banking licence builds on top of a licensed bank, and that bank holds the deposits — exactly the \"which institution holds the money\" question from the lesson's first use case.","code":"Feature: \"Send to a friend\" bank transfers\nTeam note: we plan to keep customer funds in our own app wallet\nOpen question: which institution actually holds the money?\nOur status: fintech, no banking licence\nPartner: First Island Bank (licensed commercial bank)"},
    {"section":"Why should you know this?","question":"A product manager asks the team this question. Which developer's answer matches the lesson?","options":["Dev A","Dev B","Dev C","Dev D"],"correct":1,"explanation":"Neobanks are app-first providers that often partner with a licensed bank, which holds the deposits. They aren't commercial banks by default, aren't central banks, and do have customers.","code":"PM:    Can our neobank app do everything a commercial bank does?\nDev A: Yes. A neobank is simply a commercial bank with an app.\nDev B: Not by itself. It often partners with a licensed bank for deposits.\nDev C: No. A neobank is a kind of central bank, so it can't lend.\nDev D: No. A neobank isn't allowed to have customers of its own."},
    {"section":"Why should you know this?","question":"According to the lesson, what goes wrong if you build fintech software without knowing who does what in the financial system?","options":["Your interest calculations come out rounded the wrong way","Your payments settle with the bank but are never cleared","You build software that breaks rules it must respect","Your app can only be installed by one bank's customers"],"correct":2,"explanation":"The lesson's opening point: fintech features sit inside a system of banks, regulators and payment networks, and ignoring who does what produces software that breaks the rules it must respect."},
    {"section":"Why should you know this?","question":"A reviewer reads this ticket. Based on the lesson, what should the reviewer ask first?","options":["Which institution actually holds the customer's money?","How quickly can the database write the new balance?","Which programming language will the feature use?","How many transfers per day does the app expect?"],"correct":0,"explanation":"Use case 1 in the lesson: before adding bank transfers you need to know which institution actually holds the customer's money — a database row in the app isn't the money itself.","code":"Ticket FIN-12\nTitle: Add bank transfers to the wallet app\nAcceptance: user can send money to any bank account\nDev note: \"we'll just reduce the balance in our own database\"\nReviewer: ?"},
    {"section":"Money and its functions","question":"On this receipt, the shop takes the customer's JMD 1,000 note in return for the goods. Which function of money does that handover show?","options":["Unit of account","Store of value","Medium of exchange","Financial intermediation"],"correct":2,"explanation":"Accepting money in return for goods and services is money as a medium of exchange. Pricing the bread and milk in JMD would be unit of account.","code":"Shop receipt — Kingston, 12 March\nBread ........ JMD 350\nMilk ......... JMD 420\nTotal ........ JMD 770\nPaid in cash:  JMD 1,000\nChange given:  JMD 230"},
    {"section":"Money and its functions","question":"Which numbered note shows money working as a medium of exchange?","options":["Note 1","Note 2","Note 3","Note 4"],"correct":0,"explanation":"Note 1 is accepting money in return for goods — medium of exchange. Notes 2 and 4 measure debts and prices (unit of account); note 3 keeps value for later (store of value).","code":"Farmer's notes\n1. Sold 40 lb of yams to a hotel and accepted cash for them\n2. Wrote down the debt to my seed supplier as $5,000\n3. Kept $600 in a jar to spend next planting season\n4. Priced next week's yams at $3 per lb"},
    {"section":"Money and its functions","question":"Which two notes both show money working as a unit of account?","options":["Notes 1 and 3","Notes 1 and 4","Notes 2 and 4","Notes 3 and 4"],"correct":2,"explanation":"Unit of account means prices, debts and balances are measured in money: the $5,000 debt (note 2) and the $3 per lb price (note 4).","code":"Farmer's notes\n1. Sold 40 lb of yams to a hotel and accepted cash for them\n2. Wrote down the debt to my seed supplier as $5,000\n3. Kept $600 in a jar to spend next planting season\n4. Priced next week's yams at $3 per lb"},
    {"section":"Money and its functions","question":"The user below keeps $3,000 aside until December. Which function of money does that savings goal rely on?","options":["Unit of account","Store of value","Medium of exchange","Financial intermediation"],"correct":1,"explanation":"Holding value over time so it can be spent later is money as a store of value. The goal only works if the money still holds value in December.","code":"Wallet app — Home screen\nBalance:              $1,250.00\nPending payment:        -$40.00\nSavings goal (Dec):   $3,000.00\nLast top-up:            $500.00"},
    {"section":"Money and its functions","question":"Which statement about money and modern financial services is false?","options":["Money is used to measure prices, debts and balances","Money holds value over time so it can be spent later","People accept money in return for goods and services","Instant payments gave money a new, fourth function"],"correct":3,"explanation":"Modern services add digital channels, cards and instant payments on top of the same three jobs money does — they don't add a new function of money."},
    {"section":"Types of banks","question":"Using the lesson's definitions, which institution in this table is the investment bank?","options":["Alpha","Beta","Gamma","Delta"],"correct":2,"explanation":"An investment bank helps companies and governments raise capital, advises on deals and trades securities — that's Gamma. Alpha is the central bank and Beta a commercial bank.","code":"Institution   Main activity\nAlpha         Issues the currency and sets monetary policy\nBeta          Takes deposits, makes loans, provides payment services\nGamma         Helps companies raise capital and trades securities\nDelta         Member-owned co-op that lends to its members"},
    {"section":"Types of banks","question":"Where would Beta most likely hold its reserves?","options":["With Alpha","With Gamma","With Delta","With its own customers"],"correct":0,"explanation":"Beta is a commercial bank and Alpha is the central bank, which holds reserves for commercial banks.","code":"Institution   Main activity\nAlpha         Issues the currency and sets monetary policy\nBeta          Takes deposits, makes loans, provides payment services\nGamma         Helps companies raise capital and trades securities\nDelta         Member-owned co-op that lends to its members"},
    {"section":"Types of banks","question":"Which institution belongs under the lesson's \"other financial institutions\" rather than its types of banks?","options":["Alpha","Beta","Gamma","Delta"],"correct":3,"explanation":"A member-owned cooperative that takes deposits and lends to its members is a credit union, which the lesson lists among other financial institutions, not among the types of banks.","code":"Institution   Main activity\nAlpha         Issues the currency and sets monetary policy\nBeta          Takes deposits, makes loans, provides payment services\nGamma         Helps companies raise capital and trades securities\nDelta         Member-owned co-op that lends to its members"},
    {"section":"Types of banks","question":"First Island Bank sorts its incoming requests. Which requests should go to corporate banking?","options":["#101 and #104","#102 and #104","#102 and #103","#101, #103 and #105"],"correct":1,"explanation":"Corporate banking serves businesses with financing and cash management (#102, #104). The requests from individuals (#101, #103, #105) belong to retail banking.","code":"Request log — First Island Bank\n#101  Ms Brown wants a personal loan for a car\n#102  Kingston Hardware Ltd needs cash management for its 4 stores\n#103  Mr Lee wants a debit card for his current account\n#104  Blue Bay Hotels Ltd needs financing for a new wing\n#105  Ms Grant wants to open a savings account"},
    {"section":"Types of banks","question":"Two commercial banks must settle payments between them. Which statement best describes the central bank's part, per the lesson?","options":["It lends directly to the customer who is making the payment","It holds reserves for banks and usually oversees payment systems","It approves each customer payment one at a time before it moves","It issues the debit card that the paying customer happened to use"],"correct":1,"explanation":"The central bank holds reserves for commercial banks and usually oversees payment systems. It doesn't deal with each customer or issue their cards."},
    {"section":"Types of banks","question":"Which statement about the types of banks is false?","options":["A central bank sets the country's monetary policy","An investment bank trades securities and advises on deals","A commercial bank provides payment services to customers","Retail banking serves businesses with cash management"],"correct":3,"explanation":"Retail banking serves individuals with accounts, cards and personal loans. Financing and cash management for businesses is corporate banking."},
    {"section":"Types of banks","question":"Which of these lines would be out of place in a central bank's annual report?","options":["Line A","Line C","Line D","Line E"],"correct":2,"explanation":"The central bank issues currency, sets monetary policy, holds reserves for commercial banks and usually oversees payment systems. Lending to households is what commercial banks do.","code":"Central bank annual report — contents\nA. Currency issued during the year\nB. Monetary policy decisions\nC. Reserves held for commercial banks\nD. Personal loans approved for households\nE. Oversight of the payment systems"},
    {"section":"Types of banks","question":"Which pair does the lesson describe as parts of a bank rather than separate kinds of bank?","options":["Retail banking and corporate banking","A central bank and an investment bank","A commercial bank and a central bank","An investment bank and a commercial bank"],"correct":0,"explanation":"The lesson defines retail banking as \"the part of a bank serving individuals\" and corporate banking as \"the part serving businesses\" — divisions within a bank."},
    {"section":"Types of banks","question":"A government wants help raising capital for a new road programme. Which institution does the lesson say does this?","options":["A commercial bank's retail arm","The country's central bank","An investment bank","A credit union"],"correct":2,"explanation":"An investment bank helps companies and governments raise capital, advises on deals and trades securities."},
    {"section":"Other financial institutions","question":"Using the lesson's definitions, which company in this table is a digital bank?","options":["Kite","Nimbus","Remit","CoopOne"],"correct":0,"explanation":"A digital bank is a licensed bank that operates mainly through apps and online channels — Kite. Nimbus has no licence of its own and relies on a partner bank.","code":"Company   Licence                How customers use it\nKite      Full banking licence   App and online only, no branches\nNimbus    No banking licence     App; deposits held by Harbour Bank\nRemit     No banking licence     Sends money abroad for a fee\nCoopOne   Member-owned co-op     Members save and borrow"},
    {"section":"Other financial institutions","question":"Which description of Nimbus matches the lesson's definitions?","options":["A digital bank holding its own licence","A credit union owned by its members","A neobank that partners with a licensed bank","A central bank's app for retail customers"],"correct":2,"explanation":"Neobanks are app-first providers that often partner with a licensed bank, which holds the deposits — Harbour Bank holds Nimbus's deposits.","code":"Company   Licence                How customers use it\nKite      Full banking licence   App and online only, no branches\nNimbus    No banking licence     App; deposits held by Harbour Bank\nRemit     No banking licence     Sends money abroad for a fee\nCoopOne   Member-owned co-op     Members save and borrow"},
    {"section":"Other financial institutions","question":"Which statement about LendFast is supported by the lesson?","options":["It's a digital bank, because it works only through an app","It's a credit union, because it lends money to people","It's a commercial bank, because it makes loans to customers","It's a fintech building on a bank and payment infrastructure"],"correct":3,"explanation":"Fintechs are technology companies building financial products, often on top of banks and payment infrastructure. Without a banking licence it can't be a digital or commercial bank.","code":"LendFast — product stack\n- Mobile app built in-house\n- Loan decisions made by its own scoring model\n- Customer accounts held at Harbour Bank\n- Card payments sent over the card network\n- Licence: consumer lender only, no banking licence"},
    {"section":"Other financial institutions","question":"A startup wants to take deposits in its own name, with no partner bank. Based on the lesson, what does it need to be?","options":["A neobank that partners with another bank","A licensed bank, such as a digital bank","A fintech building on payment infrastructure","A non-bank lender without a banking licence"],"correct":1,"explanation":"Holding deposits is what licensed banks do. Neobanks and many fintechs rely on a licensed partner bank to hold the deposits, and non-bank institutions don't hold a full banking licence."},
    {"section":"Other financial institutions","question":"Which statement about other financial institutions is false?","options":["Credit unions are owned by their members","Neobanks often partner with a licensed bank","Digital banks are licensed and work mainly online","Non-bank institutions hold a full banking licence"],"correct":3,"explanation":"Non-bank financial institutions offer some financial services but don't hold a full banking licence — that's what makes them non-banks."},
    {"section":"Financial intermediaries and regulation","question":"Harbour Bank's month is summarised below. What role is the bank playing here, in the lesson's terms?","options":["A monetary authority setting the country's policy","A financial intermediary between savers and borrowers","A payment network that routes transfers between banks","An investment bank raising capital for companies"],"correct":1,"explanation":"A financial intermediary sits between people who have money (savers) and people who need it (borrowers). Taking deposits and lending them out is the classic example.","code":"Harbour Bank — one month\nSavers deposit:            $2,000,000\nBank lends to borrowers:   $1,500,000\nBorrowers repay:              $90,000\nSavers withdraw:             $300,000"},
    {"section":"Financial intermediaries and regulation","question":"Item 4 on this regulator's checklist falls under which rule area named in the lesson?","options":["Capital","Liquidity","Customer protection","Financial crime prevention"],"correct":3,"explanation":"Spotting and stopping suspicious transfers is financial crime prevention. Items 1–3 cover capital, liquidity and customer protection.","code":"Regulator review — Harbour Bank\n1. Does it hold enough capital?\n2. Can it meet withdrawals (liquidity)?\n3. Are customers treated fairly?\n4. Are suspicious transfers spotted and stopped?\n5. ?"},
    {"section":"Financial intermediaries and regulation","question":"Which rule area from the lesson's list is still missing from this checklist, so it belongs in item 5?","options":["Reporting","Capital","Customer protection","Liquidity"],"correct":0,"explanation":"The lesson lists capital, liquidity, customer protection, financial crime prevention and reporting. Items 1–4 cover the first four, so reporting is missing.","code":"Regulator review — Harbour Bank\n1. Does it hold enough capital?\n2. Can it meet withdrawals (liquidity)?\n3. Are customers treated fairly?\n4. Are suspicious transfers spotted and stopped?\n5. ?"},
    {"section":"Financial intermediaries and regulation","question":"A fintech that holds customer balances argues it shouldn't be regulated because it \"only writes software\". What is the lesson's counterpoint?","options":["Only institutions with branches fall under regulation","Regulation only covers the interest rates that banks set","Holding other people's money is why firms are regulated","Software firms are regulated by the card networks instead"],"correct":2,"explanation":"The lesson says financial institutions are regulated because they hold other people's money — not because of branches or the kind of company they are."},
    {"section":"Financial intermediaries and regulation","question":"A team plans to launch in Jamaica and the US. Which line in the plan contradicts the lesson?","options":["Launching the app in two countries","Assuming both share regulators and rules","Building one compliance module at all","Going live in both on the same day"],"correct":1,"explanation":"The lesson says institutional arrangements and regulators vary by country. The plan's flaw is assuming they're the same.","code":"Launch plan\n- Launch the app in Jamaica and the US\n- Assume both countries use the same regulators\n- Assume both countries have identical reporting rules\n- Build the compliance module once from those assumptions\n- Go live in both countries on the same day"},
    {"section":"Financial intermediaries and regulation","question":"According to the lesson, what does a bank do in the middle as a financial intermediary?","options":["Takes deposits, lends them out and manages the risk","Issues currency and sets the country's interest policy","Routes card payments between the networks and banks","Audits other banks' controls on behalf of regulators"],"correct":0,"explanation":"Banks are the classic intermediary: they take deposits and lend them out, managing the risk in between."},
    {"section":"Financial intermediaries and regulation","question":"Savers can ask for their money back while borrowers repay it over time. In the lesson's model, who manages the risk in between?","options":["The central bank, on each saver's behalf","The savers, by choosing who borrows","The bank acting as the intermediary","The borrowers, by repaying early"],"correct":2,"explanation":"The intermediary (the bank) takes deposits, lends them out and manages the risk in between."},
    {"section":"The financial ecosystem","question":"These links come from the lesson's ecosystem diagram. A fintech needs to reach the payment infrastructure. Through whom does it connect?","options":["Through a commercial bank","Directly, on its own link","Through individual customers","Through other institutions"],"correct":0,"explanation":"In the diagram fintechs connect to commercial banks, and commercial banks connect to the payment infrastructure. Fintechs have no direct link of their own.","code":"Central bank        -> commercial banks, payment infrastructure\nCommercial banks    -> payment infrastructure, fintechs, customers\nPayment infra       -> other financial institutions\nFintechs            -> individuals and businesses\nOther institutions  -> individuals and businesses"},
    {"section":"The financial ecosystem","question":"In these diagram links, which participant has no direct link to the payment infrastructure?","options":["The central bank","Commercial banks","Other institutions","Fintechs"],"correct":3,"explanation":"The central bank oversees it, commercial banks connect to it and it connects to other institutions. Fintechs reach it only through banks.","code":"Central bank        -> commercial banks, payment infrastructure\nCommercial banks    -> payment infrastructure, fintechs, customers\nPayment infra       -> other financial institutions\nFintechs            -> individuals and businesses\nOther institutions  -> individuals and businesses"},
    {"section":"The financial ecosystem","question":"Which set of participants must SplitPay design for, based on the brief?","options":["Only the users who install the SplitPay app","Users, the central bank and investment banks","Users, their banks and the payment infrastructure","Only the banks, since SplitPay holds no money"],"correct":2,"explanation":"The product touches its users, the banks holding their accounts and the payment infrastructure moving funds between banks — the \"which participants does my product touch\" question.","code":"Product: SplitPay\n- Users link their existing bank accounts\n- A tap sends money from one user's bank to a friend's bank\n- Funds move between the banks over the payment system\n- SplitPay never holds the money itself"},
    {"section":"The financial ecosystem","question":"Which statement about the lesson's ecosystem diagram is false?","options":["The central bank oversees commercial banks","Commercial banks connect to fintech companies","Payment infrastructure links to other institutions","Fintechs oversee the payment infrastructure"],"correct":3,"explanation":"The central bank oversees commercial banks and payment infrastructure. Fintechs connect to banks and serve individuals and businesses."},
    {"section":"The financial ecosystem","question":"What belongs in the blank, according to the question the lesson says to ask when designing a product?","options":["How many customers it serves today","Which country it was founded in","What it needs from our product","When its licence was first granted"],"correct":2,"explanation":"The lesson's design question is: which participants does my product touch, and what does each one need from me?","code":"Design checklist — payroll product\n[x] Read the ecosystem diagram\n[x] List every participant the product touches\n[ ] For each participant, write down ____________\n[ ] Draw the links between the participants\n[ ] Review the list with the team"},
    {"section":"The financial ecosystem","question":"Based on the lesson's diagram, which participant oversees the payment infrastructure this app plans to join?","options":["The partner commercial bank","The central bank","An investment bank","A credit union"],"correct":1,"explanation":"In the diagram the central bank oversees commercial banks and payment infrastructure.","code":"Integration plan — instant payments app\nStep 1: Partner with a commercial bank\nStep 2: Connect through the bank to the payment infrastructure\nStep 3: Serve individuals and businesses\nOpen item: who oversees the payment infrastructure?"},
    {"section":"Practical: map a country's financial ecosystem","question":"The practical lists the participants your map must show. Which one is still missing from this draft?","options":["Payment systems","Credit unions","The central bank","Fintechs"],"correct":0,"explanation":"The practical asks for the central bank, major commercial banks, credit unions, payment systems, fintechs and customers. Payment systems are missing.","code":"Participant          Responsibility\nCentral bank         Issues currency, oversees payment systems\nHarbour Bank         Commercial bank: deposits, loans, payments\nIsland Credit Union  Members save and borrow\nPayFast app          Fintech: lets users send money to friends\nCustomers            Individuals and businesses"},
    {"section":"Practical: map a country's financial ecosystem","question":"A student marked these participants as needed for a \"send money to a friend\" app. Which change fixes the marks?","options":["Unmark the fintech app and mark the central bank only","Mark the investment bank twice and leave the rest as is","Mark the banks and payment system; unmark the investment bank","Unmark the customers, as they don't integrate with the app"],"correct":2,"explanation":"Money moves between the customers' banks over the payment system, so both must be marked. Investment banks raise capital and trade securities, which this app doesn't involve.","code":"Needed for \"send money to a friend\"?\n[x] Customers (sender and receiver)\n[x] The fintech app\n[ ] Commercial banks holding the accounts\n[ ] Payment system moving funds between banks\n[x] Investment bank"},
    {"section":"Practical: map a country's financial ecosystem","question":"Which one-line responsibility best completes the Fintechs row of this US map?","options":["Issue currency and set monetary policy","Own the credit unions that they partner with","Hold reserves for the commercial banks","Build financial products, often on banks"],"correct":3,"explanation":"Fintechs are technology companies building financial products, often on top of banks and payment infrastructure. The other options describe the central bank or nobody.","code":"US ecosystem map — draft\nCentral bank      Oversees banks and payment systems\nCommercial banks  Hold deposits, make loans, provide payments\nCredit unions     Member-owned; take deposits and lend\nPayment systems   Move money between institutions\nFintechs          ?\nCustomers         Individuals and businesses"},
    {"section":"Practical: map a country's financial ecosystem","question":"Why does the practical finish by marking which participants a \"send money to a friend\" app would need?","options":["To rank the participants by how profitable they are","To see which parties the product must work with","To choose which bank has the nicest mobile app","To list the regulators the product can ignore"],"correct":1,"explanation":"Marking the participants the app needs shows who the product must integrate with — the same \"which participants does my product touch\" question from the ecosystem section."},
  ] as SeedQuestion[]).map(retireAt([1,2,22,24,26,27,30,32,35,36,39,43,45,48,50])),
};
