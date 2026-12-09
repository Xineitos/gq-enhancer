import type { MasterPool } from "../types";

// Custom course question pool. Generated from structured data (scripts/custom-courses).
export const pool: MasterPool = {
  "kind": "master",
  "pathId": "fintech-banking",
  "domain": "payments-settlement-and-compliance",
  "idPrefix": "fin.m.pay",
  "questions": [
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "The main payment rails",
      "question": "A company must pay 3,000 employees on Friday at the lowest cost. Which rail?",
      "options": [
        "ACH (batch)",
        "RTGS for each",
        "Card network",
        "International wire"
      ],
      "correct": 0,
      "explanation": "Batch."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "The main payment rails",
      "question": "A law firm completes a $2m property purchase and needs immediate, final settlement. Which rail?",
      "options": [
        "ACH next day",
        "RTGS",
        "Prepaid card",
        "Cheque"
      ],
      "correct": 1,
      "explanation": "High value."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "The main payment rails",
      "question": "Two friends split a taxi fare and want the money to arrive in seconds on a Sunday. Which rail?",
      "options": [
        "ACH batch",
        "RTGS business hours only",
        "Instant payments",
        "Cheque"
      ],
      "correct": 2,
      "explanation": "24/7 instant."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "The main payment rails",
      "question": "A customer taps their debit card at a supermarket. Which rail carries it?",
      "options": [
        "A card network",
        "RTGS",
        "ACH",
        "SWIFT"
      ],
      "correct": 0,
      "explanation": "Card."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "The main payment rails",
      "question": "An importer pays a supplier in China. Which rail is typical?",
      "options": [
        "Domestic ACH",
        "An international wire",
        "Local instant payments",
        "Prepaid card"
      ],
      "correct": 1,
      "explanation": "Cross-border."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "The main payment rails",
      "question": "A mobile wallet app lets users pay with a stored card. What does the wallet do?",
      "options": [
        "Initiates the payment over the card network",
        "Settles in central bank money itself",
        "Replaces the issuer",
        "Creates currency"
      ],
      "correct": 0,
      "explanation": "Wallet."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "On-us and off-us",
      "question": "A customer pays a friend who banks at the same institution. How can the bank process it?",
      "options": [
        "Internally, as an on-us transfer",
        "Only via SWIFT",
        "Only via ACH",
        "Only by cheque"
      ],
      "correct": 0,
      "explanation": "On-us."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "On-us and off-us",
      "question": "Why do on-us transfers often settle faster than off-us ones?",
      "options": [
        "They don't need interbank clearing and settlement",
        "They're illegal elsewhere",
        "They skip posting",
        "They use cash"
      ],
      "correct": 0,
      "explanation": "Internal."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Batch versus real-time, push versus pull",
      "question": "A utility pulls payments from 50,000 customers on the 1st. Which combination?",
      "options": [
        "Push, real-time",
        "Push, batch",
        "Pull, batch",
        "Pull, real-time only"
      ],
      "correct": 2,
      "explanation": "Collection run."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Batch versus real-time, push versus pull",
      "question": "A customer sends money from their app to a friend instantly. Which combination?",
      "options": [
        "Pull, batch",
        "Push, real-time",
        "Pull, real-time",
        "Push, batch"
      ],
      "correct": 1,
      "explanation": "P2P."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Batch versus real-time, push versus pull",
      "question": "Which payment needs the payer's authority (a mandate) to be collected?",
      "options": [
        "A push payment",
        "A pull payment",
        "An on-us transfer",
        "A balance inquiry"
      ],
      "correct": 1,
      "explanation": "Mandate."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Gross versus net settlement",
      "question": "Bank A owes B $500 and B owes A $350 in one cycle. With net settlement, what moves?",
      "options": [
        "$150 from A to B",
        "$850",
        "$500 and $350 separately",
        "Nothing"
      ],
      "correct": 0,
      "explanation": "Net."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Gross versus net settlement",
      "question": "Why would a central bank run RTGS for large payments rather than netting them?",
      "options": [
        "It needs less liquidity",
        "It's slower",
        "It avoids reserves",
        "Each payment is final immediately, reducing settlement risk"
      ],
      "correct": 3,
      "explanation": "Gross."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Gross versus net settlement",
      "question": "A small bank struggles to fund many large payments individually. Which settlement type eases its liquidity?",
      "options": [
        "Gross settlement",
        "RTGS",
        "Net settlement",
        "None"
      ],
      "correct": 2,
      "explanation": "Liquidity."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Gross versus net settlement",
      "question": "Which settlement type carries more risk that a bank fails before the cycle settles?",
      "options": [
        "Gross",
        "Neither",
        "RTGS",
        "Net"
      ],
      "correct": 3,
      "explanation": "Exposure."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Cut-off times and business days",
      "question": "A wire is submitted at 4:30 pm on Friday; the cut-off is 3 pm. When is it likely processed?",
      "options": [
        "Monday (next business day)",
        "Friday",
        "Saturday",
        "Never"
      ],
      "correct": 0,
      "explanation": "Cut-off."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Cut-off times and business days",
      "question": "A payroll file is due to arrive on Christmas Day. What should the product handle?",
      "options": [
        "Nothing",
        "Rejecting it forever",
        "Paying twice",
        "Processing on the next business day and warning the customer"
      ],
      "correct": 3,
      "explanation": "Holidays."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Cut-off times and business days",
      "question": "An app always shows 'arrives today' for ACH payments made at 11 pm. What's wrong?",
      "options": [
        "Nothing",
        "It ignores cut-off times and business days",
        "ACH is always instant",
        "The amount"
      ],
      "correct": 1,
      "explanation": "Expectations."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Practical: choose the right rail",
      "question": "A gym wants to collect $40 every month from members. Which approach fits?",
      "options": [
        "A wire each month",
        "A recurring pull such as a direct debit",
        "RTGS",
        "Cash only"
      ],
      "correct": 1,
      "explanation": "Recurring."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Practical: choose the right rail",
      "question": "Which factor would push you towards RTGS over ACH?",
      "options": [
        "A high-value payment needing immediate finality",
        "Low cost for small payments",
        "Batch efficiency",
        "Weekend processing"
      ],
      "correct": 0,
      "explanation": "Finality."
    },
    {
      "topic": "payment-systems-and-payment-rails",
      "section": "Practical: choose the right rail",
      "question": "Which factor would push you towards ACH over instant payments?",
      "options": [
        "Speed in seconds",
        "24/7 availability",
        "Immediate finality",
        "Low cost for large volumes that don't need to arrive instantly"
      ],
      "correct": 3,
      "explanation": "Cost."
    },
    {
      "topic": "card-payment-processing",
      "section": "The participants",
      "question": "A café's card terminal sends payment details to a service that forwards them securely to the processor. What is that service?",
      "options": [
        "The issuer",
        "The gateway",
        "The card network",
        "The cardholder"
      ],
      "correct": 1,
      "explanation": "Gateway."
    },
    {
      "topic": "card-payment-processing",
      "section": "The participants",
      "question": "The café's bank receives the funds and pays the café. Which participant is it?",
      "options": [
        "The acquirer",
        "The issuer",
        "The gateway",
        "The network"
      ],
      "correct": 0,
      "explanation": "Acquirer."
    },
    {
      "topic": "card-payment-processing",
      "section": "The participants",
      "question": "The customer's bank approves the coffee purchase. Which participant?",
      "options": [
        "The acquirer",
        "The issuer",
        "The merchant",
        "The gateway"
      ],
      "correct": 1,
      "explanation": "Issuer."
    },
    {
      "topic": "card-payment-processing",
      "section": "The participants",
      "question": "Visa routes the authorization request between the café's bank and the customer's bank. Which participant?",
      "options": [
        "The gateway",
        "The issuer",
        "The card network",
        "The merchant"
      ],
      "correct": 2,
      "explanation": "Network."
    },
    {
      "topic": "card-payment-processing",
      "section": "The participants",
      "question": "Who sends the cardholder a monthly credit card statement?",
      "options": [
        "The acquirer",
        "The issuer",
        "The merchant",
        "The gateway"
      ],
      "correct": 1,
      "explanation": "Issuer bills."
    },
    {
      "topic": "card-payment-processing",
      "section": "Authorization, capture, clearing and settlement",
      "question": "A petrol pump authorizes $100, the customer pumps $62, and the station captures $62. What does the customer pay?",
      "options": [
        "$62",
        "$100",
        "$162",
        "$38"
      ],
      "correct": 0,
      "explanation": "Capture amount."
    },
    {
      "topic": "card-payment-processing",
      "section": "Authorization, capture, clearing and settlement",
      "question": "A merchant authorizes but forgets to capture. What happens to the customer's money?",
      "options": [
        "It's charged anyway forever",
        "It doubles",
        "It's sent to the network",
        "The hold eventually expires and is released"
      ],
      "correct": 3,
      "explanation": "No capture."
    },
    {
      "topic": "card-payment-processing",
      "section": "Authorization, capture, clearing and settlement",
      "question": "When does the café actually receive the money for a card sale?",
      "options": [
        "At authorization",
        "At capture",
        "When the customer leaves",
        "After clearing and settlement"
      ],
      "correct": 3,
      "explanation": "Funds."
    },
    {
      "topic": "card-payment-processing",
      "section": "Authorization, capture, clearing and settlement",
      "question": "Which step tells every party what's owed for a batch of card sales?",
      "options": [
        "Authorization",
        "Capture",
        "Tokenization",
        "Clearing"
      ],
      "correct": 3,
      "explanation": "Clearing."
    },
    {
      "topic": "card-payment-processing",
      "section": "Authorization, capture, clearing and settlement",
      "question": "Which step places a hold on the cardholder's available balance?",
      "options": [
        "Clearing",
        "Settlement",
        "Authorization",
        "Capture"
      ],
      "correct": 2,
      "explanation": "Hold."
    },
    {
      "topic": "card-payment-processing",
      "section": "Fees and interchange",
      "question": "A merchant sells $100 and receives $97.50. Which charges explain the $2.50?",
      "options": [
        "Customer tip",
        "Sales tax only",
        "Interchange plus acquirer and processor fees",
        "FX spread"
      ],
      "correct": 2,
      "explanation": "Fees."
    },
    {
      "topic": "card-payment-processing",
      "section": "Fees and interchange",
      "question": "Who receives interchange on a card sale?",
      "options": [
        "The merchant",
        "The cardholder",
        "The issuer",
        "The gateway"
      ],
      "correct": 2,
      "explanation": "Issuer."
    },
    {
      "topic": "card-payment-processing",
      "section": "Fees and interchange",
      "question": "Who sets the interchange rate the acquirer pays?",
      "options": [
        "The card network",
        "The merchant",
        "The cardholder",
        "The processor"
      ],
      "correct": 0,
      "explanation": "Network."
    },
    {
      "topic": "card-payment-processing",
      "section": "Card types and channels",
      "question": "A customer buys a dress online by typing their card number. Which channel?",
      "options": [
        "Card-not-present",
        "Card-present",
        "ATM",
        "Branch"
      ],
      "correct": 0,
      "explanation": "CNP."
    },
    {
      "topic": "card-payment-processing",
      "section": "Card types and channels",
      "question": "A customer inserts their chip card into a shop terminal. Which channel?",
      "options": [
        "Card-present",
        "Card-not-present",
        "API",
        "Wire"
      ],
      "correct": 0,
      "explanation": "CP."
    },
    {
      "topic": "card-payment-processing",
      "section": "Card types and channels",
      "question": "Why does an online store face more fraud than a chip terminal?",
      "options": [
        "Online is slower",
        "Chips cost more",
        "Stolen card details can be used without the physical card",
        "No reason"
      ],
      "correct": 2,
      "explanation": "CNP risk."
    },
    {
      "topic": "card-payment-processing",
      "section": "Security: tokenization, EMV and 3-D Secure",
      "question": "A phone wallet stores a token instead of the card number. A hacker steals the wallet data. What's the impact?",
      "options": [
        "Total exposure",
        "The bank closes",
        "Limited, because tokens aren't usable as the real card number",
        "Interest doubles"
      ],
      "correct": 2,
      "explanation": "Tokens."
    },
    {
      "topic": "card-payment-processing",
      "section": "Security: tokenization, EMV and 3-D Secure",
      "question": "At online checkout, the customer must approve the purchase in their bank app. Which security feature?",
      "options": [
        "3-D Secure",
        "EMV",
        "Interchange",
        "Netting"
      ],
      "correct": 0,
      "explanation": "3DS."
    },
    {
      "topic": "card-payment-processing",
      "section": "Security: tokenization, EMV and 3-D Secure",
      "question": "A fraudster copies a card's magnetic stripe but can't use it at chip terminals. Which feature helped?",
      "options": [
        "3-D Secure",
        "Tokenization of online wallets",
        "Interchange",
        "EMV chip"
      ],
      "correct": 3,
      "explanation": "EMV."
    },
    {
      "topic": "card-payment-processing",
      "section": "Security: tokenization, EMV and 3-D Secure",
      "question": "Which feature makes each card-present payment generate a unique code?",
      "options": [
        "EMV",
        "3-D Secure",
        "Interchange",
        "Capture"
      ],
      "correct": 0,
      "explanation": "Dynamic code."
    },
    {
      "topic": "card-payment-processing",
      "section": "Refunds, disputes and chargebacks",
      "question": "A customer returns shoes and the store sends money back to their card. What is this?",
      "options": [
        "A chargeback",
        "A reversal by the network",
        "A refund",
        "A dispute"
      ],
      "correct": 2,
      "explanation": "Merchant-initiated."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "International wires and SWIFT",
      "question": "A bank sends a SWIFT message instructing payment, but the beneficiary hasn't received funds. Why might that be normal?",
      "options": [
        "SWIFT lost the money",
        "The message was fake",
        "SWIFT carries the message; settlement through correspondent accounts may still be under way",
        "SWIFT settles instantly always"
      ],
      "correct": 2,
      "explanation": "Messaging vs settlement."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "International wires and SWIFT",
      "question": "Which network do banks use to send each other international payment messages?",
      "options": [
        "SWIFT",
        "ACH",
        "A card network",
        "RTGS only"
      ],
      "correct": 0,
      "explanation": "SWIFT."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "International wires and SWIFT",
      "question": "Which message standard gives richer, structured payment data?",
      "options": [
        "ISO 20022",
        "Fax",
        "Plain email",
        "CSV"
      ],
      "correct": 0,
      "explanation": "ISO 20022."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "Correspondent banks, Nostro and Vostro",
      "question": "A Jamaican bank keeps a USD account at a New York bank. What does the Jamaican bank call it?",
      "options": [
        "Its Vostro account",
        "A customer account",
        "Its Nostro account",
        "A suspense account"
      ],
      "correct": 2,
      "explanation": "Nostro."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "Correspondent banks, Nostro and Vostro",
      "question": "The New York bank sees that same account as what?",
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
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "Correspondent banks, Nostro and Vostro",
      "question": "Two banks with no relationship need to pay each other in EUR. What do they rely on?",
      "options": [
        "A credit union",
        "Correspondent or intermediary banks",
        "A card network",
        "Cash couriers"
      ],
      "correct": 1,
      "explanation": "Correspondents."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "Correspondent banks, Nostro and Vostro",
      "question": "Each extra intermediary in a payment chain can add what?",
      "options": [
        "Interest for the sender",
        "Nothing",
        "Time and fees",
        "Free FX"
      ],
      "correct": 2,
      "explanation": "Chain cost."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "FX, spreads and fees",
      "question": "A customer sends USD 1,000 and the recipient receives USD 965. What explains it?",
      "options": [
        "SWIFT keeps 3.5%",
        "Interest posting",
        "A chargeback",
        "Fees taken along the chain (and any FX costs)"
      ],
      "correct": 3,
      "explanation": "Shortfall."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "FX, spreads and fees",
      "question": "A bank buys USD at 154 JMD and sells at 159 JMD. What is the spread per USD?",
      "options": [
        "5 JMD",
        "154 JMD",
        "159 JMD",
        "313 JMD"
      ],
      "correct": 0,
      "explanation": "159 − 154."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "FX, spreads and fees",
      "question": "An app says 'zero fees' but offers a poor exchange rate. Where is the cost?",
      "options": [
        "Nowhere",
        "In SWIFT",
        "In interest",
        "In the exchange spread"
      ],
      "correct": 3,
      "explanation": "Hidden cost."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "FX, spreads and fees",
      "question": "Which bank can charge fees on a cross-border payment?",
      "options": [
        "Only the sending bank",
        "Only SWIFT",
        "Sending, intermediary and receiving banks",
        "No bank"
      ],
      "correct": 2,
      "explanation": "Fees."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "Compliance, tracking and investigations",
      "question": "A payment to a name similar to a sanctioned person is paused. Why?",
      "options": [
        "The FX rate changed",
        "SWIFT is closed",
        "Interest is due",
        "Sanctions screening flagged a possible match for review"
      ],
      "correct": 3,
      "explanation": "Screening."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "Compliance, tracking and investigations",
      "question": "A payment has gone missing between banks. What process finds where it stopped?",
      "options": [
        "Deleting the payment",
        "Sending it again blindly",
        "A payment investigation, using tracking through the chain",
        "Ignoring it"
      ],
      "correct": 2,
      "explanation": "Investigation."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "Compliance, tracking and investigations",
      "question": "When are cross-border payments screened?",
      "options": [
        "Only after they arrive",
        "Before they're sent",
        "Never",
        "Once a year"
      ],
      "correct": 1,
      "explanation": "Pre-send."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "Domestic transfers",
      "question": "A customer moves money from their savings to current account at the same bank. Which transfer type?",
      "options": [
        "Intrabank",
        "Interbank",
        "Cross-border",
        "Wire"
      ],
      "correct": 0,
      "explanation": "Intrabank."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "Domestic transfers",
      "question": "A customer pays someone at a different local bank through the national EFT system. Which type?",
      "options": [
        "Intrabank",
        "Cross-border",
        "Interbank (domestic)",
        "On-us"
      ],
      "correct": 2,
      "explanation": "Interbank."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "Example: an international transfer",
      "question": "In the international transfer example, who credits the recipient?",
      "options": [
        "The beneficiary bank",
        "The originating bank",
        "SWIFT",
        "A card network"
      ],
      "correct": 0,
      "explanation": "Beneficiary bank."
    },
    {
      "topic": "bank-transfers-and-cross-border-payments",
      "section": "Example: an international transfer",
      "question": "In the example, which bank first receives the sender's instruction?",
      "options": [
        "The beneficiary bank",
        "A correspondent",
        "The central bank",
        "The originating bank"
      ],
      "correct": 3,
      "explanation": "Originating bank."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Authorization, clearing and settlement",
      "question": "A card sale is authorized Monday, cleared Tuesday and settled Wednesday. When is the merchant's money actually moved?",
      "options": [
        "Monday",
        "Tuesday",
        "Never",
        "Wednesday, at settlement"
      ],
      "correct": 3,
      "explanation": "Settlement."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Authorization, clearing and settlement",
      "question": "A clearing house nets out all banks' card obligations for the day. What will it arrange next?",
      "options": [
        "Authorization",
        "Tokenization",
        "Customer onboarding",
        "Settlement of the net amounts"
      ],
      "correct": 3,
      "explanation": "Settlement."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Settlement concepts",
      "question": "Once a payment reaches finality, what can the payment system no longer do?",
      "options": [
        "Record it",
        "Report it",
        "Reverse it",
        "Reconcile it"
      ],
      "correct": 2,
      "explanation": "Finality."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Settlement concepts",
      "question": "Which nightly run posts interest, applies fees and produces the day's reports?",
      "options": [
        "Authorization",
        "Capture",
        "End-of-day processing",
        "Intraday clearing"
      ],
      "correct": 2,
      "explanation": "EOD."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Settlement concepts",
      "question": "A system settles several times during the day rather than once. What is this called?",
      "options": [
        "Intraday processing (settlement cycles)",
        "End-of-day only",
        "Netting forever",
        "No settlement"
      ],
      "correct": 0,
      "explanation": "Intraday."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "What reconciliation compares",
      "question": "The processor's report says 12,401 transactions; the ledger shows 12,399. What does reconciliation do next?",
      "options": [
        "Ignore the gap",
        "Identify the 2 missing items and investigate",
        "Delete 2 processor records",
        "Add 2 fake entries"
      ],
      "correct": 1,
      "explanation": "Missing items."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "What reconciliation compares",
      "question": "A ledger entry and processor record match on ID and amount but not date. What should you check?",
      "options": [
        "Nothing",
        "Delete one",
        "Whether it's a timing difference across a cut-off",
        "Double the amount"
      ],
      "correct": 2,
      "explanation": "Timing."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "What reconciliation compares",
      "question": "Which four fields should matched records agree on?",
      "options": [
        "Colour, font, size, logo",
        "Name, age, address, phone",
        "Only amount",
        "Identifier, amount, date and status"
      ],
      "correct": 3,
      "explanation": "Match fields."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Suspense accounts",
      "question": "An incoming $500 payment has a reference that matches no account. Where should it go while investigated?",
      "options": [
        "Fee income",
        "A suspense account",
        "A random customer",
        "Equity"
      ],
      "correct": 1,
      "explanation": "Suspense."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Suspense accounts",
      "question": "The suspense account has items from six months ago. What's wrong?",
      "options": [
        "Nothing",
        "It's best practice",
        "It earns interest",
        "Items aren't being resolved and cleared"
      ],
      "correct": 3,
      "explanation": "Clear them."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Common discrepancies",
      "question": "The same processor file was loaded twice. Which discrepancy appears?",
      "options": [
        "Missing",
        "Timing",
        "None",
        "Duplicates"
      ],
      "correct": 3,
      "explanation": "Duplicate."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Common discrepancies",
      "question": "The ledger shows $120 for a sale the processor reports as $102. Which discrepancy?",
      "options": [
        "Unmatched (amount mismatch)",
        "Duplicate",
        "Missing",
        "Timing"
      ],
      "correct": 0,
      "explanation": "Unmatched."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Common discrepancies",
      "question": "A Friday 11 pm sale appears in Saturday's processor file but Friday's ledger. Which discrepancy?",
      "options": [
        "Duplicate",
        "Timing difference",
        "Fraud",
        "Missing"
      ],
      "correct": 1,
      "explanation": "Timing."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Common discrepancies",
      "question": "A refund is in the processor file but was never posted to the ledger. Which discrepancy?",
      "options": [
        "Missing transaction",
        "Duplicate",
        "Timing",
        "Unmatched"
      ],
      "correct": 0,
      "explanation": "Missing."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Exception resolution",
      "question": "A reconciliation exception is found. What's the correct order of steps?",
      "options": [
        "Document, delete, ignore",
        "Correct randomly, then identify",
        "Identify, investigate, correct with proper entries, document",
        "Ignore, then document"
      ],
      "correct": 2,
      "explanation": "Order."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Exception resolution",
      "question": "You find the ledger double-posted a deposit. How do you fix it?",
      "options": [
        "Delete the row",
        "Ignore it",
        "Post a reversing entry for the duplicate and document it",
        "Change the processor file"
      ],
      "correct": 2,
      "explanation": "Correction."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Exception resolution",
      "question": "Why not simply adjust the totals so the reports match?",
      "options": [
        "It's best practice",
        "It hides the real error and breaks the audit trail",
        "It's faster and fine",
        "Regulators require it"
      ],
      "correct": 1,
      "explanation": "No plugs."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Practical: reconcile three reports",
      "question": "In the three-report practical, the ledger and settlement report agree but the processor report is missing an item. Which record is likely wrong?",
      "options": [
        "The ledger",
        "The processor report (missing item to investigate)",
        "The settlement report",
        "None"
      ],
      "correct": 1,
      "explanation": "Find the odd one."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Practical: reconcile three reports",
      "question": "What should each resolved discrepancy in the practical produce?",
      "options": [
        "A deleted record",
        "A new customer",
        "Nothing",
        "Correcting entries and a documented explanation"
      ],
      "correct": 3,
      "explanation": "Output."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Why should you know this?",
      "question": "Your ledger says a payment settled, but the processor doesn't have it. What kind of task is this?",
      "options": [
        "A marketing task",
        "A reconciliation exception to investigate",
        "A login problem",
        "A UI bug only"
      ],
      "correct": 1,
      "explanation": "Reconciliation."
    },
    {
      "topic": "clearing-settlement-and-reconciliation",
      "section": "Authorization, clearing and settlement",
      "question": "Where do banks typically hold the accounts used for interbank settlement?",
      "options": [
        "At a credit union",
        "At the central bank",
        "At SWIFT",
        "At the merchant"
      ],
      "correct": 1,
      "explanation": "Settlement accounts."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Technical failures",
      "question": "Your API calls the transfer service and times out. The customer taps 'retry'. What should the system do first?",
      "options": [
        "Check whether the first transfer actually went through",
        "Send a second transfer",
        "Close the account",
        "Charge a fee"
      ],
      "correct": 0,
      "explanation": "Status check."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Technical failures",
      "question": "A customer is charged twice after a retry. What failure type is this?",
      "options": [
        "A duplicate transaction",
        "A decline",
        "A partial failure only",
        "A chargeback"
      ],
      "correct": 0,
      "explanation": "Duplicate."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Technical failures",
      "question": "The debit to the sender posts but the credit to the recipient fails. What type of failure?",
      "options": [
        "Decline",
        "Partial failure",
        "Duplicate",
        "Timeout only"
      ],
      "correct": 1,
      "explanation": "Partial."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Technical failures",
      "question": "Why can't you assume a timed-out request failed?",
      "options": [
        "Timeouts always mean failure",
        "The other side may have processed it; only the reply was lost",
        "Timeouts always mean success",
        "Timeouts don't happen"
      ],
      "correct": 1,
      "explanation": "Unknown."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Failed, declined, pending and stuck",
      "question": "A customer's card is refused for insufficient funds. How do you describe the status?",
      "options": [
        "Declined",
        "Failed",
        "Stuck",
        "Completed"
      ],
      "correct": 0,
      "explanation": "Declined."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Failed, declined, pending and stuck",
      "question": "A same-day transfer has shown 'pending' for four days. What should support treat it as?",
      "options": [
        "Stuck, needing investigation",
        "Normal",
        "Completed",
        "Declined"
      ],
      "correct": 0,
      "explanation": "Stuck."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Failed, declined, pending and stuck",
      "question": "A transfer to an account number with the wrong length is refused. What status?",
      "options": [
        "Declined for funds",
        "Pending",
        "Completed",
        "Rejected / failed (invalid details)"
      ],
      "correct": 3,
      "explanation": "Invalid."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Refunds, reversals and compensating transactions",
      "question": "A merchant returns $25 of a $100 purchase. Which correction?",
      "options": [
        "A full reversal",
        "A partial refund",
        "A chargeback",
        "Deletion"
      ],
      "correct": 1,
      "explanation": "Partial."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Refunds, reversals and compensating transactions",
      "question": "A transfer was posted to the wrong customer. How should it be corrected?",
      "options": [
        "Delete the original row",
        "With correcting entries (reverse and repost), keeping the audit trail",
        "Edit the customer name on the record",
        "Ignore it"
      ],
      "correct": 1,
      "explanation": "Correction."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Refunds, reversals and compensating transactions",
      "question": "A saga's credit step fails after its debit step succeeded. What runs?",
      "options": [
        "Nothing",
        "A second debit",
        "A compensating transaction to undo the debit",
        "A chargeback"
      ],
      "correct": 2,
      "explanation": "Compensation."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Refunds, reversals and compensating transactions",
      "question": "Why are financial mistakes never fixed by editing the original record?",
      "options": [
        "Editing is slower",
        "Databases can't edit",
        "The audit trail must show what happened and how it was corrected",
        "It's allowed"
      ],
      "correct": 2,
      "explanation": "Audit."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Disputes and chargebacks",
      "question": "A customer says they didn't make a card purchase. Who do they raise it with?",
      "options": [
        "The merchant's acquirer",
        "SWIFT",
        "The central bank",
        "Their issuer"
      ],
      "correct": 3,
      "explanation": "Issuer."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Disputes and chargebacks",
      "question": "The issuer upholds the customer's claim. What happens next under network rules?",
      "options": [
        "A refund by the issuer's own choice only",
        "Nothing",
        "A new card",
        "A chargeback"
      ],
      "correct": 3,
      "explanation": "Chargeback."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Disputes and chargebacks",
      "question": "A merchant misses the deadline to respond to a chargeback. What's the likely outcome?",
      "options": [
        "The customer pays twice",
        "The merchant wins",
        "Nothing",
        "The chargeback stands"
      ],
      "correct": 3,
      "explanation": "Time limits."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Exception queues and manual intervention",
      "question": "A payment can't be auto-matched to an account. Where should it go?",
      "options": [
        "An exception queue for operations staff",
        "A random account",
        "The trash",
        "Fee income"
      ],
      "correct": 0,
      "explanation": "Queue."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Exception queues and manual intervention",
      "question": "An exception item has no owner and no notes. What's the risk?",
      "options": [
        "It resolves itself",
        "It may never be resolved",
        "None",
        "It's paid twice"
      ],
      "correct": 1,
      "explanation": "Ownership."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Exception queues and manual intervention",
      "question": "A customer's transfer is under investigation. What should you tell them?",
      "options": [
        "Nothing",
        "An accurate, honest status and what happens next",
        "That it's completed",
        "That it failed when you don't know"
      ],
      "correct": 1,
      "explanation": "Communication."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Practical: the missing transfer",
      "question": "The ledger shows the debit, and the payment rail shows the receiving bank accepted it. What's the next step?",
      "options": [
        "Reverse immediately",
        "Debit again",
        "Close the case",
        "Contact or trace with the receiving bank to find why the recipient wasn't credited"
      ],
      "correct": 3,
      "explanation": "Trace."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Practical: the missing transfer",
      "question": "The rail shows the payment was returned to your bank. What should happen?",
      "options": [
        "Credit the funds back to the customer and explain why",
        "Keep the money",
        "Send it again silently",
        "Ignore it"
      ],
      "correct": 0,
      "explanation": "Return."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Practical: the missing transfer",
      "question": "The rail shows the payment is still processing within its normal timeframe. What's the right action?",
      "options": [
        "Refund and resend",
        "Wait and keep the customer informed",
        "Close the account",
        "Debit again"
      ],
      "correct": 1,
      "explanation": "Wait."
    },
    {
      "topic": "transaction-exceptions-and-dispute-management",
      "section": "Why should you know this?",
      "question": "An API timed out after debiting an account. What protects the customer from a double debit?",
      "options": [
        "Retrying faster",
        "Hiding the error",
        "Checking the real status before retrying (with idempotency)",
        "Raising limits"
      ],
      "correct": 2,
      "explanation": "Use case."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Types of financial risk",
      "question": "A bank's large loan to a hotel group goes unpaid after a hurricane. Which risk?",
      "options": [
        "Market risk",
        "Liquidity risk",
        "Settlement risk",
        "Credit risk"
      ],
      "correct": 3,
      "explanation": "Credit."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Types of financial risk",
      "question": "Interest rates jump and the value of the bank's bond holdings falls. Which risk?",
      "options": [
        "Credit risk",
        "Market risk",
        "Operational risk",
        "Settlement risk"
      ],
      "correct": 1,
      "explanation": "Market."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Types of financial risk",
      "question": "A data centre outage stops card payments for six hours. Which risk?",
      "options": [
        "Market risk",
        "Credit risk",
        "Liquidity risk",
        "Operational risk"
      ],
      "correct": 3,
      "explanation": "Operational."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Types of financial risk",
      "question": "A bank pays its side of an FX deal, but the counterparty fails before paying. Which risk?",
      "options": [
        "Market risk",
        "Credit card risk",
        "Branding risk",
        "Settlement risk"
      ],
      "correct": 3,
      "explanation": "Settlement."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Types of financial risk",
      "question": "Depositors withdraw faster than the bank can raise cash. Which risk?",
      "options": [
        "Credit risk",
        "Market risk",
        "Liquidity risk",
        "Operational risk"
      ],
      "correct": 2,
      "explanation": "Liquidity."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Fraud typologies",
      "question": "A scammer pretends to be the customer's bank and persuades them to 'move money to a safe account'. Which fraud?",
      "options": [
        "Account takeover",
        "Identity fraud",
        "Internal fraud",
        "Authorized push payment scam"
      ],
      "correct": 3,
      "explanation": "APP scam."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Fraud typologies",
      "question": "A criminal opens five accounts using stolen IDs. Which fraud?",
      "options": [
        "Account takeover",
        "APP scam",
        "Identity fraud",
        "Market risk"
      ],
      "correct": 2,
      "explanation": "Identity."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Fraud typologies",
      "question": "A criminal resets a customer's password and drains their account. Which fraud?",
      "options": [
        "Account takeover",
        "Identity fraud",
        "Internal fraud",
        "Structuring"
      ],
      "correct": 0,
      "explanation": "ATO."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Fraud typologies",
      "question": "A branch employee quietly moves money from dormant accounts to themselves. Which fraud?",
      "options": [
        "Internal fraud",
        "Account takeover",
        "Identity fraud",
        "APP scam"
      ],
      "correct": 0,
      "explanation": "Internal."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Know your customer and anti-money laundering",
      "question": "A new personal customer must prove who they are before the account opens. Which process?",
      "options": [
        "KYB",
        "PCI DSS",
        "Reconciliation",
        "KYC"
      ],
      "correct": 3,
      "explanation": "KYC."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Know your customer and anti-money laundering",
      "question": "A company opening an account must identify its owners. Which process?",
      "options": [
        "KYC only",
        "PCI DSS",
        "KYB",
        "Clearing"
      ],
      "correct": 2,
      "explanation": "KYB."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Know your customer and anti-money laundering",
      "question": "A government minister applies for an account. What extra step applies?",
      "options": [
        "None",
        "Enhanced due diligence as a PEP",
        "Automatic approval",
        "A credit card offer"
      ],
      "correct": 1,
      "explanation": "PEP."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Know your customer and anti-money laundering",
      "question": "A payment's beneficiary appears on a government sanctions list. What should happen?",
      "options": [
        "Send it anyway",
        "Refund the fee",
        "Block or hold the payment and follow sanctions procedures",
        "Ignore it"
      ],
      "correct": 2,
      "explanation": "Sanctions."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Know your customer and anti-money laundering",
      "question": "Which programme aims to stop disguising the source of criminal money?",
      "options": [
        "CTF only",
        "PCI DSS",
        "AML",
        "EMV"
      ],
      "correct": 2,
      "explanation": "AML."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Know your customer and anti-money laundering",
      "question": "Which programme aims to stop funds reaching terrorists?",
      "options": [
        "AML only",
        "CTF",
        "KYB",
        "3-D Secure"
      ],
      "correct": 1,
      "explanation": "CTF."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Know your customer and anti-money laundering",
      "question": "A higher-risk customer gets extra checks on the source of their funds. What is this?",
      "options": [
        "Standard onboarding",
        "Enhanced due diligence",
        "Tokenization",
        "Capture"
      ],
      "correct": 1,
      "explanation": "EDD."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Monitoring and reporting",
      "question": "A customer makes nine cash deposits of $9,800 in a week. What should monitoring flag?",
      "options": [
        "Normal saving",
        "Possible structuring to avoid reporting thresholds",
        "Interest posting",
        "A chargeback"
      ],
      "correct": 1,
      "explanation": "Structuring."
    },
    {
      "topic": "financial-risk-fraud-and-regulatory-compliance",
      "section": "Monitoring and reporting",
      "question": "After review, staff believe the activity may be money laundering. What do they file?",
      "options": [
        "A chargeback",
        "A refund",
        "A new loan",
        "A suspicious activity report to the relevant authority"
      ],
      "correct": 3,
      "explanation": "SAR."
    }
  ]
};
