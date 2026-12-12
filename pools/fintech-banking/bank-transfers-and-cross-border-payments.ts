import type { TopicPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "bank-transfers-and-cross-border-payments",
  "idPrefix": "fin.xborder",
  "questions": [
    {
      "section": "Why should you know this?",
      "question": "Why do fintechs often compete in cross-border payments?",
      "options": ["They're always instant and free for every customer", "Banks are legally barred from offering them", "International payments are often slow, costly and opaque", "No one really uses cross-border payments any more"],
      "correct": 2,
      "explanation": "Lesson intro."
    },
    {
      "section": "Why should you know this?",
      "question": "A US recipient gets less than the Jamaican sender sent. What explains it?",
      "options": ["SWIFT kept part of the money as its fee", "FX conversion and intermediary fees", "A chargeback was raised on the transfer", "Interest was posted against the amount"],
      "correct": 1,
      "explanation": "Use case 1."
    },
    {
      "section": "Domestic transfers",
      "question": "What is an intrabank transfer?",
      "options": ["Moving money between accounts at one bank", "Moving money between two countries", "A card payment made at a shop", "A cash withdrawal from an ATM"],
      "correct": 0,
      "explanation": "Intrabank."
    },
    {
      "section": "Domestic transfers",
      "question": "What is an interbank transfer?",
      "options": ["Moving money within one bank's accounts", "Moving money between banks on a domestic rail", "A balance inquiry made at another bank", "A PIN change made at another bank's ATM"],
      "correct": 1,
      "explanation": "Interbank."
    },
    {
      "section": "Domestic transfers",
      "question": "What does EFT stand for?",
      "options": [
        "External finance team",
        "Exchange fee tariff",
        "Equity fund trust",
        "Electronic funds transfer"
      ],
      "correct": 3,
      "explanation": "EFT."
    },
    {
      "section": "Domestic transfers",
      "question": "Which domestic rails can carry interbank transfers?",
      "options": [
        "SWIFT only",
        "Card networks only",
        "Cheques only",
        "EFT systems, ACH or RTGS"
      ],
      "correct": 3,
      "explanation": "Rails."
    },
    {
      "section": "International wires and SWIFT",
      "question": "What is SWIFT?",
      "options": ["A central bank that settles international payments", "A global network carrying payment messages between banks", "A currency used for international trade", "A card network for cross-border purchases"],
      "correct": 1,
      "explanation": "SWIFT."
    },
    {
      "section": "International wires and SWIFT",
      "question": "Does SWIFT move the money itself?",
      "options": ["Yes — it settles every payment itself", "Only for payments in US dollars", "Only for small retail payments", "No — it provides messaging, not settlement"],
      "correct": 3,
      "explanation": "Messaging only."
    },
    {
      "section": "International wires and SWIFT",
      "question": "How does money actually move in an international wire?",
      "options": ["Inside the SWIFT message, which carries the funds", "By armoured cash courier between the banks", "Through the card networks' settlement systems", "Through accounts the banks hold at each other"],
      "correct": 3,
      "explanation": "Settlement."
    },
    {
      "section": "International wires and SWIFT",
      "question": "What is ISO 20022?",
      "options": ["A modern standard for richer payment messages", "A three-letter currency code standard", "A card security standard for issuers", "A tax law for international payments"],
      "correct": 0,
      "explanation": "ISO 20022."
    },
    {
      "section": "International wires and SWIFT",
      "question": "Why is ISO 20022 an improvement on older formats?",
      "options": ["It's shorter than the old formats", "It carries richer, more structured data", "It removes compliance checks from payments", "It settles payments as well as messaging"],
      "correct": 1,
      "explanation": "Richer data."
    },
    {
      "section": "Correspondent banks, Nostro and Vostro",
      "question": "When are correspondent or intermediary banks used?",
      "options": ["When the two banks have no direct relationship", "For every domestic payment between banks", "For ATM withdrawals made abroad", "Never — banks always connect directly"],
      "correct": 0,
      "explanation": "Correspondents."
    },
    {
      "section": "Correspondent banks, Nostro and Vostro",
      "question": "What is a Nostro account?",
      "options": ["'Your account with us', seen from the foreign bank", "'Our account with you': a bank's account at a foreign bank", "A customer savings account held in a foreign currency", "A card account used for overseas spending"],
      "correct": 1,
      "explanation": "Nostro."
    },
    {
      "section": "Correspondent banks, Nostro and Vostro",
      "question": "What is a Vostro account?",
      "options": ["'Our account with you', from the home bank", "A loan account opened between two banks", "'Your account with us', from the foreign side", "A suspense account for unmatched payments"],
      "correct": 2,
      "explanation": "Vostro."
    },
    {
      "section": "Correspondent banks, Nostro and Vostro",
      "question": "A Jamaican bank holds USD at a US bank. From the Jamaican bank's view, what is this account?",
      "options": [
        "Its Nostro account",
        "Its Vostro account",
        "A customer deposit",
        "A suspense account"
      ],
      "correct": 0,
      "explanation": "Nostro."
    },
    {
      "section": "Correspondent banks, Nostro and Vostro",
      "question": "From the US bank's view, the same account is what?",
      "options": [
        "A Vostro account",
        "A Nostro account",
        "Equity",
        "A loan"
      ],
      "correct": 0,
      "explanation": "Vostro."
    },
    {
      "section": "Correspondent banks, Nostro and Vostro",
      "question": "In which currency is a Nostro account usually held?",
      "options": [
        "Always the home currency",
        "Gold",
        "Any random currency",
        "The foreign country's currency"
      ],
      "correct": 3,
      "explanation": "Currency."
    },
    {
      "section": "FX, spreads and fees",
      "question": "What does foreign exchange do in a cross-border payment?",
      "options": ["Adds interest to the amount while in transit", "Blocks the payment until rates improve", "Converts the sender's currency into the recipient's", "Creates a chargeback on the sender's card"],
      "correct": 2,
      "explanation": "FX."
    },
    {
      "section": "FX, spreads and fees",
      "question": "What is the exchange spread?",
      "options": ["A type of loan offered on currency balances", "A card fee charged on foreign purchases", "A settlement cycle for currency trades", "The gap between a bank's buy and sell rates"],
      "correct": 3,
      "explanation": "Spread."
    },
    {
      "section": "FX, spreads and fees",
      "question": "Who might charge fees on a cross-border payment?",
      "options": ["The sending, intermediary and receiving banks", "Only the sender's own bank, at the start", "Only SWIFT, as a per-message network fee", "No one, for standard bank transfers"],
      "correct": 0,
      "explanation": "Fees."
    },
    {
      "section": "FX, spreads and fees",
      "question": "Why can the amount received be less than expected?",
      "options": ["SWIFT always keeps a percentage", "FX spreads and fees along the chain", "Interest is deducted in transit", "Chargebacks reduce the amount"],
      "correct": 1,
      "explanation": "Shortfall."
    },
    {
      "section": "FX, spreads and fees",
      "question": "Is the exchange spread a source of bank income?",
      "options": [
        "Yes",
        "No",
        "Only for central banks",
        "Only for cards"
      ],
      "correct": 0,
      "explanation": "Income."
    },
    {
      "section": "Compliance, tracking and investigations",
      "question": "What are cross-border payments checked against before they're sent?",
      "options": ["Credit scores only, for both parties", "Weather forecasts for the destination", "Nothing — they're sent straight away", "Sanctions lists, plus financial crime screening"],
      "correct": 3,
      "explanation": "Screening."
    },
    {
      "section": "Compliance, tracking and investigations",
      "question": "A payment is held for sanctions screening. Why?",
      "options": ["To check it isn't to or from a sanctioned party", "To earn interest while the payment is held", "To convert the currency at a better rate", "To apply card interchange fees to the payment"],
      "correct": 0,
      "explanation": "Use case 2."
    },
    {
      "section": "Compliance, tracking and investigations",
      "question": "Can cross-border payments be tracked through the chain of banks?",
      "options": [
        "No, never",
        "Only by email",
        "Yes",
        "Only for card payments"
      ],
      "correct": 2,
      "explanation": "Tracking."
    },
    {
      "section": "Compliance, tracking and investigations",
      "question": "A payment arrives short or goes missing. What do banks open?",
      "options": [
        "A new account",
        "A chargeback",
        "A fixed deposit",
        "An investigation"
      ],
      "correct": 3,
      "explanation": "Investigation."
    },
    {
      "section": "Example: an international transfer",
      "question": "Who does the sender instruct first?",
      "options": [
        "The beneficiary bank",
        "SWIFT directly",
        "The originating bank",
        "The correspondent bank"
      ],
      "correct": 2,
      "explanation": "Example."
    },
    {
      "section": "Example: an international transfer",
      "question": "Which bank credits the recipient?",
      "options": [
        "The originating bank",
        "SWIFT",
        "The central bank",
        "The beneficiary bank"
      ],
      "correct": 3,
      "explanation": "Example."
    },
    {
      "section": "Example: an international transfer",
      "question": "Through what does the originating bank send the payment message?",
      "options": ["A card network's switch", "A cash courier service", "A financial messaging network", "An ATM network"],
      "correct": 2,
      "explanation": "Example."
    },
    {
      "section": "Example: an international transfer",
      "question": "Who performs validation and compliance checks in the example?",
      "options": [
        "Only SWIFT",
        "Only the sender",
        "Each relevant bank",
        "No one"
      ],
      "correct": 2,
      "explanation": "Example."
    },
    {
      "section": "Example: an international transfer",
      "question": "When are correspondent banks used in the example?",
      "options": [
        "Always for every payment",
        "Never",
        "Where required for settlement",
        "Only for messaging"
      ],
      "correct": 2,
      "explanation": "Example."
    },
    {
      "section": "Practical: Jamaica to the US",
      "question": "In the Jamaica-to-US practical, which currency conversion happens?",
      "options": [
        "USD to EUR",
        "GBP to JMD",
        "JMD to USD",
        "No conversion"
      ],
      "correct": 2,
      "explanation": "Practical."
    },
    {
      "section": "Practical: Jamaica to the US",
      "question": "Which elements should your trace show?",
      "options": ["Only the sender's name and address", "Only the amount that was sent", "Only the app screen the customer saw", "Intermediaries, FX, fees, compliance, timings"],
      "correct": 3,
      "explanation": "Practical."
    },
    {
      "section": "International wires and SWIFT",
      "question": "Which standard does the lesson describe as modern, structured and data-rich?",
      "options": [
        "ISO 8583",
        "ISO 20022",
        "EMV",
        "PCI DSS"
      ],
      "correct": 1,
      "explanation": "ISO 20022."
    },
    {
      "section": "Correspondent banks, Nostro and Vostro",
      "question": "What does 'Nostro' mean in plain terms?",
      "options": [
        "Yours",
        "Ours",
        "Theirs",
        "Nobody's"
      ],
      "correct": 1,
      "explanation": "Latin."
    },
    {
      "section": "FX, spreads and fees",
      "question": "A bank buys USD at 155 JMD and sells at 158 JMD. What is the spread?",
      "options": [
        "158 JMD",
        "155 JMD",
        "3 JMD per USD",
        "313 JMD"
      ],
      "correct": 2,
      "explanation": "158 − 155."
    },
    {
      "section": "Domestic transfers",
      "question": "Two accounts at different banks in the same country. Is it domestic or cross-border?",
      "options": [
        "Domestic",
        "Cross-border",
        "On-us",
        "Non-monetary"
      ],
      "correct": 0,
      "explanation": "Domestic."
    },
    {
      "section": "Compliance, tracking and investigations",
      "question": "Why do sanctions checks slow some international payments?",
      "options": ["SWIFT messages are slow to deliver", "Potential matches need review before release", "FX conversion always takes several days", "Interest must be posted before release"],
      "correct": 1,
      "explanation": "Review."
    },
    {
      "section": "International wires and SWIFT",
      "question": "Which network carries the instructions but leaves settlement to correspondent accounts?",
      "options": [
        "RTGS",
        "ACH",
        "SWIFT",
        "Card network"
      ],
      "correct": 2,
      "explanation": "Messaging."
    },
    {
      "section": "Correspondent banks, Nostro and Vostro",
      "question": "Why might a small bank use a larger correspondent bank for USD payments?",
      "options": ["It has no direct access to the US payment system", "Correspondents are cheaper for cash handling", "It's required for running ATMs in the US", "To avoid compliance checks on the payment"],
      "correct": 0,
      "explanation": "Access."
    },
    {
      "section": "Example: an international transfer",
      "question": "Each extra bank in the chain can add what?",
      "options": [
        "Time, fees and compliance checks",
        "Interest income for the sender",
        "Nothing",
        "Free FX"
      ],
      "correct": 0,
      "explanation": "Chain effects."
    },
    {
      "section": "Example: an international transfer",
      "question": "In the example, how does settlement reach the beneficiary bank?",
      "options": ["Through the relevant accounts, via correspondents where needed", "Inside the SWIFT message, which carries the funds", "By cash courier between the two banks involved", "Through the card network that the bank uses"],
      "correct": 0,
      "explanation": "Settlement path."
    },
    {
      "section": "Why should you know this?",
      "question": "Why should integrators know SWIFT doesn't move money?",
      "options": ["Settlement is separate: sent isn't settled", "SWIFT is itself a bank that holds customer funds", "It doesn't matter for building integrations", "SWIFT settles every payment in cash later"],
      "correct": 0,
      "explanation": "Use case 3."
    },
    {
      "section": "FX, spreads and fees",
      "question": "A fintech advertises 'no fees' but uses a wide spread. Is the transfer free?",
      "options": ["No, the spread is a hidden cost", "Yes, it's completely free", "Only for payments in USD", "Only for large amounts"],
      "correct": 0,
      "explanation": "Hidden cost."
    },
    {
      "section": "Domestic transfers",
      "question": "Is an interbank transfer within Jamaica on-us or off-us?",
      "options": [
        "On-us",
        "Off-us",
        "Neither",
        "Cross-border"
      ],
      "correct": 1,
      "explanation": "Different banks."
    },
    {
      "section": "Compliance, tracking and investigations",
      "question": "What is screened alongside sanctions for cross-border payments?",
      "options": [
        "Customer hobbies",
        "Financial crime indicators",
        "Branch opening hours",
        "Interest rates"
      ],
      "correct": 1,
      "explanation": "Screening."
    },
    {
      "section": "Practical: Jamaica to the US",
      "question": "Where in the chain could fees be deducted?",
      "options": ["At the sending, intermediary and receiving banks", "Only at SWIFT, as a network fee per message", "Nowhere — fees on transfers are banned", "Only at the central bank that settles it"],
      "correct": 0,
      "explanation": "Fees."
    },
    {
      "section": "Correspondent banks, Nostro and Vostro",
      "question": "An intermediary bank sits where in the chain?",
      "options": ["Before the sender's own bank", "After the recipient's own bank", "Inside the SWIFT network itself", "Between the two end banks"],
      "correct": 3,
      "explanation": "Position."
    },
    {
      "section": "International wires and SWIFT",
      "question": "What do banks exchange over SWIFT?",
      "options": ["Physical cash in transit", "Payment instructions (messages)", "Gold held in vaults", "Card plastics for customers"],
      "correct": 1,
      "explanation": "Messages."
    },
    {
      "section": "FX, spreads and fees",
      "question": "Which three costs can reduce what a cross-border recipient receives?",
      "options": ["Only SWIFT membership fees passed on to customers", "The FX spread plus each bank's fees in the chain", "Interest posted on the amount while it's in transit", "Card interchange charged on the transfer amount"],
      "correct": 1,
      "explanation": "Costs."
    }
  ]
};
