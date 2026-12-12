import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "introduction-to-banking-and-financial-services",
  "idPrefix": "fin.intro",
  "questions": [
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
    }
  ]
};
