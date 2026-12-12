import type { TopicPool, SeedQuestion } from "../types";

// 2026-12-12: upgraded to a 75-question pool (15-question tests). The listed positions were retired
// (kept so ids keep their positions) and 40 lesson-only questions were added, most of them code snippets.
const retireAt = (positions: number[]) => (q: SeedQuestion, i: number): SeedQuestion =>
  positions.includes(i + 1) ? { ...q, status: "retired" } : q;

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: TopicPool = {
  "kind": "topic",
  "subject": "fintech-banking",
  "topicSlug": "bank-transfers-and-cross-border-payments",
  "idPrefix": "fin.xborder",
  "questions": ([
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
    },

    // 2026-12-12: lesson-only additions for 15-question tests.
    {"section":"Why should you know this?","question":"How many USD does the recipient in the US receive?","options":["USD 975","USD 1,000","USD 985","USD 990"],"correct":0,"explanation":"160,000 / 160 = USD 1,000 after FX, then the intermediary and receiving banks take 15 + 10, leaving USD 975.","code":"Transfer receipt   Jamaica -> US\n  Sender pays             JMD 160,000\n  FX rate                 160.00 JMD per USD\n  Intermediary bank fee   USD 15\n  Receiving bank fee      USD 10\n  Sending bank fee        none"},
    {"section":"Why should you know this?","question":"What is wrong with this payment integration?","options":["ISO 20022 messages can't travel over SWIFT, so it was never sent","The status should be SETTLED only once SWIFT credits the recipient","Sending the message isn't settlement; money moves via the banks' accounts","The message must be sent again by the beneficiary bank to settle it"],"correct":2,"explanation":"SWIFT provides messaging, not settlement: it tells banks what to pay, while the money moves through accounts the banks hold with each other. Sent is not settled.","code":"11:02:05  ISO 20022 payment message sent via SWIFT   ref XB-2210\n11:02:05  status -> SETTLED\n11:02:06  customer notified: \"Funds have arrived\"\n11:02:06  no further updates expected\nIntegration rule: mark SETTLED as soon as the message is sent"},
    {"section":"Why should you know this?","question":"How does the lesson describe international payments for many customers?","options":["Fast and cheap, but often unreliable","Slow, costly and opaque","Instant, free and fully tracked","Cheap and fast, but rarely compliant"],"correct":1,"explanation":"International payments are slow, costly and opaque for many customers, which is why fintechs often compete here."},
    {"section":"Domestic transfers","question":"All of these accounts are in Jamaica. Which transfers are interbank?","options":["T2, T3 and T4, because the branches differ","T3 only, because it is the only one between two towns","All four, because every transfer needs a domestic rail","T2 and T4, because two different banks are involved"],"correct":3,"explanation":"An interbank transfer moves money between banks. T3 is between two branches of the same bank, so like T1 it is intrabank.","code":"T1  Bank A, Kingston branch    -> Bank A, Kingston branch\nT2  Bank A, Kingston branch    -> Bank B, Kingston branch\nT3  Bank C, Montego Bay branch -> Bank C, Kingston branch\nT4  Bank D, Ocho Rios branch   -> Bank A, Kingston branch\nCurrency: JMD for all four"},
    {"section":"Domestic transfers","question":"How should each of these two transfers be routed?","options":["1 by domestic rail, 2 internally at Bank A","1 internally at Bank A, 2 by SWIFT","1 internally at Bank A, 2 by a domestic rail","Both by a domestic rail such as ACH"],"correct":2,"explanation":"Transfer 1 is intrabank, between accounts at the same bank. Transfer 2 is interbank, so it goes over a domestic rail such as EFT, ACH or RTGS.","code":"Customer: savings account 1102 at Bank A\n  Transfer 1:  to current account 3301 at Bank A\n  Transfer 2:  to current account 7720 at Bank B\nBoth in JMD, both inside Jamaica\nRoute options: internal book transfer, domestic rail, SWIFT"},
    {"section":"Domestic transfers","question":"Which list holds only domestic rails that the lesson names for interbank transfers?","options":["An EFT system, ACH and RTGS","SWIFT, ACH and RTGS","An EFT system, SWIFT and card networks","Nostro, Vostro and an EFT system"],"correct":0,"explanation":"An interbank transfer moves money between banks over a domestic rail, such as an EFT (electronic funds transfer) system, ACH or RTGS."},
    {"section":"Domestic transfers","question":"Which statement about domestic transfers is false?","options":["An intrabank transfer stays within one bank","An interbank transfer moves money between banks","EFT stands for electronic funds transfer","An intrabank transfer must go over EFT, ACH or RTGS"],"correct":3,"explanation":"Domestic rails like EFT, ACH or RTGS carry interbank transfers. An intrabank transfer is between accounts at the same bank."},
    {"section":"Domestic transfers","question":"A customer pays JMD from Bank A in Kingston to Bank B in Montego Bay. How does it move?","options":["Over SWIFT, through Nostro accounts held at correspondent banks","As an interbank transfer over a domestic rail, such as EFT or ACH","Internally at Bank A, as both banks are in Jamaica","As a card payment routed between an issuer and an acquirer"],"correct":1,"explanation":"Both banks are in the same country, so this is a domestic interbank transfer over a domestic rail, not an international wire."},
    {"section":"International wires and SWIFT","question":"What does this comparison show about ISO 20022?","options":["It carries richer data in separate, structured fields","It moves the money as well as carrying the instruction","It makes each message shorter than older formats","It removes the need for banks to screen payments"],"correct":0,"explanation":"ISO 20022 is the modern standard for structured payment messages, with richer data than older formats.","code":"Older-format message\n  remittance info : \"INV4471 ACME KGN JM\"\nISO 20022 message\n  creditor name    : Acme Ltd\n  creditor town    : Kingston\n  creditor country : JM\n  invoice number   : 4471"},
    {"section":"International wires and SWIFT","question":"Which statement about SWIFT is false?","options":["SWIFT is a global network that carries payment messages","SWIFT tells banks what to pay","SWIFT settles the payment by debiting the bank's SWIFT account","Money moves through accounts that banks hold with each other"],"correct":2,"explanation":"SWIFT provides messaging, not settlement. The money moves through accounts the banks hold with each other."},
    {"section":"International wires and SWIFT","question":"At which line does money actually move between the banks?","options":["Line 1","Line 3","Line 2","Line 4"],"correct":1,"explanation":"Lines 1 and 2 are messaging. Settlement happens through accounts the banks hold with each other: line 3. Line 4 is the beneficiary bank crediting its own customer.","code":"1  10:00  Bank of Kingston sends a payment message via SWIFT\n2  10:00  Prairie Bank (US) receives the message\n3  10:20  Prairie Bank debits the account Bank of Kingston\n          holds with it (USD 5,000)\n4  10:21  Prairie Bank credits the recipient's account"},
    {"section":"International wires and SWIFT","question":"SWIFT tells the banks what to pay. What actually carries out the payment between them?","options":["The SWIFT message itself, which holds the funds","A card network's settlement run between the banks","A cash shipment arranged by the sending bank","Entries on accounts the banks hold with each other"],"correct":3,"explanation":"SWIFT provides messaging, not settlement; the money moves through accounts the banks hold with each other."},
    {"section":"Correspondent banks, Nostro and Vostro","question":"From First Miami Bank's point of view, which account is its Nostro?","options":["The USD account Bank of Kingston holds with it","Both accounts, since it is a party to both","The JMD account it holds at Bank of Kingston","Neither: only the Jamaican bank has a Nostro"],"correct":2,"explanation":"A Nostro is 'our account with you': an account a bank holds at a foreign bank. For First Miami that is its JMD account at Bank of Kingston; the USD account is its Vostro.","code":"Bank of Kingston (JM) holds:\n    a USD account at First Miami Bank (US)\nFirst Miami Bank (US) holds:\n    a JMD account at Bank of Kingston (JM)\nQuestion asked from First Miami Bank's side"},
    {"section":"Correspondent banks, Nostro and Vostro","question":"How does this payment reach Prairie Bank?","options":["Through First Miami Bank as the intermediary bank","Directly, because SWIFT settles it between the two","Through a card network, as no wire route exists","It can't be sent, as there is no direct relationship"],"correct":0,"explanation":"When the sending and receiving banks have no direct relationship, the payment goes through correspondent or intermediary banks, here First Miami Bank.","code":"Originating bank : Bank of Kingston (JM)\nBeneficiary bank : Prairie Bank (US)\nBank of Kingston holds accounts with : First Miami Bank\nPrairie Bank holds accounts with     : First Miami Bank\nDirect relationship Kingston-Prairie : none"},
    {"section":"Correspondent banks, Nostro and Vostro","question":"First Miami Bank settles a USD 20,000 payment for Bank of Kingston from this account. What do both banks' records show?","options":["Nostro USD 480,000 and Vostro USD 520,000","Nostro USD 480,000 and Vostro USD 500,000","Nostro USD 520,000 and Vostro USD 480,000","Nostro and Vostro both USD 480,000"],"correct":3,"explanation":"Nostro and Vostro are the same account seen from each side, so both records fall by 20,000 to USD 480,000.","code":"Account: USD account of Bank of Kingston at First Miami Bank\n  Bank of Kingston calls it   : Nostro   balance USD 500,000\n  First Miami Bank calls it   : Vostro   balance USD 500,000\nPayment settled from it       : USD 20,000\nNo other activity on the account today"},
    {"section":"Correspondent banks, Nostro and Vostro","question":"On First Miami Bank's books, what happens when it settles this USD 10,000 payment?","options":["Only Kingston's account falls, to 290,000; Prairie's is unchanged","Kingston's account falls to 290,000 and Prairie's rises to 910,000","Kingston's account rises to 310,000 and Prairie's falls to 890,000","Both accounts fall by 10,000, to 290,000 and 890,000"],"correct":1,"explanation":"As the intermediary, First Miami moves the money between the accounts the two banks hold with it: Bank of Kingston's balance falls by 10,000 and Prairie Bank's rises by 10,000.","code":"First Miami Bank (US) holds accounts for:\n  Bank of Kingston (JM)   balance USD 300,000\n  Prairie Bank (US)       balance USD 900,000\nInstruction: pay USD 10,000 from Bank of Kingston to Prairie Bank\nKingston and Prairie have no direct relationship"},
    {"section":"Correspondent banks, Nostro and Vostro","question":"A Jamaican bank opens a Nostro account at a US bank. In which currency is it usually held?","options":["USD, the currency of the US bank's country","JMD, the bank's home currency","Gold, as a neutral reserve asset","Whatever currency the SWIFT message uses"],"correct":0,"explanation":"A Nostro account is an account a bank holds at a foreign bank, usually in that country's currency."},
    {"section":"Correspondent banks, Nostro and Vostro","question":"Which statement about Nostro and Vostro is false?","options":["A Nostro is 'our account with you', held abroad by a bank","A Vostro is 'your account with us', from the foreign side","A Nostro and its Vostro are two accounts with separate funds","A Nostro is usually in the foreign country's currency"],"correct":2,"explanation":"A Vostro is the same account as the Nostro, seen from the foreign bank's side. There is one account, with two names."},
    {"section":"FX, spreads and fees","question":"How many JMD does a customer pay to buy USD 1,000 here?","options":["JMD 154,500","JMD 158,250","JMD 156,375","JMD 3,750"],"correct":1,"explanation":"The customer buys USD, so the bank sells at its sell rate: 1,000 x 158.25 = JMD 158,250. 154.50 is the rate the bank pays when it buys USD.","code":"Bank of Kingston FX board (JMD per 1 USD)\n  We buy USD at     154.50\n  We sell USD at    158.25\nCustomer wants: USD 1,000\nBank fee: none"},
    {"section":"FX, spreads and fees","question":"A customer buys USD 1,000 and then sells it straight back. How many JMD did the spread cost them?","options":["JMD 0","JMD 1,875","JMD 158,250","JMD 3,750"],"correct":3,"explanation":"They pay 1,000 x 158.25 = 158,250 and get back 1,000 x 154.50 = 154,500. The 3,750 difference is the spread, part of the bank's income.","code":"Bank of Kingston FX board (JMD per 1 USD)\n  We buy USD at     154.50\n  We sell USD at    158.25\nStep 1: customer buys USD 1,000\nStep 2: customer sells the USD 1,000 back"},
    {"section":"FX, spreads and fees","question":"How many USD does the recipient receive?","options":["USD 2,000","USD 1,980","USD 1,955","USD 1,965"],"correct":2,"explanation":"320,000 / 160 = USD 2,000. The sending, intermediary and receiving banks then take 20 + 15 + 10 = 45, leaving USD 1,955.","code":"Sender pays              JMD 320,000\nFX rate                  160.00 JMD per USD\nSending bank fee         USD 20 (taken after conversion)\nIntermediary bank fee    USD 15\nReceiving bank fee       USD 10"},
    {"section":"FX, spreads and fees","question":"The sender has JMD 312,000. Which provider delivers more USD?","options":["B, about USD 1,987, despite its JMD 2,000 fee","A, about USD 1,975, because it charges no fee","A, about USD 1,987, because its rate is higher","B, about USD 2,000, because its rate is lower"],"correct":0,"explanation":"A gives 312,000 / 158 = about USD 1,974.68. B gives (312,000 - 2,000) / 156 = about USD 1,987.18. The wider spread at A costs more than B's fee.","code":"Provider A   \"No fees!\"     rate 158.00 JMD per USD   fee JMD 0\nProvider B                  rate 156.00 JMD per USD   fee JMD 2,000\nFee is taken in JMD before conversion\nAmount to send: JMD 312,000\nNo other fees on either route"},
    {"section":"FX, spreads and fees","question":"The bank sells USD 10,000 to a customer. How much is the spread worth to the bank on this deal?","options":["JMD 1,540,000","JMD 1,500,000","JMD 4","JMD 40,000"],"correct":3,"explanation":"The customer pays 10,000 x 154 = 1,540,000; at the bank's buy rate the USD is worth 10,000 x 150 = 1,500,000. The 4 JMD per USD spread is JMD 40,000 of income.","code":"FX board (JMD per 1 USD)\n  We buy USD at     150.00\n  We sell USD at    154.00\nCustomer buys USD 10,000\nBank fee: none"},
    {"section":"FX, spreads and fees","question":"Which bank has the narrower spread, and by how much per USD?","options":["Bank X, narrower by 1.50 JMD","Bank Y, narrower by 1.50 JMD","Bank Y, narrower by 3.00 JMD","They are equal, at 3.00 JMD"],"correct":1,"explanation":"Bank X's spread is 158.00 - 155.00 = 3.00 and Bank Y's is 157.50 - 156.00 = 1.50, so Bank Y's is narrower by 1.50 JMD per USD.","code":"Bank X  (JMD per 1 USD)   buys at 155.00   sells at 158.00\nBank Y  (JMD per 1 USD)   buys at 156.00   sells at 157.50\nBoth quotes taken at the same time\nNeither bank charges a fee\nSpread = sell rate minus buy rate"},
    {"section":"Compliance, tracking and investigations","question":"What happens next to this payment?","options":["It isn't sent until the screening check is cleared","It is sent now and screened again at the receiving bank","It is sent with a note asking SWIFT to check it","It is refunded at once, as any match is final"],"correct":0,"explanation":"Cross-border payments are checked against sanctions lists before they're sent. A possible match holds the payment until the check is cleared.","code":"09:00  payment instruction received from customer\n09:01  sanctions screening: possible match on beneficiary name\n09:01  status: HELD\n09:02  SWIFT message: not created\n09:02  customer told: \"your payment is being checked\""},
    {"section":"Compliance, tracking and investigations","question":"The recipient says on Thursday that nothing arrived. Where should the investigation focus?","options":["At Bank of Kingston, because it sent the payment first","At SWIFT, because messages move the money itself","Between First Miami's forwarding and Prairie Bank","Nowhere yet, as payments can't be traced through banks"],"correct":2,"explanation":"Payments can be tracked through the chain of banks, and the investigation looks for where it stopped. The last confirmed step is First Miami forwarding it, with no record at Prairie Bank.","code":"Tracking ref XB-7781\n  Bank of Kingston (JM)   sent        Mon 09:10\n  First Miami Bank (US)   received    Mon 10:02\n  First Miami Bank (US)   forwarded   Mon 10:30\n  Prairie Bank (US)       no record"},
    {"section":"Compliance, tracking and investigations","question":"A payment arrives short and an investigation traces it. What explains the missing USD 40?","options":["Sanctions screening deducted USD 40 as a fee","The intermediary and receiving banks' fees","SWIFT kept USD 40 for carrying the message","The FX spread charged by Prairie Bank"],"correct":1,"explanation":"The trace shows two deductions, 25 by the intermediary bank and 15 by the receiving bank, totalling the USD 40 shortfall.","code":"Investigation XB-9902\n  Expected credit       USD 2,000\n  Actual credit         USD 1,960\n  First Miami (intermediary)  deducted USD 25\n  Prairie Bank (receiving)    deducted USD 15"},
    {"section":"Compliance, tracking and investigations","question":"When are cross-border payments checked against sanctions lists?","options":["Only after they are credited","Only if the recipient complains","Once a month, in a batch","Before they are sent"],"correct":3,"explanation":"Cross-border payments are checked against sanctions lists and screened for financial crime before they're sent."},
    {"section":"Compliance, tracking and investigations","question":"Which statement about compliance and tracking is false?","options":["Payments are screened for financial crime before they're sent","A payment can be tracked through the chain of banks","Once the SWIFT message is sent, the payment can't be tracked","Banks open an investigation when a payment arrives short"],"correct":2,"explanation":"Payments can be tracked through the chain of banks, and when one goes missing or arrives short, banks open an investigation to find where it stopped."},
    {"section":"Compliance, tracking and investigations","question":"The sanctions check is clear. Can this payment be sent now?","options":["Not yet, as the financial crime screening is still open","Yes, as a sanctions match is the only reason to hold one","Yes, as the receiving bank does the crime screening","No, as any payment to a company is held for a week"],"correct":0,"explanation":"Cross-border payments are checked against sanctions lists and screened for financial crime before they're sent, so the open financial crime alert must be resolved first.","code":"Payment XB-4410   USD 9,800 to Coral Trading Ltd\n  Sanctions list check        : no match\n  Financial crime screening   : ALERT - unusual pattern\n  Compliance status           : open\n  Release to SWIFT            : pending"},
    {"section":"Example: an international transfer","question":"In which order do these steps of an international transfer happen?","options":["b, c, d, a","d, b, c, a","b, d, a, c","b, d, c, a"],"correct":3,"explanation":"The sender instructs the originating bank (b), which sends the payment message (d); settlement happens through the banks' accounts (c); then the beneficiary bank credits the recipient (a).","code":"a. Beneficiary bank credits the recipient\nb. Sender instructs the originating bank\nc. Settlement through the banks' accounts, via correspondents\nd. Originating bank sends a payment message to the beneficiary bank\nTask: put the steps in order"},
    {"section":"Example: an international transfer","question":"What is wrong with this processing record?","options":["The beneficiary bank should have skipped its checks too","Each bank performs its own compliance checks, correspondents too","The originating bank should leave checks to the correspondent","Validation should be skipped by every bank after the first one"],"correct":1,"explanation":"In the example each bank performs its own validation, compliance checks and processing, so the correspondent can't rely on the Jamaican bank's checks.","code":"Bank                  Validation   Compliance checks\nOriginating (JM)      done         done\nCorrespondent (US)    done         skipped: \"already checked in JM\"\nBeneficiary (US)      done         done\nStatus: recipient credited"},
    {"section":"Example: an international transfer","question":"Is a correspondent bank needed for this payment?","options":["No, settlement can use the account it holds directly","Yes, every international payment needs one","Yes, because the Nostro is held in USD","No, because SWIFT will settle it instead"],"correct":0,"explanation":"Settlement goes via correspondent banks only where required, when the two banks have no direct relationship. Here Bank of Kingston already holds an account at Prairie Bank.","code":"Originating bank : Bank of Kingston (JM)\nBeneficiary bank : Prairie Bank (US)\nBank of Kingston holds a USD Nostro directly at Prairie Bank\nAmount           : USD 3,000\nOther banks offered : First Miami Bank (correspondent)"},
    {"section":"Example: an international transfer","question":"Which step in this log is done by the wrong bank?","options":["Step 2, as Prairie Bank does all the screening","Step 3, as the sender sends the message itself","Step 5, as the beneficiary bank credits the recipient","Step 4, as Prairie Bank always settles directly"],"correct":2,"explanation":"In the example the beneficiary bank (Prairie Bank) credits the recipient. The originating bank instructs and sends the message.","code":"1  Sender instructs Bank of Kingston to pay USD 500\n2  Bank of Kingston validates and screens the payment\n3  Bank of Kingston sends a payment message to Prairie Bank\n4  Settlement via First Miami Bank (correspondent)\n5  Bank of Kingston credits the recipient's account at Prairie"},
    {"section":"Example: an international transfer","question":"Why does adding another correspondent bank to the chain tend to slow a payment and cost more?","options":["Each correspondent must send its own separate SWIFT payment to settle","Each bank does its own validation, compliance and processing, and may charge","Each correspondent converts the money back to the sender's currency","Each correspondent must wait for the recipient to approve the payment"],"correct":1,"explanation":"Each bank in the chain performs its own validation, compliance checks and processing, and sending, intermediary and receiving banks may each charge fees."},
    {"section":"Practical: Jamaica to the US","question":"How many USD reach the recipient in this trace?","options":["USD 1,600","USD 1,580","USD 1,558","USD 1,568"],"correct":3,"explanation":"250,000 / 156.25 = USD 1,600. The JMD fee is paid on top, so only the USD fees come off: 1,600 - 20 - 12 = USD 1,568.","code":"Jamaica -> US trace\n  Sender converts           JMD 250,000\n  FX rate                   156.25 JMD per USD\n  Sending bank fee          JMD 1,500 (paid on top, not deducted)\n  Intermediary bank fee     USD 20\n  Receiving bank fee        USD 12"},
    {"section":"Practical: Jamaica to the US","question":"Each step starts when the one before ends. The payment starts at 09:00. When is the recipient credited?","options":["11:15","12:15","13:00","12:45"],"correct":2,"explanation":"90 + 45 + 60 + 30 + 15 = 240 minutes, so four hours after 09:00 is 13:00. Each bank adds its own processing and compliance time.","code":"Sanctions and crime screening, Bank of Kingston   90 min\nProcessing at the correspondent bank              45 min\nCompliance checks at the correspondent bank       60 min\nProcessing at the beneficiary bank                30 min\nCompliance checks at the beneficiary bank         15 min"},
    {"section":"Practical: Jamaica to the US","question":"At which hops could your trace show a fee being taken?","options":["Hops 1, 2 and 3","Hop 1 only","Hops 1 and 3 only","Hop 2 only"],"correct":0,"explanation":"Sending banks, intermediary banks and receiving banks may each charge fees, so all three hops could take one.","code":"Hop  Bank                     Role\n1    Bank of Kingston (JM)    originating (sending)\n2    First Miami Bank (US)    correspondent (intermediary)\n3    Prairie Bank (US)        beneficiary (receiving)\nMessage network: SWIFT"},
    {"section":"Practical: Jamaica to the US","question":"How many USD reach the recipient?","options":["USD 625.00","USD 612.50","USD 587.50","USD 600.00"],"correct":3,"explanation":"The fee leaves 98,000 JMD, which converts to 98,000 / 160 = USD 612.50; the intermediary takes 12.50, leaving USD 600.00.","code":"Sender gives the bank      JMD 100,000\nSending bank fee           JMD 2,000 (deducted before conversion)\nFX rate                    160.00 JMD per USD\nIntermediary bank fee      USD 12.50\nReceiving bank fee         none"},
    {"section":"Practical: Jamaica to the US","question":"Which statement about the Jamaica-to-US trace is false?","options":["JMD is converted to USD at some point in the chain","SWIFT moves the USD from the Jamaican bank to the US bank","Fees could be taken by more than one bank in the chain","Compliance checks are part of the trace you show"],"correct":1,"explanation":"SWIFT carries the payment messages; the money moves through accounts the banks hold with each other, via correspondents where needed."},
  ] as SeedQuestion[]).map(retireAt([1,17,22,25,34,35,37,39,40,41,42,46,47,49,50])),
};
